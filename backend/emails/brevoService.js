// Every email of the platform leaves from here: Brevo first, and the school's own mailbox
// (mailbox.js, Nodemailer over SSL) once the emails of the day are used up at Brevo, or
// when Brevo does not answer.
const SibApiV3Sdk = require('sib-api-v3-sdk');
const fs = require('fs');
const path = require('path');
const mailbox = require('./mailbox');

/** How long the number of emails left at Brevo is trusted: Brevo limits how often it may be asked. */
const ROOM_FOR_MS = 60 * 1000;
/** Few are left: asked more often, the daily lessons of n8n leave from the same account. */
const ROOM_LOW = 30;
const ROOM_LOW_FOR_MS = 15 * 1000;
/** An older number still says more than none, when Brevo does not answer the question. */
const ROOM_OLD_MS = 15 * 60 * 1000;

/** No way out for an email that cannot wait (a code, a password). */
class MailUnavailableError extends Error {
    constructor() {
        super('No email can leave right now: the daily limit is reached and the mailbox is not available.');
        this.name = 'MailUnavailableError';
        this.code = 'MAIL_UNAVAILABLE';
        this.status = 503;
    }
}

// Load environment variables
(() => {
  const backendRoot = path.join(__dirname, '..');
  const envPath = fs.existsSync(path.join(backendRoot, '.env'))
    ? path.join(backendRoot, '.env')
    : (fs.existsSync(path.join(backendRoot, '.env.postgres'))
        ? path.join(backendRoot, '.env.postgres')
        : null);
  if (envPath) {
    require('dotenv').config({ path: envPath });
    console.log(`📧 Brevo Service: Loaded environment from ${path.basename(envPath)}`);
  } else {
    require('dotenv').config();
  }
})();

class BrevoEmailService {
    constructor() {
        this.apiKey = process.env.BREVO_API_KEY;
        
        // Parse the EMAIL_FROM to extract email and name properly
        const emailFrom = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
        const parsedFrom = BrevoEmailService.parseEmailAddressStatic(emailFrom);
        
        this.fromEmail = parsedFrom.email;
        this.fromName = process.env.EMAIL_FROM_NAME || parsedFrom.name || 'Learn French with Natives';
        
        this.initialized = false;
        this.apiInstance = null;
        this.room = null;       // { left, at }: emails left at Brevo today
        this.roomAsked = 0;
        this.roomAsking = null;
        this.switchLogged = 0;
        
        this.init();
    }
    
    init() {
        try {
            // Validate API key
            if (!this.apiKey) {
                throw new Error('BREVO_API_KEY environment variable is required but not set');
            }
            
            // Configure Brevo API
            const defaultClient = SibApiV3Sdk.ApiClient.instance;
            const apiKeyAuth = defaultClient.authentications['api-key'];
            apiKeyAuth.apiKey = this.apiKey;
            
            this.apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
            this.initialized = true;
            
            console.log('✅ Brevo Email Service initialized successfully');
            console.log(`📧 Default sender: ${this.fromName} <${this.fromEmail}>`);
            
        } catch (error) {
            console.error('❌ Failed to initialize Brevo Email Service:', error.message);
            this.initialized = false;
        }
    }
    
    async testConnection() {
        if (!this.initialized) {
            throw new Error('Brevo service not initialized');
        }
        
        try {
            const accountApi = new SibApiV3Sdk.AccountApi();
            const account = await accountApi.getAccount();
            console.log('✅ Brevo connection test successful');
            return {
                success: true,
                email: account.email,
                plan: account.plan[0]?.type || 'unknown',
                credits: account.plan[0]?.credits || 0
            };
        } catch (error) {
            console.error('❌ Brevo connection test failed:', error.message);
            throw error;
        }
    }
    
    /**
     * Emails left at Brevo for today, or null when it is not known (then Brevo is used as
     * usual). Past the number Brevo gives no error: it answers "accepted" and sends the
     * email another day, so it has to be asked before.
     */
    async roomLeft() {
        if (!this.initialized) return null;
        const now = Date.now();
        const trusted = this.room && this.room.left <= ROOM_LOW ? ROOM_LOW_FOR_MS : ROOM_FOR_MS;
        if (now - this.roomAsked >= trusted && !this.roomAsking) {
            this.roomAsked = now;
            this.roomAsking = (async () => {
                try {
                    const base = String(SibApiV3Sdk.ApiClient.instance.basePath).replace(/\/+$/, '');
                    const r = await fetch(`${base}/account`, { headers: { 'api-key': this.apiKey, accept: 'application/json' }, signal: AbortSignal.timeout(5000) });
                    if (!r.ok) throw new Error(`answer ${r.status}`);
                    const plans = (await r.json()).plan;
                    const emails = (Array.isArray(plans) ? plans : []).filter(p => p && p.type !== 'sms' && p.creditsType === 'sendLimit' && Number.isFinite(Number(p.credits)));
                    this.room = emails.length ? { left: emails.reduce((n, p) => n + Number(p.credits), 0), at: Date.now() } : null;
                } catch (err) {
                    console.warn(`⚠️ Brevo: the number of emails left today is not known (${err.message})`);
                } finally {
                    this.roomAsking = null;
                }
            })();
        }
        if (this.roomAsking) await this.roomAsking;
        return this.roomKnown();
    }

    /** The last known number, less what left since. */
    roomKnown() {
        return this.room && Date.now() - this.room.at < ROOM_OLD_MS ? Math.max(0, this.room.left) : null;
    }

    /** Whether an email a person is waiting for (a code) can leave now. The same answer for everybody. */
    async canSendNow() {
        if (this.initialized && (await this.roomLeft()) !== 0) return true;
        return mailbox.ready({ urgent: true });
    }

    /** Said once an hour, not once per email. */
    logSwitch(why) {
        if (Date.now() - this.switchLogged < 60 * 60 * 1000) return;
        this.switchLogged = Date.now();
        console.warn(`📮 Emails now leave from the mailbox: ${why}`);
    }

    async sendByMailbox(mailOptions) {
        const list = (v) => (v ? (Array.isArray(v) ? v : [v]).map(x => this.parseEmailAddress(x)) : []);
        const result = await mailbox.send({
            from: this.parseEmailAddress(mailOptions.from || { email: this.fromEmail, name: this.fromName }),
            to: list(mailOptions.to),
            cc: list(mailOptions.cc),
            bcc: list(mailOptions.bcc),
            replyTo: mailOptions.replyTo ? this.parseEmailAddress(mailOptions.replyTo) : null,
            subject: mailOptions.subject,
            html: mailOptions.html,
            text: mailOptions.text || textOf(mailOptions.html),
            headers: mailOptions.headers,
            attachments: mailOptions.attachments,
            urgent: mailOptions.urgent === true || mailOptions.important === true,
        });
        if (mailOptions.quiet !== true) console.log(`✅ Mailbox: email sent (${result.messageId})`);
        return result;
    }

    static parseEmailAddressStatic(emailInput) {
        if (typeof emailInput === 'object' && emailInput.email) {
            return {
                email: emailInput.email,
                name: emailInput.name || emailInput.email.split('@')[0] // Use email prefix as default name
            };
        }
        
        if (typeof emailInput === 'string') {
            // Handle "Name <email>" format
            const match = emailInput.match(/^(.+?)\s*<(.+)>$/);
            if (match) {
                return {
                    email: match[2].trim(),
                    name: match[1].trim()
                };
            }
            
            // Simple email format - use email prefix as default name
            const email = emailInput.trim();
            return {
                email: email,
                name: email.split('@')[0] // Use part before @ as default name
            };
        }
        
        throw new Error('Invalid email format');
    }

    parseEmailAddress(emailInput) {
        return BrevoEmailService.parseEmailAddressStatic(emailInput);
    }
    
    async processAttachments(attachments) {
        if (!attachments || attachments.length === 0) {
            return [];
        }
        
        const brevoAttachments = [];
        
        for (const attachment of attachments) {
            try {
                let content;
                let name = attachment.filename || attachment.name || 'attachment';
                
                if (attachment.path && fs.existsSync(attachment.path)) {
                    // Read file and convert to base64
                    const fileContent = fs.readFileSync(attachment.path);
                    content = fileContent.toString('base64');
                    console.log(`📎 Processed attachment: ${name} (from file)`);
                } else if (attachment.content) {
                    // Use provided content (assume it's already base64 or convert if needed)
                    content = Buffer.isBuffer(attachment.content) 
                        ? attachment.content.toString('base64')
                        : attachment.content;
                    console.log(`📎 Processed attachment: ${name} (from content)`);
                } else {
                    console.warn(`⚠️ Skipping attachment ${name}: no valid path or content`);
                    continue;
                }
                
                brevoAttachments.push({
                    name: name,
                    content: content
                });
                
            } catch (error) {
                console.error(`❌ Failed to process attachment ${attachment.filename || 'unknown'}:`, error.message);
            }
        }
        
        return brevoAttachments;
    }
    
    /**
     * One email, by the way that is open now.
     * `urgent: true` is a code, for a person waiting with the page open: it may use the last
     * emails of the mailbox, and is refused rather than sent another day.
     * `important: true` (a temporary password, a security notice) may use them too, but is
     * better late than lost: Brevo keeps it for the next day when no other way is open.
     */
    async sendEmail(mailOptions) {
        const urgent = mailOptions.urgent === true;
        const reserve = urgent || mailOptions.important === true;
        await this.roomLeft();
        // Read again here, with no wait before the place is taken below: emails sent at the
        // same moment each take their own, and the last one is not given twice.
        const full = this.initialized && this.roomKnown() === 0;
        if (!this.initialized || full) {
            if (await mailbox.ready({ urgent: reserve })) {
                this.logSwitch(full ? 'the emails of the day are used up at Brevo.' : 'Brevo is not set up.');
                try {
                    return await this.sendByMailbox(mailOptions);
                } catch (error) {
                    console.error('❌', error.message);
                    // An ordinary email is left to Brevo, which sends it when its new day starts.
                    if (urgent || !this.initialized) throw urgent ? new MailUnavailableError() : error;
                }
            } else if (urgent) {
                throw new MailUnavailableError();
            } else if (!this.initialized) {
                throw new Error('Brevo service not initialized');
            }
        }
        const room = this.room;
        const places = [mailOptions.to, mailOptions.cc, mailOptions.bcc].flat().filter(Boolean).length;
        if (room) room.left -= places;
        try {
            return await this.sendByBrevo(mailOptions);
        } catch (error) {
            if (room) room.left += places;
            // Brevo refused the account or the plan, or did not answer: the mailbox. A refused
            // address or content (400) would be refused there too.
            const status = Number(error.status) || 0;
            const closed = [401, 402, 403].includes(status); // trying again changes nothing
            const busy = !status || status === 429 || status >= 500;
            if (!closed && !(busy && mailOptions.lastTry !== false)) throw error;
            if (!(await mailbox.ready({ urgent: reserve }))) throw error;
            this.logSwitch('Brevo does not accept emails at the moment.');
            return this.sendByMailbox(mailOptions);
        }
    }

    async sendByBrevo(mailOptions) {
        // quiet: bulk sending (email campaigns) does not log every address.
        const quiet = mailOptions.quiet === true;
        try {
            if (!quiet) {
                console.log(`📧 Brevo: Sending email to ${mailOptions.to}`);
                console.log(`📧 Subject: ${mailOptions.subject}`);
            }
            
            // Parse sender
            const sender = this.parseEmailAddress(mailOptions.from || {
                email: this.fromEmail,
                name: this.fromName
            });
            
            // Parse recipients
            const toAddresses = Array.isArray(mailOptions.to) ? mailOptions.to : [mailOptions.to];
            const recipients = toAddresses.map(to => this.parseEmailAddress(to));
            
            // Process attachments
            const attachments = await this.processAttachments(mailOptions.attachments);
            
            // Create Brevo email object
            const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
            
            // Set sender
            sendSmtpEmail.sender = sender;
            
            // Set recipients
            sendSmtpEmail.to = recipients;
            
            // Set subject
            sendSmtpEmail.subject = mailOptions.subject;
            
            // Set content
            if (mailOptions.html) {
                sendSmtpEmail.htmlContent = mailOptions.html;
            }
            
            if (mailOptions.text) {
                sendSmtpEmail.textContent = mailOptions.text;
            } else if (mailOptions.html) {
                // Create simple text version from HTML
                sendSmtpEmail.textContent = textOf(mailOptions.html);
            }
            
            // Set attachments
            if (attachments.length > 0) {
                sendSmtpEmail.attachment = attachments;
                console.log(`📎 ${attachments.length} attachment(s) added`);
            }
            
            // Handle CC
            if (mailOptions.cc) {
                const ccAddresses = Array.isArray(mailOptions.cc) ? mailOptions.cc : [mailOptions.cc];
                sendSmtpEmail.cc = ccAddresses.map(cc => this.parseEmailAddress(cc));
            }
            
            // Handle BCC
            if (mailOptions.bcc) {
                const bccAddresses = Array.isArray(mailOptions.bcc) ? mailOptions.bcc : [mailOptions.bcc];
                sendSmtpEmail.bcc = bccAddresses.map(bcc => this.parseEmailAddress(bcc));
            }
            
            // Handle Reply-To
            if (mailOptions.replyTo) {
                sendSmtpEmail.replyTo = this.parseEmailAddress(mailOptions.replyTo);
            }
            
            // Extra headers (List-Unsubscribe…) and tags (to find a campaign's emails in Brevo and its webhooks)
            if (mailOptions.headers && typeof mailOptions.headers === 'object') {
                sendSmtpEmail.headers = mailOptions.headers;
            }
            if (Array.isArray(mailOptions.tags) && mailOptions.tags.length) {
                sendSmtpEmail.tags = mailOptions.tags;
            }

            // Send email
            const result = await this.apiInstance.sendTransacEmail(sendSmtpEmail);

            if (!quiet) {
                console.log(`✅ Brevo: Email sent successfully`);
                console.log(`📧 Message ID: ${result.messageId}`);
            }
            
            return {
                messageId: result.messageId,
                success: true
            };
            
        } catch (error) {
            if (!quiet) {
                console.error('❌ Brevo email send failed:', error.message);
                if (error.response && error.response.body) {
                    console.error('Error details:', JSON.stringify(error.response.body, null, 2));
                }
            }

            // The HTTP status and Brevo's own reason travel with the error (a 400 is never worth a retry).
            const failure = new Error(`Brevo email failed: ${error.message}`);
            failure.status = error.status || (error.response && error.response.status) || null;
            failure.reason = (error.response && error.response.body && error.response.body.message) || null;
            throw failure;
        }
    }
    
    async sendEmailWithRetry(mailOptions, maxRetries = 3) {
        let lastError;
        
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                console.log(`📧 Attempt ${attempt}: Sending email`);
                // The mailbox takes over at the last try only: Brevo may just have been busy.
                const result = await this.sendEmail({ ...mailOptions, lastTry: attempt === maxRetries });
                return result;
            } catch (error) {
                lastError = error;
                console.log(`❌ Attempt ${attempt} failed: ${error.message}`);
                if (error.code === 'MAIL_UNAVAILABLE') throw error;
                
                if (attempt < maxRetries) {
                    const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
                    console.log(`⏳ Retrying in ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                }
            }
        }
        
        console.log(`❌ All ${maxRetries} email send attempts failed`);
        throw lastError;
    }
}

/** The plain-text version of an email written in HTML only. */
const textOf = (html) => String(html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

// Create singleton instance
const brevoService = new BrevoEmailService();

module.exports = {
    BrevoEmailService,
    MailUnavailableError,
    brevoService,
    canSendNow: () => brevoService.canSendNow(),
    sendEmail: (mailOptions) => brevoService.sendEmailWithRetry(mailOptions),
    testConnection: () => brevoService.testConnection()
};
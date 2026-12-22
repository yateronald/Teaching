const path = require('path');
const fs = require('fs');
// Use the new Brevo service instead of transport
const { sendEmail } = require('./brevoService');
const { buildEmailChangeVerificationTemplate } = require('./templates/emailChangeVerification');
const { buildPasswordResetOTPTemplate } = require('./templates/passwordResetOTP');
const { buildPasswordResetSuccessTemplate } = require('./templates/passwordResetSuccess');
const { buildEmailChangeSuccessOldTemplate, buildEmailChangeSuccessNewTemplate } = require('./templates/emailChangeSuccess');
const { buildBatchAssignmentTeacherTemplate } = require('./templates/batchAssignmentTeacher');
const { buildBatchEnrollmentStudentTemplate } = require('./templates/batchEnrollmentStudent');
const { buildWelcomeTemplate } = require('./templates/welcome');
const { buildAdminPasswordResetTemplate } = require('./templates/adminPasswordReset');
const { buildQuizNotificationTemplate } = require('./templates/quizNotification');
const { buildQuizReminderTemplate } = require('./templates/quizReminder');
const { buildClassScheduleNotificationTemplate } = require('./templates/classScheduleNotification');
const { buildClassReminderTemplate } = require('./templates/classReminder');
const { buildMeetingUpdateTemplate } = require('./templates/meetingUpdate');
const { buildMeetingCancellationTemplate } = require('./templates/meetingCancellation');
const { buildMeetingScheduledTemplate } = require('./templates/meetingScheduled');
const { buildDemoScheduleStudentTemplate } = require('./templates/demoScheduleStudent');
const { buildDemoScheduleTeacherTemplate } = require('./templates/demoScheduleTeacher');
const { buildDemoAvailabilityRequestTemplate } = require('./templates/demoAvailabilityRequest');
const { buildDemoRequestReceivedTemplate } = require('./templates/demoRequestReceived');
const { buildPublicMeetingInviteTemplate } = require('./templates/publicMeetingInvite');
const { buildCompanyInviteTemplate, buildCompanyExpiryTemplate } = require('./templates/companyAccount');
const { buildPromotionRegistrationTemplate } = require('./templates/promotionRegistration');

// ─────────────────────────────────────────────────────────────────────────
// Sender helper
// ─────────────────────────────────────────────────────────────────────────
function getFromEmail() {
    const emailFrom = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const emailFromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    if (emailFrom.includes('<') && emailFrom.includes('>')) return emailFrom;
    return `${emailFromName} <${emailFrom}>`;
}

const APP_BASE = (process.env.FRONTEND_URL || 'https://learnfrenchwithnatives.com').replace(/\/$/, '');

// All new templates render the brand logo via a hosted <img src=…> URL inside
// baseHtml — they do NOT need an inline attachment any more. We just call the
// builder, then post the message. No attachments anywhere.

// ─────────────────────────────────────────────────────────────────────────
// Account & security
// ─────────────────────────────────────────────────────────────────────────
// `urgent`: a code, never held for another day. `important`: goes before the ordinary emails (brevoService.js).
async function sendEmailChangeVerification({ to, username, oldEmail, newEmail, code }) {
    const { subject, html, text } = buildEmailChangeVerificationTemplate({ username, oldEmail, newEmail, code });
    return sendEmail({ from: getFromEmail(), to, subject, html, text, urgent: true });
}

async function sendEmailChangeNotifications({ oldEmail, newEmail, username }) {
    const from = getFromEmail();
    const oldT = buildEmailChangeSuccessOldTemplate({ username, oldEmail, newEmail });
    const newT = buildEmailChangeSuccessNewTemplate({ username, oldEmail, newEmail });
    const results = [];
    results.push(await sendEmail({ from, to: oldEmail, subject: oldT.subject, html: oldT.html, text: oldT.text }));
    results.push(await sendEmail({ from, to: newEmail, subject: newT.subject, html: newT.html, text: newT.text }));
    return results;
}

async function sendPasswordResetOTP({ to, username, code }) {
    const { subject, html, text } = buildPasswordResetOTPTemplate({ username, code });
    return sendEmail({ from: getFromEmail(), to, subject, html, text, urgent: true });
}

async function sendPasswordResetSuccess({ to, username }) {
    const { subject, html, text } = buildPasswordResetSuccessTemplate({ username });
    return sendEmail({ from: getFromEmail(), to, subject, html, text, important: true });
}

async function sendWelcomeEmail({ to, username, tempPassword }) {
    const loginUrl = `${APP_BASE}/login`;
    const { subject, html, text } = buildWelcomeTemplate({ username, tempPassword, loginUrl });
    return sendEmail({ from: getFromEmail(), to, subject, html, text, important: true });
}

async function sendAdminPasswordReset({ to, username, tempPassword }) {
    const loginUrl = `${APP_BASE}/login`;
    const { subject, html, text } = buildAdminPasswordResetTemplate({ username, tempPassword, loginUrl });
    return sendEmail({ from: getFromEmail(), to, subject, html, text, important: true });
}

// ─────────────────────────────────────────────────────────────────────────
// Batches (assignments / enrollments)
// ─────────────────────────────────────────────────────────────────────────
async function sendBatchAssignmentToTeacher({ to, teacherName, batchName, frenchLevel, startDate, endDate, schedules, studentCount }) {
    const { subject, html, text } = buildBatchAssignmentTeacherTemplate({
        teacherName, batchName, frenchLevel, startDate, endDate, schedules, studentCount,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendBatchEnrollmentToStudent({ to, studentName, batchName, teacherName, frenchLevel, startDate, endDate, schedules, studentCount }) {
    const { subject, html, text } = buildBatchEnrollmentStudentTemplate({
        studentName, batchName, teacherName, frenchLevel, startDate, endDate, schedules, studentCount,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Quizzes
// ─────────────────────────────────────────────────────────────────────────
async function sendQuizNotification({ to, studentName, quizName, teacherName, batchName, duration, startDate, endDate, totalPoints, recipientTimezone }) {
    const { subject, html, text } = buildQuizNotificationTemplate({
        studentName, quizName, teacherName, batchName, duration, startDate, endDate, totalPoints, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendQuizReminder({ to, studentName, quizTitle, dueDate, quizLink, recipientTimezone }) {
    const { subject, html, text } = buildQuizReminderTemplate({ studentName, quizTitle, dueDate, quizLink, recipientTimezone });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Class schedules + reminders (Schedule feature, NOT live meetings)
// ─────────────────────────────────────────────────────────────────────────
async function sendClassScheduleNotification({
    to, studentName, className, teacherName, batchName, frenchLevel,
    startTime, endTime, date, location, locationMode, link, description, recipientTimezone,
}) {
    const { subject, html, text } = buildClassScheduleNotificationTemplate({
        studentName, className, teacherName, batchName, frenchLevel,
        startTime, endTime, date, location, locationMode, link, description, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendClassReminder({
    to, studentName, className, teacherName, batchName,
    startTime, endTime, date, location, locationMode, link, recipientTimezone,
}) {
    const { subject, html, text } = buildClassReminderTemplate({
        studentName, className, teacherName, batchName,
        startTime, endTime, date, location, locationMode, link, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Live meetings (virtual classroom)
// ─────────────────────────────────────────────────────────────────────────
async function sendMeetingScheduledNotification({
    to, studentName, meetingTitle, teacherName, batchName,
    scheduledStart, scheduledEnd, description, joinUrl, recipientTimezone,
}) {
    const { subject, html, text } = buildMeetingScheduledTemplate({
        studentName, meetingTitle, teacherName, batchName,
        scheduledStart, scheduledEnd, description, joinUrl, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendMeetingUpdate({
    to, studentName, meetingTitle, teacherName, batchName,
    date, startTime, endTime, locationMode, location, link, description, changes, recipientTimezone,
}) {
    const { subject, html, text } = buildMeetingUpdateTemplate({
        studentName, meetingTitle, teacherName, batchName,
        date, startTime, endTime, locationMode, location, link, description, changes, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendMeetingCancellation({
    to, studentName, meetingTitle, teacherName, batchName,
    originalDate, originalStartTime, originalEndTime, locationMode, location, link, reason, recipientTimezone,
}) {
    const { subject, html, text } = buildMeetingCancellationTemplate({
        studentName, meetingTitle, teacherName, batchName,
        originalDate, originalStartTime, originalEndTime, locationMode, location, link, reason, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Demo scheduling
// ─────────────────────────────────────────────────────────────────────────
async function sendDemoScheduleNotificationToStudent({
    to, studentName, teacherName, teacherEmail, demoDate, meetingLink, notes, recipientTimezone,
}) {
    const { subject, html, text } = buildDemoScheduleStudentTemplate({
        studentName, teacherName, teacherEmail,
        demoDate, demoTime: demoDate, meetingLink, notes, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendDemoScheduleNotificationToTeacher({
    to, teacherName, studentName, studentEmail, studentLevel, studentGoals, studentExpectations,
    demoDate, meetingLink, notes, recipientTimezone,
}) {
    const { subject, html, text } = buildDemoScheduleTeacherTemplate({
        teacherName, studentName, studentEmail, studentLevel, studentGoals, studentExpectations,
        demoDate, demoTime: demoDate, meetingLink, notes, recipientTimezone,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendDemoAvailabilityRequest({
    to, recipientName, adminName, proposedSlots, proposedStartDate, proposedEndDate,
    proposedTimeStart, proposedTimeEnd, proposedTimezone, adminNote, availabilityUrl, expiresAt, supportEmail,
}) {
    const { subject, html, text } = buildDemoAvailabilityRequestTemplate({
        recipientName, adminName, proposedSlots, proposedStartDate, proposedEndDate,
        proposedTimeStart, proposedTimeEnd, proposedTimezone, adminNote, availabilityUrl, expiresAt, supportEmail,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendDemoRequestConfirmation({
    to, fullName, email, phone, interest, currentLevel, interestedLevel, targetExam, preferredSchedule, supportEmail,
}) {
    const { subject, html, text } = buildDemoRequestReceivedTemplate({
        fullName, email, phone, interest, currentLevel, interestedLevel, targetExam, preferredSchedule, supportEmail,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendPublicMeetingInvite({
    to, recipientName, title, description, hostName, scheduledStart, scheduledEnd,
    recipientTimezone, meetingUrl, meetingCode, passcode, requireApproval, isDemo, notes, supportEmail,
}) {
    const { subject, html, text } = buildPublicMeetingInviteTemplate({
        recipientName, title, description, hostName, scheduledStart, scheduledEnd,
        recipientTimezone, meetingUrl, meetingCode, passcode, requireApproval, isDemo, notes, supportEmail,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Company spaces (in the company's language, with its logo)
// ─────────────────────────────────────────────────────────────────────────
const API_BASE = (process.env.API_PUBLIC_URL || 'https://api.learnfrenchwithnatives.com').replace(/\/$/, '');
const companyLogo = (org) => (org.logo_file_id
    ? `${API_BASE}/api/public/org/${encodeURIComponent(org.slug)}/logo?v=${new Date(org.logo_updated_at || 0).getTime()}`
    : null);
/** The company's branded sign-in page. */
const companyLoginUrl = (org) => `${APP_BASE}/o/${encodeURIComponent(org.slug)}`;

const { normalizeBranding } = require('../services/organizationBranding');

async function sendCompanyInvite({ to, kind, name, tempPassword, org }) {
    const branding = normalizeBranding(org.portal_branding);
    const { subject, html, text } = buildCompanyInviteTemplate({
        lang: org.default_language, kind, name, email: to, tempPassword,
        orgName: org.display_name || org.name, accessEndsAt: org.access_ends_at,
        loginUrl: companyLoginUrl(org), logoUrl: companyLogo(org), branding,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

async function sendCompanyExpiryNotice({ to, name, org, daysLeft, lang }) {
    const branding = normalizeBranding(org.portal_branding);
    const { subject, html, text } = buildCompanyExpiryTemplate({
        lang: lang || org.default_language, name, orgName: org.display_name || org.name,
        accessEndsAt: org.access_ends_at, daysLeft, appUrl: companyLoginUrl(org), logoUrl: companyLogo(org), branding,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Marketing campaigns: the confirmation a visitor receives after registering
// ─────────────────────────────────────────────────────────────────────────
async function sendPromotionRegistrationConfirmation({ to, name, lang, promotion, waitlist }) {
    const page = lang === 'fr' ? '/fr/offres/' : '/offers/';
    const { subject, html, text } = buildPromotionRegistrationTemplate({
        lang, name, promotion, waitlist, detailsUrl: `${APP_BASE}${page}?p=${encodeURIComponent(promotion.slug)}`,
    });
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

// ─────────────────────────────────────────────────────────────────────────
// Attendance access code (template builds its own subject/html/text)
// ─────────────────────────────────────────────────────────────────────────
async function sendAccessCodeEmail({ to, subject, html, text }) {
    return sendEmail({ from: getFromEmail(), to, subject, html, text });
}

module.exports = {
    sendEmailChangeVerification,
    sendEmailChangeNotifications,
    sendPasswordResetOTP,
    sendPasswordResetSuccess,
    sendBatchAssignmentToTeacher,
    sendBatchEnrollmentToStudent,
    sendWelcomeEmail,
    sendCompanyInvite,
    sendCompanyExpiryNotice,
    sendPromotionRegistrationConfirmation,
    sendAdminPasswordReset,
    sendQuizNotification,
    sendQuizReminder,
    sendClassScheduleNotification,
    sendClassReminder,
    sendMeetingScheduledNotification,
    sendMeetingUpdate,
    sendMeetingCancellation,
    sendDemoScheduleNotificationToStudent,
    sendDemoScheduleNotificationToTeacher,
    sendDemoAvailabilityRequest,
    sendDemoRequestConfirmation,
    sendPublicMeetingInvite,
    sendAccessCodeEmail,
};

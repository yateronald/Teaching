const crypto = require('node:crypto');

const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const hmac = (key, value) => crypto.createHmac('sha256', key).update(value).digest();
const encode = value => encodeURIComponent(value).replace(/[!'()*]/g, char => '%' + char.charCodeAt(0).toString(16).toUpperCase());

function configuration() {
    const accessKey = process.env.R2_ACCESS_KEY_ID || process.env.Access_Key_ID;
    const secretKey = process.env.R2_SECRET_ACCESS_KEY || process.env.Secret_Access_Key;
    const account = process.env.R2_ACCOUNT_ID || 'd2ae60cfb55c3a4f1e701c6f83334407';
    const bucket = process.env.R2_CERTIFICATES_BUCKET || process.env.R2_BUCKET || 'lfwn-media';
    if (!accessKey || !secretKey || !/^[a-f0-9]{32}$/i.test(account) || !/^[a-z0-9-]+$/.test(bucket)) {
        throw new Error('Certificate R2 storage configuration is missing or invalid.');
    }
    return { accessKey, secretKey, bucket, host: `${account}.r2.cloudflarestorage.com` };
}

/** A PDF is served by the authenticated API. Its random R2 key is never sent to the browser. */
async function objectRequest(method, key, body) {
    if (!/^certication\/[a-f0-9]{48}\.pdf$/.test(key)) throw new Error('Invalid certificate object key.');
    const { accessKey, secretKey, bucket, host } = configuration();
    const pathname = `/${bucket}/${key.split('/').map(encode).join('/')}`;
    const date = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
    const day = date.slice(0, 8);
    const payload = hash(body || '');
    const region = 'auto';
    const signed = 'host;x-amz-content-sha256;x-amz-date';
    const canonicalHeaders = `host:${host}\nx-amz-content-sha256:${payload}\nx-amz-date:${date}\n`;
    const request = [method, pathname, '', canonicalHeaders, signed, payload].join('\n');
    const scope = `${day}/${region}/s3/aws4_request`;
    const text = ['AWS4-HMAC-SHA256', date, scope, hash(request)].join('\n');
    const keyDay = hmac(`AWS4${secretKey}`, day);
    const signingKey = hmac(hmac(hmac(keyDay, region), 's3'), 'aws4_request');
    const signature = hmac(signingKey, text).toString('hex');
    const headers = {
        'x-amz-date': date,
        'x-amz-content-sha256': payload,
        Authorization: `AWS4-HMAC-SHA256 Credential=${accessKey}/${scope}, SignedHeaders=${signed}, Signature=${signature}`,
        ...(body ? { 'Content-Type': 'application/pdf', 'Cache-Control': 'private, no-store' } : {}),
    };
    const response = await fetch(`https://${host}${pathname}`, { method, headers, body, signal: AbortSignal.timeout(12000) });
    if (!response.ok) {
        await response.body?.cancel();
        throw new Error(`Certificate R2 ${method} returned HTTP ${response.status}.`);
    }
    if (method === 'GET') return Buffer.from(await response.arrayBuffer());
    await response.body?.cancel();
}

module.exports = {
    put: (key, pdf) => objectRequest('PUT', key, pdf),
    get: key => objectRequest('GET', key),
};

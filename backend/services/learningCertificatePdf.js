const { createHash } = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const { PDFDocument, PDFName, PDFString, StandardFonts, rgb } = require('pdf-lib');
const fontkit = require('@pdf-lib/fontkit');
const QRCode = require('qrcode');

const assetDir = path.join(__dirname, '..', 'assets', 'certificates');
const ink = rgb(11 / 255, 23 / 255, 51 / 255);
const blue = rgb(24 / 255, 57 / 255, 97 / 255);
const gold = rgb(163 / 255, 132 / 255, 78 / 255);
const issueDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
let assets;

function verificationUrl(id) {
    const url = new URL('/verify', process.env.CERTIFICATE_PUBLIC_ORIGIN || 'https://www.learnfrenchwithnatives.com');
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid certificate verification origin.');
    url.searchParams.set('id', id);
    return url.toString();
}

async function renderCertificate(row) {
    assets ||= Promise.all(['template.pdf', 'NotoSerif-Regular.ttf'].map(file => fs.readFile(path.join(assetDir, file))));
    const [template, fontFile] = await assets;
    const pdf = await PDFDocument.load(template);
    pdf.registerFontkit(fontkit);
    const nameFont = await pdf.embedFont(fontFile, { subset: true });
    const sans = await pdf.embedFont(StandardFonts.HelveticaBold);
    const code = await pdf.embedFont(StandardFonts.CourierBold);
    const [page] = pdf.getPages();
    const middle = page.getWidth() / 2;

    function centered(value, center, y, font, size, max, color = ink) {
        const fitted = Math.min(size, size * max / Math.max(1, font.widthOfTextAtSize(value, size)));
        page.drawText(value, { x: center - font.widthOfTextAtSize(value, fitted) / 2, y, size: fitted, font, color });
    }

    centered(row.recipient, middle, 267, nameFont, 46, 665);
    centered(row.path_title, middle, 187, nameFont, 26, 355, blue);
    centered(`LEVEL ${row.level}`, middle, 156.5, sans, 10.5, 72);
    centered(issueDate.format(new Date(row.issued_at)), 185, 75, nameFont, 14, 184);
    page.drawText(row.id, { x: 728 - code.widthOfTextAtSize(row.id, 11), y: 510, size: 11, font: code, color: ink });

    const bits = BigInt('0x' + createHash('sha256').update(row.id).digest('hex').slice(0, 16));
    for (let i = 0; i < 64; i++) {
        if (!(bits & (1n << BigInt(i)))) continue;
        const angle = 2 * Math.PI * i / 64;
        page.drawCircle({ x: middle + 35.8889 * Math.cos(angle), y: 106 + 35.8889 * Math.sin(angle), size: 0.21, color: gold });
    }

    const url = verificationUrl(row.id);
    const modules = QRCode.create(url, { errorCorrectionLevel: 'M' }).modules;
    const qr = { x: 80, y: 130, size: 76 };
    const step = qr.size / (modules.size + 8);
    page.drawRectangle({ x: qr.x, y: qr.y, width: qr.size, height: qr.size, color: rgb(1, 1, 1) });
    for (let y = 0; y < modules.size; y++) {
        for (let x = 0; x < modules.size; x++) {
            if (modules.get(y, x)) page.drawRectangle({
                x: qr.x + (x + 4) * step, y: qr.y + qr.size - (y + 5) * step,
                width: step + 0.002, height: step + 0.002, color: ink,
            });
        }
    }
    for (const rect of [[qr.x, qr.y, qr.x + qr.size, qr.y + qr.size], [159, 155, 276, 170]]) {
        page.node.addAnnot(pdf.context.register(pdf.context.obj({
            Type: PDFName.of('Annot'), Subtype: PDFName.of('Link'), Rect: rect, Border: [0, 0, 0],
            A: { S: PDFName.of('URI'), URI: PDFString.of(url) },
        })));
    }

    pdf.setTitle(`Certificate of Learning Path Completion | ${row.id}`);
    pdf.setAuthor('Learn French with Natives');
    pdf.setCreationDate(new Date(row.issued_at));
    pdf.setModificationDate(new Date(row.issued_at));
    return Buffer.from(await pdf.save());
}

module.exports = { renderCertificate, verificationUrl };

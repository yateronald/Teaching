/**
 * Draws the pictures at the top of the occasion emails (services/learnOccasions.js):
 * frontend/public/assets/email/<name>.png, 1160 x 380 (shown at 580 x 190).
 *
 *   node scripts/build-occasion-pictures.js            all of them
 *   node scripts/build-occasion-pictures.js christmas  one of them
 *   node scripts/build-occasion-pictures.js --sheet out.png   a sheet with all of them, to look at
 *
 * Drawn here as flat shapes, with no words in them: the greeting is written in the email itself,
 * so it is read when pictures are blocked. PNG, because email programs do not show SVG.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const W = 1160;
const H = 380;
const OUT = path.join(__dirname, '..', '..', 'frontend', 'public', 'assets', 'email');

// The colours of the brand, and the few that some festivals need.
const C = {
    night: '#0b1f38', navy: '#102b4a', blue: '#183961', mid: '#2c5a8f', sky: '#9fbbd8', ice: '#dfeaf4',
    red: '#a83342', bright: '#c8434f', rose: '#e8b4b4', blush: '#f7e7e3',
    paper: '#fbf9f5', cream: '#f6ecd9', sand: '#ecd9b4', gold: '#e3b553', amber: '#d98e32', rust: '#b5562b',
    green: '#2f6b4f', leaf: '#6f9a5b', mint: '#dfeadb', plum: '#3b2348', white: '#ffffff',
};

// The same drawing every time: a small fixed sequence in place of chance.
let seed = 1;
const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + ((seed - 1) / 2147483646) * (b - a); };
const n = (x) => Math.round(x * 10) / 10;
const range = (k, fn) => Array.from({ length: k }, (_, i) => fn(i)).join('');
const at = (x, y, s, inner, r = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s * 100) / 100})">${inner}</g>`;
const circle = (x, y, r, fill, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${o < 1 ? ` opacity="${n(o * 100) / 100}"` : ''}/>`;
const line = (x1, y1, x2, y2, stroke, w = 3, o = 1) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const rect = (x, y, w, h, fill, r = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}"/>`;
const sky = (from, to, id = 'sky') => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
const glow = (x, y, r, color, id, o = 0.55) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;

// ── Pieces ──
const stars = (k, bottom, fill = C.cream) => range(k, () => circle(rnd(0, W), rnd(8, bottom), rnd(1, 2.8), fill, rnd(0.35, 0.95)));
const snow = (k, bottom = H) => range(k, () => circle(rnd(0, W), rnd(0, bottom), rnd(1.6, 4.6), C.white, rnd(0.45, 0.95)));
const star4 = (x, y, r, fill) => shape(`M${x} ${y - r}Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`, fill);
const star5 = (x, y, r, fill) => shape(`M${range(10, (i) => { const a = (Math.PI / 5) * i - Math.PI / 2; const q = i % 2 ? r * 0.42 : r; return `${i ? 'L' : ''}${n(x + Math.cos(a) * q)} ${n(y + Math.sin(a) * q)}`; })}Z`, fill);
const firework = (x, y, r, fill, rays = 16) => range(rays, (i) => {
    const a = (Math.PI * 2 * i) / rays;
    const far = i % 2 ? r * 0.72 : r;
    return line(x + Math.cos(a) * far * 0.34, y + Math.sin(a) * far * 0.34, x + Math.cos(a) * far * 0.8, y + Math.sin(a) * far * 0.8, fill, 3.4)
        + circle(x + Math.cos(a) * far, y + Math.sin(a) * far, i % 2 ? 3 : 4.4, fill);
}) + circle(x, y, 4, fill);
const eiffel = (x, base, h, fill, gap) => at(x, base, h / 100, `
    <path d="M-21 0Q-6 -38 -2.1 -84L-1 -84L-0.6 -100L0.6 -100L1 -84L2.1 -84Q6 -38 21 0L11.5 0Q0 -19 -11.5 0Z" fill="${fill}"/>
    <path d="M-7.2 -24.5Q0 -33 7.2 -24.5L4.6 -39.5L-4.6 -39.5Z" fill="${gap}"/>
    <path d="M-2.6 -44L2.6 -44L1.4 -66L-1.4 -66Z" fill="${gap}"/>
    <rect x="-13.5" y="-24" width="27" height="3.4" fill="${fill}"/><rect x="-7.6" y="-43.6" width="15.2" height="2.8" fill="${fill}"/><rect x="-3.4" y="-85.5" width="6.8" height="2.6" fill="${fill}"/>`);
/** A row of Paris buildings with lit windows. */
const roofs = (base, fill, light, from = 0, to = W, min = 60, max = 120) => {
    let x = from; let out = '';
    while (x < to) {
        const w = rnd(74, 122); const h = rnd(min, max); const roof = rnd(16, 26);
        out += shape(`M${n(x)} ${H}V${n(base - h)}L${n(x + 9)} ${n(base - h - roof)}H${n(x + w - 9)}L${n(x + w)} ${n(base - h)}V${H}Z`, fill);
        out += rect(x + w * 0.68, base - h - roof - 12, 11, 16, fill);
        const cols = Math.floor((w - 20) / 21);
        for (let r = 0; r < Math.floor((h - 10) / 27); r++) for (let c = 0; c < cols; c++) if (rnd() > 0.42) out += rect(x + 14 + c * 21, base - h + 13 + r * 27, 8, 13, light, 1);
        x += w + 2;
    }
    return out;
};
const pine = (x, base, s, fill, cap = null) => at(x, base, s, `
    <rect x="-5" y="-14" width="10" height="16" fill="#5a3d2b"/>
    <path d="M0 -150L30 -98H17L46 -54H30L62 -10H-62L-30 -54H-46L-17 -98H-30Z" fill="${fill}"/>
    ${cap ? `<path d="M0 -150L30 -98Q21 -104 13 -98Q4 -107 -5 -99Q-14 -106 -30 -98Z" fill="${cap}"/><path d="M-46 -54L-37 -67Q-24 -58 -12 -65Q0 -56 14 -65Q26 -58 37 -67L46 -54Q34 -60 25 -53Q12 -62 0 -53Q-14 -61 -25 -53Q-35 -60 -46 -54Z" fill="${cap}" opacity=".9"/>` : ''}`);
const bauble = (x, top, y, r, fill, stripe) => line(x, top, x, y - r, C.sand, 2) + rect(x - 5, y - r - 8, 10, 10, C.gold, 2) + circle(x, y, r, fill)
    + (stripe ? `<path d="M${x - r * 0.95} ${y - r * 0.28}Q${x} ${y + r * 0.12} ${x + r * 0.95} ${y - r * 0.28}L${x + r * 0.95} ${y + r * 0.28}Q${x} ${y + r * 0.68} ${x - r * 0.95} ${y + r * 0.28}Z" fill="${stripe}"/>` : '')
    + `<ellipse cx="${x - r * 0.36}" cy="${y - r * 0.42}" rx="${r * 0.2}" ry="${r * 0.12}" fill="#fff" opacity=".55" transform="rotate(-38 ${x - r * 0.36} ${y - r * 0.42})"/>`;
const crescent = (x, y, r, fill, turn = -28) => at(x, y, r / 50, `<path d="M18 -46.6A50 50 0 1 0 18 46.6A40 40 0 1 1 18 -46.6Z" fill="${fill}"/>`, turn);
const lantern = (x, top, y, s, body, trim, light) => line(x, top, x, y - 66 * s, trim, 2.4) + at(x, y, s, `
    <circle cx="0" cy="-64" r="5" fill="none" stroke="${trim}" stroke-width="3"/>
    <path d="M-20 -42Q0 -72 20 -42Z" fill="${trim}"/><rect x="-24" y="-43" width="48" height="6" rx="2" fill="${trim}"/>
    <path d="M-20 -37H20L27 0L16 34H-16L-27 0Z" fill="${body}"/><path d="M-11 -31H11L16 0L9 27H-9L-16 0Z" fill="${light}"/>
    <path d="M0 -31V27M-16 0H16" stroke="${body}" stroke-width="3"/>
    <rect x="-20" y="33" width="40" height="6" rx="2" fill="${trim}"/><path d="M-7 39H7L0 54Z" fill="${trim}"/>`);
const mapleLeaf = (x, y, s, fill, r = 0) => at(x, y, s / 100, '<path transform="scale(.048)" d="m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z" fill="FILL"/>'.replace('FILL', fill), r);
const heart = (x, y, s, fill, r = 0) => at(x, y, s / 50, `<path d="M0 34C-46 4 -40 -36 -18 -36C-6 -36 0 -26 0 -20C0 -26 6 -36 18 -36C40 -36 46 4 0 34Z" fill="${fill}"/>`, r);
const pumpkin = (x, y, s, face) => at(x, y, s, `
    <path d="M-4 -44Q-8 -62 6 -70L14 -64Q6 -58 7 -44Z" fill="#5d7a3a"/>
    <ellipse cx="-36" cy="0" rx="30" ry="42" fill="#c46a26"/><ellipse cx="36" cy="0" rx="30" ry="42" fill="#c46a26"/>
    <ellipse cx="-18" cy="0" rx="28" ry="46" fill="#d97a2b"/><ellipse cx="18" cy="0" rx="28" ry="46" fill="#d97a2b"/><ellipse cx="0" cy="0" rx="21" ry="47" fill="#e78b39"/>
    ${face ? '<path d="M-31 -8L-19 -24L-8 -8ZM31 -8L19 -24L8 -8ZM-4 6L0 -2L4 6ZM-36 14Q0 26 36 14Q26 38 12 34L8 26L0 34L-8 26L-12 34Q-26 38 -36 14Z" fill="#ffdf7e"/>' : ''}`);
const leafShape = (x, y, s, fill, r) => at(x, y, s / 40, `<path d="M0 -40C22 -22 22 14 0 34C-22 14 -22 -22 0 -40Z" fill="${fill}"/><path d="M0 -26V48" stroke="#00000033" stroke-width="2.4" stroke-linecap="round" fill="none"/>`, r);
const wheat = (x, base, h, r, fill, stem) => at(x, base, 1, `<path d="M0 0Q4 ${-h / 2} 0 ${-h}" stroke="${stem}" stroke-width="4" fill="none" stroke-linecap="round"/>${range(6, (i) => `<ellipse cx="-9" cy="${-h + 14 + i * 15}" rx="6" ry="13" fill="${fill}" transform="rotate(-24 -9 ${-h + 14 + i * 15})"/><ellipse cx="9" cy="${-h + 14 + i * 15}" rx="6" ry="13" fill="${fill}" transform="rotate(24 9 ${-h + 14 + i * 15})"/>`)}<ellipse cx="0" cy="${-h - 6}" rx="6" ry="14" fill="${fill}"/>`, r);
const tulip = (x, base, h, s, fill, dark, r = 0) => at(x, base, 1, `<path d="M0 0Q3 ${-h / 2} 0 ${-h}" stroke="${C.leaf}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 -6C-34 -34 -32 -70 -24 ${-h * 0.62}C-14 -64 -4 -40 0 -6Z" fill="${C.leaf}"/><path d="M2 -6C30 -30 30 -58 24 ${-h * 0.5}C14 -56 6 -34 2 -6Z" fill="#5b874a"/><g transform="translate(0 ${-h}) scale(${s})"><path d="M-26 -34Q-32 16 0 18Q32 16 26 -34L13 -16L0 -40L-13 -16Z" fill="${fill}"/><path d="M0 -40L13 -16Q16 10 0 18Q-16 10 -13 -16Z" fill="${dark}"/></g>`, r);
const flower = (x, y, r, petal, heartFill, k = 8) => range(k, (i) => `<ellipse cx="${n(x)}" cy="${n(y - r * 0.62)}" rx="${n(r * 0.27)}" ry="${n(r * 0.46)}" fill="${petal}" transform="rotate(${(360 / k) * i} ${n(x)} ${n(y)})"/>`) + circle(x, y, r * 0.3, heartFill);
const rosette = (x, y, r, a, b, c) => range(9, (i) => circle(x + Math.cos(i * 0.698) * r * 0.62, y + Math.sin(i * 0.698) * r * 0.62, r * 0.42, a)) + range(7, (i) => circle(x + Math.cos(i * 0.9 + 0.3) * r * 0.34, y + Math.sin(i * 0.9 + 0.3) * r * 0.34, r * 0.34, b)) + circle(x, y, r * 0.26, c);
const bunting = (y, sag, colors, k = 14, h = 46) => {
    const px = (i) => (W / k) * i; const py = (x) => y + sag * (1 - ((x / W) * 2 - 1) ** 2);
    return `<path d="M0 ${y}Q${W / 2} ${y + sag * 2} ${W} ${y}" stroke="${C.sand}" stroke-width="3" fill="none"/>`
        + range(k, (i) => { const x1 = px(i) + 7; const x2 = px(i + 1) - 7; return shape(`M${n(x1)} ${n(py(x1))}L${n(x2)} ${n(py(x2))}L${n((x1 + x2) / 2)} ${n(py((x1 + x2) / 2) + h)}Z`, colors[i % colors.length]); });
};
const hill = (y, a, b, fill) => shape(`M0 ${H}V${y}C${W * 0.25} ${y + a} ${W * 0.4} ${y + a} ${W * 0.55} ${y + b * 0.4}S${W * 0.85} ${y + b} ${W} ${y + b * 0.2}V${H}Z`, fill);
const dome = (x, base, w, h, fill) => shape(`M${x - w / 2} ${base}V${base - h * 0.45}C${x - w / 2} ${base - h * 0.85} ${x - w * 0.08} ${base - h * 0.9} ${x} ${base - h}C${x + w * 0.08} ${base - h * 0.9} ${x + w / 2} ${base - h * 0.85} ${x + w / 2} ${base - h * 0.45}V${base}Z`, fill) + rect(x - 1.5, base - h - 18, 3, 20, fill);
const minaret = (x, base, h, fill) => rect(x - 9, base - h, 18, h, fill) + rect(x - 14, base - h * 0.72, 28, 7, fill) + rect(x - 13, base - h - 2, 26, 6, fill) + shape(`M${x - 9} ${base - h}Q${x - 9} ${base - h - 18} ${x} ${base - h - 34}Q${x + 9} ${base - h - 18} ${x + 9} ${base - h}Z`, fill);
const diya = (x, y, s, body, trim, id) => glow(x, y - 44 * s, 86 * s, '#ffc65c', id, 0.5) + at(x, y, s, `
    <path d="M0 -84C16 -62 17 -46 0 -32C-17 -46 -16 -62 0 -84Z" fill="#ffb03b"/><path d="M0 -66C8 -55 9 -45 0 -36C-9 -45 -8 -55 0 -66Z" fill="#fff1b8"/>
    <path d="M-62 -30Q0 -16 62 -30Q50 22 0 24Q-50 22 -62 -30Z" fill="${body}"/><ellipse cx="0" cy="-29" rx="62" ry="9" fill="${trim}"/><ellipse cx="0" cy="-28" rx="50" ry="5" fill="#7c3b1c"/>
    ${range(7, (i) => `<circle cx="${-36 + i * 12}" cy="${-6 + (i === 3 ? 5 : Math.abs(i - 3) < 2 ? 4 : Math.abs(i - 3) < 3 ? 1 : -4)}" r="3.4" fill="${trim}"/>`)}`);
const gift = (x, base, w, h, box, ribbon) => rect(x - w / 2, base - h, w, h, box, 4) + rect(x - w / 2 - 7, base - h - 20, w + 14, 26, box, 4) + rect(x - w / 2 - 7, base - h + 3, w + 14, 3, '#00000022') + rect(x - 9, base - h - 20, 18, h + 20, ribbon)
    + shape(`M${x} ${base - h - 20}C${x - 54} ${base - h - 24} ${x - 48} ${base - h - 66} ${x} ${base - h - 22}C${x + 48} ${base - h - 66} ${x + 54} ${base - h - 24} ${x} ${base - h - 20}Z`, ribbon);
const cloud = (x, y, s, fill, o = 1) => at(x, y, s, `<path d="M-70 20Q-92 18 -90 -2Q-86 -22 -62 -20Q-54 -50 -20 -46Q4 -66 32 -44Q60 -46 64 -20Q92 -18 88 4Q86 20 68 20Z" fill="${fill}" opacity="${o}"/>`);
const boat = (x, y, s, hull, sail, sail2) => at(x, y, s, `<path d="M-60 0H60L42 30H-42Z" fill="${hull}"/><rect x="-2.5" y="-118" width="5" height="118" fill="${C.sand}"/><path d="M6 -112Q62 -60 60 -12H6Z" fill="${sail}"/><path d="M-6 -92Q-44 -48 -46 -12H-6Z" fill="${sail2}"/>`);

// ── Scenes ──
const SCENES = {
    'new-year': () => {
        const far = roofs(H, '#234d7b', '#e3b55399', 0, W, 50, 96);
        return sky('#0f2c50', '#4f83b8') + stars(70, 200)
            + firework(214, 118, 92, C.gold, 20) + firework(430, 74, 50, C.rose, 14) + firework(930, 112, 88, C.bright, 20) + firework(1072, 210, 40, C.gold, 12) + firework(742, 70, 46, C.sky, 14) + firework(72, 218, 38, C.sky, 12)
            + far + eiffel(590, H - 8, 330, C.night, '#41729f') + roofs(H, C.night, '#f0c869', 0, W, 22, 62);
    },
    'lunar-new-year': () => sky('#8f2331', '#b83a45')
        + range(5, (r) => range(16, (i) => `<g fill="none" stroke="#e3b553" stroke-width="2.4" opacity=".2"><circle cx="${i * 80 + (r % 2) * 40 - 20}" cy="${H - r * 30}" r="38"/><circle cx="${i * 80 + (r % 2) * 40 - 20}" cy="${H - r * 30}" r="24"/></g>`))
        + [[150, 128, 1.25], [330, 82, 0.85], [842, 92, 0.9], [1010, 146, 1.3]].map(([x, y, s]) => line(x, 0, x, y - 50 * s, C.gold, 3) + at(x, y, s, `<rect x="-20" y="-56" width="40" height="10" rx="3" fill="${C.gold}"/><ellipse cx="0" cy="0" rx="62" ry="48" fill="#d6454e"/><g fill="none" stroke="${C.gold}" stroke-width="2.6"><ellipse cx="0" cy="0" rx="40" ry="48"/><ellipse cx="0" cy="0" rx="16" ry="48"/></g><rect x="-20" y="46" width="40" height="10" rx="3" fill="${C.gold}"/><path d="M-10 56V92M0 56V104M10 56V92" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>`)).join('')
        + `<path d="M390 ${H}C470 300 520 260 640 232C700 218 730 190 748 150M560 256C600 220 606 190 600 160M660 228C710 236 750 226 780 210" stroke="#4d1c20" stroke-width="9" fill="none" stroke-linecap="round"/>`
        + [[600, 158, 24], [748, 146, 28], [646, 228, 26], [560, 254, 22], [782, 208, 22], [700, 200, 18], [500, 288, 24], [622, 196, 15]].map(([x, y, r]) => flower(x, y, r, '#f9d9d6', C.gold, 5)).join(''),
    'valentines-day': () => sky('#f9ece7', '#f1cfcb')
        + [[90, 120, 34, C.red], [190, 214, 48, C.bright], [300, 96, 26, C.rose], [396, 196, 38, C.red], [500, 118, 30, '#d98289'], [600, 226, 58, C.red], [706, 108, 30, C.rose], [806, 200, 40, C.bright], [904, 92, 28, '#d98289'], [990, 220, 50, C.red], [1088, 128, 34, C.bright]].map(([x, y, s, c]) => line(x, 0, x, y - s * 0.45, '#c79a94', 2) + heart(x, y, s, c) + shape(`M${x} ${y + s * 0.68}C${x + s * 0.92} ${y + s * 0.08} ${x + s * 0.8} ${y - s * 0.72} ${x + s * 0.36} ${y - s * 0.72}C${x + s * 0.12} ${y - s * 0.72} ${x} ${y - s * 0.52} ${x} ${y - s * 0.4}Z`, '#00000014')).join('')
        + hill(330, -22, 14, '#e9b8b5') + hill(356, 10, -18, '#dd9c9c'),
    'womens-day': () => sky('#eef2f8', '#d8e3ef') + (() => {
        const sprig = (x, y, s, r) => at(x, y, s, `<path d="M0 0C40 -40 110 -70 210 -74M70 -46C84 -80 100 -100 126 -116M120 -64C150 -40 180 -30 214 -30M30 -26C34 -60 40 -80 52 -104" stroke="#7d9a72" stroke-width="5" fill="none" stroke-linecap="round"/>${range(11, (i) => `<ellipse cx="${20 + i * 18}" cy="${-18 - Math.sqrt(i) * 17 + (i % 2 ? 16 : -16)}" rx="4.5" ry="17" fill="#8fae84" transform="rotate(${i % 2 ? 58 : 14} ${20 + i * 18} ${-18 - Math.sqrt(i) * 17 + (i % 2 ? 16 : -16)})"/>`)}${range(34, () => { const a = rnd(0, 5); const p = a < 1 ? [126, -118] : a < 2 ? [214, -74] : a < 3 ? [216, -30] : a < 4 ? [52, -106] : [160, -76]; return circle(p[0] + rnd(-34, 34), p[1] + rnd(-26, 26), rnd(8, 14), rnd() > 0.4 ? '#f1c632' : '#f7d95c'); })}`, r);
        return sprig(-10, 330, 1.5, 6) + sprig(270, 400, 1.35, -8) + `<g transform="translate(${W} 0) scale(-1 1)">${sprig(-10, 330, 1.5, 6)}${sprig(270, 400, 1.35, -8)}</g>` + range(16, () => circle(rnd(380, 780), rnd(40, 330), rnd(4, 8), '#f1c632', 0.55));
    })(),
    holi: () => sky('#fdf6ea', '#fbead2') + (() => {
        const puff = (x, y, r, c) => range(26, (i) => { const a = (i / 26) * Math.PI * 2; return circle(x + Math.cos(a) * r * rnd(0.5, 0.86), y + Math.sin(a) * r * rnd(0.5, 0.86), r * rnd(0.2, 0.34), c, 0.62); }) + circle(x, y, r * 0.66, c, 0.78) + range(26, () => { const a = rnd(0, 6.28); const d = r * rnd(1.05, 1.6); return circle(x + Math.cos(a) * d, y + Math.sin(a) * d, rnd(2, 7), c, 0.8); });
        return puff(130, 210, 118, '#d6336c') + puff(330, 130, 84, '#f2a72c') + puff(500, 262, 92, '#1b8a8f') + puff(690, 128, 96, '#7b3fa0') + puff(866, 252, 100, '#f2a72c') + puff(1046, 142, 112, '#d6336c') + puff(1010, 336, 56, '#1b8a8f') + puff(262, 330, 54, '#7b3fa0');
    })(),
    'francophonie-day': () => sky(C.navy, '#24507f') + stars(40, 360, C.sky) + (() => {
        const cols = ['#f4c430', '#3f9c5a', '#7b4fa3', '#c8434f', '#3f8fd0'];
        const ribbon = (i) => `<path d="M-20 ${70 + i * 26}C260 ${-40 + i * 26} 330 ${330 + i * 14} 580 ${300 + i * 13}S900 ${20 + i * 26} ${W + 20} ${110 + i * 26}" stroke="${cols[i]}" stroke-width="17" fill="none" opacity=".92"/>`;
        return range(5, ribbon) + circle(580, 190, 138, C.navy) + circle(580, 190, 126, '#e9f1f8')
            + `<g fill="none" stroke="${C.blue}" stroke-width="3.4"><circle cx="580" cy="190" r="126"/><ellipse cx="580" cy="190" rx="84" ry="126"/><ellipse cx="580" cy="190" rx="34" ry="126"/><path d="M454 190H706M470 128H690M470 252H690M510 86H650M510 294H650"/></g>`
            + cols.map((c, i) => { const p = [[528, 134], [636, 158], [560, 214], [646, 246], [508, 262]][i]; return circle(p[0], p[1], 15, C.white) + circle(p[0], p[1], 11, c); }).join('');
    })(),
    easter: () => sky('#eaf3ec', '#f8f3e2') + cloud(180, 80, 0.8, C.white, 0.9) + cloud(900, 66, 1, C.white, 0.9) + hill(270, -20, 10, '#cfe0c0') + (() => {
        const egg = (x, y, s, base, pat, r) => at(x, y, s, `<path d="M0 -62C30 -62 46 -14 46 12C46 42 26 58 0 58C-26 58 -46 42 -46 12C-46 -14 -30 -62 0 -62Z" fill="${base}"/>${pat}`, r);
        const zig = (c) => `<path d="M-44 0L-29 14L-15 0L0 14L15 0L29 14L44 0V16L29 30L15 16L0 30L-15 16L-29 30L-46 16Z" fill="${c}"/><circle cx="0" cy="-34" r="6" fill="${c}"/><circle cx="-18" cy="-24" r="5" fill="${c}"/><circle cx="18" cy="-24" r="5" fill="${c}"/>`;
        const band = (c, d) => `<path d="M-41 -14Q0 2 41 -14L46 8Q0 24 -46 8Z" fill="${c}"/><circle cx="-24" cy="4" r="5" fill="${d}"/><circle cx="0" cy="8" r="5" fill="${d}"/><circle cx="24" cy="4" r="5" fill="${d}"/>`;
        const grass = (y, c, k) => range(k, (i) => { const x = (W / k) * i + rnd(-6, 6); const h = rnd(26, 58); return shape(`M${n(x - 7)} ${H}Q${n(x)} ${n(y)} ${n(x + rnd(-14, 14))} ${n(y - h)}Q${n(x + 6)} ${n(y)} ${n(x + 8)} ${H}Z`, c); });
        return [[70, 356, 130, 0.8, C.bright, C.red], [1096, 352, 140, 0.85, C.gold, C.amber], [368, 360, 128, 0.78, C.gold, C.amber], [800, 360, 132, 0.8, C.bright, C.red]].map((t) => tulip(...t)).join('')
            + grass(330, '#8fb077', 60) + egg(196, 292, 1.12, C.blue, zig(C.gold), -10) + egg(486, 300, 1.05, C.gold, band(C.red, C.cream), 8) + egg(612, 286, 1.25, C.red, zig(C.cream), -4) + egg(708, 306, 0.95, '#8fb6d6', band(C.white, C.blue), 12) + egg(964, 292, 1.15, C.cream, band(C.blue, C.gold), 9)
            + grass(372, C.leaf, 74);
    })(),
    'eid-al-fitr': () => sky('#0a2138', '#1f5964') + stars(80, 260) + glow(580, 150, 220, C.gold, 'g1', 0.28) + crescent(580, 150, 92, C.gold) + star5(628, 146, 24, C.gold)
        + lantern(150, 0, 170, 1.35, C.red, C.gold, '#ffdf8f') + lantern(290, 0, 112, 0.95, C.blue, C.gold, '#ffdf8f') + lantern(870, 0, 116, 0.95, C.blue, C.gold, '#ffdf8f') + lantern(1010, 0, 172, 1.35, C.red, C.gold, '#ffdf8f')
        + minaret(420, H, 104, '#0c2b3a') + minaret(740, H, 104, '#0c2b3a') + dome(580, H, 170, 84, '#0c2b3a') + dome(482, H, 90, 54, '#0c2b3a') + dome(678, H, 90, 54, '#0c2b3a') + dome(200, H, 120, 50, '#0c2b3a') + dome(960, H, 120, 50, '#0c2b3a') + rect(0, 358, W, 24, '#0c2b3a'),
    'eid-al-adha': () => sky('#35264d', '#e2a065') + stars(46, 150) + crescent(250, 104, 52, C.cream) + star5(278, 102, 13, C.cream) + circle(830, 292, 96, '#f6cf87', 0.75)
        + shape(`M0 ${H}V300C120 250 220 262 330 292S560 330 700 296S980 236 ${W} 286V${H}Z`, '#a75f52')
        + minaret(566, 330, 176, '#4a2b4e') + minaret(884, 330, 176, '#4a2b4e') + dome(725, 330, 190, 160, '#4a2b4e') + dome(628, 330, 88, 82, '#4a2b4e') + dome(822, 330, 88, 82, '#4a2b4e') + rect(566, 300, 318, 40, '#4a2b4e')
        + [612, 668, 725, 782, 838].map((x) => shape(`M${x - 13} 340V318Q${x - 13} 304 ${x} 298Q${x + 13} 304 ${x + 13} 318V340Z`, '#f1b866')).join('')
        + shape(`M0 ${H}V340C180 306 380 352 580 336S960 316 ${W} 346V${H}Z`, '#33203f'),
    vaisakhi: () => sky('#fbd98a', '#f2a541') + circle(580, 214, 118, '#fff0c2') + circle(580, 214, 92, '#fbd46a') + range(24, (i) => { const a = (i / 24) * Math.PI * 2; return line(580 + Math.cos(a) * 132, 214 + Math.sin(a) * 132, 580 + Math.cos(a) * (i % 2 ? 158 : 178), 214 + Math.sin(a) * (i % 2 ? 158 : 178), '#fff0c2', 7); })
        + `<path d="M0 26Q145 104 290 26T580 26T870 26T${W} 26" stroke="#b5562b" stroke-width="3" fill="none"/>` + range(29, (i) => { const x = i * 41.4; const p = Math.abs(Math.sin((x / 290) * Math.PI)); return rosette(x, 26 + p * 39, 19, i % 2 ? '#d9571f' : '#f7c21f', i % 2 ? '#ee7a2f' : '#fbd95c', i % 2 ? '#f7a04a' : '#e9a21a'); })
        + range(38, (i) => wheat(i * 31 + rnd(-8, 8), H + 10, rnd(120, 196) * (Math.abs(i * 31 - 580) < 190 ? 0.62 : 1), rnd(-9, 9), i % 3 ? '#c98222' : '#a9651a', '#a9651a')) + rect(0, 366, W, 14, '#8f5316'),
    'mothers-day': () => sky('#fbeee9', '#f3d3cd') + (() => {
        const bloom = [[70, 330, 62], [186, 286, 72], [316, 336, 58], [846, 336, 58], [978, 288, 74], [1096, 330, 62]];
        const pal = [[C.red, C.bright, '#e78d8f'], ['#e9a5a5', '#f3c4c0', C.red], [C.gold, '#efcf86', C.amber]];
        return [[126, 250, 30, -30], [250, 246, 34, 24], [30, 262, 34, -40], [386, 286, 32, 48], [776, 288, 32, -48], [908, 248, 34, -24], [1040, 250, 32, 30], [1136, 262, 34, 40]].map(([x, y, s, r]) => leafShape(x, y, s * 1.7, '#87a97a', r)).join('')
            + bloom.map(([x, y, r], i) => rosette(x, y, r, ...pal[i % 3])).join('')
            + [[256, 226, 20], [112, 214, 16], [390, 250, 17], [768, 250, 17], [908, 222, 18], [1052, 214, 18]].map(([x, y, r]) => flower(x, y, r * 1.3, C.white, C.gold, 6)).join('')
            + heart(580, 176, 92, C.red) + heart(580, 172, 58, '#e78d8f') + heart(478, 120, 24, C.rose, -14) + heart(684, 112, 28, C.rose, 12) + heart(520, 262, 17, C.rose) + heart(660, 250, 20, C.rose);
    })(),
    'fathers-day': () => sky('#cfe0ef', '#f8ead0') + circle(880, 190, 62, '#f7cd76') + cloud(220, 92, 0.9, C.white, 0.85) + cloud(1010, 78, 0.7, C.white, 0.85) + cloud(620, 60, 0.55, C.white, 0.7)
        + shape(`M0 282L150 206L262 266L380 186L520 282Z`, '#8fabc6') + shape(`M700 282L850 226L960 262L1060 216L${W} 262V282Z`, '#a5bbd0')
        + rect(0, 278, W, 110, C.mid) + boat(470, 296, 1.5, C.red, C.paper, '#e9dcc3') + boat(672, 304, 0.78, C.gold, C.bright, '#e78d8f')
        + range(5, (r) => `<path d="M${-40 + (r % 2) * 50} ${318 + r * 16}${range(13, () => 'q25 -12 50 0t50 0')}" stroke="${r % 2 ? '#5b88b8' : '#214a78'}" stroke-width="4" fill="none" opacity=".7"/>`),
    summer: () => sky('#8cc3e0', '#fdebc0') + circle(250, 118, 58, '#fbd46a') + range(14, (i) => { const a = (i / 14) * Math.PI * 2; return line(250 + Math.cos(a) * 74, 118 + Math.sin(a) * 74, 250 + Math.cos(a) * 94, 118 + Math.sin(a) * 94, '#fbd46a', 7); })
        + cloud(560, 80, 0.8, C.white, 0.9) + cloud(1040, 110, 0.65, C.white, 0.85) + rect(0, 206, W, 90, '#2f86ad') + range(3, (r) => `<path d="M${-30 - r * 30} ${226 + r * 22}${range(13, () => 'q25 -10 50 0t50 0')}" stroke="#bfe1ec" stroke-width="3.6" fill="none" opacity=".6"/>`)
        + boat(560, 214, 0.62, C.red, C.white, '#f3d9a4') + shape(`M0 ${H}V292C200 262 420 304 640 290S1000 262 ${W} 286V${H}Z`, '#f2d59b')
        + at(860, 344, 1.25, `<rect x="-3" y="-168" width="6" height="176" fill="#a5703a" transform="rotate(8)"/><g transform="translate(23 -164) rotate(8)"><path d="M-104 34Q-90 -40 0 -46Q90 -40 104 34Q86 22 70 34Q52 22 35 34Q18 22 0 34Q-18 22 -35 34Q-52 22 -70 34Q-86 22 -104 34Z" fill="${C.paper}"/><path d="M-70 34Q-60 -30 0 -46Q-28 -20 -35 34Q-52 22 -70 34ZM70 34Q60 -30 0 -46Q28 -20 35 34Q52 22 70 34ZM-104 34Q-100 4 -78 -18Q-94 4 -88 27ZM104 34Q100 4 78 -18Q94 4 88 27Z" fill="${C.red}"/></g>`)
        + at(720, 346, 1, `<path d="M-58 0H58L50 14H-50Z" fill="${C.blue}"/><path d="M0 -4C-20 -14 -44 -12 -54 -4V-28C-40 -38 -16 -36 0 -26C16 -36 40 -38 54 -28V-4C44 -12 20 -14 0 -4Z" fill="${C.white}"/><path d="M0 -26V-4" stroke="${C.sky}" stroke-width="3"/>`) + star5(1040, 340, 20, '#dd8c4e') + star5(330, 350, 14, '#dd8c4e'),
    'quebec-day': () => sky('#12407c', '#2f74bd') + stars(30, 200, C.white) + bunting(18, 46, [C.white, '#8fb9e6', C.white, '#0b2c5a'], 16, 50) + (() => {
        const lys = (x, y, s) => at(x, y, s, `<path d="M0 -70C20 -46 24 -22 9 4H-9C-24 -22 -20 -46 0 -70Z" fill="#fff"/><path d="M-13 4C-22 -30 -58 -42 -66 -14C-70 4 -52 16 -40 6C-46 -4 -36 -14 -28 -4C-22 3 -22 5 -22 8ZM13 4C22 -30 58 -42 66 -14C70 4 52 16 40 6C46 -4 36 -14 28 -4C22 3 22 5 22 8Z" fill="#fff"/><rect x="-32" y="8" width="64" height="12" rx="5" fill="#fff"/><path d="M-9 20H9C8 38 14 46 0 62C-14 46 -8 38 -9 20ZM-24 20C-22 36 -32 44 -46 42C-38 34 -36 28 -36 20ZM24 20C22 36 32 44 46 42C38 34 36 28 36 20Z" fill="#fff"/>`);
        return lys(580, 228, 1.6) + lys(310, 252, 0.95) + lys(850, 252, 0.95) + lys(110, 268, 0.62) + lys(1050, 268, 0.62);
    })() + shape(`M0 ${H}V356Q290 336 580 352T${W} 350V${H}Z`, '#0b2c5a'),
    'canada-day': () => sky('#fdf7f2', '#f8dfd9') + firework(176, 128, 74, '#e29a9b', 16) + firework(990, 118, 80, '#e29a9b', 16) + firework(368, 74, 40, C.gold, 12) + firework(802, 78, 42, C.gold, 12)
        + mapleLeaf(580, 178, 146, '#c22f3a') + mapleLeaf(330, 236, 58, C.bright, -18) + mapleLeaf(834, 232, 60, C.bright, 16) + mapleLeaf(100, 262, 42, '#e29a9b', 22) + mapleLeaf(1072, 256, 46, '#e29a9b', -20)
        + hill(330, -24, 10, '#cf5a5f') + hill(354, 12, -14, C.red),
    'bastille-day': () => sky('#071a33', '#1f4a80') + stars(50, 220) + firework(206, 150, 88, '#6fa4e0', 20) + firework(386, 118, 56, C.white, 16) + firework(954, 150, 88, C.bright, 20) + firework(776, 116, 56, C.white, 16) + firework(66, 256, 40, C.bright, 12) + firework(1096, 262, 40, '#6fa4e0', 12)
        + bunting(-6, 32, ['#2f64ad', C.white, C.bright], 21, 38) + eiffel(580, H - 6, 292, '#e3b553', '#1f4a80') + roofs(H, '#06152a', '#f0c869', 0, 470, 26, 74) + roofs(H, '#06152a', '#f0c869', 690, W, 26, 74) + rect(0, 366, W, 14, '#06152a'),
    'back-to-school': () => sky('#f8f1e2', '#f3e2c3') + rect(0, 318, W, 62, '#c99a63') + rect(0, 318, W, 6, '#b5854f') + (() => {
        const book = (x, y, w, h, c, d) => rect(x, y, w, h, c, 5) + rect(x + 14, y, 9, h, d) + rect(x + w - 40, y, 6, h, d) + rect(x + 34, y + h / 2 - 3, w - 90, 6, '#ffffff66', 3);
        const pencil = (x, y, r, c) => at(x, y, 1, `<rect x="-9" y="-150" width="18" height="140" fill="${c}"/><rect x="-3" y="-150" width="6" height="140" fill="#ffffff44"/><path d="M-9 -150L0 -176L9 -150Z" fill="#f1d5ab"/><path d="M-3.4 -166L0 -176L3.4 -166Z" fill="${C.night}"/>`, r);
        return [[70, 60, 34, C.amber, 30], [206, 110, 26, C.rust, -22], [980, 70, 30, C.rust, 20], [1090, 130, 36, C.amber, -30], [420, 56, 22, C.gold, 48], [760, 60, 24, C.amber, -50]].map(([x, y, s, c, r]) => leafShape(x, y, s, c, r)).join('')
            + book(420, 284, 320, 36, C.blue, C.gold) + book(446, 246, 282, 38, C.red, C.cream) + book(410, 210, 300, 36, C.green, C.gold) + book(454, 176, 240, 34, C.gold, C.blue)
            + at(580, 176, 1.05, `<path d="M0 -6C-32 -4 -42 -34 -30 -54C-20 -70 -6 -64 0 -58C6 -64 20 -70 30 -54C42 -34 32 -4 0 -6Z" fill="${C.bright}"/><path d="M0 -58Q-2 -74 6 -84" stroke="#6b4426" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 -74Q22 -90 36 -78Q22 -64 4 -74Z" fill="${C.leaf}"/>`)
            + pencil(852, 318, -9, C.gold) + pencil(880, 318, 4, C.bright) + pencil(908, 318, 15, C.mid) + shape('M820 214H942L930 320H832Z', C.navy) + rect(820, 214, 122, 14, C.blue, 3)
            + at(262, 318, 1, `<circle cx="0" cy="-86" r="62" fill="#8fb6d6"/><path d="M-40 -110C-20 -130 0 -120 -4 -104C-8 -90 -30 -92 -36 -76C-42 -62 -54 -76 -58 -88ZM12 -72C30 -88 52 -78 46 -60C40 -44 24 -36 16 -46C10 -54 4 -62 12 -72ZM14 -140C30 -138 46 -126 52 -112C40 -108 24 -116 14 -140Z" fill="${C.leaf}"/><path d="M-54 -34A76 76 0 0 1 -34 -152" stroke="${C.gold}" stroke-width="7" fill="none"/><path d="M-4 -24V-8M-34 -4H34" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/>`);
    })(),
    thanksgiving: () => sky('#fbeed2', '#f3c98a') + range(26, () => leafShape(rnd(0, W), rnd(14, 190), rnd(15, 28), [C.amber, C.rust, C.gold, C.red][Math.floor(rnd(0, 4))], rnd(0, 360)))
        + mapleLeaf(170, 120, 44, C.rust, 20) + mapleLeaf(980, 110, 48, C.red, -16) + mapleLeaf(560, 70, 34, C.amber, 10)
        + range(9, (i) => wheat(90 + i * 26, H - 14, rnd(130, 178), -26 + i * 6, '#c98222', '#a9651a')) + range(9, (i) => wheat(866 + i * 26, H - 14, rnd(130, 178), -22 + i * 6, '#c98222', '#a9651a'))
        + shape(`M0 ${H}V344Q290 320 580 336T${W} 336V${H}Z`, '#a45a2a') + pumpkin(580, 282, 1.5) + pumpkin(408, 306, 1) + pumpkin(752, 304, 1.05) + pumpkin(300, 324, 0.68) + pumpkin(858, 326, 0.66) + shape(`M0 ${H}V366Q290 350 580 360T${W} 360V${H}Z`, '#7f411d'),
    halloween: () => sky('#23183a', '#6d3a5e') + stars(50, 200) + circle(820, 134, 88, '#f4c868') + circle(792, 112, 14, '#e3b04b', 0.7) + circle(850, 158, 20, '#e3b04b', 0.7) + circle(846, 98, 9, '#e3b04b', 0.7)
        + (() => { const bat = (x, y, s, r) => at(x, y, s, '<path d="M0 -8L5 -16L8 -8C24 -26 50 -26 70 -10C54 -12 48 -4 46 6C36 -4 26 0 22 10C16 4 8 6 0 18C-8 6 -16 4 -22 10C-26 0 -36 -4 -46 6C-48 -4 -54 -12 -70 -10C-50 -26 -24 -26 -8 -8L-5 -16Z" fill="#160e26"/>', r); return bat(740, 96, 0.9, -10) + bat(900, 180, 0.62, 12) + bat(470, 84, 0.7, 8) + bat(270, 120, 0.95, -8) + bat(1040, 86, 0.6, -14); })()
        + `<path d="M120 ${H}C126 300 104 250 60 206M112 268C140 236 146 210 140 176M100 250C66 244 40 250 14 234M140 210C158 196 176 194 190 178" stroke="#160e26" stroke-width="13" fill="none" stroke-linecap="round"/>`
        + shape(`M0 ${H}V330Q220 296 470 326T${W} 306V${H}Z`, '#1c122f') + pumpkin(580, 296, 1.3, true) + pumpkin(420, 326, 0.82, true) + pumpkin(742, 324, 0.86, true) + pumpkin(1010, 318, 0.95, true) + shape(`M0 ${H}V364Q290 350 580 360T${W} 356V${H}Z`, '#130b22'),
    diwali: () => sky('#24123a', '#6a2546') + stars(60, 250, '#ffd98a')
        + `<path d="M0 14Q97 78 193 14T387 14T580 14T773 14T967 14T${W} 14" stroke="#7f3a1c" stroke-width="3" fill="none"/>` + range(37, (i) => { const x = i * 32.2; const p = Math.abs(Math.sin((x / 193.4) * Math.PI)); return rosette(x, 14 + p * 32, 14, i % 2 ? '#e8661f' : '#f7c21f', i % 2 ? '#f58a3a' : '#fbd95c', i % 2 ? '#f9b06a' : '#e9a21a'); })
        + range(14, (i) => { const a = (Math.PI / 13) * i; return `<ellipse cx="${n(580 - Math.cos(a) * 170)}" cy="${n(372 - Math.sin(a) * 128)}" rx="13" ry="30" fill="${i % 2 ? '#d6336c' : '#f2a72c'}" transform="rotate(${n((a * 180) / Math.PI - 90)} ${n(580 - Math.cos(a) * 170)} ${n(372 - Math.sin(a) * 128)})"/>`; }) + range(18, (i) => { const a = (Math.PI / 17) * i; return circle(580 - Math.cos(a) * 216, 376 - Math.sin(a) * 168, 5.4, '#ffe3a1'); })
        + rect(0, 356, W, 24, '#1b0c2b') + diya(580, 336, 1.45, '#c4552b', C.gold, 'd1') + diya(330, 340, 0.95, '#b1354a', C.gold, 'd2') + diya(830, 340, 0.95, '#b1354a', C.gold, 'd3') + diya(160, 344, 0.72, '#c4552b', C.gold, 'd4') + diya(1000, 344, 0.72, '#c4552b', C.gold, 'd5') + diya(40, 348, 0.5, '#b1354a', C.gold, 'd6') + diya(1120, 348, 0.5, '#b1354a', C.gold, 'd7'),
    'black-friday': () => sky('#0a0f18', '#1a2536') + (() => {
        const tag = (x, len, s, c, d, r) => at(x, 0, 1, `<line x1="0" y1="0" x2="0" y2="${len}" stroke="${C.sand}" stroke-width="2.6"/><g transform="translate(0 ${len}) scale(${s})"><path d="M0 -14L46 26V138Q46 148 36 148H-36Q-46 148 -46 138V26Z" fill="${c}"/><circle cx="0" cy="16" r="9" fill="#101826"/><circle cx="-15" cy="70" r="12" fill="none" stroke="${d}" stroke-width="7"/><circle cx="15" cy="112" r="12" fill="none" stroke="${d}" stroke-width="7"/><path d="M21 58L-21 124" stroke="${d}" stroke-width="7" stroke-linecap="round"/></g>`, r);
        return range(5, (i) => line(-60 + i * 300, H + 20, 140 + i * 300, -20, '#ffffff', 46, 0.025)) + tag(150, 60, 1.1, C.red, C.cream, 5) + tag(330, 26, 0.85, C.gold, C.night, -4) + tag(580, 74, 1.55, C.paper, C.red, 0) + tag(830, 26, 0.85, C.gold, C.night, 4) + tag(1010, 60, 1.1, C.red, C.cream, -5)
            + [[240, 250, 13], [450, 60, 10], [710, 60, 10], [920, 262, 13], [70, 300, 9], [1096, 300, 9], [440, 310, 8], [730, 316, 8]].map(([x, y, r]) => star4(x, y, r, C.gold)).join('');
    })(),
    christmas: () => sky('#0a2038', '#2a5c86') + stars(40, 180) + circle(940, 84, 40, '#f5ecd3')
        + shape(`M0 ${H}V270C140 226 300 240 450 270S800 300 ${W} 232V${H}Z`, '#8fb0cc')
        + (() => { const house = (x, y, s, wall, r) => at(x, y, s, `<rect x="-42" y="-54" width="84" height="54" fill="${wall}"/><path d="M-54 -50L0 -100L54 -50Z" fill="${r}"/><path d="M-54 -50L0 -100L54 -50L46 -50Q38 -62 26 -58Q14 -74 0 -72Q-14 -74 -26 -58Q-38 -62 -46 -50Z" fill="#fff"/><rect x="20" y="-104" width="13" height="28" fill="${r}"/><rect x="17" y="-108" width="19" height="8" rx="3" fill="#fff"/><rect x="-28" y="-38" width="18" height="18" fill="#ffd777"/><rect x="10" y="-38" width="18" height="38" fill="#7a4630"/>`); return house(196, 300, 0.98, '#c65b52', '#7f2834') + house(334, 292, 0.78, '#e6c78d', '#8d4b2c') + house(838, 300, 0.9, '#e6c78d', '#7f2834') + house(972, 288, 0.8, '#c65b52', '#5b2a34'); })()
        + pine(66, 336, 1.1, '#24604f', C.white) + pine(1100, 334, 1.2, '#24604f', C.white) + pine(438, 322, 0.8, '#2f7560', C.white) + pine(738, 322, 0.86, '#2f7560', C.white)
        + shape(`M0 ${H}V328C200 290 380 326 580 322S960 296 ${W} 330V${H}Z`, '#f3f7fb') + glow(580, 180, 190, '#ffd777', 'g2', 0.3)
        + pine(580, 350, 1.9, '#1d5a45') + star5(580, 62, 26, C.gold)
        + [[560, 144, C.bright], [598, 158, C.gold], [540, 206, C.gold], [580, 218, C.bright], [622, 210, C.sky], [512, 280, C.bright], [556, 296, C.sky], [604, 292, C.gold], [648, 278, C.bright]].map(([x, y, c]) => circle(x, y, 8.4, c)).join('')
        + `<path d="M545 178Q580 196 612 176M516 246Q580 276 642 242M486 318Q580 350 676 314" stroke="${C.sand}" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 11"/>`
        + gift(470, 362, 54, 40, C.red, C.gold) + gift(694, 362, 60, 46, C.blue, C.cream) + snow(110),
    'end-of-year': () => sky('#dfeaf4', '#f7f3ea') + range(46, () => star4(rnd(0, W), rnd(10, 360), rnd(4, 9), C.white)) + (() => {
        const branch = (x, y, r, s, flip) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})"><path d="M0 0Q120 14 250 -6" stroke="#6b4c34" stroke-width="7" fill="none" stroke-linecap="round"/>${range(24, (i) => { const px = 6 + i * 10.4; const py = 10 * Math.sin(i / 7.6); return line(px, py, px + 26, py - 34 + i * 0.5, i % 2 ? '#2f6b4f' : '#3f8264', 5) + line(px, py, px + 28, py + 32 - i * 0.5, i % 2 ? '#3f8264' : '#2f6b4f', 5); })}</g>`;
        return branch(-20, 18, 8, 1.35, false) + branch(250, -8, 10, 1.15, false) + branch(W + 20, 18, -8, 1.35, true) + branch(W - 250, -8, -10, 1.15, true) + branch(580, -14, 4, 0.95, false) + branch(580, -14, -4, 0.95, true);
    })() + bauble(130, 40, 210, 52, C.red, C.gold) + bauble(270, 40, 286, 40, C.gold, null) + bauble(420, 40, 176, 34, C.blue, C.cream) + bauble(580, 20, 236, 60, C.blue, C.gold) + bauble(740, 40, 176, 34, C.red, C.cream) + bauble(890, 40, 286, 40, C.gold, null) + bauble(1030, 40, 210, 52, C.red, C.gold)
        + hill(362, -14, 6, C.white),
    celebration: () => sky('#fbf5e9', '#f3e3c6') + range(90, () => { const x = rnd(0, W); const y = rnd(0, 300); const c = [C.red, C.gold, C.blue, C.sky, C.bright][Math.floor(rnd(0, 5))]; return rnd() > 0.45 ? `<rect x="${n(x)}" y="${n(y)}" width="${n(rnd(7, 11))}" height="${n(rnd(13, 20))}" rx="2" fill="${c}" transform="rotate(${n(rnd(0, 180))} ${n(x)} ${n(y)})"/>` : circle(x, y, rnd(3.4, 6), c); })
        + `<path d="M70 40q30 30 0 60t0 60M1090 40q-30 30 0 60t0 60M330 20q24 24 0 48t0 48M830 20q-24 24 0 48t0 48" stroke="${C.gold}" stroke-width="6" fill="none" stroke-linecap="round"/>`
        + rect(0, 346, W, 34, '#e2c795') + gift(580, 350, 190, 136, C.red, C.gold) + gift(418, 350, 116, 88, C.blue, C.cream) + gift(738, 350, 122, 98, C.gold, C.red) + gift(312, 350, 74, 54, C.bright, C.cream) + gift(850, 350, 78, 58, C.mid, C.gold),
};

async function draw(name) {
    seed = [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483000, 7) + 1;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${SCENES[name]()}</svg>`;
    // Drawn twice as large, then reduced: smoother edges.
    return sharp(Buffer.from(svg), { density: 144 }).resize(W, H).png({ palette: true, colours: 200, dither: 0.6, effort: 10 }).toBuffer();
}

async function main() {
    const args = process.argv.slice(2);
    const sheet = args[0] === '--sheet' ? args[1] : null;
    const names = sheet || !args.length ? Object.keys(SCENES) : args;
    const unknown = names.find((x) => !SCENES[x]);
    if (unknown) throw new Error(`No picture is called "${unknown}".`);
    if (sheet) {
        const w = 580; const h = 190; const cols = 3;
        const tiles = [];
        for (const [i, name] of names.entries()) tiles.push({ input: await sharp(await draw(name)).resize(w, h).toBuffer(), left: (i % cols) * (w + 10), top: Math.floor(i / cols) * (h + 10) });
        await sharp({ create: { width: cols * (w + 10), height: Math.ceil(names.length / cols) * (h + 10), channels: 3, background: '#ffffff' } }).composite(tiles).png().toFile(sheet);
        return;
    }
    fs.mkdirSync(OUT, { recursive: true });
    for (const name of names) {
        const png = await draw(name);
        fs.writeFileSync(path.join(OUT, `${name}.png`), png);
        console.log(`${name}.png  ${Math.round(png.length / 1024)} KB`);
    }
}

if (require.main === module) main().catch((err) => { console.error(err.message); process.exit(1); });
module.exports = { names: Object.keys(SCENES) };

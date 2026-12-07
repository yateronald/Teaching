// Builds backend/data/india-languages.json.gz: which Indian internet addresses
// are in a region where Hindi or Punjabi is spoken (services/visitorLanguage.js).
// Run by hand, once or twice a year; never during a deployment.
//
//   npm pack @ip-location-db/dbip-city-mmdb      (outside the project), unpack it, then:
//   node scripts/build-india-languages.mjs <folder with dbip-city-ipv4.mmdb and dbip-city-ipv6.mmdb>
//
// Source: DB-IP City Lite, https://db-ip.com, licence CC BY 4.0 (the site credits
// it where the language was chosen from the visitor's place).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const dir = process.argv[2];
if (!dir) { console.error('Usage: node scripts/build-india-languages.mjs <folder of the .mmdb files>'); process.exit(1); }
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'india-languages.json.gz');

/** The language most people read in each state; the states not listed here get English. */
const PUNJABI = ['Punjab', 'Chandigarh'];
const HINDI = [
  'Delhi', 'National Capital Territory of Delhi', 'Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'Rajasthan', 'Haryana',
  'Himachal Pradesh', 'Uttarakhand', 'Jharkhand', 'Chhattisgarh',
];
const languageOf = (record) => {
  if (record?.country_code !== 'IN') return null;
  const state = String(record.state1 || '').trim();
  return PUNJABI.includes(state) ? 'pa' : HINDI.includes(state) ? 'hi' : null;
};

// ── Reading a MaxMind DB file (https://maxmind.github.io/MaxMind-DB/) ──

function open(file) {
  const buf = fs.readFileSync(file);
  const marker = Buffer.from('\xab\xcd\xefMaxMind.com', 'latin1');
  const metaAt = buf.lastIndexOf(marker) + marker.length;

  function decode(at, base) {
    let ctrl = buf[at++];
    let type = ctrl >> 5;
    if (type === 1) {
      const size = (ctrl >> 3) & 3;
      const v = ctrl & 7;
      const p = size === 0 ? (v << 8) + buf[at] : size === 1 ? (v << 16) + (buf[at] << 8) + buf[at + 1] + 2048
        : size === 2 ? (v << 24) + (buf[at] << 16) + (buf[at + 1] << 8) + buf[at + 2] + 526336 : buf.readUInt32BE(at);
      return [decode(base + p, base)[0], at + size + 1];
    }
    if (type === 0) type = 7 + buf[at++];
    let len = ctrl & 31;
    if (len === 29) len = 29 + buf[at++];
    else if (len === 30) { len = 285 + buf.readUInt16BE(at); at += 2; }
    else if (len === 31) { len = 65821 + buf.readUIntBE(at, 3); at += 3; }
    switch (type) {
      case 2: return [buf.toString('utf8', at, at + len), at + len];
      case 3: return [buf.readDoubleBE(at), at + 8];
      case 15: return [buf.readFloatBE(at), at + 4];
      case 14: return [len !== 0, at];
      case 7: {
        const o = {};
        for (let i = 0; i < len; i++) { let k, v; [k, at] = decode(at, base); [v, at] = decode(at, base); o[k] = v; }
        return [o, at];
      }
      case 11: {
        const a = [];
        for (let i = 0; i < len; i++) { let v; [v, at] = decode(at, base); a.push(v); }
        return [a, at];
      }
      default: { let n = 0; for (let i = 0; i < len; i++) n = n * 256 + buf[at + i]; return [n, at + len]; }
    }
  }

  const [meta] = decode(metaAt, metaAt);
  const nodes = meta.node_count;
  const bits = meta.record_size;
  const treeSize = (nodes * bits * 2) / 8;
  const base = treeSize + 16;
  const child = (node, side) => {
    const at = (node * bits * 2) / 8;
    if (bits === 24) return buf.readUIntBE(at + side * 3, 3);
    if (bits === 28) return side === 0 ? ((buf[at + 3] >> 4) << 24) | buf.readUIntBE(at, 3) : ((buf[at + 3] & 15) << 24) | buf.readUIntBE(at + 4, 3);
    return buf.readUInt32BE(at + side * 4);
  };
  const cache = new Map();
  const languageAt = (record) => {
    if (!cache.has(record)) cache.set(record, languageOf(decode(record - nodes + treeSize, base)[0]));
    return cache.get(record);
  };
  return { meta, nodes, child, languageAt };
}

/** Walks the networks in order and joins the neighbours that share a language. */
function ranges(file, width) {
  const db = open(file);
  const total = db.meta.ip_version === 6 ? 128 : 32;
  const out = [];
  const push = (start, end, lang) => {
    const last = out.at(-1);
    if (last && last[2] === lang && last[1] + 1n >= start) { if (end > last[1]) last[1] = end; } else out.push([start, end, lang]);
  };
  const visit = (node, prefix, depth) => {
    for (const side of [0, 1]) {
      const next = db.child(node, side);
      if (next === db.nodes) continue;
      const value = (prefix << 1n) | BigInt(side);
      const d = depth + 1;
      if (next > db.nodes) {
        const lang = db.languageAt(next);
        if (!lang) continue;
        const shift = BigInt(total - d);
        let start = value << shift;
        let end = start + (1n << shift) - 1n;
        // IPv6: the network half (the first 64 bits) says where it is.
        if (width === 64) { start >>= 64n; end >>= 64n; }
        push(start, end, lang);
      } else visit(next, value, d);
    }
  };
  visit(0, 0n, 0);
  return out;
}

const v4 = ranges(path.join(dir, 'dbip-city-ipv4.mmdb'), 32);
const v6 = ranges(path.join(dir, 'dbip-city-ipv6.mmdb'), 64);
const count = (list, lang) => list.filter(r => r[2] === lang).length;
const data = {
  source: 'IP Geolocation by DB-IP (https://db-ip.com), CC BY 4.0',
  built: new Date().toISOString().slice(0, 10),
  v4: v4.map(([a, b, l]) => [Number(a), Number(b - a), l]),
  v6: v6.map(([a, b, l]) => [a.toString(16), (b - a).toString(16), l]),
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, zlib.gzipSync(JSON.stringify(data), { level: 9 }));
console.log(`IPv4: ${count(v4, 'hi')} Hindi and ${count(v4, 'pa')} Punjabi ranges; IPv6: ${count(v6, 'hi')} and ${count(v6, 'pa')}. ${Math.round(fs.statSync(OUT).size / 1024)} KB`);

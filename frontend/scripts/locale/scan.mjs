// Finds the English interface texts of a module (plain JavaScript: after JSX and
// TypeScript are compiled) and where to look them up.
//
// The site's code chooses between English and French in four ways, and this is
// all the scan recognises:
//   fr ? 'Bonjour' : 'Hello'        → the English side
//   TEXTS[lang]                     → the whole pick
//   { en: …, fr: … }                → the functions on the English side
//                                     (its plain texts are read through TEXTS[lang])
//   tr('Hello', 'Bonjour')          → the first text (utils/useTr.ts, in the exam pages)
// Used by the Vite plugin (scripts/vite-locale.mjs), which adds the look-ups, and
// by scripts/locale/extract.mjs, which lists the texts to translate. Nothing is
// written back to the sources.

/** JSX attributes and properties that are never text. */
const NOT_TEXT = new Set([
  'className', 'id', 'key', 'ref', 'to', 'href', 'src', 'srcSet', 'sizes', 'type', 'role', 'style', 'rel', 'target', 'variant',
  'icon', 'kind', 'name', 'd', 'viewBox', 'lang', 'hrefLang', 'htmlFor', 'autoComplete', 'inputMode', 'method', 'action',
  'color', 'size', 'tone', 'image', 'img', 'slug', 'topic', 'path', 'mode', 'theme', 'code', 'fill', 'stroke', 'as', 'loading',
  'decoding', 'format', 'month', 'day', 'year', 'weekday', 'hour', 'minute', 'dateStyle', 'timeStyle', 'notation', 'currency',
]);
/** Maps of addresses: `SLUG[lang]` is never a text. */
const ADDRESS = /slug|path|base|href|url|home|alternates|route|segment|iso|locale|cache|keys|prefix/i;
/** Variables whose value is the language of the page. */
const LANG_NAMES = new Set(['lang', 'language', 'l', 'L']);
const FR_NAMES = new Set(['fr', 'isFr', 'isFrench', 'french']);
const EN_OBJECT_NAMES = new Set(['en', 'EN']);

const isString = (n) => n && n.type === 'Literal' && typeof n.value === 'string';
const isFn = (n) => n && (n.type === 'ArrowFunctionExpression' || n.type === 'FunctionExpression');
const nameOf = (n) => (!n ? '' : n.type === 'Identifier' ? n.name : n.type === 'MemberExpression' ? (n.computed ? nameOf(n.object) : nameOf(n.property)) : n.type === 'CallExpression' ? nameOf(n.callee) : '');
/** Every name in `a.b[c].d`, for the address test. */
const namesIn = (n) => (!n ? '' : n.type === 'Identifier' ? n.name : n.type === 'MemberExpression' ? `${namesIn(n.object)}.${n.computed ? '' : namesIn(n.property)}` : n.type === 'CallExpression' ? namesIn(n.callee) : '');
const keyName = (p) => (p.type !== 'Property' || p.computed ? '' : p.key.type === 'Identifier' ? p.key.name : String(p.key.value ?? ''));
const prop = (obj, name) => obj.properties.find(q => keyName(q) === name);

/** 'fr' when the test is true on French pages, 'en' when it is true on English pages. */
function langTest(n) {
  if (!n) return null;
  if (n.type === 'Identifier') return FR_NAMES.has(n.name) ? 'fr' : null;
  if (n.type === 'MemberExpression' && n.object.type === 'ThisExpression' && FR_NAMES.has(nameOf(n))) return 'fr';
  if (n.type === 'UnaryExpression' && n.operator === '!') { const t = langTest(n.argument); return t === 'fr' ? 'en' : t === 'en' ? 'fr' : null; }
  if (n.type === 'BinaryExpression' && /^[!=]==?$/.test(n.operator)) {
    const lit = isString(n.right) ? n.right.value : isString(n.left) ? n.left.value : null;
    const other = isString(n.right) ? n.left : n.right;
    if (lit !== 'fr' && lit !== 'en') return null;
    if (!/lang|^l$|locale/i.test(nameOf(other))) return null;
    const same = n.operator[0] === '=';
    return same ? lit : lit === 'fr' ? 'en' : 'fr';
  }
  if (n.type === 'LogicalExpression' && n.operator === '&&') return null;
  return null;
}

const alwaysLeaves = (s) => !!s && (s.type === 'ReturnStatement' || s.type === 'ThrowStatement' || (s.type === 'BlockStatement' && s.body.some(alwaysLeaves)));

/**
 * @param {object} ast ESTree Program
 * @param {string} code its source
 * @returns {{ edits: {start:number,end:number,text:string}[], texts: {text:string, values:string[], pos:number, how:string}[] }}
 */
export function scan(ast, code) {
  const edits = [];
  const texts = [];
  const claimed = new Set(); // nodes already wrapped
  const say = (text, values, pos, how) => { if (text.trim()) texts.push({ text: text.trim(), values, pos, how }); };

  const wrap = (n) => {
    if (claimed.has(n)) return;
    claimed.add(n);
    edits.push({ start: n.start, end: n.start, text: '__lx_l(' }, { start: n.end, end: n.end, text: ')' });
  };
  const tag = (n, how = '__lx_t') => {
    if (claimed.has(n)) return;
    claimed.add(n);
    edits.push({ start: n.start, end: n.start, text: how });
  };
  const templateKey = (n) => n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? `{${i}}` : '')).join('');
  const templateValues = (n) => n.expressions.map(e => code.slice(e.start, e.end).replace(/\s+/g, ' ').slice(0, 80));

  // ── The English side of a choice: every text in it is shown to the reader ──
  function english(n) {
    if (!n) return;
    switch (n.type) {
      case 'Literal':
        if (isString(n) && /\p{L}/u.test(n.value)) { say(n.value, [], n.start, 'text'); wrap(n); }
        return;
      case 'TemplateLiteral':
        if (n.quasis.some(q => /\p{L}/u.test(q.value.cooked ?? ''))) { say(templateKey(n), templateValues(n), n.start, 'template'); tag(n); }
        n.expressions.forEach(english);
        return;
      case 'Identifier': if (n.name === 'en' || n.name === 'EN') wrap(n); return;
      case 'MemberExpression':
        if (!n.computed && nameOf(n.property) === 'en') { wrap(n); return; }
        english(n.object.type === 'ArrayExpression' ? n.object : null);
        any(n);
        return;
      case 'ConditionalExpression': {
        const t = langTest(n.test);
        any(n.test);
        if (t !== 'en') english(n.alternate); else any(n.alternate);
        if (t !== 'fr') english(n.consequent); else any(n.consequent);
        return;
      }
      case 'LogicalExpression':
        if (n.operator === '&&') any(n.left); else english(n.left);
        english(n.right);
        return;
      case 'BinaryExpression':
        if (n.operator === '+') { english(n.left); english(n.right); } else any(n);
        return;
      case 'ArrayExpression': n.elements.forEach(english); return;
      case 'SpreadElement': case 'AwaitExpression': english(n.argument); return;
      case 'SequenceExpression': english(n.expressions.at(-1)); return;
      case 'ObjectExpression':
        for (const q of n.properties) {
          if (q.type !== 'Property') { any(q); continue; }
          if (NOT_TEXT.has(keyName(q)) || /^(data-|on[A-Z])/.test(keyName(q))) any(q.value); else english(q.value);
        }
        return;
      case 'CallExpression': {
        const name = nameOf(n.callee);
        if (n.callee.type === 'Identifier' && name === 'tr' && n.arguments.length === 2) { any(n); return; }
        if (/^_?jsx(s|DEV)?$/.test(name)) {
          if (n.arguments[1]) english(n.arguments[1]);
          return;
        }
        // Already looked up by themselves.
        if (['loc', 'tx', 'gloss', 'txSource', 'sourceOf', 'htmlLang'].includes(name)) { n.arguments.forEach(a => any(a)); return; }
        // plural(n, 'lesson', 'lessons') says something; list.join(', ') does not, but its list does.
        if (n.callee.type === 'MemberExpression') { if (n.callee.object.type !== 'Identifier') english(n.callee.object); n.arguments.forEach(a => (isFn(a) ? english(a) : any(a))); return; }
        n.arguments.forEach(english);
        return;
      }
      case 'ArrowFunctionExpression': case 'FunctionExpression':
        n.params.forEach(q => any(q));
        if (n.body.type === 'BlockStatement') englishBlock(n.body); else english(n.body);
        return;
      default: any(n);
    }
  }
  function englishBlock(block) {
    for (const s of block.type === 'BlockStatement' ? block.body : [block]) englishStatement(s);
  }
  function englishStatement(s) {
    if (!s) return;
    switch (s.type) {
      case 'ReturnStatement': english(s.argument); return;
      case 'BlockStatement': englishBlock(s); return;
      case 'IfStatement': any(s.test); englishStatement(s.consequent); englishStatement(s.alternate); return;
      case 'VariableDeclaration': s.declarations.forEach(d => english(d.init)); return;
      case 'SwitchStatement': any(s.discriminant); s.cases.forEach(c => c.consequent.forEach(englishStatement)); return;
      case 'ExpressionStatement':
        if (s.expression.type === 'AssignmentExpression') english(s.expression.right); else any(s.expression);
        return;
      default: any(s);
    }
  }

  /** The English half of a pair of texts: its plain texts are read through TEXTS[lang]; its functions speak by themselves. */
  function englishHalf(n, pos) {
    if (!n) return;
    if (isString(n)) { if (/\p{L}/u.test(n.value)) say(n.value, [], pos ?? n.start, 'half'); return; }
    if (n.type === 'TemplateLiteral') { if (n.expressions.length === 0) say(templateKey(n), [], n.start, 'half'); else { say(templateKey(n), templateValues(n), n.start, 'half-template'); tag(n, '__lx_h'); } n.expressions.forEach(e => any(e)); return; }
    if (isFn(n)) { english(n); return; }
    if (n.type === 'ArrayExpression') { n.elements.forEach(e => englishHalf(e)); return; }
    if (n.type === 'ObjectExpression') {
      for (const q of n.properties) {
        if (q.type !== 'Property') { any(q); continue; }
        if (['id', 'key', 'topic', 'href', 'to', 'slug', 'icon', 'image', 'img', 'src', 'className', 'lang', 'fr', 'kind', 'variant', 'tone'].includes(keyName(q))) { any(q.value); continue; }
        englishHalf(q.value);
      }
      return;
    }
    if (n.type === 'ConditionalExpression') { any(n.test); englishHalf(n.consequent); englishHalf(n.alternate); return; }
    if (n.type === 'BinaryExpression' && n.operator === '+') { english(n); return; }
    any(n);
  }

  // ── Everything else ──
  function any(n, parent = null, owner = '') {
    if (!n || typeof n.type !== 'string') return;
    switch (n.type) {
      case 'ConditionalExpression': {
        const t = langTest(n.test);
        if (!t) break;
        if (t === 'fr') { any(n.consequent); english(n.alternate); } else { english(n.consequent); any(n.alternate); }
        return;
      }
      case 'LogicalExpression': {
        const t = langTest(n.left);
        if (n.operator === '&&' && t === 'en') { english(n.right); return; }
        break;
      }
      case 'IfStatement': {
        const t = langTest(n.test);
        if (!t) break;
        if (t === 'fr') { any(n.consequent); if (n.alternate) englishStatement(n.alternate); } else { englishStatement(n.consequent); any(n.alternate); }
        return;
      }
      case 'BlockStatement': {
        // if (fr) return 'Bonjour';  return 'Hello';
        for (let i = 0; i < n.body.length; i++) {
          const s = n.body[i];
          any(s);
          if (s.type === 'IfStatement' && !s.alternate && langTest(s.test) === 'fr' && alwaysLeaves(s.consequent)) {
            n.body.slice(i + 1).forEach(englishStatement);
            return;
          }
        }
        return;
      }
      case 'MemberExpression': {
        if (n.computed && !n.optional && n.property.type !== 'Literal') {
          const name = n.property.type === 'Identifier' ? n.property.name : n.property.type === 'MemberExpression' && !n.property.computed ? nameOf(n.property) : '';
          const target = parent && ((parent.type === 'AssignmentExpression' && parent.left === n) || parent.type === 'UpdateExpression' || (parent.type === 'UnaryExpression' && parent.operator === 'delete'));
          if (LANG_NAMES.has(name) && name !== 'l' && !target && !ADDRESS.test(namesIn(n.object)) && !ADDRESS.test(owner)) {
            any(n.object, n);
            edits.push({ start: n.start, end: n.start, text: '__lx_p(' });
            edits.push({ start: n.object.end, end: n.property.start, text: ', ' });
            edits.push({ start: n.property.end, end: n.end, text: ')' });
            return;
          }
        }
        break;
      }
      case 'VariableDeclarator':
        if (n.id.type === 'Identifier') {
          if (EN_OBJECT_NAMES.has(n.id.name) && n.init?.type === 'ObjectExpression') { englishHalf(n.init); return; }
          any(n.init, n, n.id.name);
          return;
        }
        break;
      case 'Property':
        if (!n.computed) { any(n.value, n, keyName(n)); return; }
        break;
      case 'ObjectExpression': {
        const en = prop(n, 'en');
        const fr = prop(n, 'fr');
        if (en && fr && !ADDRESS.test(owner)) {
          const address = isString(en.value) && /^[/#]/.test(en.value.value);
          if (!address) englishHalf(en.value);
          for (const q of n.properties) if (q !== en) any(q.type === 'Property' ? q.value : q);
          return;
        }
        for (const q of n.properties) any(q, n, owner);
        return;
      }
      case 'CallExpression':
        // b('English', 'Français'), read through tx().
        if (n.callee.type === 'Identifier' && n.callee.name === 'b' && n.arguments.length === 2) {
          const [en, fr] = n.arguments;
          if (isString(en) && isString(fr)) say(en.value, [], en.start, 'half');
        }
        // tr('English', 'Français'): the exam pages, shared with the portal (which is read in English or French).
        if (n.callee.type === 'Identifier' && n.callee.name === 'tr' && n.arguments.length === 2) {
          english(n.arguments[0]);
          any(n.arguments[1], n);
          return;
        }
        break;
      case 'ImportDeclaration': case 'ExportAllDeclaration': case 'TemplateElement': case 'Literal': case 'Identifier': return;
    }
    for (const k in n) {
      if (k === 'type' || k === 'start' || k === 'end') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(c => c && typeof c.type === 'string' && any(c, n));
      else if (v && typeof v.type === 'string') any(v, n);
    }
  }

  any(ast);
  return { edits, texts };
}

/** Applies the edits (insertions and small replacements that never overlap). */
export function applyEdits(code, edits) {
  // At one position: what closes comes first, then what opens, in the order found.
  const sorted = edits.map((e, i) => ({ ...e, i })).sort((a, b) => a.start - b.start || a.end - b.end || (a.text === ')' ? -1 : 0) - (b.text === ')' ? -1 : 0) || a.i - b.i);
  let out = '';
  let at = 0;
  for (const e of sorted) {
    if (e.start < at) throw new Error(`overlapping edits at ${e.start}`);
    out += code.slice(at, e.start) + e.text;
    at = e.end;
  }
  return out + code.slice(at);
}

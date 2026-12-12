/* La Tour (sample): the game. Plain JavaScript, no build step, no server.
   Sample for review only: not part of the website. */
(function () {
  'use strict';

  const FLOORS = window.LT_FLOORS;
  const app = document.getElementById('app');
  const live = document.getElementById('lt-live');
  const STORE = 'laTourSample.v1';
  const b = (en, fr) => ({ en, fr });

  /* Same level names and can-do texts as the site (learn/levels.ts). */
  const LEVEL = {
    A1: { name: b('Beginner', 'Débutant'), canDo: b('You understand and use everyday expressions and very simple sentences: introduce yourself, ask simple questions, understand numbers, prices and times.', 'Vous comprenez et utilisez des expressions familières et des phrases très simples : vous présenter, poser des questions simples, comprendre les nombres, les prix et l’heure.') },
    A2: { name: b('Elementary', 'Élémentaire'), canDo: b('You handle simple, routine exchanges: shopping, appointments, work, your past and your plans, and you understand short messages and announcements.', 'Vous gérez des échanges simples et habituels : achats, rendez-vous, travail, votre passé et vos projets, et vous comprenez des messages et des annonces courts.') },
    B1: { name: b('Intermediate', 'Intermédiaire'), canDo: b('You understand the main points of clear speech on familiar topics, tell a story, give your opinion with reasons and cope with most travel and work situations.', 'Vous comprenez l’essentiel d’un discours clair sur des sujets familiers, racontez une histoire, donnez votre avis avec des raisons et vous débrouillez dans la plupart des situations de voyage et de travail.') },
    B2: { name: b('Upper intermediate', 'Intermédiaire avancé'), canDo: b('You understand the main ideas of complex texts, interact fluently with native speakers and defend a point of view with clear, detailed arguments.', 'Vous comprenez les idées principales de textes complexes, échangez avec aisance avec des natifs et défendez un point de vue avec des arguments clairs et détaillés.') },
    C1: { name: b('Advanced', 'Avancé'), canDo: b('You understand long, demanding texts and implicit meaning, express yourself fluently and spontaneously, and use French effectively for work and study.', 'Vous comprenez des textes longs et exigeants et l’implicite, vous vous exprimez couramment et spontanément, et utilisez le français efficacement pour le travail et les études.') },
    C2: { name: b('Mastery', 'Maîtrise'), canDo: b('You understand virtually everything you hear or read, and express yourself with precision, distinguishing fine shades of meaning even in complex situations.', 'Vous comprenez pratiquement tout ce que vous lisez ou entendez, et vous vous exprimez avec précision en distinguant de fines nuances de sens, même dans des situations complexes.') },
  };

  const NEXT_ZERO = b('A1 courses: greetings, numbers, être and avoir, and the words of everyday life.', 'Cours A1 : les salutations, les nombres, être et avoir, et les mots du quotidien.');
  const NEXT = [
    b('A2 courses: the passé composé, the near future, shopping, appointments and directions.', 'Cours A2 : le passé composé, le futur proche, les achats, les rendez-vous et les directions.'),
    b('B1 courses: imparfait or passé composé, the conditional, relative pronouns and the world of work.', 'Cours B1 : imparfait ou passé composé, le conditionnel, les pronoms relatifs et le monde du travail.'),
    b('B2 courses: the subjunctive, the passive, connectors and how to defend a point of view.', 'Cours B2 : le subjonctif, le passif, les connecteurs et l’art de défendre un point de vue.'),
    b('C1 courses: concession, formal register, irony and implicit meaning.', 'Cours C1 : la concession, le registre soutenu, l’ironie et l’implicite.'),
    b('C2 courses: literary tenses, rare idioms and fast, familiar spoken French.', 'Cours C2 : les temps littéraires, les expressions rares et l’oral rapide et familier.'),
    b('You reached the top. Keep your French sharp with the reading library and the Tower of the day.', 'Vous êtes au sommet. Gardez votre français en forme avec la bibliothèque de lecture et la tour du jour.'),
  ];

  const SK = {
    listening: [b('Listening', 'Compréhension orale'), 'headphones', b('listening', 'compréhension orale')],
    reading: [b('Reading', 'Compréhension écrite'), 'book', b('reading', 'compréhension écrite')],
    grammar: [b('Grammar', 'Grammaire'), 'pen'],
    vocabulary: [b('Vocabulary', 'Vocabulaire'), 'chat'],
  };
  const TW = {
    order: [b('Word order', 'Ordre des mots'), 'bars'],
    mistake: [b('Find the mistake', 'Trouvez l’erreur'), 'search'],
    register: [b('Tone and register', 'Ton et registre'), 'mask'],
  };
  const PRAISE = ['Bien joué !', 'Exact !', 'Parfait !', 'Bravo !', 'Très bien !', 'Excellent !'];
  const ORDER = [2, 0, 3, 1, 4]; // grammar, listening, vocabulary, reading, twist

  /* ───────── state ───────── */
  const S = {
    lang: 'en', mode: 'full', screen: 'start', modal: null, R: null, best: {}, copied: false, toolsOpen: false,
    tools: { startFloor: 0, unlimited: false, noTimer: false, transcript: false },
  };
  try {
    const p = JSON.parse(localStorage.getItem(STORE) || '{}');
    if (p.lang === 'fr' || p.lang === 'en') S.lang = p.lang;
    S.best = p.best || {};
  } catch (e) { S.best = {}; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify({ lang: S.lang, best: S.best })); } catch (e) { /* private mode */ } }

  /* ───────── helpers ───────── */
  const t = (en, fr) => (S.lang === 'fr' ? fr : en);
  const tx = v => (v == null ? '' : typeof v === 'string' ? v : (v[S.lang] != null ? v[S.lang] : v.en));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = n => new Intl.NumberFormat(S.lang === 'fr' ? 'fr-FR' : 'en-US').format(n);
  const rnd = n => Math.floor(Math.random() * n);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  const band = lvl => (lvl[0] === 'A' ? 'is-a' : lvl[0] === 'C' ? 'is-c' : '');
  const comboMult = s => (s >= 10 ? 3 : s >= 6 ? 2 : s >= 3 ? 1.5 : 1);
  const fmtMult = m => (S.lang === 'fr' ? String(m).replace('.', ',') : String(m));
  const announce = msg => { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 30); };

  const fshort = i => t(['G', '1st', '2nd', '3rd', '4th', '5th'][i], ['RDC', '1er', '2e', '3e', '4e', '5e'][i]);
  const fname = i => tx(FLOORS[i].name);
  const theFloor = i => t('the ' + FLOORS[i].name.en.toLowerCase(), 'le ' + FLOORS[i].name.fr.toLowerCase());
  const onFloor = i => t('on the ' + FLOORS[i].name.en.toLowerCase(), 'au ' + FLOORS[i].name.fr.toLowerCase());
  const gateName = i => t(FLOORS[i].name.en + ' gate', 'La porte du ' + FLOORS[i].name.fr.toLowerCase());

  /* ───────── icons ───────── */
  const P = {
    heart: '<path stroke="none" fill="currentColor" d="M12 20.6s-7.4-4.5-9.4-9C1.2 8.2 3.3 4.6 6.9 4.6c2 0 3.4 1 4.1 2.2.7-1.2 2.1-2.2 4.1-2.2 3.6 0 5.7 3.6 4.3 7-2 4.5-9.4 9-9.4 9z"/>',
    star: '<path stroke="none" fill="currentColor" d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5L2.6 9.4l6.5-.8z"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><path d="M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z"/>',
    book: '<path d="M3 5.5C5 4.3 8 4 11 5.5v14C8 18 5 18.3 3 19.5zM21 5.5C19 4.3 16 4 13 5.5v14c3-1.5 6-1.2 8 0z"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    bars: '<path d="M4 7h10M4 12h16M4 17h7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    mask: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.2 1.8 3.5 1.8 3.5-1.8 3.5-1.8M9 9.5h.01M15 9.5h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    replay: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    skip: '<path d="M5 5l7 7-7 7M13 5l7 7-7 7"/>',
    door: '<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M4 21h16"/><path d="M14 12h.01"/>',
    play: '<path stroke="none" fill="currentColor" d="M8 5.5v13l10.5-6.5z"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    flame: '<path stroke="none" fill="currentColor" d="M12.5 2.5c.6 3.2 4.5 5 4.5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.9 2.4-5 .1 2 1 3.2 2.3 3.6-.4-3.3-.1-6 .8-8.6z"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>',
    compass: '<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  };
  const ico = n => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + P[n] + '</svg>';
  const starsHTML = (n, label) => '<span class="lt-stars" role="img" aria-label="' + esc(label || t(n + ' stars out of 3', n + ' étoiles sur 3')) + '">' + [0, 1, 2].map(i => '<span class="' + (i < n ? '' : 'is-off') + '">' + ico('star') + '</span>').join('') + '</span>';

  const FLAG = '<svg class="lt-flag" viewBox="0 0 64 60" aria-hidden="true"><path d="M20 58V7" stroke="#0b1733" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="5.5" r="3.5" fill="#e3a417"/><path d="M22 9h12v20H22z" fill="#183961"/><path d="M34 9h12v20H34z" fill="#fff" stroke="#e6e0d4"/><path d="M46 9h12v20H46z" fill="#a83342"/></svg>';
  const door = lvl => '<svg class="lt-door" viewBox="0 0 120 150" aria-hidden="true"><path d="M14 146V60a46 46 0 0 1 92 0v86z" fill="#0b1733" stroke="#f3c25a" stroke-width="3"/><path d="M26 140V64a34 34 0 0 1 68 0v76z" fill="#13295a" stroke="rgba(255,255,255,.16)" stroke-width="2"/><path d="M60 32v108" stroke="rgba(255,255,255,.16)" stroke-width="2"/><circle cx="52" cy="96" r="3.5" fill="#f3c25a"/><circle cx="68" cy="96" r="3.5" fill="#f3c25a"/><text x="60" y="60" text-anchor="middle" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="800" font-size="17" fill="#f3c25a">' + lvl + '</text><path d="M8 146h104" stroke="#f3c25a" stroke-width="3" stroke-linecap="round"/></svg>';

  /* ───────── audio (browser voice, stand-in for the real recordings) ───────── */
  let voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) { loadVoices(); window.speechSynthesis.onvoiceschanged = loadVoices; }
  function frVoice() {
    const fr = voices.filter(v => /^fr/i.test(v.lang));
    return fr.find(v => /fr[-_]FR/i.test(v.lang) && /natural|online|neural|google/i.test(v.name))
      || fr.find(v => /fr[-_]FR/i.test(v.lang)) || fr[0] || null;
  }
  let guard = 0;
  function playAudio(c) {
    if (!c || c.answered || !c.q.audio) return;
    const ss = window.speechSynthesis;
    loadVoices();
    // No speech at all, or voices are listed but none is French: show the text rather than an English accent.
    if (!ss || !window.SpeechSynthesisUtterance || (voices.length && !frVoice())) { c.audio = 'fail'; render(); startTimer(); return; }
    ss.cancel();
    const u = new SpeechSynthesisUtterance(c.q.audio);
    u.lang = 'fr-FR';
    const v = frVoice(); if (v) u.voice = v;
    u.rate = FLOORS[c.fi].rate || 1;
    let settled = false;
    const done = fail => {
      if (settled) return; settled = true; clearTimeout(guard);
      if (!S.R || S.R.cur !== c || c.answered) return;
      if (fail === 'blocked') { c.audio = 'idle'; render(); return; }
      c.audio = fail ? 'fail' : 'done';
      render(); startTimer();
    };
    u.onend = () => done(false);
    u.onerror = e => done(e.error === 'not-allowed' ? 'blocked' : (e.error === 'interrupted' || e.error === 'canceled') ? false : true);
    window.__ltUtter = u; // keeps a reference so the end event fires
    c.audio = 'playing'; c.plays++;
    clearTimeout(guard);
    guard = setTimeout(() => done(false), (c.q.audio.length / 12) / u.rate * 1000 + 3500);
    render();
    ss.speak(u);
  }
  function stopAudio() { clearTimeout(guard); try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }

  /* ───────── timer ───────── */
  let tick = 0, last = 0;
  function startTimer() {
    const c = S.R && S.R.cur; if (!c || c.answered) return;
    if (S.tools.noTimer) { c.timer = 'off'; paintTimer(); return; }
    c.timer = 'run'; last = performance.now();
    clearInterval(tick); tick = setInterval(onTick, 100); paintTimer();
  }
  function pauseTimer() { const c = S.R && S.R.cur; clearInterval(tick); tick = 0; if (c && c.timer === 'run') c.timer = 'paused'; }
  function resumeTimer() { const c = S.R && S.R.cur; if (c && c.timer === 'paused' && !c.answered) startTimer(); }
  function stopTimer() { clearInterval(tick); tick = 0; }
  function stopAll() { stopTimer(); stopAudio(); }
  function onTick() {
    const c = S.R && S.R.cur;
    if (!c || c.answered || c.timer !== 'run') { stopTimer(); return; }
    const now = performance.now(); c.left -= (now - last) / 1000; last = now;
    if (c.left <= 0) { c.left = 0; stopTimer(); answer(false, null, true); return; }
    paintTimer();
  }
  function timerHTML(c) {
    if (c.timer === 'off') return '<div class="lt-timer is-wait" title="' + esc(t('No timer (sample tool)', 'Sans chrono (outil d’exemple)')) + '"><span class="lt-timer-num">∞</span><div class="lt-timer-track"><div class="lt-timer-fill"></div></div></div>';
    const pct = Math.max(0, Math.min(100, (c.left / c.total) * 100));
    const sec = Math.ceil(c.left);
    const waiting = c.timer === 'wait' && !c.answered;
    const cls = waiting ? 'is-wait' : (c.left <= 5 && !c.answered ? 'is-low' : '');
    const label = waiting && c.q.audio ? t('The timer starts after the audio', 'Le chrono démarre après l’audio') : t(sec + ' seconds left', sec + ' secondes restantes');
    return '<div class="lt-timer ' + cls + '" title="' + esc(label) + '"><span class="lt-timer-num">' + sec + ' s</span><div class="lt-timer-track"><div class="lt-timer-fill" style="width:' + pct.toFixed(1) + '%"></div></div></div>';
  }
  function paintTimer() { const el = app.querySelector('.lt-timer'); if (el && S.R && S.R.cur) el.outerHTML = timerHTML(S.R.cur); }

  /* ───────── the climb ───────── */
  function newRun() {
    const daily = S.mode === 'daily';
    const sf = Number(S.tools.startFloor) || 0;
    return {
      daily, seed: daily ? hash('la-tour-' + today()) : 0, fi: sf, startFloor: sf,
      tooled: sf > 0 || S.tools.unlimited || S.tools.noTimer || S.tools.transcript,
      hearts: 3, score: 0, streak: 0, bestStreak: 0,
      helps: { hint: true, replay: true, skip: true },
      floors: FLOORS.map(() => ({ steps: [], mistakes: 0, passed: false, stars: 0, visited: false })),
      skills: { listening: [0, 0], reading: [0, 0], grammar: [0, 0], vocabulary: [0, 0] },
      answered: 0, right: 0, mistakes: [], reached: sf - 1,
      list: [], ci: 0, cur: null, t0: Date.now(), t1: 0, endWhy: '', newBest: false, prevBest: null,
    };
  }
  function pickChallenges(fi) {
    const ch = FLOORS[fi].challenges;
    if (S.R.daily) return [ch[(S.R.seed + fi * 3) % ch.length]];
    return ORDER.map(i => ch[i]);
  }
  function startClimb() { S.R = newRun(); startFloor(S.R.fi); }
  function startFloor(fi) {
    const R = S.R; R.fi = fi; R.list = pickChallenges(fi); R.ci = 0;
    nextStep();
  }
  function nextStep() {
    const R = S.R;
    if (R.ci < R.list.length) { const q = R.list[R.ci++]; ask(q, 'challenge'); return; }
    stopAll(); R.cur = null; S.screen = 'gate'; render(); window.scrollTo(0, 0);
  }
  function ask(q, kind) {
    stopAll();
    const R = S.R, f = FLOORS[R.fi];
    const total = f.time + (q.doc ? 20 : 0);
    const c = {
      q, kind, fi: R.fi, total, left: total, timer: 'wait', audio: q.audio ? 'idle' : 'none', plays: 0,
      answered: false, ok: false, given: null, timeout: false, skipped: false, pts: 0, done: false,
      fresh: true, footShown: false, removed: [], gone: [], placed: [], first: R.floors[R.fi].steps.length === 0 && kind === 'challenge',
    };
    if (q.kind === 'mcq') c.order = shuffle(q.options.map((_, i) => i));
    if (q.kind === 'order') {
      const all = q.words.map((w, i) => ({ w, id: i, extra: false })).concat((q.extra || []).map((w, i) => ({ w, id: 100 + i, extra: true })));
      const right = q.words.map((_, i) => i).join();
      let s, n = 0;
      do { s = shuffle(all); n++; } while (n < 20 && s.filter(x => !x.extra).map(x => x.id).join() === right);
      c.tiles = s;
    }
    R.cur = c; R.floors[R.fi].visited = true;
    S.screen = 'climb'; render(); window.scrollTo(0, 0);
    if (q.audio) setTimeout(() => { if (S.R && S.R.cur === c && c.audio === 'idle' && !S.modal) playAudio(c); }, 550);
    else startTimer();
  }
  const tileW = (c, id) => c.tiles.find(x => x.id === id).w;
  function answer(ok, given, timeout) {
    const R = S.R, c = R.cur; if (!c || c.answered) return;
    stopAll();
    c.answered = true; c.ok = ok; c.given = given; c.timeout = !!timeout;
    const fi = c.fi, q = c.q, F = R.floors[fi];
    R.answered++;
    const sk = R.skills[q.skill]; sk[1]++;
    if (ok) {
      R.right++; sk[0]++;
      R.streak++; R.bestStreak = Math.max(R.bestStreak, R.streak);
      if (c.kind === 'challenge') {
        const base = 100 * (fi + 1);
        const speed = S.tools.noTimer ? 0 : 0.5 * base * Math.max(0, c.left) / c.total;
        c.pts = Math.round((base + speed) * comboMult(R.streak) / 10) * 10;
      } else c.pts = 500 * (fi + 1);
      R.score += c.pts;
      c.praise = PRAISE[R.answered % PRAISE.length];
      announce(t('Right. ', 'Exact. ') + '+' + c.pts + ' points');
    } else {
      R.streak = 0; F.mistakes++;
      c.lostHeart = !S.tools.unlimited;
      if (c.lostHeart) R.hearts = Math.max(0, R.hearts - 1);
      R.mistakes.push({ q, fi, kind: c.kind, c });
      announce((timeout ? t('Time is up. ', 'Temps écoulé. ') : t('Not quite. ', 'Pas tout à fait. ')) + t('The answer: ', 'La réponse : ') + rightText(q));
    }
    F.steps.push({ kind: c.kind, res: ok ? 'ok' : 'no' });
    render();
  }
  function cont() {
    const R = S.R, c = R && R.cur; if (!c || !c.answered || c.done) return; c.done = true;
    if (c.kind === 'challenge') { if (R.hearts <= 0) { endClimb('hearts'); return; } nextStep(); return; }
    if (c.ok) { floorPassed(); return; }
    if (R.hearts <= 0) { endClimb('hearts'); return; }
    if (c.kind === 'gate') { ask(FLOORS[R.fi].backup, 'backup'); return; }
    endClimb('gate');
  }
  function floorPassed() {
    const R = S.R, F = R.floors[R.fi];
    F.passed = true; F.stars = F.mistakes === 0 ? 3 : F.mistakes === 1 ? 2 : 1;
    R.reached = R.fi;
    if (R.fi === FLOORS.length - 1) { endClimb('top'); return; }
    R.cur = null; S.screen = 'cleared'; render(); window.scrollTo(0, 0);
    announce(t(fname(R.fi) + ' cleared. ' + F.stars + ' stars.', fname(R.fi) + ' validé. ' + F.stars + ' étoiles.'));
  }
  function endClimb(why) {
    stopAll();
    const R = S.R; R.endWhy = why; R.t1 = Date.now(); S.modal = null;
    const key = R.daily ? 'daily' : 'full';
    const prev = S.best[key];
    R.prevBest = prev && (!R.daily || prev.date === today()) ? prev : null;
    const better = !R.prevBest || R.reached > R.prevBest.reached || (R.reached === R.prevBest.reached && R.score > R.prevBest.score);
    R.newBest = !R.tooled && better;
    if (R.newBest) { S.best[key] = { reached: R.reached, score: R.score, date: today() }; save(); }
    S.screen = 'end'; render(); window.scrollTo(0, 0);
  }

  /* answers as text, for feedback and review */
  function rightText(q) {
    if (q.kind === 'mcq') return tx(q.options[0]);
    if (q.kind === 'order') return q.words.join(' ');
    return q.fix;
  }
  function givenText(q, c) {
    if (c.timeout) return t('Time ran out', 'Temps écoulé');
    if (q.kind === 'mcq') return tx(q.options[c.given]);
    if (q.kind === 'order') return c.given.map(id => tileW(c, id)).join(' ');
    return q.words[c.given];
  }

  /* player actions */
  function pickOption(pos) {
    const c = S.R && S.R.cur; if (!c || c.answered || c.q.kind !== 'mcq') return;
    const idx = c.order[pos]; if (idx == null || c.removed.includes(idx)) return;
    answer(idx === 0, idx);
  }
  function pickWord(i) {
    const c = S.R && S.R.cur; if (!c || c.answered || c.q.kind !== 'mistake' || c.gone.includes(i)) return;
    answer(i === c.q.wrong, i);
  }
  function placeTile(id) {
    const c = S.R && S.R.cur; if (!c || c.answered || c.placed.includes(id) || c.gone.includes(id)) return;
    if (c.placed.length >= c.q.words.length) return;
    c.placed.push(id); render();
  }
  function removeTile(id) { const c = S.R && S.R.cur; if (!c || c.answered) return; c.placed = c.placed.filter(x => x !== id); render(); }
  function checkOrder() {
    const c = S.R && S.R.cur; if (!c || c.answered || c.q.kind !== 'order' || c.placed.length !== c.q.words.length) return;
    const said = c.placed.map(id => tileW(c, id)).join(' ');
    answer(said === c.q.words.join(' '), c.placed.slice());
  }
  function useHelp(kind) {
    const R = S.R, c = R && R.cur; if (!c || c.answered || !R.helps[kind]) return;
    const q = c.q;
    if (kind === 'hint') {
      if (q.kind === 'mcq') c.removed = shuffle(c.order.filter(i => i !== 0)).slice(0, 2);
      else if (q.kind === 'mistake') { const others = shuffle(q.words.map((_, i) => i).filter(i => i !== q.wrong)); c.gone = others.slice(0, Math.floor(others.length / 2)); }
      else if (q.kind === 'order') {
        c.gone = c.tiles.filter(x => x.extra).map(x => x.id); c.placed = [];
        for (let k = 0; k < Math.min(2, q.words.length - 1); k++) {
          const tile = c.tiles.find(x => !x.extra && !c.placed.includes(x.id) && x.w === q.words[k]);
          if (tile) c.placed.push(tile.id);
        }
      }
      R.helps.hint = false; announce(t('Indice used.', 'Indice utilisé.')); render(); return;
    }
    if (kind === 'replay') {
      if (!q.audio || c.audio === 'playing' || c.plays === 0 || c.audio === 'fail') return;
      R.helps.replay = false; pauseTimer(); playAudio(c); return;
    }
    if (kind === 'skip') {
      if (c.kind !== 'challenge') return;
      R.helps.skip = false; stopAll(); c.answered = true; c.skipped = true;
      R.floors[c.fi].steps.push({ kind: 'challenge', res: 'skip' });
      announce(t('Skipped.', 'Question passée.')); nextStep();
    }
  }

  /* ───────── views ───────── */
  const langHTML = () => '<div class="lt-lang" role="group" aria-label="Language / Langue"><button data-act="lang" data-arg="en" aria-pressed="' + (S.lang === 'en') + '">EN</button><button data-act="lang" data-arg="fr" aria-pressed="' + (S.lang === 'fr') + '">FR</button></div>';

  function towerHTML(mode) {
    const R = S.R; let rows = '';
    for (let i = FLOORS.length - 1; i >= 0; i--) {
      const f = FLOORS[i];
      let cls = band(f.level), right = '<span class="lt-level ' + band(f.level) + '">' + f.level + '</span>', tag = '';
      if (mode === 'climb') {
        const F = R.floors[i];
        if (i === R.fi) cls += ' is-here'; else if (i > R.fi) cls += ' is-locked';
        if (F.passed) right = starsHTML(F.stars);
        else if (i < R.startFloor) right = '<span class="lt-tag">' + t('skipped', 'sauté') + '</span>';
      } else {
        const best = S.best.full;
        if (best && best.reached === i) { cls += ' is-best'; tag = '<span class="lt-tag">' + t('Your best', 'Record') + '</span>'; }
      }
      rows += '<div class="lt-floor ' + cls + '"><span class="lt-fnum">' + fshort(i) + '</span><span class="lt-fname">' + esc(tx(f.room)) + '<small>' + esc(tx(LEVEL[f.level].name)) + '</small></span><span class="lt-fright">' + tag + right + '</span></div>';
    }
    return '<div class="lt-tower" aria-hidden="' + (mode === 'climb') + '">' + FLAG + rows + '<div class="lt-ground"></div></div>';
  }

  function heartsHTML() {
    const R = S.R;
    if (S.tools.unlimited) return '<span class="lt-hearts" title="' + esc(t('Unlimited hearts (sample tool)', 'Cœurs illimités (outil d’exemple)')) + '"><span>' + ico('heart') + '</span><span class="lt-inf">∞</span></span>';
    let h = '';
    for (let i = 0; i < 3; i++) {
      const lost = i >= R.hearts;
      const pop = lost && i === R.hearts && S.screen === 'climb' && R.cur && R.cur.answered && R.cur.lostHeart;
      h += '<span class="' + (lost ? 'is-lost' : '') + (pop ? ' is-pop' : '') + '">' + ico('heart') + '</span>';
    }
    return '<span class="lt-hearts" role="img" aria-label="' + esc(t(R.hearts + ' hearts left', R.hearts + ' cœurs restants')) + '">' + h + '</span>';
  }

  function stepsHTML() {
    const R = S.R, F = R.floors[R.fi], c = R.cur;
    const ch = F.steps.filter(s => s.kind === 'challenge');
    let html = '';
    for (let i = 0; i < R.list.length; i++) {
      let cls = '';
      if (i < ch.length) cls = ch[i].res === 'ok' ? 'is-ok' : ch[i].res === 'skip' ? 'is-skip' : 'is-no';
      else if (S.screen === 'climb' && c && c.kind === 'challenge' && i === ch.length) cls = 'is-now';
      html += '<span class="lt-step ' + cls + '"></span>';
    }
    const g = F.steps.filter(s => s.kind !== 'challenge');
    const dc = g.some(s => s.res === 'ok') ? 'is-ok' : (S.screen === 'gate' || (S.screen === 'climb' && c && c.kind !== 'challenge')) ? 'is-now' : g.length ? 'is-no' : '';
    html += '<span class="lt-step-door ' + dc + '">' + ico('door') + '</span>';
    const label = t('Challenge ' + Math.min(ch.length + 1, R.list.length) + ' of ' + R.list.length + ', then the gate', 'Défi ' + Math.min(ch.length + 1, R.list.length) + ' sur ' + R.list.length + ', puis la porte');
    return '<div class="lt-steps" role="img" aria-label="' + esc(label) + '">' + html + '</div>';
  }

  function barHTML() {
    const R = S.R, f = FLOORS[R.fi], c = R.cur;
    let combo = '';
    if (R.streak >= 3) {
      const m = comboMult(R.streak);
      const bump = S.screen === 'climb' && c && c.answered && c.ok && comboMult(R.streak - 1) !== m;
      combo = '<span class="lt-combo' + (bump ? ' is-up' : '') + '" title="' + esc(t(R.streak + ' right in a row', R.streak + ' bonnes réponses d’affilée')) + '">' + ico('flame') + ' ×' + fmtMult(m) + '</span>';
    }
    const plus = S.screen === 'climb' && c && c.answered && c.ok ? '<span class="lt-plus" aria-hidden="true">+' + num(c.pts) + '</span>' : '';
    return '<header class="lt-bar"><div class="lt-wrap lt-bar-in">'
      + '<button class="lt-iconbtn" data-act="quit" aria-label="' + esc(t('Leave the climb', 'Quitter l’ascension')) + '">' + ico('x') + '</button>'
      + '<div class="lt-bar-mid"><div class="lt-bar-floor"><span class="lt-fl-long">' + esc(fname(R.fi)) + '</span><span class="lt-fl-short">' + fshort(R.fi) + '</span> · ' + f.level + '<small>' + esc(tx(f.room)) + '</small></div><div class="lt-bar-sub">' + stepsHTML() + combo + '</div></div>'
      + '<div class="lt-bar-right">' + heartsHTML() + '<div class="lt-score">' + num(R.score) + '<small>points</small>' + plus + '</div>' + langHTML() + '</div>'
      + '</div></header>';
  }

  function audioHTML(c) {
    const R = S.R, st = c.audio;
    const L = st === 'playing' ? [t('Listening…', 'Écoute en cours…'), t('Listen carefully: the audio plays once.', 'Écoutez bien : l’audio passe une fois.')]
      : st === 'idle' ? [t('Press play', 'Appuyez sur lecture'), t('The timer starts after the audio.', 'Le chrono démarre après l’audio.')]
      : st === 'fail' ? [t('Audio not available', 'Audio indisponible'), t('This browser has no French voice, so the text is shown below. Open the sample in Chrome or Edge to hear it.', 'Ce navigateur n’a pas de voix française : le texte est affiché ci-dessous. Ouvrez l’exemple dans Chrome ou Edge pour l’entendre.')]
      : [t('Audio played', 'Audio écouté'), c.answered ? '' : R.helps.replay ? t('Use Réécoute to hear it once more.', 'Utilisez Réécoute pour l’entendre encore une fois.') : t('Your Réécoute is already used.', 'Votre Réécoute est déjà utilisée.')];
    const hs = [9, 16, 24, 12, 26, 14, 18];
    return '<div class="lt-audio' + (st === 'playing' ? ' is-playing' : '') + '">'
      + '<button class="lt-play" data-act="play" ' + (st === 'idle' ? '' : 'disabled') + ' aria-label="' + esc(t('Play the audio', 'Écouter l’audio')) + '">' + ico('play') + '</button>'
      + '<div class="lt-wave" aria-hidden="true">' + hs.map(h => '<i style="height:' + h + 'px"></i>').join('') + '</div>'
      + '<div class="lt-audio-label" aria-live="polite"><b>' + L[0] + '</b>' + L[1] + '</div></div>';
  }

  function optionsHTML(c) {
    const q = c.q, fr = typeof q.options[0] === 'string';
    return '<div class="lt-options' + (fr ? ' is-fr' : '') + '" role="group" aria-label="' + esc(t('Answers', 'Réponses')) + '"' + (fr ? ' lang="fr"' : '') + '>' + c.order.map((idx, pos) => {
      const removed = c.removed.includes(idx);
      let cls = '', mark = '';
      if (c.answered) {
        if (idx === 0) { cls = 'is-ok'; mark = ico('check'); }
        else if (idx === c.given && !c.timeout) { cls = 'is-no'; mark = ico('x'); }
        else cls = 'is-dim';
      } else if (removed) cls = 'is-removed';
      return '<button class="lt-option ' + cls + '" data-act="opt" data-arg="' + pos + '" ' + (c.answered || removed ? 'disabled' : '') + '><kbd>' + (pos + 1) + '</kbd><span>' + esc(tx(q.options[idx])) + '</span><span class="lt-opt-mark">' + mark + '</span></button>';
    }).join('') + '</div>';
  }

  function orderHTML(c) {
    const q = c.q;
    const slots = c.placed.length
      ? c.placed.map(id => '<button class="lt-tile" data-act="untile" data-arg="' + id + '" ' + (c.answered ? 'disabled' : '') + '>' + esc(tileW(c, id)) + '</button>').join('')
      : '<span class="lt-slots-empty">' + t('Tap the words in the right order.', 'Touchez les mots dans le bon ordre.') + '</span>';
    const bank = c.tiles.map(x => {
      const used = c.placed.includes(x.id), gone = c.gone.includes(x.id);
      return '<button class="lt-tile' + (used ? ' is-used' : '') + (gone ? ' is-gone' : '') + '" data-act="tile" data-arg="' + x.id + '" ' + (used || gone || c.answered ? 'disabled' : '') + (used ? ' aria-hidden="true" tabindex="-1"' : '') + '>' + esc(x.w) + '</button>';
    }).join('');
    const meaning = S.lang === 'en' && q.tr ? '<p class="lt-answer-line">Meaning: <i>' + esc(q.tr.en) + '</i></p>' : '';
    const ready = c.placed.length === q.words.length;
    const right = c.answered && !c.ok ? '<p class="lt-fix" lang="fr">' + ico('check') + ' ' + esc(q.words.join(' ')) + '</p>' : '';
    const actions = c.answered ? '' : '<div class="lt-row"><button class="lt-btn is-small" data-act="check" ' + (ready ? '' : 'disabled') + '>' + t('Check', 'Valider') + '</button><button class="lt-btn is-small is-ghost" data-act="clear" ' + (c.placed.length ? '' : 'disabled') + '>' + t('Clear', 'Effacer') + '</button></div>';
    return meaning + '<div class="lt-slots' + (c.answered ? (c.ok ? ' is-ok' : ' is-no') : '') + '" lang="fr">' + slots + '</div>' + right + (c.answered ? '' : '<div class="lt-bank" lang="fr">' + bank + '</div>') + actions;
  }

  function mistakeHTML(c) {
    const q = c.q;
    const words = q.words.map((w, i) => {
      let cls = '';
      if (c.answered) cls = i === q.wrong ? (c.ok ? 'is-found' : 'is-wrong') : (i === c.given ? 'is-picked' : '');
      else if (c.gone.includes(i)) cls = 'is-gone';
      return '<button class="lt-word ' + cls + '" data-act="word" data-arg="' + i + '" ' + (c.answered || c.gone.includes(i) ? 'disabled' : '') + '>' + esc(w) + '</button>';
    }).join('');
    const fix = c.answered ? '<p class="lt-fix" lang="fr">' + ico('check') + ' ' + esc(q.fix) + '</p>' : '';
    return '<div class="lt-words" lang="fr">' + words + '</div>' + fix;
  }

  function helpsHTML(c) {
    const R = S.R, q = c.q, H = R.helps;
    const btn = (k, icon, name, desc, can) => {
      const used = !H[k];
      return '<button class="lt-help" data-act="help" data-arg="' + k + '" ' + (used || !can ? 'disabled' : '') + '>' + ico(icon) + ' ' + name + ' <small>' + (used ? t('used', 'utilisé') : desc) + '</small></button>';
    };
    return '<div class="lt-helps">'
      + btn('hint', 'bulb', 'Indice', q.kind === 'order' ? t('2 words placed', '2 mots placés') : q.kind === 'mistake' ? t('half the words removed', 'la moitié des mots retirés') : t('2 fewer answers', '2 réponses en moins'), !c.answered)
      + btn('replay', 'replay', 'Réécoute', t('listening only', 'écoute seulement'), !c.answered && !!q.audio && c.plays > 0 && c.audio !== 'playing' && c.audio !== 'fail')
      + btn('skip', 'skip', 'Passe', c.kind === 'challenge' ? t('skip this one', 'passer celle-ci') : t('not on gates', 'pas aux portes'), !c.answered && c.kind === 'challenge')
      + '<span class="lt-helps-note">' + t('Each help: once per climb', 'Chaque aide : une fois par ascension') + '</span></div>';
  }

  function cardHTML(c) {
    const R = S.R, q = c.q, f = FLOORS[c.fi];
    let chips = '';
    if (c.kind === 'gate') chips += '<span class="lt-skill is-gate">' + ico('door') + ' ' + esc(gateName(c.fi)) + '</span>';
    if (c.kind === 'backup') chips += '<span class="lt-skill is-second">' + ico('replay') + ' ' + t('Second chance', 'Seconde chance') + '</span>';
    if (q.twist && c.kind === 'challenge') chips += '<span class="lt-skill is-twist">' + ico(TW[q.twist][1]) + ' ' + tx(TW[q.twist][0]) + '</span>';
    else chips += '<span class="lt-skill">' + ico(SK[q.skill][1]) + ' ' + tx(SK[q.skill][0]) + '</span>';
    const ribbon = c.first ? '<div class="lt-ribbon">' + ico('up') + ' <b>' + esc(fname(c.fi)) + '</b> · ' + esc(tx(f.room)) + ' <span class="lt-level ' + band(f.level) + '">' + f.level + '</span></div>' : '';
    const note = c.kind === 'backup' ? '<p class="lt-note">' + t('The door did not open, but you have one more chance. Pass this question to go up.', 'La porte ne s’est pas ouverte, mais vous avez encore une chance. Réussissez cette question pour monter.') + '</p>' : '';
    let body = '';
    if (q.audio) {
      body += audioHTML(c);
      if (S.tools.transcript || c.audio === 'fail' || c.answered) {
        const lbl = c.answered ? t('What was said', 'Ce qui a été dit') : c.audio === 'fail' ? t('The text', 'Le texte') : t('Sample tool: the audio text', 'Outil d’exemple : le texte de l’audio');
        body += '<div class="lt-transcript" lang="fr"><small>' + lbl + '</small>« ' + esc(q.audio) + ' »</div>';
      }
    }
    if (q.doc) body += '<div class="lt-doc" lang="fr"><div class="lt-doc-head">' + ico('doc') + ' ' + esc(tx(q.doc.title)) + '</div><div class="lt-doc-body">' + esc(q.doc.text) + '</div></div>';
    if (q.picture) body += '<div class="lt-pic" role="img" aria-label="' + esc(t('Picture', 'Image')) + '">' + q.picture + '</div>';
    if (q.fr) {
      const parts = q.fr.split('___');
      body += '<p class="lt-fr" lang="fr">' + esc(parts[0]) + '<span class="lt-gap' + (c.answered ? ' is-ok' : '') + '">' + (c.answered ? esc(tx(q.options[0])) : '&nbsp;') + '</span>' + esc(parts[1] || '') + '</p>';
    }
    if (q.kind === 'mcq') body += optionsHTML(c);
    if (q.kind === 'order') body += orderHTML(c);
    if (q.kind === 'mistake') body += mistakeHTML(c);
    return ribbon + '<article class="lt-card' + (c.kind !== 'challenge' ? ' is-gate' : '') + (c.fresh ? ' lt-enter' : '') + '" aria-labelledby="lt-q">'
      + '<div class="lt-qhead"><div class="lt-chips">' + chips + '</div>' + timerHTML(c) + '</div>'
      + note + '<h2 class="lt-prompt" id="lt-q" tabindex="-1">' + esc(tx(q.prompt)) + '</h2>' + body + helpsHTML(c) + '</article>';
  }

  function footHTML(c) {
    if (!c.answered || c.skipped) return '';
    const R = S.R, q = c.q, gate = c.kind !== 'challenge';
    let title, detail, btn = t('Continue', 'Continuer');
    if (c.ok) {
      title = gate ? t('The door opens!', 'La porte s’ouvre !') : c.praise;
      detail = '+' + num(c.pts) + ' points';
      if (!gate && R.streak >= 3) detail += ' · Combo ×' + fmtMult(comboMult(R.streak)) + ' (' + t(R.streak + ' in a row', R.streak + ' d’affilée') + ')';
      if (gate) detail += ' · ' + t('Level ' + FLOORS[c.fi].level + ' reached.', 'Niveau ' + FLOORS[c.fi].level + ' atteint.');
      if (gate && c.fi === FLOORS.length - 1) btn = t('See my result', 'Voir mon résultat');
    } else {
      title = c.timeout ? t('Time’s up', 'Temps écoulé') : t('Not quite', 'Pas tout à fait');
      detail = '<span class="lt-right-answer">' + t('Answer: ', 'Réponse : ') + esc(rightText(q)) + (/[.!?…»]$/.test(rightText(q)) ? '' : '.') + '</span> ' + esc(tx(q.explain));
      if (c.lostHeart) detail += ' <b class="lt-lost">−1 ' + ico('heart') + '</b>';
      if (R.hearts <= 0 || c.kind === 'backup') btn = t('See my result', 'Voir mon résultat');
      else if (c.kind === 'gate') { btn = t('Second chance', 'Seconde chance'); }
    }
    return '<div class="lt-foot ' + (c.ok ? 'is-ok' : 'is-no') + (c.footShown ? ' is-on' : '') + '"><div class="lt-foot-in">'
      + '<div class="lt-foot-ico">' + ico(c.ok ? 'check' : 'x') + '</div>'
      + '<div class="lt-foot-text"><b>' + title + '</b><p>' + detail + '</p></div>'
      + '<button class="lt-btn ' + (c.ok ? 'is-ok' : 'is-no') + '" data-act="next">' + btn + '</button></div></div>';
  }

  function climbHTML() {
    const R = S.R, c = R.cur;
    return barHTML() + '<main class="lt-wrap lt-climb"><aside class="lt-side">' + towerHTML('climb')
      + '<p class="lt-side-note">' + (R.daily ? t('Tower of the day · 2 questions per floor', 'Tour du jour · 2 questions par étage') : t('5 challenges, then the gate', '5 défis, puis la porte')) + '</p></aside>'
      + '<section>' + cardHTML(c) + '</section></main>' + footHTML(c);
  }

  function gateHTML() {
    const R = S.R, i = R.fi, f = FLOORS[i], q = f.gate, top = i === FLOORS.length - 1;
    const secs = f.time + (q.doc ? 20 : 0);
    const skill = tx(SK[q.skill][2]);
    const text = top
      ? t('One exam-style ' + skill + ' question. Pass it to reach the top of the tower.', 'Une question type examen en ' + skill + '. Réussissez-la pour atteindre le sommet de la tour.')
      : t('One exam-style ' + skill + ' question. Pass it and the lift takes you up to ' + theFloor(i + 1) + '.', 'Une question type examen en ' + skill + '. Réussissez-la et l’ascenseur vous monte ' + onFloor(i + 1) + '.');
    return barHTML() + '<div class="lt-center is-bar"><section class="lt-gate" aria-labelledby="lt-gt">'
      + '<span class="lt-kicker">' + t('Floor ' + (i + 1) + ' of 6', 'Étage ' + (i + 1) + ' sur 6') + ' · ' + f.level + '</span>' + door(f.level)
      + '<h2 id="lt-gt">' + esc(gateName(i)) + '</h2><p>' + text + '</p>'
      + '<div class="lt-gate-rules"><span>' + ico(SK[q.skill][1]) + ' ' + tx(SK[q.skill][0]) + '</span><span>' + ico('clock') + ' ' + secs + ' s</span><span>' + ico('star') + ' +' + num(500 * (i + 1)) + ' points</span><span>' + ico('heart') + ' ' + t('A miss costs a heart, then you get a second chance', 'Une erreur coûte un cœur, puis vous avez une seconde chance') + '</span></div>'
      + '<button class="lt-btn is-gold" data-act="gate-open" data-primary data-autofocus>' + ico('door') + ' ' + t('Open the door', 'Ouvrir la porte') + '</button>'
      + '</section></div>';
  }

  function clearedHTML() {
    const R = S.R, i = R.fi, F = R.floors[i], f = FLOORS[i];
    const line = F.stars === 3 ? t('No mistake on this floor: three stars.', 'Aucune erreur à cet étage : trois étoiles.')
      : F.stars === 2 ? t('One mistake on this floor: two stars.', 'Une erreur à cet étage : deux étoiles.')
      : t('Floor passed: one star. Fewer mistakes, more stars.', 'Étage validé : une étoile. Moins d’erreurs, plus d’étoiles.');
    let stops = '';
    for (let k = 0; k < FLOORS.length; k++) {
      stops += '<div class="lt-stop' + (k <= i ? ' is-done' : '') + (k === i + 1 ? ' is-next' : '') + '" style="bottom:' + (12 + k * 38) + 'px"><b>' + fshort(k) + '</b>' + FLOORS[k].level + ' · ' + esc(tx(FLOORS[k].room)) + (k <= i ? ' ' + ico('check') : '') + '</div>';
    }
    const big = [0, 1, 2].map(k => '<span class="' + (k < F.stars ? 'is-on' : '') + '">' + ico('star') + '</span>').join('');
    return barHTML() + '<div class="lt-center is-bar"><section class="lt-cleared" aria-labelledby="lt-ct">'
      + '<span class="lt-kicker">' + t('Level ' + f.level + ' reached', 'Niveau ' + f.level + ' atteint') + '</span>'
      + '<h2 id="lt-ct">' + esc(t(f.name.en + ' cleared!', f.name.fr + ' validé !')) + '</h2>'
      + '<div class="lt-bigstars" role="img" aria-label="' + esc(t(F.stars + ' stars out of 3', F.stars + ' étoiles sur 3')) + '">' + big + '</div>'
      + '<p class="lt-lead">' + line + '</p>'
      + '<div class="lt-cleared-stats"><span>' + num(R.score) + ' points</span><span>' + t('Best combo: ', 'Meilleur combo : ') + R.bestStreak + '</span><span>' + t('Hearts: ', 'Cœurs : ') + (S.tools.unlimited ? '∞' : R.hearts) + '</span></div>'
      + '<div class="lt-lift-wrap"><div class="lt-shaft" aria-hidden="true"><div class="lt-shaft-line"></div>' + stops + '<div class="lt-cabin" style="bottom:' + (14 + i * 38) + 'px">' + ico('up') + '</div></div></div>'
      + '<button class="lt-btn" data-act="lift" data-primary data-autofocus>' + ico('up') + ' ' + t('Take the lift to ' + theFloor(i + 1), 'Prendre l’ascenseur jusqu’' + onFloor(i + 1)) + '</button>'
      + '</section></div>';
  }

  function startHTML() {
    const bf = S.best.full, bd = S.best.daily, td = today();
    const lvlName = r => (r >= 0 ? fname(r) + ' · ' + FLOORS[r].level : t('Not yet A1', 'Pas encore A1'));
    const best = bf
      ? '<b>' + t('Your best climb', 'Votre meilleure ascension') + '</b><small>' + esc(lvlName(bf.reached)) + ' · ' + num(bf.score) + ' points</small>'
      : '<b>' + t('No climb yet', 'Aucune ascension pour l’instant') + '</b><small>' + t('Your best floor and score will show here.', 'Votre meilleur étage et votre score s’afficheront ici.') + '</small>';
    const daily = bd && bd.date === td ? t('Done today: ', 'Faite aujourd’hui : ') + lvlName(bd.reached) : t('12 questions · about 5 min · same for everyone today', '12 questions · environ 5 min · la même pour tous aujourd’hui');
    let floorsOpt = '';
    for (let i = 0; i < FLOORS.length; i++) floorsOpt += '<option value="' + i + '"' + (Number(S.tools.startFloor) === i ? ' selected' : '') + '>' + esc(fname(i) + ' · ' + FLOORS[i].level) + '</option>';
    const chk = k => (S.tools[k] ? ' checked' : '');
    return '<div class="lt-wrap lt-start">'
      + '<div class="lt-start-top"><span class="lt-back" title="' + esc(t('In the real game, this goes back to the games page.', 'Dans le vrai jeu, ce lien ramène à la page des jeux.')) + '">' + ico('left') + ' ' + t('Games', 'Jeux') + '</span>'
      + '<div class="lt-right"><span class="lt-pill is-sample">' + ico('flask') + ' ' + t('Sample for review, not on the website', 'Exemple à valider, pas sur le site') + '</span>' + langHTML() + '</div></div>'
      + '<div class="lt-hero"><div>'
      + '<div class="lt-kicker">' + t('Game · Level challenge', 'Jeu · Défi de niveau') + '</div>'
      + '<h1 class="lt-title">La Tour</h1>'
      + '<p class="lt-sub">' + t('Climb from A1 to C2', 'De A1 à C2, jusqu’au sommet') + '</p>'
      + '<p class="lt-lead">' + t('Six floors, from beginner to mastery. Answer quick challenges, pass the gate of each floor and climb as high as your French can take you. The floor you reach is your level.', 'Six étages, du débutant à la maîtrise. Relevez des défis rapides, franchissez la porte de chaque étage et montez aussi haut que votre français vous le permet. L’étage atteint, c’est votre niveau.') + '</p>'
      + '<div class="lt-best"><span class="lt-best-ico">' + ico('trophy') + '</span><span>' + best + '</span></div>'
      + '<div class="lt-modes" role="group" aria-label="' + esc(t('Mode', 'Mode')) + '">'
      + '<button class="lt-mode" data-act="mode" data-arg="full" aria-pressed="' + (S.mode === 'full') + '"><b>' + t('Full climb', 'Ascension complète') + '</b><span>' + t('36 questions · 12 to 18 min', '36 questions · 12 à 18 min') + '</span></button>'
      + '<button class="lt-mode" data-act="mode" data-arg="daily" aria-pressed="' + (S.mode === 'daily') + '"><b>' + t('Tower of the day', 'La tour du jour') + '</b><span>' + esc(daily) + '</span></button></div>'
      + '<div class="lt-play-row"><button class="lt-btn" data-act="start" data-primary>' + ico('up') + ' ' + t('Start the climb', 'Commencer l’ascension') + '</button></div>'
      + '<p class="lt-voice">' + ico('headphones') + ' ' + t('In this sample, listening uses your browser’s French voice. The real game will use natural French voices.', 'Dans cet exemple, l’écoute utilise la voix française de votre navigateur. Le vrai jeu utilisera des voix françaises naturelles.') + '</p>'
      + '</div>' + towerHTML('start') + '</div>'
      + '<div class="lt-rules">'
      + '<div class="lt-rule"><span class="lt-hearts">' + ico('heart') + ico('heart') + ico('heart') + '</span><b>' + t('3 hearts', '3 cœurs') + '</b><p>' + t('For the whole climb. A wrong answer or running out of time costs one.', 'Pour toute l’ascension. Une erreur ou un temps écoulé en coûte un.') + '</p></div>'
      + '<div class="lt-rule"><span class="lt-rule-ico">' + ico('door') + '</span><b>' + t('A gate on every floor', 'Une porte à chaque étage') + '</b><p>' + t('One exam-style question. Pass it to go up. Miss it and you get one second chance.', 'Une question type examen. Réussissez-la pour monter. Ratée, vous avez une seconde chance.') + '</p></div>'
      + '<div class="lt-rule"><span class="lt-rule-ico" style="color:var(--streak)">' + ico('flame') + '</span><b>' + t('Combo and speed', 'Combo et vitesse') + '</b><p>' + t('3 right in a row: ×1.5, 6: ×2, 10: ×3. Fast answers earn up to 50% more.', '3 bonnes d’affilée : ×1,5, 6 : ×2, 10 : ×3. Répondre vite rapporte jusqu’à 50 % de plus.') + '</p></div>'
      + '<div class="lt-rule"><span class="lt-rule-ico">' + ico('bulb') + '</span><b>' + t('Three helps', 'Trois aides') + '</b><p>' + t('Indice, Réécoute and Passe: each one once per climb.', 'Indice, Réécoute et Passe : chacune une fois par ascension.') + '</p></div>'
      + '</div>'
      + '<details class="lt-tools"' + (S.toolsOpen ? ' open' : '') + '><summary>' + ico('flask') + ' ' + t('Sample tools, for your review (not in the real game)', 'Outils d’exemple, pour votre revue (pas dans le vrai jeu)') + '</summary><div class="lt-tools-grid">'
      + '<label>' + t('Start at', 'Commencer à') + ' <select data-tool="startFloor">' + floorsOpt + '</select></label>'
      + '<label><input type="checkbox" data-tool="unlimited"' + chk('unlimited') + '> ' + t('Unlimited hearts', 'Cœurs illimités') + '</label>'
      + '<label><input type="checkbox" data-tool="noTimer"' + chk('noTimer') + '> ' + t('No timer', 'Sans chrono') + '</label>'
      + '<label><input type="checkbox" data-tool="transcript"' + chk('transcript') + '> ' + t('Show the audio text', 'Afficher le texte des audios') + '</label>'
      + '<button class="lt-linkbtn" data-act="reset-best">' + t('Reset best results', 'Effacer les records') + '</button>'
      + '</div></details></div>';
  }

  function shareText() {
    const R = S.R;
    const lvl = R.reached >= 0 ? FLOORS[R.reached].level : t('not yet A1', 'pas encore A1');
    let s = 'La Tour 🗼 ' + lvl + ' · ' + num(R.score) + ' pts' + (R.daily ? ' · ' + t('Tower of the day', 'Tour du jour') + ' ' + today() : '') + '\n';
    for (let i = R.startFloor; i < FLOORS.length; i++) {
      const F = R.floors[i]; if (!F.visited) break;
      const dots = F.steps.filter(x => x.kind === 'challenge').map(x => (x.res === 'ok' ? '🟩' : x.res === 'skip' ? '⬜' : '🟥')).join('');
      const g = F.steps.filter(x => x.kind !== 'challenge');
      s += fshort(i) + ' ' + dots + (g.length ? ' 🚪' + g.map(x => (x.res === 'ok' ? '✅' : '❌')).join('') : '') + '\n';
    }
    return s.trim();
  }

  function endHTML() {
    const R = S.R, r = R.reached, at = R.fi, lvl = r >= 0 ? FLOORS[r].level : null;
    const why = {
      top: t('Summit reached', 'Sommet atteint'),
      hearts: t('Out of hearts ' + onFloor(at), 'Plus de cœurs ' + onFloor(at)),
      gate: t('The ' + gateName(at).toLowerCase() + ' stayed closed', gateName(at) + ' est restée fermée'),
      quit: t('Climb stopped ' + onFloor(at), 'Ascension arrêtée ' + onFloor(at)),
    }[R.endWhy];
    const title = R.endWhy === 'top' ? t('You reached the top of the tower!', 'Vous avez atteint le sommet de la tour !')
      : lvl ? t('Your level today: ' + lvl, 'Votre niveau aujourd’hui : ' + lvl) : t('Not yet A1', 'Pas encore A1');
    const levelBlock = lvl
      ? '<div class="lt-result-level"><span class="lt-level ' + band(lvl) + '">' + lvl + '</span><b>' + tx(LEVEL[lvl].name) + '</b></div><p>' + tx(LEVEL[lvl].canDo) + '</p>'
      : '<p>' + t('The ground floor gate is the first step. Start with the A1 courses and come back: you will pass it soon.', 'La porte du rez-de-chaussée est la première marche. Commencez par les cours A1 et revenez : vous la passerez bientôt.') + '</p>';
    let bestLine = '';
    if (R.newBest) bestLine = '<span class="lt-newbest">' + ico('trophy') + '&nbsp;' + t('New best!', 'Nouveau record !') + '</span>';
    else if (R.tooled) bestLine = '<small class="lt-tooled">' + t('Sample tools were on, so this climb is not saved as a best.', 'Des outils d’exemple étaient activés : cette ascension n’est pas enregistrée comme record.') + '</small>';
    else if (R.prevBest) bestLine = '<small class="lt-tooled">' + t('Your best: ', 'Votre record : ') + num(R.prevBest.score) + ' points</small>';
    const secs = Math.round((R.t1 - R.t0) / 1000);
    const time = Math.floor(secs / 60) + ' min ' + String(secs % 60).padStart(2, '0') + ' s';

    // skills chart
    const skills = ['listening', 'reading', 'grammar', 'vocabulary'];
    const rows = skills.map(k => {
      const [ok, n] = R.skills[k]; const pct = n ? Math.round((ok / n) * 100) : 0;
      return '<div class="lt-skill-row"><span>' + tx(SK[k][0]).replace('Compréhension ', 'Compr. ') + '</span><div class="lt-skill-track"><div class="lt-skill-fill" style="width:' + pct + '%"></div></div><em>' + (n ? ok + '/' + n + ' · ' + t(pct + '%', pct + ' %') : t('not tested', 'non testé')) + '</em></div>';
    }).join('');
    const tested = skills.filter(k => R.skills[k][1] > 0);
    let weak = '';
    if (tested.length) {
      const w = tested.reduce((a, k) => (R.skills[k][0] / R.skills[k][1] < R.skills[a][0] / R.skills[a][1] ? k : a), tested[0]);
      const [ok, n] = R.skills[w];
      weak = ok < n ? t('Your weakest skill on this climb: ' + tx(SK[w][0]).toLowerCase() + ' (' + ok + ' of ' + n + ' right).', 'Votre point faible sur cette ascension : ' + tx(SK[w][0]).toLowerCase() + ' (' + ok + ' sur ' + n + ').')
        : t('No weak spot on this climb. Impressive!', 'Aucun point faible sur cette ascension. Impressionnant !');
    }

    // floors
    let floors = '';
    for (let i = FLOORS.length - 1; i >= 0; i--) {
      const F = R.floors[i], f = FLOORS[i];
      let right;
      if (F.passed) right = starsHTML(F.stars);
      else if (i < R.startFloor) right = '<span class="lt-muted">' + t('skipped (sample tool)', 'sauté (outil d’exemple)') + '</span>';
      else if (F.visited) right = '<span class="lt-muted">' + (R.endWhy === 'gate' ? t('gate closed', 'porte fermée') : t('stopped here', 'arrêt ici')) + '</span>';
      else right = '<span class="lt-muted">' + t('not reached', 'pas atteint') + '</span>';
      floors += '<div class="lt-floor-row' + (!F.passed && !F.visited ? ' is-locked' : '') + '"><b>' + fshort(i) + '</b><span>' + esc(tx(f.room)) + ' · <span class="lt-level ' + band(f.level) + '">' + f.level + '</span></span>' + right + '</div>';
    }

    // review
    const review = R.mistakes.length ? R.mistakes.map(m => {
      const q = m.q, c = m.c, lv = FLOORS[m.fi].level;
      const label = m.kind === 'gate' ? t('Gate', 'Porte') : m.kind === 'backup' ? t('Second chance', 'Seconde chance') : q.twist ? tx(TW[q.twist][0]) : tx(SK[q.skill][0]);
      let ctx = '';
      if (q.fr) ctx = '<p class="lt-rq" lang="fr">' + esc(q.fr) + '</p>';
      else if (q.kind === 'mistake') ctx = '<p class="lt-rq" lang="fr">' + esc(q.words.join(' ')) + '</p>';
      else if (q.audio) ctx = '<p class="lt-rx" lang="fr">« ' + esc(q.audio) + ' »</p>';
      else if (q.doc) ctx = '<p class="lt-rx" lang="fr">' + esc(q.doc.text.replace(/\n+/g, ' ')) + '</p>';
      return '<article class="lt-review-item"><header><span class="lt-level ' + band(lv) + '">' + lv + '</span><span>' + fshort(m.fi) + ' · ' + label + '</span></header>'
        + '<p class="lt-rq">' + esc(tx(q.prompt)) + '</p>' + ctx
        + '<p class="lt-ra is-no">' + ico('x') + ' ' + t('Your answer: ', 'Votre réponse : ') + esc(givenText(q, c)) + '</p>'
        + '<p class="lt-ra is-ok">' + ico('check') + ' ' + t('Right answer: ', 'Bonne réponse : ') + esc(rightText(q)) + '</p>'
        + '<p class="lt-rx">' + esc(tx(q.explain)) + '</p></article>';
    }).join('') : '<p class="lt-review-empty">' + t('No mistakes to review. Bravo!', 'Aucune erreur à revoir. Bravo !') + '</p>';

    const next = r >= 0 ? NEXT[r] : NEXT_ZERO;
    return '<div class="lt-wrap lt-end">'
      + '<div class="lt-end-top"><span class="lt-pill">' + ico('trophy') + ' La Tour · ' + (R.daily ? t('Tower of the day', 'La tour du jour') : t('Full climb', 'Ascension complète')) + '</span><div class="lt-right" style="display:flex;gap:10px;align-items:center"><span class="lt-pill is-sample">' + ico('flask') + ' ' + t('Sample', 'Exemple') + '</span>' + langHTML() + '</div></div>'
      + '<section class="lt-result"><div><span class="lt-result-why">' + esc(why) + '</span><h1 tabindex="-1" data-autofocus>' + esc(title) + '</h1>' + levelBlock + '</div>'
      + '<div class="lt-score-big"><small>Score</small><b>' + num(R.score) + '</b>' + bestLine + '</div></section>'
      + '<div class="lt-tiles">'
      + '<div class="lt-tile-stat"><small>' + t('Right answers', 'Bonnes réponses') + '</small><b>' + R.right + '/' + R.answered + '</b></div>'
      + '<div class="lt-tile-stat"><small>' + t('Best combo', 'Meilleur combo') + '</small><b>' + R.bestStreak + '</b></div>'
      + '<div class="lt-tile-stat"><small>' + t('Time', 'Temps') + '</small><b>' + time + '</b></div>'
      + '<div class="lt-tile-stat"><small>' + t('Hearts left', 'Cœurs restants') + '</small><b>' + (S.tools.unlimited ? '∞' : R.hearts) + '</b></div></div>'
      + '<div class="lt-end-grid">'
      + '<section class="lt-panel"><h3>' + t('Your skills on this climb', 'Vos compétences sur cette ascension') + '</h3><p>' + t('Right answers per skill', 'Bonnes réponses par compétence') + '</p>' + rows + (weak ? '<p class="lt-weak">' + weak + '</p>' : '') + '</section>'
      + '<section class="lt-panel"><h3>' + t('Your tower', 'Votre tour') + '</h3><p>' + t('Stars per floor: 3 with no mistake, 2 with one, 1 for a pass', 'Étoiles par étage : 3 sans erreur, 2 avec une, 1 pour un passage') + '</p><div class="lt-floor-list">' + floors + '</div></section>'
      + '<section class="lt-panel"><h3>' + t('Recommended next', 'Pour la suite') + '</h3><p>' + t('Courses that match where you stopped', 'Des cours adaptés à l’étage atteint') + '</p><div class="lt-next"><span class="lt-next-ico">' + ico('compass') + '</span><div><b>' + tx(next).split(':')[0] + '</b><p>' + esc(tx(next).split(':').slice(1).join(':').trim() || tx(next)) + '</p></div></div></section>'
      + '<section class="lt-share"><small>' + t('Share card', 'Carte à partager') + '</small><h3>' + (lvl ? t('I reached ' + lvl + ' in La Tour', 'J’ai atteint le niveau ' + lvl + ' dans La Tour') : t('I climbed La Tour', 'J’ai grimpé La Tour')) + '</h3><p>' + t('No answers shown, so friends can try the same tower.', 'Sans les réponses : vos amis peuvent tenter la même tour.') + '</p><pre>' + esc(shareText()) + '</pre>'
      + '<button class="lt-btn is-gold is-small" data-act="copy">' + ico('copy') + ' ' + (S.copied ? t('Copied!', 'Copié !') : t('Copy my result', 'Copier mon résultat')) + '</button></section>'
      + '</div>'
      + '<section class="lt-panel lt-review-panel"><h3>' + t('Mistakes to review', 'Erreurs à revoir') + ' (' + R.mistakes.length + ')</h3><p>' + t('Each one with the right answer and a short explanation', 'Chacune avec la bonne réponse et une courte explication') + '</p><div class="lt-review">' + review + '</div></section>'
      + '<p class="lt-honest">' + t('A game estimate, not an official result. For an official level, take the TCF or the TEF.', 'Une estimation de jeu, pas un résultat officiel. Pour un niveau officiel, passez le TCF ou le TEF.') + '</p>'
      + '<div class="lt-end-actions"><button class="lt-btn" data-act="again" data-primary>' + ico('replay') + ' ' + t('Climb again', 'Recommencer l’ascension') + '</button><button class="lt-btn is-ghost" data-act="home">' + t('Back to the start', 'Retour au départ') + '</button></div>'
      + '</div>';
  }

  function modalHTML() {
    return '<div class="lt-modal-back" data-act="modal-bg"><div class="lt-modal" role="dialog" aria-modal="true" aria-labelledby="lt-mt">'
      + '<h3 id="lt-mt">' + t('Leave the climb?', 'Quitter l’ascension ?') + '</h3>'
      + '<p>' + t('Your result will be the highest floor whose gate you passed.', 'Votre résultat sera le plus haut étage dont vous avez passé la porte.') + '</p>'
      + '<div class="lt-modal-actions"><button class="lt-btn is-ghost" data-act="modal-close">' + t('Keep climbing', 'Continuer') + '</button><button class="lt-btn is-no" data-act="quit-yes">' + t('Leave', 'Quitter') + '</button></div>'
      + '</div></div>';
  }

  /* ───────── render ───────── */
  let lastScreen = '';
  function render() {
    const a = document.activeElement;
    const key = a && a.dataset && a.dataset.act ? [a.dataset.act, a.dataset.arg || ''] : null;
    let html = '';
    if (S.screen === 'start') html = startHTML();
    else if (S.screen === 'climb') html = climbHTML();
    else if (S.screen === 'gate') html = gateHTML();
    else if (S.screen === 'cleared') html = clearedHTML();
    else if (S.screen === 'end') html = endHTML();
    if (S.modal) html += modalHTML();
    app.innerHTML = html;
    document.documentElement.lang = S.lang;
    document.title = 'La Tour · ' + t('sample for review', 'exemple à valider');
    const changed = S.screen !== lastScreen; lastScreen = S.screen;
    const c = S.R && S.R.cur;
    if (S.modal) { const m = app.querySelector('.lt-modal .lt-btn'); if (m) m.focus(); return; }
    if (S.screen === 'climb' && c) {
      if (c.fresh) { c.fresh = false; const h = app.querySelector('#lt-q'); if (h) h.focus({ preventScroll: true }); return; }
      if (c.answered && !c.skipped && !c.footShown) {
        c.footShown = true;
        const f = app.querySelector('.lt-foot');
        requestAnimationFrame(() => requestAnimationFrame(() => { if (f) f.classList.add('is-on'); }));
        const btn = app.querySelector('.lt-foot .lt-btn'); if (btn) btn.focus({ preventScroll: true });
        return;
      }
    }
    if (changed) { const af = app.querySelector('[data-autofocus]'); if (af) { af.focus({ preventScroll: true }); return; } }
    if (key) {
      const sel = '[data-act="' + key[0] + '"]' + (key[1] ? '[data-arg="' + key[1] + '"]' : '');
      const el = app.querySelector(sel); if (el && !el.disabled) el.focus({ preventScroll: true });
    }
  }

  /* ───────── events ───────── */
  function act(name, arg, el, ev) {
    const R = S.R, c = R && R.cur;
    switch (name) {
      case 'lang': S.lang = arg; save(); render(); break;
      case 'mode': S.mode = arg; render(); break;
      case 'start': case 'again': startClimb(); break;
      case 'home': stopAll(); S.screen = 'start'; S.R = null; render(); window.scrollTo(0, 0); break;
      case 'opt': pickOption(Number(arg)); break;
      case 'word': pickWord(Number(arg)); break;
      case 'tile': placeTile(Number(arg)); break;
      case 'untile': removeTile(Number(arg)); break;
      case 'clear': if (c && !c.answered) { c.placed = []; render(); } break;
      case 'check': checkOrder(); break;
      case 'play': if (c && c.audio === 'idle') playAudio(c); break;
      case 'help': useHelp(arg); break;
      case 'next': cont(); break;
      case 'gate-open': ask(FLOORS[R.fi].gate, 'gate'); break;
      case 'lift': {
        if (R.lifting) return; R.lifting = true; el.disabled = true;
        const cab = app.querySelector('.lt-cabin'); if (cab) cab.style.bottom = (14 + (R.fi + 1) * 38) + 'px';
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setTimeout(() => { R.lifting = false; startFloor(R.fi + 1); }, reduce ? 150 : 1450);
        break;
      }
      case 'quit':
        if (c && c.timer === 'run') { pauseTimer(); c.modalPause = true; }
        S.modal = 'quit'; render(); break;
      case 'modal-bg': if (ev && ev.target !== el) return; // clicks inside the dialog do nothing
      // falls through
      case 'modal-close':
        S.modal = null; render();
        if (c && c.modalPause) { c.modalPause = false; resumeTimer(); }
        break;
      case 'quit-yes': S.modal = null; endClimb('quit'); break;
      case 'copy': copyShare(); break;
      case 'reset-best': S.best = {}; save(); render(); break;
    }
  }
  async function copyShare() {
    const text = shareText();
    try { await navigator.clipboard.writeText(text); } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) { /* ignore */ } ta.remove();
    }
    S.copied = true; render();
    setTimeout(() => { S.copied = false; if (S.screen === 'end') render(); }, 1800);
  }

  app.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    act(el.dataset.act, el.dataset.arg, el, e);
  });
  app.addEventListener('change', e => {
    const el = e.target, k = el.dataset && el.dataset.tool; if (!k) return;
    S.tools[k] = el.type === 'checkbox' ? el.checked : el.value;
  });
  app.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('lt-tools')) S.toolsOpen = e.target.open; }, true);

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (S.modal) { if (e.key === 'Escape') { e.preventDefault(); act('modal-close'); } return; }
    const tag = e.target.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SUMMARY') return;
    const onBtn = tag === 'BUTTON';
    if (S.screen === 'climb' && S.R && S.R.cur) {
      const c = S.R.cur;
      if (!c.answered) {
        if (/^[1-9]$/.test(e.key) && c.q.kind === 'mcq') { e.preventDefault(); pickOption(Number(e.key) - 1); return; }
        if (c.q.kind === 'order' && e.key === 'Backspace' && c.placed.length) { e.preventDefault(); removeTile(c.placed[c.placed.length - 1]); return; }
        if (c.q.kind === 'order' && e.key === 'Enter' && !onBtn) { e.preventDefault(); checkOrder(); return; }
        if (e.key === 'Escape') { act('quit'); }
      } else if ((e.key === 'Enter' || e.key === ' ') && !onBtn) { e.preventDefault(); cont(); }
      return;
    }
    if (e.key === 'Enter' && !onBtn) { const p = app.querySelector('[data-primary]'); if (p && !p.disabled) { e.preventDefault(); p.click(); } }
  });

  document.addEventListener('visibilitychange', () => {
    const c = S.R && S.R.cur;
    if (document.hidden) { if (c && c.timer === 'run') { pauseTimer(); c.hiddenPause = true; } }
    else if (c && c.hiddenPause) { c.hiddenPause = false; if (!S.modal) resumeTimer(); }
  });

  window.__laTour = { S, answerRight: () => { // test helper for the sample only
    const c = S.R && S.R.cur; if (!c || c.answered) return;
    if (c.q.kind === 'mcq') pickOption(c.order.indexOf(0));
    else if (c.q.kind === 'mistake') pickWord(c.q.wrong);
    else { c.placed = []; c.q.words.forEach(w => { const x = c.tiles.find(tl => !tl.extra && !c.placed.includes(tl.id) && tl.w === w); c.placed.push(x.id); }); checkOrder(); }
  } };
  render();
})();

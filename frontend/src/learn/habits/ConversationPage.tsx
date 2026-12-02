// /learn/ai-conversation/: a French conversation partner. The learner picks a
// situation and a level, then writes or speaks; the partner answers at that
// level, can translate its line, and gently corrects the learner's last one.
// Nothing of the conversation is stored: the server only counts replies.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AudioOutlined, LoadingOutlined, RedoOutlined, SendOutlined, SoundOutlined, TranslationOutlined } from '@ant-design/icons';
import { ACCOUNT_COPY } from '../account/copy';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { habitPath, hubPath, progressPath } from '../paths';
import { speechSupported, useSpeech } from '../player/common';
import { useProgress } from '../progress';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { useStudyPath } from '../studyPath/activityStore';
import { UI } from '../ui';
import { LEVELS, type Lang, type Level } from '../types';
import { getChatQuota, sendChat, type ChatQuota, type ChatTurn } from './api';
import { habitsCopy } from './copy';
import { useStudyClock } from './useStudyClock';
import './habits.css';

/** The situations (the server has the matching briefs: backend/services/learnConversation.js). */
export const SCENARIOS: { id: string; min: Level; title: Record<Lang, string>; desc: Record<Lang, string> }[] = [
  { id: 'introduce', min: 'A1', title: { en: 'Introduce yourself', fr: 'Se présenter' }, desc: { en: 'Name, country, job, hobbies', fr: 'Nom, pays, métier, loisirs' } },
  { id: 'cafe', min: 'A1', title: { en: 'At the café', fr: 'Au café' }, desc: { en: 'Order, ask the price, pay', fr: 'Commander, demander le prix, payer' } },
  { id: 'directions', min: 'A1', title: { en: 'Asking the way', fr: 'Demander son chemin' }, desc: { en: 'Find the station, the museum…', fr: 'Trouver la gare, le musée…' } },
  { id: 'shopping', min: 'A2', title: { en: 'Shopping for clothes', fr: 'Acheter des vêtements' }, desc: { en: 'Sizes, colours, trying on', fr: 'Tailles, couleurs, essayage' } },
  { id: 'doctor', min: 'A2', title: { en: 'At the doctor’s', fr: 'Chez le médecin' }, desc: { en: 'Explain how you feel', fr: 'Expliquer ce qui ne va pas' } },
  { id: 'hotel', min: 'A2', title: { en: 'Hotel check-in', fr: 'Arrivée à l’hôtel' }, desc: { en: 'Booking, room, breakfast', fr: 'Réservation, chambre, petit-déjeuner' } },
  { id: 'colleagues', min: 'A2', title: { en: 'Chatting with colleagues', fr: 'Discuter entre collègues' }, desc: { en: 'Weekend, plans, small talk', fr: 'Week-end, projets, petite conversation' } },
  { id: 'apartment', min: 'B1', title: { en: 'Renting an apartment', fr: 'Louer un appartement' }, desc: { en: 'Visit, questions, conditions', fr: 'Visite, questions, conditions' } },
  { id: 'interview', min: 'B1', title: { en: 'Job interview', fr: 'Entretien d’embauche' }, desc: { en: 'Experience, strengths, questions', fr: 'Expérience, qualités, questions' } },
  { id: 'exam-task2', min: 'B1', title: { en: 'TCF / TEF speaking: get information', fr: 'Oral TCF / TEF : obtenir des informations' }, desc: { en: 'Exam-style role play', fr: 'Jeu de rôle façon examen' } },
  { id: 'debate', min: 'B2', title: { en: 'Give your opinion', fr: 'Donner son opinion' }, desc: { en: 'Argue for and against', fr: 'Argumenter pour et contre' } },
  { id: 'free', min: 'A1', title: { en: 'Free conversation', fr: 'Conversation libre' }, desc: { en: 'Talk about anything', fr: 'Parler de tout' } },
];

interface Line extends ChatTurn { translation?: string; correction?: string; showTr?: boolean }

/** The device's French voice (the partner's answers have no recording). */
function sayFrench(text: string) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR';
    const voice = synth.getVoices().find(v => v.lang?.toLowerCase().startsWith('fr'));
    if (voice) u.voice = voice;
    u.rate = 0.95;
    synth.speak(u);
  } catch { /* no voice on this device */ }
}

export default function ConversationPage({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).chat;
  const account = useAccount();
  const mounted = useMounted();
  const p = useProgress();
  const saved = useStudyPath();
  const { pathname } = useLocation();
  const ready = mounted && account.status !== 'unknown';
  const signedIn = ready && !!account.user;
  const [quota, setQuota] = useState<ChatQuota | null>(null);
  const [level, setLevel] = useState<Level>(p.placement?.level ?? saved.level ?? 'A1');
  const [scenario, setScenario] = useState('introduce');
  const [lines, setLines] = useState<Line[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);
  const { listening, transcript, start: startMic, stop: stopMic } = useSpeech();
  const micOk = useMemo(() => mounted && speechSupported(), [mounted]);
  const started = lines.length > 0;
  useStudyClock(started);

  useEffect(() => {
    if (!signedIn) return;
    getChatQuota().then(setQuota).catch(() => setQuota({ allowed: false, reason: 'off', remaining: 0, limit: 0 }));
  }, [signedIn]);
  useEffect(() => { if (transcript) setText(transcript); }, [transcript]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' }); }, [lines, busy]);
  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch { /* ignore */ } }, []);

  const talk = async (history: Line[]) => {
    setBusy(true);
    setError(null);
    try {
      const r = await sendChat({ scenario, level, lang, messages: history.slice(-12).map(({ role, text: tx }) => ({ role, text: tx })) });
      setLines(prev => {
        const next = [...prev];
        // The correction belongs to the learner's last line.
        const lastMe = next.map(l => l.role).lastIndexOf('me');
        if (r.correction && lastMe >= 0) next[lastMe] = { ...next[lastMe], correction: r.correction };
        return [...next, { role: 'ai', text: r.reply, translation: r.translation || undefined }];
      });
      setQuota(q => (q ? { ...q, remaining: r.remaining, limit: r.limit } : q));
    } catch (e) {
      const code = (e as { status?: number; code?: string })?.code;
      setError(code === 'LIMIT' ? t.limit : t.busy);
      if (code === 'LIMIT') setQuota(q => (q ? { ...q, remaining: 0 } : q));
    } finally {
      setBusy(false);
    }
  };

  const begin = () => { setLines([]); void talk([]); };
  const send = () => {
    const msg = text.trim().slice(0, 500);
    if (!msg || busy) return;
    if (listening) stopMic();
    const history: Line[] = [...lines, { role: 'me', text: msg }];
    setLines(history);
    setText('');
    void talk(history);
  };

  const sc = SCENARIOS.find(s => s.id === scenario) ?? SCENARIOS[0];
  const blocked = quota && !quota.allowed;

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: habitPath('conversation', 'en'), fr: habitPath('conversation', 'fr') }}
      seo={{ title: t.metaTitle, description: t.metaDesc, path: habitPath('conversation', lang), noindex: true }}
    >
      <section className="hb-page">
        <div className="lp-wrap">
          <div className="hb-page-head">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [UI[lang].progress.title, progressPath(lang)], [t.crumb]]} />
            <h1>{t.title}</h1>
            <p>{t.sub}</p>
          </div>

          {!ready ? <div className="lx-loading" role="status" /> : !signedIn ? (
            <div className="hb-card">
              <p className="hb-sub" style={{ marginTop: 0 }}>{t.signIn}</p>
              <div className="hb-share" style={{ marginTop: 12 }}>
                <Link to={accountPath('signIn', lang, pathname)} className="hb-btn hb-btn-primary">{ACCOUNT_COPY[lang].signIn}</Link>
                <Link to={accountPath('signUp', lang, pathname)} className="hb-btn hb-btn-ghost">{ACCOUNT_COPY[lang].signUp}</Link>
              </div>
            </div>
          ) : blocked ? (
            <div className="hb-card">
              <p className="hb-sub" style={{ marginTop: 0 }}>{quota?.reason === 'plan' ? t.plan : quota?.reason === 'off' ? t.off : t.limit}</p>
              {quota?.reason === 'plan' && <Link to={accountPath('subscription', lang)} className="hb-btn hb-btn-red" style={{ marginTop: 12 }}>Premium</Link>}
            </div>
          ) : (
            <div className="hb-chat">
              <div className="hb-card hb-chat-setup">
                <label>{t.level}
                  <select className="hb-input" value={level} onChange={e => setLevel(e.target.value as Level)} disabled={started}>
                    {LEVELS.map(lv => <option key={lv} value={lv}>{lv}</option>)}
                  </select>
                </label>
                <div>
                  <p className="hb-sub" style={{ margin: '0 0 6px', fontWeight: 700, color: '#2f3a4f' }}>{t.scenario}</p>
                  <div className="hb-scenarios" role="radiogroup" aria-label={t.scenario}>
                    {SCENARIOS.map(s => (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={scenario === s.id}
                        disabled={started}
                        className={`hb-scenario${scenario === s.id ? ' is-on' : ''}`}
                        onClick={() => setScenario(s.id)}
                      >
                        <strong>{s.title[lang]}</strong>
                        <small>{s.desc[lang]} · {s.min}+</small>
                      </button>
                    ))}
                  </div>
                </div>
                {started ? (
                  <button type="button" className="hb-btn hb-btn-ghost" onClick={() => { setLines([]); setError(null); }}><RedoOutlined aria-hidden /> {t.restart}</button>
                ) : (
                  <button type="button" className="hb-btn hb-btn-red" disabled={busy || !quota} onClick={begin}>{busy ? <LoadingOutlined /> : null} {t.start}</button>
                )}
              </div>

              <div className="hb-card hb-chat-box">
                <div className="hb-chat-head">
                  <div><strong>{sc.title[lang]}</strong><br /><small>{level} · {sc.desc[lang]}</small></div>
                  {quota && <small>{t.remaining(quota.remaining)}</small>}
                </div>
                <div className="hb-chat-log" ref={logRef} aria-live="polite">
                  {!started && !busy && <p className="hb-sub">{t.tips}</p>}
                  {lines.map((l, i) => (
                    <div key={i} className={`hb-msg-row ${l.role === 'me' ? 'is-me' : 'is-ai'}`}>
                      <div className="hb-bubble">
                        <span lang="fr">{l.text}</span>
                        {l.role === 'ai' && (
                          <div className="hb-bubble-tools">
                            <button type="button" onClick={() => sayFrench(l.text)}><SoundOutlined aria-hidden /> {t.listen}</button>
                            {l.translation && (
                              <button type="button" onClick={() => setLines(ls => ls.map((x, j) => (j === i ? { ...x, showTr: !x.showTr } : x)))}>
                                <TranslationOutlined aria-hidden /> {l.showTr ? t.hide : t.translate}
                              </button>
                            )}
                          </div>
                        )}
                        {l.showTr && l.translation && <div className="hb-tr">{l.translation}</div>}
                        {l.correction && <div className="hb-fix"><strong>{t.correction}</strong>{l.correction}</div>}
                      </div>
                    </div>
                  ))}
                  {busy && <p className="hb-typing">{t.thinking}</p>}
                  {error && <p className="hb-msg is-err" role="alert">{error}</p>}
                </div>
                {started && (
                  <form className="hb-chat-input" onSubmit={e => { e.preventDefault(); send(); }}>
                    <textarea
                      className="hb-input"
                      lang="fr"
                      value={text}
                      maxLength={500}
                      onChange={e => setText(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                      placeholder={listening ? t.listening : t.placeholder}
                      aria-label={t.placeholder}
                      rows={1}
                    />
                    {micOk && (
                      <button type="button" className={`hb-btn hb-btn-ghost hb-mic${listening ? ' is-on' : ''}`} onClick={() => (listening ? stopMic() : startMic())} aria-label={t.speak} title={t.speak}>
                        <AudioOutlined />
                      </button>
                    )}
                    <button type="submit" className="hb-btn hb-btn-primary" disabled={busy || !text.trim() || (quota?.remaining ?? 0) <= 0} aria-label={t.send}>
                      <SendOutlined />
                    </button>
                  </form>
                )}
                <p className="hb-chat-foot">{t.notice}</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </LearnShell>
  );
}

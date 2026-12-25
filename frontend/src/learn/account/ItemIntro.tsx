// What the page of a practice exercise says before the exercise is open: where it is,
// what the learner does in it, its introduction (practice/intro.ts) and other exercises
// of the same level. Everything here is public: the catalogues, and the introduction
// written by scripts/learn-pack.mjs. The same for every visitor and in the pre-render.
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined } from '@ant-design/icons';
import { GAMES, gameById, gamePath, gamesPath, type GameId, type GameMeta } from '../games/meta';
import { G } from '../games/copy';
import { levelPath } from '../levels';
import { minutesText } from '../minutes';
import { hubPath } from '../paths';
import { Rich, RichBlock } from '../player/common';
import { P } from '../practice/copy';
import { DLGC } from '../practice/dialogues/copy';
import { DIALOGUES, dialogueById, dialoguePath, themeOf } from '../practice/dialogues/meta';
import { DICTATIONS, dictationById, dictationCoursePath, dictationPath } from '../practice/dictation/catalog';
import { DICT_COPY } from '../practice/dictation/copy';
import { countWords } from '../practice/dictation/diff';
import { courseMethod, type DictationMethod } from '../practice/dictation/types';
import { DRILL_COPY } from '../practice/drills/copy';
import { DRILLS, drillById, drillLevels, drillPath, drillsPath, levelText } from '../practice/drills/meta';
import type { DrillMeta } from '../practice/drills/types';
import { EARC } from '../practice/ear/copy';
import { EAR, earById, earPath } from '../practice/ear/meta';
import { useIntro } from '../practice/intro';
import { listeningCopy } from '../practice/listening/copy';
import { LISTENING, exercisePath, listeningPath } from '../practice/listening/catalog';
import { TEXTS, practicePath, readingPath, skillById, textById, textMinutes, textPath } from '../practice/meta';
import { MISSIONS, missionPath } from '../practice/missions';
import { LevelChip } from '../shell';
import { gloss, tx, type Lang, type Level, type T } from '../types';
import { UI } from '../ui';

const en = {
  words: 'A few words from the text',
  speakers: 'Who is speaking',
  points: 'What you practise',
  task: 'Your task',
  drillPoint: 'The point',
  mission: 'Reading mission',
  document: 'Recording',
  aboutOpen: 'What you do in this exercise',
  more: (level: Level) => `More practice at level ${level}`,
  moreSeries: 'More exam series',
  level: (level: Level) => `Everything at level ${level}`,
  library: { reading: 'All the reading texts', listening: 'All the listening exercises', dictation: 'All the dictations', grammar: 'All the grammar practice', vocabulary: 'All the vocabulary practice' },
  // What happens in the exercise
  text: (level: Level, words: number, questions: number, time: string) => `A level ${level} text of ${words} words with its recording: listen, read along, and tap a sentence to hear it again. Then answer ${questions} questions, each corrected with the passage that proves the answer. Allow about ${time}.`,
  dialogue: (level: Level, lines: number, questions: number) => `A level ${level} conversation of ${lines} lines, recorded with two voices. You listen without the text and answer ${questions} questions; the correction then replays the line that proves each answer and opens the transcript, with phrases to reuse.`,
  ear: (level: Level, items: number, time: string) => `${items} short exercises at level ${level}, about ${time}. You tell apart sentences that sound almost the same, type the word you heard, then follow someone speaking at natural speed. Replay each recording as often as you like, at normal speed or slowly.`,
  doc: (level: Level, questions: number) => `A level ${level} recording to hear first without reading. You then answer ${questions} questions; each one is explained, with the passage to play again, and the transcript opens at the end.`,
  dictation: {
    story: (words: number, time: string) => `A text of ${words} words, read by a woman or a man, at the speed you choose. Write it all, or fill in the missing words if you want an easier start. Allow about ${time}, correction included.`,
    homophones: (words: number, time: string) => `A text of ${words} words where the traps are words that sound the same: as you listen, you choose the right spelling in the sentence, or you write the whole text. Allow about ${time}, correction included.`,
    conjugation: (words: number, time: string) => `A text of ${words} words centred on endings: you hear the sentence and write the verb or the word in the form it needs, or you write the whole text. Allow about ${time}, correction included.`,
    exam: (words: number, time: string) => `A text of ${words} words in exam conditions: three listenings, a timer and no hints. You can also train without the limits first. Allow about ${time}, correction included.`,
  } as Record<DictationMethod, (words: number, time: string) => string>,
  drill: {
    workshop: (d: DrillMeta, model: string, time: string) => `${d.exercises} exercises of different kinds on this point, corrected as you go, each with one thing to remember. The practice ends with ${d.questions} questions like those of the ${model}. Allow about ${time}.`,
    story: (d: DrillMeta, model: string, time: string) => `One story told from start to end through ${d.exercises} exercises, corrected as you go, each with one thing to remember. It ends with ${d.questions} questions like those of the ${model}. Allow about ${time}.`,
    hunt: (d: DrillMeta, model: string, time: string) => `Mistakes to find and correct in a document, along with other exercises on the same point: ${d.exercises} in all, corrected as you go. The practice ends with ${d.questions} questions like those of the ${model}. Allow about ${time}.`,
    exam: (d: DrillMeta, model: string, time: string) => `${d.questions} questions like those of the ${model}, from easy to difficult, in ${time}. Take them in exam time with the correction at the end, or at your own pace with a correction after each answer.`,
  } as Record<DrillMeta['format'], (d: DrillMeta, model: string, time: string) => string>,
  missionText: (documents: number, name: string, time: string) => `${documents} short documents to read and listen to: an email, a text message and a notice. In each one you find the sentence that matters, and the clues become a message to ${name}. Allow about ${time}.`,
};
const fr: typeof en = {
  words: 'Quelques mots du texte',
  speakers: 'Qui parle',
  points: 'Ce que vous travaillez',
  task: 'Votre mission',
  drillPoint: 'Le point travaillé',
  mission: 'Mission de lecture',
  document: 'Document',
  aboutOpen: 'Ce que vous faites dans cet exercice',
  more: level => `D’autres exercices de niveau ${level}`,
  moreSeries: 'D’autres séries d’examen',
  level: level => `Tout le niveau ${level}`,
  library: { reading: 'Tous les textes', listening: 'Tous les exercices d’écoute', dictation: 'Toutes les dictées', grammar: 'Tous les exercices de grammaire', vocabulary: 'Tous les exercices de vocabulaire' },
  text: (level, words, questions, time) => `Un texte de niveau ${level}, de ${words} mots, avec son enregistrement : écoutez, suivez des yeux et touchez une phrase pour la réentendre. Répondez ensuite à ${questions} questions, corrigées avec le passage qui justifie chaque réponse. Comptez environ ${time}.`,
  dialogue: (level, lines, questions) => `Une conversation de niveau ${level}, en ${lines} répliques, enregistrée à deux voix. Vous écoutez sans le texte et répondez à ${questions} questions ; le corrigé fait réentendre la réplique qui justifie chaque réponse, puis donne la transcription et des phrases à réutiliser.`,
  ear: (level, items, time) => `${items} exercices courts de niveau ${level}, environ ${time}. Vous distinguez des phrases qui se ressemblent, vous écrivez le mot entendu, puis vous suivez quelqu’un qui parle à vitesse naturelle. Chaque enregistrement se réécoute autant que vous voulez, à vitesse normale ou lentement.`,
  doc: (level, questions) => `Un document de niveau ${level}, à écouter d’abord sans le lire. Vous répondez ensuite à ${questions} questions ; chaque réponse est expliquée, avec le passage à réécouter, et la transcription s’ouvre à la fin.`,
  dictation: {
    story: (words, time) => `Un texte de ${words} mots, lu par une femme ou par un homme, à la vitesse de votre choix. Écrivez-le en entier ou, pour commencer plus doucement, complétez seulement les mots qui manquent. Comptez environ ${time}, correction comprise.`,
    homophones: (words, time) => `Un texte de ${words} mots dont les pièges sont des mots qui se prononcent de la même façon : pendant l’écoute, vous choisissez la bonne orthographe dans la phrase, ou vous écrivez tout le texte. Comptez environ ${time}, correction comprise.`,
    conjugation: (words, time) => `Un texte de ${words} mots centré sur les terminaisons : vous écoutez la phrase et vous écrivez le verbe ou le mot à la forme qui convient, ou bien tout le texte. Comptez environ ${time}, correction comprise.`,
    exam: (words, time) => `Un texte de ${words} mots dans les conditions de l’examen : trois écoutes, un chronomètre et aucune aide. Vous pouvez aussi vous entraîner d’abord sans ces limites. Comptez environ ${time}, correction comprise.`,
  },
  drill: {
    workshop: (d, model, time) => `${d.exercises} exercices variés sur ce point, corrigés au fur et à mesure, avec chaque fois une chose à retenir. L’entraînement se termine par ${d.questions} questions comme au ${model}. Comptez environ ${time}.`,
    story: (d, model, time) => `Une histoire suivie du début à la fin, en ${d.exercises} exercices corrigés au fur et à mesure, avec chaque fois une chose à retenir. Elle se termine par ${d.questions} questions comme au ${model}. Comptez environ ${time}.`,
    hunt: (d, model, time) => `Des fautes à trouver et à corriger dans un document, et d’autres exercices sur le même point : ${d.exercises} en tout, corrigés au fur et à mesure. L’entraînement se termine par ${d.questions} questions comme au ${model}. Comptez environ ${time}.`,
    exam: (d, model, time) => `${d.questions} questions comme au ${model}, de la plus facile à la plus difficile, en ${time}. Faites-les dans le temps de l’examen, avec le corrigé à la fin, ou à votre rythme, avec une correction après chaque réponse.`,
  },
  missionText: (documents, name, time) => `${documents} courts documents à lire et à écouter : un courriel, un SMS et un avis. Dans chacun, vous repérez la phrase qui compte, et les indices forment un message pour ${name}. Comptez environ ${time}.`,
};
const C: Record<Lang, typeof en> = { en, fr };

type Crumb = [string, string?];
interface Card { key: string; tag: string; level: string; title: string; summary: string; foot: string; to: string }
interface View {
  crumbs: Crumb[];
  level: string;
  /** The kind of exercise and its theme, after the level. */
  about: string[];
  lead: string;
  library: { label: string; to: string };
  moreTitle: string;
  more: Card[];
  /** The levels whose pages list this exercise. */
  levels: Level[];
}

const CARDS = 8;
/** The items that follow this one in the list, then the first ones: every page links to different ones. */
function after<X>(all: X[], me: X, same: (x: X) => boolean): X[] {
  const at = all.indexOf(me);
  return [...all.slice(at + 1), ...all.slice(0, Math.max(at, 0))].filter(x => x !== me && same(x));
}

const cards = {
  text: (t: (typeof TEXTS)[number], lang: Lang): Card => ({ key: `text:${t.id}`, tag: P[lang].learn.genre[t.genre], level: t.level, title: t.title, summary: tx(t.subtitle, lang), foot: minutesText(textMinutes(t), lang), to: textPath(t, lang) }),
  mission: (m: (typeof MISSIONS)[number], lang: Lang): Card => ({ key: `mission:${m.id}`, tag: C[lang].mission, level: m.level, title: tx(m.title, lang), summary: tx(m.summary, lang), foot: minutesText(m.minutes, lang), to: missionPath(m, lang) }),
  dialogue: (d: (typeof DIALOGUES)[number], lang: Lang): Card => ({ key: `dialogue:${d.id}`, tag: tx(themeOf(d.theme).name, lang), level: d.level, title: d.title, summary: tx(d.summary, lang), foot: DLGC[lang].steps[0], to: dialoguePath(d, lang) }),
  ear: (e: (typeof EAR)[number], lang: Lang): Card => ({ key: `ear:${e.id}`, tag: tx(e.tag, lang), level: e.level, title: e.title, summary: tx(e.summary, lang), foot: minutesText(e.minutes, lang), to: earPath(e, lang) }),
  doc: (e: (typeof LISTENING)[number], lang: Lang): Card => ({ key: `doc:${e.id}`, tag: tx(e.format, lang), level: e.level, title: tx(e.title, lang), summary: tx(e.summary, lang), foot: listeningCopy[lang].questions(e.count ?? e.questions.length), to: exercisePath(e, lang) }),
  dictation: (d: (typeof DICTATIONS)[number], lang: Lang): Card => ({ key: `dictation:${d.id}`, tag: tx(d.theme, lang), level: d.level, title: d.title, summary: tx(d.subtitle, lang), foot: minutesText(d.minutes, lang), to: dictationCoursePath(d, lang) }),
  game: (g: GameMeta, lang: Lang): Card => ({ key: `game:${g.id}`, tag: tx(g.tag, lang), level: g.level, title: tx(g.title, lang), summary: tx(g.tagline, lang), foot: tx(g.duration, lang), to: gamePath(g, lang) }),
  drill: (d: DrillMeta, lang: Lang): Card => ({ key: `drill:${d.id}`, tag: DRILL_COPY[lang].formatName[d.format], level: levelText(d), title: d.title, summary: tx(d.summary, lang), foot: minutesText(d.minutes, lang), to: drillPath(d, lang) }),
};

/** The parts of the page known from the catalogues; nothing for an unknown key. */
export function itemView(itemKey: string, title: string, lang: Lang): View | null {
  const c = C[lang];
  const at = itemKey.indexOf(':');
  const id = itemKey.slice(at + 1);
  const learn: Crumb = [UI[lang].learnHome, hubPath(lang)];
  const practice: Crumb = [P[lang].crumb, practicePath(lang)];
  const reading: Crumb = [tx(skillById('reading').name, lang), readingPath(lang)];
  const listening: Crumb = [tx(skillById('listening').name, lang), listeningPath(lang)];
  const listenLibrary = { label: c.library.listening, to: listeningPath(lang) };
  switch (itemKey.slice(0, at)) {
    case 'text': {
      const t = textById(id);
      if (!t) return null;
      return {
        crumbs: [learn, practice, reading, [title]], level: t.level, levels: [t.level], about: [P[lang].learn.genre[t.genre], tx(t.theme, lang)], lead: tx(t.subtitle, lang),
        library: { label: c.library.reading, to: readingPath(lang) }, moreTitle: c.more(t.level),
        // Few of them at C1: missions, then dictations complete the list.
        more: [
          ...after(TEXTS, t, x => x.level === t.level).map(x => cards.text(x, lang)),
          ...MISSIONS.filter(x => x.level === t.level).map(x => cards.mission(x, lang)),
          ...DICTATIONS.filter(x => x.level === t.level).map(x => cards.dictation(x, lang)),
        ].slice(0, CARDS),
      };
    }
    case 'mission': {
      const m = MISSIONS.find(x => x.id === id);
      if (!m) return null;
      return {
        crumbs: [learn, practice, reading, [title]], level: m.level, levels: [m.level], about: [c.mission], lead: tx(m.summary, lang),
        library: { label: c.library.reading, to: readingPath(lang) }, moreTitle: c.more(m.level),
        // Few of them at each level: reading texts complete the list.
        more: [...after(MISSIONS, m, x => x.level === m.level).map(x => cards.mission(x, lang)), ...TEXTS.filter(x => x.level === m.level).map(x => cards.text(x, lang))].slice(0, CARDS),
      };
    }
    case 'dialogue': {
      const d = dialogueById(id);
      if (!d) return null;
      return {
        crumbs: [learn, practice, listening, [title]], level: d.level, levels: [d.level], about: [DLGC[lang].track, tx(themeOf(d.theme).name, lang)], lead: tx(d.summary, lang),
        library: listenLibrary, moreTitle: c.more(d.level),
        more: after(DIALOGUES, d, x => x.level === d.level).slice(0, CARDS).map(x => cards.dialogue(x, lang)),
      };
    }
    case 'ear': {
      const e = earById(id);
      if (!e) return null;
      return {
        crumbs: [learn, practice, listening, [title]], level: e.level, levels: [e.level], about: [EARC[lang].crumb, tx(e.tag, lang)], lead: tx(e.summary, lang),
        library: listenLibrary, moreTitle: c.more(e.level),
        more: [...after(EAR, e, x => x.level === e.level).map(x => cards.ear(x, lang)), ...LISTENING.filter(x => x.level === e.level).map(x => cards.doc(x, lang))].slice(0, CARDS),
      };
    }
    case 'doc': {
      const e = LISTENING.find(x => x.id === id);
      if (!e) return null;
      return {
        crumbs: [learn, practice, listening, [title]], level: e.level, levels: [e.level], about: [c.document, tx(e.format, lang)], lead: tx(e.summary, lang),
        library: listenLibrary, moreTitle: c.more(e.level),
        more: [...after(LISTENING, e, x => x.level === e.level).map(x => cards.doc(x, lang)), ...EAR.filter(x => x.level === e.level).map(x => cards.ear(x, lang))].slice(0, CARDS),
      };
    }
    case 'dictation': {
      const d = dictationById(id);
      if (!d) return null;
      return {
        crumbs: [learn, practice, [DICT_COPY[lang].crumb, dictationPath(lang)], [title]], level: d.level, levels: [d.level], about: [DICT_COPY[lang].methodLabel[courseMethod(d)], tx(d.theme, lang)], lead: tx(d.subtitle, lang),
        library: { label: c.library.dictation, to: dictationPath(lang) }, moreTitle: c.more(d.level),
        more: after(DICTATIONS, d, x => x.level === d.level).slice(0, CARDS).map(x => cards.dictation(x, lang)),
      };
    }
    case 'drill': {
      const d = drillById(id);
      if (!d) return null;
      const near = d.span ? after(DRILLS, d, x => !!x.span) : after(DRILLS, d, x => !x.span && x.level === d.level);
      return {
        crumbs: [learn, practice, [DRILL_COPY[lang].skill[d.skill].crumb, drillsPath(d.skill, lang)], [title]], level: levelText(d), levels: d.span ? [] : drillLevels(d), about: [DRILL_COPY[lang].formatName[d.format], tx(d.point, lang)], lead: tx(d.summary, lang),
        library: { label: c.library[d.skill], to: drillsPath(d.skill, lang) }, moreTitle: d.span ? c.moreSeries : c.more(d.level),
        // The same skill first: grammar with grammar, vocabulary with vocabulary. Few of them at C2: dictations complete the list.
        more: [
          ...[...near.filter(x => x.skill === d.skill), ...near.filter(x => x.skill !== d.skill)].map(x => cards.drill(x, lang)),
          ...(d.span ? [] : DICTATIONS.filter(x => x.level === d.level).map(x => cards.dictation(x, lang))),
        ].slice(0, CARDS),
      };
    }
    case 'game': {
      const g = gameById(id as GameId);
      if (!g) return null;
      return {
        crumbs: [learn, [G[lang].crumb, gamesPath(lang)], [title]], level: g.level, levels: [], about: [tx(g.tag, lang), tx(g.duration, lang)], lead: tx(g.tagline, lang),
        library: { label: G[lang].backToGames, to: gamesPath(lang) }, moreTitle: G[lang].otherGames,
        more: after(GAMES, g, () => true).map(x => cards.game(x, lang)),
      };
    }
    default: return null;
  }
}

function Field({ title, children }: { title: string; children: ReactNode }) {
  return <div className="ax-item-field"><h2>{title}</h2>{children}</div>;
}
/** One text of the introduction: nothing when the build left it out. */
function Text({ title, text, lang }: { title: string; text?: T; lang: Lang }) {
  return text ? <Field title={title}><p><Rich text={tx(text, lang)} /></p></Field> : null;
}

function TextFields({ id, lang }: { id: string; lang: Lang }) {
  const intro = useIntro('text', id);
  const t = textById(id)!;
  return (
    <>
      <p>{C[lang].text(t.level, t.words, t.questions, minutesText(textMinutes(t), lang))}</p>
      <Text title={P[lang].text.before} text={intro?.warmup} lang={lang} />
      <Text title={P[lang].learn.focusEyebrow} text={intro?.focus ?? t.focus} lang={lang} />
      {!!intro?.words.length && (
        <Field title={C[lang].words}>
          <table className="lx-vocab"><tbody>
            {intro.words.map(w => <tr key={w.fr}><td className="lx-vocab-fr"><span lang="fr">{w.fr}</span></td><td>{gloss(w.tr, lang, w.fr)}</td></tr>)}
          </tbody></table>
        </Field>
      )}
    </>
  );
}
function MissionFields({ id, lang }: { id: string; lang: Lang }) {
  const m = MISSIONS.find(x => x.id === id)!;
  return (
    <>
      <p>{C[lang].missionText(m.documentCount ?? m.documents.length, m.recipient, minutesText(m.minutes, lang))}</p>
      <Text title={C[lang].task} text={m.brief} lang={lang} />
    </>
  );
}
function DialogueFields({ id, lang }: { id: string; lang: Lang }) {
  const intro = useIntro('dialogue', id);
  if (!intro) return null;
  return (
    <>
      <p>{C[lang].dialogue(dialogueById(id)!.level, intro.lines, intro.questions)}</p>
      <Text title={DLGC[lang].scene} text={intro.setting} lang={lang} />
      <Field title={C[lang].speakers}><p lang="fr">{intro.speakers.join(' · ')}</p></Field>
      <Text title={DLGC[lang].tip} text={intro.tip} lang={lang} />
    </>
  );
}
function EarFields({ id, lang }: { id: string; lang: Lang }) {
  const intro = useIntro('ear', id);
  const e = earById(id)!;
  return (
    <>
      <p>{C[lang].ear(e.level, e.items, minutesText(e.minutes, lang))}</p>
      <Text title={EARC[lang].goal} text={intro?.goal} lang={lang} />
      <Text title={EARC[lang].remember} text={intro?.takeaway} lang={lang} />
    </>
  );
}
function DocFields({ id, lang }: { id: string; lang: Lang }) {
  const intro = useIntro('doc', id);
  const e = LISTENING.find(x => x.id === id)!;
  return (
    <>
      <p>{C[lang].doc(e.level, e.count ?? e.questions.length)}</p>
      <Text title={listeningCopy[lang].warmup} text={intro?.goal} lang={lang} />
      <Text title={listeningCopy[lang].tip} text={intro?.strategy} lang={lang} />
    </>
  );
}
function DictationText({ id, rules, lang }: { id: string; rules?: T[]; lang: Lang }) {
  const d = dictationById(id)!;
  return (
    <>
      <p>{C[lang].dictation[courseMethod(d)](d.wordCount ?? countWords(d.text), minutesText(d.minutes, lang))}</p>
      <Field title={C[lang].points}><p>{d.focus.map(f => tx(f, lang)).join(' · ')}</p></Field>
      {!!rules?.length && (
        <Field title={DICT_COPY[lang].rulesTitle}>
          <ul>{rules.map((r, i) => <li key={i}><Rich text={tx(r, lang)} /></li>)}</ul>
        </Field>
      )}
    </>
  );
}
const DictationFields = ({ id, lang }: { id: string; lang: Lang }) => <DictationText id={id} rules={useIntro('dictation', id)?.rules} lang={lang} />;
function DrillFields({ id, lang }: { id: string; lang: Lang }) {
  const intro = useIntro('drill', id);
  const d = drillById(id)!;
  const words = DRILL_COPY[lang];
  return (
    <>
      <p>{C[lang].drill[d.format](d, words.exam[d.exam], minutesText(d.minutes, lang))}</p>
      {intro?.body ? (
        <Field title={words.memo}>
          {intro.title && <p><strong><Rich text={tx(intro.title, lang)} /></strong></p>}
          <RichBlock text={tx(intro.body, lang)} />
        </Field>
      ) : <Text title={C[lang].drillPoint} text={intro?.title ?? d.point} lang={lang} />}
    </>
  );
}

function GameFields({ id, lang }: { id: string; lang: Lang }) {
  const g = gameById(id as GameId);
  return (
    <>
      <p>{tx(g.description, lang)}</p>
      <Field title={G[lang].howTitle}><ol>{g.how.map((h, i) => <li key={i}>{tx(h, lang)}</li>)}</ol></Field>
      <Field title={G[lang].skills}><p>{g.skills.map(s => tx(s, lang)).join(' · ')}</p></Field>
    </>
  );
}

const FIELDS: Record<string, (p: { id: string; lang: Lang }) => ReactNode> = {
  text: TextFields, mission: MissionFields, dialogue: DialogueFields, ear: EarFields, doc: DocFields, dictation: DictationFields, drill: DrillFields, game: GameFields,
};

/** Under the title: what happens in the exercise, then its introduction. */
export function ItemIntro({ itemKey, view, lang }: { itemKey: string; view: View; lang: Lang }) {
  const at = itemKey.indexOf(':');
  const Fields = FIELDS[itemKey.slice(0, at)];
  return (
    <>
      <p className="lx-hero-sub">{view.lead}</p>
      <div className="ax-item-intro"><Fields id={itemKey.slice(at + 1)} lang={lang} /></div>
    </>
  );
}

/** Under a dictation open to everybody: the same presentation and the same links as on the page of a closed one. */
export function AboutDictation({ id, title, rules, lang }: { id: string; title: string; rules: T[]; lang: Lang }) {
  const view = itemView(`dictation:${id}`, title, lang);
  if (!view) return null;
  return (
    <>
      <section className="lp-section" aria-labelledby="ax-about">
        <div className="lp-wrap">
          <h2 id="ax-about" className="lx-h2">{C[lang].aboutOpen}</h2>
          <div className="ax-item-intro"><DictationText id={id} rules={rules} lang={lang} /></div>
        </div>
      </section>
      <MoreItems view={view} lang={lang} />
    </>
  );
}

/** Level, kind and theme, above the title. */
export function ItemKicker({ view, children }: { view: View; children?: ReactNode }) {
  return <p className="lx-lesson-k"><LevelChip level={view.level} size="sm" /><span>{view.about.join(' · ')}</span>{children}</p>;
}

/** Other exercises of the same level, their library and the level's page. */
export function MoreItems({ view, lang }: { view: View; lang: Lang }) {
  return (
    <section className="lp-section" aria-labelledby="ax-more">
      <div className="lp-wrap">
        <h2 id="ax-more" className="lx-h2">{view.moreTitle}</h2>
        <ul className="lv-resource-grid">
          {view.more.map(x => (
            <li key={x.key}>
              <Link to={x.to} className="lv-res-card">
                <div className="lv-res-top"><span className="lv-res-tag">{x.tag}</span><LevelChip level={x.level} size="sm" /></div>
                <strong>{x.title}</strong>
                <p>{x.summary}</p>
                <span className="lv-res-foot"><span>{x.foot}</span><ArrowRightOutlined aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="ax-more-links">
          <Link to={view.library.to} className="lx-link">{view.library.label}</Link>
          {view.levels.map(l => <Link key={l} to={levelPath(l, lang)} className="lx-link">{C[lang].level(l)}</Link>)}
        </p>
      </div>
    </section>
  );
}

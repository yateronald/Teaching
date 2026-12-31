// The words of the drawn and interactive pieces (../views): they go with the
// pages, and not with the drawings that everyone downloads.
import type { Pair } from '../../inside/types';
import type { Drawer, Grid, SourcesText } from '../../tcf/views/shared';
import type { Angle, ChoiceRow, DrawWords, Part, PlayWords, SpeakWords, Stage, Week } from '../types';
import { STRUCTURES } from './content/templates';
import { WORDS } from './content/words';

export const PARTS: Part[] = [
  { ink: 't1', name: ['Entretien dirigé', 'guided interview'], what: ['L’examinateur vous pose des questions sur vous.', 'The examiner asks you questions about yourself.'], time: '2 min', prep: 'no preparation', prove: ['Échanger avec une personne inconnue, parler de vous et de votre environnement', 'talking with someone you do not know, about yourself and your surroundings'] },
  { ink: 't2', name: ['Exercice en interaction', 'interactive exercise'], what: ['Jeu de rôle : c’est vous qui posez les questions.', 'A role play: you are the one who asks the questions.'], time: '5 min 30', prep: '2 min, included in the 5 min 30', prove: ['Obtenir des informations dans une situation de la vie quotidienne', 'getting information in an everyday situation'] },
  { ink: 't3', name: ['Expression d’un point de vue', 'expressing a point of view'], what: ['Vous défendez une opinion, l’examinateur relance.', 'You defend an opinion, the examiner asks more.'], time: '4 min 30', prep: 'no preparation', prove: ['Parler de façon spontanée, continue et convaincante', 'speaking spontaneously, without stopping, and convincingly'] },
];
export const TIMES_NOTE = 'Lengths given by France Éducation International. The site formation-tcfcanada.com announces slightly longer ones (12 min 45 in all; Task 2: 2 min, then 3 min 50 of conversation; Task 3: 4 min 45) and a weight of 3, 7 and 10 points out of 20. Practise with the longer ones.';

export const STAGES: Record<'ask' | 'argue', Stage[]> = {
  ask: [
    { name: ['Ouverture', 'opening'], time: '15–20 s', secs: 18, what: ['Saluer, se présenter, rappeler la situation, demander la permission de poser des questions', 'greet, introduce yourself, recall the situation, ask for permission to ask questions'], say: ['« Bonjour Madame, je viens d’arriver dans le quartier… »', 'Hello, I have just arrived in the neighbourhood…'] },
    { name: ['Questions générales', 'general questions'], time: '1 min', secs: 60, what: ['Comprendre le cadre : quoi, où, quand, qui', 'understand the frame: what, where, when, who'], say: ['« En quoi consiste exactement… ? »', 'What exactly does… consist of?'] },
    { name: ['Questions précises et relances', 'precise questions, following up'], time: '2 min', secs: 120, what: ['Détails pratiques, prix, conditions, conseils ; réagir à chaque réponse', 'practical details, prices, conditions, advice; react to each answer'], say: ['« Ah d’accord. Et dans ce cas, est-ce qu’il faut réserver ? »', 'Oh, I see. And in that case, does one have to book?'] },
    { name: ['Clôture', 'closing'], time: '15 s', secs: 15, what: ['Résumer, remercier, prendre congé', 'sum up, thank, take your leave'], say: ['« Merci infiniment, c’est très clair. Bonne journée ! »', 'Thank you so much, it is very clear. Have a nice day!'] },
  ],
  argue: [
    { name: ['Introduction', 'introduction'], time: '30–40 s', secs: 35, what: ['Accroche (un constat), reformulation de la question, votre position (sans annoncer le plan)', 'a hook (a fact), the question in other words, your position (without announcing your plan)'], say: ['De nos jours… · On entend souvent dire que… · La question est de savoir si… · Personnellement, je pense que…', 'Nowadays… · People often say that… · The question is whether… · Personally, I think that…'] },
    { name: ['Développement', 'development'], time: '2 min–2 min 30', secs: 135, what: ['Argument 1 + exemple · Argument 2 + exemple · Nuance ou point de vue opposé', 'argument 1 + example · argument 2 + example · a nuance or the opposite view'], say: ['Tout d’abord… · Ensuite / De plus… · Par exemple… · C’est pourquoi… · Certes… mais… · Néanmoins…', 'First of all… · Next / What is more… · For example… · That is why… · Admittedly… but… · Nevertheless…'] },
    { name: ['Conclusion', 'conclusion'], time: '20–30 s', secs: 25, what: ['Résumé, réponse claire à la question, ouverture', 'a summary, a clear answer to the question, an opening'], say: ['En somme… · Pour conclure… · C’est pourquoi je reste convaincu(e) que… · On peut d’ailleurs se demander si…', 'In short… · To conclude… · That is why I remain convinced that… · One may wonder, in fact, whether…'] },
    { name: ['Relances', 'follow-up questions'], time: '≈ 1 min', secs: 60, what: ['Répondre aux questions de l’examinateur, défendre ou nuancer', 'answer the examiner’s questions, defend or qualify your opinion'], say: ['C’est une bonne question… · Vous avez raison sur ce point, mais… · Je maintiens que…', 'That is a good question… · You are right on that point, but… · I maintain that…'] },
  ],
};

const nameOf = (id: string) => STRUCTURES.find(s => s.id === id)!.name;
const row = (asks: Pair, id: string, sheet: string): ChoiceRow => ({ asks, id, name: nameOf(id), sheet });
export const CHOICE: ChoiceRow[] = [
  row(['Faut-il… ? · Êtes-vous d’accord ? · Doit-on… ?', 'should one…? · do you agree?'], 'A', 'argue-a'),
  row(['Quels sont les avantages et les inconvénients… ? · Est-ce une bonne chose ?', 'the pros and cons · is it a good thing?'], 'B', 'argue-b'),
  row(['Pourquoi… ? · Quel est l’intérêt de… ? · Pour quelles raisons… ?', 'why…? · what is the point of…?'], 'C', 'argue-c'),
  row(['Que pensez-vous de… (un problème) ? · Comment lutter contre… ?', 'what do you think of (a problem)? · how can we fight…?'], 'D', 'argue-d'),
  row(['Aimeriez-vous… ? · Et vous, personnellement… ?', 'would you like to…? · and you, personally?'], 'E', 'argue-e'),
  row(['Immigration, cultures, habitudes d’un pays', 'immigration, cultures, a country’s habits'], 'F', 'argue-f'),
  row(['Un changement dans le temps (technologie, famille, travail)', 'a change over time (technology, family, work)'], 'G', 'argue-g'),
];

export const CHECKS: Pair[] = [
  ['Je salue l’examinateur et je souris.', 'I greet the examiner, and I smile.'],
  ['Tâche 2 : je repère le rôle et le registre (tu ou vous) dès la lecture de la consigne.', 'Task 2: I find the role and the register as soon as I read the prompt.'],
  ['Tâche 2 : je note 3 blocs de mots-clés et 3 questions de réserve.', 'Task 2: I write down 3 blocks of keywords and 3 questions in reserve.'],
  ['Tâche 2 : je réagis à chaque réponse avant de poser la question suivante.', 'Task 2: I react to each answer before asking the next question.'],
  ['Tâche 3 : j’annonce ma position dès l’introduction.', 'Task 3: I give my position in the introduction.'],
  ['Tâche 3 : 2 arguments et 1 nuance, chacun avec un exemple.', 'Task 3: 2 arguments and 1 nuance, each with an example.'],
  ['Tâche 3 : je conclus avant que le temps ne s’écoule.', 'Task 3: I conclude before the time runs out.'],
  ['Je continue de parler jusqu’à ce que l’examinateur m’arrête.', 'I go on speaking until the examiner stops me.'],
];
export const GRID: Grid[] = [
  { ink: 't2', name: 'Task 2', rows: [
    ['J’ai gardé le même registre (tu ou vous) du début à la fin', 'I kept the same register from beginning to end'], ['J’ai posé au moins 10 questions', 'I asked at least 10 questions'], ['J’ai utilisé au moins 4 formes de questions différentes', 'I used at least 4 different question forms'],
    ['J’ai réagi aux réponses et relancé', 'I reacted to the answers and followed up'], ['J’ai ouvert et clôturé l’échange poliment', 'I opened and closed the conversation politely']] },
  { ink: 't3', name: 'Task 3', rows: [
    ['J’ai annoncé ma position dans l’introduction', 'I gave my position in the introduction'], ['J’ai développé 2 arguments avec explication et exemple', 'I developed 2 arguments, with an explanation and an example'], ['J’ai nuancé avec « certes… néanmoins » ou « il est vrai que… cependant »', 'I added a nuance'],
    ['J’ai utilisé au moins 8 connecteurs différents', 'I used at least 8 different linking words'], ['J’ai conclu avec une ouverture', 'I concluded with an opening']] },
  { ink: 'ref', name: 'Both tasks', rows: [
    ['J’ai parlé sans longues pauses', 'I spoke without long pauses'], ['J’ai utilisé au moins un conditionnel et un subjonctif', 'I used at least one conditional and one subjunctive']] },
];
export const WEEKS: Week[] = [
  { n: 1, t2: [['The method', 'ask'], ['Scenes 1 to 4', 's-1']], t3: [['The method', 'argue'], ['Themes 1 and 2', 'd-1']] },
  { n: 2, t2: [['Scenes 5 to 9', 's-5']], t3: [['Themes 3 to 5', 'd-3']] },
  { n: 3, t2: [['Scenes 10 to 15', 's-10']], t3: [['Themes 6 to 8', 'd-6']] },
  { n: 4, t2: [['Two scenes a day, drawn at random, in real conditions', 'scenes-draw']], t3: [['Themes 9 and 10', 'd-9'], ['One unknown topic a day, with the 8 angles', 'themes-draw']] },
];
export const SOURCES: SourcesText = {
  list: ['France Éducation International, TCF tout public : format de l’expression orale', 'France Éducation International, TCF Canada', 'formation-tcfcanada.com, Expression orale'],
  note: 'This guide is not an official publication of the test. Check the instructions on the site of France Éducation International before the day.',
};
export const DRAWERS: Drawer[] = WORDS.map(w => ({ id: w.id, title: w.title, size: w.rows.length, part: w.part }));
export const ANGLES: Angle[] = [
  { name: ['Économique', 'economic'], ask: ['Qu’est-ce que ça coûte ou rapporte ?', 'What does it cost, or bring in?'], say: ['Sur le plan financier, …', 'From a financial point of view, …'] },
  { name: ['Santé', 'health'], ask: ['Quel effet sur le corps et l’esprit ?', 'What effect on the body and the mind?'], say: ['Du point de vue de la santé, …', 'From a health point of view, …'] },
  { name: ['Environnement', 'environment'], ask: ['Quel impact sur la planète ?', 'What impact on the planet?'], say: ['D’un point de vue écologique, …', 'From an ecological point of view, …'] },
  { name: ['Social', 'social'], ask: ['Rapproche-t-il ou isole-t-il les gens ?', 'Does it bring people together or isolate them?'], say: ['Sur le plan social, …', 'On a social level, …'] },
  { name: ['Psychologique', 'psychological'], ask: ['Bien-être, stress, confiance en soi ?', 'Well-being, stress, self-confidence?'], say: ['Sur le plan personnel, …', 'On a personal level, …'] },
  { name: ['Éducatif', 'educational'], ask: ['Qu’est-ce qu’on apprend ?', 'What does one learn?'], say: ['Sur le plan éducatif, …', 'On an educational level, …'] },
  { name: ['Liberté', 'freedom'], ask: ['Limite-t-il ou élargit-il nos choix ?', 'Does it limit our choices, or widen them?'], say: ['Au nom de la liberté individuelle, …', 'In the name of individual freedom, …'] },
  { name: ['Égalité', 'equality'], ask: ['Profite-t-il à tous ou à certains ?', 'Does it benefit everybody, or only some?'], say: ['En termes d’égalité, …', 'In terms of equality, …'] },
];

/** The page where a scene is played. */
export const PLAY: PlayWords = {
  react: [
    ['Très bien, c’est noté.', 'Very well, noted.'], ['Ah, c’est intéressant !', 'Oh, that is interesting!'], ['D’accord, je comprends.', 'All right, I understand.'], ['C’est bon à savoir.', 'That is good to know.'],
    ['Ah bon ? Je ne savais pas.', 'Really? I did not know.'], ['Justement, à ce propos…', 'As it happens, about that…'], ['Parfait, ça m’arrange.', 'Perfect, that suits me.'],
  ],
  reserve: [
    ['Qu’est-ce que vous me conseilleriez ?', 'What would you advise me to do?'], ['Y a-t-il autre chose que je devrais savoir ?', 'Is there anything else I should know?'], ['Et si jamais je change d’avis ?', 'And what if I change my mind?'],
  ],
  check: [
    ['J’ai gardé le même registre du début à la fin.', 'I kept the same register from beginning to end.'], ['J’ai utilisé au moins quatre formes de questions.', 'I used at least four question forms.'],
    ['J’ai réagi aux réponses.', 'I reacted to the answers.'], ['J’ai ouvert et clôturé poliment.', 'I opened and closed politely.'],
  ],
};
/** The page where one speaks about a theme. */
export const SPEAK: SpeakWords = {
  stages: STAGES.argue, names: CHOICE,
  check: [
    ['J’ai annoncé ma position dans l’introduction.', 'I gave my position in the introduction.'], ['J’ai donné deux arguments et une nuance, chacun avec un exemple.', 'I gave two arguments and one nuance, each with an example.'],
    ['J’ai utilisé au moins huit connecteurs différents.', 'I used at least eight different linking words.'], ['J’ai placé trois mots du thème.', 'I used three words of the theme.'], ['J’ai conclu avec une ouverture.', 'I concluded with an opening.'],
  ],
};
/** Subjects that belong to none of the ten themes. */
export const DRAW: DrawWords = {
  angles: ANGLES,
  strange: [
    ['Faut-il interdire les feux d’artifice ?', 'Should fireworks be banned?'], ['Est-il important de connaître ses voisins ?', 'Is it important to know one’s neighbours?'], ['Devrait-on apprendre à jardiner à l’école ?', 'Should gardening be taught at school?'],
    ['Peut-on être heureux en vivant seul ?', 'Can one be happy living alone?'], ['Faut-il toujours dire la vérité ?', 'Should one always tell the truth?'], ['La mode est-elle une perte de temps ?', 'Is fashion a waste of time?'],
    ['Devrait-on faire la sieste au travail ?', 'Should people take a nap at work?'], ['Les musées devraient-ils être gratuits ?', 'Should museums be free?'], ['Faut-il supprimer l’argent liquide ?', 'Should cash be abolished?'],
    ['Est-il utile de tenir un journal intime ?', 'Is it useful to keep a diary?'], ['Doit-on fêter son anniversaire à tout âge ?', 'Should one celebrate one’s birthday at any age?'], ['Faut-il apprendre à perdre ?', 'Does one have to learn how to lose?'],
  ],
};
/** Task 1 of the mock test: one question every forty seconds. */
export const ABOUT: Pair[] = [
  ['Pouvez-vous vous présenter ?', 'Can you introduce yourself?'], ['Que faites-vous dans la vie, et qu’est-ce qui vous plaît dans cette activité ?', 'What do you do, and what do you like about it?'], ['Parlez-moi de l’endroit où vous habitez.', 'Tell me about the place where you live.'],
];

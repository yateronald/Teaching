// An exam series in the way of the TCF tout public, « Maîtrise des structures de la
// langue »: 18 questions, 15 minutes, from A1 to C2. The questions are our own.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'serie-tcf-structures-1',
  memo: {
    title: b('This test in short', 'L’épreuve en bref'),
    body: b(
      'The TCF tout public has a test on grammar and vocabulary called **Maîtrise des structures de la langue**: 18 questions in 15 minutes, from easy to difficult.\n\nThe TCF Canada does not have this test. There, your grammar and your vocabulary count in the writing and speaking marks, so the practice is useful all the same.',
      'Le TCF tout public comporte une épreuve de grammaire et de vocabulaire, la **maîtrise des structures de la langue** : 18 questions en 15 minutes, du plus facile au plus difficile.\n\nLe TCF Canada ne comporte pas cette épreuve. La grammaire et le vocabulaire y comptent dans les notes d’expression écrite et orale : cet entraînement reste donc utile.',
    ),
    table: {
      head: [b('What you are asked', 'Ce qu’on vous demande'), b('How to answer', 'Comment répondre')],
      rows: [
        [b('Complete a sentence', 'Compléter une phrase'), b('Read to the end first: the clue is often after the gap.', 'Lisez d’abord jusqu’au bout : l’indice est souvent après le trou.')],
        [b('Replace the words in bold', 'Remplacer les mots en gras'), b('Say the sentence again with each choice.', 'Relisez la phrase avec chaque choix.')],
        [b('Find the wording for a situation', 'Trouver la formulation d’une situation'), b('Who are you talking to? Tu or vous?', 'À qui parlez-vous ? Tu ou vous ?')],
        [b('Find a mistake', 'Trouver une erreur'), b('Check the verb first.', 'Vérifiez d’abord le verbe.')],
      ],
    },
    examples: [
      { fr: 'Moins d’une minute par question', note: b('15 minutes for 18 questions is 50 seconds each. Skip a hard one, then come back.', '15 minutes pour 18 questions, c’est 50 secondes chacune. Passez une question difficile, puis revenez-y.') },
    ],
  },
  steps: [],
  exam: {
    model: 'tcf', seconds: 900,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Vous ___ quel âge ?', options: ['avez', 'êtes', 'faites', 'allez'], point: b('Avoir and être', 'Avoir et être'), why: b('In French, you **have** an age: j’ai vingt ans.', 'En français, on **a** un âge : j’ai vingt ans.') },
      { task: 'gap', level: 'A1', fr: 'Je vais ___ boulangerie acheter une baguette.', options: ['à la', 'au', 'chez la', 'en'], point: b('Prepositions of place', 'Les prépositions de lieu'), why: b('A place, feminine: **à la** boulangerie. Chez is for a person: chez le boulanger.', 'Un lieu, au féminin : **à la** boulangerie. Chez s’emploie avec une personne : chez le boulanger.') },
      { task: 'situation', level: 'A1', fr: 'Le matin, vous entrez dans un magasin. Vous dites au vendeur :', options: ['Bonjour, monsieur.', 'Salut, toi !', 'Bonne nuit, monsieur.', 'À bientôt, monsieur.'], point: b('Greetings and register', 'Les salutations et le registre'), why: b('A polite greeting to someone you do not know.', 'Une salutation polie à une personne qu’on ne connaît pas.') },
      { task: 'gap', level: 'A2', fr: 'Mon frère est plus grand ___ moi.', options: ['que', 'de', 'comme', 'à'], point: b('Comparing', 'La comparaison'), why: b('Plus, moins, aussi… **que**.', 'Plus, moins, aussi… **que**.') },
      { task: 'same', level: 'A2', fr: '**Il est nécessaire de** réserver une table.', options: ['Il faut', 'Il peut', 'Il vaut', 'Il veut'], point: b('Saying what is needed: il faut', 'Exprimer l’obligation : il faut'), why: b('**Il faut** + infinitive: it is necessary to.', '**Il faut** + infinitif : c’est nécessaire.') },
      { task: 'gap', level: 'A2', fr: 'Ce pull est trop petit. Je préfère ___ que tu portes.', options: ['celui', 'ce', 'cela', 'lequel'], point: b('Celui, celle, ceux', 'Celui, celle, ceux'), why: b('**Celui** replaces le pull: the one that you wear.', '**Celui** remplace le pull : celui que tu portes.') },
      { task: 'gap', level: 'B1', fr: 'Il faut que tu ___ à la mairie avant midi.', options: ['ailles', 'vas', 'iras', 'allais'], point: b('Present subjunctive', 'Le subjonctif présent'), why: b('Il faut que + subjunctive: que tu **ailles**.', 'Il faut que + subjonctif : que tu **ailles**.') },
      { task: 'gap', level: 'B1', fr: 'C’est la collègue avec ___ je déjeune.', options: ['qui', 'que', 'dont', 'quoi'], point: b('Relative pronouns', 'Les pronoms relatifs'), why: b('After a preposition, for a person: avec **qui**.', 'Après une préposition, pour une personne : avec **qui**.') },
      { task: 'same', level: 'B1', fr: 'Le magasin est fermé **à cause des** travaux.', options: ['en raison des', 'grâce aux', 'malgré les', 'au lieu des'], point: b('Cause', 'La cause'), why: b('**En raison de** is the formal way to say à cause de. Grâce à is for a happy cause.', '**En raison de** est la forme soutenue de à cause de. Grâce à introduit une cause heureuse.') },
      { task: 'error', level: 'B1', fr: '[[S’il fera beau]] demain, [[nous irons]] [[nous promener]] [[au bord du lac]].', answer: 0, fix: 'S’il fait beau', point: b('Si + present', 'Si + présent'), why: b('Never a future after si: s’il **fait** beau, nous irons.', 'Jamais de futur après si : s’il **fait** beau, nous irons.') },
      { task: 'gap', level: 'B2', fr: '___il soit très occupé, il répond toujours à ses messages.', options: ['Bien qu’', 'Parce qu’', 'Puisqu’', 'Pendant qu’'], point: b('Concession: bien que', 'La concession : bien que'), why: b('**Soit** is a subjunctive: only **bien que** takes it here.', '**Soit** est un subjonctif : seul **bien que** le demande ici.') },
      { task: 'same', level: 'B2', fr: 'Elle a fini par **avouer** son erreur.', options: ['reconnaître', 'cacher', 'corriger', 'répéter'], point: b('Verbs with a close meaning', 'Les verbes de sens proche'), why: b('**Avouer** means to admit something you had hidden: **reconnaître** une erreur.', '**Avouer**, c’est dire ce qu’on cachait : **reconnaître** une erreur.') },
      { task: 'gap', level: 'B2', fr: 'Si vous m’aviez prévenu, je ___ vous chercher à la gare.', options: ['serais venu', 'étais venu', 'venais', 'serai venu'], point: b('Si + plus-que-parfait', 'Si + plus-que-parfait'), why: b('Si + plus-que-parfait, then the past conditional: je **serais venu**.', 'Si + plus-que-parfait, puis le conditionnel passé : je **serais venu**.') },
      { task: 'situation', level: 'B2', fr: 'Vous terminez une lettre officielle à une directrice que vous ne connaissez pas. Vous écrivez :', options: ['Je vous prie d’agréer, Madame, mes salutations distinguées.', 'Grosses bises, Madame, et à très vite.', 'Allez, bonne journée, Madame !', 'Je vous embrasse, Madame.'], point: b('Greetings and register', 'Les salutations et le registre'), why: b('The set phrase that closes a formal letter.', 'C’est la formule qui termine une lettre officielle.') },
      { task: 'gap', level: 'C1', fr: 'Pour peu que vous ___ en retard, on vous refusera l’entrée.', options: ['soyez', 'êtes', 'serez', 'seriez'], point: b('Conjunctions with the subjunctive', 'Les conjonctions suivies du subjonctif'), why: b('**Pour peu que** (if only, as soon as) + subjunctive.', '**Pour peu que** (il suffit que) + subjonctif.') },
      { task: 'same', level: 'C1', fr: 'Ces critiques ont été **balayées d’un revers de main**.', options: ['écartées sans examen', 'étudiées avec soin', 'publiées sans tarder', 'acceptées à regret'], point: b('Idioms', 'Les expressions imagées'), why: b('**Balayer d’un revers de main**: to reject something without looking at it.', '**Balayer d’un revers de main** : rejeter sans prendre la peine d’examiner.') },
      { task: 'gap', level: 'C2', fr: 'Je crains qu’il ___ déjà trop tard.', options: ['ne soit', 'n’est', 'ne sera', 'ne serait'], point: b('Ne after craindre que', 'Le « ne » après craindre que'), why: b('Craindre que + subjunctive. This **ne** is not a negative: it belongs to careful French.', 'Craindre que + subjonctif. Ce **ne** n’est pas une négation : il appartient à la langue soignée.') },
      { task: 'gap', level: 'C2', fr: 'Quelque ___ que soient ses arguments, ils ne m’ont pas convaincu.', options: ['brillants', 'brillant', 'brillante', 'brillamment'], point: b('Quelque… que', 'Quelque… que'), why: b('**Quelque** does not change here (however), but the adjective agrees with ses arguments: **brillants**.', '**Quelque** est ici invariable (si), mais l’adjectif s’accorde avec ses arguments : **brillants**.') },
    ],
  },
};

export default drill;

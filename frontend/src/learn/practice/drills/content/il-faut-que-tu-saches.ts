// B1 grammar, a workshop: the present subjunctive, its forms and its use after necessity, wish, feeling.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'il-faut-que-tu-saches',
  memo: {
    title: b('The subjunctive: when and how', 'Le subjonctif : quand et comment'),
    body: b(
      '**When?** After **que**, when the first verb expresses a necessity (il faut que), a wish (je veux que) or a feeling (je suis content que), and the two verbs have two different subjects. With one subject only, use the infinitive: Je veux **partir**.\n\n**How?** Take the present with **ils**, remove -ent and add **-e, -es, -e, -ent**: ils prennent, que je **prenne**. With **nous** and **vous**, the form is the same as the imparfait: que nous **prenions**, que vous **preniez**.\n\nSeven very frequent verbs do not follow this rule: learn the table by heart.',
      '**Quand ?** Après **que**, quand le premier verbe exprime une nécessité (il faut que), un souhait (je veux que) ou un sentiment (je suis content que), et que les deux verbes ont deux sujets différents. Avec un seul sujet, on emploie l’infinitif : Je veux **partir**.\n\n**Comment ?** Prenez le présent avec **ils**, enlevez -ent et ajoutez **-e, -es, -e, -ent** : ils prennent, que je **prenne**. Avec **nous** et **vous**, la forme est celle de l’imparfait : que nous **prenions**, que vous **preniez**.\n\nSept verbes très fréquents ne suivent pas cette règle : apprenez le tableau par cœur.',
    ),
    table: {
      head: ['', 'que je', 'que nous'],
      rows: [
        ['être', '**sois**', '**soyons**'],
        ['avoir', '**aie**', '**ayons**'],
        ['aller', '**aille**', '**allions**'],
        ['faire', '**fasse**', '**fassions**'],
        ['savoir', '**sache**', '**sachions**'],
        ['pouvoir', '**puisse**', '**puissions**'],
        ['vouloir', '**veuille**', '**voulions**'],
      ],
    },
    examples: [
      { fr: 'Il faut que tu **viennes** demain.', note: b('Ils viennent: que tu viennes.', 'Ils viennent : que tu viennes.') },
      { fr: 'Je veux **partir**. Je veux que tu **partes**.', note: b('One subject: infinitive. Two subjects: que + subjunctive.', 'Un seul sujet : infinitif. Deux sujets : que + subjonctif.') },
      { fr: 'Elle est triste que nous **partions**.', note: b('A feeling: subjunctive.', 'Un sentiment : subjonctif.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('These phrases all call for the subjunctive. What do they express?', 'Ces expressions demandent toutes le subjonctif. Qu’expriment-elles ?'),
      buckets: [b('Necessity, advice', 'Nécessité, conseil'), b('Wish, will', 'Souhait, volonté'), b('Feeling', 'Sentiment')],
      items: [
        { text: 'il faut que', bucket: 0 }, { text: 'il est important que', bucket: 0 }, { text: 'il vaut mieux que', bucket: 0 },
        { text: 'je veux que', bucket: 1 }, { text: 'j’aimerais que', bucket: 1 }, { text: 'nous souhaitons que', bucket: 1 },
        { text: 'je suis content que', bucket: 2 }, { text: 'j’ai peur que', bucket: 2 }, { text: 'ça m’étonne que', bucket: 2 },
      ],
      explain: b('Necessity, wish, feeling: three families that are followed by **que** + subjunctive.', 'Nécessité, souhait, sentiment : trois familles suivies de **que** + subjonctif.'),
      learn: b('**Il pleut** states a fact. **Je suis triste qu’il pleuve** reacts to it: when you react to a fact, use the subjunctive.', '**Il pleut** : on constate un fait. **Je suis triste qu’il pleuve** : on réagit à ce fait, et la réaction demande le subjonctif.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Seven verbs to know by heart. Match each infinitive with its subjunctive.', 'Sept verbes à connaître par cœur. Associez chaque infinitif à son subjonctif.'),
      pairs: [
        ['être', 'que tu sois'],
        ['avoir', 'que tu aies'],
        ['aller', 'que tu ailles'],
        ['faire', 'que tu fasses'],
        ['savoir', 'que tu saches'],
        ['pouvoir', 'que tu puisses'],
        ['vouloir', 'que tu veuilles'],
      ],
      learn: b('Do not mix up **que j’aie** (avoir, it sounds like the è in père) and **que j’aille** (aller, it rhymes with travaille).', 'Ne confondez pas **que j’aie** (avoir, on entend le è de père) et **que j’aille** (aller, comme dans travaille).'),
    },
    {
      kind: 'table', prompt: b('For all the other verbs, start from ils. Fill in the subjunctive.', 'Pour les autres verbes, partez de ils. Complétez le subjonctif.'),
      cols: [b('Present', 'Présent'), 'il faut que je', 'il faut que nous'],
      rows: [
        ['ils finissent', { a: ['finisse'] }, { a: ['finissions'] }],
        ['ils prennent', 'prenne', { a: ['prenions'] }],
        ['ils viennent', { a: ['vienne'] }, 'venions'],
        ['ils boivent', { a: ['boive'] }, { a: ['buvions'] }],
        ['ils disent', { a: ['dise'] }, { a: ['disions'] }],
      ],
      why: b('Je, tu, il, ils come from **ils** in the present: ils boivent, que je **boive**. Nous and vous are like the imparfait: que nous **buvions**.', 'Je, tu, il, ils viennent du présent avec **ils** : ils boivent, que je **boive**. Nous et vous sont comme à l’imparfait : que nous **buvions**.'),
      learn: b('With **nous** and **vous**, listen for the i: nous buvons, but il faut que nous buv**i**ons. Two exceptions: **soyons**, **ayons**.', 'Avec **nous** et **vous**, écoutez le i : nous buvons, mais il faut que nous buv**i**ons. Deux exceptions : **soyons**, **ayons**.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Omar, from Abidjan, goes away for two weeks and leaves his parrot, Flaubert, with a friend. Complete his instructions.', 'Omar, d’Abidjan, part deux semaines et confie son perroquet, Flaubert, à une amie. Complétez ses consignes.'),
      text: 'Chère Elif,\n\nMerci de garder Flaubert pendant mon voyage à Genève ! Il faut que tu ___ deux ou trois choses.\n\nIl est essentiel qu’il ___ toujours de l’eau fraîche. Le vétérinaire préfère qu’il ___ des fruits plutôt que du pain.\n\nMa voisine est sympathique, mais elle veut que Flaubert ___ silencieux après vingt-deux heures. Bonne chance…\n\nLe soir, j’aimerais que vous ___ tous les deux sur le balcon : il adore regarder la lagune.\n\nUne dernière chose, très importante : Flaubert répète tout. Il vaut mieux que tu ne ___ pas de secrets devant lui !\n\nJe suis vraiment heureux que tu ___ t’occuper de lui.\n\nOmar',
      gaps: [
        { a: 'saches', o: ['saches', 'sais', 'sauras'], why: b('**Il faut que** + subjunctive. Savoir: que tu **saches**.', '**Il faut que** + subjonctif. Savoir : que tu **saches**.') },
        { a: 'ait', o: ['ait', 'a', 'aura'], why: b('**Il est essentiel que**: a necessity. Avoir: qu’il **ait**.', '**Il est essentiel que** : une nécessité. Avoir : qu’il **ait**.') },
        { a: 'prenne', o: ['prenne', 'prend', 'prendra'], why: b('**Préférer que**: a wish. Ils prennent: qu’il **prenne**.', '**Préférer que** : un souhait. Ils prennent : qu’il **prenne**.') },
        { a: 'soit', o: ['soit', 'est', 'sera'], why: b('**Vouloir que** + subjunctive. Être: que Flaubert **soit**.', '**Vouloir que** + subjonctif. Être : que Flaubert **soit**.') },
        { a: 'alliez', o: ['alliez', 'allez', 'irez'], why: b('**J’aimerais que**: a wish. Aller: que vous all**i**ez.', '**J’aimerais que** : un souhait. Aller : que vous all**i**ez.') },
        { a: 'dises', o: ['dises', 'dis', 'diras'], why: b('**Il vaut mieux que**: advice, so subjunctive. Ils disent: que tu **dises**.', '**Il vaut mieux que** : un conseil, donc le subjonctif. Ils disent : que tu **dises**.') },
        { a: 'puisses', o: ['puisses', 'peux', 'pourras'], why: b('**Être heureux que**: a feeling. Pouvoir: que tu **puisses**.', '**Être heureux que** : un sentiment. Pouvoir : que tu **puisses**.') },
      ],
      learn: b('To sound less bossy, put the first verb in the conditional: **il faudrait que** tu viennes, **il vaudrait mieux que** tu viennes.', 'Pour donner une consigne avec douceur, mettez le premier verbe au conditionnel : **il faudrait que** tu viennes.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Is the sentence right?', 'La phrase est-elle correcte ?'), choices: [b('Right', 'Correcte'), b('Wrong', 'Incorrecte')],
      items: [
        { fr: 'Je suis triste que tu partes déjà.', a: 0, why: b('A feeling, two subjects: subjunctive.', 'Un sentiment, deux sujets : subjonctif.') },
        { fr: 'Il faut que tu viens plus tôt demain.', a: 1, why: b('Il faut que tu **viennes**.', 'Il faut que tu **viennes**.') },
        { fr: 'Il faut que nous soyons à l’heure.', a: 0 },
        { fr: 'J’aimerais que vous faites moins de bruit.', a: 1, why: b('J’aimerais que vous **fassiez**.', 'J’aimerais que vous **fassiez**.') },
        { fr: 'Je veux que je parte en vacances.', a: 1, why: b('Only one subject, je: Je veux **partir** en vacances.', 'Un seul sujet, je : Je veux **partir** en vacances.') },
        { fr: 'Je suis contente de te voir.', a: 0, why: b('Only one subject: de + infinitive.', 'Un seul sujet : de + infinitif.') },
        { fr: 'Elle a peur que le chat sort.', a: 1, why: b('Elle a peur que le chat **sorte**.', 'Elle a peur que le chat **sorte**.') },
        { fr: 'Il est important que tu aies ton passeport.', a: 0 },
        { fr: 'Il vaut mieux que tu prends un parapluie.', a: 1, why: b('Il vaut mieux que tu **prennes**.', 'Il vaut mieux que tu **prennes**.') },
        { fr: 'Nous voulons que nos enfants soient heureux.', a: 0, why: b('A wish, two subjects: subjunctive.', 'Un souhait, deux sujets : subjonctif.') },
        { fr: 'Ça m’étonne qu’elle ne réponde pas.', a: 0, why: b('**Ça m’étonne que**: a feeling, so subjunctive.', '**Ça m’étonne que** : un sentiment, donc le subjonctif.') },
      ],
      learn: b('Count the subjects. One: infinitive, **je veux dormir**. Two: que + subjunctive, **je veux que tu dormes**.', 'Comptez les sujets. Un seul : infinitif, **je veux dormir**. Deux : que + subjonctif, **je veux que tu dormes**.'),
    },
    {
      kind: 'order', prompt: b('After one week, some good news. Build the sentence. One word is not needed.', 'Après une semaine, une bonne nouvelle. Construisez la phrase. Un mot est en trop.'),
      words: ['La voisine', 'est', 'contente', 'que', 'Flaubert', 'dorme', 'la nuit'], extra: ['dort'], tr: 'The neighbour is glad that Flaubert sleeps at night.',
      explain: b('**Être content que**: a feeling, so subjunctive. Ils dorment: qu’il **dorme**.', '**Être content que** : un sentiment, donc le subjonctif. Ils dorment : qu’il **dorme**.'),
      learn: b('Often one sound gives the mood away: il **dort**, qu’il **dorme**; il **sort**, qu’il **sorte**; il **met**, qu’il **mette**.', 'Souvent, une consonne suffit pour reconnaître le mode : il **dort**, qu’il **dorme** ; il **sort**, qu’il **sorte** ; il **met**, qu’il **mette**.'),
    },
    {
      kind: 'rewrite', prompt: b('Write the sentence again, starting as shown.', 'Réécrivez la phrase avec le début proposé.'),
      rounds: [
        { from: 'Tu dois partir maintenant.', start: 'Il faut que tu', answers: ['partes maintenant'], why: b('Ils partent: que tu **partes**.', 'Ils partent : que tu **partes**.') },
        { from: 'Fais attention à la porte !', start: 'Je veux que tu', answers: ['fasses attention à la porte'], why: b('Vouloir que + subjunctive. Faire: que tu **fasses**.', 'Vouloir que + subjonctif. Faire : que tu **fasses**.') },
        { from: 'Nous devons prendre un taxi.', start: 'Il faut que nous', answers: ['prenions un taxi'], why: b('With nous, like the imparfait: que nous **prenions**.', 'Avec nous, comme à l’imparfait : que nous **prenions**.') },
        { from: 'Elle ne peut pas venir. C’est dommage.', start: 'C’est dommage qu’elle ne', answers: ['puisse pas venir'], why: b('**C’est dommage que**: a feeling. Pouvoir: qu’elle **puisse**.', '**C’est dommage que** : un sentiment. Pouvoir : qu’elle **puisse**.') },
      ],
      learn: b('With regular -er verbs, je, tu, il and ils do not change: tu parles, il faut que **tu parles**. Practise with the other verbs.', 'Avec les verbes réguliers en -er, je, tu, il et ils ne changent pas : tu parles, il faut que **tu parles**. Exercez-vous sur les autres.'),
    },
    {
      kind: 'talk', who: 'Omar', prompt: b('The day before he comes home, Omar calls from Geneva. Answer for Elif.', 'La veille de son retour, Omar appelle de Genève. Répondez à la place d’Elif.'),
      scene: b('Flaubert is fine. But he heard one of Elif’s phone calls, and he has learnt a new sentence.', 'Flaubert va bien. Mais il a entendu Elif parler au téléphone, et il a appris une nouvelle phrase.'),
      turns: [
        { them: 'Allô, Elif ? Tout va bien avec Flaubert ?' },
        { say: ['Oui, mais j’ai peur que tu sois un peu surpris au retour.', 'Oui, mais j’ai peur que tu es un peu surpris au retour.', 'Oui, mais j’ai peur que tu seras un peu surpris au retour.'], why: b('**Avoir peur que**: a feeling. Être: que tu **sois**.', '**Avoir peur que** : un sentiment. Être : que tu **sois**.') },
        { them: 'Surpris ? Pourquoi est-ce que tu parles si bas ?' },
        { say: ['Parce que je préfère qu’il ne nous entende pas.', 'Parce que je préfère qu’il ne nous entend pas.', 'Parce que je préfère qu’il ne nous entendra pas.'], why: b('**Préférer que** + subjunctive. Ils entendent: qu’il **entende**.', '**Préférer que** + subjonctif. Ils entendent : qu’il **entende**.') },
        { them: 'Mais enfin, qu’est-ce qu’il a fait ?' },
        { say: ['Il crie « Omar ronfle ! ». Je suis désolée que tu l’apprennes comme ça.', 'Il crie « Omar ronfle ! ». Je suis désolée que tu l’apprends comme ça.', 'Il crie « Omar ronfle ! ». Je suis désolée que tu l’apprendras comme ça.'], why: b('**Être désolé que**: a feeling. Ils apprennent: que tu **apprennes**.', '**Être désolé que** : un sentiment. Ils apprennent : que tu **apprennes**.') },
        { them: 'Ha ha ! C’est vrai, je ronfle. Mais qui lui a dit ça ?' },
        { say: ['Moi, au téléphone, à ma sœur. Je ne voulais pas que tu le saches !', 'Moi, au téléphone, à ma sœur. Je ne voulais pas que tu le sais !', 'Moi, au téléphone, à ma sœur. Je ne voulais pas que tu le savais !'], why: b('**Vouloir que** + subjunctive, in the past too: je ne voulais pas que tu le **saches**.', '**Vouloir que** + subjonctif, au passé aussi : je ne voulais pas que tu le **saches**.') },
        { them: 'Ce n’est pas grave. Et toi, tu as aimé vivre avec lui ?' },
        { say: ['Beaucoup ! J’aimerais qu’il vienne chez moi de temps en temps.', 'Beaucoup ! J’aimerais qu’il vient chez moi de temps en temps.', 'Beaucoup ! J’aimerais qu’il viendra chez moi de temps en temps.'], why: b('**J’aimerais que**: a wish. Ils viennent: qu’il **vienne**.', '**J’aimerais que** : un souhait. Ils viennent : qu’il **vienne**.') },
      ],
      learn: b('A set phrase to keep: « Il est malade ? » « **Pas que je sache.** » It means: not as far as I know.', 'Une expression à garder : « Il est malade ? » « **Pas que je sache.** » Cela veut dire : je ne crois pas, personne ne me l’a dit.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Le médecin veut que je ___ plus d’exercice.', options: ['fasse', 'fais', 'ferai', 'faire'], point: b('Subjunctive after a wish', 'Le subjonctif après un souhait'), why: b('Vouloir que + subjunctive: que je **fasse**.', 'Vouloir que + subjonctif : que je **fasse**.') },
      { task: 'gap', level: 'B1', fr: 'Je suis surpris que Fatou ne ___ pas nager : elle habite au bord de la mer.', options: ['sache', 'sait', 'saura', 'savait'], point: b('Subjunctive after a feeling', 'Le subjonctif après un sentiment'), why: b('Être surpris que: a feeling. Savoir: qu’elle **sache**.', 'Être surpris que : un sentiment. Savoir : qu’elle **sache**.') },
      { task: 'same', level: 'B1', fr: '**Vous devez être** à la gare à six heures.', options: ['Il faut que vous soyez', 'Il faut que vous êtes', 'Il faut que vous serez', 'Il faut que vous étiez'], point: b('Il faut que + subjunctive', 'Il faut que + subjonctif'), why: b('Devoir = il faut que. Être: que vous **soyez**.', 'Devoir = il faut que. Être : que vous **soyez**.') },
      { task: 'situation', level: 'B1', fr: 'Un ami accepte votre invitation. Vous lui répondez :', options: ['Je suis ravi que tu viennes !', 'Je suis ravi que tu viens !', 'Je suis ravi que tu viendras !', 'Je suis ravi de venir !'], point: b('Subjunctive after a feeling', 'Le subjonctif après un sentiment'), why: b('A feeling and two subjects, je and tu: que tu **viennes**.', 'Un sentiment et deux sujets, je et tu : que tu **viennes**.') },
      { task: 'error', level: 'B1', fr: '[[Il est important que]] [[nous buvons]] [[beaucoup d’eau]] [[quand il fait très chaud]].', answer: 1, fix: 'nous buvions', point: b('Subjunctive with nous and vous', 'Le subjonctif avec nous et vous'), why: b('Il est important que + subjunctive: que nous buv**i**ons.', 'Il est important que + subjonctif : que nous buv**i**ons.') },
    ],
  },
};

export default drill;

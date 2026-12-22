// B2 grammar, a mistake hunt: agreement, tenses and moods in a formal email.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-mail-au-proprietaire',
  memo: {
    title: b('Four checks before you press Send', 'Quatre points à vérifier avant d’envoyer'),
    body: b(
      '**Si**: never a conditional right after it. Si vous **étiez** là, je viendrais. Si j’**avais** su, je serais venu.\n\n**Subjunctive**: after il faut que, bien que, pour que, à condition que. But the indicative after parce que, dès que, j’espère que.\n\n**Agreement**: with avoir, the participle agrees with its object only when the object comes before it.\n\n**Dont**: when the verb takes de. Parler **de** quelque chose: la fuite **dont** je parle.',
      '**Si** : jamais de conditionnel juste après. Si vous **étiez** là, je viendrais. Si j’**avais** su, je serais venu.\n\n**Subjonctif** : après il faut que, bien que, pour que, à condition que. Mais l’indicatif après parce que, dès que, j’espère que.\n\n**Accord** : avec avoir, le participe s’accorde avec son complément seulement si celui-ci est placé avant.\n\n**Dont** : quand le verbe se construit avec de. Parler **de** quelque chose : la fuite **dont** je parle.',
    ),
    table: {
      head: ['', b('Wrong', 'Faux'), b('Right', 'Juste')],
      rows: [
        ['Si', 'si vous seriez libre', 'si vous **étiez** libre'],
        [b('Subjunctive', 'Subjonctif'), 'il faut que vous venez', 'il faut que vous **veniez**'],
        [b('Agreement', 'Accord'), 'les photos que j’ai pris', 'les photos que j’ai **prises**'],
        ['Dont', 'la fuite que je parle', 'la fuite **dont** je parle'],
      ],
    },
    examples: [
      { fr: 'Bien que le robinet **soit** fermé, l’eau coule.', note: b('Bien que + subjunctive.', 'Bien que + subjonctif.') },
      { fr: 'Dès que le plafond **sera** sec, un peintre viendra.', note: b('Dès que + future, when the main verb is in the future.', 'Dès que + futur, quand le verbe principal est au futur.') },
      { fr: 'Personne n’est **venu**.', note: b('Personne is masculine singular here.', 'Personne est ici masculin singulier.') },
    ],
  },
  steps: [
    {
      kind: 'hunt', look: 'email', prompt: b('Clara is about to send this email. Find and correct its seven mistakes.', 'Clara va envoyer ce mail. Trouvez et corrigez ses sept erreurs.'),
      text: 'Objet : fuite d’eau dans la cuisine, appartement 12\n\nMonsieur,\n\nJe vous écris au sujet de la fuite [[que]] je vous ai parlé la semaine dernière. Malgré mes trois appels, personne n’est [[venue]] la réparer.\n\nLa situation devient urgente. Les photos que j’ai [[pris]] hier montrent que le plafond est très abîmé. Bien que le robinet [[est]] fermé, l’eau continue de couler, et je ne peux plus cuisiner [[n’y]] recevoir mes amis.\n\nIl faut absolument qu’un plombier [[vient]] cette semaine. Si vous [[seriez]] disponible jeudi, je pourrais vous ouvrir la porte à partir de 17 heures.\n\nDans l’attente de votre réponse, je vous prie d’agréer, Monsieur, mes salutations distinguées.\n\nClara Meunier',
      errors: [
        { o: ['dont', 'laquelle', 'quoi'], why: b('Parler **de** quelque chose: la fuite **dont** je vous ai parlé.', 'Parler **de** quelque chose : la fuite **dont** je vous ai parlé.') },
        { o: ['venu', 'venus', 'venir'], why: b('**Personne** (nobody) is masculine singular: personne n’est venu.', 'Le pronom **personne** est masculin singulier : personne n’est venu.') },
        { o: ['prises', 'prise', 'prit'], why: b('The object, les photos, comes before avoir: the participle agrees, **prises**.', 'Le complément, les photos, est placé avant avoir : le participe s’accorde, **prises**.') },
        { o: ['soit', 'sera', 'serait'], why: b('**Bien que** is followed by the subjunctive.', '**Bien que** est suivi du subjonctif.') },
        { o: ['ni', 'nie', 'n’i'], why: b('**Ni** adds a second negative idea. N’y is ne + y.', '**Ni** ajoute une deuxième négation. N’y, c’est ne + y.') },
        { o: ['vienne', 'viendra', 'viennent'], why: b('**Il faut que** is followed by the subjunctive: qu’il vienne.', '**Il faut que** est suivi du subjonctif : qu’il vienne.') },
        { o: ['étiez', 'serez', 'soyez'], why: b('Si + **imparfait**, then the conditional: si vous étiez disponible, je pourrais.', 'Si + **imparfait**, puis le conditionnel : si vous étiez disponible, je pourrais.') },
      ],
      learn: b('Reread an important email three times: once for the agreements, once for the verbs after **que**, once for the small words (**dont**, **ni**, **y**).', 'Relisez trois fois un mail important : une fois pour les accords, une fois pour les verbes après **que**, une fois pour les petits mots (**dont**, **ni**, **y**).'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Indicative or subjunctive?', 'Indicatif ou subjonctif ?'), choices: [b('indicative', 'indicatif'), b('subjunctive', 'subjonctif')],
      items: [
        { fr: 'Je pense qu’il ___ (venir).', a: 0, why: b('An opinion, in the affirmative: indicative.', 'Une opinion, à la forme affirmative : indicatif.') },
        { fr: 'Je voudrais qu’il ___ (venir).', a: 1, why: b('A wish: subjunctive.', 'Un souhait : subjonctif.') },
        { fr: 'Il est certain qu’elle ___ (avoir) raison.', a: 0, why: b('It is certain: indicative.', 'C’est certain : indicatif.') },
        { fr: 'Il est possible qu’elle ___ (avoir) raison.', a: 1, why: b('It is only possible: subjunctive.', 'C’est seulement possible : subjonctif.') },
        { fr: 'Appelez-moi avant que vous ___ (partir).', a: 1, why: b('**Avant que** + subjunctive.', '**Avant que** + subjonctif.') },
        { fr: 'J’espère que tu ___ (aller) bien.', a: 0, why: b('**Espérer que** + indicative, a classic trap.', '**Espérer que** + indicatif, un piège classique.') },
        { fr: 'Je suis content que tu ___ (aller) bien.', a: 1, why: b('A feeling: subjunctive.', 'Un sentiment : subjonctif.') },
        { fr: 'Parlez lentement pour que tout le monde ___ (comprendre).', a: 1, why: b('**Pour que** + subjunctive.', '**Pour que** + subjonctif.') },
        { fr: 'Dès que le plombier ___ (arriver), prévenez-moi.', a: 0, why: b('**Dès que** + indicative.', '**Dès que** + indicatif.') },
        { fr: 'Il paraît que le loyer ___ (augmenter).', a: 0, why: b('News you pass on: indicative.', 'Une information que l’on rapporte : indicatif.') },
      ],
      learn: b('A fact, or an opinion you hold as true: indicative. A wish, a feeling, a doubt, a goal: subjunctive. One trap: **j’espère que** + indicative.', 'Un fait, ou une opinion que l’on croit vraie : indicatif. Un souhait, un sentiment, un doute, un but : subjonctif. Un piège : **j’espère que** + indicatif.'),
    },
    {
      kind: 'table', prompt: b('Write the past participle, with its agreement.', 'Écrivez le participe passé, avec son accord.'),
      cols: [b('Verb', 'Verbe'), b('Sentence', 'Phrase'), b('Participle', 'Participe')],
      rows: [
        ['prendre', 'Les photos que j’ai …', { a: ['prises'] }],
        ['envoyer', 'J’ai … deux lettres.', { a: ['envoyé'] }],
        ['ouvrir', 'La fenêtre ? Je l’ai …', { a: ['ouverte'] }],
        ['partir', 'Les voisines sont …', { a: ['parties'] }],
        ['faire', 'Les travaux qu’il a …', { a: ['faits'] }],
      ],
      why: b('With **être**: agree with the subject. With **avoir**: agree with the object, only when it comes before.', 'Avec **être** : accord avec le sujet. Avec **avoir** : accord avec le complément, seulement s’il est placé avant.'),
      learn: b('Say the participle in the feminine to hear its last letter: **prise**, so **pris**; **ouverte**, so **ouvert**; **faite**, so **fait**.', 'Mettez le participe au féminin pour entendre sa dernière lettre : **prise**, donc **pris** ; **ouverte**, donc **ouvert** ; **faite**, donc **fait**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('The landlord answers at last. Complete his email.', 'Le propriétaire répond enfin. Complétez son mail.'),
      text: 'Objet : votre message au sujet de la fuite\n\nMadame,\n\nJe vous prie d’excuser mon silence : j’___ à l’étranger et je n’ai lu votre message ___ ce matin. Si j’___ su que la situation était si grave, j’aurais agi plus tôt.\n\nUn plombier passera jeudi, à condition que quelqu’un ___ présent. Dès que le plafond ___ sec, un peintre viendra à son tour.\n\nCes travaux, ___ je prends tous les frais à ma charge, dureront une journée.\n\nCordialement,\nPaul Delmas',
      gaps: [
        { a: 'étais', o: ['étais', 'aurais été', 'serais'], why: b('It describes the situation in the past: imparfait.', 'On décrit une situation passée : imparfait.') },
        { a: 'que', o: ['que', 'pas', 'jamais'], why: b('**Ne… que** means only: he read it only this morning.', '**Ne… que** veut dire seulement : il l’a lu seulement ce matin.') },
        { a: 'avais', o: ['avais', 'aurais', 'ai'], why: b('Si + **plus-que-parfait**, then the past conditional: si j’avais su, j’aurais agi.', 'Si + **plus-que-parfait**, puis le conditionnel passé : si j’avais su, j’aurais agi.') },
        { a: 'soit', o: ['soit', 'est', 'sera'], why: b('**À condition que** + subjunctive.', '**À condition que** + subjonctif.') },
        { a: 'sera', o: ['sera', 'soit', 'serait'], why: b('**Dès que** + future, as viendra is in the future.', '**Dès que** + futur, puisque viendra est au futur.') },
        { a: 'dont', o: ['dont', 'que', 'lesquels'], why: b('Les frais **de** ces travaux: **dont**.', 'Les frais **de** ces travaux : **dont**.') },
      ],
      learn: b('**Ne… que** denies nothing, it means only. Je **ne** travaille **que** le matin: I work only in the morning.', '**Ne… que** ne nie rien, il veut dire seulement. Je **ne** travaille **que** le matin : je travaille seulement le matin.'),
    },
    {
      kind: 'rank', prompt: b('Four ways to ask the landlord to act. From the kindest to the firmest.', 'Quatre façons de demander au propriétaire d’agir. De la plus aimable à la plus ferme.'),
      ends: [b('The kindest', 'La plus aimable'), b('The firmest', 'La plus ferme')],
      items: [
        { fr: 'Pourriez-vous passer quand cela vous convient ?', tr: 'Could you come by when it suits you?' },
        { fr: 'Je vous serais reconnaissante de passer cette semaine.', tr: 'I would be grateful if you came this week.' },
        { fr: 'Je vous demande d’intervenir avant vendredi.', tr: 'I ask you to act before Friday.' },
        { fr: 'Sans réponse sous huit jours, je saisirai la justice.', tr: 'Without an answer within a week, I will go to court.' },
      ],
      why: b('The conditional softens a request. A date makes it firm. A consequence makes it a formal notice.', 'Le conditionnel adoucit une demande. Une date la rend ferme. Une conséquence en fait une mise en demeure.'),
      learn: b('**Huit jours** is a week and **quinze jours** two weeks: French counts the first day too.', '**Huit jours**, c’est une semaine, et **quinze jours**, deux semaines : on compte aussi le premier jour.'),
    },
    {
      kind: 'rewrite', prompt: b('Write the sentence again, starting as shown.', 'Réécrivez la phrase avec le début proposé.'),
      rounds: [
        { from: 'Vous devez répondre rapidement.', start: 'Il faut que vous', answers: ['répondiez rapidement'], why: b('Il faut que + subjunctive: que vous **répondiez**.', 'Il faut que + subjonctif : que vous **répondiez**.') },
        { from: 'Il est absent, mais il lit ses messages.', start: 'Bien qu’il', answers: ['soit absent, il lit ses messages'], why: b('Bien que + subjunctive: qu’il **soit**. Mais disappears.', 'Bien que + subjonctif : qu’il **soit**. Mais disparaît.') },
        { from: 'Vous n’avez pas appelé, alors je ne suis pas venu.', start: 'Si vous aviez appelé, je', answers: ['serais venu', 'serais venue'], why: b('Si + plus-que-parfait, then the past conditional: je **serais venu**.', 'Si + plus-que-parfait, puis le conditionnel passé : je **serais venu**.') },
      ],
      learn: b('**Bien que** and **mais** say the same thing: use one or the other, never both in the same sentence.', '**Bien que** et **mais** disent la même chose : employez l’un ou l’autre, jamais les deux dans la même phrase.'),
    },
    {
      kind: 'talk', who: 'M. Delmas', prompt: b('Clara calls the landlord to fix the day. Answer for her.', 'Clara appelle le propriétaire pour fixer le jour. Répondez à sa place.'),
      scene: b('Stay polite and precise.', 'Restez polie et précise.'),
      turns: [
        { them: 'Allô, Delmas à l’appareil.' },
        { say: ['Bonjour Monsieur, je vous appelle pour la fuite dont je vous ai parlé.', 'Bonjour Monsieur, je vous appelle pour la fuite que je vous ai parlé.', 'Bonjour Monsieur, je vous appelle pour la fuite de quoi je vous ai parlé.'], why: b('Parler **de**: la fuite **dont** je vous ai parlé.', 'Parler **de** : la fuite **dont** je vous ai parlé.') },
        { them: 'Ah oui. Le plombier peut venir mardi ou jeudi.' },
        { say: ['Il vaudrait mieux qu’il vienne mardi.', 'Il vaudrait mieux qu’il vient mardi.', 'Il vaudrait mieux qu’il viendra mardi.'], why: b('**Il vaut mieux que** + subjunctive: qu’il vienne.', '**Il vaut mieux que** + subjonctif : qu’il vienne.') },
        { them: 'Vous serez là toute la journée ?' },
        { say: ['Non, mais si j’avais su plus tôt, j’aurais pris un congé.', 'Non, mais si j’aurais su plus tôt, j’aurais pris un congé.', 'Non, mais si j’avais su plus tôt, j’avais pris un congé.'], why: b('Si + **plus-que-parfait**, then the past conditional.', 'Si + **plus-que-parfait**, puis le conditionnel passé.') },
      ],
      learn: b('French children learn it with a pun: « Les **si** n’aiment pas les **-rais** ». After si, no conditional: si j’**avais** su, j’**aurais** appelé.', 'Les écoliers l’apprennent avec un jeu de mots : « Les **si** n’aiment pas les **-rais** ». Après si, pas de conditionnel : si j’**avais** su, j’**aurais** appelé.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Je cherche un logement ___ le loyer ne dépasse pas 900 euros.', options: ['dont', 'que', 'lequel', 'qui'], point: b('Relative pronouns: dont', 'Les pronoms relatifs : dont'), why: b('Le loyer **de** ce logement: **dont** le loyer.', 'Le loyer **de** ce logement : **dont** le loyer.') },
      { task: 'gap', level: 'B2', fr: 'Appelez-moi dès que vous ___ rentré.', options: ['serez', 'soyez', 'seriez', 'étiez'], point: b('Tense after dès que, quand', 'Le temps après dès que, quand'), why: b('A future action finished before another: futur antérieur, vous **serez** rentré.', 'Une action future terminée avant une autre : futur antérieur, vous **serez** rentré.') },
      { task: 'gap', level: 'B2', fr: 'Il a signé le bail sans ___ lu les conditions.', options: ['avoir', 'ayant', 'être', 'a'], point: b('Past infinitive', 'L’infinitif passé'), why: b('Sans + infinitive. The reading comes before: sans **avoir** lu.', 'Sans + infinitif. La lecture vient avant : sans **avoir** lu.') },
      { task: 'error', level: 'B2', fr: '[[Les clés]] que vous m’avez [[donné]] [[n’ouvrent pas]] [[la porte de la cave]].', answer: 1, fix: 'données', point: b('Agreement of the past participle', 'L’accord du participe passé'), why: b('Les clés comes before avoir: que vous m’avez **données**.', 'Les clés est placé avant avoir : que vous m’avez **données**.') },
      { task: 'error', level: 'B2', fr: '[[Si j’aurais]] plus de temps, [[je ferais]] [[ces travaux]] [[moi-même]].', answer: 0, fix: 'Si j’avais', point: b('Si and the conditional', 'Si et le conditionnel'), why: b('Never a conditional after si: si j’**avais**.', 'Jamais de conditionnel après si : si j’**avais**.') },
      { task: 'error', level: 'B2', fr: '[[Bien qu’il]] [[fait froid]], le chauffage [[n’est pas]] [[encore allumé]].', answer: 1, fix: 'fasse froid', point: b('Subjunctive after bien que', 'Le subjonctif après bien que'), why: b('Bien que + subjunctive: bien qu’il **fasse** froid.', 'Bien que + subjonctif : bien qu’il **fasse** froid.') },
    ],
  },
};

export default drill;

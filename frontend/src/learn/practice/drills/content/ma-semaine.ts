// A1 grammar, a workshop: the present of -er verbs and of faire, aller, prendre, venir, vouloir, pouvoir.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ma-semaine',
  memo: {
    title: b('The present, person by person', 'Le présent, personne par personne'),
    body: b(
      '**Verbs in -er** (parler, travailler, aimer…, but not aller): take off -er, then add **-e, -es, -e, -ons, -ez, -ent**. Je travaille, nous travaillons.\n\n**Six verbs to know by heart**: they are in the table. They change a lot, but you use them every day.\n\nWith **vouloir** and **pouvoir**, the second verb stays in the infinitive: Je veux **dormir**. Tu peux **venir** ?\n\nMon frère et moi = **nous**. Ton frère et toi = **vous**. Awa et son frère = **ils**.',
      '**Verbes en -er** (parler, travailler, aimer…, mais pas aller) : enlevez -er, puis ajoutez **-e, -es, -e, -ons, -ez, -ent**. Je travaille, nous travaillons.\n\n**Six verbes à savoir par cœur** : ils sont dans le tableau. Ils changent beaucoup, mais on les utilise tous les jours.\n\nAvec **vouloir** et **pouvoir**, le deuxième verbe reste à l’infinitif : Je veux **dormir**. Tu peux **venir** ?\n\nMon frère et moi = **nous**. Ton frère et toi = **vous**. Awa et son frère = **ils**.',
    ),
    table: {
      head: ['', 'je, tu, il', 'nous, vous, ils'],
      rows: [
        ['faire', 'fais, fais, fait', 'faisons, faites, font'],
        ['aller', 'vais, vas, va', 'allons, allez, vont'],
        ['prendre', 'prends, prends, prend', 'prenons, prenez, prennent'],
        ['venir', 'viens, viens, vient', 'venons, venez, viennent'],
        ['vouloir', 'veux, veux, veut', 'voulons, voulez, veulent'],
        ['pouvoir', 'peux, peux, peut', 'pouvons, pouvez, peuvent'],
      ],
    },
    examples: [
      { fr: 'On **prend** le bus à sept heures.', note: b('On takes the same form as il and elle.', 'Avec on, le verbe est comme avec il ou elle.') },
      { fr: 'Vous **faites** du sport ?', note: b('Vous faites, vous êtes, vous dites: no -ez here.', 'Vous faites, vous êtes, vous dites : ici, pas de -ez.') },
      { fr: 'Nous **mangeons** à midi.', note: b('Manger keeps an e with nous, for the sound.', 'Manger garde un e avec nous, pour le son.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Who does it? Put each verb with its person.', 'Qui fait l’action ? Mettez chaque verbe avec sa personne.'),
      buckets: ['je', 'nous', 'ils, elles'],
      items: [
        { text: 'vais', bucket: 0 }, { text: 'peux', bucket: 0 }, { text: 'prends', bucket: 0 },
        { text: 'faisons', bucket: 1 }, { text: 'venons', bucket: 1 }, { text: 'mangeons', bucket: 1 },
        { text: 'font', bucket: 2 }, { text: 'vont', bucket: 2 }, { text: 'prennent', bucket: 2 }, { text: 'travaillent', bucket: 2 },
      ],
      explain: b('The end of the verb tells you the person: **-ons** for nous, **-ent** or **-ont** for ils and elles.', 'La fin du verbe indique la personne : **-ons** avec nous, **-ent** ou **-ont** avec ils et elles.'),
      learn: b('In the present, every verb ends in **-ons** with nous. There is one exception: nous **sommes**.', 'Au présent, avec nous, tous les verbes finissent par **-ons**. Il y a une seule exception : nous **sommes**.'),
    },
    {
      kind: 'cloze', look: 'page', title: 'Ma semaine, par Awa', prompt: b('Awa works for a radio in Dakar, and her week is full. Complete her diary.', 'Awa travaille pour une radio de Dakar, et sa semaine est bien remplie. Complétez son agenda.'),
      text: 'Le lundi, je ___ à la radio de 6 heures à midi. Je parle du temps et du sport.\n\nLe mardi, je ___ les courses avec ma mère.\n\nLe mercredi, mes collègues et moi ___ un cours d’anglais.\n\nLe jeudi, je ___ à la chorale avec mon frère. Nous ___ très fort !\n\nLe vendredi, mes cousins ___ dîner à la maison. Ils ___ toujours du poisson.\n\nLe samedi, je dors.',
      gaps: [
        { a: 'travaille', o: ['travaille', 'travailles', 'travailler'], why: b('A verb in -er, with je: **-e**.', 'Un verbe en -er, avec je : **-e**.') },
        { a: 'fais', o: ['fais', 'fait', 'faire'], why: b('Faire les courses, with je: je **fais**.', 'Faire les courses, avec je : je **fais**.') },
        { a: 'prenons', o: ['prenons', 'prennent', 'prends'], why: b('Mes collègues et moi = nous: nous **prenons**.', 'Mes collègues et moi = nous : nous **prenons**.') },
        { a: 'vais', o: ['vais', 'vas', 'va'], why: b('Aller, with je: je **vais**.', 'Aller, avec je : je **vais**.') },
        { a: 'chantons', o: ['chantons', 'chantent', 'chantez'], why: b('A verb in -er, with nous: **-ons**.', 'Un verbe en -er, avec nous : **-ons**.') },
        { a: 'viennent', o: ['viennent', 'vient', 'venez'], why: b('Mes cousins = ils: ils **viennent**.', 'Mes cousins = ils : ils **viennent**.') },
        { a: 'veulent', o: ['veulent', 'veut', 'voulons'], why: b('Vouloir, with ils: ils **veulent**.', 'Vouloir, avec ils : ils **veulent**.') },
      ],
      learn: b('**Le lundi** means every Monday. **Lundi**, alone, is this Monday: **Lundi**, je vais chez le dentiste.', '**Le lundi**, c’est tous les lundis. **Lundi**, sans article, c’est un seul jour : **Lundi**, je vais chez le dentiste.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('One verb, one sound, three endings. Which letters are missing?', 'Un même son, trois fins de verbe. Quelles lettres manquent ?'), choices: ['-e', '-es', '-ent'],
      items: [
        { fr: 'Tu parl___ français ?', a: 1, why: b('With tu, a verb in -er ends in **-es**: tu parl**es**.', 'Avec tu, un verbe en -er finit par **-es** : tu parl**es**.') },
        { fr: 'Elles habit___ à Dakar.', a: 2 },
        { fr: 'Mon frère aim___ le thé.', a: 0 },
        { fr: 'Les enfants jou___ dehors.', a: 2, why: b('Les enfants = ils: ils jou**ent**.', 'Les enfants = ils : ils jou**ent**.') },
        { fr: 'On dîn___ à 20 heures.', a: 0, why: b('On is like il: on dîn**e**.', 'Avec on, c’est comme avec il : on dîn**e**.') },
        { fr: 'Tu cherch___ un taxi ?', a: 1 },
        { fr: 'Je regard___ le match.', a: 0 },
        { fr: 'Tu gagn___ à chaque fois !', a: 1, why: b('With tu: tu gagn**es**.', 'Avec tu : tu gagn**es**.') },
        { fr: 'Tout le monde dans___ !', a: 0, why: b('**Tout le monde** is singular, like il: tout le monde dans**e**.', '**Tout le monde** est singulier, comme il : tout le monde dans**e**.') },
        { fr: 'Awa et Babacar march___ vite.', a: 2, why: b('Two people = ils: ils march**ent**.', 'Deux personnes = ils : ils march**ent**.') },
        { fr: 'Mes parents téléphon___ le soir.', a: 2 },
        { fr: 'Tu rentr___ à quelle heure ?', a: 1 },
      ],
      learn: b('Je **parle**, tu **parles**, ils **parlent**: one sound, three spellings. With a verb in -er, you only hear a change with nous and vous.', 'Je **parle**, tu **parles**, ils **parlent** : un seul son, trois orthographes. Avec un verbe en -er, l’oreille entend un changement avec nous et vous.'),
    },
    {
      kind: 'table', prompt: b('Write the missing forms.', 'Écrivez les formes qui manquent.'),
      cols: ['', 'je', 'nous', 'ils'],
      rows: [
        ['faire', { a: ['fais', 'je fais'] }, 'faisons', { a: ['font', 'ils font'] }],
        ['aller', 'vais', { a: ['allons', 'nous allons'] }, { a: ['vont', 'ils vont'] }],
        ['prendre', 'prends', { a: ['prenons', 'nous prenons'] }, { a: ['prennent', 'ils prennent'] }],
        ['venir', { a: ['viens', 'je viens'] }, { a: ['venons', 'nous venons'] }, 'viennent'],
        ['vouloir', { a: ['veux', 'je veux'] }, 'voulons', { a: ['veulent', 'ils veulent'] }],
        ['pouvoir', 'peux', { a: ['pouvons', 'nous pouvons'] }, { a: ['peuvent', 'ils peuvent'] }],
      ],
      why: b('Compare je and nous: je **viens**, nous **venons**, je **veux**, nous **voulons**. The vowel changes.', 'Comparez je et nous : je **viens**, nous **venons**, je **veux**, nous **voulons**. La voyelle change.'),
      learn: b('Nous and vous often stay close to the infinitive: **ven**ir, nous **ven**ons, vous **ven**ez. **Pouv**oir, nous **pouv**ons, vous **pouv**ez.', 'Nous et vous restent souvent proches de l’infinitif : **ven**ir, nous **ven**ons, vous **ven**ez. **Pouv**oir, nous **pouv**ons, vous **pouv**ez.'),
    },
    {
      kind: 'hunt', look: 'sms', prompt: b('Babacar, a friend of Awa’s, writes on the bus, a little too fast. Find and correct his six mistakes.', 'Babacar, un ami d’Awa, écrit dans le bus, un peu trop vite. Trouvez et corrigez ses six erreurs.'),
      text: 'Salut Awa ! Ça va ?\n\nOn [[prends]] un café cette semaine ? Moi, je [[travailles]] à l’école jusqu’à 17 heures. Le lundi et le mercredi, mes élèves [[fait]] du théâtre avec moi.\n\nLe samedi, ma sœur et son mari [[vient]] à la maison.\n\nEt ton frère et toi, vous [[faisez]] quoi le soir ? Tu [[peut]] répondre ce soir ?\n\nÀ bientôt !\nBabacar',
      errors: [
        { o: ['prend', 'prenons', 'prendre'], why: b('On is like il: on **prend**, without s.', 'Avec on, c’est comme avec il : on **prend**, sans s.') },
        { o: ['travaille', 'travaillons', 'travaillent'], why: b('With je, a verb in -er ends in **-e**: je travaille.', 'Avec je, un verbe en -er finit par **-e** : je travaille.') },
        { o: ['font', 'faisons', 'faire'], why: b('Mes élèves = ils: ils **font**.', 'Mes élèves = ils : ils **font**.') },
        { o: ['viennent', 'venons', 'venez'], why: b('Ma sœur et son mari are two people: ils **viennent**.', 'Ma sœur et son mari, ce sont deux personnes : ils **viennent**.') },
        { o: ['faites', 'font', 'fais'], why: b('Vous **faites**: one of the rare verbs without -ez.', 'Vous **faites** : c’est un des rares verbes sans -ez.') },
        { o: ['peux', 'peuvent', 'pouvez'], why: b('With tu, an x: tu **peux**. The t is for il and elle.', 'Avec tu, un x : tu **peux**. Le t, c’est pour il et elle.') },
      ],
      learn: b('**Vouloir** and **pouvoir** take an x with je and tu, a t with il and elle: je veu**x**, tu peu**x**, elle veu**t**, il peu**t**.', '**Vouloir** et **pouvoir** prennent un x avec je et tu, un t avec il et elle : je veu**x**, tu peu**x**, elle veu**t**, il peu**t**.'),
    },
    {
      kind: 'order', prompt: b('Awa answers. Build the sentence. One word is not needed.', 'Awa répond. Construisez la phrase. Un mot est en trop.'),
      words: ['Mon', 'frère', 'ne peut', 'pas', 'prendre', 'le', 'bus'], extra: ['prend'], tr: 'My brother cannot take the bus.',
      explain: b('Two verbs: the first one changes (il **peut**), the second stays in the infinitive (**prendre**).', 'Deux verbes : le premier change (il **peut**), le deuxième reste à l’infinitif (**prendre**).'),
      learn: b('To ask a favour politely, use pouvoir and an infinitive: **Vous pouvez** répéter, s’il vous plaît ? **Tu peux** m’aider ?', 'Pour demander un service, utilisez pouvoir et un infinitif : **Vous pouvez** répéter, s’il vous plaît ? **Tu peux** m’aider ?'),
    },
    {
      kind: 'rewrite', prompt: b('Say it again with the new person.', 'Dites la même chose avec la nouvelle personne.'),
      rounds: [
        { from: 'Tu veux un thé ?', start: 'Vous', answers: ['voulez un thé'], why: b('Vouloir, with vous: vous **voulez**.', 'Vouloir, avec vous : vous **voulez**.') },
        { from: 'Je fais le ménage le samedi.', start: 'Mes enfants', answers: ['font le ménage le samedi'], why: b('Mes enfants = ils: ils **font**.', 'Mes enfants = ils : ils **font**.') },
        { from: 'Elle vient en taxi.', start: 'Elles', answers: ['viennent en taxi'], why: b('Venir, with elles: elles **viennent**.', 'Venir, avec elles : elles **viennent**.') },
        { from: 'Je prends le bus et je vais au travail.', start: 'Nous', answers: ['prenons le bus et nous allons au travail', 'prenons le bus et allons au travail'], why: b('Nous **prenons**, nous **allons**.', 'Nous **prenons**, nous **allons**.') },
      ],
      learn: b('With ils and elles, only a few verbs end in **-ont**: ils **ont**, ils **sont**, ils **font**, ils **vont**. The others end in **-ent**.', 'Avec ils et elles, quelques verbes seulement finissent par **-ont** : ils **ont**, ils **sont**, ils **font**, ils **vont**. Les autres finissent par **-ent**.'),
    },
    {
      kind: 'talk', who: 'Babacar', prompt: b('Babacar calls. Can they find a free moment? Answer for Awa.', 'Babacar appelle. Vont-ils trouver un moment libre ? Répondez à la place d’Awa.'),
      scene: b('Awa has her diary in front of her, and it is full.', 'Awa a son agenda devant elle, et il est plein.'),
      turns: [
        { them: 'Allô, Awa ? On dîne ensemble mardi soir ?' },
        { say: ['Désolée, le mardi, je fais les courses avec ma mère.', 'Désolée, le mardi, je faire les courses avec ma mère.', 'Désolée, le mardi, je fait les courses avec ma mère.'], why: b('Faire, with je: je **fais**, with an s.', 'Faire, avec je : je **fais**, avec un s.') },
        { them: 'Et jeudi ? Ton frère et toi, vous êtes libres ?' },
        { say: ['Non, le jeudi, nous allons à la chorale.', 'Non, le jeudi, nous vont à la chorale.', 'Non, le jeudi, nous aller à la chorale.'], why: b('Aller, with nous: nous **allons**.', 'Aller, avec nous : nous **allons**.') },
        { them: 'Vendredi, alors ?' },
        { say: ['Impossible, mes cousins viennent dîner à la maison.', 'Impossible, mes cousins vient dîner à la maison.', 'Impossible, mes cousins venir dîner à la maison.'], why: b('Mes cousins = ils: ils **viennent**.', 'Mes cousins = ils : ils **viennent**.') },
        { them: 'Il reste le dimanche. Mais le matin, je fais du sport sur la Corniche, au bord de la mer.' },
        { say: ['Le dimanche matin ? Mais moi aussi, je marche là-bas !', 'Le dimanche matin ? Mais moi aussi, je marches là-bas !', 'Le dimanche matin ? Mais moi aussi, je marcher là-bas !'], why: b('A verb in -er, with je: je march**e**.', 'Un verbe en -er, avec je : je march**e**.') },
        { them: 'Toi, sur la Corniche ? Tous les dimanches ? C’est trop drôle !' },
        { say: ['Alors, on peut prendre un café après le sport !', 'Alors, on peuvent prendre un café après le sport !', 'Alors, on peut prend un café après le sport !'], why: b('On **peut**, then an infinitive: **prendre**.', 'On **peut**, puis un infinitif : **prendre**.') },
      ],
      learn: b('**Venir** brings you to the person who speaks or listens: je **viens** chez toi. **Aller** takes you to another place: je **vais** à la gare.', '**Venir**, c’est aller vers la personne qui parle ou qui écoute : je **viens** chez toi. Pour un autre lieu, on dit **aller** : je **vais** à la gare.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Vous ___ le petit déjeuner à quelle heure ?', options: ['prenez', 'prenons', 'prennent', 'prendre'], point: b('Prendre in the present', 'Prendre au présent'), why: b('Prendre, with vous: vous **prenez**.', 'Prendre, avec vous : vous **prenez**.') },
      { task: 'gap', level: 'A1', fr: 'Mes voisins ___ beaucoup de bruit le soir.', options: ['font', 'fait', 'faites', 'faisons'], point: b('Faire in the present', 'Faire au présent'), why: b('Mes voisins = ils: ils **font**.', 'Mes voisins = ils : ils **font**.') },
      { task: 'same', level: 'A1', fr: 'Tu **as envie de** manger au restaurant ?', options: ['veux', 'peux', 'sais', 'vas'], point: b('Vouloir and pouvoir', 'Vouloir et pouvoir'), why: b('**Avoir envie de** means to feel like, to want: tu **veux** manger.', '**Avoir envie de** a le même sens que vouloir : tu **veux** manger.') },
      { task: 'situation', level: 'A1', fr: 'Des amis vous invitent demain, mais vous travaillez. Vous répondez :', options: ['Merci, mais je ne peux pas venir.', 'Merci, mais je ne peut pas venir.', 'Merci, mais je ne peux pas viens.', 'Merci, mais je ne pouvoir pas venir.'], point: b('Vouloir and pouvoir', 'Vouloir et pouvoir'), why: b('Je **peux**, with an x, then an infinitive: **venir**.', 'Je **peux**, avec un x, puis un infinitif : **venir**.') },
      { task: 'error', level: 'A1', fr: '[[Ma sœur et moi]] [[vont au marché]] [[tous les samedis]] [[avec nos enfants]].', answer: 1, fix: 'allons au marché', point: b('Verb and person', 'L’accord du verbe avec la personne'), why: b('Ma sœur et moi = nous: nous **allons**.', 'Ma sœur et moi = nous : nous **allons**.') },
    ],
  },
};

export default drill;

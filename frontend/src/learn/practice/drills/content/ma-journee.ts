// A1 vocabulary, a story: Pavel and Mila share a flat in Liège but never meet.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ma-journee',
  memo: {
    title: b('From morning to night', 'Du matin au soir'),
    body: b(
      '**The morning.** Je me réveille (I open my eyes), je me lève (I get out of bed), je me douche, je m’habille, je pars.\n\n**The evening.** Je rentre (I come back home), je mange, je me couche (I go to bed), je m’endors (I fall asleep).\n\n**At home**, many jobs use **faire**: faire les courses (the shopping), la cuisine (the cooking), la vaisselle (the dishes), la lessive (the washing), le ménage (the cleaning). But **sortir** la poubelle, **mettre** la table, **prendre** une douche.\n\nThe meals do not have the same name everywhere: look at the table!',
      '**Le matin.** Je me réveille (j’ouvre les yeux), je me lève (je sors du lit), je me douche, je m’habille, je pars.\n\n**Le soir.** Je rentre (je reviens à la maison), je mange, je me couche (je vais au lit), je m’endors.\n\n**À la maison**, on dit souvent **faire** : faire les courses, la cuisine, la vaisselle (laver les assiettes), la lessive (laver les vêtements), le ménage (nettoyer). Mais on dit **sortir** la poubelle, **mettre** la table, **prendre** une douche.\n\nLes repas n’ont pas le même nom partout : regardez le tableau !',
    ),
    table: {
      head: [b('The meal', 'Le repas'), 'France', b('Belgium, Switzerland, Québec', 'Belgique, Suisse, Québec')],
      rows: [
        [b('in the morning', 'le matin'), 'le petit déjeuner', 'le déjeuner'],
        [b('at noon', 'à midi'), 'le déjeuner', 'le dîner'],
        [b('in the evening', 'le soir'), 'le dîner', 'le souper'],
      ],
    },
    examples: [
      { fr: 'Je **me réveille** à six heures, mais je **me lève** à sept heures.', note: b('One hour in bed with your eyes open!', 'Une heure au lit, les yeux ouverts !') },
      { fr: 'Elle **fait la vaisselle** et il **sort la poubelle**.', note: b('She washes the dishes, he takes out the rubbish.', 'Elle lave les assiettes, il met la poubelle dans la rue.') },
      { fr: 'Dimanche, je reste au lit **toute la journée**.', note: b('La journée: all the time from morning to evening.', 'La journée : tout le temps entre le matin et le soir.') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('Pavel has just moved into a shared flat in Liège. Put his morning in order.', 'Pavel vient d’arriver dans une colocation, à Liège. Mettez sa matinée dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Le réveil sonne.', tr: 'The alarm clock rings.' },
        { fr: 'Pavel se lève.', tr: 'Pavel gets up.' },
        { fr: 'Il prend une douche.', tr: 'He has a shower.' },
        { fr: 'Il s’habille.', tr: 'He gets dressed.' },
        { fr: 'Il part au travail.', tr: 'He leaves for work.' },
        { fr: 'Il arrive au bureau.', tr: 'He gets to the office.' },
      ],
      why: b('**Le réveil** is the alarm clock, and **se réveiller** is to wake up: the same family of words.', '**Le réveil** est l’objet qui sonne, **se réveiller** est le verbe : c’est la même famille.'),
      learn: b('**Se réveiller**: you open your eyes. **Se lever**: you leave your bed. To stay in bed late is **faire la grasse matinée**.', '**Se réveiller**, c’est ouvrir les yeux. **Se lever**, c’est quitter son lit. Rester tard au lit, c’est **faire la grasse matinée**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Pavel never sees Mila, who shares the flat. They write to each other on the fridge. Choose the right words.', 'Pavel ne voit jamais Mila, sa colocataire. Ils s’écrivent sur le frigo. Choisissez les bons mots.'),
      text: 'LUNDI\nBonjour ! Je suis Pavel, ton nouveau colocataire. Je pars à huit heures et je ___ à la maison à six heures et demie du soir. Où es-tu ?\n\nMARDI\nSalut Pavel ! Moi, c’est Mila. Je suis boulangère, alors je travaille la ___, quand tu dors. Je me ___ à six heures du soir et je dors jusqu’à une heure du matin.\n\nMERCREDI\nJe comprends ! Il n’y a plus de café, plus de lait et plus de riz : je ___ les courses ce soir.\n\nJEUDI\nMerci ! Demain matin, n’oublie pas de ___ la poubelle. Elle sent mauvais…\n\nVENDREDI\nC’est fait. Tu travailles trop, Mila : ___-toi bien ce week-end !\n\nSAMEDI\nMerci ! Demain, je suis libre. On dîne ensemble ? Je fais une tarte.\n\nAvec plaisir ! À demain !',
      gaps: [
        { a: 'rentre', o: ['rentre', 'reste', 'range'], why: b('**Rentrer**: to come back home, the opposite of partir.', '**Rentrer** : revenir à la maison. C’est le contraire de partir.') },
        { a: 'nuit', o: ['nuit', 'journée', 'semaine'], why: b('She works when Pavel is asleep: **la nuit**.', 'Elle travaille quand Pavel dort : **la nuit**.') },
        { a: 'couche', o: ['couche', 'lève', 'réveille'], why: b('She sleeps from 6 p.m. to 1 a.m.: elle se **couche** à six heures.', 'Elle dort de 18 h à 1 h : elle se **couche** à six heures du soir.') },
        { a: 'fais', o: ['fais', 'vais', 'mets'], why: b('**Faire les courses**: to do the shopping, for food most of the time.', '**Faire les courses** : acheter à manger et ce qu’il faut pour la maison.') },
        { a: 'sortir', o: ['sortir', 'partir', 'dormir'], why: b('**Sortir la poubelle**: to take out the rubbish.', '**Sortir la poubelle** : la mettre dans la rue.') },
        { a: 'repose', o: ['repose', 'réveille', 'dépêche'], why: b('**Se reposer**: to rest. Se dépêcher is to hurry.', '**Se reposer** : ne pas travailler, rester tranquille. Se dépêcher, c’est faire vite.') },
      ],
      learn: b('**Faire les courses** is to buy food. **Faire du shopping** is to go round the shops for clothes. In Québec: **magasiner**.', '**Faire les courses**, c’est pour la nourriture. **Faire du shopping**, c’est pour les vêtements. Au Québec, on dit **magasiner**.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('When Pavel starts, Mila stops. Match the opposites.', 'Quand Pavel commence, Mila finit. Associez les contraires.'),
      pairs: [
        ['se lever', 'se coucher'],
        ['se réveiller', 's’endormir'],
        ['s’habiller', 'se déshabiller'],
        ['partir', 'rentrer'],
        ['allumer', 'éteindre'],
        ['commencer', 'finir'],
      ],
      learn: b('**Allumer** and **éteindre** are for the light and the television. In everyday speech in Québec, you may also hear **ouvrir** and **fermer la lumière**.', 'On **allume** la lumière, puis on l’**éteint**. Au Québec, dans la conversation, on entend aussi **ouvrir** et **fermer la lumière**.'),
    },
    {
      kind: 'rewrite', prompt: b('The notes on the fridge are small! Say it with one verb.', 'Les papiers du frigo sont petits ! Dites-le avec un seul verbe.'),
      rounds: [
        { from: 'Je **vais au lit** à six heures.', start: 'Je', answers: ['me couche à six heures', 'me couche'], why: b('To go to bed: **se coucher**.', 'Aller au lit : **se coucher**.') },
        { from: 'Je **sors du lit** à une heure.', start: 'Je', answers: ['me lève à une heure', 'me lève'], why: b('To get out of bed: **se lever**. Je me l**è**ve.', 'Sortir du lit : **se lever**. Je me l**è**ve.') },
        { from: 'Je **mets mes vêtements**.', start: 'Je', answers: ['m’habille'], why: b('To put your clothes on: **s’habiller**.', 'Mettre ses vêtements : **s’habiller**.') },
        { from: 'Je **reviens à la maison** à dix heures.', start: 'Je', answers: ['rentre à dix heures', 'rentre', 'rentre à la maison à dix heures', 'rentre à la maison', 'rentre chez moi à dix heures', 'rentre chez moi'], why: b('To come back home: **rentrer**.', 'Revenir à la maison : **rentrer**.') },
        { from: 'Je **commence à dormir**.', start: 'Je', answers: ['m’endors'], why: b('To fall asleep: **s’endormir**. Je m’endors, like je dors.', 'Commencer à dormir : **s’endormir**. Je m’endors, comme je dors.') },
      ],
      learn: b('**Rentrer** already means « to go home »: **Je rentre**, and everyone understands. **Je vais dormir** is what you say at bedtime.', '**Je rentre** suffit : tout le monde comprend « à la maison ». Et le soir, on dit simplement **Je vais dormir**.'),
    },
    {
      kind: 'categorize', prompt: b('Two lists on the fridge: the housework, and Mila’s ideal Sunday. Put each thing on its list.', 'Deux listes sur le frigo : les tâches de la maison, et le dimanche idéal de Mila. Mettez chaque chose sur sa liste.'),
      buckets: [b('Housework', 'Les tâches de la maison'), b('Rest', 'Le repos')],
      items: [
        { text: 'faire la vaisselle', bucket: 0 }, { text: 'faire la lessive', bucket: 0 }, { text: 'passer l’aspirateur', bucket: 0 }, { text: 'ranger la cuisine', bucket: 0 }, { text: 'nettoyer la douche', bucket: 0 },
        { text: 'faire la sieste', bucket: 1 }, { text: 'lire au lit', bucket: 1 }, { text: 'écouter de la musique', bucket: 1 }, { text: 'faire la grasse matinée', bucket: 1 }, { text: 'regarder un film', bucket: 1 },
      ],
      explain: b('**La sieste** is a short sleep in the afternoon. **Ranger** is to put things back in their place, **nettoyer** is to clean.', '**La sieste** : on dort un peu l’après-midi. **Ranger**, c’est remettre chaque chose à sa place. **Nettoyer**, c’est enlever la saleté.'),
      learn: b('Two kinds of washing: **la vaisselle** for plates and glasses, **la lessive** for clothes. Both go with **faire**.', 'On lave les assiettes : on **fait la vaisselle**. On lave les vêtements : on **fait la lessive**.'),
    },
    {
      kind: 'talk', who: 'Mila', prompt: b('Sunday, seven in the evening. Pavel comes back from a long walk, with flowers. Answer for him.', 'Dimanche, sept heures du soir. Pavel rentre d’une longue promenade, avec des fleurs. Répondez à sa place.'),
      scene: b('Mila wrote: « On dîne ensemble ? » Pavel learned French in Rennes. Mila was born in Liège.', 'Mila a écrit : « On dîne ensemble ? » Pavel a appris le français à Rennes. Mila est née à Liège.'),
      turns: [
        { them: 'Pavel ! Enfin ! Mais il est sept heures du soir !' },
        { say: ['Oui, c’est l’heure du dîner, non ?', 'Oui, c’est l’heure du réveil, non ?', 'Oui, c’est l’heure de la sieste, non ?'], why: b('In France, **le dîner** is the meal of the evening.', 'En France, **le dîner** est le repas du soir.') },
        { them: 'Mais non ! À Liège, on dîne à midi. J’ai mangé toute seule !' },
        { say: ['Oh, pardon ! En France, à midi, on déjeune.', 'Oh, pardon ! En France, à midi, on se couche.', 'Oh, pardon ! En France, à midi, on se réveille.'], why: b('At noon, the French **déjeunent**. In Belgium, le déjeuner is in the morning.', 'À midi, les Français **déjeunent**. En Belgique, le déjeuner est le repas du matin.') },
        { them: 'Je comprends ! Viens, il reste de la tarte.' },
        { say: ['Merci ! Alors, je mets la table.', 'Merci ! Alors, je fais la table.', 'Merci ! Alors, je prends la table.'], why: b('**Mettre la table**: to put the plates and glasses on it. **Faire** goes with la vaisselle.', '**Mettre la table** : y poser les assiettes et les verres. Faire va avec la vaisselle, pas avec la table.') },
        { them: 'Tu es gentil. Je suis un peu fatiguée.' },
        { say: ['Repose-toi, je fais la vaisselle après.', 'Repose-toi, je fais la valise après.', 'Repose-toi, je fais la vitesse après.'], why: b('**La vaisselle**: the plates and glasses to wash. Une valise is for a journey.', '**La vaisselle** : les assiettes et les verres à laver. Une valise, c’est pour partir en voyage.') },
      ],
      learn: b('Around a meal: **mettre la table** (set the table), manger, **débarrasser** (clear the table), **faire la vaisselle** (wash up).', 'Autour d’un repas : on **met la table**, on mange, on **débarrasse**, puis on **fait la vaisselle**.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Mila explains the meals. Look at the city: when do they eat?', 'Mila explique les repas. Regardez la ville : on mange quand ?'), choices: [b('in the morning', 'le matin'), b('at noon', 'à midi'), b('in the evening', 'le soir')],
      items: [
        { fr: 'À Paris : « On déjeune ensemble ? »', a: 1, why: b('In France, **déjeuner** is at noon.', 'En France, on **déjeune** à midi.') },
        { fr: 'À Liège : « On dîne ensemble ? »', a: 1, why: b('In Belgium, **dîner** is at noon. Poor Pavel!', 'En Belgique, on **dîne** à midi. Pauvre Pavel !') },
        { fr: 'À Montréal : « Le souper est prêt ! »', a: 2, why: b('In Québec, **le souper** is the meal of the evening.', 'Au Québec, **le souper** est le repas du soir.') },
        { fr: 'À Rennes : « Je prends mon petit déjeuner. »', a: 0 },
        { fr: 'À Bruxelles : « Je déjeune, puis je pars au travail. »', a: 0, why: b('In Belgium, **déjeuner** is the first meal of the day.', 'En Belgique, le **déjeuner** est le premier repas de la journée.') },
        { fr: 'À Lyon : « Le dîner est prêt ! »', a: 2 },
        { fr: 'À Québec : « J’ai déjeuné, je vais à l’école. »', a: 0 },
        { fr: 'À Nantes : « On déjeune à la cantine. »', a: 1 },
        { fr: 'À Genève : « Je dîne à la cantine. »', a: 1, why: b('In Switzerland too, **dîner** is at noon.', 'En Suisse aussi, on **dîne** à midi.') },
        { fr: 'À Liège : « On soupe devant la télé. »', a: 2 },
      ],
      learn: b('Invited to **un dîner**? Always ask for the time: evening in Paris, noon in Liège, Geneva or Québec.', 'On vous invite à **dîner** ? Demandez l’heure ! C’est le soir à Paris, mais à midi à Liège, à Genève ou à Québec.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('On Monday, Pavel has an idea. Finish his note. Two words are not needed.', 'Lundi, Pavel a une idée. Terminez son petit mot. Deux mots sont en trop.'),
      text: 'LUNDI\n\nMila,\n\nMerci pour la tarte, elle était délicieuse !\n\nPendant la semaine, on ne se voit jamais : tu te ___ quand je dors. Mais le dimanche, nous sommes libres toute la ___.\n\nVoici mon idée : chaque dimanche, à quatre heures, on prend le ___ ensemble. C’est la même heure à Liège et à Paris !\n\nMoi, je fais les ___ le samedi, au marché. Toi, tu ___ un gâteau de la boulangerie.\n\nÀ dimanche !\nPavel\n\nP.-S. : Pas trop de bruit avant quatre heures, s’il te plaît. Après le repas de midi, je fais la ___. Mon ___ sonne à 15 h 50 !',
      bank: ['jour', 'dîner'],
      gaps: [
        { a: 'réveilles', why: b('**Se réveiller**: Mila wakes up at one, when Pavel is asleep.', '**Se réveiller** : Mila ouvre les yeux à une heure du matin, quand Pavel dort.') },
        { a: 'journée', why: b('Toute **la journée**: all day long. Jour is masculine: tout le jour.', 'Toute **la journée** : du matin au soir. Jour est masculin.') },
        { a: 'goûter', why: b('At four o’clock, with a cake: **le goûter**.', 'À quatre heures, avec un gâteau : **le goûter**.') },
        { a: 'courses', why: b('**Faire les courses**: to buy the food, at the market or in a shop.', '**Faire les courses** : acheter à manger, au marché ou au magasin.') },
        { a: 'apportes', why: b('**Apporter**: to bring something with you.', '**Apporter** : venir avec quelque chose.') },
        { a: 'sieste', why: b('A short sleep after lunch: **la sieste**.', 'Dormir un peu après le repas de midi : faire **la sieste**.') },
        { a: 'réveil', why: b('It rings to wake you up: **le réveil**.', 'Il sonne pour vous réveiller : **le réveil**.') },
      ],
      learn: b('**Un jour** is a unit you count: sept jours. **La journée** is the time you live through: **Bonne journée !**', '**Un jour**, ça se compte : sept jours. **La journée**, c’est ce qu’on vit du matin au soir : **Bonne journée !**'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Avant d’aller au lit, je me ___ les dents.', options: ['brosse', 'habille', 'couche', 'repose'], point: b('In the bathroom, in the bedroom', 'Dans la salle de bain, dans la chambre'), why: b('**Se brosser les dents**: to brush your teeth.', '**Se brosser les dents** : les nettoyer avec une brosse à dents.') },
      { task: 'same', level: 'A1', fr: 'Le vendredi, Milo **rentre** à cinq heures.', options: ['revient à la maison', 'part au travail', 'sort du lit', 'va au restaurant'], point: b('Leaving, coming back', 'Partir, rentrer'), why: b('**Rentrer**: to come back home.', '**Rentrer** : revenir chez soi.') },
      { task: 'gap', level: 'A1', fr: 'Il n’y a plus d’assiettes propres ! Qui fait la ___ ?', options: ['vaisselle', 'lessive', 'sieste', 'poubelle'], point: b('Housework', 'Le travail à la maison'), why: b('Dirty plates: **faire la vaisselle**. La lessive is for clothes.', 'Pour laver les assiettes, on fait **la vaisselle**. La lessive, c’est pour les vêtements.') },
      { task: 'situation', level: 'A1', fr: 'Il est onze heures du soir. Votre ami va au lit. Vous lui dites :', options: ['Dors bien !', 'Bonne journée !', 'Bon appétit !', 'Réveille-toi !'], point: b('What to say through the day', 'Que dire du matin au soir'), why: b('Before the night: **Dors bien !** or **Bonne nuit !**', 'Avant la nuit : **Dors bien !** ou **Bonne nuit !**') },
      { task: 'error', level: 'A1', fr: 'Le matin, [[je me lève]], [[je fais une douche]] et [[je m’habille]] [[très vite]].', answer: 1, fix: 'je prends une douche', point: b('Faire, prendre, mettre', 'Faire, prendre, mettre'), why: b('You **take** a shower: **prendre** une douche, or se doucher.', 'On **prend** une douche. On peut dire aussi : je me douche.') },
    ],
  },
};

export default drill;

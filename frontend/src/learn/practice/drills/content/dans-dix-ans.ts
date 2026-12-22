// A2 grammar, a story: futur simple, regular and irregular, and quand + futur.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'dans-dix-ans',
  memo: {
    title: b('The future in one word', 'Le futur en un seul mot'),
    body: b(
      '**Regular verbs**: the infinitive + ai, as, a, ons, ez, ont. Je **parlerai**, tu **finiras**, nous **partirons**. Verbs in -re lose their last e: prendre, je **prendrai**.\n\n**Irregular verbs**: the beginning changes, the endings stay the same. Learn the table.\n\n**Quand**: if you speak of the future, the verb after quand is in the future too. Quand je **serai** vieux, je **raconterai** cette histoire.',
      '**Verbes réguliers** : l’infinitif + ai, as, a, ons, ez, ont. Je **parlerai**, tu **finiras**, nous **partirons**. Les verbes en -re perdent leur e final : prendre, je **prendrai**.\n\n**Verbes irréguliers** : le début change, les terminaisons restent les mêmes. Apprenez le tableau.\n\n**Quand** : si on parle de l’avenir, le verbe après quand est aussi au futur. Quand je **serai** vieux, je **raconterai** cette histoire.',
    ),
    table: {
      head: [b('Verb', 'Verbe'), b('Future', 'Futur'), b('Verb', 'Verbe'), b('Future', 'Futur')],
      rows: [
        ['être', 'je serai', 'avoir', 'j’aurai'],
        ['aller', 'j’irai', 'faire', 'je ferai'],
        ['pouvoir', 'je pourrai', 'vouloir', 'je voudrai'],
        ['devoir', 'je devrai', 'savoir', 'je saurai'],
        ['venir', 'je viendrai', 'voir', 'je verrai'],
        ['envoyer', 'j’enverrai', 'falloir', 'il faudra'],
      ],
    },
    examples: [
      { fr: 'Demain, nous **prendrons** le train.', note: b('Prendre loses its e, then ons.', 'Prendre perd son e, puis on ajoute ons.') },
      { fr: 'Un jour, vous **irez** au Canada.', note: b('Aller becomes **ir-** in the future.', 'Aller devient **ir-** au futur.') },
      { fr: 'Appelle-moi quand tu **auras** le temps.', note: b('The free time is still to come: quand + future.', 'Le temps libre est à venir : quand + futur.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 7, prompt: b('At the Foire du Midi, in Brussels, Diego visits a fortune teller, Madame Cassandre. Does she speak of his life now, or of his future?', 'À la Foire du Midi, à Bruxelles, Diego va voir une voyante, Madame Cassandre. Parle-t-elle de sa vie actuelle ou de son avenir ?'),
      choices: [b('his life now', 'sa vie actuelle'), b('his future', 'son avenir')],
      items: [
        { fr: 'Vous travaillez dans un bureau.', a: 0 },
        { fr: 'Vous changerez de métier.', a: 1, why: b('Changer + ez: the infinitive is there, it is the future.', 'Changer + ez : on voit l’infinitif, c’est le futur.') },
        { fr: 'Vous rentrez tard le soir.', a: 0, why: b('Rentr**ez**: the present. In the future: vous rentr**erez**.', 'Rentr**ez** : le présent. Au futur : vous rentr**erez**.') },
        { fr: 'Vous préférez le silence.', a: 0, why: b('The r belongs to préférer. In the future: vous préfér**erez**.', 'Le r est dans préférer. Au futur : vous préfér**erez**.') },
        { fr: 'Vous ouvrirez un magasin.', a: 1 },
        { fr: 'Vous ferez du pain.', a: 1, why: b('**Faire**: vous ferez. In the present: vous faites.', '**Faire** : vous ferez. Au présent : vous faites.') },
        { fr: 'Vous adorez la mer.', a: 0, why: b('The r belongs to adorer. In the future: vous ador**erez**.', 'Le r est dans adorer. Au futur : vous ador**erez**.') },
        { fr: 'Vous verrez de la neige en avril.', a: 1, why: b('**Voir**: vous verrez.', '**Voir** : vous verrez.') },
        { fr: 'Vous dormez mal en ce moment.', a: 0 },
        { fr: 'Vous aurez un accent.', a: 1 },
        { fr: 'Vous serez fatigué, mais heureux.', a: 1 },
      ],
      learn: b('In the future, there is always an **r** just before the ending: vous parle**r**ez, vous se**r**ez, vous i**r**ez.', 'Au futur, il y a toujours un **r** juste avant la terminaison : vous parle**r**ez, vous se**r**ez, vous i**r**ez.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('In the future, some verbs are hard to recognise. Match each one with its future.', 'Au futur, certains verbes sont difficiles à reconnaître. Associez chacun à son futur.'),
      pairs: [
        ['être', 'je serai'],
        ['avoir', 'j’aurai'],
        ['savoir', 'je saurai'],
        ['aller', 'j’irai'],
        ['faire', 'je ferai'],
        ['voir', 'je verrai'],
        ['pouvoir', 'je pourrai'],
      ],
      learn: b('Learn one form and you know all six: je **viendr**ai, tu **viendr**as, elle **viendr**a, ils **viendr**ont. The beginning never moves.', 'Apprenez une forme, vous connaissez les six : je **viendr**ai, tu **viendr**as, elle **viendr**a, ils **viendr**ont. Le début ne change pas.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('That evening, Diego writes to his friend Dina. Complete their messages.', 'Le soir, Diego écrit à son amie Dina. Complétez leurs messages.'),
      text: 'Dina, j’ai vu une voyante ! Elle dit que dans dix ans, je ___ boulanger. Moi, l’homme qui brûle les pâtes !\n\nHa ha ! Et tu ___ où, dans dix ans ?\n\nÀ Moncton, au Canada. Mes voisins ___ français avec un accent magnifique.\n\nEt tes amis, ils ___ te voir ?\n\nBien sûr, vous ___ chez moi chaque été !\n\nC’est tout ?\n\nNon. Elle a dit aussi : « Ce soir, vous ___ votre parapluie ici. »\n\nEt alors ?\n\nIl pleut, et je n’ai plus mon parapluie…',
      gaps: [
        { a: 'serai', o: ['serai', 'sera', 'aurai'], why: b('**Être** with je: je **serai**. Aurai comes from avoir.', '**Être** avec je : je **serai**. Aurai vient de avoir.') },
        { a: 'habiteras', o: ['habiteras', 'habitera', 'habitras'], why: b('The whole infinitive, habiter, then **as** with tu.', 'Tout l’infinitif, habiter, puis **as** avec tu.') },
        { a: 'parleront', o: ['parleront', 'parlerons', 'parlera'], why: b('Mes voisins = ils: parler**ont**. Nous parler**ons** sounds the same.', 'Mes voisins = ils : parler**ont**. Nous parler**ons** se prononce pareil.') },
        { a: 'pourront', o: ['pourront', 'pouvront', 'pourrons'], why: b('**Pouvoir**: pourr-, with two r. Ils **pourront**.', '**Pouvoir** : pourr-, avec deux r. Ils **pourront**.') },
        { a: 'viendrez', o: ['viendrez', 'venirez', 'viendrons'], why: b('**Venir**: viendr-. Vous **viendrez**.', '**Venir** : viendr-. Vous **viendrez**.') },
        { a: 'oublierez', o: ['oublierez', 'oublirez', 'oublieront'], why: b('The whole infinitive, oublier, then **ez**. You do not hear the e, but you write it.', 'Tout l’infinitif, oublier, puis **ez**. On n’entend pas le e, mais on l’écrit.') },
      ],
      learn: b('In oublier, jouer, créer, the e of the future is silent, but you write it: j’oubli**e**rai, je jou**e**rai, je cré**e**rai.', 'Avec oublier, jouer, créer, on n’entend pas le e du futur, mais on l’écrit : j’oubli**e**rai, je jou**e**rai, je cré**e**rai.'),
    },
    {
      kind: 'table', prompt: b('Diego takes this seriously. He opens his grammar book. Fill in his table.', 'Diego prend l’affaire au sérieux. Il ouvre son livre de grammaire. Complétez son tableau.'),
      cols: [b('Verb', 'Verbe'), 'je', 'nous'],
      rows: [
        ['venir', 'je viendrai', { a: ['nous viendrons', 'viendrons'] }],
        ['prendre', { a: ['je prendrai', 'prendrai'] }, 'nous prendrons'],
        ['devoir', 'je devrai', { a: ['nous devrons', 'devrons'] }],
        ['vouloir', { a: ['je voudrai', 'voudrai'] }, 'nous voudrons'],
        ['envoyer', { a: ['j’enverrai', 'enverrai'] }, 'nous enverrons'],
        ['savoir', 'je saurai', { a: ['nous saurons', 'saurons'] }],
        ['vendre', { a: ['je vendrai', 'vendrai'] }, 'nous vendrons'],
      ],
      why: b('The same beginning for je and nous: only the ending changes, **ai** or **ons**.', 'Le même début pour je et nous : seule la terminaison change, **ai** ou **ons**.'),
      learn: b('The endings of the future are those of avoir in the present: j’**ai**, tu **as**, il **a**, nous av**ons**, vous av**ez**, ils **ont**.', 'Les terminaisons du futur sont celles de avoir au présent : j’**ai**, tu **as**, il **a**, nous av**ons**, vous av**ez**, ils **ont**.'),
    },
    {
      kind: 'talk', who: 'Dina', prompt: b('Three months later, at the office, Dina asks questions. Answer for Diego.', 'Trois mois plus tard, au bureau, Dina pose des questions. Répondez à la place de Diego.'),
      scene: b('Diego has flour on his jacket. He has made up his mind.', 'Diego a de la farine sur sa veste. Sa décision est prise.'),
      turns: [
        { them: 'Alors, monsieur le boulanger, tu pars quand ?' },
        { say: ['Je partirai quand j’aurai mon diplôme.', 'Je partirai quand j’ai mon diplôme.', 'Je partirai quand j’avais mon diplôme.'], why: b('He does not have it yet: **quand** + future, j’**aurai**.', 'Il ne l’a pas encore : **quand** + futur, j’**aurai**.') },
        { them: 'Un diplôme de boulanger ? Et ton travail ici ?' },
        { say: ['Je suivrai des cours le soir.', 'Je suiverai des cours le soir.', 'Je suivra des cours le soir.'], why: b('Suivre loses its e: je **suivrai**.', 'Suivre perd son e : je **suivrai**.') },
        { them: 'Diego, tu brûles les pâtes…' },
        { say: ['Tu verras, mon pain sera excellent.', 'Tu voiras, mon pain sera excellent.', 'Tu verra, mon pain sera excellent.'], why: b('**Voir**: tu **verras**, with as.', '**Voir** : tu **verras**, avec as.') },
        { them: 'Et ta mère ? Elle est d’accord ?' },
        { say: ['Elle pleurera un peu, puis elle viendra me voir.', 'Elle pleurera un peu, puis elle venira me voir.', 'Elle pleurera un peu, puis elle viendras me voir.'], why: b('**Venir**: elle **viendra**, with a.', '**Venir** : elle **viendra**, avec a.') },
        { them: 'Et moi, tu m’inviteras à l’ouverture ?' },
        { say: ['Bien sûr, nous ferons une grande fête !', 'Bien sûr, nous fairons une grande fête !', 'Bien sûr, nous feront une grande fête !'], why: b('**Faire**: nous **ferons**, with ons.', '**Faire** : nous **ferons**, avec ons.') },
      ],
      learn: b('English says when I have, French says when I will have: je t’appellerai **quand j’aurai** la réponse.', 'Avec **quand** et un projet, il faut deux futurs, pas un seul : je t’**appellerai quand j’aurai** la réponse.'),
    },
    {
      kind: 'rewrite', prompt: b('Diego works at his plan. Say it again for later, in the futur simple.', 'Diego avance dans son projet. Redites la phrase pour plus tard, au futur simple.'),
      rounds: [
        { from: 'Aujourd’hui, Diego **va** au cours du soir.', start: 'Demain aussi, il', answers: ['ira au cours du soir'], why: b('**Aller**: il **ira**.', '**Aller** : il **ira**.') },
        { from: 'Cette semaine, nous **faisons** des baguettes.', start: 'La semaine prochaine, nous', answers: ['ferons des baguettes'], why: b('**Faire**: nous **ferons**.', '**Faire** : nous **ferons**.') },
        { from: 'Aujourd’hui, ses collègues **peuvent** goûter son pain.', start: 'Vendredi, ses collègues', answers: ['pourront goûter son pain', 'pourront gouter son pain'], why: b('**Pouvoir**: ils **pourront**, with two r.', '**Pouvoir** : ils **pourront**, avec deux r.') },
        { from: 'Ce soir, tu **es** fatigué, Diego.', start: 'Demain matin, tu', answers: ['seras fatigué', 'seras fatigué, Diego'], why: b('**Être**: tu **seras**.', '**Être** : tu **seras**.') },
      ],
      learn: b('In conversation, **je vais partir** is very common for a plan. **Je partirai** suits promises, distant projects and writing.', 'Dans la conversation, **je vais partir** est très courant pour un projet. **Je partirai** convient bien aux promesses, aux projets lointains et à l’écrit.'),
    },
    {
      kind: 'order', prompt: b('Ten years have passed. Diego sends a message to Dina, who is leaving for Moncton. Build it. One word is not needed.', 'Dix ans ont passé. Diego envoie un message à Dina, qui part pour Moncton. Construisez-le. Un mot est en trop.'),
      words: ['Appelle-moi', 'quand', 'tu', 'seras', 'à', 'l’', 'aéroport'], extra: ['sera'], alt: [['quand', 'tu', 'seras', 'à', 'l’', 'aéroport', 'Appelle-moi']], tr: 'Call me when you are at the airport.',
      explain: b('She is not there yet: **quand** + future. With tu: **seras**.', 'Elle n’y est pas encore : **quand** + futur. Avec tu : **seras**.'),
      learn: b('**Quand** takes the future, **si** (a condition) does not: **quand** tu viendras, nous ferons du pain; **si** tu viens, nous ferons du pain.', '**Quand** accepte le futur, mais pas le **si** de la condition : **quand** tu viendras, nous ferons du pain ; **si** tu viens, nous ferons du pain.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Here is the letter that Dina has in her bag. Complete it.', 'Voici la lettre que Dina a dans son sac. Complétez-la.'),
      text: 'Moncton, le 4 juin\n\nChère Dina,\n\nDix ans déjà ! Samedi, à huit heures, j’___ la porte de ma boulangerie, et tu ___ là !\n\nQuand ton avion ___, je serai à l’aéroport avec un pain chaud. Dimanche, nous ___ la mer à Shediac. Le soir, il ___ un peu froid : prends un pull.\n\nTu ne ___ jamais qui vient aussi samedi : Madame Cassandre ! Elle a promis une chose : elle me ___ mon parapluie.\n\nÀ très bientôt,\nDiego',
      gaps: [
        { a: 'ouvrirai', o: ['ouvrirai', 'ouvrerai', 'ouvrira'], why: b('The infinitive ouvrir + **ai**: j’**ouvrirai**.', 'L’infinitif ouvrir + **ai** : j’**ouvrirai**.') },
        { a: 'seras', o: ['seras', 'sera', 'serras'], why: b('**Être** with tu: tu **seras**.', '**Être** avec tu : tu **seras**.') },
        { a: 'arrivera', o: ['arrivera', 'arrive', 'arrivait'], why: b('The plane has not landed yet: **quand** + future, like je serai.', 'L’avion n’est pas encore là : **quand** + futur, comme je serai.') },
        { a: 'verrons', o: ['verrons', 'voirons', 'verront'], why: b('**Voir**: verr-, then **ons** with nous.', '**Voir** : verr-, puis **ons** avec nous.') },
        { a: 'fera', o: ['fera', 'faira', 'ferai'], why: b('**Faire**: il **fera** froid.', '**Faire** : il **fera** froid.') },
        { a: 'devineras', o: ['devineras', 'devinera', 'devinras'], why: b('The whole infinitive, deviner, then **as** with tu.', 'Tout l’infinitif, deviner, puis **as** avec tu.') },
        { a: 'rapportera', o: ['rapportera', 'rapporterai', 'rapporteront'], why: b('The subject is elle: rapporter**a**. Me is not the subject.', 'Le sujet est elle : rapporter**a**. Me n’est pas le sujet.') },
      ],
      learn: b('Two phrases to keep: **On verra bien** (we will see) and **Ça ira** (it will be fine). Both are in the future.', 'Deux phrases à garder : **On verra bien** (attendons, nous saurons plus tard) et **Ça ira** (tout se passera bien).'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'L’année prochaine, nous ___ en Italie en train.', options: ['irons', 'allerons', 'iront', 'allions'], point: b('Irregular futures', 'Les futurs irréguliers'), why: b('**Aller**: ir- in the future. Nous **irons**.', '**Aller** : ir- au futur. Nous **irons**.') },
      { task: 'gap', level: 'A2', fr: 'Quand vous ___ à la maison ce soir, vous trouverez un gâteau sur la table.', options: ['arriverez', 'arrivez', 'arriviez', 'arriver'], point: b('Quand + future', 'Quand + futur'), why: b('Ce soir, vous trouverez: we speak of the future. **Quand** + future.', 'Ce soir, vous trouverez : on parle de l’avenir. **Quand** + futur.') },
      { task: 'situation', level: 'A2', fr: 'Votre amie part vivre au Canada. Vous lui faites une promesse. Vous dites :', options: ['Je viendrai te voir l’été prochain.', 'Je venirai te voir l’été prochain.', 'Je viendra te voir l’été prochain.', 'Je suis venu te voir l’été prochain.'], point: b('Irregular futures', 'Les futurs irréguliers'), why: b('**Venir**: viendr- in the future. Je **viendrai**.', '**Venir** : viendr- au futur. Je **viendrai**.') },
      { task: 'same', level: 'A2', fr: '**Je vais faire** les courses demain.', options: ['Je ferai', 'Je faisais', 'J’ai fait', 'Je viens de faire'], point: b('Je vais faire, je ferai', 'Je vais faire, je ferai'), why: b('**Demain**: the future. Je vais faire, je **ferai**.', '**Demain** : le futur. Je vais faire, je **ferai**.') },
      { task: 'error', level: 'A2', fr: '[[Ce soir,]] [[mes parents]] [[venirons]] [[dîner à la maison]].', answer: 2, fix: 'viendront', point: b('Irregular futures', 'Les futurs irréguliers'), why: b('**Venir**: viendr-, and mes parents = ils: **viendront**.', '**Venir** : viendr-, et mes parents = ils : **viendront**.') },
    ],
  },
};

export default drill;

// B2 grammar, a workshop: concession and opposition, from malgré to avoir beau.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'bien-que-malgre-pourtant',
  memo: {
    title: b('The obstacle did not win', 'L’obstacle n’a pas suffi'),
    body: b(
      'It snows, and people come all the same. French has many ways to say this, and **each one wants its own partner**: see the table.\n\n**Avoir beau** is special: the second part follows directly, without mais. J’ai beau crier, il dort.\n\n**Pourtant** links two complete sentences: Il neige. **Pourtant**, la salle est pleine.\n\n**Alors que** sets two facts side by side: Elle est calme, **alors que** lui tremble.',
      'Il neige, et les gens viennent malgré tout. Le français a plusieurs façons de le dire, et **chacune a sa construction** : regardez le tableau.\n\n**Avoir beau** est particulier : la suite vient directement, sans mais. J’ai beau crier, il dort.\n\n**Pourtant** relie deux phrases complètes : Il neige. **Pourtant**, la salle est pleine.\n\n**Alors que** oppose deux faits : Elle est calme, **alors que** lui tremble.',
    ),
    table: {
      head: [b('Word', 'Mot'), b('Followed by', 'Suivi de'), b('Example', 'Exemple')],
      rows: [
        ['bien que', b('subjunctive', 'subjonctif'), 'bien qu’il **neige**, bien qu’il **soit** tard'],
        ['même si', b('indicative', 'indicatif'), 'même s’il **est** tard'],
        ['malgré', b('a noun', 'un nom'), 'malgré **la neige**'],
        ['alors que', b('indicative', 'indicatif'), 'alors que lui **est** en retard'],
        ['avoir beau', b('infinitive', 'infinitif'), 'il a beau **neiger**'],
      ],
    },
    examples: [
      { fr: '**Bien que** la route **soit** fermée, elle est arrivée.', note: b('Bien que + subjunctive.', 'Bien que + subjonctif.') },
      { fr: 'Elle est arrivée **malgré** la route fermée.', note: b('Malgré + noun. Malgré que is heard, but careful French avoids it.', 'Malgré + nom. Malgré que s’entend, mais on l’évite dans une langue soignée.') },
      { fr: 'Tu **as beau** insister, je ne viendrai pas.', note: b('Insist as much as you like: it changes nothing.', 'Insistez autant que vous voulez : cela ne change rien.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('A small theatre in Sherbrooke, a premiere in January. Match the sentences that mean the same thing.', 'Un petit théâtre à Sherbrooke, une première en janvier. Associez les phrases qui ont le même sens.'),
      pairs: [
        ['Malgré la neige, ils sont venus.', 'Il neigeait, pourtant ils sont venus.'],
        ['Il a beau répéter, il oublie tout.', 'Bien qu’il répète, il oublie tout.'],
        ['Malgré son rhume, il jouera.', 'Il jouera même s’il est enrhumé.'],
        ['Elle a beau avoir le trac, elle sourit.', 'Elle sourit malgré son trac.'],
        ['La salle est petite, et pourtant on y est bien.', 'Bien que la salle soit petite, on y est bien.'],
        ['Elle est timide, alors que son frère adore la scène.', 'Elle est timide. Son frère, au contraire, adore la scène.'],
      ],
      learn: b('In conversation, **quand même** does the same job, after the verb: Il neige, mais j’y vais **quand même**.', 'À l’oral, **quand même** joue ce rôle, après le verbe : Il neige, mais j’y vais **quand même**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Look at what follows, then choose.', 'Regardez ce qui suit, puis choisissez.'), choices: ['malgré', 'bien que', 'même si'],
      items: [
        { fr: '___ la pluie, le marché est plein.', a: 0, why: b('A noun follows: **malgré** la pluie.', 'Un nom suit : **malgré** la pluie.') },
        { fr: '___ Vincent soit malade, il travaille.', a: 1, why: b('**Soit** is a subjunctive: **bien que**.', '**Soit** est un subjonctif : **bien que**.') },
        { fr: 'Je viendrai ___ je n’ai pas d’invitation.', a: 2, why: b('**Ai** is an indicative: **même si**.', '**Ai** est un indicatif : **même si**.') },
        { fr: '___ tu es pressé, lis le contrat.', a: 2, why: b('**Es** is an indicative: **même si**.', '**Es** est un indicatif : **même si**.') },
        { fr: 'Elle a réussi ___ les critiques.', a: 0, why: b('A noun follows: **malgré** les critiques.', 'Un nom suit : **malgré** les critiques.') },
        { fr: 'Je reste inquiet ___ tout aille bien.', a: 1, why: b('**Aille** is the subjunctive of aller: **bien que**.', '**Aille** est le subjonctif d’aller : **bien que**.') },
        { fr: '___ nos différences, nous sommes amis.', a: 0 },
        { fr: 'Il court ___ son genou lui fait mal.', a: 2, why: b('**Fait** is an indicative (subjunctive: fasse): **même si**.', '**Fait** est un indicatif (subjonctif : fasse) : **même si**.') },
        { fr: '___ la porte soit ouverte, personne n’entre.', a: 1 },
        { fr: 'Le train est parti à l’heure ___ la grève.', a: 0 },
        { fr: '___ ce soit cher, c’est une bonne idée.', a: 1, why: b('**Soit** is a subjunctive: **bien que**.', '**Soit** est un subjonctif : **bien que**.') },
      ],
      learn: b('What comes next decides. A noun: **malgré** le bruit. A subject and a verb: **bien qu’il y ait** du bruit, **même s’il y a** du bruit.', 'Ce qui suit décide. Un nom : **malgré** le bruit. Un sujet et un verbe : **bien qu’il y ait** du bruit, **même s’il y a** du bruit.'),
    },
    {
      kind: 'table', prompt: b('Two moods, one tense. Write the verbs in the present.', 'Deux modes, un seul temps : écrivez les verbes au présent.'),
      cols: [b('Verb', 'Verbe'), b('Phrase', 'Groupe de mots'), b('Form', 'Forme')],
      rows: [
        ['faire', 'même s’il … froid', { a: ['fait'] }],
        ['faire', 'bien qu’il … froid', { a: ['fasse'] }],
        ['avoir', 'même si vous … raison', { a: ['avez'] }],
        ['avoir', 'bien que tu … raison', { a: ['aies'] }],
        ['savoir', 'bien que nous … la vérité', { a: ['sachions'] }],
        ['devoir', 'même si je … partir', { a: ['dois'] }],
        ['pouvoir', 'bien qu’elle … rester', { a: ['puisse'] }],
        ['être', 'bien que vous … loin', { a: ['soyez'] }],
      ],
      why: b('**Bien que** takes the subjunctive, **même si** takes the indicative.', '**Bien que** demande le subjonctif, **même si** demande l’indicatif.'),
      learn: b('Before il and ils, **si** loses its i: **même s’il**, **même s’ils**. But **même si elle**, **même si on**, with no apostrophe.', 'Devant il et ils, **si** perd son i : **même s’il**, **même s’ils**. Mais **même si elle**, **même si on**, sans apostrophe.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('The local paper tells about the premiere. Complete the article.', 'Le journal local raconte la première. Complétez l’article.'),
      text: 'Une première à la bougie\n\nSamedi soir, ___ une tempête de neige, soixante spectateurs ont poussé la porte du petit théâtre. À 20 h 10, panne de courant. ___ la salle ait été plongée dans le noir, personne n’est sorti : la troupe a allumé des bougies.\n\nL’acteur principal, Vincent Roy, avait perdu la voix. Il a eu ___ murmurer, le public n’a pas manqué un mot, car une souffleuse répétait tout derrière le rideau !\n\nCertes, le décor est tombé deux fois. ___, la pièce n’a jamais perdu son rythme. Jacinthe Morin, qui signe la mise en scène, souriait au premier rang, ___ son équipe courait dans tous les sens.\n\n___ vous n’aimez pas le théâtre, allez voir cette pièce. Et prenez une lampe de poche.',
      gaps: [
        { a: 'malgré', o: ['malgré', 'bien que', 'même si'], why: b('A noun follows, une tempête: **malgré**.', 'Un nom suit, une tempête : **malgré**.') },
        { a: 'Bien que', o: ['Bien que', 'Même si', 'Malgré'], why: b('**Ait été** is a past subjunctive: **bien que**.', '**Ait été** est un subjonctif passé : **bien que**.') },
        { a: 'beau', o: ['beau', 'bien', 'mal'], why: b('**Avoir beau** + infinitive. Beau does not change.', '**Avoir beau** + infinitif. Beau est invariable.') },
        { a: 'Pourtant', o: ['Pourtant', 'Bien que', 'Malgré'], why: b('A complete sentence follows, after a comma: **pourtant**.', 'Une phrase complète suit, après une virgule : **pourtant**.') },
        { a: 'alors que', o: ['alors que', 'malgré', 'pourtant que'], why: b('Two facts side by side, she smiles, they run: **alors que**. Pourtant que does not exist.', 'Deux faits opposés, elle sourit, ils courent : **alors que**. Pourtant que n’existe pas.') },
        { a: 'Même si', o: ['Même si', 'Bien que', 'Malgré'], why: b('**Aimez** is an indicative (subjunctive: aimiez): **même si**.', '**Aimez** est un indicatif (subjonctif : aimiez) : **même si**.') },
      ],
      learn: b('**Certes** admits a point before you answer it: **Certes**, c’est cher, **mais** c’est solide. A strong move in any argument.', '**Certes** reconnaît un point avant d’y répondre : **Certes**, c’est cher, **mais** c’est solide. Très efficace pour argumenter.'),
    },
    {
      kind: 'odd', prompt: b('Three of these words express an opposition. Which one does not?', 'Trois de ces mots expriment une opposition. Lequel ne le fait pas ?'),
      rounds: [
        { words: ['donc', 'pourtant', 'cependant', 'toutefois'], why: b('**Donc** gives a result. The others announce something you did not expect.', '**Donc** exprime une conséquence. Les autres annoncent un fait inattendu.') },
        { words: ['puisque', 'bien que', 'quoique', 'même si'], why: b('**Puisque** gives a reason. **Quoique** means the same as bien que.', '**Puisque** donne une raison. **Quoique** a le même sens que bien que.') },
        { words: ['grâce à', 'malgré', 'en dépit de', 'contrairement à'], why: b('**Grâce à** gives a happy cause. **En dépit de** is a formal malgré.', '**Grâce à** donne une cause heureuse. **En dépit de** est un malgré plus soutenu.') },
        { words: ['de plus', 'en revanche', 'par contre', 'au contraire'], why: b('**De plus** adds an argument on the same side.', '**De plus** ajoute un argument qui va dans le même sens.') },
      ],
      learn: b('**Par contre** and **en revanche** mean the same. In a formal text, **en revanche** is the safer choice.', '**Par contre** et **en revanche** ont le même sens. Dans un texte soutenu, préférez **en revanche**.'),
    },
    {
      kind: 'order', prompt: b('Vincent remembers his stage fright. Build the sentence. One word is not needed.', 'Vincent se souvient de son trac. Construisez la phrase. Un mot est en trop.'),
      words: ['J’avais', 'beau', 'connaître', 'mon texte,', 'je', 'tremblais', 'comme une feuille'], extra: ['mais'], tr: 'I knew my lines, and yet I was shaking like a leaf.',
      explain: b('**Avoir beau** + infinitive, then the rest at once: no **mais**.', '**Avoir beau** + infinitif, puis la suite directement : pas de **mais**.'),
      learn: b('Only **avoir** changes with the tense: il **avait beau** courir, tu **auras beau** crier. **Beau** never takes an e or an s here.', 'Seul **avoir** change avec le temps : il **avait beau** courir, tu **auras beau** crier. **Beau**, lui, ne varie pas dans cette expression.'),
    },
    {
      kind: 'rewrite', prompt: b('Keep the meaning, change the tool. Start as shown.', 'Gardez le sens, changez d’outil. Commencez comme indiqué.'),
      rounds: [
        { from: 'Il fait froid, **mais** la salle est pleine.', start: 'Bien qu’il', answers: ['fasse froid, la salle est pleine'], why: b('Bien que + subjunctive: qu’il **fasse**. Mais disappears.', 'Bien que + subjonctif : qu’il **fasse**. Mais disparaît.') },
        { from: '**Bien que** nous ayons peu de temps, nous sommes prêts.', start: 'Même si nous', answers: ['avons peu de temps, nous sommes prêts'], why: b('Même si + indicative: nous **avons**.', 'Même si + indicatif : nous **avons**.') },
        { from: 'Elle joue **bien qu’elle soit fatiguée**.', start: 'Elle joue malgré sa', answers: ['fatigue'], why: b('Malgré + noun: être fatigué, **la fatigue**.', 'Malgré + nom : être fatigué, **la fatigue**.') },
        { from: 'Elle crie, **mais** personne ne l’entend.', start: 'Elle a beau', answers: ['crier, personne ne l’entend'], why: b('Avoir beau + infinitive, without mais.', 'Avoir beau + infinitif, sans mais.') },
      ],
      learn: b('One noun can replace a whole clause: bien qu’il soit absent, **malgré son absence**. Your text becomes shorter and more elegant.', 'Un seul nom remplace toute une proposition : bien qu’il soit absent, **malgré son absence**. Le texte y gagne en légèreté.'),
    },
    {
      kind: 'talk', who: 'Ibrahima, journaliste', prompt: b('The play is a success. Vincent whispers his answers on the radio: speak for him.', 'La pièce est un succès. À la radio, Vincent répond en chuchotant : parlez à sa place.'),
      scene: b('Vincent still has no voice, and a doctor who is not happy.', 'Vincent n’a toujours pas de voix, et son médecin n’est pas content.'),
      turns: [
        { them: 'Vincent, vous avez joué sans voix. Vous n’aviez pas peur ?' },
        { say: ['Si, très. Pourtant, je suis entré en scène.', 'Si, très. Malgré, je suis entré en scène.', 'Si, très. Bien que, je suis entré en scène.'], why: b('Of the three, only **pourtant** can stand alone before a complete sentence.', 'Des trois, seul **pourtant** peut s’employer sans complément devant une phrase complète.') },
        { them: 'Votre médecin vous avait demandé de vous taire, non ?' },
        { say: ['Oui, mais j’ai joué malgré ses conseils.', 'Oui, mais j’ai joué bien que ses conseils.', 'Oui, mais j’ai joué même si ses conseils.'], why: b('A noun follows, without a verb: **malgré** ses conseils.', 'Un nom suit, sans verbe : **malgré** ses conseils.') },
        { them: 'Et pendant la panne de courant ?' },
        { say: ['Nous avions beau chercher, personne ne trouvait les lampes.', 'Nous avions beau de chercher, personne ne trouvait les lampes.', 'Nous avions beau chercher, mais personne ne trouvait les lampes.'], why: b('**Avoir beau** + infinitive, without de before it and without mais after it.', '**Avoir beau** + infinitif : pas de « de » avant, pas de « mais » après.') },
        { them: 'Jacinthe, votre metteuse en scène, est restée calme ?' },
        { say: ['Elle était très calme, alors que moi, je courais partout.', 'Elle était très calme, bien que moi, je courais partout.', 'Elle était très calme, pourtant que moi, je courais partout.'], why: b('Her on one side, me on the other: **alors que** + indicative.', 'Elle d’un côté, moi de l’autre : **alors que** + indicatif.') },
        { them: 'Vous rejouez ce soir ?' },
        { say: ['Oui, même si ma voix n’est pas revenue.', 'Oui, même si ma voix ne soit pas revenue.', 'Oui, bien que ma voix n’est pas revenue.'], why: b('**Même si** + indicative. With bien que: ne **soit** pas revenue.', '**Même si** + indicatif. Avec bien que : ne **soit** pas revenue.') },
      ],
      learn: b('**Malgré** needs a partner. If you have none, say **malgré tout** or **malgré cela**: C’était risqué. **Malgré tout**, j’ai accepté.', '**Malgré** a besoin d’un complément. Si vous n’en avez pas, dites **malgré tout** ou **malgré cela** : C’était risqué. **Malgré tout**, j’ai accepté.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: '___ ses efforts, il n’a pas obtenu le poste.', options: ['Malgré', 'Bien que', 'Même si', 'Pourtant'], point: b('Malgré + noun', 'Malgré + nom'), why: b('A noun follows, without a verb: **malgré** ses efforts.', 'Un nom suit, sans verbe : **malgré** ses efforts.') },
      { task: 'gap', level: 'B2', fr: 'Bien que ce restaurant ___ réputé, nous avons été déçus.', options: ['soit', 'est', 'était', 'sera'], point: b('Bien que + subjunctive', 'Bien que + subjonctif'), why: b('**Bien que** is followed by the subjunctive: **soit**.', '**Bien que** est suivi du subjonctif : **soit**.') },
      { task: 'same', level: 'B2', fr: 'Le chantier avance **en dépit des** retards de livraison.', options: ['malgré les', 'grâce aux', 'à cause des', 'au lieu des'], point: b('En dépit de, malgré', 'En dépit de, malgré'), why: b('**En dépit de** is the formal way to say **malgré**.', '**En dépit de** est la forme soutenue de **malgré**.') },
      { task: 'error', level: 'B2', fr: '[[J’ai beau]] [[de lui expliquer]] le problème, [[il ne veut]] [[rien entendre]].', answer: 1, fix: 'lui expliquer', point: b('Avoir beau + infinitive', 'Avoir beau + infinitif'), why: b('**Avoir beau** is followed directly by the infinitive: j’ai beau lui **expliquer**.', '**Avoir beau** est suivi directement de l’infinitif : j’ai beau lui **expliquer**.') },
      { task: 'gap', level: 'B2', fr: 'Ma sœur adore la ville, ___ son mari veut vivre à la campagne.', options: ['alors que', 'bien que', 'malgré', 'contrairement à'], point: b('Alors que + indicative', 'Alors que + indicatif'), why: b('Two people compared, with an indicative (il veut): **alors que**. Bien que would need il veuille.', 'Deux personnes comparées, avec un indicatif (il veut) : **alors que**. Bien que demanderait il veuille.') },
      { task: 'situation', level: 'B2', fr: 'Vous avez peu de temps, mais vous acceptez d’aider un collègue. Vous dites :', options: ['Je vais t’aider, même si je suis débordé.', 'Je vais t’aider, puisque je suis débordé.', 'Je vais t’aider, bien que je suis débordé.', 'Je vais t’aider, malgré je suis débordé.'], point: b('Même si + indicative', 'Même si + indicatif'), why: b('**Même si** + indicative. Bien que would need je sois, and malgré a noun.', '**Même si** + indicatif. Bien que demanderait je sois, et malgré un nom.') },
    ],
  },
};

export default drill;

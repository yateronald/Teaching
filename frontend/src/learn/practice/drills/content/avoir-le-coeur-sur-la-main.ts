// B1 vocabulary, a workshop: everyday expressions with the parts of the body, in a theatre company.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'avoir-le-coeur-sur-la-main',
  memo: {
    title: b('The body has its own language', 'Le corps a son langage'),
    body: b(
      'Do not translate word for word: learn the whole expression **with its small words**. Avoir **le** cœur **sur la** main, donner **un** coup **de** main.\n\nThe verb follows the person and the time, the rest does not move: tu me **casses** les pieds, il m’**a donné** un coup de main.\n\nThese expressions are for conversation and friendly messages. In an official letter, prefer the simple verb: aider, agacer, coûter très cher.',
      'Ne traduisez pas mot à mot : retenez toute l’expression, **avec ses petits mots**. Avoir **le** cœur **sur la** main, donner **un** coup **de** main.\n\nLe verbe s’accorde et change de temps, le reste ne bouge pas : tu me **casses** les pieds, il m’**a donné** un coup de main.\n\nCes expressions s’emploient dans la conversation et les messages amicaux. Dans une lettre officielle, préférez le verbe simple : aider, agacer, coûter très cher.',
    ),
    table: {
      head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
      rows: [
        ['donner un coup de main', b('to help', 'aider')],
        ['jeter un coup d’œil', b('to have a quick look', 'regarder rapidement')],
        ['casser les pieds à quelqu’un', b('to annoy someone', 'agacer quelqu’un')],
        ['mettre les pieds dans le plat', b('to say what nobody should say', 'dire ce qu’il ne fallait pas dire')],
        ['se lever du pied gauche', b('to be in a bad mood from the morning', 'être de mauvaise humeur dès le matin')],
        ['coûter les yeux de la tête', b('to be very expensive', 'coûter très cher')],
        ['faire la sourde oreille', b('to pretend not to hear', 'faire semblant de ne pas entendre')],
        ['garder la tête froide, son sang-froid', b('to stay calm', 'rester calme')],
        ['donner sa langue au chat', b('to give up guessing', 'ne plus chercher la réponse')],
      ],
    },
    examples: [
      { fr: 'Pardon, j’avais **la tête ailleurs**.', note: b('I was thinking of something else.', 'Je pensais à autre chose.') },
      { fr: 'Son oncle **a le bras long** : il connaît le ministre.', note: b('He knows important people. It is not about his arms!', 'Il connaît des gens importants. On ne parle pas de sa taille !') },
      { fr: 'Je n’**ai** pas **fermé l’œil** de la nuit.', note: b('I did not sleep at all.', 'Je n’ai pas dormi du tout.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('In Lausanne, Estelle runs an amateur theatre company. Here is how she speaks of her actors. Match each expression with its meaning.', 'À Lausanne, Estelle dirige une troupe de théâtre amateur. Voici comment elle parle de ses acteurs. Associez chaque expression à son sens.'),
      pairs: [
        ['Il a le cœur sur la main.', 'Il est très généreux.'],
        ['Il me casse les pieds.', 'Il m’agace.'],
        ['Il m’a donné un coup de main.', 'Il m’a aidée.'],
        ['Il a la tête ailleurs.', 'Il pense à autre chose.'],
        ['Il a le bras long.', 'Il connaît des gens importants.'],
        ['Il a un poil dans la main.', 'Il est très paresseux.'],
        ['Il a l’estomac dans les talons.', 'Il a très faim.'],
      ],
      learn: b('You do it **à** someone, so use lui, leur, me, te: il **me** casse les pieds, elle **leur** a donné un coup de main.', 'On le fait **à** quelqu’un, donc avec me, te, lui, leur : il **me** casse les pieds, elle **leur** a donné un coup de main.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Six days before the first night, Estelle writes to everybody. Choose the right part of the body.', 'À six jours de la première, Estelle écrit à toute la troupe. Choisissez la bonne partie du corps.'),
      text: 'Objet : samedi, c’est la première !\n\nChers amis,\n\nPlus que six jours ! Cette nuit, je n’ai pas fermé l’___.\n\nGaétan, tu joues le rôle principal : tu dois savoir ton texte par ___.\n\nRachid, tes costumes sont magnifiques, mais ils nous ont coûté les ___ de la tête. Nous avons donc un petit problème de budget.\n\nRosalie, toi qui as le ___ long, peux-tu inviter le directeur du journal ?\n\nIl nous faut aussi du monde pour porter le décor. Un petit coup de ___ samedi matin, ce serait formidable.\n\nEt si un projecteur tombe, gardez la tête ___ : restez calmes et continuez à jouer !\n\nEstelle',
      gaps: [
        { a: 'œil', o: ['œil', 'oreille', 'estomac'], why: b('**Ne pas fermer l’œil**: not to sleep at all. One eye is enough in French!', '**Ne pas fermer l’œil** : ne pas dormir du tout. Un seul œil suffit !') },
        { a: 'cœur', o: ['cœur', 'tête', 'bouche'], why: b('**Savoir par cœur**: to know every word. The heart, as in English.', '**Savoir par cœur** : pouvoir tout dire sans regarder le texte.') },
        { a: 'yeux', o: ['yeux', 'dents', 'cheveux'], why: b('**Coûter les yeux de la tête**: to be very expensive.', '**Coûter les yeux de la tête** : coûter très cher.') },
        { a: 'bras', o: ['bras', 'cou', 'doigt'], why: b('**Avoir le bras long**: to know important people.', '**Avoir le bras long** : connaître des gens importants.') },
        { a: 'main', o: ['main', 'pied', 'poing'], why: b('**Un coup de main** is some help. Un coup de pied is a kick, un coup de poing a punch.', '**Un coup de main** est une aide. Un coup de pied ou un coup de poing, ça fait mal !') },
        { a: 'froide', o: ['froide', 'chaude', 'vide'], why: b('**Garder la tête froide**: to stay calm and think clearly.', '**Garder la tête froide** : rester calme et réfléchir.') },
      ],
      learn: b('Too expensive? Ça coûte **les yeux de la tête**. In Québec, and now in France too, you also hear: ça coûte **un bras**.', 'C’est trop cher ? Ça coûte **les yeux de la tête**. Au Québec, et maintenant en France aussi, on entend : ça coûte **un bras**.'),
    },
    {
      kind: 'categorize', prompt: b('Backstage, everybody is talking. What are these expressions about?', 'Dans les coulisses, tout le monde parle. De quoi parlent ces expressions ?'),
      buckets: [b('helping', 'aider'), b('getting on someone’s nerves', 'agacer'), b('thinking, remembering', 'réfléchir, se souvenir')],
      items: [
        { text: 'se serrer les coudes', bucket: 0 }, { text: 'prêter main-forte', bucket: 0 }, { text: 'tendre la main à quelqu’un', bucket: 0 },
        { text: 'casser les oreilles', bucket: 1 }, { text: 'taper sur les nerfs', bucket: 1 }, { text: 'casser les pieds', bucket: 1 },
        { text: 'se creuser la tête', bucket: 2 }, { text: 'savoir par cœur', bucket: 2 }, { text: 'avoir un nom sur le bout de la langue', bucket: 2 },
      ],
      explain: b('**Se serrer les coudes**: to help one another in hard times. **Casser les oreilles**: to make too much noise. **Se creuser la tête**: to think hard.', '**Se serrer les coudes** : s’aider dans les moments difficiles. **Casser les oreilles** : faire trop de bruit. **Se creuser la tête** : beaucoup réfléchir.'),
      learn: b('Two ends, two meanings: **sur le bout de la langue**, the word will not come; **sur le bout des doigts**, you know it perfectly.', 'Deux bouts, deux sens : **sur le bout de la langue**, le mot ne vient pas ; **sur le bout des doigts**, on le sait parfaitement.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Rehearsal: Estelle says what she thinks. Compliment or reproach?', 'À la répétition, Estelle dit ce qu’elle pense. Compliment ou reproche ?'), choices: [b('a compliment', 'un compliment'), b('a reproach', 'un reproche')],
      items: [
        { fr: 'Tu as vraiment le cœur sur la main !', a: 0 },
        { fr: 'Arrête, tu nous casses les pieds !', a: 1 },
        { fr: 'Bravo, tu as gardé ton sang-froid.', a: 0, why: b('**Garder son sang-froid**: to stay calm in danger.', '**Garder son sang-froid** : rester calme dans une situation difficile.') },
        { fr: 'Depuis ton prix, tu as les chevilles qui enflent.', a: 1, why: b('**Avoir les chevilles qui enflent**: to become too proud.', '**Avoir les chevilles qui enflent** : devenir trop fier de soi.') },
        { fr: 'Tu connais ton rôle sur le bout des doigts.', a: 0, why: b('**Sur le bout des doigts**: perfectly.', '**Sur le bout des doigts** : parfaitement.') },
        { fr: 'Tu as encore mis les pieds dans le plat.', a: 1, why: b('**Mettre les pieds dans le plat**: to say the very thing nobody should mention.', '**Mettre les pieds dans le plat** : dire justement ce qu’il ne fallait pas dire.') },
        { fr: 'Quand je t’appelle, tu fais la sourde oreille.', a: 1, why: b('**Faire la sourde oreille**: to pretend not to hear.', '**Faire la sourde oreille** : faire semblant de ne pas entendre.') },
        { fr: 'Tu as joué cette scène les doigts dans le nez !', a: 0, why: b('**Les doigts dans le nez**: very easily. A friendly, familiar expression.', '**Les doigts dans le nez** : très facilement. C’est familier et amical.') },
        { fr: 'Ces plantes sont superbes, tu as la main verte.', a: 0, why: b('**Avoir la main verte**: to be good with plants.', '**Avoir la main verte** : savoir s’occuper des plantes.') },
        { fr: 'Tu ne portes jamais rien, tu as un poil dans la main !', a: 1 },
        { fr: 'Tu fais la tête depuis ce matin.', a: 1, why: b('**Faire la tête**: to sulk.', '**Faire la tête** : montrer qu’on est fâché, sans parler.') },
      ],
      learn: b('English has a green thumb, or green fingers; French has the whole hand: **avoir la main verte**. In Québec: **avoir le pouce vert**.', 'En France, on a **la main verte** ; au Québec, **le pouce vert**. Dans les deux cas, les plantes se portent bien.'),
    },
    {
      kind: 'hunt', look: 'letter', prompt: b('Erik, from Oslo, spent the season with the company. He writes to say thank you, but he mixes up the parts of the body. Correct his seven mistakes.', 'Erik, d’Oslo, a passé la saison avec la troupe. Il écrit pour dire merci, mais il mélange les parties du corps. Corrigez ses sept erreurs.'),
      text: 'Chère Estelle,\n\nMerci pour cette belle aventure ! Tu as vraiment le cœur sur [[le pied]] : tu m’as prêté ta chambre d’amis pendant un mois.\n\nAu début, je ne comprenais pas mon texte. Rachid m’a souvent donné un coup de [[tête]] : il m’expliquait chaque phrase. Gaétan, lui, chantait si fort qu’il nous cassait les [[yeux]] !\n\nLa veille du spectacle, j’avais tellement peur que je n’ai pas fermé [[le nez]] de la nuit. Heureusement, tu m’as appris à garder mon [[sang-chaud]].\n\nEt samedi, j’ai joué ma scène les [[pieds]] dans le nez ! Après, bien sûr, j’avais l’estomac dans les [[genoux]] : j’ai mangé trois parts de tarte.\n\nJe t’embrasse,\nErik',
      errors: [
        { o: ['la main', 'le bras', 'la tête'], why: b('**Avoir le cœur sur la main**: to be very generous.', '**Avoir le cœur sur la main** : être très généreux.') },
        { o: ['main', 'bras', 'dos'], why: b('**Donner un coup de main**: to help. Un coup de tête is a header, or a sudden decision.', '**Donner un coup de main** : aider. Un coup de tête, c’est un choc, ou une décision prise trop vite.') },
        { o: ['oreilles', 'genoux', 'dents'], why: b('Too much noise: **casser les oreilles**. When someone just annoys you: casser les pieds.', 'Trop de bruit : **casser les oreilles**. Quand quelqu’un vous agace : casser les pieds.') },
        { o: ['l’œil', 'l’oreille', 'le cou'], why: b('**Ne pas fermer l’œil de la nuit**: not to sleep at all.', '**Ne pas fermer l’œil de la nuit** : ne pas dormir du tout.') },
        { o: ['sang-froid', 'sang-frais', 'sang-gelé'], why: b('**Garder son sang-froid**: to stay calm. Cold blood helps in French!', '**Garder son sang-froid** : rester calme, ne pas avoir peur.') },
        { o: ['doigts', 'orteils', 'cheveux'], why: b('**Les doigts dans le nez**: very easily.', '**Les doigts dans le nez** : très facilement.') },
        { o: ['talons', 'chevilles', 'coudes'], why: b('**L’estomac dans les talons**: so hungry that the stomach has gone down to the heels.', '**L’estomac dans les talons** : si vide qu’il est descendu tout en bas.') },
      ],
      learn: b('One word can change it all: **un coup de main** helps, **un coup de pied** hurts, **un coup de soleil** burns, **un coup d’œil** is quick.', 'Un seul mot change tout : **un coup de main** aide, **un coup de pied** fait mal, **un coup de soleil** brûle, **un coup d’œil** est rapide.'),
    },
    {
      kind: 'rewrite', prompt: b('Replace the words in bold with the expression. One of its words is given.', 'Remplacez les mots en gras par l’expression. Un de ses mots est donné.'),
      rounds: [
        { from: 'Tu peux **m’aider** ? (un coup)', start: 'Tu peux me', answers: ['donner un coup de main', 'filer un coup de main'], why: b('**Donner un coup de main à** quelqu’un.', '**Donner un coup de main à** quelqu’un.') },
        { from: 'Ces chaussures **sont très chères**. (les yeux)', start: 'Ces chaussures', answers: ['coûtent les yeux de la tête', 'coutent les yeux de la tête'], why: b('The verb agrees with the shoes: elles **coûtent**.', 'Le verbe s’accorde avec les chaussures : elles **coûtent**.') },
        { from: 'Pardon, je **pensais à autre chose**. (la tête)', start: 'Pardon, j’avais', answers: ['la tête ailleurs', 'la tête dans les nuages', 'la tête dans la lune'], why: b('**Avoir la tête ailleurs**. A dreamer also has **la tête dans les nuages**.', '**Avoir la tête ailleurs**. Un rêveur a aussi **la tête dans les nuages**.') },
        { from: 'On mange ? J’ai **très faim**. (l’estomac)', start: 'On mange ? J’ai', answers: ['l’estomac dans les talons'], why: b('**Avoir l’estomac dans les talons**: to be starving.', '**Avoir l’estomac dans les talons** : avoir très faim.') },
      ],
      learn: b('French often says **le, la, les** where English says my or his: j’ai **la** tête ailleurs. But: je donne **ma** langue au chat.', 'Le corps prend souvent **le, la, les**, et non mon ou ses : j’ai **la** tête ailleurs. Mais on dit : je donne **ma** langue au chat.'),
    },
    {
      kind: 'talk', who: 'Estelle', prompt: b('Saturday, 7.55 p.m.: the curtain rises in five minutes. Answer for Gaétan.', 'Samedi, 19 h 55 : le rideau se lève dans cinq minutes. Répondez à la place de Gaétan.'),
      scene: b('The play is Le Malade imaginaire, by Molière. Gaétan has the first line, and he has gone very pale.', 'On joue Le Malade imaginaire, de Molière. Gaétan parle le premier, et il est devenu tout pâle.'),
      turns: [
        { them: 'Gaétan ! La salle est pleine, et tu es blanc comme un linge. Que se passe-t-il ?' },
        { say: ['Mon texte ! Hier encore, je le savais par cœur.', 'Mon texte ! Hier encore, je le savais par tête.', 'Mon texte ! Hier encore, je le savais par bouche.'], why: b('**Par cœur**: every word, without looking.', '**Par cœur** : tout entier, sans regarder.') },
        { them: 'Respire. C’est quoi, ta première phrase ?' },
        { say: ['Attends, je l’ai sur le bout de la langue…', 'Attends, je l’ai sur le bout de l’oreille…', 'Attends, je l’ai sur le bout du nez…'], why: b('The words are almost there: **sur le bout de la langue**.', 'Les mots vont presque sortir : **sur le bout de la langue**.') },
        { them: 'Je t’aide : « Trois et deux font cinq… »' },
        { say: ['Ça y est, ça revient ! Merci pour le coup de main.', 'Ça y est, ça revient ! Merci pour le coup de pied.', 'Ça y est, ça revient ! Merci pour le coup de poing.'], why: b('She helped: **un coup de main**. The other two would hurt.', 'Elle l’a aidé : **un coup de main**. Les deux autres font mal.') },
        { them: 'De rien. Et ce drôle de bruit, c’est ton ventre ?' },
        { say: ['Oui, je n’ai rien mangé : j’ai l’estomac dans les talons.', 'Oui, je n’ai rien mangé : j’ai un poil dans la main.', 'Oui, je n’ai rien mangé : j’ai les pieds dans le plat.'], why: b('He is starving: **l’estomac dans les talons**.', 'Il a très faim : **l’estomac dans les talons**.') },
        { them: 'On mangera après. Et si tu oublies ton texte sur scène ?' },
        { say: ['Je garderai la tête froide, et j’inventerai la suite.', 'Je garderai la tête dure, et j’inventerai la suite.', 'Je garderai la tête vide, et j’inventerai la suite.'], why: b('To stay calm: **garder la tête froide**. Avoir la tête dure is to be stubborn.', 'Rester calme : **garder la tête froide**. Avoir la tête dure, c’est ne pas vouloir écouter.') },
      ],
      learn: b('Your mind goes blank in the middle of a sentence? Say **j’ai un trou de mémoire**, or just **j’ai un trou**. Everybody will understand.', 'Vous ne trouvez plus vos mots ? Dites : **j’ai un trou de mémoire**, ou simplement **j’ai un trou**. Tout le monde comprendra.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'J’ai jeté un coup d’___ à ta lettre : il y a deux petites fautes.', options: ['œil', 'oreille', 'épaule', 'ongle'], point: b('Expressions with coup de', 'Les expressions avec coup de'), why: b('**Jeter un coup d’œil à** something: to look at it quickly.', '**Jeter un coup d’œil à** quelque chose : le regarder rapidement.') },
      { task: 'same', level: 'B1', fr: 'Rodolphe a **mis les pieds dans le plat** : il a parlé de la fête surprise devant sa femme, qui n’était pas au courant.', options: ['fait une gaffe', 'gardé le secret', 'préparé le repas', 'changé de sujet'], point: b('Expressions with pied', 'Les expressions avec pied'), why: b('He said what he should not have said: **une gaffe**.', 'Il a dit ce qu’il ne fallait pas dire : **une gaffe**.') },
      { task: 'situation', level: 'B1', fr: 'Un ami vous pose une devinette. Vous ne trouvez pas et vous voulez la réponse. Vous dites :', options: ['Je donne ma langue au chat.', 'J’ai un chat dans la gorge.', 'Je tiens ma langue.', 'J’ai un cheveu sur la langue.'], point: b('Expressions with langue', 'Les expressions avec langue'), why: b('**Donner sa langue au chat**: to stop guessing. Un chat dans la gorge makes your voice hoarse.', '**Donner sa langue au chat** : ne plus chercher. Avec un chat dans la gorge, on a du mal à parler.') },
      { task: 'gap', level: 'B1', fr: 'Ne lui parle pas ce matin : elle s’est levée du pied ___, tout l’énerve.', options: ['gauche', 'droit', 'nu', 'léger'], point: b('Expressions with pied', 'Les expressions avec pied'), why: b('**Se lever du pied gauche**: to be in a bad mood from the morning.', '**Se lever du pied gauche** : être de mauvaise humeur dès le matin.') },
      { task: 'same', level: 'B1', fr: 'Dès qu’on lui demande de payer, Régine **fait la sourde oreille**.', options: ['fait semblant de ne pas entendre', 'écoute avec attention', 'a de vrais problèmes d’audition', 'se met à parler très fort'], point: b('Expressions with oreille', 'Les expressions avec oreille'), why: b('She hears very well, but she acts as if she did not: **la sourde oreille**.', 'Elle entend très bien, mais elle ne veut pas répondre : **la sourde oreille**.') },
    ],
  },
};

export default drill;

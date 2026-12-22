// C2 grammar, a mistake hunt: past participles, tout, quelque, leur, homophones, compound plurals.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'l-epreuve-du-correcteur',
  memo: {
    title: b('Where professionals look twice', 'Là où les professionnels relisent deux fois'),
    body: b(
      '**Reflexive verbs**: look for the object. Elle s’est **coupée** (herself). Elle s’est **coupé** le doigt (object after the verb). La part qu’elle s’est **coupée** (object before). With a verb that takes à, no agreement: ils se sont **parlé**, plu, menti, succédé. Verbs that are always reflexive agree with the subject: elle s’est **enfuie**.\n\n**Same sound**: **censé** (supposed), sensé (reasonable). **Différend** (quarrel), différent. **Près de** (about to), prêt à (ready). **Quant à** (as for), quand. **Voire** (even), voir. **Davantage** (more), d’avantages. **For** intérieur, fort.\n\n**Possible** after le plus de, le moins de: best without s, though possibles is accepted.',
      '**Verbes pronominaux** : cherchez le complément. Elle s’est **coupée** (elle-même). Elle s’est **coupé** le doigt (complément après). La part qu’elle s’est **coupée** (complément avant). Avec un verbe construit avec à, pas d’accord : ils se sont **parlé**, plu, menti, succédé. Les verbes toujours pronominaux s’accordent avec le sujet : elle s’est **enfuie**.\n\n**Même son** : **censé** (supposé), sensé (raisonnable). **Différend** (désaccord), différent. **Près de** (sur le point de), prêt à (disposé à). **Quant à** (pour ce qui est de), quand. **Voire** (et même), voir. **Davantage** (plus), d’avantages. **For** intérieur, fort.\n\n**Possible** après le plus de, le moins de : plutôt sans s, mais possibles est admis.',
    ),
    table: {
      head: [b('Trap', 'Piège'), b('Rule', 'Règle'), b('Example', 'Exemple')],
      rows: [
        [b('fait + infinitive', 'fait + infinitif'), b('no agreement', 'pas d’accord'), 'les murs qu’il a **fait** peindre'],
        [b('tout + adjective', 'tout + adjectif'), b('agrees only before a feminine starting with a consonant or an h aspiré', 's’accorde seulement devant un féminin à consonne ou h aspiré'), '**toute** fière, **tout** émue'],
        [b('quelque + number', 'quelque + nombre'), b('means about: no s', 'veut dire environ : pas de s'), '**quelque** cent pages'],
        [b('leur + verb', 'leur + verbe'), b('no s', 'pas de s'), 'je **leur** écris'],
        ['vingt, cent', b('an s if multiplied and last', 'un s si multiplié et en dernier'), '**quatre-vingts**, quatre-vingt-dix'],
        [b('colours', 'couleurs'), b('a noun, or two words: no change', 'un nom, ou deux mots : invariable'), 'des yeux **marron**, des murs **vert pâle**'],
      ],
    },
    examples: [
      { fr: 'des **arcs-en-ciel**, des **choux-fleurs**', note: b('Noun + preposition + noun: usually, only the first one takes the plural. Two nouns, or noun + adjective: usually both.', 'Nom + préposition + nom : en général, seul le premier prend le pluriel. Deux noms, ou nom + adjectif : le plus souvent les deux.') },
      { fr: 'Elles se sont **rendu** compte de l’erreur.', note: b('The object, compte, comes after the participle.', 'Le complément, compte, vient après le participe.') },
    ],
  },
  steps: [
    {
      kind: 'odd', prompt: b('Kim Sauvé dreams of correcting books. First test: only one of the four is badly written. Which one?', 'Kim Sauvé rêve de corriger des livres. Premier test : un seul des quatre est mal écrit. Lequel ?'),
      rounds: [
        { words: ['des chef-d’œuvres', 'des arcs-en-ciel', 'des timbres-poste', 'des choux-fleurs'], why: b('The plural goes on chef: des **chefs-d’œuvre**, as in des arcs-en-ciel.', 'C’est chef qui prend le pluriel : des **chefs-d’œuvre**, comme des arcs-en-ciel.') },
        { words: ['des yeux marrons', 'des murs orange', 'des robes bleu clair', 'des rideaux roses'], why: b('Marron is a noun, a chestnut, used as a colour: des yeux **marron**. Rose is an exception: it agrees.', 'Marron est un nom de fruit employé comme couleur : des yeux **marron**. Rose est une exception : il s’accorde.') },
        { words: ['quatre-vingt pages', 'quatre-vingt-deux pages', 'deux cents pages', 'deux cent dix pages'], why: b('Vingt is multiplied and comes last: **quatre-vingts** pages. With another number after it, the s goes: quatre-vingt-deux.', 'Vingt est multiplié et placé en dernier : **quatre-vingts** pages. Suivi d’un autre nombre, il perd son s : quatre-vingt-deux.') },
        { words: ['elle est tout pâle', 'elle est tout émue', 'elle est toute confuse', 'ils sont tout contents'], why: b('Before a feminine adjective starting with a consonant, tout agrees: **toute** pâle. Before émue, which starts with a vowel, it does not. A French ministerial order of 1976 also tolerates toute émue in exams.', 'Devant un adjectif féminin qui commence par une consonne, tout s’accorde : **toute** pâle. Devant émue, qui commence par une voyelle, il ne change pas. Aux examens français, un arrêté de 1976 tolère aussi toute émue.') },
      ],
      learn: b('A colour taken from a thing does not change: des murs **orange**, des yeux **marron**. Main exceptions: **rose**, **mauve**, **pourpre**.', 'Une couleur tirée du nom d’une chose ne change pas : des murs **orange**, des yeux **marron**. Principales exceptions : **rose**, **mauve**, **pourpre**.'),
    },
    {
      kind: 'flash', seconds: 10, prompt: b('Right, or is there a mistake?', 'Juste, ou y a-t-il une faute ?'), choices: [b('Right', 'Juste'), b('A mistake', 'Une faute')],
      items: [
        { fr: 'Les années se sont succédé.', a: 0, why: b('Succéder **à**: no agreement.', 'Succéder **à** : pas d’accord.') },
        { fr: 'Elles se sont rendues compte de leur oubli.', a: 1, why: b('The object, compte, comes after: elles se sont **rendu** compte.', 'Le complément, compte, vient après : elles se sont **rendu** compte.') },
        { fr: 'Ces chaussures, je les ai fait réparer.', a: 0, why: b('**Fait** + infinitive does not change.', '**Fait** + infinitif ne change pas.') },
        { fr: 'Ils ont une heure et demi de retard.', a: 1, why: b('After the noun, demi agrees in gender: une heure et **demie**.', 'Après le nom, demi s’accorde en genre : une heure et **demie**.') },
        { fr: 'Faites le moins d’erreurs possible.', a: 0, why: b('The least that it is possible to make: **possible** stays as it is. The plural, possibles, is accepted too.', 'Le moins qu’il est possible d’en faire : **possible** reste invariable. Le pluriel, possibles, est admis aussi.') },
        { fr: 'Ils se sont regardé sans un mot.', a: 1, why: b('Regarder quelqu’un: se is the direct object, before the verb. Ils se sont **regardés**.', 'Regarder quelqu’un : se est le complément direct, placé avant. Ils se sont **regardés**.') },
        { fr: 'Elle s’est permis une remarque.', a: 0, why: b('Permettre quelque chose **à** quelqu’un, and the object comes after: no agreement.', 'Permettre quelque chose **à** quelqu’un, et le complément vient après : pas d’accord.') },
        { fr: 'Quand à moi, je préfère attendre.', a: 1, why: b('As for me: **quant** à moi, with a t.', 'Pour ce qui est de moi : **quant** à moi, avec un t.') },
        { fr: 'Quelque deux cents lecteurs ont écrit.', a: 0, why: b('**Quelque** means about here: no s.', '**Quelque** veut dire ici environ : pas de s.') },
        { fr: 'Je leurs ai répondu hier soir.', a: 1, why: b('Before a verb, **leur** never takes an s.', 'Devant un verbe, **leur** ne prend jamais de s.') },
        { fr: 'Elle est repartie toute fière.', a: 0 },
        { fr: 'Il nous en reste quatre-vingts.', a: 0 },
      ],
      learn: b('Say the verb with à. Parler **à**, plaire **à**, mentir **à**, succéder **à**: the participle never agrees. Elles se sont **parlé**.', 'Dites le verbe avec à. Parler **à**, plaire **à**, mentir **à**, succéder **à** : le participe ne s’accorde jamais. Elles se sont **parlé**.'),
    },
    {
      kind: 'hunt', look: 'page', title: b('Memoirs of Lazare Kingsley, trumpeter', 'Mémoires de Lazare Kingsley, trompettiste'), prompt: b('Here are the proofs of chapter one. Kim must find nine mistakes. So must you.', 'Voici les épreuves du premier chapitre. Kim doit y trouver neuf fautes. Vous aussi.'),
      text: 'Je suis né à La Nouvelle-Orléans, un soir d’orage, il y a [[quatre-vingt]] ans. Ma mère et ma tante, brouillées depuis des années, s’étaient [[parlées]] le matin même pour choisir mon prénom, puis s’étaient fâchées de nouveau.\n\nMon oncle m’a offert deux vieilles trompettes qu’il avait [[faites]] réparer, et un disque : l’un des [[chefs-d’œuvres]] de Louis Armstrong. Ma sœur Léontine, [[tout]] contente, a commencé le piano. Quand nos cousins jouaient trop fort, les voisins [[leurs]] apportaient des beignets : on ne joue pas de la trompette la bouche pleine.\n\nÀ quinze ans, j’ai donné mon premier concert devant [[quelques]] trois cents personnes. Ma trompette, [[sensée]] briller sous les projecteurs, sentait l’oignon. Je dirai pourquoi plus tard. Le public a beaucoup ri. Moi, j’ai ri [[d’avantage]].',
      errors: [
        { o: ['quatre-vingts', 'quatres-vingts', 'quatres-vingt'], why: b('Vingt is multiplied by four and no number follows: **quatre-vingts** ans.', 'Vingt est multiplié par quatre et aucun nombre ne suit : **quatre-vingts** ans.') },
        { o: ['parlé', 'parlés', 'parler'], why: b('Parler **à** quelqu’un: elles s’étaient **parlé**. But se fâcher agrees: elles s’étaient fâchées.', 'Parler **à** quelqu’un : elles s’étaient **parlé**. Mais se fâcher s’accorde : elles s’étaient fâchées.') },
        { o: ['fait', 'faits', 'faite'], why: b('**Fait** + infinitive does not change: qu’il avait **fait** réparer.', '**Fait** + infinitif ne change pas : qu’il avait **fait** réparer.') },
        { o: ['chefs-d’œuvre', 'chef-d’œuvres', 'chef-d’œuvre'], why: b('Only chef takes the plural: des **chefs-d’œuvre**.', 'Seul chef prend le pluriel : des **chefs-d’œuvre**.') },
        { o: ['toute', 'toutes', 'tous'], why: b('Contente is feminine and starts with a consonant: **toute** contente.', 'Contente est au féminin et commence par une consonne : **toute** contente.') },
        { o: ['leur', 'les', 'eux'], why: b('Apporter quelque chose **à** nos cousins: **leur** before a verb, with no s.', 'Apporter quelque chose **à** nos cousins : **leur** devant un verbe, sans s.') },
        { o: ['quelque', 'quelles que', 'quel que'], why: b('Before a number, **quelque** means about and takes no s.', 'Devant un nombre, **quelque** veut dire environ et ne prend pas de s.') },
        { o: ['censée', 'censé', 'sensé'], why: b('**Censée** briller: supposed to shine. Sensé comes from sens and means reasonable.', '**Censée** briller : qui devait briller. Sensé vient de sens et veut dire raisonnable.') },
        { o: ['davantage', 'd’avantages', 'avantage'], why: b('More: **davantage**, in one word. Un avantage is something else, a benefit.', 'Au sens de plus : **davantage**, en un mot. Un avantage est autre chose, un atout.') },
      ],
      learn: b('**Fait** + infinitive never agrees: les vestes qu’il a **fait** nettoyer. Without an infinitive, it does: les vestes qu’il a **faites**.', '**Fait** + infinitif ne s’accorde jamais : les vestes qu’il a **fait** nettoyer. Sans infinitif, il s’accorde : les vestes qu’il a **faites**.'),
    },
    {
      kind: 'table', prompt: b('Second test: write the participle, and agree it only if you must.', 'Deuxième test : écrivez le participe, et accordez-le seulement s’il le faut.'),
      cols: [b('Verb', 'Verbe'), b('Sentence', 'Phrase'), b('Participle', 'Participe')],
      rows: [
        ['plaire', 'Ils se sont … dès le premier jour.', { a: ['plu'] }],
        ['couper', 'Elle s’est … le doigt.', { a: ['coupé'] }],
        ['acheter', 'La guitare qu’il s’est …', { a: ['achetée'] }],
        ['s’évanouir', 'La chanteuse s’est …', { a: ['évanouie'] }],
        ['envoyer', 'Les lettres qu’elles se sont …', { a: ['envoyées'] }],
        ['falloir', 'Les efforts qu’il a …', { a: ['fallu'] }],
        ['faire', 'Les vestes qu’il s’est … coudre', { a: ['fait'] }],
        ['nuire', 'Les deux frères se sont …', { a: ['nui'] }],
      ],
      why: b('Object before the verb: agree with it (la guitare, les lettres). Object after, or a verb with à: no agreement. S’évanouir is always reflexive: agree with the subject. Fallu, and fait + infinitive, never change.', 'Complément avant le verbe : accord avec lui (la guitare, les lettres). Complément après, ou verbe construit avec à : pas d’accord. S’évanouir est toujours pronominal : accord avec le sujet. Fallu, et fait + infinitif, ne changent jamais.'),
      learn: b('**Elle s’est coupée**: she cut herself. **Elle s’est coupé le doigt**: the object, le doigt, comes after, so no agreement.', '**Elle s’est coupée** : elle-même. **Elle s’est coupé le doigt** : le complément, le doigt, vient après, donc pas d’accord.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Sabine Koffi, the head proofreader, writes to Kim. Same sound, other word: three are not needed.', 'Sabine Koffi, responsable de la correction, écrit à Kim. Même son, autre mot : trois sont en trop.'),
      text: 'Objet : votre essai\n\nBonjour Kim,\n\nVos corrections sont utiles, ___ indispensables. Nul n’est ___ connaître toutes les règles par cœur, mais vous n’en êtes pas loin.\n\nLe chapitre un est terminé. Le chapitre deux, ___ à lui, vous attend.\n\nMéfiez-vous de l’auteur : nous avons depuis six mois un ___ au sujet d’une virgule, et il n’est pas ___ de céder. En mon ___ intérieur, je sais qu’il a raison. Ne le lui dites pas.\n\nSabine Koffi',
      bank: ['sensé', 'différent', 'prêt'],
      gaps: [
        { a: 'voire', why: b('**Voire** means and even: it goes one step further than utiles.', '**Voire** veut dire et même : on monte d’un degré par rapport à utiles.') },
        { a: 'censé', why: b('**Être censé** + infinitive: to be supposed to. Sensé means reasonable.', '**Être censé** + infinitif : être supposé faire quelque chose. Sensé veut dire raisonnable.') },
        { a: 'quant', why: b('**Quant à** lui: as for this one. Always followed by à, au or aux.', '**Quant à** lui : pour ce qui le concerne. Toujours suivi de à, au ou aux.') },
        { a: 'différend', why: b('**Un différend**, a noun with a d: a disagreement. Différent is an adjective.', '**Un différend**, nom avec un d : un désaccord. Différent est un adjectif.') },
        { a: 'près', why: b('**Près de** + infinitive: about to. **Prêt** is followed by à.', '**Près de** + infinitif : sur le point de. **Prêt** est suivi de à.') },
        { a: 'for', why: b('**En mon for intérieur**: deep down. This for comes from the Latin forum, the place of justice: here, the court of one’s conscience.', '**En mon for intérieur** : au fond de moi. Ce for vient du latin forum, le lieu où l’on jugeait : ici, le tribunal de la conscience.') },
      ],
      learn: b('**Près de** céder: about to give in. **Prêt à** céder: willing to give in. The preposition tells you how to spell the word.', '**Près de** céder : sur le point de céder. **Prêt à** céder : disposé à céder. La préposition vous donne l’orthographe.'),
    },
    {
      kind: 'rewrite', prompt: b('Third test: write it again with the start shown. What changes, and what does not?', 'Troisième test : réécrivez avec le début proposé. Qu’est-ce qui change, et qu’est-ce qui ne change pas ?'),
      rounds: [
        { from: 'Il est tout surpris.', start: 'Elle est', answers: ['toute surprise'], why: b('Surprise starts with a consonant: **toute** surprise.', 'Surprise commence par une consonne : **toute** surprise.') },
        { from: 'J’ai acheté une veste vert foncé.', start: 'J’ai acheté deux vestes', answers: ['vert foncé'], why: b('A colour in two words does not change: deux vestes **vert foncé**.', 'Une couleur en deux mots ne change pas : deux vestes **vert foncé**.') },
        { from: 'Elle s’est lavé les mains.', start: 'Les mains qu’elle', answers: ['s’est lavées'], why: b('The object, les mains, now comes before the verb: **lavées**.', 'Le complément, les mains, est maintenant placé avant le verbe : **lavées**.') },
        { from: 'Il a signé un procès-verbal.', start: 'Il a signé des', answers: ['procès-verbaux'], why: b('Noun + adjective: both take the plural. Procès already ends in s, and verbal becomes **verbaux**.', 'Nom + adjectif : les deux prennent le pluriel. Procès finit déjà par s, et verbal devient **verbaux**.') },
      ],
      learn: b('Noun + adjective: usually two plurals, des **procès-verbaux**. With a preposition in the middle, only one: des **arcs-en-ciel**.', 'Nom + adjectif : le plus souvent deux pluriels, des **procès-verbaux**. Avec une préposition au milieu, un seul : des **arcs-en-ciel**.'),
    },
    {
      kind: 'talk', who: 'Sabine Koffi', prompt: b('Sabine writes to Kim on the office chat. Choose the reply with no mistake.', 'Sabine écrit à Kim dans la messagerie du bureau. Choisissez la réponse sans faute.'),
      scene: b('The test is not over: Sabine reads your messages with a pencil in her hand.', 'L’essai continue : Sabine lit vos messages un crayon à la main.'),
      turns: [
        { them: 'Alors, les neuf fautes du premier chapitre ?' },
        { say: ['Je les ai toutes trouvées et je les ai fait disparaître.', 'Je les ai toutes trouvées et je les ai faites disparaître.', 'Je les ai tout trouvées et je les ai fait disparaître.'], why: b('**Toutes**: every one of the mistakes. **Fait** + infinitive does not change: je les ai **fait** disparaître.', '**Toutes** : les fautes sans exception. **Fait** + infinitif ne change pas : je les ai **fait** disparaître.') },
        { them: 'Et la mère et la tante de Lazare, comment finit leur histoire ?' },
        { say: ['Elles se sont menti, puis elles se sont réconciliées.', 'Elles se sont menties, puis elles se sont réconciliées.', 'Elles se sont menti, puis elles se sont réconcilié.'], why: b('Mentir **à** quelqu’un: no agreement. Réconcilier quelqu’un: agreement, **réconciliées**.', 'Mentir **à** quelqu’un : pas d’accord. Réconcilier quelqu’un : accord, **réconciliées**.') },
        { them: 'Combien de pages vous reste-t-il ?' },
        { say: ['Quelque quatre-vingts pages.', 'Quelques quatre-vingts pages.', 'Quelque quatre-vingt pages.'], why: b('**Quelque** means about, with no s. **Vingt** is multiplied and comes last, with an s.', '**Quelque** veut dire environ, sans s. **Vingt** est multiplié et placé en dernier, avec un s.') },
        { them: 'Vous aurez fini demain ?' },
        { say: ['Oui, avant midi : je me le suis promis.', 'Oui, avant midi : je me le suis promit.', 'Oui, avant midi : je me le suis promise.'], why: b('Promettre quelque chose **à** quelqu’un. The object is le, masculine singular: **promis**, with the s of promise.', 'Promettre quelque chose **à** quelqu’un. Le complément est le, masculin singulier : **promis**, avec le s de promise.') },
        { them: 'Le poste est à vous. Une remarque ?' },
        { say: ['Votre annonce contenait une faute : je ne vous en ai pas tenu rigueur.', 'Votre annonce contenait une faute : je ne vous en ai pas tenue rigueur.', 'Votre annonce contenait une faute : je ne vous en ai pas tenus rigueur.'], why: b('**Tenir rigueur** à quelqu’un: the object, rigueur, comes after the participle, so no agreement.', '**Tenir rigueur** à quelqu’un : le complément, rigueur, vient après le participe, donc pas d’accord.') },
      ],
      learn: b('**Tenir rigueur à quelqu’un de quelque chose**: to hold it against them. Most often in the negative: Je ne vous en **tiens** pas rigueur.', '**Tenir rigueur à quelqu’un de quelque chose** : lui en vouloir. Souvent à la forme négative : Je ne vous en **tiens** pas rigueur.'),
    },
    {
      kind: 'hunt', look: 'page', title: b('Back cover: last check before printing', 'Quatrième de couverture : dernière lecture avant l’impression'), prompt: b('The book goes to the printer in ten minutes. Six mistakes are left.', 'Le livre part à l’imprimerie dans dix minutes. Il reste six fautes.'),
      text: 'Trompettiste, conteur et gourmand, Lazare Kingsley se raconte enfin.\n\nLes pays qu’il a [[traversé]], les orchestres qu’il a fondés, les deux chanteuses qui se sont [[disputées]] sa trompette : tout y est, même les recettes.\n\n[[Près]] à tout pour un bon solo, il a joué sous la pluie, sur les toits et, un soir, dans une banque, entre deux [[coffre-forts]]. Ses vestes [[vertes]] bouteille ont fait le tour du monde.\n\nLa préface est signée par sa sœur Léontine, qui l’a toujours [[connue]] en retard.\n\nUne seule question reste sans réponse : pourquoi sa trompette sentait-elle l’oignon ?',
      errors: [
        { o: ['traversés', 'traversées', 'traverser'], why: b('Que stands for les pays, masculine plural, before avoir: **traversés**.', 'Que représente les pays, masculin pluriel, placé avant avoir : **traversés**.') },
        { o: ['disputé', 'disputés', 'disputer'], why: b('What did they fight over? Sa trompette. This object comes after: no agreement. Without that object, you write elles se sont disputées.', 'Elles se sont disputé quoi ? Sa trompette. Ce complément vient après : pas d’accord. Sans lui, on écrit : elles se sont disputées.') },
        { o: ['Prêt', 'Prés', 'Prêts'], why: b('**Prêt à** tout: ready for anything. Près is followed by de.', '**Prêt à** tout : disposé à tout. Près est suivi de de.') },
        { o: ['coffres-forts', 'coffres-fort', 'coffre-fort'], why: b('Noun + adjective: both take the plural, des **coffres-forts**.', 'Nom + adjectif : les deux prennent le pluriel, des **coffres-forts**.') },
        { o: ['vert', 'verte', 'verts'], why: b('A colour in two words does not change: des vestes **vert bouteille**.', 'Une couleur en deux mots ne change pas : des vestes **vert bouteille**.') },
        { o: ['connu', 'connut', 'connus'], why: b('**L’** stands for Lazare, a man: qui l’a toujours **connu**.', '**L’** représente Lazare, un homme : qui l’a toujours **connu**.') },
      ],
      learn: b('A proofreader’s trick: read once for the verbs, once for the agreements, once for the sense. One reading for everything lets mistakes through.', 'Une astuce de métier : une lecture pour les verbes, une pour les accords, une pour le sens. Une seule lecture pour tout laisse passer des fautes.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'error', level: 'C2', fr: '[[Les deux candidates]] [[se sont souries]] [[avant d’entrer]] [[dans la salle]].', answer: 1, fix: 'se sont souri', point: b('Participles of reflexive verbs', 'Le participe des verbes pronominaux'), why: b('Sourire **à** quelqu’un: the participle never agrees, elles se sont **souri**.', 'Sourire **à** quelqu’un : le participe ne s’accorde jamais, elles se sont **souri**.') },
      { task: 'gap', level: 'C2', fr: 'Elle était ___ honteuse de sa réaction.', options: ['toute', 'tout', 'toutes', 'tous'], point: b('Tout before an adjective', 'Tout devant un adjectif'), why: b('Honteuse starts with an **h aspiré**, treated as a consonant: **toute** honteuse.', 'Honteuse commence par un **h aspiré**, qui compte comme une consonne : **toute** honteuse.') },
      { task: 'gap', level: 'C2', fr: 'Les trois heures qu’il a ___ attendre m’ont paru un siècle.', options: ['fallu', 'fallues', 'fallue', 'fallus'], point: b('Participles that never change', 'Les participes invariables'), why: b('**Il a fallu** is impersonal: its participle never agrees.', '**Il a fallu** est impersonnel : son participe ne s’accorde jamais.') },
      { task: 'error', level: 'C2', fr: '[[Deux rouge-gorges]] [[se sont posés]] [[sur le rebord]] [[de la fenêtre]].', answer: 0, fix: 'Deux rouges-gorges', point: b('Plural of compound nouns', 'Le pluriel des noms composés'), why: b('Adjective + noun: both take the plural, des **rouges-gorges**.', 'Adjectif + nom : les deux prennent le pluriel, des **rouges-gorges**.') },
      { task: 'gap', level: 'C2', fr: 'Il a payé ce vieux dictionnaire ___ euros.', options: ['quatre cents', 'quatre cent', 'quatres cents', 'quatres cent'], point: b('Vingt and cent', 'Vingt et cent'), why: b('Cent is multiplied by four and no number follows: quatre **cents**. Quatre itself never takes an s.', 'Cent est multiplié par quatre et aucun nombre ne suit : quatre **cents**. Quatre, lui, ne prend jamais de s.') },
      { task: 'same', level: 'C2', fr: 'Cet accord met fin à un vieux **différend** entre les deux communes.', options: ['désaccord', 'contraste', 'écart', 'projet'], point: b('Words with the same sound', 'Les homophones'), why: b('**Un différend**, with a d, is a quarrel. Différent, with a t, is an adjective.', '**Un différend**, avec un d, est un désaccord. Différent, avec un t, est un adjectif.') },
    ],
  },
};

export default drill;

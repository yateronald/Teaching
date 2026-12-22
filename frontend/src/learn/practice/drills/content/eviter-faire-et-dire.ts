// B2 vocabulary, a workshop: precise verbs instead of faire, dire, avoir, mettre, il y a.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'eviter-faire-et-dire',
  memo: {
    title: b('One precise verb is worth three words', 'Un verbe précis vaut trois mots'),
    body: b(
      '**Faire, dire, avoir, mettre, il y a** are correct and useful. But when you write, a precise verb says more.\n\n**To replace faire, look at the noun**: it calls its own verb. Une erreur calls **commettre**, un effort calls **fournir**, un discours calls **prononcer**.\n\n**To replace dire, look at the intention**: affirmer (to be sure), avouer (to admit), nier (to say it is false), préciser (to add a detail), prétendre (to claim, perhaps wrongly).\n\n**Keep faire** in set phrases: faire la queue, faire attention, faire peur, faire un compliment.',
      '**Faire, dire, avoir, mettre, il y a** sont corrects et bien utiles. Mais à l’écrit, un verbe précis en dit davantage.\n\n**Pour remplacer faire, regardez le nom** : il appelle son verbe. Une erreur appelle **commettre**, un effort appelle **fournir**, un discours appelle **prononcer**.\n\n**Pour remplacer dire, regardez l’intention** : affirmer (être sûr), avouer (reconnaître sa faute), nier (dire que c’est faux), préciser (ajouter un détail), prétendre (affirmer, peut-être à tort).\n\n**Gardez faire** dans les expressions figées : faire la queue, faire attention, faire peur, faire un compliment.',
    ),
    table: {
      head: [b('Instead of', 'Au lieu de'), b('Write', 'Écrivez')],
      rows: [
        ['faire', '**mener** une enquête, **exercer** un métier, **effectuer** un trajet'],
        ['dire', '**annoncer** une nouvelle, **révéler** un secret'],
        ['avoir', '**éprouver** de la joie, **occuper** un poste'],
        ['mettre', '**consacrer** du temps à un projet'],
        ['il y a', 'un silence **règne**, le tiroir **contient** des lettres'],
      ],
    },
    examples: [
      { fr: 'Il dit que ce n’est pas vrai. → Il **nie**.', note: b('One verb does the work of a whole sentence.', 'Un seul verbe remplace toute une phrase.') },
      { fr: 'Elle **prétend** qu’elle était absente.', note: b('She claims it, and the writer has doubts.', 'Elle le dit, mais celui qui écrit en doute.') },
      { fr: 'Nous **avons fait** la queue une heure.', note: b('A set phrase: faire stays.', 'Une expression figée : faire reste.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Honorine starts work at a newspaper in Kinshasa. The editor has put a money box on the table: each « faire » or « dire » costs 500 francs. Help her save: give each noun its exact verb.', 'Honorine débute dans un journal de Kinshasa. Le rédacteur en chef a posé une tirelire sur la table : chaque « faire » ou « dire » coûte 500 francs. Aidez-la à économiser : donnez à chaque nom son verbe exact.'),
      pairs: [
        ['commettre', 'un délit'],
        ['rédiger', 'une lettre'],
        ['mener', 'une campagne'],
        ['exercer', 'un métier'],
        ['passer', 'une commande'],
        ['contracter', 'une dette'],
        ['pousser', 'un cri'],
      ],
      learn: b('**Commettre** announces something bad: une erreur, une faute, un délit, une imprudence. For un exploit, the verb is **accomplir**.', '**Commettre** annonce quelque chose de mauvais : une erreur, une faute, un délit, une imprudence. Un exploit, lui, on l’**accomplit**.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('Her first article, without a single « faire », « dire », « avoir » or « il y a ». Choose the right verbs.', 'Son premier article, sans un seul « faire », « dire », « avoir » ni « il y a ». Choisissez les bons verbes.'),
      text: 'Fortes pluies sur Kinshasa\n\nL’orage de mardi a ___ d’importants dégâts dans la commune de Limete. Les pompiers ont ___ plus de vingt interventions en une seule nuit.\n\nUn chauffeur de bus ___ avoir vu l’eau monter d’un mètre en dix minutes. Aucune victime n’est à déplorer, ___ la police.\n\nHier matin, un silence étrange ___ dans les rues. Les habitants ___ une grande inquiétude : de nouvelles pluies sont attendues vendredi.',
      gaps: [
        { a: 'causé', o: ['causé', 'accompli', 'exercé'], why: b('**Causer** or provoquer des dégâts: said of a storm or a fire. Accomplir goes with un devoir or un exploit.', 'Un orage **cause** ou provoque des dégâts. On accomplit un devoir ou un exploit.') },
        { a: 'effectué', o: ['effectué', 'confectionné', 'commis'], why: b('**Effectuer** une intervention, un trajet, un virement. Confectionner is for a cake or a dress.', '**Effectuer** une intervention, un trajet, un virement. On confectionne un gâteau ou une robe.') },
        { a: 'affirme', o: ['affirme', 'accuse', 'renseigne'], why: b('**Affirmer** + infinitive: il affirme avoir vu. He says it and he is sure.', '**Affirmer** + infinitif : il affirme avoir vu. Il le dit, et il en est sûr.') },
        { a: 'précise', o: ['précise', 'parle', 's’exprime'], why: b('**Préciser**: to add an exact detail. Parler and s’exprimer cannot report the words.', '**Préciser** : ajouter un détail exact. Parler et s’exprimer ne servent pas à rapporter des paroles.') },
        { a: 'régnait', o: ['régnait', 'commandait', 'dirigeait'], why: b('**Un silence règne**, like a king: more vivid than « il y avait un silence ».', '**Un silence règne**, comme un roi : c’est plus vivant que « il y avait un silence ».') },
        { a: 'éprouvent', o: ['éprouvent', 'prouvent', 'approuvent'], why: b('**Éprouver** une émotion: to feel it. Prouver is to prove, approuver to agree.', '**Éprouver** une émotion : la ressentir. Prouver, c’est démontrer ; approuver, c’est être d’accord.') },
      ],
      learn: b('Instead of il y a, let the thing act: un silence **règne**, une odeur **flotte**, un doute **subsiste**, une rumeur **circule**.', 'Au lieu de il y a, donnez une action à la chose : un silence **règne**, une odeur **flotte**, un doute **subsiste**, une rumeur **circule**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Somebody took money from the box! Constant, the editor, questions the team. Which verb would you write instead of « dire »?', 'Quelqu’un a pris de l’argent dans la tirelire ! Constant, le rédacteur en chef, interroge l’équipe. Quel verbe écririez-vous à la place de « dire » ?'),
      choices: [b('avouer', 'avouer'), b('nier', 'nier'), b('promettre', 'promettre')],
      items: [
        { fr: '« Je n’ai jamais touché à cette tirelire. »', a: 1, why: b('**Nier**: to say that something is not true.', '**Nier** : dire qu’une chose n’est pas vraie.') },
        { fr: '« Demain, tout le monde sera à l’heure, parole d’honneur. »', a: 2 },
        { fr: '« Bon, d’accord, j’ai dormi pendant la réunion. »', a: 0, why: b('**Avouer**: to admit one’s own fault.', '**Avouer** : reconnaître sa propre faute.') },
        { fr: '« C’est vrai, j’ai pris un billet pour acheter du pain. »', a: 0 },
        { fr: '« Je vous rendrai l’argent vendredi, sans faute. »', a: 2, why: b('**Sans faute** means for certain here: a promise.', '**Sans faute** veut dire ici à coup sûr : c’est une promesse.') },
        { fr: '« Moi, en retard ce matin ? Absolument pas. »', a: 1 },
        { fr: '« Je le reconnais : je n’avais rien vérifié. »', a: 0, why: b('**Reconnaître** une erreur is close to avouer.', '**Reconnaître** une erreur est proche d’avouer.') },
        { fr: '« Non, ce message ne vient pas de moi. »', a: 1 },
        { fr: '« Cette fois, vous aurez l’article avant midi. »', a: 2 },
        { fr: '« Oui, c’est moi qui ai effacé le fichier, hélas. »', a: 0 },
      ],
      learn: b('**Nier** already contains the no: « Il nie **avoir pris** l’argent », without « ne… pas ». Add it, and he confesses!', '**Nier** contient déjà la négation : « Il nie **avoir pris** l’argent », sans « ne… pas ». Sinon, la phrase dit le contraire !'),
    },
    {
      kind: 'table', prompt: b('A headline prefers a noun: « Le ministre déclare » becomes « La déclaration du ministre ». Write the noun of each verb.', 'Un titre préfère le nom : « Le ministre déclare » devient « La déclaration du ministre ». Écrivez le nom de chaque verbe.'),
      cols: [b('Instead of dire', 'Au lieu de dire'), b('The noun', 'Le nom')],
      rows: [
        ['déclarer', 'une déclaration'],
        ['affirmer', { a: ['une affirmation', 'affirmation', 'l’affirmation'] }],
        ['promettre', { a: ['une promesse', 'promesse', 'la promesse'] }],
        ['révéler', { a: ['une révélation', 'révélation', 'la révélation'] }],
        ['préciser', { a: ['une précision', 'précision', 'la précision'] }],
        ['conseiller', { a: ['un conseil', 'conseil', 'le conseil'] }],
        ['démentir', { a: ['un démenti', 'démenti', 'le démenti'] }],
      ],
      why: b('Most of them end in **-tion** or **-sion** and are feminine. The short ones must be learned: une promesse, un conseil, un démenti.', 'La plupart finissent en **-tion** ou **-sion** et sont féminins. Les plus courts s’apprennent par cœur : une promesse, un conseil, un démenti.'),
      learn: b('**Avouer** gives **un aveu**, plural **des aveux**: « passer aux aveux » means to confess at last, usually to the police.', '**Avouer** donne **un aveu**, au pluriel **des aveux** : « passer aux aveux », c’est finir par reconnaître sa faute, le plus souvent devant la police.'),
    },
    {
      kind: 'odd', prompt: b('Constant tests Honorine on the verbs that replace « dire ». Three go together. Which one does not?', 'Constant interroge Honorine sur les verbes qui remplacent « dire ». Trois vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['interroger', 'répondre', 'répliquer', 'rétorquer'], why: b('**Interroger** is to ask. The other three give an answer.', '**Interroger**, c’est poser des questions. Les trois autres donnent une réponse.') },
        { words: ['taire', 'révéler', 'dévoiler', 'divulguer'], why: b('**Taire** un secret is to keep it. The other three make it known.', '**Taire** un secret, c’est le garder. Les trois autres le font connaître.') },
        { words: ['chuchoter', 'crier', 'hurler', 'vociférer'], why: b('**Chuchoter** is to whisper. The other three are loud.', '**Chuchoter**, c’est parler tout bas. Les trois autres se disent d’une voix forte.') },
        { words: ['prétendre', 'démontrer', 'prouver', 'établir'], why: b('**Prétendre** is to claim without proof. The other three bring the proof.', '**Prétendre**, c’est affirmer sans preuve. Les trois autres apportent la preuve.') },
      ],
      learn: b('**Prétendre** means to claim: il prétend être malade. To pretend is **faire semblant**: il fait semblant d’être malade.', '**Prétendre** être malade, c’est l’affirmer, à tort ou à raison. **Faire semblant** d’être malade, c’est jouer la comédie.'),
    },
    {
      kind: 'rewrite', prompt: b('Honorine has no more money for the box. Replace the words in bold with the exact verb. Its first letters are given.', 'Honorine n’a plus d’argent pour la tirelire. Remplacez les mots en gras par le verbe exact. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Le ministre **a fait** un long discours. (pron…)', start: 'Le ministre a', answers: ['prononcé un long discours'], why: b('**Prononcer** un discours, une phrase, un mot.', '**Prononcer** un discours, une phrase, un mot.') },
        { from: 'Les joueuses **ont fait** un gros effort. (four…)', start: 'Les joueuses ont', answers: ['fourni un gros effort'], why: b('**Fournir** un effort, une aide, une preuve.', '**Fournir** un effort, une aide, une preuve.') },
        { from: 'Elle **a dit** un secret à son frère. (conf…)', start: 'Elle a', answers: ['confié un secret à son frère'], why: b('**Confier**: to tell something private to a person you trust.', '**Confier** : dire une chose intime à une personne de confiance.') },
        { from: 'Elle **met** deux heures par jour dans ce projet. (cons…)', start: 'Elle', answers: ['consacre deux heures par jour à ce projet', 'consacre à ce projet deux heures par jour'], why: b('**Consacrer** du temps **à** un projet: dans becomes à.', '**Consacrer** du temps **à** un projet : dans devient à.') },
        { from: 'Cette tour **fait** 90 mètres de haut. (mes…)', start: 'Cette tour', answers: ['mesure 90 mètres de haut', 'mesure quatre-vingt-dix mètres de haut', 'mesure 90 m de haut'], why: b('**Mesurer** gives a size, **peser** a weight, **coûter** a price.', '**Mesurer** donne la taille, **peser** le poids, **coûter** le prix.') },
      ],
      learn: b('Avoir hides exact verbs too: avoir un diplôme (**obtenir**), avoir un prix (**remporter**), avoir une maison (**posséder**). But avoir faim stays as it is.', '**Avoir** aussi cache des verbes exacts : avoir un diplôme (**obtenir**), avoir un prix (**remporter**), avoir une maison (**posséder**). Mais avoir faim ne change pas.'),
    },
    {
      kind: 'talk', who: 'Constant', prompt: b('Honorine shows her work to the editor. Answer for her: every verb counts.', 'Honorine présente son travail au rédacteur en chef. Répondez à sa place : chaque verbe compte.'),
      scene: b('She is writing about prices at the market. The money box is still on the table.', 'Elle prépare un article sur les prix du marché. La tirelire est toujours sur la table.'),
      turns: [
        { them: 'Alors, où en est l’article sur le marché ?' },
        { say: ['J’ai mené mon enquête, il me reste à rédiger la fin.', 'J’ai commis mon enquête, il me reste à rédiger la fin.', 'J’ai mené mon enquête, il me reste à prononcer la fin.'], why: b('The verbs are **mener** une enquête and **rédiger** un texte. Prononcer is for what is said aloud.', 'On **mène** une enquête et on **rédige** un texte. On prononce ce qui est dit à voix haute.') },
        { them: 'Et ce vendeur, qu’a-t-il répondu à tes questions ?' },
        { say: ['Il nie avoir augmenté ses prix.', 'Il refuse avoir augmenté ses prix.', 'Il renonce avoir augmenté ses prix.'], why: b('**Nier** + infinitive: to say it is false. Refuser **de** and renoncer **à** are about what one will not do.', '**Nier** + infinitif : dire que c’est faux. On refuse **de** faire une chose, on renonce **à** la faire.') },
        { them: 'As-tu des chiffres, au moins ?' },
        { say: ['Oui, j’ai dressé la liste des prix de dix vendeurs.', 'Oui, j’ai levé la liste des prix de dix vendeurs.', 'Oui, j’ai tendu la liste des prix de dix vendeurs.'], why: b('**Dresser** une liste, un bilan, un tableau: to draw it up.', '**Dresser** une liste, un bilan, un tableau : l’établir avec méthode.') },
        { them: 'Bravo ! Fais vite la fin et fais-moi voir le titre.' },
        { say: ['Deux « faire » en une phrase : vous devez verser mille francs !', 'Deux « faire » en une phrase : vous devez renverser mille francs !', 'Deux « faire » en une phrase : vous devez déverser mille francs !'], why: b('**Verser** une somme: to pay it. Renverser is to knock over, déverser to pour out.', '**Verser** une somme : la payer. On renverse un verre ; un camion déverse du sable.') },
      ],
      learn: b('**Refuser de** + verb: to say no to a request. **Nier** + past infinitive: to say that you did not do it. « Il **nie** avoir menti. »', '**Refuser de** partir, c’est dire non à une demande. **Nier** être parti, c’est dire que le fait est faux. Deux façons de dire non.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Two months later, the editor writes to the team, and he has a confession to make. Put each word in its place. Two are not needed.', 'Deux mois plus tard, le rédacteur en chef écrit à l’équipe, et il a quelque chose à se faire pardonner. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Chers collègues,\n\nJe dois ___ ma faute : en deux mois, j’ai versé plus d’argent dans la tirelire que vous tous réunis.\n\nHonorine, elle, n’a ___ que deux petites erreurs. Elle a ___ des liens solides avec les vendeurs du marché, et j’ai ___ une vraie fierté en lisant son enquête.\n\nJ’ai donc le plaisir de vous ___ qu’elle ___ le poste de reporter dès lundi.\n\nEnfin, la tirelire ___ de quoi payer un bon repas : je vous attends tous ce soir !\n\nConstant',
      bank: ['prononcé', 'jouera'],
      gaps: [
        { a: 'avouer', why: b('**Avouer** sa faute: to admit it.', '**Avouer** sa faute : la reconnaître.') },
        { a: 'commis', why: b('**Commettre** une erreur: more careful than « faire une erreur ».', '**Commettre** une erreur : plus soigné que « faire une erreur ».') },
        { a: 'tissé', why: b('**Tisser des liens**, like threads: to build a relationship.', '**Tisser des liens**, comme des fils : créer une relation.') },
        { a: 'éprouvé', why: b('**Éprouver** de la fierté, de la joie, de la peur.', '**Éprouver** de la fierté, de la joie, de la peur.') },
        { a: 'annoncer', why: b('**Annoncer** une nouvelle: j’ai le plaisir de vous annoncer que…', '**Annoncer** une nouvelle : j’ai le plaisir de vous annoncer que…') },
        { a: 'occupera', why: b('**Occuper** un poste. Jouer goes with un rôle, not with un poste.', 'On **occupe** un poste. On joue un rôle, mais pas un poste.') },
        { a: 'contient', why: b('The box **contient** de l’argent: better than « il y a de l’argent dans la tirelire ».', 'La tirelire **contient** de l’argent : c’est mieux que « il y a de l’argent dans la tirelire ».') },
      ],
      learn: b('Three nouns, three verbs: **occuper** un poste, **exercer** une fonction, **jouer** un rôle. In a CV, they replace « avoir » and « faire ».', 'Trois noms, trois verbes : **occuper** un poste, **exercer** une fonction, **jouer** un rôle. Dans un CV, ils remplacent « avoir » et « faire ».'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'En téléphonant au volant, ce conducteur a ___ une infraction.', options: ['commis', 'effectué', 'pratiqué', 'fourni'], point: b('Exact verbs instead of faire', 'Des verbes exacts à la place de faire'), why: b('**Commettre** une infraction, un délit, une faute.', '**Commettre** une infraction, un délit, une faute.') },
      { task: 'same', level: 'B2', fr: 'La chanteuse **dément** les rumeurs de mariage.', options: ['nie', 'confirme', 'répand', 'redoute'], point: b('Exact verbs instead of dire', 'Des verbes exacts à la place de dire'), why: b('**Démentir** une rumeur: to say publicly that it is false.', '**Démentir** une rumeur : dire publiquement qu’elle est fausse.') },
      { task: 'gap', level: 'B2', fr: 'À 90 ans, ce peintre ___ encore d’une excellente santé.', options: ['jouit', 'possède', 'éprouve', 'présente'], point: b('Exact verbs instead of avoir', 'Des verbes exacts à la place d’avoir'), why: b('**Jouir de** + a good thing. The other three take no de.', '**Jouir de** + une chose agréable. Les trois autres se construisent sans de.') },
      { task: 'same', level: 'B2', fr: 'Dans son livre, l’urbaniste **soutient** que la ville peut vivre sans voitures.', options: ['affirme', 'oublie', 'demande', 'ignore'], point: b('Exact verbs instead of dire', 'Des verbes exacts à la place de dire'), why: b('**Soutenir que**: to say something and defend it with arguments.', '**Soutenir que** : affirmer une idée et la défendre avec des arguments.') },
      { task: 'gap', level: 'B2', fr: 'Le tribunal a ___ une amende de 800 euros au restaurateur.', options: ['infligé', 'commis', 'fourni', 'prêté'], point: b('Exact verbs instead of donner', 'Des verbes exacts à la place de donner'), why: b('**Infliger** une amende, une peine, une défaite: always something unpleasant.', '**Infliger** une amende, une peine, une défaite : une chose toujours désagréable.') },
      { task: 'error', level: 'B2', fr: '[[Le bruit du tonnerre]] [[a donné peur]] [[aux plus jeunes]], [[qui se sont cachés sous la table]].', answer: 1, fix: 'a fait peur', point: b('When faire is the right verb', 'Quand faire est le bon verbe'), why: b('For once, faire is the right verb: **faire peur à** quelqu’un, without an article.', 'Pour une fois, faire est le bon verbe : **faire peur à** quelqu’un, sans article.') },
    ],
  },
};

export default drill;

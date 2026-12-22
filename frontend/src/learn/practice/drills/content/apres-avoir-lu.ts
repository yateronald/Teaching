// B2 grammar, a workshop: the past infinitive after après, sans, pour, regretter de, remercier de.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'apres-avoir-lu',
  memo: {
    title: b('Avoir or être + participle: it is already done', 'Avoir ou être + participe : c’est déjà fait'),
    body: b(
      'The past infinitive says that an action is **finished before another one**: avoir lu, être parti, s’être trompé.\n\n**Après** asks for it (après manger is a set phrase). **Avant de** takes the simple infinitive. After **sans, pour, regretter de, remercier de**, use it when the action comes first.\n\n**Subject rule**: the infinitive has the same subject as the sentence. Après avoir mangé, **je** suis sorti: I ate, I went out. With two subjects: après que Léo est parti, or après le départ de Léo.\n\nPronouns and **ne pas** stand **before** avoir or être: après **l’**avoir lu, de **ne pas** avoir lu.',
      'L’infinitif passé indique qu’une action est **terminée avant une autre** : avoir lu, être parti, s’être trompé.\n\n**Après** le demande (après manger est une expression figée). **Avant de** se construit avec l’infinitif simple. Après **sans, pour, regretter de, remercier de**, on l’emploie quand l’action vient en premier.\n\n**Règle du sujet** : l’infinitif a le même sujet que la phrase. Après avoir mangé, **je** suis sorti : j’ai mangé, je suis sorti. Avec deux sujets : après que Léo est parti, ou après le départ de Léo.\n\nLes pronoms et **ne pas** se placent **devant** avoir ou être : après **l’**avoir lu, de **ne pas** avoir lu.',
    ),
    table: {
      head: [b('Word', 'Mot'), b('Infinitive', 'Infinitif'), b('Example', 'Exemple')],
      rows: [
        ['avant de', b('simple', 'simple'), 'avant de **partir**'],
        ['après', b('past', 'passé'), 'après **être parti**'],
        [b('sans, pour, regretter de, remercier de', 'sans, pour, regretter de, remercier de'), b('past, if the action comes first', 'passé, si l’action vient en premier'), 'Je regrette d’**avoir crié**.'],
      ],
    },
    examples: [
      { fr: 'Après **être rentrées**, elles ont dîné.', note: b('With être, the participle agrees with the subject: elles, rentrées.', 'Avec être, le participe s’accorde avec le sujet : elles, rentrées.') },
      { fr: 'Merci de **m’avoir attendu**.', note: b('You waited, now I thank you. The pronoun stands before avoir.', 'Vous avez attendu, je vous remercie ensuite. Le pronom est devant avoir.') },
      { fr: 'Il a eu une amende pour **avoir roulé** trop vite.', note: b('Pour gives the reason: first the speed, then the fine.', 'Pour donne la raison : d’abord la vitesse, puis l’amende.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 9, prompt: b('In real life, which action comes first?', 'Dans la réalité, quelle action a lieu en premier ?'), choices: [b('the first verb in bold', 'le premier verbe en gras'), b('the second verb in bold', 'le second verbe en gras')],
      items: [
        { fr: 'Avant de **monter** l’armoire, il a **bu** un café.', a: 1, why: b('**Avant de** monter: the coffee comes first.', '**Avant de** monter : le café vient d’abord.') },
        { fr: 'Après avoir **monté** l’armoire, il a **dormi**.', a: 0, why: b('**Après avoir** monté: the wardrobe comes first.', '**Après avoir** monté : l’armoire vient d’abord.') },
        { fr: 'Il **regrette** d’avoir **crié**.', a: 1, why: b('He shouted, now he regrets it.', 'Il a crié, il le regrette ensuite.') },
        { fr: 'Elle l’a **remercié** d’être **venu**.', a: 1, why: b('He came, then she thanked him.', 'Il est venu, puis elle l’a remercié.') },
        { fr: 'Après s’être **excusé**, il a **offert** du thé.', a: 0 },
        { fr: 'Il s’est **lavé** les mains avant de **manger**.', a: 0, why: b('**Avant de** manger: the hands come first.', '**Avant de** manger : les mains d’abord.') },
        { fr: 'Elle est **sortie** après avoir **éteint** la lumière.', a: 1, why: b('**Après avoir** éteint: first the light, wherever it stands in the sentence.', '**Après avoir** éteint : la lumière d’abord, quelle que soit sa place dans la phrase.') },
        { fr: 'Elle **pense** avoir **perdu** ses clés.', a: 1, why: b('The loss comes first, the thought comes later.', 'La perte vient d’abord, la pensée ensuite.') },
        { fr: 'Il a **compté** les vis avant de **ranger** la boîte.', a: 0 },
        { fr: 'Après être **rentrés**, ils ont **dîné**.', a: 0 },
      ],
      learn: b('**Avant de partir**, **après être parti**: simple before, past after. A noun is lighter still: **avant le départ**, **après le départ**.', '**Avant de partir**, **après être parti** : simple avant, passé après. Avec un nom, c’est encore plus léger : **avant le départ**, **après le départ**.'),
    },
    {
      kind: 'table', prompt: b('Jonas has bought a wardrobe in Lille. Write the missing past infinitives.', 'Jonas a acheté une armoire à Lille. Écrivez les infinitifs passés qui manquent.'),
      cols: [b('What happened', 'Ce qui s’est passé'), b('Phrase', 'Groupe de mots'), b('To write', 'À écrire')],
      rows: [
        ['il a ouvert le carton', 'après … le carton', { a: ['avoir ouvert'] }],
        ['il a mis les vis de côté', 'après … les vis de côté', { a: ['avoir mis'] }],
        ['ses sœurs sont arrivées', 'après …, elles ont ri', { a: ['être arrivées'] }],
        ['il s’est trompé', 'après …, il a soupiré', { a: ['s’être trompé'] }],
        ['sa voisine est montée', 'après …, elle a frappé', { a: ['être montée'] }],
        ['je me suis assis', 'après …, j’ai réfléchi', { a: ['m’être assis'] }],
      ],
      why: b('Take the auxiliary of the passé composé, avoir or être, put it in the infinitive, and keep the participle. **Être**: agree with the subject.', 'Prenez l’auxiliaire du passé composé, avoir ou être, mettez-le à l’infinitif et gardez le participe. Avec **être**, accordez avec le sujet.'),
      learn: b('With a reflexive verb, the pronoun follows the person: après **m’être** levé, je… Après **nous être** levés, nous…', 'Avec un verbe pronominal, le pronom suit la personne : après **m’être** levé, je… Après **nous être** levés, nous…'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('Jonas throws the instructions away without reading them. A pity: they were clear. Complete them.', 'Jonas jette la notice sans la lire. Dommage : elle était claire. Complétez-la.'),
      text: 'Armoire Valse : notice de montage\n\nNous vous remercions d’___ choisi ce modèle.\n\n1. Après ___ le carton, comptez les vis. Il doit y en avoir quarante-deux.\n\n2. Ne commencez pas sans ___ toutes les étapes.\n\n3. Avant de ___ les portes, fixez l’armoire au mur.\n\n4. Après ___ assuré que l’armoire est stable, rangez vos vêtements.\n\nVous regrettez de ne pas ___ nos monteurs ? Il est encore temps : ils travaillent aussi le samedi.',
      gaps: [
        { a: 'avoir', o: ['avoir', 'être', 'ayant'], why: b('Remercier **de** + infinitive. Choisir takes avoir: d’**avoir** choisi.', 'Remercier **de** + infinitif. Choisir se conjugue avec avoir : d’**avoir** choisi.') },
        { a: 'avoir ouvert', o: ['avoir ouvert', 'ouvrir', 'ouvrant'], why: b('**Après** asks for the past infinitive: après **avoir ouvert**.', '**Après** demande l’infinitif passé : après **avoir ouvert**.') },
        { a: 'avoir lu', o: ['avoir lu', 'lisant', 'lu'], why: b('**Sans** + infinitive. The reading must come first: sans **avoir lu**.', '**Sans** + infinitif. La lecture doit venir d’abord : sans **avoir lu**.') },
        { a: 'poser', o: ['poser', 'posé', 'posez'], why: b('**Avant de** + simple infinitive: avant de **poser**.', '**Avant de** + infinitif simple : avant de **poser**.') },
        { a: 'vous être', o: ['vous être', 'vous avoir', 's’être'], why: b('S’assurer takes être, and the pronoun follows the person: après **vous être** assuré.', 'S’assurer se conjugue avec être, et le pronom suit la personne : après **vous être** assuré.') },
        { a: 'avoir appelé', o: ['avoir appelé', 'être appelé', 'appelé'], why: b('You did not call, and you regret it now: de ne pas **avoir appelé**.', 'Vous n’avez pas appelé et vous le regrettez : de ne pas **avoir appelé**.') },
      ],
      learn: b('After **sans**, both are possible: sans **lire**, sans **avoir lu**. The second one insists: the reading should have come first.', 'Après **sans**, les deux sont possibles : sans **lire**, sans **avoir lu**. Le second insiste : il fallait lire d’abord.'),
    },
    {
      kind: 'place', prompt: b('Join the two ideas: put the missing words in their place.', 'Réunissez les deux idées : mettez les mots qui manquent à leur place.'),
      rounds: [
        { from: 'Il a lu **la notice**, puis il a tout compris.', words: ['Après', 'avoir', 'lue,', 'il', 'a', 'tout', 'compris'], tiles: [{ w: 'l’', at: 1 }], full: 'Après l’avoir lue, il a tout compris.', why: b('The pronoun stands before **avoir**: après **l’avoir** lue.', 'Le pronom se place devant **avoir** : après **l’avoir** lue.') },
        { from: 'Il **s’est** trompé, puis il a recommencé.', words: ['Après', 'être', 'trompé,', 'il', 'a', 'recommencé'], tiles: [{ w: 's’', at: 1 }], full: 'Après s’être trompé, il a recommencé.', why: b('Se tromper keeps its pronoun, before **être**: après **s’être** trompé.', 'Se tromper garde son pronom, devant **être** : après **s’être** trompé.') },
        { from: 'Il **n’**a **pas** gardé le carton. Il le regrette.', words: ['Il', 'regrette', 'de', 'avoir', 'gardé', 'le carton'], tiles: [{ w: 'ne pas', at: 3 }], full: 'Il regrette de ne pas avoir gardé le carton.', why: b('**Ne pas** stays together, before **avoir**.', '**Ne pas** reste groupé, devant **avoir**.') },
        { from: 'Vous **m’**avez aidé. Merci !', words: ['Merci', 'de', 'avoir', 'aidé'], tiles: [{ w: 'm’', at: 2 }], full: 'Merci de m’avoir aidé.', why: b('Merci **de** + infinitive, with the pronoun before **avoir**.', 'Merci **de** + infinitif, avec le pronom devant **avoir**.') },
        { from: 'Il **n’**a **pas** répondu **à sa voisine**. Il s’excuse.', words: ['Il', 's’excuse', 'de', 'avoir', 'répondu'], tiles: [{ w: 'ne pas', at: 3 }, { w: 'lui', at: 3 }], full: 'Il s’excuse de ne pas lui avoir répondu.', why: b('First **ne pas**, then the pronoun, then **avoir**.', 'D’abord **ne pas**, puis le pronom, puis **avoir**.') },
      ],
      learn: b('Negative infinitive: **ne pas** stays in one piece. Je suis désolé de **ne pas** être venu. In formal texts, you also find: de **n’être pas** venu.', 'À l’infinitif, **ne pas** reste groupé : Je suis désolé de **ne pas** être venu. Dans une langue soutenue, on trouve aussi : de **n’être pas** venu.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Jonas writes to the shop. Correct his six mistakes.', 'Jonas écrit au magasin. Corrigez ses six erreurs.'),
      text: 'Objet : il me reste trois vis\n\nMadame, Monsieur,\n\nAprès [[monter]] votre armoire Valse, je constate qu’il me reste trois vis. Pourtant, je l’ai assemblée sans [[sautant]] une seule étape.\n\nAvant [[appeler]] votre service, j’ai tout vérifié. Après avoir fermé les portes, [[un grand bruit s’est produit]]. Je suis allé voir : tout semblait normal, mais l’armoire penche.\n\nJe regrette de ne pas [[être]] pris de photos, car même après [[m’avoir]] assis devant elle pour réfléchir, je n’ai toujours pas compris.\n\nCordialement,\nJonas Verhaeghe',
      errors: [
        { o: ['avoir monté', 'être monté', 'monté'], why: b('**Après** asks for the past infinitive. With an object, monter takes avoir: après **avoir monté** l’armoire.', '**Après** demande l’infinitif passé. Avec un complément, monter prend avoir : après **avoir monté** l’armoire.') },
        { o: ['sauter', 'sauté', 'saute'], why: b('**Sans** is followed by an infinitive: sans **sauter** une étape.', '**Sans** est suivi de l’infinitif : sans **sauter** une étape.') },
        { o: ['d’appeler', 'à appeler', 'en appelant'], why: b('Before an infinitive: **avant de**, d’ before a vowel.', 'Devant un infinitif : **avant de**, d’ devant une voyelle.') },
        { o: ['j’ai entendu un grand bruit', 'il y a eu un grand bruit', 'un grand bruit a retenti'], why: b('Who closed the doors? Jonas, not the noise. The subject must be the same: **j’ai entendu**.', 'Qui a fermé les portes ? Jonas, et non le bruit. Le sujet doit être le même : **j’ai entendu**.') },
        { o: ['avoir', 'ayant', 'avais'], why: b('Prendre takes **avoir**: de ne pas **avoir** pris.', 'Prendre se conjugue avec **avoir** : de ne pas **avoir** pris.') },
        { o: ['m’être', 's’être', 'm’étant'], why: b('S’asseoir takes **être**, and the pronoun follows je: après **m’être** assis.', 'S’asseoir se conjugue avec **être**, et le pronom suit je : après **m’être** assis.') },
      ],
      learn: b('Look for the hidden subject: **Après avoir mangé, le chien est sorti** means that the dog ate, not you.', 'Cherchez le sujet caché : dans **Après avoir mangé, le chien est sorti**, c’est le chien qui a mangé, et non vous.'),
    },
    {
      kind: 'rewrite', prompt: b('Make one sentence out of two, starting as shown.', 'De deux phrases, faites-en une, avec le début proposé.'),
      rounds: [
        { from: 'J’ai lu la notice, **puis** j’ai démonté l’armoire.', start: 'Après', answers: ['avoir lu la notice, j’ai démonté l’armoire'], why: b('Same subject, je: après **avoir lu**.', 'Même sujet, je : après **avoir lu**.') },
        { from: 'Elle est rentrée, **puis** elle a entendu le marteau.', start: 'Après', answers: ['être rentrée, elle a entendu le marteau'], why: b('Rentrer takes être here: après **être rentrée**, with an e for elle.', 'Rentrer se conjugue ici avec être : après **être rentrée**, avec un e pour elle.') },
        { from: 'J’ai fait du bruit. Je le regrette.', start: 'Je regrette', answers: ['d’avoir fait du bruit'], why: b('Regretter **de** + past infinitive: the noise came first.', 'Regretter **de** + infinitif passé : le bruit est venu d’abord.') },
        { from: 'Il est parti. Il n’a pas éteint la lumière.', start: 'Il est parti sans', answers: ['éteindre la lumière', 'avoir éteint la lumière'], why: b('**Sans** already holds the negation: no pas. Simple or past, both are right.', '**Sans** contient déjà la négation : pas de « pas ». Simple ou passé, les deux sont justes.') },
        { from: 'Vous m’avez prêté votre perceuse : merci !', start: 'Merci de', answers: ['m’avoir prêté votre perceuse'], why: b('Merci **de** + past infinitive, with the pronoun before avoir.', 'Merci **de** + infinitif passé, avec le pronom devant avoir.') },
      ],
      learn: b('**Merci de** + a verb: merci **de m’avoir aidé**. **Merci pour** or **de** + a noun: merci **pour** votre aide, merci **de** votre aide.', '**Merci de** + un verbe : merci **de m’avoir aidé**. **Merci pour** ou **de** + un nom : merci **pour** votre aide, merci **de** votre aide.'),
    },
    {
      kind: 'talk', who: 'Véra, du deuxième étage', prompt: b('It is eleven at night. Someone knocks. Answer for Jonas.', 'Il est vingt-trois heures. On frappe. Répondez à la place de Jonas.'),
      scene: b('Véra lives just below. She is in her dressing gown.', 'Véra habite juste en dessous. Elle est en robe de chambre.'),
      turns: [
        { them: 'Vous savez quelle heure il est ? Je dormais, moi !' },
        { say: ['Excusez-moi de vous avoir réveillée.', 'Excusez-moi d’avoir vous réveillée.', 'Excusez-moi de vous être réveillée.'], why: b('Réveiller quelqu’un takes **avoir**, with the pronoun before it: de **vous avoir** réveillée.', 'Réveiller quelqu’un se conjugue avec **avoir**, précédé du pronom : de **vous avoir** réveillée.') },
        { them: 'Et qu’est-ce que vous construisez ? Un bateau ?' },
        { say: ['Une armoire. J’ai commencé sans avoir lu la notice.', 'Une armoire. J’ai commencé sans avoir lire la notice.', 'Une armoire. J’ai commencé sans lu la notice.'], why: b('**Sans** + avoir + participle: sans **avoir lu**.', '**Sans** + avoir + participe : sans **avoir lu**.') },
        { them: 'J’ai réparé des ascenseurs pendant trente ans. Montrez-moi ça.' },
        { say: ['Regardez : après avoir posé les portes, je n’ai pas réussi à les fermer.', 'Regardez : après poser les portes, je n’ai pas réussi à les fermer.', 'Regardez : après être posé les portes, je n’ai pas réussi à les fermer.'], why: b('After après, the past infinitive, and poser takes **avoir**: après **avoir posé**.', 'Après « après », l’infinitif passé, et poser se conjugue avec **avoir** : après **avoir posé**.') },
        { them: 'Voilà, c’est réglé. Le fond était à l’envers.' },
        { say: ['Merci mille fois d’être venue à cette heure-ci !', 'Merci mille fois d’avoir venue à cette heure-ci !', 'Merci mille fois de venue à cette heure-ci !'], why: b('Venir takes **être**, and Véra is a woman: d’**être venue**.', 'Venir se conjugue avec **être**, et Véra est une femme : d’**être venue**.') },
        { them: 'De rien. Mais demain soir, pas de marteau !' },
        { say: ['Promis. Je vous préviendrai avant de recommencer.', 'Promis. Je vous préviendrai avant recommencer.', 'Promis. Je vous préviendrai avant d’avoir recommencer.'], why: b('**Avant de** + simple infinitive: avant de **recommencer**.', '**Avant de** + infinitif simple : avant de **recommencer**.') },
      ],
      learn: b('**Je m’excuse** is correct, but a little dry. **Excusez-moi de vous avoir dérangé** or **je vous prie de m’excuser** is more polite.', '**Je m’excuse** est correct, mais un peu sec. **Excusez-moi de vous avoir dérangé** ou **je vous prie de m’excuser** est plus poli.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('On Monday, there is a note in the lift. Two words are not needed.', 'Le lundi, il y a un mot dans l’ascenseur. Deux mots sont en trop.'),
      text: 'Chers voisins,\n\nJe vous prie de m’excuser d’___ fait autant de bruit cette semaine.\n\nAprès ___ trompé de côté trois fois, j’ai enfin réussi à monter mon armoire, grâce à Véra. Je la remercie d’___ montée m’aider en pleine nuit.\n\nPour me faire pardonner, je vous invite tous samedi à 18 heures. Avant de ___, sonnez deux fois : la sonnette marche mal. Et ne repartez pas sans avoir ___ à ma tarte au maroilles !\n\nJonas, troisième étage\n\nP.-S. Il me reste trois vis. Je jure d’avoir ___ la notice, cette fois.',
      bank: ['ayant', 'montant'],
      gaps: [
        { a: 'avoir', why: b('Faire takes **avoir**: m’excuser d’**avoir fait** du bruit.', 'Faire se conjugue avec **avoir** : m’excuser d’**avoir fait** du bruit.') },
        { a: 'm’être', why: b('**Se tromper de** côté is reflexive: après **m’être** trompé.', '**Se tromper de** côté est pronominal : après **m’être** trompé.') },
        { a: 'être', why: b('Monter, to go up, takes **être**: d’**être montée**.', 'Monter, au sens d’aller en haut, prend **être** : d’**être montée**.') },
        { a: 'monter', why: b('**Avant de** + simple infinitive: avant de **monter**.', '**Avant de** + infinitif simple : avant de **monter**.') },
        { a: 'goûté', why: b('**Goûter à** un plat, to try some: sans avoir **goûté** à ma tarte.', '**Goûter à** un plat, en prendre un peu : sans avoir **goûté** à ma tarte.') },
        { a: 'lu', why: b('Jurer **de** + past infinitive: this time, he read the instructions, d’avoir **lu**.', 'Jurer **de** + infinitif passé : cette fois, il a lu la notice, d’avoir **lu**.') },
      ],
      learn: b('**Monter** takes être for a move, avoir with an object: après **être monté** chez elle, après **avoir monté** une armoire.', '**Monter** prend être pour un déplacement, avoir avec un complément : après **être monté** chez elle, après **avoir monté** une armoire.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Après ___ leurs études, ils se sont installés à Namur.', options: ['avoir terminé', 'terminer', 'être terminé', 'ayant terminé'], point: b('Après + past infinitive', 'Après + infinitif passé'), why: b('**Après** + past infinitive, and terminer takes avoir: après **avoir terminé**.', '**Après** + infinitif passé, et terminer prend avoir : après **avoir terminé**.') },
      { task: 'gap', level: 'B2', fr: 'Il a reçu un avertissement pour ___ un document confidentiel dans le train.', options: ['avoir oublié', 'oublié', 'être oublié', 'avoir oublier'], point: b('The reason: pour + past infinitive', 'La raison : pour + infinitif passé'), why: b('**Pour** + past infinitive gives the reason: he forgot it first, then he was warned.', '**Pour** + infinitif passé donne la raison : l’oubli d’abord, l’avertissement ensuite.') },
      { task: 'same', level: 'B2', fr: '**Aussitôt qu’elle a signé** le contrat, elle a appelé sa mère.', options: ['Juste après avoir signé', 'Juste avant de signer', 'Sans avoir signé', 'Juste après signer'], point: b('Après, avant de, sans', 'Après, avant de, sans'), why: b('First the contract, then the call: **après avoir signé**. Après signer is not possible.', 'D’abord le contrat, puis l’appel : **après avoir signé**. Après signer est impossible.') },
      { task: 'error', level: 'B2', fr: '[[Nous vous remercions]] [[d’avoir venus]] [[si nombreux]] [[à cette réunion]].', answer: 1, fix: 'd’être venus', point: b('Avoir or être in the past infinitive', 'Avoir ou être à l’infinitif passé'), why: b('Venir takes **être**: d’**être venus**.', 'Venir se conjugue avec **être** : d’**être venus**.') },
      { task: 'situation', level: 'B2', fr: 'Vous êtes rentré, puis le téléphone a sonné. Vous écrivez :', options: ['Après être rentré, j’ai entendu le téléphone sonner.', 'Après être rentré, le téléphone a sonné.', 'Après avoir rentré, j’ai entendu le téléphone sonner.', 'Après rentrer, j’ai entendu sonner le téléphone.'], point: b('The subject rule', 'La règle du sujet'), why: b('The same person comes home and hears the phone: **je**. The phone did not come home.', 'La même personne rentre et entend le téléphone : **je**. Le téléphone, lui, n’est pas rentré.') },
    ],
  },
};

export default drill;

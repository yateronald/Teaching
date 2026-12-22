// B1 grammar, a mistake hunt: agreement of the past participle with être and avoir.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'les-cles-que-j-ai-perdues',
  memo: {
    title: b('Is the object before the verb?', 'Le complément est-il placé avant ?'),
    body: b(
      'With **être** (aller, venir, partir, rentrer, tomber…), the participle agrees with the **subject**: Elle est parti**e**. Ils sont parti**s**.\n\nWith **avoir**, it never agrees with the subject: Elle a mangé. Look for the direct object (who? what?). If it comes **after** the verb, or if there is none, change nothing. If it comes **before**, the participle agrees with it.\n\n**Lui** and **leur** are not direct objects: no agreement. Reflexive verbs (se laver) have rules of their own: you will not need them here.',
      'Avec **être** (aller, venir, partir, rentrer, tomber…), le participe s’accorde avec le **sujet** : Elle est parti**e**. Ils sont parti**s**.\n\nAvec **avoir**, il ne s’accorde jamais avec le sujet : Elle a mangé. Cherchez le complément direct (qui ? quoi ?). S’il est placé **après** le verbe, ou s’il n’y en a pas, ne changez rien. S’il est placé **avant**, le participe s’accorde avec lui.\n\n**Lui** et **leur** ne sont pas des compléments directs : pas d’accord. Les verbes pronominaux (se laver) ont leurs propres règles : vous n’en aurez pas besoin ici.',
    ),
    table: {
      head: [b('The direct object is…', 'Le complément direct est…'), b('Example', 'Exemple'), b('Agreement', 'Accord')],
      rows: [
        [b('after the verb', 'après le verbe'), 'J’ai perdu mes clés.', b('no', 'non')],
        [b('before: que', 'avant : que'), 'les clés que j’ai perdu**es**', b('yes', 'oui')],
        [b('before: me, te, le, la, l’, les, nous, vous', 'avant : me, te, le, la, l’, les, nous, vous'), 'Je les ai perdu**es**.', b('yes', 'oui')],
        [b('before: a question', 'avant : une question'), 'Quelles clés as-tu perdu**es** ?', b('yes', 'oui')],
      ],
    },
    examples: [
      { fr: 'Hind est **sortie** sans ses clés.', note: b('Être: the participle agrees with Hind, a woman.', 'Être : le participe s’accorde avec Hind, une femme.') },
      { fr: 'Elle a **sonné** chez les voisins.', note: b('Avoir, and no direct object: nothing changes.', 'Avoir, et pas de complément direct : rien ne change.') },
      { fr: 'La lampe que Greta a **prise** éclaire mal.', note: b('Que stands for la lampe, before avoir: prise.', 'Que remplace la lampe, avant avoir : prise.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Before the hunt, warm up: what does the participle agree with?', 'Avant la chasse, un échauffement : avec quoi le participe s’accorde-t-il ?'),
      buckets: [b('the subject', 'le sujet'), b('the object, placed before', 'le complément, placé avant'), b('nothing', 'rien')],
      items: [
        { text: 'Greta est sortie.', bucket: 0 }, { text: 'Les clés sont tombées.', bucket: 0 }, { text: 'Mes voisines sont restées.', bucket: 0 },
        { text: 'les clés que tu as cherchées', bucket: 1 }, { text: 'Ma veste ? Je l’ai lavée.', bucket: 1 }, { text: 'Quelle porte as-tu fermée ?', bucket: 1 },
        { text: 'Hind a fermé la porte.', bucket: 2 }, { text: 'Elles ont cherché partout.', bucket: 2 }, { text: 'Nous avons appelé la gardienne.', bucket: 2 },
      ],
      explain: b('**Être**: the subject decides. **Avoir**: only an object placed before the verb decides.', '**Être** : le sujet décide. **Avoir** : seul un complément placé avant le verbe décide.'),
      learn: b('To find the direct object, ask quoi ? or qui ? after the verb. J’ai lavé quoi ? **Ma veste.** « Elle a dormi quoi ? » makes no sense: no direct object.', 'Pour trouver le complément direct, demandez quoi ? ou qui ? après le verbe. J’ai lavé quoi ? **Ma veste.** « Elle a dormi quoi ? » n’a pas de sens : il n’y en a pas.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('In Strasbourg, Hind writes to the whole building. Find and correct her seven mistakes.', 'À Strasbourg, Hind écrit à tout l’immeuble. Trouvez et corrigez ses sept erreurs.'),
      text: 'Objet : trois clés et une cigogne\n\nBonjour à tous,\n\nJe suis Hind, votre voisine du troisième étage. Hier soir, je suis [[rentré]] de l’hôpital vers 23 heures, et là, mauvaise surprise : plus de clés !\n\nJ’ai [[vidée]] mon sac sur le palier, sans résultat. Voici les endroits que j’ai déjà [[fouillé]] : la boîte aux lettres, le local à vélos et la cour. Rachid et Greta, du deuxième, sont même [[descendu]] à la cave avec une lampe. Quant à la gardienne, je l’ai [[appelé]] ce matin : elle n’a rien vu non plus.\n\nCe sont trois clés, accrochées à une petite cigogne en bois que ma grand-mère m’a [[offert]]. Si vous les avez [[trouvé]], téléphonez-moi, même tard : en attendant, je dors chez ma sœur.\n\nUn gâteau au chocolat attend la personne qui me les rendra.\n\nMerci d’avance,\nHind',
      errors: [
        { o: ['rentrée', 'rentrées', 'rentrer'], why: b('**Être**: the participle agrees with the subject. Hind is a woman (votre voisine): je suis rentré**e**.', '**Être** : le participe s’accorde avec le sujet. Hind est une femme (votre voisine) : je suis rentré**e**.') },
        { o: ['vidé', 'vidés', 'vider'], why: b('**Avoir**, and the object, mon sac, comes after: no agreement. It does not matter that Hind is a woman.', '**Avoir**, et le complément, mon sac, est placé après : pas d’accord. Peu importe que Hind soit une femme.') },
        { o: ['fouillés', 'fouillées', 'fouiller'], why: b('**Que** stands for les endroits (masculine plural), before avoir: fouillé**s**.', '**Que** remplace les endroits (masculin pluriel), avant avoir : fouillé**s**.') },
        { o: ['descendus', 'descendues', 'descendre'], why: b('**Être**: the subject is Rachid et Greta. A man and a woman together: masculine plural.', '**Être** : le sujet est Rachid et Greta. Un homme et une femme ensemble : masculin pluriel.') },
        { o: ['appelée', 'appelés', 'appeler'], why: b('**L’** stands for la gardienne, before avoir: appelé**e**.', '**L’** remplace la gardienne, avant avoir : appelé**e**.') },
        { o: ['offerte', 'offerts', 'offrir'], why: b('**Que** stands for une petite cigogne: offert**e**.', '**Que** remplace une petite cigogne : offert**e**.') },
        { o: ['trouvées', 'trouvés', 'trouver'], why: b('**Les** stands for trois clés, feminine plural, before avoir: trouvé**es**.', '**Les** remplace trois clés, féminin pluriel, avant avoir : trouvé**es**.') },
      ],
      learn: b('When you proofread, look at **avoir** twice: a feminine subject adds nothing. Elle a **vidé** son sac, never « vidée ».', 'À la relecture, regardez deux fois **avoir** : un sujet féminin n’ajoute rien. Elle a **vidé** son sac, jamais « vidée ».'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Does the participle take an ending (e, s or es)?', 'Le participe prend-il une marque d’accord (e, s ou es) ?'), choices: [b('Yes', 'Oui'), b('No', 'Non')],
      items: [
        { fr: 'Voici la carte que tu as ___ (poster).', a: 0, why: b('Que = la carte, before avoir: post**ée**.', 'Que = la carte, avant avoir : post**ée**.') },
        { fr: 'Tu as ___ (poster) la carte ?', a: 1, why: b('La carte comes after: posté.', 'La carte est placée après : posté.') },
        { fr: 'Rachid et Greta ont ___ (dîner) ensemble.', a: 1, why: b('With avoir, the subject never decides.', 'Avec avoir, le sujet ne décide jamais.') },
        { fr: 'Elles sont ___ (arriver) hier.', a: 0, why: b('Être: arriv**ées**, like elles.', 'Être : arriv**ées**, comme elles.') },
        { fr: 'Quelles photos as-tu ___ (garder) ?', a: 0, why: b('The object, quelles photos, opens the question: gard**ées**.', 'Le complément, quelles photos, ouvre la question : gard**ées**.') },
        { fr: 'Je leur ai ___ (parler) ce matin.', a: 1, why: b('Parler **à** quelqu’un: leur is not a direct object.', 'Parler **à** quelqu’un : leur n’est pas un complément direct.') },
        { fr: 'Ces chaises, nous les avons ___ (réparer).', a: 0, why: b('Les = ces chaises: répar**ées**.', 'Les = ces chaises : répar**ées**.') },
        { fr: 'Ma sœur m’a ___ (écrire) un long message.', a: 1, why: b('She wrote **to** me: m’ is not a direct object, and un message comes after.', 'Elle a écrit **à** moi : m’ n’est pas un complément direct, et un message est placé après.') },
        { fr: 'Les voisines ont ___ (monter) une table.', a: 1, why: b('Monter takes avoir when it has a direct object. Here it is une table, after the verb: monté.', 'Monter se conjugue avec avoir quand il a un complément direct. Ici, c’est une table, après le verbe : monté.') },
        { fr: 'La pluie est ___ (tomber) toute la nuit.', a: 0, why: b('Être: tomb**ée**, like la pluie.', 'Être : tomb**ée**, comme la pluie.') },
        { fr: 'La gardienne ? Je l’ai ___ (croiser) dans l’escalier.', a: 0, why: b('L’ = la gardienne: crois**ée**.', 'L’ = la gardienne : crois**ée**.') },
        { fr: 'Vous avez ___ (perdre) vos billets ?', a: 1, why: b('Vos billets comes after: perdu.', 'Vos billets est placé après : perdu.') },
      ],
      learn: b('**Lui** and **leur** replace à + a person: the participle never agrees with them. Je **leur** ai **parlé**, but je **les** ai **vus**.', '**Lui** et **leur** remplacent à + une personne : le participe ne s’accorde jamais avec eux. Je **leur** ai **parlé**, mais je **les** ai **vus**.'),
    },
    {
      kind: 'talk', who: 'Gabriel', prompt: b('Hind has an idea: she calls the hospital. Answer for her.', 'Hind a une idée : elle appelle l’hôpital. Répondez à sa place.'),
      scene: b('Gabriel, her colleague, is on duty tonight.', 'Gabriel, son collègue, est de service ce soir.'),
      turns: [
        { them: 'Salle de repos, bonsoir !' },
        { say: ['Gabriel, c’est Hind. Mes clés ! Je ne sais plus où je les ai mises.', 'Gabriel, c’est Hind. Mes clés ! Je ne sais plus où je les ai mis.', 'Gabriel, c’est Hind. Mes clés ! Je ne sais plus où je les ai mise.'], why: b('**Les** = mes clés, before avoir: mis**es**. You can hear it.', '**Les** = mes clés, avant avoir : mis**es**. Cela s’entend.') },
        { them: 'Attends… Tu as regardé dans ta veste ?' },
        { say: ['Je l’ai ouverte, retournée, secouée : rien.', 'Je l’ai ouvert, retourné, secoué : rien.', 'Je l’ai ouvertes, retournées, secouées : rien.'], why: b('**L’** = ma veste, feminine singular: the three participles agree.', '**L’** = ma veste, féminin singulier : les trois participes s’accordent.') },
        { them: 'Il y a une grosse boîte dans le frigo. Elle est à toi ?' },
        { say: ['Oui, ce sont les lasagnes que j’ai faites hier !', 'Oui, ce sont les lasagnes que j’ai fait hier !', 'Oui, ce sont les lasagnes que j’ai faite hier !'], why: b('**Que** = les lasagnes, feminine plural: fait**es**.', '**Que** = les lasagnes, féminin pluriel : fait**es**.') },
        { them: 'Eh bien, sur tes lasagnes, il y a trois clés et une cigogne.' },
        { say: ['Ce sont elles ! Et moi qui croyais qu’on me les avait prises !', 'Ce sont elles ! Et moi qui croyais qu’on me les avait pris !', 'Ce sont elles ! Et moi qui croyais qu’on me les avait prise !'], why: b('**Les** = mes clés: pris**es**. **Me** (from me) is not the direct object.', '**Les** = mes clés : pris**es**. **Me** (à moi) n’est pas le complément direct.') },
      ],
      learn: b('Some agreements can be heard, so say them: **mise, prise, faite, ouverte, écrite, offerte**. With perdue or trouvée, only the spelling changes.', 'Certains accords s’entendent, alors dites-les : **mise, prise, faite, ouverte, écrite, offerte**. Avec perdue ou trouvée, seule l’écriture change.'),
    },
    {
      kind: 'table', prompt: b('Write the past participle, with its agreement if there is one.', 'Écrivez le participe passé, avec son accord s’il y en a un.'),
      cols: [b('Verb', 'Verbe'), b('Sentence', 'Phrase'), b('Participle', 'Participe')],
      rows: [
        ['mettre', 'Les bottes que j’ai …', { a: ['mises'] }],
        ['venir', 'Les voisines sont …', { a: ['venues'] }],
        ['lire', 'L’annonce ? Tout le monde l’a …', { a: ['lue'] }],
        ['prendre', 'J’ai … la lampe.', { a: ['pris'] }],
        ['faire', 'La copie qu’il a …', { a: ['faite'] }],
        ['écrire', 'Les messages que j’ai …', { a: ['écrits'] }],
      ],
      why: b('Only « J’ai pris la lampe » has its object after the verb: no agreement. Les voisines sont venues: **être**, so the subject decides.', 'Seule la phrase « J’ai pris la lampe » a son complément après le verbe : pas d’accord. Les voisines sont venues : **être**, donc le sujet décide.'),
      learn: b('Not sure of the last letter? Say the feminine: écri**te** gives écri**t**, mi**se** gives mi**s**, lu**e** gives lu. It works for almost all verbs.', 'Vous hésitez sur la dernière lettre ? Dites le féminin : écri**te** donne écri**t**, mi**se** donne mi**s**, lu**e** donne lu. Cela marche presque toujours.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Hind tells Rachid the good news. Complete their messages.', 'Hind annonce la bonne nouvelle à Rachid. Complétez leurs messages.'),
      text: 'Rachid, mes clés ! Gabriel les a ___ !\n\nOù ça ?\n\nDans le frigo de l’hôpital, sur la boîte que j’avais ___ pour mon dîner.\n\nDans le frigo ? Tes clés ?\n\nC’est une astuce que ma sœur m’a ___ : tu poses tes clés sur ton repas, et tu ne l’oublies pas.\n\nEt tu as ___ les deux !\n\nVoilà. Merci à vous deux, en tout cas. Greta est là ?\n\nNon, elle est ___ acheter du chocolat. Pour le gâteau que tu nous as ___ !',
      gaps: [
        { a: 'trouvées', o: ['trouvées', 'trouvé', 'trouvés'], why: b('**Les** = mes clés, before avoir: trouvé**es**.', '**Les** = mes clés, avant avoir : trouvé**es**.') },
        { a: 'préparée', o: ['préparée', 'préparé', 'préparer'], why: b('**Que** = la boîte: préparé**e**.', '**Que** = la boîte : préparé**e**.') },
        { a: 'apprise', o: ['apprise', 'appris', 'apprises'], why: b('**Que** = une astuce: appris**e**. M’ (to me) does not decide.', '**Que** = une astuce : appris**e**. M’ (à moi) ne décide pas.') },
        { a: 'oublié', o: ['oublié', 'oubliés', 'oubliées'], why: b('The object, **les deux**, comes after the verb: no agreement.', 'Le complément, **les deux**, est placé après le verbe : pas d’accord.') },
        { a: 'partie', o: ['partie', 'parti', 'parties'], why: b('**Être**: the participle agrees with elle, Greta.', '**Être** : le participe s’accorde avec elle, Greta.') },
        { a: 'promis', o: ['promis', 'promise', 'promises'], why: b('**Que** = le gâteau, masculine singular: promis. Nous (to us) does not decide.', '**Que** = le gâteau, masculin singulier : promis. Nous (à nous) ne décide pas.') },
      ],
      learn: b('A participle can tell you who is writing. **Il m’a aidée**: a woman. **Il m’a aidé**: a man. M’ stands for that person.', 'Un participe peut vous dire qui écrit. **Il m’a aidée** : une femme. **Il m’a aidé** : un homme. M’ remplace cette personne.'),
    },
    {
      kind: 'order', prompt: b('Greta has lost something too. Build Rachid’s question. One word is not needed.', 'Greta aussi a perdu quelque chose. Construisez la question de Rachid. Un mot est en trop.'),
      words: ['Où', 'as-tu', 'mis', 'les lunettes', 'que', 'je', 't’ai', 'prêtées ?'], extra: ['mises'], tr: 'Where did you put the glasses I lent you?',
      explain: b('**Mis**: les lunettes comes after. **Prêtées**: que (les lunettes) comes before. Two verbs, two answers.', '**Mis** : les lunettes est placé après. **Prêtées** : que (les lunettes) est placé avant. Deux verbes, deux réponses.'),
      learn: b('One exception to keep: **fait** + infinitive never changes. La serrure, je l’ai **fait** changer.', 'Une exception à retenir : **fait** + infinitif ne change jamais. La serrure, je l’ai **fait** changer.'),
    },
    {
      kind: 'rewrite', prompt: b('Replace the words in bold with a pronoun, and check the participle.', 'Remplacez les mots en gras par un pronom, et vérifiez le participe.'),
      rounds: [
        { from: 'J’ai posé **mes clés** sur la boîte.', start: 'Je', answers: ['les ai posées sur la boîte'], why: b('Mes clés becomes **les**, before avoir: posé**es**.', 'Mes clés devient **les**, avant avoir : posé**es**.') },
        { from: 'Hind a remercié **sa voisine**.', start: 'Hind', answers: ['l’a remerciée'], why: b('Sa voisine becomes **l’**: remercié**e**.', 'Sa voisine devient **l’** : remercié**e**.') },
        { from: 'Nous avons rendu **les lampes** à la gardienne.', start: 'Nous', answers: ['les avons rendues à la gardienne'], why: b('Les lampes becomes **les**: rendu**es**.', 'Les lampes devient **les** : rendu**es**.') },
        { from: 'Tu as reçu **ma lettre** ?', start: 'Tu', answers: ['l’as reçue ?'], why: b('Ma lettre becomes **l’**: reçu**e**.', 'Ma lettre devient **l’** : reçu**e**.') },
      ],
      learn: b('**L’** hides the gender, so go back to the noun. La lettre, je l’ai **reçue**. Le colis, je l’ai **reçu**.', '**L’** cache le genre : revenez au nom. La lettre, je l’ai **reçue**. Le colis, je l’ai **reçu**.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B1', fr: 'La voiture qu’ils ont ___ consomme très peu.', options: ['achetée', 'acheté', 'achetés', 'acheter'], point: b('Agreement after que', 'L’accord après que'), why: b('**Que** = la voiture, before avoir: achet**ée**. The subject, ils, does not decide.', '**Que** = la voiture, avant avoir : achet**ée**. Le sujet, ils, ne décide pas.') },
      { task: 'gap', level: 'B1', fr: 'Tes amies ? Je ne les ai pas ___ à la fête.', options: ['vues', 'vus', 'vu', 'vue'], point: b('Agreement with les', 'L’accord avec les'), why: b('**Les** = tes amies, feminine plural: vu**es**.', '**Les** = tes amies, féminin pluriel : vu**es**.') },
      { task: 'error', level: 'B1', fr: '[[Ma tante]] et [[mes deux cousines]] sont [[reparti]] [[dimanche soir]].', answer: 2, fix: 'reparties', point: b('Agreement with être', 'L’accord avec être'), why: b('**Être**: the subject is feminine plural, reparti**es**.', '**Être** : le sujet est au féminin pluriel, reparti**es**.') },
      { task: 'gap', level: 'B1', fr: 'Quelle robe as-tu ___ pour le mariage ?', options: ['choisie', 'choisi', 'choisis', 'choisit'], point: b('Agreement in a question', 'L’accord dans une question'), why: b('The object, **quelle robe**, comes before avoir: choisi**e**.', 'Le complément, **quelle robe**, est placé avant avoir : choisi**e**.') },
      { task: 'same', level: 'B1', fr: '**J’ai envoyé la facture** hier.', options: ['Je l’ai envoyée', 'Je l’ai envoyé', 'Je l’ai envoyer', 'Je lui ai envoyé'], point: b('Agreement with l’', 'L’accord avec l’'), why: b('La facture becomes **l’**, before avoir: envoyé**e**.', 'La facture devient **l’**, avant avoir : envoyé**e**.') },
      { task: 'error', level: 'B1', fr: '[[Quand Rita a]] [[reçue]] le colis, [[elle l’a]] [[ouvert tout de suite]].', answer: 1, fix: 'reçu', point: b('Avoir and its subject', 'Avoir et son sujet'), why: b('Le colis comes after avoir: **reçu**. A feminine subject adds nothing.', 'Le colis est placé après avoir : **reçu**. Un sujet féminin n’ajoute rien.') },
    ],
  },
};

export default drill;

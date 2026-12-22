// B1 grammar, a story: the passive voice, and on instead of the passive.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'fait-divers',
  memo: {
    title: b('The passive: what was done comes first', 'Le passif : le fait avant l’auteur'),
    body: b(
      'In the news, what was done often matters more than who did it.\n\n**The passive**: **être** + past participle. Être carries the tense, and the participle agrees with the subject: La statue **a été volée**.\n\n**Par** introduces the one who acts: Elle a été retrouvée **par** un voisin. If nobody knows, leave it out.\n\n**On** is the everyday solution when the person is unknown: **On a volé** la statue.\n\nAs a rule, only a direct object can become the subject. Mon sac a été volé, or **on m’a volé** mon sac, but never « j’ai été volé mon sac ».',
      'Dans la presse, ce qui a été fait compte souvent plus que la personne qui l’a fait.\n\n**Le passif** : **être** + participe passé. Être porte le temps, et le participe s’accorde avec le sujet : La statue **a été volée**.\n\n**Par** introduit celui qui agit : Elle a été retrouvée **par** un voisin. Si on ne le connaît pas, on n’en parle pas.\n\n**On** est la solution courante quand la personne est inconnue : **On a volé** la statue.\n\nEn règle générale, seul un complément direct peut devenir le sujet. Mon sac a été volé, ou **on m’a volé** mon sac, mais jamais « j’ai été volé mon sac ».',
    ),
    table: {
      head: [b('Tense', 'Temps'), b('Active', 'Actif'), b('Passive', 'Passif')],
      rows: [
        [b('present', 'présent'), 'On **surveille** la salle.', 'La salle **est surveillée**.'],
        ['passé composé', 'On **a volé** la statue.', 'La statue **a été volée**.'],
        ['imparfait', 'On **surveillait** la salle.', 'La salle **était surveillée**.'],
        [b('future', 'futur'), 'On **remplacera** la statue.', 'La statue **sera remplacée**.'],
        [b('two verbs', 'deux verbes'), 'On **peut remplacer** la statue.', 'La statue **peut être remplacée**.'],
      ],
    },
    examples: [
      { fr: 'Le maire est **attendu par** les journalistes.', note: b('The journalists are waiting. The mayor does nothing.', 'Ce sont les journalistes qui attendent. Le maire ne fait rien.') },
      { fr: 'Le maire est **arrivé**.', note: b('Not a passive: arriver simply takes être in the passé composé.', 'Ce n’est pas un passif : arriver se conjugue avec être au passé composé.') },
      { fr: 'Elle est connue **de** tous.', note: b('De can replace par with connu, aimé, entouré, accompagné.', 'De peut remplacer par avec connu, aimé, entouré, accompagné.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'article', prompt: b('Thursday morning, in the local paper. Complete the article.', 'Jeudi matin, dans le journal local. Complétez l’article.'),
      text: 'Un castor disparaît\n\nGatineau. Une sculpture de trois kilos ___ dans la nuit de mardi à mercredi, à la galerie Rivard.\n\nL’œuvre, un castor en sucre d’érable, ___ par l’artiste Régine Hébert pour la fête du printemps. Elle ___ dans le hall depuis samedi.\n\nLa porte était fermée à clé, mais une petite fenêtre du sous-sol ___ ouverte. De curieuses traces ___ sur le parquet.\n\nLe gardien ___ hier matin par la sergente Rita Gagnon. Il dit n’avoir rien vu. La police cherche des témoins.',
      gaps: [
        { a: 'a été volée', o: ['a été volée', 'a volé', 'a été volé'], why: b('A sculpture does not steal, it is stolen: **a été** + participle, which agrees with une sculpture.', 'Une sculpture ne vole pas, elle est volée : **a été** + participe, accordé avec une sculpture.') },
        { a: 'avait été réalisée', o: ['avait été réalisée', 'avait réalisé', 'avait été réalisé'], why: b('**Par** l’artiste: she did it. The participle agrees with l’œuvre, feminine.', '**Par** l’artiste : c’est elle qui agit. Le participe s’accorde avec l’œuvre, au féminin.') },
        { a: 'était exposée', o: ['était exposée', 'exposait', 'était exposé'], why: b('A situation in the past: être in the **imparfait**. Elle is the sculpture.', 'Une situation du passé : être à l’**imparfait**. Elle, c’est la sculpture.') },
        { a: 'a été retrouvée', o: ['a été retrouvée', 'a retrouvé', 'a été retrouvé'], why: b('Someone found the window open: passive, in the feminine.', 'Quelqu’un a retrouvé la fenêtre ouverte : passif, au féminin.') },
        { a: 'ont été relevées', o: ['ont été relevées', 'ont relevé', 'a été relevée'], why: b('Des traces is plural: **ont été** relev**ées**.', 'Des traces est au pluriel : **ont été** relev**ées**.') },
        { a: 'a été interrogé', o: ['a été interrogé', 'a interrogé', 'a été interroger'], why: b('**Par** la sergente: she asks the questions. After été, the participle, never the infinitive.', '**Par** la sergente : c’est elle qui pose les questions. Après été, le participe, jamais l’infinitif.') },
      ],
      learn: b('**Un fait divers** is a small news story: a theft, an accident, a strange event. In the paper, they share one page: **les faits divers**.', '**Un fait divers** est une petite nouvelle du jour : un vol, un accident, un événement étrange. Le journal les réunit sous le titre **Faits divers**.'),
    },
    {
      kind: 'categorize', prompt: b('Rita opens her notebook. Être is everywhere, but is it always a passive?', 'Rita ouvre son carnet. Être est partout, mais est-ce toujours un passif ?'),
      buckets: [b('Active', 'Actif'), b('Passive', 'Passif')],
      items: [
        { text: 'La galerie est surveillée.', bucket: 1 }, { text: 'La police est arrivée à 8 heures.', bucket: 0 },
        { text: 'Les visiteurs sont partis.', bucket: 0 }, { text: 'Les témoins sont interrogés.', bucket: 1 },
        { text: 'Rita est montée sur le toit.', bucket: 0 }, { text: 'L’artiste est attendue demain.', bucket: 1 },
        { text: 'Le gardien a été réveillé.', bucket: 1 }, { text: 'Un socle est tombé.', bucket: 0 },
      ],
      explain: b('Arriver, partir, monter and tomber take être in the passé composé: they are active. Test: can you add « par quelqu’un »? La galerie est surveillée **par quelqu’un**: passive.', 'Arriver, partir, monter et tomber se conjuguent avec être au passé composé : ils sont actifs. Le test : ajoutez « par quelqu’un ». La galerie est surveillée **par quelqu’un** : passif.'),
      learn: b('**Être** + participle has two meanings. Elle est **sortie**: she went out. Elle est **suivie**: someone is following her.', '**Être** + participe a deux sens. Elle est **sortie** : c’est elle qui agit. Elle est **suivie** : quelqu’un la suit.'),
    },
    {
      kind: 'table', prompt: b('Now help Rita write her notes in the passive.', 'Aidez maintenant Rita à écrire ses notes au passif.'),
      cols: [b('Active', 'Actif'), b('Passive', 'Passif'), b('The missing verb', 'Le verbe qui manque')],
      rows: [
        ['Rita interroge le gardien.', 'Le gardien … par Rita.', { a: ['est interrogé'] }],
        ['Un enfant a trouvé un indice.', 'Un indice … par un enfant.', { a: ['a été trouvé'] }],
        ['Un expert étudiera les traces.', 'Les traces … par un expert.', { a: ['seront étudiées'] }],
        ['Une caméra surveillait la salle.', 'La salle … par une caméra.', { a: ['était surveillée'] }],
        ['Rita va résoudre l’affaire.', 'L’affaire … par Rita.', { a: ['va être résolue'] }],
        ['On peut éviter ces vols.', 'Ces vols …', { a: ['peuvent être évités'] }],
      ],
      why: b('Put **être** in the tense of the active verb, then add the participle, agreeing with the new subject.', 'Mettez **être** au temps du verbe actif, puis ajoutez le participe, accordé avec le nouveau sujet.'),
      learn: b('With two verbs, only the second one becomes passive: elle va **être vendue**, il doit **être réparé**.', 'Avec deux verbes, seul le second passe au passif : elle va **être vendue**, il doit **être réparé**.'),
    },
    {
      kind: 'talk', who: 'Rita Gagnon', prompt: b('Rita questions Henri, the night guard. Answer for him.', 'Rita interroge Henri, le gardien de nuit. Répondez à sa place.'),
      scene: b('Henri has not slept much. Or perhaps he has.', 'Henri n’a pas beaucoup dormi. Ou peut-être que si.'),
      turns: [
        { them: 'Racontez-moi. Il était quelle heure ?' },
        { say: ['Six heures. J’ai été réveillé par un drôle de bruit.', 'Six heures. J’ai réveillé par un drôle de bruit.', 'Six heures. J’ai été réveiller par un drôle de bruit.'], why: b('The noise woke him: **être** + participle + **par**.', 'C’est le bruit qui l’a réveillé : **être** + participe + **par**.') },
        { them: 'Réveillé ? Bon, passons. Et la porte ?' },
        { say: ['Elle n’a pas été forcée.', 'Elle n’a pas forcé.', 'Elle n’a pas été forcé.'], why: b('Nobody forced the door: passive, and the participle agrees with elle.', 'Personne n’a forcé la porte : passif, et le participe s’accorde avec elle.') },
        { them: 'La caméra marchait, au moins ?' },
        { say: ['Oui, le voleur a été filmé. Il portait un masque noir !', 'Oui, le voleur est été filmé. Il portait un masque noir !', 'Oui, le voleur a été filmer. Il portait un masque noir !'], why: b('Être takes **avoir**: il **a été** filmé.', 'Être se conjugue avec **avoir** : il **a été** filmé.') },
        { them: 'Il manque autre chose ?' },
        { say: ['Oui, on m’a pris mes biscuits !', 'Oui, j’ai été pris mes biscuits !', 'Oui, mes biscuits m’ont pris !'], why: b('Prendre quelque chose **à** quelqu’un: the person cannot be the subject of the passive. Use **on**.', 'Prendre quelque chose **à** quelqu’un : la personne ne peut pas être le sujet du passif. Employez **on**.') },
        { them: 'Vos biscuits ? Et on les a mangés sur place ?' },
        { say: ['Oui, mais avant, ils ont été lavés dans l’évier !', 'Oui, mais avant, ils ont lavés dans l’évier !', 'Oui, mais avant, ils ont été laver dans l’évier !'], why: b('Someone washed the biscuits: **ont été lavés**. Strange, is it not?', 'Quelqu’un a lavé les biscuits : **ont été lavés**. Étrange, non ?') },
      ],
      learn: b('Something was stolen from you? Start with on: **On m’a volé** mon téléphone. **On m’a pris** mon sac.', 'On vous a dérobé quelque chose ? Commencez par on : **On m’a volé** mon téléphone. **On m’a pris** mon sac.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Rita rereads her report. Is the sentence right?', 'Rita relit son rapport. La phrase est-elle correcte ?'), choices: [b('Right', 'Correcte'), b('Wrong', 'Incorrecte')],
      items: [
        { fr: 'Le vol a été découvert par le gardien.', a: 0 },
        { fr: 'La statue a été volé.', a: 1, why: b('Agreement with la statue: vol**ée**.', 'Accord avec la statue : vol**ée**.') },
        { fr: 'J’ai été volé mon sac.', a: 1, why: b('**On m’a volé** mon sac.', '**On m’a volé** mon sac.') },
        { fr: 'La nouvelle est connue de tout le quartier.', a: 0, why: b('Connu **de**: de replaces par.', 'Connu **de** : de remplace par.') },
        { fr: 'La fenêtre a ouvert par le voleur.', a: 1, why: b('La fenêtre **a été ouverte** par le voleur.', 'La fenêtre **a été ouverte** par le voleur.') },
        { fr: 'Les visiteurs seront prévenus demain.', a: 0, why: b('Être in the future + participle.', 'Être au futur + participe.') },
        { fr: 'Le hall va être fermer lundi.', a: 1, why: b('After être, the participle: va être **fermé**.', 'Après être, le participe : va être **fermé**.') },
        { fr: 'L’enquête est menée par une sergente.', a: 0 },
        { fr: 'Il est été vu dans la cour.', a: 1, why: b('Il **a été** vu.', 'Il **a été** vu.') },
        { fr: 'On a entendu un bruit bizarre.', a: 0, why: b('On + active verb: someone heard it.', 'On + verbe actif : quelqu’un l’a entendu.') },
        { fr: 'Les photos ont été montrés à la presse.', a: 1, why: b('Agreement with les photos: montr**ées**.', 'Accord avec les photos : montr**ées**.') },
      ],
      learn: b('Être itself takes **avoir**: il **a été** vu, elle **avait été** prévenue. « Il est été » does not exist.', 'Le verbe être se conjugue avec **avoir** : il **a été** vu, elle **avait été** prévenue. « Il est été » n’existe pas.'),
    },
    {
      kind: 'rank', prompt: b('Rita sums up the case. Put the facts in order.', 'Rita résume l’affaire. Remettez les faits dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'La sculpture a été réalisée.', tr: 'The sculpture was made.' },
        { fr: 'Elle a été exposée dans le hall.', tr: 'It was shown in the hall.' },
        { fr: 'Elle a été volée pendant la nuit.', tr: 'It was stolen during the night.' },
        { fr: 'Le vol a été découvert au matin.', tr: 'The theft was discovered in the morning.' },
        { fr: 'Une enquête a été ouverte.', tr: 'An investigation was opened.' },
        { fr: 'Le coupable a été identifié.', tr: 'The culprit was identified.' },
      ],
      why: b('Six facts, and not one name: the passive tells what happened without saying who did it.', 'Six faits, et pas un seul nom : le passif raconte sans dire qui agit.'),
      learn: b('Headlines drop the verb être: « Un castor **volé** à Gatineau » means un castor **a été volé**.', 'Les titres de presse suppriment être : « Un castor **volé** à Gatineau » veut dire qu’un castor **a été volé**.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it another way, with the beginning you are given.', 'Dites-le autrement, avec le début proposé.'),
      rounds: [
        { from: '**On a prévenu** la directrice.', start: 'La directrice', answers: ['a été prévenue'], why: b('On disappears, and the participle agrees with la directrice.', 'On disparaît, et le participe s’accorde avec la directrice.') },
        { from: 'Les billets **seront remboursés**.', start: 'On', answers: ['remboursera les billets'], why: b('The same tense, the future: on **remboursera**.', 'Le même temps, le futur : on **remboursera**.') },
        { from: 'Des poils gris **ont été trouvés** dans la cour.', start: 'On', answers: ['a trouvé des poils gris dans la cour', 'a trouvé dans la cour des poils gris'], why: b('Passé composé on both sides: on **a trouvé**.', 'Passé composé des deux côtés : on **a trouvé**.') },
        { from: 'Un animal **a mangé** le castor !', start: 'Le castor', answers: ['a été mangé par un animal'], why: b('The animal acts: it comes after **par**.', 'C’est l’animal qui agit : il vient après **par**.') },
      ],
      learn: b('**On** can be a thief, the town hall, everybody or us: **On** a volé mon vélo. **On** répare la rue. **On** y va !', '**On** peut être un voleur, la mairie, tout le monde ou nous : **On** a volé mon vélo. **On** répare la rue. **On** y va !'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('Saturday, front page. Complete the end of the story.', 'Samedi, à la une. Complétez la fin de l’histoire.'),
      text: 'Le voleur masqué enfin identifié\n\nGatineau. L’affaire du castor en sucre ___ hier soir. Le coupable ___ dans la cour de la galerie, endormi sous un banc, le ventre bien rond.\n\n« ___ cherchait un homme masqué », raconte la sergente Rita Gagnon en riant. La caméra montrait bien un masque noir. Mais c’était celui d’un raton laveur ! Attiré ___ l’odeur du sucre, l’animal était entré par la petite fenêtre du sous-sol.\n\nIl ___ à la campagne ce matin, loin des galeries d’art.\n\nL’artiste, elle, garde le sourire : « Mes œuvres sont souvent regardées, parfois achetées. C’est la première fois qu’une sculpture ___ par un visiteur ! »\n\nUn nouveau castor ___ samedi prochain. Il sera en bois.',
      gaps: [
        { a: 'a été résolue', o: ['a été résolue', 'a résolu', 'a été résolu'], why: b('Someone solved the case: passive, agreeing with l’affaire.', 'Quelqu’un a résolu l’affaire : passif, accordé avec l’affaire.') },
        { a: 'a été découvert', o: ['a été découvert', 'a découvert', 'a été découverte'], why: b('Le coupable is masculine: a été **découvert**.', 'Le coupable est masculin : a été **découvert**.') },
        { a: 'On', o: ['On', 'Nous', 'Ils'], why: b('**On** means nous here, but its verb is in the singular: on cherchait.', '**On** veut dire nous ici, mais son verbe est au singulier : on cherchait.') },
        { a: 'par', o: ['par', 'de', 'pour'], why: b('The smell acts on the animal: attiré **par** l’odeur.', 'C’est l’odeur qui agit sur l’animal : attiré **par** l’odeur.') },
        { a: 'a été relâché', o: ['a été relâché', 'a relâché', 'est été relâché'], why: b('Someone set it free: **a été** + participle.', 'Quelqu’un l’a remis en liberté : **a été** + participe.') },
        { a: 'est dévorée', o: ['est dévorée', 'dévore', 'est dévoré'], why: b('**Par** un visiteur: passive, agreeing with une sculpture.', '**Par** un visiteur : passif, accordé avec une sculpture.') },
        { a: 'sera installé', o: ['sera installé', 'installera', 'a été installé'], why: b('**Samedi prochain**: être in the future + participle.', '**Samedi prochain** : être au futur + participe.') },
      ],
      learn: b('**Un raton laveur** is a raccoon. Word for word, a little rat that washes: it likes to dip its food in water.', '**Le raton laveur** doit son nom à une habitude : il trempe souvent sa nourriture dans l’eau, comme pour la laver.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Cette maison ___ en 1890 par un architecte belge.', options: ['a été construite', 'a construit', 'a été construit', 'avait construit'], point: b('Forming the passive', 'La formation du passif'), why: b('**Par** un architecte: passive, agreeing with cette maison.', '**Par** un architecte : passif, accordé avec cette maison.') },
      { task: 'gap', level: 'B1', fr: 'Les nouveaux élèves ___ demain matin par la directrice.', options: ['seront reçus', 'recevront', 'ont été reçus', 'ont reçu'], point: b('Tenses of the passive', 'Les temps du passif'), why: b('**Demain**: être in the future. **Par** la directrice: passive.', '**Demain** : être au futur. **Par** la directrice : passif.') },
      { task: 'same', level: 'B1', fr: '**On a réparé l’ascenseur** hier.', options: ['L’ascenseur a été réparé', 'L’ascenseur a réparé', 'L’ascenseur sera réparé', 'L’ascenseur est été réparé'], point: b('On and the passive', 'On et le passif'), why: b('On + passé composé becomes **a été** + participle.', 'On + passé composé devient **a été** + participe.') },
      { task: 'error', level: 'B1', fr: '[[Les tableaux volés]] [[ont retrouvés]] [[par un promeneur]] [[dans une forêt]].', answer: 1, fix: 'ont été retrouvés', point: b('Forming the passive', 'La formation du passif'), why: b('**Par** un promeneur: être is missing, ont **été** retrouvés.', '**Par** un promeneur : il manque être, ont **été** retrouvés.') },
      { task: 'situation', level: 'B1', fr: 'Votre vélo a disparu devant chez vous. Au commissariat, vous dites :', options: ['On m’a volé mon vélo.', 'J’ai été volé mon vélo.', 'Mon vélo a volé.', 'Je suis volé mon vélo.'], point: b('On m’a volé…', 'On m’a volé…'), why: b('Voler quelque chose **à** quelqu’un: start with **on**, or say mon vélo a été volé.', 'Voler quelque chose **à** quelqu’un : commencez par **on**, ou dites mon vélo a été volé.') },
      { task: 'gap', level: 'B1', fr: 'Nous sommes désolés, votre commande ___ avant vendredi.', options: ['ne peut pas être livrée', 'ne peut pas livrer', 'ne peut pas être livrer', 'ne peut pas livrée'], point: b('Two verbs in the passive', 'Le passif avec deux verbes'), why: b('Someone delivers the order: pouvoir + **être** + participle, agreeing with commande.', 'Quelqu’un livre la commande : pouvoir + **être** + participe, accordé avec commande.') },
    ],
  },
};

export default drill;

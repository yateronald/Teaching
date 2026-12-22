// B1 vocabulary, a story: Awa looks for a flat in Toulouse, and finds something better.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'louer-un-appartement',
  memo: {
    title: b('The money, the papers, the dates', 'L’argent, les papiers, les dates'),
    body: b(
      '**The people**: le propriétaire owns the home, le locataire rents it. Le garant pays if the tenant cannot.\n\n**The money**: le **loyer** every month, les **charges** (water, lift, cleaning), and at the start la **caution**, which you get back at the end. In the contract, its name is le **dépôt de garantie**.\n\n**The papers**: le **dossier** (your file), le **bail** (the contract), l’**état des lieux** (the condition of each room, on the first and the last day).\n\n**The dates**: on the first day you move in (**emménager**). To leave, you give your **préavis**.',
      '**Les personnes** : le propriétaire possède le logement, le locataire l’occupe et paie. Le garant paie si le locataire ne peut pas.\n\n**L’argent** : le **loyer** chaque mois, les **charges** (l’eau, l’ascenseur, le ménage), et au début la **caution**, que l’on récupère à la fin. Dans le contrat, elle s’appelle le **dépôt de garantie**.\n\n**Les papiers** : le **dossier** du candidat, le **bail** (le contrat), l’**état des lieux** (la description de chaque pièce, le premier et le dernier jour).\n\n**Les dates** : on **emménage** le premier jour. Pour partir, on donne son **préavis**.',
    ),
    table: {
      head: [b('Verb', 'Verbe'), b('Noun', 'Nom'), b('Meaning', 'Sens')],
      rows: [
        ['verser', 'une caution', b('to pay a deposit', 'donner une somme en garantie')],
        ['signer', 'un bail', b('to sign a lease', 'accepter le contrat')],
        ['faire', 'un état des lieux', b('to check the condition of the home', 'décrire le logement')],
        ['donner', 'son préavis', b('to give notice', 'annoncer son départ')],
        ['se porter', 'garant', b('to act as guarantor', 'promettre de payer pour quelqu’un')],
      ],
    },
    examples: [
      { fr: '690 euros, **charges comprises**.', note: b('The rent and the charges together. Without them: hors charges.', 'Le loyer et les charges ensemble. Sans elles : hors charges.') },
      { fr: 'Le studio est **meublé**.', note: b('There is furniture in it. Un immeuble is a building.', 'Il y a déjà des meubles. Un immeuble est un bâtiment.') },
      { fr: 'Elle vit en **colocation**.', note: b('She shares a home, and the rent, with other people.', 'Elle partage un logement et le loyer avec d’autres personnes.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'ad', prompt: b('Awa left Dakar four months ago to work as a nurse in Toulouse. She is looking for a home and finds this advert. Choose the right words.', 'Awa a quitté Dakar il y a quatre mois pour travailler comme infirmière à Toulouse. Elle cherche un logement et trouve cette annonce. Choisissez les bons mots.'),
      text: 'À LOUER, quartier Saint-Cyprien\n\nJoli deux-pièces ___ : lit, armoire, table et canapé.\n\n___ : 690 euros par mois, ___ comprises (eau, ascenseur).\n\n___ : 690 euros, rendus à la fin du contrat.\n\nPas de frais d’___ : vous louez directement à la propriétaire.\n\nPour ___ l’appartement, appelez Mme Teyssier après 18 heures.',
      gaps: [
        { a: 'meublé', o: ['meublé', 'immeuble', 'habillé'], why: b('There is already furniture: the flat is **meublé**. Un immeuble is a building.', 'Il y a déjà des meubles : le logement est **meublé**. Un immeuble est un bâtiment.') },
        { a: 'Loyer', o: ['Loyer', 'Loisir', 'Rente'], why: b('The money paid each month: **le loyer**. Une rente is an income, not a rent.', 'La somme payée chaque mois : **le loyer**. Une rente est un revenu que l’on reçoit.') },
        { a: 'charges', o: ['charges', 'dettes', 'fautes'], why: b('**Les charges** pay for the water, the lift, the cleaning of the building.', '**Les charges** paient l’eau, l’ascenseur, le ménage de l’immeuble.') },
        { a: 'Caution', o: ['Caution', 'Attention', 'Prudence'], why: b('**La caution** is a deposit: the owner gives it back at the end. To warn someone, say Attention !', '**La caution** est une garantie : la propriétaire la rend à la fin.') },
        { a: 'agence', o: ['agence', 'urgence', 'absence'], why: b('**Les frais d’agence**: what you pay to an estate agency. Here, there is none.', '**Les frais d’agence** : ce qu’on paie à une agence immobilière. Ici, il n’y en a pas.') },
        { a: 'visiter', o: ['visiter', 'inviter', 'assister'], why: b('**Visiter** is for a place. For a person, say rendre visite à.', 'On **visite** un lieu, mais on rend visite à une personne.') },
      ],
      learn: b('Everybody says **la caution**, but a French lease says **le dépôt de garantie**. In law, **la caution** is the guarantor, the person who promises to pay.', 'Tout le monde dit **la caution**, mais le bail dit **le dépôt de garantie**. En droit, **la caution** est la personne qui se porte garante.'),
    },
    {
      kind: 'match', prompt: b('Before she calls, Awa checks the words of the contract. Match them.', 'Avant d’appeler, Awa vérifie les mots du contrat. Associez-les à leur sens.'),
      pairs: [
        ['le bail', b('the lease', 'le contrat entre le propriétaire et le locataire')],
        ['le garant', b('the person who pays if you cannot', 'la personne qui paie si le locataire ne peut pas')],
        ['l’état des lieux', b('the written description of each room', 'il décrit chaque pièce, le premier et le dernier jour')],
        ['le préavis', b('the time between your notice and your departure', 'le délai entre l’annonce du départ et le départ')],
        ['la quittance', b('the rent receipt', 'elle prouve que le loyer est payé')],
        ['le dossier', b('the papers you give to the owner', 'il réunit les papiers du candidat')],
      ],
      learn: b('**Un bail, des baux**, like un travail, des travaux. In a contract, the owner is often called **le bailleur**.', '**Un bail, des baux**, comme un travail, des travaux. Dans un contrat, le propriétaire s’appelle souvent **le bailleur**.'),
    },
    {
      kind: 'talk', who: 'Mme Teyssier', prompt: b('Awa calls the owner. Answer for her.', 'Awa appelle la propriétaire. Répondez à sa place.'),
      scene: b('Awa has a permanent job at the hospital, and an uncle in Toulouse who trusts her.', 'Awa a un emploi stable à l’hôpital, et un oncle à Toulouse qui lui fait confiance.'),
      turns: [
        { them: 'Allô, oui ?' },
        { say: ['Bonjour, j’appelle pour l’annonce. L’appartement est toujours libre ?', 'Bonjour, j’appelle pour l’annonce. L’appartement est toujours gratuit ?', 'Bonjour, j’appelle pour l’annonce. L’appartement est toujours en liberté ?'], why: b('**Libre**: nobody has taken it. Gratuit is free of charge, en liberté is for a prisoner or an animal.', '**Libre** : personne ne l’a encore loué. Gratuit veut dire sans payer. En liberté se dit d’un prisonnier ou d’un animal.') },
        { them: 'Oui, mais j’ai déjà vingt demandes. Vous travaillez ?' },
        { say: ['Oui, je suis infirmière, en CDI. J’ai mes fiches de paie.', 'Oui, je suis infirmière, en CDI. J’ai mes billets de paie.', 'Oui, je suis infirmière, en CDI. J’ai mes notes de paie.'], why: b('**Une fiche de paie**, or un bulletin de salaire: the paper that shows what you earn.', '**Une fiche de paie**, ou un bulletin de salaire : le papier qui indique ce que l’on gagne.') },
        { them: 'Et si un jour vous ne pouvez pas payer le loyer ?' },
        { say: ['Mon oncle est d’accord pour se porter garant.', 'Mon oncle est d’accord pour se porter gérant.', 'Mon oncle est d’accord pour se porter gardien.'], why: b('**Se porter garant**: to promise to pay for someone. Un gérant runs a shop, un gardien watches a building.', '**Se porter garant** : promettre de payer pour quelqu’un. Un gérant dirige un magasin, un gardien surveille un immeuble.') },
        { them: 'Très bien. Vous avez des questions ?' },
        { say: ['Oui, quelle est la durée du bail ?', 'Oui, quelle est la durée du bal ?', 'Oui, quelle est la durée du palier ?'], why: b('**Le bail** is the contract. Un bal is an evening where people dance.', '**Le bail** est le contrat. Un bal est une soirée où l’on danse, et le palier est devant votre porte.') },
        { them: 'Un an. Et si vous voulez partir avant la fin ?' },
        { say: ['Je vous donnerai un mois de préavis.', 'Je vous donnerai un mois de prévision.', 'Je vous donnerai un mois de prévention.'], why: b('**Donner son préavis**: to announce that you are leaving, some time before.', '**Donner son préavis** : annoncer son départ quelque temps avant.') },
      ],
      learn: b('**Une fiche de paie** in France is often called **un talon de paie** in Québec. **Un bulletin de paie** is understood everywhere.', '**Une fiche de paie** en France s’appelle souvent **un talon de paie** au Québec. **Un bulletin de paie** se comprend partout.'),
    },
    {
      kind: 'categorize', prompt: b('Thirty people visit the flat. In the queue, everybody talks about renting. Who does what?', 'Trente personnes visitent l’appartement. Dans la file, tout le monde parle de location. Qui fait quoi ?'),
      buckets: [b('The tenant', 'Le locataire'), b('The owner', 'Le propriétaire')],
      items: [
        { text: 'payer le loyer', bucket: 0 }, { text: 'déposer un dossier', bucket: 0 }, { text: 'verser une caution', bucket: 0 }, { text: 'emménager', bucket: 0 }, { text: 'donner son préavis pour partir', bucket: 0 },
        { text: 'encaisser le loyer', bucket: 1 }, { text: 'choisir un candidat', bucket: 1 }, { text: 'rendre la caution', bucket: 1 }, { text: 'envoyer une quittance', bucket: 1 }, { text: 'mettre un logement en location', bucket: 1 },
      ],
      explain: b('Follow the money: the tenant **verse** the deposit and pays, the owner **encaisse** (receives) and gives it back.', 'Suivez l’argent : le locataire **verse** la caution et le loyer, le propriétaire **encaisse** le loyer et rend la caution.'),
      learn: b('**Louer** works in both directions. Je **loue** un studio: I am the tenant, or the owner! Only the context tells you.', '**Louer** marche dans les deux sens. Je **loue** un studio : je suis le locataire, ou bien le propriétaire ! Seul le contexte le dit.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Mme Teyssier has chosen a couple. Awa goes back to the adverts, and some are strange. Normal or suspicious?', 'Mme Teyssier a choisi un couple. Awa reprend les annonces, et certaines sont étranges. Normal ou suspect ?'), choices: [b('Normal', 'Normal'), b('Suspicious', 'Suspect')],
      items: [
        { fr: 'La caution est rendue après l’état des lieux de sortie.', a: 0 },
        { fr: 'Envoyez 300 euros aujourd’hui pour réserver la visite.', a: 1, why: b('A visit is free. Never pay before you have seen the place.', 'Une visite ne se paie pas. Ne versez rien avant d’avoir vu le logement.') },
        { fr: 'Je suis à l’étranger : versez la caution, je posterai les clés.', a: 1, why: b('A classic trick: no visit, no signature, and no keys.', 'Un piège classique : pas de visite, pas de signature, et pas de clés.') },
        { fr: 'Le candidat doit présenter ses trois dernières fiches de paie.', a: 0 },
        { fr: 'Donnez le code de votre carte bancaire pour compléter le dossier.', a: 1 },
        { fr: 'Les charges comprennent l’eau froide et l’entretien de l’ascenseur.', a: 0, why: b('**L’entretien**: the upkeep. These are usual charges.', '**L’entretien** : le nettoyage et les petites réparations. Ces charges sont habituelles.') },
        { fr: 'On vous remet les clés le jour où vous signez le bail.', a: 0, why: b('**Remettre** les clés: to hand them over.', '**Remettre** les clés : les donner en main propre.') },
        { fr: 'Maison de 140 m² avec piscine, en plein centre : 200 euros, charges comprises.', a: 1 },
        { fr: 'Payez un an de loyer en liquide, sans quittance.', a: 1, why: b('**En liquide**: in cash. You would have no proof.', '**En liquide** : avec des billets. Vous n’auriez aucune preuve.') },
        { fr: 'Le loyer se paie par virement, le 5 de chaque mois.', a: 0, why: b('**Un virement**: a bank transfer.', '**Un virement** : l’argent passe d’un compte à un autre.') },
      ],
      learn: b('**En liquide**, or **en espèces**: in cash. Always ask for **une quittance**: it proves that you have paid.', '**En liquide** ou **en espèces** : avec des billets et des pièces. Demandez toujours **une quittance** : elle prouve que vous avez payé.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('At the bakery, Awa sees a note written by hand. Complete it. Two words are not needed.', 'À la boulangerie, Awa voit un mot écrit à la main. Complétez-le. Deux mots sont en trop.'),
      text: 'Bonjour,\n\nJ’ai 71 ans et une maison trop grande pour moi. Je cherche une ___ pour partager la cuisine, le jardin et les bons moments.\n\nLa chambre est au premier étage. Le ___ est de 320 euros par mois, tout compris.\n\nJe ne demande pas de ___ : je préfère une personne de confiance à un oncle qui signe.\n\nMais je suis sérieuse ! Nous signerons un vrai ___ et nous ferons un ___ des lieux.\n\nEt si vous voulez partir, vous me prévenez un mois avant : c’est le ___ habituel.\n\nJe me couche tard et j’écoute du rap. Vous voilà prévenue !\n\nThérèse',
      bank: ['propriétaire', 'étage'],
      gaps: [
        { a: 'colocataire', why: b('**Une colocataire** shares a home with you. The owner here is Thérèse herself.', '**Une colocataire** partage un logement avec vous. La propriétaire, ici, c’est Thérèse.') },
        { a: 'loyer', why: b('320 euros a month: **le loyer**.', '320 euros par mois : c’est **le loyer**.') },
        { a: 'garant', why: b('The uncle who signs for you is **un garant**.', 'L’oncle qui signe pour vous est **un garant**.') },
        { a: 'bail', why: b('You sign **un bail**: a contract to rent a home.', 'On signe **un bail** : le contrat de location.') },
        { a: 'état', why: b('A set phrase: **un état des lieux**, the description of the home.', 'Une expression fixe : **un état des lieux**, la description du logement.') },
        { a: 'préavis', why: b('To announce it one month before: **un préavis** d’un mois.', 'On annonce son départ un mois avant : **un préavis** d’un mois.') },
      ],
      learn: b('**Un locataire** rents, **un colocataire** rents with you. Everybody says **un coloc**, and **une coloc** is also the shared flat.', '**Un locataire** loue, **un colocataire** loue avec vous. À l’oral, on dit **un coloc**, et **une coloc** peut aussi être le logement partagé.'),
    },
    {
      kind: 'rank', prompt: b('Awa visits, laughs a lot, and says yes. Put the life of a rental in order.', 'Awa visite, rit beaucoup et dit oui. Mettez la vie d’une location dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Je visite le logement.', tr: 'I visit the home.' },
        { fr: 'Je signe le bail.', tr: 'I sign the lease.' },
        { fr: 'J’emménage.', tr: 'I move in.' },
        { fr: 'Je donne mon préavis.', tr: 'I give notice.' },
        { fr: 'On fait l’état des lieux de sortie.', tr: 'We check the condition of the home before I leave.' },
        { fr: 'On me rend la caution.', tr: 'I get my deposit back.' },
      ],
      why: b('The deposit comes back last: the owner first compares the two **états des lieux**, the first day and the last day.', 'La caution revient en dernier : on compare d’abord les deux **états des lieux**, celui d’entrée et celui de sortie.'),
      learn: b('**Emménager** is to move in, **déménager** is to move house. Neither is **faire le ménage**, which is to clean.', '**Emménager**, c’est s’installer. **Déménager**, c’est changer de logement. **Faire le ménage**, c’est nettoyer : rien à voir !'),
    },
    {
      kind: 'rewrite', prompt: b('Awa writes to her brother in Dakar. Say it with the exact word. Its first letters are given.', 'Awa écrit à son frère, à Dakar. Dites-le avec le mot précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Samedi, je **me suis installée** chez Thérèse. (emm…)', start: 'Samedi, j’ai', answers: ['emménagé chez Thérèse'], why: b('**Emménager** goes with avoir: j’ai emménagé.', '**Emménager** se conjugue avec avoir : j’ai emménagé.') },
        { from: 'Nous **partageons le même logement**. (col…)', start: 'Nous vivons en', answers: ['colocation', 'coloc'], why: b('**Vivre en colocation**: to share a flat or a house.', '**Vivre en colocation** : partager un appartement ou une maison.') },
        { from: 'Ma chambre **a déjà un lit, un bureau et une armoire**. (meu…)', start: 'Ma chambre est', answers: ['meublée', 'déjà meublée'], why: b('Une chambre is feminine: **meublée**.', 'Le mot chambre est féminin : **meublée**.') },
        { from: 'Pour 320 euros par mois, Thérèse me **donne** une belle chambre. (lou…)', start: 'Pour 320 euros par mois, Thérèse me', answers: ['loue une belle chambre'], why: b('She lets a room to me: elle me **loue** une chambre.', 'Je paie un loyer, donc elle ne me la donne pas : elle me la **loue**.') },
        { from: 'L’eau et le chauffage sont **dans le prix**. (com…)', start: 'L’eau et le chauffage sont', answers: ['compris', 'compris dans le prix', 'compris dans le loyer'], why: b('**Compris**: already in the price. The masculine plural does not change.', '**Compris** : déjà dans le prix. Au masculin pluriel, le mot ne change pas.') },
      ],
      learn: b('In France, **un deux-pièces** has a living room and a bedroom. In Québec, in **un trois et demie**, the half is the bathroom.', 'En France, **un deux-pièces** a un salon et une chambre. Au Québec, dans **un trois et demie**, la demie est la salle de bain.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Avant de signer le ___, Awa a lu chaque page avec Thérèse.', options: ['bail', 'loyer', 'garant', 'logement'], point: b('The papers', 'Les papiers'), why: b('A text with pages that you sign: **le bail**.', 'Un document avec des pages, que l’on signe : **le bail**.') },
      { task: 'same', level: 'B1', fr: 'Avant d’arriver à Toulouse, Awa a **déménagé** trois fois en cinq ans.', options: ['changé de logement', 'fait le ménage', 'changé de travail', 'payé le loyer'], point: b('Moving in, moving house', 'Emménager, déménager'), why: b('**Déménager**: to leave a home for another one. Faire le ménage is to clean.', '**Déménager** : quitter un logement pour un autre. Faire le ménage, c’est nettoyer.') },
      { task: 'situation', level: 'B1', fr: 'Vous visitez un studio. Vous voulez savoir si l’eau et l’ascenseur sont déjà dans le prix. Vous demandez :', options: ['Les charges sont comprises ?', 'La caution est comprise ?', 'Les charges sont élevées ?', 'Le loyer est complet ?'], point: b('Rent, charges, deposit', 'Le loyer, les charges, la caution'), why: b('The water and the lift are **des charges**. Comprises: already in the price.', 'L’eau et l’ascenseur font partie **des charges**. Comprises : déjà dans le prix.') },
      { task: 'gap', level: 'B1', fr: 'Le studio était propre et en bon état : le propriétaire a rendu toute la ___ à son locataire.', options: ['caution', 'prudence', 'charge', 'location'], point: b('Rent, charges, deposit', 'Le loyer, les charges, la caution'), why: b('The money given back when everything is in good condition: **la caution**.', 'La somme rendue quand tout est en bon état : **la caution**.') },
      { task: 'gap', level: 'B1', fr: 'Pendant l’___ des lieux, on note chaque trou dans les murs.', options: ['état', 'étage', 'étape', 'été'], point: b('The papers', 'Les papiers'), why: b('**L’état des lieux** describes the condition of the home, room by room.', '**L’état des lieux** décrit le logement, pièce par pièce.') },
      { task: 'gap', level: 'B1', fr: 'Un an plus tard, Awa et Thérèse écrivent une annonce : « Nous cherchons un troisième ___ qui aime le rap. »', options: ['colocataire', 'propriétaire', 'gérant', 'garant'], point: b('The people', 'Les personnes'), why: b('They live together and want one more person: **un colocataire**.', 'Elles vivent ensemble et veulent une personne de plus : **un colocataire**.') },
    ],
  },
};

export default drill;

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Lost bags, misplaced keys, supermarket alarm mix-ups, and helpful passers-by appear constantly in TEF Writing Section A. This A2 course builds the exact urban vocabulary, civic-helper interactions, place prepositions, and object pronouns (le, la, lui, y) you need to write smooth 90-120 word neighborhood news stories.',
    'Sacs échangés, clés perdues, alarmes de magasin et entraide de quartier reviennent très souvent en Section A d’Expression Écrite du TEF. Ce cours A2 vous donne le vocabulaire urbain exact, les réactions des témoins, les prépositions de lieu et les pronoms (le, la, lui, y) pour rédiger un fait divers naturel de 90 à 120 mots.',
  ),
  outcomes: [
    b('Narrate everyday city incidents (bag swaps, shop alarms, fallen keys) using exact urban vocabulary', 'Raconter des incidents urbains du quotidien (sac échangé, alarme, clés) avec le lexique juste'),
    b('Avoid repeating nouns by placing direct and indirect pronouns (l’a rapporté, lui a rendu) accurately', 'Éviter les répétitions grâce aux pronoms COD et COI (l’a rapporté, lui a rendu) placés au bon endroit'),
    b('Use exact city prepositions (devant, au guichet, sur les rails, dans les vestiaires) in past narration', 'Employer les prépositions urbaines exactes (devant, au guichet, sur les rails) dans un récit au passé'),
    b('Write a complete 85-130 word urban lost-and-found continuation ready for TEF Section A', 'Rédiger une suite complète de 85 à 130 mots sur un incident urbain de type TEF Section A'),
  ],
};

const LEAD_CAFE: Doc = {
  look: 'article',
  title: b('Breve de quartier - Cafe de la Place (Bordeaux)', 'Brève de quartier - Café de la Place (Bordeaux)'),
  text: 'Hier midi, au café de la Place à Bordeaux, un étudiant pressé a payé son sandwich et a pris par erreur un sac à dos noir identique au sien, posé juste à côté de sa chaise…',
};

const LEAD_ALARM: Doc = {
  look: 'article',
  title: b('Faits divers - Supermarche du Boulevard (Laval)', 'Faits divers - Supermarché du Boulevard (Laval)'),
  text: 'Jeudi soir, vers 19 h 00, au supermarché du Boulevard à Laval, l’alarme des portes de sortie a soudain sonné fort alors qu’une famille sortait avec un grand chariot plein…',
};

const LEAD_TRAM: Doc = {
  look: 'article',
  title: b('Incident urbain - Arret Homme-de-Fer (Strasbourg)', 'Incident urbain - Arrêt Homme-de-Fer (Strasbourg)'),
  text: 'Ce matin, vers 8 h 20, à l’arrêt Homme-de-Fer de Strasbourg, un trousseau de clés attaché à un porte-clés jaune vif est tombé de la poche d’une cycliste juste sur les rails du tramway…',
};

const LEAD_POOL: Doc = {
  look: 'article',
  title: b('Chronique locale - Piscine Bellevue (Toulouse)', 'Chronique locale - Piscine Bellevue (Toulouse)'),
  text: 'Mardi après-midi, vers 16 h 30, à la piscine Bellevue de Toulouse, un nageur a remarqué une montre en or posée sur un banc des vestiaires vides…',
};

const LEAD_BOOKSTORE: Doc = {
  look: 'article',
  title: b('Insolite - Librairie du Quartier (Montreal)', 'Insolite - Librairie du Quartier (Montréal)'),
  text: 'Vendredi matin, vers 10 h 20, à la librairie du Quartier à Montréal, un livreur a entendu un téléphone sonner à l’intérieur d’un carton déjà fermé…',
};

const C = 'tef26-eea-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-02-l1-lost-and-found-scenes', 'tef26-eea-02-l1-objets-trouves-et-lieux'],
    b('Urban lost-and-found scenes & civic vocabulary', 'Objets trouvés, lieux de ville et entraide'),
    b('Master the everyday urban cast (vigile, employée du guichet, passant) and realistic mix-ups in A2 Section A stories.', 'Maîtriser les acteurs urbains (vigile, employée du guichet, passant) et les méprises réalistes du niveau A2.'),
    [
      b('Describe common city mix-ups (identical bags, misplaced keys, dropped phones)', 'Décrire les petits incidents urbains courants (sacs identiques, clés tombées, objets oubliés)'),
      b('Use exact civic-place phrases (à l’accueil, au poste de police, sur le trottoir)', 'Situer l’action avec précision (à l’accueil, au poste de police, sur le trottoir)'),
      b('Show how helpful passers-by or staff check ID and reunite owners quickly', 'Expliquer comment passants et employés vérifient l’identité pour retrouver le propriétaire'),
    ],
    12,
    [
      exam(
        b('Why urban lost-and-found topics appear constantly in TEF Section A', 'Pourquoi les objets trouvés reviennent si souvent au TEF Section A'),
        b(
          'Daily neighborhood stories (a swapped backpack at a café, a wallet near a bench, a ring in a locker room) are the most frequent **Section A prompts** at TEF A2-B1. Examiners love them because they naturally test **clear sequencing**, **polite everyday dialogue or reported action**, and **exact prepositions and pronouns** (*l’apporter à l’accueil*, *lui rendre son sac*).',
          'Les petites scènes urbaines (sac échangé au café, clés sur le quai, montre aux vestiaires) font partie des **sujets les plus fréquents** de la Section A du TEF. Le jury apprécie ces thèmes car ils testent naturellement **l’enchaînement des actions**, **l’entraide** et **les pronoms simples** (*l’apporter à l’accueil*, *lui rendre son sac*).',
        ),
      ),
      card(
        b('The three helpers in every urban news brief', 'Les trois acteurs utiles dans tout fait divers de ville'),
        b(
          'Whenever an incident happens in town, choose one realistic person to help move the story forward:\n• **Un(e) passant(e) attentif(ve)**: notices the fallen keys or swapped bag immediately.\n• **Un(e) employé(e) d’accueil / un vigile**: checks a receipt, ID card, or makes an announcement.\n• **Un agent de sécurité / policier municipal**: secures the area (tram tracks, shop exit) safely.',
          'Dans une scène urbaine, appuyez-vous sur un acteur crédible pour débloquer l’histoire :\n• **Un(e) passant(e) attentif(ve)** : remarque tout de suite les clés tombées ou le sac.\n• **Un(e) employé(e) d’accueil / un vigile** : vérifie un ticket ou passe une annonce.\n• **Un agent municipal / conducteur** : sécurise la zone (rails du tramway, porte du magasin).',
        ),
        {
          ex: [
            ['Le vigile a calmement vérifié le ticket de caisse à la sortie.', b('The security guard calmly checked the store receipt at the exit.', 'Action réaliste et simple lors d’une alarme.')],
            ['L’étudiant a rapporté le sac à dos au comptoir du café.', b('The student brought the backpack back to the café counter.', 'Retour logique de l’objet échangé.')],
          ],
        },
      ),
      flash(
        b('Essential urban incident & helper vocabulary', 'Vocabulaire des incidents urbains et objets trouvés'),
        [
          ['par erreur', b('by mistake', 'sans le vouloir, par confusion')],
          ['un passant / une passante', b('a passer-by', 'une personne qui marche dans la rue')],
          ['le vigile / l’agent de sécurité', b('the security guard', 'personne chargée de la sécurité du magasin')],
          ['le ticket de caisse', b('the store receipt', 'papier donné après le paiement')],
          ['faire une annonce au micro', b('to make a loudspeaker announcement', 'parler au micro dans un lieu public')],
          ['échanger', b('to swap / mix up', 'prendre une chose à la place d’une autre')],
        ],
      ),
      doc(
        LEAD_CAFE,
        b('In LEAD_CAFE, what logical problem occurs a few minutes later?', 'Dans l’amorce du Café de la Place, quel problème logique survient quelques minutes plus tard ?'),
        [
          b('The student opens the backpack in class, sees a camera and tourist map instead of his notebooks, and runs back to the café.', 'L’étudiant ouvre le sac en cours, voit un appareil photo et un plan de ville au lieu de ses cahiers, et court au café.'),
          b('The café owner throws both black backpacks into the garbage bin before closing.', 'Le patron du café jette les deux sacs noirs à la poubelle avant la fermeture.'),
          b('The student keeps the tourist’s backpack forever and forgets all about his homework.', 'L’étudiant garde le sac du touriste pour toujours et oublie ses cours.'),
          b('The café suddenly moves to another city during the lunch break.', 'Le café change subitement de ville pendant la pause de midi.'),
        ],
        {
          explain: b('Opening the wrong bag and finding someone else’s items (camera, travel guide) gives an immediate, believable reason to rush back and swap them.', 'Découvrir les affaires d’un touriste dans le sac explique aussitôt pourquoi l’étudiant revient d’urgence au café.'),
        },
      ),
      mc(
        P.best,
        [
          'Pendant ce temps, le touriste attendait inquiet devant le comptoir avec le vrai sac de l’étudiant.',
          'Pendant ce temps, le touriste mange deux croissants et oublie complètement son bagage.',
          'Alors le touriste était parti à l’aéroport sans regarder son sac noir.',
          'Le touriste a appelé la police parce qu’il voulait payer un autre sandwich.',
        ],
        {
          fr: 'Quelle phrase prépare le mieux les retrouvailles au café de Bordeaux ?',
          explain: b('Shows both owners waiting or searching for their real bag at the same café, using clean imparfait ("attendait inquiet").', 'Montre le second propriétaire qui attend au café, avec l’imparfait de situation exact (« attendait inquiet »).'),
        },
      ),
      sort(
        b('Sort each detail into Believable urban press detail or Too dramatic / off-tone for A2.', 'Classez : Détail urbain crédible ou Trop exagéré / hors-ton pour le TEF A2.'),
        [b('Believable urban detail', 'Détail urbain crédible'), b('Too dramatic / off-tone', 'Trop exagéré / hors-ton')],
        [
          ['Le serveur a vérifié le sac oublié et a trouvé un passeport.', 0],
          ['Une hélicoptère de secours a atterri sur la table du café.', 1],
          ['Les deux hommes ont éclaté de rire en voyant les deux sacs identiques.', 0],
          ['Le touriste a donné dix millions d’euros au serveur pour le remercier.', 1],
          ['La caissière a consulté les caméras ou le ticket pour comprendre l’erreur.', 0],
          ['Tout le quartier a organisé une fête géante pendant trois jours.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['identique à', b('identical to', 'exactement pareil que')],
          ['se rendre compte de', b('to realize', 'comprendre tout à coup une erreur')],
          ['rapporter', b('to bring back', 'ramener un objet au bon endroit')],
          ['un casier', b('a locker', 'petite armoire fermée dans une piscine ou une gare')],
          ['prouver', b('to prove', 'montrer avec une preuve que c’est vrai')],
        ],
      ),
      gap(
        P.completeText,
        'En arrivant à la faculté, l’étudiant s’est ___ compte de son erreur. Il a couru vers le café pour ___ le bon sac au touriste ___ .',
        [['rendu'], ['rapporter'], ['soulagé']],
        {
          choices: [
            ['rendu', 'donné', 'pris'],
            ['rapporter', 'oublier', 'fermer'],
            ['soulagé', 'cassé', 'identique'],
          ],
          explain: b('Se rendre compte (past participle: s’est rendu compte), rapporter (bring back), soulage (relieved).', '« S’est rendu compte », « rapporter » et « soulagé » forment une suite naturelle.'),
        },
      ),
      ord(
        P.order,
        'Les deux clients ont éclaté de rire en échangeant leurs sacs.',
        {
          tr: b('Both customers burst out laughing while swapping back their bags.', 'Les deux clients ont éclaté de rire en échangeant leurs sacs.'),
          extra: ['hier'],
          explain: b('Subject (Les deux clients) + verb (ont éclaté de rire) + simultaneous action (en échangeant leurs sacs).', 'Sujet + passé composé + gérondif simultané (« en échangeant »).'),
        },
      ),
      conj(
        'rendre',
        b('Passe compose (regular -re verb -> rendu)', 'Passé composé (verbe en -re -> rendu)'),
        [
          ['j’', 'ai rendu'],
          ['tu', 'as rendu'],
          ['il / elle', 'a rendu'],
          ['nous', 'avons rendu'],
          ['vous', 'avez rendu'],
          ['ils / elles', 'ont rendu'],
        ],
        {
          given: [0, 4],
          explain: b('All regular -re verbs (rendre, attendre, entendre) form past participles in -u: rendu, attendu, entendu.', 'Les verbes en -re prennent -u au participe passé : rendu, attendu, entendu.'),
        },
      ),
    ],
    [
      b('Anchor urban news stories in realistic local helpers: shop clerks, security guards, reception staff, or alert passers-by.', 'Appuyez vos récits sur des acteurs réalistes : caissier, vigile, agent d’accueil ou passant attentif.'),
      b('Keep reactions human and proportional: laughing at a mix-up, thanking warmly, or showing an ID/receipt.', 'Gardez des réactions simples et crédibles : rire d’une erreur, montrer un ticket, remercier chaleureusement.'),
      b('Master "se rendre compte de" and "rapporter à" for crisp A2 lost-and-found stories.', 'Maîtrisez « se rendre compte de » et « rapporter à » pour vos récits d’objets trouvés.'),
    ],
    [
      ['par erreur', b('by mistake / accidentally', 'sans le faire exprès')],
      ['un vigile', b('a store security guard', 'employé chargé de la surveillance d’un magasin')],
      ['se rendre compte', b('to realize', 'prendre conscience de quelque chose')],
      ['rapporter', b('to bring back', 'ramener à l’endroit d’origine')],
      ['un casier', b('a locker', 'coffre individuel dans un vestiaire')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-02-l2-pronouns-alarm-clinic', 'tef26-eea-02-l2-pronoms-et-alarmes'],
    b('Pronouns (le, la, lui, y) & store-alarm clinic', 'Pronoms (le, la, lui, y) et incidents de magasin'),
    b('Stop repeating the same lost noun in every sentence by using l’, la, lui, and y cleanly in store-alarm and lost-item scenes.', 'Éviter de répéter toujours le même objet grâce aux pronoms l’, la, lui et y dans les scènes de magasin.'),
    [
      b('Replace repeated nouns cleanly with direct/indirect object pronouns before the auxiliary', 'Remplacer les noms répétés par les pronoms COD/COI placés devant l’auxiliaire'),
      b('Tell apart direct objects (l’a vérifié) from indirect recipients (lui a demandé)', 'Distinguer le pronom COD (l’a vérifié) du pronom COI (lui a demandé)'),
      b('Solve realistic store-alarm misunderstandings politely in third-person press tone', 'Raconter avec tact et justesse un malentendu d’alarme de magasin'),
    ],
    12,
    [
      trap(
        b('The "Repeated Noun" & Pronoun-Position Trap', 'Le piège des répétitions lourdes et de la place du pronom'),
        b(
          'At A2, writing *"le vigile a regardé le sac, puis il a ouvert le sac, puis il a rendu le sac à la dame"* sounds choppy and mechanical. Replace the second and third mention with **le / la / l’** (*il l’a ouvert*) and **lui** (*il lui a rendu*). Always place the pronoun **right BEFORE avoir or être**: say *"il **l’a** ouvert"*, NEVER *"il a ouvert le"*.',
          'Écrire quatre fois *« le sac »* rend le texte lourd et enfantin. Remplacez les mentions suivantes par **le / la / l’** (*il l’a ouvert*) et **lui** (*il lui a rendu son sac*). Placez toujours le pronom **juste AVANT l’auxiliaire** : dites *« il **l’a** vérifié »*, jamais *« il a vérifié le »*.',
        ),
      ),
      tip(
        b('Quick A2 pronoun cheat-sheet for Section A', 'Mémo rapide des pronoms A2 pour la Section A'),
        b(
          '• **l’ / le / la** = replaces a thing or person directly (*Il **l’**a ramassé* = he picked **it** up).\n• **lui** = replaces **à + one person** (*Il **lui** a téléphoné*, *Elle **lui** a souri*).\n• **leur** = replaces **à + two or more people** (*Il **leur** a expliqué*).\n• **y** = replaces **in that place / inside it** (*Il **y** a découvert une carte*).',
          '• **l’ / le / la** = remplace un objet ou une personne sans préposition (*Il **l’**a ramassé*).\n• **lui** = remplace **à + une personne** (*Il **lui** a téléphoné*, *Elle **lui** a souri*).\n• **leur** = remplace **à + plusieurs personnes** (*Il **leur** a expliqué*).\n• **y** = remplace **dans ce lieu / dedans** (*Il **y** a trouvé un reçu*).',
        ),
      ),
      flash(
        b('Store-alarm & checkout vocabulary', 'Lexique d’alarme de magasin et de caisse'),
        [
          ['se déclencher', b('to go off / be triggered (alarm)', 'se mettre à sonner tout à coup')],
          ['une étiquette antivol', b('a security tag', 'petite puce collée sur un article')],
          ['la caissière / le caissier', b('the cashier', 'personne qui encaisse les achats')],
          ['désactiver', b('to deactivate / switch off', 'enlever l’effet d’une alarme ou d’une puce')],
          ['présenter ses excuses', b('to apologize', 'dire poliment qu’on est désolé')],
          ['gêné(e) / embarrassé(e)', b('embarrassed', 'mal à l’aise devant les autres clients')],
        ],
      ),
      doc(
        LEAD_ALARM,
        b('In LEAD_ALARM, what polite and realistic cause explains why the supermarket alarm rang?', 'Dans l’amorce du supermarché de Laval, quelle cause réaliste explique le déclenchement de l’alarme ?'),
        [
          b('The cashier forgot to deactivate a security tag on a small box inside the family’s paid bags.', 'La caissière avait oublié de désactiver une étiquette antivol sur un article pourtant bien payé.'),
          b('The alarm sounded because the family bought too many apples on a Thursday evening.', 'L’alarme a sonné parce que la famille avait acheté trop de pommes un jeudi soir.'),
          b('The security guard pressed the alarm button as a funny game for the children.', 'Le vigile a déclenché l’alarme volontairement pour faire rire les enfants.'),
          b('The family left without paying and ran ten kilometres home with the full cart.', 'La famille s’est enfuie en courant dix kilomètres avec le chariot plein.'),
        ],
        {
          explain: b('An un-deactivated security tag ("étiquette antivol non désactivée") despite a valid receipt is a classic, polite, believable urban misunderstanding.', 'Une étiquette antivol oubliée malgré le ticket de caisse est une cause réaliste et nuancée de fait divers.'),
        },
      ),
      mc(
        P.best,
        [
          'Le vigile s’est approché poliment de la famille et leur a demandé de montrer le ticket de caisse.',
          'Le vigile a crié très fort sur les parents et a pris tous leurs sacs sans parler.',
          'Le vigile a demandé à eux de montrer le ticket et il regarde dedans vite.',
          'Le vigile leur a donnés une amende avant de vérifier le chariot.',
        ],
        {
          fr: 'Quelle phrase emploie correctement le pronom « leur » et un ton réaliste ?',
          explain: b('"Leur a demandé" replaces "a demandé aux parents/à la famille (pl.)" cleanly before the auxiliary.', '« Leur a demandé » (sans s!) s’emploie correctement devant l’auxiliaire avec un ton calme et crédible.'),
        },
      ),
      sort(
        b('Sort each sentence by pronoun usage: Direct object (l’ / la) vs Indirect recipient (lui / leur).', 'Classez selon le pronom : COD (l’ / la) ou COI (lui / leur).'),
        [b('Direct object (l’ / la)', 'Pronom COD (l’ / la)'), b('Indirect recipient (lui / leur)', 'Pronom COI (lui / leur)')],
        [
          ['L’employée l’a désactivée avec son appareil.', 0],
          ['La directrice leur a présenté ses excuses.', 1],
          ['Le passant la lui a remise devant la porte.', 0],
          ['Le vigile lui a souri avec gentillesse.', 1],
          ['Les parents l’ont remerciée avant de partir.', 0],
          ['Il leur a expliqué la cause du bruit.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La mère de famille était gênée, mais le vigile ___ a parlé calmement. La caissière a repéré l’étiquette oubliée, ___ a désactivée et ___ a offert un petit bon d’achat.',
        [['lui'], ['l’'], ['leur']],
        {
          choices: [
            ['lui', 'la', 'leur'],
            ['l’', 'lui', 'y'],
            ['leur', 'les', 'y'],
          ],
          explain: b('Parler à la mère -> lui a parlé; désactiver l’étiquette (f.) -> l’a désactivée; offrir à la famille (pl.) -> leur a offert.', 'Parler à quelqu’un -> lui ; désactiver une étiquette -> l’ ; offrir aux membres de la famille -> leur.'),
        },
      ),
      ord(
        P.order,
        'La directrice du magasin leur a aussitôt présenté ses excuses.',
        {
          tr: b('The store manager immediately apologized to them.', 'La directrice du magasin leur a aussitôt présenté ses excuses.'),
          extra: ['jamais'],
          explain: b('Subject (La directrice du magasin) + pronoun (leur) + auxiliary + adverb (aussitôt) + participle (présenté) + object (ses excuses).', 'Place correcte : leur + a + aussitôt + présenté ses excuses.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un bon d’achat', b('a store voucher / gift coupon', 'petite réduction offerte par le magasin')],
          ['vérifier', b('to check / inspect', 'contrôler pour être certain')],
          ['souriant(e)', b('smiling / friendly', 'avec un visage aimable et rassurant')],
          ['sortir', b('to go out / exit', 'passer vers l’extérieur')],
          ['soulager', b('to relieve / reassure', 'calmer l’inquiétude de quelqu’un')],
        ],
      ),
      conj(
        'remettre',
        b('Passe compose (irregular participle remis, like mettre)', 'Passé composé (participe remis, comme mettre)'),
        [
          ['j’', 'ai remis'],
          ['tu', 'as remis'],
          ['il / elle', 'a remis'],
          ['nous', 'avons remis'],
          ['vous', 'avez remis'],
          ['ils / elles', 'ont remis'],
        ],
        {
          given: [0, 3],
          explain: b('Remettre (= to hand over / give back) uses avoir + remis. Example: "Il lui a remis ses clés."', 'Remettre forme son passé composé avec avoir + remis : « Il lui a remis le trousseau. »'),
        },
      ),
    ],
    [
      b('Place pronouns (le, la, l’, lui, leur, y) directly BEFORE avoir or être in passe compose.', 'Placez toujours les pronoms (le, la, l’, lui, leur, y) juste AVANT avoir ou être au passé composé.'),
      b('Use "lui" for one person ("lui a rendu") and "leur" (never *leurs!) before a verb for a family or group.', 'Utilisez « lui » pour une personne et « leur » (jamais *leurs !) pour un groupe devant un verbe.'),
      b('In store-alarm incidents, explain the missed security tag politely so the resolution feels calm and realistic.', 'Dans une histoire d’alarme, privilégiez l’étiquette oubliée suivie d’excuses polies.'),
    ],
    [
      ['se déclencher', b('to go off (alarm)', 'se mettre à sonner brusquement')],
      ['une étiquette antivol', b('a security tag', 'badge magnétique contre le vol')],
      ['désactiver', b('to deactivate', 'annuler le signal d’une étiquette')],
      ['présenter ses excuses', b('to apologize politely', 'demander pardon avec courtoisie')],
      ['gêné(e)', b('embarrassed', 'mal à l’aise devant les témoins')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-02-l3-tram-incident-dialogue', 'tef26-eea-02-l3-incident-tram-et-temoin'],
    b('Tram-track incident, witness call & prepositions', 'Incident de tramway, appel témoin et prépositions'),
    b('Coordinate a rapid street rescue on Strasbourg tram tracks with exact place prepositions, a witness call, and crisp A2 reporting.', 'Raconter une récupération de clés sur les rails du tram à Strasbourg avec prépositions exactes et appel témoin.'),
    [
      b('Read a street-transit incident under a timer and pick the safest realistic action', 'Analyser un incident près du tramway sous chrono et choisir la réaction la plus sûre'),
      b('Use accurate French place prepositions (sur les rails, à côté de, au bord du quai, devant)', 'Utiliser les prépositions de lieu exactes (sur les rails, au bord du quai, devant)'),
      b('Role-play a calm witness account in past tenses with a local reporter', 'Jouer le récit calme d’un témoin au passé avec un journaliste local'),
    ],
    13,
    [
      card(
        b('Safety & logic in street/transit Section A prompts', 'Sécurité et logique dans les amorces de rue et tramway'),
        b(
          'In `LEAD_TRAM`, keys drop **directly onto tram tracks** (`sur les rails`). A dangerous mistake in TEF stories is letting the cyclist jump blindly in front of an incoming tram! Instead, show **smart civic coordination**:\n• A witness alerts the **station agent** or waves to the **tram driver**.\n• The tram stops safely at the platform.\n• Using a **wooden stick / umbrella handle** or stepping down once clear, a helper picks up the bright yellow keychain.',
          'Dans l’amorce `Arrêt Homme-de-Fer`, les clés tombent **sur les rails**. Évitez de faire sauter la cycliste sans précaution devant un tramway ! Montrez une **entraide prudente** :\n• Un témoin prévient l’**agent** ou fait signe au **conducteur**.\n• Le tramway s’arrête en sécurité.\n• Quelqu’un récupère le porte-clés jaune (ou utilise un parapluie) avant de le rendre.',
        ),
      ),
      doc(
        LEAD_TRAM,
        b('Timed check: Which middle scene in LEAD_TRAM keeps the story safe, vivid, and realistic?', 'Sous chrono : quelle action intermédiaire reste à la fois sûre, vivante et réaliste ?'),
        [
          b('Seeing a tram approaching, a passer-by signaled the driver, who stopped for thirty seconds while a helper hooked the keys with an umbrella.', 'Voyant un tram arriver, un passant a fait signe au conducteur qui s’est arrêté trente secondes pour attraper les clés avec un parapluie.'),
          b('The cyclist picked up the tram herself and threw it onto the next street.', 'La cycliste a soulevé le tramway toute seule et l’a posé dans la rue voisine.'),
          b('Everyone stood watching for three hours until the city rebuilt the entire rail line.', 'Tout le monde a attendu trois heures pendant que la ville démontait les rails.'),
          b('The bright yellow keychain melted into the metal tracks before anyone looked down.', 'Le porte-clés jaune a immédiatement fondu sur les rails sans laisser de trace.'),
        ],
        {
          timer: 40,
          explain: b('Signaling the tram driver and retrieving keys safely with an umbrella is smart, visual, and completely believable.', 'Prévenir le conducteur et utiliser un parapluie est ingénieux, visuel et très crédible.'),
        },
      ),
      dlg(
        b('Radio witness interview: keys on the Strasbourg tracks', 'Interview radio d’un témoin : les clés sur les rails'),
        b('A local radio reporter speaks with the passer-by who helped rescue the cyclist’s keys at Homme-de-Fer.', 'Une journaliste radio interroge le passant qui a aidé à récupérer les clés à Homme-de-Fer.'),
        [['Journaliste', 'f2'], ['Témoin', 'm']],
        [
          [0, 'Bonjour monsieur, que s’est-il passé exactement quand la cycliste a perdu ses clés ?', 'Hello sir, what exactly happened when the cyclist dropped her keys?'],
          [1, {
            options: [
              'Elle s’est arrêtée au feu rouge devant le quai et son trousseau a glissé de sa poche jusque sur les rails.',
              'Elle a lancé ses clés contre le tramway parce qu’elle était très en colère.',
              'Je suis arrivé deux heures plus tard, donc la rue était déjà déserte.',
            ],
            explain: b('Explains naturally how the keys fell at a red light beside the platform ("devant le quai... sur les rails").', 'Explique simplement la chute au feu rouge avec les bonnes prépositions de lieu.'),
          }],
          [0, 'Et comment avez-vous évité tout danger avec le tramway qui arrivait ?', 'And how did you avoid any danger with the oncoming tram?'],
          [1, {
            options: [
              'J’ai levé la main pour prévenir le conducteur à temps, puis j’ai attrapé le porte-clés jaune avec le crochet de mon parapluie.',
              'J’ai couru sous le tramway en marche pour attraper les clés avec les dents.',
              'Personne n’a rien fait et le tramway a roulé sur les clés.',
            ],
            explain: b('Clear, safe, concrete A2 action using "pour + infinitif" and "avec le crochet de mon parapluie".', 'Geste prudent et concret exprimé avec « pour + infinitif » et des mots simples.'),
          }],
        ],
      ),
      dict(
        'Le passant a fait signe au conducteur devant le quai du tramway.',
        {
          voice: 'm',
          hint: b('Watch silent -ct- in conducteur and spelling of tramway.', 'Attention à conducteur et à l’orthographe de tramway.'),
        },
      ),
      mc(
        P.best,
        [
          'Le conducteur a souri, puis la cycliste a remercié les deux hommes avant de repartir vers son travail.',
          'Alors le tramway est resté bloqué toute la semaine à cause d’une petite clé.',
          'La cycliste a donné son vélo au passant et elle est rentrée à pied sous la pluie.',
          'Puis chacun est parti vite sans dire un seul mot ni merci.',
        ],
        {
          fr: 'Quelle chute termine cette scène strasbourgeoise de manière chaleureuse et naturelle ?',
          explain: b('Short delay ends with smiles, gratitude ("a remercié les deux hommes"), and resuming the morning commute.', 'Fin chaleureuse et réaliste : sourire du conducteur, remerciements et reprise de la route.'),
        },
      ),
      sort(
        b('Sort each prepositional phrase into Exact place (Where?) or Exact time (When?).', 'Classez : Lieu précis (Où ?) ou Moment précis (Quand ?).'),
        [b('Exact place (Where?)', 'Lieu précis (Où ?)'), b('Exact time (When?)', 'Moment précis (Quand ?)')],
        [
          ['au bord du trottoir', 0],
          ['à l’heure de pointe', 1],
          ['entre les deux rails', 0],
          ['pendant trente secondes', 1],
          ['devant la porte du magasin', 0],
          ['quelques instants plus tard', 1],
        ],
      ),
      gap(
        P.completeText,
        'Le trousseau brillait ___ les deux rails. Un homme s’est placé ___ le quai, a tendu son parapluie et ___ a remonté en quelques secondes.',
        [['entre'], ['sur'], ['l’']],
        {
          choices: [
            ['entre', 'dans', 'chez'],
            ['sur', 'sous', 'sans'],
            ['l’', 'lui', 'leur'],
          ],
          explain: b('Between the two rails (entre les deux rails), standing on the platform (sur le quai), direct pronoun for le trousseau (l’).', '« Entre » les rails, « sur » le quai, puis le pronom COD « l’ » pour « le trousseau ».'),
        },
      ),
      ord(
        P.order,
        'Un passant attentif a aussitôt fait signe au conducteur du tramway.',
        {
          tr: b('An alert passer-by immediately signaled the tram driver.', 'Un passant attentif a aussitôt fait signe au conducteur du tramway.'),
          extra: ['souvent'],
          explain: b('Subject (Un passant attentif) + auxiliary + adverb + verb phrase (aussitôt fait signe) + indirect object (au conducteur du tramway).', 'Expression « faire signe à quelqu’un » avec « aussitôt » entre l’auxiliaire et le participe.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire signe à', b('to wave / signal to', 'bouger la main pour attirer l’attention')],
          ['au feu rouge', b('at the red traffic light', 'devant le signal d’arrêt')],
          ['glisser de', b('to slip out of', 'tomber doucement hors d’une poche')],
          ['un trousseau de clés', b('a bunch / set of keys', 'plusieurs clés réunies sur un anneau')],
          ['repartir', b('to set off again', 'reprendre sa route')],
        ],
      ),
      conj(
        'voir',
        b('Passe compose (irregular participle vu)', 'Passé composé (participe irrégulier vu)'),
        [
          ['j’', 'ai vu'],
          ['tu', 'as vu'],
          ['il / elle', 'a vu'],
          ['nous', 'avons vu'],
          ['vous', 'avez vu'],
          ['ils / elles', 'ont vu'],
        ],
        {
          given: [0, 3],
          explain: b('Voir takes avoir + vu (short one-syllable participle). Useful for witnesses: "Un passant a vu les clés tomber."', 'Voir se conjugue avec avoir + vu : très utile pour introduire un témoin (« Un passant a vu... »).'),
        },
      ),
    ],
    [
      b('Show safe, smart civic reactions in street/transit incidents (signaling the driver, using an umbrella, calling an attendant).', 'Privilégiez des gestes prudents et astucieux dans la rue (faire signe au conducteur, appeler un agent).'),
      b('Combine place prepositions (sur les rails, au bord du quai, devant le feu) for crystal-clear mental images.', 'Précisez toujours l’espace (sur les rails, au bord du quai, devant la vitrine).'),
      b('Remember short irregular participles like vu (voir) and remis (remettre) in past-tense stories.', 'Vérifiez les participes courts comme « vu » et « remis » dans vos phrases au passé.'),
    ],
    [
      ['faire signe à', b('to signal / wave at', 'attirer l’attention par un geste')],
      ['un trousseau de clés', b('a keyring / bunch of keys', 'ensemble des clés sur un anneau')],
      ['au bord du quai', b('at the edge of the platform', 'tout près du bord du trottoir de tram')],
      ['glisser de', b('to slip out of', 'tomber par inadvertance d’un sac ou d’une poche')],
      ['repartir', b('to head off again', 'reprendre son chemin')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-02-l4-pool-workshop-drafting', 'tef26-eea-02-l4-atelier-piscine-toulouse'],
    b('Workshop: locker-room find & 85-130 word draft', 'Atelier : montre aux vestiaires et suite rédigée'),
    b('Combine civic action, announcement verbs, and pronoun flow on the Toulouse pool lead, then write a 85-130 word continuation.', 'Enchaîner geste honnête, annonce au micro et pronoms sur la brève de Toulouse avant de rédiger 85 à 130 mots.'),
    [
      b('Verify ownership politely in a public-building story (gravure, description, ID)', 'Vérifier l’identité du propriétaire avec tact dans un lieu public'),
      b('Fix missing agreements and weak connectors before typing your Section A draft', 'Corriger accords oubliés et charnières faibles avant la rédaction'),
      b('Write a complete 85-130 word continuation of the Toulouse pool lead', 'Rédiger une suite complète de 85 à 130 mots pour la brève de Toulouse'),
    ],
    13,
    [
      tip(
        b('Why verification details make lost-and-found stories shine', 'Pourquoi le détail de vérification rend le récit crédible'),
        b(
          'When someone claims a lost watch, phone, or ring at a reception desk, add **one tiny proof check**! At A2, one sentence like *"Il a prouvé que la montre lui appartenait grâce à son prénom gravé"* or *"Il a décrit la coque bleue"* instantly makes your story feel like real journalism.',
          'Quand le propriétaire vient chercher une montre, un téléphone ou une bague à l’accueil, ajoutez **une petite vérification** ! Une phrase simple comme *« Il a prouvé que la montre lui appartenait grâce à son prénom gravé »* donne aussitôt de la valeur à votre texte.',
        ),
      ),
      doc(
        LEAD_POOL,
        b('Which sequence gives LEAD_POOL the most logical and complete 3-paragraph story?', 'Quel enchaînement offre l’histoire la plus logique en 3 paragraphes pour la piscine Bellevue ?'),
        [
          b('Swimmer waits briefly -> brings the gold watch to reception -> clerk logs it & calls on the PA system -> worried owner proves engraving and thanks him.', 'Le nageur attend un peu -> confie la montre à l’accueil -> l’employée fait une annonce au micro -> le propriétaire prouve son prénom gravé et le remercie.'),
          b('Swimmer throws the watch into the deep pool -> goes home -> never tells the staff.', 'Le nageur jette la montre dans le grand bassin -> rentre chez lui -> ne prévient personne.'),
          b('Swimmer sells the gold watch outside the building to buy five swim caps.', 'Le nageur vend la montre en or devant la porte pour acheter cinq bonnets de bain.'),
          b('The pool empties all the water out to search for the owner inside the lockers.', 'La piscine vide toute l’eau des bassins pour chercher le propriétaire dans les casiers.'),
        ],
        {
          explain: b('Waiting briefly -> handing to reception -> loudspeaker announcement -> verifying an engraving forms an ideal A2 arc.', 'Attendre un peu, déposer à l’accueil, passer une annonce puis vérifier la gravure constitue un récit exemplaire.'),
        },
      ),
      mc(
        P.best,
        [
          'Comme personne n’apparaissait, il a pris la montre avec soin et l’a apportée directement à l’accueil.',
          'Comme personne n’a apparu, il prend la montre et apporte elle vite au bureau.',
          'Il n’y avait pas personne, alors il a mis la montre dans sa poche pour partir.',
          'Personne ne répond, donc il a attendu pendant deux jours devant la piscine.',
        ],
        {
          fr: 'Quelle phrase relie correctement l’imparfait, le passé composé et le pronom « l’ » ?',
          explain: b('"Comme personne n’apparaissait" (imparfait background) + "il a pris... et l’a apportée" (feminine past participle agreement with preceding l’ = la montre!).', 'Imparfait de situation (n’apparaissait), puis passé composé avec accord féminin (« l’a apportée » = la montre).'),
        },
      ),
      sort(
        b('Sort each phrase into Public-building action or Proof & emotional closing.', 'Classez : Démarche au bâtiment public ou Preuve et émotion finale.'),
        [b('Public-building action', 'Démarche au bâtiment public'), b('Proof & emotional closing', 'Preuve et émotion finale')],
        [
          ['enregistrer l’objet dans le cahier des objets trouvés', 0],
          ['prouver grâce à son prénom gravé', 1],
          ['faire une annonce claire au micro', 0],
          ['remercier chaleureusement le nageur honnête', 1],
          ['attendre dix minutes près des casiers', 0],
          ['repartir avec un grand sourire soulagé', 1],
        ],
      ),
      gap(
        P.completeText,
        'L’employée du guichet ___ l’objet dans un cahier. Juste après, elle a fait une annonce ___ pour ___ tous les visiteurs du bâtiment.',
        [['a enregistré'], ['au micro'], ['prévenir']],
        {
          choices: [
            ['a enregistré', 'enregistre', 'avait enregistrée'],
            ['au micro', 'sur les rails', 'en erreur'],
            ['prévenir', 'oublier', 'échanger'],
          ],
          explain: b('Logged the item (a enregistré), over the PA microphone (au micro), to alert (pour prévenir).', '« A enregistré » l’objet, « au micro », « pour prévenir » les visiteurs.'),
        },
      ),
      ord(
        P.order,
        'Il a prouvé que la montre lui appartenait grâce à son prénom gravé.',
        {
          tr: b('He proved that the watch belonged to him thanks to his engraved first name.', 'Il a prouvé que la montre lui appartenait grâce à son prénom gravé.'),
          extra: ['toujours'],
          explain: b('Main clause (Il a prouvé que) + ownership (la montre lui appartenait) + proof (grâce à son prénom gravé).', 'Proposition « prouver que » + imparfait d’appartenance (« lui appartenait ») + cause positive (« grâce à »).'),
        },
      ),
      conj(
        'prendre',
        b('Passe compose (irregular participle pris)', 'Passé composé (participe irrégulier pris)'),
        [
          ['j’', 'ai pris'],
          ['tu', 'as pris'],
          ['il / elle', 'a pris'],
          ['nous', 'avons pris'],
          ['vous', 'avez pris'],
          ['ils / elles', 'ont pris'],
        ],
        {
          given: [0, 3],
          explain: b('Prendre takes avoir + pris (watch the silent -s!). Same family: apprendre -> appris, comprendre -> compris.', 'Prendre forme son passé composé avec avoir + pris (-s final muet).'),
        },
      ),
      pairs(
        P.match,
        [
          ['appartenir à', b('to belong to', 'être la propriété de quelqu’un')],
          ['gravé(e)', b('engraved (with a name/date)', 'inscrit dans le métal')],
          ['avec soin', b('carefully / gently', 'en faisant bien attention')],
          ['les vestiaires', b('the locker / changing rooms', 'salle où l’on se change à la piscine')],
          ['enregistrer', b('to log / record in a register', 'noter officiellement sur une liste')],
        ],
      ),
      mc(
        P.best,
        [
          b('Did she use "l’" correctly before "apporter" (l’a apportée) and keep every action in past tenses?', 'A-t-elle bien placé « l’ » devant l’auxiliaire et gardé tout le texte au passé ?'),
          b('Did she invent three dragons inside the locker room to surprise the reader?', 'A-t-elle inventé des animaux fantastiques dans les vestiaires ?'),
          b('Did she repeat "montre en or" twelve times to reach 90 words?', 'A-t-elle répété douze fois « montre en or » pour atteindre 90 mots ?'),
          b('Did she stay under 60 words so the examiner reads faster?', 'Est-elle restée sous les 60 mots pour aller plus vite ?'),
        ],
        {
          fr: 'Quel critère permet d’évaluer positivement une copie d’atelier sur la piscine de Toulouse ?',
          explain: b('Correct pronoun placement, consistent past tenses, zero padding, and 85-130 words meet every A2 scoring target.', 'Pronoms bien placés, temps du passé cohérents et volume entre 85 et 130 mots assurent la réussite.'),
        },
      ),
      write(
        b('Workshop Task: Continue the Toulouse Pool lead (85-130 words)', 'Atelier : poursuivre la brève de la piscine Bellevue (85-130 mots)'),
        b(
          'Read the lead again:\n*"Mardi après-midi, vers 16 h 30, à la piscine Bellevue de Toulouse, un nageur a remarqué une montre en or posée sur un banc des vestiaires vides…"* \n\nWrite an 85-130 word continuation showing what the swimmer did, how staff helped, and how the owner proved the watch belonged to him.',
          'Relisez l’amorce :\n*« Mardi après-midi, vers 16 h 30, à la piscine Bellevue de Toulouse, un nageur a remarqué une montre en or posée sur un banc des vestiaires vides… »* \n\nRédigez une suite de 85 à 130 mots montrant le geste du nageur, l’aide de l’accueil et la preuve du propriétaire.',
        ),
        85,
        130,
        [
          b('Pick up directly from "...des vestiaires vides" without repeating the prompt', 'Reprendre juste après « ...des vestiaires vides » sans recopier l’amorce'),
          b('Include at least two pronouns (l’, lui, etc.) instead of repeating "la montre"', 'Utiliser au moins deux pronoms (l’, lui...) pour éviter de répéter « la montre »'),
          b('Add a simple ownership proof (grâce à son prénom gravé) inside 85-130 words', 'Ajouter une preuve simple de propriété dans un texte de 85 à 130 mots'),
        ],
        'D’abord, le nageur a attendu dix minutes près des casiers pour voir si le propriétaire revenait rapidement. Comme personne n’apparaissait, il a pris la montre avec soin et l’a apportée directement à l’accueil de la piscine.\n\nEnsuite, l’employée du guichet a enregistré l’objet dans le cahier des objets trouvés. Juste après, elle a fait une annonce claire au micro dans tout le bâtiment pour prévenir les visiteurs.\n\nHeureusement, un monsieur très inquiet est arrivé en courant cinq minutes plus tard. Il a prouvé que la montre lui appartenait grâce à son prénom gravé derrière et a remercié chaleureusement le nageur honnête.',
        {
          phrases: ['D’abord,', 'l’a apportée directement à l’accueil', 'Ensuite,', 'faire une annonce claire au micro', 'Heureusement,', 'lui appartenait grâce à'],
          modelNote: b('Look at the natural 101-word structure: waiting near lockers -> handing to reception -> PA announcement -> engraved proof + warm thanks.', 'Structure fluide de 101 mots : attente près des casiers -> dépôt à l’accueil -> annonce au micro -> preuve gravée et remerciements.'),
        },
      ),
    ],
    [
      b('Add a quick proof detail (engraved name, receipt, ID) whenever a lost item is returned at an office.', 'Ajoutez un détail de vérification (prénom gravé, ticket, carte) au moment de rendre un objet.'),
      b('Remember feminine agreement before "avoir" when l’ stands for a feminine noun ("l’a apportée" for la montre).', 'Accordez le participe quand « l’ » remplace un nom féminin (« l’a apportée » pour la montre).'),
      b('Use "grâce à + nom" to state positive reasons cleanly at A2 ("grâce à son prénom gravé").', 'Employez « grâce à + nom » pour introduire une cause positive (« grâce à son prénom gravé »).'),
    ],
    [
      ['appartenir (appartenait)', b('to belong to', 'être à quelqu’un')],
      ['gravé(e)', b('engraved', 'inscrit durablement sur un bijou ou une montre')],
      ['un guichet', b('a service counter / desk', 'comptoir d’accueil d’un lieu public')],
      ['faire une annonce au micro', b('to announce over the PA system', 'diffuser un message sonore dans le bâtiment')],
      ['grâce à', b('thanks to', 'par l’aide ou l’effet positif de')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-02-l5-graded-tef-assignment', 'tef26-eea-02-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Urban Incidents & Lost-and-Found', 'Devoir noté type TEF : incidents urbains et objets trouvés'),
    b('Pass a graded A2 TEF Section A assignment testing urban vocabulary, object pronouns, irregular past participles, dictation, and a full 85-130 word Montréal bookstore article.', 'Réussir un devoir noté type TEF A2 vérifiant lexique urbain, pronoms, participes passés, dictée et suite de 85 à 130 mots sur la librairie de Montréal.'),
    [
      b('Complete 8 graded urban-incident drills covering pronouns, prepositions, and past-tense forms', 'Réussir 8 exercices notés sur pronoms, prépositions et temps du passé urbains'),
      b('Choose the most coherent middle twist for the Montréal bookstore ringing-box prompt', 'Identifier le meilleur rebondissement pour la librairie de Montréal'),
      b('Write a proofread 85-130 word urban continuation ready for TEF A2-B1 scoring', 'Rédiger et vérifier une suite complète de 85 à 130 mots prête pour l’examen'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Urban Incidents (Section A, A2)', 'Devoir noté type TEF : incidents urbains (Section A, A2)'),
        b(
          '**2026 TEF Section A Rules**: Work through **8 graded exam drills** on pronouns, prepositions, irregular participles, and story logic, then write your **85-130 word continuation** for the Montréal bookstore story. Keep every action in past tenses, vary nouns with pronouns, and check word count before finishing.',
          '**Règles du devoir TEF Section A** : complétez **8 exercices notés** sur pronoms, prépositions, participes irréguliers et logique du récit, puis rédigez votre **suite de 85 à 130 mots** sur la librairie de Montréal. Gardez le passé tout du long et contrôlez votre compteur.',
        ),
      ),
      doc(
        LEAD_BOOKSTORE,
        b('Timed check: Which continuation matches the ringing parcel in LEAD_BOOKSTORE best?', 'Sous chrono : quelle explication convient le mieux au colis qui sonne à la librairie de Montréal ?'),
        [
          b('Delivery driver and manager cut the tape together and find a clerk’s phone that fell between two stacks of novels while packing parcels.', 'Le livreur et la gérante coupent le ruban adhésif et retrouvent le téléphone d’une vendeuse tombé entre deux piles de romans pendant l’emballage.'),
          b('The books inside the cardboard box started ringing because they were digital tablets disguised as paper.', 'Les livres en papier sonnaient tous seuls parce qu’ils avaient faim le vendredi matin.'),
          b('The delivery driver drove straight to Toronto without checking why the parcel was ringing.', 'Le livreur est parti tout de suite vers Toronto sans vérifier pourquoi la boîte sonnait.'),
          b('The manager threw the closed box into the snow outside the Montréal store.', 'La gérante a jeté le carton fermé dans la neige devant la porte du magasin.'),
        ],
        {
          timer: 40,
          explain: b('A clerk’s smartphone accidentally packed with novels while sealing parcels is funny, realistic, and ends cheerfully before the truck departs.', 'Le téléphone d’une vendeuse glissé par erreur lors de l’emballage des romans est drôle, logique et réaliste.'),
        },
      ),
      doc(
        LEAD_BOOKSTORE,
        b('Which detail must appear right after "...d’un carton déjà fermé..." to move the story naturally?', 'Quel détail doit arriver juste après « ...d’un carton déjà fermé... » pour lancer l’action ?'),
        [
          b('The surprised driver checked around the counter, realized the ring really came from inside the box, and called the store manager.', 'Le livreur surpris a regardé autour du comptoir, a compris que le bruit venait du carton et a appelé la responsable.'),
          b('Every Friday morning at 10:20, the bookstore sells novels and magazines in Montréal.', 'Chaque vendredi matin à 10 h 20, la librairie vend des romans et des revues à Montréal.'),
          b('In my view, bookstores should never let employees bring phones near cardboard boxes.', 'À mon avis, les librairies devraient interdire les téléphones près des cartons.'),
          b('First, let us check the weather forecast for Montreal this coming Friday afternoon.', 'D’abord, regardons la météo prévue à Montréal vendredi après-midi.'),
        ],
        {
          timer: 35,
          explain: b('Immediate surprise + calling the manager pushes the story forward without repeating the prompt or inserting personal opinions.', 'La surprise immédiate puis l’appel à la responsable lancent l’action sans répéter l’amorce ni donner d’opinion personnelle.'),
        },
      ),
      mc(
        P.best,
        [
          'Sans attendre, ils ont ouvert le ruban adhésif avec des ciseaux et y ont découvert un téléphone portable.',
          'Sans attendre, ils ouvrent le carton vite et trouvent dedans un téléphone portable.',
          'Ils ont pris des ciseaux et ils ont coupé le carton et ils ont vu un téléphone.',
          'Alors le téléphone a sauté hors de la boîte avant que personne ne l’ouvre.',
        ],
        {
          fr: 'Quelle phrase emploie correctement « y » et le passé composé sans répétition enfantine ?',
          explain: b('"Sans attendre" + passe compose ("ont ouvert... et y ont découvert") uses "y" (= inside the parcel) cleanly.', '« Sans attendre » + passé composé + pronom « y » (« y ont découvert ») est net et naturel.'),
        },
      ),
      gap(
        P.completeText,
        'La jeune vendeuse ___ de sa pause et a ___ de rire en voyant son appareil. Elle a remercié ses collègues de ___ sauvé à temps.',
        [['est rentrée'], ['éclaté'], ['l’avoir']],
        {
          choices: [
            ['est rentrée', 'a rentré', 'rentrait'],
            ['éclaté', 'tombé', 'rendu'],
            ['l’avoir', 'lui avoir', 'y avoir'],
          ],
          explain: b('Rentrer takes etre + feminine -e (est rentrée); éclater de rire (burst out laughing); direct pronoun l’ for le téléphone ("de l’avoir sauvé").', 'Accord féminin avec être (« est rentrée »), locution « éclater de rire », puis infinitif passé « de l’avoir sauvé ».'),
        },
      ),
      ord(
        P.order,
        'Ils ont trouvé le téléphone portable entre deux piles de romans.',
        {
          tr: b('They found the cell phone between two stacks of novels.', 'Ils ont trouvé le téléphone portable entre deux piles de romans.'),
          extra: ['jamais'],
          explain: b('Subject + verb (Ils ont trouvé) + object (le téléphone portable) + place (entre deux piles de romans).', 'Ordre simple S + V + COD + préposition de lieu « entre ».'),
        },
      ),
      conj(
        'comprendre',
        b('Passe compose (irregular participle compris, like prendre)', 'Passé composé (participe irrégulier compris)'),
        [
          ['j’', 'ai compris'],
          ['tu', 'as compris'],
          ['il / elle', 'a compris'],
          ['nous', 'avons compris'],
          ['vous', 'avez compris'],
          ['ils / elles', 'ont compris'],
        ],
        {
          given: [0, 3],
          explain: b('Comprendre takes avoir + compris (-s silent!). Useful when a character suddenly figures out what happened.', 'Comprendre suit prendre : avoir + compris (avec -s final).'),
        },
      ),
      dict(
        'Elle a remercié ses collègues devant le camion de livraison.',
        {
          voice: 'f',
          hint: b('Watch plural collègues (grave accent è) and livraison.', 'Attention au pluriel collègues (accent grave) et à livraison.'),
        },
      ),
      sort(
        b('Final pre-write check: Sort each pronoun sentence into Accurate A2 placement or Wrong placement / form.', 'Dernier contrôle : Pronom bien placé ou Erreur de pronom.'),
        [b('Accurate A2 placement', 'Pronom bien placé'), b('Wrong placement / form', 'Erreur de pronom')],
        [
          ['Il a appelé la responsable et lui a montré le carton.', 0],
          ['Il a ouvert le carton et a trouvé le téléphone dedans de lui.', 1],
          ['Elle a remercié ses collègues de l’avoir sauvé à temps.', 0],
          ['Le livreur a apporté le colis à elle sans attendre.', 1],
        ],
      ),
      write(
        b('Graded Capstone: Continue the Montréal Bookstore lead (85-130 words)', 'Devoir final : poursuivre la brève de la librairie de Montréal (85-130 mots)'),
        b(
          'Read the exam lead carefully:\n*"Vendredi matin, vers 10 h 20, à la librairie du Quartier à Montréal, un livreur a entendu un téléphone sonner à l’intérieur d’un carton déjà fermé…"* \n\nWrite a complete 85-130 word continuation explaining how the package was opened, whose phone it was, and how the scene ended cheerfully.',
          'Lisez attentivement le sujet d’examen :\n*« Vendredi matin, vers 10 h 20, à la librairie du Quartier à Montréal, un livreur a entendu un téléphone sonner à l’intérieur d’un carton déjà fermé… »* \n\nRédigez une suite complète de 85 à 130 mots expliquant l’ouverture du colis, à qui appartenait l’appareil et la fin joyeuse.',
        ),
        85,
        130,
        [
          b('Continues directly after "...un carton déjà fermé" without copying the prompt', 'Enchaîne juste après « ...un carton déjà fermé » sans recopier le début'),
          b('Uses clear urban action + prepositions (autour du comptoir, entre deux piles)', 'Emploie des repères de lieu précis (autour du comptoir, entre deux piles)'),
          b('Consistent past tenses (passe compose / imparfait), 85-130 words, cheerful closing', 'Temps du passé constants, 85 à 130 mots et chute souriante'),
        ],
        'Au début, le livreur surpris a regardé tout autour du comptoir, puis il a compris que le bruit venait vraiment de la boîte en carton. Il a aussitôt appelé la responsable du magasin qui était occupée dans le bureau du fond.\n\nSans attendre, ils ont ouvert le ruban adhésif avec des ciseaux. À l’intérieur, entre deux piles de romans, ils ont trouvé le téléphone portable d’une vendeuse qui préparait les colis le matin même.\n\nFinalement, la jeune employée est rentrée de sa pause et a éclaté de rire en voyant son appareil. Elle a remercié ses collègues de l’avoir sauvé avant le départ du camion.',
        {
          phrases: ['Au début,', 'aussitôt appelé', 'Sans attendre,', 'À l’intérieur,', 'Finalement,', 'a éclaté de rire'],
          modelNote: b('Notice how this 105-word model keeps all verbs in clean past tenses (a compris, était occupée, ont ouvert, préparait, est rentrée) with vivid everyday vocabulary.', 'Ce modèle de 105 mots garde tous les verbes au passé avec précision (a compris, était occupée, ont ouvert, préparait, est rentrée) dans un ton vif de brève locale.'),
        },
      ),
    ],
    [
      b('In lost-and-found twists, connect the clue directly to the workplace setting (books, parcels, lockers, receipts).', 'Reliez toujours le rebondissement au décor exact de l’amorce (colis, romans, casiers, caisse).'),
      b('Check feminine/masculine past-tense agreements with être ("est rentrée") and object pronouns ("l’avoir sauvé").', 'Contrôlez les accords avec être (« est rentrée ») et les pronoms (« de l’avoir sauvé »).'),
      b('Keep Section A cheerful, plausible, and tightly paced between 95 and 115 words.', 'Visez un récit crédible, souriant et bien rythmé entre 95 et 115 mots.'),
      b('Always save two minutes at the end to verify accents (-é, À, déjà, collègues) and word count.', 'Relisez deux minutes pour vérifier accents et nombre de mots.'),
    ],
    [
      ['un carton', b('a cardboard shipping box', 'boîte en papier épais pour expédier des objets')],
      ['le ruban adhésif', b('packing tape / sticky tape', 'bande collante qui ferme un colis')],
      ['une pile de romans', b('a stack of novels', 'plusieurs livres posés les uns sur les autres')],
      ['éclater de rire', b('to burst out laughing', 'rire soudain de bon cœur')],
      ['un colis', b('a parcel / package', 'paquet préparé pour la livraison')],
    ],
  ),
];

export default lessons;

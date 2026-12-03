import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French press articles, municipal notices, and official TEF documents rely heavily on passive constructions, natural passive alternatives (on, se faire, se voir, pronominal passive), impersonal turns (il s’agit de, il convient de, il reste à), and condensed noun-based headlines. Master both decoding these forms rapidly in Compréhension Écrite/Orale and weaving natural press syntax into your own Expression Écrite.',
    'Les articles de presse, avis municipaux et documents officiels du TEF recourent constamment à la voix passive, à ses équivalents naturels (on, se faire, se voir, passif pronominal), aux tournures impersonnelles (il s’agit de, il convient de, il reste à) et aux titres condensés. Apprenez à les décoder vite en compréhension et à les employer avec naturel à l’écrit.',
  ),
  outcomes: [
    b('Transform active press sentences into accurate passives across present, past, future, and conditional tenses', 'Passer de l’actif au passif en conservant le temps exact et l’accord du participe'),
    b('Avoid clunky passives using idiomatic on, se faire + infinitive, se voir + infinitive, and reflexive passives', 'Éviter les passifs lourds grâce à on, se faire + infinitif, se voir + infinitif et au passif pronominal'),
    b('Decode condensed French newspaper headlines and impersonal official notices in seconds', 'Décoder en quelques secondes les titres de presse condensés et les tournures impersonnelles officielles'),
    b('Write crisp, formal press briefs and policy recommendations using B1/B2 journalistic style', 'Rédiger brèves de presse et recommandations officielles dans un style journalistique fluide B1/B2'),
  ],
};

const DOC_OTTAWA: Doc = {
  look: 'notice',
  title: b('Ville d’Ottawa - Travaux rue Rideau', 'Ville d’Ottawa - Travaux rue Rideau'),
  text: 'AVIS DE CIRCULATION\nLa section comprise entre la rue Dalhousie et l’avenue King Edward a été fermée ce matin à 7 h afin de réparer une conduite souterraine. Pendant toute la durée du chantier, les autobus seront déviés par la rue George. La chaussée devrait être rouverte dès vendredi soir si la météo reste favorable.',
};

const DOC_TITRES: Doc = {
  look: 'article',
  title: b('Revue de presse - Titres du jour', 'Revue de presse - Titres du jour'),
  text: '1. « Hausse des loyers : une nouvelle aide accordée aux jeunes travailleurs »\n2. « Trois stations de métro évacuées ce matin suite à une fuite d’eau »\n3. « Projet de tramway contesté par les commerçants du centre-ville »\n\nEn bref : Adoptée hier soir en séance publique, la subvention municipale sera versée dès le mois prochain aux demandeurs admissibles.',
};

const DOC_GATINEAU: Doc = {
  look: 'notice',
  title: b('Ville de Gatineau - Avis aux résidents', 'Ville de Gatineau - Avis aux résidents'),
  text: 'COUPURE D’EAU PROGRAMMÉE\nIl est porté à la connaissance des habitants du secteur Hull qu’une coupure d’eau aura lieu jeudi de 8 h à 15 h. Il est vivement recommandé de constituer une réserve d’eau potable la veille. Durant l’intervention, il sera interdit de stationner devant les bouches d’incendie. Pour toute urgence, il convient de composer le 311.',
};

const DOC_PLAN_VELO: Doc = {
  look: 'article',
  title: b('Québec - Nouveau plan vélo adopté au conseil', 'Québec - Nouveau plan vélo adopté au conseil'),
  text: 'QUATRE NOUVEAUX AXES PROTÉGÉS DÈS L’AUTOMNE\nVoté à une large majorité lundi soir, le plan décennal de mobilité active prévoit que quarante kilomètres de pistes protégées seront aménagés avant trois ans. Bien que le projet ait été critiqué par certains automobilistes, il a été salué par les associations familiales et les écoles secondaires du secteur.',
};

const DOC_SECURITE_TRAVAIL: Doc = {
  look: 'notice',
  title: b('Note interne - Sécurité en entrepôt', 'Note interne - Sécurité en entrepôt'),
  text: 'CONSIGNES OBLIGATOIRES\nDepuis le 1er mars, le port du gilet haute visibilité est exigé dans toute la zone de chargement. Aucun colis ne doit être déposé devant les sorties de secours. De plus, il est rappelé que tout incident mineur doit être signalé le jour même au chef d’équipe. Les badges visiteurs sont remis uniquement à l’accueil principal.',
};

const C = 'tef26-gr-10';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-10-l1-passive-mechanics', 'tef26-gr-10-l1-mecanique-du-passif'],
    b('Passive Voice Mechanics & Agreement in Press Reports', 'Mécanique de la voix passive et accords en presse'),
    b('Master passive tense alignment (être + past participle), strict subject agreement, and par vs de.', 'Maîtriser le maintien des temps au passif, l’accord obligatoire avec le sujet et le choix entre par et de.'),
    [
      b('Keep the exact tense of the active verb by conjugating être (est, a été, était, sera, serait)', 'Conserver exactement le temps de l’actif grâce à la conjugaison de être'),
      b('Apply mandatory gender and plural agreement to every passive past participle', 'Accorder systématiquement le participe passé passif avec le sujet'),
      b('Distinguish action agents (par) from states, feelings, or surroundings (de)', 'Distinguer l’agent de l’action (par) de l’état ou du décor (de)'),
    ],
    12,
    [
      exam(
        b('Why passive structures dominate TEF reading and listening', 'Pourquoi la voix passive domine la presse et les avis du TEF'),
        b(
          'In TEF Compréhension Écrite and Orale, public notices and radio reports care more about **what happened to whom** than who acted (*La ligne a été fermée*, *Les dossiers seront traités*). Under exam pressure, candidates often misread **who performed the action** vs **who received it** unless they check **être + participle + par** carefully.',
          'Dans les avis officiels et journaux radio du TEF, l’accent porte sur **ce qui a été fait** plutôt que sur l’auteur (*La rue a été fermée*, *Les dossiers seront vérifiés*). Sous stress, beaucoup inversent sujet et auteur faute de repérer **être + participe + par**.',
        ),
      ),
      card(
        b('Active to passive: preserve the tense on être!', 'Actif -> Passif : gardez le temps sur être !'),
        b(
          'Whatever tense the active verb is in, put **être** in that exact same tense and add the **past participle agreeing with the new subject**. Note: use **par** for an action, but **de** after verbs of state, description, or emotion (*entouré de*, *couvert de*, *apprécié de*, *accompagné de*).',
          'Mettez simplement **être** au même temps que le verbe actif, puis ajoutez le **participe passé accordé avec le sujet**. Employez **par** pour introduire l’agent d’une action, mais **de** pour un état, un décor ou un sentiment (*entouré de*, *apprécié de*, *suivi de*).',
        ),
        {
          table: {
            head: [b('Tense', 'Temps'), b('Active', 'Voix active'), b('Passive', 'Voix passive')],
            rows: [
              [b('Présent', 'Présent'), 'La mairie adopte la loi.', 'La loi est adoptée par la mairie.'],
              [b('Passé composé', 'Passé composé'), 'La mairie a adopté la loi.', 'La loi a été adoptée par la mairie.'],
              [b('Futur simple', 'Futur simple'), 'La mairie adoptera la loi.', 'La loi sera adoptée par la mairie.'],
              [b('Conditionnel', 'Conditionnel'), 'La mairie adopterait la loi.', 'La loi serait adoptée par la mairie.'],
            ],
          },
          ex: [
            ['Deux routes importantes ont été fermées par la police ce matin.', b('Two major roads were closed by police this morning.', 'Deux routes importantes ont été fermées par la police ce matin.')],
            ['La place centrale est bordée de grands arbres centenaires.', b('The central square is lined with tall century-old trees.', 'La place centrale est bordée de grands arbres centenaires.')],
          ],
        },
      ),
      flash(
        b('High-frequency passive press verbs', 'Verbes passifs très fréquents dans la presse TEF'),
        [
          ['a été évacué(e)', b('was evacuated', 'a dû être vidé par mesure de sécurité')],
          ['sera mise en place', b('will be put in place / launched', 'sera installée ou instaurée prochainement')],
          ['ont été annulés', b('were cancelled', 'n’ont pas pu avoir lieu')],
          ['est envisagée', b('is being considered', 'est étudiée comme possibilité')],
          ['a été accueillie avec', b('was greeted / received with', 'réaction suscitée par une annonce')],
          ['ont été remis à', b('were handed over / issued to', 'ont été donnés officiellement à')],
        ],
      ),
      conj(
        'être',
        b('futur simple (moteur du passif futur)', 'futur simple (moteur du passif futur)'),
        [
          ['je', 'serai'],
          ['tu', 'seras'],
          ['il / elle', 'sera'],
          ['nous', 'serons'],
          ['vous', 'serez'],
          ['ils / elles', 'seront'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate être in the futur simple (needed for all future passives like sera publiée, seront informés).', 'Conjuguez être au futur simple (indispensable pour tout passif futur : sera publiée, seront informés).'),
          explain: b('Future stem ser- + -ai, -as, -a, -ons, -ez, -ont.', 'Radical ser- + terminaisons du futur simple (-ai, -as, -a, -ons, -ez, -ont).'),
        },
      ),
      doc(
        DOC_OTTAWA,
        b('According to the Ottawa traffic notice, what is currently happening to buses?', 'D’après l’avis d’Ottawa, qu’arrive-t-il actuellement aux autobus ?'),
        [
          b('They are being rerouted along George Street throughout the roadworks.', 'Ils seront déviés par la rue George pendant toute la durée du chantier.'),
          b('They have stopped running permanently between Dalhousie and King Edward.', 'Ils sont définitivement supprimés entre Dalhousie et King Edward.'),
          b('They will resume normal service on George Street by Friday evening.', 'Ils reprendront leur trajet normal rue George dès vendredi soir.'),
          b('They are parked near Rideau Street until weather improves.', 'Ils restent stationnés près de la rue Rideau tant qu’il pleut.'),
        ],
        {
          explain: b('« les autobus seront déviés par la rue George » specifies the detour while Rideau Street is closed.', '« Les autobus seront déviés par la rue George » indique la déviation pendant les travaux.'),
        },
      ),
      mc(
        P.form,
        [
          'Les colis alimentaires ont été distribués par des bénévoles dès huit heures.',
          'Les colis alimentaires sont distribués par des bénévoles hier matin.',
          'Les colis alimentaires ont été distribué par des bénévoles dès huit heures.',
          'Les colis alimentaires étaient été distribués par des bénévoles dès huit heures.',
        ],
        {
          fr: 'Passez au passif : « Des bénévoles ont distribué les colis alimentaires dès huit heures. »',
          explain: b('Passé composé active (ont distribué) -> passé composé passive (ont été distribués) with masculine plural -s!', 'Passé composé actif (ont distribué) -> passé composé passif accordé (ont été distribués).'),
        },
      ),
      mc(
        P.word,
        ['de', 'par', 'avec', 'à'],
        {
          fr: 'Le petit café du port est très apprécié ___ tous les habitants du quartier.',
          explain: b('Verbs of sentiment/attitude or static state in the passive (apprécié, aimé, respecté, entouré) take de rather than par!', 'Les verbes d’état ou de sentiment (apprécié, respecté, entouré, bordé) sont suivis de « de », et non de « par ».'),
        },
      ),
      sort(
        b('Sort each press sentence into Passive voice or Active voice.', 'Classez chaque phrase journalistique : voix passive ou voix active.'),
        [b('Passive voice', 'Voix passive'), b('Active voice', 'Voix active')],
        [
          ['Le pont Champlain sera fermé toute la nuit.', 0],
          ['Une voisine a immédiatement prévenu les secours.', 1],
          ['Deux stations ont été évacuées par mesure de précaution.', 0],
          ['Les élus débattront du budget demain matin.', 1],
          ['La décision a été confirmée par la direction.', 0],
          ['Plusieurs associations demandent des horaires élargis.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Hier matin, une ancienne médaille ___ dans le jardin du musée par un jardinier. Les pièces historiques ___ conservées sous terre depuis un siècle et ___ exposées dès le mois prochain.',
        [['a été découverte'], ['étaient'], ['seront']],
        {
          choices: [
            ['a été découverte', 'était découverte', 'a découvert'],
            ['étaient', 'ont été', 'seront'],
            ['seront', 'sont', 'auraient'],
          ],
          explain: b('a été découverte (feminine agreement with une médaille); étaient conservées (ongoing past state); seront exposées (next month).', 'Accord féminin (a été découverte), état passé (étaient), futur passif (seront).'),
        },
      ),
      ord(
        P.order,
        'La nouvelle ligne de tramway sera inaugurée au printemps prochain.',
        {
          tr: b('The new tram line will be inaugurated next spring.', 'La nouvelle ligne de tramway sera inaugurée au printemps prochain.'),
          extra: ['inaugurer'],
          explain: b('Future passive: sera + feminine singular participle inaugurée (agreeing with la nouvelle ligne).', 'Passif futur avec accord féminin singulier sur « inaugurée ».'),
        },
      ),
      pairs(
        b('Match each active press statement with its exact passive equivalent.', 'Associez chaque phrase active à son équivalent passif exact.'),
        [
          ['Le conseil vote la mesure.', 'La mesure est votée par le conseil.'],
          ['Le conseil a voté la mesure.', 'La mesure a été votée par le conseil.'],
          ['Le conseil votera la mesure.', 'La mesure sera votée par le conseil.'],
          ['Le conseil voterait la mesure.', 'La mesure serait votée par le conseil.'],
          ['Le conseil avait voté la mesure.', 'La mesure avait été votée par le conseil.'],
        ],
        true,
      ),
    ],
    [
      b('In the passive voice, être carries the exact tense of the original active verb (est / a été / était / sera / serait).', 'À la voix passive, c’est l’auxiliaire être qui porte exactement le temps du verbe actif.'),
      b('Always agree the passive past participle with the grammatical subject in gender and number.', 'Le participe passé passif s’accorde toujours en genre et en nombre avec le sujet.'),
      b('Use par before an active agent, but de after descriptive or emotional passives (entouré de, apprécié de).', 'Employez par pour l’auteur d’une action, mais de après les passifs d’état ou de sentiment (entouré de, apprécié de).'),
    ],
    [
      ['la réfection', b('road/building resurfacing or repair', 'travaux de remise en état')],
      ['être dévié(e)', b('to be rerouted / detoured', 'suivre un autre itinéraire temporaire')],
      ['l’agent (m.)', b('the doer / agent in passive voice', 'auteur réel de l’action passive')],
      ['la chaussée', b('roadway / street surface', 'partie de la route où roulent les véhicules')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-10-l2-french-alternatives', 'tef26-gr-10-l2-eviter-passif-lourd'],
    b('Natural Alternatives: on, se faire, se voir & Reflexive Passives', 'Alternatives naturelles : on, se faire, se voir et passif pronominal'),
    b('Replace awkward or impossible passives with idiomatic French: on, se faire + infinitive, se voir + infinitive, and pronominal passives.', 'Remplacer les passifs lourds ou impossibles par des tournures françaises naturelles : on, se faire, se voir et passif pronominal.'),
    [
      b('Spot the indirect-object trap (*I was given a book -> On m’a donné un livre / Je me suis vu offrir…)', 'Éviter le calque de l’anglais avec COI (*J’ai été donné -> On m’a donné / Je me suis vu offrir)'),
      b('Use se faire + infinitive naturally in Section A faits divers and everyday speech', 'Employer se faire + infinitif avec naturel dans les faits divers et à l’oral'),
      b('Use se voir + infinitive in formal press reports and reflexive passives for general truths', 'Maîtriser se voir + infinitif en presse soutenue et le passif pronominal pour les généralités'),
    ],
    12,
    [
      trap(
        b('The English-to-French passive trap (*J’ai été dit / *Il a été donné)', 'Le piège du calque anglais (*J’ai été dit / *Il a été offert)'),
        b(
          'In English, *"Karim was offered a job"* or *"I was told that…"* works fine. In French, you **CANNOT** turn an indirect object (*offrir à Karim*, *dire à moi*) into a passive subject! `*Karim a été offert un emploi` and `*J’ai été dit que` are **grammatically impossible**. Instead, use **On a offert un emploi à Karim** or **Karim s’est vu offrir un emploi**!',
          'En anglais, on dit *"Karim was offered a job"*. En français, **impossible** de transformer un COI (*offrir à Karim*, *dire à quelqu’un*) en sujet passif ! `*Karim a été offert un poste` ou `*J’ai été dit que` sont **impossibles**. Utilisez plutôt **On m’a dit que…** ou **Karim s’est vu offrir un poste** !',
        ),
      ),
      card(
        b('Four natural French alternatives to heavy passives', 'Quatre alternatives idiomatiques au passif lourd'),
        b(
          'French journalists and native speakers prefer these crisp constructions:',
          'La presse et le français courant privilégient ces quatre tournures beaucoup plus fluides :',
        ),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Register / nuance', 'Registre / nuance'), b('Example', 'Exemple')],
            rows: [
              ['on + verbe actif', b('Neutral, everyday & clear', 'Neutre et clair'), 'On lui a remis un laissez-passer.'],
              ['se faire + infinitif', b('Everyday / fait divers (often unwelcome)', 'Courant / fait divers'), 'Il s’est fait voler son vélo.'],
              ['se voir + infinitif', b('Formal press / workplace B1-B2', 'Presse / style soutenu'), 'Elle s’est vu refuser le prêt.'],
              ['se + verbe (passif pronominal)', b('General rule / habit (inanimate subject)', 'Vérité générale / objet'), 'Ce billet se vend uniquement en ligne.'],
            ],
          },
          ex: [
            ['Plusieurs voyageurs se sont fait surprendre par la fermeture anticipée.', b('Several travellers got caught out by the early closing.', 'Plusieurs voyageurs se sont fait surprendre par la fermeture anticipée.')],
            ['Cette erreur fréquente s’explique par une mauvaise lecture de la consigne.', b('This common mistake is explained by misreading the instruction.', 'Cette erreur fréquente s’explique par une mauvaise lecture de la consigne.')],
          ],
        },
      ),
      flash(
        b('High-value se faire / se voir / pronominal phrases', 'Tournures clés : se faire, se voir et passif pronominal'),
        [
          ['se faire voler', b('to have something stolen', 'subir un vol (fait divers)')],
          ['se faire rembourser', b('to get refunded', 'obtenir le remboursement de')],
          ['se voir accorder', b('to be granted (formal)', 'obtenir officiellement un droit ou délai')],
          ['se voir refuser', b('to be refused / turned down (formal)', 'essuyer un refus officiel')],
          ['cela s’explique par', b('that is explained by', 'trouver sa cause dans')],
          ['se vendre / se trouver', b('to be sold / to be found', 'passif pronominal pour choses')],
        ],
      ),
      mc(
        P.form,
        [
          'Karim s’est vu refuser un prêt par la banque malgré son contrat permanent.',
          'Karim a été refusé un prêt par la banque malgré son contrat permanent.',
          'Un prêt s’est fait refuser Karim par la banque malgré son contrat permanent.',
          'Karim a été donné un refus par la banque malgré son contrat permanent.',
        ],
        {
          fr: 'Comment reformuler « La banque a refusé un prêt à Karim » sans faute grammaticale ?',
          explain: b('On refuse quelque chose À quelqu’un (COI) -> Karim s’est vu refuser un prêt (note: vu stays invariable before infinitive + COD!).', 'On refuse quelque chose À quelqu’un : impossible de dire *Karim a été refusé. La forme juste est « Karim s’est vu refuser un prêt ».'),
        },
      ),
      mc(
        P.word,
        ['s’écrit', 'est écrit', 'se fait écrire', 'se voit écrire'],
        {
          fr: 'Excusez-moi, comment ___ le nom de cette rue québécoise exactement ?',
          explain: b('General rule for spelling/pronunciation/sale of things uses the pronominal passive: Comment s’écrit / se prononce ce mot ?', 'Pour une règle générale sur un mot ou un objet, on emploie le passif pronominal : « comment s’écrit… ».'),
        },
      ),
      hear(
        'Bonjour madame, je viens au commissariat pour déclarer un vol. Je me suis fait voler mon vélo électrique tout neuf hier soir devant la bibliothèque municipale, même si je l’avais attaché avec un gros cadenas.',
        b('What happened to the speaker yesterday evening?', 'Qu’est-il arrivé à la personne hier soir ?'),
        [
          b('Her new electric bike was stolen outside the municipal library despite being locked.', 'Elle s’est fait voler son vélo électrique devant la bibliothèque malgré l’antivol.'),
          b('She lost the key to her heavy lock inside the municipal library.', 'Elle a perdu la clé de son cadenas à l’intérieur de la bibliothèque.'),
          b('Police confiscated her electric bike outside the library.', 'La police a confisqué son vélo électrique devant le bâtiment.'),
          b('She borrowed a city bike after leaving her own bike at home.', 'Elle a emprunté un vélo en libre-service après avoir oublié le sien.'),
        ],
        {
          timer: 35,
          voice: 'f',
          explain: b('« Je me suis fait voler mon vélo électrique » expresses an unwelcome event cleanly with se faire + infinitive.', '« Je me suis fait voler » exprime exactement le vol subi hier soir.'),
        },
      ),
      gap(
        P.completeText,
        'Hier après-midi, un conducteur ___ retirer son permis pour excès de vitesse. Par ailleurs, la mairie rappelle que la nouvelle carte de transport ___ déjà dans tous les kiosques et que trois associations ___ attribuer une subvention.',
        [['s’est fait'], ['se vend'], ['se sont vu']],
        {
          choices: [
            ['s’est fait', 's’est faite', 'a été fait'],
            ['se vend', 'vend', 's’est faite vendre'],
            ['se sont vu', 'ont été vues', 'se sont vues'],
          ],
          explain: b('Invariable « fait » in s’est fait + infinitive; general availability « se vend »; invariable « vu » in se sont vu attribuer + COD (une subvention).', '« Fait » est toujours invariable devant un infinitif ; « se vend » (passif pronominal) ; « vu » reste invariable devant « attribuer une subvention ».'),
        },
      ),
      sort(
        b('Sort each sentence by its grammatical structure.', 'Classez chaque phrase selon le procédé employé.'),
        [
          b('Standard passive (être + p.p.)', 'Passif standard (être + p.p.)'),
          b('Se faire / se voir + infinitive', 'Se faire / se voir + infinitif'),
          b('Pronominal passive (se + verb)', 'Passif pronominal'),
        ],
        [
          ['Le rapport annuel a été publié ce matin.', 0],
          ['Trois commerçants se sont fait livrer leurs colis en retard.', 1],
          ['Ce fromage local se trouve dans presque toutes les épiceries.', 2],
          ['La candidate s’est vu confier la direction du projet.', 1],
          ['Les deux voies seront nettoyées avant midi.', 0],
          ['Les billets de spectacle s’achètent uniquement en ligne.', 2],
        ],
      ),
      ord(
        P.order,
        'Plusieurs locataires se sont vu accorder un délai de paiement.',
        {
          tr: b('Several tenants were granted a payment extension.', 'Plusieurs locataires se sont vu accorder un délai de paiement.'),
          extra: ['accordés'],
          explain: b('Remember: se sont vu + infinitive + direct object (un délai) -> both vu and accorder stay invariable!', 'Devant un infinitif suivi d’un COD (« accorder un délai »), « vu » reste invariable et « accorder » est à l’infinitif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['se faire rembourser', b('to get a refund / be reimbursed', 'obtenir qu’on vous rende votre argent')],
          ['se faire livrer', b('to have something delivered', 'recevoir une commande à domicile')],
          ['se voir confier un dossier', b('to be entrusted with a file', 'recevoir officiellement la charge d’un dossier')],
          ['se dérouler', b('to take place / unfold', 'avoir lieu (un événement)')],
          ['se trouver', b('to be located / found', 'être situé quelque part')],
        ],
      ),
      say(
        'Heureusement, nous nous sommes fait rembourser tous nos billets dès le lendemain.',
        b('Fortunately, we got all our tickets refunded the very next day.', 'Heureusement, nous nous sommes fait rembourser tous nos billets dès le lendemain.'),
        { tip: b('Pronounce « nous nous sommes fait rembourser » smoothly as one natural rhythm group.', 'Enchaînez « nous nous sommes fait rembourser » avec fluidité sans marquer d’arrêt.') },
      ),
    ],
    [
      b('Never translate "someone was given / told / offered" literally with être + participle: use on, se faire, or se voir.', 'Ne calquez jamais le passif anglais sur un COI (*il a été donné) : utilisez on, se faire ou se voir.'),
      b('In se faire + infinitive, « fait » is ALWAYS invariable (elle s’est fait féliciter, ils se sont fait voler).', 'Dans se faire + infinitif, « fait » est toujours invariable (elle s’est fait voler son sac).'),
      b('Use the pronominal passive (cela se vend, ce mot s’écrit) for general facts and recurring rules.', 'Le passif pronominal (cela se vend, ce formulaire se remplit en ligne) exprime des règles ou usages généraux.'),
    ],
    [
      ['le cadenas', b('padlock / bike lock', 'fermeture amovible à clé ou à code')],
      ['le commissariat', b('police station', 'poste de police')],
      ['un excès de vitesse', b('speeding offence', 'dépassement de la vitesse autorisée')],
      ['un laissez-passer', b('entry pass / permit', 'autorisation écrite de circuler ou d’entrer')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-10-l3-impersonal-forms-headlines', 'tef26-gr-10-l3-tournures-impersonnelles-et-titres'],
    b('Impersonal Forms & Press Headlines', 'Tournures impersonnelles et titres de presse'),
    b('Decode condensed press headlines quickly and master formal impersonal phrases like il s’agit de, il convient de, and il reste à.', 'Décoder vite les titres de presse condensés et maîtriser les tournures impersonnelles officielles (il s’agit de, il convient de, il reste à).'),
    [
      b('Expand short noun/participle headlines (Mesure adoptée, Rues fermées) back into full passive meaning', 'Reconstituer le sens passif exact des titres de presse sans verbe conjugué'),
      b('Use impersonal expressions accurately (il s’agit de, il convient de, il reste à, il est question de)', 'Employer avec justesse il s’agit de, il convient de, il reste à et il est question de'),
      b('Understand formal passive impersonals (il a été décidé que, il est interdit de) in municipal notices', 'Comprendre les passifs impersonnels des avis publics (il a été décidé de, il est interdit de)'),
    ],
    13,
    [
      card(
        b('Impersonal forms that carry TEF notices & Section B essays', 'Tournures impersonnelles clés des avis et essais TEF'),
        b(
          'Official circulars and B1/B2 reader letters use neutral **il** (never referring to a person!) to state priorities, rules, and decisions calmly:',
          'Les avis municipaux et lettres formelles emploient **il impersonnel** pour énoncer règles, priorités et décisions avec objectivité :',
        ),
        {
          table: {
            head: [b('Expression', 'Tournure'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
            rows: [
              ['il s’agit de + nom / inf.', b('it is about / a matter of', 'le sujet ou l’objectif est de'), 'Il s’agit de réduire les délais.'],
              ['il convient de + inf.', b('it is important / fitting to', 'il est souhaitable / utile de'), 'Il convient de vérifier la date.'],
              ['il importe de + inf.', b('it matters / is essential to', 'il est essentiel de'), 'Il importe de rester prudent.'],
              ['il reste à + inf.', b('it remains to', 'il faut encore faire'), 'Il reste à signer le bail.'],
              ['il est question de + inf.', b('there is talk of / it is rumoured', 'on envisage ou discute de'), 'Il est question de baisser le tarif.'],
              ['il a été décidé de + inf.', b('it was decided to (impersonal passive)', 'décision prise officiellement'), 'Il a été décidé de reporter le vote.'],
            ],
          },
        },
      ),
      tip(
        b('How to unpack any French headline in 2 seconds', 'Décoder tout titre de presse français en deux secondes'),
        b(
          'French press headlines drop **articles** (*un, la*) and the auxiliary **être** (*a été, ont été*). Whenever you see **`Noun + Past Participle`**, read it as a passive:\n- *« Trois écoles fermées par mesure sanitaire »* = Trois écoles **ont été** fermées.\n- *« Accord signé entre le syndicat et la ville »* = **Un** accord **a été** signé.\n- *« Vers une hausse du tarif ? »* = proposed or debated increase (NOT enacted yet!).',
          'Les titres de presse suppriment les **articles** et l’auxiliaire **être**. Devant **`Nom + Participe passé`**, restituez mentalement le passif :\n- *« Trois écoles fermées »* = Trois écoles **ont été** fermées.\n- *« Accord signé hier soir »* = **Un** accord **a été** signé.\n- *« Vers une hausse ? »* = projet ou débat en cours (pas encore décidé !).',
        ),
      ),
      doc(
        DOC_TITRES,
        b('Based on DOC_TITRES, which measure is already official and when will residents receive it?', 'D’après la revue de presse, quelle mesure est déjà votée et quand sera-t-elle versée ?'),
        [
          b('The municipal rent grant was adopted last night and will be paid next month.', 'La subvention municipale a été adoptée hier soir et sera versée dès le mois prochain.'),
          b('The tramway project was cancelled last night after shopkeepers protested.', 'Le projet de tramway a été annulé hier soir suite aux critiques des commerçants.'),
          b('Three metro stations were closed permanently because of severe water damage.', 'Trois stations de métro ont été fermées définitivement après un dégât d’eau.'),
          b('Young workers already received rent assistance yesterday afternoon.', 'Les jeunes travailleurs ont déjà perçu l’aide au loyer hier après-midi.'),
        ],
        {
          timer: 45,
          explain: b('« Adoptée hier soir…, la subvention municipale sera versée dès le mois prochain » matches headline 1 and the brief.', '« Adoptée hier soir…, la subvention sera versée dès le mois prochain » développe exactement le premier titre.'),
        },
      ),
      hear(
        'Bulletin matinal de 7 h 30. Au conseil municipal hier soir, il a été décidé de créer deux nouvelles zones piétonnes près des écoles primaires dès le mois de septembre. Le maire a souligné qu’il s’agissait avant tout de sécuriser les traversées matinales, même s’il reste encore à définir l’itinéraire exact des livraisons.',
        b('What has NOT been finalized yet regarding the new school pedestrian zones?', 'Qu’est-ce qui n’a pas encore été réglé concernant les nouvelles zones piétonnes scolaires ?'),
        [
          b('The exact route for delivery vehicles still remains to be defined.', 'L’itinéraire exact des livraisons reste encore à définir.'),
          b('Whether the zones will open in September has not been decided yet.', 'La date d’ouverture en septembre n’a pas encore été votée.'),
          b('The city council has yet to choose which primary schools are included.', 'Le conseil municipal doit encore choisir les écoles concernées.'),
          b('Parents have not yet been informed of the council’s safety goal.', 'Les parents n’ont pas encore été informés de l’objectif de sécurité.'),
        ],
        {
          timer: 40,
          voice: 'm2',
          explain: b('« il reste encore à définir l’itinéraire exact des livraisons » signals the unfinished step.', '« Il reste encore à définir l’itinéraire exact des livraisons » indique le point encore en suspens.'),
        },
      ),
      dlg(
        b('Newsroom edit: Tightening a notice into crisp press French', 'Conférence de rédaction : alléger un communiqué de presse'),
        b('An editor helps a junior writer turn wordy sentences into crisp impersonal and headline-style French.', 'Un rédacteur aide une stagiaire à rendre un communiqué municipal plus net et journalistique.'),
        [['Rédacteur', 'm'], ['Stagiaire', 'f2']],
        [
          [0, 'Ton communiqué est clair, mais la phrase « Les gens doivent penser à inscrire leurs enfants avant vendredi » est trop lourde.', 'Your press release is clear, though “People should remember to register their children before Friday” is wordy.'],
          [1, {
            options: [
              'D’accord ! Je peux la remplacer par : « Il convient d’inscrire les enfants avant vendredi soir. »',
              'D’accord ! Je vais écrire : « Il s’agit des enfants inscrits avant vendredi soir. »',
              'D’accord ! J’écris : « Il est question que les enfants soient inscrits vendredi. »',
            ],
            explain: b('« Il convient de + infinitif » conveys polite official recommendation cleanly.', '« Il convient de + infinitif » rend la recommandation nette, polie et professionnelle.'),
          }],
          [0, 'Très bien ! Et quel titre court proposes-tu pour annoncer l’ouverture du nouveau gymnase ?', 'Great! And what short headline do you propose to announce the opening of the new gym?'],
          [1, {
            options: [
              '« Nouveau gymnase inauguré ce samedi dans le quartier nord ».',
              '« Un nouveau gymnase est en train d’être ouvert samedi par les élus. »',
              '« Il s’agit d’un nouveau gymnase qui ouvre samedi. »',
            ],
            explain: b('Dropping the article and « a été / sera » creates an authentic condensed French headline.', 'La suppression de l’article et de l’auxiliaire donne un vrai titre de presse concis.'),
          }],
        ],
        false,
      ),
      mc(
        P.form,
        [
          'Dans ce projet de quartier, il s’agit avant tout de réduire les déchets plastiques.',
          'Dans ce projet de quartier, il est avant tout de réduire les déchets plastiques.',
          'Dans ce projet de quartier, il y a avant tout de réduire les déchets plastiques.',
          'Dans ce projet de quartier, c’est s’agit avant tout de réduire les déchets plastiques.',
        ],
        {
          fr: 'Complétez avec la tournure impersonnelle signifiant « l’objectif principal est de ».',
          explain: b('Always use impersonal il s’agit de + noun/infinitive (never *c’est s’agit or *il y a de).', 'La tournure figée est toujours « il s’agit de + nom ou infinitif ».'),
        },
      ),
      mc(
        P.word,
        ['Il reste', 'Il manque', 'Il convient', 'Il s’agit'],
        {
          fr: '___ encore à vérifier les factures de mars avant de clôturer le bilan trimestriel.',
          explain: b('« Il reste à + infinitive » expresses tasks still left to complete.', '« Il reste à + infinitif » exprime ce qu’il faut encore accomplir.'),
        },
      ),
      gap(
        P.completeText,
        'Règlement du parc : il est strictement ___ d’allumer un feu sur la pelouse. Par ailleurs, il ___ de tenir les chiens en laisse, car il s’___ avant tout d’assurer la tranquillité des familles.',
        [['interdit'], ['convient'], ['agit']],
        {
          choices: [
            ['interdit', 'permis', 'obligatoire'],
            ['convient', 'manque', 'reste'],
            ['agit', 'fait', 'trouve'],
          ],
          explain: b('il est interdit de (prohibition); il convient de (fitting/recommended rule); il s’agit de (purpose/goal).', 'Enchaînement typique des avis publics : il est interdit de / il convient de / il s’agit de.'),
        },
      ),
      ord(
        P.order,
        'Il s’agit avant tout de protéger les piétons près des écoles.',
        {
          tr: b('It is above all a matter of protecting pedestrians near schools.', 'Il s’agit avant tout de protéger les piétons près des écoles.'),
          extra: ['est'],
          explain: b('Impersonal il s’agit + adverb (avant tout) + de + infinitive (protéger).', 'Structure impersonnelle très fréquente en section B : « Il s’agit avant tout de + infinitif ».'),
        },
      ),
      dict(
        'Il a été décidé de prolonger les horaires d’ouverture jusqu’à vingt heures.',
        {
          voice: 'f',
          hint: b('Impersonal passive « Il a été décidé de » stays masculine singular (décidé, no agreement!).', 'Au passif impersonnel (« Il a été décidé de »), le participe reste toujours au masculin singulier.'),
        },
      ),
      pairs(
        b('Match each condensed French headline with its full passive sentence.', 'Associez chaque titre de presse condensé à sa phrase passive complète.'),
        [
          ['« Budget adopté à l’unanimité »', 'Le budget a été adopté à l’unanimité.'],
          ['« Grève évitée dans les transports »', 'Une grève a été évitée dans les transports.'],
          ['« Nouveau vaccin autorisé »', 'Un nouveau vaccin a été autorisé.'],
          ['« Accord trouvé entre syndicats »', 'Un accord a été trouvé entre les syndicats.'],
          ['« Travaux achevés dès vendredi »', 'Les travaux seront achevés dès vendredi.'],
        ],
        true,
      ),
    ],
    [
      b('In French headlines, « Noun + past participle » implies passive « a été / ont été / sera ».', 'Dans les titres de presse, « Nom + participe passé » sous-entend le passif (« a été / ont été »).'),
      b('Impersonal passive verbs (il a été décidé, il est rappelé, il est interdit) never take feminine or plural agreement.', 'Le passif impersonnel avec « il » neutre ne s’accorde jamais (il a été décidé, il est rappelé).'),
      b('Use il s’agit de, il convient de, and il importe de in Section B letters to elevate tone effortlessly.', 'Intégrez il s’agit de, il convient de et il importe de en section B écrite pour hausser le registre.'),
    ],
    [
      ['il s’agit de', b('it is a question of / about', 'le point central ou le sujet est')],
      ['il convient de', b('it is appropriate / important to', 'il est utile ou recommandé de')],
      ['il est question de', b('there is talk of / it is under discussion', 'on parle d’un projet éventuel')],
      ['à l’unanimité', b('unanimously', 'avec l’accord complet de tous les votants')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-10-l4-press-workshop', 'tef26-gr-10-l4-atelier-style-presse'],
    b('Press & Notice Drafting Workshop', 'Atelier : rédiger communiqués et brèves de presse'),
    b('Combine active, passive, se faire/se voir, and impersonal structures fluently inside notices, radio edits, and a press brief.', 'Combiner voix active, passif, se faire/se voir et tournures impersonnelles dans des avis municipaux et brèves de presse.'),
    [
      b('Extract exact rules and exceptions from official municipal and utility notices', 'Extraire obligations, exceptions et dates dans les avis municipaux officiels'),
      b('Use conditional passives (serait reporté, auraient été évacués) for cautious press reporting', 'Employer le passif au conditionnel pour rapporter des faits prudents'),
      b('Write an 85-125 word local press brief mixing passives, se voir/se faire, and impersonal expressions', 'Rédiger une brève locale (85 à 125 mots) mêlant passif, se voir/se faire et tournure impersonnelle'),
    ],
    13,
    [
      tip(
        b('How to blend active, passive, and impersonal style smoothly', 'Équilibrer actif, passif et impersonnel sans alourdir'),
        b(
          'Too many consecutive *a été… par…* sentences feel stiff. Mix three gears inside one short press brief:\n1. **1-2 crisp passives** (*Le bâtiment a été entièrement modernisé…*)\n2. **1 idiomatic alternative** (*Les livres s’empruntent désormais…* / *La direction s’est vu confier…*)\n3. **1 impersonal rule or takeaway** (*Il convient de noter que…*).',
          'Multiplier les *a été… par…* alourdit le texte. Alternez plutôt trois procédés dans une même brève :\n1. **1 ou 2 passifs nets** (*Le bâtiment a été rénové…*)\n2. **1 tournure idiomatique** (*Les livres s’empruntent…* / *La direction s’est vu confier…*)\n3. **1 tournure impersonnelle** (*Il convient de rappeler que…*).',
        ),
      ),
      doc(
        DOC_GATINEAU,
        b('According to the Gatineau notice, what are residents advised to do the day before?', 'D’après l’avis de Gatineau, que recommande-t-on vivement aux habitants la veille ?'),
        [
          b('Store a supply of drinking water before Thursday’s shutoff.', 'Constituer une réserve d’eau potable avant la coupure de jeudi.'),
          b('Move vehicles away from fire hydrants starting Wednesday morning.', 'Déplacer les voitures loin des bouches d’incendie dès mercredi matin.'),
          b('Call 311 on Wednesday if water pressure drops unexpectedly.', 'Composer le 311 mercredi en cas de baisse imprévue de pression.'),
          b('Boil tap water between 8:00 a.m. and 3:00 p.m. on Thursday.', 'Faire bouillir l’eau du robinet jeudi entre 8 h et 15 h.'),
        ],
        {
          timer: 45,
          explain: b('« Il est vivement recommandé de constituer une réserve d’eau potable la veille. » uses an impersonal passive recommendation.', '« Il est vivement recommandé de constituer une réserve d’eau potable la veille » donne la consigne exacte.'),
        },
      ),
      hear(
        'Info circulation à Montréal : en raison de travaux d’asphaltage, le boulevard Saint-Laurent sera fermé entre les rues Rachel et Beaubien dès demain matin 6 h. Toutefois, il est précisé que l’accès restera maintenu pour les livraisons locales avant neuf heures et que les pistes cyclables ne seront pas touchées.',
        b('What exception is confirmed in this Montréal road announcement?', 'Quelle exception est précisée dans cette annonce routière à Montréal ?'),
        [
          b('Local deliveries may still access the street before 9:00 a.m., and bike lanes stay open.', 'Les livraisons locales restent autorisées avant 9 h et les pistes cyclables restent ouvertes.'),
          b('Only evening commuters will be allowed through between Rachel and Beaubien.', 'Seuls les automobilistes du soir pourront circuler entre Rachel et Beaubien.'),
          b('Bike lanes will close before 6:00 a.m. while buses keep running.', 'Les pistes cyclables fermeront avant 6 h tandis que les autobus continueront.'),
          b('Repaving work will stop at 9:00 a.m. to reopen Saint-Laurent Boulevard.', 'Les travaux s’arrêteront à 9 h pour rouvrir le boulevard Saint-Laurent.'),
        ],
        {
          timer: 45,
          voice: 'm',
          explain: b('« il est précisé que l’accès restera maintenu pour les livraisons locales avant neuf heures et que les pistes cyclables ne seront pas touchées. »', 'Deux exceptions claires : livraisons locales avant 9 h et maintien des pistes cyclables.'),
        },
      ),
      conj(
        'être',
        b('conditionnel présent (moteur du passif prudent)', 'conditionnel présent (passif prudent)'),
        [
          ['je', 'serais'],
          ['tu', 'serais'],
          ['il / elle', 'serait'],
          ['nous', 'serions'],
          ['vous', 'seriez'],
          ['ils / elles', 'seraient'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate être in the conditionnel présent (for cautious press forms like serait reportée, seraient annulés).', 'Conjuguez être au conditionnel présent (pour le passif prudent : serait reportée, seraient annulés).'),
          explain: b('Stem ser- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Radical ser- suivi des terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).'),
        },
      ),
      mc(
        P.best,
        [
          'Les nouveaux arrivants se sont vu proposer un accompagnement personnalisé dès leur inscription.',
          'Les nouveaux arrivants ont été proposés un accompagnement personnalisé dès leur inscription.',
          'Un accompagnement personnalisé a été s’est fait proposer aux nouveaux arrivants.',
          'Il a été proposé aux nouveaux arrivants qui se sont vus inscrire dès le début.',
        ],
        {
          fr: 'Quelle phrase exprime la proposition officielle avec élégance et exactitude grammaticale ?',
          explain: b('Proposer quelque chose À quelqu’un -> se sont vu proposer + COD (un accompagnement); vu stays invariable!', 'On propose quelque chose À quelqu’un : « se sont vu proposer un accompagnement » (vu invariable).'),
        },
      ),
      gap(
        P.completeText,
        'Hier après-midi, deux étages du bâtiment administratif ___ par précaution. D’après le porte-parole, il ___ d’une simple fausse alerte, même si les employés ___ demander de patienter vingt minutes dehors.',
        [['ont été évacués'], ['s’agissait'], ['se sont vu']],
        {
          choices: [
            ['ont été évacués', 'ont été évacuées', 'ont évacué'],
            ['s’agissait', 'agissait', 'faisait'],
            ['se sont vu', 'se sont vus', 'ont été vus'],
          ],
          explain: b('deux étages (m. pl.) -> ont été évacués; impersonal il s’agissait de; se sont vu demander (invariable vu before infinitive).', 'Masc. pl. (ont été évacués), tournure impersonnelle passée (il s’agissait), invariabilité de « vu » (se sont vu demander).'),
        },
      ),
      sort(
        b('Sort each sentence into Crisp B1/B2 press style or Heavy / grammatically flawed.', 'Classez : style presse net (B1/B2) ou tournure lourde / fautive.'),
        [b('Crisp B1/B2 press style', 'Style presse soutenu (B1/B2)'), b('Heavy / grammatically flawed', 'Formulation lourde ou fautive')],
        [
          ['Il convient de souligner que ce projet reste autofinancé.', 0],
          ['J’ai été donné une amende par l’agent ce matin.', 1],
          ['Trois commerces du centre se sont fait cambrioler dans la nuit.', 0],
          ['La mesure a été critiquée de manière vive par des usagers par la presse.', 1],
          ['Ces billets s’achètent directement aux bornes automatiques.', 0],
          ['Il a été décidée de fermer la piscine dès lundi.', 1],
        ],
      ),
      ord(
        P.order,
        'Plusieurs commerçants se sont fait remarquer par leur solidarité durant la panne.',
        {
          tr: b('Several shopkeepers drew attention for their solidarity during the outage.', 'Plusieurs commerçants se sont fait remarquer par leur solidarité durant la panne.'),
          extra: ['remarqués'],
          explain: b('Se faire + infinitive (remarquer): fait stays invariable and the second verb stays in the infinitive!', 'Dans « se faire + infinitif », « fait » reste invariable et le second verbe reste à l’infinitif (remarquer).'),
        },
      ),
      dict(
        'Dans cette affaire, il importe d’éviter toute conclusion hâtive.',
        {
          voice: 'f2',
          hint: b('Watch circumflex accent on hâtive and impersonal il importe de.', 'Attention à l’accent circonflexe sur « hâtive » et à la tournure « il importe de ».'),
        },
      ),
      write(
        b('Guided Press Task: Library Reopening Brief (85-125 words)', 'Atelier Presse : brève de réouverture de la bibliothèque (85-125 mots)'),
        b('Write a crisp 85-125 word local news brief announcing the Monday reopening of Saint-Jean’s central library after three months of renovations. Include at least 2 standard passives (être + participle), 1 se voir / se faire or pronominal passive, and 1 impersonal expression (il convient de / il s’agit de / il est rappelé que).', 'Rédigez une brève de presse locale (85 à 125 mots) annonçant la réouverture lundi de la bibliothèque centrale de Saint-Jean après trois mois de travaux. Utilisez au moins 2 passifs standards, 1 structure avec se voir / se faire ou passif pronominal, et 1 tournure impersonnelle (il convient de / il s’agit de).'),
        85,
        125,
        [
          b('At least 2 accurate standard passives with matching subject agreement', 'Au moins 2 passifs standards bien accordés'),
          b('At least 1 natural alternative (se voir / se faire / passif pronominal) + 1 impersonal structure', 'Au moins 1 équivalent idiomatique (se voir / passif pronominal) et 1 tournure impersonnelle'),
          b('Authentic local press tone + 85-125 words', 'Ton de presse locale fluide et longueur respectée (85-125 mots)'),
        ],
        'Après trois mois de travaux majeurs, la bibliothèque centrale de Saint-Jean rouvrira ses portes lundi matin à neuf heures. Fermé depuis janvier, le bâtiment a été entièrement modernisé par une équipe locale pour offrir davantage de lumière et d’espaces calmes. Grâce à un nouveau système de prêt automatique, les livres s’empruntent désormais en quelques secondes à la borne d’accueil. Par ailleurs, la direction s’est vu confier un budget supplémentaire afin d’enrichir le rayon numérique. Pour la réouverture, il convient de noter que l’inscription restera gratuite tout le mois pour les nouveaux résidents, et qu’une visite guidée sera organisée chaque samedi.',
        {
          phrases: ['a été entièrement modernisé', 'les livres s’empruntent désormais', 's’est vu confier un budget', 'il convient de noter que', 'sera organisée'],
          modelNote: b('Notice the smooth blend: standard passives (a été modernisé, sera organisée), pronominal passive (s’empruntent), formal COI alternative (s’est vu confier), and impersonal guidance (il convient de noter).', 'Le texte alterne avec naturel passifs standards, passif pronominal (s’empruntent), tournure formelle (s’est vu confier) et formule impersonnelle (il convient de noter).'),
        },
      ),
      say(
        'Il a été annoncé ce matin que le service normal serait rétabli avant dix-huit heures.',
        b('It was announced this morning that normal service would be restored before 6:00 p.m.', 'Il a été annoncé ce matin que le service normal serait rétabli avant dix-huit heures.'),
        { tip: b('Deliver « Il a été annoncé ce matin » briskly like a live transit update.', 'Prononcez « Il a été annoncé ce matin » d’un ton clair et professionnel de bulletin radio.') },
      ),
    ],
    [
      b('Mix standard passives with pronominal passives and se voir / se faire so your writing never sounds repetitive.', 'Alternez passifs classiques, passifs pronominaux et se voir / se faire pour garder un style alerte.'),
      b('Remember: il est décidé / il a été précisé / il convient de never change for gender or number.', 'Les tournures impersonnelles (il a été décidé, il est rappelé, il convient de) sont toujours invariables.'),
      b('Use conditional passives (serait dû, seraient affectés) whenever a report is still unconfirmed.', 'Utilisez le passif au conditionnel (serait dû, seraient affectés) dès qu’un fait reste à confirmer.'),
    ],
    [
      ['une fausse alerte', b('a false alarm', 'alerte déclenchée sans danger réel')],
      ['hâtif / hâtive', b('hasty / rushed', 'fait trop vite sans vérification')],
      ['la borne d’accueil', b('self-service kiosk at entrance', 'appareil interactif d’enregistrement ou de prêt')],
      ['l’asphaltage (m.)', b('road paving / resurfacing', 'pose d’une nouvelle couche d’asphalte')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-10-l5-devoir-note', 'tef26-gr-10-l5-devoir-note-style-presse'],
    b('Graded TEF Assignment: Press Style & Passives', 'Devoir noté type TEF : style presse et voix passive'),
    b('Complete a timed TEF B1 exam check covering headlines, workplace circulars, listening flashes, passives, and dictation.', 'Réussir un devoir noté chronométré type TEF B1 : titres de presse, circulaires, écoutes radio, passifs et dictée.'),
    [
      b('Decode passive headlines, workplace safety memos, and single-play radio bulletins under timers', 'Décoder titres passifs, notes internes et bulletins radio en temps limité'),
      b('Avoid COI passive errors, par vs de mistakes, and impersonal agreement traps', 'Éviter les erreurs de COI passif, de choix entre par/de et d’accord impersonnel'),
      b('Synthesize reading, single-play listening, and dictation accurately', 'Valider la synthèse lecture, écoute unique et dictée finale'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Press Style, Passives & Impersonal Forms', 'Devoir noté type TEF : style presse, passif et impersonnel'),
        b(
          'Exam conditions apply throughout this final check:\n- **Reading items**: 50-55 s timers.\n- **Listening clips**: single-play focus (40-45 s timer).\n- **Zero penalty** for wrong answers in the 2026 TEF: watch closely for **subject-participle agreement**, **se voir / se faire**, and **headline participles**!',
          'Conditions de passation pour ce devoir final :\n- **Lecture (CE)** : repères de 50 à 55 s.\n- **Écoute (CO)** : écoute unique simulée (40 à 45 s).\n- **Aucune pénalité** pour erreur au TEF 2026 : surveillez les **accords du participe**, **se voir / se faire** et les **titres condensés** !',
        ),
      ),
      doc(
        DOC_PLAN_VELO,
        b('According to the Québec cycling plan article, how did different groups react to the voted plan?', 'Selon l’article sur le plan vélo de Québec, comment les différents groupes ont-ils réagi au plan voté ?'),
        [
          b('Although criticized by some drivers, it was welcomed by family associations and local high schools.', 'Bien que critiqué par certains automobilistes, il a été salué par les associations familiales et les écoles secondaires.'),
          b('It was rejected by a narrow majority after drivers opposed forty kilometres of bike lanes.', 'Il a été rejeté à une courte majorité après l’opposition des automobilistes.'),
          b('Forty kilometres of bike lanes were completed last autumn before Monday’s vote.', 'Quarante kilomètres de pistes ont déjà été aménagés l’automne dernier avant le vote.'),
          b('High schools criticized the three-year delay planned by city council.', 'Les écoles secondaires ont critiqué le délai de trois ans prévu par le conseil.'),
        ],
        {
          timer: 50,
          explain: b('« Bien que le projet ait été critiqué par certains automobilistes, il a été salué par les associations familiales et les écoles secondaires… »', 'Deux passifs parallèles contrastent exactement les critiques et les soutiens.'),
        },
      ),
      hear(
        'Dernier point sur la tempête de verglas à Sherbrooke : le courant a été rétabli dans près de quatre-vingts pour cent des foyers dès ce midi. Toutefois, il est conseillé aux résidents de rester prudents sur les trottoirs glissants et d’éviter de toucher aux branches tombées, car plusieurs équipes d’Hydro-Québec travaillent encore dans le secteur.',
        b('What advice is given to residents even though most power is back?', 'Quel conseil donne-t-on aux habitants malgré le rétablissement du courant dans la majorité des foyers ?'),
        [
          b('Walk carefully on icy sidewalks and avoid touching fallen branches.', 'Rester prudent sur les trottoirs glissants et éviter de toucher aux branches tombées.'),
          b('Stay indoors until Hydro-Québec restores power to all homes tonight.', 'Rester chez soi jusqu’au rétablissement complet ce soir.'),
          b('Clear fallen branches from residential sidewalks before noon.', 'Dégager les branches tombées des trottoirs avant midi.'),
          b('Unplug electrical appliances until teams finish working in the area.', 'Débrancher les appareils tant que les équipes travaillent dans le quartier.'),
        ],
        {
          timer: 40,
          voice: 'f',
          explain: b('« il est conseillé aux résidents de rester prudents sur les trottoirs glissants et d’éviter de toucher aux branches tombées… »', 'La tournure impersonnelle « il est conseillé aux résidents de… » introduit les deux consignes.'),
        },
      ),
      mc(
        P.form,
        [
          'La stagiaire s’est vu offrir un contrat permanent dès la fin de sa formation.',
          'La stagiaire a été offerte un contrat permanent dès la fin de sa formation.',
          'La stagiaire s’est vue offerte un contrat permanent dès la fin de sa formation.',
          'Un contrat permanent s’est fait offrir la stagiaire dès la fin de sa formation.',
        ],
        {
          fr: 'Choisissez la reformulation correcte de « L’entreprise a offert un contrat permanent à la stagiaire ».',
          timer: 30,
          explain: b('Offrir quelque chose À quelqu’un -> s’est vu offrir + COD (un contrat). Both vu and offrir stay invariable!', 'On offre quelque chose À quelqu’un : donc « s’est vu offrir un contrat » (« vu » invariable).'),
        },
      ),
      mc(
        P.word,
        ['de', 'par', 'avec', 'à'],
        {
          fr: 'La grande place historique est entourée ___ cafés animés et de petites librairies.',
          timer: 30,
          explain: b('Static state/description « être entouré de » always uses de (note the second phrase « et de petites librairies » confirms it!).', 'L’état descriptif « être entouré » se construit toujours avec « de ».'),
        },
      ),
      conj(
        'être',
        b('passé composé (moteur du passif passé)', 'passé composé (moteur du passif passé)'),
        [
          ['j’', 'ai été'],
          ['tu', 'as été'],
          ['il / elle', 'a été'],
          ['nous', 'avons été'],
          ['vous', 'avez été'],
          ['ils / elles', 'ont été'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate être in the passé composé (used for a été adoptée, ont été ouverts).', 'Conjuguez être au passé composé (base des passifs : a été adoptée, ont été ouverts).'),
          explain: b('Être uses avoir + invariable été in compound tenses: j’ai été, il a été, nous avons été, ils ont été.', 'Aux temps composés, être prend l’auxiliaire avoir + « été » (toujours invariable).'),
        },
      ),
      gap(
        P.completeText,
        'Une nouvelle campagne de sensibilisation ___ par la municipalité cette semaine. Il ___ avant tout d’encourager le tri du verre dans les immeubles, et il ___ de rappeler les jours de collecte sur chaque porte d’entrée.',
        [['a été lancée'], ['s’agit'], ['convient']],
        {
          choices: [
            ['a été lancée', 'a été lancé', 'a lancé'],
            ['s’agit', 'est', 'fait'],
            ['convient', 'manque', 'faut'],
          ],
          explain: b('Une campagne (f. sg.) -> a été lancée; impersonal il s’agit de; il convient de + infinitive (never *il faut de!).', 'Accord féminin (a été lancée), tournure impersonnelle (il s’agit de), et « il convient de » (car « il faut » ne prend jamais « de » devant un infinitif).'),
        },
      ),
      ord(
        P.order,
        'Il est fortement conseillé de réserver vos places avant vendredi soir.',
        {
          tr: b('It is strongly advised to book your seats before Friday evening.', 'Il est fortement conseillé de réserver vos places avant vendredi soir.'),
          extra: ['conseiller'],
          explain: b('Impersonal passive recommendation: Il est fortement conseillé + de + infinitive.', 'Passif impersonnel : « Il est fortement conseillé de + infinitif ».'),
        },
      ),
      doc(
        DOC_SECURITE_TRAVAIL,
        b('According to the warehouse safety memo, when must minor incidents be reported?', 'Selon la note de sécurité en entrepôt, quand tout incident mineur doit-il être signalé ?'),
        [
          b('On the very same day to the team leader', 'Le jour même au chef d’équipe'),
          b('Only after the visitor badge is returned at main reception', 'Seulement après la remise du badge visiteur à l’accueil'),
          b('Within forty-eight hours if emergency exits are blocked', 'Dans un délai de quarante-huit heures en cas de sortie bloquée'),
          b('Before March 1st using the online safety form', 'Avant le 1er mars sur le formulaire en ligne'),
        ],
        {
          timer: 55,
          explain: b('« il est rappelé que tout incident mineur doit être signalé le jour même au chef d’équipe. »', 'La formule impersonnelle + passif modal (« doit être signalé le jour même ») donne la réponse directe.'),
        },
      ),
      hear(
        'Bonne nouvelle pour les amateurs de musique à Rimouski : bien que la salle polyvalente ait été privée d’électricité pendant deux heures hier soir, le concert d’ouverture a finalement pu être maintenu grâce à un générateur prêté en urgence par une entreprise locale. Aucun spectateur n’a dû se faire rembourser son billet.',
        b('How was the opening concert in Rimouski able to go ahead despite the two-hour power outage?', 'Comment le concert d’ouverture à Rimouski a-t-il pu être maintenu malgré la panne de deux heures ?'),
        [
          b('A local company lent an emergency generator on short notice.', 'Une entreprise locale a prêté un générateur en urgence.'),
          b('Power was restored across Rimouski minutes before the doors opened.', 'Le courant a été rétabli juste avant l’ouverture des portes.'),
          b('The concert was moved outdoors into the main town square.', 'Le concert a été déplacé en plein air sur la place centrale.'),
          b('Half of the audience accepted ticket refunds before the show began.', 'La moitié du public s’est fait rembourser son billet avant le début.'),
        ],
        {
          timer: 45,
          voice: 'm2',
          explain: b('« a finalement pu être maintenu grâce à un générateur prêté en urgence par une entreprise locale. »', 'Le générateur prêté en urgence par une entreprise locale a permis de maintenir le concert sans remboursements.'),
        },
      ),
      dict(
        'La rue principale sera fermée ce samedi afin qu’une fête de quartier y soit organisée.',
        {
          voice: 'f',
          hint: b('Capstone dictation: future passive (sera fermée) + afin que + passive subjunctive (soit organisée).', 'Dictée finale : passif futur (sera fermée) puis passif au subjonctif après « afin que » (soit organisée).'),
        },
      ),
    ],
    [
      b('Check passive tense + agreement first, then confirm who acts (par) vs who receives the action (grammatical subject).', 'Repérez d’abord le temps et l’accord du passif, puis vérifiez qui agit (par) et qui subit l’action (sujet).'),
      b('Remember « il faut + infinitive » NEVER takes de, unlike « il convient de » and « il est conseillé de ».', 'Attention : « il faut » est suivi directement de l’infinitif (sans « de »), contrairement à « il convient de » ou « il est conseillé de ».'),
      b('Use se voir + infinitive and se faire + infinitive to express indirect-object passives naturally at B1/B2.', 'Maîtrisez se voir + infinitif et se faire + infinitif pour éviter tout calque grammatical de l’anglais.'),
    ],
    [
      ['un plan décennal', b('a ten-year plan', 'programme prévu sur dix ans')],
      ['le verglas', b('freezing rain / black ice', 'pluie qui gèle aussitôt au sol')],
      ['rétablir', b('to restore (power, service)', 'remettre en service normal')],
      ['être maintenu(e)', b('to go ahead / remain scheduled', 'être conservé sans annulation')],
      ['la sensibilisation', b('public awareness / outreach', 'action visant à informer et faire prendre conscience')],
    ],
  ),
];

export default lessons;

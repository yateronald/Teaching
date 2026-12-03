import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master everyday present-tense conjugation (-er, -ir, -re, plus faire, prendre, venir), near-future plans with aller + infinitive, and essential place and time prepositions (à, au, en, aux, chez, dans, pendant, depuis) that appear throughout opening TEF Canada, TEFAQ, and TEF IRN 2026 questions.',
    'Maîtrisez le présent des verbes réguliers (-er, -ir, -re) et irréguliers clés (faire, prendre, venir), le futur proche (aller + infinitif) et les prépositions de lieu et de temps (à, au, en, aux, chez, dans, pendant, depuis) testées dès l’ouverture du TEF Canada, du TEFAQ et du TEF IRN 2026.',
  ),
  outcomes: [
    b('Conjugate regular -er/-ir/-re and core irregular verbs in the present', 'Conjuguer les verbes réguliers et irréguliers clés au présent'),
    b('Express upcoming plans and negative schedules with aller + infinitive', 'Exprimer des projets proches et leur négation avec aller + infinitif'),
    b('Select the exact preposition for cities, countries, buildings, and people', 'Choisir la préposition exacte pour villes, pays, lieux et personnes'),
    b('Separate dans (future delay), pendant (duration), and depuis (ongoing time)', 'Distinguer dans (délai futur), pendant (durée) et depuis (action en cours)'),
  ],
};

const C = 'tef26-gr-02';

const lessons: Lesson[] = [
  lesson(
    C, 1,
    ['tef26-gr-02-l1-present-tense-families', 'tef26-gr-02-l1-familles-du-present'],
    b('Present tense verb families', 'Familles du présent de l’indicatif'),
    b('Conjugate -er, -ir, -re verbs and high-frequency irregulars cleanly in schedules, notices, and routines.', 'Conjuguer sans faute les verbes en -er, -ir, -re et les irréguliers fréquents dans les horaires et consignes.'),
    [
      b('Recognise silent vs sounded endings across verb groups', 'Distinguer les terminaisons muettes et sonores'),
      b('Use prendre, faire, and venir in daily TEF contexts', 'Employer prendre, faire et venir dans le quotidien du TEF'),
      b('Catch verb subjects accurately in announcements', 'Repérer le sujet exact du verbe dans une annonce orale'),
    ],
    12,
    [
      exam(
        b('How the present tense drives opening TEF items', 'Le présent dans les premières questions du TEF'),
        b('Across TEF **Compréhension écrite** (40 Q, 60 min) and **Compréhension orale** (40 Q, 40 min, single play, 0 penalty), opening items feature **timetables, service notices, and daily habits** in the present tense. Spotting plural stems (**ils finissent**, **ils prennent**, **elles viennent**) prevents misreading who acts.', 'Dans les épreuves de **Compréhension écrite** (40 Q, 60 min) et de **Compréhension orale** (40 Q, 40 min, écoute unique, 0 pénalité), les premiers extraits portent sur des **horaires, avis de service et habitudes** au présent. Repérer les radicaux du pluriel (**ils finissent, ils prennent, elles viennent**) évite les contresens.'),
      ),
      card(
        b('Three regular families + key irregulars', 'Trois groupes réguliers et irréguliers clés'),
        b('**-er** (*parler*): **-e, -es, -e, -ons, -ez, -ent** (singular & *ils/elles* sound identical!). **-ir** (*finir*): **-is, -is, -it, -issons, -issez, -issent**. **-re** (*attendre*): **-ds, -ds, -d, -ons, -ez, -ent**. High-frequency irregulars **prendre, faire, venir** change stem at **nous / vous / ils**.', '**-er** (*parler*) : **-e, -es, -e, -ons, -ez, -ent** (le singulier et *ils/elles* se prononcent pareil). **-ir** (*finir*) : **-is, -is, -it, -issons, -issez, -issent**. **-re** (*attendre*) : **-ds, -ds, -d, -ons, -ez, -ent**. Les irréguliers **prendre, faire, venir** changent de radical à **nous / vous / ils**.'),
        {
          table: {
            head: [b('Infinitive', 'Infinitif'), 'je / il', 'nous / vous', 'ils / elles'],
            rows: [
              ['travailler (-er)', 'travaille / travaille', 'travaillons / travaillez', 'travaillent'],
              ['finir (-ir)', 'finis / finit', 'finissons / finissez', 'finissent'],
              ['attendre (-re)', 'attends / attend', 'attendons / attendez', 'attendent'],
              ['prendre (irr.)', 'prends / prend', 'prenons / prenez', 'prennent'],
            ],
          },
          ex: [
            ['Les guichets ferment à 17 h et les usagers attendent dehors.', 'The counters close at 5 p.m. and users wait outside.'],
            ['Mes collègues prennent le métro tous les jours.', 'My colleagues take the metro every day.'],
          ],
        },
      ),
      flash(
        b('Essential A1 action verbs', 'Verbes d’action essentiels A1'),
        [
          ['remplir', b('to fill out (form)', 'compléter (un formulaire)')],
          ['attendre', b('to wait for', 'rester jusqu’à l’arrivée')],
          ['répondre', b('to answer / reply', 'donner une réponse')],
          ['prendre', b('to take / catch (transit)', 'utiliser un transport, saisir')],
          ['venir', b('to come', 'se déplacer vers ici')],
          ['fermer', b('to close', 'ne plus être ouvert')],
        ],
      ),
      hear(
        'Chers clients, notre supermarché ferme ses portes dans quinze minutes. Les caisses numéro deux et quatre restent ouvertes pour vos derniers achats.',
        b('What happens in fifteen minutes?', 'Que se passe-t-il dans quinze minutes ?'),
        [
          b('The supermarket closes', 'Le supermarché ferme ses portes'),
          b('Cash registers two and four close now', 'Les caisses deux et quatre ferment maintenant'),
          b('New staff arrive for the night shift', 'De nouveaux employés arrivent'),
          b('All groceries go on half-price sale', 'Tous les produits passent à moitié prix'),
        ],
        { voice: 'f', timer: 35 },
      ),
      doc(
        {
          look: 'notice',
          title: b('Building Notice - Québec City', 'Avis aux locataires - Québec'),
          text: 'AVIS AUX LOCATAIRES\nL’équipe de nettoyage passe tous les jeudis matin dès 8 h.\nMerci de ne rien laisser dans les escaliers et les couloirs.',
        },
        b('When does the cleaning team come?', 'Quand l’équipe de nettoyage passe-t-elle ?'),
        [
          b('Every Thursday morning starting at 8 a.m.', 'Tous les jeudis matin à partir de 8 h'),
          b('Every Tuesday evening after 8 p.m.', 'Tous les mardis soir après 20 h'),
          b('Only on the first Thursday of the month', 'Seulement le premier jeudi du mois'),
          b('On weekends when tenants are away', 'Le week-end en l’absence des locataires'),
        ],
        { timer: 40 },
      ),
      mc(P.form, ['prennent', 'prend', 'prenez', 'prends'], {
        fr: 'Tous les matins, mes collègues ___ le train de 7 h 45.',
        explain: b('Mes collègues = ils/elles -> prennent (double n).', 'Mes collègues = ils/elles -> prennent (deux n).'),
      }),
      mc(P.form, ['finis', 'finit', 'finissez', 'finir'], {
        fr: 'Tu ___ ton travail à quelle heure ce soir ?',
        explain: b('Second person singular (tu) of finir takes -is.', 'Avec tu, finir prend la terminaison -is.'),
      }),
      pairs(
        P.match,
        [
          ['remplir un dossier', b('to complete a file / form', 'écrire les informations demandées')],
          ['prendre un rendez-vous', b('to book an appointment', 'fixer une heure de rencontre')],
          ['attendre le tramway', b('to wait for the tram', 'patienter à l’arrêt')],
          ['répondre au courriel', b('to reply to the email', 'envoyer une réponse écrite')],
          ['finir la journée', b('to finish the workday', 'terminer son travail')],
        ],
      ),
      gap(
        P.completeText,
        'Le vendredi, nous ___ à seize heures, puis nous ___ les courses et nos amis ___ dîner à la maison.',
        [['finissons'], ['faisons'], ['viennent']],
        {
          choices: [
            ['finissons', 'finissent', 'finit'],
            ['faisons', 'faites', 'font'],
            ['viennent', 'venons', 'vient'],
          ],
          explain: b('nous finissons, nous faisons, nos amis (ils) viennent.', 'nous finissons, nous faisons, nos amis (ils) viennent.'),
        },
      ),
      ord(P.order, 'Vous attendez le bus devant la mairie.', {
        extra: ['allons', 'finir'],
        tr: 'You are waiting for the bus in front of the city hall.',
      }),
      conj(
        'faire',
        b('present', 'présent'),
        [['je', 'fais'], ['tu', 'fais'], ['il / elle', 'fait'], ['nous', 'faisons'], ['vous', 'faites'], ['ils / elles', 'font']],
        { given: [0], explain: b('Watch vous faites and ils font: two classic A1 traps.', 'Attention à vous faites et ils font : deux pièges classiques A1.') },
      ),
    ],
    [
      b('Regular endings: -er (-e, -es, -e, -ons, -ez, -ent), -ir (-is, -is, -it, -issons...), -re (-ds, -ds, -d, -ons...).', 'Terminaisons régulières : -er, -ir (-iss- au pluriel), -re (-ds, -ds, -d).'),
      b('Key irregular plural forms: nous faisons / vous faites / ils font; ils prennent; ils viennent.', 'Irréguliers au pluriel : nous faisons / vous faites / ils font ; ils prennent ; ils viennent.'),
      b('Notice how -e, -es, -e, and -ent sound the same in -er verbs: rely on subject pronouns.', 'Les finales -e, -es, -e, -ent se prononcent pareil : repérez le pronom sujet.'),
    ],
    [
      ['la caisse', b('checkout counter', 'endroit où l’on paie')],
      ['le locataire', b('tenant', 'personne qui loue un logement')],
      ['le couloir', b('hallway, corridor', 'passage dans un immeuble')],
      ['le guichet', b('service window, counter', 'comptoir d’accueil ou de vente')],
      ['l’achat (m.)', b('purchase', 'action d’acheter')],
    ],
  ),

  lesson(
    C, 2,
    ['tef26-gr-02-l2-near-future-schedules', 'tef26-gr-02-l2-futur-proche-et-projets'],
    b('Near future: aller + infinitive', 'Futur proche : aller + infinitif'),
    b('Talk about upcoming plans, schedule changes, and negative intentions with aller + infinitive.', 'Exprimer des projets proches, des changements d’horaire et des refus avec aller + infinitif.'),
    [
      b('Form affirmative and negative near future cleanly', 'Construire le futur proche affirmatif et négatif'),
      b('Separate current routines from upcoming plans in audio clips', 'Distinguer l’habitude présente du projet futur à l’écoute'),
      b('Place negation strictly around aller, never around the infinitive', 'Encadrer aller par ne… pas, jamais l’infinitif'),
    ],
    12,
    [
      card(
        b('Aller (present) + infinitive', 'Aller (au présent) + infinitif'),
        b('Use **aller + infinitive** to express an action about to happen or a planned near-future event: *Je **vais déménager** samedi.* *Il **va pleuvoir** ce soir.* Conjugate only **aller**; the second verb stays in the **infinitive**.', 'Employez **aller + infinitif** pour une action imminente ou un projet prévu : *Je **vais déménager** samedi.* *Il **va pleuvoir** ce soir.* On conjugue uniquement **aller** ; le second verbe reste à l’**infinitif**.'),
        {
          ex: [
            ['Demain, nous allons visiter un appartement à Verdun.', 'Tomorrow, we are going to visit an apartment in Verdun.'],
            ['Le technicien va arriver dans dix minutes.', 'The technician is going to arrive in ten minutes.'],
          ],
        },
      ),
      trap(
        b('Negating the near future: wrap aller, not the infinitive!', 'Négation du futur proche : encadrez aller, pas l’infinitif !'),
        b('Always put **ne… pas / jamais / plus** around the conjugated verb **aller**: *Je **ne vais pas** travailler demain.* Never say *Je vais ne pas travailler*. In TEF CO, listen for **va pas / vais pas** to spot cancelled plans.', 'Placez toujours **ne… pas / jamais / plus** autour du verbe conjugué **aller** : *Je **ne vais pas** travailler demain.* Ne dites jamais *Je vais ne pas travailler*. En CO, écoutez bien **va pas / vais pas** pour repérer une annulation.'),
      ),
      flash(
        b('Near-future time markers', 'Marqueurs du futur proche'),
        [
          ['demain', b('tomorrow', 'le jour suivant')],
          ['ce soir', b('tonight / this evening', 'en fin de journée')],
          ['la semaine prochaine', b('next week', 'la semaine qui vient')],
          ['bientôt', b('soon', 'dans peu de temps')],
          ['tout de suite', b('right away', 'immédiatement')],
          ['dans deux jours', b('in two days', 'après un délai de deux jours')],
        ],
      ),
      hear(
        'Bonjour monsieur, c’est Lucas de la plomberie. Je ne vais pas pouvoir passer cet après-midi à cause d’une urgence, mais je vais venir demain matin à neuf heures précises.',
        b('When will the plumber arrive?', 'Quand le plombier va-t-il venir ?'),
        [
          b('Tomorrow morning at 9:00 a.m.', 'Demain matin à 9 h'),
          b('This afternoon as planned', 'Cet après-midi comme prévu'),
          b('Next week on Thursday', 'La semaine prochaine, jeudi'),
          b('He is cancelling the repair completely', 'Il annule complètement la visite'),
        ],
        { voice: 'm', timer: 35, explain: b('Catch the contrast: ne vais pas pouvoir cet après-midi -> vais venir demain matin.', 'Repérez l’opposition : ne vais pas pouvoir cet après-midi -> vais venir demain matin.') },
      ),
      mc(P.form, ['va déménager', 'déménagez', 'aller déménager', 'déménagent'], {
        fr: 'Samedi prochain, ma sœur ___ à Bordeaux pour son nouvel emploi.',
      }),
      mc(P.form, ['va', 'allez', 'vont', 'vais'], {
        fr: 'Regarde les nuages noirs ! Il ___ pleuvoir dans quelques minutes.',
      }),
      sort(
        b('Present routine or near-future plan?', 'Habitude présente ou projet futur ?'),
        [b('Present routine', 'Habitude au présent'), b('Near-future plan', 'Projet au futur proche')],
        [
          ['Je travaille ici tous les jours.', 0],
          ['Nous allons visiter Montréal demain.', 1],
          ['Elle prend toujours son café noir.', 0],
          ['Ils vont signer le bail lundi.', 1],
          ['Vous faites du sport le mardi soir.', 0],
          ['Je vais appeler la banque ce matin.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Ce week-end, je ___ voir mes parents et nous ___ cuisiner ensemble, mais je ne ___ pas rester lundi matin.',
        [['vais'], ['allons'], ['vais']],
        {
          choices: [
            ['vais', 'va', 'allons'],
            ['allons', 'vont', 'allez'],
            ['vais', 'aller', 'vas'],
          ],
          explain: b('je vais, nous allons, je ne vais pas (negation wraps vais).', 'je vais, nous allons, je ne vais pas (la négation encadre vais).'),
        },
      ),
      ord(P.order, 'Nous n’allons pas sortir ce soir.', {
        extra: ['vont', 'jamais'],
        tr: 'We are not going to go out tonight.',
      }),
      conj(
        'prendre',
        b('present', 'présent'),
        [['je', 'prends'], ['tu', 'prends'], ['il / elle', 'prend'], ['nous', 'prenons'], ['vous', 'prenez'], ['ils / elles', 'prennent']],
        { given: [0], explain: b('Prendre drops the d at nous/vous/ils (prenons, prenez, prennent).', 'Prendre perd le d à nous/vous/ils (prenons, prenez, prennent).') },
      ),
      dict('Demain soir, nous allons dîner au restaurant.', {
        voice: 'f2',
        hint: b('Watch the circumflex accent on dîner.', 'Attention à l’accent circonflexe sur dîner.'),
      }),
    ],
    [
      b('Near future = aller (present) + infinitive (je vais partir, il va pleuvoir).', 'Futur proche = aller (au présent) + infinitif (je vais partir, il va pleuvoir).'),
      b('Negate around aller: ne + aller + pas + infinitive (je ne vais pas partir).', 'Négation autour de aller : ne + aller + pas + infinitif (je ne vais pas partir).'),
      b('Listen for time pivots like mais demain / finalement in CO voicemails.', 'Repérez les pivots temporels comme mais demain / finalement dans les messages vocaux.'),
    ],
    [
      ['déménager', b('to move house', 'changer de logement')],
      ['la plomberie', b('plumbing', 'métier lié aux tuyaux et à l’eau')],
      ['signer le bail', b('to sign the lease', 'signer le contrat de location')],
      ['les nuages (m.)', b('clouds', 'masse visible dans le ciel')],
      ['une urgence', b('an emergency', 'situation qui demande une action rapide')],
    ],
  ),

  lesson(
    C, 3,
    ['tef26-gr-02-l3-place-prepositions', 'tef26-gr-02-l3-prepositions-de-lieu'],
    b('Everyday place prepositions in context', 'Prépositions de lieu du quotidien'),
    b('Navigate cities, countries, buildings, and addresses cleanly across TEF reading maps and EO-A dialogues.', 'Maîtriser les prépositions pour villes, pays, lieux et adresses dans les plans et dialogues du TEF.'),
    [
      b('Distinguish à (cities) from en / au / aux (countries)', 'Distinguer à (villes) de en / au / aux (pays)'),
      b('Contract à + le -> au and à + les -> aux for buildings', 'Contracter à + le -> au et à + les -> aux devant les lieux'),
      b('Use chez + person/professional accurately', 'Employer chez + personne ou professionnel sans erreur'),
    ],
    13,
    [
      card(
        b('Cities, countries, buildings, and people', 'Villes, pays, bâtiments et personnes'),
        b('Use **à** before any city (*à Montréal, à Lyon*). For countries: **en** + feminine or vowel country (*en France, en Algérie, en Iran*), **au** + masculine consonant country (*au Canada, au Maroc*), **aux** + plural (*aux États-Unis*). For places: **au** (*au parc*), **à la** (*à la poste*), **à l’** (*à l’hôpital*), **aux** (*aux toilettes*). For a person or doctor: **chez** (*chez le dentiste, chez ma sœur*).', 'Devant une ville : **à** (*à Montréal, à Lyon*). Pour un pays : **en** + féminin ou voyelle (*en France, en Algérie, en Iran*), **au** + masculin consonne (*au Canada, au Maroc*), **aux** + pluriel (*aux États-Unis*). Pour un lieu : **au, à la, à l’, aux**. Pour une personne ou un spécialiste : **chez** (*chez le dentiste, chez ma sœur*).'),
        {
          table: {
            head: [b('Category', 'Catégorie'), b('Preposition', 'Préposition'), b('Example', 'Exemple')],
            rows: [
              [b('City', 'Ville'), 'à', 'à Québec, à Paris'],
              [b('Country (fem. / vowel)', 'Pays (fém. / voyelle)'), 'en', 'en Belgique, en Espagne'],
              [b('Country (masc. / plur.)', 'Pays (masc. / plur.)'), 'au / aux', 'au Sénégal, aux Pays-Bas'],
              [b('Person / specialist', 'Personne / spécialiste'), 'chez', 'chez le médecin, chez Paul'],
            ],
          },
        },
      ),
      tip(
        b('Country gender shortcut (with 4 key exceptions)', 'Astuce pour le genre des pays (avec 4 exceptions)'),
        b('Almost all countries ending in **-e** are feminine (**en** France, **en** Suisse, **en** Tunisie). Four common exceptions ending in **-e** are masculine and take **au**: **au Mexique**, **au Cambodge**, **au Mozambique**, **au Zimbabwe**.', 'Presque tous les pays terminés par **-e** sont féminins (**en** France, **en** Suisse, **en** Tunisie). Quatre exceptions célèbres en **-e** sont masculines et prennent **au** : **au Mexique**, **au Cambodge**, **au Mozambique**, **au Zimbabwe**.'),
      ),
      doc(
        {
          look: 'email',
          title: b('Relocation Office - Welcome Note', 'Agence d’accueil - Bienvenue'),
          text: 'Bonjour Nadia,\nVotre nouveau studio se trouve rue Laurier, juste en face du parc. Le bureau d’accueil de l’immeuble est au premier étage, à côté de l’ascenseur.\nÀ lundi matin !\nL’équipe Logement Montréal',
        },
        b('Where is the building reception office?', 'Où est situé le bureau d’accueil ?'),
        [
          b('On the first floor, next to the lift', 'Au premier étage, à côté de l’ascenseur'),
          b('Across the street from the studio', 'En face du studio, de l’autre côté de la rue'),
          b('Inside the park behind Laurier Street', 'Dans le parc derrière la rue Laurier'),
          b('On the ground floor next to the exit', 'Au rez-de-chaussée près de la sortie'),
        ],
        { timer: 40 },
      ),
      hear(
        'Pour aller à la poste, marchez tout droit sur cette avenue, passez devant la boulangerie et tournez à gauche juste après le pont. Le bâtiment est en face de la banque.',
        b('Where is the post office located?', 'Où se trouve le bureau de poste ?'),
        [
          b('Across from the bank, after the bridge on the left', 'En face de la banque, à gauche après le pont'),
          b('Right next to the bakery before the bridge', 'Juste à côté de la boulangerie avant le pont'),
          b('To the right of the bridge behind the park', 'À droite du pont derrière le parc'),
          b('Inside the bank building on the avenue', 'Dans le bâtiment de la banque'),
        ],
        { voice: 'm2', timer: 35 },
      ),
      dlg(
        b('TEF EO-A call: confirming a dental clinic address', 'Appel TEF EO-A : confirmer l’adresse d’un cabinet'),
        b('Samir phones the clinic to check directions before his first visit.', 'Samir appelle la clinique pour vérifier l’itinéraire avant son rendez-vous.'),
        [['Samir', 'm'], ['Secrétaire', 'f']],
        [
          [1, 'Clinique dentaire du Parc, bonjour !', 'Parc Dental Clinic, hello!'],
          [0, {
            options: [
              'Bonjour ! J’ai rendez-vous chez le dentiste à 14 h. Votre cabinet est bien au troisième étage ?',
              'Bonjour ! J’ai rendez-vous au dentiste à 14 h. Vous êtes en troisième étage ?',
              'Bonjour ! Je vais à le dentiste à 14 h. C’est chez la rue Victor ?',
              'Bonjour ! Je suis dans le dentiste à 14 h. Est-ce que vous allez au troisième ?',
            ],
            explain: b('Use chez + profession (chez le dentiste) and au + ordinal floor (au troisième étage).', 'Employez chez + métier (chez le dentiste) et au + étage (au troisième étage).'),
          }],
          [1, 'Oui, exactement ! Nous sommes en face de la station de métro Jean-Talon.', 'Yes, exactly! We are across from the Jean-Talon metro station.'],
          [0, {
            options: [
              'Très bien, et est-ce qu’il y a une pharmacie près de la clinique ?',
              'Très bien, et est-ce qu’il y a une pharmacie chez la clinique ?',
              'Très bien, et est-ce qu’il y a une pharmacie en la clinique ?',
              'Très bien, et est-ce qu’il y a une pharmacie au clinique ?',
            ],
            explain: b('Near a place = près de + article + noun (près de la clinique).', 'Proche d’un lieu = près de + article + nom (près de la clinique).'),
          }],
          [1, 'Oui, juste à côté de notre entrée principale.', 'Yes, right next to our main entrance.'],
          [0, 'Merci beaucoup, à tout à l’heure !', 'Thank you very much, see you soon!'],
        ],
        true,
      ),
      mc(P.word, ['au … à', 'en … à', 'à … au', 'aux … en'], {
        fr: 'Mon frère travaille ___ Canada depuis l’an dernier, ___ Ottawa.',
      }),
      mc(P.word, ['chez', 'à', 'dans', 'au'], {
        fr: 'Je dois passer ___ le médecin cet après-midi à quinze heures.',
      }),
      sort(
        b('Match each country with the right preposition.', 'Associez chaque pays à sa préposition.'),
        ['en', 'au', 'aux'],
        [
          ['France', 0],
          ['Algérie', 0],
          ['Canada', 1],
          ['Mexique', 1],
          ['États-Unis', 2],
          ['Pays-Bas', 2],
        ],
      ),
      gap(
        P.completeText,
        'Habitez-vous ___ Suisse ou ___ Québec ? Non, je vis ___ Lyon, ___ ma tante pendant mes études.',
        [['en'], ['au'], ['à'], ['chez']],
        {
          choices: [
            ['en', 'au', 'à'],
            ['au', 'en', 'aux'],
            ['à', 'en', 'dans'],
            ['chez', 'à', 'au'],
          ],
          explain: b('en Suisse (fem.), au Québec (masc.), à Lyon (city), chez ma tante (person).', 'en Suisse (fém.), au Québec (masc.), à Lyon (ville), chez ma tante (personne).'),
        },
      ),
      ord(P.order, 'La pharmacie est juste à côté du supermarché.', {
        extra: ['chez', 'en'],
        tr: 'The pharmacy is right next to the supermarket.',
      }),
      say(
        'J’habite à Montréal, au Canada, près de la station de métro.',
        'I live in Montréal, in Canada, near the metro station.',
        { tip: b('Keep clear distinction between à Montréal and au Canada.', 'Distinguez nettement à Montréal et au Canada.') },
      ),
    ],
    [
      b('Cities take à; feminine/vowel countries take en; masculine countries take au; plural countries take aux.', 'Villes : à ; pays féminins ou à voyelle : en ; masculins : au ; pluriels : aux.'),
      b('Always use chez before a person or professional (chez le dentiste, chez moi).', 'Employez toujours chez devant une personne ou un professionnel.'),
      b('Notice de + le contracts to du (en face du parc, à côté du supermarché).', 'Attention aux contractions : de + le = du (en face du parc, à côté du supermarché).'),
    ],
    [
      ['en face de', b('across from, opposite', 'de l’autre côté')],
      ['à côté de', b('next to', 'tout près de')],
      ['le pont', b('bridge', 'passage au-dessus d’une rivière ou route')],
      ['tout droit', b('straight ahead', 'sans tourner')],
      ['l’itinéraire (m.)', b('route, directions', 'chemin à suivre')],
    ],
  ),

  lesson(
    C, 4,
    ['tef26-gr-02-l4-time-prepositions-contractions', 'tef26-gr-02-l4-temps-et-contractions'],
    b('Time markers: dans, pendant, depuis', 'Repères temporels : dans, pendant, depuis'),
    b('Stop mixing up dans, pendant, and depuis, and master opening-hour contractions (du… au…, en + month/season).', 'Ne plus confondre dans, pendant et depuis, et maîtriser les contractions d’horaires (du… au…, en + mois/saison).'),
    [
      b('Choose accurately between dans, pendant, and depuis', 'Choisir avec précision entre dans, pendant et depuis'),
      b('Use en for months and seasons except au printemps', 'Employer en pour les mois et saisons sauf au printemps'),
      b('Read du… au… and de… à… schedules in TEF documents', 'Lire les plages horaires du… au… et de… à… dans les avis'),
    ],
    13,
    [
      trap(
        b('The English "for / in" trap: dans vs pendant vs depuis', 'Le piège de la durée : dans contre pendant et depuis'),
        b('**dans** + duration = *how soon* in the future (*Le train part **dans** dix minutes*). **pendant** + duration = total length of an event (*J’attends **pendant** dix minutes*). **depuis** + duration/start = started in the past and **still continuing now** (*J’habite ici **depuis** deux ans*).', '**dans** + durée = *délai futur* avant le début (*Le train part **dans** dix minutes*). **pendant** + durée = *durée totale* d’une action (*J’attends **pendant** dix minutes*). **depuis** + durée/date = action commencée avant et **qui continue maintenant** (*J’habite ici **depuis** deux ans*).'),
      ),
      card(
        b('Months, seasons & schedule ranges', 'Mois, saisons et plages d’ouverture'),
        b('Use **en** before all months (*en janvier, en août*) and three seasons (**en été, en automne, en hiver**), but **au printemps**! For date/day ranges with articles, use **du… au…** (*ouvert du lundi au vendredi*); for hours, use **de… à…** (*de 9 h à 17 h*).', 'Utilisez **en** devant tous les mois (*en janvier, en août*) et trois saisons (**en été, en automne, en hiver**), mais **au printemps** ! Pour les jours avec article : **du… au…** (*du lundi au vendredi*) ; pour les heures : **de… à…** (*de 9 h à 17 h*).'),
        {
          ex: [
            ['La piscine ouvre en mai et ferme en septembre.', 'The pool opens in May and closes in September.'],
            ['Le guichet reçoit du mardi au samedi, de 8 h 30 à 16 h.', 'The counter is open from Tuesday to Saturday, 8:30 a.m. to 4 p.m.'],
          ],
        },
      ),
      flash(
        b('Time-range flashcards', 'Fiches repères de temps'),
        [
          ['dans + durée', b('in X time (future delay)', 'délai avant une action future')],
          ['pendant + durée', b('for / during X time (total span)', 'durée complète d’un événement')],
          ['depuis + durée', b('since / for X time (still ongoing)', 'commencé avant et toujours vrai')],
          ['du… au…', b('from [day] to [day]', 'plage de jours (lundi au vendredi)')],
          ['de… à…', b('from [hour] to [hour]', 'plage horaire (9 h à 17 h)')],
          ['au printemps', b('in spring (exception to en)', 'seule saison avec au')],
        ],
      ),
      mc(P.word, ['du … au', 'de … à', 'au … à', 'en … en'], {
        fr: 'Le musée municipal est ouvert ___ mardi ___ dimanche.',
      }),
      mc(P.word, ['dans', 'pendant', 'depuis', 'à'], {
        fr: 'Dépêchez-vous, le bus part ___ vingt minutes !',
        explain: b('Future departure in 20 minutes -> dans.', 'Départ futur dans un délai de 20 minutes -> dans.'),
      }),
      doc(
        {
          look: 'notice',
          title: b('Library Winter Hours', 'Horaires d’hiver - Bibliothèque'),
          text: 'HORAIRES D’HIVER\nOuvert du lundi au vendredi, de 9 h à 18 h.\nFermé le samedi et le dimanche en janvier et en février.\nRéouverture complète au printemps.',
        },
        b('When is the library closed during winter?', 'Quand la bibliothèque est-elle fermée en hiver ?'),
        [
          b('On weekends during January and February', 'Le week-end en janvier et en février'),
          b('Every Monday and Friday morning', 'Tous les lundis et vendredis matin'),
          b('All week from 9 a.m. to 6 p.m.', 'Toute la semaine de 9 h à 18 h'),
          b('During the whole spring season', 'Pendant tout le printemps'),
        ],
        { timer: 40 },
      ),
      gap(
        P.completeText,
        'Je travaille dans cette entreprise ___ trois mois, et je vais partir en vacances ___ deux semaines, ___ août.',
        [['depuis'], ['dans'], ['en']],
        {
          choices: [
            ['depuis', 'dans', 'pendant'],
            ['dans', 'depuis', 'à'],
            ['en', 'au', 'dans'],
          ],
          explain: b('Still working there -> depuis; leaving in 2 weeks -> dans; month -> en août.', 'Toujours en poste -> depuis ; départ futur -> dans ; mois -> en août.'),
        },
      ),
      pairs(
        P.match,
        [
          ['du lundi au vendredi', b('Monday through Friday', 'tous les jours ouvrables')],
          ['au printemps', b('in the spring', 'durant la saison des fleurs')],
          ['dans dix minutes', b('ten minutes from now', 'd’ici dix minutes')],
          ['pendant une semaine', b('for one whole week', 'durant sept jours')],
          ['depuis ce matin', b('since this morning', 'à partir de ce matin jusqu’à maintenant')],
        ],
      ),
      ord(P.order, 'Le bureau ferme à dix-sept heures en hiver.', {
        extra: ['au', 'dans'],
        tr: 'The office closes at 5 p.m. in winter.',
      }),
      say(
        'Le magasin est ouvert du mardi au samedi, de neuf heures à dix-neuf heures.',
        'The shop is open Tuesday to Saturday, from 9 a.m. to 7 p.m.',
        { tip: b('Pronounce the liaison in neuf heures clearly as [nœvœʁ].', 'Faites bien la liaison sonore dans neuf heures : [nœvœʁ].') },
      ),
      dict('Au printemps, nous allons partir dans trois jours.', {
        voice: 'm',
        hint: b('Remember au printemps and the -s at the end of jours.', 'Pensez à au printemps et au -s final de jours.'),
      }),
    ],
    [
      b('dans = future delay; pendant = total duration; depuis = started earlier and still ongoing.', 'dans = délai futur ; pendant = durée globale ; depuis = dure encore maintenant.'),
      b('Months & seasons take en (en janvier, en été, en hiver) except au printemps.', 'Mois et saisons prennent en, sauf au printemps.'),
      b('Use du… au… for days and de… à… for clock times.', 'Employez du… au… pour les jours et de… à… pour les heures.'),
    ],
    [
      ['se dépêcher', b('to hurry up', 'aller plus vite')],
      ['la réouverture', b('reopening', 'nouvelle ouverture après fermeture')],
      ['le délai', b('delay, timeframe', 'temps accordé avant une échéance')],
      ['l’entreprise (f.)', b('company, business', 'société où l’on travaille')],
      ['le jour ouvrable', b('working day', 'jour normal de travail')],
    ],
  ),

  lesson(
    C, 5,
    ['tef26-gr-02-l5-graded-assignment', 'tef26-gr-02-l5-devoir-note'],
    b('Graded TEF Assignment: Present, Future & Prepositions', 'Devoir noté type TEF : présent, futur et prépositions'),
    b('Complete a timed A1 exam block combining notices, single-play audio, prepositions, conjugation, and synthesis dictation.', 'Réalisez une épreuve chronométrée combinant avis, audios à écoute unique, prépositions, conjugaison et dictée finale.'),
    [
      b('Decode schedules, directions, and changes in timed TEF documents', 'Décoder horaires, lieux et changements en temps limité'),
      b('Apply present, near future, and prepositions accurately together', 'Combiner présent, futur proche et prépositions sans faute'),
      b('Pass a strict synthesis dictation covering seasons and transit', 'Réussir une dictée de synthèse rigoureuse sur les saisons et transports'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Present, Near Future & Prepositions', 'Devoir noté type TEF : présent, futur proche et prépositions'),
        b('Complete these **10 exam-style tasks** under TEF rules (**0 penalty** for wrong answers, single-play listening, free reading review). Clean command of verb forms and time/place prepositions protects easy points on the road to **NCLC 7** and **TEF IRN 2026 A2/B1/B2** certifications.', 'Complétez ces **10 exercices type TEF** selon les règles officielles (**0 pénalité**, écoute unique en CO, relecture libre en CE). La précision sur les verbes et prépositions sécurise des points rapides vers le **NCLC 7** et le **TEF IRN 2026 A2/B1/B2**.'),
      ),
      doc(
        {
          look: 'ad',
          title: b('Community French Workshop', 'Atelier de conversation française'),
          text: 'ATELIER DE CONVERSATION\nTous les mercredis de 18 h à 19 h 30, au centre communautaire.\nLes nouvelles séances commencent en octobre.\nInscription gratuite à l’accueil.',
        },
        b('When do the new conversation sessions take place?', 'Quand ont lieu les séances de l’atelier ?'),
        [
          b('Every Wednesday from 6:00 p.m. to 7:30 p.m., starting in October', 'Tous les mercredis de 18 h à 19 h 30, dès octobre'),
          b('Every weekend at the municipal library', 'Tous les week-ends à la bibliothèque municipale'),
          b('Only on Wednesday mornings in spring', 'Seulement le mercredi matin au printemps'),
          b('Daily for a fee of 30 dollars', 'Tous les jours pour 30 dollars'),
        ],
        { timer: 45 },
      ),
      doc(
        {
          look: 'sms',
          title: b('SMS - Meeting Point', 'SMS - Point de rendez-vous'),
          text: 'Coucou ! Mon train arrive à 14 h 10 à la gare du Nord. Je vais t’attendre devant la librairie, juste à côté du quai 3. À tout à l’heure !',
        },
        b('Where will the friend wait?', 'Où l’ami va-t-il attendre ?'),
        [
          b('In front of the bookshop next to platform 3', 'Devant la librairie, à côté du quai 3'),
          b('Inside the train on platform 14', 'Dans le train au quai 14'),
          b('Outside the main station exit', 'À l’extérieur, devant la sortie principale'),
          b('At the ticket counter on the left', 'Au guichet des billets à gauche'),
        ],
        { timer: 40 },
      ),
      hear(
        'Bonjour, madame Tremblay est en réunion pendant une heure. Elle va vous rappeler dans l’après-midi dès son retour au bureau.',
        b('What is Ms Tremblay doing right now?', 'Que fait madame Tremblay en ce moment ?'),
        [
          b('She is in a meeting for one hour', 'Elle est en réunion pendant une heure'),
          b('She is calling clients from home', 'Elle rappelle ses clients de chez elle'),
          b('She is leaving the office in ten minutes', 'Elle quitte le bureau dans dix minutes'),
          b('She will be away for the whole week', 'Elle est absente toute la semaine'),
        ],
        { voice: 'f', timer: 35 },
      ),
      hear(
        'Chers visiteurs, il fait beau ce matin, mais il va pleuvoir en fin d’après-midi. Le concert de dix-huit heures va donc avoir lieu dans la grande salle de la mairie.',
        b('Where will the 6 p.m. concert take place?', 'Où le concert de 18 h va-t-il avoir lieu ?'),
        [
          b('Inside the main hall of the city hall', 'Dans la grande salle de la mairie'),
          b('Outdoors in the central park', 'Dehors dans le parc central'),
          b('In front of the train station', 'Devant la gare routière'),
          b('It is postponed until tomorrow morning', 'Il est reporté à demain matin'),
        ],
        { voice: 'm2', timer: 40 },
      ),
      mc(P.form, ['vont', 'allons', 'allez', 'va'], {
        fr: 'Cet été, mes cousins ___ visiter le Québec pendant trois semaines.',
      }),
      mc(P.word, ['en … au', 'au … en', 'à … aux', 'dans … à'], {
        fr: 'Mes collègues habitent ___ Belgique, mais ils travaillent ___ Luxembourg.',
      }),
      gap(
        P.completeText,
        'J’___ mon ami ___ le café depuis vingt minutes, et nous ___ partir au cinéma ___ dix minutes.',
        [['attends'], ['devant'], ['allons'], ['dans']],
        {
          choices: [
            ['attends', 'attend', 'attendent'],
            ['devant', 'chez', 'en'],
            ['allons', 'vont', 'allez'],
            ['dans', 'depuis', 'pendant'],
          ],
          explain: b('j’attends, devant le café, nous allons partir, dans dix minutes (future delay).', 'j’attends, devant le café, nous allons partir, dans dix minutes (délai futur).'),
        },
      ),
      ord(P.order, 'Elles ne vont pas travailler en août.', {
        extra: ['au', 'rien'],
        tr: 'They are not going to work in August.',
      }),
      conj(
        'venir',
        b('present', 'présent'),
        [['je', 'viens'], ['tu', 'viens'], ['il / elle', 'vient'], ['nous', 'venons'], ['vous', 'venez'], ['ils / elles', 'viennent']],
        { given: [0], explain: b('Double n in ils/elles viennent matches prennent.', 'Le double n de ils/elles viennent fonctionne comme prennent.') },
      ),
      dict('En hiver, je prends toujours le métro pour aller au travail.', {
        voice: 'f',
        strict: true,
        prompt: b('Capstone dictation: listen once carefully, then write the full sentence.', 'Dictée finale : écoutez attentivement et transcrivez toute la phrase.'),
      }),
    ],
    [
      b('Always attach aller + infinitive for near plans; place ne… pas around aller.', 'Utilisez aller + infinitif pour les projets proches et placez ne… pas autour d’aller.'),
      b('Cities -> à; countries -> en (fem./vowel), au (masc.), aux (plural); people -> chez.', 'Villes -> à ; pays -> en / au / aux ; personnes -> chez.'),
      b('dans = future wait time; pendant = full duration; depuis = ongoing up to now.', 'dans = délai futur ; pendant = durée ; depuis = action continue.'),
    ],
    [
      ['la séance', b('session', 'période d’activité ou de cours')],
      ['le quai', b('train platform', 'bord où s’arrête le train')],
      ['avoir lieu', b('to take place', 'se dérouler')],
      ['la mairie', b('city hall', 'hôtel de ville')],
      ['dès', b('starting from, as soon as', 'à partir de')],
    ],
  ),
];

export default lessons;

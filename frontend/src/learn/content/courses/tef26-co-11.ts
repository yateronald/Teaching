import type { CourseAbout, Lesson } from '../../types';
import { P, b, conj, culture, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Modern 2026 TEF Listening items feature correspondents, officials, and everyday witnesses from across the Francophone world, not just Paris and Montréal. This B2 course sharpens your ear across Belgian (RTBF: septante, nonante, GSM, savoir = pouvoir) and Swiss (RTS: huitante, natel, déjeuner/dîner/souper) media, North African newsrooms in Casablanca and Algiers, and West African reporters in Dakar and Abidjan.',
    'Les épreuves récentes de compréhension orale du TEF 2026 font entendre journalistes, élus et témoins de toute la francophonie, bien au-delà de Paris et Montréal. Ce cours B2 entraîne votre oreille aux médias belges (RTBF : septante, nonante, GSM, savoir = pouvoir) et suisses (RTS : huitante, natel), aux radios de Casablanca et d’Alger, ainsi qu’aux correspondants de Dakar et d’Abidjan.',
  ),
  outcomes: [
    b('Decode Belgian and Swiss numbers (septante, huitante, nonante) and mobile/meal terms instantly', 'Décoder instantanément nombres belges et suisses (septante, huitante, nonante) et termes du quotidien'),
    b('Follow news reports from Casablanca and Algiers without getting tripped up by unfamiliar place names', 'Suivre reportages de Casablanca et d’Alger sans perdre le fil devant les noms locaux'),
    b('Understand West African journalists and interviewees in Dakar and Abidjan across syllable-timed speech', 'Comprendre correspondants et témoins de Dakar et d’Abidjan au débit syllabique net'),
    b('Avoid cross-regional false friends (savoir/pouvoir, dîner, tantôt, maquis) on single-play B2 clips', 'Éviter les faux amis entre régions francophones (savoir/pouvoir, dîner, tantôt, maquis) en écoute unique'),
  ],
};

const C = 'tef26-co-11';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-11-l1-belgium-switzerland-media', 'tef26-co-11-l1-belgique-et-suisse-medias'],
    b('Belgium (RTBF) & Switzerland (RTS): numbers, phones & traps', 'Belgique (RTBF) et Suisse (RTS) : chiffres, téléphones et pièges'),
    b('Master Belgian and Swiss numbers, mobile terms, student housing, and polite modal switches.', 'Maîtriser nombres belges et suisses, termes de téléphonie, logement étudiant et emplois de savoir.'),
    [
      b('Recognize 2026 TEF CO global Francophone reporter diversity', 'Comprendre la diversité des accents dans le TEF CO 2026'),
      b('Decode septante (70), huitante (80), nonante (90), GSM, natel, and kot on a single listen', 'Décoder septante, huitante, nonante, GSM, natel et kot dès la première écoute'),
      b('Distinguish Belgian "savoir = pouvoir" and meal terms in Brussels & Geneva clips', 'Repérer « savoir = pouvoir » en Belgique et les horaires de repas suisses et belges'),
    ],
    12,
    [
      exam(
        b('Global Francophone media on the 2026 TEF Listening test', 'La francophonie mondiale au TEF CO 2026'),
        b(
          'In the modernized **TEF Listening test** (40 questions, 40 minutes, single play, zero penalty), you hear correspondents and witnesses from **Brussels (RTBF)**, **Geneva/Lausanne (RTS)**, **North Africa**, and **West Africa**. Standard journalistic grammar stays intact: what shifts is **rhythm**, **numbers**, and a handful of **local everyday nouns**.',
          'Dans le **TEF CO** modernisé (40 questions, 40 minutes, écoute unique, zéro point négatif), vous entendez journalistes et témoins de **Bruxelles (RTBF)**, **Genève/Lausanne (RTS)**, du **Maghreb** et d’**Afrique de l’Ouest**. La grammaire reste standard : seuls changent le **rythme**, quelques **nombres** et certains **mots du quotidien**.',
        ),
      ),
      culture(
        b('Brussels (RTBF) & Geneva/Lausanne (RTS) essentials', 'Repères essentiels : Belgique (RTBF) et Suisse (RTS)'),
        b(
          'Know these high-frequency items tested in Belgian and Swiss clips:\n• **Numbers**: **septante** (70, BE & CH), **huitante** (80, western CH, while Belgium keeps *quatre-vingts*), **nonante** (90, BE & CH)\n• **Mobile phone**: **un GSM** (Belgium), **un natel** (Switzerland)\n• **Student room**: **un kot** (Belgium)\n• **Belgian trap**: **savoir = pouvoir** (*Je ne sais pas venir* = I cannot come!) & **tantôt** = earlier or later today.',
          'Retenez ces repères fréquents en Belgique et en Suisse romande :\n• **Nombres** : **septante** (70, BE et CH), **huitante** (80, Suisse romande ; la Belgique garde *quatre-vingts*), **nonante** (90, BE et CH)\n• **Téléphone portable** : **un GSM** (Belgique), **un natel** (Suisse)\n• **Chambre étudiante** : **un kot** (Belgique)\n• **Piège belge** : **savoir = pouvoir** (*Je ne sais pas venir* = Je ne peux pas venir) et **tantôt** = plus tôt ou plus tard aujourd’hui.',
        ),
        {
          ex: [
            ['La ligne septante-deux circule jusqu’à vingt-trois heures.', b('Bus line 72 runs until 11 p.m.', 'Septante-deux = 72 en Belgique et en Suisse.')],
            ['Je ne sais pas répondre sur mon GSM avant tantôt.', b('I cannot answer my cell phone until later today.', 'Savoir = pouvoir ; GSM = portable en Belgique.')],
          ],
        },
      ),
      flash(
        b('Belgium & Switzerland vocabulary', 'Vocabulaire Belgique et Suisse'),
        [
          ['septante', b('seventy (70, BE & CH)', 'soixante-dix en Belgique et Suisse')],
          ['huitante', b('eighty (80, western Switzerland)', 'quatre-vingts en Suisse romande')],
          ['nonante', b('ninety (90, BE & CH)', 'quatre-vingt-dix en Belgique et Suisse')],
          ['un GSM', b('a mobile phone (Belgium)', 'téléphone portable en Belgique')],
          ['un natel', b('a mobile phone (Switzerland)', 'téléphone portable en Suisse')],
          ['un kot', b('a student room / studio (Belgium)', 'logement étudiant en Belgique')],
        ],
      ),
      hear(
        'À Bruxelles, la société de transport signale que le bus septante-et-un accuse quinze minutes de retard près d’Ixelles à cause d’une forte drache. Les étudiants rejoignant leur kot peuvent emprunter les trams huit ou nonante-quatre jusqu’à nouvel ordre.',
        b('Which alternative transit lines should Brussels students take right now?', 'Quelles lignes les étudiants bruxellois doivent-ils prendre dès maintenant ?'),
        [
          b('Tram line 8 or tram line 94', 'Le tram 8 ou le tram 94'),
          b('Bus line 71 only, which runs on schedule', 'Uniquement le bus 71, qui est à l’heure'),
          b('Tram line 74 or line 80', 'Le tram 74 ou le tram 80'),
          b('No trams are operating anywhere in Brussels', 'Aucun tram ne circule à Bruxelles'),
        ],
        {
          voice: 'm',
          explain: b('"Septante-et-un" is 71 (delayed by heavy rain, "une drache"); students going home to their student flat ("kot") switch to trams 8 or 94 ("nonante-quatre").', 'Le bus 71 (septante-et-un) est retardé par une averse (drache) ; les étudiants rejoignant leur logement (kot) prennent le tram 8 ou 94 (nonante-quatre).'),
        },
      ),
      hear(
        'Bonjour Marc, c’est Céline à Lausanne ! Notre séance de travail commence finalement à huit heures et demie, pas à neuf heures. Rappelle-moi sur mon natel dès que tu descends du train pour qu’on règle le budget de nonante mille francs.',
        b('How should Marc contact Céline once he gets off the train in Lausanne?', 'Comment Marc doit-il joindre Céline en descendant du train à Lausanne ?'),
        [
          b('Call her on her mobile phone about the 90,000-franc budget', 'L’appeler sur son téléphone portable pour le budget de 90 000 francs'),
          b('Send an email regarding an 80,000-franc meeting at 9:00 a.m.', 'Envoyer un courriel pour une séance à 9 h sur 80 000 francs'),
          b('Meet her at 9:30 a.m. at the Geneva train station', 'La retrouver à 9 h 30 en gare de Genève'),
          b('Wait until tomorrow morning because the budget changed to 70,000', 'Attendre demain matin car le budget passe à 70 000 francs'),
        ],
        {
          voice: 'f',
          explain: b('"Natel" is Swiss French for mobile phone; "nonante mille" means 90,000, and the work session ("séance") moved earlier to 8:30 a.m.', 'En Suisse, le natel désigne le téléphone mobile et nonante mille correspond à 90 000.'),
        },
      ),
      pairs(
        P.match,
        [
          ['septante', b('70 (Belgium / Switzerland)', 'soixante-dix')],
          ['huitante', b('80 (western Switzerland)', 'quatre-vingts')],
          ['nonante', b('90 (Belgium / Switzerland)', 'quatre-vingt-dix')],
          ['un GSM', b('cell phone (Belgium)', 'téléphone portable en Belgique')],
          ['un natel', b('cell phone (Switzerland)', 'téléphone portable en Suisse')],
          ['un kot', b('student room (Belgium)', 'chambre ou studio étudiant en Belgique')],
        ],
      ),
      sort(
        b('Sort each expression into Belgium (RTBF) or Switzerland (RTS).', 'Classez chaque mot : Belgique (RTBF) ou Suisse (RTS).'),
        [b('Belgium (RTBF)', 'Belgique (RTBF)'), b('Switzerland (RTS)', 'Suisse (RTS)')],
        [
          ['un GSM', 0],
          ['un natel', 1],
          ['un kot étudiant', 0],
          ['huitante', 1],
          ['une drache (averse)', 0],
          ['le service du feu (pompiers)', 1],
        ],
      ),
      gap(
        P.completeText,
        'À Bruxelles, le bus ___ est bloqué, donc prenez la ligne ___ . À Genève, laissez un message sur mon ___ si vous arrivez après midi.',
        [['septante'], ['nonante'], ['natel']],
        {
          choices: [
            ['septante', 'huitante', 'kot'],
            ['nonante', 'GSM', 'drache'],
            ['natel', 'septante', 'tram'],
          ],
          explain: b('Brussels lines 70 (septante) and 90 (nonante); Swiss mobile phone (natel).', 'Lignes belges septante (70) et nonante (90) ; téléphone suisse (natel).'),
        },
      ),
      ord(
        P.order,
        'Je ne sais malheureusement pas venir à la réunion de tantôt.',
        {
          tr: b('Unfortunately I cannot come to the meeting later today. (Belgian usage)', 'Je ne peux malheureusement pas venir à la réunion d’aujourd’hui.'),
          extra: ['jamais'],
          explain: b('In Belgian French, "Je ne sais pas venir" means "I am not able to come", and "tantôt" refers to later today.', 'En français de Belgique, « Je ne sais pas » = je ne peux pas, et « tantôt » = plus tard aujourd’hui.'),
        },
      ),
      conj(
        'savoir',
        b('Present tense (used both for knowing & Belgian "being able to")', 'Présent (connaître / pouvoir en Belgique)'),
        [
          ['je', 'sais'],
          ['tu', 'sais'],
          ['il / elle', 'sait'],
          ['nous', 'savons'],
          ['vous', 'savez'],
          ['ils / elles', 'savent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular stem sai- (-s, -s, -t), plural stem sav- (-ons, -ez, -ent).', 'Singulier : je sais, il sait ; pluriel : nous savons, ils savent.'),
        },
      ),
      say(
        'Appelez-moi sur mon GSM ou sur mon natel si la ligne septante est perturbée.',
        b('Call me on my mobile (BE or CH) if line 70 is disrupted.', 'Appelez-moi sur mon portable si la ligne 70 est perturbée.'),
      ),
    ],
    [
      b('Belgian and Swiss media use septante (70) and nonante (90); western Switzerland also uses huitante (80).', 'En Belgique et en Suisse : septante (70), nonante (90) ; en Suisse romande : huitante (80).'),
      b('Mobile phone is "GSM" in Belgium and "natel" in Switzerland.', 'Le téléphone portable s’appelle GSM en Belgique et natel en Suisse.'),
      b('In Belgian French, "savoir" often replaces "pouvoir" ("Je ne sais pas ouvrir le fichier" = I cannot open the file).', 'En Belgique, « savoir » remplace souvent « pouvoir » pour exprimer une capacité ou possibilité.'),
      b('A "kot" is Belgian student accommodation, and "une drache" is a sudden heavy downpour.', 'Un kot désigne un logement étudiant en Belgique, et une drache une forte pluie.'),
    ],
    [
      ['septante / nonante', b('70 / 90 (Belgium & Switzerland)', 'soixante-dix / quatre-vingt-dix')],
      ['huitante', b('80 (western Switzerland)', 'quatre-vingts en Suisse romande')],
      ['un GSM / un natel', b('mobile phone (BE / CH)', 'téléphone portable en Belgique / Suisse')],
      ['un kot', b('student room (Belgium)', 'chambre d’étudiant en Belgique')],
      ['une drache', b('heavy downpour (Belgium)', 'forte averse soudaine')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-11-l2-maghreb-casablanca-algiers', 'tef26-co-11-l2-maghreb-casablanca-alger'],
    b('Maghreb media & reporters: Casablanca & Algiers', 'Médias du Maghreb : Casablanca et Alger'),
    b('Follow North African radio reports on urban transit, solar cooperatives, and tech startups clearly.', 'Suivre reportages radio de Casablanca et d’Alger sur transports urbains, coopératives solaires et jeunes pousses.'),
    [
      b('Adapt to crisp consonants and strong uvular R in Moroccan, Algerian, and Tunisian radio French', 'S’adapter aux consonnes nettes et au R marqué des médias marocains, algériens et tunisiens'),
      b('Recognize local media terms (la wilaya, le dirham, le dinar, désengorger, la desserte)', 'Reconnaître le lexique civique et économique du Maghreb (wilaya, dirham, dinar, désengorger)'),
      b('Focus on policy causes, pricing, and solutions rather than unfamiliar neighborhood names', 'Se concentrer sur causes, tarifs et solutions plutôt que sur les noms de quartiers inconnus'),
    ],
    12,
    [
      culture(
        b('North African Francophone radio: clarity, cadence & local nouns', 'Radios francophones du Maghreb : articulation nette et termes civiques'),
        b(
          'Broadcast journalists in **Casablanca, Rabat, Algiers, and Tunis** use clear, formal standard French with crisp **/t/ and /d/** consonants and a resonant uvular **/r/**. A few civic and economic nouns reflect local institutions:\n• **la wilaya** = administrative province / governorate (Algeria / Morocco)\n• **le dirham** (Morocco) / **le dinar** (Algeria, Tunisia)\n• **désengorger** = to relieve traffic congestion\n• **la desserte** = transit service coverage to a district.',
          'Les journalistes de **Casablanca, Rabat, Alger et Tunis** parlent un français soutenu très articulé, avec des **/t/ et /d/ bien nets** et un **/r/ appuyé**. Quelques noms civiques reviennent souvent :\n• **la wilaya** = circonscription administrative régionale (Algérie / Maroc)\n• **le dirham** (Maroc) / **le dinar** (Algérie, Tunisie)\n• **désengorger** = réduire les embouteillages\n• **la desserte** = liaison de transport vers un quartier.',
        ),
        {
          ex: [
            ['La nouvelle ligne de tramway permet de désengorger les grands axes.', b('The new tram line relieves congestion on main roads.', 'Désengorger = fluidifier le trafic.')],
            ['Trois wilayas testent l’irrigation par énergie solaire dès cette année.', b('Three provinces are testing solar irrigation starting this year.', 'Wilaya = division administrative régionale.')],
          ],
        },
      ),
      tip(
        b('Never freeze on unfamiliar street or district names', 'Ne bloquez jamais sur un nom de quartier inconnu'),
        b(
          'If a clip mentions *Maârif*, *Bab El Oued*, or *Sidi Bernoussi*, **ignore spelling and stay focused on the action verb right after it**: *va relier*, *sera prolongée*, *coûtera moitié prix*. TEF CO never asks you to spell local districts: only who benefits and how!',
          'Si un reportage cite *Maârif*, *Bab El Oued* ou *Sidi Bernoussi*, **ne vous bloquez pas sur le nom propre** : écoutez le **verbe d’action** juste après (*va relier*, *coûtera moitié prix*, *remplace l’ancien bus*). Le TEF ne teste jamais la géographie locale, mais la règle pratique !',
        ),
      ),
      flash(
        b('Maghreb media & civic vocabulary', 'Vocabulaire des médias du Maghreb'),
        [
          ['une wilaya', b('province / administrative governorate', 'division administrative régionale')],
          ['le dirham / le dinar', b('Moroccan / Algerian & Tunisian currencies', 'monnaies du Maroc / d’Algérie et Tunisie')],
          ['désengorger', b('to ease traffic / relieve congestion', 'supprimer l’encombrement')],
          ['la desserte', b('transit service / connectivity', 'accès assuré par les transports')],
          ['une subvention', b('a public grant / subsidy', 'aide financière versée par l’État')],
          ['la rentrée', b('start of the academic or business year', 'reprise des cours ou des activités')],
        ],
      ),
      hear(
        'À Casablanca, la mise en service de deux nouvelles extensions du tramway vise à désengorger les quartiers périphériques dès le mois d’octobre. Le ticket reste fixé à six dirhams, avec un abonnement mensuel réduit de moitié pour les étudiants inscrits en faculté.',
        b('Who receives a 50 % discount on the new Casablanca tram extensions?', 'Qui bénéficie d’un tarif réduit de moitié sur les nouvelles extensions du tramway à Casablanca ?'),
        [
          b('Enrolled university students purchasing a monthly pass', 'Les étudiants inscrits en faculté avec un abonnement mensuel'),
          b('All commuters buying single six-dirham tickets', 'Tous les voyageurs achetant un ticket à six dirhams'),
          b('Only residents of downtown neighborhoods before October', 'Uniquement les habitants du centre avant le mois d’octobre'),
          b('Drivers who give up their cars permanently', 'Les automobilistes qui vendent leur voiture'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Single tickets stay 6 dirhams, while university students ("inscrits en faculté") receive half-price monthly passes ("réduit de moitié").', 'Le ticket unitaire reste à 6 dirhams ; seul l’abonnement mensuel des étudiants en faculté est réduit de moitié.'),
        },
      ),
      hear(
        'À Alger, notre coopérative développe des capteurs solaires pour l’irrigation agricole dans trois wilayas pilotes. Au départ, plusieurs exploitants craignaient le prix du matériel, mais la subvention publique de soixante pour cent a rapidement levé leurs hésitations.',
        b('What convinced hesitant farmers in Algiers to adopt the solar sensors?', 'Qu’est-ce qui a levé les hésitations des agriculteurs à Alger ?'),
        [
          b('A 60 % public subsidy covering most equipment costs', 'Une subvention publique de 60 % réduisant le coût d’équipement'),
          b('Free electricity delivered directly from Casablanca', 'L’électricité gratuite fournie directement depuis Casablanca'),
          b('A mandatory law banning all traditional irrigation', 'Une loi interdisant toute irrigation classique'),
          b('Lower crop yields during the initial pilot year', 'Une baisse des récoltes pendant l’année pilote'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Farmers initially feared equipment costs, and the 60 % public subsidy ("subvention publique de 60 %") overcame their hesitation.', 'La subvention publique de 60 % a levé les craintes liées au coût initial du matériel.'),
        },
      ),
      mc(
        P.choose,
        [
          b('They attract investors abroad, yet wish local banks simplified paperwork for young founders.', 'Elles attirent des investisseurs étrangers, mais souhaitent des démarches bancaires plus simples sur place.'),
          b('They reject foreign investors and refuse to train young engineers.', 'Elles refusent les financements étrangers et ne forment aucun ingénieur.'),
          b('Local banks lend immediately with zero paperwork required.', 'Les banques locales prêtent aussitôt sans aucun dossier.'),
          b('None of the Rabat tech startups succeeded internationally.', 'Aucune jeune pousse de Rabat n’a réussi à l’international.'),
        ],
        {
          fr: 'Extrait d’un entretien radio à Rabat : « Nos jeunes entreprises numériques séduisent déjà des fonds internationaux grâce au haut niveau de nos ingénieurs. Toutefois, nous aimerions que les banques locales allègent leurs démarches de crédit pour les créateurs de moins de trente ans. » Quel bilan ressort de cet entretien ?',
          explain: b('International appeal due to skilled engineers vs "Toutefois" requesting simpler local bank credit procedures for young founders.', 'Succès international grâce aux ingénieurs, tempéré par une demande d’allègement des crédits bancaires locaux.'),
        },
      ),
      sort(
        b('Sort each detail heard in Maghreb news reports by topic.', 'Classez chaque information des médias du Maghreb selon son thème.'),
        [b('Urban mobility / Transit', 'Mobilité / Transports'), b('Innovation / Economy', 'Innovation / Économie')],
        [
          ['désengorger les grands axes', 0],
          ['prolonger deux lignes de tramway', 0],
          ['abonnement étudiant à moitié prix', 0],
          ['capteurs solaires pour l’irrigation', 1],
          ['subvention publique de soixante pour cent', 1],
          ['alléger les démarches de crédit', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les nouvelles rames vont ___ les avenues encombrées. De son côté, la coopérative obtient une ___ publique pour alléger le prix, tandis que les ___ mensuels soutiennent les étudiants.',
        [['désengorger'], ['subvention'], ['abonnements']],
        {
          choices: [
            ['désengorger', 'doubler', 'bloquer'],
            ['subvention', 'facture', 'desserte'],
            ['abonnements', 'capteurs', 'wilayas'],
          ],
          explain: b('Relieve congestion (désengorger), public grant (subvention), monthly transit passes (abonnements).', 'Désengorger les avenues, obtenir une subvention, abonnements mensuels.'),
        },
      ),
      ord(
        P.order,
        'Cette nouvelle ligne permet de relier les quartiers périphériques au centre.',
        {
          tr: b('This new line makes it possible to connect outer districts to the centre.', 'Cette nouvelle ligne permet de relier les quartiers périphériques au centre.'),
          extra: ['jamais'],
          explain: b('Subject + permet de + infinitive (relier) + outer districts + au centre.', 'Structure journalistique : Cette nouvelle ligne permet de relier + objet + destination.'),
        },
      ),
      pairs(
        P.match,
        [
          ['désengorger', b('to ease traffic congestion', 'débloquer une circulation saturée')],
          ['une wilaya', b('administrative province', 'circonscription administrative au Maghreb')],
          ['une subvention', b('government grant / subsidy', 'aide financière publique')],
          ['la desserte', b('transport route coverage', 'service assuré par bus ou tram')],
          ['périphérique', b('suburban / outer (district)', 'situé autour du centre-ville')],
        ],
      ),
      dict(
        'L’extension du tramway réduit le temps de trajet entre la banlieue et le centre.',
        {
          voice: 'm2',
          hint: b('Watch final -t on réduit and double consonant in banlieue.', 'Attention au -t final de réduit et à l’orthographe de banlieue.'),
        },
      ),
    ],
    [
      b('North African media French is crisp and formal: focus past unfamiliar neighborhood names onto the verb and pricing clue.', 'Le français médiatique du Maghreb est très articulé : dépassez les noms de quartiers pour capter verbe et tarif.'),
      b('Recognize key institutional terms: la wilaya (province), le dirham, le dinar, désengorger, la desserte.', 'Retenez wilaya, dirham, dinar, désengorger et desserte.'),
      b('Track what unlocks adoption in economic stories (60 % subsidy vs farmer fear of cost).', 'Repérez l’élément déclencheur d’un projet (subvention, crédit allégé, tarif réduit).'),
      b('Separate single-ticket base fares from targeted discounts (students, monthly passes).', 'Distinguez le prix du billet normal des réductions ciblées (étudiants, abonnements).'),
    ],
    [
      ['désengorger', b('to relieve congestion', 'réduire l’encombrement routier')],
      ['une wilaya', b('province / governorate (Algeria/Morocco)', 'région administrative')],
      ['la desserte', b('transport service to an area', 'accès assuré par les lignes publiques')],
      ['un exploitant agricole', b('a farm operator / farmer', 'agriculteur gérant une exploitation')],
      ['alléger les démarches', b('to simplify paperwork / red tape', 'rendre les formalités plus simples')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-11-l3-west-africa-dakar-abidjan', 'tef26-co-11-l3-afrique-ouest-dakar-abidjan'],
    b('West African reporters & witnesses: Dakar & Abidjan', 'Afrique de l’Ouest : reporters et témoins de Dakar et d’Abidjan'),
    b('Tune your ear to syllable-timed West African French and urban terms like essencerie, maquis, tontine, and goudron.', 'Habituer son oreille au rythme syllabique d’Afrique de l’Ouest et à des mots comme essencerie, maquis, tontine et goudron.'),
    [
      b('Follow crisp syllable-timed West African speech where muted e vowels are fully pronounced', 'Suivre le rythme syllabique d’Afrique de l’Ouest où chaque syllabe reste nette'),
      b('Decode everyday terms in Dakar and Abidjan media (essencerie, maquis, tontine, goudron, en tout cas)', 'Décoder le vocabulaire courant de Dakar et d’Abidjan (essencerie, maquis, tontine, goudron, en tout cas)'),
      b('Track policy debates and citizen voices in a pan-Francophone radio roundtable', 'Suivre témoignages et débats dans un studio radio panfrancophone'),
    ],
    13,
    [
      culture(
        b('West African Francophone French: Dakar (RTS) & Abidjan (RTI)', 'Le français en Afrique de l’Ouest : Dakar et Abidjan'),
        b(
          'In **Senegal, Côte d’Ivoire, Benin, and Cameroon**, journalists and guests articulate **every syllable evenly** (little dropping of silent *e* inside *samedi* or *maintenant*), making speech remarkably crisp once you know five everyday urban nouns:\n• **une essencerie** = a gas / petrol station (*station-service*)\n• **un maquis** = a lively open-air neighborhood restaurant (Côte d’Ivoire)\n• **le goudron** = the paved main road\n• **une tontine** = a community rotating savings fund\n• **en tout cas** = anyway / honestly (frequent discourse marker).',
          'Au **Sénégal, en Côte d’Ivoire, au Bénin ou au Cameroun**, journalistes et témoins prononcent **chaque syllabe distinctement** (sans avaler les *e* de *samedi* ou *maintenant*). Cinq termes urbains reviennent très souvent :\n• **une essencerie** = une station-service\n• **un maquis** = un restaurant convivial en plein air (Côte d’Ivoire)\n• **le goudron** = la route principale goudronnée\n• **une tontine** = une caisse d’épargne collective entre habitants\n• **en tout cas** = vraiment, quoi qu’il en soit.',
        ),
        {
          ex: [
            ['Rendez-vous près de l’essencerie au bord du goudron.', b('Meet near the petrol station along the paved road.', 'Essencerie = station-service ; goudron = route principale.')],
            ['Grâce à leur tontine, elles ont ouvert un atelier de couture.', b('Thanks to their savings circle, they opened a sewing workshop.', 'Tontine = épargne collective.')],
          ],
        },
      ),
      trap(
        b('The "Maquis" & rhythm trap in West African interviews', 'Le piège du « maquis » et du rythme syllabique'),
        b(
          'Two traps to avoid when hearing Dakar or Abidjan clips:\n1. **Un maquis** in Abidjan does NOT mean resistance fighters or thick scrubland: it means an **informal local restaurant** where friends share grilled fish or attiéké!\n2. Because speakers pronounce every vowel clearly without swallowing syllables, a normal 20-second answer contains crisp pauses: focus on the **consequence** (*aujourd’hui*, *grâce à*, *en tout cas*).',
          'Deux pièges à éviter dans les extraits de Dakar ou d’Abidjan :\n1. **Un maquis** à Abidjan ne désigne ni la forêt ni des combattants historiques, mais un **restaurant populaire convivial** !\n2. Comme toutes les syllabes sont prononcées nettement, restez attentif aux mots charnières de résultat (*aujourd’hui*, *grâce à*, *en tout cas*).',
        ),
      ),
      flash(
        b('West African Francophone media vocabulary', 'Vocabulaire francophone d’Afrique de l’Ouest'),
        [
          ['une essencerie', b('a gas / petrol station', 'station-service pour faire le plein')],
          ['un maquis', b('open-air local restaurant (Ivory Coast)', 'restaurant de quartier convivial')],
          ['une tontine', b('rotating community savings group', 'épargne solidaire entre membres')],
          ['le goudron', b('the main paved road', 'la route asphaltée')],
          ['en tout cas', b('anyway / truly / in any case', 'marqueur d’insistance très fréquent')],
          ['le franc CFA', b('West/Central African currency (CFA franc)', 'monnaie utilisée dans la zone')],
        ],
      ),
      hear(
        'À Dakar, un collectif de maraîchères a financé des chambres froides solaires grâce à une tontine de quartier. Avant ce dispositif, près d’un tiers des légumes étaient perdus faute de conservation ; aujourd’hui, elles vendent même en soirée près du grand goudron.',
        b('What problem did the Dakar market-gardeners solve through their tontine?', 'Quel problème les maraîchères de Dakar ont-elles résolu grâce à leur tontine ?'),
        [
          b('Losing a third of their vegetables before solar cold storage preserved them', 'La perte d’environ un tiers des légumes faute de conservation au frais'),
          b('Finding customers willing to buy vegetables on the main road', 'Le manque de clients près du grand goudron'),
          b('Lack of sunshine to power evening street lighting', 'L’absence de soleil pour éclairer la route le soir'),
          b('Closing down their neighborhood savings circle completely', 'La fermeture définitive de leur caisse collective'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('Before solar cold rooms funded via a savings circle ("tontine"), nearly a third of vegetables spoiled ("perdus faute de conservation"); now they even sell in the evening near the paved road ("goudron").', 'Les chambres froides solaires financées par la tontine évitent désormais la perte d’un tiers des récoltes.'),
        },
      ),
      hear(
        'Ici à Abidjan, les nouveaux bus climatisés soulagent vraiment les trajets entre Yopougon et le Plateau. En tout cas, même après une longue journée, les collègues prennent toujours le temps de partager un plat chaud dans un maquis du quartier.',
        b('What do colleagues in Abidjan routinely do after their bus commute?', 'Que font souvent les collègues d’Abidjan après leur trajet en bus ?'),
        [
          b('Share a warm meal together at a neighborhood restaurant (maquis)', 'Partager un repas ensemble dans un restaurant de quartier (maquis)'),
          b('Wait inside air-conditioned buses all evening', 'Rester dans les bus climatisés toute la soirée'),
          b('Drive out of town to hike in rural scrubland', 'Sortir de la ville pour marcher en forêt'),
          b('Skip dinner because traffic lasts until midnight', 'Renoncer à manger à cause des embouteillages'),
        ],
        {
          voice: 'm',
          explain: b('Air-conditioned buses improve the commute, and afterward colleagues eat together at a local "maquis" (restaurant).', 'Les nouveaux bus améliorent le trajet, puis les collègues dînent dans un maquis (restaurant convivial).'),
        },
      ),
      dlg(
        b('Pan-Francophone studio report: mobile services in Dakar', 'Studio panfrancophone : services mobiles à Dakar'),
        b('Live exchange between a Montréal host and a correspondent reporting from Dakar.', 'Échange entre une animatrice à Montréal et un correspondant à Dakar.'),
        [['Animatrice', 'f'], ['Correspondant (Dakar)', 'm2']],
        [
          [0, 'Bonjour Moussa ! Comment les petits commerçants de la banlieue de Dakar utilisent-ils le paiement mobile cette année ?', 'Hello Moussa! How are small vendors in suburban Dakar using mobile payments this year?'],
          [1, 'Ici, presque chaque essencerie et chaque marché près du goudron accepte désormais le portefeuille électronique sans frais cachés.', 'Here, almost every petrol station and road market now accepts mobile wallets without hidden fees.'],
          [0, {
            options: [
              'Est-ce que cela remplace aussi les tontines traditionnelles, ou les deux systèmes fonctionnent-ils ensemble ?',
              'Donc les habitants n’ont plus le droit d’utiliser le franc CFA en espèces ?',
              'Parfait, donc plus personne ne fréquente les marchés de quartier ?',
            ],
            explain: b('Asking whether digital wallets replace or complement community "tontines" advances the journalism smoothly.', 'Vérifier si le paiement mobile remplace ou complète les tontines prolonge naturellement l’entretien.'),
          }],
          [1, 'En tout cas, les deux cohabitent très bien : beaucoup d’associations versent maintenant leur tontine hebdomadaire directement sur téléphone.', 'Anyway, both work together smoothly: many associations now transfer their weekly tontine right by phone.'],
          [0, {
            options: [
              'Une belle alliance entre solidarité locale et innovation numérique, merci Moussa !',
              'Dommage que les associations rejettent complètement les téléphones mobiles.',
              'Merci Moussa d’avoir confirmé la fin des tontines dans tout le Sénégal.',
            ],
            explain: b('The correspondent showed digital wallets strengthening tontines rather than replacing them.', 'Le correspondant a montré que le numérique complète les tontines solidaires.'),
          }],
        ],
        false,
      ),
      dict(
        'Grâce à la tontine, les commerçantes ont installé des panneaux solaires.',
        {
          voice: 'f',
          hint: b('Watch plural on commerçantes (with ç) and panneaux solaires.', 'Attention à la cédille de commerçantes et au pluriel panneaux solaires.'),
        },
      ),
      gap(
        P.completeText,
        'Près du grand ___ , l’___ du quartier accepte les paiements mobiles. Les voisines financent leur atelier grâce à une ___ , avant de célébrer dans un ___ du coin.',
        [['goudron'], ['essencerie'], ['tontine'], ['maquis']],
        {
          choices: [
            ['goudron', 'dirham', 'kot'],
            ['essencerie', 'wilaya', 'poudrerie'],
            ['tontine', 'drache', 'entrevue'],
            ['maquis', 'natel', 'balado'],
          ],
          explain: b('Main paved road (goudron), petrol station (essencerie), savings fund (tontine), neighborhood restaurant (maquis).', 'Route goudronnée, essencerie, tontine solidaire et maquis convivial.'),
        },
      ),
      ord(
        P.order,
        'En tout cas, ce nouveau bus facilite vraiment les déplacements quotidiens.',
        {
          tr: b('In any case, this new bus really makes daily travel easier.', 'En tout cas, ce nouveau bus facilite vraiment les déplacements quotidiens.'),
          extra: ['aucun'],
          explain: b('Discourse marker "En tout cas," + subject + verb + adverb + object.', 'Marqueur « En tout cas, » suivi du constat principal.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une tontine', b('rotating community savings circle', 'épargne collective entre membres')],
          ['un maquis', b('neighborhood restaurant (Abidjan)', 'restaurant convivial de quartier')],
          ['une essencerie', b('a gas / petrol station', 'station-service')],
          ['le goudron', b('the paved main road', 'la grand-route asphaltée')],
          ['en tout cas', b('anyway / truly', 'en somme, quoi qu’il en soit')],
        ],
      ),
      say(
        'En tout cas, le réseau routier s’est nettement amélioré depuis la pose du nouveau goudron.',
        b('In any case, the road network has clearly improved since the new asphalt road was laid.', 'En tout cas, les routes se sont nettement améliorées avec le nouveau goudron.'),
      ),
    ],
    [
      b('West African radio French articulates every syllable evenly: relax and follow connectors like "grâce à", "avant", and "en tout cas".', 'Le français d’Afrique de l’Ouest détache nettement chaque syllabe : suivez les charnières grâce à, avant, en tout cas.'),
      b('Know core urban terms: essencerie (gas station), maquis (local eatery), tontine (savings circle), goudron (main paved road).', 'Retenez essencerie, maquis, tontine et goudron.'),
      b('Remember "un maquis" in Abidjan refers to a friendly neighborhood restaurant, not hiding in the woods.', 'À Abidjan, un maquis désigne un restaurant convivial en plein air.'),
      b('Community solidarity tools like tontines often combine with modern mobile wallets in B2 economic reports.', 'Les reportages économiques montrent souvent l’alliance entre tontines traditionnelles et paiement mobile.'),
    ],
    [
      ['une essencerie', b('a petrol / gas station', 'station-service')],
      ['un maquis', b('lively local restaurant (Côte d’Ivoire)', 'restaurant populaire convivial')],
      ['une tontine', b('community rotating savings group', 'épargne collective solidaire')],
      ['le goudron', b('paved road / asphalt avenue', 'route principale goudronnée')],
      ['maraîchère', b('market-gardener / vegetable grower', 'productrice de légumes')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-11-l4-cross-francophonie-clinic', 'tef26-co-11-l4-pieges-et-comparaisons'],
    b('Cross-Francophonie false friends & traps clinic', 'Faux amis entre régions francophones'),
    b('Untangle words whose meaning shifts across Brussels, Geneva, Québec, Casablanca, and Abidjan.', 'Démêler les mots qui changent de sens entre Bruxelles, Genève, Québec, Casablanca et Abidjan.'),
    [
      b('Resolve meal-time clashes (déjeuner/dîner/souper) between Paris and Belgium/Switzerland/Québec', 'Régler les confusions d’horaires de repas (déjeuner/dîner/souper) entre pays francophones'),
      b('Spot Belgian "savoir = pouvoir" and regional meanings of tantôt and achalandé in fast clips', 'Repérer « savoir = pouvoir » en Belgique et les sens régionaux de tantôt et achalandé'),
      b('Classify terms accurately across Europe, North Africa, and West Africa in a 45-second clinic', 'Classer et comprendre les termes d’Europe, du Maghreb et d’Afrique de l’Ouest en 45 secondes'),
    ],
    13,
    [
      trap(
        b('Four words that change meaning across borders', 'Quatre mots à sens variable selon le pays'),
        b(
          '• **déjeuner / dîner / souper**: Paris (*lunch = déjeuner, dinner = dîner*) vs **Belgium, Switzerland & Québec** (*breakfast = déjeuner, lunch = dîner, dinner = souper*)\n• **savoir**: standard (*to know*) vs **Belgium** (*to be able to*: *Je ne sais pas ouvrir cette porte*)\n• **tantôt**: **Québec** (*soon / later*), **Belgium** (*earlier OR later today*), **France** (*sometimes… sometimes*)\n• **achalandé**: **France** (*well-stocked*) vs **Québec** (*crowded with shoppers*).',
          '• **déjeuner / dîner / souper** : Paris (*midi = déjeuner, soir = dîner*) contre **Belgique, Suisse et Québec** (*matin = déjeuner, midi = dîner, soir = souper*)\n• **savoir** : standard (*connaître*) contre **Belgique** (*pouvoir* : *Je ne sais pas venir*)\n• **tantôt** : **Québec** (*bientôt / cet après-midi*), **Belgique** (*plus tôt ou plus tard aujourd’hui*), **France** (*parfois… parfois*)\n• **achalandé** : **France** (*bien fourni*) contre **Québec** (*plein de clients*).',
        ),
      ),
      hear(
        'Bonjour madame Dupont, c’est le libraire d’Uccle près de Bruxelles. Votre commande est bien arrivée, mais le terminal bancaire est en panne aujourd’hui : je ne sais donc pas encaisser par carte. Passez plutôt tantôt avec du liquide ou appelez mon GSM.',
        b('Why does the Brussels bookseller ask Ms Dupont to bring cash later today?', 'Pourquoi le libraire bruxellois demande-t-il à Mme Dupont de venir avec du liquide aujourd’hui ?'),
        [
          b('Because his card machine broke and he cannot process card payments', 'Parce que son terminal est en panne et qu’il ne peut pas encaisser par carte'),
          b('Because he does not know how to use a bank card at all', 'Parce qu’il ne sait pas comment fonctionne une carte bancaire'),
          b('Because her book order has not arrived in Brussels yet', 'Parce que sa commande n’est pas encore arrivée en magasin'),
          b('Because she forgot to answer her Belgian mobile phone earlier', 'Parce qu’elle a oublié de répondre sur son GSM'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('In Belgian French, "je ne sais pas encaisser par carte" means "I cannot take card payments" (due to a broken terminal), and "tantôt" means later today.', 'En Belgique, « je ne sais pas encaisser » veut dire « je ne peux pas encaisser » (terminal en panne) ; « tantôt » = plus tard aujourd’hui.'),
        },
      ),
      hear(
        'La Ville de Genève informe les habitants que le marché des Grottes sera déplacé de deux rues ce jeudi pour le passage du cortège. Les commerçants serviront toutefois dès huit heures jusqu’à l’heure du dîner, avant de fermer exceptionnellement à treize heures.',
        b('Until what time will the relocated Geneva market stay open on Thursday?', 'Jusqu’à quelle heure le marché déplacé à Genève restera-t-il ouvert jeudi ?'),
        [
          b('1:00 p.m., right through Swiss lunchtime (dîner)', '13 h, juste après l’heure suisse du dîner de midi'),
          b('8:00 p.m., until evening dinner time', '20 h, jusqu’au repas du soir'),
          b('It is cancelled for all Thursday morning', 'Il est totalement annulé tout le jeudi matin'),
          b('Until 8:00 a.m. only before the parade starts', 'Jusqu’à 8 h seulement avant le cortège'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Swiss French "l’heure du dîner" means midday lunch, confirmed explicitly by "fermer exceptionnellement à treize heures" (1 p.m.).', 'En Suisse, « l’heure du dîner » désigne midi, confirmé par « fermer à treize heures ».'),
        },
      ),
      hear(
        'Coproduit entre Casablanca et Abidjan, ce premier long-métrage raconte le quotidien d’un jeune mécanicien travaillant près d’une essencerie. Malgré un budget modeste, le film a remporté le prix du public devant quatre-vingts œuvres internationales.',
        b('What happened to this Casablanca-Abidjan co-production despite its modest budget?', 'Qu’est-il arrivé à cette coproduction Casablanca-Abidjan malgré son budget modeste ?'),
        [
          b('It won the audience award competing against eighty international films', 'Elle a remporté le prix du public face à quatre-vingts films internationaux'),
          b('It failed to attract viewers outside Casablanca', 'Elle n’a attiré aucun spectateur hors de Casablanca'),
          b('It focused on a mechanic who opened eighty petrol stations', 'Elle portait sur un mécanicien ouvrant quatre-vingts essenceries'),
          b('It dropped out of the competition before screening', 'Elle s’est retirée de la compétition avant la projection'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('The plot follows a mechanic near a petrol station ("essencerie"), and the film won the audience prize against 80 entries.', 'Malgré son petit budget, le film a gagné le prix du public devant 80 œuvres ; le héros travaille près d’une essencerie.'),
        },
      ),
      dict(
        'Je ne sais pas vous joindre sur votre natel avant l’heure du dîner.',
        {
          voice: 'm2',
          hint: b('Watch Belgian/Swiss structure: sais (not peut), natel, and circumflex on dîner.', 'Attention au verbe sais, à natel et à l’accent circonflexe de dîner.'),
        },
      ),
      sort(
        b('Sort each Francophone term into its primary region.', 'Classez chaque terme francophone dans sa région principale.'),
        [b('Belgium & Switzerland', 'Belgique et Suisse'), b('Maghreb', 'Maghreb'), b('West Africa', 'Afrique de l’Ouest')],
        [
          ['septante / GSM / kot', 0],
          ['huitante / natel / service du feu', 0],
          ['wilaya / dirham / dinar', 1],
          ['désengorger Casablanca en tram', 1],
          ['essencerie / maquis / goudron', 2],
          ['tontine solaire à Dakar', 2],
        ],
      ),
      gap(
        P.completeText,
        'Passez me voir ___ après l’heure du ___ : pour le moment, je ne ___ pas répondre sur mon ___ pendant la réunion.',
        [['tantôt'], ['dîner'], ['sais'], ['GSM']],
        {
          choices: [
            ['tantôt', 'jamais', 'guère'],
            ['dîner', 'kot', 'maquis'],
            ['sais', 'vais', 'fais'],
            ['GSM', 'dirham', 'goudron'],
          ],
          explain: b('Later today (tantôt), Swiss/Belgian noon lunch (dîner), Belgian "cannot" (ne sais pas), Belgian mobile (GSM).', 'Belgique/Suisse : tantôt (plus tard), dîner (midi), savoir = pouvoir, GSM = portable.'),
        },
      ),
      ord(
        P.order,
        'Les commerçants ferment leurs stands juste après l’heure du dîner.',
        {
          tr: b('The stallholders close their stands right after lunchtime (Swiss/Belgian usage).', 'Les commerçants ferment leurs étals juste après midi.'),
          extra: ['jamais'],
          explain: b('Subject + ferment + object + adverbial time phrase (juste après l’heure du dîner).', 'Sujet + verbe + objet + repère temporel.'),
        },
      ),
      conj(
        'rejoindre',
        b('Present tense (meeting colleagues or catching a transit line)', 'Présent (rejoindre un collègue ou un arrêt)'),
        [
          ['je', 'rejoins'],
          ['tu', 'rejoins'],
          ['il / elle', 'rejoint'],
          ['nous', 'rejoignons'],
          ['vous', 'rejoignez'],
          ['ils / elles', 'rejoignent'],
        ],
        {
          given: [0, 3],
          explain: b('Drop the d in singular (rejoins, rejoint) and switch to -gn- in plural (nous rejoignons, ils rejoignent).', 'Singulier sans d (rejoins, rejoint) ; radical en -gn- au pluriel (nous rejoignons).'),
        },
      ),
      say(
        'Pas de souci, rappelez-moi sur mon GSM après le dîner de midi.',
        b('No problem, call me back on my cell after lunch at noon.', 'Aucun souci, rappelez-moi sur mon portable après midi.'),
      ),
      mc(
        P.choose,
        [
          b('She cannot stay past 6:30 p.m. and asks him to text her Swiss mobile phone.', 'Elle ne peut pas rester après 18 h 30 et lui demande un message sur son téléphone suisse.'),
          b('She does not know how to cook evening dinner.', 'Elle ne sait pas préparer le repas du soir.'),
          b('She wants to meet at midnight for lunch.', 'Elle veut se voir à minuit pour le déjeuner.'),
          b('She refuses to share her mobile number with him.', 'Elle refuse de lui donner son numéro de portable.'),
        ],
        {
          fr: 'Un ami belge en stage à Genève reçoit ce vocal : « Salut ! Je ne sais pas rester après dix-huit heures trente ce soir pour le souper, mais laisse-moi un message sur mon natel dès que tu arrives. » Que comprend-il ?',
          explain: b('"Je ne sais pas rester" = I cannot stay (Belgian), "souper" = evening dinner (BE/CH/QC), and "natel" = Swiss mobile phone.', '« Je ne sais pas rester » = je ne peux pas rester ; « souper » = dîner du soir ; « natel » = portable suisse.'),
        },
      ),
    ],
    [
      b('Double-check clock clues whenever déjeuner, dîner, or souper appears in an international Francophone clip.', 'Croisez l’heure citée avec déjeuner (matin), dîner (midi) et souper (soir) en Belgique, Suisse et Canada.'),
      b('In Belgian speech, "Je ne sais pas + infinitive" means "I am unable to" (lack of possibility, not ignorance).', 'En Belgique, « je ne sais pas + infinitif » exprime une impossibilité pratique (= je ne peux pas).'),
      b('Know phone equivalents across the Francophone map: portable (FR), cellulaire (CA), GSM (BE), natel (CH).', 'Retenez les quatre équivalents du mobile : portable (FR), cellulaire (CA), GSM (BE), natel (CH).'),
      b('Group terms cleanly by region without confusing West African urban words (essencerie/maquis) with Maghreb civic terms (wilaya/dirham).', 'Distinguez nettement lexique ouest-africain (essencerie/maquis) et lexique maghrébin (wilaya/dirham).'),
    ],
    [
      ['tantôt', b('later today / earlier today (BE/QC)', 'plus tard ou plus tôt dans la journée')],
      ['le souper', b('evening dinner (BE / CH / QC)', 'repas du soir')],
      ['un terminal bancaire', b('a card payment reader', 'appareil pour payer par carte')],
      ['du liquide', b('cash (notes and coins)', 'argent en espèces')],
      ['le prix du public', b('the audience choice award', 'récompense attribuée par les spectateurs')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-11-l5-devoir-note-tef', 'tef26-co-11-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Global Francophone Media', 'Devoir noté type TEF : médias de toute la francophonie'),
    b('Complete a timed B2 TEF assignment featuring RTBF Brussels, RTS Switzerland, Casablanca, Dakar, Abidjan, and an international capstone report.', 'Réussir un devoir noté chronométré type TEF B2 sur des extraits de Bruxelles, Suisse romande, Casablanca, Dakar, Abidjan et une table ronde finale.'),
    [
      b('Solve 6 single-play timed B2 Francophone media items in 45 to 55 seconds each', 'Réussir 6 écoutes chronométrées B2 issues de toute la francophonie en 45 à 55 s'),
      b('Decode regional numbers, phone terms, and urban realities without false friends', 'Décoder nombres régionaux, téléphones et réalités locales sans faux amis'),
      b('Synthesize shared urban findings across four continents in the final roundtable clip', 'Synthétiser un constat urbain commun sur quatre régions dans l’extrait final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Global Francophone Accents & Media', 'Devoir noté type TEF : accents et médias francophones B2'),
        b(
          '**TEF B2 Assignment Rules**: Each recording plays **once** under a **45-second timer** (55s for the capstone). Stay calm across Belgian (*kot, septante*), Swiss (*natel, souper*), Maghrebi, and West African (*essencerie*) voices. Zero negative marking: verify the exact fact and validate every item.',
          '**Règles du devoir TEF B2** : écoute **unique** et **chrono de 45 s** (55 s en synthèse). Restez serein face aux voix belges (*kot, septante*), suisses (*natel, souper*), maghrébines et ouest-africaines (*essencerie*). Zéro point négatif : vérifiez le fait exact et répondez partout.',
        ),
      ),
      hear(
        'À Louvain-la-Neuve, la demande de kots étudiants dépasse désormais l’offre de vingt pour cent avant chaque mois de septembre. Pour freiner la hausse des loyers, l’université publie une grille de prix plafonnée dès septante jours avant la rentrée.',
        b('What measure does the Belgian university take 70 days before classes begin?', 'Quelle mesure l’université belge prend-elle 70 jours avant la rentrée ?'),
        [
          b('It publishes a capped rent schedule to curb rising student-room prices', 'Elle publie une grille de loyers plafonnés pour freiner les hausses'),
          b('It bans all students from renting rooms in Louvain-la-Neuve', 'Elle interdit aux étudiants de louer un logement dans la ville'),
          b('It builds twenty percent more university dorms inside seven days', 'Elle construit vingt pour cent de logements en sept jours'),
          b('It raises rents by seventy percent before September', 'Elle augmente les loyers de septante pour cent avant septembre'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Kots" = student rooms; "septante jours" = 70 days; publishing capped prices ("grille plafonnée") curbs rent increases.', 'La demande de kots (logements étudiants) dépasse l’offre : l’université publie une grille plafonnée septante (70) jours avant la rentrée.'),
        },
      ),
      hear(
        'Sur la ligne ferroviaire entre Lausanne et Sion, un glissement de terrain interrompt la circulation des trains jusqu’à vingt heures. Des bus de remplacement partent toutes les quinze minutes ; pensez à prévenir vos proches par natel si vous rentrez après le souper.',
        b('What must travellers between Lausanne and Sion do until 8:00 p.m.?', 'Que doivent faire les voyageurs entre Lausanne et Sion jusqu’à 20 h ?'),
        [
          b('Use replacement buses running every 15 minutes and text relatives by mobile if late for dinner', 'Prendre les bus de remplacement toutes les 15 minutes et prévenir par portable en cas de retour tardif'),
          b('Wait inside the station because replacement buses start only after 8:00 p.m.', 'Attendre en gare car aucun bus ne roule avant 20 h'),
          b('Buy a special lunch pass before boarding the train', 'Acheter un billet spécial avant le repas de midi'),
          b('Walk between Lausanne and Sion without taking any transport', 'Marcher entre Lausanne et Sion faute de transport'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Trains are halted until 8 p.m.; replacement buses leave every 15 minutes, and "natel" + "souper" refer to calling home if returning after dinner.', 'Des bus partent toutes les 15 minutes ; « natel » (portable suisse) et « souper » (repas du soir) indiquent de prévenir en cas de retard.'),
        },
      ),
      hear(
        'Le salon international du livre de Casablanca accueille cette année quatre-vingts maisons d’édition africaines et européennes. Les organisateurs se félicitent d’un public nettement plus jeune, même si plusieurs éditeurs réclament davantage de traductions croisées entre l’arabe et le français.',
        b('What request do several publishers voice at the Casablanca book fair?', 'Quelle demande plusieurs éditeurs expriment-ils au salon du livre de Casablanca ?'),
        [
          b('More two-way translations between Arabic and French', 'Davantage de traductions dans les deux sens entre l’arabe et le français'),
          b('Restricting the book fair solely to eighty European publishers', 'Limiter le salon uniquement aux quatre-vingts éditeurs européens'),
          b('Lowering the minimum age required to enter the exhibition', 'Abaisser l’âge d’entrée pour attirer moins de jeunes'),
          b('Cancelling future editions due to falling young-reader numbers', 'Supprimer le salon faute de jeunes visiteurs'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Turnout among young readers is praised, while publishers ask for more translations between Arabic and French.', 'Les organisateurs saluent le public plus jeune, tandis que les éditeurs demandent plus de traductions arabe-français.'),
        },
      ),
      hear(
        'Dans la banlieue de Dakar, un atelier gratuit forme chaque trimestre quatre-vingt-dix jeunes aux métiers du numérique. Plus de la moitié des diplômées ont déjà décroché un stage rémunéré ou un contrat à distance avec des entreprises canadiennes ou européennes.',
        b('What outcome have over half of the graduates from this Dakar coding workshop achieved?', 'Quel résultat plus de la moitié des diplômées de cet atelier de Dakar ont-elles déjà obtenu ?'),
        [
          b('They landed a paid internship or a remote job with Canadian or European firms', 'Elles ont obtenu un stage rémunéré ou un contrat à distance à l’étranger'),
          b('They had to pay tuition fees retroactively after three months', 'Elles ont dû payer des frais d’inscription après trois mois'),
          b('They all left Dakar permanently before finishing the training', 'Elles ont toutes quitté Dakar avant la fin de la formation'),
          b('Only ninety young people finished the programme over ten years', 'Seuls quatre-vingt-dix jeunes ont été formés en dix ans'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('The free Dakar workshop trains 90 youth per quarter, and over half of graduates already secured paid internships or remote contracts.', 'Plus de la moitié des diplômées ont déjà obtenu un stage rémunéré ou un contrat à distance.'),
        },
      ),
      hear(
        'À Abidjan, plusieurs essenceries installent désormais des bornes de recharge rapide pour les taxis électriques. Selon le syndicat des chauffeurs, la dépense quotidienne diminue de moitié par rapport au carburant classique, malgré un temps d’attente encore long aux heures de pointe.',
        b('According to Abidjan taxi drivers, what advantage and what drawback do electric chargers bring?', 'Selon les chauffeurs d’Abidjan, quels sont l’avantage et la limite des bornes de recharge ?'),
        [
          b('Daily energy costs drop by half, though waiting lines remain long at rush hour', 'La facture quotidienne baisse de moitié, mais l’attente reste longue aux heures de pointe'),
          b('Charging takes only thirty seconds, though daily fuel costs double', 'La recharge est instantanée, mais la dépense quotidienne double'),
          b('Petrol stations refuse to install electric chargers anywhere in Abidjan', 'Les essenceries refusent d’installer ces bornes à Abidjan'),
          b('Drivers pay the same price as regular fuel all day long', 'Les chauffeurs paient exactement le même prix qu’avec l’essence'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Essenceries" = petrol stations; daily cost halves vs traditional fuel, while rush-hour queues ("temps d’attente aux heures de pointe") remain a drawback.', 'Les essenceries (stations-service) divisent par deux le coût quotidien, malgré l’attente aux heures de pointe.'),
        },
      ),
      gap(
        P.completeText,
        'En Belgique, les étudiants cherchent des ___ abordables ; en Suisse, les voyageurs consultent les horaires sur leur ___ ; en Côte d’Ivoire, les chauffeurs rechargent dans les ___ modernes.',
        [['kots'], ['natel'], ['essenceries']],
        {
          choices: [
            ['kots', 'dirhams', 'tontines'],
            ['natel', 'goudron', 'salon'],
            ['essenceries', 'wilayas', 'septantes'],
          ],
          explain: b('Belgian student rooms (kots), Swiss mobile (natel), West African petrol/charging stations (essenceries).', 'Kots belges, natel suisse, essenceries ouest-africaines.'),
        },
      ),
      ord(
        P.order,
        'La demande de logements étudiants dépasse désormais largement l’offre disponible.',
        {
          tr: b('Demand for student housing now far exceeds the available supply.', 'La demande de logements étudiants dépasse désormais largement l’offre disponible.'),
          extra: ['jamais'],
          explain: b('Subject (La demande de logements étudiants) + dépasse + adverbs + object (l’offre disponible).', 'Sujet complet + verbe + adverbes + complément d’objet.'),
        },
      ),
      conj(
        'accueillir',
        b('Present tense (hosting fairs, guests, or visitors)', 'Présent (accueillir un public ou des exposants)'),
        [
          ['j’', 'accueille'],
          ['tu', 'accueilles'],
          ['il / elle', 'accueille'],
          ['nous', 'accueillons'],
          ['vous', 'accueillez'],
          ['ils / elles', 'accueillent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep -ue- before -il (not -uil!) and use -er verb endings in present tense: j’accueille, nous accueillons.', 'Attention à l’ordre -ueil- (jamais -uiel) et aux terminaisons du 1er groupe : j’accueille, nous accueillons.'),
        },
      ),
      dict(
        'Les voyageurs peuvent suivre les horaires modifiés directement sur leur natel.',
        {
          voice: 'f2',
          hint: b('Watch plural endings on voyageurs, peuvent, and modifiés.', 'Attention aux pluriels voyageurs, peuvent et modifiés.'),
        },
      ),
      hear(
        'Table ronde francophone sur la ville durable : nos correspondants de Bruxelles, Genève, Alger et Dakar aboutissent au même constat malgré des contextes différents. Partout, la fréquentation des transports publics augmente nettement, mais l’accès à des logements abordables près des gares devient le défi numéro un des familles.',
        b('Capstone check: What shared conclusion do correspondents from Brussels, Geneva, Algiers, and Dakar all report?', 'Synthèse : quel constat commun dressent les correspondants de Bruxelles, Genève, Alger et Dakar ?'),
        [
          b('Public transit ridership is rising, while affordable housing near stations is the top challenge', 'L’usage des transports publics progresse, mais se loger à prix abordable près des gares devient le défi majeur'),
          b('Public transit usage is dropping rapidly in every Francophone capital', 'Les transports en commun perdent des usagers dans toutes les capitales'),
          b('Housing near train stations has become cheaper than rural areas', 'Les logements près des gares coûtent désormais moins cher qu’à la campagne'),
          b('Only Dakar and Algiers face affordable housing shortages', 'Seules Dakar et Alger connaissent des tensions sur le logement'),
        ],
        {
          voice: 'f',
          timer: 55,
          explain: b('All four cities share two trends: growing public transit use paired with acute pressure on affordable housing close to stations.', 'Les quatre correspondants relèvent le même double constat : hausse des transports publics et difficulté d’accès aux logements abordables près des gares.'),
        },
      ),
    ],
    [
      b('Keep regional markers effortless: septante/nonante/kot/GSM (BE), huitante/natel/souper (CH), essencerie/maquis/tontine (West Africa).', 'Gardez en tête les repères régionaux : septante/nonante/kot/GSM (BE), huitante/natel (CH), essencerie/maquis/tontine (Afrique de l’Ouest).'),
      b('Listen past local place names and currencies to catch the exact action, discount, or obstacle.', 'Dépassez les noms propres locaux pour saisir action, rabais ou obstacle principal.'),
      b('Track double balances ("baisse de moitié, malgré l’attente") across international news reports.', 'Repérez les bilans à deux faces (« baisse de moitié, malgré l’attente ») dans les reportages.'),
      b('Validate every item under timed single-play conditions: zero negative marking in 2026 TEF CO.', 'Validez toujours une réponse : aucun point négatif au TEF CO 2026.'),
    ],
    [
      ['une grille plafonnée', b('a capped price / rent scale', 'barème fixant un tarif maximum autorisé')],
      ['un glissement de terrain', b('a landslide', 'mouvement de terre sur une pente')],
      ['une maison d’édition', b('a publishing house', 'entreprise qui publie des livres')],
      ['décrocher un stage', b('to land an internship', 'obtenir un contrat de stage')],
      ['le défi numéro un', b('the top / primary challenge', 'la difficulté prioritaire à résoudre')],
    ],
  ),
];

export default lessons;

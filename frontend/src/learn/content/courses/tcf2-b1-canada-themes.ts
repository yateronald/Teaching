import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'TCF Canada and standard B1 modules draw heavily on real-life housing, workplace integration and community involvement. Build active vocabulary around leases, landlord notices, volunteering and job ads, then turn those expressions into crisp 120–150 word Task 2 narratives and advice.',
    'Le TCF Canada et les épreuves B1 puisent largement dans la vie pratique : logement, insertion professionnelle et vie associative. Construisez un vocabulaire actif sur baux, annonces immobilières, bénévolat et offres d’emploi, puis réinvestissez-le dans des modèles efficaces de tâche 2 (120 à 150 mots).',
  ),
  outcomes: [
    b('Decode rental ads, leases (bail, préavis, état des lieux) and building notices with ease', 'Comprendre annonces de location, baux, préavis et avis d’immeuble'),
    b('Use natural French and Canadian workplace/volunteering vocabulary (postuler, entrevue, bénévolat)', 'Employer le lexique du travail et du bénévolat en France et au Canada'),
    b('Handle housing problems and volunteer registration smoothly in B1 dialogues', 'Gérer un problème de logement ou une inscription bénévole en dialogue B1'),
    b('Structure a clear 120–150 word TCF Task 2 story or advice letter using imparfait/passé composé', 'Structurer une tâche 2 du TCF (120–150 mots) mêlant imparfait, passé composé et conseils'),
  ],
};

const C = 'tcf2-b1-canada-themes';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['housing-leases-and-neighbourhood-life', 'logement-bail-et-vie-de-quartier'],
    b('Housing, leases & neighbourhood life', 'Logement, bail et vie de quartier'),
    b('Navigate rental contracts, building rules and landlord communication across France and Québec.', 'Maîtriser contrats de location, règlements d’immeuble et échanges avec un propriétaire.'),
    [
      b('Understand key lease terms: bail, locataire, propriétaire, préavis, état des lieux, charges', 'Connaître les termes clés : bail, locataire, propriétaire, préavis, état des lieux, charges'),
      b('Recognise Canadian housing specifics (4 ½, chauffé/éclairé, 1er juillet, pas de dépôt)', 'Reconnaître les usages canadiens (4 ½, chauffé/éclairé, 1er juillet)'),
      b('Report a heating or noise issue politely to a landlord or building manager', 'Signaler poliment une panne de chauffage ou un problème de voisinage'),
    ],
    13,
    [
      card(
        b('Essential housing & lease vocabulary', 'Vocabulaire essentiel du logement et du bail'),
        b(
          'TCF B1 reading and Task 2 prompts often revolve around renting a home or resolving a flat issue:\n• **le bail**: the lease contract (*signer un bail de 12 mois*, *renouveler / résilier le bail*).\n• **le locataire** (tenant) vs **le propriétaire** (landlord).\n• **le loyer et les charges**: rent and utilities/condo fees.\n• **l’état des lieux**: move-in / move-out inspection report.\n• **le préavis**: advance notice before leaving (*donner un préavis d’un mois*).\n• **la copropriété / le règlement d’immeuble**: building rules (waste sorting, quiet hours, *tapage nocturne*).',
          'Les textes B1 et les tâches 2 du TCF abordent souvent la location et le voisinage :\n• **le bail** : contrat de location (*signer un bail*, *résilier un bail*).\n• **le locataire** vs **le propriétaire**.\n• **le loyer et les charges** : prix mensuel et frais d’immeuble.\n• **l’état des lieux** : constat écrit à l’entrée et à la sortie.\n• **le préavis** : délai officiel pour quitter le logement.\n• **le règlement de copropriété / d’immeuble** : règles communes (tri, *tapage nocturne*).',
        ),
        {
          table: {
            head: [b('Term', 'Terme'), b('Meaning', 'Sens')],
            rows: [
              ['un bail', b('a lease contract', 'contrat de location')],
              ['un préavis', b('advance notice to vacate', 'délai officiel avant départ')],
              ['l’état des lieux', b('condition checklist / inventory', 'bilan détaillé du logement')],
              ['le tapage nocturne', b('late-night noise nuisance', 'bruit excessif la nuit')],
            ],
          },
        },
      ),
      culture(
        b('Canada & Québec housing clues in the TCF', 'Repères logement Canada et Québec au TCF'),
        b(
          'In Canadian TCF items, watch four local markers:\n• **3 ½ / 4 ½ / 5 ½**: room count where **½ = bathroom** (*un 4 ½* has two bedrooms, kitchen, living room + bathroom!).\n• **Chauffé, éclairé**: heating and electricity are included in the rent.\n• **1er juillet**: traditional Québec moving day (*jour du déménagement*).\n• **Régie / Tribunal administratif du logement (TAL)**: in Québec, asking for a security deposit (*caution*) above the first month’s rent is illegal—whereas in France, *le dépôt de garantie* is standard!',
          'Dans les épreuves orientées TCF Canada, repérez ces quatre indices :\n• **3 ½ / 4 ½ / 5 ½** : nombre de pièces, où **½ = la salle de bain** (*un 4 ½* compte donc 2 chambres).\n• **Chauffé, éclairé** : chauffage et électricité compris dans le loyer.\n• **1er juillet** : date traditionnelle de la majorité des baux au Québec.\n• **Dépôt de garantie** : courant en France (*caution*), alors qu’au Québec exiger un dépôt est en principe interdit !',
        ),
      ),
      doc(
        {
          look: 'notice',
          title: b('Building notice', 'Avis aux résidents — Immeuble Saint-Laurent'),
          text: 'AVIS IMPORTANT — ENTRETIEN\nEn raison de la purge annuelle des radiateurs, l’eau chaude et le chauffage seront coupés mercredi 12 novembre de 9 h à 15 h.\nDe plus, merci de respecter le calme après 22 h et de ne déposer aucun objet encombrant dans le hall.\nLe concierge, M. Tremblay',
        },
        b('What will happen on Wednesday 12 November between 9 a.m. and 3 p.m.?', 'Que se passera-t-il le mercredi 12 novembre entre 9 h et 15 h ?'),
        [
          b('Hot water and heating will be turned off for maintenance', 'L’eau chaude et le chauffage seront coupés pour entretien'),
          b('Residents must empty their balconies before 10 p.m.', 'Les habitants devront vider leurs balcons avant 22 h'),
          b('The building entrance hall will be closed all day', 'Le hall d’entrée restera fermé toute la journée'),
          b('Mr Tremblay will inspect every lease', 'M. Tremblay vérifiera tous les baux'),
        ],
        {
          timer: 40,
          explain: b('La purge des radiateurs interrupts l’eau chaude et le chauffage from 9 a.m. to 3 p.m.', 'L’eau chaude et le chauffage seront coupés de 9 h à 15 h pour la purge des radiateurs.'),
        },
      ),
      flash(
        b('Housing & community flashcards', 'Cartes mémo logement et quartier'),
        [
          ['un bail / un préavis', b('a lease / advance move-out notice', 'contrat / délai d’avis préalable')],
          ['l’état des lieux', b('move-in/out condition report', 'constat de l’état du logement')],
          ['un 4 ½ chauffé, éclairé', b('2-bedroom flat, heat & power included', '4 pièces + sdb, chauffage/électricité compris')],
          ['un objet encombrant', b('a bulky item (furniture/appliance)', 'meuble ou objet volumineux')],
          ['résilier un contrat', b('to terminate / cancel a contract', 'mettre fin officiellement à un contrat')],
        ],
      ),
      pairs(
        P.match,
        [
          ['le locataire', b('the tenant', 'personne qui loue le logement')],
          ['le propriétaire', b('the landlord', 'personne qui possède et loue')],
          ['le tapage nocturne', b('nighttime noise disturbance', 'bruit gênant la nuit')],
          ['la buanderie', b('shared laundry room', 'local avec machines à laver')],
          ['les charges comprises', b('utilities / service fees included', 'frais inclus dans le loyer')],
        ],
      ),
      mc(
        P.best,
        [
          'Avant de quitter l’appartement, je dois envoyer un préavis écrit et fixer la date de l’état des lieux.',
          'Avant de quitter l’appartement, je dois envoyer un encombrant et fixer un tapage nocturne.',
          'Avant de quitter l’appartement, je dois acheter un bail neuf et payer le propriétaire en espèces.',
          'Avant de quitter l’appartement, je dois résilier l’état des lieux sans prévenir personne.',
        ],
        {
          explain: b('Leaving a rental legally requires sending advance notice (préavis) and doing the move-out check (état des lieux).', 'Quitter un logement suppose d’envoyer un préavis et de faire l’état des lieux de sortie.'),
        },
      ),
      gap(
        P.complete,
        'Nous avons signé un ___ d’un an pour un ___ lumineux, ___ et éclairé, mais nous devrons respecter un ___ de trois mois avant de déménager.',
        [['bail'], ['4 ½'], ['chauffé'], ['préavis']],
        {
          choices: [
            ['bail', 'loyer', 'bilan'],
            ['4 ½', 'tapage', 'couloir'],
            ['chauffé', 'calmé', 'bruité'],
            ['préavis', 'prolongement', 'contrat'],
          ],
          explain: b('signer un bail (sign a lease), un 4 ½, chauffé et éclairé, respecter un préavis (give notice).', 'signer un bail, un 4 ½ chauffé et éclairé, et respecter un préavis.'),
        },
      ),
      dlg(
        b('Reporting a radiator leak to the landlord', 'Signaler une fuite au propriétaire'),
        b('You call your landlord politely to report a leak in your bathroom.', 'Vous appelez votre propriétaire pour signaler une fuite dans la salle de bain.'),
        [['Vous', 'f'], ['Propriétaire', 'm']],
        [
          [0, 'Bonjour Monsieur Lavoie, c’est Sarah, votre locataire du 3e étage. Auriez-vous un moment ?', 'Hello Mr Lavoie, it’s Sarah, your 3rd-floor tenant. Do you have a moment?'],
          [1, 'Oui Sarah, bonjour ! Y a-t-il un souci dans le logement ?', 'Yes Sarah, hello! Is there an issue in the apartment?'],
          [0, {
            options: [
              'Oui, le robinet du lavabo fuit depuis ce matin, et j’ai peur que cela abîme le meuble si on n’intervient pas vite.',
              'Ouais, ton lavabo est cassé, viens tout de suite !',
              'Non, tout est parfait, mais j’ai envie de résilier mon état des lieux.',
            ],
            explain: b('State the problem concretely (le robinet fuit), explain the urgency calmly, and stay polite.', 'Exposer le problème précis avec calme et politesse.'),
          }],
          [1, 'Merci de m’avoir prévenu tout de suite ! J’appelle le plombier pour qu’il passe demain matin entre 9 h et 11 h.', 'Thanks for telling me right away! I’ll call the plumber to come tomorrow between 9 and 11.'],
          [0, {
            options: [
              'C’est parfait, je serai présente toute la matinée pour lui ouvrir. Merci beaucoup pour votre réactivité !',
              'Non, je laisse la clé sous le tapis et je pars en vacances.',
              'D’accord, envoyez-moi un préavis demain.',
            ],
            explain: b('Confirm availability and thank the landlord smoothly.', 'Confirmer sa présence et remercier poliment.'),
          }],
        ],
      ),
    ],
    [
      b('Master core rental terms: bail, loyer, charges, préavis, état des lieux, locataire/propriétaire.', 'Maîtrisez les mots clés : bail, loyer, charges, préavis, état des lieux, locataire/propriétaire.'),
      b('Know Canadian cues: 4 ½ (2 bedrooms), chauffé/éclairé, buanderie, 1er juillet.', 'Repérez les indices canadiens : 4 ½, chauffé/éclairé, buanderie, 1er juillet.'),
      b('Report housing issues politely by stating the issue, impact and your availability.', 'Signalez un problème en précisant les faits, l’urgence et vos disponibilités.'),
    ],
    [
      ['un préavis', b('advance written notice', 'avertissement préalable dans un délai fixé')],
      ['un état des lieux', b('a condition report / inspection', 'constat écrit d’entrée ou de sortie')],
      ['le tapage nocturne', b('excessive noise at night', 'bruit dérangeant le voisinage la nuit')],
      ['la réactivité', b('responsiveness / quick action', 'capacité à agir vite')],
    ],
  ),

  lesson(
    C,
    2,
    ['work-volunteering-and-local-services', 'travail-benevolat-et-services-locaux'],
    b('Work, volunteering & local services', 'Travail, bénévolat et services locaux'),
    b('Build active B1 collocations for job hunting, community volunteering and integration.', 'Maîtriser les collocations B1 de la recherche d’emploi, du bénévolat et de la vie associative.'),
    [
      b('Use natural job-search verbs: postuler à une offre, décrocher une entrevue, négocier ses horaires', 'Employer les bons verbes de l’emploi : postuler à, décrocher une entrevue, acquérir de l’expérience'),
      b('Decode real job and volunteering postings quickly', 'Lire efficacement des offres d’emploi et de bénévolat'),
      b('Discuss community involvement (banque alimentaire, entraide, intégration) fluently', 'Parler d’engagement associatif, de solidarité et d’intégration locale'),
    ],
    13,
    [
      card(
        b('Action collocations for work & community', 'Collocations actives pour travail et vie locale'),
        b(
          'At B1, single nouns are not enough—pair them with the exact verbs examiners love:\n• **Work**: **postuler à une offre** (apply for a posting), **joindre son CV et une lettre de motivation**, **passer / décrocher une entrevue** (Canada) or **un entretien d’embauche**, **travailler à temps plein / temps partiel**, **bénéficier d’horaires flexibles**.\n• **Volunteering & local life**: **faire du bénévolat**, **s’impliquer / s’engager dans une association**, **donner un coup de main**, **favoriser l’intégration des nouveaux arrivants**, **créer du lien social**, **participer à une collecte alimentaire**.',
          'Au B1, associez chaque nom au bon verbe :\n• **Travail** : **postuler à une offre**, **joindre un CV et une lettre de motivation**, **passer une entrevue** (Canada) ou **un entretien**, **travailler à temps plein / partiel**, **bénéficier d’horaires flexibles**.\n• **Vie locale et bénévolat** : **faire du bénévolat**, **s’engager dans un organisme communautaire**, **donner un coup de main**, **favoriser l’intégration des nouveaux arrivants**, **tisser des liens**, **participer à une banque alimentaire**.',
        ),
        {
          ex: [
            ['Grâce à mon bénévolat à la bibliothèque, j’ai développé mon réseau professionnel.', 'Thanks to volunteering at the library, I built my professional network.'],
            ['L’entreprise offre des avantages sociaux et une conciliation travail-famille réelle.', 'The company offers benefits and genuine work-life balance.'],
          ],
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Community centre posting', 'Offre de bénévolat — Centre communautaire Rosemont'),
          text: 'RECHERCHE BÉNÉVOLES — AIDE AUX DEVOIRS\nMardi et jeudi, 16 h 30 – 18 h 30.\nAccompagner des élèves du primaire en français et mathématiques.\nAucune expérience exigée : formation courte offerte dès la première semaine.\nIdéal pour pratiquer votre français et rencontrer des habitants du quartier !',
        },
        b('What is required to become a homework-help volunteer here?', 'Que faut-il pour devenir bénévole dans ce programme ?'),
        [
          b('Being available on Tuesdays and Thursdays from 4:30 to 6:30 p.m.', 'Être disponible les mardis et jeudis de 16 h 30 à 18 h 30'),
          b('Having five years of teaching experience', 'Avoir cinq ans d’expérience en enseignement'),
          b('Paying a training fee during the first week', 'Payer une formation la première semaine'),
          b('Working full-time every weekend', 'Travailler à temps plein le week-end'),
        ],
        {
          timer: 40,
          explain: b('Aucune expérience exigée (no experience required) and training is provided free (offerte). Only Tuesday/Thursday availability is specified.', 'Aucune expérience n’est exigée et la formation est offerte ; seuls les créneaux mardi/jeudi comptent.'),
        },
      ),
      flash(
        b('Work & community collocations', 'Collocations emploi et vie locale'),
        [
          ['postuler à une offre', b('to apply for a job posting', 'envoyer sa candidature à un poste')],
          ['décrocher une entrevue', b('to land a job interview', 'obtenir un entretien')],
          ['s’engager bénévolement', b('to volunteer / get involved', 'participer sans rémunération')],
          ['la conciliation travail-famille', b('work-life / work-family balance', 'équilibre vie pro et familiale')],
          ['un nouvel arrivant', b('a newcomer / recent immigrant', 'personne installée récemment')],
        ],
      ),
      sort(
        b('Sort into Workplace / Hiring or Community / Volunteering.', 'Classez : Emploi / Recrutement ou Vie locale / Bénévolat.'),
        [b('Workplace & hiring', 'Emploi et recrutement'), b('Community & volunteering', 'Vie locale et bénévolat')],
        [
          ['joindre une lettre de motivation', 0],
          ['animer une collecte alimentaire', 1],
          ['négocier un salaire horaire', 0],
          ['aider les nouveaux arrivants', 1],
          ['travailler en équipe hybride', 0],
          ['donner de son temps libre', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['le télétravail', b('remote working', 'travail à distance depuis chez soi')],
          ['les avantages sociaux', b('employee benefits', 'assurance, congés et primes')],
          ['un organisme communautaire', b('a community organisation', 'association locale d’entraide')],
          ['un poste à temps partiel', b('a part-time position', 'emploi à horaires réduits')],
          ['un réseau professionnel', b('a professional network', 'contacts utiles dans son métier')],
        ],
      ),
      mc(
        P.best,
        [
          'Après avoir postulé à plusieurs annonces, Marc a décroché une entrevue dans un cabinet comptable.',
          'Après avoir demandé plusieurs offres, Marc a attrapé une entrevue dans un cabinet comptable.',
          'Après avoir postulé sur plusieurs CV, Marc a pris un bénévole au cabinet comptable.',
          'Après avoir payé plusieurs offres, Marc a réussi son salaire horaire.',
        ],
        {
          explain: b('Standard collocation: postuler à une offre / annonce + décrocher une entrevue.', 'Collocations naturelles : postuler à une annonce et décrocher une entrevue.'),
        },
      ),
      gap(
        P.complete,
        'Pour faciliter mon ___ dans la ville, j’ai choisi de ___ dans une banque ___ : cela m’a permis de ___ de nouveaux amis.',
        [['intégration'], ['m’engager'], ['alimentaire'], ['rencontrer']],
        {
          choices: [
            ['intégration', 'embauche', 'entrevue'],
            ['m’engager', 'démissionner', 'postuler'],
            ['alimentaire', 'bancaire', 'horaire'],
            ['rencontrer', 'licencier', 'résilier'],
          ],
          explain: b('faciliter mon intégration, s’engager dans une banque alimentaire, rencontrer des amis.', 'faciliter l’intégration, s’engager dans une banque alimentaire, rencontrer de nouveaux amis.'),
        },
      ),
      ord(
        P.order,
        'Le bénévolat favorise l’entraide locale tout en développant des compétences utiles au travail.',
        {
          tr: b('Volunteering promotes local mutual aid while developing useful work skills.', 'Le bénévolat favorise l’entraide locale tout en développant des compétences utiles au travail.'),
          extra: ['loyer'],
          explain: b('tout en + present participle (-ant) expresses two simultaneous benefits.', 'tout en + participe présent exprime deux effets positifs simultanés.'),
        },
      ),
    ],
    [
      b('Pair nouns with exact verbs: postuler à une offre, décrocher une entrevue, faire du bénévolat.', 'Maîtrisez les verbes justes : postuler à une offre, décrocher une entrevue, faire du bénévolat.'),
      b('Know Canadian cues: une entrevue (job interview), un organisme communautaire, la conciliation travail-famille.', 'Retenez les termes courants : entrevue, organisme communautaire, conciliation travail-famille.'),
      b('Connect volunteering to language practice, social ties and local career networking.', 'Reliez le bénévolat à trois atouts : pratique du français, liens sociaux et réseau pro.'),
    ],
    [
      ['postuler à', b('to apply for (a role/offer)', 'poser sa candidature à')],
      ['une entrevue', b('a job interview (Canada)', 'entretien d’embauche')],
      ['l’entraide', b('mutual aid / helping one another', 'solidarité entre personnes')],
      ['décrocher (un poste)', b('to land / secure (a job)', 'obtenir après sélection')],
    ],
  ),

  lesson(
    C,
    3,
    ['tcf-b1-task2-narrate-and-explain', 'tcf-b1-tache-2-raconter-et-expliquer'],
    b('TCF Task 2 templates (120–150 words)', 'Modèles tâche 2 du TCF (120–150 mots)'),
    b('Structure a high-scoring 120–150 word Task 2 narrative, explanation or advice response.', 'Structurer une tâche 2 de 120 à 150 mots : récit structuré, explication claire et conseils.'),
    [
      b('Balance imparfait (scene-setting) and passé composé (key events) in Task 2 stories', 'Équilibrer imparfait (cadre) et passé composé (événements) dans un récit de tâche 2'),
      b('Link causes, contrasts and practical recommendations smoothly (en effet, cependant, c’est pourquoi)', 'Relier causes, nuances et conseils grâce aux connecteurs (en effet, cependant, c’est pourquoi)'),
      b('Write a complete 120–150 word Task 2 text on housing, work or volunteering', 'Rédiger un texte complet de tâche 2 (120–150 mots) sur logement, emploi ou bénévolat'),
    ],
    13,
    [
      exam(
        b('The winning 3-part blueprint for TCF Task 2', 'Le plan gagnant en 3 paragraphes pour la tâche 2'),
        b(
          'In TCF Writing **Task 2** (**120 to 150 words**), you recount an experience, describe a situation or advise someone on a blog, forum or email.\nFollow this crisp **3-paragraph template**:\n1) **Opening & Context (~35 words)**: greet/state topic + background in the **imparfait** (*Quand je suis arrivé(e)… je cherchais…*).\n2) **Core Story / Explanation (~60 words)**: key actions in the **passé composé** + **2 connectors** (*Heureusement*, *Cependant*, *En effet*, *Grâce à*).\n3) **Conclusion & Advice (~40 words)**: takeaway or practical advice (*C’est pourquoi je vous conseille de…*, *À mon avis…*).',
          'En **tâche 2** du TCF (**120 à 150 mots**), vous racontez une expérience ou conseillez des lecteurs (blog, forum, courriel).\nSuivez ce plan en **3 paragraphes équilibrés** :\n1) **Accroche et contexte (~35 mots)** : posez le sujet et le décor à l’**imparfait** (*Quand je suis arrivé(e)… je cherchais…*).\n2) **Développement (~60 mots)** : actions principales au **passé composé** + **connecteurs** (*En effet*, *Cependant*, *Grâce à*).\n3) **Bilan et conseil (~40 mots)** : leçon tirée ou recommandation concrète (*C’est pourquoi je conseille vivement de…*).',
        ),
      ),
      tip(
        b('Watch the strict word-count zone: 120–150 words!', 'Attention à la zone précise : 120–150 mots !'),
        b(
          'Task 2 allows **120 to 150 words** (with roughly 10% tolerance, though hitting **130–145 words** is ideal). Count by lines! If your handwriting or typing averages 12 words per line, aim for **11 to 12 full lines** across 3 clear paragraphs.',
          'La consigne demande **120 à 150 mots** : viser **130 à 145 mots** est l’équilibre parfait. Comptez vite en lignes : avec environ 12 mots par ligne, rédigez **11 à 12 lignes** réparties en 3 paragraphes nets.',
        ),
      ),
      flash(
        b('High-impact Task 2 connectors', 'Connecteurs clés de la tâche 2'),
        [
          ['Tout d’abord / Au début', b('First of all / At the start', 'Pour lancer le récit')],
          ['En effet', b('Indeed / In fact (explains previous point)', 'Pour justifier ou préciser')],
          ['Cependant / Néanmoins', b('However / Nevertheless', 'Pour introduire une difficulté ou nuance')],
          ['Grâce à + noun', b('Thanks to (positive cause!)', 'Cause positive devant un nom')],
          ['C’est pourquoi je recommande de…', b('That is why I recommend…', 'Pour conclure par un conseil concret')],
        ],
      ),
      sort(
        b('Sort by tense role in a Task 2 story: Background (imparfait) or Action (passé composé).', 'Classez : Décor (imparfait) ou Action ponctuelle (passé composé).'),
        [b('Background / habit (imparfait)', 'Décor / habitude (imparfait)'), b('Key event (passé composé)', 'Événement clé (passé composé)')],
        [
          ['Je ne connaissais personne dans le quartier.', 0],
          ['J’ai vu une annonce à la bibliothèque.', 1],
          ['Il pleuvait fort ce matin-là.', 0],
          ['J’ai tout de suite envoyé mon CV.', 1],
          ['Les bénévoles étaient très accueillants.', 0],
          ['J’ai obtenu mon premier entretien.', 1],
        ],
      ),
      mc(
        P.best,
        [
          'Au début, je peinais à trouver un logement ; cependant, grâce à un groupe de quartier, j’ai visité un 4 ½ lumineux dès la semaine suivante.',
          'Au début, je suis peiné à trouver un logement ; parce que d’un groupe de quartier, j’ai visitait un 4 ½.',
          'Au début, j’ai peinais à trouver un logement ; à cause d’un groupe sympa, j’ai trouvé un beau appartement.',
          'Au début, je peinais pour un logement ; mais cependant grâce un groupe j’ai trouvé.',
        ],
        {
          explain: b('Imparfait setting (je peinais) + clean contrast (cependant) + positive cause (grâce à) + passé composé result (j’ai visité).', 'Imparfait (je peinais) + cependant + grâce à + passé composé (j’ai visité).'),
        },
      ),
      gap(
        P.completeText,
        'Quand je me suis installé à Montréal, je ___ peu de monde. ___ , j’ai décidé de faire du bénévolat dans un centre communautaire. ___ cette expérience, j’ai amélioré mon français ; ___ je conseille aux nouveaux arrivants de s’impliquer.',
        [['connaissais'], ['Heureusement'], ['Grâce à'], ['c’est pourquoi']],
        {
          choices: [
            ['connaissais', 'connu', 'connaîtrai'],
            ['Heureusement', 'Malgré', 'Parce que'],
            ['Grâce à', 'À cause de', 'Malgré'],
            ['c’est pourquoi', 'cependant', 'au début'],
          ],
          explain: b('connaissais (imparfait state), Heureusement (transition), Grâce à (positive cause), c’est pourquoi (consequence/advice).', 'connaissais (imparfait), Heureusement, Grâce à (cause positive), c’est pourquoi (conséquence/conseil).'),
        },
      ),
      ord(
        P.order,
        'C’est pourquoi je vous conseille vivement de relire le bail avant de signer.',
        {
          tr: b('That is why I strongly advise you to reread the lease before signing.', 'C’est pourquoi je vous conseille vivement de relire le bail avant de signer.'),
          extra: ['pour'],
          explain: b('Strong Task 2 conclusion: C’est pourquoi + je vous conseille de + avant de + infinitive.', 'Conclusion efficace de tâche 2 : C’est pourquoi + je vous conseille de + avant de + infinitif.'),
        },
      ),
      write(
        b('TCF Task 2 Sprint (120–150 words)', 'Sprint tâche 2 du TCF (120–150 mots)'),
        b('On a French-language forum for newcomers, write an article (120–150 words) recounting how you found your first apartment OR your first volunteering/job experience, mentioning one obstacle you faced and giving two practical tips to other readers.', 'Sur un forum francophone d’entraide, racontez (120–150 mots) comment vous avez trouvé votre premier logement OU votre premier emploi/bénévolat : précisez une difficulté rencontrée et donnez deux conseils pratiques aux autres lecteurs.'),
        120,
        150,
        [
          b('3 clear paragraphs within 120–150 words', '3 paragraphes équilibrés entre 120 et 150 mots'),
          b('Clean contrast of imparfait (context) and passé composé (events)', 'Alternance juste entre imparfait et passé composé'),
          b('Active theme vocabulary + at least 3 connectors (cependant, grâce à, c’est pourquoi…)', 'Vocabulaire du thème + au moins 3 connecteurs logiques'),
        ],
        'Quand je suis arrivé à Québec l’an dernier, je cherchais un appartement proche des transports, mais je ne connaissais pas encore les quartiers. Au début, la démarche semblait difficile : en effet, plusieurs annonces étaient déjà louées avant même que j’appelle.\n\nCependant, je ne me suis pas découragé. J’ai visité les panneaux d’affichage d’un centre communautaire et j’ai répondu à l’offre d’un propriétaire qui proposait un 4 ½ chauffé et éclairé. Deux jours plus tard, nous signions le bail après un état des lieux très clair.\n\nGrâce à cette expérience, j’ai compris qu’il faut réagir vite et élargir ses recherches. C’est pourquoi je vous conseille vivement de préparer vos documents d’avance et de parler autour de vous dès les premiers jours !',
      ),
    ],
    [
      b('Follow the 3-paragraph Task 2 structure: context (imparfait), events (passé composé), takeaway + advice.', 'Suivez le plan en 3 parties : cadre (imparfait), faits (passé composé), bilan et conseils.'),
      b('Stay strictly between 120 and 150 words using clear transitions (en effet, cependant, grâce à, c’est pourquoi).', 'Visez 130–145 mots avec des connecteurs variés (en effet, cependant, grâce à, c’est pourquoi).'),
      b('Reuse rich housing, work and volunteering collocations rather than generic A1 words.', 'Réutilisez les collocations du logement, du travail et du bénévolat pour sécuriser le niveau B1.'),
    ],
    [
      ['élargir ses recherches', b('to broaden one’s search', 'chercher sur plus de pistes')],
      ['se décourager', b('to get discouraged', 'perdre espoir')],
      ['en effet', b('indeed / in fact (introduces explanation)', 'confirme et explique ce qui précède')],
      ['cependant', b('however', 'marque une opposition ou nuance')],
    ],
  ),
];

export default lessons;

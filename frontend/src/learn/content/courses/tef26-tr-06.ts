import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Targeted B2 preparation for TEFAQ 2026 (Québec / MIFI): master the high-weight Compréhension Orale (40 Q / 40 min single-play) and Expression Orale (15 min Section A phone call + Section B tu persuasion), backed by optional Reading and Writing drills. Build natural mastery of Québec workplace, municipal, healthcare, and housing vocabulary (arrondissement, CPE, RAMQ, bail du TAL, fin de semaine, courriel) without losing standard TEF precision.',
    'Préparation ciblée B2 au TEFAQ 2026 (Québec / MIFI) : maîtrisez en priorité la Compréhension orale (40 Q / 40 min en écoute unique) et l’Expression orale (15 min : appel Section A + persuasion Section B en tutoiement), avec appui en CE et EE. Intégrez avec naturel le lexique québécois du travail, des municipalités, de la santé et du logement (arrondissement, CPE, RAMQ, bail du TAL, fin de semaine, courriel) dans un français soigné.',
  ),
  outcomes: [
    b('Navigate TEFAQ 2026 oral priorities (CO + EO) and verify MIFI / Arrima skill requirements accurately', 'Maîtriser les priorités orales du TEFAQ 2026 (CO + EO) et les règles du MIFI au Québec'),
    b('Decode Québec administrative, workplace, and housing vocabulary (CPE, RAMQ, bail du TAL, arrondissement, courriel) on a single listen', 'Décoder dès la première écoute le vocabulaire québécois du travail, de la santé, des garderies et du logement'),
    b('Conduct crisp EO Section A phone calls and persistent EO Section B tu negotiations tailored to Québec contexts', 'Mener un appel Section A précis et convaincre en Section B avec chaleur sur des situations québécoises'),
    b('Support your oral score with rapid CE notice triage and a clean 85-130 word Section A continuation', 'Consolider le dossier grâce au repérage CE et à un fait divers de 85 à 130 mots maîtrisé'),
  ],
};

const DOC_ARRONDISSEMENT_ROSEMONT: Doc = {
  look: 'notice',
  title: b('Arrondissement de Rosemont-La Petite-Patrie - Avis aux résidents', 'Arrondissement de Rosemont-La Petite-Patrie - Avis aux résidents'),
  text: 'OPÉRATIONS DE DÉNEIGEMENT ET VIGNETTES DE STATIONNEMENT\n• Dès le déclenchement des sirènes orange de chargement, tout véhicule garé en zone interdite sera remorqué sans préavis.\n• Les détenteurs d’une vignette de secteur valide bénéficient des parcs de stationnement municipaux gratuits entre 21 h et 7 h.\n• Pour recevoir nos alertes par courriel ou messagerie texte, créez votre dossier citoyen en ligne.',
};

const DOC_OFFRE_CPE_PLATEAU: Doc = {
  look: 'ad',
  title: b('Annonce : CPE Les Petits Érables - Plateau-Mont-Royal', 'Annonce : CPE Les Petits Érables - Plateau-Mont-Royal'),
  text: 'CENTRE DE LA PETITE ENFANCE LES PETITS ÉRABLES (MONTRÉAL)\nPlaces subventionnées bientôt disponibles pour les enfants de 18 mois à 4 ans.\n• Équipe d’éducatrices qualifiées et cuisine maison sur place\n• Ouvert du lundi au vendredi (horaire adapté aux parents travailleurs)\n• Communiquez avec la direction par téléphone avant vendredi pour connaître les modalités.',
};

const DOC_TAL_AVIS_LOYER: Doc = {
  look: 'letter',
  title: b('Tribunal administratif du logement (TAL) - Rappel sur le bail', 'Tribunal administratif du logement (TAL) - Rappel sur le bail'),
  text: 'AVIS DE MODIFICATION DU BAIL RÉSIDENTIEL (QUÉBEC)\nLorsqu’un propriétaire souhaite modifier le loyer ou une condition d’un bail de douze mois, l’avis écrit doit être transmis entre trois et six mois avant la fin du bail.\n\nLe locataire dispose ensuite d’un délai strict d’un mois suivant la réception pour refuser la hausse tout en conservant son logement, ou pour quitter à l’échéance. L’absence de réponse écrite dans ce délai vaut acceptation automatique.',
};

const DOC_COVOIT_QUEBEC: Doc = {
  look: 'ad',
  title: b('Offre : Réseau Mobilité Hiver & Bénévolat - Québec', 'Offre : Réseau Mobilité Hiver & Bénévolat - Québec'),
  text: 'CLUB PLEIN AIR & ENTRAIDE DES LAURENTIDES (FIN DE SEMAINE)\nSorties encadrées de raquette et transport partagé au départ du centre-ville.\n• Abonnement saisonnier : 95 $ pour dix fins de semaine (équipement prêté gratuitement aux nouveaux membres)\n• Formule d’essai : deux premières sorties à 15 $ sans engagement\n• Départ en autobus nolisé le samedi matin à 8 h précises.',
};

const DOC_LEAD_METRO_MONTREAL: Doc = {
  look: 'article',
  title: b('Faits divers - Montréal (Berri-UQAM)', 'Faits divers - Montréal (Berri-UQAM)'),
  text: 'Hier soir à Montréal, une panne de signalisation a immobilisé la ligne orange du métro pendant quarante minutes à l’heure de pointe. Sur le quai de la station Berri-UQAM, des usagers ont spontanément lancé une chorale improvisée pour apaiser l’attente. Poursuivez ce récit (85 à 130 mots).',
};

const C = 'tef26-tr-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-06-l1-tefaq-quebec-blueprint', 'tef26-tr-06-l1-format-tefaq-et-lexique-quebec'],
    b('TEFAQ 2026 Blueprint & Québec Civic Fluency', 'Format TEFAQ 2026 et repères civiques du Québec'),
    b('Understand TEFAQ 2026 oral priorities and master essential Québec municipal, housing, and daily vocabulary.', 'Maîtriser les priorités orales du TEFAQ 2026 et le vocabulaire essentiel des municipalités, du logement et du quotidien au Québec.'),
    [
      b('Distinguish TEFAQ CO + EO core modules from optional CE / EE papers required by specific Québec programs', 'Distinguer le cœur oral du TEFAQ (CO + EO) des épreuves CE/EE parfois exigées au Québec'),
      b('Read and hear Québec terms (arrondissement, bail du TAL, fin de semaine, courriel) without confusion', 'Comprendre naturellement arrondissement, bail du TAL, fin de semaine et courriel'),
      b('Decode municipal notices on snow clearing and parking permits under exam timing', 'Analyser rapidement un avis d’arrondissement sur le déneigement et les vignettes'),
    ],
    12,
    [
      exam(
        b('TEFAQ 2026: What Québec Immigration Assesses First', 'TEFAQ 2026 : les épreuves clés pour le Québec'),
        b(
          'Unlike TEF Canada (always all 4 skills in one sitting), **TEFAQ** focuses primarily on **Compréhension orale** (40 MCQs / 40 min, single-play tunnel, **0 penalty**) and **Expression orale** (15 min: Sec A phone Q&A + Sec B *tu* persuasion). Certain Québec pathways via **MIFI / Arrima** also require **CE** (40 Q / 60 min) and **EE** (60 min) : always verify your exact program rules on the official MIFI and CCI Paris Île-de-France websites before registering.',
          'Contrairement au TEF Canada (toujours les 4 épreuves), le **TEFAQ** cible d’abord la **Compréhension orale** (40 QCM / 40 min en écoute unique, **zéro pénalité**) et l’**Expression orale** (15 min : appel Sec A + persuasion Sec B en tutoiement). Selon le volet du **MIFI / Arrima**, la **CE** et l’**EE** peuvent s’ajouter : vérifiez toujours les exigences en vigueur sur les sites officiels du MIFI et de la CCI avant l’inscription.',
        ),
      ),
      card(
        b('Québec Everyday & Civic Equivalents for the TEFAQ', 'Équivalents québécois indispensables au TEFAQ'),
        b(
          'TEFAQ audio clips and prompts frequently blend international French syntax with real-life Québec institutions and terms:',
          'Les documents du TEFAQ mêlent syntaxe standard soignée et réalités administratives ou quotidiennes du Québec :',
        ),
        {
          table: {
            head: [b('Québec Term', 'Terme au Québec'), b('Meaning / France Equivalent', 'Sens / Équivalent')],
            rows: [
              ['un arrondissement', b('city borough (local municipal district)', 'subdivision administrative d’une grande ville')],
              ['un bail du TAL', b('residential lease governed by Tribunal administratif du logement', 'contrat de location encadré par le tribunal du logement')],
              ['un CPE', b('Centre de la petite enfance (subsidized daycare)', 'crèche ou garderie subventionnée')],
              ['la RAMQ', b('Québec public health insurance board / card', 'assurance maladie publique du Québec')],
              ['la fin de semaine / le courriel', b('the weekend / email', 'le week-end / le mail ou courrier électronique')],
            ],
          },
          ex: [
            ['Veuillez nous transmettre votre avis de renouvellement de bail par courriel avant vendredi.', 'Please send us your lease renewal notice by email before Friday.'],
            ['L’arrondissement autorise le stationnement gratuit pendant les opérations de déneigement.', 'The borough allows free parking during snow-clearing operations.'],
          ],
        },
      ),
      flash(
        b('Core Québec municipal & housing flashcards', 'Vocabulaire civique et logement au Québec'),
        [
          ['un arrondissement', b('a city borough / municipal district', 'quartier doté d’un conseil et de services locaux')],
          ['un bail du TAL', b('a residential lease (Tribunal administratif du logement)', 'contrat officiel de location régulé au Québec')],
          ['le déneigement', b('snow clearing / removal operations', 'enlèvement de la neige sur la chaussée et les trottoirs')],
          ['une vignette de stationnement', b('a resident street parking permit', 'autocollant donnant droit de stationner dans un secteur')],
          ['la fin de semaine', b('the weekend (standard in Québec)', 'samedi et dimanche en français québécois courant')],
          ['un courriel', b('an email (official standard term)', 'courrier électronique officiel au Canada et en France')],
        ],
      ),
      doc(
        DOC_ARRONDISSEMENT_ROSEMONT,
        b('According to this Rosemont-La Petite-Patrie borough notice, how can residents with a valid permit avoid being towed during snow clearing?', 'Selon cet avis d’arrondissement, comment les détenteurs d’une vignette évitent-ils le remorquage pendant le déneigement ?'),
        [
          b('By moving their car to free municipal parking lots between 9:00 p.m. and 7:00 a.m.', 'En stationnant gratuitement dans les parcs municipaux entre 21 h et 7 h.'),
          b('By leaving their car in the prohibited zone if the orange sirens are flashing.', 'En laissant le véhicule en zone interdite dès que les sirènes orange retentissent.'),
          b('By calling city hall to postpone snow loading until the weekend.', 'En téléphonant à la mairie pour reporter le déneigement à la fin de semaine.'),
          b('By paying an extra fee by email to keep their street spot overnight.', 'En payant un supplément par courriel pour conserver leur place sur rue.'),
        ],
        {
          timer: 40,
          explain: b('Permit holders get free overnight access to municipal parking lots from 21 h to 7 h once loading sirens trigger towing in forbidden zones.', 'Les détenteurs de vignette accèdent gratuitement aux parcs municipaux de 21 h à 7 h pour éviter le remorquage.'),
        },
      ),
      hear(
        'Bonjour madame Tremblay, ici votre propriétaire pour le logement de la rue Saint-Denis. Comme votre bail arrive à échéance le trente juin, je vous transmets par courriel l’avis officiel du Tribunal administratif du logement. Vous disposez d’un mois pour confirmer votre renouvellement ou signaler votre départ.',
        b('What exact deadline does the landlord mention for responding to the TAL notice?', 'Quel délai exact le propriétaire mentionne-t-il pour répondre à l’avis du tribunal ?'),
        [
          b('One month to either confirm lease renewal or give notice of moving out', 'Un mois pour confirmer le renouvellement du bail ou signaler son départ'),
          b('Thirty days strictly to move out before June thirty without renewing', 'Trente jours pour quitter le logement sans possibilité de renouveler'),
          b('Three to six months after June thirty to send a paper letter', 'Trois à six mois après le trente juin pour envoyer une lettre papier'),
          b('Until the end of the weekend to pay a new parking permit fee', 'Jusqu’à la fin de semaine pour régler une vignette de stationnement'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Listen for « Vous disposez d’un mois pour confirmer votre renouvellement ou signaler votre départ ».', 'Repérez le délai d’un mois pour confirmer le renouvellement ou annoncer le départ.'),
        },
      ),
      mc(
        P.best,
        [
          b('Bonjour Monsieur, pourriez-vous me préciser si le renouvellement du bail inclut l’accès au stationnement pendant la fin de semaine ?', 'Bonjour Monsieur, pourriez-vous me préciser si le renouvellement du bail inclut l’accès au stationnement pendant la fin de semaine ?'),
          b('Allô ! Dis-moi vite si ton loyer est ben trop cher ou ben correct pour un gars comme moi.', 'Allô ! Dis-moi vite si ton loyer est ben trop cher ou ben correct pour un gars comme moi.'),
          b('Est-ce que le Tribunal administratif du logement paye notre courriel chaque mois ?', 'Est-ce que le Tribunal administratif du logement paye notre courriel chaque mois ?'),
          b('Salut l’arrondissement, je veux savoir quand tu déneiges mon char aujourd’hui.', 'Salut l’arrondissement, je veux savoir quand tu déneiges mon char aujourd’hui.'),
        ],
        {
          fr: 'Quelle question adopte le registre approprié pour un appel administratif ou locatif au TEFAQ Section A ?',
          explain: b('Standard polite vous + precise Québec terms (bail, stationnement, fin de semaine) hits the exact TEFAQ B2 target without slang.', 'Le vouvoiement poli combiné aux termes exacts (bail, stationnement, fin de semaine) correspond parfaitement au B2.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un arrondissement', b('a city borough with local services', 'secteur municipal gérant déneigement, permis et loisirs')],
          ['un préavis', b('advance notice before a change takes effect', 'avertissement transmis dans un délai légal')],
          ['arriver à échéance', b('to reach expiry / renewal date', 'parvenir à la date de fin d’un contrat ou bail')],
          ['le remorquage', b('towing of an illegally parked vehicle', 'enlèvement d’un véhicule mal stationné par dépanneuse')],
          ['la fin de semaine', b('Saturday and Sunday', 'les jours de repos hebdomadaire du samedi et dimanche')],
        ],
      ),
      gap(
        P.completeText,
        'Chaque locataire reçoit l’avis écrit par ___ recommandé ; il dispose ensuite d’un délai d’un mois pour ___ le maintien dans les lieux conformément aux règles du ___ .',
        [['courrier'], ['confirmer'], ['bail']],
        {
          choices: [
            ['courrier', 'déneigement', 'remorquage'],
            ['confirmer', 'déménager', 'remorquer'],
            ['bail', 'permis', 'trottoir'],
          ],
          explain: b('Official notices go by « courrier »; the tenant can « confirmer » remaining under the « bail » (lease).', 'On envoie l’avis par « courrier », pour « confirmer » le maintien dans le « bail ».'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous me confirmer la date limite pour renouveler notre vignette ?',
        {
          tr: b('Could you confirm for me the deadline for renewing our parking permit?', 'Pourriez-vous me confirmer la date limite pour renouveler notre vignette ?'),
          extra: ['est-ce'],
          explain: b('Polite Section A stem « Pourriez-vous me confirmer » + direct noun phrase + « pour renouveler notre vignette ? ».', 'Formule polie « Pourriez-vous me confirmer… » sans « est-ce ».'),
        },
      ),
      say(
        'Bonjour Madame, je vous appelle au sujet des opérations de déneigement prévues dans notre arrondissement cette fin de semaine.',
        b('Hello Madam, I am calling regarding the snow-clearing operations scheduled in our borough this weekend.', 'Bonjour Madame, je vous appelle au sujet des opérations de déneigement prévues dans notre arrondissement cette fin de semaine.'),
        { tip: b('Articulate « arrondissement » and « cette fin de semaine » clearly at a calm B2 pace.', 'Articulez nettement « arrondissement » et « cette fin de semaine » sur un débit posé.') },
      ),
    ],
    [
      b('TEFAQ focuses primarily on CO (40 min) and EO (15 min), while CE and EE depend on your specific Québec program.', 'Le TEFAQ met l’accent sur CO (40 min) et EO (15 min) ; CE et EE dépendent du programme québécois visé.'),
      b('Know core Québec terms (arrondissement, bail du TAL, CPE, RAMQ, fin de semaine, courriel) without slipping into street slang.', 'Maîtrisez le lexique québécois courant tout en gardant une syntaxe standard soignée à l’examen.'),
      b('In CO, never lock the first date or rule: wait for the speaker’s final deadline or exception.', 'En CO, attendez toujours la date limite et l’exception finale avant de valider votre réponse.'),
    ],
    [
      ['un arrondissement', b('a municipal borough', 'division territoriale d’une grande ville comme Montréal')],
      ['un bail résidentiel', b('a residential lease', 'contrat de location d’un logement')],
      ['le déneigement', b('snow removal / clearing', 'opération municipale de dégagement des rues')],
      ['une vignette', b('a parking permit sticker', 'macaron autorisant le stationnement résidentiel')],
      ['la fin de semaine', b('the weekend', 'période du samedi et du dimanche')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-06-l2-quebec-workplace-cpe-ramq', 'tef26-tr-06-l2-travail-cpe-et-ramq-quebec'],
    b('CO Clinic: Québec Workplace, CPE & RAMQ Traps', 'Clinique CO : milieu de travail, CPE et RAMQ au Québec'),
    b('Catch rapid self-corrections, waiting-period clauses, and workplace norms in single-play Québec listening clips.', 'Repérer rectifications rapides, délais de carence RAMQ et réalités professionnelles québécoises dès la première écoute.'),
    [
      b('Distinguish standard Québec French (courriel, mode hybride, CPE, RAMQ) from informal slang to avoid in formal EO/EE', 'Distinguer le français québécois soigné du registre familier à éviter en épreuve formelle'),
      b('Catch last-second self-repairs on onboarding times, daycare fees, and healthcare coverage dates', 'Saisir les autocorrections sur horaires d’intégration, tarifs de CPE et prise d’effet de la RAMQ'),
      b('Master the subtle French healthcare & employment vocabulary used across TEFAQ audio recordings', 'Maîtriser le lexique de la santé et de l’emploi fréquent dans les extraits audio du TEFAQ'),
    ],
    12,
    [
      trap(
        b('TEFAQ CO Trap: Familiar Accent vs Formal Meaning Shifts', 'Piège TEFAQ CO : rythme québécois et faux repères'),
        b(
          'In TEFAQ Compréhension orale (**single play, no rewind**), candidates often freeze when they hear unfamiliar administrative words (**CPE**, **RAMQ**, **délai de carence**) or lose track during a speaker’s fast self-repair (*"dès lundi… euh non pardon, mercredi"*). **Never panic over one missed word**: stay tuned to the **verb tense and final correction**!',
          'En Compréhension orale du TEFAQ (**écoute unique, sans retour**), certains candidats bloquent sur un sigle (**CPE**, **RAMQ**, **délai de carence**) ou manquent une rectification rapide (*« dès lundi… euh non pardon, mercredi »*). **Ne bloquez jamais sur un mot isolé** : suivez le temps du verbe et la correction finale !',
        ),
      ),
      tip(
        b('How Québec register works on TEFAQ', 'Quel niveau de français employer au TEFAQ ?'),
        b(
          'Using standard Québec terms such as **courriel**, **fin de semaine**, **magasiner**, or **service de garde** is completely natural and rewarded. However, **never inject heavy slang or ungrammatical calques** (*"c’est le fun en masse"*, *"mon char est pogné"*) in EO Section A or EE: aim for clear **Radio-Canada standard**.',
          'Employer **courriel**, **fin de semaine** ou **service de garde** est parfaitement naturel. En revanche, évitez le familier excessif ou les calques en EO Section A et en EE : visez un **français standard clair type Radio-Canada**.',
        ),
      ),
      flash(
        b('Québec workplace, daycare & health terms', 'Travail, CPE et RAMQ au Québec'),
        [
          ['un CPE (centre de la petite enfance)', b('publicly subsidized childcare center in Québec', 'service de garde éducatif régi et subventionné')],
          ['la RAMQ', b('Québec health insurance board & card', 'organisme public gérant l’assurance maladie')],
          ['le délai de carence', b('mandatory waiting period before coverage begins', 'période d’attente avant la prise en charge santé')],
          ['en mode hybride', b('hybrid on-site and remote work setup', 'organisation mêlant bureau et télétravail')],
          ['une assurance collective', b('employer group health/dental plan', 'couverture complémentaire offerte par l’employeur')],
          ['un congé férié', b('a statutory public holiday', 'jour de repos légal chômé')],
        ],
      ),
      hear(
        'Bienvenue dans notre équipe, Luc ! Votre intégration débute lundi à neuf heures… attendez, je rectifie : retrouvons-nous mardi à huit heures trente en personne. Dès le mois prochain, vous passerez en mode hybride trois jours au bureau, avec vos formulaires reçus par courriel.',
        b('After the HR coordinator corrects herself, when and where does Luc’s onboarding actually start?', 'Après la rectification des ressources humaines, quand commence l’intégration de Luc ?'),
        [
          b('Tuesday at 8:30 a.m. in person, before switching to 3 on-site days/week next month', 'Mardi à huit heures trente en personne, avant de passer à trois jours au bureau par semaine le mois prochain'),
          b('Monday at 9:00 a.m. in hybrid remote mode', 'Lundi à neuf heures directement en mode hybride'),
          b('Next month exclusively online via email forms', 'Le mois prochain uniquement en ligne via des formulaires par courriel'),
          b('Tuesday at 9:00 a.m. for document signing only', 'Mardi à neuf heures uniquement pour signer des formulaires'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('« Attendez, je rectifie tout de suite » overwrites Monday 9:00 with Tuesday 8:30 in person; hybrid 3 days/week begins next month.', '« Attendez, je rectifie tout de suite » remplace lundi neuf heures par mardi huit heures trente en personne.'),
        },
      ),
      hear(
        'Allô, ici le centre de la petite enfance des Laurentides. Une place se libère pour votre fils en septembre. Toutefois, la cuisine étant complète cet été, il faudra fournir sa boîte à lunch froide deux semaines avant le service chaud d’octobre.',
        b('What temporary constraint applies to the child’s September start at the CPE?', 'Quelle contrainte temporaire s’applique à l’entrée de l’enfant au CPE en septembre ?'),
        [
          b('Parents must pack a cold lunchbox for the first two weeks until the kitchen takes over in October', 'Les parents doivent fournir un dîner froid les deux premières semaines jusqu’à la prise en charge en octobre'),
          b('The daycare spot is delayed until October because the kitchen is closed all autumn', 'La place en garderie est reportée en octobre car la cuisine ferme tout l’automne'),
          b('Hot meals are included automatically starting the very first day of September', 'Les repas chauds sont inclus automatiquement dès le premier jour de septembre'),
          b('Parents must bring warm cooked meals every morning for the entire school year', 'Les parents doivent préparer un repas chaud chaque matin pendant toute l’année'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Notice the two-step timeline: spot opens in September, parents bring a cold lunchbox (« boîte à lunch froide ») for the first two weeks, kitchen takes over in October.', 'Distinction temporelle clé : place dès septembre, mais boîte à lunch froide les deux premières semaines avant octobre.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('A temporary waiting period after arrival before provincial public health coverage starts.', 'Une période d’attente initiale avant l’activation de la couverture publique d’assurance maladie.'),
          b('A permanent refusal of health coverage for temporary foreign workers.', 'Un refus définitif de carte d’assurance maladie pour les travailleurs étrangers.'),
          b('An annual medical surcharge paid to private pharmacies in Québec.', 'Une cotisation médicale annuelle versée aux pharmacies privées du Québec.'),
          b('A mandatory dental examination required before renting an apartment.', 'Un examen dentaire obligatoire avant de signer un bail résidentiel.'),
        ],
        {
          fr: 'Dans les démarches auprès de la Régie de l’assurance maladie du Québec (RAMQ), que désigne « le délai de carence » ?',
          explain: b('« Délai de carence » refers to the waiting period (commonly up to 3 months unless exempt by bilateral agreement) before RAMQ benefits begin.', 'Le délai de carence est la période d’attente légale avant le début de la prise en charge par la RAMQ.'),
        },
      ),
      sort(
        b('Sort each sentence: Natural Standard Québec Usage vs Informal Slang to Avoid in EO-A / EE.', 'Classez : Français québécois standard accepté au TEFAQ ou Registre trop familier à éviter.'),
        [b('Standard Québec French (TEFAQ OK)', 'Français standard accepté'), b('Too informal / slang to avoid', 'Trop familier à éviter')],
        [
          ['Je vous transmets mon curriculum vitae par courriel dès cette fin de semaine.', 0],
          ['Mon char est pogné dans la neige devant le dépanneur, c’est vraiment poche.', 1],
          ['L’entreprise propose un horaire en mode hybride et une assurance collective.', 0],
          ['J’ai parlé au boss pis y m’a dit que c’était ben correct pour lundi.', 1],
          ['Nous souhaitons inscrire notre fille au centre de la petite enfance du quartier.', 0],
          ['Ça me tente pas vraiment de magasiner ça aujourd’hui, c’est trop compliqué.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Durant le ___ de carence précédant l’activation de votre carte de la ___, une assurance privée demeure indispensable ; dès l’embauche, l’employeur vous inscrit toutefois à l’assurance ___ .',
        [['délai'], ['RAMQ'], ['collective']],
        {
          choices: [
            ['délai', 'courriel', 'congé'],
            ['RAMQ', 'STM', 'fin de semaine'],
            ['collective', 'locative', 'municipale'],
          ],
          explain: b('« Délai de carence » (waiting period), « RAMQ » (health board), and « assurance collective » (employer group coverage).', 'Délai de carence, carte de la RAMQ et assurance collective offerte par l’employeur.'),
        },
      ),
      ord(
        P.order,
        'Les deux jours de télétravail sont-ils autorisés dès la fin de la période d’essai ?',
        {
          tr: b('Are the two days of remote work allowed as soon as the probation period ends?', 'Les deux jours de télétravail sont-ils autorisés dès la fin de la période d’essai ?'),
          extra: ['est-ce'],
          explain: b('Complex plural inversion: « Les deux jours de télétravail sont-ils autorisés… ? » without « est-ce ».', 'Inversion complexe correcte au pluriel : « Les deux jours… sont-ils autorisés… ? ».'),
        },
      ),
      conj(
        'inscrire',
        b('Present tense (registering at a CPE, clinic, or borough program)', 'Présent (inscrire un enfant ou s’inscrire à un service)'),
        [
          ['j’', 'inscris'],
          ['tu', 'inscris'],
          ['il / elle', 'inscrit'],
          ['nous', 'inscrivons'],
          ['vous', 'inscrivez'],
          ['ils / elles', 'inscrivent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem adds -v- in plural forms: j’inscris / il inscrit, but nous inscrivons / vous inscrivez / ils inscrivent.', 'Le radical prend un -v- au pluriel : j’inscris, il inscrit, nous inscrivons, ils inscrivent.'),
        },
      ),
    ],
    [
      b('Accept natural Québec vocabulary (courriel, CPE, fin de semaine, mode hybride) while avoiding heavy slang in EO-A and EE.', 'Utilisez le vocabulaire québécois standard sans tomber dans les anglicismes ni le registre trop familier.'),
      b('Listen past false starts in CO: triggers like « attendez, je rectifie » overwrite the prior time or place.', 'En CO, guettez les rectifications (« attendez, je rectifie ») qui annulent la première donnée.'),
      b('Check exact timelines on CPE meals, probation periods, and RAMQ waiting periods.', 'Repérez toujours les transitions temporelles (délai de carence, période d’essai, dates d’entrée).'),
    ],
    [
      ['le délai de carence', b('the waiting period before insurance starts', 'délai légal avant la prise en charge médicale')],
      ['l’assurance collective', b('employer group insurance plan', 'complémentaire santé proposée au travail')],
      ['en mode hybride', b('hybrid on-site/remote arrangement', 'alternance entre présentiel et télétravail')],
      ['un congé férié', b('a statutory public holiday', 'jour de fête légale non travaillé')],
      ['la période d’essai', b('probationary employment period', 'phase initiale d’évaluation dans un poste')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-06-l3-eo-section-a-quebec-call', 'tef26-tr-06-l3-appel-section-a-cpe-quebec'],
    b('Timed Sim: EO Section A Québec Phone Call', 'Simulation minutée : appel Section A au Québec'),
    b('Lead a realistic audio-only 5-minute TEFAQ Section A phone inquiry to a Montréal CPE without repeating printed facts.', 'Mener un appel téléphonique audio complet (type TEFAQ Section A) auprès d’un CPE à Montréal sans redire les faits déjà écrits.'),
    [
      b('Filter printed facts from missing childcare, fee, allergy, and waitlist questions in 40 seconds', 'Trier en 40 secondes les infos déjà écrites des vraies questions manquantes sur le CPE'),
      b('React naturally by ear to a Québec receptionist’s answers and probe follow-up conditions', 'Réagir à l’oreille aux réponses de la direction et rebondir par des questions précises'),
      b('Master polite Section A inversion and formal conditional openings in audio-only mode', 'Maîtriser l’inversion polie et le conditionnel de courtoisie en conditions audio réelles'),
    ],
    13,
    [
      exam(
        b('TEFAQ EO Section A: 5 Minutes, ~10 Layered Questions', 'TEFAQ EO Section A : 5 minutes, environ 10 questions variées'),
        b(
          'In **TEFAQ Section A**, the examiner plays the receptionist or advertiser and evaluates your **ability to obtain exact missing information** across ~10 questions in **5 minutes** using **polite vous**. **Never ask about facts already printed in the ad** (location, age bracket, or open Mon-Fri): probe **waiting list rules, subsidized daily fee, exact opening hours, food allergies, and summer holiday closures**!',
          'En **section A du TEFAQ**, l’examinateur incarne l’interlocuteur et évalue votre capacité à **obtenir les données manquantes** en ~10 questions durant **5 minutes** au **vouvoiement**. **Ne redemandez jamais ce qui figure déjà dans l’annonce** (quartier, tranche d’âge, lundi au vendredi) : vérifiez **liste d’attente, tarif subventionné, horaires exacts, allergies et fermetures estivales** !',
        ),
      ),
      doc(
        DOC_OFFRE_CPE_PLATEAU,
        b('Inspect the Plateau-Mont-Royal CPE ad. Which cluster contains ONLY missing questions worth asking by phone?', 'Examinez l’annonce du CPE du Plateau-Mont-Royal. Quelle série contient UNIQUEMENT des questions pertinentes manquantes ?'),
        [
          b('Exact daily subsidized fee, morning/evening opening hours, waiting list priority, and peanut-allergy protocol', 'Tarif journalier subventionné, heures exactes d’ouverture et fermeture, liste d’attente et protocole d’allergies'),
          b('Age range 18 months to 4 years, Plateau-Mont-Royal neighborhood, and whether meals are cooked on site', 'Tranche d’âge de 18 mois à 4 ans, quartier Plateau-Mont-Royal et cuisine maison sur place'),
          b('Whether the center opens Monday to Friday and employs qualified educators', 'Ouverture du lundi au vendredi et présence d’éducatrices qualifiées'),
          b('Whether parents should call management before Friday to learn more', 'S’il faut appeler la direction avant vendredi pour connaître les modalités'),
        ],
        {
          timer: 40,
          explain: b('Plateau-Mont-Royal, 18 months-4 years, qualified educators, home-cooked meals, and Mon-Fri are printed; exact hours, fee, waiting list, and allergy protocols are missing!', 'Le quartier, les âges, les repas maison et le lundi-vendredi sont écrits ; tarif, horaires, liste d’attente et allergies manquent.'),
        },
      ),
      hear(
        'Oui bonjour ! Effectivement, notre centre de la petite enfance accueille les enfants de sept heures quinze à dix-huit heures précises. Le tarif subventionné par le gouvernement du Québec est de neuf dollars trente-cinq par jour, repas et deux collations inclus.',
        b('What exact hours and daily rate did the CPE director confirm?', 'Quels horaires exacts et quel tarif journalier la direction vient-elle de confirmer ?'),
        [
          b('7:15 a.m. to 6:00 p.m., at $9.35 per day with meals and two snacks included', 'De 7 h 15 à 18 h, à 9,35 $ par jour avec repas et deux collations inclus'),
          b('7:30 a.m. to 5:30 p.m., at $19.35 per day excluding afternoon snacks', 'De 7 h 30 à 17 h 30, à 19,35 $ par jour hors collations'),
          b('7:15 a.m. to 6:00 p.m., with extra charges for lunch and morning snacks', 'De 7 h 15 à 18 h, avec supplément pour le repas du midi'),
          b('8:00 a.m. to 6:00 p.m., free of charge for residents of Montréal', 'De 8 h à 18 h, entièrement gratuit pour les résidents de Montréal'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Catch « sept heures quinze à dix-huit heures » and « neuf dollars trente-cinq par jour, repas et deux collations inclus ».', 'Retenez « sept heures quinze à dix-huit heures » et « neuf dollars trente-cinq par jour, repas et collations inclus ».'),
        },
      ),
      dlg(
        b('EO Section A Audio Call: CPE Les Petits Érables (Montréal)', 'Appel audio EO Section A : CPE Les Petits Érables (Montréal)'),
        b('Listen closely to Director Madame Tremblay and choose the sharpest, non-repetitive formal B2 response at every turn.', 'Écoutez attentivement Madame Tremblay et choisissez la réplique formelle B2 la plus précise et non redondante.'),
        [['Vous', 'm'], ['Mme Tremblay (CPE)', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet des places disponibles au centre de la petite enfance. Auriez-vous quelques minutes pour répondre à mes questions ?', 'Bonjour ! Est-ce que vous êtes bien situés dans le Plateau-Mont-Royal pour les dix-huit mois à quatre ans ?', 'Salut Madame Tremblay, combien coûte la journée et est-ce que vos éducatrices sont qualifiées ?'], explain: b('Opens warmly using polite vous without asking printed location, age span, or staff qualification.', 'Ouverture polie au vouvoiement sans redemander lieu, tranche d’âge ni qualification déjà imprimés.') }],
          [1, 'Bonjour Monsieur ! Oui, avec grand plaisir. Quel âge a votre enfant et pour quel mois souhaitez-vous déposer votre dossier ?', 'Hello Sir! Yes, gladly. How old is your child and for which month would you like to submit your application?'],
          [0, { options: ['Mon fils a vingt-six mois et nous souhaitons une place dès septembre. Pourriez-vous d’abord m’indiquer vos heures d’ouverture exactes et s’il existe une liste d’attente prioritaire ?', 'Mon fils a deux ans, donc est-ce que vous ouvrez du lundi au vendredi comme écrit dans l’annonce ?', 'Est-ce que vous préparez la cuisine maison sur place pour mon petit garçon dès septembre ?'], explain: b('Answers age + September clearly, then probes missing exact hours and priority waitlist criteria.', 'Répond précisément sur l’âge et septembre puis interroge sur horaires exacts et liste d’attente.') }],
          [1, 'Nous sommes ouverts de sept heures quinze à dix-huit heures, au tarif subventionné de neuf dollars trente-cinq par jour. Nous priorisons les frères et sœurs déjà inscrits ainsi que les résidents de l’arrondissement.', 'We are open from seven fifteen a.m. to six p.m., at the subsidized rate of nine dollars thirty-five per day. We prioritize siblings already enrolled as well as borough residents.'],
          [0, { options: ['Merci pour cette précision ! Comme mon garçon est allergique aux arachides, comment adaptez-vous les collations, et le centre reste-t-il ouvert tout l’été ?', 'Neuf dollars trente-cinq par jour, c’est vraiment pas cher, donc je prends la place tout de suite.', 'Est-ce que les résidents du Plateau ont la priorité par rapport aux autres quartiers ?'], explain: b('Checks severe peanut allergy adaptation + summer holiday closure rules rather than repeating borough priority.', 'Vérifie la gestion des allergies et les fermetures estivales au lieu de répéter une info déjà donnée.') }],
          [1, 'Notre cuisine bannit totalement les noix et arachides avec protocole d’urgence individuel. Nous fermons seulement deux semaines en fin juillet, et les inscriptions officielles se confirment via le guichet unique en ligne.', 'Our kitchen completely bans nuts and peanuts with an individualized emergency plan. We close only two weeks in late July, and official registrations are confirmed via the online single portal.'],
          [0, { options: ['Parfait, tout est extrêmement clair ! Pouvez-vous enfin m’indiquer la date limite pour confirmer notre dossier par courriel avant vendredi ?', 'D’accord, merci pour les deux semaines de juillet, salut et passez une belle fin de semaine !', 'Quel est le tarif exact par jour pour un enfant allergique aux arachides ?'], explain: b('Confirms missing final registration deadline cleanly before signing off.', 'Vérifie la dernière info utile (date limite de confirmation) avant de conclure.') }],
        ],
        true,
      ),
      mc(
        P.best,
        [
          b('Quelles pièces justificatives faut-il déposer au guichet unique pour valider la priorité d’arrondissement ?', 'Quelles pièces justificatives faut-il déposer au guichet unique pour valider la priorité d’arrondissement ?'),
          b('Est-ce que votre garderie accueille les enfants entre dix-huit mois et quatre ans ?', 'Est-ce que votre garderie accueille les enfants entre dix-huit mois et quatre ans ?'),
          b('Où se trouve exactement le Plateau-Mont-Royal par rapport à Montréal ?', 'Où se trouve exactement le Plateau-Mont-Royal par rapport à Montréal ?'),
          b('Est-ce qu’il faut appeler par téléphone avant vendredi comme l’indique le texte ?', 'Est-ce qu’il faut appeler par téléphone avant vendredi comme l’indique le texte ?'),
        ],
        {
          fr: 'Après avoir appris la priorité de quartier, quelle question de rebond démontre une vraie écoute active B2 ?',
          explain: b('Probing required proof of borough residence directly builds on what the receptionist just revealed!', 'Demander les justificatifs de domicile rebondit directement sur la règle de priorité que vient de mentionner l’interlocutrice.'),
        },
      ),
      dict(
        'Le bail du Tribunal administratif du logement protège le droit au maintien dans les lieux.',
        {
          voice: 'm',
          hint: b('Watch capital letters for « Tribunal administratif du logement » and silent s in « lieux ».', 'Attention aux majuscules de l’institution et au -x final de « lieux ».'),
        },
      ),
      gap(
        P.completeText,
        'Vos tarifs ___ -ils les deux collations quotidiennes ? En cas de retard exceptionnel le soir, ___ frais supplémentaires ___ appliqués ?',
        [['comprennent'], ['quels'], ['sont']],
        {
          choices: [
            ['comprennent', 'comprend', 'comprenaient'],
            ['quels', 'quelles', 'quel'],
            ['sont', 'est', 'ont'],
          ],
          explain: b('Plural subject « Vos tarifs » -> « comprennent-ils »; masculine plural « frais » -> « quels frais… sont appliqués ? ».', 'Sujet pluriel (« comprennent-ils ») et masculin pluriel (« quels frais… sont appliqués »).'),
        },
      ),
      ord(
        P.order,
        'Combien de semaines le centre ferme-t-il pendant les vacances d’été ?',
        {
          tr: b('How many weeks does the center close during the summer holidays?', 'Combien de semaines le centre ferme-t-il pendant les vacances d’été ?'),
          extra: ['est-ce'],
          explain: b('« Combien de semaines » + inverted « le centre ferme-t-il » (keeping noun subject + -t-il!).', 'Inversion complexe correcte : « le centre ferme-t-il ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['le guichet unique', b('centralized single registration portal', 'plateforme officielle centralisant toutes les demandes')],
          ['la liste d’attente', b('enrollment waitlist', 'file d’attente classée selon la priorité des dossiers')],
          ['bannir les fruits à coque', b('to ban tree nuts and peanuts completely', 'interdire strictement noix, amandes et arachides')],
          ['une collation', b('a morning or afternoon snack', 'petit goûter servi entre les repas principaux')],
        ],
      ),
      say(
        'Je vous remercie chaleureusement pour toutes ces précisions et je dépose notre demande sur le portail dès ce soir, bonne fin de journée Madame !',
        b('Thank you warmly for all these details and I will submit our application on the portal this evening, have a great rest of the day Madam!', 'Je vous remercie chaleureusement pour toutes ces précisions et je dépose notre demande sur le portail dès ce soir, bonne fin de journée Madame !'),
        { tip: b('Deliver the sign-off with natural phone warmth and steady pitch through « bonne fin de journée Madame ! ».', 'Concluez d’une voix posée et chaleureuse jusqu’à « bonne fin de journée Madame ! ». ') },
      ),
    ],
    [
      b('Spend 20 seconds crossing out printed ad details before dialing so every EO-A question unlocks new information.', 'Repérez en 20 secondes ce qui figure déjà dans l’annonce pour ne poser que des questions utiles.'),
      b('Listen to the examiner’s reply and follow up immediately on new conditions (proof of address, portal deadlines, allergies).', 'Rebondissez sur ce que dit l’examinateur (justificatifs, portail, allergies) au lieu de lire une liste figée.'),
      b('Close with gratitude and one concrete action step (« je dépose notre demande dès ce soir »).', 'Terminez par un remerciement poli et une action concrète annoncée.'),
    ],
    [
      ['le guichet unique', b('single centralized registration portal', 'portail officiel unique pour les demandes de places')],
      ['subventionné', b('government-subsidized', 'financé en partie par l’État pour réduire le coût')],
      ['une pièce justificative', b('supporting official document', 'document prouvant identité, adresse ou statut')],
      ['le maintien dans les lieux', b('right to remain in one’s rented home', 'droit légal du locataire de renouveler son bail')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-06-l4-section-b-persuasion-and-ee-support', 'tef26-tr-06-l4-persuasion-section-b-et-ecrit'],
    b('Workshop: EO Section B Persuasion & Optional CE/EE', 'Atelier : persuasion Section B et appui CE/EE'),
    b('Persuade a hesitant Québec friend in tu using balanced compromises, then reinforce optional Reading and Section A Writing.', 'Convaincre un ami québécois hésitant en tutoiement par des compromis réalistes, puis consolider CE et EE Section A.'),
    [
      b('Apply Acknowledge -> Reframe -> Resolve on a Québec winter outdoor/car-sharing offer using natural tu', 'Appliquer Reconnaître -> Recadrer -> Résoudre en tutoiement sur un club plein air au Québec'),
      b('Verify residential lease rules (TAL 1-month reply window) under reading timing', 'Maîtriser le repérage CE sur un avis officiel du Tribunal administratif du logement'),
      b('Write an 85-130 word Montréal metro solidarity continuation with past backshift and crisp closing', 'Rédiger une suite de fait divers à Montréal (85-130 mots) avec concordance et chute nette'),
    ],
    13,
    [
      tip(
        b('EO Section B in Québec: Warm Tu + Concrete Weekend Logistics', 'EO Section B : chaleur du tutoiement et solutions réalistes'),
        b(
          'In **Section B (10 minutes)**, switch cleanly to **tu** because the examiner plays your close friend. Acknowledge real obstacles (**tired after the workweek**, **winter cold**, **$95 upfront**), reframe via **trial passes or included gear**, and lock in a **low-risk first Saturday together**.',
          'En **section B (10 minutes)**, passez aussitôt au **tutoiement** avec votre ami(e). Validez ses freins réels (**fatigue de la semaine**, **froid hivernal**, **prix initial**), recadrez grâce à **l’essai sans engagement ou au prêt d’équipement**, puis proposez une **première sortie samedi sans risque**.',
        ),
      ),
      doc(
        DOC_COVOIT_QUEBEC,
        b('Look at this Laurentians winter outdoor club offer. Which two features best neutralize a friend’s fear of wasting $95 and lacking winter gear?', 'Dans cette offre de club plein air, quels deux atouts répondent le mieux à la peur de gaspiller 95 $ et de manquer d’équipement ?'),
        [
          b('The $15 two-outing trial with no commitment plus free equipment loan for new members', 'La formule d’essai à 15 $ pour deux sorties sans engagement et le prêt gratuit d’équipement'),
          b('The seasonal 10-weekend commitment and the mandatory 8:00 a.m. chartered bus departure', 'L’abonnement de dix fins de semaine et le départ obligatoire à 8 h précises'),
          b('The central downtown pickup point and ten separate weekends in summer', 'Le point de départ au centre-ville et les dix week-ends d’été'),
          b('The requirement to purchase brand-new snowshoes before Saturday morning', 'L’obligation d’acheter des raquettes neuves avant samedi matin'),
        ],
        {
          timer: 35,
          explain: b('Free gear loan solves equipment costs, and the 15 $ two-outing trial removes the 95 $ commitment risk!', 'Le prêt gratuit règle l’équipement et l’essai à 15 $ écarte le risque d’un abonnement annuel trop coûteux.'),
        },
      ),
      dlg(
        b('EO Section B Persuasion: Convincing Mathieu (tu)', 'Persuasion EO Section B : convaincre Mathieu (tutoiement)'),
        b('Persuade your friend Mathieu who prefers staying indoors all weekend and dreads buying expensive gear or losing sleep.', 'Convainquez votre ami Mathieu, fatigué par sa semaine et réticent à acheter du matériel ou payer quatre-vingt-quinze dollars.'),
        [['Mathieu (Ami)', 'm'], ['Vous', 'f']],
        [
          [0, 'Écoute, sortir samedi matin en plein hiver après quarante heures de bureau ? Je n’ai même pas de raquettes et quatre-vingt-quinze dollars me semblent trop chers.', 'Listen, going out Saturday morning in mid-winter after forty hours at the office? I do not even own snowshoes and ninety-five dollars seems too expensive.'],
          [1, { options: ['Je comprends tellement que tu veuilles souffler après ta semaine ! Justement, on n’est pas obligés de prendre l’abonnement à quatre-vingt-quinze dollars : on peut tester deux sorties pour quinze dollars, et ils prêtent tout le matériel gratuitement aux nouveaux membres.', 'Tu as vraiment tort de rester enfermé sur ton divan, le sport coûte quatre-vingt-quinze dollars partout et il faut payer si tu veux sortir.', 'Monsieur, vous devriez absolument vous inscrire pour dix fins de semaine dès ce soir par courriel.'], explain: b('Acknowledges his work exhaustion warmly in tu, neutralizes the $95 risk with the $15 trial, and highlights free gear loan.', 'Valide sa fatigue avec empathie en tutoiement, propose l’essai à quinze dollars et rappelle le prêt d’équipement gratuit.') }],
          [0, 'Mouais, se lever pour un autobus à huit heures du matin le samedi reste quand même pénible quand on manque de sommeil.', 'Yeah, getting up for an eight a.m. bus on Saturday still feels tough when you are short on sleep.'],
          [1, { options: ['C’est vrai que huit heures pique un peu, mais l’autobus nous dépose direct sans conduire sur la glace, et on est rentrés à seize heures pour profiter d’une soirée tranquille. On essaie juste ce samedi ensemble ?', 'Non, huit heures du matin est une excellente heure pour tout le monde, arrête de te plaindre.', 'D’accord, dans ce cas reste chez toi tout l’hiver pendant que je pars tout seul en autobus.'], explain: b('Validates the early alarm, reframes chartered bus = zero winter-driving stress + free evening, and proposes a reversible one-Saturday trial!', 'Reconnaît l’heure matinale, valorise le trajet sans conduite hivernale et propose un seul samedi test.') }],
        ],
        false,
      ),
      doc(
        DOC_TAL_AVIS_LOYER,
        b('Optional CE Support: According to this TAL notice, what happens if a Québec tenant receives a rent-increase notice and sends NO written reply within one month?', 'Appui CE : selon cet avis du TAL, que se passe-t-il si un locataire ne répond pas par écrit dans le délai d’un mois ?'),
        [
          b('The proposed lease change is automatically accepted.', 'La modification proposée du bail est considérée comme automatiquement acceptée.'),
          b('The lease is automatically canceled and the tenant must leave at expiry.', 'Le bail est résilié d’office et le locataire doit quitter le logement à l’échéance.'),
          b('The landlord must resend a second notice three months later.', 'Le propriétaire doit renvoyer un deuxième avis trois mois plus tard.'),
          b('The tenant receives an automatic extra two-month grace period.', 'Le locataire obtient automatiquement un délai supplémentaire de deux mois.'),
        ],
        {
          timer: 40,
          explain: b('Read the final sentence carefully: « L’absence de réponse écrite dans ce délai vaut acceptation automatique. »', 'La dernière phrase précise que le silence pendant un mois vaut acceptation automatique de la hausse.'),
        },
      ),
      sort(
        b('Classify these Section B replies: Effective B2 Tu Persuasion vs Register / Tone Mistake.', 'Classez ces répliques de Section B : Persuasion B2 réussie en tutoiement ou Erreur de ton / registre.'),
        [b('Effective B2 persuasion', 'Persuasion B2 efficace'), b('Register / tone mistake', 'Erreur de ton / registre')],
        [
          ['Je comprends ta réserve sur le budget, c’est pourquoi la formule d’essai à 15 $ évite tout risque.', 0],
          ['Monsieur, je vous prie de bien vouloir accepter mon invitation pour samedi prochain.', 1],
          ['Tu dis toujours non à toutes mes idées, tu manques vraiment de volonté cet hiver.', 1],
          ['Au lieu de t’engager pour toute la saison, essayons une seule sortie et on avisera ensuite.', 0],
        ],
      ),
      gap(
        P.completeText,
        '___ tu sois fatigué vendredi soir, une courte sortie en pleine nature te permettra de décrocher, ___ condition ___ nous rentrions tôt samedi après-midi.',
        [['Bien que'], ['à'], ['que']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Malgré'],
            ['à', 'en', 'pour'],
            ['que', 'de', 'si'],
          ],
          explain: b('« Bien que » triggers subjunctive « sois »; « à condition que » also takes subjunctive « rentrions ».', '« Bien que » + subjonctif (« sois ») et « à condition que » + subjonctif (« rentrions »).'),
        },
      ),
      ord(
        P.order,
        'On essaie une première sortie samedi sans engagement et tu décides ensuite ?',
        {
          tr: b('Shall we try a first outing Saturday with no commitment and you decide afterward?', 'On essaie une première sortie samedi sans engagement et tu décides ensuite ?'),
          extra: ['jamais'],
          explain: b('Natural spoken tu question closing on a concrete reversible trial.', 'Proposition directe et réversible idéale pour conclure la Section B.'),
        },
      ),
      doc(
        DOC_LEAD_METRO_MONTREAL,
        b('Optional EE Section A Prep: Which sentence best bridges this Berri-UQAM metro story using past indirect speech and rising momentum?', 'Appui EE Section A : quelle phrase poursuit le mieux ce fait divers au métro Berri-UQAM ?'),
        [
          b('Un employé a précisé au haut-parleur qu’un incident technique avait bloqué les aiguillages et que le trafic reprendrait dans trente minutes.', 'Un employé a précisé au haut-parleur qu’un incident technique avait bloqué les aiguillages et que le trafic reprendrait dans trente minutes.'),
          b('Tout le monde a chanté jusqu’à minuit puis est rentré dormir sur le quai de la station.', 'Tout le monde a chanté jusqu’à minuit puis est rentré dormir sur le quai de la station.'),
          b('Un employé dit que « les trains sont cassés aujourd’hui mais tout ira mieux demain ».', 'Un employé dit que « les trains sont cassés aujourd’hui mais tout ira mieux demain ».'),
          b('Cette histoire prouve que les transports en commun sont toujours très agréables en hiver.', 'Cette histoire prouve que les transports en commun sont toujours très agréables en hiver.'),
        ],
        {
          timer: 40,
          explain: b('Clean backshift (avait bloqué, reprendrait) maintains factual journalism before highlighting the improvised choir.', 'Concordance des temps exacte (avait bloqué, reprendrait) et ton journalistique crédible.'),
        },
      ),
      write(
        b('Optional EE Support (Sec A): Continue the Montréal Metro Choir Story (85-130 words)', 'Appui EE (Section A) : poursuivre le fait divers du métro à Montréal (85-130 mots)'),
        b('Continue the Montréal metro lead in 85-130 words: during a 40-minute signaling outage at Berri-UQAM station in rush hour, commuters launch an improvised choir. Include one backshifted announcement, one brief direct quote, and a crisp closing.', 'Poursuivez l’article de presse en 85 à 130 mots : pendant une panne de quarante minutes à Berri-UQAM à l’heure de pointe, des usagers improvisent une chorale. Intégrez un discours rapporté concordant, une courte citation et une chute nette.'),
        85,
        130,
        [
          b('Stays consistent with Berri-UQAM, orange line, 40-minute outage, and rush-hour crowd', 'Fidèle à Berri-UQAM, à la ligne orange, aux quarante minutes et à l’heure de pointe'),
          b('1 backshifted indirect line + 1 punctuated direct quote', '1 phrase au discours rapporté concordant + 1 citation directe bien ponctuée'),
          b('85-130 words and a lively concrete press ending', 'Entre 85 et 130 mots avec une chute concrète et vivante'),
        ],
        'En quelques minutes, la mauvaise humeur initiale s’est transformée en sourire collectif sur le quai bondé. Un employé de la société de transport a expliqué au haut-parleur qu’un incident électrique avait bloqué les aiguillages et que la reprise prendrait encore trente minutes. Loin de perdre patience, une étudiante en musique a proposé un refrain connu que cinquante voyageurs ont aussitôt repris ensemble. « Cette parenthèse chaleureuse a effacé toute la fatigue d’une journée chargée », a confié un chauffeur présent sur place. Dès la réouverture des portes, la rame est repartie sous de chaleureux applaudissements généralisés dans une ambiance devenue joyeuse.',
        {
          phrases: ['a expliqué au haut-parleur qu’un', 'avait bloqué', 'a confié un chauffeur', 'Dès la réouverture'],
          modelNote: b('100 words: crisp past tense control, clean indirect speech, warm Montréal commuter quote, and lively departure closing.', '100 mots : concordance parfaite au passé, citation sobre et chute dynamique au redémarrage de la rame.'),
        },
      ),
      say(
        'Écoute, on tente juste cette première sortie samedi matin et si ça ne te plaît pas, on annule sans aucun frais.',
        b('Listen, let us just try this first outing Saturday morning and if you do not like it, we cancel with zero penalty.', 'Écoute, on tente juste cette première sortie samedi matin et si ça ne te plaît pas, on annule sans aucun frais.'),
        { tip: b('Keep the tone relaxed and friendly, emphasizing « sans aucun frais ».', 'Gardez un ton détendu et amical en appuyant légèrement sur « sans aucun frais ». ') },
      ),
    ],
    [
      b('In EO Section B, switch immediately to tu and acknowledge fatigue or budget concerns before offering a reversible trial.', 'En Section B, passez au tutoiement et reconnaissez fatigue ou budget avant de proposer un essai réversible.'),
      b('Read Québec legal/housing texts carefully for silent-acceptance traps (1-month TAL reply rule).', 'Repérez dans les avis locatifs les délais stricts où l’absence de réponse vaut acceptation.'),
      b('If taking EE too, practice hitting 95-115 words cleanly in Section A with past backshift and one short quote.', 'Si vous passez aussi l’EE, visez 95 à 115 mots nets en Section A avec discours rapporté et citation brève.'),
    ],
    [
      ['décrocher', b('to unwind / switch off from work stress', 'couper avec la fatigue et les soucis professionnels')],
      ['sans engagement', b('with no ongoing obligation', 'sans contrat durable ni pénalité d’annulation')],
      ['valoir acceptation', b('to count legally as acceptance', 'être considéré légalement comme un accord')],
      ['un aiguillage', b('a railway track switch / point', 'dispositif orientant les rames d’une voie à une autre')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-06-l5-graded-tefaq-assignment', 'tef26-tr-06-l5-devoir-note-tefaq-quebec'],
    b('Graded TEF Assignment: TEFAQ Québec Capstone (B2)', 'Devoir noté type TEF : évaluation complète TEFAQ (B2)'),
    b('Pass a graded TEFAQ B2 checkpoint covering single-play Québec CO, TAL reading, workplace/EO grammar, and an audio-only municipal phone call.', 'Réussir l’évaluation notée TEFAQ B2 : écoute unique québécoise, lecture TAL, grammaire d’action et appel audio complet.'),
    [
      b('Decode two timed single-play Québec audio messages involving RAMQ coverage and flextime policies', 'Décoder dès la première écoute deux messages québécois sur la RAMQ et les horaires flexibles'),
      b('Identify formal Section A questions, Section B compromises, and TAL lease deadlines under timed pressure', 'Valider questions formelles Section A, compromis Section B et règles du TAL sous chrono'),
      b('Lead a multi-turn audio-only call on a Montréal neighborhood sports & library registration card', 'Mener un appel téléphonique audio complet sur la carte loisirs et bibliothèque d’arrondissement'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEFAQ 2026 Québec Sprint (B2)', 'Devoir noté type TEF : Sprint TEFAQ Québec 2026 (B2)'),
        b(
          '**Exam Conditions**: Answer all timed CO, CE, and EO diagnostics without leaving a blank (**zero penalty on MCQs**), complete the grammar, order, conjugation, and dictation checks, and finish with the **audio-only EO Section A call** to a Montréal municipal leisure desk.',
          '**Conditions d’examen** : complétez les questions chronométrées CO, CE et EO sans jamais laisser de vide (**zéro point négatif**), validez grammaire, syntaxe, conjugaison et dictée, puis menez l’**appel téléphonique audio Section A** auprès d’un arrondissement montréalais.',
        ),
      ),
      hear(
        'Bonjour Monsieur Gagnon, ici le bureau d’accueil des nouveaux arrivants à Sherbrooke. Pour votre carte d’assurance maladie du Québec, le délai de carence est de trois mois après votre arrivée, sauf si vous venez d’un pays ayant signé une entente de sécurité sociale, auquel cas la couverture débute dès le premier jour.',
        b('Under what condition does public RAMQ coverage start on day one in Sherbrooke?', 'À quelle condition la couverture RAMQ débute-t-elle dès le premier jour à Sherbrooke ?'),
        [
          b('When the newcomer arrives from a country with a signed social-security agreement', 'Lorsque le nouvel arrivant vient d’un pays ayant signé une entente de sécurité sociale'),
          b('Automatically for every permanent resident regardless of origin', 'Automatiquement pour tous les nouveaux arrivants sans aucune exception'),
          b('Only after working three full months in a Montréal hospital', 'Uniquement après avoir travaillé trois mois complets dans un hôpital'),
          b('Never: every resident must wait at least six months before applying', 'Jamais : tout résident doit toujours attendre au moins six mois'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Catch the conditional pivot « sauf si vous venez d’un pays ayant signé une entente… auquel cas la couverture débute dès le premier jour ».', 'Repérez l’exception introduite par « sauf si… auquel cas la couverture débute dès le premier jour ».'),
        },
      ),
      hear(
        'Chers collègues, à compter de la semaine prochaine, le bureau ferme à seize heures trente le vendredi au lieu de dix-sept heures, afin de favoriser la conciliation travail-famille. En contrepartie, chacun complète trente minutes supplémentaires entre lundi et jeudi. Merci de mettre à jour votre signature de courriel.',
        b('What exact scheduling trade-off takes effect starting next week?', 'Quel ajustement d’horaire entre exactement en vigueur dès la semaine prochaine ?'),
        [
          b('Friday closes 30 minutes earlier at 4:30 p.m., balanced by 30 extra minutes across Monday to Thursday', 'Le vendredi ferme trente minutes plus tôt à 16 h 30, compensées par trente minutes de lundi à jeudi'),
          b('Weekly working hours drop permanently by two hours every Friday', 'La durée hebdomadaire baisse définitivement de deux heures chaque vendredi'),
          b('Employees must answer work emails throughout Saturday and Sunday mornings', 'Les employés doivent répondre aux courriels toute la fin de semaine'),
          b('The office stays open until 5:00 p.m. on Friday for family consultations', 'Le bureau reste ouvert jusqu’à 17 h le vendredi pour les familles'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('« En contrepartie » signals the exact offset: 30 minutes earlier on Friday (16 h 30), made up Monday-Thursday.', '« En contrepartie » indique la compensation exacte : 30 minutes plus tôt le vendredi, rattrapées du lundi au jeudi.'),
        },
      ),
      doc(
        DOC_TAL_AVIS_LOYER,
        b('Which statement accurately reflects the landlord’s obligation in this TAL lease notice?', 'Quelle affirmation respecte fidèlement l’obligation du propriétaire dans cet avis du TAL ?'),
        [
          b('For a twelve-month lease, the written change notice must be delivered three to six months before lease end.', 'Pour un bail de douze mois, l’avis écrit doit être remis entre trois et six mois avant la fin du bail.'),
          b('A landlord may raise the rent verbally one week before the lease expires.', 'Le propriétaire peut annoncer une hausse oralement une semaine avant la fin du bail.'),
          b('Tenants only have seven calendar days to refuse a proposed rent increase.', 'Les locataires ne disposent que de sept jours calendaires pour refuser une hausse.'),
          b('Refusing a rent increase automatically forces the tenant to move out the same month.', 'Refuser une hausse oblige automatiquement le locataire à quitter son logement le mois même.'),
        ],
        {
          timer: 45,
          explain: b('Paragraph 1 specifies 3 to 6 months before lease end for a 12-month lease; Paragraph 2 confirms the tenant may refuse while keeping the apartment.', 'Délai d’envoi : 3 à 6 mois avant l’échéance, et le locataire peut refuser tout en restant dans le logement.'),
        },
      ),
      mc(
        P.best,
        [
          b('Pourriez-vous me préciser si la réduction s’applique aussi aux conjoints domiciliés à la même adresse, et quelles pièces fournir lors de l’inscription ?', 'Pourriez-vous me préciser si la réduction s’applique aussi aux conjoints domiciliés à la même adresse, et quelles pièces fournir lors de l’inscription ?'),
          b('Est-ce que tu sais si ta carte de bibliothèque marche aussi pour mon chum gratuitement ?', 'Est-ce que tu sais si ta carte de bibliothèque marche aussi pour mon chum gratuitement ?'),
          b('Est-ce qu’il y a une bibliothèque dans l’arrondissement ou pas du tout ?', 'Est-ce qu’il y a une bibliothèque dans l’arrondissement ou pas du tout ?'),
          b('Dis-moi tout de suite combien ça coûte pis à quelle heure ça ouvre cette fin de semaine.', 'Dis-moi tout de suite combien ça coûte pis à quelle heure ça ouvre cette fin de semaine.'),
        ],
        {
          fr: 'En EO Section A, quelle question vérifie les conditions familiales et les justificatifs avec le meilleur niveau B2 ?',
          timer: 35,
          explain: b('Formal vous, clear lexical choice (« conjoints domiciliés à la même adresse », « pièces fournir »), zero slang.', 'Vouvoiement maîtrisé et vocabulaire administratif précis sans familiarité.'),
        },
      ),
      mc(
        P.best,
        [
          b('J’entends bien que ton horaire soit chargé cette semaine, ceci dit l’atelier dure à peine une heure samedi matin et l’accès est offert aux membres.', 'J’entends bien que ton horaire soit chargé cette semaine, ceci dit l’atelier dure à peine une heure samedi matin et l’accès est offert aux membres.'),
          b('Arrête de trouver des excuses bidon, tout le monde a du travail et vient quand même samedi.', 'Arrête de trouver des excuses bidon, tout le monde a du travail et vient quand même samedi.'),
          b('Je suis tout à fait d’accord pour que nous restions tous les deux dormir toute la fin de semaine.', 'Je suis tout à fait d’accord pour que nous restions tous les deux dormir toute la fin de semaine.'),
          b('Monsieur, votre emploi du temps ne doit pas empêcher votre présence samedi prochain.', 'Monsieur, votre emploi du temps ne doit pas empêcher votre présence samedi prochain.'),
        ],
        {
          fr: 'En EO Section B, quelle réponse recadre le manque de temps d’un ami avec empathie et précision B2 ?',
          timer: 35,
          explain: b('Subjunctive concession (« J’entends bien que… soit chargé ») + concrete 1-hour duration + zero-fee access in warm tu.', 'Concession au subjonctif suivie de la durée brève et de la gratuité en tutoiement naturel.'),
        },
      ),
      gap(
        P.completeText,
        'Bien que le ___ d’attente paraisse long à première vue, notre ___ de quartier offre un accueil provisoire dès lundi, à condition que vous ___ votre dossier avant midi.',
        [['délai'], ['arrondissement'], ['transmettiez']],
        {
          choices: [
            ['délai', 'courriel', 'bail'],
            ['arrondissement', 'déneigement', 'trottoir'],
            ['transmettiez', 'transmettez', 'transmettent'],
          ],
          explain: b('« Délai d’attente », « arrondissement de quartier », and subjunctive « à condition que vous transmettiez ».', '« Délai d’attente », « arrondissement » et subjonctif « que vous transmettiez ».'),
        },
      ),
      ord(
        P.order,
        'Quelles pièces justificatives faut-il présenter pour renouveler la carte d’assurance maladie ?',
        {
          tr: b('Which supporting documents must be presented to renew the health insurance card?', 'Quelles pièces justificatives faut-il présenter pour renouveler la carte d’assurance maladie ?'),
          extra: ['est-ce'],
          explain: b('« Quelles pièces justificatives » (fem. pl.) + impersonal inversion « faut-il présenter ».', 'Accord féminin pluriel « Quelles pièces justificatives » + « faut-il présenter ».'),
        },
      ),
      conj(
        'rejoindre',
        b('Present tense (joining a team, family member, or neighborhood association)', 'Présent (rejoindre une équipe ou une association)'),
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
          explain: b('Verbs in -oindre swap -n- for -gn- in plural: je rejoins / il rejoint, nous rejoignons / ils rejoignent.', 'Les verbes en -oindre prennent -gn- au pluriel : je rejoins, il rejoint, nous rejoignons, ils rejoignent.'),
        },
      ),
      dict(
        'Merci de confirmer votre présence par courriel avant la fin de semaine prochaine.',
        {
          voice: 'f',
          hint: b('Notice « présence » (accent aigu then grave? No: « présence » = é then è? No: é then e -> présence!) and « courriel ».', 'Vérifiez les accents de « présence » et l’orthographe de « courriel ».'),
        },
      ),
      dlg(
        b('Capstone EO Section A Audio Call: Carte Accès Montréal (Arrondissement)', 'Appel audio final EO Section A : Carte Accès Montréal'),
        b('Lead a 4-turn audio-only municipal inquiry with agent Camille covering eligibility, fees, borrowing limits, and weekend desk hours.', 'Menez l’appel téléphonique audio complet avec l’agente Camille : admissibilité, tarifs, emprunts et horaires de fin de semaine.'),
        [['Vous', 'm'], ['Camille (Arrondissement)', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je viens d’emménager dans l’arrondissement et j’aimerais obtenir des renseignements sur la carte Accès loisirs. Auriez-vous cinq minutes ?', 'Salut Camille, donne-moi ma carte de bibliothèque tout de suite s’il te plaît parce que j’habite ici.', 'Bonjour ! Est-ce que Montréal est une grande ville avec beaucoup de piscines et de patinoires ?'], explain: b('Polite introduction, clear reason for call, respectful request for availability.', 'Ouverture polie, motif clair et demande de disponibilité au vouvoiement.') }],
          [1, 'Bonjour Monsieur ! Bienvenue dans le quartier, j’ai cinq minutes pour vous répondre. Souhaitez-vous une carte individuelle ou pour toute votre famille ?', 'Hello Sir! Welcome to the neighborhood, I have five minutes to answer you. Do you want an individual card or one for your whole family?'],
          [0, { options: ['Nous sommes deux adultes et un enfant. Pourriez-vous m’indiquer le tarif annuel, les documents exigés pour prouver notre adresse et si la carte inclut la piscine le samedi ?', 'Nous sommes trois personnes, donc est-ce que la carte s’appelle bien la carte Accès loisirs ?', 'Combien coûte exactement le billet d’autobus pour aller au comptoir d’accueil de votre arrondissement aujourd’hui ?'], explain: b('Answers family size directly and layers three missing practical questions cleanly.', 'Précise la composition familiale puis pose trois vraies questions sur tarif, justificatifs et accès piscine.') }],
          [1, 'La carte coûte dix dollars par adulte et reste gratuite pour les enfants sur présentation du bail ou d’une facture récente et d’une pièce avec photo. Elle donne accès gratuitement aux bains libres, aux patinoires et à la bibliothèque même la fin de semaine.', 'The card costs ten dollars per adult and is free for children upon showing a lease or recent bill and photo ID. It grants free access to open swims, skating rinks, and the library even on weekends.'],
          [0, { options: ['C’est très avantageux ! Pouvez-vous me préciser vos horaires d’ouverture cette fin de semaine pour passer récupérer nos cartes sur place ?', 'Dix dollars par adulte c’est trop cher, je préfère acheter une patinoire privée chez moi.', 'Est-ce que la carte donne accès aux patinoires et aux bibliothèques le samedi aussi ?'], explain: b('Avoids repeating swim/rink/library perks already just explained and asks specifically for weekend desk hours.', 'Évite de répéter les avantages déjà décrits et demande uniquement les horaires du comptoir en fin de semaine.') }],
          [1, 'Notre comptoir citoyen est ouvert samedi et dimanche de dix heures à seize heures sans rendez-vous, et l’émission de la carte prend moins de cinq minutes.', 'Our citizen desk is open Saturday and Sunday from ten a.m. to four p.m. without an appointment, and issuing the card takes under five minutes.'],
          [0, { options: ['Formidable, merci beaucoup pour votre accueil et vos explications très claires ! Nous passerons samedi matin avec notre bail, bonne journée Madame !', 'Okay dix heures à seize heures c’est noté, salut Camille et à plus tard !', 'Comment doit-on prouver exactement notre adresse résidentielle pour obtenir la carte gratuite de notre enfant ?'], explain: b('Warm confirmation referencing exact document (« avec notre bail ») and graceful farewell.', 'Confirmation chaleureuse rappelant le justificatif exact (« avec notre bail ») et politesse finale.') }],
        ],
        true,
      ),
      say(
        'Merci beaucoup pour votre accueil chaleureux, nous passerons à votre comptoir cette fin de semaine avec notre bail et une pièce d’identité.',
        b('Thank you very much for your warm welcome, we will stop by your desk this weekend with our lease and a piece of ID.', 'Merci beaucoup pour votre accueil chaleureux, nous passerons à votre comptoir cette fin de semaine avec notre bail et une pièce d’identité.'),
        { tip: b('Deliver smoothly as a polished closing statement at B2 confidence.', 'Prononcez cette phrase finale d’une voix assurée et souriante.') },
      ),
    ],
    [
      b('In Québec CO, listen for conditional exceptions (« sauf si… auquel cas ») and trade-offs (« en contrepartie »).', 'En CO québécoise, repérez les exceptions (« sauf si… auquel cas ») et contreparties (« en contrepartie »).'),
      b('Never repeat facts already stated by the examiner during EO-A phone turns.', 'En EO Section A, ne redemandez jamais une précision que l’interlocuteur vient de donner.'),
      b('Balance standard Québec vocabulary with crisp B2 French grammar across every paper.', 'Alliez vocabulaire québécois authentique et syntaxe B2 irréprochable dans chaque épreuve.'),
    ],
    [
      ['sauf si… auquel cas', b('except if… in which case', 'introduit une exception précise changeant la règle')],
      ['en contrepartie', b('in return / as a trade-off', 'compensation demandée face à un avantage')],
      ['domicilié à', b('officially residing at', 'habitant officiellement à une adresse donnée')],
      ['la conciliation travail-famille', b('work-life / work-family balance', 'équilibre entre emploi et obligations familiales')],
      ['sans rendez-vous', b('walk-in / without an appointment', 'accueil direct sans créneau réservé')],
    ],
  ),
];

export default lessons;

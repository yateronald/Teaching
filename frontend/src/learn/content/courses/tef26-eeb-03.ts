import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Workplace debates in 2026 centre on return-to-office mandates, the four-day workweek, right to disconnect, and generative AI. Designed for B2 candidates targeting NCLC 7-8, this course builds crisp French workplace lexis, trains balanced subjunctive concessions without self-contradiction, and guides two complete 205-260 word editorial letters.',
    'Les débats professionnels de 2026 portent sur le retour au bureau, la semaine de quatre jours, le droit à la déconnexion et l’intelligence artificielle générative. Conçu pour le niveau B2 (NCLC 7-8), ce cours enrichit le lexique du travail, entraîne à la concession au subjonctif sans contradiction et guide deux lettres complètes de 205 à 260 mots.',
  ),
  outcomes: [
    b('Argue precisely on hybrid work, 4-day schedules, and workplace AI using B2 French collocations', 'Argumenter avec précision sur le mode hybride, les quatre jours et l’IA grâce aux collocations B2'),
    b('Avoid self-defeating concessions while using Bien que + subjunctive and Il n’en demeure pas moins que', 'Maîtriser Bien que + subjonctif et Il n’en demeure pas moins que sans affaiblir sa thèse'),
    b('Rebut realistic objections about mentoring junior hires, productivity, and AI data leaks', 'Réfuter avec rigueur les objections sur l’intégration des recrues, la productivité et la confidentialité'),
    b('Write full 205-260 word B2 letters on return-to-office mandates and workplace AI rules', 'Rédiger deux lettres complètes de niveau B2 (205-260 mots) sur le télétravail et l’IA en entreprise'),
  ],
};

const PROMPT_RTO: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Organisation du travail', 'Courrier des lecteurs - Organisation du travail'),
  text: 'Extrait d’un article récent : « Le télétravail affaiblit l’esprit d’équipe et ralentit l’innovation. Les entreprises devraient donc exiger le retour de tous leurs employés de bureau cinq jours par semaine. »\nÉcrivez au journal pour défendre votre point de vue avec trois arguments et une réfutation (200 mots minimum).',
};

const PROMPT_AI_WORK: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Numérique et emploi', 'Courrier des lecteurs - Numérique et emploi'),
  text: 'Extrait d’un article récent : « L’usage de l’intelligence artificielle générative au bureau multiplie les erreurs factuelles et menace directement les emplois qualifiés. Les entreprises devraient donc bannir ces outils dès cette année. »\nÉcrivez au journal pour exprimer votre avis nuancé (200 mots minimum, trois arguments et une réfutation).',
};

const C = 'tef26-eeb-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-03-l1-workplace-stance-lexicon', 'tef26-eeb-03-l1-lexique-travail-2026'],
    b('B2 workplace lexis & thesis framing', 'Travail 2026 : lexique B2 et thèse nette'),
    b('Replace casual workplace phrases with B2 collocations and open a reader letter with authority.', 'Remplacer les tournures vagues sur le bureau par des collocations B2 et poser une thèse solide.'),
    [
      b('Upgrade B1 phrases ("travailler à la maison", "trop de stress") into B2 workplace collocations', 'Transformer le lexique B1 en collocations professionnelles B2 exactes'),
      b('Frame three distinct angles on hybrid work (concentration, well-being, regional talent)', 'Structurer trois angles complémentaires : productivité, équilibre de vie et recrutement'),
      b('Craft a sharp B2 opening hook without echoing prompt sentences verbatim', 'Rédiger une accroche B2 percutante sans recopier les phrases du sujet'),
    ],
    12,
    [
      exam(
        b('What distinguishes B2 (NCLC 7-8) from B1 in TEF Section B', 'Ce qui distingue le niveau B2 (NCLC 7-8) du niveau B1'),
        b(
          'At **B2**, examiners look beyond simple structure: they expect **precise collocations** (*la conciliation vie professionnelle et familiale*, *l’épuisement professionnel*, *le droit à la déconnexion*), **complex connectors** (*en premier lieu*, *alors que*, *il n’en demeure pas moins que*), and **non-repetitive arguments** covering economic, human, and organisational realities.',
          'Au niveau **B2**, le correcteur attend davantage qu’un plan clair : il évalue la **précision lexicale** (*la conciliation entre vie professionnelle et familiale*, *le présentiel intégral*, *le droit à la déconnexion*), la **variété syntaxique** (*alors que*, *il n’en demeure pas moins que*) et des **arguments complémentaires** (humain, économique, organisationnel).',
        ),
      ),
      card(
        b('Upgrading B1 workplace lines into B2 press prose', 'Passer du B1 au B2 dans les débats du travail'),
        b(
          'Notice how noun phrases and exact verbs raise your register instantly:\n• B1: *Travailler chez soi aide à éviter la fatigue et les transports.*\n• B2: *Cette souplesse facilite la conciliation entre vie professionnelle et familiale tout en réduisant le temps perdu dans les embouteillages.*\n• B1: *Les jeunes travailleurs apprennent moins vite tout seuls.*\n• B2: *L’absence prolongée des bureaux fragilise parfois l’intégration des jeunes recrues.*',
          'L’usage de groupes nominaux précis élève immédiatement le registre :\n• B1 : *Travailler chez soi aide à éviter la fatigue.*\n• B2 : *Cette souplesse facilite la conciliation entre vie professionnelle et familiale tout en limitant l’épuisement des salariés.*\n• B1 : *Les nouveaux employés apprennent moins vite seuls.*\n• B2 : *L’absence prolongée des bureaux fragilise parfois l’intégration des jeunes recrues.*',
        ),
      ),
      flash(
        b('Essential B2 workplace & remote-work vocabulary', 'Lexique B2 du travail hybride et de l’entreprise'),
        [
          ['le présentiel intégral', b('full five-day on-site attendance', 'présence obligatoire au bureau tous les jours')],
          ['un modèle hybride', b('a hybrid work arrangement', 'alternance entre bureau et travail à distance')],
          ['le droit à la déconnexion', b('the right to disconnect', 'droit de ne pas répondre aux messages hors horaires')],
          ['l’intégration des jeunes recrues', b('onboarding of junior hires', 'accueil et formation des nouveaux collègues')],
          ['l’épuisement des salariés', b('employee burnout / exhaustion', 'fatigue physique et mentale prolongée au travail')],
          ['un bilan comptable / annuel', b('a financial statement / annual report', 'document de synthèse exigeant une forte concentration')],
        ],
      ),
      doc(
        PROMPT_RTO,
        b('Which opening sets the strongest B2 tone for PROMPT_RTO?', 'Quelle ouverture pose le meilleur ton B2 face au sujet sur le retour au bureau ?'),
        [
          b('Madame, Monsieur, Votre récent dossier préconisant le retour obligatoire au bureau cinq jours par semaine pose une question légitime sur la cohésion des équipes. Toutefois, supprimer entièrement le télétravail constituerait à mon sens une erreur stratégique sur le plan humain comme économique.', 'Madame, Monsieur, Votre récent dossier préconisant le retour obligatoire au bureau cinq jours par semaine pose une question légitime sur la cohésion des équipes. Toutefois, supprimer entièrement le télétravail constituerait à mon sens une erreur stratégique sur le plan humain comme économique.'),
          b('Madame, Monsieur, Le télétravail affaiblit l’esprit d’équipe et ralentit l’innovation, donc votre journal parle de revenir au bureau cinq jours par semaine.', 'Madame, Monsieur, Le télétravail affaiblit l’esprit d’équipe et ralentit l’innovation, donc votre journal parle de revenir au bureau cinq jours par semaine.'),
          b('Chers lecteurs, depuis la pandémie tout le monde adore rester en pyjama sur son canapé et personne ne veut plus travailler ensemble.', 'Chers lecteurs, depuis la pandémie tout le monde adore rester en pyjama sur son canapé et personne ne veut plus travailler ensemble.'),
          b('Objet : Le télétravail. Je suis salarié depuis dix ans et je préfère travailler chez moi le lundi et le vendredi.', 'Objet : Le télétravail. Je suis salarié depuis dix ans et je préfère travailler chez moi le lundi et le vendredi.'),
        ],
        {
          explain: b('Formal salutation, concise paraphrase ("préconisant le retour obligatoire"), conditional of nuance ("constituerait"), and dual lens (humain comme économique).', 'Appel formel, reformulation précise (« préconisant le retour obligatoire »), conditionnel mesuré (« constituerait ») et annonce double.'),
        },
      ),
      pairs(
        P.match,
        [
          ['des bureaux partagés', b('open-plan / shared offices', 'espaces de travail communs souvent bruyants')],
          ['peiner à recruter', b('to struggle to hire staff', 'avoir du mal à trouver des candidats')],
          ['des échanges spontanés', b('informal / spontaneous exchanges', 'discussions imprévues entre collègues')],
          ['une erreur stratégique', b('a strategic mistake', 'mauvais choix nuisant aux objectifs de l’entreprise')],
        ],
      ),
      sort(
        b('Sort each point into Productivity & Focus, Human Balance, or Hiring & Geography.', 'Classez chaque argument : productivité et concentration, équilibre humain ou recrutement.'),
        [b('Productivity & focus', 'Productivité / concentration'), b('Human balance', 'Équilibre humain'), b('Hiring & geography', 'Recrutement / territoire')],
        [
          ['Rédiger un dossier complexe à domicile évite les interruptions incessantes d’un bureau ouvert.', 0],
          ['Économiser deux heures de trajet quotidien préserve la santé mentale et la vie familiale.', 1],
          ['Exiger cinq jours sur place exclurait d’excellents candidats établis en région éloignée.', 2],
          ['L’alternance entre travail profond chez soi et réunions ciblées sur site augmente la qualité des projets.', 0],
          ['Un secteur en pénurie de main-d’œuvre perd en attractivité s’il supprime toute souplesse.', 2],
        ],
      ),
      gap(
        P.completeText,
        'En premier lieu, le mode hybride améliore nettement la ___ sur les tâches complexes. Deux journées à domicile permettent de rédiger les dossiers sans subir les ___ constantes des bureaux ___.',
        [['productivité'], ['interruptions'], ['partagés']],
        {
          choices: [
            ['productivité', 'solitude', 'fatigue'],
            ['interruptions', 'vacances', 'promotions'],
            ['partagés', 'gratuits', 'lointains'],
          ],
          explain: b('la productivité = productivity; les interruptions constantes (fem. pl.) = constant interruptions; bureaux partagés = open-plan shared offices.', 'Productivité sur tâches complexes, interruptions constantes (féminin pluriel) et bureaux partagés.'),
        },
      ),
      ord(
        P.order,
        'Cette souplesse facilite la conciliation entre vie professionnelle et familiale.',
        {
          tr: b('This flexibility facilitates work-life balance.', 'Cette souplesse facilite la conciliation entre vie professionnelle et familiale.'),
          extra: ['malgré'],
          explain: b('Cette souplesse + facilite + la conciliation entre vie professionnelle et familiale.', 'Collocation clé de niveau B2 (« conciliation entre vie professionnelle et familiale »).'),
        },
      ),
      conj(
        'concilier',
        b('Present & conditional (balancing competing workplace goals)', 'Présent et conditionnel (équilibrer des priorités)'),
        [
          ['je', 'concilie'],
          ['ce rythme', 'concilie'],
          ['nous', 'concilions'],
          ['le télétravail', 'concilierait'],
          ['ces règles', 'concilient'],
        ],
        {
          given: [0, 3],
          explain: b('In -ier verbs like concilier, keep regular endings (nous concilions, ils concilient).', 'Les verbes en -ier comme concilier gardent un seul « i » au présent (nous concilions, ils concilient).'),
        },
      ),
      mc(
        P.best,
        [
          'En troisième lieu, imposer un présentiel intégral priverait les employeurs de talents qualifiés résidant hors des métropoles.',
          'En troisième lieu, le travail chez soi permet de ne pas prendre la voiture tous les matins pour aller au bureau.',
          'Troisièmement, les gens qui travaillent loin aiment beaucoup rester dans leur ville.',
          'Aussi, personne ne veut déménager dans une grande ville chère aujourd’hui.',
        ],
        {
          fr: 'Quelle phrase formule l’argument du recrutement géographique au niveau B2 ?',
          explain: b('Conditional ("priverait") + precise nouns ("un présentiel intégral", "talents qualifiés") delivers crisp B2 persuasion.', 'Conditionnel de conséquence (« priverait ») et lexique précis (« présentiel intégral », « talents qualifiés »).'),
        },
      ),
    ],
    [
      b('Upgrade generic B1 phrases to B2 collocations: présentiel intégral, conciliation vie professionnelle et familiale, jeunes recrues.', 'Enrichissez le lexique avec des collocations B2 : présentiel intégral, conciliation vie professionnelle/familiale, jeunes recrues.'),
      b('Separate three angles cleanly: deep-work focus, commute/burnout balance, and wider regional recruitment.', 'Distinguez nettement concentration au calme, équilibre personnel et élargissement du recrutement.'),
      b('Paraphrase prompt claims rather than repeating them verbatim.', 'Reformulez toujours la thèse du journal avant de poser votre nuance.'),
    ],
    [
      ['préconiser', b('to advocate / recommend', 'recommander officiellement une mesure')],
      ['la cohésion d’équipe', b('team cohesion', 'solidarité et bonne entente entre collègues')],
      ['un cabinet comptable', b('an accounting firm', 'entreprise de services comptables')],
      ['subir des interruptions', b('to suffer constant disruptions', 'être coupé sans cesse dans son travail')],
      ['en pénurie de main-d’œuvre', b('facing a labour shortage', 'manquant de candidats qualifiés')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-03-l2-four-day-week-concessions', 'tef26-eeb-03-l2-semaine-quatre-jours-concessions'],
    b('4-day weeks & B2 subjunctive concessions', 'Semaine de 4 jours et concessions B2'),
    b('Build sharp concessions on four-day schedules and hybrid work using Bien que + subjunctive without contradicting yourself.', 'Maîtriser Bien que + subjonctif et C’est oublier que sur la semaine de 4 jours et le télétravail sans auto-contradiction.'),
    [
      b('Use Bien que + subjunctive, Il est indéniable que, and C’est oublier que in workplace debates', 'Manier Bien que + subjonctif, Il est indéniable que et C’est oublier que dans les débats du travail'),
      b('Evaluate four-day workweek trade-offs (service continuity vs employee retention)', 'Évaluer les enjeux de la semaine de quatre jours (continuité du service et fidélisation)'),
      b('Prevent "suicide concessions" that accidentally prove your opponent’s point', 'Éviter les concessions qui détruisent votre propre thèse'),
    ],
    12,
    [
      tip(
        b('Three high-scoring B2 concession templates for work debates', 'Trois structures de concession B2 pour le monde du travail'),
        b(
          '1. **Bien que + subjonctif + toutefois / pourtant**:\n   *Bien que la semaine de quatre jours soit difficile à appliquer dans les hôpitaux ou commerces, elle améliore nettement l’engagement dans les services administratifs.*\n2. **Il est indéniable que… Il n’en demeure pas moins que…**:\n   *Il est indéniable que l’absence prolongée fragilise l’intégration ; il n’en demeure pas moins qu’un modèle hybride suffit à préserver le lien.*\n3. **C’est oublier que…**:\n   *Exiger cinq jours sur place, c’est oublier que les bureaux ouverts réduisent souvent la concentration individuelle.*',
          '1. **Bien que + subjonctif + toutefois / pourtant** :\n   *Bien que la semaine de quatre jours soit complexe dans le commerce ou les soins, elle réduit nettement l’absentéisme dans les bureaux.*\n2. **Il est indéniable que… Il n’en demeure pas moins que…** :\n   *Il est indéniable que l’éloignement complique l’accueil des nouveaux ; il n’en demeure pas moins qu’un rythme de trois jours sur site suffit.*\n3. **C’est oublier que…** :\n   *Imposer cinq jours en présentiel, c’est oublier que les bureaux ouverts nuisent souvent au travail de fond.*',
        ),
      ),
      trap(
        b('Grammar trap: Malgré que vs Bien que, and self-contradiction', 'Piège de grammaire : Malgré que et concession suicide'),
        b(
          'Never write *« Malgré que le télétravail soit utile »* in TEF Section B: use **Bien que + subjonctif** (*Bien que le télétravail soit utile*) or **Malgré + nom** (*Malgré l’intérêt du télétravail*). Also, keep the conceded flaw **limited**: write *« fragilise parfois l’intégration des jeunes recrues »*, NOT *« rend tout travail impossible en entreprise »*!',
          'N’écrivez jamais *« Malgré que... »* dans une copie B2 : employez **Bien que + subjonctif** (*Bien que ce modèle soit...*) ou **Malgré + nom** (*Malgré ses atouts*). De plus, limitez toujours la portée du défaut concédé : *« fragilise parfois l’accueil des débutants »* et non *« paralyse toute l’économie »* !',
        ),
      ),
      flash(
        b('B2 4-day workweek & workplace negotiation lexis', 'Vocabulaire B2 : semaine de 4 jours et négociation'),
        [
          ['la semaine de quatre jours', b('the four-day workweek', 'organisation concentrant le travail sur quatre journées')],
          ['la continuité du service', b('continuity of service', 'maintien de l’accueil client sur toute la semaine')],
          ['l’absentéisme', b('absenteeism', 'absences répétées liées à la fatigue ou démotivation')],
          ['par roulement', b('on a rotating schedule', 'en alternant les jours de repos entre collègues')],
          ['fidéliser le personnel', b('to retain staff', 'garder les employés qualifiés sur la durée')],
        ],
      ),
      mc(
        P.best,
        [
          'Bien que la semaine de quatre jours complique les plannings de certains secteurs, une organisation par roulement permet de maintenir l’accueil client cinq jours sur cinq.',
          'Malgré que la semaine de quatre jours est très compliquée partout, il faut absolument l’interdire dans tout le pays.',
          'Certes, la semaine de quatre jours ruine les entreprises et détruit la motivation, mais j’espère que les salariés la testeront.',
          'Bien que la semaine de quatre jours existe, les patrons préfèrent généralement payer moins.',
        ],
        {
          fr: 'Quelle phrase construit une concession B2 juste sur la semaine de quatre jours ?',
          explain: b('Uses Bien que + subjunctive (complique) cleanly and resolves the scheduling worry with rotating shifts (par roulement).', 'Emploie « Bien que » correctement et résout la contrainte de planning par le roulement des équipes.'),
        },
      ),
      sort(
        b('Sort each sentence into Valid B2 Grammar & Balance or Grammar / Logic Flaw.', 'Classez chaque phrase : B2 correct et équilibré ou faute de grammaire / logique.'),
        [b('Valid B2 grammar & balance', 'B2 correct et équilibré'), b('Grammar or logic flaw', 'Erreur de grammaire ou de logique')],
        [
          ['Bien que ce modèle exige une coordination claire, il renforce la fidélité des équipes.', 0],
          ['Malgré que les salariés veulent travailler quatre jours, les patrons refusent toujours.', 1],
          ['Il est indéniable que le présentiel favorise les échanges informels, mais trois jours sur place suffisent.', 0],
          ['Certes, le télétravail baisse la productivité de tous les employés, donc il faut garder le télétravail.', 1],
          ['Imposer cinq jours obligatoires, c’est oublier les deux heures perdues dans les transports.', 0],
        ],
      ),
      gap(
        P.completeText,
        '___ que la réduction à quatre jours pose des défis d’organisation dans les services publics, ___ oublier qu’un système ___ permet déjà de couvrir toute la semaine sans fatiguer les agents.',
        [['Bien'], ['c’est'], ['par roulement']],
        {
          choices: [
            ['Bien', 'Malgré', 'Puisque'],
            ['c’est', 'il est', 'il faut'],
            ['par roulement', 'en silence', 'à l’improviste'],
          ],
          explain: b('Bien que + subjunctive (pose); c’est oublier que = that overlooks; par roulement = on a rotating schedule.', 'Bien que + subjonctif ; « c’est oublier que » pour souligner l’angle mort ; organisation « par roulement ».'),
        },
      ),
      ord(
        P.order,
        'Bien que cette transition soit exigeante, elle fidélise durablement les équipes.',
        {
          tr: b('Although this transition is demanding, it builds lasting staff retention.', 'Bien que cette transition soit exigeante, elle fidélise durablement les équipes.'),
          extra: ['malgré'],
          explain: b('Bien que cette transition soit exigeante, + elle fidélise durablement les équipes.', 'Subjonctif de être (soit) après Bien que, suivi de la réfutation positive.'),
        },
      ),
      conj(
        'être',
        b('Present subjunctive (essential after Bien que / Quoique)', 'Subjonctif présent (indispensable après Bien que / Quoique)'),
        [
          ['que je', 'sois'],
          ['que tu', 'sois'],
          ['qu’il / elle', 'soit'],
          ['que nous', 'soyons'],
          ['que vous', 'soyez'],
          ['qu’ils / elles', 'soient'],
        ],
        {
          given: [0, 3],
          explain: b('Subjunctive of être (soit, soient) appears in almost every B2 concession sentence.', 'Le subjonctif d’être (soit, soient) revient dans la majorité des concessions B2.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un travail de fond', b('deep / analytical work', 'tâche longue nécessitant du calme')],
          ['le roulement des équipes', b('rotating staff shifts', 'alternance organisée des jours travaillés')],
          ['une baisse de l’absentéisme', b('a drop in absenteeism', 'diminution des absences au bureau')],
          ['fragiliser l’intégration', b('to weaken onboarding', 'rendre plus difficile l’accueil des nouveaux')],
        ],
      ),
      mc(
        P.choose,
        [
          'Il n’en demeure pas moins que',
          'En conclusion, il faut donc',
          'Comme chacun sait déjà que',
          'Malgré le fait que oui',
        ],
        {
          fr: 'Complétez avec un pivot B2 soutenu : « Il est indéniable que le bureau favorise l’entraide. ___, trois jours sur site suffisent pour préserver cet esprit d’équipe. »',
          explain: b('Il n’en demeure pas moins que + indicative strongly pivots back to your core thesis after a concession.', '« Il n’en demeure pas moins que » est la charnière B2 idéale après « Il est indéniable que ».'),
        },
      ),
    ],
    [
      b('Always use Bien que + subjunctive (never Malgré que) or Malgré + noun.', 'Employez toujours Bien que + subjonctif (jamais Malgré que) ou Malgré + nom.'),
      b('Master three B2 pivots: Il est indéniable que… / Il n’en demeure pas moins que… / C’est oublier que…', 'Maîtrisez le trio B2 : Il est indéniable que / Il n’en demeure pas moins que / C’est oublier que.'),
      b('Use rotating schedules (par roulement) and 3-day on-site compromises to answer operational objections.', 'Répondez aux obstacles pratiques par des solutions concrètes : roulement d’équipes ou mode hybride 3/2.'),
    ],
    [
      ['il est indéniable que', b('it cannot be denied that', 'il est impossible de nier un fait')],
      ['par roulement', b('in rotating shifts', 'en alternant les jours entre employés')],
      ['fidéliser', b('to retain', 'donner envie à un salarié ou client de rester')],
      ['le travail de fond', b('deep focus work', 'tâche d’analyse exigeant du calme')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-03-l3-ai-productivity-ethics', 'tef26-eeb-03-l3-ia-productivite-et-ethique'],
    b('Debating AI, data leaks & human oversight', 'IA au travail : productivité, fuites et contrôle'),
    b('Build balanced arguments on generative AI in offices: shadow usage, data security, training, and human verification.', 'Argumenter avec nuance sur l’IA au bureau : usage caché, sécurité des données, formation et contrôle humain.'),
    [
      b('Analyse three distinct angles on workplace AI (efficiency, shadow-AI leaks, competitiveness)', 'Structurer trois axes sur l’IA : tâches répétitives, fuites de données et compétitivité'),
      b('Refute the fear of job losses and factual errors by stressing human verification and charters', 'Répondre aux craintes d’erreurs et de pertes d’emploi par la validation humaine et les chartes'),
      b('Practise crisp counter-arguments in a workplace policy dialogue before writing', 'Défendre un encadrement réaliste de l’IA lors d’un dialogue argumentatif'),
    ],
    13,
    [
      card(
        b('Why "Ban AI completely" is a classic B2 trap to critique', 'Pourquoi « interdire l’IA » se réfute efficacement en B2'),
        b(
          'In 2026 workplace debates, arguing for **regulated training** over a **blanket ban** opens three rich B2 angles:\n1. **Time reallocation**: automating routine meeting minutes frees human staff for complex client advice.\n2. **Shadow AI risk**: banning official tools pushes employees to paste confidential files into unsecure personal apps (*usages clandestins*).\n3. **Competitiveness & skills**: prohibiting training leaves local firms behind while turning young hires away.',
          'Dans les débats sur l’IA au travail, défendre **l’encadrement et la formation** contre **l’interdiction totale** ouvre trois axes B2 riches :\n1. **Gain de temps qualitatif** : automatiser les comptes rendus libère du temps pour le conseil humain.\n2. **Risque d’usage caché** : bannir les outils officiels pousse les salariés à utiliser leurs téléphones personnels sans sécurité.\n3. **Compétitivité et compétences** : refuser la formation fragilise les entreprises et décourage les jeunes talents.',
        ),
      ),
      doc(
        PROMPT_AI_WORK,
        b('Which set of three arguments gives the strongest, non-overlapping response to PROMPT_AI_WORK?', 'Quel trio d’arguments offre la réponse la plus solide et sans redite à PROMPT_AI_WORK ?'),
        [
          b('1) Liberates staff from repetitive summaries for high-value human advice; 2) A ban creates unsecure shadow usage on personal devices; 3) Prohibiting AI hurts competitiveness and training.', '1) Libère du temps des tâches répétitives pour l’accompagnement humain ; 2) Une interdiction crée des usages clandestins non sécurisés ; 3) Bannir l’IA nuit à la compétitivité et aux compétences.'),
          b('1) AI is fast; 2) AI saves lots of time; 3) Everyone uses AI faster than humans.', '1) L’IA est rapide ; 2) L’IA fait gagner beaucoup de temps ; 3) Tout le monde travaille plus vite avec l’IA.'),
          b('1) Computers are modern; 2) Workers like technology; 3) Offices need better Wi-Fi.', '1) L’informatique est moderne ; 2) Les salariés aiment la technologie ; 3) Les bureaux ont besoin d’un meilleur Wi-Fi.'),
          b('1) AI never makes mistakes; 2) AI replaces all managers cheaply; 3) Human checking is obsolete.', '1) L’IA ne se trompe jamais ; 2) L’IA remplace tous les cadres à moindre coût ; 3) La vérification humaine est inutile.'),
        ],
        {
          explain: b('Covers qualitative human reallocation, cybersecurity risk of bans, and economic competitiveness without repetition or naive claims.', 'Couvre réallocation vers l’humain, risque de fuite clandestine et compétitivité sans redite ni naïveté.'),
        },
      ),
      mc(
        P.best,
        [
          'Il est indéniable que des réponses automatiques non vérifiées engendrent des erreurs graves ; c’est oublier toutefois que la validation humaine demeure indispensable.',
          'Certes, l’intelligence artificielle ment tout le temps et détruit tous les emplois, donc il faudrait l’interdire aussi.',
          'Les logiciels d’IA sont tellement fiables qu’on peut publier leurs rapports sans même les relire.',
          'En outre, si des employés perdent leur emploi, c’est parce qu’ils travaillent trop lentement.',
        ],
        {
          fr: 'Quelle réfutation répond de façon nuancée aux craintes d’erreurs factuelles ?',
          explain: b('Validates the factual error risk when outputs go unchecked, then insists on human oversight as the real solution.', 'Reconnaît le danger des textes non vérifiés avant d’imposer la relecture humaine comme garde-fou.'),
        },
      ),
      dlg(
        b('Debating workplace AI rules with a cautious director', 'Convaincre une directrice prudente face à l’IA'),
        b('A legal department manager wants to ban all generative AI after an employee pasted an unverified error into a memo. Persuade her to adopt clear rules and training instead.', 'Une directrice souhaite bannir toute IA générative après une erreur dans une note. Convainquez-la d’opter pour une charte claire et la formation.'),
        [['Directrice juridique', 'f'], ['Vous (conseiller)', 'm']],
        [
          [0, 'Après cette erreur dans le dossier d’hier, c’est décidé : je bloque l’accès à tous les outils d’IA dès lundi. Trop risqué pour notre réputation !', 'After yesterday’s error in the file, it is decided: I am blocking all AI tools on Monday. Too risky for our reputation!'],
          [1, {
            options: [
              'Je comprends votre réaction face à cette erreur de relecture. Toutefois, bloquer les outils officiels pousserait surtout des collègues pressés à copier des dossiers confidentiels sur leurs téléphones personnels.',
              'Vous avez tout faux, l’IA est l’avenir et votre erreur vient de votre mauvaise organisation.',
              'D’accord, coupons Internet dans tout le cabinet jusqu’à l’an prochain.',
            ],
            explain: b('Validate the quality concern first, then expose the shadow-AI confidentiality backlash of a total ban.', 'Validez le souci de qualité, puis montrez le risque de fuite confidentielle sur appareils personnels.'),
          }],
          [0, 'D’accord pour le risque de fuite, mais comment éviter de nouvelles erreurs factuelles et rassurer nos jeunes analystes ?', 'Fine on the leak risk, but how do we stop new factual errors and reassure our junior analysts?'],
          [1, {
            options: [
              'Instaurons une charte interne imposant un serveur sécurisé, la vérification humaine systématique de chaque source et des ateliers de formation continue pour nos analystes.',
              'Renvoyons simplement la personne qui a fait une faute hier pour donner l’exemple.',
              'Promettons que l’IA fera zéro erreur dès la prochaine mise à jour.',
            ],
            explain: b('Concrete triple safeguard: secure server + mandatory human source-checking + continuous training.', 'Triple garde-fou concret : serveur sécurisé, vérification humaine des sources et formation continue.'),
          }],
        ],
      ),
      gap(
        P.completeText,
        'Prohiber officiellement ces logiciels encouragerait inévitablement des usages ___ sur des téléphones personnels, ___ ainsi les risques de fuite de données ___ hors des serveurs sécurisés.',
        [['clandestins'], ['augmentant'], ['confidentielles']],
        {
          choices: [
            ['clandestins', 'publics', 'gratuits'],
            ['augmentant', 'supprimant', 'oubliant'],
            ['confidentielles', 'anciennes', 'légères'],
          ],
          explain: b('usages clandestins = shadow/hidden use; augmentant = increasing (participe présent); données confidentielles = confidential data.', 'Usages clandestins, participe présent « augmentant » et données confidentielles.'),
        },
      ),
      ord(
        P.order,
        'La validation humaine reste indispensable pour garantir la fiabilité des documents.',
        {
          tr: b('Human verification remains essential to guarantee document reliability.', 'La validation humaine reste indispensable pour garantir la fiabilité des documents.'),
          extra: ['jamais'],
          explain: b('La validation humaine + reste indispensable + pour garantir la fiabilité des documents.', 'Principe central d’éthique professionnelle en 2026.'),
        },
      ),
      sort(
        b('Classify each clause as Benefit of Regulated AI or Risk of Unchecked / Banned AI.', 'Classez chaque élément : bénéfice d’une IA encadrée ou risque d’une IA non contrôlée / bannie.'),
        [b('Benefit of regulated AI', 'Bénéfice de l’IA encadrée'), b('Risk of unchecked / banned AI', 'Risque sans cadre ou sous interdiction')],
        [
          ['Résumer des comptes rendus pour libérer du temps dédié au conseil client.', 0],
          ['Copier des données clients sur une application personnelle non sécurisée.', 1],
          ['Publier des chiffres inventés faute de relecture humaine.', 1],
          ['Former les salariés à la vérification critique des sources générées.', 0],
          ['Perdre en compétitivité faute d’apprentissage collectif en entreprise.', 1],
        ],
      ),
      conj(
        'devoir',
        b('Conditional present (formulating B2 corporate policy standards)', 'Conditionnel présent (normes d’entreprise B2)'),
        [
          ['l’entreprise', 'devrait'],
          ['nous', 'devrions'],
          ['vous', 'devriez'],
          ['les chartes', 'devraient'],
          ['chaque salarié', 'devrait'],
        ],
        {
          given: [1, 2],
          explain: b('Singular subjects take devrait, plural subjects take devraient.', 'Au singulier : devrait ; au pluriel (les chartes) : devraient.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une charte interne', b('an internal usage policy / charter', 'règlement officiel encadrant un outil au bureau')],
          ['une fuite de données', b('a data breach / leak', 'sortie involontaire d’informations privées')],
          ['la relecture critique', b('critical proofreading', 'vérification attentive des faits et du sens')],
          ['sans valeur ajoutée', b('with no added value', 'tâche mécanique sans réflexion humaine')],
        ],
      ),
      mc(
        P.best,
        [
          'Plutôt que d’interdire aveuglément l’innovation, il conviendrait d’exiger une vérification humaine systématique et des formations continues.',
          'Il faut absolument supprimer tous les ordinateurs pour protéger les emplois administratifs.',
          'Chaque employé devrait faire confiance les yeux fermés aux textes produits automatiquement.',
          'Finalement, la technologie décidera seule quels postes disparaîtront demain.',
        ],
        {
          fr: 'Quelle proposition conclut le mieux une lettre B2 sur l’IA en entreprise ?',
          explain: b('Balanced conditional ("il conviendrait de") combining verification rules and ongoing employee upskilling.', 'Recommandation au conditionnel (« il conviendrait de ») associant contrôle humain et formation continue.'),
        },
      ),
    ],
    [
      b('Contrast regulated adoption with blanket bans by highlighting shadow AI leaks and competitiveness.', 'Opposez l’encadrement à l’interdiction totale en montrant le risque d’usages clandestins.'),
      b('Answer factual-error fears with mandatory human source verification and internal charters.', 'Répondez au risque d’erreurs par la relecture humaine obligatoire et les chartes internes.'),
      b('Use participial clauses ("augmentant ainsi les risques...") to tighten B2 sentence flow.', 'Allégez vos phrases B2 avec le participe présent (« augmentant ainsi les risques... »).'),
    ],
    [
      ['une interdiction aveugle', b('a blanket / indiscriminate ban', 'interdiction sans distinction des usages')],
      ['un usage clandestin', b('unauthorised / shadow usage', 'utilisation cachée hors du cadre officiel')],
      ['engendrer des erreurs', b('to cause / generate errors', 'provoquer des fautes graves')],
      ['la compétitivité', b('competitiveness', 'capacité à rester performant face aux concurrents')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-03-l4-guided-letter-remote-work', 'tef26-eeb-03-l4-lettre-retour-bureau'],
    b('Guided workshop: Return-to-office letter', 'Atelier guidé : lettre sur le télétravail'),
    b('Polish B2 syntax and write a complete 205-260 word reader letter opposing five-day office mandates.', 'Affiner la syntaxe B2 et rédiger une lettre complète de 205 à 260 mots contre le présentiel intégral imposé.'),
    [
      b('Eliminate B1 syntax flaws around present participles, relative clauses, and conditional agreements', 'Éliminer les erreurs de syntaxe sur le participe présent, les relatifs et le conditionnel'),
      b('Balance deep work, burnout/commute relief, regional hiring, and junior-mentoring concession', 'Équilibrer travail de fond, trajets, recrutement régional et concession sur les jeunes recrues'),
      b('Draft and verify a complete 205-260 word B2 reader letter on PROMPT_RTO', 'Rédiger et contrôler une lettre B2 complète de 205 à 260 mots sur le retour au bureau'),
    ],
    13,
    [
      tip(
        b('Three B2 polish upgrades before drafting', 'Trois touches B2 décisives avant d’écrire'),
        b(
          '1. **Pair cause and effect cleanly**: *« tout en réduisant le temps perdu…, ce qui limite l’épuisement des salariés »*.\n2. **Keep verb subjects precise**: avoid *« les gens »*; write *« les salariés, les directions, les jeunes recrues, les talents qualifiés »*.\n3. **Use the conditional for policy alternatives**: *« les directions gagneraient à combiner trois jours en présentiel et deux jours à distance »*.',
          '1. **Reliez causes et effets avec fluidité** : *« tout en réduisant le temps perdu..., ce qui limite l’épuisement des salariés »*.\n2. **Nommez des acteurs précis** : évitez *« les gens »* ; préférez *« les salariés, les directions, les jeunes recrues, les talents qualifiés »*.\n3. **Utilisez le conditionnel pour vos solutions** : *« les directions gagneraient à combiner trois jours sur site et deux jours à distance »*.',
        ),
      ),
      doc(
        PROMPT_RTO,
        b('Check task alignment before drafting your letter on PROMPT_RTO.', 'Vérifiez la pleine conformité au sujet avant de rédiger votre lettre.'),
        [
          b('Formal reader letter opposing a strict 5-day return-to-office mandate, supported by 3 distinct arguments, a fair concession on junior onboarding/team exchanges, and a 3/2 hybrid + disconnect solution in 205-260 words.', 'Lettre formelle au journal opposée au retour imposé cinq jours par semaine, appuyée par trois arguments distincts, une concession sur l’intégration des jeunes recrues et une solution hybride 3/2 avec droit à la déconnexion en 205-260 mots.'),
          b('An informal dialogue between two coworkers arguing about coffee breaks.', 'Un dialogue familier entre deux collègues à propos des pauses café.'),
          b('A 120-word list of advantages of remote work with no concession or formal close.', 'Une liste de 120 mots sur le télétravail sans réfutation ni formule finale.'),
          b('A memo addressed exclusively to your personal manager.', 'Une note interne adressée uniquement à votre chef d’équipe.'),
        ],
        {
          explain: b('Addresses a newspaper readership formally with three structured points, a balanced concession, and concrete hybrid framing.', 'Format courrier des lecteurs complet, trois axes distincts, concession loyale et compromis hybride concret.'),
        },
      ),
      mc(
        P.best,
        [
          'Deux journées à domicile permettent de rédiger les bilans sans subir les interruptions constantes des bureaux partagés.',
          'Deux journées à domicile permet de rédiger les bilans sans subir des interruptions constante au bureaux partagés.',
          'Deux journées chez soi laissent travailler tranquille sans personne qui dérange tout le monde.',
          'Rester à la maison aide beaucoup les travailleurs qui veulent dormir le matin.',
        ],
        {
          fr: 'Quelle phrase exprime l’argument de concentration avec exactitude grammaticale et registre B2 ?',
          explain: b('Plural subject "Deux journées" -> permettent; plural agreement "interruptions constantes des bureaux partagés".', 'Accord exact : « Deux journées... permettent », « les interruptions constantes des bureaux partagés ».'),
        },
      ),
      sort(
        b('Place each sentence into its role in the return-to-office letter.', 'Classez chaque extrait selon son rôle dans la lettre sur le retour au bureau.'),
        [b('Hook & Stance', 'Accroche et thèse'), b('Three Arguments', 'Trois arguments'), b('Concession & Solution', 'Concession et solution')],
        [
          ['Toutefois, supprimer entièrement le télétravail constituerait à mon sens une erreur stratégique.', 0],
          ['Dans le cabinet comptable où j’exerce à Montréal, deux journées à domicile permettent de rédiger les bilans sans interruptions.', 1],
          ['Imposer un présentiel intégral priverait les employeurs de talents qualifiés résidant hors des métropoles.', 1],
          ['Certes, l’absence prolongée des bureaux fragilise parfois l’intégration des jeunes recrues.', 2],
          ['Il n’en demeure pas moins qu’un modèle hybride de trois jours sur site suffit largement à préserver ces liens.', 2],
        ],
      ),
      gap(
        P.completeText,
        'En troisième lieu, ___ un présentiel intégral ___ les employeurs de talents qualifiés résidant hors des grandes métropoles, ___ que plusieurs secteurs technologiques peinent encore à recruter durablement.',
        [['imposer'], ['priverait'], ['alors']],
        {
          choices: [
            ['imposer', 'imposé', 'imposent'],
            ['priverait', 'donnerait', 'aiderait'],
            ['alors', 'malgré', 'parce'],
          ],
          explain: b('imposer (infinitive subject) + priverait (conditional: would deprive of) + alors que (whereas).', 'Sujet infinitif « imposer », conditionnel « priverait » et opposition « alors que ».'),
        },
      ),
      ord(
        P.order,
        'Un modèle hybride de trois jours sur site suffit largement à préserver ces liens.',
        {
          tr: b('A hybrid model of three days on site is largely enough to preserve these ties.', 'Un modèle hybride de trois jours sur site suffit largement à préserver ces liens.'),
          extra: ['jamais'],
          explain: b('Un modèle hybride de trois jours sur site + suffit largement à + préserver ces liens.', 'Réfutation concise et pragmatique de la crainte d’isolement.'),
        },
      ),
      conj(
        'maintenir',
        b('Present & conditional (preserving team cohesion & balance)', 'Présent et conditionnel (maintenir l’équilibre)'),
        [
          ['je', 'maintiens'],
          ['trois jours sur site', 'maintiennent'],
          ['ce cadre', 'maintient'],
          ['nous', 'maintenons'],
          ['les employeurs', 'maintiendraient'],
        ],
        {
          given: [0, 3],
          explain: b('Maintenir follows tenir: il maintient, trois jours maintiennent (double n), conditional maintiendraient.', 'Maintenir suit tenir : maintient, maintiennent (deux « n ») et maintiendraient.'),
        },
      ),
      mc(
        P.complete,
        [
          'gagneraient donc à combiner',
          'gagnerait donc de combiner',
          'gagneront donc pour combiner',
          'gagnent donc à combiné',
        ],
        {
          fr: 'Dans la conclusion : « Plutôt que de revenir à l’organisation rigide d’hier, les directions ___ trois jours en présentiel et deux jours à distance… »',
          explain: b('gagner à + infinitive ("would benefit from combining"), plural conditional matching "les directions".', 'Expression B2 « gagner à + infinitif » au conditionnel pluriel : gagneraient donc à combiner.'),
        },
      ),
      pairs(
        P.match,
        [
          ['gagner à + infinitif', b('to benefit from doing something', 'avoir tout intérêt à choisir une voie')],
          ['résider en région', b('to live outside major metros', 'habiter loin des grands centres urbains')],
          ['un présentiel intégral', b('100% on-site attendance', 'présence au bureau tous les jours ouvrés')],
          ['les embouteillages quotidiens', b('daily traffic jams', 'bouchons subis matin et soir')],
        ],
      ),
      write(
        b('Write your Section B reader letter (205-260 words)', 'Rédigez votre lettre complète de section B (205-260 mots)'),
        b('Write a complete formal B2 reader letter responding to PROMPT_RTO (should companies cancel remote work and mandate 5 days in the office?). Include: Madame, Monsieur, + hook & stance, 3 distinct concrete arguments (deep focus example, work-life & commute relief, regional hiring), 1 fair concession on junior onboarding + 3/2 hybrid rebuttal, right-to-disconnect closing proposal, and formal signature.', 'Rédigez une lettre formelle complète de niveau B2 en réponse au sujet sur la fin du télétravail : Madame, Monsieur, + accroche et position claire, trois arguments distincts (exemple de travail de fond, conciliation et trajets, recrutement hors métropoles), une concession sur l’accueil des jeunes recrues réfutée par le rythme 3/2, proposition finale incluant le droit à la déconnexion et formule de politesse.'),
        205,
        260,
        [
          b('Polite formal opening & closing with consistent B2 register', 'Appel et clôture formels en registre B2 homogène'),
          b('Three distinct arguments with a realistic workplace example', 'Trois arguments distincts appuyés par un exemple concret de bureau'),
          b('Fair junior-onboarding concession + 3/2 hybrid & disconnect proposal (205-260 words)', 'Concession sur l’intégration, compromis 3/2 + déconnexion et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent dossier préconisant le retour obligatoire au bureau cinq jours par semaine pose une question légitime sur la cohésion des équipes. Toutefois, supprimer entièrement le télétravail constituerait à mon sens une erreur stratégique sur le plan humain comme économique.\n\nEn premier lieu, le mode hybride améliore nettement la productivité sur les tâches complexes. Dans le cabinet comptable où j’exerce à Montréal, deux journées à domicile permettent de rédiger les bilans sans subir les interruptions constantes des bureaux partagés.\n\nEn second lieu, cette souplesse facilite la conciliation entre vie professionnelle et familiale tout en réduisant le temps perdu dans les embouteillages quotidiens, ce qui limite l’épuisement des salariés.\n\nEn troisième lieu, imposer un présentiel intégral priverait les employeurs de talents qualifiés résidant hors des grandes métropoles, alors que plusieurs secteurs technologiques peinent encore à recruter durablement.\n\nCertes, l’absence prolongée des bureaux fragilise parfois l’intégration des jeunes recrues et les échanges spontanés autour des projets communs. Il n’en demeure pas moins qu’un modèle hybride de trois jours sur site suffit largement à préserver ces liens sans imposer une présence rigide.\n\nPlutôt que de revenir à l’organisation rigide d’hier, les directions gagneraient donc à combiner trois jours en présentiel et deux jours à distance encadrés par le droit à la déconnexion.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nNathalie Fortin',
        {
          phrases: ['Votre récent dossier préconisant…', 'En premier lieu, le mode hybride…', 'Certes, l’absence prolongée des bureaux…', 'Plutôt que de revenir à l’organisation rigide…'],
          modelNote: b('224 whitespace words (238 apostrophe-split): B2 workplace collocations, concrete Montreal office vignette, and clear 3/2 hybrid compromise.', '224 mots (238 avec apostrophes) : collocations B2 naturelles, exemple concret à Montréal et compromis hybride 3/2.'),
        },
      ),
    ],
    [
      b('Use "gagneraient à + infinitif" and "constituerait" to present B2 recommendations calmly.', 'Utilisez « gagneraient à + infinitif » et « constituerait » pour recommander sans agressivité.'),
      b('Replace vague nouns ("les gens") with concrete workplace actors ("les directions, les jeunes recrues").', 'Nommez précisément les acteurs du débat (« les directions, les jeunes recrues, les talents qualifiés »).'),
      b('Balance employee flexibility with a clear three-day on-site threshold and right to disconnect.', 'Équilibrez souplesse et cohésion grâce au rythme trois jours sur site et au droit à la déconnexion.'),
    ],
    [
      ['une erreur stratégique', b('a strategic blunder', 'choix contraire aux intérêts durables')],
      ['les directions', b('company leadership / management', 'équipes dirigeantes d’une entreprise')],
      ['hors des métropoles', b('outside major cities', 'dans les villes moyennes ou régions')],
      ['rigide', b('rigid / inflexible', 'sans souplesse ni adaptation')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-03-l5-devoir-note-ia-travail', 'tef26-eeb-03-l5-devoir-note-ia-travail-fr'],
    b('Graded TEF Assignment: Generative AI at Work', 'Devoir noté type TEF : IA générative au bureau'),
    b('Complete the timed B2 editorial assessment and write a full 205-260 word reader letter on banning or framing AI at work.', 'Réussir le contrôle noté B2 sur le travail en 2026 et rédiger une lettre de 205 à 260 mots sur l’IA en entreprise.'),
    [
      b('Evaluate B2 register, subjunctive concessions, and AI-governance arguments under timed conditions', 'Évaluer registre B2, concessions au subjonctif et arguments sur l’IA en temps limité'),
      b('Avoid grammatical slips in participial clauses, pronouns, and formal policy verbs', 'Éviter les fautes de participe présent, accords et verbes d’encadrement'),
      b('Produce a complete 205-260 word B2 reader letter on PROMPT_AI_WORK within 40 minutes', 'Produire une lettre B2 complète de 205 à 260 mots sur l’IA générative en entreprise'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Workplace & AI Assessment', 'Devoir noté type TEF : épreuve B2 sur l’IA au travail'),
        b(
          '**2026 TEF Exam Rules**: Target **40 minutes** for Section B, **205-260 words** (strict minimum 200), three non-overlapping arguments with concrete examples, one bounded concession + counter-rebuttal, and spotless press register. Pass the 8 graded editorial checks, then write your full reader letter.',
          '**Règles d’épreuve TEF 2026** : visez **40 minutes** pour la section B, **205 à 260 mots** (seuil strict 200), trois arguments distincts illustrés, une concession bornée suivie d’une réfutation et un registre presse irréprochable. Complétez les 8 contrôles notés puis rédigez votre lettre.',
        ),
      ),
      doc(
        PROMPT_AI_WORK,
        b('Task audit: what does PROMPT_AI_WORK specifically ask you to weigh?', 'Audit du sujet : quels enjeux précis PROMPT_AI_WORK vous demande-t-il de traiter ?'),
        [
          b('Whether companies should ban generative AI tools outright because of factual errors and job risks, versus regulating and training staff.', 'S’il faut interdire les outils d’IA générative en entreprise face aux erreurs factuelles et aux risques pour l’emploi, ou plutôt les encadrer.'),
          b('Whether teenagers should use smartphones during school lunch breaks.', 'Si les adolescents doivent laisser leur téléphone à la maison pendant les cours.'),
          b('How software engineers code new video games at home on weekends.', 'Comment des développeurs programment des jeux vidéo chez eux le week-end.'),
          b('Whether offices should replace coffee machines with water fountains.', 'Si les bureaux doivent remplacer les machines à café par des fontaines à eau.'),
        ],
        {
          timer: 40,
          explain: b('Keep every paragraph anchored in workplace AI accuracy, jobs/skills, security, and corporate governance.', 'Gardez chaque paragraphe centré sur la fiabilité, l’emploi, la sécurité et l’encadrement de l’IA au bureau.'),
        },
      ),
      mc(
        P.best,
        [
          'Votre récent article appelant à bannir l’intelligence artificielle générative des entreprises soulève des préoccupations légitimes concernant l’emploi et la fiabilité des documents. Néanmoins, une interdiction pure et simple me paraît irréaliste et contre-productive.',
          'Madame, Monsieur, Je vous écris au sujet de votre article qui dit que l’intelligence artificielle générative multiplie les erreurs et menace les emplois qualifiés.',
          'Bonjour, les ordinateurs intelligents font un peu peur mais finalement tout le monde les utilise déjà au travail aujourd’hui.',
          'À mon avis, l’IA au bureau est très bonne pour les patrons et très mauvaise pour les jeunes employés.',
        ],
        {
          timer: 40,
          fr: 'Quelle ouverture lance le mieux votre lettre B2 sur l’IA en entreprise ?',
          explain: b('Validates legitimate concerns (employment & document accuracy) before rejecting an unrealistic total ban.', 'Valide les préoccupations légitimes (emploi, fiabilité) avant de critiquer l’interdiction pure et simple.'),
        },
      ),
      gap(
        P.completeText,
        'Dans le service juridique d’une entreprise lyonnaise, par exemple, ___ rapidement de longs comptes rendus permet aux conseillers de ___ davantage de temps à l’accompagnement ___ des clients.',
        [['résumer'], ['consacrer'], ['humain']],
        {
          choices: [
            ['résumer', 'résumé', 'résument'],
            ['consacrer', 'perdre', 'refuser'],
            ['humain', 'automatique', 'secret'],
          ],
          explain: b('résumer (infinitive subject); consacrer du temps à = to devote time to; l’accompagnement humain = human guidance.', 'Sujet infinitif « résumer », locution « consacrer du temps à » et « accompagnement humain ».'),
        },
      ),
      gap(
        P.completeText,
        'Il est ___ que des réponses automatiques non vérifiées engendrent parfois des erreurs graves. C’est ___ toutefois que la validation humaine reste indispensable et crée de nouvelles ___ de contrôle critique.',
        [['indéniable'], ['oublier'], ['fonctions']],
        {
          choices: [
            ['indéniable', 'impossible', 'secret'],
            ['oublier', 'espérer', 'refuser'],
            ['fonctions', 'pannes', 'fuites'],
          ],
          explain: b('Il est indéniable que = it is undeniable that; C’est oublier toutefois que = that overlooks; de nouvelles fonctions = new roles.', 'Tournure B2 « Il est indéniable que » puis « C’est oublier toutefois que » et « fonctions de contrôle ».'),
        },
      ),
      ord(
        P.order,
        'Priver les équipes de cette formation compromettrait durablement la compétitivité des entreprises.',
        {
          tr: b('Depriving teams of this training would lastingly compromise companies’ competitiveness.', 'Priver les équipes de cette formation compromettrait durablement la compétitivité des entreprises.'),
          extra: ['jamais'],
          explain: b('Priver les équipes de cette formation + compromettrait durablement + la compétitivité des entreprises.', 'Troisième argument économique articulé avec le conditionnel « compromettrait ».'),
        },
      ),
      conj(
        'garantir',
        b('Present & conditional (ensuring reliability & data safety)', 'Présent et conditionnel (fiabilité et sécurité)'),
        [
          ['une charte claire', 'garantit'],
          ['nous', 'garantissons'],
          ['vous', 'garantissez'],
          ['ces vérifications', 'garantiraient'],
          ['les protocoles', 'garantissent'],
        ],
        {
          given: [1, 3],
          explain: b('Regular -ir verb like finir: singular takes -it (garantit), plural takes -issent (garantissent).', 'Verbe du 2e groupe : garantit au singulier, garantissons/garantissent (-iss-) au pluriel.'),
        },
      ),
      mc(
        P.choose,
        [
          b('Bien que l’automatisation suscite des craintes légitimes, une charte exigeant la vérification des sources protège à la fois la qualité et l’emploi.', 'Bien que l’automatisation suscite des craintes légitimes, une charte exigeant la vérification des sources protège à la fois la qualité et l’emploi.'),
          b('Malgré que l’automatisation fait peur aux salariés, les logiciels restent quand même utiles.', 'Malgré que l’automatisation fait peur aux salariés, les logiciels restent quand même utiles.'),
          b('Bien que l’automatisation fait peur aux gens, on doit l’utiliser sans la regarder.', 'Bien que l’automatisation fait peur aux gens, on doit l’utiliser sans la regarder.'),
          b('Puisque l’automatisation supprime tous les emplois, il faut former personne.', 'Puisque l’automatisation supprime tous les emplois, il faut former personne.'),
        ],
        {
          timer: 40,
          fr: 'Quelle phrase emploie correctement la concession pour synthétiser votre position B2 ?',
          explain: b('Bien que + subjunctive (suscite) paired with a concrete governance solution.', '« Bien que » + subjonctif (« suscite ») suivi d’une solution concrète de gouvernance.'),
        },
      ),
      mc(
        P.best,
        [
          'Plutôt que d’interdire aveuglément l’innovation, il conviendrait d’instaurer des chartes internes exigeant la vérification des sources et des formations continues.',
          'Il faut absolument supprimer tous les ordinateurs des bureaux afin d’empêcher toute erreur humaine.',
          'En conclusion, chaque salarié devrait copier-coller les réponses automatiques sans jamais les relire.',
          'Merci d’avance pour votre attention, amicalement, Julien Moreau.',
        ],
        {
          timer: 35,
          fr: 'Quelle conclusion achève le mieux une lettre B2 sur l’intelligence artificielle en entreprise ?',
          explain: b('Actionable B2 conditional recommendation pairing internal usage charters with ongoing staff training.', 'Recommandation B2 au conditionnel associant chartes internes et formation continue.'),
        },
      ),
      write(
        b('Graded TEF Assignment: Full 205-260 word reader letter', 'Devoir noté : lettre B2 complète (205-260 mots)'),
        b('Write your complete formal B2 TEF Section B reader letter responding to PROMPT_AI_WORK (should companies ban generative AI tools this year to prevent factual errors and protect qualified jobs?). Include: Madame, Monsieur, + hook & nuanced stance, 3 distinct concrete arguments (qualitative human time, shadow-AI data leak risk, competitiveness/training), 1 fair concession on errors & graduate anxiety + human-validation rebuttal, actionable charter & training proposal, and formal close.', 'Rédigez votre lettre formelle complète de section B (niveau B2) en réponse au sujet sur l’interdiction de l’IA générative en entreprise : Madame, Monsieur, + rappel du débat et thèse nuancée, trois arguments distincts illustrés (temps libéré pour le conseil humain, risque d’usages clandestins et fuite de données, compétitivité et formation), une concession loyale sur les erreurs et l’inquiétude des diplômés réfutée par le contrôle humain, proposition de charte et formation, puis formule finale.'),
        205,
        260,
        [
          b('Formal B2 reader-letter register throughout with zero prompt copy-paste', 'Registre B2 formel constant sans recopier l’énoncé'),
          b('Three non-overlapping workplace AI arguments + concrete Lyon or local example', 'Trois arguments distincts sur l’IA au bureau avec au moins un exemple concret'),
          b('Balanced concession + human-verification charter conclusion within 205-260 words', 'Concession loyale, charte de vérification humaine et longueur entre 205 et 260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article appelant à bannir l’intelligence artificielle générative des entreprises soulève des préoccupations légitimes concernant l’emploi et la fiabilité des documents. Néanmoins, une interdiction pure et simple me paraît irréaliste et contre-productive.\n\nTout d’abord, bien encadrés, ces assistants numériques libèrent les salariés des tâches répétitives sans véritable valeur ajoutée. Dans le service juridique d’une entreprise lyonnaise, par exemple, résumer rapidement de longs comptes rendus permet aux conseillers de consacrer davantage de temps précieux à l’accompagnement humain de leurs clients.\n\nEnsuite, prohiber officiellement ces logiciels encouragerait inévitablement des usages clandestins sur des téléphones personnels, augmentant ainsi les risques de fuite de données confidentielles hors des serveurs sécurisés.\n\nEnfin, priver les équipes de cette formation professionnelle compromettrait durablement la compétitivité des sociétés francophones face à des concurrents étrangers déjà habitués à maîtriser ces outils numériques au quotidien.\n\nIl est indéniable que des réponses automatiques non vérifiées engendrent parfois des erreurs graves et inquiètent légitimement les jeunes diplômés quant à leur avenir. C’est oublier toutefois que la validation humaine reste absolument indispensable et crée même de nouvelles fonctions de contrôle et de relecture critique.\n\nPlutôt que d’interdire aveuglément l’innovation, il conviendrait donc d’instaurer des chartes internes exigeant la vérification systématique des sources et des formations continues pour tous les salariés.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nJulien Moreau',
        {
          phrases: ['Votre récent article appelant à bannir…', 'Tout d’abord, bien encadrés…', 'Il est indéniable que des réponses…', 'Plutôt que d’interdire aveuglément…'],
          modelNote: b('221 whitespace words (232 apostrophe-split): 3 distinct B2 pillars, realistic Lyon legal-team example, shadow-AI insight, and clear governance conclusion.', '221 mots (232 avec apostrophes) : trois axes B2 nets, exemple concret à Lyon, risque d’usages cachés et conclusion sur la charte interne.'),
        },
      ),
    ],
    [
      b('Frame workplace AI debates around regulation vs prohibition rather than naive praise or panic.', 'Abordez l’IA au travail par l’opposition encadrement / interdiction plutôt que par l’enthousiasme naïf ou la peur.'),
      b('Highlight concrete operational risks of bans, such as shadow usage on unsecure personal phones.', 'Montrez les effets pervers d’une interdiction, comme les fuites sur appareils personnels.'),
      b('Close with concrete corporate actions: internal charters, secure servers, mandatory source checking, and staff training.', 'Concluez par des mesures applicables : charte interne, serveurs sécurisés, vérification des sources et formation.'),
    ],
    [
      ['prohiber', b('to prohibit / ban officially', 'interdire par une règle formelle')],
      ['les jeunes diplômés', b('recent graduates', 'jeunes arrivant sur le marché du travail')],
      ['quant à leur avenir', b('as for their future', 'en ce qui concerne leur avenir professionnel')],
      ['la vérification systématique', b('systematic verification', 'contrôle régulier sans exception')],
    ],
  ),
];

export default lessons;

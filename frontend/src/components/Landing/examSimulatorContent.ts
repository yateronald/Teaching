import type { Lang } from './landingContent';
import type { BillingPeriod } from '../../learn/account/billingApi';

export type PaperKey = 'eo' | 'ee' | 'co' | 'ce';
export type SupportedExamKey = 'tcf-canada' | 'tef-canada' | 'tcf-quebec';

export interface DialogueTurn {
  speaker: 'examiner' | 'candidate';
  initials: string;
  name: string;
  text: string;
}

export interface ListeningOption {
  key: string;
  text: string;
  correct?: boolean;
}

export interface WorkbenchPaper {
  key: PaperKey;
  shortLabel: string;
  tabLabel: string;
  title: string;
  timing: string;
  formatLine: string;
  promptHeading: string;
  promptText: string;
  workspaceLabel: string;
  workspaceLines: string[];
  metricLabel: string;
  metricValue: string;
  scoreValue: string;
  scoreMax: string;
  cefr: string;
  clb: string;
  clbStep: number;
  criteria: { label: string; score: number; outOf: number }[];
  takeaway: string;
  eoDialogue?: DialogueTurn[];
  eeExcerpt?: string[];
  eeWordTarget?: string;
  coAudioProgress?: number;
  coAudioTime?: string;
  coOptions?: ListeningOption[];
  coNote?: string;
  cePassageBefore?: string;
  cePassageHighlight?: string;
  cePassageAfter?: string;
  cePaceNote?: string;
}

export interface SupportedExamSpec {
  key: SupportedExamKey;
  label: string;
  summary: string;
  columns: [string, string, string, string, string];
  rows: [string, string, string, string, string][];
}

export interface ExamSimulatorPageCopy {
  meta: { title: string; description: string; ogAlt: string };
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  heroTitle: string;
  heroSub: string;
  heroCtaPlans: string;
  heroCtaPortal: string;
  heroCtaDemo: string;
  workbenchTitle: string;
  workbenchScoreTitle: string;
  studioUrlLabel: string;
  clbScalePrefix: string;
  studioPhotoAlt: string;
  audioSinglePlay: string;
  accentBarLabel: string;
  faqContactPrompt: string;
  finaleTitle: string;
  finaleSub: string;
  papers: WorkbenchPaper[];
  examsTitle: string;
  examsSub: string;
  supportedExams: SupportedExamSpec[];
  creditsTitle: string;
  creditsSub: string;
  creditBlocks: {
    title: string;
    highlight: string;
    body: string;
    points: string[];
  }[];
  plansTitle: string;
  plansSubLive: string;
  plansSubPaused: string;
  freeCoursesNotice: string;
  pausedTitle: string;
  pausedDesc: string;
  pausedCta: string;
  openPortalCta: string;
  openingPortal: string;
  extendPassLink: string;
  alreadyAccount: string;
  signInLink: string;
  comparePremiumNote: string;
  comparePremiumLink: string;
  unlimitedComprehension: string;
  aiCreditsLabel: (ee: number, eo: number) => string;
  durationDays: (days: number) => string;
  saveLabel: (pct: number) => string;
  periodCtaSignedOut: string;
  periodCtaSignedIn: string;
  periodCtaExtend: string;
  includedViaPremium: string;
  periodNames: Record<BillingPeriod, string>;
  stepsTitle: string;
  stepsSub: string;
  steps: { title: string; desc: string }[];
  faqTitle: string;
  faqSub: string;
  faqs: { q: string; a: string }[];
}

const en: ExamSimulatorPageCopy = {
  meta: {
    title: 'TCF & TEF Exam Simulator | Timed Mock Exams & Instant Scoring',
    description:
      'Practice speaking, writing, listening, and reading in real TCF Canada and TEF Canada conditions. Unlimited CO & CE series, scored EE & EO simulations, instant portal activation.',
    ogAlt: 'Learn French with Natives Exam Simulator preview across speaking, writing, listening, and reading',
  },
  breadcrumbHome: 'Home',
  breadcrumbCurrent: 'Exam simulator',
  heroTitle: 'Rehearse the real TCF and TEF before test day.',
  heroSub:
    'Timed Speaking, Writing, Listening, and Reading simulations with instant examiner diagnostic feedback and CEFR to CLB mapping.',
  heroCtaPlans: 'See simulator passes',
  heroCtaPortal: 'Open Exam Simulator Portal',
  heroCtaDemo: 'Request demo access',
  workbenchTitle: 'Explore all four papers inside the Exam Portal',
  workbenchScoreTitle: 'Diagnostic breakdown',
  studioUrlLabel: 'TCF / TEF Exam Portal · Timed simulation',
  clbScalePrefix: 'CLB',
  studioPhotoAlt: 'Candidate preparing for TCF and TEF listening and writing simulations with headphones at a desk',
  audioSinglePlay: 'Single play · 1x',
  accentBarLabel: 'French accents',
  faqContactPrompt: 'Need help choosing a pass or activating school access?',
  finaleTitle: 'Know your real CLB score before booking the official exam.',
  finaleSub: 'Practice under official timings across all four papers and walk into test day prepared.',
  papers: [
    {
      key: 'eo',
      shortLabel: 'Speaking (EO)',
      tabLabel: 'EO · Speaking',
      title: 'Speaking with an AI examiner',
      timing: '12 min · 3 tasks',
      formatLine: 'Real-time interview, role-play, and structured argument',
      promptHeading: 'Task 2 role-play cue',
      promptText:
        'Vous travaillez dans un cabinet à Montréal et souhaitez passer au télétravail deux jours par semaine. Vous posez des questions à votre responsable sur les modalités et la coordination d’équipe.',
      workspaceLabel: 'Live session transcript sample',
      workspaceLines: [
        'Examiner: Bonjour, vous avez trois minutes pour me poser vos questions sur ce dispositif.',
        'Candidate: Bonjour ! D’abord, est-ce que les jours de télétravail doivent être fixes toute l’année ?',
        'Examiner: En principe nous demandons le mardi au bureau. Que proposez-vous en cas d’imprévu ?',
      ],
      eoDialogue: [
        {
          speaker: 'examiner',
          initials: 'EX',
          name: 'Examiner',
          text: 'Bonjour, vous avez trois minutes pour me poser vos questions sur ce dispositif.',
        },
        {
          speaker: 'candidate',
          initials: 'CA',
          name: 'Candidate',
          text: 'Bonjour ! D’abord, est-ce que les jours de télétravail doivent être fixes toute l’année ?',
        },
        {
          speaker: 'examiner',
          initials: 'EX',
          name: 'Examiner',
          text: 'En principe nous demandons le mardi au bureau. Que proposez-vous en cas d’imprévu ?',
        },
      ],
      metricLabel: 'Elapsed timer',
      metricValue: '04:18 / 05:30',
      scoreValue: '13',
      scoreMax: '/20',
      cefr: 'CEFR B2',
      clb: 'CLB 8',
      clbStep: 8,
      criteria: [
        { label: 'Task fulfilment & interaction', score: 14, outOf: 20 },
        { label: 'Coherence & argument flow', score: 13, outOf: 20 },
        { label: 'Vocabulary precision', score: 12.5, outOf: 20 },
        { label: 'Grammar accuracy', score: 12, outOf: 20 },
        { label: 'Pronunciation & fluency', score: 13, outOf: 20 },
      ],
      takeaway: 'Strong register and natural follow-up questions. Next step to CLB 9: vary conditional nuances.',
    },
    {
      key: 'ee',
      shortLabel: 'Writing (EE)',
      tabLabel: 'EE · Writing',
      title: 'Writing under a 60-minute clock',
      timing: '60 min · 3 tasks',
      formatLine: 'Built-in French accent bar, live word targets, auto-save',
      promptHeading: 'Task 3 synthesis & viewpoint (120 to 180 words)',
      promptText:
        'Deux articles présentent la semaine de quatre jours dans les entreprises canadiennes. Résumez les deux positions, puis défendez votre avis avec deux arguments précis.',
      workspaceLabel: 'Timed editor workspace',
      workspaceLines: [
        'La réduction du temps de travail hebdomadaire suscite un débat croissant au Canada.',
        'Selon le premier document, la semaine de quatre jours réduit l’épuisement professionnel et stabilise les équipes...',
        'En revanche, le second texte souligne les défis logistiques pour les services accueillant du public.',
      ],
      eeExcerpt: [
        'La réduction du temps de travail hebdomadaire suscite un débat croissant au Canada.',
        'Selon le premier document, la semaine de quatre jours réduit l’épuisement professionnel et stabilise les équipes dans les secteurs tendus.',
        'En revanche, le second texte souligne les défis logistiques pour les services accueillant du public tout au long de la semaine.',
      ],
      eeWordTarget: 'Target range: 120 to 180 words · Auto-saved 4s ago',
      metricLabel: 'Word counter',
      metricValue: '164 words saved',
      scoreValue: '14',
      scoreMax: '/20',
      cefr: 'CEFR B2+',
      clb: 'CLB 8',
      clbStep: 8,
      criteria: [
        { label: 'Instructions & target range', score: 15, outOf: 20 },
        { label: 'Paragraph cohesion', score: 14, outOf: 20 },
        { label: 'Lexical variety', score: 13.5, outOf: 20 },
        { label: 'Syntactic accuracy', score: 13, outOf: 20 },
        { label: 'Tone & discourse markers', score: 14.5, outOf: 20 },
      ],
      takeaway: 'Balanced synthesis across both sources. Next priority: strengthen concession connectors in paragraph 3.',
    },
    {
      key: 'co',
      shortLabel: 'Listening (CO)',
      tabLabel: 'CO · Listening',
      title: 'Timed listening comprehension series',
      timing: '35 min · 39 items',
      formatLine: 'Single-play audio discipline, instant answer rationale',
      promptHeading: 'Part B everyday announcement item #18',
      promptText:
        'Audio cue played once: message from the municipal library adjusting weekend reservation rules and pickup lockers.',
      workspaceLabel: 'Reviewed response & distractor check',
      workspaceLines: [
        'Selected option C: Les réservations effectuées après vendredi midi sont retirables dans les casiers extérieurs.',
        'Distractor A excluded: le tarif de retard reste inchangé cette année.',
        'Included unlimited retakes across all CO training series in your pass.',
      ],
      coAudioProgress: 62,
      coAudioTime: '00:26 / 00:42',
      coOptions: [
        { key: 'A', text: 'Les frais de retard augmentent pour tous les abonnés dès samedi.' },
        { key: 'B', text: 'La médiathèque ferme définitivement son accueil le vendredi soir.' },
        {
          key: 'C',
          text: 'Les réservations effectuées après vendredi midi sont retirables dans les casiers extérieurs.',
          correct: true,
        },
      ],
      coNote: 'Distractor A excluded: le tarif de retard reste inchangé cette année. Unlimited CO series included.',
      metricLabel: 'Series progress',
      metricValue: '31 / 39 correct',
      scoreValue: '512',
      scoreMax: '/699',
      cefr: 'CEFR B2',
      clb: 'CLB 8',
      clbStep: 8,
      criteria: [
        { label: 'Main idea detection', score: 16, outOf: 20 },
        { label: 'Implicit speaker attitude', score: 14, outOf: 20 },
        { label: 'Fast numerical & schedule cues', score: 15, outOf: 20 },
        { label: 'Academic / radio register', score: 13, outOf: 20 },
      ],
      takeaway: 'Consistently above CLB 7 threshold. Focus revision on fast opinion shifts in items 31 to 39.',
    },
    {
      key: 'ce',
      shortLabel: 'Reading (CE)',
      tabLabel: 'CE · Reading',
      title: 'Structured reading comprehension drills',
      timing: '60 min · 39 items',
      formatLine: 'Progressive A1 to C2 texts with clause-level highlights',
      promptHeading: 'Administrative & press passage #27',
      promptText:
        'Un programme pilote d’aménagement urbain remplace plusieurs artères par des zones piétonnes saisonnières dès mai.',
      workspaceLabel: 'Highlighted textual evidence',
      workspaceLines: [
        'Verified match: « Les commerçants conservent une fenêtre de livraison quotidienne entre 6 h et 9 h 30. »',
        'Timing pace: 1 min 18 sec average per item, 9 minutes ahead of strict limit.',
        'Included unlimited CE exam series in your simulator pass.',
      ],
      cePassageBefore: 'Dans le cadre du réaménagement estival du centre-ville, la circulation automobile est suspendue en journée. Toutefois, ',
      cePassageHighlight: 'les commerçants conservent une fenêtre de livraison quotidienne entre 6 h et 9 h 30',
      cePassageAfter: ' afin d’assurer l’approvisionnement des boutiques de quartier sans perturber l’affluence piétonne.',
      cePaceNote: '1 min 18 s average per question · Unlimited CE exam series included in your pass.',
      metricLabel: 'Pace buffer',
      metricValue: '+09:10 left',
      scoreValue: '524',
      scoreMax: '/699',
      cefr: 'CEFR B2',
      clb: 'CLB 8',
      clbStep: 8,
      criteria: [
        { label: 'Practical & workplace documents', score: 17, outOf: 20 },
        { label: 'Inference & journalist stance', score: 15, outOf: 20 },
        { label: 'Logical connector tracking', score: 14, outOf: 20 },
        { label: 'High-difficulty C1 items pace', score: 13, outOf: 20 },
      ],
      takeaway: 'Comfortable CLB 8 score pace. Practice C1 editorial nuances to secure CLB 9 margin.',
    },
  ],
  examsTitle: 'Built to match official TCF and TEF paper standards',
  examsSub: 'Switch between exam tracks to verify exact timings, item structures, and Canadian immigration CLB benchmarks.',
  supportedExams: [
    {
      key: 'tcf-canada',
      label: 'TCF Canada',
      summary: 'IRCC Express Entry and Canadian citizenship benchmark structure across all 4 mandatory papers.',
      columns: ['Paper', 'Timing', 'Structure', 'Official Scale', 'CLB 7 Target'],
      rows: [
        ['Listening (CO)', '35 min', '39 multiple-choice items', '100 to 699', '458 to 502'],
        ['Reading (CE)', '60 min', '39 multiple-choice items', '100 to 699', '453 to 498'],
        ['Writing (EE)', '60 min', '3 structured writing tasks', '0 to 20', '10 to 11 / 20'],
        ['Speaking (EO)', '12 min', '3 progressive speaking tasks', '0 to 20', '10 to 11 / 20'],
      ],
    },
    {
      key: 'tef-canada',
      label: 'TEF Canada',
      summary: 'CCI Paris format aligned with Canadian immigration Express Entry and provincial nomination targets.',
      columns: ['Paper', 'Timing', 'Structure', 'Official Scale', 'CLB 7 Target'],
      rows: [
        ['Listening (CO)', '40 min', '40 multiple-choice items', '0 to 699', '434 to 461'],
        ['Reading (CE)', '60 min', '40 multiple-choice items', '0 to 699', '434 to 461'],
        ['Writing (EE)', '60 min', '2 timed sections (Section A + B)', '0 to 699', '428 to 471'],
        ['Speaking (EO)', '15 min', 'Section A inquiry + Section B persuasion', '0 to 699', '456 to 493'],
      ],
    },
    {
      key: 'tcf-quebec',
      label: 'TCF Québec & TEFAQ',
      summary: 'Focused preparation matching Quebec immigration French proficiency modules and oral priority thresholds.',
      columns: ['Paper', 'Timing', 'Structure', 'Official Scale', 'Level Target'],
      rows: [
        ['Listening (CO)', '35 min', '39 timed audio items', '100 to 699', 'B2 (400 to 499)'],
        ['Speaking (EO)', '12 min', 'Interactive role-play & viewpoint', '0 to 20', 'B2 (10+ / 20)'],
        ['Reading (CE)', '60 min', 'Optional module practice included', '100 to 699', 'B2 (400+)'],
        ['Writing (EE)', '60 min', 'Optional module tasks included', '0 to 20', 'B2 (10+ / 20)'],
      ],
    },
  ],
  creditsTitle: 'Clear rules for Comprehension series and AI credits',
  creditsSub: 'Practice Listening and Reading freely as often as needed while reserving AI correction credits for complete Writing and Speaking mock evaluations.',
  creditBlocks: [
    {
      title: 'Unlimited Listening (CO) and Reading (CE)',
      highlight: 'Unrestricted across active pass',
      body: 'Every Exam Simulator pass includes unlimited access to timed Listening and Reading exam series with complete rationales and instant scoring.',
      points: [
        'Run full 39-item timed papers whenever you want without spending credits.',
        'Inspect answer rationales, distractors, and CEFR/CLB score estimates right away.',
      ],
    },
    {
      title: 'Upfront AI credits for Writing (EE) and Speaking (EO)',
      highlight: '1 credit per scored simulation',
      body: 'Each Writing or Speaking pass spends 1 matching AI credit to evaluate all tasks, compute your estimated /20 score and CLB tier, and log improvement priorities.',
      points: [
        'Exam Simulator Only unlocks the full EE and EO credit pack for your pass duration immediately upon payment.',
        'Account protection caps portal login at up to 2 active devices at once.',
      ],
    },
  ],
  plansTitle: 'Choose your Exam Simulator pass',
  plansSubLive: 'Unlock only the Exam Simulator Portal right away. Paid guided courses remain separate unless you choose Premium.',
  plansSubPaused: 'Self-serve Exam Simulator online checkout is currently paused while administrators schedule guided demos.',
  freeCoursesNotice:
    'Website courses are currently open for free, so only standalone Exam Simulator Portal passes are billed here.',
  pausedTitle: 'Direct pass purchases are currently paused',
  pausedDesc:
    'An administrator can grant you demo access or activate your Exam Simulator pass manually after reviewing your target exam date.',
  pausedCta: 'Request demo access',
  openPortalCta: 'Open Exam Simulator Portal',
  openingPortal: 'Opening portal...',
  extendPassLink: 'Extend this pass',
  alreadyAccount: 'Already have an account?',
  signInLink: 'Sign in with email or Google',
  comparePremiumNote: 'Want all 844+ guided French courses included too?',
  comparePremiumLink: 'Compare Standard and Premium',
  unlimitedComprehension: 'Unlimited CO & CE exam series',
  aiCreditsLabel: (ee, eo) => `${ee} EE + ${eo} EO AI credits unlocked immediately`,
  durationDays: (days) => `${days} days portal validity`,
  saveLabel: (pct) => `Save ${pct}%`,
  periodCtaSignedOut: 'Get pass',
  periodCtaSignedIn: 'Buy pass',
  periodCtaExtend: 'Extend pass',
  includedViaPremium: 'Already active via your plan',
  periodNames: {
    monthly: '1 Month',
    quarterly: '3 Months',
    semiannual: '6 Months',
    yearly: '12 Months',
  },
  stepsTitle: 'From signup to your first mock exam in under three minutes',
  stepsSub: 'No waiting for manual scheduling when online Exam Simulator passes are open.',
  steps: [
    {
      title: 'Pick your pass duration',
      desc: 'Select 1, 3, 6, or 12 months based on your exam date and sign in or create an account with email or Google.',
    },
    {
      title: 'Complete secure checkout',
      desc: 'Pay via card or Mobile Money on Paystack and receive your official PDF invoice automatically.',
    },
    {
      title: 'Enter the Exam Portal immediately',
      desc: 'Your Exam Simulator access and EE/EO AI credits activate on the spot. Signing in as an exam subscriber opens the portal directly.',
    },
  ],
  faqTitle: 'Exam Simulator questions',
  faqSub: 'Exact answers on simulation scoring, AI credits, course scope, and device rules.',
  faqs: [
    {
      q: 'Does an Exam Simulator Only pass unlock the paid online French courses?',
      a: 'No. Exam Simulator Only gives dedicated access to the TCF and TEF Exam Simulator Portal (CO, CE, EE, EO) plus AI grading credits. Guided paid courses (844+ modules and certificates) remain separate unless Website Courses are open for free or you subscribe to Standard or Premium.',
    },
    {
      q: 'How are EE and EO AI credits delivered on 6-month or 12-month Exam Simulator passes?',
      a: 'For standalone Exam Simulator Only passes, the full EE and EO AI credit allotment configured for your chosen pass (1, 3, 6, or 12 months) is credited immediately after payment confirmation.',
    },
    {
      q: 'If all courses on the website are free, can I use the Exam Simulator for free?',
      a: 'No. Free website mode opens course lessons for everyone, but the TCF and TEF Exam Simulator Portal and AI scoring always require an active Exam Simulator Only pass, a Premium subscription, or teacher/admin authorization.',
    },
    {
      q: 'How do I log in after purchasing an Exam Simulator pass?',
      a: 'Always sign in through the website Learner Login (/learn/sign-in/) using your email or Google. Subscribers on an Exam Simulator Only pass are automatically redirected into the Exam Simulator Portal.',
    },
    {
      q: 'How accurate are the estimated /20 and CLB scores?',
      a: 'Simulations apply official task timing and 5-criterion diagnostic rubrics to map your practice performance to CEFR (A1 to C2) and Canadian CLB/NCLC tiers. Scores remain practice estimates and official results are awarded exclusively by accredited exam centers.',
    },
    {
      q: 'Can I use my Exam Simulator access on both my laptop and phone?',
      a: 'Yes. You can keep up to 2 active devices signed in simultaneously on the Exam Simulator Portal and manage device takeovers safely if you switch computers.',
    },
  ],
};

const fr: ExamSimulatorPageCopy = {
  meta: {
    title: 'Simulateur TCF & TEF | Examens blancs chronométrés et correction IA',
    description:
      'Entraînez-vous dans les conditions réelles du TCF Canada et TEF Canada : séries CO et CE illimitées, simulations EE et EO notées avec équivalence CECR et NCLC.',
    ogAlt: 'Aperçu du Simulateur d’examen Learn French with Natives sur les quatre épreuves',
  },
  breadcrumbHome: 'Accueil',
  breadcrumbCurrent: 'Simulateur d’examen',
  heroTitle: 'Vivez le vrai TCF et TEF avant le jour J.',
  heroSub:
    'Simulations chronométrées à l’oral, à l’écrit, en écoute et en lecture avec grille d’évaluation et conversion CECR / NCLC.',
  heroCtaPlans: 'Voir les pass Simulateur',
  heroCtaPortal: 'Ouvrir le Portail Simulateur',
  heroCtaDemo: 'Demander un accès démo',
  workbenchTitle: 'Explorez les quatre épreuves dans le Portail Simulateur',
  workbenchScoreTitle: 'Détail du diagnostic',
  studioUrlLabel: 'Portail Simulateur TCF / TEF · Session chronométrée',
  clbScalePrefix: 'NCLC',
  studioPhotoAlt: 'Candidate préparant les simulations TCF et TEF avec casque à son bureau',
  audioSinglePlay: 'Écoute unique · 1x',
  accentBarLabel: 'Accents français',
  faqContactPrompt: 'Besoin d’aide pour choisir un pass ou activer un accès ?',
  finaleTitle: 'Connaissez votre vrai niveau NCLC avant de réserver l’examen.',
  finaleSub: 'Entraînez-vous dans les conditions officielles sur les quatre épreuves et arrivez prêt le jour J.',
  papers: [
    {
      key: 'eo',
      shortLabel: 'Expression orale (EO)',
      tabLabel: 'EO · Oral',
      title: 'Échange oral avec un examinateur IA',
      timing: '12 min · 3 tâches',
      formatLine: 'Entretien dirigé, jeu de rôle en direct et argumentation',
      promptHeading: 'Consigne Tâche 2 (jeu de rôle)',
      promptText:
        'Vous travaillez dans un cabinet à Montréal et souhaitez passer au télétravail deux jours par semaine. Vous interrogez votre responsable sur l’organisation.',
      workspaceLabel: 'Extrait de la session orale',
      workspaceLines: [
        'Examinateur : Bonjour, vous avez trois minutes pour me poser vos questions sur ce dispositif.',
        'Candidat : Bonjour ! D’abord, est-ce que les jours de télétravail doivent être fixes toute l’année ?',
        'Examinateur : Nous demandons le mardi au bureau. Que proposez-vous en cas d’imprévu ?',
      ],
      eoDialogue: [
        {
          speaker: 'examiner',
          initials: 'EX',
          name: 'Examinateur',
          text: 'Bonjour, vous avez trois minutes pour me poser vos questions sur ce dispositif.',
        },
        {
          speaker: 'candidate',
          initials: 'CA',
          name: 'Candidat',
          text: 'Bonjour ! D’abord, est-ce que les jours de télétravail doivent être fixes toute l’année ?',
        },
        {
          speaker: 'examiner',
          initials: 'EX',
          name: 'Examinateur',
          text: 'Nous demandons le mardi au bureau. Que proposez-vous en cas d’imprévu ?',
        },
      ],
      metricLabel: 'Chronomètre',
      metricValue: '04:18 / 05:30',
      scoreValue: '13',
      scoreMax: '/20',
      cefr: 'CECR B2',
      clb: 'NCLC 8',
      clbStep: 8,
      criteria: [
        { label: 'Respect de la consigne et interaction', score: 14, outOf: 20 },
        { label: 'Cohérence et progression', score: 13, outOf: 20 },
        { label: 'Précision du vocabulaire', score: 12.5, outOf: 20 },
        { label: 'Maîtrise grammaticale', score: 12, outOf: 20 },
        { label: 'Prononciation et fluidité', score: 13, outOf: 20 },
      ],
      takeaway: 'Bon registre et relances naturelles. Prochain cap NCLC 9 : nuancer davantage les hypothèses.',
    },
    {
      key: 'ee',
      shortLabel: 'Expression écrite (EE)',
      tabLabel: 'EE · Écrit',
      title: 'Rédaction chronométrée en 60 minutes',
      timing: '60 min · 3 tâches',
      formatLine: 'Clavier accents français, compteur de mots et sauvegarde continue',
      promptHeading: 'Tâche 3 : synthèse et point de vue (120 à 180 mots)',
      promptText:
        'Deux articles présentent la semaine de quatre jours dans les entreprises canadiennes. Résumez les deux positions puis défendez votre avis.',
      workspaceLabel: 'Espace d’écriture chronométré',
      workspaceLines: [
        'La réduction du temps de travail hebdomadaire suscite un débat croissant au Canada.',
        'Selon le premier document, la semaine de quatre jours limite l’épuisement professionnel et stabilise les équipes...',
        'À l’inverse, le second texte souligne les contraintes logistiques pour les services accueillant du public.',
      ],
      eeExcerpt: [
        'La réduction du temps de travail hebdomadaire suscite un débat croissant au Canada.',
        'Selon le premier document, la semaine de quatre jours limite l’épuisement professionnel et stabilise les équipes dans les secteurs sous tension.',
        'À l’inverse, le second texte souligne les contraintes logistiques pour les services accueillant du public toute la semaine.',
      ],
      eeWordTarget: 'Cible : 120 à 180 mots · Sauvegarde automatique il y a 4 s',
      metricLabel: 'Mots enregistrés',
      metricValue: '164 mots',
      scoreValue: '14',
      scoreMax: '/20',
      cefr: 'CECR B2+',
      clb: 'NCLC 8',
      clbStep: 8,
      criteria: [
        { label: 'Consigne et longueur visée', score: 15, outOf: 20 },
        { label: 'Cohésion des paragraphes', score: 14, outOf: 20 },
        { label: 'Richesse lexicale', score: 13.5, outOf: 20 },
        { label: 'Correction syntaxique', score: 13, outOf: 20 },
        { label: 'Registre et connecteurs', score: 14.5, outOf: 20 },
      ],
      takeaway: 'Synthèse fidèle des deux documents. Priorité : renforcer les marqueurs de concession.',
    },
    {
      key: 'co',
      shortLabel: 'Compréhension orale (CO)',
      tabLabel: 'CO · Écoute',
      title: 'Séries complètes de compréhension orale',
      timing: '35 min · 39 questions',
      formatLine: 'Écoute unique chronométrée et explication détaillée par question',
      promptHeading: 'Extrait Partie B : annonce pratique n° 18',
      promptText:
        'Diffusion audio unique : message de la médiathèque précisant les nouveaux horaires des casiers de retrait du week-end.',
      workspaceLabel: 'Correction et justification',
      workspaceLines: [
        'Réponse validée C : Les réservations effectuées après vendredi midi restent accessibles dans les casiers extérieurs.',
        'Piège A écarté : le montant des pénalités de retard n’augmente pas cette année.',
        'Séries CO illimitées incluses pendant toute la durée de votre pass.',
      ],
      coAudioProgress: 62,
      coAudioTime: '00:26 / 00:42',
      coOptions: [
        { key: 'A', text: 'Les frais de retard augmentent dès samedi pour tous les abonnés.' },
        { key: 'B', text: 'La médiathèque ferme définitivement son accueil le vendredi soir.' },
        {
          key: 'C',
          text: 'Les réservations effectuées après vendredi midi restent accessibles dans les casiers extérieurs.',
          correct: true,
        },
      ],
      coNote: 'Piège A écarté : le montant des pénalités reste inchangé cette année. Séries CO illimitées incluses.',
      metricLabel: 'Score de série',
      metricValue: '31 / 39 justes',
      scoreValue: '512',
      scoreMax: '/699',
      cefr: 'CECR B2',
      clb: 'NCLC 8',
      clbStep: 8,
      criteria: [
        { label: 'Repérage de l’idée principale', score: 16, outOf: 20 },
        { label: 'Attitude implicite du locuteur', score: 14, outOf: 20 },
        { label: 'Chiffres et repères rapides', score: 15, outOf: 20 },
        { label: 'Extraits radio et débats C1', score: 13, outOf: 20 },
      ],
      takeaway: 'Résultat solide au-dessus du NCLC 7. Travaillez les nuances d’opinion entre les questions 31 et 39.',
    },
    {
      key: 'ce',
      shortLabel: 'Compréhension écrite (CE)',
      tabLabel: 'CE · Lecture',
      title: 'Entraînement structuré en lecture',
      timing: '60 min · 39 questions',
      formatLine: 'Textes progressifs de A1 à C2 avec indices surlignés',
      promptHeading: 'Article et note pratique n° 27',
      promptText:
        'Un programme pilote d’aménagement urbain transforme plusieurs artères en zones piétonnes saisonnières dès le mois de mai.',
      workspaceLabel: 'Preuve repérée dans le texte',
      workspaceLines: [
        'Extrait clé : « Les commerçants conservent une fenêtre de livraison quotidienne entre 6 h et 9 h 30. »',
        'Rythme moyen : 1 min 18 s par question, 9 minutes d’avance sur le chrono.',
        'Séries CE illimitées incluses pendant toute la durée de votre pass.',
      ],
      cePassageBefore: 'Dans le cadre du réaménagement estival du centre-ville, la circulation automobile est suspendue en journée. Toutefois, ',
      cePassageHighlight: 'les commerçants conservent une fenêtre de livraison quotidienne entre 6 h et 9 h 30',
      cePassageAfter: ' afin d’assurer l’approvisionnement des boutiques sans gêner les piétons.',
      cePaceNote: 'Rythme moyen : 1 min 18 s par question · Séries CE illimitées incluses dans votre pass.',
      metricLabel: 'Avance chrono',
      metricValue: '+09:10',
      scoreValue: '524',
      scoreMax: '/699',
      cefr: 'CECR B2',
      clb: 'NCLC 8',
      clbStep: 8,
      criteria: [
        { label: 'Documents pratiques et courriels', score: 17, outOf: 20 },
        { label: 'Inférences et intention de l’auteur', score: 15, outOf: 20 },
        { label: 'Logique et connecteurs', score: 14, outOf: 20 },
        { label: 'Textes denses niveau C1', score: 13, outOf: 20 },
      ],
      takeaway: 'Excellente gestion du temps. Visez les nuances d’éditorial pour sécuriser NCLC 9.',
    },
  ],
  examsTitle: 'Calibré sur les formats officiels TCF et TEF',
  examsSub: 'Sélectionnez votre examen pour consulter les durées officielles, le nombre d’épreuves et le seuil NCLC 7.',
  supportedExams: [
    {
      key: 'tcf-canada',
      label: 'TCF Canada',
      summary: 'Format complet requis par IRCC pour Entrée express et la citoyenneté canadienne.',
      columns: ['Épreuve', 'Durée', 'Structure', 'Barème officiel', 'Cible NCLC 7'],
      rows: [
        ['Compréhension orale (CO)', '35 min', '39 QCM à écoute unique', '100 à 699', '458 à 502'],
        ['Compréhension écrite (CE)', '60 min', '39 QCM progressifs', '100 à 699', '453 à 498'],
        ['Expression écrite (EE)', '60 min', '3 tâches progressives', '0 à 20', '10 à 11 / 20'],
        ['Expression orale (EO)', '12 min', '3 tâches en face à face', '0 à 20', '10 à 11 / 20'],
      ],
    },
    {
      key: 'tef-canada',
      label: 'TEF Canada',
      summary: 'Format CCI Paris aligné sur les barèmes fédéraux Entrée express et programmes provinciaux.',
      columns: ['Épreuve', 'Durée', 'Structure', 'Barème officiel', 'Cible NCLC 7'],
      rows: [
        ['Compréhension orale (CO)', '40 min', '40 QCM progressifs', '0 à 699', '434 à 461'],
        ['Compréhension écrite (CE)', '60 min', '40 QCM progressifs', '0 à 699', '434 à 461'],
        ['Expression écrite (EE)', '60 min', '2 sections (A + B)', '0 à 699', '428 à 471'],
        ['Expression orale (EO)', '15 min', 'Section A + Section B', '0 à 699', '456 à 493'],
      ],
    },
    {
      key: 'tcf-quebec',
      label: 'TCF Québec & TEFAQ',
      summary: 'Préparation ciblée pour les seuils du Québec avec priorité sur l’oral et la compréhension.',
      columns: ['Épreuve', 'Durée', 'Structure', 'Barème officiel', 'Cible Niveau B2'],
      rows: [
        ['Compréhension orale (CO)', '35 min', '39 QCM chronométrés', '100 à 699', 'B2 (400 à 499)'],
        ['Expression orale (EO)', '12 min', 'Jeu de rôle et argumentation', '0 à 20', 'B2 (10+ / 20)'],
        ['Compréhension écrite (CE)', '60 min', 'Séries complémentaires incluses', '100 à 699', 'B2 (400+)'],
        ['Expression écrite (EE)', '60 min', 'Sujets complémentaires inclus', '0 à 20', 'B2 (10+ / 20)'],
      ],
    },
  ],
  creditsTitle: 'Un fonctionnement clair entre séries illimitées et crédits IA',
  creditsSub: 'Travaillez la compréhension orale et écrite librement, et utilisez vos crédits IA lorsque vous lancez une évaluation EE ou EO complète.',
  creditBlocks: [
    {
      title: 'Compréhension orale (CO) et écrite (CE) illimitées',
      highlight: 'Inclus sans limite pendant votre pass',
      body: 'Chaque pass Simulateur ouvre librement les séries chronométrées CO et CE avec corrigé instantané et estimation de score.',
      points: [
        'Enchaînez les sujets complets à votre rythme sans consommer de crédit.',
        'Identifiez immédiatement les pièges fréquents et votre palier NCLC.',
      ],
    },
    {
      title: 'Crédits IA débloqués dès l’achat pour l’EE et l’EO',
      highlight: '1 crédit par simulation évaluée',
      body: 'Chaque simulation complète en Expression écrite ou Expression orale utilise 1 crédit correspondant pour corriger vos réponses et générer votre bilan détaillé.',
      points: [
        'La formule Simulateur seul verse la totalité des crédits EE et EO prévus dès la validation du paiement.',
        'Chaque compte est protégé par une limite de 2 appareils connectés simultanément sur le portail.',
      ],
    },
  ],
  plansTitle: 'Choisissez votre pass Simulateur d’examen',
  plansSubLive: 'Accès immédiat au Portail Simulateur uniquement. Les cours guidés du site restent séparés sauf si vous choisissez Premium.',
  plansSubPaused: 'L’achat en ligne des pass Simulateur est temporairement en pause pendant la planification des accès démo.',
  freeCoursesNotice:
    'Les cours du site sont actuellement gratuits pour tous ; ce pass concerne uniquement le Portail Simulateur d’examen TCF et TEF.',
  pausedTitle: 'L’achat direct des pass Simulateur est actuellement en pause',
  pausedDesc:
    'Contactez notre équipe pour demander une séance découverte ou l’ouverture manuelle de votre accès selon la date de votre examen.',
  pausedCta: 'Demander un accès démo',
  openPortalCta: 'Ouvrir le Portail Simulateur',
  openingPortal: 'Ouverture du portail...',
  extendPassLink: 'Prolonger ce pass',
  alreadyAccount: 'Déjà inscrit ?',
  signInLink: 'Connexion email ou Google',
  comparePremiumNote: 'Vous voulez aussi les 844+ cours de français guidés ?',
  comparePremiumLink: 'Comparer avec Standard et Premium',
  unlimitedComprehension: 'Séries CO et CE illimitées',
  aiCreditsLabel: (ee, eo) => `+${ee} crédits EE et +${eo} crédits EO débloqués aussitôt`,
  durationDays: (days) => `Validité ${days} jours sur le portail`,
  saveLabel: (pct) => `-${pct}%`,
  periodCtaSignedOut: 'Choisir',
  periodCtaSignedIn: 'Acheter',
  periodCtaExtend: 'Prolonger le pass',
  includedViaPremium: 'Déjà actif avec votre offre',
  periodNames: {
    monthly: '1 mois',
    quarterly: '3 mois',
    semiannual: '6 mois',
    yearly: '12 mois',
  },
  stepsTitle: 'De l’inscription à votre premier examen blanc en moins de 3 minutes',
  stepsSub: 'Activation entièrement automatique dès que la boutique Simulateur est ouverte.',
  steps: [
    {
      title: 'Choisissez votre durée',
      desc: 'Sélectionnez 1, 3, 6 ou 12 mois selon votre échéance, puis créez votre compte ou connectez-vous avec Google.',
    },
    {
      title: 'Réglez en toute sécurité',
      desc: 'Paiement par carte bancaire ou Mobile Money via Paystack avec facture PDF officielle générée immédiatement.',
    },
    {
      title: 'Entrez aussitôt dans le portail',
      desc: 'Votre accès Simulateur et vos crédits EE/EO s’activent à la seconde. En vous connectant, vous accédez directement au portail.',
    },
  ],
  faqTitle: 'Questions sur le Simulateur d’examen',
  faqSub: 'Tout savoir sur la notation, les crédits IA, les cours et les appareils autorisés.',
  faqs: [
    {
      q: 'Un pass Simulateur seul donne-t-il accès aux cours payants du site ?',
      a: 'Non. Le pass Simulateur seul débloque uniquement le Portail Simulateur TCF et TEF (CO, CE, EE, EO) avec ses crédits de correction IA. Les parcours payants (844+ cours et certificats) restent séparés sauf gratuité temporaire ou abonnement Standard / Premium.',
    },
    {
      q: 'Comment sont attribués les crédits IA sur un pass Simulateur de 6 ou 12 mois ?',
      a: 'Pour les formules Simulateur d’examen seul, l’ensemble des crédits EE et EO prévus pour la durée choisie est ajouté immédiatement après confirmation du paiement.',
    },
    {
      q: 'Si les cours du site sont gratuits, le Simulateur d’examen devient-il gratuit ?',
      a: 'Non. La gratuité temporaire concerne uniquement les cours du site. L’accès au Portail Simulateur TCF et TEF requiert toujours un pass Simulateur actif, un abonnement Premium ou une activation manuelle par un administrateur.',
    },
    {
      q: 'Comment me connecter au Simulateur après mon paiement ?',
      a: 'Connectez-vous via l’espace Apprenant du site (/fr/apprendre/connexion/) avec votre email ou Google. Les titulaires d’un pass Simulateur seul sont automatiquement redirigés vers le Portail Simulateur.',
    },
    {
      q: 'Quelle est la fiabilité du score /20 et du niveau NCLC affiché ?',
      a: 'Chaque épreuve applique les durées et grilles officielles (5 critères en écrit et oral) pour estimer votre niveau CECR et NCLC. Ces scores sont des repères d’entraînement ; seuls les centres agréés délivrent les résultats officiels.',
    },
    {
      q: 'Sur combien d’appareils puis-je utiliser mon accès Simulateur ?',
      a: 'Votre accès permet jusqu’à 2 appareils connectés en parallèle sur le Portail Simulateur, avec option sécurisée pour déconnecter l’autre appareil si vous changez de poste.',
    },
  ],
};

export const EXAM_SIMULATOR_COPY: Record<Lang, ExamSimulatorPageCopy> = { en, fr };

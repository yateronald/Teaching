// Dedicated Academy Subscription & Plans page (/learn/subscription/ & /fr/apprendre/abonnement/).
// Displays 4 plans (Free, Standard, Exam Simulator, Premium) across 1, 3, 6, and 12 month periods
// synced live with Admin configuration, plus order review checkout, mobile-friendly feature cards,
// billing FAQ, subscription controls, Exam Portal quick-launch, and downloadable PDF invoices.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleFilled, CreditCardOutlined,
  CrownFilled, CustomerServiceOutlined, DownloadOutlined, EditOutlined,
  ExperimentOutlined, ExportOutlined, FileTextOutlined, LineChartOutlined, LoadingOutlined,
  LockOutlined, QuestionCircleOutlined, ReadOutlined, RobotOutlined,
  SafetyCertificateOutlined, StarFilled, SyncOutlined, TeamOutlined,
} from '@ant-design/icons';
import { COURSES } from '../catalog';
import { DICTATIONS } from '../practice/dictation/catalog';
import { hubPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { PremiumRequest } from './AccessGate';
import { siteApi, type ApiError } from './api';
import {
  DEFAULT_PLAN_CATALOG, PERIOD_MONTHS, downloadInvoicePdf, fetchPublicBillingCatalog,
  formatPrice, launchExamPortal, type BillingPeriod, type CreditScheduleSummary,
  type Offer, type PaidPlanTier, type PlanCatalog, type PlanPeriodOffer,
} from './billingApi';
import { CheckoutReviewModal } from './CheckoutReviewModal';
import { errorText } from './copy';
import { accountPath } from './paths';
import { currentPlan, loadAccount, useAccount } from './store';
import './account.css';

const COURSE_COUNT = COURSES.length;
const LESSON_COUNT = COURSES.reduce((sum, c) => sum + c.lessonCount, 0);
const ROUNDED_LESSONS = Math.floor(LESSON_COUNT / 50) * 50;
const DICTATION_COUNT = DICTATIONS.length;

interface Payment {
  reference: string;
  amount: number;
  currency: string;
  charged_amount?: number;
  charged_currency?: string;
  fx_rate?: number | null;
  invoice_number?: string | null;
  has_invoice?: boolean;
  days: number;
  status: string;
  created_at: string;
  paid_at: string | null;
  renewal: boolean;
  plan_tier?: PaidPlanTier;
  billing_period?: BillingPeriod | null;
  name: { en: string | null; fr: string | null };
  premium_until: string | null;
}

interface BillingState {
  enabled: boolean;
  mode?: 'free' | 'premium';
  exam_sales_enabled?: boolean;
  catalog?: PlanCatalog | null;
  offers: Offer[];
  payments: Payment[];
  credits?: { ee: number; eo: number } | null;
  credit_schedule?: CreditScheduleSummary | null;
  subscription: {
    status: string;
    next_payment_date: string | null;
    plan_tier?: PaidPlanTier;
    billing_period?: BillingPeriod | null;
    name: { en: string | null; fr: string | null };
  } | null;
  can_pay?: boolean;
}

type CellVal = boolean | string;
interface CompareRow {
  id: string;
  label: string;
  icon: 'levels' | 'courses' | 'labs' | 'dictation' | 'sim' | 'past' | 'ai' | 'cert' | 'analytics' | 'support';
  free: CellVal;
  standard: CellVal;
  exam: CellVal;
  premium: CellVal;
}

interface FaqItem {
  q: string;
  a: string;
}

const ALL_PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];
const isBillingPeriod = (v: string | null): v is BillingPeriod =>
  v === 'monthly' || v === 'quarterly' || v === 'semiannual' || v === 'yearly';
const tierOf = (c: PlanCatalog, tier: PaidPlanTier) => c.tiers[tier] || DEFAULT_PLAN_CATALOG.tiers[tier]!;

const COPY = {
  en: {
    seoTitle: 'Subscription & Plans',
    seoDesc: 'Compare Free, Standard, Exam Simulator, and Premium French plans across 1, 3, 6, and 12 month passes.',
    pageTitle: 'Choose your French learning plan',
    pageSub: 'Start free, master all A1-C2 courses with Standard, prepare exclusively with the Exam Simulator, or unlock everything with Premium.',
    currentPlanLabel: 'Your current plan',
    planNames: { visitor: 'Visitor', free: 'Free account', standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium', staff: 'Team access' },
    freeForAllTitle: 'Website courses are open for free right now',
    freeForAllDesc: `All ${COURSE_COUNT}+ guided courses, ${ROUNDED_LESSONS.toLocaleString('en-US')}+ interactive lessons, practice labs and dictations are currently free. TCF/TEF Exam Simulator Portal access still requires an Exam Simulator or Premium pass.`,
    goToCourses: 'Go to courses',
    openPortal: 'Open Exam Portal',
    openingPortal: 'Opening portal…',
    portalDeviceConfirm: 'You already have 2 devices signed into the Exam Simulator Portal. Sign out your previous portal devices and open it on this device?',
    myProfile: 'My profile',
    until: (d: string) => `Active until ${d}`,
    noEnd: 'No expiration date',
    viaCompany: 'Provided by your company',
    creditsPill: (ee: number, eo: number) => `AI balance: ${ee} EE · ${eo} EO`,
    nextRefillPill: (d: string) => `Next refill: ${d}`,
    periods: { monthly: '1 Month', quarterly: '3 Months', semiannual: '6 Months', yearly: '12 Months' } as Record<BillingPeriod, string>,
    periodShort: { monthly: '1 mo', quarterly: '3 mo', semiannual: '6 mo', yearly: '12 mo' } as Record<BillingPeriod, string>,
    saveBadge: (pct: number) => `-${pct}%`,
    perMonthUnit: '/month',
    billedPeriod: (p: string, months: number) =>
      months === 3 ? `Billed ${p} every 3 months`
        : months === 6 ? `Billed ${p} every 6 months`
          : months === 12 ? `Billed ${p} per year`
            : `Billed ${p} monthly`,
    billedOnce: 'One-time pass',
    billedAuto: 'Renews automatically',
    xofNote: (xof: string) => `Checkout settled in XOF (~${xof}) · Official USD invoice`,
    mostPopular: 'Most popular',
    examBadge: 'Exam Portal Only',
    includedBadge: 'Included in your plan',
    includedFreeBadge: 'Included free right now',
    currentBadge: 'Your current plan',
    extendLink: 'Extend period',
    unavailable: 'Currently unavailable',
    compareJump: 'Compare all plan features',
    resultCtaSuccess: 'Start learning now',
    resultCtaRetry: 'Review plans below',
    eeCreditTag: (n: number) => `${n} EE credits`,
    eoCreditTag: (n: number) => `${n} EO credits`,
    eeCreditPerMoTag: (n: number) => `${n} EE / month`,
    eoCreditPerMoTag: (n: number) => `${n} EO / month`,
    examScopeNote: 'Exam Portal login only (does not unlock paid website courses).',
    examDurationHint: (label: string) => `Showing ${label} Exam pass`,
    premDripNote: (ee: number, eo: number) => `Month 1 unlocks immediately; +${ee} EE / +${eo} EO refill every 30 days.`,
    cards: {
      free: {
        title: 'Free',
        subtitle: 'Explore the platform and track your first steps.',
        features: [
          'Starter lessons across A1 to C2 (Module 1)',
          'Sample practice & listening labs',
          'Adaptive CEFR level placement test',
          'Cloud progress tracking when signed in',
        ],
        ctaVisitor: 'Create a free account',
      },
      standard: {
        title: 'Standard',
        subtitle: 'Learn at your own pace with full course access.',
        features: [
          `All ${COURSE_COUNT}+ courses and ${ROUNDED_LESSONS.toLocaleString('en-US')}+ lessons (A1 to C2)`,
          'Complete practice & listening labs (400+)',
          `${DICTATION_COUNT} studio dictations & dual-voice native audio`,
          'Verifiable learning path certificates',
          'Detailed progress tracking & mastery analytics',
        ],
        ctaSubscribe: 'Choose Standard',
        ctaExtend: 'Extend Standard',
        ctaRequest: 'Request Standard',
      },
      exam: {
        title: 'Exam Simulator',
        subtitle: 'Focused TCF & TEF Exam Portal access, without paid courses.',
        features: (ee: number, eo: number) => [
          'Dedicated Exam Simulator Portal login (CE, CO, EE, EO)',
          'Unlimited timed Comprehension series (CE & CO)',
          ee > 0 || eo > 0 ? `${ee} Writing (EE) + ${eo} Speaking (EO) AI credits added upfront` : 'Writing (EE) & Speaking (EO) practice workspace',
          'Full exam timer, detailed score analytics & transcripts',
          'Independent from website courses (free courses stay free)',
        ],
        ctaSubscribe: 'Choose Exam Simulator',
        ctaExtend: 'Extend Exam Pass',
        ctaRequest: 'Request Exam Access',
      },
      premium: {
        title: 'Premium',
        subtitle: 'Every A1-C2 course plus full TCF/TEF Exam Simulator access.',
        features: (ee: number, eo: number, months: number) => [
          `Everything in Standard (all ${COURSE_COUNT}+ A1 to C2 courses)`,
          'Full TCF / TEF Exam Simulator Portal access',
          'CO & CE past exam subjects & timed drills',
          ee > 0 || eo > 0
            ? (months > 1 ? `${ee} EE + ${eo} EO credits/mo (refills every 30 days)` : `${ee} EE + ${eo} EO AI credits/mo for Writing & Speaking`)
            : 'Monthly AI credits included for EE & EO feedback',
          'Priority learner support & verifiable certificates',
        ],
        ctaSubscribe: 'Choose Premium',
        ctaUpgrade: 'Upgrade to Premium',
        ctaExtend: 'Extend Premium',
        ctaRequest: 'Request Premium',
      },
    },
    compareTitle: 'Compare plans',
    compareSub: 'See what is included in each tier so you can choose with confidence.',
    colFeatures: 'Features',
    colFree: 'Free',
    colStandard: 'Standard',
    colExam: 'Exam Simulator',
    colPremium: 'Premium',
    compareRows: (premEe: number, premEo: number, examEe: number, examEo: number): CompareRow[] => [
      { id: 'levels', label: 'Course levels', icon: 'levels', free: 'A1 (Starter)', standard: 'A1 to C2', exam: false, premium: 'A1 to C2' },
      { id: 'courses', label: 'Guided courses & paths', icon: 'courses', free: '24 modules', standard: `${COURSE_COUNT}+`, exam: false, premium: `${COURSE_COUNT}+` },
      { id: 'labs', label: 'Practice & listening labs', icon: 'labs', free: 'Sample', standard: true, exam: false, premium: true },
      { id: 'dictations', label: 'Studio dictations (graded /20)', icon: 'dictation', free: false, standard: `${DICTATION_COUNT}`, exam: false, premium: `${DICTATION_COUNT}` },
      { id: 'sim', label: 'Exam Simulator Portal (TCF / TEF)', icon: 'sim', free: false, standard: false, exam: true, premium: true },
      { id: 'past', label: 'CO & CE timed exam series', icon: 'past', free: false, standard: false, exam: true, premium: true },
      {
        id: 'ai',
        label: 'AI credits for EE & EO feedback',
        icon: 'ai',
        free: false,
        standard: false,
        exam: examEe > 0 || examEo > 0 ? `${examEe} EE + ${examEo} EO (pass)` : 'Pass credits',
        premium: `${premEe} EE + ${premEo} EO / mo`,
      },
      { id: 'cert', label: 'Verifiable path certificates', icon: 'cert', free: false, standard: true, exam: false, premium: true },
      { id: 'analytics', label: 'Progress tracking & analytics', icon: 'analytics', free: true, standard: true, exam: 'Exam stats', premium: true },
      { id: 'support', label: 'Priority learner support', icon: 'support', free: false, standard: false, exam: true, premium: true },
    ],
    trust: [
      { key: 'secure', title: 'Secure Paystack checkout', sub: 'Encrypted payment processing' },
      { key: 'flexible', title: 'Flexible 1-12 month passes', sub: 'One-time or auto-renew' },
      { key: 'guarantee', title: 'Instant activation', sub: 'Portal & credits unlocked immediately' },
      { key: 'trusted', title: 'Official PDF invoices', sub: '4.8/5 learner rating', stars: true },
    ],
    faqEyebrow: 'Billing & Access',
    faqTitle: 'Billing & access questions',
    faqSub: 'Clear answers before you subscribe.',
    faqHelpTitle: 'Still have a question?',
    faqHelpDesc: 'Our team answers billing, invoice, and TCF/TEF exam-prep questions quickly.',
    faqHelpCta: 'Contact our team',
    faqs: (premEe: number, premEo: number): FaqItem[] => [
      {
        q: 'How fast is my access unlocked after paying?',
        a: 'Access activates automatically within seconds of Paystack confirmation. Your courses or Exam Simulator Portal login, initial EE/EO AI credits, and official PDF invoice unlock immediately.',
      },
      {
        q: 'What is the difference between Standard, Exam Simulator, and Premium?',
        a: `Standard opens all ${COURSE_COUNT}+ French courses, practice labs, ${DICTATION_COUNT} dictations, and certificates. Exam Simulator grants dedicated login to the TCF/TEF Exam Simulator Portal (CE, CO, EE, EO) with upfront AI credits, without paid courses. Premium unlocks everything: all courses plus the Exam Simulator Portal and monthly renewing AI credits (${premEe} EE + ${premEo} EO per month).`,
      },
      {
        q: 'How do AI credits work on 6-month and 12-month plans?',
        a: `On Exam Simulator passes, your configured Writing (EE) and Speaking (EO) credits are added immediately in full when checkout succeeds. On multi-month Premium passes (3, 6, or 12 months), Month 1 credits (${premEe} EE + ${premEo} EO) unlock immediately, and each subsequent monthly allocation renews automatically every 30 days.`,
      },
      {
        q: 'If website courses are temporarily free, is the Exam Simulator free too?',
        a: 'No. Free-course promotions apply strictly to website courses. Access to the TCF/TEF Exam Simulator Portal and AI feedback credits always requires an active Exam Simulator or Premium pass.',
      },
      {
        q: 'Which payment methods, currencies, and device limits apply?',
        a: 'Paystack supports Visa, Mastercard, and Mobile Money depending on your region (settling USD offers in XOF with an official USD PDF invoice). Exam Simulator Portal access supports up to 2 active devices per learner.',
      },
    ],
    manualTitle: 'Request plan activation',
    manualText: 'Online checkout is not active for this offer right now. Send a request and our team will help activate your plan.',
    subHeading: 'Manage recurring subscription',
    subActive: (d: string) => `Next automatic renewal on ${d}.`,
    subNonRenewing: 'Auto-renewal is turned off. Your plan stays active until the end of your paid period.',
    subAttention: 'Your last renewal payment could not be collected. Update your card to keep uninterrupted access.',
    updateCard: 'Update payment card',
    cancelSub: 'Stop renewals',
    cancelConfirm: 'Stop future automatic renewals? Your plan remains active until the end of the period already paid.',
    historyTitle: 'Payment history',
    historySub: 'Your transactions and downloadable PDF invoices.',
    renewalTag: 'Renewal',
    paidUntil: (d: string) => `Access until ${d}`,
    invoiceBtn: 'Invoice PDF',
    statusLabels: {
      success: 'Paid',
      failed: 'Failed',
      abandoned: 'Cancelled',
      review: 'In review',
      refunded: 'Refunded',
      disputed: 'Disputed',
    } as Record<string, string>,
    results: {
      success: 'Payment confirmed! Your plan is now active and unlocked.',
      pending: 'Your payment is being verified by Paystack. Access updates automatically within moments.',
      failed: 'Your payment did not go through. You were not charged and can try again anytime.',
      cancelled: 'Checkout was cancelled. You were not charged.',
      review: 'We received your payment and are verifying it. Our team will reach out if needed.',
    } as Record<string, string>,
  },
  fr: {
    seoTitle: 'Abonnement & Formules',
    seoDesc: 'Comparez les formules Gratuit, Standard, Simulateur Examens et Premium sur 1, 3, 6 et 12 mois.',
    pageTitle: 'Choisissez votre formule d’apprentissage',
    pageSub: 'Commencez gratuitement, débloquez les cours avec Standard, préparez vos épreuves avec le Simulateur Examens ou choisissez Premium.',
    currentPlanLabel: 'Votre formule actuelle',
    planNames: { visitor: 'Visiteur', free: 'Compte gratuit', standard: 'Standard', exam: 'Simulateur Examens', premium: 'Premium', staff: 'Accès équipe' },
    freeForAllTitle: 'Les cours du site sont gratuits pour le moment',
    freeForAllDesc: `Les ${COURSE_COUNT}+ cours guidés, ${ROUNDED_LESSONS.toLocaleString('fr-CA')}+ leçons, ateliers d’écoute et dictées sont actuellement gratuits. L’accès au Portail Simulateur TCF/TEF nécessite toujours une formule Simulateur Examens ou Premium.`,
    goToCourses: 'Aller aux cours',
    openPortal: 'Ouvrir le Portail Examens',
    openingPortal: 'Ouverture du portail…',
    portalDeviceConfirm: 'Vous avez déjà 2 appareils connectés au Portail Examens. Déconnecter les sessions précédentes et ouvrir sur cet appareil ?',
    myProfile: 'Mon profil',
    until: (d: string) => `Actif jusqu’au ${d}`,
    noEnd: 'Sans date de fin',
    viaCompany: 'Fourni par votre entreprise',
    creditsPill: (ee: number, eo: number) => `Solde IA : ${ee} EE · ${eo} EO`,
    nextRefillPill: (d: string) => `Prochain rechargement : ${d}`,
    periods: { monthly: '1 mois', quarterly: '3 mois', semiannual: '6 mois', yearly: '12 mois' } as Record<BillingPeriod, string>,
    periodShort: { monthly: '1 m', quarterly: '3 m', semiannual: '6 m', yearly: '12 m' } as Record<BillingPeriod, string>,
    saveBadge: (pct: number) => `-${pct} %`,
    perMonthUnit: '/mois',
    billedPeriod: (p: string, months: number) =>
      months === 3 ? `Facturé ${p} tous les 3 mois`
        : months === 6 ? `Facturé ${p} tous les 6 mois`
          : months === 12 ? `Facturé ${p} par an`
            : `Facturé ${p} par mois`,
    billedOnce: 'Paiement unique',
    billedAuto: 'Renouvellement auto',
    xofNote: (xof: string) => `Paiement débité en XOF (~${xof}) · Facture USD`,
    mostPopular: 'Le plus choisi',
    examBadge: 'Portail Examens Seul',
    includedBadge: 'Inclus dans votre formule',
    includedFreeBadge: 'Inclus gratuitement',
    currentBadge: 'Votre formule actuelle',
    extendLink: 'Prolonger la période',
    unavailable: 'Momentanément indisponible',
    compareJump: 'Comparer toutes les fonctionnalités',
    resultCtaSuccess: 'Commencer maintenant',
    resultCtaRetry: 'Revoir les formules',
    eeCreditTag: (n: number) => `${n} crédits EE`,
    eoCreditTag: (n: number) => `${n} crédits EO`,
    eeCreditPerMoTag: (n: number) => `${n} EE / mois`,
    eoCreditPerMoTag: (n: number) => `${n} EO / mois`,
    examScopeNote: 'Connexion au Portail Examens uniquement (hors cours payants du site).',
    examDurationHint: (label: string) => `Affichage du passe ${label}`,
    premDripNote: (ee: number, eo: number) => `Le mois 1 se débloque aussitôt ; +${ee} EE / +${eo} EO renouvelés tous les 30 jours.`,
    cards: {
      free: {
        title: 'Gratuit',
        subtitle: 'Explorez la plateforme et gardez votre progression.',
        features: [
          'Leçons d’initiation (Module 1 de A1 à C2)',
          'Ateliers pratiques et d’écoute d’essai',
          'Test de positionnement CECR adaptatif',
          'Sauvegarde cloud avec un compte gratuit',
        ],
        ctaVisitor: 'Créer un compte gratuit',
      },
      standard: {
        title: 'Standard',
        subtitle: 'Apprenez à votre rythme avec tous les cours.',
        features: [
          `Les ${COURSE_COUNT}+ cours et ${ROUNDED_LESSONS.toLocaleString('fr-CA')}+ leçons (A1 à C2)`,
          'Ateliers pratiques et d’écoute complets (400+)',
          `${DICTATION_COUNT} dictées studio et voix natives`,
          'Certificats de fin de parcours vérifiables',
          'Suivi détaillé et analytiques',
        ],
        ctaSubscribe: 'Choisir Standard',
        ctaExtend: 'Prolonger Standard',
        ctaRequest: 'Demander Standard',
      },
      exam: {
        title: 'Simulateur Examens',
        subtitle: 'Accès ciblé au Portail d’examens TCF & TEF, sans cours payants.',
        features: (ee: number, eo: number) => [
          'Accès direct au Portail Simulateur TCF & TEF (CE, CO, EE, EO)',
          'Séries illimitées chronométrées de compréhension (CE & CO)',
          ee > 0 || eo > 0 ? `${ee} crédits IA EE + ${eo} crédits IA EO crédités dès l’achat` : 'Espace de préparation EE et EO inclus',
          'Chronomètre officiel, statistiques de score et historique',
          'Indépendant des cours (les cours payants restent séparés)',
        ],
        ctaSubscribe: 'Choisir Simulateur',
        ctaExtend: 'Prolonger Simulateur',
        ctaRequest: 'Demander Simulateur',
      },
      premium: {
        title: 'Premium',
        subtitle: 'Tous les cours A1-C2 et le Portail d’examens TCF / TEF complet.',
        features: (ee: number, eo: number, months: number) => [
          `Tout le plan Standard (les ${COURSE_COUNT}+ cours A1 à C2)`,
          'Accès complet au Portail Simulateur TCF / TEF',
          'Sujets d’annales CO et CE chronométrés',
          ee > 0 || eo > 0
            ? (months > 1 ? `${ee} EE + ${eo} EO/mois (rechargement tous les 30 jours)` : `${ee} EE + ${eo} EO crédits IA/mois pour EE et EO`)
            : 'Crédits IA mensuels inclus pour EE et EO',
          'Support prioritaire et certificats vérifiés',
        ],
        ctaSubscribe: 'Choisir Premium',
        ctaUpgrade: 'Passer à Premium',
        ctaExtend: 'Prolonger Premium',
        ctaRequest: 'Demander Premium',
      },
    },
    compareTitle: 'Comparer les offres',
    compareSub: 'Découvrez précisément ce que comprend chaque formule avant de choisir.',
    colFeatures: 'Fonctionnalités',
    colFree: 'Gratuit',
    colStandard: 'Standard',
    colExam: 'Simulateur Examens',
    colPremium: 'Premium',
    compareRows: (premEe: number, premEo: number, examEe: number, examEo: number): CompareRow[] => [
      { id: 'levels', label: 'Niveaux de cours', icon: 'levels', free: 'A1 (Débutant)', standard: 'A1 à C2', exam: false, premium: 'A1 à C2' },
      { id: 'courses', label: 'Cours guidés & parcours', icon: 'courses', free: '24 modules', standard: `${COURSE_COUNT}+`, exam: false, premium: `${COURSE_COUNT}+` },
      { id: 'labs', label: 'Ateliers pratiques & écoute', icon: 'labs', free: 'Essai', standard: true, exam: false, premium: true },
      { id: 'dictations', label: 'Dictées studio (notées /20)', icon: 'dictation', free: false, standard: `${DICTATION_COUNT}`, exam: false, premium: `${DICTATION_COUNT}` },
      { id: 'sim', label: 'Portail Simulateur (TCF / TEF)', icon: 'sim', free: false, standard: false, exam: true, premium: true },
      { id: 'past', label: 'Séries d’examen CO & CE', icon: 'past', free: false, standard: false, exam: true, premium: true },
      {
        id: 'ai',
        label: 'Crédits IA pour correction EE & EO',
        icon: 'ai',
        free: false,
        standard: false,
        exam: examEe > 0 || examEo > 0 ? `${examEe} EE + ${examEo} EO (passe)` : 'Inclus',
        premium: `${premEe} EE + ${premEo} EO / mois`,
      },
      { id: 'cert', label: 'Certificats de fin de parcours', icon: 'cert', free: false, standard: true, exam: false, premium: true },
      { id: 'analytics', label: 'Suivi & analytiques de progression', icon: 'analytics', free: true, standard: true, exam: 'Stats examen', premium: true },
      { id: 'support', label: 'Support prioritaire', icon: 'support', free: false, standard: false, exam: true, premium: true },
    ],
    trust: [
      { key: 'secure', title: 'Paiement sécurisé Paystack', sub: 'Transactions chiffrées' },
      { key: 'flexible', title: 'Passes de 1 à 12 mois', sub: 'Paiement unique ou récurrent' },
      { key: 'guarantee', title: 'Activation immédiate', sub: 'Portail et crédits débloqués aussitôt' },
      { key: 'trusted', title: 'Factures PDF officielles', sub: 'Note moyenne 4,8/5', stars: true },
    ],
    faqEyebrow: 'Facturation & Accès',
    faqTitle: 'Questions fréquentes',
    faqSub: 'Tout savoir sur le paiement et votre abonnement.',
    faqHelpTitle: 'Une autre question ?',
    faqHelpDesc: 'Notre équipe répond rapidement à vos questions de paiement, factures et examens TCF/TEF.',
    faqHelpCta: 'Contacter notre équipe',
    faqs: (premEe: number, premEo: number): FaqItem[] => [
      {
        q: 'En combien de temps mon accès est-il débloqué après paiement ?',
        a: 'L’activation est automatique quelques secondes après la confirmation Paystack. Votre accès cours ou Portail Examens, vos crédits IA et votre facture PDF officielle arrivent aussitôt.',
      },
      {
        q: 'Quelle différence entre Standard, Simulateur Examens et Premium ?',
        a: `Standard débloque les ${COURSE_COUNT}+ cours A1-C2, ateliers, ${DICTATION_COUNT} dictées et certificats. Simulateur Examens donne accès uniquement au Portail Simulateur TCF/TEF (CE, CO, EE, EO) avec ses crédits IA immédiats, sans cours payants. Premium réunit tout : cours complets, Portail Examens et ${premEe} EE + ${premEo} EO crédits IA renouvelés chaque mois.`,
      },
      {
        q: 'Comment fonctionnent les crédits IA sur les abonnements de 6 ou 12 mois ?',
        a: `Sur un passe Simulateur Examens, la totalité des crédits EE et EO prévus pour la durée choisie est ajoutée dès l’achat. Sur un abonnement Premium multi-mois (3, 6 ou 12 mois), le mois 1 (${premEe} EE + ${premEo} EO) se débloque immédiatement, puis chaque nouveau cycle mensuel se renouvelle automatiquement tous les 30 jours.`,
      },
      {
        q: 'Si les cours du site sont gratuits, le Simulateur d’examens devient-il gratuit ?',
        a: 'Non. La gratuité temporaire concerne uniquement les cours du site. L’accès au Portail Simulateur d’examens TCF/TEF et à la correction IA requiert toujours un abonnement Simulateur Examens ou Premium.',
      },
      {
        q: 'Quels moyens de paiement et limites d’appareils s’appliquent ?',
        a: 'Paystack accepte Visa, Mastercard et Mobile Money selon votre pays (avec règlement XOF et facture PDF en USD). L’accès au Portail Examens autorise jusqu’à 2 appareils connectés simultanément par apprenant.',
      },
    ],
    manualTitle: 'Demander l’activation',
    manualText: 'Le paiement en ligne n’est pas disponible pour cette offre pour le moment. Envoyez une demande et notre équipe vous aidera.',
    subHeading: 'Gérer le renouvellement',
    subActive: (d: string) => `Prochain renouvellement automatique le ${d}.`,
    subNonRenewing: 'Le renouvellement automatique est désactivé. Votre formule reste active jusqu’à la fin de la période payée.',
    subAttention: 'Le dernier renouvellement a échoué. Mettez à jour votre carte pour conserver votre accès.',
    updateCard: 'Mettre à jour ma carte',
    cancelSub: 'Arrêter les renouvellements',
    cancelConfirm: 'Arrêter les prochains renouvellements ? Votre accès reste actif jusqu’à la fin de la période payée.',
    historyTitle: 'Historique des paiements',
    historySub: 'Vos transactions et factures PDF téléchargeables.',
    renewalTag: 'Renouvellement',
    paidUntil: (d: string) => `Accès jusqu’au ${d}`,
    invoiceBtn: 'Facture PDF',
    statusLabels: {
      success: 'Payé',
      failed: 'Échoué',
      abandoned: 'Annulé',
      review: 'En vérification',
      refunded: 'Remboursé',
      disputed: 'Contesté',
    } as Record<string, string>,
    results: {
      success: 'Paiement confirmé ! Votre formule est désormais active.',
      pending: 'Votre paiement est en cours de vérification par Paystack. L’accès se met à jour automatiquement.',
      failed: 'Le paiement n’a pas abouti. Vous n’avez pas été débité et pouvez réessayer.',
      cancelled: 'Paiement annulé. Vous n’avez pas été débité.',
      review: 'Nous avons reçu votre paiement et le vérifions. Notre équipe vous contactera si besoin.',
    } as Record<string, string>,
  },
} as const;

const fmtDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

function SproutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21V11" />
      <path d="M12 13C12 8.5 15.5 6 19.5 6c0 4-2.5 7-7.5 7Z" />
      <path d="M12 11C12 7 8.5 5 4.5 5c0 4 2.5 6 7.5 6Z" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polygon points="12 3 3 8 12 13 21 8 12 3" />
      <polyline points="3 12.5 12 17.5 21 12.5" />
      <polyline points="3 17 12 22 21 17" />
    </svg>
  );
}

function CompareIcon({ kind }: { kind: CompareRow['icon'] }) {
  switch (kind) {
    case 'levels': return <BookOutlined aria-hidden />;
    case 'courses': return <ReadOutlined aria-hidden />;
    case 'labs': return <CustomerServiceOutlined aria-hidden />;
    case 'dictation': return <EditOutlined aria-hidden />;
    case 'sim': return <ExperimentOutlined aria-hidden />;
    case 'past': return <FileTextOutlined aria-hidden />;
    case 'ai': return <RobotOutlined aria-hidden />;
    case 'cert': return <SafetyCertificateOutlined aria-hidden />;
    case 'analytics': return <LineChartOutlined aria-hidden />;
    case 'support': return <CustomerServiceOutlined aria-hidden />;
  }
}

function CompareCell({ val }: { val: CellVal }) {
  if (val === true) return <span className="ax-cmp-check" aria-label="Included"><CheckCircleFilled /></span>;
  if (val === false) return <span className="ax-cmp-dash" aria-label="Not included">-</span>;
  return <span className="ax-cmp-text">{val}</span>;
}

export default function SubscriptionPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const account = useAccount();
  const mounted = useMounted();
  const { search } = useLocation();
  const query = useMemo(() => new URLSearchParams(mounted ? search : ''), [search, mounted]);
  const result = query.get('payment');
  const queryPeriod = query.get('period');
  const queryPlan = query.get('plan');
  const queryCheckout = query.get('checkout') === '1';
  const queryAuto = query.get('auto') === '1';

  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  const [examPeriodOverride, setExamPeriodOverride] = useState<BillingPeriod | null>(null);
  const [billingData, setBillingData] = useState<BillingState | null>(null);
  const [publicOffers, setPublicOffers] = useState<Offer[]>([]);
  const [publicCatalog, setPublicCatalog] = useState<PlanCatalog | null>(null);
  const [publicMode, setPublicMode] = useState<'free' | 'premium' | null>(null);
  const [publicExamSales, setPublicExamSales] = useState<boolean | null>(null);
  const [offersEnabled, setOffersEnabled] = useState(false);
  const [loadingBilling, setLoadingBilling] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalError, setPortalError] = useState('');
  const [reviewState, setReviewState] = useState<{ tier: PaidPlanTier; period: BillingPeriod; isExtension: boolean; auto?: boolean } | null>(null);
  const [subBusy, setSubBusy] = useState(false);
  const [subError, setSubError] = useState('');
  const [invBusy, setInvBusy] = useState('');
  const [invError, setInvError] = useState('');
  const [showManualRequest, setShowManualRequest] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const manualRef = useRef<HTMLDivElement>(null);
  const autoOpenedRef = useRef(false);

  useEffect(() => {
    if (isBillingPeriod(queryPeriod)) {
      setPeriod(queryPeriod);
      setExamPeriodOverride(null);
    }
  }, [queryPeriod]);

  const { user, access } = account;
  const isSignedIn = Boolean(user || account.portalUser);
  const userPlan = currentPlan(account);
  const viaCompany = access.premium?.via === 'company' || billingData?.can_pay === false;

  const loadBilling = useCallback(async () => {
    if (!mounted) return;
    if (user) {
      setLoadingBilling(true);
      try {
        const res = await siteApi<BillingState>('/learn/billing/me');
        setBillingData(res);
      } catch {
        setBillingData(null);
      } finally {
        setLoadingBilling(false);
      }
      return;
    }
    if (account.status !== 'unknown') {
      const res = await fetchPublicBillingCatalog(false);
      if (res) {
        setOffersEnabled(res.enabled);
        setPublicMode(res.mode);
        setPublicExamSales(res.exam_sales_enabled);
        setPublicCatalog(res.catalog);
        setPublicOffers(res.offers);
      } else {
        setOffersEnabled(false);
        setPublicExamSales(false);
        setPublicOffers([]);
      }
    }
  }, [mounted, user, account.status]);

  useEffect(() => {
    void loadBilling();
  }, [loadBilling]);

  useEffect(() => {
    if (mounted && result) {
      void loadAccount(true);
    }
  }, [mounted, result]);

  const effectiveMode: 'free' | 'premium' = (() => {
    if (billingData?.mode) return billingData.mode;
    if (publicMode) return publicMode;
    if (account.mode === 'free') return 'free';
    return 'premium';
  })();
  const freeForAll = effectiveMode === 'free';
  const examSalesEnabled = user
    ? Boolean(billingData?.exam_sales_enabled ?? account.examSalesEnabled)
    : Boolean(publicExamSales ?? account.examSalesEnabled);
  const catalog: PlanCatalog = (user ? billingData?.catalog : publicCatalog) || DEFAULT_PLAN_CATALOG;
  const activeSub = billingData?.subscription ?? null;
  const checkoutOffers = user ? (billingData?.offers ?? []) : publicOffers;
  const onlineCheckoutReady = user ? !!billingData?.enabled : offersEnabled;

  const openManualRequest = () => {
    setShowManualRequest(true);
    window.setTimeout(() => manualRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40);
  };

  const openInvoice = async (p: Payment) => {
    setInvBusy(p.reference);
    setInvError('');
    try {
      await downloadInvoicePdf(p.reference, `Invoice-${p.invoice_number || p.reference}.pdf`);
    } catch (e) {
      setInvError(errorText(lang, e as ApiError));
    } finally {
      setInvBusy('');
    }
  };

  const manageSub = async (path: string, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setSubBusy(true);
    setSubError('');
    try {
      const out = await siteApi<{ url?: string }>(path, { body: {} });
      if (out.url && /^https:\/\/([a-z0-9-]+\.)*paystack\.com\//.test(out.url)) {
        window.location.assign(out.url);
        return;
      }
      await loadBilling();
    } catch (e) {
      setSubError(errorText(lang, e as ApiError));
    } finally {
      setSubBusy(false);
    }
  };

  const alternates = { en: accountPath('subscription', 'en'), fr: accountPath('subscription', 'fr') };
  const untilDate = access.premium?.until
    ? fmtDate(access.premium.until, lang)
    : access.exam?.until
      ? fmtDate(access.exam.until, lang)
      : null;
  const currentBadgeText = access.staff
    ? t.planNames.staff
    : freeForAll && userPlan === 'free'
      ? t.planNames.free
      : t.planNames[userPlan];
  const premEe = catalog.premium_ee_credits ?? catalog.premium_ai_credits ?? 30;
  const premEo = catalog.premium_eo_credits ?? catalog.premium_ai_credits ?? 30;

  const examActivePeriods = useMemo(
    () => ALL_PERIODS.filter(p => Boolean(tierOf(catalog, 'exam').periods[p]?.active)),
    [catalog],
  );
  const resolvedExamPeriod: BillingPeriod = useMemo(() => {
    const examPeriods = tierOf(catalog, 'exam').periods;
    if (examPeriodOverride && examPeriods[examPeriodOverride]?.active) return examPeriodOverride;
    if (examPeriods[period]?.active) return period;
    return examActivePeriods[0] || period;
  }, [catalog, examPeriodOverride, period, examActivePeriods]);

  const paidPriceView = useCallback((tier: PaidPlanTier, overridePeriod?: BillingPeriod) => {
    const effPeriod = overridePeriod || period;
    const tierData = tierOf(catalog, tier);
    const monthlyOffer = tierData.periods.monthly;
    const activeOffer: PlanPeriodOffer = tierData.periods[effPeriod];
    const months = PERIOD_MONTHS[effPeriod];
    const perMonthAmount = effPeriod === 'monthly' ? activeOffer.amount : Math.round(activeOffer.amount / months);
    const headlinePrice = formatPrice(perMonthAmount, activeOffer.currency, lang);
    const totalPrice = formatPrice(activeOffer.amount, activeOffer.currency, lang);
    const baselinePrice = effPeriod !== 'monthly' && monthlyOffer.amount * months > activeOffer.amount
      ? formatPrice(monthlyOffer.amount, monthlyOffer.currency, lang)
      : null;
    const savedPct = effPeriod === 'monthly'
      ? 0
      : (activeOffer.discount_pct || (monthlyOffer.amount > 0
        ? Math.max(0, Math.round((1 - activeOffer.amount / (monthlyOffer.amount * months)) * 100))
        : 0));
    const blockedByFreeCourses = freeForAll && (tier === 'standard' || tier === 'premium');
    const blockedByExamSalesOff = tier === 'exam' && !examSalesEnabled;
    const canCheckoutOffer = onlineCheckoutReady
      && !blockedByFreeCourses
      && !blockedByExamSalesOff
      && tierData.active
      && activeOffer.active
      && checkoutOffers.some(o => o.code === activeOffer.code);
    const isRecurringBlocked = Boolean(activeOffer.recurring && activeSub && activeSub.status !== 'non-renewing');
    return {
      effPeriod, months, tierData, monthlyOffer, activeOffer, headlinePrice, totalPrice,
      baselinePrice, savedPct, canCheckoutOffer, isRecurringBlocked, blockedByFreeCourses, blockedByExamSalesOff,
    };
  }, [catalog, period, lang, onlineCheckoutReady, checkoutOffers, activeSub, freeForAll, examSalesEnabled]);

  const stdView = paidPriceView('standard');
  const examView = paidPriceView('exam', resolvedExamPeriod);
  const premView = paidPriceView('premium');

  const compareRows = useMemo(
    () => t.compareRows(premEe, premEo, examView.activeOffer.ee_credits ?? 0, examView.activeOffer.eo_credits ?? 0),
    [t, premEe, premEo, examView.activeOffer.ee_credits, examView.activeOffer.eo_credits],
  );
  const faqs = useMemo(() => t.faqs(premEe, premEo), [t, premEe, premEo]);

  const openExamPortal = async () => {
    setPortalBusy(true);
    setPortalError('');
    try {
      await launchExamPortal(false);
    } catch (e) {
      const apiErr = e as ApiError;
      if (apiErr?.code === 'PORTAL_DEVICE_LIMIT' && window.confirm(t.portalDeviceConfirm)) {
        try {
          await launchExamPortal(true);
        } catch (e2) {
          setPortalError(errorText(lang, e2 as ApiError));
        }
      } else {
        setPortalError(errorText(lang, apiErr));
      }
    } finally {
      setPortalBusy(false);
    }
  };

  // Auto-open review modal seamlessly (and optionally auto-start Paystack checkout)
  // when returning from sign-up/sign-in with ?checkout=1[&auto=1].
  useEffect(() => {
    if (!mounted || !user || !billingData || !queryCheckout || autoOpenedRef.current) return;
    if (access.staff || viaCompany) return;
    const targetTier: PaidPlanTier = queryPlan === 'standard' ? 'standard' : queryPlan === 'exam' ? 'exam' : 'premium';
    if (freeForAll && (targetTier === 'standard' || targetTier === 'premium')) return;
    if (targetTier === 'exam' && !examSalesEnabled) return;
    if (userPlan === 'premium') return;
    if (targetTier === 'standard' && userPlan === 'standard') return;
    if (targetTier === 'exam' && userPlan === 'exam') return;
    const view = targetTier === 'standard' ? stdView : targetTier === 'exam' ? examView : premView;
    const targetPeriod = targetTier === 'exam' ? resolvedExamPeriod : period;
    if (view.canCheckoutOffer) {
      autoOpenedRef.current = true;
      try {
        window.sessionStorage.removeItem('lfwn_post_auth_next');
      } catch { /* ignore */ }
      setReviewState({ tier: targetTier, period: targetPeriod, isExtension: false, auto: queryAuto });
    }
  }, [
    mounted, user, billingData, queryCheckout, queryAuto, queryPlan, freeForAll, examSalesEnabled, access.staff,
    viaCompany, userPlan, stdView, examView, premView, period, resolvedExamPeriod,
  ]);

  const renderPaidAction = (tier: PaidPlanTier, view: ReturnType<typeof paidPriceView>) => {
    const isPremiumCard = tier === 'premium';
    const isExamCard = tier === 'exam';
    const btnClass = isPremiumCard ? 'ax-tier-btn is-crimson' : isExamCard ? 'ax-tier-btn is-teal' : 'ax-tier-btn is-navy';
    const isCurrentTier = isSignedIn && (
      (tier === 'standard' && userPlan === 'standard')
      || (tier === 'exam' && userPlan === 'exam')
      || (tier === 'premium' && userPlan === 'premium')
    );

    if (view.blockedByFreeCourses && !access.staff && !viaCompany && userPlan !== 'standard' && userPlan !== 'premium') {
      return (
        <span className="ax-tier-btn is-current">
          <CheckCircleFilled aria-hidden /> {t.includedFreeBadge}
        </span>
      );
    }

    if (isCurrentTier) {
      const hasPaidExpiry = isExamCard ? Boolean(access.exam?.until) : Boolean(access.premium?.until);
      const canExtendCurrent = Boolean(
        user && !access.staff && !viaCompany && hasPaidExpiry && !view.isRecurringBlocked && view.canCheckoutOffer,
      );
      return (
        <>
          <span className="ax-tier-btn is-current">
            <CheckCircleFilled aria-hidden /> {t.currentBadge}
          </span>
          {(isExamCard || isPremiumCard) && access.exam && user && (
            <button type="button" className={isExamCard ? 'ax-tier-btn is-teal' : 'ax-tier-btn is-navy'} disabled={portalBusy} onClick={() => void openExamPortal()}>
              {portalBusy ? <LoadingOutlined /> : <ExperimentOutlined aria-hidden />}
              <span>{portalBusy ? t.openingPortal : t.openPortal}</span>
            </button>
          )}
          {canExtendCurrent && (
            <button
              type="button"
              className="ax-tier-extend-link"
              onClick={() => setReviewState({ tier, period: view.effPeriod, isExtension: true })}
            >
              <span>{t.extendLink}</span>
            </button>
          )}
        </>
      );
    }

    if (access.staff || viaCompany) {
      return (
        <>
          <span className="ax-tier-btn is-muted" aria-disabled="true">
            {t.includedBadge}
          </span>
          {(isExamCard || isPremiumCard) && access.exam && user && (
            <button type="button" className="ax-tier-extend-link" disabled={portalBusy} onClick={() => void openExamPortal()}>
              <span>{t.openPortal}</span>
            </button>
          )}
        </>
      );
    }
    if ((tier === 'standard' || tier === 'exam') && userPlan === 'premium') {
      return (
        <>
          <span className="ax-tier-btn is-muted" aria-disabled="true">
            {t.includedBadge}
          </span>
          {isExamCard && access.exam && user && (
            <button type="button" className="ax-tier-extend-link" disabled={portalBusy} onClick={() => void openExamPortal()}>
              <span>{t.openPortal}</span>
            </button>
          )}
        </>
      );
    }
    if (!view.tierData.active || !view.activeOffer.active) {
      return (
        <span className="ax-tier-btn is-muted" aria-disabled="true">
          {t.unavailable}
        </span>
      );
    }
    if (view.blockedByExamSalesOff) {
      return isSignedIn ? (
        <button type="button" className={btnClass} onClick={openManualRequest}>
          {t.cards.exam.ctaRequest}
        </button>
      ) : (
        <Link to={lang === 'fr' ? '/fr/simulateur-examen/' : '/exam-simulator/'} className={btnClass}>
          <span>{lang === 'fr' ? 'Voir le simulateur & démo' : 'Explore Exam Simulator'}</span>
          <ArrowRightOutlined aria-hidden />
        </Link>
      );
    }
    if (!isSignedIn) {
      const nextUrl = `${accountPath('subscription', lang)}?period=${view.effPeriod}&plan=${tier}&checkout=1&auto=1`;
      return (
        <Link to={accountPath('signUp', lang, nextUrl)} className={btnClass}>
          {isPremiumCard
            ? t.cards.premium.ctaSubscribe
            : isExamCard
              ? t.cards.exam.ctaSubscribe
              : t.cards.standard.ctaSubscribe}
        </Link>
      );
    }
    const label = isPremiumCard
      ? (userPlan === 'standard' || userPlan === 'exam' ? t.cards.premium.ctaUpgrade : t.cards.premium.ctaSubscribe)
      : isExamCard
        ? t.cards.exam.ctaSubscribe
        : t.cards.standard.ctaSubscribe;

    if (view.canCheckoutOffer) {
      return (
        <button
          type="button"
          className={btnClass}
          onClick={() => setReviewState({ tier, period: view.effPeriod, isExtension: false })}
        >
          <span>{label}</span>
          <ArrowRightOutlined aria-hidden />
        </button>
      );
    }
    return (
      <button type="button" className={btnClass} onClick={openManualRequest}>
        {isPremiumCard ? t.cards.premium.ctaRequest : isExamCard ? t.cards.exam.ctaRequest : t.cards.standard.ctaRequest}
      </button>
    );
  };

  const focusedTier: PaidPlanTier | null =
    queryPlan === 'standard' || queryPlan === 'exam' || queryPlan === 'premium' ? queryPlan : null;
  const activeReviewData = reviewState
    ? {
        tier: reviewState.tier,
        period: reviewState.period,
        isExtension: reviewState.isExtension,
        auto: Boolean(reviewState.auto),
        tierObj: tierOf(catalog, reviewState.tier),
      }
    : null;
  const activeReviewOffer = activeReviewData
    ? activeReviewData.tierObj.periods[activeReviewData.period]
    : null;
  const reviewEeCredits = activeReviewData
    ? activeReviewData.tier === 'exam'
      ? (activeReviewOffer?.ee_credits ?? 0)
      : activeReviewData.tier === 'premium'
        ? premEe
        : 0
    : 0;
  const reviewEoCredits = activeReviewData
    ? activeReviewData.tier === 'exam'
      ? (activeReviewOffer?.eo_credits ?? 0)
      : activeReviewData.tier === 'premium'
        ? premEo
        : 0
    : 0;

  return (
    <LearnShell
      lang={lang}
      alternates={alternates}
      seo={{ title: `${t.seoTitle} | Learn French with Natives`, description: t.seoDesc, path: alternates[lang], noindex: true }}
    >
      <section className="ax-plans-page">
        <div className="lp-wrap ax-plans-shell">
          {result && t.results[result] && (
            <div className={`ax-sub-result-banner ${result === 'success' ? 'is-ok' : result === 'failed' ? 'is-warn' : 'is-info'}`} role="status">
              <div className="ax-sub-res-main">
                {result === 'success' && <CheckCircleFilled aria-hidden />}
                <span>{t.results[result]}</span>
              </div>
              {result === 'success' ? (
                <Link to={hubPath(lang)} className="ax-sub-res-cta">
                  {t.resultCtaSuccess} <ArrowRightOutlined aria-hidden />
                </Link>
              ) : (result === 'failed' || result === 'cancelled') ? (
                <a href="#plans-grid" className="ax-sub-res-cta">
                  {t.resultCtaRetry}
                </a>
              ) : null}
            </div>
          )}

          {/* Header & Signed-in Plan Status Strip */}
          <header className="ax-plans-head">
            <div className="ax-plans-head-copy">
              <h1>{t.pageTitle}</h1>
              <p>{t.pageSub}</p>
            </div>
            {user && (
              <div className={`ax-plan-pillbar is-${userPlan}`}>
                <div className="ax-plan-pillbar-meta">
                  <small>{t.currentPlanLabel}</small>
                  <strong>
                    {userPlan === 'premium' && <CrownFilled aria-hidden />}
                    {userPlan === 'exam' && <ExperimentOutlined aria-hidden />}
                    {currentBadgeText}
                  </strong>
                  {untilDate && !(freeForAll && userPlan === 'free') && <span>{t.until(untilDate)}</span>}
                  {viaCompany && !access.staff && <span>{t.viaCompany}</span>}
                  {billingData?.credits && (access.exam || billingData.credits.ee > 0 || billingData.credits.eo > 0) && (
                    <span className="ax-plan-pillbar-credits">
                      {t.creditsPill(billingData.credits.ee, billingData.credits.eo)}
                      {billingData.credit_schedule?.next_renewal_at
                        ? ` · ${t.nextRefillPill(fmtDate(billingData.credit_schedule.next_renewal_at, lang))}`
                        : ''}
                    </span>
                  )}
                </div>
                <div className="ax-plan-pillbar-links">
                  {access.exam && (
                    <button
                      type="button"
                      className="ax-plan-pillbar-link is-portal"
                      disabled={portalBusy}
                      onClick={() => void openExamPortal()}
                    >
                      {portalBusy ? <LoadingOutlined /> : <ExperimentOutlined aria-hidden />}
                      <span>{portalBusy ? t.openingPortal : t.openPortal}</span>
                      <ExportOutlined aria-hidden />
                    </button>
                  )}
                  <Link to={hubPath(lang)} className="ax-plan-pillbar-link">
                    {t.goToCourses} <ArrowRightOutlined aria-hidden />
                  </Link>
                  <Link to={accountPath('account', lang)} className="ax-plan-pillbar-link is-subtle">
                    {t.myProfile}
                  </Link>
                </div>
              </div>
            )}
          </header>

          {portalError && <p className="ax-error" role="alert">{portalError}</p>}

          {viaCompany && !access.staff && (
            <div className="ax-sub-notice">
              <TeamOutlined aria-hidden />
              <div>
                <strong>{t.viaCompany}</strong>
                <p>{t.until(untilDate || t.noEnd)}</p>
              </div>
            </div>
          )}

          {freeForAll && (
            <section className="ax-freeall-card">
              <div>
                <h2>{t.freeForAllTitle}</h2>
                <p>{t.freeForAllDesc}</p>
              </div>
              <div className="ax-freeall-actions">
                <Link to={hubPath(lang)} className="lp-btn lp-btn-primary">
                  {t.goToCourses} <ArrowRightOutlined aria-hidden />
                </Link>
                {user && access.exam && (
                  <button
                    type="button"
                    className="lp-btn lp-btn-ghost"
                    disabled={portalBusy}
                    onClick={() => void openExamPortal()}
                  >
                    {t.openPortal}
                  </button>
                )}
              </div>
            </section>
          )}

          {/* 1. Centered 4-Period Billing Selector (1 / 3 / 6 / 12 months) */}
          <div className="ax-period-wrap" role="tablist" aria-label={lang === 'fr' ? 'Période de facturation' : 'Billing period'}>
            <div className="ax-period-pillbox">
              {ALL_PERIODS.map((pKey) => {
                const discPct = pKey === 'monthly' ? 0 : (catalog.discounts[pKey] ?? 0);
                return (
                  <button
                    key={pKey}
                    type="button"
                    role="tab"
                    aria-selected={period === pKey}
                    className={`ax-period-btn${period === pKey ? ' is-active' : ''}`}
                    onClick={() => { setPeriod(pKey); setExamPeriodOverride(null); }}
                  >
                    <span>{t.periods[pKey]}</span>
                    {discPct > 0 && (
                      <em className="ax-period-save">{t.saveBadge(discPct)}</em>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {loadingBilling && !billingData && !catalog.configured ? (
            <p className="ax-loading" role="status"><LoadingOutlined /></p>
          ) : (
            <>
              {/* 2. Four Pricing Cards: Free, Standard, Exam Simulator, Premium */}
              <div id="plans-grid" className="ax-tier-grid">
                {/* Free Card */}
                <article className={`ax-tier-card is-free${isSignedIn && (userPlan === 'free' || (userPlan === 'visitor' && !!account.portalUser)) ? ' is-user-current' : ''}`}>
                  <div className="ax-tier-head">
                    <span className="ax-tier-ico is-mint"><SproutIcon /></span>
                    <div>
                      <h2>{t.cards.free.title}</h2>
                      <p>{t.cards.free.subtitle}</p>
                    </div>
                  </div>

                  <div className="ax-tier-price-box">
                    <div className="ax-tier-price">
                      <strong>{formatPrice(0, catalog.currency, lang)}</strong>
                      <span>{t.perMonthUnit}</span>
                    </div>
                  </div>

                  <ul className="ax-tier-list">
                    {t.cards.free.features.map(item => (
                      <li key={item}>
                        <span className="ax-chk" aria-hidden>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="ax-tier-foot">
                    {!isSignedIn ? (
                      <Link to={accountPath('signUp', lang, accountPath('subscription', lang))} className="ax-tier-btn is-outline">
                        {t.cards.free.ctaVisitor}
                      </Link>
                    ) : userPlan === 'free' || (userPlan === 'visitor' && !!account.portalUser) ? (
                      <span className="ax-tier-btn is-current">
                        <CheckCircleFilled aria-hidden /> {t.currentBadge}
                      </span>
                    ) : (
                      <span className="ax-tier-btn is-muted" aria-disabled="true">
                        {t.includedBadge}
                      </span>
                    )}
                  </div>
                </article>

                {/* Standard Card */}
                <article className={`ax-tier-card is-standard${userPlan === 'standard' ? ' is-user-current' : ''}${focusedTier === 'standard' && userPlan !== 'standard' ? ' is-focused' : ''}`}>
                  <div className="ax-tier-head">
                    <span className="ax-tier-ico is-blue"><LayersIcon /></span>
                    <div>
                      <h2>{t.cards.standard.title}</h2>
                      <p>{t.cards.standard.subtitle}</p>
                    </div>
                  </div>

                  <div className="ax-tier-price-box">
                    <div className="ax-tier-price">
                      {stdView.baselinePrice && <s className="ax-tier-strike">{stdView.baselinePrice}</s>}
                      <strong>{freeForAll ? formatPrice(0, stdView.activeOffer.currency, lang) : stdView.headlinePrice}</strong>
                      <span>{t.perMonthUnit}</span>
                      {!freeForAll && stdView.savedPct > 0 && <em className="ax-tier-disc">-{stdView.savedPct}%</em>}
                    </div>
                    {!freeForAll && period !== 'monthly' && (
                      <p className="ax-tier-billed">
                        {t.billedPeriod(stdView.totalPrice, stdView.months)}
                        {' · '}{stdView.activeOffer.recurring ? t.billedAuto : t.billedOnce}
                      </p>
                    )}
                    {!freeForAll && stdView.activeOffer.charge && (
                      <p className="ax-tier-fx">
                        {t.xofNote(formatPrice(stdView.activeOffer.charge.amount, stdView.activeOffer.charge.currency, lang))}
                      </p>
                    )}
                  </div>

                  <ul className="ax-tier-list">
                    {t.cards.standard.features.map(item => (
                      <li key={item}>
                        <span className="ax-chk" aria-hidden>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="ax-tier-foot">
                    {renderPaidAction('standard', stdView)}
                  </div>
                </article>

                {/* Exam Simulator Only Card */}
                <article className={`ax-tier-card is-exam${userPlan === 'exam' ? ' is-user-current' : ''}${focusedTier === 'exam' && userPlan !== 'exam' ? ' is-focused' : ''}`}>
                  <span className="ax-exam-pill">
                    <ExperimentOutlined aria-hidden /> {t.examBadge}
                  </span>

                  <div className="ax-tier-head">
                    <span className="ax-tier-ico is-teal"><ExperimentOutlined aria-hidden /></span>
                    <div>
                      <h2>{t.cards.exam.title}</h2>
                      <p>{t.cards.exam.subtitle}</p>
                    </div>
                  </div>

                  {examActivePeriods.length > 1 && (
                    <div className="ax-exam-periods" role="group" aria-label={t.cards.exam.title}>
                      {examActivePeriods.map(ep => (
                        <button
                          key={ep}
                          type="button"
                          className={`ax-exam-pbtn${resolvedExamPeriod === ep ? ' is-active' : ''}`}
                          onClick={() => setExamPeriodOverride(ep)}
                        >
                          {t.periodShort[ep]}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="ax-tier-price-box">
                    <div className="ax-tier-price">
                      {examView.baselinePrice && <s className="ax-tier-strike">{examView.baselinePrice}</s>}
                      <strong>{examView.headlinePrice}</strong>
                      <span>{t.perMonthUnit}</span>
                      {examView.savedPct > 0 && <em className="ax-tier-disc">-{examView.savedPct}%</em>}
                    </div>
                    {resolvedExamPeriod !== 'monthly' && (
                      <p className="ax-tier-billed">
                        {t.billedPeriod(examView.totalPrice, examView.months)}
                        {' · '}{examView.activeOffer.recurring ? t.billedAuto : t.billedOnce}
                      </p>
                    )}
                    {resolvedExamPeriod !== period && (
                      <p className="ax-tier-fx">{t.examDurationHint(t.periods[resolvedExamPeriod])}</p>
                    )}
                    {examView.activeOffer.charge && (
                      <p className="ax-tier-fx">
                        {t.xofNote(formatPrice(examView.activeOffer.charge.amount, examView.activeOffer.charge.currency, lang))}
                      </p>
                    )}
                    <div className="ax-credit-pills">
                      <span>{t.eeCreditTag(examView.activeOffer.ee_credits ?? 0)}</span>
                      <span>{t.eoCreditTag(examView.activeOffer.eo_credits ?? 0)}</span>
                    </div>
                  </div>

                  <p className="ax-tier-note is-teal">{t.examScopeNote}</p>

                  <ul className="ax-tier-list">
                    {t.cards.exam.features(examView.activeOffer.ee_credits ?? 0, examView.activeOffer.eo_credits ?? 0).map(item => (
                      <li key={item}>
                        <span className="ax-chk" aria-hidden>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="ax-tier-foot">
                    {renderPaidAction('exam', examView)}
                  </div>
                </article>

                {/* Premium Card (Featured Parisian Executive) */}
                <article className={`ax-tier-card is-premium${userPlan === 'premium' ? ' is-user-current' : ''}${focusedTier === 'premium' && userPlan !== 'premium' ? ' is-focused' : ''}`}>
                  <span className="ax-popular-pill">
                    <CrownFilled aria-hidden /> {t.mostPopular}
                  </span>

                  <div className="ax-tier-prem-cap">
                    <span className="ax-tier-ico is-gold"><CrownFilled aria-hidden /></span>
                    <div>
                      <h2>{t.cards.premium.title}</h2>
                      <p>{t.cards.premium.subtitle}</p>
                    </div>
                  </div>

                  <div className="ax-tier-prem-body">
                    <div className="ax-tier-price-box">
                      <div className="ax-tier-price">
                        {premView.baselinePrice && <s className="ax-tier-strike">{premView.baselinePrice}</s>}
                        <strong>{premView.headlinePrice}</strong>
                        <span>{t.perMonthUnit}</span>
                        {premView.savedPct > 0 && <em className="ax-tier-disc">-{premView.savedPct}%</em>}
                      </div>
                      {period !== 'monthly' && (
                        <p className="ax-tier-billed">
                          {t.billedPeriod(premView.totalPrice, premView.months)}
                          {' · '}{premView.activeOffer.recurring ? t.billedAuto : t.billedOnce}
                        </p>
                      )}
                      {premView.activeOffer.charge && (
                        <p className="ax-tier-fx">
                          {t.xofNote(formatPrice(premView.activeOffer.charge.amount, premView.activeOffer.charge.currency, lang))}
                        </p>
                      )}
                      <div className="ax-credit-pills is-prem">
                        <span>{t.eeCreditPerMoTag(premEe)}</span>
                        <span>{t.eoCreditPerMoTag(premEo)}</span>
                      </div>
                    </div>

                    {period !== 'monthly' && (
                      <p className="ax-tier-note is-prem">{t.premDripNote(premEe, premEo)}</p>
                    )}

                    <ul className="ax-tier-list">
                      {t.cards.premium.features(premEe, premEo, PERIOD_MONTHS[period]).map(item => (
                        <li key={item}>
                          <span className="ax-chk" aria-hidden>✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="ax-tier-foot">
                      {renderPaidAction('premium', premView)}
                    </div>
                  </div>
                </article>
              </div>

              <p className="ax-compare-jump">
                <a href="#compare-plans">{t.compareJump}</a>
              </p>

              {showManualRequest && user && (
                <div ref={manualRef} className="ax-sub-fallback">
                  <h3>{t.manualTitle}</h3>
                  <p>{t.manualText}</p>
                  <PremiumRequest lang={lang} withMessage />
                </div>
              )}

              {/* 3. Compare Plans Matrix (Desktop Table + Mobile 2x2 Cards) */}
              <section id="compare-plans" className="ax-cmp-section" aria-labelledby="ax-cmp-title">
                <div className="ax-cmp-intro">
                  <h2 id="ax-cmp-title">{t.compareTitle}</h2>
                  <p>{t.compareSub}</p>
                </div>

                <div className="ax-cmp-table-wrap">
                  <table className="ax-cmp-table">
                    <thead>
                      <tr>
                        <th scope="col" className="is-feature">{t.colFeatures}</th>
                        <th scope="col" className="is-free">{t.colFree}</th>
                        <th scope="col" className="is-standard">{t.colStandard}</th>
                        <th scope="col" className="is-exam">{t.colExam}</th>
                        <th scope="col" className="is-premium">{t.colPremium}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map(row => (
                        <tr key={row.id}>
                          <th scope="row" className="is-feature">
                            <span className="ax-cmp-rowlbl">
                              <CompareIcon kind={row.icon} />
                              <span>{row.label}</span>
                            </span>
                          </th>
                          <td className="is-free"><CompareCell val={row.free} /></td>
                          <td className="is-standard"><CompareCell val={row.standard} /></td>
                          <td className="is-exam"><CompareCell val={row.exam} /></td>
                          <td className="is-premium"><CompareCell val={row.premium} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Zero-overflow stacked 2x2 feature comparison on mobile screens */}
                <div className="ax-cmp-mobile">
                  {compareRows.map(row => (
                    <article key={row.id} className="ax-cmp-mcard">
                      <div className="ax-cmp-mhead">
                        <CompareIcon kind={row.icon} />
                        <strong>{row.label}</strong>
                      </div>
                      <div className="ax-cmp-mvals">
                        <div>
                          <span className="ax-cmp-mplan">{t.colFree}</span>
                          <CompareCell val={row.free} />
                        </div>
                        <div className="is-standard">
                          <span className="ax-cmp-mplan">{t.colStandard}</span>
                          <CompareCell val={row.standard} />
                        </div>
                        <div className="is-exam">
                          <span className="ax-cmp-mplan">{t.colExam}</span>
                          <CompareCell val={row.exam} />
                        </div>
                        <div className="is-premium">
                          <span className="ax-cmp-mplan">{t.colPremium}</span>
                          <CompareCell val={row.premium} />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* 4. Trust Bar */}
              <ul className="ax-trust-strip" aria-label={lang === 'fr' ? 'Garanties' : 'Guarantees'}>
                {t.trust.map(item => (
                  <li key={item.key}>
                    <span className="ax-trust-ico" aria-hidden>
                      {item.key === 'secure' && <SafetyCertificateOutlined />}
                      {item.key === 'flexible' && <CreditCardOutlined />}
                      {item.key === 'guarantee' && <SyncOutlined />}
                      {item.key === 'trusted' && <LockOutlined />}
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      {'stars' in item && item.stars && (
                        <div className="ax-trust-stars" aria-hidden>
                          <StarFilled /><StarFilled /><StarFilled /><StarFilled /><StarFilled />
                        </div>
                      )}
                      <span>{item.sub}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* 5. Billing & Access FAQ */}
              <section id="billing-faq" className="ax-faq-section" aria-labelledby="ax-faq-title">
                <div className="ax-faq-aside">
                  <span className="ax-faq-eyebrow">
                    <i className="ax-faq-flag" aria-hidden />
                    {t.faqEyebrow}
                  </span>
                  <h2 id="ax-faq-title">{t.faqTitle}</h2>
                  <p className="ax-faq-sub">{t.faqSub}</p>
                  <div className="ax-faq-help">
                    <span className="ax-faq-help-ico" aria-hidden>
                      <QuestionCircleOutlined />
                    </span>
                    <div className="ax-faq-help-copy">
                      <strong>{t.faqHelpTitle}</strong>
                      <p>{t.faqHelpDesc}</p>
                      <Link to={lang === 'fr' ? '/fr/formulaire/' : '/form/'} className="ax-faq-help-link">
                        {t.faqHelpCta} <ArrowRightOutlined aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="ax-faq-list">
                  {faqs.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    const panelId = `ax-faq-panel-${idx}`;
                    return (
                      <div key={item.q} className={`ax-faq-item${isOpen ? ' is-open' : ''}`}>
                        <h3 className="ax-faq-h">
                          <button
                            type="button"
                            className="ax-faq-trigger"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                          >
                            <span className="ax-faq-num" aria-hidden>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="ax-faq-q">{item.q}</span>
                            <span className="ax-faq-toggle" aria-hidden>
                              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M8 3.25v9.5" className="ax-faq-plus-v" />
                                <path d="M3.25 8h9.5" />
                              </svg>
                            </span>
                          </button>
                        </h3>
                        {isOpen && (
                          <div id={panelId} className="ax-faq-panel">
                            <p>{item.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {/* 6. Active Recurring Subscription Controls & Payment History */}
          {user && (activeSub || (billingData?.payments.length ?? 0) > 0) && (
            <div className="ax-sub-manage-grid">
              {activeSub && (
                <section className="ax-sub-box">
                  <h2>{t.subHeading}{activeSub.name[lang] ? `: ${activeSub.name[lang]}` : ''}</h2>
                  <p className="ax-sub-box-desc">
                    {activeSub.status === 'active' && activeSub.next_payment_date
                      ? t.subActive(fmtDate(activeSub.next_payment_date, lang))
                      : activeSub.status === 'non-renewing'
                        ? t.subNonRenewing
                        : activeSub.status === 'attention'
                          ? t.subAttention
                          : ''}
                  </p>
                  {activeSub.status !== 'non-renewing' && (
                    <div className="ax-row">
                      <button
                        type="button"
                        className="lp-btn lp-btn-ghost"
                        disabled={subBusy}
                        onClick={() => void manageSub('/learn/billing/subscription/card')}
                      >
                        {t.updateCard}
                      </button>
                      <button
                        type="button"
                        className="ax-linkbtn"
                        disabled={subBusy}
                        onClick={() => void manageSub('/learn/billing/subscription/cancel', t.cancelConfirm)}
                      >
                        {t.cancelSub}
                      </button>
                    </div>
                  )}
                  {subError && <p className="ax-error" role="alert">{subError}</p>}
                </section>
              )}

              {billingData && billingData.payments.length > 0 && (
                <section className="ax-sub-box">
                  <h2>{t.historyTitle}</h2>
                  <p className="ax-sub-box-desc">{t.historySub}</p>
                  <ul className="ax-payments">
                    {billingData.payments.map(p => (
                      <li key={p.reference}>
                        <span className="ax-pay-meta">
                          <strong>
                            {p.name[lang] || p.name.en || 'Plan'}
                            {p.renewal ? ` · ${t.renewalTag}` : ''}
                            {p.invoice_number && <code className="ax-inv-num">{p.invoice_number}</code>}
                          </strong>
                          <small>
                            {fmtDate(p.paid_at || p.created_at, lang)}
                            {p.status === 'success' && p.premium_until ? ` · ${t.paidUntil(fmtDate(p.premium_until, lang))}` : ''}
                          </small>
                        </span>
                        <div className="ax-pay-right">
                          <span className="ax-pay-amount">{formatPrice(p.amount, p.currency, lang)}</span>
                          <span className={`ax-pay-status is-${p.status}`}>{t.statusLabels[p.status] || p.status}</span>
                          {p.has_invoice && (
                            <button
                              type="button"
                              className="ax-inv-btn"
                              disabled={invBusy === p.reference}
                              onClick={() => void openInvoice(p)}
                            >
                              {invBusy === p.reference ? <LoadingOutlined /> : <DownloadOutlined />}
                              <span>{t.invoiceBtn}</span>
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {invError && <p className="ax-error" role="alert">{invError}</p>}
                </section>
              )}
            </div>
          )}
        </div>
      </section>

      {activeReviewData && user && (
        <CheckoutReviewModal
          open={Boolean(activeReviewData)}
          lang={lang}
          tier={activeReviewData.tier}
          period={activeReviewData.period}
          offer={activeReviewData.tierObj.periods[activeReviewData.period]}
          baselineMonthlyAmount={activeReviewData.tierObj.periods.monthly.amount}
          eeCredits={reviewEeCredits}
          eoCredits={reviewEoCredits}
          userEmail={user.email}
          isExtension={activeReviewData.isExtension}
          autoStart={Boolean(activeReviewData.auto)}
          availablePeriods={activeReviewData.tierObj.periods}
          onSwitchPeriod={(nextP) => {
            setPeriod(nextP);
            setExamPeriodOverride(nextP);
            setReviewState(prev => (prev ? { ...prev, period: nextP, auto: false } : prev));
          }}
          onClose={() => setReviewState(null)}
        />
      )}
    </LearnShell>
  );
}

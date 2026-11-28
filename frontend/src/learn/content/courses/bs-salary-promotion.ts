import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Negotiating salary or a promotion in French requires tact, precision, and clear preparation. Master how to frame your achievements and market benchmarks, evaluate full compensation packages beyond base pay, and close career conversations with concrete written commitments.',
    'Négocier son salaire ou une promotion en français demande tact, précision et préparation. Apprenez à présenter vos réussites et les repères du marché, évaluer l’ensemble de la rémunération au-delà du fixe et conclure votre entretien avec des engagements écrits clairs.',
  ),
  outcomes: [
    b('Present achievements and market benchmarks calmly during annual reviews', 'Présenter ses résultats et les repères du marché avec sérénité'),
    b('Distinguish gross vs net pay and discuss bonuses, profit-sharing, and leave', 'Distinguer brut et net et négocier fixe, variable, intéressement et jours de repos'),
    b('Propose constructive alternatives when base salary budgets are temporarily tight', 'Proposer des alternatives constructives si l’enveloppe fixe est limitée'),
    b('Secure clear written promotion criteria and follow-up review dates', 'Obtenir des critères d’évolution précis et formaliser la suite par écrit'),
  ],
};

const C = 'bs-salary-promotion';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['salary-review-value-benchmarks', 'bilan-annuel-et-fourchette-du-marche'],
    b('Annual reviews & market benchmarks', 'Préparer l’entretien annuel et situer le marché'),
    b('Connect your expanded responsibilities and market ranges to a coherent raise request.', 'Relier l’élargissement de vos missions et les fourchettes du marché à une demande cohérente.'),
    [
      b('Anchor compensation discussions in added scope and measurable results', 'Fonder votre demande sur vos résultats et l’élargissement du poste'),
      b('Discuss French gross annual salary (« brut annuel ») accurately', 'Parler de salaire brut annuel et de fourchette du marché sans confusion'),
      b('Introduce market benchmarks without sounding adversarial', 'Présenter des repères de marché de manière constructive'),
    ],
    13,
    [
      card(
        b('Building your compensation case', 'Construire un argumentaire solide'),
        b(
          'In France, raising salary purely around personal costs (*« Tout augmente »*) rarely convinces. Anchor your request in **business value**: **l’élargissement de mon périmètre**, **la montée en compétences**, **des résultats mesurables**, and **la fourchette du marché à responsabilités équivalentes**.',
          'Appuyer une demande d’augmentation uniquement sur ses dépenses personnelles convainc rarement. Ancrez votre propos dans la **valeur apportée** : **l’élargissement de mon périmètre**, **ma montée en compétences**, **des résultats mesurables** et **la fourchette du marché à responsabilités équivalentes**.',
        ),
        {
          table: {
            head: [b('Angle', 'Angle'), b('Strong French framing', 'Formule convaincante'), b('Avoid', 'À éviter')],
            rows: [
              [b('Scope', 'Périmètre'), 'J’ai repris le suivi de trois comptes clés.', b('I work very hard.', 'Je travaille dur.')],
              [b('Market', 'Marché'), 'Sur des postes comparables, la fourchette se situe…', b('My friend earns more.', 'Mon ami gagne plus.')],
              [b('Tone', 'Ton'), 'Une revalorisation me semble cohérente.', b('Pay me or I leave.', 'Payez ou je pars.')],
            ],
          },
          ex: [
            ['Au regard des résultats obtenus cette année, je souhaite évoquer une revalorisation salariale.', 'Given the results achieved this year, I would like to discuss a salary review.'],
            ['À périmètre équivalent, la rémunération du marché se situe entre 48 et 52 k€ brut.', 'For equivalent scope, market pay sits between 48k and 52k gross.'],
          ],
        },
      ),
      tip(
        b('Gross annual vs net monthly in France', 'Brut annuel et net mensuel en France'),
        b(
          'French job offers and salary negotiations always quote **le salaire brut annuel** (gross per year, e.g., *50 k€ brut par an*). For private-sector cadres, net pay before income tax is roughly **75–78 % of gross**, and income tax (**le prélèvement à la source**) is deducted directly on the payslip.',
          'En France, les négociations portent toujours sur **le salaire brut annuel** (*50 k€ brut/an*). Pour un cadre du privé, le net avant impôt représente environ **75 à 78 % du brut**, puis **le prélèvement à la source** est déduit sur la fiche de paie.',
        ),
      ),
      flash(
        b('Salary review words', 'Mots de l’évaluation'),
        [
          ['le salaire brut annuel', b('gross annual salary', 'rémunération annuelle avant cotisations')],
          ['la fourchette du marché', b('market salary range', 'niveaux pratiqués dans le secteur')],
          ['une revalorisation', b('a pay adjustment / raise', 'mise à niveau du salaire')],
          ['à périmètre équivalent', b('for equivalent scope', 'à responsabilités comparables')],
          ['une montée en compétences', b('skills growth / upskilling', 'acquisition de nouvelles maîtrises')],
        ],
      ),
      mc(
        P.best,
        [
          'Au regard des responsabilités reprises cette année et des repères du marché sur des postes comparables, une revalorisation me semble cohérente.',
          'La vie coûte cher et mon loyer augmente, donc donnez-moi plus.',
          'Tout le monde dans mon équipe gagne plus que moi, c’est injuste.',
          'Si je n’ai pas dix pour cent ce soir, je pose ma démission demain.',
        ],
        {
          fr: 'Vous ouvrez le sujet de votre salaire lors de l’entretien annuel :',
          explain: b('Combining added responsibilities with objective market ranges keeps the talk calm and professional.', 'Associer responsabilités accrues et repères du marché reste factuel et constructif.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Guide interne — Préparer votre entretien annuel', 'Guide interne — Préparer votre entretien annuel'),
          text: '1. Bilan des objectifs fixés en début d’exercice (atteints ou dépassés).\n2. Nouvelles missions prises en charge hors fiche de poste initiale.\n3. Projets et formations souhaités pour l’année à venir.\n4. Échange sur l’évolution professionnelle et la rémunération.',
        },
        b('Which point supports a raise request best according to the guide?', 'Quel élément appuie le mieux une demande d’augmentation selon ce guide ?'),
        [
          b('New duties taken on beyond the initial job description', 'Les nouvelles missions assumées hors fiche de poste initiale'),
          b('Personal commuting expenses only', 'Uniquement les frais de trajet personnels'),
          b('Complaints about lunchroom hours', 'Des plaintes sur les horaires de cantine'),
          b('Avoiding any training for next year', 'Le refus de toute formation l’an prochain'),
        ],
        {
          explain: b('Point 2 highlights « nouvelles missions prises en charge hors fiche de poste ».', 'Le point 2 valorise les nouvelles missions prises hors fiche de poste.'),
        },
      ),
      gap(
        P.complete,
        'Compte tenu de ma ___ en compétences, je souhaite situer ma rémunération dans la ___ haute du marché.',
        [['montée'], ['fourchette']],
        {
          choices: [
            ['montée', 'perte', 'pause'],
            ['fourchette', 'facture', 'semaine'],
          ],
          explain: b('montée en compétences = skills growth; fourchette haute du marché = upper market range.', 'On parle de montée en compétences et de fourchette haute du marché.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le salaire brut', b('gross salary', 'avant cotisations sociales')],
          ['le salaire net', b('net take-home pay', 'après cotisations')],
          ['la fourchette du marché', b('market salary band', 'repère sectoriel')],
          ['une revalorisation', b('a pay raise / adjustment', 'augmentation ou rattrapage')],
          ['à périmètre égal', b('for equal scope', 'à missions comparables')],
        ],
      ),
      ord(
        P.order,
        'Mes résultats dépassent les objectifs fixés au début de l’année.',
        {
          tr: 'My results exceed the targets set at the beginning of the year.',
          extra: ['pourtant', 'sans'],
          explain: b('State clear outperformance factually before naming any figure.', 'Rappelez factuellement vos résultats avant d’avancer un chiffre.'),
        },
      ),
      sort(
        b('Sort into Strong professional arguments or Weak personal arguments.', 'Classez : argument solide ou argument fragile.'),
        [b('Strong professional argument', 'Argument professionnel solide'), b('Weak personal argument', 'Argument fragile')],
        [
          ['élargissement de mon portefeuille client', 0],
          ['hausse de mon loyer ce mois-ci', 1],
          ['repères de rémunération du secteur', 0],
          ['comparaison vague avec un collègue', 1],
          ['dépassement des objectifs trimestriels', 0],
          ['envie d’acheter une nouvelle voiture', 1],
        ],
      ),
    ],
    [
      b('Always quote « salaire brut annuel » in French reviews and negotiations.', 'Exprimez toujours les montants en « salaire brut annuel » lors des négociations.'),
      b('Anchor raises in business value: expanded scope, measurable results, and market bands.', 'Fondez votre demande sur le périmètre élargi, les résultats et la fourchette du marché.'),
      b('Stay constructive and factual—avoid personal expenses or ultimatums.', 'Restez factuel : évitez arguments personnels et ultimatums.'),
    ],
    [
      ['le brut annuel', b('gross annual pay', 'avant déductions')],
      ['la fourchette', b('the salary band / range', 'écart mini-maxi')],
      ['une revalorisation', b('a pay adjustment', 'mise à niveau salariale')],
      ['à périmètre égal', b('for equal scope', 'à poste comparable')],
      ['le prélèvement à la source', b('pay-as-you-earn income tax', 'impôt prélevé sur le salaire')],
    ],
  ),

  lesson(
    C,
    2,
    ['salary-compensation-package', 'negocier-package-et-avantages'],
    b('Framing the full compensation package', 'Négocier fixe, variable et avantages'),
    b('Explore base pay, performance bonuses, profit-sharing, and remote or leave benefits smoothly.', 'Discuter salaire fixe, part variable, intéressement, télétravail et jours de repos.'),
    [
      b('Distinguish fixed pay, variable bonuses, and profit-sharing mechanisms', 'Distinguer fixe, part variable, intéressement et participation'),
      b('Propose smart alternatives when fixed budgets are capped', 'Proposer des alternatives créatives quand l’enveloppe fixe est bloquée'),
      b('Use the conditional cleanly to test mutually beneficial packages', 'Employer le conditionnel pour explorer des solutions gagnant-gagnant'),
    ],
    13,
    [
      card(
        b('Looking at total compensation', 'Raisonner en rémunération globale'),
        b(
          'Even when base pay (**le fixe**) is tight, French packages offer real levers: **la part variable** (performance bonus), **l’intéressement et la participation** (company profit-sharing), **les jours de RTT** (extra statutory leave), **le télétravail**, or **un budget formation**.',
          'Même si **le fixe** est temporairement encadré, la rémunération globale offre plusieurs leviers : **la part variable**, **l’intéressement et la participation**, **les jours de RTT**, **le télétravail** ou **un plan de formation certifiant**.',
        ),
        {
          ex: [
            ['Si l’enveloppe du fixe est limitée cette année, pourrions-nous indexer une prime sur deux objectifs mesurables ?', 'If the fixed-pay budget is capped this year, could we tie a bonus to two measurable goals?'],
            ['L’intéressement et la participation représentent environ un mois de salaire supplémentaire.', 'Profit-sharing schemes add roughly one extra month of pay.'],
          ],
        },
      ),
      culture(
        b('What « RTT » and « intéressement » mean in France', 'Comprendre les RTT et l’intéressement'),
        b(
          'Under the 35-hour legal framework, employees working 38–39 hours or on **forfait jours** receive extra paid days off called **RTT** (*Réduction du Temps de Travail*, often 8–12 days/year on top of 25 paid vacation days). Together with **intéressement**, they meaningfully raise real hourly value.',
          'En France, les salariés dépassant 35 heures ou au **forfait jours** bénéficient souvent de **RTT** (8 à 12 jours de repos en plus des 25 jours de congés payés). Ajoutés à l’**intéressement**, ces avantages pèsent lourd dans l’équilibre global.',
        ),
      ),
      flash(
        b('Compensation levers', 'Leviers de rémunération'),
        [
          ['la rémunération fixe', b('base salary', 'part garantie chaque mois')],
          ['la part variable', b('variable / performance bonus', 'prime liée aux résultats')],
          ['l’intéressement', b('company profit-sharing', 'prime collective liée à la performance')],
          ['les RTT', b('extra statutory leave days', 'jours de repos compensateurs')],
          ['une enveloppe budgétaire', b('a budget envelope', 'montant maximal alloué')],
        ],
      ),
      mc(
        P.best,
        [
          'Si l’enveloppe du fixe est contrainte ce semestre, pourrions-nous envisager une prime liée à deux objectifs précis ou une révision dans six mois ?',
          'Si vous n’avez pas d’argent pour le fixe, je ne fais plus rien.',
          'Donnez-moi seulement des RTT sans jamais travailler.',
          'Alors je veux doubler mon salaire fixe malgré votre refus.',
        ],
        {
          fr: 'Votre manager vous explique que les hausses de fixe sont gelées ce trimestre :',
          explain: b('Accepting the constraint while pivoting to variable targets or a 6-month review keeps progress alive.', 'Reconnaître la contrainte tout en ouvrant l’option variable ou un point à 6 mois reste constructif.'),
        },
      ),
      gap(
        P.complete,
        'À défaut d’ajuster le ___ immédiatement, je suis ouvert à une ___ sur objectifs dès ce trimestre.',
        [['fixe'], ['prime']],
        {
          choices: [
            ['fixe', 'congé', 'trajet'],
            ['prime', 'dette', 'pause'],
          ],
          explain: b('À défaut de = failing / if not possible; ajuster le fixe vs une prime sur objectifs.', 'À défaut d’ajuster le fixe, on propose une prime sur objectifs.'),
        },
      ),
      ord(
        P.order,
        'Nous pourrions prévoir un point d’étape écrit dans six mois.',
        {
          tr: 'We could schedule a written check-in in six months.',
          extra: ['jamais', 'hier'],
          explain: b('Conditional pourrions softens proposals; un point d’étape écrit locks in accountability.', 'Le conditionnel adoucit la proposition tout en demandant un suivi écrit.'),
        },
      ),
      conj(
        'négocier',
        b('conditional present', 'conditionnel présent'),
        [
          ['je', 'négocierais'],
          ['tu', 'négocierais'],
          ['il / elle', 'négocierait'],
          ['nous', 'négocierions'],
          ['vous', 'négocieriez'],
          ['ils / elles', 'négocieraient'],
        ],
        {
          given: [0, 3],
          explain: b('Note -i- before -ons/-ez in conditional forms: nous négocierions, vous négocieriez.', 'Attention au -i- suivi des terminaisons -ions / -iez : nous négocierions.'),
        },
      ),
      dlg(
        b('Exploring package trade-offs', 'Négocier au-delà du salaire fixe'),
        b('Employee Léa and Director Marc seek common ground when base raises are temporarily capped.', 'La salariée Léa et son directeur Marc cherchent un accord malgré un budget fixe contraint.'),
        [['Léa', 'f'], ['Marc', 'm']],
        [
          [0, 'Je comprends que les hausses de fixe soient limitées ce semestre, Marc. Néanmoins, mon rôle s’est nettement élargi avec la formation des juniors.', 'I understand base increases are limited this half, Marc. Still, my role has noticeably expanded with junior training.'],
          [1, 'C’est tout à fait juste, Léa. Ton impact sur l’équipe est réel.', 'That is completely fair, Léa. Your impact on the team is real.'],
          [0, {
            options: [
              'Dans ce cas, pourrions-nous envisager une prime sur objectifs dès ce trimestre et un point écrit en octobre pour réévaluer le fixe ?',
              'Alors je prends quatre semaines de vacances supplémentaires dès lundi.',
              'Très bien, oublions complètement ma carrière.',
            ],
            explain: b('Pivot calmly to a measurable bonus now plus a dated written review for base pay.', 'Proposez une prime mesurable immédiate et un rendez-vous daté pour le fixe.'),
          }],
        ],
      ),
    ],
    [
      b('Negotiate the whole package: « fixe », « part variable », « intéressement », « RTT », and training.', 'Raisonnez en rémunération globale : fixe, variable, intéressement, RTT et formation.'),
      b('When « le fixe » is frozen, pivot with « À défaut de…, pourrions-nous envisager… ? ».', 'Si le fixe est gelé, proposez une prime sur objectifs ou une clause de revoyure.'),
      b('Always anchor delayed adjustments to a dated « point d’étape écrit ».', 'Fixez toujours un point d’étape daté par écrit.'),
    ],
    [
      ['le fixe', b('base salary', 'rémunération garantie')],
      ['la part variable', b('variable bonus', 'prime sur résultats')],
      ['l’intéressement', b('profit-sharing bonus', 'prime collective')],
      ['à défaut de', b('failing / in the absence of', 'faute de pouvoir')],
      ['un point d’étape', b('a milestone review', 'bilan intermédiaire')],
    ],
  ),

  lesson(
    C,
    3,
    ['salary-asking-promotion', 'demander-une-augmentation-et-conclure'],
    b('Negotiating promotions & closing cleanly', 'Demander une promotion et conclure par écrit'),
    b('Ask clearly for a promotion, nail down objective criteria, and lock agreements in writing.', 'Formuler une demande de promotion, exiger des critères précis et confirmer par écrit.'),
    [
      b('Request a promotion and state target salary ranges with poise', 'Demander une promotion et annoncer votre fourchette avec assurance'),
      b('Turn vague promises (« on verra l’an prochain ») into concrete criteria', 'Transformer un « on verra » en critères mesurables'),
      b('Send a crisp post-meeting recap email confirming next steps', 'Envoyer un courriel récapitulatif actant les engagements pris'),
    ],
    13,
    [
      card(
        b('Pinning down criteria & closing in writing', 'Objectiver la promotion et acter par écrit'),
        b(
          'If a manager replies *« On verra l’an prochain »*, stay calm and ask for precision: **Quels critères mesurables devons-nous valider ensemble pour acter mon passage au poste senior en janvier ?** Always follow the conversation with a brief recap email to **acter par écrit les décisions convenues**.',
          'Face à un vague *« On verra l’an prochain »*, demandez des repères clairs : **Quels critères mesurables devons-nous valider ensemble pour acter mon passage au niveau senior en janvier ?** Terminez toujours par un courriel pour **acter par écrit les engagements pris**.',
        ),
        {
          ex: [
            ['Je vise une fourchette comprise entre 52 et 55 k€ brut annuel selon la part variable.', 'I am targeting a range between 52k and 55k gross annually depending on variable pay.'],
            ['Je vous remercie pour cet échange constructif et confirme ci-dessous les points actés.', 'Thank you for this constructive talk; I confirm below the agreed points.'],
          ],
        },
      ),
      trap(
        b('Never apologise for discussing your pay', 'Ne vous excusez jamais de parler salaire'),
        b(
          'Openers like *« Pardon de vous déranger avec une question d’argent… »* immediately undercut your leverage. Compensation reviews are normal professional dialogue—say simply: **« Je souhaiterais aborder l’évolution de mon poste et de ma rémunération. »**',
          'Des formules comme *« Pardon de vous embêter avec l’argent… »* affaiblissent d’emblée votre position. Parler évolution est légitime : dites sobrement **« Je souhaiterais aborder l’évolution de mon poste et de ma rémunération. »**',
        ),
      ),
      flash(
        b('Promotion & follow-up', 'Promotion et conclusion'),
        [
          ['une promotion', b('a promotion', 'accès à un poste supérieur')],
          ['viser une fourchette', b('to target a range', 'annoncer un niveau souhaité')],
          ['des critères mesurables', b('measurable criteria', 'repères précis à atteindre')],
          ['acter par écrit', b('to put on record in writing', 'confirmer officiellement par écrit')],
          ['un échange constructif', b('a constructive discussion', 'entretien positif et utile')],
        ],
      ),
      mc(
        P.best,
        [
          'Je comprends les contraintes actuelles ; quels indicateurs précis devons-nous valider ensemble pour enclencher ma promotion en janvier ?',
          'Bon, d’accord, je vais attendre sans poser aucune question.',
          'Vous dites toujours « l’an prochain » pour ne jamais payer personne !',
          'Donnez-moi le titre de directeur dès demain matin.',
        ],
        {
          fr: 'Votre responsable répond : « La promotion n’est pas possible tout de suite, on verra plus tard. »',
          explain: b('Asking calmly for exact indicators and a target month turns a vague brush-off into a plan.', 'Demander des indicateurs précis et une échéance transforme un report flou en plan d’action.'),
        },
      ),
      pairs(
        P.match,
        [
          ['aborder un sujet', b('to bring up a topic', 'ouvrir la discussion')],
          ['acter une décision', b('to formalise a decision', 'valider officiellement')],
          ['viser une fourchette', b('to aim for a salary range', 'situer une attente chiffrée')],
          ['des critères objectifs', b('objective criteria', 'repères vérifiables')],
          ['confirmer par écrit', b('to confirm in writing', 'envoyer un récapitulatif')],
        ],
      ),
      gap(
        P.complete,
        'Pour préparer la suite, je vous propose d’___ par écrit les critères de ___ convenus aujourd’hui.',
        [['acter'], ['progression']],
        {
          choices: [
            ['acter', 'oublier', 'refuser'],
            ['progression', 'retard', 'pause'],
          ],
          explain: b('acter par écrit = put formally in writing; critères de progression = growth criteria.', 'On acte par écrit les critères de progression convenus.'),
        },
      ),
      ord(
        P.order,
        'Quels objectifs précis permettront d’envisager cette promotion dès l’automne ?',
        {
          tr: 'Which specific goals will allow us to consider this promotion as early as autumn?',
          extra: ['sans', 'pourquoi'],
          explain: b('Asking about future promotion conditions with permettront de sounds poised and forward-looking.', 'Quels objectifs précis permettront de… oriente la discussion vers des critères concrets.'),
        },
      ),
      dlg(
        b('Finalising a raise and next steps', 'Conclure une négociation salariale'),
        b('Karim and his manager Camille reach agreement on a pay bump and future promotion path.', 'Karim et sa responsable Camille s’accordent sur une hausse et un cap d’évolution.'),
        [['Karim', 'm2'], ['Camille', 'f']],
        [
          [0, 'Pour résumer, si je vise une fourchette autour de 50 k€ brut, cela vous paraît-il envisageable au vu de mon bilan ?', 'To summarise, if I target a range around 50k gross, does that seem feasible given my review?'],
          [1, 'Oui, nous pouvons valider 49 k€ fixe dès le mois prochain, plus 2 500 € de variable sur le lancement produit.', 'Yes, we can sign off on 49k base next month, plus a 2,500 variable bonus on the product launch.'],
          [0, {
            options: [
              'Merci beaucoup, Camille. Je vous envoie dès cet après-midi un court récapitulatif écrit avec ces chiffres et nos objectifs pour le passage senior.',
              'D’accord, pas besoin de trace écrite, je fais confiance les yeux fermés.',
              'C’est encore trop peu, rendez-vous aux prud’hommes.',
            ],
            explain: b('Accept graciously and lock the figures and future criteria in a polite written follow-up.', 'Acceptez avec tact et verrouillez chiffres et suite par un récapitulatif écrit.'),
          }],
        ],
      ),
      write(
        b('Write a post-negotiation follow-up email', 'Rédigez le courriel de suivi après entretien'),
        b('Write a concise B2 follow-up email (60–100 words) after your career review: thank your manager, recall two achievements or expanded duties, state the agreed or requested next step (pay adjustment or measurable criteria), and confirm the written date.', 'Rédigez un courriel de suivi B2 (60–100 mots) après votre entretien : remerciez votre responsable, rappelez deux acquis ou missions élargies, précisez les conditions retenues (revalorisation ou critères d’évolution) et datez le prochain point.'),
        60,
        100,
        [
          b('Thank your manager and keep a positive tone', 'Remercier avec un ton positif et constructif'),
          b('Summarise concrete duties or achievements discussed', 'Rappeler deux réalisations ou missions abordées'),
          b('Confirm agreed figures or promotion criteria and next review date', 'Acter les chiffres, critères d’évolution et la date suivante'),
        ],
        'Objet : Suivi de notre entretien annuel — Évolution et objectifs\n\nBonjour Camille,\n\nJe vous remercie pour notre échange constructif de ce matin. Comme évoqué, j’ai pris en charge cette année le suivi de trois comptes stratégiques ainsi que l’accompagnement de deux recrues.\n\nJe confirme donc notre accord de principe pour une revalorisation du fixe à 49 k€ brut dès le 1er juin, complétée par une prime sur le lancement d’automne. Nous ferons un point d’étape écrit le 15 novembre sur les critères de passage au poste senior.\n\nBien cordialement,\nKarim',
        { phrases: ['Je vous remercie pour notre échange constructif', 'Comme évoqué,', 'Je confirme donc…', 'Nous ferons un point d’étape écrit le…'] },
      ),
    ],
    [
      b('Never apologise for raising salary—use « Je souhaiterais aborder l’évolution de ma rémunération ».', 'Ne vous excusez pas d’aborder votre salaire.'),
      b('Counter vague delays with measurable criteria and a specific review month.', 'Face à un « on verra », demandez des critères mesurables et un mois précis.'),
      b('Always confirm figures, bonus terms, and dates via a brief written recap (« acter par écrit »).', 'Confirmez toujours montants et critères par un courriel récapitulatif.'),
    ],
    [
      ['une promotion', b('a promotion', 'accès à un poste supérieur')],
      ['acter par écrit', b('to confirm in writing', 'fixer par écrit')],
      ['des critères mesurables', b('measurable criteria', 'objectifs vérifiables')],
      ['une clause de revoyure', b('a scheduled review clause', 'date prévue de réexamen')],
      ['un accord de principe', b('an agreement in principle', 'validation de départ')],
    ],
  ),
];

export default lessons;

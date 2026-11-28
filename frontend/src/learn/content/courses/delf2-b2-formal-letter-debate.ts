import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'DELF B2 evaluates both formal official writing (letters to a mayor, company director, or school principal) and calm, persuasive oral debating before a two-person jury. Master exact French titles and closings, diplomatic subjunctive complaints, and evidence-backed jury rebuttals.',
    'Le DELF B2 évalue à la fois la correspondance officielle (lettre à un maire, un directeur ou un proviseur) et le débat argumenté face au jury. Maîtrisez appellations exactes et formules finales, diplomatie au subjonctif et réfutations calmes appuyées sur des faits.',
  ),
  outcomes: [
    b('Use exact formal French salutations, diplomatic objections, and matching closings', 'Employer sans erreur les formules d’appel, la critique diplomate et la prise de congé'),
    b('Handle formal subjunctive structures (il serait souhaitable que, bien que) accurately', 'Conjuguer et placer justement les subjonctifs de la lettre formelle B2'),
    b('Rebut devil’s-advocate jury questions calmly with structured evidence and nuance', 'Réfuter avec sang-froid les objections d’un jury jouant l’avocat du diable'),
    b('Write a complete 230–270 word formal DELF B2 letter to a company director', 'Rédiger une lettre formelle DELF B2 complète (230–270 mots) adressée à une direction'),
  ],
};

const DOC_DEBATE: Doc = {
  look: 'article',
  title: b('Sujet d’oral DELF B2 – Ville sans voiture le dimanche', 'Sujet d’oral DELF B2 – Centres-villes sans voitures le dimanche'),
  text: 'Plusieurs métropoles françaises généralisent les dimanches piétons dans leurs quartiers centraux afin de réduire le bruit, encourager les mobilités douces et redonner de l’espace aux familles. Cependant, plusieurs associations de personnes âgées et certains restaurateurs déplorent des difficultés d’accès pour les visiteurs venus de périphérie.',
};

const DOC_LETTER: Doc = {
  look: 'letter',
  title: b('Sujet de production écrite DELF B2', 'Sujet écrit DELF B2 – Suppression du télétravail'),
  text: 'La direction générale de votre entreprise vient d’annoncer par note interne la suppression complète des deux jours de télétravail hebdomadaires dès le trimestre prochain, afin de « renforcer la cohésion ». En tant que représentant(e) du personnel, vous écrivez à Madame la Directrice des ressources humaines (250 mots) pour contester cette décision brutale, exposer les difficultés concrètes pour les salariés et proposer une solution intermédiaire.',
};

const C = 'delf2-b2-formal-letter-debate';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['delf2-b2-courriers-officiels-et-appel', 'delf2-b2-courriers-officiels-et-appel-fr'],
    b('Formal salutations & diplomatic letters', 'Appels officiels et courriers diplomates'),
    b('Address authorities accurately, challenge decisions tactfully using the subjunctive, and close formally.', 'Maîtriser titres d’appel exacts, contestation diplomate au subjonctif et formules finales officielles.'),
    [
      b('Choose exact French official titles without Englishisms (never Cher Monsieur le Directeur)', 'Employer les titres exacts sans calque anglais (jamais *Cher Monsieur le Directeur)'),
      b('Conjugate key formal subjunctives (pouvoir, faire, savoir, être) cleanly', 'Conjuguer sans faute les subjonctifs essentiels du style officiel'),
      b('Match the exact opening title inside the closing prise de congé', 'Reprendre fidèlement le titre d’appel dans la formule de politesse finale'),
    ],
    13,
    [
      exam(
        b('Why DELF B2 deducts register marks immediately on salutations', 'Pourquoi les formules d’encadrement comptent dès la lecture'),
        b(
          'In DELF B2 Production Écrite (250 words minimum, ~230–270 target), examiners glance at **line 1 and the last line** first. Writing *« Cher Monsieur le Maire »* or signing off with *« Cordialement »* to a director drops your sociolinguistic mark instantly. Match **exact title at top** (*Madame la Directrice,*) with **exact title at bottom** (*…je vous prie d’agréer, Madame la Directrice, l’expression de mes salutations distinguées.*).',
          'En production écrite DELF B2 (~250 mots), le correcteur regarde d’abord **la première et la dernière ligne**. Écrire *« Cher Monsieur le Maire »* ou terminer par *« Cordialement »* coûte des points de registre sociolinguistique. Accordez exactement **l’appel initial** (*Madame la Directrice,*) et **la formule finale** (*…je vous prie d’agréer, Madame la Directrice, l’expression de mes salutations distinguées.*).',
        ),
      ),
      trap(
        b('Four salutation & tone errors to banish forever', 'Quatre erreurs d’appel et de ton à bannir'),
        b(
          '1. **Never use Cher/Chère** for officials (*Monsieur le Proviseur,*, never *Cher Proviseur*).\n2. **Never write Chère Madame la Directrice** in an institutional dispute.\n3. **Use the subjunctive** after diplomatic requests: *Il serait souhaitable que vous **puissiez** revoir…* / *Bien que nous **ayons** conscience…*\n4. **Keep pronouns clear**: sign off as **un représentant**, never mixing *nous* and *je* clumsily.',
          '1. **Jamais de Cher/Chère** avec une fonction officielle (*Monsieur le Proviseur,*, jamais *Cher Proviseur*).\n2. **Ne mélangez pas** *Bonjour* et une lettre officielle.\n3. **Employez le subjonctif** après les tournures diplomates : *Il serait souhaitable que vous **puissiez**…* / *Bien que nous **ayons** conscience…*\n4. **Gardez la même personne** (*je* ou *nous* au nom de l’équipe) avec constance.',
        ),
      ),
      flash(
        b('Diplomatic request & closing toolkit B2', 'Formules de lettre officielle B2'),
        [
          ['Monsieur le Directeur / Madame la Directrice,', b('Dear Sir / Madam (to company/school head)', 'Formule d’appel officielle exacte')],
          ['J’ai l’honneur d’attirer votre attention sur…', b('I would like to bring to your attention…', 'Entrée formelle ferme et courtoise')],
          ['Il serait souhaitable que + subjonctif', b('It would be desirable that…', 'Demande diplomate au conditionnel + subjonctif')],
          ['Vous n’êtes pas sans savoir que…', b('As you are doubtless aware…', 'Rappelle poliment une contrainte évidente')],
          ['Dans l’attente d’une réponse favorable, je vous prie d’agréer…', b('Awaiting a favourable reply, please accept…', 'Clôture officielle standard')],
        ],
      ),
      conj(
        'pouvoir',
        b('present subjunctive', 'subjonctif présent'),
        [
          ['que je', 'puisse'],
          ['que tu', 'puisses'],
          ['qu’il / elle', 'puisse'],
          ['que nous', 'puissions'],
          ['que vous', 'puissiez'],
          ['qu’ils / elles', 'puissent'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate pouvoir in the present subjunctive (used in diplomatic requests like « afin que vous puissiez… »).', 'Conjuguez pouvoir au subjonctif présent (utile dans « afin que vous puissiez étudier cette piste »).'),
          explain: b('pouvoir keeps one single irregular stem puiss- across all six persons (puisse, puissions, puissiez, puissent).', 'Pouvoir garde l’unique radical irrégulier puiss- à toutes les personnes.'),
        },
      ),
      mc(
        P.best,
        [
          'Madame la Directrice, en qualité de représentant du personnel, je me permets de solliciter un réexamen de la note relative au télétravail.',
          'Chère Madame la Directrice, je vous écris parce que tout le monde au bureau déteste votre nouvelle règle.',
          'Bonjour Directrice, il faut vraiment annuler votre décision de supprimer le télétravail dès demain !',
          'À Madame la Directrice des RH : nous exigeons deux jours chez nous sinon personne ne travaillera.',
        ],
        {
          fr: 'Quelle phrase ouvre le mieux une lettre formelle de contestation adressée à une directrice ?',
          explain: b('Exact title (Madame la Directrice,), clear capacity (en qualité de représentant), polite verb (je me permets de solliciter), calm framing.', 'Titre exact, légitimité posée, formule polie (« je me permets de solliciter ») et ton posé.'),
        },
      ),
      sort(
        b('Sort into Proper DELF B2 official register or Unacceptable / too casual.', 'Classez : registre officiel B2 exact ou familier / fautif.'),
        [b('Proper DELF B2 official', 'Registre officiel B2'), b('Unacceptable / casual', 'Inadapté / Fautif')],
        [
          ['Je vous prie d’agréer, Monsieur le Maire, l’expression de mes salutations distinguées.', 0],
          ['Merci beaucoup et à très bientôt, Cordialement.', 1],
          ['Bien que nous comprenions vos exigences d’organisation, cette suppression nous paraît brutale.', 0],
          ['Cher Monsieur le Directeur, votre idée est franchement mauvaise.', 1],
          ['Je reste à votre entière disposition pour convenir d’un entretien.', 0],
        ],
      ),
      gap(
        P.completeText,
        'En ___ de représentant des usagers, je me permets d’___ votre attention sur cette fermeture soudaine. Il serait souhaitable que vos services ___ recevoir une délégation avant le vote final.',
        [['qualité'], ['attirer'], ['puissent']],
        {
          choices: [
            ['qualité', 'forme', 'raison'],
            ['attirer', 'mettre', 'donner'],
            ['puissent', 'peuvent', 'pourront'],
          ],
          explain: b('en qualité de (in the capacity of), attirer l’attention sur (draw attention to), subjunctive plural puissent after souhaitable que.', 'On dit : en qualité de, attirer l’attention sur, et il serait souhaitable que + subjonctif (puissent).'),
        },
      ),
      ord(
        P.order,
        'Je vous prie d’agréer, Madame la Directrice, l’expression de mes salutations distinguées.',
        {
          tr: b('Please accept, Madam Director, the expression of my highest regards.', 'Je vous prie d’agréer, Madame la Directrice, l’expression de mes salutations distinguées.'),
          extra: ['cordiales'],
          explain: b('Je vous prie d’agréer, + Madame la Directrice, + l’expression de mes salutations distinguées.', 'Formule officielle sans faute reprenant exactement le titre d’appel.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en qualité de', b('in the capacity of / acting as', 'à titre de, en tant que')],
          ['solliciter un entretien', b('to request a meeting', 'demander poliment un rendez-vous')],
          ['revenir sur une décision', b('to reconsider / reverse a decision', 'annuler ou modifier une décision prise')],
          ['un préavis raisonnable', b('a reasonable notice period', 'délai suffisant avant application')],
        ],
      ),
    ],
    [
      b('Banish Cher/Chère and Cordialement in DELF B2 official correspondence; match exact titles top and bottom.', 'Bannissez Cher/Chère et Cordialement dans une lettre officielle ; accordez exactement le titre en début et en fin.'),
      b('Pair polite conditional verbs (il serait souhaitable, je me permets) with accurate subjunctives (puissiez, fassiez).', 'Associez conditionnel de politesse (il serait souhaitable) et subjonctif exact (puissiez, fassiez).'),
      b('Frame criticism diplomatically by acknowledging constraints before requesting a concrete alternative.', 'Enrobez toujours une critique ferme dans la reconnaissance des contraintes et une proposition constructive.'),
    ],
    [
      ['en qualité de', b('in the capacity of', 'en tant que')],
      ['solliciter', b('to formally request', 'demander avec déférence')],
      ['revenir sur', b('to reverse / revisit', 'modifier une décision')],
      ['salutations distinguées', b('distinguished regards', 'formule de politesse officielle')],
    ],
  ),

  lesson(
    C,
    2,
    ['delf2-b2-debat-devant-jury', 'delf2-b2-debat-devant-jury-fr'],
    b('Calm, evidence-backed jury rebuttals', 'Débat B2 : réfuter le jury avec calme'),
    b('Present a sharp problématique from a B2 article and parry adversarial jury questions with poise and evidence.', 'Poser la problématique d’un article B2 et répondre avec calme et preuves aux objections du jury.'),
    [
      b('Extract a balanced problématique from a B2 stimulus article in under 3 minutes', 'Formuler une problématique équilibrée à partir d’un texte déclencheur B2'),
      b('Concede partially without collapsing when examiners play devil’s advocate', 'Concéder partiellement sans céder quand le jury joue l’avocat du diable'),
      b('Support rebuttals with concrete mechanisms and balanced counter-examples', 'Étayer chaque réfutation sur des mécanismes concrets et des exemples précis'),
    ],
    13,
    [
      exam(
        b('Inside DELF B2 Oral Debate (20 min prep · 20 min exam)', 'Le débat oral du DELF B2 (20 min prép. · 20 min passation)'),
        b(
          'After 20 minutes of preparation on a short press document, you deliver a **5–7 minute structured monologue** (hook → *problématique* → structured thesis + examples → conclusion), followed by **10–13 minutes of lively debate** with two examiners. **Important**: the jury *purposely* attacks your position! They aren’t angry—they test whether you can **rebut calmly, cite evidence, and adapt without breaking down**.',
          'Après 20 minutes de préparation sur un court article, vous présentez un **exposé de 5 à 7 minutes** (accroche → *problématique* → plan structuré → conclusion), suivi de **10 à 13 minutes de débat vif** avec le jury. **Attention** : le jury attaque *volontairement* votre thèse pour tester votre capacité à **argumenter sous pression avec calme et souplesse**.',
        ),
      ),
      card(
        b('The 3-step jury rebuttal shield', 'Le bouclier en 3 temps face aux relances du jury'),
        b(
          'When an examiner interrupts with *« Oui, mais vos dimanches sans voiture ruinent les restaurateurs ! »*, avoid knee-jerk denial. Run three steps:\n1. **Acknowledge legitimacy**: *Vous soulevez un point légitime pour certains commerces excentrés.*\n2. **Counter with evidence/example**: *Néanmoins, les bilans observés à Lyon ou à Bruxelles montrent que le calme attire au contraire les familles en terrasse.*\n3. **Bridge with an adjustment**: *Pour les clients à mobilité réduite, des navettes électriques gratuites répondent précisément à cette difficulté.*',
          'Quand le jury lance *« Mais ces dimanches sans voiture pénalisent les restaurateurs ! »*, évitez le démenti sec. Suivez trois temps :\n1. **Légitimer** : *Vous soulevez une crainte compréhensible pour certains commerces.*\n2. **Appuyer sur un fait** : *Néanmoins, l’expérience de Lyon ou de Bruxelles montre que les familles fréquentent davantage les terrasses apaisées.*\n3. **Ajuster** : *Des navettes gratuites pour les personnes âgées lèvent justement l’obstacle d’accès.*',
        ),
      ),
      flash(
        b('DELF B2 jury debate phrases', 'Formules de débat devant le jury B2'),
        [
          ['Dans quelle mesure peut-on concilier… ?', b('To what extent can we reconcile…?', 'Pose une problématique B2 équilibrée')],
          ['Vous soulevez un point légitime ; néanmoins…', b('You raise a valid point; nevertheless…', 'Reconnaît avant de répliquer poliment')],
          ['À ma connaissance, les retours montrent que…', b('To my knowledge, findings show that…', 'Ancre l’argument dans les faits')],
          ['Je nuancerais toutefois ce constat…', b('I would however qualify that claim…', 'Modère une généralisation du jury')],
          ['L’enjeu consiste justement à éviter…', b('The key challenge is precisely to avoid…', 'Recadre l’objection sur votre thèse')],
        ],
      ),
      doc(
        DOC_DEBATE,
        b('Which opening problématique works best for the 5-minute B2 monologue on DOC_DEBATE?', 'Quelle problématique lance le mieux votre exposé B2 sur l’article ?'),
        [
          b('Dans quelle mesure les dimanches sans voiture améliorent-ils la qualité de vie urbaine sans exclure les personnes âgées ni fragiliser les commerçants ?', 'Dans quelle mesure les dimanches sans voiture améliorent-ils la qualité de vie urbaine sans exclure les personnes âgées ni fragiliser les commerçants ?'),
          b('Est-ce que les voitures polluent beaucoup en ville ? Oui, bien sûr !', 'Est-ce que les voitures polluent beaucoup en ville ? Oui, bien sûr !'),
          b('Aujourd’hui il y a beaucoup de voitures partout et les familles aiment marcher le dimanche.', 'Aujourd’hui il y a beaucoup de voitures partout et les familles aiment marcher le dimanche.'),
          b('Pourquoi les restaurateurs détestent-ils les piétons dans toutes les métropoles ?', 'Pourquoi les restaurateurs détestent-ils les piétons dans toutes les métropoles ?'),
        ],
        {
          explain: b('Frames the exact tension between quality of life/quiet and accessibility/business viability.', 'Elle expose clairement la tension entre qualité de vie et accessibilité pour tous.'),
        },
      ),
      mc(
        P.best,
        [
          'Je comprends cette inquiétude ; toutefois, réserver quelques rues centrales n’interdit pas le stationnement en périphérie ni la mise en place de mini-navettes accessibles pour les seniors.',
          'Non, les personnes âgées n’ont qu’à marcher davantage, c’est meilleur pour leur santé !',
          'Vous avez tout à fait raison, il faut donc annuler les dimanches piétons immédiatement.',
          'Je ne suis pas urbaniste, donc je ne peux pas répondre à cette question difficile.',
        ],
        {
          fr: 'Le jury objecte : « Vous condamnez les personnes âgées à rester isolées chez elles le dimanche ! » Quelle réfutation tient au niveau B2 ?',
          explain: b('Refuses the trap gracefully: validates accessibility concern and solves it via peripheral parking and accessible shuttles.', 'Elle évite l’extrême : valide le besoin d’accès et propose parkings périphériques et navettes adaptées.'),
        },
      ),
      gap(
        P.completeText,
        'Vous ___ une difficulté réelle ; ___, les enquêtes menées dans plusieurs villes montrent que la piétonnisation ___ les terrasses dès le premier printemps.',
        [['soulevez'], ['néanmoins'], ['dynamise']],
        {
          choices: [
            ['soulevez', 'oubliez', 'refusez'],
            ['néanmoins', 'puisque', 'donc'],
            ['dynamise', 'ferme', 'pénalise'],
          ],
          explain: b('soulever une difficulté (raise an issue), néanmoins (nevertheless), dynamiser (boost).', 'Enchaînement B2 type : soulever une difficulté → néanmoins → verbe précis (dynamise).'),
        },
      ),
      pairs(
        P.match,
        [
          ['les mobilités douces', b('active / green transport (walking, cycling)', 'déplacements non polluants en ville')],
          ['en périphérie', b('on the outskirts / suburbs', 'autour du centre-ville')],
          ['à mobilité réduite', b('with reduced mobility', 'ayant du mal à se déplacer')],
          ['un bilan positif', b('a positive track record / outcome', 'résultat globalement favorable')],
        ],
      ),
      ord(
        P.order,
        'Je nuancerais toutefois ce constat en m’appuyant sur des expériences concrètes.',
        {
          tr: b('I would however qualify that observation by drawing on concrete experiences.', 'Je nuancerais toutefois ce constat en m’appuyant sur des expériences concrètes.'),
          extra: ['jamais'],
          explain: b('Je nuancerais toutefois ce constat + en m’appuyant + sur des expériences concrètes.', 'Conditionnel d’atténuation + gérondif d’appui factuel.'),
        },
      ),
      dlg(
        b('DELF B2 Jury Debate – Car-free Sundays', 'Débat DELF B2 – Les dimanches sans voiture'),
        b('Defend car-free city centres on Sundays against two sharp objections from the DELF B2 jury.', 'Défendez les dimanches sans voiture en centre-ville face aux objections du jury B2.'),
        [['Examinatrice', 'f'], ['Vous', 'm2']],
        [
          [0, 'Soyons réalistes : si les clients ne peuvent plus se garer devant les restaurants le dimanche midi, le chiffre d’affaires va s’effondrer !', 'Let’s be realistic: if diners cannot park outside restaurants on Sunday noon, turnover will collapse!'],
          [1, {
            options: [
              'C’est une crainte que l’on entend souvent au départ, mais les chiffres montrent l’inverse dans la plupart des centres apaisés : sans bruit ni gaz d’échappement, les promeneurs s’attardent davantage en terrasse et compensent largement la perte de quelques places.',
              'Pas du tout, les restaurateurs gagnent déjà trop d’argent toute la semaine.',
              'Oui, les restaurants vont sûrement fermer, c’est triste mais nécessaire.',
            ],
            explain: b('Acknowledges the common concern without conceding collapse, then counters with pedestrian dwell-time economics.', 'Reconnaît l’argument puis oppose un mécanisme concret : flânerie plus longue des familles en terrasse.'),
          }],
          [0, 'Et comment justifiez-vous la gêne pour les habitants qui doivent traverser la ville en urgence le dimanche ?', 'And how do you justify the inconvenience for residents needing to cross town urgently on Sunday?'],
          [1, {
            options: [
              'Bien entendu, la sécurité et les urgences restent prioritaires : ces zones prévoient toujours le libre passage des secours, des riverains munis d’un badge et des transports publics, qui circulent d’ailleurs plus vite sans embouteillages.',
              'Les gens n’ont qu’à rester dans leur propre quartier le dimanche.',
              'S’il y a une urgence, ils attendront simplement lundi matin.',
            ],
            explain: b('Calm, practical distinction: exemptions for emergency vehicles, badge-holding residents, and faster buses.', 'Réponse factuelle et apaisée : dérogations pour secours, riverains et bus plus fluides.'),
          }],
        ],
      ),
    ],
    [
      b('In DELF B2 oral prep, build one balanced problématique (« Dans quelle mesure… sans… ? ») in the first three minutes.', 'En préparation B2, posez une problématique équilibrée (« Dans quelle mesure… sans… ? ») dès le départ.'),
      b('During the jury debate, use the 3-step shield: Legitimise → Cite mechanism/evidence → Propose practical exception.', 'Face aux relances du jury, suivez 3 temps : Légitimer → Appuyer sur les faits → Préciser une mesure pratique.'),
      b('Keep voice calm and conditional nuanced (« Je nuancerais toutefois… ») even under rapid interruption.', 'Gardez un ton posé et un conditionnel nuancé même face aux interruptions rapides du jury.'),
    ],
    [
      ['les mobilités douces', b('green / active transport', 'marche, vélo, trottinette')],
      ['à mobilité réduite', b('with limited mobility', 'personnes âgées ou handicapées')],
      ['un riverain', b('a local resident', 'habitant de la rue concernée')],
      ['dynamiser', b('to boost / revitalise', 'redonner du souffle économique')],
    ],
  ),

  lesson(
    C,
    3,
    ['delf2-b2-lettre-formelle-finale', 'delf2-b2-lettre-formelle-finale-fr'],
    b('Capstone: 250-word official DELF B2 letter', 'Défi final : lettre formelle de 250 mots'),
    b('Synthesise official tone, diplomatic objections, concrete alternatives, and exact sign-offs in a full 230–270 word company letter.', 'Réunir ton officiel, objection diplomate, solutions réalistes et clôture exacte dans une lettre B2 de 230 à 270 mots.'),
    [
      b('Frame your stance credibly as an elected staff representative writing to HR leadership', 'Incarner de façon crédible le rôle d’un représentant du personnel écrivant à la DRH'),
      b('Develop concrete employee difficulties paired with a balanced compromise proposal', 'Exposer des difficultés précises puis soumettre un compromis réaliste'),
      b('Write and verify a full 230–270 word DELF B2 official letter', 'Rédiger et contrôler une lettre officielle complète entre 230 et 270 mots'),
    ],
    13,
    [
      tip(
        b('Role-play credibility on paper in DELF B2 writing', 'La justesse du rôle à l’écrit au DELF B2'),
        b(
          'DELF B2 writing always gives you a **role and an addressee** (*« En tant que représentant du personnel, vous écrivez à Madame la Directrice… »*). Speak naturally from inside that role: mention **team surveys, commutes, productivity data**, and propose **joint consultation** (*un groupe de travail paritaire*), not angry demands!',
          'Le sujet DELF B2 assigne toujours **un rôle et un destinataire précis** (*« représentant du personnel écrivant à la Directrice… »*). Parlez depuis cette position : appuyez-vous sur des **retours concrets des équipes, temps de trajet, productivité** et proposez une **concertation** plutôt qu’une menace.',
        ),
      ),
      doc(
        DOC_LETTER,
        b('According to DOC_LETTER, which four elements must appear in your formal letter?', 'D’après la consigne du sujet, quels quatre éléments doivent figurer dans votre lettre ?'),
        [
          b('Role as staff rep, formal address to the HR Director, concrete impacts of ending hybrid work, and a balanced compromise proposal (~250 words).', 'Le rôle de représentant du personnel, l’adresse officielle à la DRH, les conséquences concrètes de la suppression et une proposition intermédiaire (~250 mots).'),
          b('A threat to call an immediate strike without suggesting any compromise.', 'Une menace de grève immédiate sans proposer aucune solution de compromis.'),
          b('A casual text message using tu addressed to colleagues.', 'Un court message familier tutoyant les collègues du service.'),
          b('A neutral summary of two external newspaper articles on office design.', 'Un résumé neutre de deux articles de presse sur les bureaux ouverts.'),
        ],
        {
          explain: b('Task completion requires role accuracy, HR Director register, concrete team consequences, and a middle-ground proposal.', 'L’accomplissement exige le respect du rôle, le ton formel à la DRH, les effets concrets et un compromis réaliste.'),
        },
      ),
      flash(
        b('Workplace negotiation vocabulary B2', 'Lexique professionnel de négociation B2'),
        [
          ['la cohésion d’équipe', b('team cohesion', 'esprit de collaboration entre collègues')],
          ['un retour d’expérience', b('feedback / evaluation from practice', 'bilan tiré de la pratique réelle')],
          ['une solution intermédiaire', b('a middle-ground compromise', 'voie médiane acceptable pour tous')],
          ['la concertation', b('joint consultation / dialogue', 'discussion organisée avant décision')],
          ['des jours de présence communs', b('shared on-site anchor days', 'journées fixes où toute l’équipe est au bureau')],
        ],
      ),
      mc(
        P.best,
        [
          'Certes, nous partageons pleinement votre objectif de renforcer la cohésion des équipes ; toutefois, supprimer brutalement tout télétravail risquerait d’allonger les temps de trajet et de nuire à la motivation.',
          'Votre note interne est scandaleuse et prouve que la direction ne fait jamais confiance aux salariés.',
          'Beaucoup de salariés ont acheté des maisons loin du bureau donc c’est impossible de revenir.',
          'Je préfère travailler à la maison le lundi et le vendredi parce que j’évite les embouteillages.',
        ],
        {
          fr: 'Quelle transition concilie habilement le souci de la direction (cohésion) et l’opposition au retour intégral ?',
          explain: b('Aligns with the director’s stated goal (cohésion) before warning calmly of long commutes and demotivation.', 'Rejoint l’objectif affiché de la direction avant d’alerter posément sur fatigue et démotivation.'),
        },
      ),
      sort(
        b('Sort each point into Supporting employee concerns or Proposing a constructive HR compromise.', 'Classez : argument sur l’impact salarié ou proposition constructive pour la direction.'),
        [b('Employee impact / obstacle', 'Impact concret sur les salariés'), b('Constructive compromise', 'Compromis constructif')],
        [
          ['Temps de trajet quotidiens dépassant deux heures pour les équipes de périphérie', 0],
          ['Instaurer deux jours fixes communs de présence pour les réunions de service', 1],
          ['Baisse de concentration dans les bureaux ouverts pour les tâches de rédaction', 0],
          ['Maintenir un jour de télétravail encadré sous réserve d’un bilan trimestriel', 1],
        ],
      ),
      gap(
        P.completeText,
        'Plutôt que d’imposer un retour intégral dès le trimestre prochain, il serait plus ___ de fixer deux journées communes de présence afin de préserver la ___, tout en maintenant une journée de télétravail soumise à un ___ semestriel.',
        [['judicieux'], ['cohésion'], ['bilan']],
        {
          choices: [
            ['judicieux', 'brutal', 'impossible'],
            ['cohésion', 'fatigue', 'note'],
            ['bilan', 'salaire', 'horaire'],
          ],
          explain: b('plus judicieux de (wiser to), préserver la cohésion (preserve cohesion), soumis à un bilan (subject to review).', 'Collocations précises : plus judicieux de, préserver la cohésion, soumis à un bilan.'),
        },
      ),
      ord(
        P.order,
        'Nous restons disponibles afin de convenir d’un entretien dans les meilleurs délais.',
        {
          tr: b('We remain available to arrange a meeting at your earliest convenience.', 'Nous restons disponibles afin de convenir d’un entretien dans les meilleurs délais.'),
          extra: ['toutefois'],
          explain: b('Nous restons disponibles + afin de convenir d’un entretien + dans les meilleurs délais.', 'Formule polie de clôture avant la prise de congé officielle.'),
        },
      ),
      write(
        b('Capstone: Write the 230–270 word formal letter to the HR Director', 'Défi final : lettre formelle DELF B2 à la DRH (230–270 mots)'),
        b('Complete DOC_LETTER: as staff representative, write a formal 230–270 word letter to Madame la Directrice des ressources humaines contesting the abrupt end of hybrid work, explaining concrete team impacts, and proposing a realistic compromise (shared on-site anchor days + 1 remote day with review). Match title in opening and closing.', 'Rédigez la lettre officielle complète (230–270 mots) adressée à Madame la Directrice des ressources humaines : contestez avec diplomatie la suppression totale du télétravail, exposez les conséquences concrètes pour les salariés et proposez un compromis réaliste (journées communes de présence + un jour à distance réévalué). Accordez les titres d’ouverture et de clôture.'),
        230,
        270,
        [
          b('Exact official opening & closing matching « Madame la Directrice, »', 'Appel et formule finale reprenant exactement « Madame la Directrice, »'),
          b('Diplomatic subjunctive/concession acknowledging team cohesion goal', 'Concession diplomate reconnaissant l’objectif de cohésion + subjonctif juste'),
          b('Concrete employee difficulties + realistic middle-ground compromise (230–270 words)', 'Difficultés concrètes et compromis chiffré entre 230 et 270 mots'),
        ],
        'Madame la Directrice,\n\nEn qualité de représentant du personnel, je me permets d’attirer votre attention sur la note interne annonçant la suppression totale du télétravail dès le trimestre prochain.\n\nCertes, les élus du personnel partagent pleinement votre volonté de renforcer la cohésion des équipes, de fluidifier la transmission des savoirs et d’intégrer plus facilement les nouveaux collaborateurs. Toutefois, l’annulation sans préavis ni concertation des deux journées à distance suscite une vive inquiétude parmi l’ensemble des salariés. De nombreux collègues habitant en périphérie consacrent déjà plus de deux heures par jour aux transports en commun ; leur imposer cinq trajets hebdomadaires entraînerait une fatigue accrue, compliquerait leur équilibre familial et nuirait à la concentration qu’exigent nos dossiers techniques, souvent difficiles à traiter en bureau ouvert.\n\nBien que nous ayons conscience des difficultés d’organisation rencontrées lorsque les équipes se croisent peu, une interdiction totale risque d’affaiblir l’attractivité de notre entreprise face à des concurrents plus souples et mieux adaptés aux attentes actuelles.\n\nC’est pourquoi il serait souhaitable que nous puissions expérimenter une solution intermédiaire équilibrée : instaurer deux journées fixes de présence commune pour les réunions collectives et les projets transversaux, tout en conservant une journée hebdomadaire de télétravail soumise à un bilan objectif au bout de six mois.\n\nDans l’attente d’une réponse favorable et restant à votre entière disposition pour convenir d’un entretien, je vous prie d’agréer, Madame la Directrice, l’expression de mes salutations distinguées.\n\nJulien Moreau',
        {
          phrases: ['En qualité de représentant…', 'Certes… Toutefois…', 'Bien que nous ayons conscience…', 'il serait souhaitable que nous puissions…'],
        },
      ),
    ],
    [
      b('Anchor every argument in the assigned role (staff rep, parent, club president) to sound authentic.', 'Parlez toujours depuis le rôle exact confié par la consigne pour donner du poids au courrier.'),
      b('Balance criticism with shared goals and one concrete, testable pilot proposal.', 'Équilibrez votre contestation par la reconnaissance du but commun et une solution expérimentale concrète.'),
      b('Verify title symmetry (Madame la Directrice, … Madame la Directrice) and word count (230–270 words).', 'Contrôlez la symétrie des titres en ouverture/clôture et le volume final (230–270 mots).'),
    ],
    [
      ['la concertation', b('joint consultation', 'dialogue constructif avant décision')],
      ['accru(e)', b('heightened / increased', 'nettement augmenté')],
      ['l’attractivité', b('employer attractiveness', 'capacité à attirer des candidats')],
      ['dans les meilleurs délais', b('as soon as possible (formal)', 'très rapidement en style officiel')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master B2 modal nuance with devoir and pouvoir. Separate logical deduction (“he must be home” / “he must have left”), scheduled expectations (“was supposed to”), present obligations, and unrealized regrets (“should have” / “could have”).',
    'Maîtrisez les nuances modales de devoir et pouvoir au niveau B2. Distinguez l’hypothèse logique (« il doit être chez lui » / « il a dû partir »), l’attente prévue (« il devait venir »), l’obligation et le reproche irréel (« il aurait dû / pu »).',
  ),
  outcomes: [
    b('Separate obligation from strong deduction in doit and a dû', 'Distinguer l’obligation de la déduction logique dans doit et a dû'),
    b('Use devait for scheduled expectations and past arrangements', 'Employer devait pour une action prévue ou convenue dans le passé'),
    b('Contrast factual a dû / a pu with unrealized aurait dû / aurait pu', 'Opposer le fait réel (a dû / a pu) au regret irréel (aurait dû / aurait pu)'),
    b('Hedge B2 hypotheses gracefully with pourrait, il se peut que, and devrait', 'Nuancer ses hypothèses au niveau B2 avec pourrait, il se peut que et devrait'),
  ],
};

const C = 'gr2-devoir-probability';
const COND_PRES = b('conditionnel présent', 'conditionnel présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['devoir-obligation-vs-probability', 'devoir-obligation-contre-probabilite'],
    b('Devoir: deduction vs obligation & schedule', 'Devoir : hypothèse, obligation et programme'),
    b('Distinguish “he must be home” from “he had to leave”, “he must have forgotten”, and “he was supposed to come”.', 'Distinguer « il doit être chez lui » de « il a dû partir », « il a dû oublier » et « il devait venir ».'),
    [
      b('Contrast present duty (doit) with logical probability (“must be”)', 'Opposer le devoir moral ou légal (doit) à la forte probabilité au présent'),
      b('Separate a dû (forced past action OR past deduction) from devait (scheduled expectation)', 'Distinguer a dû (contrainte ou déduction passée) de devait (programme prévu)'),
      b('Conjugate devoir accurately in the conditionnel présent', 'Conjuguer devoir avec précision au conditionnel présent'),
    ],
    13,
    [
      card(
        b('One verb, two worlds: duty vs probability', 'Un seul verbe, deux lectures : règle contre hypothèse'),
        b(
          'At B2 level, **devoir** constantly flips between **obligation/plan** and **logical deduction**:\n\n• **Present**: *Je **dois** finir ce mail* (obligation) vs *La fenêtre est ouverte : elle **doit** être rentrée* (logical probability = she must be back).\n• **Passé composé (`a dû`)**: *Faute de bus, il **a dû** marcher* (forced obligation) vs *Il ne répond pas : il **a dû** s’endormir* (deduction = he must have fallen asleep).\n• **Imparfait (`devait`)**: *Le train **devait** arriver à 14 h* (scheduled plan/expectation—even if it was delayed!).',
          'Au niveau B2, **devoir** oscille sans cesse entre **contrainte/programme** et **déduction logique** :\n\n• **Présent** : *Je **dois** finir ce mail* (obligation) contre *La lumière est allumée : elle **doit** être là* (forte probabilité).\n• **Passé composé (`a dû`)** : *Faute de bus, il **a dû** marcher* (obligation subie) contre *Il ne répond pas : il **a dû** s’endormir* (hypothèse sur le passé).\n• **Imparfait (`devait`)** : *Le train **devait** arriver à 14 h* (horaire prévu, qu’il soit à l’heure ou non !).',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Duty / Plan', 'Devoir / Programme'), b('Probability / Deduction', 'Probabilité / Hypothèse')],
            rows: [
              ['**doit** + inf.', b('has to / must', 'doit obligatoirement'), b('must be (likely now)', 'est sûrement / probablement')],
              ['**a dû** + inf.', b('had to (was forced to)', 'a été obligé de'), b('must have (likely did)', 'a probablement / sans doute')],
              ['**devait** + inf.', b('was supposed to (plan)', 'était prévu à l’horaire'), b('background duty', 'obligation habituelle')],
            ],
          },
          ex: [
            ['Les volets sont tirés : nos voisins doivent être partis en week-end.', 'The shutters are drawn: our neighbours must be away for the weekend.'],
            ['Faute de place, nous avons dû garer la voiture plus loin.', 'Due to lack of space, we had to park farther away.'],
            ['Le colis devait être livré ce matin, mais il a du retard.', 'The parcel was supposed to be delivered this morning, but it’s delayed.'],
          ],
        },
      ),
      trap(
        b('Don’t mix up a dû and devait!', 'Ne confondez pas a dû et devait !'),
        b(
          'English uses “had to” vs “was supposed to”, and “must have”. In French, **Il a dû partir** asserts that he **actually left** (either out of necessity or by strong deduction). **Il devait partir à 9 h** tells you what was **scheduled**—which makes it ideal right before saying *…mais la réunion a été annulée*!',
          'En français, **Il a dû partir** affirme que le départ **a bien eu lieu** (par nécessité ou par forte déduction). Au contraire, **Il devait partir à 9 h** décrit ce qui était **prévu à l’origine** — ce qui permet ensuite d’ajouter *… mais la réunion a été annulée* !',
        ),
      ),
      conj(
        'devoir',
        COND_PRES,
        [['je', 'devrais'], ['tu', 'devrais'], ['il / elle', 'devrait'], ['nous', 'devrions'], ['vous', 'devriez'], ['ils / elles', 'devraient']],
        { given: [0, 3], explain: b('Stem devr- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Radical devr- + terminaisons de l’imparfait.') },
      ),
      mc(
        P.meaning,
        [
          b('Strong deduction: they must have gone on a trip.', 'Hypothèse forte : ils sont très probablement partis en voyage.'),
          b('Forced past obligation: they were ordered to travel.', 'Obligation subie : on les a contraints à partir.'),
          b('Scheduled plan: they were supposed to leave.', 'Programme initial : leur départ était prévu.'),
          b('Unrealized reproach: they should have left.', 'Reproche : ils auraient dû partir mais ne l’ont pas fait.'),
        ],
        {
          fr: 'Les volets sont fermés et le courrier s’accumule : nos voisins ont dû partir en voyage.',
          explain: b('Clues (shutters + mail) show a logical deduction about the past: a dû.', 'Les indices (volets + courrier) montrent une déduction logique : a dû.'),
        },
      ),
      mc(
        P.form,
        ['devait', 'a dû', 'doit sûrement', 'aurait pu'],
        {
          fr: 'Selon le suivi en ligne, le colis ___ arriver entre neuf heures et midi, mais rien n’a été livré.',
          explain: b('An expected schedule that did not happen uses imparfait: devait.', 'Un horaire prévu qui ne s’est pas réalisé demande l’imparfait : devait.'),
        },
      ),
      sort(
        b('Sort into Obligation / schedule vs Probability / deduction.', 'Classez : obligation / programme ou probabilité / déduction.'),
        [b('Obligation / schedule', 'Obligation / programme'), b('Probability / deduction', 'Probabilité / déduction')],
        [
          ['Je dois absolument rendre ce rapport à midi.', 0],
          ['Les rues sont mouillées : il a dû pleuvoir.', 1],
          ['Claire ne répond pas ; elle doit être en réunion.', 1],
          ['Faute de train, ils ont dû louer une voiture.', 0],
          ['Il devait prendre la parole en premier.', 0],
          ['À cette heure-ci, le musée doit être fermé.', 1],
        ],
      ),
      gap(
        P.complete,
        'Personne ne répond à l’accueil : l’employé ___ s’absenter un instant. De toute façon, je ___ déposer ce dossier avant ce soir.',
        [['a dû'], ['dois']],
        {
          choices: [
            ['a dû', 'devait', 'aurait dû'],
            ['dois', 'devrais', 'devais'],
          ],
          explain: b('Likely past absence = a dû; strict obligation right now = dois.', 'Absence très probable = a dû ; obligation personnelle présente = dois.'),
        },
      ),
      ord(
        P.order,
        'Tu as l’air épuisé : tu as dû dormir très peu cette nuit.',
        {
          tr: 'You look exhausted: you must have slept very little last night.',
          extra: ['devais', 'aurais'],
          explain: b('Visual evidence leads to a past deduction with tu as dû.', 'Un indice visible mène à une déduction passée avec tu as dû.'),
        },
      ),
    ],
    [
      b('doit / a dû express either necessity or logical deduction (“must be / must have”).', 'doit / a dû expriment soit la nécessité, soit la déduction logique.'),
      b('devait expresses a past arrangement or expectation (“was supposed to”).', 'devait exprime ce qui était prévu à l’origine (« était censé »).'),
      b('Context clues like faute de, il a l’air, or mais il a du retard reveal which sense applies.', 'Le contexte (faute de, il a l’air, mais…) tranche aussitôt entre obligation, plan et déduction.'),
    ],
    [
      ['il a dû (+ inf.)', b('he had to / must have', 'contrainte réelle ou déduction passée')],
      ['il devait (+ inf.)', b('he was supposed to', 'attente ou programme prévu')],
      ['faute de', b('for lack of', 'par manque de')],
    ],
  ),

  lesson(
    C,
    2,
    ['devoir-pouvoir-conditionals', 'devoir-pouvoir-au-conditionnel'],
    b('Conditionals: devrais, aurais dû, pourrait, aurais pu', 'Conditionnel : devrais, aurais dû, pourrait, aurais pu'),
    b('Separate “should” from “should have” (unrealized regret) and “might” from “could have” (missed possibility).', 'Distinguer le conseil (devrais), le reproche irréel (aurais dû), l’éventualité (pourrait) et l’occasion manquée (aurais pu).'),
    [
      b('Use devrais + infinitive for advice or mild expectation', 'Employer devrais + infinitif pour un conseil ou une probabilité atténuée'),
      b('Contrast a dû (deduction) with aurait dû (unrealized duty / regret)', 'Opposer a dû (déduction) à aurait dû (regret / reproche irréel)'),
      b('Use pourrait and aurait pu for possibility and avoided/missed outcomes', 'Utiliser pourrait et aurait pu pour l’hypothèse et le potentiel manqué'),
    ],
    13,
    [
      card(
        b('Factual past vs unrealized conditional', 'Passé réel contre conditionnel irréel'),
        b(
          'Putting **devoir** or **pouvoir** into the **conditionnel** completely transforms the speaker’s stance:\n\n• **devrais + inf.** = advice or mild likelihood (*Tu **devrais** lui écrire* / *Il **devrait** arriver bientôt*).\n• **aurais dû + inf.** = **should have** — the action did NOT happen, and you regret or criticize it (*Tu **aurais dû** m’appeler !*).\n• **pourrait + inf.** = open possibility (*Ce bruit **pourrait** venir du toit*).\n• **aurait pu + inf.** = **could have** — either a missed opportunity or a narrow escape (*Sans toi, ça **aurait pu** mal finir*).',
          'Mettre **devoir** ou **pouvoir** au **conditionnel** modifie radicalement le sens :\n\n• **devrais + inf.** = conseil ou forte attente (*Tu **devrais** lui écrire* / *Il **devrait** arriver bientôt*).\n• **aurais dû + inf.** = **regret ou reproche** — l’action n’a PAS eu lieu (*Tu **aurais dû** m’appeler !*).\n• **pourrait + inf.** = éventualité ouverte (*Ce bruit **pourrait** venir du toit*).\n• **aurait pu + inf.** = **occasion manquée** ou **risque évité** (*Sans toi, ça **aurait pu** mal finir*).',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Reality check', 'Réalité'), b('Meaning', 'Sens')],
            rows: [
              ['Il **a dû** partir.', b('Likely happened', 'A probablement eu lieu'), b('He must have left.', 'Déduction')],
              ['Il **aurait dû** partir.', b('Did NOT happen', 'N’a PAS eu lieu'), b('He should have left.', 'Reproche / regret')],
              ['Il **a pu** rater son train.', b('Maybe happened', 'Possiblement arrivé'), b('He may have missed his train.', 'Hypothèse')],
              ['Il **aurait pu** prévenir.', b('Did NOT happen', 'N’a PAS eu lieu'), b('He could have warned us.', 'Reproche / possibilité manquée')],
            ],
          },
          ex: [
            ['Le vol devrait atterrir avec dix minutes d’avance.', 'The flight should land ten minutes early.'],
            ['Nous aurions dû réserver la salle dès janvier.', 'We should have booked the room back in January.'],
            ['Vous auriez au moins pu répondre à mon mail.', 'You could at least have replied to my email.'],
          ],
        },
      ),
      tip(
        b('One fast check: did it happen or not?', 'Un test express : l’action a-t-elle eu lieu ?'),
        b(
          'Compare these two sentences out loud:\n1. *Paul n’est pas là : il **a dû** oublier la réunion.* (You believe he forgot.)\n2. *Paul a oublié la réunion : il **aurait dû** noter l’heure !* (He did NOT write down the time—you are reproaching him.)',
          'Comparez ces deux phrases :\n1. *Paul n’est pas là : il **a dû** oublier la réunion.* (Vous pensez qu’il a oublié.)\n2. *Paul a oublié la réunion : il **aurait dû** noter l’heure !* (Il ne l’a PAS notée : reproche.)',
        ),
      ),
      flash(
        b('Conditional devoir & pouvoir', 'Devoir et pouvoir au conditionnel'),
        [
          ['Il devrait être là.', b('He ought to be here soon.', 'probabilité attendue / conseil')],
          ['Tu aurais dû m’appeler.', b('You should have called me.', 'regret / reproche (non fait)')],
          ['Il se peut qu’il vienne.', b('He might come (+ subjunctive).', 'éventualité (+ subjonctif)')],
          ['Vous auriez pu prévenir.', b('You could have let us know.', 'possibilité non saisie')],
          ['Il pourrait être bloqué.', b('He might be stuck.', 'hypothèse ouverte')],
        ],
      ),
      mc(
        P.form,
        ['aurais dû', 'as dû', 'devais', 'devrais'],
        {
          fr: 'Pourquoi es-tu resté attendre sous la pluie ? Tu ___ entrer directement sans frapper !',
          explain: b('“You should have gone straight inside” (unrealized past advice/reproach) = aurais dû.', 'Action non réalisée qu’on reproche amicalement = conditionnel passé aurais dû.'),
        },
      ),
      mc(
        P.form,
        ['aurait pu', 'a pu', 'pouvait hier', 'devait'],
        {
          fr: 'Heureusement que tu as vérifié les chiffres : cette erreur ___ coûter très cher à l’entreprise !',
          explain: b('“Could have cost” (narrowly avoided outcome) takes conditionnel passé: aurait pu.', 'Un risque évité de justesse s’exprime au conditionnel passé : aurait pu.'),
        },
      ),
      gap(
        P.complete,
        'À ta place, je ___ relire le contrat : il ___ contenir une clause cachée. Hier déjà, nous ___ demander l’avis du juriste.',
        [['devrais'], ['pourrait'], ['aurions dû']],
        {
          choices: [
            ['devrais', 'dois', 'aurais dû'],
            ['pourrait', 'a pu', 'pouvait'],
            ['aurions dû', 'avons dû', 'devions'],
          ],
          explain: b('Advice (devrais), open possibility (pourrait), and unrealized past regret (aurions dû).', 'Conseil (devrais), possibilité (pourrait) et regret passé (aurions dû).'),
        },
      ),
      ord(
        P.order,
        'Tu aurais au moins pu m’envoyer un message avant de partir.',
        {
          tr: 'You could at least have sent me a message before leaving.',
          extra: ['as', 'devais'],
          explain: b('Mild reproach for something not done uses conditionnel passé aurais pu.', 'Le reproche poli d’un geste non fait utilise aurais pu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Il doit être malade.', b('He must be sick (deduction).', 'Il est sûrement malade.')],
          ['Il a dû oublier.', b('He must have forgotten.', 'Il a probablement oublié.')],
          ['Tu devrais te reposer.', b('You should rest (advice).', 'Conseil pour maintenant.')],
          ['Il aurait dû prévenir.', b('He should have warned us (didn’t).', 'Reproche sur le passé.')],
          ['Cela aurait pu marcher.', b('That could have worked (didn’t).', 'Possibilité manquée.')],
        ],
      ),
    ],
    [
      b('devrais (should / likely) and pourrait (might / could) frame advice and open hypotheses.', 'devrais et pourrait formulent un conseil, une attente ou une hypothèse ouverte.'),
      b('aurais dû (should have) and aurait pu (could have) mark unrealized past outcomes.', 'aurais dû et aurait pu renvoient à ce qui ne s’est pas produit.'),
      b('Keep a dû for real past obligations or likely past deductions.', 'Réservez a dû à une contrainte réelle ou une déduction probable.'),
    ],
    [
      ['devrais + inf.', b('should / ought to', 'conseil ou forte probabilité')],
      ['aurais dû + inf.', b('should have (unrealized)', 'regret ou reproche passé')],
      ['aurait pu + inf.', b('could have (missed / avoided)', 'éventualité passée non réalisée')],
    ],
  ),

  lesson(
    C,
    3,
    ['epistemic-vs-deontic-clinic', 'atelier-epistemique-et-deontique'],
    b('B2 clinic: weighing hypotheses & obligations', 'Atelier B2 : doser certitude, doute et devoir'),
    b('Disambiguate modal meanings in workplace investigations, hedge politely with il se peut que, and write a nuanced B2 response.', 'Trancher entre hypothèse et obligation en contexte professionnel, nuancer avec il se peut que et rédiger une analyse B2.'),
    [
      b('Disambiguate devoir and pouvoir using contextual adverbs and clauses', 'Lever l’ambiguïté entre lecture épistémique et déontique grâce au contexte'),
      b('Hedge hypotheses gracefully with il se peut que (+ subj.) and il se pourrait que', 'Nuancer ses hypothèses avec il se peut que (+ subj.) et il se pourrait que'),
      b('Combine schedule, deduction, and counterfactual critique in B2 prose', 'Combiner programme prévu, déduction et critique rétrospective en B2'),
    ],
    13,
    [
      card(
        b('How context locks in the exact meaning', 'Comment le contexte fixe le sens exact'),
        b(
          'In isolation, *Il a dû payer* could look ambiguous. In real French, speakers anchor the meaning with crisp cues:\n\n• **Obligation**: *selon le règlement*, *faute de choix*, *être contraint de*\n• **Deduction**: *sans doute*, *tout porte à croire que*, *puisque les lumières sont éteintes*\n• **Cautious hedge**: **il se peut que + subjonctif** (*Il se peut qu’il **ait** raté son vol*) or **il se pourrait que + subjonctif** (even softer!).',
          'Isolément, *Il a dû payer* paraît parfois double. Dans le discours réel, des indices précis lèvent toute ambiguïté :\n\n• **Obligation** : *selon le règlement*, *faute de choix*, *par manque de temps*\n• **Déduction** : *sans doute*, *visiblement*, *puisque les lumières sont éteintes*\n• **Hypothèse prudente** : **il se peut que + subjonctif** (*Il se peut qu’il **ait** raté son vol*) ou **il se pourrait que + subjonctif** (encore plus nuancé).',
        ),
        {
          ex: [
            ['Il se peut que le serveur soit en maintenance jusqu’à midi.', 'The server might be under maintenance until noon.'],
            ['Faute de consensus, le comité a dû ajourner le vote.', 'Lacking consensus, the committee had to adjourn the vote.'],
            ['À en juger par son ton, elle a dû apprendre la nouvelle avant nous.', 'Judging from her tone, she must have heard the news before us.'],
          ],
        },
      ),
      exam(
        b('B2 writing & speaking boost', 'Atout précieux aux épreuves B2'),
        b(
          'Avoid overusing *peut-être* at the start of every hypothesis. Pairing **devait** (scheduled), **a dû** (deduction), **pourrait / il se pourrait que** (cautious hypothesis), and **aurait dû / aurait pu** (constructive critique) immediately demonstrates B2 mastery of modal nuance.',
          'Évitez de répéter *peut-être* à chaque phrase. Enchaîner **devait** (prévu), **a dû** (déduction), **pourrait / il se pourrait que** (hypothèse nuancée) et **aurait dû / aurait pu** (bilan critique) prouve immédiatement votre maîtrise B2.',
        ),
      ),
      mc(
        P.form,
        ['a dû', 'aurait dû', 'devait', 'devra'],
        {
          fr: 'Le dossier n’est ni sur le bureau ni dans l’armoire : quelqu’un ___ le déplacer par mégarde.',
          explain: b('Evidence of a missing file leads to a past deduction: quelqu’un a dû.', 'La disparition constatée mène à une déduction passée : quelqu’un a dû.'),
        },
      ),
      mc(
        P.form,
        ['doivent', 'devraient peut-être', 'ont dû sûrement', 'pourraient'],
        {
          fr: 'Selon le règlement intérieur, tous les candidats ___ présenter une pièce d’identité avant d’entrer.',
          explain: b('“Selon le règlement intérieur” clearly sets a mandatory rule: doivent.', '« Selon le règlement intérieur » indique une obligation stricte : doivent.'),
        },
      ),
      sort(
        b('Sort into Deduction, Unrealized past, or Real obligation/ability.', 'Classez : déduction, passé irréel ou obligation/capacité réelle.'),
        [b('Deduction / hypothesis', 'Déduction / hypothèse'), b('Unrealized past (reproach/missed)', 'Passé irréel (reproche/manqué)'), b('Real obligation / ability', 'Obligation / capacité réelle')],
        [
          ['Les lumières sont éteintes ; ils ont dû se coucher.', 0],
          ['Tu aurais dû vérifier la date avant d’acheter.', 1],
          ['Faute de budget, la mairie a dû reporter les travaux.', 2],
          ['Ce bruit pourrait venir de la chaudière.', 0],
          ['Nous aurions pu éviter ce malentendu.', 1],
          ['Malgré la grève, elle a pu rejoindre l’aéroport.', 2],
        ],
      ),
      gap(
        P.complete,
        'Tout indique que le témoin ___ se tromper d’heure : à dix-neuf heures, le magasin était fermé. Il ___ confondre avec la veille.',
        [['a dû'], ['aurait pu']],
        {
          choices: [
            ['a dû', 'aurait dû', 'devait'],
            ['aurait pu', 'n’a pas pu', 'pouvait'],
          ],
          explain: b('“Tout indique que” marks strong past deduction (a dû); plausible past confusion uses aurait pu.', '« Tout indique que » signale la déduction (a dû) ; une confusion plausible utilise aurait pu.'),
        },
      ),
      dlg(
        b('Tracking down a missing delivery', 'Enquête sur un colis introuvable'),
        b('Lina and Bastien try to work out what happened to an urgent parcel.', 'Lina et Bastien cherchent ce qui est arrivé à un colis urgent.'),
        [['Lina', 'f'], ['Bastien', 'm']],
        [
          [0, 'Le coursier devait livrer les prototypes à quatorze heures, et je ne vois rien à l’accueil.', 'The courier was supposed to deliver the prototypes at 2 p.m., and I see nothing at reception.'],
          [1, {
            options: [
              'Bizarre… Il a dû sonner au bâtiment B, ou bien il se peut qu’il ait laissé le colis chez le gardien.',
              'Bizarre… Il aurait dû sonner au bâtiment B, ou bien il a pu laisser demain.',
              'Bizarre… Il devait sonner sûrement chez le gardien sans le vouloir.',
            ],
            explain: b('Deduction uses a dû; polite present/past hypothesis uses il se peut que + subjunctive (ait laissé).', 'Déduction probable = a dû ; hypothèse ouverte = il se peut que + subjonctif.'),
          }],
          [0, 'Je vais vérifier chez le gardien tout de suite !', 'I’ll check with the caretaker right away!'],
          [1, {
            options: [
              'Bonne idée ! En y repensant, nous aurions dû ajouter le code d’accès sur la commande.',
              'Bonne idée ! En y repensant, nous avons dû ajouter le code d’accès mais on ne l’a pas fait.',
              'Bonne idée ! Nous devons ajouter le code hier sur la commande.',
            ],
            explain: b('Unrealized precaution we regret not taking = aurions dû.', 'Précaution qu’on regrette de ne pas avoir prise = aurions dû.'),
          }],
        ],
      ),
      write(
        b('Analyse a puzzling delay at work', 'Analysez un retard ou un contretemps'),
        b('Write a B2 paragraph (45–80 words) explaining a missed call or delayed meeting. Include: 1) what was supposed to happen (devait), 2) two hypotheses (a dû, pourrait / il se peut que), and 3) what should or could have been done (aurait dû / aurait pu).', 'Rédigez un paragraphe B2 (45 à 80 mots) expliquant une absence ou un retard. Incluez : 1) ce qui était prévu (devait), 2) deux hypothèses (a dû, pourrait / il se peut que) et 3) un regret ou conseil rétrospectif (aurait dû / aurait pu).'),
        45,
        80,
        [
          b('Frame the initial schedule with devait', 'Rappeler le programme prévu avec devait'),
          b('Formulate hypotheses using a dû and pourrait or il se peut que', 'Formuler des hypothèses avec a dû et pourrait / il se peut que'),
          b('Evaluate hindsight with aurait dû or aurait pu', 'Exprimer un bilan rétrospectif avec aurait dû ou aurait pu'),
        ],
        'Julien n’est toujours pas connecté alors que la réunion devait commencer il y a vingt minutes. Il a dû avoir un imprévu dans les transports, ou bien il pourrait encore être bloqué sur un autre appel. Dans tous les cas, il aurait dû prévenir l’équipe par message ; nous aurions pu décaler le créneau sans perdre de temps.',
        { phrases: ['devait', 'a dû', 'pourrait', 'aurait dû', 'aurions pu'] },
      ),
    ],
    [
      b('Anchor obligation vs deduction with clear context cues (faute de vs sans doute / tout indique).', 'Ancrez l’obligation ou la déduction grâce aux indices contextuels.'),
      b('Use il se peut que / il se pourrait que (+ subjunctive) as polished B2 alternatives to peut-être.', 'Utilisez il se peut que / il se pourrait que (+ subjonctif) pour nuancer vos hypothèses en B2.'),
      b('Combine devait (planned), a dû (deduced), and aurait dû/pu (unrealized) to analyze events clearly.', 'Combinez devait (prévu), a dû (déduit) et aurait dû/pu (irréel) pour analyser avec précision.'),
    ],
    [
      ['il se peut que (+ subj.)', b('it may be that / perhaps', 'il est possible que')],
      ['par mégarde', b('inadvertently / by oversight', 'sans faire attention')],
      ['à en juger par', b('judging by', 'si l’on se fie à')],
    ],
  ),
];

export default lessons;

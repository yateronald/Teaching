import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master the subjunctive triggers native speakers actually use every day! Practise il faut que, negative opinion verbs (je ne pense pas que), high-frequency conjunctions (pour que, bien que, à moins que), same-subject infinitive shortcuts, and real-talk exceptions like espérer que.',
    'Maîtrisez les déclencheurs du subjonctif que les francophones emploient vraiment au quotidien ! Entraînez-vous avec il faut que, les verbes d’opinion à la forme négative, les conjonctions usuelles (pour que, bien que, à moins que), l’évitement par l’infinitif et le cas particulier d’espérer que.',
  ),
  outcomes: [
    b('Use the top conversational triggers (il faut que, j’aimerais que, ça m’étonne que, je ne pense pas que)', 'Maîtriser les principaux déclencheurs oraux (il faut que, j’aimerais que, ça m’étonne que, je ne pense pas que)'),
    b('Produce essential irregular subjunctive forms fluently (soit, ait, fasse, aille, sache, puisse)', 'Produire aisément les formes irrégulières clés (soit, ait, fasse, aille, sache, puisse)'),
    b('Avoid subjunctive errors when both clauses share the same subject (avant de, pour + inf.)', 'Éviter le subjonctif quand le sujet est identique en passant à l’infinitif (avant de, pour)'),
    b('Apply key B2 contrasts: espérer que + indicatif, il semble que vs il me semble que', 'Maîtriser les distinctions B2 : espérer que + indicatif, il semble que contre il me semble que'),
  ],
};

const C = 'gr2-subjunctive-real-talk';
const SUBJ_PRES = b('subjonctif présent', 'subjonctif présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['subjunctive-spoken-triggers', 'declencheurs-oraux-du-subjonctif'],
    b('Everyday triggers & opinion polarity', 'Déclencheurs quotidiens et polarité d’opinion'),
    b('Lock in the four conversational trigger families—plus why negative je ne pense pas que flips the mood.', 'Maîtriser les quatre familles de déclencheurs oraux et le basculement de je pense que à je ne pense pas que.'),
    [
      b('Trigger the subjunctive after necessity, desire, emotion, and doubt/negative opinion', 'Déclencher le subjonctif après nécessité, souhait, sentiment et doute/négation'),
      b('Switch between indicative (je pense que) and subjunctive (je ne pense pas que)', 'Basculer entre indicatif (je pense que) et subjonctif (je ne pense pas que)'),
      b('Conjugate key irregular verbs in the present subjunctive accurately', 'Conjuguer sans faute les grands verbes irréguliers au subjonctif présent'),
    ],
    13,
    [
      card(
        b('Where spoken subjunctive lives every day', 'Là où le subjonctif vit vraiment à l’oral'),
        b(
          'Forget rare textbook formulas—everyday French relies constantly on **four high-frequency trigger families**:\n\n1. **Necessity**: *il faut que*, *il vaut mieux que*\n2. **Wish / preference**: *je veux que*, *j’aimerais bien que*, *je préfère que*\n3. **Emotion / reaction**: *je suis content(e) que*, *ça m’étonne que*, *j’ai peur que*\n4. **Negative or questioned opinion**: *je ne pense pas que*, *je ne crois pas que*, *tu crois qu’il… ?*\n\nBy contrast, affirmative *je pense que*, *je crois que*, and *je suis sûr que* keep the **indicative**!',
          'Oubliez les formules rares : à l’oral, 90 % des subjonctifs viennent de **quatre familles très fréquentes** :\n\n1. **Nécessité** : *il faut que*, *il vaut mieux que*\n2. **Souhait / préférence** : *je veux que*, *j’aimerais bien que*, *je préfère que*\n3. **Émotion / réaction** : *je suis content(e) que*, *ça m’étonne que*, *j’ai peur que*\n4. **Opinion niée ou mise en doute** : *je ne pense pas que*, *je ne crois pas que*, *tu crois qu’il… ?*\n\nÀ l’inverse, à l’affirmatif, *je pense que*, *je crois que* et *je suis sûr que* gardent l’**indicatif** !',
        ),
        {
          table: {
            head: [b('Trigger', 'Déclencheur'), b('Mood', 'Mode'), b('Example', 'Exemple')],
            rows: [
              ['il faut que / il vaut mieux que', b('Subjunctive', 'Subjonctif'), 'Il faut qu’on **fasse** vite.'],
              ['j’aimerais bien que / ça m’étonne que', b('Subjunctive', 'Subjonctif'), 'Ça m’étonne qu’il **soit** déjà là.'],
              ['je ne pense pas que / je doute que', b('Subjunctive', 'Subjonctif'), 'Je ne crois pas qu’elle **puisse** venir.'],
              ['je pense que / je suis sûr que', b('Indicative', 'Indicatif'), 'Je pense qu’elle **viendra** demain.'],
            ],
          },
          ex: [
            ['Il vaut mieux que tu prennes ton parapluie.', 'You had better take your umbrella.'],
            ['Je suis ravi que vous ayez accepté notre invitation.', 'I’m delighted that you accepted our invitation.'],
            ['Je pense qu’il a raison, mais je ne pense pas qu’il ait toutes les données.', 'I think he is right, though I don’t think he has all the data.'],
          ],
        },
      ),
      tip(
        b('Master the 7 spoken irregulars first', 'Maîtrisez d’abord les 7 irréguliers clés'),
        b(
          'Most conversational subjunctives come from just seven verbs:\n• **être** → soit / soient (nous soyons)\n• **avoir** → ait / aient (nous ayons)\n• **faire** → fasse / fassent\n• **aller** → aille / aillent (nous allions)\n• **savoir** → sache / sachent\n• **pouvoir** → puisse / puissent\n• **venir** → vienne / viennent (nous venions)',
          'L’immense majorité des subjonctifs courants porte sur sept verbes :\n• **être** → soit / soient (nous soyons)\n• **avoir** → ait / aient (nous ayons)\n• **faire** → fasse / fassent\n• **aller** → aille / aillent (nous allions)\n• **savoir** → sache / sachent\n• **pouvoir** → puisse / puissent\n• **venir** → vienne / viennent (nous venions)',
        ),
      ),
      conj(
        'faire',
        SUBJ_PRES,
        [['que je', 'fasse'], ['que tu', 'fasses'], ['qu’il / elle', 'fasse'], ['que nous', 'fassions'], ['que vous', 'fassiez'], ['qu’ils / elles', 'fassent']],
        { given: [0, 3], explain: b('Single stem fass- across all six persons.', 'Radical unique fass- à toutes les personnes.') },
      ),
      mc(
        P.form,
        ['ait', 'a', 'aura', 'avait'],
        {
          fr: 'Franchement, je ne pense pas qu’il ___ raison sur ce point.',
          explain: b('Negative je ne pense pas que introduces doubt and triggers the subjunctive: ait.', 'La forme négative je ne pense pas que introduit un doute et impose le subjonctif : ait.'),
        },
      ),
      mc(
        P.form,
        ['ailles', 'vas', 'iras', 'allais'],
        {
          fr: 'Il vaut mieux que tu ___ directement lui parler avant midi.',
          explain: b('Il vaut mieux que governs the subjunctive; aller → que tu ailles.', 'Il vaut mieux que exige le subjonctif : aller → que tu ailles.'),
        },
      ),
      sort(
        b('Sort into Triggers Subjunctive or Keeps Indicative.', 'Classez : appelle le subjonctif ou garde l’indicatif.'),
        [b('Subjunctive trigger', 'Déclenche le subjonctif'), b('Indicative', 'Garde l’indicatif')],
        [
          ['je ne crois pas que', 0],
          ['je crois que', 1],
          ['ça m’étonne que', 0],
          ['il est évident que', 1],
          ['il faut absolument que', 0],
          ['je suis sûr que', 1],
        ],
      ),
      gap(
        P.complete,
        'J’aimerais bien que nous ___ régler ce détail aujourd’hui, même si je sais que le client ___ un emploi du temps chargé.',
        [['puissions'], ['a']],
        {
          choices: [
            ['puissions', 'pouvons', 'pourrons'],
            ['a', 'ait', 'aura'],
          ],
          explain: b('J’aimerais bien que triggers subjunctive (puissions); je sais que expresses certainty (indicative a).', 'J’aimerais bien que entraîne le subjonctif (puissions) ; je sais que marque la certitude (indicatif a).'),
        },
      ),
      ord(
        P.order,
        'Je suis ravi que vous sachiez déjà comment fonctionne le logiciel.',
        {
          tr: 'I am delighted that you already know how the software works.',
          extra: ['savez', 'saurez'],
          explain: b('Emotion (Je suis ravi que) triggers subjunctive: vous sachiez.', 'Un sentiment (Je suis ravi que) impose le subjonctif : vous sachiez.'),
        },
      ),
    ],
    [
      b('Necessity, wishes, emotions, and negative/questioned opinions take the subjunctive.', 'Nécessité, souhait, émotion et opinion niée ou interrogative demandent le subjonctif.'),
      b('Affirmative verbs of belief or certainty (je pense que, je suis sûr que) take the indicative.', 'Les verbes d’opinion ou de certitude à l’affirmatif gardent l’indicatif.'),
      b('Master the 7 irregular spoken stems (soit, ait, fasse, aille, sache, puisse, vienne) early.', 'Automatisez vite les 7 radicaux irréguliers (soit, ait, fasse, aille, sache, puisse, vienne).'),
    ],
    [
      ['il vaut mieux que', b('it is better that (+ subj.)', 'il est préférable que')],
      ['ça m’étonne que', b('it surprises me that (+ subj.)', 'je suis surpris(e) que')],
      ['je ne crois pas que', b('I don’t think that (+ subj.)', 'doute négatif (+ subjonctif)')],
    ],
  ),

  lesson(
    C,
    2,
    ['subjunctive-conjunctions-and-infinitive', 'conjonctions-et-evitement-infinitif'],
    b('Conjunctions & same-subject infinitive rule', 'Conjonctions usuelles et règle du même sujet'),
    b('Use pour que, bien que, avant que, and à moins que accurately—and swap to an infinitive whenever the subject stays the same.', 'Employer pour que, bien que, avant que et à moins que, et basculer vers l’infinitif dès que le sujet reste identique.'),
    [
      b('Use high-frequency subjunctive conjunctions (pour que, bien que, avant que, à moins que)', 'Employer les conjonctions courantes du subjonctif (pour que, bien que, avant que, à moins que)'),
      b('Switch to pour / avant de / sans / à moins de + infinitive when subjects match', 'Passer à pour / avant de / sans / à moins de + infinitif quand les sujets sont identiques'),
      b('Recognize optional ne explétif after avant que and à moins que', 'Reconnaître le ne explétif après avant que et à moins que'),
    ],
    13,
    [
      card(
        b('Different subjects vs identical subjects', 'Deux sujets différents contre un seul et même sujet'),
        b(
          'High-frequency spoken conjunctions (**pour que, avant que, bien que, sans que, à moins que**) take the subjunctive **ONLY when the two clauses have DIFFERENT subjects**.\n\nIf **both verbs have the SAME subject**, French **forbids** *que + subjunctive* for goal, time, exclusion, and restriction—switch to **preposition + infinitive**!',
          'Les conjonctions courantes (**pour que, avant que, bien que, sans que, à moins que**) appellent le subjonctif **UNIQUEMENT quand les deux verbes ont des sujets DIFFÉRENTS**.\n\nSi les deux verbes ont le **MÊME sujet**, remplacez impérativement *que + subjonctif* par **préposition + infinitif** !',
        ),
        {
          table: {
            head: [b('Two different subjects (+ subj.)', 'Deux sujets (+ subjonctif)'), b('Same subject (+ infinitif)', 'Même sujet (+ infinitif)')],
            rows: [
              ['**pour que** tu comprennes', '**pour** comprendre'],
              ['**avant qu’**elle ne parte', '**avant de** partir'],
              ['**sans qu’**on le voie', '**sans** le voir'],
              ['**à moins qu’**il ne pleuve', '**à moins d’**oublier'],
            ],
          },
          ex: [
            ['Je t’explique lentement pour que tu retiennes la règle.', 'I explain slowly so that you remember the rule. (2 subjects)'],
            ['Je relis mes notes pour retenir la règle.', 'I reread my notes to remember the rule. (same subject!)'],
            ['Bien qu’il fasse froid, la terrasse est pleine.', 'Although it is cold, the terrace is packed.'],
          ],
        },
      ),
      trap(
        b('Never say *pour que je fasse or *avant que je parte!', 'Ne dites jamais *pour que je fasse ni *avant que je parte !'),
        b(
          'In English, “I woke up early *so that I* could catch the train” is fine. In French, repeating the same subject (*je… que je…*) sounds broken: say **Je me suis levé tôt pour prendre le train**, and **Éteins la lumière avant de sortir** (never *avant que tu sortes*!). Notice that **bien que** has no infinitive shortcut, so *Bien que je sois fatigué…* keeps the subjunctive.',
          'En français, répéter le même sujet après *pour que*, *avant que* ou *sans que* est fautif : dites **Je me suis levé tôt pour prendre le train** et **Éteins la lumière avant de sortir**. Seul **bien que** garde le subjonctif même avec un sujet unique (*Bien que je sois fatigué…*).',
        ),
      ),
      flash(
        b('Conjunctions & infinitive shortcuts', 'Conjonctions et raccourcis à l’infinitif'),
        [
          ['pour que tu comprennes', b('so that you understand (2 subjects)', 'deux sujets : pour que + subjonctif')],
          ['pour comprendre', b('in order to understand (1 subject)', 'même sujet : pour + infinitif')],
          ['bien qu’il soit tard', b('although it is late (+ subj.)', 'concession : bien que + subjonctif')],
          ['avant qu’elle ne parte', b('before she leaves (+ optional ne)', 'antériorité avec sujet différent')],
          ['à moins qu’il ne pleuve', b('unless it rains (+ subj.)', 'restriction (+ ne explétif)')],
        ],
      ),
      mc(
        P.word,
        ['pour que', 'pour', 'afin de', 'avant de'],
        {
          fr: 'Je t’envoie le dossier en avance ___ tu puisses le relire tranquillement.',
          explain: b('Two different subjects (je / tu) require pour que + subjunctive.', 'Deux sujets différents (je / tu) imposent pour que + subjonctif.'),
        },
      ),
      mc(
        P.word,
        ['avant de', 'avant que tu', 'avant qu’on', 'sans que tu'],
        {
          fr: 'Éteins bien ton ordinateur ___ quitter le bureau.',
          explain: b('Both actions share the same subject (tu), so use avant de + infinitive.', 'Les deux actions ont le même sujet (tu) : on emploie avant de + infinitif.'),
        },
      ),
      gap(
        P.complete,
        '___ il fasse frais ce matin, la visite est maintenue, à moins qu’il ne ___ fort à midi.',
        [['Bien qu’'], ['pleuve']],
        {
          choices: [
            ['Bien qu’', 'Parce qu’', 'Pendant qu’'],
            ['pleuve', 'pleut', 'pleuvra'],
          ],
          explain: b('Concession before subjunctive fasse = Bien qu’; à moins que triggers subjunctive pleuve.', 'La concession avec subjonctif fasse demande Bien qu’ ; à moins que appelle pleuve.'),
        },
      ),
      ord(
        P.order,
        'Tu peux emprunter mon vélo à condition que tu le ramènes demain.',
        {
          tr: 'You may borrow my bike provided that you bring it back tomorrow.',
          extra: ['ramèneras', 'pour'],
          explain: b('à condition que requires the subjunctive (ramènes), not the future.', 'à condition que impose le subjonctif (ramènes) et non le futur.'),
        },
      ),
      pairs(
        P.match,
        [
          ['bien que (+ subj.)', b('although (concession)', 'concession malgré un fait')],
          ['à moins que (+ ne + subj.)', b('unless (exception)', 'sauf si / restriction')],
          ['sans que (+ subj.)', b('without someone doing X', 'deux sujets sans participation')],
          ['pour (+ infinitif)', b('in order to (same subject)', 'but avec le même sujet')],
          ['avant de (+ infinitif)', b('before doing (same subject)', 'antériorité avec le même sujet')],
        ],
      ),
    ],
    [
      b('Different subjects: pour que, avant que, sans que, à moins que, bien que + subjonctif.', 'Sujets différents : pour que, avant que, sans que, à moins que, bien que + subjonctif.'),
      b('Same subject: swap to pour, avant de, sans, à moins de + infinitive (except bien que).', 'Même sujet : passez à pour, avant de, sans, à moins de + infinitif (sauf bien que).'),
      b('Optional ne explétif after avant que and à moins que has no negative meaning.', 'Le ne explétif après avant que et à moins que n’a aucune valeur négative.'),
    ],
    [
      ['bien que (+ subj.)', b('although / even though', 'quoique / malgré que')],
      ['à moins que (+ ne + subj.)', b('unless', 'sauf dans le cas où')],
      ['avant de (+ inf.)', b('before doing (same subject)', 'avant que + même sujet (interdit)')],
    ],
  ),

  lesson(
    C,
    3,
    ['subjunctive-nuances-real-talk', 'nuances-subjonctif-francais-vivant'],
    b('Real-talk traps: espérer que, il semble que & superlatives', 'Pièges courants : espérer que, il semble que et superlatifs'),
    b('Master the trickiest B2 boundaries—espérer que + indicative, il semble que vs il me semble que, and superlative subjunctives—in lively speech.', 'Maîtriser les frontières clés du B2 : espérer que + indicatif, il semble que contre il me semble que et le subjonctif après superlatif.'),
    [
      b('Keep the indicative after espérer que and il me semble que', 'Maintenir l’indicatif après espérer que et il me semble que'),
      b('Use the subjunctive after impersonal il semble que and subjective superlatives', 'Employer le subjonctif après il semble que et les superlatifs subjectifs'),
      b('Deploy quoi que / où que and everyday triggers naturally in B2 persuasion', 'Employer quoi que / où que et les déclencheurs courants dans un message B2'),
    ],
    13,
    [
      card(
        b('Three classic surprises in real French', 'Trois grandes surprises du français vivant'),
        b(
          'Even advanced learners stumble on these three everyday boundaries:\n\n1. **espérer que** → **INDICATIF**! Unlike *vouloir* or *souhaiter*, *espérer* looks forward to something real: *J’espère qu’il **viendra*** (NEVER *qu’il vienne*!).\n2. **il semble que** → **SUBJONCTIF** (*Il semble qu’il **ait** raison*), whereas adding **me / te / lui** flips it to **INDICATIF**: *Il **me** semble qu’il **a** raison*!\n3. **Superlatives / le seul / le premier** → **SUBJONCTIF** when expressing personal judgment: *C’est le meilleur film que j’**aie** jamais vu.*',
          'Même à un niveau avancé, trois expressions courantes piègent souvent :\n\n1. **espérer que** → **INDICATIF** ! Contrairement à *vouloir* ou *souhaiter*, *espérer* envisage une réalisation : *J’espère qu’il **viendra*** (JAMAIS *qu’il vienne* !).\n2. **il semble que** → **SUBJONCTIF** (*Il semble qu’il **ait** raison*), mais **il me semble que** passe à l’**INDICATIF** (*Il **me** semble qu’il **a** raison*) !\n3. **Superlatifs / le seul / le premier** → **SUBJONCTIF** pour un jugement subjectif : *C’est le meilleur film que j’**aie** jamais vu.*',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Mood', 'Mode'), b('Example', 'Exemple')],
            rows: [
              ['espérer que', b('Indicative', 'Indicatif'), 'J’espère qu’elle **réussira**.'],
              ['il me semble que / il paraît que', b('Indicative', 'Indicatif'), 'Il me semble qu’il **est** prêt.'],
              ['il semble que (no pronoun)', b('Subjunctive', 'Subjonctif'), 'Il semble qu’il **soit** prêt.'],
              ['le seul / le meilleur … qui / que', b('Subjunctive', 'Subjonctif'), 'La seule solution qui **puisse** marcher.'],
              ['quoi que / où que', b('Subjunctive', 'Subjonctif'), '**Quoi que** tu **fasses**, appelle-moi.'],
            ],
          },
          ex: [
            ['J’espère que tu pourras passer samedi soir !', 'I hope you’ll be able to stop by Saturday night!'],
            ['C’est la seule collègue qui sache utiliser cet outil.', 'She is the only colleague who knows how to use this tool.'],
          ],
        },
      ),
      culture(
        b('How native speakers stay natural with the subjunctive', 'Comment rester naturel à l’oral'),
        b(
          'In lively conversation, **J’espère que ça va marcher !** and **J’espère que tu viendras !** always use the indicative, while **Il faut absolument qu’on se voie !** and **Quoi qu’il arrive…** flow automatically in the subjunctive. Don’t confuse **quoi que** (“whatever” + subjunctive) with **quoique** (“although” + subjunctive) either!',
          'Dans une vraie conversation, **J’espère que ça va marcher !** et **J’espère que tu viendras !** prennent toujours l’indicatif, tandis que **Il faut absolument qu’on se voie !** et **Quoi qu’il arrive…** viennent naturellement au subjonctif.',
        ),
      ),
      mc(
        P.form,
        ['viendra', 'vienne', 'venait', 'fût venue'],
        {
          fr: 'J’espère vraiment que Clara ___ dîner avec nous samedi soir !',
          explain: b('Unlike souhaiter que, espérer que takes the indicative (future viendra).', 'À la différence de souhaiter que, espérer que exige l’indicatif (viendra).'),
        },
      ),
      mc(
        P.form,
        ['est', 'soit', 'fût', 'être'],
        {
          fr: 'Il me semble que cette explication ___ tout à fait logique.',
          explain: b('With the pronoun me (il me semble que), personal opinion takes the indicative: est.', 'Avec le pronom me (il me semble que), l’expression prend l’indicatif : est.'),
        },
      ),
      sort(
        b('Sort into Subjunctive required vs Indicative required.', 'Classez : subjonctif requis ou indicatif requis.'),
        [b('Subjunctive', 'Subjonctif'), b('Indicative', 'Indicatif')],
        [
          ['Il faut qu’on parte.', 0],
          ['J’espère qu’il fera beau.', 1],
          ['C’est la seule personne qui puisse nous aider.', 0],
          ['Il me semble qu’il a raison.', 1],
          ['Quoi que tu décides, je te soutiens.', 0],
          ['Je suis persuadé qu’elle réussira.', 1],
        ],
      ),
      gap(
        P.complete,
        'C’est l’un des projets les plus ambitieux que nous ___ menés ici. J’espère que la direction ___ une décision vite, même s’il semble que les délais ___ serrés.',
        [['ayons'], ['prendra'], ['soient']],
        {
          choices: [
            ['ayons', 'avons', 'aurons'],
            ['prendra', 'prenne', 'prenait'],
            ['soient', 'sont', 'seront'],
          ],
          explain: b('Superlative takes subjunctive (ayons); espérer que takes indicative (prendra); il semble que takes subjunctive (soient).', 'Superlatif = subjonctif (ayons) ; espérer que = indicatif (prendra) ; il semble que = subjonctif (soient).'),
        },
      ),
      dlg(
        b('Team debrief before a pitch', 'Débriefing avant une présentation'),
        b('Margaux and Thibault coordinate the final preparations.', 'Margaux et Thibault préparent les derniers ajustements.'),
        [['Margaux', 'f'], ['Thibault', 'm']],
        [
          [0, 'Il faut absolument qu’on fasse le point avant de présenter les chiffres demain matin.', 'We really need to review things before presenting the figures tomorrow morning.'],
          [1, {
            options: [
              'Oui, même si je ne suis pas sûr que Léa puisse nous rejoindre avant dix-sept heures.',
              'Oui, même si je ne suis pas sûr que Léa peut nous rejoindre avant dix-sept heures.',
              'Oui, même si je sais qu’elle puisse nous rejoindre avant dix-sept heures.',
            ],
            explain: b('Negative certainty (je ne suis pas sûr que) triggers subjunctive puisse.', 'L’incertitude (je ne suis pas sûr que) appelle le subjonctif puisse.'),
          }],
          [0, 'D’accord, préparons déjà les slides pour que tout soit prêt quand elle arrivera.', 'Okay, let’s prepare the slides now so everything is ready when she arrives.'],
          [1, {
            options: [
              'Parfait ! J’espère en tout cas que le client appréciera notre proposition finale.',
              'Parfait ! J’espère en tout cas que le client apprécie au subjonctif dès demain.',
              'Parfait ! J’espère que le client soit ravi de notre proposition.',
            ],
            explain: b('espérer que takes the indicative (future appréciera), never the subjunctive.', 'espérer que demande l’indicatif (appréciera), jamais le subjonctif.'),
          }],
        ],
      ),
      write(
        b('Write a persuasive B2 coordination message', 'Rédigez un message persuasif B2'),
        b('Write 3–4 sentences (45–80 words) coordinating a deadline with a colleague or friend. Include at least three subjunctive triggers (e.g., il faut que, bien que, pour que, avant que, je ne pense pas que), one same-subject infinitive (avant de / pour), and espérer que + indicative.', 'Écrivez 3 à 4 phrases (45 à 80 mots) pour coordonner un projet avec un collègue ou un ami : utilisez au moins trois déclencheurs du subjonctif, un infinitif de même sujet (avant de / pour) et espérer que + indicatif.'),
        45,
        80,
        [
          b('Use at least three real-talk subjunctive triggers accurately', 'Employer correctement au moins trois déclencheurs du subjonctif'),
          b('Use an infinitive shortcut (avant de / pour) for identical subjects', 'Passer à l’infinitif (avant de / pour) quand le sujet est identique'),
          b('Pair espérer que with the indicative (future or present)', 'Associer espérer que à l’indicatif (futur ou présent)'),
        ],
        'Salut Thomas ! Il faut vraiment que nous fassions le point sur le dossier avant que la cliente ne revienne mardi. Bien que le planning soit serré, je ne pense pas que ce projet prenne autant de retard si nous nous organisons aujourd’hui. Appelle-moi avant de partir ce soir pour que je puisse t’envoyer les derniers chiffres : j’espère que tu auras cinq minutes !',
        { phrases: ['Il faut', 'avant que', 'Bien que', 'je ne pense pas que', 'avant de', 'pour que', 'j’espère que'] },
      ),
    ],
    [
      b('espérer que and il me semble que take the indicative; impersonal il semble que takes the subjunctive.', 'espérer que et il me semble que prennent l’indicatif ; il semble que impersonnel prend le subjonctif.'),
      b('Subjective superlatives (le seul / le meilleur… qui) trigger the subjunctive.', 'Les superlatifs subjectifs (le seul / le meilleur… qui) déclenchent le subjonctif.'),
      b('Keep same-subject shortcuts (pour, avant de) and spoken irregulars automatic.', 'Gardez automatiques les raccourcis à l’infinitif (pour, avant de) et les irréguliers oraux.'),
    ],
    [
      ['espérer que (+ ind.)', b('to hope that (takes indicative)', 'prend toujours l’indicatif')],
      ['il semble que (+ subj.)', b('it seems that (takes subjunctive)', 'tournure impersonnelle au subjonctif')],
      ['quoi que (+ subj.)', b('whatever (+ subjunctive)', 'quoi qu’il arrive (+ subjonctif)')],
    ],
  ),
];

export default lessons;

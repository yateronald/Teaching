import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'DELF B1 Production Orale tests two very different speaking skills back to back: solving an unplanned everyday dilemma in Part 2 (*exercice en interaction*) and delivering an organised opinion from a short press article in Part 3 (*expression d’un point de vue*). Master instant compromise formulas, clear 3-step plans, and calm follow-up answers.',
    'L’oral du DELF B1 évalue deux compétences complémentaires : résoudre un dilemme imprévu en partie 2 (exercice en interaction) et présenter un avis structuré à partir d’un court texte déclencheur en partie 3. Maîtrisez les formules de compromis instantanées, un plan clair et des réponses posées.',
  ),
  outcomes: [
    b('Open and resolve an unprepared Part 2 dilemma with tact and compromise', 'Gérer avec tact et compromis un dilemme imprévu en partie 2 sans préparation'),
    b('Identify the theme and key tension of a Part 3 stimulus text in ten minutes', 'Dégager thème et enjeu d’un texte déclencheur de partie 3 en dix minutes'),
    b('Deliver a structured B1 opinion using clear reasons, examples, and connectors', 'Exposer une opinion B1 structurée avec raisons, exemples personnels et connecteurs'),
    b('Respond fluently to examiner counter-questions without freezing or retracting', 'Répondre avec aisance aux questions de relance sans perdre le fil'),
  ],
};

const TEXT_PART3: Doc = {
  look: 'article',
  title: b('Texte déclencheur – Travail étudiant dès 16 ans', 'Texte déclencheur – Un job dès seize ans ?'),
  text: 'De plus en plus de lycéens cherchent un petit emploi pendant les week-ends ou les vacances scolaires, comme serveurs, caissiers ou animateurs. Pour certains parents, cette expérience apprend très tôt la valeur de l’argent et le sens des responsabilités. D’autres craignent au contraire que ce rythme fatigue les jeunes et nuise à leur réussite scolaire.',
};

const C = 'delf2-b1-dilemma-viewpoint';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['delf2-b1-part2-dilemmas', 'delf2-b1-dilemmes-interaction'],
    b('Solving Part 2 interactive dilemmas', 'Résoudre un dilemme en partie 2'),
    b('Navigate unprepared Part 2 conflicts with roommates, colleagues, or friends politely and persuasively.', 'Gérer sans préparation un désaccord avec un colocataire, un collègue ou un ami grâce au compromis.'),
    [
      b('React empathetically without blaming or folding instantly in Part 2', 'Réagir avec tact sans accuser ni céder dès la première phrase en partie 2'),
      b('Propose realistic two-way compromises using Et si on… and Ce que je te propose', 'Formuler des compromis réalistes avec Et si on… et Ce que je te propose'),
      b('Handle an unplanned roommate or travel dilemma smoothly in dialogue', 'Mener à bien un dialogue d’interaction sur un dilemme concret'),
    ],
    13,
    [
      exam(
        b('Inside DELF B1 Part 2 (3–4 min · ZERO prep time)', 'La partie 2 du DELF B1 (3–4 min · SANS préparation)'),
        b(
          'Right after the warm-up chat, you draw a short dilemma card (for example: *your flatmate invites noisy friends every weekday night before your exams*, or *your friend wants an expensive hotel you cannot afford*) and **start talking immediately**—no prep notes! Do three things: **1. Acknowledge feelings**, **2. Explain your constraint clearly**, **3. Offer a realistic middle-ground solution**.',
          'Juste après l’entretien dirigé, vous tirez un court sujet de dilemme (ex. : *votre colocataire invite des amis bruyants avant vos examens*, ou *un ami choisit un hôtel trop cher pour votre budget*) et **enchaînez aussitôt**, sans notes ! Réussissez trois gestes : **1. Comprendre l’autre**, **2. Expliquer votre limite**, **3. Proposer un compromis concret**.',
        ),
      ),
      card(
        b('Four instant compromise phrases that save Part 2', 'Quatre phrases de compromis qui sauvent la partie 2'),
        b(
          '• **Empathy**: *Je comprends tout à fait que tu aies envie de…*\n• **Constraint**: *Le souci, c’est que cette semaine j’ai absolument besoin de…*\n• **Suggestion**: *Et si on trouvait un terrain d’entente : par exemple… ?*\n• **Closing agreement**: *Ça te convient si on essaie comme ça dès demain ?*',
          '• **Empathie** : *Je comprends très bien que tu aies envie de…*\n• **Contrainte** : *Le problème, c’est que cette semaine j’ai besoin de…*\n• **Compromis** : *Et si on trouvait un terrain d’entente : par exemple… ?*\n• **Accord final** : *Ça te convient si on fonctionne comme ça dès demain ?*',
        ),
      ),
      flash(
        b('Part 2 dilemma & negotiation expressions', 'Expressions d’interaction et de compromis B1'),
        [
          ['trouver un terrain d’entente', b('to find common ground', 'se mettre d’accord sur une solution')],
          ['faire un effort chacun de son côté', b('to meet halfway', 'accepter chacun une petite concession')],
          ['ça me pose problème parce que…', b('that causes a problem for me because…', 'explique calmement la gêne')],
          ['en échange / en contrepartie', b('in return / in exchange', 'compense un accord de l’autre')],
          ['ça te convient si… ?', b('does it work for you if…?', 'vérifie que l’autre accepte le compromis')],
        ],
      ),
      mc(
        P.best,
        [
          'Écoute Théo, je comprends que tu aies envie de fêter la fin de la semaine, mais je me lève à 6 h demain pour un examen. Et si tes amis venaient plutôt vendredi soir ?',
          'Théo, tu fais beaucoup trop de bruit, tu es un mauvais colocataire et je vais appeler le propriétaire !',
          'Bon, invite tes amis tous les soirs si tu veux, moi je vais dormir à la bibliothèque.',
          'Bonjour monsieur, je voudrais parler d’un bruit dans cet appartement s’il vous plaît.',
        ],
        {
          fr: 'Votre colocataire Théo invite six amis dans le salon un mercredi soir avant votre examen. Quelle ouverture réussit la partie 2 ?',
          explain: b('Friendly tu (flatmate!), empathy, clear reason (examen à 6 h), and an immediate fair compromise (vendredi soir).', 'Tutoiement adapté au colocataire, empathie, contrainte claire et proposition immédiate pour vendredi.'),
        },
      ),
      sort(
        b('Sort into Effective Part 2 B1 move or Dead-end / awkward reaction.', 'Classez : bon réflexe B1 en partie 2 ou blocage / maladresse.'),
        [b('Effective Part 2 move', 'Bon réflexe en partie 2'), b('Dead-end / awkward', 'Blocage / Maladresse')],
        [
          ['Je vois ce que tu veux dire ; cependant, mon budget reste limité.', 0],
          ['Non, c’est hors de question, je refuse tout !', 1],
          ['Ce que je te propose, c’est de partager les frais de cuisine.', 0],
          ['Comme tu veux, fais comme tu préfères.', 1],
          ['On peut faire un essai cette semaine et en reparler dimanche ?', 0],
        ],
      ),
      gap(
        P.completeText,
        'Je comprends que cet hôtel te plaise, ___ il dépasse largement mon budget. ___ on louait plutôt un appartement pour partager les repas ? ___ façon, on resterait tout près du centre !',
        [['mais'], ['Et si'], ['De cette']],
        {
          choices: [
            ['mais', 'parce que', 'donc'],
            ['Et si', 'Bien que', 'Alors que'],
            ['De cette', 'Malgré cette', 'Sans cette'],
          ],
          explain: b('mais (gentle contrast), Et si + imparfait (friendly suggestion: Et si on louait), De cette façon (in that way).', 'Contraste doux (mais), suggestion à l’imparfait (Et si on louait), puis bénéfice commun (De cette façon).'),
        },
      ),
      pairs(
        P.match,
        [
          ['d’un commun accord', b('by mutual agreement', 'après accord des deux personnes')],
          ['tomber d’accord', b('to reach agreement', 'finir par partager le même avis')],
          ['dépasser son budget', b('to go over budget', 'dépenser plus que prévu')],
          ['prévenir à l’avance', b('to warn ahead of time', 'informer suffisamment tôt')],
        ],
      ),
      ord(
        P.order,
        'Ce que je te propose, c’est de trouver un terrain d’entente.',
        {
          tr: b('What I propose to you is to find common ground.', 'Ce que je te propose, c’est de trouver un terrain d’entente.'),
          extra: ['jamais'],
          explain: b('Ce que je te propose, + c’est de + trouver un terrain d’entente.', 'Mise en relief très naturelle à l’oral B1 pour introduire un compromis.'),
        },
      ),
      dlg(
        b('DELF B1 Part 2 – Changing weekend trip plans', 'DELF B1 Partie 2 – Dilemme sur un week-end entre amis'),
        b('Your friend Lucas booked a luxury spa hotel for your shared weekend, which is far too expensive for you. Reach a friendly agreement.', 'Votre ami Lucas a réservé un hôtel très cher pour votre week-end commun. Trouvez un compromis amical.'),
        [['Lucas (examinateur)', 'm'], ['Vous', 'f']],
        [
          [0, 'Salut ! J’ai trouvé un hôtel magnifique avec spa à cent quatre-vingts euros la nuit chacun ! J’allais confirmer ce soir.', 'Hey! I found an amazing spa hotel at 180 euros a night each! I was about to confirm tonight.'],
          [1, {
            options: [
              'C’est vrai qu’il a l’air superbe, mais cent quatre-vingts euros par nuit, ça dépasse vraiment mon budget ce mois-ci. Et si on regardait plutôt une maison d’hôtes sympa ou un petit studio ?',
              'Tu es fou ! Je ne paierai jamais ce prix-là, annule tout seul.',
              'D’accord, pas de problème, je vais emprunter de l’argent alors.',
            ],
            explain: b('Acknowledge the nice idea, state the budget limit kindly, and suggest an affordable alternative.', 'Validez son enthousiasme, posez clairement la limite financière et proposez une autre piste.'),
          }],
          [0, 'Mais j’avais vraiment envie d’un peu de confort après cette grosse semaine de travail…', 'But I really felt like a bit of comfort after this heavy work week…'],
          [1, {
            options: [
              'Je te comprends ! Ce que je te propose, c’est de prendre un petit appartement moins cher et de se payer un bon restaurant ou une entrée au spa samedi après-midi : tu auras la détente et je respecte mon budget.',
              'Tu exagères, on n’a pas besoin de confort pendant deux jours.',
              'Bon, prenons ton hôtel cher alors et mangeons du pain sec.',
            ],
            explain: b('Great B1 compromise: preserve his core need (relaxing at a spa) while cutting lodging cost.', 'Excellent compromis B1 : garder la détente (accès spa ponctuel) tout en réduisant le coût de la nuit.'),
          }],
        ],
      ),
    ],
    [
      b('In Part 2, never blame aggressively or give in at turn one—both cut your score.', 'En partie 2, évitez à la fois d’accuser sèchement et de céder dès le premier tour.'),
      b('Listen for the examiner’s underlying wish (comfort, party, quiet) and satisfy it creatively.', 'Repérez le vrai besoin derrière la demande (détente, fête, calme) pour proposer un bon compromis.'),
      b('Use B1 oral frames: Je comprends que…, Le souci c’est que…, Et si on… ?', 'Appuyez-vous sur des appuis oraux naturels : Je comprends que…, Le souci c’est que…, Et si on… ?'),
    ],
    [
      ['un terrain d’entente', b('common ground', 'solution acceptable pour les deux')],
      ['ça te convient ?', b('does that suit you?', 'est-ce que cela te va ?')],
      ['dépasser son budget', b('to exceed one’s budget', 'coûter trop cher par rapport à ce qu’on a')],
      ['en contrepartie', b('in return / to offset that', 'en échange')],
    ],
  ),

  lesson(
    C,
    2,
    ['delf2-b1-texte-declencheur-partie3', 'delf2-b1-texte-declencheur-partie3-fr'],
    b('Unlocking the Part 3 stimulus article', 'Préparer le texte déclencheur en 10 minutes'),
    b('Extract the central question from a DELF B1 Part 3 article in minutes and build a clear 3-step speaking plan.', 'Analyser vite le texte déclencheur de la partie 3 et bâtir un plan oral clair en dix minutes.'),
    [
      b('Summarise the stimulus article briefly in your own words without copying', 'Résumer brièvement le texte déclencheur avec vos propres mots sans le lire'),
      b('State a clear personal thesis framed around two main reasons and one example', 'Annoncer votre prise de position appuyée par deux arguments et un exemple concret'),
      b('Organise notes quickly during the official 10-minute prep window', 'Structurer vos notes efficacement pendant les 10 minutes de préparation'),
    ],
    13,
    [
      exam(
        b('Inside DELF B1 Part 3 (10 min prep · 5–7 min talk + discussion)', 'La partie 3 du DELF B1 (10 min prép. · 5–7 min oral)'),
        b(
          'You draw two short articles (like TEXT_PART3), choose one, and get **10 minutes** to prepare a **3-minute solo presentation** followed by a **3–4 minute chat** with the examiner.\nSpend your 10 prep minutes wisely:\n• **Min 1–3**: Spot the **theme + two sides** in the text.\n• **Min 4–7**: Pick your clear stance + **2 reasons + 1 real-life example**.\n• **Min 8–10**: Write **keywords only** (never full sentences—reading aloud kills your score!).',
          'Vous tirez deux courts articles, en choisissez un, puis avez **10 minutes** pour préparer **un exposé d’environ 3 minutes** suivi d’un **échange de 3–4 minutes**.\nRépartissez vos 10 minutes :\n• **Min 1–3** : Repérer le **thème et les deux avis** du texte.\n• **Min 4–7** : Choisir votre position + **2 arguments + 1 exemple concret**.\n• **Min 8–10** : Noter **uniquement des mots-clés** (ne rédigez jamais des phrases entières à lire !).',
        ),
      ),
      tip(
        b('The 4-part Part 3 presentation structure', 'La structure en 4 temps de l’exposé B1'),
        b(
          '1. **Présentation du document (30s)**: *Le texte que j’ai choisi parle des lycéens qui travaillent le week-end. L’article montre deux avis opposés.*\n2. **Annonce du plan (15s)**: *À mon avis, c’est une expérience utile si les horaires restent raisonnables. Je vais d’abord parler de l’autonomie, puis du risque pour les études.*\n3. **Développement (90s)**: **D’un côté… Par exemple… D’un autre côté…**\n4. **Conclusion ouverte (20s)**: *Pour conclure, travailler un peu aide à grandir, à condition de garder du temps pour les devoirs.*',
          '1. **Présentation du document (30 s)** : *Ce texte aborde le travail des lycéens le week-end et présente deux points de vue.*\n2. **Annonce de votre avis (15 s)** : *Pour ma part, je pense que c’est positif si cela reste limité.*\n3. **Deux arguments + exemple (90 s)** : **D’abord… Par exemple… Ensuite / En revanche…**\n4. **Conclusion (20 s)** : *En résumé, un petit emploi responsabilise les jeunes s’il ne nuit pas aux études.*',
        ),
      ),
      flash(
        b('DELF B1 Part 3 presentation phrases', 'Outils de présentation pour la partie 3'),
        [
          ['Le texte que j’ai choisi traite de…', b('The text I chose deals with…', 'Introduit simplement l’article')],
          ['Ce sujet pose une question importante :', b('This topic raises an important question:', 'Met le thème en valeur')],
          ['En premier lieu / Par ailleurs', b('First of all / Furthermore', 'Enchaîne vos deux arguments')],
          ['À mon sens / Il me semble que', b('In my view / It seems to me that', 'Exprime poliment votre opinion')],
          ['à condition de + infinitif', b('provided that (+ infinitive)', 'pose une condition simple et juste')],
        ],
      ),
      doc(
        TEXT_PART3,
        b('Which brief summary introduces TEXT_PART3 accurately without reading sentences word-for-word?', 'Quel résumé présente fidèlement le texte déclencheur sans le recopier mot pour mot ?'),
        [
          b('Cet article s’intéresse aux jeunes de seize ans et plus qui prennent un petit boulot. Tandis que certains parents y voient une bonne école d’autonomie, d’autres redoutent une fatigue dangereuse pour les études.', 'Cet article s’intéresse aux jeunes de seize ans et plus qui prennent un petit boulot. Tandis que certains parents y voient une bonne école d’autonomie, d’autres redoutent une fatigue dangereuse pour les études.'),
          b('De plus en plus de lycéens cherchent un petit emploi pendant les week-ends comme serveurs, caissiers ou animateurs pour gagner beaucoup d’argent.', 'De plus en plus de lycéens cherchent un petit emploi pendant les week-ends comme serveurs, caissiers ou animateurs pour gagner beaucoup d’argent.'),
          b('Ce texte explique que les lycéens travaillent tous trop et que les parents veulent interdire le travail dès seize ans.', 'Ce texte explique que les lycéens travaillent tous trop et que les parents veulent interdire le travail dès seize ans.'),
          b('Je pense tout de suite que travailler à seize ans est super parce que j’ai travaillé à seize ans aussi.', 'Je pense tout de suite que travailler à seize ans est super parce que j’ai travaillé à seize ans aussi.'),
        ],
        {
          explain: b('It reformulates the topic cleanly (« petit boulot », « école d’autonomie ») and covers both sides in 2 sentences before personal opinion.', 'Il reformule sans recopier (« petit boulot », « école d’autonomie ») et pose les deux avis avant de donner le sien.'),
        },
      ),
      mc(
        P.best,
        [
          'D’abord, gérer un petit salaire apprend concrètement le budget. Par exemple, mon cousin travaillait quatre heures le samedi à la bibliothèque et payait ses propres billets de train.',
          'Premièrement, les lycéens aiment l’argent pour acheter des vêtements et des téléphones chers.',
          'C’est bien parce que la vie est dure et que tout coûte cher dans le monde moderne.',
          'Par exemple, tout le monde travaille pendant les vacances scolaires aujourd’hui.',
        ],
        {
          fr: 'Quel développement appuie le mieux l’argument « apprendre l’autonomie » ?',
          explain: b('Topic idea (budgeting) + personal concrete example (cousin working 4 hours on Saturday at a library).', 'Idée claire (gérer un budget) suivie d’un exemple concret et crédible (le cousin à la bibliothèque).'),
        },
      ),
      gap(
        P.completeText,
        'Ce texte ___ la question du travail des lycéens. À mon ___, cette expérience est bénéfique pour devenir autonome, à ___ qu’elle ne dépasse pas quelques heures par semaine.',
        [['aborde'], ['avis'], ['condition']],
        {
          choices: [
            ['aborde', 'mange', 'oublie'],
            ['avis', 'exemple', 'travail'],
            ['condition', 'cause', 'place'],
          ],
          explain: b('aborder la question (address the issue), à mon avis (in my view), à condition que + subjunctive (provided that).', 'Expressions clés B1 : aborder la question, à mon avis, à condition que + subjonctif.'),
        },
      ),
      ord(
        P.order,
        'En résumé, un petit emploi responsabilise les jeunes sans nuire aux études.',
        {
          tr: b('In short, a part-time job builds young people’s responsibility without harming their studies.', 'En résumé, un petit emploi responsabilise les jeunes sans nuire aux études.'),
          extra: ['toutefois'],
          explain: b('En résumé, + un petit emploi responsabilise les jeunes + sans nuire aux études.', 'Formule claire pour clore l’exposé de partie 3.'),
        },
      ),
      sort(
        b('Sort into Smart 10-minute prep habit or Costly exam mistake.', 'Classez : bonne habitude en préparation (10 min) ou erreur coûteuse à l’oral.'),
        [b('Smart prep habit', 'Bonne habitude'), b('Costly mistake', 'Erreur coûteuse')],
        [
          ['Noter un plan en mots-clés et chiffres brefs', 0],
          ['Rédiger entièrement l’exposé pour le lire mot à mot', 1],
          ['Préparer un exemple personnel court et précis', 0],
          ['Relire trois phrases complètes du texte déclencheur au début', 1],
          ['Garder trente secondes pour préparer une conclusion nette', 0],
        ],
      ),
    ],
    [
      b('During the 10-minute prep, jot keywords and one concrete example—never a full essay to read.', 'Pendant les 10 minutes de préparation, notez uniquement des mots-clés et un exemple concret.'),
      b('Summarise the stimulus article in 2 neutral sentences using your own words before giving your stance.', 'Résumez le texte en 2 phrases neutres avec vos propres mots avant d’exprimer votre avis.'),
      b('Frame your opinion with two distinct points and a realistic condition (à condition de / que).', 'Appuyez votre point de vue sur deux arguments nets et une condition réaliste.'),
    ],
    [
      ['aborder un sujet', b('to tackle / address a topic', 'traiter une question')],
      ['le sens des responsabilités', b('sense of responsibility', 'attitude sérieuse et autonome')],
      ['nuire à', b('to harm / hinder', 'gêner, faire du tort à')],
      ['à condition que + subj.', b('provided that', 'en posant cette limite')],
    ],
  ),

  lesson(
    C,
    3,
    ['delf2-b1-defendre-son-opinion', 'delf2-b1-defendre-son-opinion-fr'],
    b('Defending your viewpoint in Part 3', 'Défendre son avis face à l’examinateur'),
    b('Handle Part 3 examiner questions naturally and write a complete, cohesive B1 opinion script.', 'Répondre avec aisance aux questions de l’examinateur en partie 3 et rédiger une prise de position B1 structurée.'),
    [
      b('Give balanced answers using D’un côté… mais en même temps and Il faut nuancer', 'Nuancer ses réponses avec D’un côté… mais en même temps et Il faut nuancer'),
      b('Justify your view clearly when the examiner asks « Pourquoi ? » or challenges an example', 'Justifier votre idée quand l’examinateur demande des précisions ou conteste un exemple'),
      b('Write a cohesive 110–150 word B1 viewpoint piece from TEXT_PART3', 'Rédiger un point de vue structuré de 110 à 150 mots sur le texte déclencheur'),
    ],
    13,
    [
      trap(
        b('Why one-word answers (« Oui, tout à fait ») stop the conversation', 'Pourquoi répondre « Oui, tout à fait » bloque l’échange'),
        b(
          'In the 3–4 minute follow-up chat after your Part 3 talk, the examiner asks why or brings up a counter-example (*« Mais les jeunes n’ont-ils pas déjà trop de devoirs ? »*). Answering *« Oui, peut-être »* forces the examiner to pull every word out of you. Follow the **Answer + Reason + Mini-example** rule in every reply!',
          'Pendant les 3 à 4 minutes d’échange qui suivent votre exposé, l’examinateur pose une question critique (*« Mais les lycéens n’ont-ils pas déjà trop de devoirs ? »*). Répondre simplement *« Oui, peut-être »* coupe la discussion. Appliquez la règle **Réponse + Raison + Mini-exemple** à chaque réplique !',
        ),
      ),
      card(
        b('B1 phrases for handling examiner questions gracefully', 'Formules B1 pour rebondir face à l’examinateur'),
        b(
          '• **Buy a second to think smoothly**: *C’est une bonne question…* / *Justement, j’y ai pensé…*\n• **Agree partially and steer back**: *Vous avez raison sur ce point, mais je crois quand même que…*\n• **Clarify a limit**: *Tout dépend du nombre d’heures et du moment de l’année.*',
          '• **Gagner une seconde avec naturel** : *C’est une très bonne question…* / *Justement, c’est un point important…*\n• **Nuancer sans abandonner** : *C’est vrai dans certains cas, mais il me semble tout de même que…*\n• **Poser une limite claire** : *Tout dépend du rythme et de la période scolaire.*',
        ),
      ),
      flash(
        b('B1 opinion & defence phrases', 'Outils pour défendre un point de vue B1'),
        [
          ['C’est une question intéressante…', b('That is an interesting question…', 'Donne le temps de construire la réponse')],
          ['Tout dépend de…', b('It all depends on…', 'Introduit une nuance réaliste')],
          ['En ce qui me concerne', b('As far as I am concerned', 'Ramène au point de vue personnel')],
          ['prendre du recul', b('to step back / gain perspective', 'réfléchir avec distance')],
          ['trouver un juste équilibre', b('to strike the right balance', 'concilier deux besoins opposés')],
        ],
      ),
      mc(
        P.best,
        [
          'Tout dépend du temps consacré à ce travail : travailler quatre heures le samedi matin laisse largement le temps de réviser, alors que travailler tous les soirs serait excessif.',
          'Oui, vous avez raison, c’est trop fatigant pour les lycéens, il faut l’interdire.',
          'Non, les devoirs au lycée sont très faciles de toute façon.',
          'Je ne sais pas vraiment, ça dépend des élèves et des professeurs.',
        ],
        {
          fr: 'L’examinateur demande : « Ne pensez-vous pas qu’un emploi empêche de bien préparer le baccalauréat ? » Quelle réponse est de vrai niveau B1 ?',
          explain: b('Uses « Tout dépend de… », compares a reasonable 4-hour load vs every evening, and holds a nuanced stance.', 'Elle nuance par « Tout dépend de… » en comparant un horaire raisonnable et un rythme excessif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['gérer son temps', b('to manage one’s time', 'organiser travail et repos')],
          ['gagner en maturité', b('to gain maturity', 'devenir plus mûr et responsable')],
          ['un rythme excessif', b('an excessive pace', 'cadence trop fatigante')],
          ['un juste équilibre', b('a fair balance', 'juste milieu entre deux extrêmes')],
        ],
      ),
      gap(
        P.completeText,
        'En ce qui me ___, je trouve cette expérience utile si l’on respecte un juste ___. Un jeune qui ___ son temps gagne vraiment en autonomie sans négliger son avenir scolaire.',
        [['concerne'], ['équilibre'], ['gère']],
        {
          choices: [
            ['concerne', 'regarde', 'pense'],
            ['équilibre', 'budget', 'exemple'],
            ['gère', 'perd', 'oublie'],
          ],
          explain: b('En ce qui me concerne (as far as I am concerned), un juste équilibre (fair balance), gérer son temps (manage time).', 'En ce qui me concerne + un juste équilibre + gérer son temps.'),
        },
      ),
      dlg(
        b('DELF B1 Part 3 – Examiner follow-up chat', 'DELF B1 Partie 3 – Échange avec l’examinateur'),
        b('You just presented TEXT_PART3 (part-time teen jobs from age 16). Now answer two examiner follow-up questions with clear B1 nuance.', 'Vous venez de présenter le texte sur le travail dès 16 ans. Répondez aux deux questions de relance avec nuance.'),
        [['Examinateur', 'm2'], ['Vous', 'f']],
        [
          [0, 'Vous dites qu’un petit boulot responsabilise les jeunes. Mais n’ont-ils pas toute la vie pour travailler après leurs études ?', 'You say a part-time job teaches responsibility. Yet don’t young people have their whole lives to work after school?'],
          [1, {
            options: [
              'C’est vrai qu’ils travailleront longtemps plus tard ! Mais justement, découvrir le monde du travail quelques heures pendant l’été aide aussi à choisir son orientation et à apprécier l’argent gagné.',
              'Oui, c’est vrai, ils devraient seulement jouer et se reposer jusqu’à vingt-cinq ans.',
              'Non, il faut travailler dès qu’on a douze ans selon moi.',
            ],
            explain: b('Validate the point warmly, then pivot with « Mais justement… » to highlight orientation and financial appreciation.', 'Validez la remarque puis montrez le bénéfice concret : choisir son orientation et mesurer la valeur de l’argent.'),
          }],
          [0, 'Et si un élève a déjà de mauvaises notes, faut-il lui autoriser un emploi le week-end ?', 'And if a student already has poor grades, should they be allowed a weekend job?'],
          [1, {
            options: [
              'Dans ce cas précis, je pense qu’il vaut mieux donner la priorité aux études pendant l’année et garder un petit emploi uniquement pour le mois de juillet, pendant les vacances.',
              'Bien sûr, les notes scolaires ne servent à rien dans la vie.',
              'Je n’avais pas pensé à ce cas, je change complètement d’avis.',
            ],
            explain: b('Smart adaptation (« Dans ce cas précis… »): prioritise grades during term and shift work to summer holidays.', 'Nuance ciblée (« Dans ce cas précis… ») : priorité aux études l’année et job d’été pendant les vacances.'),
          }],
        ],
      ),
      write(
        b('Capstone: Write a structured DELF B1 Part 3 viewpoint (110–150 words)', 'Défi final : rédiger une prise de position DELF B1 (110–150 mots)'),
        b('Based on TEXT_PART3 (should high-schoolers from age 16 take weekend or holiday jobs?), write your complete structured B1 viewpoint (110–150 words): brief summary of the debate, clear personal stance, two distinct arguments + one concrete example, a realistic condition, and a short conclusion.', 'À partir du texte sur le travail dès 16 ans, rédigez un point de vue B1 complet (110–150 mots) : bref rappel des deux avis, prise de position personnelle, deux arguments distincts dont un exemple concret, une condition réaliste et une conclusion nette.'),
        110,
        150,
        [
          b('Neutral 1–2 sentence recap of the text without copying it verbatim', 'Rappel neutre du sujet en 1 ou 2 phrases sans recopier le texte'),
          b('Clear opinion + 2 distinct arguments + 1 concrete example', 'Opinion nette + 2 arguments distincts + 1 exemple concret'),
          b('Balanced condition (à condition de / tout dépend de) within 110–150 words', 'Condition équilibrée et longueur comprise entre 110 et 150 mots'),
        ],
        'L’article présenté aborde le choix de nombreux lycéens de travailler dès seize ans pendant leurs temps libres, un sujet qui partage les familles entre apprentissage de l’autonomie et crainte de fatigue scolaire.\n\nPour ma part, je pense qu’un petit emploi est une excellente expérience, à condition de respecter un juste équilibre. D’abord, gagner son propre salaire aide à comprendre la valeur de l’argent et à gérer un budget. Par exemple, mon frère travaillait trois heures par semaine comme animateur sportif et payait ainsi ses loisirs sans rien demander à nos parents. De plus, ce premier contact professionnel développe la ponctualité et la confiance en soi.\n\nCertes, les études doivent rester prioritaires en période d’examens. En résumé, travailler quelques heures pendant les vacances responsabilise les jeunes sans nuire à leur réussite.',
        {
          phrases: ['L’article présenté aborde…', 'Pour ma part, je pense que…', 'D’abord… Par exemple…', 'En résumé…'],
        },
      ),
    ],
    [
      b('Follow the Answer + Reason + Mini-example pattern whenever the examiner challenges your view.', 'Appliquez la règle Réponse + Raison + Mini-exemple à chaque question de l’examinateur.'),
      b('Use flexible qualifiers (« Tout dépend de… », « Dans ce cas précis… ») to show B1 nuance.', 'Appuyez-vous sur des nuances souples (« Tout dépend de… », « Dans ce cas précis… »).'),
      b('Keep Part 3 anchored on two clear reasons and one memorable concrete scene.', 'Fondez la partie 3 sur deux raisons nettes et un exemple personnel mémorable.'),
    ],
    [
      ['prendre du recul', b('to gain perspective', 'réfléchir avec distance')],
      ['un juste équilibre', b('the right balance', 'mesure raisonnable entre deux besoins')],
      ['gérer son temps', b('to manage one’s time', 'planifier efficacement ses heures')],
      ['en ce qui me concerne', b('as far as I am concerned', 'quant à moi, pour ma part')],
    ],
  ),
];

export default lessons;

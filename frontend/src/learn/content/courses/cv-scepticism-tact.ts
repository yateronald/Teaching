import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Disagreeing with a bold claim or questioning an assumption does not have to trigger a clash. At B2 level, learn how to express measured scepticism, test weak reasoning with pointed follow-up questions and handle evasive replies with calm precision.',
    'Remettre en question une affirmation fragile ne nécessite pas d’affrontement. Au niveau B2, apprenez à formuler un doute mesuré, tester un raisonnement par des questions ciblées et recadrer une réponse évasive avec finesse.',
  ),
  outcomes: [
    b('Signal healthy scepticism tactfully without sounding cynical', 'Exprimer un doute mesuré sans paraître cynique'),
    b('Use the subjunctive naturally after doubt expressions', 'Employer le subjonctif après les verbes de doute'),
    b('Test weak claims with gentle, probing follow-up questions', 'Tester une affirmation fragile par des relances précises'),
    b('Press politely when a speaker dodges the core issue', 'Insister avec courtoisie face à une esquive'),
  ],
};

const C = 'cv-scepticism-tact';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-scepticism-doubt', 'cv-doute-nuance'],
    b('Signalling doubt without confrontation', 'Exprimer le doute sans heurter'),
    b('Show healthy reserve toward rosy promises using measured idioms and calm tone.', 'Marquer une réserve lucide face à une promesse trop belle, sans agressivité ni ironie cassante.'),
    [
      b('Signal guarded reserve with Je demande à voir or Sur le papier', 'Exprimer sa réserve avec Je demande à voir ou Sur le papier'),
      b('Contrast appearance and reality calmly', 'Opposer théorie et pratique avec nuance'),
      b('Distinguish constructive scepticism from cynical dismissal', 'Distinguer doute constructif et rejet systématique'),
    ],
    13,
    [
      card(
        b('Questioning gently rather than accusing', 'Douter avec mesure plutôt qu’accuser'),
        b(
          'Calling someone’s idea *« complètement faux »* ends dialogue instantly. Instead, frame doubt as thoughtful caution: **Sur le papier, c’est séduisant, mais…** · **Je demande à voir.** · **J’ai un peu de mal à croire que ce soit si simple.** · **Permets-moi d’être un peu sceptique sur ce point.**',
          'Déclarer *« C’est complètement faux »* ferme aussitôt l’échange. Exprimez plutôt une prudence raisonnée : **Sur le papier, c’est séduisant, mais…** · **Je demande à voir.** · **J’ai un peu de mal à croire que ce soit si simple.** · **Permets-moi d’être un brin sceptique sur ce point.**',
        ),
        {
          table: {
            head: [b('Stance', 'Posture'), b('Tactful B2 phrase', 'Formule B2 nuancée'), b('Effect', 'Effet')],
            rows: [
              [b('Cautious interest', 'Prudence'), 'Sur le papier, ça a l’air prometteur, mais…', b('Grants appeal before probing', 'Reconnaît l’attrait d’abord')],
              [b('Wait-and-see', 'Attente'), 'Je demande à voir sur la durée.', b('Asks for real proof', 'Réclame des preuves concrètes')],
              [b('Soft disbelief', 'Doute doux'), 'J’ai un peu de mal à y croire.', b('Voices doubt politely', 'Exprime le doute sans heurter')],
              [b('Missing proof', 'Preuve'), 'Rien ne prouve que cela suffise.', b('Points to evidence gap', 'Signale l’absence d’appui')],
            ],
          },
          ex: [
            ['Sur le papier, cette réforme règle tout ; dans les faits, j’ai un doute.', 'On paper this reform solves everything; in practice, I have my doubts.'],
            ['Promettre des résultats en deux semaines, franchement, je demande à voir !', 'Promising results in two weeks—honestly, I’ll believe it when I see it!'],
          ],
        },
      ),
      tip(
        b('« Je demande à voir » — polite yet firm', '« Je demande à voir » : ferme sans être sec'),
        b(
          '**Je demande à voir** (literally “I ask to see”) is an indispensable B2 idiom: it says “I remain unconvinced until real evidence shows up” without calling anyone a liar.',
          '**Je demande à voir** est une expression incontournable à l’oral : elle signifie « j’attends des preuves concrètes avant d’adhérer », sans jamais traiter l’autre de menteur.',
        ),
      ),
      flash(
        b('Measured scepticism toolkit', 'Formules de doute mesuré'),
        [
          ['Sur le papier…', b('On paper / in theory…', 'oppose théorie et réalité')],
          ['dans les faits', b('in practice / on the ground', 'ce qui se passe réellement')],
          ['Je demande à voir.', b('I’ll need to see it to believe it.', 'réserve calme')],
          ['être un peu sceptique', b('to be slightly sceptical', 'douter sans hostilité')],
          ['Rien ne garantit que…', b('Nothing guarantees that…', 'souligne le risque')],
        ],
      ),
      mc(
        P.best,
        [
          'Sur le papier, l’outil semble prometteur, mais je demande à voir s’il fonctionne vraiment avec nos clients.',
          'Ton idée est complètement irréaliste, tu rêves les yeux ouverts.',
          'C’est impossible, personne ne croirait une histoire pareille.',
          'Tu nous vends du vent depuis le début de la réunion.',
        ],
        {
          fr: 'Un collègue assure qu’un logiciel va diviser par trois le temps de travail dès lundi :',
          explain: b('« Sur le papier… mais je demande à voir » respects enthusiasm while maintaining grounded scepticism.', '« Sur le papier… mais je demande à voir » respecte l’enthousiasme tout en gardant l’esprit critique.'),
        },
      ),
      sort(
        b('Sort into Tactful scepticism or Hostile dismissal.', 'Classez : doute exprimé avec tact ou rejet cassant.'),
        [b('Tactful scepticism', 'Doute avec tact'), b('Hostile dismissal', 'Rejet cassant')],
        [
          ['J’ai un peu de mal à croire que ce soit aussi simple.', 0],
          ['N’importe quoi, tu racontes des histoires !', 1],
          ['Sur le papier, c’est séduisant, mais dans les faits…', 0],
          ['C’est du grand n’importe quoi, arrête.', 1],
          ['Rien ne prouve encore que ce chiffre tienne.', 0],
          ['Tu es vraiment naïf de croire ça.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Sur le ___, le projet paraît idéal. Dans les ___, rien ne garantit qu’il ___ le choc en période de pointe : bref, je ___ à voir.',
        [['papier'], ['faits'], ['tienne'], ['demande']],
        {
          choices: [
            ['papier', 'livre', 'tableau'],
            ['faits', 'mots', 'rêves'],
            ['tienne', 'tient', 'tiendra'],
            ['demande', 'veux', 'attends'],
          ],
          explain: b('Sur le papier, dans les faits, rien ne garantit que + subjunctive tienne, je demande à voir.', 'Sur le papier, dans les faits, subjonctif tienne après rien ne garantit que, je demande à voir.'),
        },
      ),
      ord(
        P.order,
        'J’ai un peu de mal à croire que cela suffise.',
        {
          tr: 'I find it a bit hard to believe that will be enough.',
          extra: ['suffit'],
          explain: b('j’ai du mal à croire que introduces doubt and triggers the subjunctive suffise.', 'j’ai du mal à croire que exprime le doute et demande le subjonctif suffise.'),
        },
      ),
      pairs(
        P.match,
        [
          ['dans les faits', b('in practice / in reality', 'concrètement sur le terrain')],
          ['prêter à caution', b('to be questionable / doubtful', 'mériter d’être vérifié')],
          ['prendre avec des pincettes', b('to take with a pinch of salt', 'accueillir avec prudence')],
          ['tenir debout', b('to hold water / make sense', 'être logique et solide')],
          ['vendre du rêve', b('to oversell / promise the moon', 'promettre trop par rapport au réel')],
        ],
      ),
    ],
    [
      b('Contrast theory and reality smoothly: Sur le papier… / Dans les faits…', 'Opposer théorie et réalité : Sur le papier… / Dans les faits…'),
      b('Signal wait-and-see reserve with Je demande à voir.', 'Marquer une prudence calme avec Je demande à voir.'),
      b('Remember subjunctive after negative/doubt triggers (Rien ne garantit que + subj.).', 'Employer le subjonctif après les déclencheurs de doute (Rien ne garantit que…).'),
    ],
    [
      ['sur le papier', b('on paper / theoretically', 'en théorie seulement')],
      ['dans les faits', b('in actual fact', 'dans la réalité')],
      ['prendre avec des pincettes', b('to take with a grain of salt', 'croire avec prudence')],
      ['tenir debout', b('to stand up / hold water', 'être cohérent')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-scepticism-probing', 'cv-doute-relances'],
    b('Asking probing follow-up questions', 'Poser des questions qui testent avec finesse'),
    b('Spot gaps in an argument and guide the speaker to test their own claim without cornering them.', 'Repérer les angles morts d’un propos et amener l’interlocuteur à préciser sans le piéger.'),
    [
      b('Turn objections into calm diagnostic questions', 'Transformer une objection en question précise'),
      b('Conjugate croire in the present subjunctive after doubt expressions', 'Maîtriser croire au subjonctif présent après les expressions de doute'),
      b('Test edge cases with Qu’est-ce qui se passe si…', 'Tester les limites d’une thèse avec Qu’est-ce qui se passe si…'),
    ],
    13,
    [
      card(
        b('Testing a claim through curiosity', 'Tester un argument par la curiosité'),
        b(
          'A sharp question reveals a weak premise faster than a lecture. Open with genuine curiosity: **Qu’est-ce qui te fait dire que… ?** · **Tu t’appuies sur quoi pour affirmer ça ?** · **Et dans le cas où ça dérape, on fait comment ?** · **Ne penses-tu pas qu’on sous-estime… ?** Note how **je doute que + subjunctive** (*je doute qu’il croie…*) expresses polite disbelief.',
          'Une question juste dévoile une faille mieux qu’un long discours. Interrogez avec calme : **Qu’est-ce qui te fait dire que… ?** · **Tu t’appuies sur quels éléments pour dire ça ?** · **Et si jamais l’hypothèse basse se réalise, on fait comment ?** · **Ne crains-tu pas qu’on sous-estime… ?** Notez le subjonctif après **je doute que** (*je doute qu’il croie…*).',
        ),
        {
          ex: [
            ['Qu’est-ce qui te fait dire que les délais tiendront sans renfort ?', 'What makes you say the deadlines will hold without extra help?'],
            ['Je doute qu’on croie vraiment à cette promesse sans chiffre à l’appui.', 'I doubt people will really believe that promise without figures to back it up.'],
          ],
        },
      ),
      trap(
        b('Avoid loaded traps like « Tu ne sais donc pas que… ? »', 'Évitez les questions pièges agressives'),
        b(
          'Questions starting with *« Tu ne sais quand même pas… ? »* or *« Comment peux-tu croire… ? »* put people on trial. Ask **Sur quoi reposes-tu cette estimation ?** or **Comment expliques-tu l’écart avec… ?** so the other person saves face.',
          'Les attaques déguisées comme *« Comment peux-tu croire une chose pareille ? »* sonnent comme un interrogatoire. Préférez **Sur quoi bases-tu cette estimation ?** ou **Comment expliques-tu cet écart ?** pour laisser l’autre répondre dignement.',
        ),
      ),
      flash(
        b('Probing follow-up phrases', 'Relances et questions ciblées'),
        [
          ['Qu’est-ce qui te fait dire que…', b('What makes you think that…', 'demande la source d’une opinion')],
          ['s’appuyer sur', b('to rely on / base on', 'fonder son propos sur des faits')],
          ['à l’appui', b('in support / to back it up', 'preuves qui confirment')],
          ['un angle mort', b('a blind spot', 'aspect oublié dans l’analyse')],
          ['Comment expliques-tu l’écart ?', b('How do you explain the gap?', 'pointe une contradiction calmement')],
        ],
      ),
      conj(
        'croire',
        b('subjonctif présent', 'subjonctif présent'),
        [
          ['que je', 'croie'],
          ['que tu', 'croies'],
          ['qu’il / elle', 'croie'],
          ['que nous', 'croyions'],
          ['que vous', 'croyiez'],
          ['qu’ils / elles', 'croient'],
        ],
        {
          given: [0, 3],
          explain: b('Notice croyions/croyiez (with y + i) vs croie/croies/croient (with i).', 'Notez croyions/croyiez (avec y + i) face à croie/croies/croient.'),
        },
      ),
      mc(
        P.best,
        [
          'Qu’est-ce qui te fait penser que la fréquentation va doubler dès le premier mois ? Tu t’appuies sur une étude locale ?',
          'Comment peux-tu croire une bêtise pareille sur la fréquentation ?',
          'C’est mathématiquement impossible, tu ne connais rien au sujet.',
          'Oui, sûrement, passons vite au point suivant.',
        ],
        {
          fr: 'Un ami présente un plan financier avec des prévisions très optimistes :',
          explain: b('Asking for the basis calmly (« Qu’est-ce qui te fait penser… Tu t’appuies sur… ») tests the claim without insulting.', 'Demander les bases avec calme teste la solidité sans blesser.'),
        },
      ),
      gap(
        P.completeText,
        'Je ne ___ pas qu’ils ___ à ce scénario sans données à l’___. Sur quels chiffres t’___-tu exactement ?',
        [['pense'], ['croient'], ['appui'], ['appuies']],
        {
          choices: [
            ['pense', 'sais', 'dis'],
            ['croient', 'croivent', 'croyons'],
            ['appui', 'accord', 'aide'],
            ['appuies', 'appuye', 'appuient'],
          ],
          explain: b('Je ne pense pas que + subjunctive croient, données à l’appui, tu t’appuies sur.', 'Négation d’opinion + subjonctif croient, à l’appui, et tu t’appuies.'),
        },
      ),
      ord(
        P.order,
        'Qu’est-ce qui te fait dire que ce modèle tiendra ?',
        {
          tr: 'What makes you say this model will hold up?',
          extra: ['croit'],
          explain: b('Qu’est-ce qui te fait dire que… asks neutrally for reasoning.', 'Qu’est-ce qui te fait dire que… demande les raisons sans ton accusateur.'),
        },
      ),
      dlg(
        b('Testing a bold startup claim', 'Tester une promesse trop belle'),
        b('Théo questions Clara’s claim that a new delivery app will be profitable immediately.', 'Théo interroge avec tact l’affirmation de Clara selon laquelle la nouvelle appli sera rentable dès le départ.'),
        [['Clara', 'f'], ['Théo', 'm']],
        [
          [0, 'Avec ce tarif d’abonnement très bas, on va attirer dix mille utilisateurs et être rentables en trois mois !', 'With this super-low subscription price, we’ll draw ten thousand users and be profitable in three months!'],
          [1, {
            options: [
              'Sur le papier, la croissance fait envie. Qu’est-ce qui te fait dire que le coût de livraison ne va pas absorber la marge ?',
              'C’est absurde, tu ne sais même pas faire une addition !',
              'Génial, je suis cent pour cent convaincu sans rien vérifier.',
            ],
            explain: b('Validate the goal first, then probe the hidden assumption (« coût de livraison / marge »).', 'Saluer l’ambition puis interroger le point critique (coût / marge).'),
          }],
          [0, 'On compte sur le volume pour faire baisser les frais unitaires très vite.', 'We’re counting on volume to drive unit costs down fast.'],
          [1, {
            options: [
              'D’accord — mais je doute qu’on atteigne ce volume si vite sans budget pub. Vous avez testé l’hypothèse sur un quartier pilote ?',
              'De toute façon ça va faire faillite avant Noël.',
              'Si tu le dis, ça doit sûrement marcher.',
            ],
            explain: b('Using « je doute qu’on atteigne » + asking about a pilot test keeps scrutiny rigorous yet friendly.', '« Je doute qu’on atteigne » + question sur un test pilote reste exigeant et cordial.'),
          }],
        ],
      ),
    ],
    [
      b('Probe gently with Qu’est-ce qui te fait dire que… / Tu t’appuies sur quoi ?', 'Relancer avec mesure : Qu’est-ce qui te fait dire que… / Tu t’appuies sur quoi ?'),
      b('Trigger subjunctive after je doute que / je ne pense pas que (croie, croyions).', 'Utiliser le subjonctif après je doute que / je ne pense pas que.'),
      b('Surface blind spots politely using un angle mort or un test pilote.', 'Faire émerger les angles morts sans mettre l’autre au pied du mur.'),
    ],
    [
      ['un angle mort', b('a blind spot', 'point négligé dans une analyse')],
      ['à l’appui', b('in support (of a claim)', 'pour prouver un propos')],
      ['s’appuyer sur', b('to rely / base on', 'fonder son raisonnement sur')],
      ['un écart', b('a gap / discrepancy', 'différence entre deux données')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-scepticism-debate', 'cv-doute-objections'],
    b('Pressing politely past dodged answers', 'Insister avec courtoisie face à une esquive'),
    b('Notice when an answer drifts off-point and bring the conversation back to the real question calmly.', 'Repérer quand un interlocuteur botte en touche et recentrer la discussion sans perdre son calme.'),
    [
      b('Detect vague hedging and refocus gently (sans vouloir insister)', 'Repérer les esquives et recentrer avec tact'),
      b('Challenge oversimplifications without hostility', 'Nuancer les raccourcis sans agressivité'),
      b('Write a B2 tactful critical response to a weak claim', 'Rédiger une réponse critique nuancée de niveau B2'),
    ],
    13,
    [
      card(
        b('Bringing an evasive answer back on track', 'Recadrer une réponse qui botte en touche'),
        b(
          'Speakers sometimes dodge hard questions by changing the subject (**noyer le poisson**, **botter en touche**). Stay composed and mirror what they answered before redirecting: **Je comprends cet aspect, mais ma question portait plutôt sur…** · **Sans vouloir insister, tu n’as pas tout à fait répondu sur…** · **Tu ne crois pas que tu vas un peu vite en besogne ?**',
          'Il arrive qu’un interlocuteur évite une question gênante (**botter en touche**, **noyer le poisson**). Gardez le sourire et recentrez : **Je comprends cet aspect, mais ma question portait précisément sur…** · **Sans vouloir insister, on n’a pas encore éclairci le point sur…** · **N’as-tu pas l’impression qu’on va un peu vite en besogne ?**',
        ),
        {
          ex: [
            ['C’est intéressant sur la communication, mais sans vouloir insister, qu’en est-il du coût réel ?', 'That’s interesting on comms, yet without wanting to press too hard, what about the real cost?'],
            ['J’ai l’impression qu’on noie un peu le poisson : concrètement, qui paie la différence ?', 'I get the feeling we’re muddying the waters: concretely, who pays the difference?'],
          ],
        },
      ),
      culture(
        b('French critical spirit vs personal rudeness', 'L’esprit critique à la française'),
        b(
          'Questioning arguments sharply is part of French intellectual culture—from café debates to boardrooms. What separates sharp wit from rudeness is **respecting your partner’s intelligence**: question the premise (**la prémisse**) and evidence, never their character.',
          'Tester la solidité d’une thèse fait partie intégrante de la culture francophone, du café jusqu’aux réunions. La frontière avec l’impolitesse tient en un point : viser **la prémisse** et les faits, jamais la valeur de la personne.',
        ),
      ),
      mc(
        P.best,
        [
          'Je vois ce que tu veux dire sur l’intention, mais sans vouloir insister, on n’a toujours pas répondu à la question du financement.',
          'Arrête de noyer le poisson, tu essaies clairement de me mentir !',
          'Bon, tant pis si tu ne veux pas répondre, je me tais.',
          'Tu changes toujours de sujet dès que tu as tort.',
        ],
        {
          fr: 'Votre interlocuteur répond par de grands principes alors que vous demandiez un chiffre précis :',
          explain: b('« Je vois ce que tu veux dire… mais sans vouloir insister » validates briefly and smoothly pins down the missing answer.', '« Je vois ce que tu veux dire… mais sans vouloir insister » recentre fermement sans agressivité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['botter en touche', b('to dodge / sidestep a question', 'éviter de répondre directement')],
          ['noyer le poisson', b('to muddy the waters / stall', 'noyer sous des détails flous')],
          ['aller vite en besogne', b('to jump to conclusions', 'conclure trop hâtivement')],
          ['un raccourci', b('an oversimplification / shortcut', 'résumé abusif')],
          ['sans vouloir insister', b('without wanting to harp on it', 'précaution oratoire pour relancer')],
        ],
      ),
      sort(
        b('Sort into Polite refocusing or Confrontational accusation.', 'Classez : recentrage poli ou attaque frontale.'),
        [b('Polite refocusing', 'Recentrage poli'), b('Hostile accusation', 'Attaque frontale')],
        [
          ['Ma question portait plutôt sur les délais réels.', 0],
          ['Tu es en train de mentir devant tout le monde !', 1],
          ['Sans vouloir insister, qu’en est-il du suivi ?', 0],
          ['Tu esquives parce que ton plan est mauvais.', 1],
          ['Ne crains-tu pas qu’on fasse là un raccourci ?', 0],
          ['Réponds oui ou non tout de suite !', 1],
        ],
      ),
      gap(
        P.completeText,
        'J’entends bien ton argument général, mais sans vouloir ___, ma question portait ___ sur les délais. N’allons-nous pas un peu ___ en besogne sur ce point ?',
        [['insister'], ['plutôt'], ['vite']],
        {
          choices: [
            ['insister', 'crier', 'partir'],
            ['plutôt', 'jamais', 'presque'],
            ['vite', 'lentement', 'tard'],
          ],
          explain: b('sans vouloir insister, porter plutôt sur, aller vite en besogne.', 'Locutions : sans vouloir insister, porter plutôt sur, aller vite en besogne.'),
        },
      ),
      dlg(
        b('Pressing gently in a meeting', 'Relancer avec finesse en réunion'),
        b('Élodie questions Maxime, who brushes past staffing risks in a new timetable.', 'Élodie interroge Maxime qui minimise la question des effectifs dans un calendrier serré.'),
        [['Maxime', 'm'], ['Élodie', 'f']],
        [
          [0, 'L’important, c’est de garder l’élan collectif ! L’équipe est motivée, donc le calendrier suivra naturellement.', 'What matters is keeping team momentum! Everyone is motivated, so the schedule will naturally follow.'],
          [1, {
            options: [
              'La motivation compte, c’est vrai, mais sans vouloir insister, deux personnes partent en congé en août : comment absorbe-t-on la charge ?',
              'Arrête de botter en touche avec tes slogans sur la motivation !',
              'Tu as raison, la motivation règle tous les problèmes d’effectifs.',
            ],
            explain: b('Echoing the point (« La motivation compte ») then pinning a concrete fact forces clarity politely.', 'Reprendre l’argument avant de poser le fait concret oblige à répondre sans heurt.'),
          }],
          [0, 'On répartira entre les présents au fil de l’eau, comme l’an passé.', 'We’ll split it among whoever is around as we go, like last year.'],
          [1, {
            options: [
              'Justement, l’an passé, ça avait créé pas mal de retard en septembre : ne crains-tu pas qu’on aille un peu vite en besogne en supposant que ça tiendra ?',
              'Donc tu reconnais que tu n’as aucun plan sérieux !',
              'Parfait, faisons exactement pareil alors.',
            ],
            explain: b('Recalling past reality calmly (« l’an passé… ») + « ne crains-tu pas » exposes the shortcut diplomatically.', 'Rappeler le précédent réel + « ne crains-tu pas » révèle le raccourci avec tact.'),
          }],
        ],
      ),
      write(
        b('Write a tactful sceptical response', 'Rédiger une réponse critique avec tact'),
        b('Write a B2 reply (85–120 words) to a friend or colleague who posted an overly rosy claim (e.g., an effortless miracle method, a risky investment, or an unrealistic project timeline): acknowledge what sounds appealing on paper (« Sur le papier… »), voice measured doubt (« Je demande à voir / J’ai du mal à croire que… »), ask two probing follow-ups, and warn gently against jumping to conclusions.', 'Rédigez une réponse nuancée de niveau B2 (85–120 mots) à un ami ou collègue qui vante une promesse trop belle (méthode miracle, placement risqué ou calendrier irréaliste) : reconnaissez ce qui séduit en théorie (« Sur le papier… »), marquez votre réserve (« Je demande à voir / J’ai du mal à croire que… »), posez deux vraies questions et mettez en garde contre les raccourcis.'),
        85,
        120,
        [
          b('Acknowledge the appeal on paper before doubting', 'Reconnaître l’attrait théorique avant d’émettre une réserve'),
          b('Express doubt cleanly (with subjunctive if applicable)', 'Exprimer le doute avec nuance (subjonctif si pertinent)'),
          b('Ask concrete probing questions without hostility', 'Poser des questions ciblées sans agressivité'),
        ],
        'Sur le papier, cette promesse d’apprendre une langue en quinze jours semble vraiment séduisante ! Cela dit, permets-moi d’être un peu sceptique : dans les faits, j’ai du mal à croire qu’on acquière de vrais réflexes oraux si vite sans pratique régulière. Tu t’appuies sur quels retours concrets pour dire que ça fonctionne sur la durée ? Et qu’est-ce qui se passe une fois la formation terminée ? Sans vouloir casser ton enthousiasme, je crains qu’on n’aille un peu vite en besogne : je demande à voir avec du recul !',
        { phrases: ['Sur le papier…', 'dans les faits', 'j’ai du mal à croire que…', 'je demande à voir'] },
      ),
    ],
    [
      b('Refocus dodged questions calmly: Ma question portait plutôt sur… / Sans vouloir insister…', 'Recentrer sans tension : Ma question portait plutôt sur… / Sans vouloir insister…'),
      b('Name shortcuts softly: aller vite en besogne / faire un raccourci.', 'Pointer les raccourcis avec tact : aller vite en besogne / faire un raccourci.'),
      b('Challenge claims and premises, never personal integrity.', 'Interroger la prémisse et les faits, jamais la personne.'),
    ],
    [
      ['botter en touche', b('to dodge a question', 'esquiver une question directe')],
      ['noyer le poisson', b('to obscure the issue', 'brouiller la piste par du flou')],
      ['aller vite en besogne', b('to jump to conclusions', 'conclure trop vite')],
      ['sans vouloir insister', b('without pressing too hard', 'formule d’atténuation pour relancer')],
    ],
  ),
];

export default lessons;

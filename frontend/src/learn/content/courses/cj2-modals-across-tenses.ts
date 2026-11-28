import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Pouvoir, vouloir, devoir, and savoir power almost every real French conversation—from asking for favours to explaining what happened yesterday or softening a request. This A2 course drills their present, imparfait, passé composé, and conditional forms so you can switch tenses without hesitation.',
    'Pouvoir, vouloir, devoir et savoir animent presque toutes les conversations en français, qu’il s’agisse de demander un service, d’expliquer un imprévu ou d’adoucir une demande. Ce cours A2 entraîne leur présent, leur imparfait, leur passé composé et leur conditionnel pour passer d’un temps à l’autre avec naturel.',
  ),
  outcomes: [
    b('Conjugate pouvoir, vouloir, devoir, and savoir cleanly in the present and imparfait', 'Conjuguer pouvoir, vouloir, devoir et savoir sans hésiter au présent et à l’imparfait'),
    b('Use pu, voulu, dû, and su accurately and catch their meaning shifts in the passé composé', 'Maîtriser pu, voulu, dû et su et comprendre leurs nuances au passé composé'),
    b('Soften requests and give advice with voudrais, pourriez, and devrais', 'Adoucir vos demandes et donner des conseils avec voudrais, pourriez et devrais'),
    b('Distinguish savoir (facts, skills) from connaître (people, places) in context', 'Distinguer savoir et connaître en contexte'),
  ],
};

const C = 'cj2-modals-across-tenses';
const PRES = b('présent', 'présent');
const IMP = b('imparfait', 'imparfait');
const PC = b('passé composé', 'passé composé');
const COND = b('conditionnel présent', 'conditionnel présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['modals-present-and-imparfait', 'modaux-present-et-imparfait'],
    b('Present & imparfait of the four modals', 'Présent et imparfait des quatre modaux'),
    b('Master stem changes in the present and switch smoothly to the regular imparfait.', 'Maîtriser les changements de radical au présent et passer facilement à l’imparfait.'),
    [
      b('Conjugate pouvoir, vouloir, devoir, and savoir in the present tense', 'Conjuguer pouvoir, vouloir, devoir et savoir au présent'),
      b('Build the imparfait cleanly from the nous present stem', 'Former l’imparfait à partir du radical de nous au présent'),
      b('Avoid confusing je peux / je veux with il faut and connaître', 'Éviter les confusions entre pouvoir, devoir, il faut et savoir / connaître'),
    ],
    13,
    [
      card(
        b('Two key tenses for four essential verbs', 'Deux temps clés pour quatre verbes essentiels'),
        b(
          'In the **présent**, notice the singular **-x** on **je peux / je veux** (and **-s** on **je dois / je sais**), plus the **nous/vous** stems **pouv-, voul-, dev-, sav-**. In the **imparfait**, take that **nous** stem and add **-ais, -ais, -ait, -ions, -iez, -aient**—completely regular!',
          'Au **présent**, notez le **-x** singulier de **je peux / je veux** (et **-s** pour **je dois / je sais**), ainsi que les radicaux de **nous/vous** (**pouv-, voul-, dev-, sav-**). À l’**imparfait**, reprenez ce radical de **nous** avec **-ais, -ais, -ait, -ions, -iez, -aient** : c’est 100 % régulier !',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Présent (je / nous / ils)', 'Présent (je / nous / ils)'), b('Imparfait (je / nous)', 'Imparfait (je / nous)')],
            rows: [
              ['pouvoir', 'peux / pouvons / peuvent', 'pouvais / pouvions'],
              ['vouloir', 'veux / voulons / veulent', 'voulais / voulions'],
              ['devoir', 'dois / devons / doivent', 'devais / devions'],
              ['savoir', 'sais / savons / savent', 'savais / savions'],
            ],
          },
          ex: [
            ['Aujourd’hui je peux venir, mais hier je ne pouvais pas.', 'Today I can come, but yesterday I could not.'],
            ['Nous devons partir tôt, comme nous devions le faire lundi.', 'We have to leave early, just as we had to do on Monday.'],
          ],
        },
      ),
      trap(
        b('Savoir vs connaître—and je peux vs je sais', 'Savoir ou connaître, et pouvoir ou savoir'),
        b(
          'Use **savoir** for facts (**je sais où il habite**) and learned skills (**je sais nager**—not *je peux nager*!). Use **connaître** for people, places, and things (**je connais Lyon**, **je connais Paul**).',
          'Employez **savoir** pour un fait (**je sais où il habite**) ou un savoir-faire (**je sais nager**, jamais *je peux nager* !). Employez **connaître** pour une personne, un lieu ou une œuvre (**je connais Lyon**, **je connais Paul**).',
        ),
      ),
      flash(
        b('Modal phrases in present & imparfait', 'Expressions modales au présent et à l’imparfait'),
        [
          ['je peux t’aider', b('I can help you', 'je suis capable ou libre de t’aider')],
          ['nous voulions rester', b('we wanted to stay', 'nous avions envie de rester')],
          ['ils doivent travailler', b('they have to work', 'ils sont obligés de travailler')],
          ['je sais cuisiner', b('I know how to cook', 'j’ai appris à cuisiner')],
          ['tu devais appeler', b('you were supposed to call', 'tu avais l’obligation d’appeler')],
        ],
      ),
      conj(
        'pouvoir',
        PRES,
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the -x on peux and the stem change ouv → euv in ils peuvent.', 'Notez le -x de je/tu peux et le radical euv dans ils peuvent.'),
        },
      ),
      conj(
        'devoir',
        IMP,
        [
          ['je', 'devais'],
          ['tu', 'devais'],
          ['il / elle', 'devait'],
          ['nous', 'devions'],
          ['vous', 'deviez'],
          ['ils / elles', 'devaient'],
        ],
        {
          given: [0, 3],
          explain: b('Take nous devons → stem dev- + imparfait endings.', 'Prenez nous devons → radical dev- + terminaisons de l’imparfait.'),
        },
      ),
      mc(
        P.form,
        ['savent', 'sais', 'savons', 'connaissent'],
        {
          fr: 'Mes cousins ___ parler trois langues, mais ils préfèrent le français.',
          explain: b('Learned skills take savoir; with mes cousins (ils), the form is savent.', 'Les savoir-faire utilisent savoir ; avec mes cousins (ils), on écrit savent.'),
        },
      ),
      gap(
        P.complete,
        'Enfant, je ne ___ pas nager, alors je ___ rester au bord de la piscine pendant que mes sœurs jouaient.',
        [['savais'], ['devais']],
        {
          choices: [
            ['savais', 'pouvais', 'connaissais'],
            ['devais', 'voulais', 'savais'],
          ],
          explain: b('Knowing how to swim = savoir (savais); having to stay = devoir (devais).', 'Un savoir-faire prend savoir (savais) ; une obligation prend devoir (devais).'),
        },
      ),
      ord(
        P.order,
        'Nous voulions sortir, mais nous devons finir ce travail.',
        {
          tr: b('We wanted to go out, but we have to finish this work.', 'Nous voulions sortir, mais nous devons finir ce travail.'),
          extra: ['voulons'],
          explain: b('Imparfait for the past wish (voulions) + present for the current obligation (devons).', 'Imparfait pour l’envie passée (voulions) + présent pour l’obligation actuelle (devons).'),
        },
      ),
      dlg(
        b('Planning Saturday afternoon', 'Organiser le samedi après-midi'),
        b('Chloé and Karim compare what they can and want to do this weekend.', 'Chloé et Karim comparent ce qu’ils peuvent et veulent faire ce week-end.'),
        [['Chloé', 'f'], ['Karim', 'm']],
        [
          [0, 'Salut Karim ! Tu peux venir au marché avec moi demain matin ?', b('Hi Karim! Can you come to the market with me tomorrow morning?', 'Salut Karim ! Tu peux venir au marché avec moi demain matin ?')],
          [1, {
            options: [
              'Demain matin je dois aider mon frère, mais je peux à midi.',
              'Demain matin je sais aider mon frère, mais je veux à midi.',
              'Demain matin je devais aider mon frère demain.',
            ],
            explain: b('Present obligation takes je dois; availability takes je peux.', 'L’obligation présente prend je dois ; la disponibilité prend je peux.'),
          }],
          [0, 'Parfait ! L’année dernière, on ne pouvait jamais se voir le samedi.', b('Perfect! Last year we could never see each other on Saturdays.', 'Parfait ! L’année dernière, on ne pouvait jamais se voir le samedi.')],
          [1, {
            options: [
              'Oui, je travaillais tout le week-end et je devais réviser mes cours.',
              'Oui, je peux tout le week-end l’année dernière.',
              'Oui, je connais réviser mes cours le samedi.',
            ],
            explain: b('Ongoing past habit/obligation takes the imparfait: je devais.', 'Une obligation passée répétée demande l’imparfait : je devais.'),
          }],
        ],
      ),
    ],
    [
      b('Present singulars: je peux, je veux, je dois, je sais; plurals: pouvons, voulons, devons, savons.', 'Au présent : je peux, je veux, je dois, je sais ; pluriel : pouvons, voulons, devons, savons.'),
      b('Imparfait uses the nous stem + -ais/-ait/-ions/-iez/-aient (pouvais, voulais, devais, savais).', 'L’imparfait se forme sur le radical de nous (pouvais, voulais, devais, savais).'),
      b('Use savoir (not pouvoir) for learned skills like je sais nager.', 'Utilisez savoir (et non pouvoir) pour les savoir-faire : je sais nager.'),
    ],
    [
      ['pouvoir', b('to be able to / can', 'avoir la possibilité ou la permission')],
      ['vouloir', b('to want', 'avoir la volonté ou le désir')],
      ['devoir', b('to have to / must', 'avoir l’obligation ou la nécessité')],
      ['savoir', b('to know (facts / how to)', 'connaître un fait ou maîtriser une compétence')],
      ['connaître', b('to know (people / places)', 'avoir une familiarité avec quelqu’un ou un lieu')],
    ],
  ),

  lesson(
    C,
    2,
    ['modals-passe-compose-nuances', 'modaux-passe-compose-et-nuances'],
    b('Passé composé & past nuances', 'Passé composé et nuances du passé'),
    b('Form pu, voulu, dû, and su with avoir, and tell imparfait states from passé composé events.', 'Former pu, voulu, dû et su avec avoir, et distinguer état (imparfait) et résultat (passé composé).'),
    [
      b('Use the past participles pu, voulu, dû, and su with avoir', 'Employer les participes passés pu, voulu, dû et su avec avoir'),
      b('Know when dû keeps its circumflex accent and when it drops it', 'Savoir quand dû garde son accent circonflexe'),
      b('Contrast j’ai su / j’ai pu / j’ai dû with je savais / je pouvais / je devais', 'Distinguer j’ai su / j’ai pu / j’ai dû de je savais / je pouvais / je devais'),
    ],
    13,
    [
      card(
        b('Past participles & surprising meaning shifts', 'Participes passés et changements de sens'),
        b(
          'All four modals take **avoir** in the passé composé: **j’ai pu, j’ai voulu, j’ai dû, j’ai su**. Notice how the tense changes the exact meaning! **Imparfait** describes an ongoing state or intention; **passé composé** highlights a specific action, attempt, obligation carried out, or sudden discovery.',
          'Les quatre modaux prennent **avoir** au passé composé : **j’ai pu, j’ai voulu, j’ai dû, j’ai su**. Le temps change le sens ! L’**imparfait** décrit une situation ou une envie durable ; le **passé composé** marque un résultat concret, une tentative ou une découverte soudaine.',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Imparfait', 'Imparfait'), b('Passé composé', 'Passé composé')],
            rows: [
              ['pouvoir', b('je pouvais (was able in general)', 'je pouvais (capacité générale)'), b('j’ai pu (managed to do it)', 'j’ai pu (j’ai réussi à le faire)')],
              ['vouloir', b('je voulais (wanted / intended)', 'je voulais (intention)'), b('j’ai voulu (tried / insisted)', 'j’ai voulu (tentative décidée)')],
              ['devoir', b('je devais (was supposed to)', 'je devais (obligation prévue)'), b('j’ai dû (had to—and did!)', 'j’ai dû (obligation accomplie)')],
              ['savoir', b('je savais (already knew)', 'je savais (connaissance déjà acquise)'), b('j’ai su (found out / learned)', 'j’ai su (j’ai appris la nouvelle)')],
            ],
          },
          ex: [
            ['Je devais appeler Marc, mais j’ai dû partir en urgence.', 'I was supposed to call Marc, but I had to leave urgently.'],
            ['Quand j’ai su la vérité, j’ai tout de suite voulu réagir.', 'When I found out the truth, I immediately wanted to react.'],
          ],
        },
      ),
      tip(
        b('Why dû wears a hat', 'L’accent circonflexe sur dû'),
        b(
          'Only masculine singular **dû** carries a circumflex accent (to distinguish it from the article **du**). Before an infinitive, **dû** never agrees: **Elle a dû partir.** Only with a feminine/plural noun does it drop the hat: **la somme due**, **les sommes dues**.',
          'Seul le masculin singulier **dû** porte un accent circonflexe (pour le distinguer de l’article **du**). Devant un infinitif, il reste invariable : **Elle a dû partir.** Sans infinitif : **la somme due**, **les sommes dues**.',
        ),
      ),
      conj(
        'vouloir',
        PC,
        [
          ['j’', 'ai voulu'],
          ['tu', 'as voulu'],
          ['il / elle', 'a voulu'],
          ['nous', 'avons voulu'],
          ['vous', 'avez voulu'],
          ['ils / elles', 'ont voulu'],
        ],
        {
          given: [0],
          explain: b('Conjugate avoir in the present + past participle voulu.', 'Conjuguez avoir au présent + le participe passé voulu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['j’ai su la nouvelle', b('I found out the news', 'j’ai appris l’information à ce moment-là')],
          ['je savais déjà', b('I already knew', 'j’avais déjà cette information')],
          ['elle a pu entrer', b('she managed to get in', 'elle a réussi à entrer')],
          ['nous avons dû attendre', b('we had to wait', 'nous avons été obligés d’attendre')],
          ['je devais partir à midi', b('I was supposed to leave at noon', 'mon départ était prévu à midi')],
        ],
      ),
      sort(
        b('Sort by meaning: Ongoing state / intention (imparfait) or Specific result / discovery (passé composé).', 'Classez selon le sens : état ou intention (imparfait) ou fait ponctuel / découverte (passé composé).'),
        [b('Imparfait (state / plan)', 'Imparfait (état / intention)'), b('Passé composé (event / result)', 'Passé composé (fait / résultat)')],
        [
          ['Je savais déjà conduire à dix-huit ans.', 0],
          ['Hier, j’ai su qu’il déménageait.', 1],
          ['Nous devions dîner ensemble ce soir-là.', 0],
          ['Le train était annulé, alors j’ai dû prendre un taxi.', 1],
          ['Il voulait devenir médecin quand il était jeune.', 0],
          ['Elle a couru et elle a pu attraper le dernier bus.', 1],
        ],
      ),
      mc(
        P.best,
        [
          'ai dû',
          'devais',
          'ai du',
          'suis dû',
        ],
        {
          fr: 'Mon réveil n’a pas sonné ce matin : j’___ courir jusqu’à la gare !',
          explain: b('A specific obligation you actually had to perform takes j’ai dû (with circumflex).', 'Une contrainte ponctuelle réellement subie demande j’ai dû (avec accent circonflexe).'),
        },
      ),
      gap(
        P.complete,
        'Hier soir, nous ___ rentrer tôt parce que Paul ___ travailler ce matin, mais nous n’avons pas ___ trouver de taxi.',
        [['avons dû'], ['devait'], ['pu']],
        {
          choices: [
            ['avons dû', 'devions', 'avons du'],
            ['devait', 'a dû', 'pouvait'],
            ['pu', 'pouvoir', 'pus'],
          ],
          explain: b('Action completed yesterday (avons dû), scheduled obligation (devait), negative passé composé (n’avons pas pu).', 'Contrainte subie hier (avons dû), obligation prévue (devait), impossible de trouver un taxi (n’avons pas pu).'),
        },
      ),
      ord(
        P.order,
        'Je n’ai pas pu ouvrir la porte ce matin.',
        {
          tr: b('I could not open the door this morning.', 'Je n’ai pas pu ouvrir la porte ce matin.'),
          extra: ['pouvais'],
          explain: b('In a negative passé composé, ne and pas wrap the auxiliary ai before pu.', 'Au passé composé négatif, ne et pas encadrent l’auxiliaire ai avant pu.'),
        },
      ),
      dlg(
        b('Late to the Monday meeting', 'En retard à la réunion du lundi'),
        b('Nadia explains to her manager why she missed the start of the meeting.', 'Nadia explique à son responsable pourquoi elle est arrivée en retard.'),
        [['Nadia', 'f'], ['Marc', 'm']],
        [
          [0, 'Bonjour Marc, désolée pour le retard ! Mon bus est tombé en panne.', b('Hi Marc, sorry I’m late! My bus broke down.', 'Bonjour Marc, désolée pour le retard ! Mon bus est tombé en panne.')],
          [1, {
            options: [
              'Pas de souci. Tu as pu prévenir le client à temps ?',
              'Pas de souci. Tu as pouvoir prévenir le client à temps ?',
              'Pas de souci. Tu savais prévenir le client hier ?',
            ],
            explain: b('Asking whether someone managed to do something uses tu as pu.', 'Pour demander si quelqu’un a réussi à agir, on utilise tu as pu.'),
          }],
          [0, 'Oui, dès que j’ai su que le bus ne repartirait pas, je lui ai envoyé un message.', b('Yes, as soon as I found out the bus wouldn’t leave again, I sent him a message.', 'Oui, dès que j’ai su que le bus ne repartirait pas, je lui ai envoyé un message.')],
          [1, {
            options: [
              'Très bien ! Tu as dû marcher sous la pluie en plus ?',
              'Très bien ! Tu as du marcher sous la pluie en plus ?',
              'Très bien ! Tu voulais marcher sous la pluie hier ?',
            ],
            explain: b('Did you end up having to walk? = Tu as dû marcher (with circumflex on dû).', 'Pour exprimer une contrainte subie, on écrit Tu as dû (avec accent circonflexe).'),
          }],
        ],
      ),
    ],
    [
      b('Passé composé uses avoir + pu, voulu, dû, su.', 'Le passé composé se forme avec avoir + pu, voulu, dû, su.'),
      b('Write dû (with ^) before an infinitive, even with a feminine subject: Elle a dû partir.', 'Écrivez dû (avec ^) devant un infinitif, même au féminin : Elle a dû partir.'),
      b('j’ai su = I found out; j’ai pu = I managed to; j’ai dû = I had to.', 'j’ai su = j’ai appris ; j’ai pu = j’ai réussi à ; j’ai dû = j’ai été obligé de.'),
    ],
    [
      ['j’ai pu', b('I was able to / I managed to', 'j’ai réussi à faire quelque chose')],
      ['j’ai voulu', b('I tried to / wanted to', 'j’ai manifesté une volonté précise')],
      ['j’ai dû', b('I had to', 'j’ai été contraint de')],
      ['j’ai su', b('I found out / learned', 'j’ai appris quelque chose à un moment précis')],
      ['en urgence', b('urgently / in an emergency', 'de toute urgence')],
    ],
  ),

  lesson(
    C,
    3,
    ['modals-conditional-softening', 'modaux-conditionnel-et-politesse'],
    b('The conditional for polite requests & advice', 'Le conditionnel pour demander et conseiller'),
    b('Build pourrais, voudrais, devrais, and saurais to ask politely and advise naturally.', 'Former pourrais, voudrais, devrais et saurais pour demander poliment et conseiller avec tact.'),
    [
      b('Recognise the four irregular conditional stems: pourr-, voudr-, devr-, saur-', 'Maîtriser les quatre radicaux irréguliers : pourr-, voudr-, devr-, saur-'),
      b('Use je voudrais and pourriez-vous to replace blunt commands', 'Remplacer les demandes directes par je voudrais et pourriez-vous'),
      b('Give friendly or professional advice with tu devrais / vous devriez', 'Formuler des conseils avec tu devrais / vous devriez'),
    ],
    13,
    [
      card(
        b('Irregular stems + imparfait endings', 'Radicaux irréguliers + terminaisons de l’imparfait'),
        b(
          'To form the **conditionnel présent**, combine the irregular future stem with the **imparfait endings** (**-ais, -ais, -ait, -ions, -iez, -aient**). Note the double **-rr-** on **pourrais**, and notice how **je voudrais**, **pourriez-vous**, and **tu devrais** sound instantly warmer and more polite.',
          'Pour former le **conditionnel présent**, associez le radical du futur aux **terminaisons de l’imparfait** (**-ais, -ais, -ait, -ions, -iez, -aient**). Remarquez les deux **-rr-** de **pourrais** et l’effet immédiatement plus courtois de **je voudrais**, **pourriez-vous** et **tu devrais**.',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Stem', 'Radical'), b('Key conditional forms', 'Formes clés au conditionnel')],
            rows: [
              ['pouvoir', 'pourr-', 'je pourrais, vous pourriez'],
              ['vouloir', 'voudr-', 'je voudrais, nous voudrions'],
              ['devoir', 'devr-', 'tu devrais, on devrait'],
              ['savoir', 'saur-', 'tu saurais, ils sauraient'],
            ],
          },
          ex: [
            ['Excusez-moi, pourriez-vous parler un peu plus lentement ?', 'Excuse me, could you speak a little more slowly?'],
            ['Tu as l’air fatigué : tu devrais te reposer ce soir.', 'You look tired: you should rest tonight.'],
          ],
        },
      ),
      culture(
        b('Politeness in shops, cafés & emails', 'La politesse au café, en boutique et par e-mail'),
        b(
          'Saying *Je veux un café* or *Donnez-moi l’addition* sounds abrupt in France. Always start with **Bonjour**, then use **Je voudrais un café, s’il vous plaît** or **Pourrais-je avoir l’addition ?** In emails, **Pourriez-vous m’envoyer…** is standard courtesy.',
          'Dire *Je veux un café* ou *Donnez-moi l’addition* paraît brusque en France. Commencez toujours par **Bonjour**, puis dites **Je voudrais un café, s’il vous plaît** ou **Pourrais-je avoir l’addition ?** Dans un courriel, **Pourriez-vous m’envoyer…** est la norme.',
        ),
      ),
      flash(
        b('Polite conditional toolkit', 'Boîte à outils du conditionnel'),
        [
          ['Je voudrais réserver…', b('I would like to book…', 'formule polie pour demander une réservation')],
          ['Pourriez-vous m’aider ?', b('Could you help me?', 'demande d’aide courtoise')],
          ['Tu devrais essayer !', b('You should try!', 'conseil amical')],
          ['On devrait partir tôt.', b('We ought to leave early.', 'suggestion raisonnable')],
          ['Sauriez-vous où se trouve… ?', b('Would you happen to know where… is?', 'question très polie pour demander un renseignement')],
        ],
      ),
      conj(
        'pouvoir',
        COND,
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [0, 3],
          explain: b('Double r (pourr-) + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Deux r (pourr-) + terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).'),
        },
      ),
      mc(
        P.best,
        [
          'devrais',
          'dois',
          'devais',
          'as dû',
        ],
        {
          fr: 'Ton train part dans vingt minutes : tu ___ vraiment appeler un taxi maintenant.',
          explain: b('To give friendly advice gently, use the conditional tu devrais.', 'Pour conseiller gentiment quelqu’un, on emploie le conditionnel : tu devrais.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour madame, je ___ déplacer mon rendez-vous de mardi. ___ vous me proposer un autre créneau ?',
        [['voudrais'], ['Pourriez']],
        {
          choices: [
            ['voudrais', 'veux', 'voulais'],
            ['Pourriez', 'Pouvez', 'Pouvront'],
          ],
          explain: b('Polite wish: je voudrais; polite question with vous: Pourriez-vous.', 'Souhait poli : je voudrais ; question courtoise avec vous : Pourriez-vous.'),
        },
      ),
      ord(
        P.order,
        'Vous devriez vérifier les horaires avant de partir.',
        {
          tr: b('You should check the schedule before leaving.', 'Vous devriez vérifier les horaires avant de partir.'),
          extra: ['devez'],
          explain: b('Subject (Vous) + conditional (devriez) + infinitive (vérifier).', 'Sujet (Vous) + conditionnel (devriez) + infinitif (vérifier).'),
        },
      ),
      pairs(
        P.match,
        [
          ['je pourrais', b('I could', 'possibilité ou demande polie')],
          ['tu voudrais', b('you would like', 'souhait poli')],
          ['il devrait', b('he should / ought to', 'conseil ou probabilité')],
          ['nous saurions', b('we would know', 'savoir éventuel')],
          ['vous pourriez', b('you could', 'demande formelle ou conseil')],
        ],
      ),
      write(
        b('Write a polite message to a colleague', 'Écrivez un message poli à un collègue'),
        b('Write 25 to 50 words asking a colleague for a schedule change and giving one piece of advice. Use at least three conditional modal forms (for example je voudrais, pourriez-vous, vous devriez).', 'Écrivez 25 à 50 mots à un collègue pour demander un changement d’horaire et donner un conseil. Employez au moins trois modaux au conditionnel (par exemple je voudrais, pourriez-vous, vous devriez).'),
        25,
        50,
        [
          b('Express a polite wish with je voudrais or nous voudrions', 'Formuler un souhait poli avec je voudrais ou nous voudrions'),
          b('Ask a courteous question with pourriez-vous or pourrais-tu', 'Poser une question courtoise avec pourriez-vous ou pourrais-tu'),
          b('Include advice using devrais or devriez', 'Donner un conseil avec devrais ou devriez'),
        ],
        'Bonjour Thomas, je voudrais décaler notre réunion de jeudi à vendredi matin. Pourriez-vous m’envoyer vos disponibilités aujourd’hui ? À mon avis, nous devrions aussi inviter Claire pour préparer le dossier ensemble.',
        {
          phrases: ['je voudrais', 'pourriez-vous', 'nous devrions'],
        },
      ),
    ],
    [
      b('Conditional stems: pourr-, voudr-, devr-, saur- + -ais, -ais, -ait, -ions, -iez, -aient.', 'Radicaux du conditionnel : pourr-, voudr-, devr-, saur- + -ais, -ais, -ait, -ions, -iez, -aient.'),
      b('Polite requests: Je voudrais…, Pourriez-vous…, Sauriez-vous…', 'Demandes polies : Je voudrais…, Pourriez-vous…, Sauriez-vous…'),
      b('Friendly or professional advice: Tu devrais…, Vous devriez…, On devrait…', 'Conseils : Tu devrais…, Vous devriez…, On devrait…'),
    ],
    [
      ['je voudrais', b('I would like', 'formule polie pour exprimer un souhait')],
      ['pourriez-vous… ?', b('could you…?', 'manière courtoise de demander un service')],
      ['tu devrais', b('you should', 'conseil bienveillant')],
      ['sauriez-vous… ?', b('would you happen to know…?', 'façon très polie de demander une information')],
      ['un créneau', b('a time slot', 'une plage horaire disponible')],
    ],
  ),
];

export default lessons;

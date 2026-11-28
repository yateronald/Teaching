import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Être and aller power the phrases Francophones say dozens of times a day—from arriving on time and comforting a friend to running errands and agreeing on plans. Master fifteen essential A1 formulas with clear conjugation practice, real-life dialogues and zero English calques.',
    'Les verbes être et aller forment les expressions les plus utiles du quotidien : arriver à l’heure, rassurer un proche, passer chercher quelqu’un ou se mettre d’accord. Maîtrisez quinze formules A1 incontournables avec conjugaisons guidées et dialogues naturels.',
  ),
  outcomes: [
    b('Use être à l’heure, en avance, en retard, prêt and de retour naturally', 'Dire qu’on est à l’heure, en avance, en retard, prêt ou de retour avec aisance'),
    b('Reassure and coordinate using Ça va aller, aller chercher and aller voir', 'Rassurer et organiser sa journée avec Ça va aller, aller chercher et aller voir'),
    b('Express agreement, hurry and current actions with être d’accord, pressé and en train de', 'Exprimer son accord, son empressement et une action en cours avec être'),
    b('Write a short A1 message arranging a meetup and checking in', 'Écrire un court message A1 pour fixer un rendez-vous et rassurer un ami'),
  ],
};

const C = 'ex2-etre-aller-daily';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['etre-time-and-arrival', 'etre-heure-avance-retard'],
    b('Being on time, early, late & ready with être', 'Être à l’heure, en avance, en retard et prêt'),
    b('Talk about arrival times, readiness and coming back using five essential être phrases.', 'Indiquer son heure d’arrivée, dire qu’on est prêt ou de retour avec cinq formules avec être.'),
    [
      b('Conjugate être accurately in the present tense', 'Conjuguer être au présent sans hésitation'),
      b('Distinguish être à l’heure, en avance and en retard without preposition traps', 'Distinguer être à l’heure, en avance et en retard avec la bonne préposition'),
      b('Agree adjectives like prêt / prête according to gender and number', 'Accorder prêt / prête selon le genre et le nombre'),
    ],
    13,
    [
      card(
        b('Five daily time formulas with être', 'Cinq formules de temps avec être'),
        b(
          'To talk about schedules, French uses **être** + fixed prepositions: **être à l’heure** (on time), **être en avance** (early), **être en retard** (late), **être prêt / prête** (ready), and **être de retour** (back). Watch the prepositions: **à l’heure**, but **en avance** and **en retard**!',
          'Pour parler d’horaires, le français associe **être** à des prépositions fixes : **être à l’heure**, **être en avance**, **être en retard**, **être prêt / prête** et **être de retour**. Attention : on dit **à** l’heure, mais **en** avance et **en** retard !',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['être à l’heure', b('to be on time', 'arriver exactement à l’heure prévue')],
              ['être en avance', b('to be early', 'arriver avant l’heure prévue')],
              ['être en retard', b('to be late', 'arriver après l’heure prévue')],
              ['être prêt / prête', b('to be ready', 'avoir fini de se préparer')],
              ['être de retour', b('to be back', 'être revenu chez soi ou au bureau')],
            ],
          },
          ex: [
            ['Le train est à l’heure ce matin !', 'The train is on time this morning!'],
            ['Désolé, je suis en retard de dix minutes.', 'Sorry, I am ten minutes late.'],
            ['Tu es prête ? On part dans deux minutes !', 'Are you ready? We leave in two minutes!'],
          ],
        },
      ),
      tip(
        b('Agreement on prêt, but never on en retard / à l’heure', 'Accord de prêt, invariabilité des autres'),
        b(
          '**À l’heure**, **en avance**, **en retard** and **de retour** never change: say *Elles sont en retard* (no *-s*!). Only the adjective **prêt** agrees: *Il est prêt*, *Elle est prête*, *Nous sommes prêts*.',
          '**À l’heure**, **en avance**, **en retard** et **de retour** restent invariables : dites *Elles sont en retard* (jamais de *-s*). Seul l’adjectif **prêt** s’accorde : *Elle est prête*, *Ils sont prêts*.',
        ),
      ),
      conj(
        'être',
        b('présent', 'présent'),
        [
          ['je', 'suis'],
          ['tu', 'es'],
          ['il / elle', 'est'],
          ['nous', 'sommes'],
          ['vous', 'êtes'],
          ['ils / elles', 'sont'],
        ],
        {
          given: [0, 2],
          explain: b('Irregular present forms: je suis, tu es, il est, nous sommes, vous êtes, ils sont.', 'Présent irrégulier d’être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.'),
        },
      ),
      flash(
        b('Time & readiness with être', 'Temps et préparation avec être'),
        [
          ['être à l’heure', b('to be on time', 'arriver au moment prévu')],
          ['être en avance', b('to be early', 'arriver avant l’heure')],
          ['être en retard', b('to be late', 'arriver après l’heure')],
          ['être prêt / prête', b('to be ready', 'être préparé pour partir')],
          ['être de retour', b('to be back', 'être revenu')],
        ],
      ),
      mc(
        P.best,
        [
          'à l’heure',
          'en heure',
          'sur l’heure',
          'dans l’heure',
        ],
        {
          fr: 'Le cours commence à 9 h et Paul arrive à 9 h pile : il est ___.',
          explain: b('On time is always être à l’heure (never en heure or sur l’heure).', 'Pour dire qu’on arrive au bon moment, on dit toujours être à l’heure.'),
        },
      ),
      sort(
        b('Sort each sentence into Early / On time or Late.', 'Classez chaque phrase : à l’heure / en avance ou en retard.'),
        [b('Early / On time', 'À l’heure / en avance'), b('Late', 'En retard')],
        [
          ['Le rendez-vous est à 14 h et il est 13 h 50 : nous sommes en avance.', 0],
          ['Le métro est bloqué, je suis en retard de quinze minutes.', 1],
          ['Bravo, vous êtes exactement à l’heure !', 0],
          ['Désolée, les enfants sont encore en retard ce matin.', 1],
        ],
      ),
      gap(
        P.complete,
        'Claire arrive dix minutes avant le film : elle est ___. Moi, j’arrive à l’heure : je suis ___ pour entrer !',
        [['en avance'], ['prêt']],
        {
          choices: [
            ['en avance', 'en retard', 'de retour'],
            ['prêt', 'tard', 'loin'],
          ],
          explain: b('Arriving 10 minutes before = en avance; ready to go in = prêt.', 'Arriver avant = en avance ; préparé pour entrer = prêt.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je suis à l’heure.', b('I am on time.', 'J’arrive au bon moment.')],
          ['Nous sommes en avance.', b('We are early.', 'Nous arrivons avant l’heure.')],
          ['Tu es en retard.', b('You are late.', 'Tu arrives après l’heure.')],
          ['Elle est prête.', b('She is ready.', 'Elle a fini de se préparer.')],
          ['Ils sont de retour.', b('They are back.', 'Ils sont revenus.')],
        ],
      ),
    ],
    [
      b('Say à l’heure (on time), en avance (early), en retard (late), and de retour (back).', 'Dites à l’heure, en avance, en retard et de retour sans changer les prépositions.'),
      b('Agree prêt / prête / prêts / prêtes, while keeping en retard invariable.', 'Accordez prêt / prête / prêts, mais gardez en retard et à l’heure invariables.'),
      b('Never translate “I am late” with avoir; always use être (je suis en retard).', 'Utilisez toujours être pour le retard : je suis en retard.'),
    ],
    [
      ['être à l’heure', b('to be on time', 'arriver à l’heure dite')],
      ['être en avance', b('to be early', 'arriver avant l’heure')],
      ['être en retard', b('to be late', 'arriver après l’heure')],
      ['être prêt / prête', b('to be ready', 'avoir fini ses préparatifs')],
      ['être de retour', b('to be back', 'être revenu')],
    ],
  ),

  lesson(
    C,
    2,
    ['aller-daily-actions', 'aller-actions-du-quotidien'],
    b('Reassuring, fetching & suiting with aller', 'Rassurer, aller chercher et aller bien avec aller'),
    b('Use Ça va aller, aller chercher, aller voir and aller bien à someone in daily conversations.', 'Employer Ça va aller, aller chercher, aller voir et aller bien dans la vie de tous les jours.'),
    [
      b('Conjugate aller accurately in the present tense', 'Conjuguer aller au présent sans erreur'),
      b('Distinguish aller chercher (fetch/pick up) from aller voir (visit/check)', 'Distinguer aller chercher (récupérer) et aller voir (rendre visite / regarder)'),
      b('Reassure someone warmly with Ça va aller and compliment with Ça te va bien', 'Rassurer avec Ça va aller et complimenter avec Ça te va bien'),
    ],
    13,
    [
      card(
        b('Essential everyday phrases with aller', 'Formules du quotidien avec aller'),
        b(
          '**Aller** means more than *to go*: **Comment ça va ? / Ça va bien** (How are things? / Fine), **Ça va aller** (It’s going to be okay!), **aller chercher** (to go pick up / fetch someone or something), **aller voir** (to go see a friend, doctor or movie), and **aller bien à quelqu’un** (to suit / look good on someone).',
          '**Aller** s’emploie dans de nombreuses phrases très utiles : **Ça va bien**, **Ça va aller** (tout va bien se passer !), **aller chercher** (récupérer quelqu’un ou quelque chose), **aller voir** (rendre visite ou regarder) et **aller bien à quelqu’un** (convenir, plaire sur quelqu’un).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['Ça va aller.', b('It’s going to be okay.', 'Ne t’inquiète pas, ça va s’arranger.')],
              ['aller chercher', b('to go pick up / fetch', 'partir récupérer quelqu’un ou un objet')],
              ['aller voir', b('to go visit / check out', 'rendre visite ou regarder')],
              ['Ça te va bien !', b('That looks great on you!', 'Ce vêtement ou cette couleur te plaît / te convient !')],
              ['Comment ça va ?', b('How is it going?', 'Comment vas-tu ?')],
            ],
          },
          ex: [
            ['Ne stresse pas pour ton examen, ça va aller !', 'Do not stress about your exam, it is going to be fine!'],
            ['Je vais chercher les croissants à la boulangerie.', 'I am going to pick up croissants at the bakery.'],
            ['Cette veste bleue te va vraiment bien !', 'That blue jacket really suits you!'],
          ],
        },
      ),
      trap(
        b('Aller chercher takes NO preposition!', 'Pas de préposition après aller chercher !'),
        b(
          'In French, **aller chercher** already includes the idea of *for*: say **Je vais chercher mon fils à l’école** or **Tu vas chercher du pain ?**, never *aller chercher pour*! Likewise, **aller voir** takes a direct object: **Je vais voir ma grand-mère**.',
          'En français, **aller chercher** se construit directement sans *pour* : dites **Je vais chercher mon fils à l’école** ou **Je vais chercher du pain**, jamais *chercher pour*. De même : **Je vais voir mes parents**.',
        ),
      ),
      conj(
        'aller',
        b('présent', 'présent'),
        [
          ['je', 'vais'],
          ['tu', 'vas'],
          ['il / elle', 'va'],
          ['nous', 'allons'],
          ['vous', 'allez'],
          ['ils / elles', 'vont'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular present forms: je vais, tu vas, il va, nous allons, vous allez, ils vont.', 'Présent irrégulier d’aller : je vais, tu vas, il va, nous allons, vous allez, ils vont.'),
        },
      ),
      flash(
        b('Everyday aller expressions', 'Expressions avec aller'),
        [
          ['Ça va aller.', b('It will be alright.', 'Tout va bien se passer.')],
          ['aller chercher', b('to pick up / fetch', 'récupérer quelqu’un ou quelque chose')],
          ['aller voir', b('to go see / visit', 'rendre visite à quelqu’un ou voir un film')],
          ['aller bien à', b('to suit / look good on', 'convenir à quelqu’un (vêtement, couleur)')],
          ['Comment ça va ?', b('How are things going?', 'Formule pour prendre des nouvelles')],
        ],
      ),
      mc(
        P.best,
        [
          'Je vais chercher Léa à la gare à 18 heures.',
          'Je vais chercher pour Léa à la gare à 18 heures.',
          'Je suis chercher Léa à la gare à 18 heures.',
          'Je fais chercher Léa à la gare à 18 heures.',
        ],
        {
          fr: 'Comment dites-vous « I am going to pick up Léa at the train station at 6 p.m. » ?',
          explain: b('Use aller chercher + person directly, with no extra preposition.', 'On dit aller chercher quelqu’un directement, sans préposition.'),
        },
      ),
      gap(
        P.complete,
        'Ne t’inquiète pas, ça ___ aller ! Après le travail, nous ___ chercher un gâteau et nous allons ___ nos amis.',
        [['va'], ['allons'], ['voir']],
        {
          choices: [
            ['va', 'est', 'fait'],
            ['allons', 'sommes', 'avons'],
            ['voir', 'chercher', 'être'],
          ],
          explain: b('Ça va aller = it’ll be fine; nous allons chercher = we go pick up; nous allons voir = we go visit.', 'Ça va aller (3e personne), nous allons chercher un gâteau et nous allons voir nos amis.'),
        },
      ),
      ord(
        P.order,
        'Ce pull vert te va vraiment très bien !',
        {
          tr: b('This green sweater really suits you very well!', 'Ce pull vert te va vraiment très bien !'),
          extra: ['est'],
          explain: b('Clothing + te/vous + va bien = suits you well.', 'Vêtement + te/vous + va bien exprime qu’un vêtement convient parfaitement.'),
        },
      ),
      dlg(
        b('Before a first French job interview', 'Avant un entretien en français'),
        b('Nora is nervous before her morning meeting; her roommate Sam reassures her.', 'Nora est stressée avant son rendez-vous ; Sam la rassure.'),
        [['Nora', 'f'], ['Sam (vous)', 'm']],
        [
          [0, 'J’ai peur pour mon entretien dans une heure… En plus, je ne sais pas quoi mettre !', 'I am nervous about my interview in an hour… Plus, I do not know what to wear!'],
          [1, {
            options: [
              'Respire, ça va aller ! Cette chemise bleue te va très bien.',
              'Tu as raison, ça va être terrible et tu es en retard.',
              'Je suis d’accord, ta chemise cherche le métro.',
            ],
            explain: b('Ça va aller reassures calmly, and te va très bien compliments her outfit.', '« Ça va aller » rassure et « te va très bien » complimente la tenue.'),
          }],
          [0, 'Merci Sam ! Et ce soir après le travail, on fête ça ?', 'Thanks Sam! And tonight after work, shall we celebrate?'],
          [1, {
            options: [
              'Oui ! À 18 h, je vais chercher des pâtisseries et on va voir un bon film.',
              'Oui, je vais pour chercher des pâtisseries.',
              'Non, je suis chercher la boulangerie.',
            ],
            explain: b('Aller chercher des pâtisseries + aller voir un film naturally combines both A1 idioms.', 'Aller chercher des pâtisseries et aller voir un film utilisent les deux formules du jour.'),
          }],
        ],
      ),
    ],
    [
      b('Use Ça va aller to comfort or encourage someone.', 'Employez Ça va aller pour rassurer quelqu’un.'),
      b('Aller chercher = pick up/fetch; aller voir = visit/see—always with no extra preposition.', 'Aller chercher et aller voir se construisent directement sans « pour ».'),
      b('Ce manteau te/vous va bien = That coat looks great on you.', 'Pour complimenter une tenue : Ce vêtement te/vous va bien !'),
    ],
    [
      ['Ça va aller', b('It will be okay', 'Tout va s’arranger')],
      ['aller chercher', b('to go fetch / pick up', 'partir récupérer')],
      ['aller voir', b('to go visit / watch', 'rendre visite ou regarder')],
      ['aller bien à', b('to suit / fit well', 'convenir à quelqu’un')],
    ],
  ),

  lesson(
    C,
    3,
    ['etre-states-and-daily-plans', 'etre-etats-et-projets'],
    b('Agreeing, rushing & making plans with être & aller', 'Accord, urgence et projets avec être et aller'),
    b('Say you agree, are in a hurry, are busy right now and kick off plans with On y va !', 'Dire qu’on est d’accord, pressé, occupé en ce moment et lancer le départ avec On y va !'),
    [
      b('Use être d’accord, être pressé / pressée and être en train de + infinitive', 'Employer être d’accord, être pressé / pressée et être en train de + infinitif'),
      b('Suggest leaving enthusiastically with On y va ! and Allons-y !', 'Donner le signal du départ avec On y va ! ou Allons-y !'),
      b('Write a short A1 message arranging an evening meetup', 'Écrire un court message A1 pour organiser une sortie'),
    ],
    13,
    [
      card(
        b('Daily interaction formulas with être and aller', 'Formules pratiques pour agir ensemble'),
        b(
          'Finish your core toolkit with five high-frequency phrases: **être d’accord (avec)** (to agree), **être pressé / pressée** (to be in a hurry), **être en train de + infinitive** (to be in the middle of doing), **On y va !** (Let’s go! — informal/everyday), and **Allons-y !** (Let’s go! — polite/collective).',
          'Complétez votre boîte à outils avec cinq expressions très fréquentes : **être d’accord (avec)**, **être pressé / pressée**, **être en train de + infinitif** (action en cours), **On y va !** (familier/courant) et **Allons-y !** (poli/collectif).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['être d’accord (avec)', b('to agree (with)', 'partager le même avis')],
              ['être pressé / pressée', b('to be in a hurry', 'avoir peu de temps devant soi')],
              ['être en train de + inf.', b('to be right in the middle of', 'faire une action en ce moment même')],
              ['On y va !', b('Let’s go! (casual)', 'Partons maintenant ! (courant)')],
              ['Allons-y !', b('Let’s go! (polite / plural)', 'Partons ! (poli / collectif)')],
            ],
          },
          ex: [
            ['Tu es d’accord pour dîner à vingt heures ?', 'Do you agree to have dinner at 8 p.m.?'],
            ['Désolé, je suis un peu pressé aujourd’hui.', 'Sorry, I am a bit in a hurry today.'],
            ['Tout le monde est prêt ? Alors on y va !', 'Is everyone ready? Then let’s go!'],
          ],
        },
      ),
      culture(
        b('« Ça va ? » as a quick greeting', '« Ça va ? » : salutation rapide plutôt que bilan médical'),
        b(
          'In France, **« Salut, ça va ? » — « Ça va, et toi ? »** is an automatic greeting ritual, just like *How are you?*—you do not need a long answer unless talking with close friends. And watch out for **être en train de**: **train** here has nothing to do with a *train* at the station; it simply means *in the middle of doing*!',
          'En France, **« Salut, ça va ? » — « Ça va, et toi ? »** sert surtout à dire bonjour. Et attention : dans **être en train de travailler**, le mot **train** n’a aucun rapport avec la gare — cela signifie simplement *en ce moment même* !',
        ),
      ),
      mc(
        P.best,
        [
          'Je suis d’accord avec toi, prenons le bus !',
          'J’ai d’accord avec toi, prenons le bus !',
          'Je fais d’accord avec toi, prenons le bus !',
          'Je vais d’accord avec toi, prenons le bus !',
        ],
        {
          fr: 'Comment dire « I agree with you » en français ?',
          explain: b('To agree is always être d’accord (never avoir d’accord!).', 'Pour exprimer son accord, on emploie toujours être d’accord (jamais avoir d’accord).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je suis d’accord.', b('I agree.', 'C’est aussi mon avis.')],
          ['Elle est pressée.', b('She is in a hurry.', 'Elle n’a pas beaucoup de temps.')],
          ['Je suis en train de cuisiner.', b('I am cooking right now.', 'Je prépare le repas en ce moment.')],
          ['On y va !', b('Let’s go! (friends)', 'Partons maintenant !')],
          ['Ça va aller !', b('It will be okay!', 'Tout va bien se passer !')],
        ],
      ),
      gap(
        P.complete,
        'Je suis ___ de préparer mon sac, mais je ne suis pas ___ : on prend le café avant de partir ? Oui, je suis ___ !',
        [['en train'], ['pressée'], ['d’accord']],
        {
          choices: [
            ['en train', 'en avance', 'en retard'],
            ['pressée', 'cherchée', 'arrivée'],
            ['d’accord', 'retour', 'temps'],
          ],
          explain: b('En train de = in the middle of; pressée = in a hurry; d’accord = agree.', 'Être en train de préparer, ne pas être pressée, et être d’accord pour un café.'),
        },
      ),
      ord(
        P.order,
        'Tu es prêt ? Alors on y va tout de suite !',
        {
          tr: b('Are you ready? Then let’s go right away!', 'Tu es prêt ? Alors on y va tout de suite !'),
          extra: ['avoir'],
          explain: b('Question + Alors on y va ! naturally prompts leaving together.', '« Tu es prêt ? Alors on y va ! » lance naturellement le départ.'),
        },
      ),
      dlg(
        b('Heading out to a friend’s dinner', 'Partir dîner chez des amis'),
        b('Léo calls Maya from downstairs because he is running tight on time.', 'Léo appelle Maya d’en bas car l’heure tourne.'),
        [['Léo', 'm'], ['Maya (vous)', 'f']],
        [
          [0, 'Salut Maya ! Tu es prête ? Je suis déjà en bas et je suis un peu pressé.', 'Hi Maya! Are you ready? I am already downstairs and a bit in a hurry.'],
          [1, {
            options: [
              'J’arrive ! Je suis en train de mettre mon manteau. Tu peux m’attendre deux minutes ?',
              'J’ai d’accord de mon manteau !',
              'Oui, je vais chercher à l’heure.',
            ],
            explain: b('Être en train de mettre mon manteau explains what you are doing right this second.', 'Être en train de mettre mon manteau indique une action en cours.'),
          }],
          [0, 'Pas de souci, nous sommes encore en avance ! Je vais chercher des fleurs à côté ?', 'No worries, we are still early! Should I grab flowers next door?'],
          [1, {
            options: [
              'Bonne idée, je suis d’accord ! On se retrouve devant la porte et on y va !',
              'Non, ça va aller en retard.',
              'Oui, les fleurs sont de retour.',
            ],
            explain: b('Je suis d’accord + on y va confirms the plan cheerfully.', '« Je suis d’accord » et « on y va » valident le plan avec entrain.'),
          }],
        ],
      ),
      write(
        b('Write an A1 text message to a friend', 'Écrire un court message A1 à un ami'),
        b('Write a friendly message (25–45 words) to your friend Thomas using at least three expressions from this course: say whether you are on time or slightly late, explain what you are doing right now (être en train de) or going to pick up (aller chercher), and add a reassuring or enthusiastic line (Ça va aller or On y va !).', 'Écrivez un petit message (25–45 mots) à votre ami Thomas avec au moins trois expressions du cours : dites si vous êtes à l’heure ou en avance/retard, précisez ce que vous faites maintenant ou allez chercher, et terminez par une formule positive.'),
        25,
        45,
        [
          b('Mention timing with être à l’heure / en avance / en retard', 'Indiquer l’heure avec être à l’heure, en avance ou en retard'),
          b('Use être en train de or aller chercher', 'Employer être en train de ou aller chercher'),
          b('Include Ça va aller, être d’accord or On y va !', 'Ajouter Ça va aller, être d’accord ou On y va !'),
        ],
        'Salut Thomas ! Ne t’inquiète pas, je suis à l’heure aujourd’hui. Je suis en train de sortir du métro et je vais chercher du pain à la boulangerie. Tu es prêt ? On y va !',
      ),
    ],
    [
      b('Always use être (never avoir) in je suis d’accord and je suis pressé(e).', 'Employez toujours être (jamais avoir) pour être d’accord et être pressé(e).'),
      b('Être en train de + infinitive describes an action happening right now.', 'Être en train de + infinitif décrit une action en cours maintenant.'),
      b('Use On y va ! (friends) or Allons-y ! (polite/group) when it is time to leave.', 'Dites On y va ! (familier) ou Allons-y ! (poli) au moment de partir.'),
    ],
    [
      ['être d’accord', b('to agree', 'avoir le même avis')],
      ['être pressé / pressée', b('to be in a hurry', 'devoir faire vite')],
      ['être en train de', b('to be right in the middle of', 'être occupé à faire')],
      ['On y va !', b('Let’s go!', 'Partons !')],
    ],
  ),
];

export default lessons;

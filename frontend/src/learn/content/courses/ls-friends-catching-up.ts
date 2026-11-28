import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Casual French conversations between friends rarely move in neat textbook sentences. Voices speed up, pack in filler words like du coup and en fait, change weekend stories halfway through, and tease with playful exaggeration. Train your ear to catch what really happened and join right in.',
    'Les conversations spontanées entre amis ne ressemblent guère aux dialogues scolaires. On parle vite, on glisse des tics comme du coup ou en fait, on change d’histoire en route et on plaisante à demi-mot. Apprenez à suivre le fil réel et à réagir avec naturel.',
  ),
  outcomes: [
    b('Listen past everyday fillers such as du coup, en fait, bon bah, and tu vois', 'Écouter au-delà des mots-outils du quotidien comme du coup, en fait et tu vois'),
    b('Follow weekend recaps where plans change mid-story (on devait…, finalement…)', 'Suivre les récits de week-end avec imprévus (on devait…, finalement…)'),
    b('Catch playful teasing, reactions (sans blague ?, j’avoue), and exaggeration', 'Repérer taquineries, exagérations et réactions spontanées entre amis'),
    b('Confirm or adjust loose weekend plans casually with ça te dit and on se tient au courant', 'Proposer ou ajuster une sortie simplement avec ça te dit et on se tient au courant'),
  ],
};

const CAFE_FILLERS: Doc = {
  look: 'sms',
  title: b('Spoken transcript – Catching up on a terrace', 'Transcription – En terrasse entre amies'),
  text: 'Inès : Salut ! Alors, ton premier cours de poterie hier soir ?\nCamille : Euh, bah en fait, la prof était malade, du coup le cours a été déplacé à jeudi.\nInès : Oh mince ! Pas de chance !\nCamille : Oui, bon bah j’ai pris un thé avec Léa à la place, tu vois, c’était bien sympa quand même !',
};

const WEEKEND_STORY: Doc = {
  look: 'sms',
  title: b('Spoken transcript – Monday morning coffee', 'Transcription – Pause café du lundi'),
  text: 'Marc : Alors, ce week-end à la mer ?\nSam : Laisse tomber ! On devait camper près de la plage, sauf qu’il a plu des cordes toute la nuit de samedi. Du coup, dimanche matin, on a tout plié sous la pluie et on a fini dans une crêperie !\nMarc : Haha, quelle galère ! Mais les crêpes étaient bonnes au moins ?\nSam : Ah oui, ça c’était top !',
};

const FRIDAY_PLANS: Doc = {
  look: 'sms',
  title: b('Spoken transcript – Making weekend plans', 'Transcription – Organiser une sortie'),
  text: 'Julie : Dis, ça te dit d’aller au ciné vendredi soir ?\nLéo : Vendredi, je finis tard… J’avoue que je vais être crevé. Et samedi plutôt ?\nJulie : Samedi, carrément ! On tente le nouveau film à dix-neuf heures ?\nLéo : Top ! Je regarde les places ce soir et on se tient au courant demain !',
};

const C = 'ls-friends-catching-up';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['friends-catching-up-fillers-hesitations', 'discussions-amis-tics-de-langage'],
    b('Fillers, hesitations & getting the point', 'Tics de langage, hésitations et sens réel'),
    b('Hear past everyday French fillers like du coup, en fait, and bon bah to catch the core message.', 'Repérer l’information principale sous les mots de liaison familiers comme du coup, en fait et bon bah.'),
    [
      b('Understand natural spoken fillers: du coup, en fait, bon bah, tu vois, genre', 'Comprendre les mots d’appui courants : du coup, en fait, bon bah, tu vois, genre'),
      b('Spot how en fait introduces a correction or real reason', 'Repérer comment en fait annonce une précision ou un changement'),
      b('Separate filler noise from core actions in rapid friendly speech', 'Distinguer les mots de remplissage de l’action principale'),
    ],
    13,
    [
      card(
        b('Why spoken French sounds full of extra words', 'Pourquoi l’oral familier ajoute autant de petits mots'),
        b(
          'Friends glue sentences together with short fillers while thinking: **du coup** (so / as a result), **en fait** (actually / to be honest), **bon bah** (well then), **tu vois** (you know / see?), and **genre** (like / sort of). Don’t pause to translate every filler—listen straight through to the verb and the real outcome!',
          'Entre amis, on relie ses phrases en réfléchissant avec **du coup** (alors / par conséquent), **en fait** (en réalité), **bon bah** (eh bien), **tu vois** et **genre** (un peu comme). Ne bloquez pas sur ces petits mots : visez directement le verbe et le résultat !',
        ),
        {
          ex: [
            ['Le bus n’est pas passé, du coup j’ai marché jusqu’à chez toi.', 'The bus didn’t come, so I ended up walking to your place.'],
            ['Je pensais rester, mais en fait je pars tôt demain.', 'I thought I’d stay, though actually I’m leaving early tomorrow.'],
          ],
        },
      ),
      flash(
        b('Friendly spoken fillers', 'Mots d’appui de l’oral'),
        [
          ['du coup', b('so / as a result (very common)', 'alors, par conséquent (très fréquent)')],
          ['en fait', b('actually / in reality', 'en réalité, pour tout dire')],
          ['bon bah', b('well then / alright then', 'eh bien, ma foi')],
          ['tu vois', b('you know / you see', 'appel amical à l’écoute')],
          ['genre', b('like / sort of (casual)', 'comme, par exemple (familier)')],
        ],
      ),
      doc(
        CAFE_FILLERS,
        b('Why didn’t Camille go to pottery class, and what did she do instead?', 'Pourquoi Camille n’a-t-elle pas fait de poterie, et qu’a-t-elle fait à la place ?'),
        [
          b('The teacher was sick, so class moved to Thursday and Camille had tea with Léa.', 'La prof était malade, le cours est passé à jeudi et Camille a bu un thé avec Léa.'),
          b('Camille arrived late and the studio was already closed.', 'Camille est arrivée en retard et l’atelier avait déjà fermé.'),
          b('She didn’t like pottery, so she left halfway through.', 'Elle n’a pas aimé le cours et elle est partie à la pause.'),
          b('Léa replaced the teacher and taught Thursday’s session.', 'Léa a remplacé la professeure dès mardi soir.'),
        ],
        {
          explain: b('Past « Euh, bah en fait… du coup… bon bah… », the key facts are: sick teacher -> moved to Thursday -> tea with Léa.', 'Sous les hésitations, les faits clés sont clairs : prof malade, cours déplacé à jeudi, thé avec Léa.'),
        },
      ),
      mc(
        P.best,
        [
          'Annoncer ce qui s’est vraiment passé contrairement à l’idée de départ',
          'Demander l’heure exacte du prochain train',
          'Dire qu’on est très en colère contre son ami',
          'Terminer une conversation au téléphone',
        ],
        {
          fr: 'Dans la phrase « Je voulais prendre le train, mais en fait j’ai pris la voiture », à quoi sert « en fait » ?',
          explain: b('en fait clarifies or corrects the initial expectation with what actually happened.', '« En fait » rectifie le projet initial pour donner la réalité.'),
        },
      ),
      sort(
        b('Sort each phrase: Spoken filler / glue or Concrete fact / action?', 'Classez : tic d’oral ou fait concret ?'),
        [b('Spoken filler / glue', 'Tic d’oral / liaison'), b('Concrete fact / action', 'Fait concret')],
        [
          ['Euh, bon bah…', 0],
          ['Le cours passe à jeudi', 1],
          ['Tu vois ce que je veux dire', 0],
          ['On a pris un thé en terrasse', 1],
          ['Du coup, genre…', 0],
          ['Le métro était en panne', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['du coup', b('so / consequently', 'alors, par suite')],
          ['en fait', b('actually / as it turns out', 'en réalité')],
          ['à la place', b('instead', 'en remplacement')],
          ['quand même', b('all the same / still', 'malgré tout')],
          ['bon bah', b('well anyway / oh well', 'eh bien, tant pis')],
        ],
      ),
      gap(
        P.complete,
        'Le train avait trente minutes de retard, ___ j’ai pris le métro ; ___, je suis arrivé à l’heure !',
        [['du coup'], ['en fait']],
        {
          choices: [
            ['du coup', 'demain', 'bonjour'],
            ['en fait', 'merci', 'toujours'],
          ],
          explain: b('du coup connects cause to result; en fait introduces the surprising real outcome.', '« Du coup » exprime la conséquence et « en fait » révèle le résultat réel.'),
        },
      ),
      ord(
        P.order,
        'En fait, j’ai pris le métro à la place.',
        {
          tr: 'Actually, I took the metro instead.',
          extra: ['poterie'],
          explain: b('En fait + subject/verb (j’ai pris) + object + à la place.', '« En fait » ouvre la rectification avant l’action choisie à la place.'),
        },
      ),
    ],
    [
      b('du coup = so / as a result; en fait = actually; bon bah = oh well / well then.', 'du coup = alors ; en fait = en réalité ; bon bah = eh bien.'),
      b('Do not translate every hesitation (euh, tu vois, genre): track the main verbs.', 'Ne traduisez pas chaque hésitation : accrochez-vous aux verbes d’action.'),
      b('quand même often turns a setback into a positive twist (c’était sympa quand même).', 'quand même nuance un contretemps (c’était sympa malgré tout).'),
    ],
    [
      ['du coup', b('so / as a result', 'alors, en conséquence')],
      ['en fait', b('actually / in truth', 'en réalité')],
      ['bon bah', b('well then', 'eh bien')],
      ['à la place', b('instead', 'en remplacement')],
      ['quand même', b('anyway / still', 'malgré tout')],
    ],
  ),

  lesson(
    C,
    2,
    ['friends-catching-up-weekend-recaps', 'discussions-amis-recits-week-end'],
    b('Weekend recaps & changed plans', 'Récits de week-end et imprévus'),
    b('Track how friends describe plans that went sideways using on devait…, sauf que…, and finalement.', 'Suivre les récits de week-end pleins de rebondissements avec on devait…, sauf que… et finalement.'),
    [
      b('Recognise the setup-and-twist frame: on devait… sauf que… finalement…', 'Repérer la structure plan initial / imprévu : on devait… sauf que… finalement…'),
      b('Understand casual reactions: c’était galère, laisse tomber, c’était top', 'Comprendre les réactions familières : c’était galère, laisse tomber, c’était top'),
      b('Follow conversational weather and transport mishaps smoothly', 'Suivre les récits de pluie, retards et solutions de repli'),
    ],
    13,
    [
      card(
        b('How friends tell a story with a twist', 'Raconter un contretemps entre amis'),
        b(
          'Weekend recaps follow a three-beat rhythm: 1) **the original plan** with **on devait + infinitive** (*We were supposed to…*), 2) **the twist** with **sauf que…** (*except that…*) or **laisse tomber !** (*don’t even ask!*), and 3) **the fallback** with **finalement** or **on a fini + place** (*we ended up at…*). Casual verdicts stay brief: **quelle galère !** (what a hassle!) vs **c’était top !** (it was awesome!).',
          'Les récits du lundi suivent trois temps : 1) **le projet** avec **on devait + infinitif**, 2) **l’imprévu** après **sauf que…** ou **laisse tomber !**, 3) **la chute** avec **finalement** ou **on a fini…**. Les jugements sont courts : **quelle galère !** contre **c’était top !**.',
        ),
        {
          ex: [
            ['On devait marcher en forêt, sauf qu’il pleuvait des cordes.', 'We were supposed to hike in the forest, except it was pouring down.'],
            ['Finalement, on a fini au cinéma et c’était top.', 'In the end, we ended up at the cinema and it was great.'],
          ],
        },
      ),
      flash(
        b('Weekend story markers', 'Repères des récits entre amis'),
        [
          ['on devait…', b('we were supposed to…', 'le projet prévu au départ')],
          ['sauf que…', b('except that… (the catch)', 'mais voilà le problème')],
          ['laisse tomber !', b('don’t even ask! / forget it!', 'tu n’imagines pas l’ennui !')],
          ['quelle galère !', b('what a pain / mess!', 'quelle situation pénible !')],
          ['il pleuvait des cordes', b('it was pouring rain', 'il pleuvait très fort')],
        ],
      ),
      doc(
        WEEKEND_STORY,
        b('What happened to Sam’s camping trip, and what saved his Sunday?', 'Qu’est-il arrivé au week-end camping de Sam et comment s’est terminé dimanche ?'),
        [
          b('Heavy Saturday rain forced them to pack up early and eat great crêpes instead.', 'Une pluie battante samedi les a obligés à plier bagage et à finir dans une bonne crêperie.'),
          b('They forgot their tent at home and stayed on the beach all Sunday.', 'Ils ont oublié la tente chez eux et dormi sur la plage.'),
          b('The crêperie was closed, so they stayed in their tent until Monday.', 'La crêperie était fermée, alors ils sont restés sous la tente.'),
          b('Sunday was sunny, but Marc refused to go to the beach.', 'Il a fait grand soleil dimanche, mais Marc a annulé.'),
        ],
        {
          explain: b('« il a plu des cordes toute la nuit de samedi » -> « tout plié sous la pluie et on a fini dans une crêperie ! » -> « ça c’était top ! ».', 'La pluie nocturne a gâché le camping, mais les crêpes du dimanche étaient réussies.'),
        },
      ),
      mc(
        P.best,
        [
          'Que quelque chose s’est mal passé et que c’est une longue histoire pénible',
          'Qu’elle vient de faire tomber ses clés par terre',
          'Qu’elle adore la météo de ce week-end',
          'Qu’elle veut arrêter de parler tout de suite',
        ],
        {
          fr: 'Vous demandez « Alors, ton trajet en train ? » et votre amie répond « Oh, laisse tomber ! » Que veut-elle dire ?',
          explain: b('In friendly storytelling, « laisse tomber ! » means “don’t even get me started, it was a mess!”.', 'Dans ce contexte, « laisse tomber ! » annonce un gros contretemps sur le trajet.'),
        },
      ),
      dlg(
        b('Monday coffee break recap', 'Récit à la pause café'),
        b('Chat with Chloé about your rainy Saturday outing.', 'Échangez avec Chloé sur un samedi qui a pris un tournant imprévu.'),
        [['Chloé', 'f'], ['Vous', 'm']],
        [
          [0, 'Salut ! Alors, cette randonnée à vélo samedi, c’était bien ?', 'Hey! So, how was that bike hike on Saturday?'],
          [1, {
            options: [
              'Laisse tomber ! On devait partir à neuf heures, sauf que j’ai crevé un pneu dès la sortie de la rue !',
              'Oui, j’ai bu une ordonnance au guichet.',
              'Non, le mot de passe était en minuscules.',
            ],
            explain: b('Use the setup + twist pattern: on devait… sauf que….', 'On répond avec le schéma projet + imprévu : on devait… sauf que….'),
          }],
          [0, 'Ah mince, quelle galère ! Et vous avez fait quoi finalement ?', 'Oh no, what a hassle! And what did you end up doing?'],
          [1, {
            options: [
              'Finalement on a réparé le vélo et on a déjeuné tranquillement au café du coin.',
              'On devait acheter des cordes de guitare.',
              'Par carte sans contact, s’il vous plaît.',
            ],
            explain: b('Close the story naturally with finalement + what you actually did.', '« Finalement… » introduit la solution de repli.'),
          }],
        ],
      ),
      pairs(
        P.match,
        [
          ['on devait partir', b('we were meant to leave', 'le départ était prévu')],
          ['sauf que', b('except that', 'mais malheureusement')],
          ['plier bagage', b('to pack up / head off', 'tout ranger pour partir')],
          ['il pleuvait des cordes', b('it was pouring with rain', 'il tombait une forte pluie')],
          ['c’était top', b('it was awesome', 'c’était vraiment génial')],
        ],
      ),
      gap(
        P.complete,
        'On ___ pique-niquer au parc, mais ___ on a mangé chez Thomas à cause de l’orage.',
        [['devait'], ['finalement']],
        {
          choices: [
            ['devait', 'mangeait', 'finissait'],
            ['finalement', 'jamais', 'pourquoi'],
          ],
          explain: b('on devait = were supposed to; finalement = in the end.', '« On devait » pose le projet initial ; « finalement » introduit l’issue réelle.'),
        },
      ),
      ord(
        P.order,
        'On devait camper samedi, mais il a plu.',
        {
          tr: 'We were supposed to camp on Saturday, but it rained.',
          extra: ['crêpes'],
          explain: b('Original plan (On devait camper samedi) + twist (mais il a plu).', 'Projet prévu à l’imparfait suivi de l’imprévu au passé composé.'),
        },
      ),
    ],
    [
      b('on devait + infinitive states what was planned before things changed.', 'on devait + infinitif annonce le programme initial avant l’imprévu.'),
      b('sauf que… introduces the unexpected obstacle; finalement introduces the actual ending.', 'sauf que… amène l’obstacle ; finalement amène la conclusion réelle.'),
      b('galère = hassle/mess; laisse tomber = don’t even ask; top = great.', 'galère = ennui ; laisse tomber = c’était pénible ; top = super.'),
    ],
    [
      ['on devait…', b('we were supposed to…', 'il était prévu de…')],
      ['sauf que', b('except that', 'à ceci près que')],
      ['une galère', b('a hassle / ordeal', 'situation compliquée et pénible')],
      ['laisse tomber', b('don’t even ask / forget it', 'n’en parlons même pas')],
      ['il pleut des cordes', b('it’s pouring rain', 'il pleut très fort')],
    ],
  ),

  lesson(
    C,
    3,
    ['friends-catching-up-jokes-plans', 'discussions-amis-blagues-projets'],
    b('Jokes, reactions & loose plans', 'Plaisanteries, réactions et projets'),
    b('Spot playful teasing, casual agreement (j’avoue, carrément), and open-ended social plans.', 'Repérer l’humour amical, les marques d’accord (j’avoue, carrément) et les invitations souples.'),
    [
      b('Catch affectionate teasing versus literal praise in friendly banter', 'Distinguer taquinerie affectueuse et compliment littéral entre amis'),
      b('Understand reactions like sans blague ?, j’avoue, carrément, and crevé', 'Comprendre les réactions spontanées : sans blague ?, j’avoue, carrément, crevé'),
      b('Suggest and adjust plans naturally using ça te dit and on se tient au courant', 'Proposer ou décaler une sortie avec ça te dit et on se tient au courant'),
    ],
    13,
    [
      card(
        b('Reactions, teasing & flexible plans', 'Réactions vives, humour et invitations'),
        b(
          'In casual chats, friends signal excitement or disbelief with short bursts: **sans blague ?** (no kidding?), **j’avoue** (I’ll admit / totally fair), **carrément !** (absolutely! / count me in!), and **je suis crevé(e)** (I’m exhausted). To invite without pressure, ask **Ça te dit + noun/de + verb ?** and wrap up loosely with **On se tient au courant !** (We’ll keep each other posted!).',
          'Dans une discussion détendue, les amis réagissent vite : **sans blague ?** (vraiment ?), **j’avoue** (c’est vrai / je reconnais), **carrément !** (avec grand plaisir !) et **je suis crevé(e)** (très fatigué). Pour proposer une sortie sans insister, dites **Ça te dit… ?** et **On se tient au courant !**.',
        ),
        {
          ex: [
            ['Tu as encore raté ton réveil ? Sans blague !', 'You slept through your alarm again? No kidding!'],
            ['Ça te dit un café samedi ? — Carrément !', 'Feel like grabbing coffee Saturday? — Totally!'],
          ],
        },
      ),
      tip(
        b('Spot friendly sarcasm by context', 'Repérer la taquinerie par le contexte'),
        b(
          'If you tell a French friend you locked your keys inside your flat twice in one week and they laugh and say **« Ah bravo ! Champion du monde ! »**, they are affectionately teasing you—not praising your memory!',
          'Si vous racontez avoir oublié vos clés deux fois dans la semaine et qu’un ami lance **« Ah bravo ! Champion ! »** en riant, c’est de la taquinerie complice, surtout pas un vrai compliment !',
        ),
      ),
      doc(
        FRIDAY_PLANS,
        b('Why does Léo turn down Friday night, and what do they decide?', 'Pourquoi Léo décline-t-il vendredi soir, et que décident-ils ?'),
        [
          b('He works late Friday and will be exhausted, so they aim for a 7 p.m. movie Saturday and check in tomorrow.', 'Il finit tard vendredi et sera fatigué ; ils visent donc le film de samedi 19 h et s’écrivent demain.'),
          b('He dislikes going to the cinema and prefers staying home all weekend.', 'Il n’aime pas le cinéma et reste chez lui tout le week-end.'),
          b('They buy Friday tickets right away before checking showtimes.', 'Ils achètent aussitôt les places pour vendredi soir.'),
          b('Julie refuses to go on Saturday because she works late too.', 'Julie refuse samedi parce qu’elle travaille aussi.'),
        ],
        {
          explain: b('Léo says « je finis tard… je vais être crevé » -> proposes Saturday -> « je regarde les places… on se tient au courant demain ! ».', 'Trop fatigué vendredi soir, il propose samedi et ils valident le créneau de 19 h.'),
        },
      ),
      sort(
        b('Sort each reaction: Enthusiastic / Agreeing or Exhausted / Teasing?', 'Classez : accord enthousiaste ou fatigue / taquinerie ?'),
        [b('Enthusiastic / Agreeing', 'Accord / enthousiasme'), b('Exhausted / Teasing', 'Fatigue / taquinerie')],
        [
          ['Carrément, avec plaisir !', 0],
          ['Je suis complètement crevé ce soir.', 1],
          ['Top, ça me dit bien !', 0],
          ['Ah bravo, encore en retard !', 1],
          ['J’avoue, tu as raison.', 0],
          ['Sans blague, tu as vraiment perdu ton parapluie ?', 1],
        ],
      ),
      mc(
        P.meaning,
        [
          'On s’envoie un message un peu plus tard pour confirmer les détails.',
          'On annule définitivement la sortie de cette semaine.',
          'On achète déjà deux billets non remboursables.',
          'On préfère s’appeler au bureau lundi prochain.',
        ],
        {
          fr: 'À la fin d’une discussion, votre ami dit : « Bon, on se tient au courant jeudi ! » Qu’est-ce que cela signifie ?',
          explain: b('se tenir au courant = keep each other updated before locking down the plan.', '« On se tient au courant » veut dire qu’on se reparle jeudi pour confirmer.'),
        },
      ),
      dlg(
        b('Making loose Saturday plans', 'Caler une sortie pour samedi'),
        b('Chat with Lucas to pick a day and wrap up casually.', 'Discutez avec Lucas pour choisir un créneau et conclure simplement.'),
        [['Lucas', 'm2'], ['Vous', 'f2']],
        [
          [0, 'Dis, ça te dit d’aller au marché puis boire un café samedi matin ?', 'Hey, feel like going to the market and getting coffee Saturday morning?'],
          [1, {
            options: [
              'Carrément ! Vers dix heures, ça te va ?',
              'Oui, votre appel est enregistré.',
              'Non, merci, ce sera tout.',
            ],
            explain: b('Match the casual vibe with « Carrément ! » and suggest a time.', 'Répondez avec entrain (« Carrément ! ») et proposez une heure.'),
          }],
          [0, 'Parfait ! Par contre, s’il pleut des cordes, on file direct au musée à la place ?', 'Perfect! Though if it pours, shall we head straight to the museum instead?'],
          [1, {
            options: [
              'Bonne idée, on regarde la météo vendredi et on se tient au courant !',
              'Non, on devait prendre la carte Vitale.',
              'Laisse tomber, je libère la chambre à midi.',
            ],
            explain: b('Agree to the backup plan and close with « on se tient au courant ! ».', 'Validez le plan B et concluez avec « on se tient au courant ! ».'),
          }],
        ],
      ),
      gap(
        P.complete,
        'Ça te ___ un verre samedi après-midi ? On se ___ au courant par message !',
        [['dit'], ['tient']],
        {
          choices: [
            ['dit', 'mange', 'part'],
            ['tient', 'boit', 'dort'],
          ],
          explain: b('Ça te dit…? = Are you up for…?; on se tient au courant = we’ll keep in touch.', '« Ça te dit… ? » propose une idée et « on se tient au courant » garde le contact.'),
        },
      ),
      write(
        b('Write a casual friend catch-up exchange', 'Écrivez un échange spontané entre amis'),
        b('Write 25–45 words showing two friends catching up: include one quick recap with du coup or en fait, one reaction (carrément, j’avoue, or quelle galère), and one invitation with ça te dit or on se tient au courant.', 'Écrivez 25 à 45 mots d’un échange spontané entre deux amis : incluez un bref récit avec du coup ou en fait, une réaction familière (carrément, j’avoue ou quelle galère) et une invitation avec ça te dit ou on se tient au courant.'),
        25,
        45,
        [
          b('Include a natural filler (du coup or en fait)', 'Utiliser au moins un mot d’appui (du coup ou en fait)'),
          b('Use a friendly reaction (j’avoue, carrément, quelle galère)', 'Glisser une réaction amicale naturelle'),
          b('Propose or close a plan with ça te dit or on se tient au courant', 'Proposer ou conclure avec ça te dit ou on se tient au courant'),
        ],
        'Salut ! Alors ton samedi ? — Quelle galère ! Le bus est passé en avance, du coup j’ai tout fait à pied ! — J’avoue, pas de chance… Ça te dit un café dimanche ? — Carrément, on se tient au courant demain !',
      ),
    ],
    [
      b('carrément = totally / definitely; j’avoue = I admit / fair point; crevé = exhausted.', 'carrément = tout à fait ; j’avoue = je reconnais ; crevé = épuisé.'),
      b('Ça te dit…? casually invites a friend without putting pressure on them.', 'Ça te dit… ? propose une sortie de façon légère et amicale.'),
      b('On se tient au courant leaves details flexible until you message again.', 'On se tient au courant permet de confirmer un peu plus tard.'),
    ],
    [
      ['carrément', b('totally / absolutely', 'tout à fait, avec enthousiasme')],
      ['j’avoue', b('I admit / fair enough', 'je reconnais, c’est vrai')],
      ['crevé(e)', b('exhausted / beat', 'très fatigué(e)')],
      ['ça te dit… ?', b('are you up for…?', 'cela te tente-t-il ?')],
      ['on se tient au courant', b('we’ll keep each other posted', 'on se redit ça très vite')],
    ],
  ),
];

export default lessons;

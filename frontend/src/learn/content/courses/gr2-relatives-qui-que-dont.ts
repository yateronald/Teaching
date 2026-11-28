import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Qui, que, où, or dont? Choose the right French relative pronoun without pausing mid-sentence. Master subject vs object logic, time and place uses of où, verbs with de triggering dont, and indefinite ce qui / ce que / ce dont.',
    'Qui, que, où ou dont ? Choisissez le bon pronom relatif sans hésiter au milieu d’une phrase. Maîtrisez sujet contre objet, les valeurs de lieu et de temps de où, les verbes avec de qui appellent dont, ainsi que ce qui, ce que et ce dont.',
  ),
  outcomes: [
    b('Separate subject qui from direct-object que / qu’—even when referring to objects', 'Distinguer le sujet qui de l’objet direct que / qu’, même pour des choses'),
    b('Apply past participle agreement accurately after direct-object que', 'Accorder correctement le participe passé après le pronom objet que'),
    b('Use où for both places and time anchors instead of *quand', 'Employer où pour le lieu et le moment à la place de *quand'),
    b('Deploy dont and ce dont smoothly for de-constructions and possession', 'Manier dont et ce dont avec aisance après les verbes avec de et pour la possession'),
  ],
};

const C = 'gr2-relatives-qui-que-dont';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['relatives-qui-vs-que', 'relatifs-qui-contre-que'],
    b('Qui vs que: subject vs direct object', 'Qui contre que : sujet contre objet direct'),
    b('Pick between qui and que based on grammar inside the relative clause—not whether the noun is a person or a thing.', 'Choisir entre qui et que selon la fonction dans la subordonnée, et non selon qu’on parle d’une personne ou d’une chose.'),
    [
      b('Use qui as the subject of the following verb (people or things)', 'Employer qui comme sujet du verbe qui suit (personnes ou choses)'),
      b('Keep que / qu’ as a mandatory direct object—never drop it as in English', 'Garder toujours que / qu’ comme objet direct sans jamais l’omettre'),
      b('Agree the past participle with feminine or plural antecedents of que', 'Accorder le participe passé avec l’antécédent de que au féminin ou au pluriel'),
    ],
    13,
    [
      card(
        b('Look at what comes RIGHT AFTER the gap', 'Regardez ce qui suit immédiatement le pronom'),
        b(
          'English contrasts *who* (people) and *which/that* (things), and often drops *that*. French relies purely on **grammatical function** inside the relative clause:\n\n• **qui** = **subject** (immediately followed by a **verb**, for people OR things!)\n• **que / qu’** = **direct object** (followed by a **new subject + verb**, and NEVER omitted!)',
          'L’anglais oppose *who* (personnes) et *which/that* (choses), et supprime souvent *that*. Le français regarde uniquement la **fonction grammaticale** dans la proposition relative :\n\n• **qui** = **sujet** (suivi directement d’un **verbe**, pour une personne OU une chose !)\n• **que / qu’** = **objet direct** (suivi d’un **nouveau sujet + verbe**, et JAMAIS supprimé !)',
        ),
        {
          table: {
            head: [b('Pronoun', 'Pronom'), b('Role in clause', 'Fonction'), b('Followed by', 'Suivi de'), b('Example', 'Exemple')],
            rows: [
              ['qui', b('Subject', 'Sujet'), b('Verb (or object pron. + verb)', 'Verbe (ou pronom + verbe)'), 'Le train **qui** arrive ; l’amie **qui** m’aide'],
              ['que / qu’', b('Direct object', 'Objet direct'), b('Subject + verb', 'Sujet + verbe'), 'Le livre **que** je lis ; la lettre **qu’**il écrit'],
            ],
          },
          ex: [
            ['Voici la collègue qui dirige le nouveau projet.', 'Here is the colleague who runs the new project.'],
            ['Le rapport que tu as envoyé est très clair.', 'The report (that) you sent is very clear.'],
            ['Les photos qu’elle a prises à Lyon sont magnifiques.', 'The photos she took in Lyon are gorgeous.'],
          ],
        },
      ),
      trap(
        b('Three classic B1 slips with qui and que', 'Trois pièges fréquents avec qui et que'),
        b(
          '1. **Never drop que**: say *le film **que** j’ai vu*, NEVER *le film j’ai vu*.\n2. **Never turn qui into qu’**: *l’amie **qui** arrive* (never *qu’arrive*!).\n3. **Agreement with avoir**: when **que** stands before **avoir**, the past participle agrees with the noun replaced by **que**: *la lettre **que** j’ai écrit**e***, *les clés **qu’**ils ont perdu**es***!',
          '1. **Ne supprimez jamais que** : *le film **que** j’ai vu*, jamais *le film j’ai vu*.\n2. **qui ne s’élide jamais** : *l’amie **qui** arrive* (jamais *qu’arrive* !).\n3. **Accord avec avoir** : quand **que** précède **avoir**, le participe passé s’accorde avec le nom repris par **que** : *la lettre **que** j’ai écrit**e***, *les clés **qu’**ils ont perdu**es*** !',
        ),
      ),
      flash(
        b('Qui & que patterns', 'Schémas avec qui et que'),
        [
          ['le train qui part', b('subject (thing + verb)', 'sujet (chose + verbe)')],
          ['le film que j’adore', b('object (subject + verb)', 'objet direct (sujet + verbe)')],
          ['l’amie qui écoute', b('qui never drops its -i', 'qui ne s’élide jamais')],
          ['la lettre qu’il a écrite', b('agreed participle (-e)', 'accord du participe au féminin')],
          ['l’homme avec qui je travaille', b('qui after preposition (person)', 'qui après préposition (personne)')],
        ],
      ),
      mc(
        P.word,
        ['qui', 'que', 'qu’', 'dont'],
        {
          fr: 'Voici le train ___ part à quinze heures pour Marseille.',
          explain: b('Part is a verb needing a subject, so use qui—even for a train.', 'Part est un verbe sans autre sujet : il faut qui, même pour une chose.'),
        },
      ),
      mc(
        P.word,
        ['que', 'qui', 'où', 'dont'],
        {
          fr: 'Regarde les fleurs ___ Paul a achetées ce matin !',
          explain: b('Paul is the subject and achetées takes a direct object (fleurs), so use que (with -es agreement).', 'Paul est le sujet ; achetées appelle un objet direct (fleurs) : on emploie que.'),
        },
      ),
      sort(
        b('Sort into qui (Subject) or que / qu’ (Object).', 'Classez : qui (sujet) ou que / qu’ (objet direct).'),
        [b('qui (Subject)', 'qui (Sujet)'), b('que / qu’ (Direct object)', 'que / qu’ (Objet direct)')],
        [
          ['le roman qui m’a plu', 0],
          ['le roman que j’ai lu', 1],
          ['l’étudiante qui répond', 0],
          ['la chanson qu’il écoute', 1],
          ['le bus qui arrive', 0],
          ['les clés que tu cherches', 1],
        ],
      ),
      gap(
        P.complete,
        'La collègue ___ organise le séminaire m’a envoyé le programme ___ elle a préparé.',
        [['qui'], ['qu’']],
        {
          choices: [
            ['qui', 'que', 'dont'],
            ['qu’', 'qui', 'dont'],
          ],
          explain: b('Organise needs a subject (qui); elle a préparé takes a direct object before vowel elle (qu’).', 'Organise attend un sujet (qui) ; elle a préparé attend un objet direct devant voyelle (qu’).'),
        },
      ),
      ord(
        P.order,
        'Les lettres que j’ai écrites sont sur la table.',
        {
          tr: 'The letters that I wrote are on the table.',
          extra: ['qui', 'dont'],
          explain: b('Que replaces les lettres (fem. pl.), triggering agreement on écrites.', 'Que reprend les lettres (fém. pl.), d’où l’accord écrites.'),
        },
      ),
    ],
    [
      b('qui = subject (people or things); que / qu’ = direct object (never omitted).', 'qui = sujet (personnes ou choses) ; que / qu’ = objet direct (jamais omis).'),
      b('qui never elides to *qu’; only que becomes qu’ before a vowel or silent h.', 'qui ne s’élide jamais en *qu’ ; seul que devient qu’ devant voyelle ou h muet.'),
      b('Past participles with avoir agree with a preceding direct object que.', 'Le participe passé avec avoir s’accorde avec l’objet direct que placé avant lui.'),
    ],
    [
      ['qui', b('who / which / that (subject)', 'pronom relatif sujet')],
      ['que / qu’', b('whom / which / that (object)', 'pronom relatif objet direct')],
    ],
  ),

  lesson(
    C,
    2,
    ['relatives-ou-and-dont', 'relatifs-ou-et-dont'],
    b('Où & dont: place, time & “de” verbs', 'Où et dont : lieu, temps et verbes en « de »'),
    b('Use où for both places and time moments, and spot dont whenever a verb or noun calls for de.', 'Employer où pour le lieu et le moment, et repérer dont dès qu’un verbe ou un nom appelle de.'),
    [
      b('Use où for both locations and time nouns (le jour où…)', 'Utiliser où pour le lieu et le temps (le jour où…)'),
      b('Identify de-constructions (parler de, avoir besoin de) that require dont', 'Repérer les verbes suivis de de qui exigent dont'),
      b('Express possession with dont without adding an extra possessive adjective', 'Exprimer la possession avec dont sans répéter son / sa / ses'),
    ],
    13,
    [
      card(
        b('Où (where / when) and dont (whose / of which)', 'Où (lieu / moment) et dont (complément avec « de »)'),
        b(
          '• **où** replaces a **place** (*la ville **où** j’habite*) OR a **time expression** (*le jour **où** nous sommes partis*, *au moment **où**…*). Never use *quand* inside a relative clause!\n• **dont** replaces **de + noun**. Use it with any verb or adjective followed by **de** (*parler **de**, avoir besoin **de**, rêver **de**, être fier **de***), and for **possession** (*l’auteur **dont** j’ai lu le livre*).',
          '• **où** remplace un **lieu** (*la ville **où** j’habite*) OU un **moment** (*le jour **où** nous sommes partis*, *au moment **où**…*). N’utilisez jamais *quand* après un nom de temps !\n• **dont** remplace **de + nom**. On l’emploie avec tout verbe ou adjectif suivi de **de** (*parler **de**, avoir besoin **de**, rêver **de**, être fier **de***), ainsi que pour la **possession** (*l’auteur **dont** j’ai lu le livre*).',
        ),
        {
          table: {
            head: [b('Underlying sentence', 'Phrase d’origine'), b('Relative pronoun', 'Pronom relatif'), b('Combined sentence', 'Phrase reliée')],
            rows: [
              ['Je suis né **dans** cette ville.', '**où**', 'La ville **où** je suis né'],
              ['Il est parti **ce jour-là**.', '**où**', 'Le jour **où** il est parti'],
              ['On parle **de** ce film.', '**dont**', 'Le film **dont** on parle'],
              ['La couverture **du** livre est bleue.', '**dont**', 'Le livre **dont** la couverture est bleue'],
            ],
          },
          ex: [
            ['C’est l’outil dont j’avais justement besoin.', 'That is the exact tool I needed.'],
            ['Je n’oublierai jamais l’été où nous avons traversé les Alpes.', 'I will never forget the summer when we crossed the Alps.'],
            ['Voici la collègue dont le projet a gagné le premier prix.', 'Here is the colleague whose project won first prize.'],
          ],
        },
      ),
      tip(
        b('Two dont pitfalls to dodge', 'Deux pièges classiques avec dont'),
        b(
          '1. **Never keep an extra possessive**: in *la femme **dont** le frère est musicien*, do NOT say *dont son frère* (**dont** already contains *de la femme*!).\n2. **Keep the normal word order after dont**: *le livre **dont** j’ai aimé la fin* (keep *la fin* after the verb, NOT *dont la fin j’ai aimé*).',
          '1. **N’ajoutez jamais son/sa/ses** : dans *la femme **dont** le frère est musicien*, ne dites jamais *dont son frère* (**dont** porte déjà le sens de possession !).\n2. **Gardez l’ordre normal** : *le livre **dont** j’ai aimé la fin* (on garde *la fin* après le verbe).',
        ),
      ),
      flash(
        b('Où & dont', 'Où et dont'),
        [
          ['la ville où je vis', b('the city where I live', 'complément de lieu')],
          ['le jour où tu es arrivé', b('the day when you arrived', 'complément de temps')],
          ['le sujet dont on parle', b('the topic we’re talking about', 'parler de → dont')],
          ['ce dont j’ai envie', b('what I feel like having', 'avoir envie de → dont')],
          ['l’amie dont le frère…', b('the friend whose brother…', 'possession sans « son »')],
        ],
      ),
      mc(
        P.word,
        ['où', 'quand', 'que', 'dont'],
        {
          fr: 'Je me souviendrai toujours du matin ___ il a neigé en avril.',
          explain: b('After a time antecedent (du matin), French uses où, never quand.', 'Après un nom de temps (du matin), le français emploie où et jamais quand.'),
        },
      ),
      mc(
        P.word,
        ['dont', 'que', 'qui', 'où'],
        {
          fr: 'C’est exactement le dictionnaire ___ j’avais besoin pour traduire ce texte.',
          explain: b('avoir besoin DE something triggers dont.', 'avoir besoin DE quelque chose entraîne obligatoirement dont.'),
        },
      ),
      gap(
        P.complete,
        'Voici le quartier ___ j’ai grandi et l’école ___ je garde un souvenir merveilleux.',
        [['où'], ['dont']],
        {
          choices: [
            ['où', 'que', 'dont'],
            ['dont', 'que', 'qui'],
          ],
          explain: b('Grandir dans un quartier → où; garder un souvenir DE l’école → dont.', 'Grandir dans un lieu → où ; garder un souvenir DE → dont.'),
        },
      ),
      ord(
        P.order,
        'C’est un voyage dont nous parlons encore souvent.',
        {
          tr: 'It is a trip that we still talk about often.',
          extra: ['que', 'où'],
          explain: b('parler DE un voyage requires dont.', 'parler DE quelque chose impose dont.'),
        },
      ),
      pairs(
        P.match,
        [
          ['parler de → dont', b('the topic we discuss', 'le sujet dont on parle')],
          ['habiter dans → où', b('the village where I live', 'le village où j’habite')],
          ['voir quelqu’un → que', b('the friend I saw', 'l’ami que j’ai vu')],
          ['quelqu’un vient → qui', b('the guest who arrives', 'l’invité qui arrive')],
          ['le moment → où', b('the moment when', 'l’instant où')],
        ],
      ),
    ],
    [
      b('où covers both physical locations and time expressions (le jour où, l’année où).', 'où s’emploie aussi bien pour le lieu que pour le temps (le jour où, l’année où).'),
      b('dont replaces de + noun (parler de, avoir besoin de, être content de, possession).', 'dont remplace de + nom (parler de, avoir besoin de, être content de, possession).'),
      b('With possession, use dont + le/la/les (never *dont son/sa/ses).', 'Pour la possession, écrivez dont + le/la/les (jamais *dont son/sa/ses).'),
    ],
    [
      ['où', b('where / when (place or time)', 'lieu ou moment')],
      ['dont', b('whose / of which / that (+ de)', 'complément introduit par de')],
    ],
  ),

  lesson(
    C,
    3,
    ['relatives-clinic-ce-qui-dont', 'atelier-relatifs-ce-qui-dont'],
    b('Precision clinic: all 4 + ce qui / ce que / ce dont', 'Atelier complet : qui, que, où, dont et ce…'),
    b('Combine all four pronouns effortlessly and express “what / that which” with ce qui, ce que, and ce dont.', 'Enchaîner les quatre pronoms avec précision et maîtriser ce qui, ce que et ce dont à l’oral comme à l’écrit.'),
    [
      b('Select qui, que, où, or dont rapidly across mixed B1 clauses', 'Choisir rapidement entre qui, que, où et dont dans des phrases variées'),
      b('Use ce qui, ce que, and ce dont when no concrete noun comes before', 'Employer ce qui, ce que et ce dont sans antécédent précis'),
      b('Connect ideas smoothly in conversation and short descriptive prose', 'Relier ses idées avec fluidité à l’oral et à l’écrit'),
    ],
    13,
    [
      card(
        b('No specific noun? Add ce before qui, que, dont!', 'Pas d’antécédent précis ? Ajoutez ce devant qui, que, dont !'),
        b(
          'When you mean **“what”** or **“which”** (referring to a whole idea or something unnamed), put **ce** in front:\n\n• **ce qui** (subject): ***Ce qui** m’étonne, c’est son calme.*\n• **ce que / ce qu’** (direct object): *Dis-moi **ce que** tu préfères.*\n• **ce dont** (`de`-complement): *Voilà **ce dont** nous avons besoin.*',
          'Quand vous voulez exprimer **« la chose qui / que / dont »** ou reprendre toute une idée, placez **ce** devant le pronom :\n\n• **ce qui** (sujet) : ***Ce qui** m’étonne, c’est son calme.*\n• **ce que / ce qu’** (objet direct) : *Dis-moi **ce que** tu préfères.*\n• **ce dont** (complément avec *de*) : *Voilà **ce dont** nous avons besoin.*',
        ),
        {
          table: {
            head: [b('Indefinite', 'Neutre'), b('Function', 'Fonction'), b('Example', 'Exemple')],
            rows: [
              ['**ce qui**', b('Subject', 'Sujet'), '**Ce qui** compte, c’est la clarté.'],
              ['**ce que / ce qu’**', b('Direct object', 'Objet direct'), 'Je comprends **ce que** tu dis.'],
              ['**ce dont**', b('After de-verb', 'Après verbe avec de'), 'Prends **ce dont** tu as envie.'],
            ],
          },
          ex: [
            ['Il est arrivé en retard, ce qui a surpris tout le monde.', 'He arrived late, which surprised everyone.'],
            ['Ce que j’apprécie chez elle, c’est sa franchise.', 'What I appreciate about her is her candour.'],
            ['C’est exactement ce dont l’équipe manquait.', 'That is exactly what the team was lacking.'],
          ],
        },
      ),
      exam(
        b('Check prepositions before choosing!', 'Vérifiez les prépositions avant de choisir !'),
        b(
          'Never use **que** right after a preposition (*avec, pour, chez, sur*): for a **person**, say **l’ami chez qui je loge** or **la personne avec qui je parle**. When there is **no preposition** and the verb takes **de**, choose **dont**—never *de qui* for things and never *que*!',
          'N’utilisez jamais **que** après une préposition (*avec, pour, chez, sur*) : pour une **personne**, dites **l’ami chez qui je loge** ou **la personne avec qui je parle**. Si le verbe se construit avec **de**, utilisez directement **dont** (jamais *que*) !',
        ),
      ),
      mc(
        P.word,
        ['Ce qui', 'Ce que', 'Ce dont', 'Qui'],
        {
          fr: '___ m’inquiète le plus, c’est le délai très court.',
          explain: b('There is no noun antecedent and the clause needs a subject for m’inquiète: Ce qui.', 'Sans nom antécédent et en position de sujet devant m’inquiète, il faut Ce qui.'),
        },
      ),
      mc(
        P.word,
        ['ce dont', 'ce que', 'ce qui', 'dont'],
        {
          fr: 'Dis-moi franchement ___ tu as besoin pour finir ce rapport.',
          explain: b('avoir besoin DE takes ce dont (“what … of”) after the verb dire.', 'avoir besoin DE appelle ce dont quand il n’y a pas d’antécédent.'),
        },
      ),
      sort(
        b('Sort each sentence by relative pronoun.', 'Classez chaque phrase selon son pronom relatif.'),
        [b('qui / que', 'qui / que'), b('où', 'où'), b('dont', 'dont')],
        [
          ['le collègue qui m’aide', 0],
          ['le jour où tout a changé', 1],
          ['la série dont tout le monde parle', 2],
          ['le film qu’elle recommande', 0],
          ['la pièce où nous travaillons', 1],
          ['l’artiste dont j’admire l’œuvre', 2],
        ],
      ),
      gap(
        P.complete,
        'La région ___ nous allons passer nos vacances offre des paysages ___ tu rêves depuis des années et ___ attirent de nombreux photographes.',
        [['où'], ['dont'], ['qui']],
        {
          choices: [
            ['où', 'que', 'dont'],
            ['dont', 'que', 'où'],
            ['qui', 'que', 'dont'],
          ],
          explain: b('Place (où), rêver DE paysages (dont), subject of attirent (qui).', 'Lieu (où), rêver DE paysages (dont), sujet du verbe attirent (qui).'),
        },
      ),
      dlg(
        b('Book & café recommendation', 'Un conseil de lecture et de café'),
        b('Élodie and Nolan exchange weekend recommendations.', 'Élodie et Nolan s’échangent des conseils pour le week-end.'),
        [['Élodie', 'f'], ['Nolan', 'm']],
        [
          [0, 'Tu as lu le dernier roman dont tout le monde parle au bureau ?', 'Have you read the latest novel everyone at the office is talking about?'],
          [1, {
            options: [
              'Oui, c’est un livre que j’ai dévoré en deux jours ! Ce qui m’a plu, c’est la fin inattendue.',
              'Oui, c’est un livre qui j’ai dévoré en deux jours ! Ce que m’a plu, c’est la fin.',
              'Oui, c’est un livre dont j’ai dévoré en deux jours !',
            ],
            explain: b('dévorer + direct object takes que; subject of a plu takes Ce qui.', 'dévorer prend un objet direct (que) ; le sujet neutre de a plu est Ce qui.'),
          }],
          [0, 'Génial ! Je vais l’emporter samedi au calme dans le petit salon de thé du quartier.', 'Great! I’ll take it Saturday to a quiet tea room in the neighbourhood.'],
          [1, {
            options: [
              'Celui où nous sommes allés le mois dernier ? C’est exactement ce dont tu as besoin pour déconnecter !',
              'Celui que nous sommes allés le mois dernier ? C’est ce que tu as besoin.',
              'Celui dont nous sommes allés ? C’est ce qui tu as besoin.',
            ],
            explain: b('aller à/dans un lieu takes où; avoir besoin de takes ce dont.', 'Aller dans un lieu appelle où ; avoir besoin de appelle ce dont.'),
          }],
        ],
      ),
      write(
        b('Recommend a favourite spot or book', 'Recommandez un lieu ou un livre'),
        b('Write 3–4 connected sentences (35–65 words) recommending a café, movie, or book. Include at least one qui, one que/qu’, one où, and one dont (or ce dont).', 'Écrivez 3 à 4 phrases reliées (35 à 65 mots) pour recommander un café, un film ou un livre en utilisant au moins un qui, un que/qu’, un où et un dont (ou ce dont).'),
        35,
        65,
        [
          b('Use qui as subject and que/qu’ as direct object', 'Employer qui (sujet) et que/qu’ (objet direct)'),
          b('Use où for a place or time anchor', 'Employer où pour un lieu ou un moment'),
          b('Use dont or ce dont accurately', 'Employer correctement dont ou ce dont'),
        ],
        'Je te conseille le petit café où je travaille chaque samedi matin. C’est un endroit calme qui propose un excellent chocolat chaud et des pâtisseries que le patron prépare lui-même. Le seul détail dont tu dois te souvenir, c’est d’arriver tôt, car les tables près de la fenêtre partent vite !',
        { phrases: ['où', 'qui', 'que', 'dont'] },
      ),
    ],
    [
      b('qui (subject), que/qu’ (object), où (place/time), dont (de-complement/possession).', 'qui (sujet), que/qu’ (objet), où (lieu/moment), dont (complément en de / possession).'),
      b('Use ce qui / ce que / ce dont when referring to a whole idea or unspecified “what”.', 'Employez ce qui / ce que / ce dont sans antécédent précis.'),
      b('Never omit que in French, and keep prepositions + qui for people.', 'N’omettez jamais que en français, et employez préposition + qui pour une personne.'),
    ],
    [
      ['ce qui', b('what / which (subject)', 'ce qui (sujet neutre)')],
      ['ce que', b('what (direct object)', 'ce que (objet neutre)')],
      ['ce dont', b('what (+ de-verb)', 'ce dont (complément avec de)')],
    ],
  ),
];

export default lessons;

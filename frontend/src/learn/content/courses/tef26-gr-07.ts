import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Relative pronouns are one of the highest-yield grammar targets across the entire 2026 TEF: they power Lexique & Structure / Compréhension Écrite gap-fills, prevent clumsy repetition in Expression Orale, and elevate short simple clauses into fluent B1/B2 sentences in Expression Écrite Section B. Master qui, que, où, dont, ce qui / ce que / ce dont, and compound prepositional pronouns (lequel, auquel, duquel).',
    'Les pronoms relatifs comptent parmi les points de grammaire les plus rentables au TEF 2026 : ils dominent les textes lacunaires en compréhension écrite, évitent les répétitions lourdes à l’oral et transforment des phrases courtes en énoncés B1/B2 fluides à l’écrit. Maîtrisez qui, que, où, dont, ce qui / ce que / ce dont ainsi que lequel, auquel et duquel.',
  ),
  outcomes: [
    b('Select accurately between qui, que, où, and dont in dense TEF gap-fill items', 'Choisir sans hésitation entre qui, que, où et dont dans les textes lacunaires du TEF'),
    b('Replace de-phrases (parler de, avoir besoin de, être fier de) cleanly with dont', 'Maîtriser dont avec les verbes, adjectifs et noms suivis de la préposition de'),
    b('Frame clear B1/B2 arguments and polite inquiries with ce qui / ce que / ce dont', 'Structurer des opinions et questions précises grâce à ce qui, ce que et ce dont'),
    b('Combine prepositions with lequel / auquel / duquel accurately in workplace and press contexts', 'Employer correctement lequel, auquel et duquel après préposition dans les écrits professionnels'),
  ],
};

const DOC_SHERBROOKE: Doc = {
  look: 'ad',
  title: b('Offre d’emploi - Ville de Sherbrooke', 'Offre d’emploi - Ville de Sherbrooke'),
  text: 'POSTE : Coordonnateur(trice) communautaire\nNous recherchons une personne dynamique qui aime le travail de terrain et qui maîtrise les outils numériques.\nLe poste que nous proposons inclut la gestion d’un centre culturel où les nouveaux arrivants suivent des ateliers chaque semaine.\nEntrée en fonction : septembre.',
};

const DOC_LAVAL: Doc = {
  look: 'letter',
  title: b('Courrier des lecteurs - Transport collectif', 'Courrier des lecteurs - Transport collectif'),
  text: 'Madame, Monsieur,\n\nLa ponctualité des autobus est un sujet dont tout notre quartier discute depuis l’automne. Ce qui décourage surtout les travailleurs, ce ne sont pas les tarifs, mais les retards imprévus aux heures de pointe. La raison pour laquelle je vous écris aujourd’hui est simple : sans couloir réservé sur le boulevard principal, les usagers dont l’horaire est strict continueront de reprendre leur voiture.\n\nMarc-André Bouchard, Laval',
};

const DOC_ONBOARDING: Doc = {
  look: 'email',
  title: b('Objet : Accueil des nouveaux employés - Lundi 9 h', 'Objet : Accueil des nouveaux employés - Lundi 9 h'),
  text: 'Bonjour,\n\nVeuillez trouver ci-joint le guide d’accueil que notre service a actualisé ce mois-ci. La salle dans laquelle se tiendra la séance d’information se trouve au troisième étage, juste en face des ascenseurs. N’oubliez pas d’apporter les pièces originales dont le service de paie aura besoin pour finaliser votre dossier.\n\nBien cordialement,\nDirection des ressources humaines',
};

const DOC_LONGUEUIL: Doc = {
  look: 'notice',
  title: b('Ville de Longueuil - Règlement des parcs', 'Ville de Longueuil - Règlement des parcs'),
  text: 'AVIS AUX USAGERS\nLes jardins communautaires, dont la gestion est assurée par l’association locale depuis 2022, restent accessibles tous les jours jusqu’à 21 h. Les parcelles libres, auxquelles peuvent postuler tous les résidents du secteur, seront attribuées par tirage au sort le 15 avril. Le formulaire auquel doivent être jointes deux preuves de domicile est disponible à la mairie.',
};

const DOC_VELO: Doc = {
  look: 'article',
  title: b('Mobilité urbaine - Bilan du réseau cyclable', 'Mobilité urbaine - Bilan du réseau cyclable'),
  text: 'L’étude sur laquelle s’appuie la municipalité révèle une hausse de trente pour cent des déplacements à vélo depuis deux ans. Toutefois, plusieurs rues commerciales où les aménagements manquent encore concentrent la majorité des accidents légers. Ce dont les cyclistes se plaignent le plus demeure le stationnement sauvage sur les bandes peintes.',
};

const C = 'tef26-gr-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-07-l1-qui-que-ou', 'tef26-gr-07-l1-qui-que-ou-bases'],
    b('Subject, Object, Place & Time: qui, que, où', 'Sujet, COD, lieu et temps : qui, que, où'),
    b('Distinguish qui (subject), que (direct object), and où (place and time) fast across TEF items.', 'Distinguer rapidement qui (sujet), que (COD) et où (lieu et temps) dans les exercices du TEF.'),
    [
      b('Tell qui apart from que instantly by looking at the word right after the gap', 'Distinguer instantanément qui et que en observant le mot placé juste après le blanc'),
      b('Use où not only for places but also for time expressions (le jour où, l’année où)', 'Employer où pour le lieu mais aussi pour le temps (le jour où, l’année où)'),
      b('Eliminate redundant pronouns (*l’homme qu’il travaille) in speech and writing', 'Supprimer les pronoms redondants (*l’homme qu’il travaille) à l’oral et à l’écrit'),
    ],
    12,
    [
      exam(
        b('Why relative pronouns decide B1 marks at TEF', 'Pourquoi les relatifs pèsent lourd dès le niveau B1'),
        b(
          'In TEF Compréhension Écrite gap-fills, **qui / que / où / dont** questions punish hasty reading. Meanwhile, in Expression Écrite and Orale, chaining short A2 sentences (*J’ai visité un appartement. Cet appartement a un balcon.*) limits your syntax mark. One clean **qui / que / où** merges them into natural B1 French.',
          'Dans les textes lacunaires du TEF, les pièges sur **qui / que / où / dont** sanctionnent la lecture trop rapide. En expression écrite et orale, enchaîner de petites phrases A2 (*J’ai visité un logement. Ce logement est calme.*) limite la note de syntaxe : un simple pronom relatif hisse aussitôt la phrase au niveau B1.',
        ),
      ),
      card(
        b('Three-second function test: qui, que, où', 'Test en trois secondes : qui, que, où'),
        b(
          'Look directly **after the relative pronoun**:\n- **qui** = followed directly by a **verb** (or object pronoun *me/le/y/en* + verb): *un collègue **qui** aide*, *un collègue **qui** m’aide*.\n- **que / qu’** = followed by a **subject + verb**: *le rapport **que** j’ai envoyé*.\n- **où** = place OR **time moment** (*le quartier **où** j’habite*, *le jour **où** nous sommes arrivés*).',
          'Regardez juste **après le pronom relatif** :\n- **qui** = suivi directement d’un **verbe** (ou d’un pronom complément *me/le/y/en* + verbe) : *un collègue **qui** m’aide*.\n- **que / qu’** = suivi d’un **sujet + verbe** : *le rapport **que** j’ai envoyé*.\n- **où** = lieu OU **moment précis** (*le quartier **où** je vis*, *le jour **où** j’ai déménagé*).',
        ),
        {
          table: {
            head: [b('Pronoun', 'Pronom'), b('Grammar role', 'Fonction'), b('What follows immediately', 'Ce qui suit immédiatement')],
            rows: [
              ['qui', b('Subject', 'Sujet'), b('Verb (qui propose / qui m’aide)', 'Verbe (qui propose / qui m’aide)')],
              ['que / qu’', b('Direct object (COD)', 'Complément d’objet direct'), b('Subject + verb (que tu lis)', 'Sujet + verbe (que tu lis)')],
              ['où', b('Place or time', 'Complément de lieu ou de temps'), b('Subject + verb (où je travaille)', 'Sujet + verbe (où je travaille)')],
            ],
          },
          ex: [
            ['La candidate qui vient d’arriver parle trois langues.', b('The candidate who just arrived speaks three languages.', 'La candidate qui vient d’arriver parle trois langues.')],
            ['L’année où j’ai obtenu mon diplôme, j’ai trouvé un emploi à Québec.', b('The year I earned my degree, I found a job in Québec City.', 'L’année où j’ai obtenu mon diplôme, j’ai trouvé un emploi à Québec.')],
          ],
        },
      ),
      flash(
        b('High-frequency B1 relative frames', 'Structures relatives fréquentes au TEF (B1)'),
        [
          ['le poste qui exige', b('the position that requires', 'sujet + verbe sans répétition')],
          ['le dossier que vous avez déposé', b('the file that you submitted', 'COD placé avant le verbe')],
          ['le jour où j’ai appris', b('the day when I learned', 'où remplace un moment précis (jamais quand)')],
          ['l’entreprise qui nous emploie', b('the company that employs us', 'qui reste sujet même devant nous/me/le')],
          ['les mesures qu’on propose', b('the measures being proposed', 'que s’élide en qu’ devant voyelle ou h muet')],
          ['le quartier où il fait bon vivre', b('the neighbourhood where life is good', 'où indique un lieu')],
        ],
      ),
      doc(
        DOC_SHERBROOKE,
        b('According to the Sherbrooke job ad, what happens every week at the cultural centre?', 'D’après l’offre de Sherbrooke, que se passe-t-il chaque semaine au centre culturel ?'),
        [
          b('Newcomers attend weekly workshops there.', 'Les nouveaux arrivants y suivent des ateliers chaque semaine.'),
          b('Candidates must pass a weekly digital skills exam there.', 'Les candidats doivent y passer un test numérique hebdomadaire.'),
          b('The coordinator recruits volunteers there every Monday.', 'Le coordonnateur y recrute des bénévoles chaque lundi.'),
          b('The city holds public budget meetings there.', 'La ville y organise des réunions budgétaires.'),
        ],
        {
          explain: b('« un centre culturel où les nouveaux arrivants suivent des ateliers chaque semaine » links the place directly with où.', '« Un centre culturel où les nouveaux arrivants suivent des ateliers » précise ce qui s’y déroule.'),
        },
      ),
      mc(
        P.word,
        ['qui', 'que', 'qu’il', 'où'],
        {
          fr: 'C’est une compétence professionnelle ___ me sert tous les jours au bureau.',
          explain: b('« me » is an object pronoun attached to the verb sert; the missing slot is the subject of sert -> qui!', '« Me » est pronom complément devant le verbe « sert » : le sujet manquant est donc « qui » (jamais « qu’il »).'),
        },
      ),
      mc(
        P.word,
        ['où', 'quand', 'que', 'qui'],
        {
          fr: 'Je me souviens parfaitement du matin ___ nous avons reçu notre résidence permanente.',
          explain: b('In French, a specific time noun (le matin, le jour, l’année, l’époque) takes où as a relative pronoun, NEVER quand!', 'Après un nom de temps (le matin, le jour, l’année), le pronom relatif est toujours « où », jamais « quand ».'),
        },
      ),
      sort(
        b('Sort each sentence by the relative pronoun it calls for.', 'Classez chaque phrase selon le pronom relatif attendu.'),
        ['qui (sujet)', 'que / qu’ (COD)', 'où (lieu ou moment)'],
        [
          ['Le train ___ arrive à quai vient d’Ottawa.', 0],
          ['Le formulaire ___ vous venez de remplir est complet.', 1],
          ['La librairie ___ j’achète mes romans ferme à 19 h.', 2],
          ['Voici la collègue ___ m’a montré le logiciel.', 0],
          ['L’été ___ nous avons visité la Gaspésie reste inoubliable.', 2],
          ['Les conseils ___ elle m’a donnés étaient précieux.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour Paul, peux-tu vérifier le contrat ___ je t’ai envoyé hier ? C’est un dossier urgent ___ demande une signature avant 16 h à l’agence ___ tu travailles.',
        [['que'], ['qui'], ['où']],
        {
          choices: [
            ['que', 'qui', 'où'],
            ['qui', 'que', 'dont'],
            ['où', 'que', 'qui'],
          ],
          explain: b('le contrat que je t’ai envoyé (COD), un dossier qui demande (subject), l’agence où tu travailles (place).', '« Que » devant sujet + verbe (je t’ai envoyé), « qui » devant verbe (demande), « où » pour le lieu (l’agence).'),
        },
      ),
      ord(
        P.order,
        'Le quartier où j’ai trouvé ce logement est très calme le soir.',
        {
          tr: b('The neighbourhood where I found this apartment is very quiet in the evening.', 'Le quartier où j’ai trouvé ce logement est très calme le soir.'),
          extra: ['que'],
          explain: b('Le quartier où j’ai trouvé ce logement (subject block) + est très calme le soir.', 'La proposition relative en « où » enrichit le sujet avant le verbe principal « est ».'),
        },
      ),
      pairs(
        b('Match each noun phrase with its grammatically accurate continuation.', 'Associez chaque groupe nominal à la suite relative qui convient.'),
        [
          ['L’entreprise', 'qui recrute trente techniciens en juin.'],
          ['Le rapport', 'que le directeur a relu ce matin.'],
          ['L’année', 'où notre école a ouvert ses portes.'],
          ['La collègue', 'qui nous accompagne à la réunion.'],
          ['Les clés', 'que tu avais posées sur la table.'],
        ],
        true,
      ),
      say(
        'Le jour où j’ai commencé ce travail, l’équipe qui m’a accueilli était très chaleureuse.',
        b('The day I started this job, the team that welcomed me was very warm.', 'Le jour où j’ai commencé ce travail, l’équipe qui m’a accueilli était très chaleureuse.'),
        { tip: b('Keep a clear link between « Le jour où » and the second clause starting at « l’équipe qui ».', 'Marquez nettement le découpage entre la proposition de temps et le sujet principal.') },
      ),
    ],
    [
      b('Check the word right after the gap: a verb means qui; a new subject + verb means que; a place or time noun means où.', 'Regardez juste après le blanc : un verbe appelle qui ; un nouveau sujet + verbe appelle que ; un lieu ou un moment appelle où.'),
      b('Object pronouns before the verb (qui m’aide, qui le sait) still require subject qui, never que.', 'Les pronoms compléments devant le verbe (qui m’aide, qui l’a vu) n’empêchent pas d’utiliser le sujet qui.'),
      b('Never use quand as a relative pronoun after le jour, l’année, or le moment: always use où.', 'Après le jour, le mois ou l’année, employez toujours où, jamais quand.'),
    ],
    [
      ['le coordonnateur', b('coordinator', 'personne qui organise un service ou projet')],
      ['les nouveaux arrivants', b('newcomers / new immigrants', 'personnes arrivées récemment dans un pays')],
      ['actualiser', b('to update', 'mettre à jour')],
      ['le couloir réservé', b('dedicated transit/bus lane', 'voie réservée aux autobus ou vélos')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-07-l2-dont-mastery', 'tef26-gr-07-l2-maitriser-dont'],
    b('Mastering dont (and Beating the “que” Trap)', 'Maîtriser dont et éviter le piège du « que »'),
    b('Recognize verbs, adjectives, and nouns built with de so dont becomes effortless in TEF gap-fills and speaking.', 'Reconnaître les verbes, adjectifs et noms construits avec de pour maîtriser dont sans hésiter.'),
    [
      b('Spot the hidden preposition de inside relative clauses (avoir besoin de, parler de, être fier de)', 'Repérer la préposition de cachée derrière un verbe, un adjectif ou un nom'),
      b('Avoid repeating « en » or « de lui » inside a dont clause', 'Éviter le pléonasme (« *dont j’en ai besoin », « *dont je parle de lui »)'),
      b('Express possession and part-whole links naturally with dont (un pays dont la culture…)', 'Exprimer l’appartenance avec dont (une ville dont les parcs sont célèbres)'),
    ],
    12,
    [
      trap(
        b('The #1 B1 relative trap: putting “que” instead of “dont”', 'Le piège B1 n° 1 : mettre « que » à la place de « dont »'),
        b(
          'English speakers naturally say *"the book that I need"* and translate literally into `*le livre que j’ai besoin`. In French, **avoir besoin de** requires **dont**: **le livre dont j’ai besoin**. Even worse: never add *en* or *de lui* afterwards (*dont j’en parle -> WRONG)!',
          'Par calque ou précipitation, beaucoup écrivent `*le livre que j’ai besoin`. Or on dit **avoir besoin DE**, donc **le livre dont j’ai besoin**. Autre piège fréquent : ne rajoutez jamais *en* ou *de lui* après dont (*dont j’en ai besoin -> FAUX) !',
        ),
      ),
      tip(
        b('The 2-second “DE” reconstruction trick', 'L’astuce imparable du « DE » en deux secondes'),
        b(
          'Isolate the second half of the sentence and put the noun back at the end:\n- *Voici l’attestation ___ j’ai besoin.* -> *J’ai besoin **DE** cette attestation.* -> **dont**!\n- *Une région ___ les hivers sont longs.* -> *Les hivers **DE** cette région sont longs.* -> **dont**!\n- *Un collègue ___ je suis très fier.* -> *Je suis très fier **DE** ce collègue.* -> **dont**!',
          'Isolez la fin de la phrase et replacez le nom à la fin :\n- *Voici l’attestation ___ j’ai besoin.* -> *J’ai besoin **DE** cette attestation.* -> **dont** !\n- *Une ville ___ les hivers sont longs.* -> *Les hivers **DE** cette ville sont longs.* -> **dont** !\n- *Un collègue ___ je suis fier.* -> *Je suis fier **DE** ce collègue.* -> **dont** !',
        ),
      ),
      flash(
        b('Essential TEF expressions built with de -> dont', 'Expressions clés suivies de « de » -> dont'),
        [
          ['avoir besoin de -> dont', b('to need (le document dont j’ai besoin)', 'avoir nécessité de quelque chose')],
          ['parler de -> dont', b('to talk about (le sujet dont on parle)', 'évoquer un thème ou une personne')],
          ['être satisfait(e) de -> dont', b('to be satisfied with', 'être content d’un service ou résultat')],
          ['se souvenir de -> dont', b('to remember', 'garder en mémoire')],
          ['disposer de -> dont', b('to have available / at one’s disposal', 'posséder ou pouvoir utiliser')],
          ['se plaindre de -> dont', b('to complain about', 'exprimer son mécontentement au sujet de')],
        ],
      ),
      mc(
        P.word,
        ['dont', 'que', 'duquel', 'qui'],
        {
          fr: 'Veuillez joindre le certificat de résidence ___ la mairie aura besoin pour ouvrir votre dossier.',
          explain: b('On a besoin DE ce certificat -> dont (never duquel without a preceding preposition like près de / à côté de).', 'On dit « avoir besoin DE » : le pronom relatif simple est « dont ».'),
        },
      ),
      mc(
        P.form,
        [
          'C’est une municipalité dont les transports nocturnes restent très appréciés.',
          'C’est une municipalité que ses transports nocturnes restent très appréciés.',
          'C’est une municipalité dont ses transports nocturnes restent très appréciés.',
          'C’est une municipalité où les transports nocturnes en sont appréciés.',
        ],
        {
          fr: 'Choisissez la phrase correcte pour exprimer l’appartenance (« les transports de cette municipalité »).',
          explain: b('Dont + definite article (dont les transports), NEVER *dont ses transports!', 'On utilise « dont » + article défini (dont les transports), jamais « dont ses » !'),
        },
      ),
      hear(
        'Bonjour monsieur Tremblay, ici le service de l’immigration. Votre demande avance bien, mais il nous manque une lettre d’attestation d’emploi dont nous avons absolument besoin avant vendredi pour finaliser la vérification.',
        b('Why is the immigration service contacting Mr. Tremblay?', 'Pourquoi le service de l’immigration contacte-t-il M. Tremblay ?'),
        [
          b('They still need an employment confirmation letter before Friday.', 'Il leur manque une attestation d’emploi dont ils ont besoin avant vendredi.'),
          b('His application was rejected because he missed Friday’s deadline.', 'Sa demande a été refusée faute d’avoir envoyé son dossier vendredi.'),
          b('He forgot to sign his bank statement inside the file.', 'Il a oublié de signer son relevé bancaire dans le dossier.'),
          b('He can pick up his final permit on Friday morning.', 'Il pourra retirer son permis définitif vendredi matin.'),
        ],
        {
          timer: 35,
          voice: 'f',
          explain: b('« il nous manque une lettre… dont nous avons absolument besoin avant vendredi » signals a missing required document.', '« Dont nous avons absolument besoin avant vendredi » indique la pièce manquante.'),
        },
      ),
      gap(
        P.completeText,
        'La collecte sélective ___ la ville organise chaque mardi est un service ___ les habitants sont satisfaits, même si certains bacs ___ on dispose restent trop petits.',
        [['que'], ['dont'], ['dont']],
        {
          choices: [
            ['que', 'dont', 'qui'],
            ['dont', 'que', 'où'],
            ['dont', 'que', 'qui'],
          ],
          explain: b('organiser quelque chose (COD -> que); être satisfait DE (dont); disposer DE (dont).', '« Organiser » prend un COD (que) ; « être satisfait de » et « disposer de » appellent tous deux « dont ».'),
        },
      ),
      sort(
        b('Sort each verb or expression into Calls for dont (uses de) or Calls for que (direct object).', 'Classez selon la construction : appelle dont (avec de) ou appelle que (COD direct).'),
        [b('Calls for dont (verb/adj + de)', 'Appelle dont (+ de)'), b('Calls for que (direct object)', 'Appelle que (COD direct)')],
        [
          ['avoir envie de', 0],
          ['recommander', 1],
          ['être responsable de', 0],
          ['organiser', 1],
          ['profiter de', 0],
          ['signer', 1],
        ],
      ),
      ord(
        P.order,
        'La formation dont je vous ai parlé hier commence lundi prochain.',
        {
          tr: b('The training course I told you about yesterday starts next Monday.', 'La formation dont je vous ai parlé hier commence lundi prochain.'),
          extra: ['que'],
          explain: b('Parler DE une formation -> La formation dont je vous ai parlé hier.', 'On parle DE quelque chose : « dont » remplace « de la formation ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['se plaindre de', b('to complain about', 'exprimer son mécontentement')],
          ['bénéficier de', b('to benefit from', 'profiter d’un avantage')],
          ['disposer de', b('to have available', 'avoir à sa disposition')],
          ['se méfier de', b('to be wary of / distrust', 'rester prudent face à')],
          ['être fier / fière de', b('to be proud of', 'ressentir de la fierté pour')],
        ],
      ),
      dict(
        'Les informations dont nous avons besoin figurent sur le formulaire.',
        {
          voice: 'm',
          hint: b('Notice plural Les informations + dont nous avons besoin + figurent.', 'Attention aux accords du pluriel : « Les informations… figurent ».'),
        },
      ),
    ],
    [
      b('Use dont whenever the underlying verb, adjective, or noun uses de (avoir besoin de, fier de, le titre de).', 'Employez dont dès que le verbe, l’adjectif ou le nom se construit avec de.'),
      b('With possession (dont les rues, dont le directeur), keep the definite article le/la/les and never use mon/son/leur.', 'Pour l’appartenance, gardez l’article défini après dont (dont le tarif, dont les horaires), jamais son/leur.'),
      b('Never double up dont with en or de lui in the same relative clause.', 'Ne répétez jamais en ou de lui dans une proposition déjà introduite par dont.'),
    ],
    [
      ['une attestation', b('a certificate / confirmation letter', 'document officiel confirmant un fait')],
      ['la collecte sélective', b('curbside recycling collection', 'ramassage des déchets triés')],
      ['disposer de', b('to have at one’s disposal', 'avoir sous la main, pouvoir utiliser')],
      ['un bac', b('a bin / container', 'récipient de collecte')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-07-l3-ce-qui-lequel', 'tef26-gr-07-l3-ce-qui-et-lequel'],
    b('Indefinite ce qui / ce que / ce dont & Preposition + lequel', 'Ce qui, ce que, ce dont et préposition + lequel'),
    b('Upgrade opinions and formal letters using ce qui / ce que / ce dont alongside prepositional relatives (lequel, auquel, duquel).', 'Enrichir argumentations et lettres formelles avec ce qui, ce que, ce dont et les relatifs composés (lequel, auquel, duquel).'),
    [
      b('Introduce abstract ideas or opinions cleanly with ce qui, ce que, and ce dont', 'Introduire idées générales et opinions avec ce qui, ce que et ce dont'),
      b('Choose lequel / laquelle / lesquels / lesquelles after prepositions (pour, dans, sur, avec)', 'Accorder lequel / laquelle / lesquels / lesquelles après une préposition pour les choses'),
      b('Use the mandatory contractions auquel, auxquels, auxquelles and duquel after à / de phrases', 'Maîtriser les contractions obligatoires auquel, auxquels, auxquelles et duquel'),
    ],
    13,
    [
      card(
        b('Two B1/B2 upgrades: ce… and preposition + lequel', 'Deux outils B1/B2 : ce… et préposition + lequel'),
        b(
          '1. **When there is no specific noun** ("what"), start with **ce**:\n- **ce qui** (+ verb): ***Ce qui** compte, c’est la sécurité.*\n- **ce que** (+ subject + verb): ***Ce que** je propose est réaliste.*\n- **ce dont** (+ *de* phrase): ***Ce dont** nous manquons, c’est de temps.*\n2. **After a preposition** (*dans, sur, pour, avec, à, de*) referring to **things**, use **lequel** (agreeing in gender/number) and contract **à + lequel -> auquel / auxquels / auxquelles**: *la raison **pour laquelle***, *le projet **auquel** je participe*. (For **people**, prefer **qui**: *la collègue **avec qui** je travaille*.)',
          '1. **Sans nom précis devant** (« la chose qui/que/dont »), employez **ce** :\n- **ce qui** (+ verbe) : ***Ce qui** m’inquiète, c’est le coût.*\n- **ce que** (+ sujet + verbe) : ***Ce que** vous dites est juste.*\n- **ce dont** (+ verbe/nom avec *de*) : ***Ce dont** la ville a besoin…*\n2. **Après une préposition** (*dans, sur, pour, avec, à*) pour une **chose**, accordez **lequel / laquelle / lesquels / lesquelles** et contractez **à + lequel -> auquel / auxquels / auxquelles** (*la raison **pour laquelle***, *les règles **auxquelles** on obéit*). Pour une **personne**, préférez **qui** (*le collègue **avec qui** je collabore*).',
        ),
        {
          table: {
            head: [b('Gender / Number', 'Genre / Nombre'), b('Basic (avec / pour / dans)', 'Simple (avec / pour / dans)'), b('After à (à + lequel)', 'Avec à (à + lequel)')],
            rows: [
              [b('Masc. singular', 'Masc. singulier'), 'lequel', 'auquel'],
              [b('Fem. singular', 'Fém. singulier'), 'laquelle', 'à laquelle'],
              [b('Masc. plural', 'Masc. pluriel'), 'lesquels', 'auxquels'],
              [b('Fem. plural', 'Fém. pluriel'), 'lesquelles', 'auxquelles'],
            ],
          },
        },
      ),
      flash(
        b('Persuasive & formal frames with ce… and lequel', 'Tournures d’opinion et formelles avec ce… et lequel'),
        [
          ['Ce qui est préoccupant, c’est…', b('What is concerning is…', 'mise en relief fréquente en section B')],
          ['Ce dont nous avons besoin, c’est…', b('What we need is…', 'besoin DE quelque chose -> ce dont')],
          ['la raison pour laquelle', b('the reason why / for which', 'pour + féminin singulier = pour laquelle')],
          ['le projet auquel je collabore', b('the project I am collaborating on', 'collaborer à + projet -> auquel')],
          ['les conditions dans lesquelles', b('the conditions under which', 'dans + féminin pluriel -> dans lesquelles')],
          ['la collègue sur qui je compte', b('the colleague whom I rely on', 'personne après préposition -> qui')],
        ],
      ),
      doc(
        DOC_LAVAL,
        b('According to Marc-André Bouchard’s letter, what discourages commuters the most?', 'Selon la lettre de Marc-André Bouchard, qu’est-ce qui décourage le plus les usagers ?'),
        [
          b('Unpredictable bus delays during rush hours', 'Les retards imprévus aux heures de pointe'),
          b('High monthly transit ticket prices in Laval', 'Les tarifs mensuels jugés trop chers à Laval'),
          b('The lack of weekend bus routes on the main boulevard', 'Le manque d’autobus la fin de semaine sur le boulevard'),
          b('Unclear bus schedules published in autumn', 'Les horaires peu lisibles publiés à l’automne'),
        ],
        {
          timer: 45,
          explain: b('« Ce qui décourage surtout les travailleurs, ce ne sont pas les tarifs, mais les retards imprévus… » uses ce qui to spotlight the exact cause.', '« Ce qui décourage surtout les travailleurs… mais les retards imprévus » met exactement la cause en relief.'),
        },
      ),
      hear(
        'Allô madame, c’est Karim au 404. Depuis l’orage d’hier, l’eau entre par la petite fenêtre du salon, celle par laquelle passe aussi un courant d’air glacé. Ce dont j’aurais surtout besoin cette semaine, c’est du passage rapide d’un technicien pour refaire le joint.',
        b('What does Karim specifically ask for this week?', 'Que demande précisément Karim pour cette semaine ?'),
        [
          b('A technician to come quickly and reseal the living-room window.', 'Le passage rapide d’un technicien pour refaire le joint de la fenêtre.'),
          b('A full replacement of every window in apartment 404.', 'Le remplacement complet de toutes les fenêtres du 404.'),
          b('An electric heater while waiting for the landlord to return.', 'Un chauffage d’appoint en attendant le retour du propriétaire.'),
          b('A partial rent reduction because of yesterday’s storm.', 'Une réduction de loyer suite à l’orage d’hier.'),
        ],
        {
          timer: 40,
          voice: 'm2',
          explain: b('« Ce dont j’aurais surtout besoin cette semaine, c’est du passage rapide d’un technicien… » clearly states his priority.', '« Ce dont j’aurais surtout besoin… c’est du passage rapide d’un technicien » exprime sa demande précise.'),
        },
      ),
      dlg(
        b('Phone inquiry: Language course registration (TEF Oral A style)', 'Appel téléphonique : inscription à un cours (style EO section A)'),
        b('You are calling a municipal centre in Montréal to check exact details about registering for a French workshop.', 'Vous appelez un centre municipal à Montréal pour vérifier les modalités d’inscription à un atelier de français.'),
        [['Candidate', 'f'], ['Conseiller', 'm']],
        [
          [0, 'Bonjour monsieur, je vous appelle au sujet de l’atelier du soir pour lequel je souhaite déposer ma candidature.', 'Hello sir, I am calling regarding the evening workshop for which I wish to submit my application.'],
          [1, 'Bonjour ! Bien sûr, dites-moi ce que vous aimeriez savoir.', 'Hello! Of course, tell me what you would like to know.'],
          [0, {
            options: [
              'Pourriez-vous m’indiquer le service auquel je dois envoyer mes justificatifs et ce qu’il faut joindre au dossier ?',
              'Pourriez-vous m’indiquer le service que je dois envoyer mes justificatifs et qu’est-ce qu’il faut joindre ?',
              'Pourriez-vous m’indiquer le service dont je dois envoyer mes justificatifs et ce qui il faut joindre ?',
            ],
            explain: b('On envoie À un service -> le service auquel; indirect question uses ce qu’il faut (never qu’est-ce qu’).', 'On envoie À un service -> « auquel » ; l’interrogation indirecte exige « ce qu’il faut ».'),
          }],
          [1, 'Vous pouvez tout déposer au comptoir d’accueil, celui devant lequel se trouve la borne verte.', 'You can drop everything off at the reception desk, the one in front of which the green kiosk stands.'],
          [0, {
            options: [
              'Parfait ! Une dernière question : quels sont les critères sur lesquels vous vous basez pour former les groupes ?',
              'Parfait ! Quels sont les critères sur dont vous vous basez pour former les groupes ?',
              'Parfait ! Quels sont les critères avec qui vous vous basez pour former les groupes ?',
            ],
            explain: b('Se baser sur des critères (m. pl.) -> sur lesquels.', '« Les critères » (masc. pl.) après « sur » donne « sur lesquels ».'),
          }],
        ],
        true,
      ),
      mc(
        P.form,
        ['à laquelle', 'où', 'dont', 'auquel'],
        {
          fr: 'La réunion d’équipe ___ nous avons assisté ce matin portait sur les nouveaux horaires.',
          explain: b('On assiste À une réunion (f. sg.) -> à laquelle! (Remember: assister à never uses où or dont.)', 'On dit « assister À » une réunion (féminin singulier) : donc « à laquelle ».'),
        },
      ),
      mc(
        P.form,
        ['Ce dont', 'Ce qui', 'Ce que', 'Lequel'],
        {
          fr: '___ je suis convaincu, c’est que cette mesure améliorera la vie du quartier.',
          explain: b('On est convaincu DE quelque chose -> Ce dont je suis convaincu!', 'On est convaincu DE quelque chose : il faut donc « Ce dont ».'),
        },
      ),
      gap(
        P.completeText,
        'Voici la stratégie ___ notre service s’appuie depuis janvier. Les objectifs ___ nous devons répondre sont ambitieux, mais ___ nous rassure, c’est le soutien de l’équipe.',
        [['sur laquelle'], ['auxquels'], ['ce qui']],
        {
          choices: [
            ['sur laquelle', 'sur lequel', 'dont'],
            ['auxquels', 'à lesquels', 'dont'],
            ['ce qui', 'ce que', 'ce dont'],
          ],
          explain: b('s’appuyer sur la stratégie (f. sg.) -> sur laquelle; répondre aux objectifs (m. pl.) -> auxquels; subject before verb rassure -> ce qui.', 'S’appuyer sur + fém. sg. (sur laquelle), répondre à + masc. pl. (auxquels), sujet du verbe « rassure » (ce qui).'),
        },
      ),
      ord(
        P.order,
        'C’est précisément la raison pour laquelle nous proposons cette solution.',
        {
          tr: b('That is precisely the reason why we are proposing this solution.', 'C’est précisément la raison pour laquelle nous proposons cette solution.'),
          extra: ['dont'],
          explain: b('« la raison pour laquelle » is one of the cleanest formal connectors for TEF Section B!', '« La raison pour laquelle » est une tournure formelle très appréciée en section B.'),
        },
      ),
      say(
        'Ce qui compte avant tout, c’est de trouver une solution durable à laquelle chacun puisse adhérer.',
        b('What matters above all is finding a lasting solution that everyone can support.', 'Ce qui compte avant tout, c’est de trouver une solution durable à laquelle chacun puisse adhérer.'),
        { tip: b('Give gentle emphasis to « Ce qui compte » and pause briefly before « c’est de ».', 'Appuyez légèrement sur « Ce qui compte avant tout » avant une brève pause.') },
      ),
      pairs(
        b('Match each verb + preposition with its compound relative pronoun (for masculine singular « le projet »).', 'Associez chaque verbe à sa construction relative avec « le projet » (masc. sing.).'),
        [
          ['participer à ce projet', 'le projet auquel je participe'],
          ['compter sur ce projet', 'le projet sur lequel je compte'],
          ['être responsable de ce projet', 'le projet dont je suis responsable'],
          ['réussir grâce à ce projet', 'le projet grâce auquel je réussis'],
          ['travailler pour ce projet', 'le projet pour lequel je travaille'],
        ],
        true,
      ),
    ],
    [
      b('Use ce qui (+ verb), ce que (+ subject + verb), and ce dont (+ de expression) to summarize abstract ideas cleanly.', 'Employez ce qui (+ verbe), ce que (+ sujet + verbe) et ce dont (+ expression avec de) pour structurer vos idées.'),
      b('Never write *à lequel or *à lesquels: always contract to auquel, auxquels, auxquelles (and keep à laquelle intact).', 'Ne dites jamais *à lequel ou *à lesquels : contractez en auquel, auxquels, auxquelles (mais gardez à laquelle).'),
      b('After a preposition (avec, pour, chez, sur), prefer qui for people and lequel/laquelle for things.', 'Après une préposition, employez plutôt qui pour une personne et lequel / laquelle pour une chose.'),
    ],
    [
      ['la borne', b('self-service kiosk / terminal', 'appareil interactif d’accueil ou de paiement')],
      ['le joint', b('seal / weatherstripping', 'garniture assurant l’étanchéité d’une fenêtre')],
      ['les modalités', b('terms / registration procedures', 'conditions pratiques d’inscription')],
      ['préoccupant(e)', b('concerning / worrying', 'qui cause de l’inquiétude')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-07-l4-synthesis-workshop', 'tef26-gr-07-l4-atelier-phrases-complexes'],
    b('Complex Sentences Workshop & Participle Agreement', 'Atelier de synthèse et accord après « que »'),
    b('Merge choppy sentences smoothly, apply past participle agreement after que, and draft a fluent Section B paragraph.', 'Fusionner des phrases courtes, accorder le participe passé après que et rédiger un paragraphe fluide de section B.'),
    [
      b('Merge pairs of simple sentences using the exact relative pronoun with zero repetition', 'Réunir deux phrases simples avec le pronom relatif juste sans répétition'),
      b('Apply gender and plural agreement to past participles preceded by que / qu’', 'Accorder correctement le participe passé lorsque le COD précède grâce à que / qu’'),
      b('Write an 85-125 word persuasive paragraph featuring at least three varied relative pronouns', 'Rédiger un paragraphe argumentatif (85 à 125 mots) intégrant au moins trois relatifs variés'),
    ],
    13,
    [
      tip(
        b('Combine choppy pairs and remember the “que” agreement rule', 'Fusionner deux phrases courtes et accorder après « que »'),
        b(
          'In TEF writing, turning two short sentences into one earns immediate syntactic credit, provided you keep **agreement after que**:\n- *Vous avez envoyé **des lettres**. Elles sont arrivées.* -> *Les lettres **que** vous avez **envoyées** sont arrivées.*\n- **Caution with dont**: NEVER make a past participle agree after **dont** (*Les démarches **dont** elle a **parlé*** - NO `-es` because *parlé de* is indirect!).',
          'En expression écrite, fusionner deux phrases courtes valorise votre syntaxe, à condition de penser à l’**accord après que** :\n- *Les démarches **qu’**elle a **effectuées*** (fém. pl. -> `-ées`).\n- **Attention avec dont** : jamais d’accord du participe après **dont** (*Les démarches **dont** elle a **parlé*** -> invariable !).',
        ),
      ),
      doc(
        DOC_ONBOARDING,
        b('According to the HR onboarding email, where will the orientation session take place?', 'D’après le courriel d’accueil, où se tiendra la séance d’information ?'),
        [
          b('On the third floor, directly across from the elevators', 'Au troisième étage, juste en face des ascenseurs'),
          b('At the payroll office on the ground floor before 9:00 a.m.', 'Au service de la paie au rez-de-chaussée avant 9 h'),
          b('Inside the room where original pay slips are stored', 'Dans la salle où sont conservés les originaux de paie'),
          b('Online using the link attached inside the guide', 'En ligne grâce au lien inséré dans le guide'),
        ],
        {
          timer: 45,
          explain: b('« La salle dans laquelle se tiendra la séance d’information se trouve au troisième étage, juste en face des ascenseurs. »', 'La proposition « dans laquelle » définit exactement la salle concernée.'),
        },
      ),
      hear(
        'Chers résidents du quartier Saint-Sauveur, la pétition que plus de six cents familles ont signée le mois dernier a enfin porté ses fruits. Dès cet été, le parc municipal dans lequel vos enfants jouent bénéficiera de nouveaux bancs ombragés et d’une fontaine dont l’installation débutera dès lundi.',
        b('What new feature is being installed starting Monday in Saint-Sauveur park?', 'Quel nouvel équipement commencera à être installé dès lundi au parc de Saint-Sauveur ?'),
        [
          b('A drinking fountain (alongside new shaded benches for summer)', 'Une fontaine (en plus de bancs ombragés prévus pour l’été)'),
          b('A fenced dog area funded by six hundred residents', 'Un parc à chiens clôturé financé par six cents habitants'),
          b('A bicycle path running around the municipal park', 'Une piste cyclable faisant le tour du parc municipal'),
          b('Evening lighting near the children’s playground', 'Un éclairage nocturne près des jeux pour enfants'),
        ],
        {
          timer: 45,
          voice: 'f2',
          explain: b('« une fontaine dont l’installation débutera dès lundi » matches the Monday start date.', '« Une fontaine dont l’installation débutera dès lundi » précise la date de début.'),
        },
      ),
      mc(
        P.form,
        [
          'Les preuves de résidence que le candidat a jointes à son dossier sont toutes récentes.',
          'Les preuves de résidence que le candidat a joint à son dossier sont toutes récentes.',
          'Les preuves de résidence dont le candidat a jointes à son dossier sont toutes récentes.',
          'Les preuves de résidence qu’il a joint le candidat à son dossier sont récentes.',
        ],
        {
          fr: 'Choisissez la phrase respectant à la fois le bon pronom relatif et l’accord exact.',
          explain: b('Joindre quelque chose (COD) -> que; les preuves (f. pl.) precedes a jointes -> -es!', 'On joint quelque chose (COD -> que) ; « les preuves » (fém. pl.) impose l’accord « jointes ».'),
        },
      ),
      gap(
        P.completeText,
        'Le télétravail est une organisation ___ séduit de nombreux salariés, mais les tâches ___ les équipes restent responsables exigent des outils numériques fiables ___ elles doivent pouvoir se fier chaque matin.',
        [['qui'], ['dont'], ['auxquels']],
        {
          choices: [
            ['qui', 'que', 'où'],
            ['dont', 'que', 'lesquelles'],
            ['auxquels', 'auxquelles', 'dont'],
          ],
          explain: b('qui séduit (subject); être responsable DE -> dont; se fier À des outils (m. pl.) -> auxquels.', 'Sujet de « séduit » (qui), « être responsable de » (dont), « se fier à des outils » masc. pl. (auxquels).'),
        },
      ),
      sort(
        b('Sort each sentence into Grammatically accurate or Pronoun / agreement error.', 'Classez chaque phrase : syntaxe et accord exacts ou erreur de pronom / d’accord.'),
        [b('Grammatically accurate', 'Correct et naturel'), b('Pronoun / agreement error', 'Erreur de pronom ou d’accord')],
        [
          ['Les mesures qu’elle a proposées ont convaincu le conseil.', 0],
          ['Les mesures dont elle a parlées ont convaincu le conseil.', 1],
          ['L’entreprise dans laquelle j’ai fait mon stage m’a embauché.', 0],
          ['L’entreprise que j’ai besoin pour mon projet vient de fermer.', 1],
          ['Ce dont notre quartier manque vraiment, c’est d’espaces verts.', 0],
          ['Le quartier quand je suis né a beaucoup changé depuis dix ans.', 1],
        ],
      ),
      ord(
        P.order,
        'Les arguments sur lesquels repose votre article méritent d’être nuancés.',
        {
          tr: b('The arguments on which your article is based deserve to be nuanced.', 'Les arguments sur lesquels repose votre article méritent d’être nuancés.'),
          extra: ['dont'],
          explain: b('Reposer SUR des arguments (m. pl.) -> sur lesquels; clean Section B opening sentence!', 'On repose SUR des arguments (masc. pl.) : « sur lesquels ». Excellente accroche de section B.'),
        },
      ),
      dict(
        'La proposition à laquelle vous faites allusion pose plusieurs difficultés.',
        {
          voice: 'f',
          hint: b('Faire allusion à -> à laquelle (f. sg.). Watch double l in allusion.', 'Pensez à « faire allusion à » (à laquelle) et aux deux « l » de « allusion ».'),
        },
      ),
      write(
        b('Guided Section B Task: Library Opening Hours (85-125 words)', 'Atelier Section B : horaires de la bibliothèque (85-125 mots)'),
        b('Write one persuasive reader-letter paragraph (85-125 words) supporting extending municipal library hours on weeknights until 8:00 p.m. Include at least three distinct relative pronouns (e.g., dont, pour laquelle / auxquels, où, ce qui).', 'Rédigez un paragraphe argumentatif de courrier des lecteurs (85 à 125 mots) pour défendre l’ouverture de la bibliothèque municipale jusqu’à 20 h en semaine. Utilisez au moins trois pronoms relatifs variés (par exemple dont, pour laquelle / auxquels, où, ce qui).'),
        85,
        125,
        [
          b('Formal persuasive reader-letter tone (Madame, Monsieur, …)', 'Ton formel et nuancé de courrier des lecteurs'),
          b('At least 3 distinct relative pronouns used accurately without redundancy', 'Au moins 3 pronoms relatifs différents sans faute ni répétition'),
          b('Concrete residents/students example + 85-125 words', 'Exemple concret d’usagers et longueur respectée (85-125 mots)'),
        ],
        'Madame, Monsieur, la fermeture précoce de notre bibliothèque municipale pénalise de nombreux habitants qui travaillent tard ou étudient le soir. C’est pourquoi j’appuie pleinement la proposition pour laquelle votre journal s’est engagé hier. L’établissement offre des ressources numériques et un calme précieux dont les familles et les étudiants ont réellement besoin. Prolonger l’ouverture jusqu’à vingt heures en semaine créerait un lieu d’apprentissage où chacun pourrait progresser à son rythme. Ce qui manque le plus dans notre quartier, ce sont précisément ces espaces publics gratuits auxquels tout le monde peut accéder librement après la journée de travail.',
        {
          phrases: ['la proposition pour laquelle…', 'un calme précieux dont…', 'un lieu d’apprentissage où…', 'Ce qui manque le plus…', 'ces espaces… auxquels…'],
          modelNote: b('Five clean relative structures (qui, pour laquelle, dont, où, ce qui, auxquels) turn a single paragraph into fluent B1/B2 persuasion.', 'Cinq relatifs variés (qui, pour laquelle, dont, où, ce qui, auxquels) donnent au paragraphe un relief B1/B2 naturel.'),
        },
      ),
      say(
        'Le programme auquel je participe répond exactement aux objectifs dont nous avons discuté.',
        b('The program I am participating in matches the exact goals we discussed.', 'Le programme auquel je participe répond exactement aux objectifs dont nous avons discuté.'),
        { tip: b('Pronounce « auquel » cleanly and avoid dropping « dont » before « nous ».', 'Articulez bien « auquel » et marquez nettement « dont nous avons discuté ». ') },
      ),
      pairs(
        b('Match each pair of short A2 sentences with its unified B1 complex version.', 'Associez chaque duo de phrases simples à sa version complexe B1.'),
        [
          ['J’ai lu un article. Il parle du logement.', 'J’ai lu un article qui parle du logement.'],
          ['C’est un outil. J’ai besoin de cet outil.', 'C’est un outil dont j’ai besoin.'],
          ['Voilà le bureau. J’y travaille le mardi.', 'Voilà le bureau où je travaille le mardi.'],
          ['Ce sont des règles. On doit obéir à ces règles.', 'Ce sont des règles auxquelles on doit obéir.'],
        ],
        true,
      ),
    ],
    [
      b('Agree the past participle with feminine/plural nouns only when preceded by direct-object que / qu’, never after dont.', 'Accordez le participe passé après le COD « que », jamais après « dont » (qui remplace de).'),
      b('Combine two short sentences at every opportunity in EE and EO to demonstrate B1/B2 syntactic range.', 'Fusionnez deux propositions simples dès que possible à l’écrit et à l’oral pour montrer votre maîtrise B1/B2.'),
      b('Verify the verb’s preposition (participer à -> auquel, se baser sur -> sur lequel) before writing.', 'Identifiez toujours la préposition du verbe (participer à, reposer sur) avant de choisir votre pronom.'),
    ],
    [
      ['porter ses fruits', b('to bear fruit / pay off', 'donner enfin des résultats concrets')],
      ['la pétition', b('petition', 'texte signé collectivement pour demander une mesure')],
      ['faire allusion à', b('to allude / refer to', 'évoquer indirectement')],
      ['ombragé(e)', b('shaded / shady', 'protégé du soleil par des arbres')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-07-l5-devoir-note', 'tef26-gr-07-l5-devoir-note-relatifs'],
    b('Graded TEF Assignment: Relative Pronouns', 'Devoir noté type TEF : pronoms relatifs'),
    b('Complete a timed TEF B1 test covering municipal notices, single-play listening, tricky gap-fills, and dictation.', 'Réaliser un devoir noté chronométré type TEF B1 : règlements, écoutes uniques, textes lacunaires et dictée.'),
    [
      b('Identify exact referents in dense administrative notices and press articles', 'Identifier avec précision les antécédents dans les avis et articles de presse'),
      b('Solve timed qui / que / dont / où / lequel / ce… traps with 0 hesitation', 'Résoudre sous chrono les pièges classiques sur qui, que, dont, où, lequel et ce…'),
      b('Synthesize reading, single-play listening, and dictation accurately', 'Valider la synthèse lecture, écoute unique et dictée de fin de module'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Relative Pronouns', 'Devoir noté type TEF : pronoms relatifs'),
        b(
          'Simulate real 2026 TEF pacing:\n- **Reading items**: 45-55 s suggested timers.\n- **Listening clips**: single-play simulation (40-45 s timer).\n- **Zero negative marking**: always eliminate impossible prepositions first and commit cleanly!',
          'Mettez-vous dans les conditions réelles du TEF 2026 :\n- **Lecture (CE)** : repères de 45 à 55 s.\n- **Écoute (CO)** : écoute unique simulée (40 à 45 s).\n- **Aucune pénalité** pour mauvaise réponse : éliminez d’abord la mauvaise préposition et validez !',
        ),
      ),
      doc(
        DOC_LONGUEUIL,
        b('According to the Longueuil park notice, what must be attached to the application form?', 'Selon l’avis de la ville de Longueuil, que faut-il joindre au formulaire de demande ?'),
        [
          b('Two proofs of address', 'Deux preuves de domicile'),
          b('A membership card from the local association', 'Une carte de membre de l’association locale'),
          b('A signed agreement from neighbours on the street', 'Un accord signé des voisins du secteur'),
          b('A confirmation receipt dated before April 15', 'Un reçu de confirmation daté d’avant le 15 avril'),
        ],
        {
          timer: 45,
          explain: b('« Le formulaire auquel doivent être jointes deux preuves de domicile… » directly specifies what accompanies the form.', '« Le formulaire auquel doivent être jointes deux preuves de domicile » répond exactement à la question.'),
        },
      ),
      hear(
        'Bonjour, ici Marc Girard du boulevard René-Lévesque. Le lampadaire situé à l’intersection où les enfants traversent chaque matin ne s’allume plus depuis trois jours. J’ai appelé le service municipal auquel notre secteur est rattaché, et on m’a promis qu’une équipe passerait dès demain matin.',
        b('What problem is Marc Girard reporting, and what did the municipal service promise?', 'Quel problème signale Marc Girard et qu’a promis le service municipal ?'),
        [
          b('A broken streetlight at the school crossing; a crew will come tomorrow morning.', 'Un lampadaire en panne au passage des enfants ; une équipe passera demain matin.'),
          b('A broken traffic light; repairs will begin next week.', 'Un feu de circulation en panne ; la réparation aura lieu la semaine prochaine.'),
          b('Poor sidewalk lighting; residents must send an online form.', 'Un manque d’éclairage sur le trottoir ; les habitants doivent remplir un formulaire.'),
          b('A fallen tree near the intersection; police have closed the street.', 'Un arbre tombé près du carrefour ; la police a fermé la rue.'),
        ],
        {
          timer: 40,
          voice: 'm',
          explain: b('« Le lampadaire… à l’intersection où les enfants traversent » + « une équipe passerait dès demain matin ».', 'Le lampadaire ne s’allume plus à ce carrefour et une équipe interviendra demain matin.'),
        },
      ),
      mc(
        P.word,
        ['dont', 'duquel', 'que', 'qui'],
        {
          fr: 'Le formulaire officiel ___ nous parlions au début de la réunion vient d’être mis à jour.',
          timer: 30,
          explain: b('Parler DE un formulaire -> simple relative dont (never duquel unless preceded by a prepositional phrase like au bas duquel).', 'On parle DE ce formulaire : le pronom relatif simple est « dont ».'),
        },
      ),
      mc(
        P.word,
        ['où', 'que', 'quand', 'dont'],
        {
          fr: 'L’année ___ j’ai réussi mon test de français, l’examen venait tout juste d’être modernisé.',
          timer: 30,
          explain: b('A specific year (L’année) as a time anchor requires où.', 'Un nom de temps précis comme « l’année » appelle le pronom relatif « où ».'),
        },
      ),
      mc(
        P.form,
        ['Ce qu’', 'Ce qui', 'Ce dont', 'Lequel'],
        {
          fr: '___ il faut retenir de ce bilan annuel, c’est la nette diminution des délais de traitement.',
          timer: 30,
          explain: b('Retenir quelque chose (COD) before il faut + infinitive -> Ce qu’il faut retenir!', 'On retient quelque chose (COD) : donc « Ce qu’il faut retenir » (et non « Ce qui » qui serait sujet).'),
        },
      ),
      gap(
        P.completeText,
        'La maison de quartier ___ accueille ces ateliers est un lieu ___ les bénévoles sont fiers. La salle ___ nous travaillons dispose d’équipements modernes ___ chacun prend grand soin.',
        [['qui'], ['dont'], ['dans laquelle'], ['dont']],
        {
          choices: [
            ['qui', 'que', 'où'],
            ['dont', 'que', 'auquel'],
            ['dans laquelle', 'dans lequel', 'qui'],
            ['dont', 'que', 'auxquels'],
          ],
          explain: b('qui accueille (subject); être fier DE -> dont; travailler dans la salle (f. sg.) -> dans laquelle; prendre soin DE -> dont.', 'Sujet (qui), être fier de (dont), dans la salle fém. sg. (dans laquelle), prendre soin de (dont).'),
        },
      ),
      ord(
        P.order,
        'Les aides auxquelles ces familles ont droit restent souvent méconnues.',
        {
          tr: b('The financial support to which these families are entitled often remains little known.', 'Les aides auxquelles ces familles ont droit restent souvent méconnues.'),
          extra: ['dont'],
          explain: b('Avoir droit À des aides (f. pl.) -> auxquelles.', 'On a droit À quelque chose ; « les aides » (fém. pl.) appelle donc « auxquelles ».'),
        },
      ),
      doc(
        DOC_VELO,
        b('According to the urban mobility article, what is cyclists’ main complaint?', 'D’après l’article sur la mobilité urbaine, de quoi les cyclistes se plaignent-ils le plus ?'),
        [
          b('Illegal car parking on painted bike lanes', 'Du stationnement sauvage sur les bandes cyclables peintes'),
          b('The lack of bike racks along commercial streets', 'Du manque de supports à vélos dans les rues commerçantes'),
          b('A thirty percent rise in serious downtown collisions', 'D’une hausse de trente pour cent des accidents graves au centre-ville'),
          b('Delayed municipal studies over the past two years', 'Des retards accumulés par l’étude municipale depuis deux ans'),
        ],
        {
          timer: 55,
          explain: b('« Ce dont les cyclistes se plaignent le plus demeure le stationnement sauvage sur les bandes peintes. »', '« Ce dont les cyclistes se plaignent le plus demeure le stationnement sauvage… » donne la réponse directe.'),
        },
      ),
      hear(
        'Le rapport sur lequel la commission scolaire s’appuie ce trimestre souligne que la majorité des parents souhaitent des devoirs plus courts. Toutefois, l’enquête à laquelle quatre cents enseignants ont répondu montre qu’un accompagnement en fin d’après-midi reste indispensable pour les élèves dont le français n’est pas la langue maternelle.',
        b('What does the survey answered by four hundred teachers show?', 'Que montre l’enquête à laquelle quatre cents enseignants ont répondu ?'),
        [
          b('Late-afternoon support remains essential for pupils whose first language is not French.', 'Un soutien en fin d’après-midi reste indispensable pour les élèves allophones.'),
          b('All four hundred teachers want homework banned completely next term.', 'Les quatre cents enseignants demandent la suppression totale des devoirs.'),
          b('Most parents disagree with the school board’s quarterly findings.', 'La majorité des parents contestent les résultats de la commission scolaire.'),
          b('French-language classes should replace afternoon study periods.', 'Des cours de français devraient remplacer entièrement l’étude du soir.'),
        ],
        {
          timer: 45,
          voice: 'f2',
          explain: b('« dont le français n’est pas la langue maternelle » identifies which students need late-afternoon help.', '« Un accompagnement en fin d’après-midi reste indispensable pour les élèves dont le français n’est pas la langue maternelle. »'),
        },
      ),
      dict(
        'Le projet auquel notre équipe contribue répond aux besoins dont la ville souffrait.',
        {
          voice: 'm2',
          hint: b('Capstone dictation: contribuer à -> auquel; souffrir de -> dont.', 'Dictée finale : repérez « auquel » (contribuer à) et « dont » (souffrir de).'),
        },
      ),
    ],
    [
      b('In timed TEF reading, verify which noun a relative pronoun points back to (masculine/feminine, singular/plural) before answering.', 'En lecture chronométrée, rattachez toujours le pronom relatif à son antécédent exact (genre et nombre).'),
      b('Keep simple dont distinct from compound au bas duquel / à côté duquel (preposition + noun + de).', 'Distinguez « dont » simple des locutions prépositives suivies de de (au sujet duquel, près duquel).'),
      b('Listening clips often hide key restrictions inside qui / dont / auquel clauses: stay alert through the final words.', 'À l’écoute, la précision décisive se cache souvent dans une subordonnée relative en fin de phrase.'),
    ],
    [
      ['la parcelle', b('garden plot / lot', 'petit terrain délimité')],
      ['le tirage au sort', b('random draw / lottery', 'désignation au hasard')],
      ['le stationnement sauvage', b('illegal / unauthorized parking', 'fait de se garer dans un endroit interdit')],
      ['méconnu(e)', b('little-known / overlooked', 'insuffisamment connu du public')],
      ['être rattaché à', b('to fall under / belong to (a district or unit)', 'dépendre administrativement de')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Natural high-level spoken French rarely follows flat textbook word order. Speakers spotlight what matters with cleft sentences (C’est… qui/que, Ce qui m’étonne, c’est…) and topic fronting (Moi, cette réforme, je n’y crois guère). Master emphasis, resumptive pronouns, and persuasive C1 oral framing.',
    'Le français parlé soutenu ou spontané suit rarement l’ordre plat du manuel : il met en relief par le clivage (C’est… qui/que, Ce qui m’étonne, c’est…) et la dislocation (Moi, cette réforme, je n’y crois pas). Maîtrisez reprise pronominale et cadence expressive de niveau C1.',
  ),
  outcomes: [
    b('Focus arguments sharply using C’est… qui/que and pseudo-clefts (Ce qui / Ce que / Ce dont / Ce à quoi… c’est)', 'Mettre un argument en relief avec C’est… qui/que et les pseudo-clivées (Ce qui / Ce que / Ce dont / Ce à quoi… c’est)'),
    b('Front topics to the left or right edge of the clause with exact resumptive pronouns (le, la, les, lui, y, en)', 'Détacher un thème à gauche ou à droite avec le pronom de reprise exact (le, la, les, lui, y, en)'),
    b('Keep prepositions intact inside cleft clauses (C’est à lui que… / C’est de cela dont… vs C’est de cela que…)', 'Conserver les prépositions dans les phrases clivées sans doublon (C’est de cela que… et non *dont)'),
    b('Deploy high-register oral framing markers (Quant à…, Pour ce qui est de…, Toujours est-il que…) in C1 debates', 'Structurer un débat ou un exposé C1 avec Quant à…, Pour ce qui est de…, Toujours est-il que…'),
  ],
};

const C = 'gr2-oral-dislocation';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cleft-focus-ce-qui-cest', 'clivage-et-mise-en-relief-cest'],
    b('Cleft sentences: spotlighting the key point', 'Phrases clivées : mettre l’essentiel en relief'),
    b('Use C’est… qui/que and Ce qui / Ce dont… c’est to isolate and contrast arguments cleanly.', 'Isoler un élément clé et nuancer une prise de position avec C’est… qui/que et Ce qui / Ce dont… c’est.'),
    [
      b('Distinguish C’est… qui (subject focus) from C’est… que (object or adverbial focus)', 'Distinguer C’est… qui (sujet) et C’est… que (complément d’objet ou circonstanciel)'),
      b('Build pseudo-clefts accurately with ce qui, ce que, ce dont, and ce à quoi', 'Construire les pseudo-clivées avec ce qui, ce que, ce dont et ce à quoi'),
      b('Avoid the classic double-preposition mistake in clefts (C’est de ce point que je parle, NOT *dont)', 'Éviter le pléonasme dans le clivage prépositionnel (C’est de ce point que je parle, jamais *dont)'),
    ],
    13,
    [
      card(
        b('Two ways to slice and spotlight an idea', 'Deux façons de mettre une idée sous le projecteur'),
        b(
          'To contrast or emphasize one element, C1 speakers rely on two cleft patterns:\n1. **Simple cleft** (`C’est + X + qui/que`): isolates who, what, when, or why (`C’est précisément ce retard qui bloque le dossier`, `Ce n’est pas le budget que je conteste, c’est la méthode`).\n2. **Pseudo-cleft** (`Ce qui / Ce que / Ce dont / Ce à quoi … c’est`): builds suspense before delivering the punchline (`Ce qui m’étonne, c’est son silence`, `Ce dont nous manquons, c’est de recul`).',
          'Pour contraster ou hiérarchiser une idée à l’oral, le français dispose de deux outils majeurs :\n1. **Le clivage simple** (`C’est + X + qui/que`) isole l’élément décisif (`Ce n’est pas le principe que je rejette, c’est le calendrier`).\n2. **La pseudo-clivée** (`Ce qui / Ce que / Ce dont / Ce à quoi … c’est`) crée une attente avant d’énoncer l’essentiel (`Ce qui m’étonne, c’est sa sérénité`, `Ce dont on manque, c’est de données`).',
        ),
        {
          table: {
            head: [b('Focus role', 'Fonction ciblée'), b('Cleft pattern', 'Structure clivée'), b('Example', 'Exemple')],
            rows: [
              [b('Subject', 'Sujet'), 'Ce qui … c’est … / C’est … qui', 'Ce qui compte, c’est la cohérence.'],
              [b('Direct object', 'COD'), 'Ce que … c’est … / C’est … que', 'Ce que je déplore, c’est ce flou.'],
              [b('Complement with de', 'Complément en de'), 'Ce dont … c’est de …', 'Ce dont j’ai besoin, c’est de clarté.'],
              [b('Complement with à', 'Complément en à'), 'Ce à quoi … c’est à …', 'Ce à quoi je pense, c’est à l’après.'],
            ],
          },
          ex: [
            ['Ce qui m’étonne dans cette étude, c’est qu’elle ignore les zones rurales.', 'What surprises me in this study is that it overlooks rural areas.'],
            ['C’est précisément à ce détail que je faisais allusion tout à l’heure.', 'That exact detail is what I was alluding to a moment ago.'],
          ],
        },
      ),
      trap(
        b('Never use dont after a preposition in a cleft!', 'Jamais « dont » quand la préposition est déjà devant !'),
        b(
          'In **C’est de cette réforme que je vous parle**, the preposition **de** is already pulled to the front (*de cette réforme*), so the second half MUST take **que**—NEVER « *C’est de cette réforme dont je vous parle* »! Likewise, say **C’est à cela que je m’oppose**, NEVER « *C’est à cela auquel…* ».',
          'Dans **C’est de cette réforme que je parle**, la préposition **de** est déjà placée devant le nom : la suite prend obligatoirement **que** — jamais « *C’est de cette réforme dont je parle* » ! Même règle avec **à** : **C’est à cela que je pense** (jamais *auquel*).',
        ),
      ),
      flash(
        b('High-impact cleft openers', 'Amorces clivées à fort impact'),
        [
          ['Ce qui m’étonne, c’est que…', b('What surprises me is that…', 'Ce qui me surprend, c’est que…')],
          ['Ce dont il s’agit, c’est de…', b('What is at stake is…', 'L’enjeu véritable, c’est de…')],
          ['Ce à quoi on assiste, c’est à…', b('What we are witnessing is…', 'Le phénomène observé, c’est…')],
          ['Ce n’est pas tant X que Y…', b('It is not so much X as Y…', 'Il s’agit moins de X que de Y…')],
          ['C’est là que réside le nœud du problème.', b('That is where the crux of the issue lies.', 'C’est précisément là que se situe la difficulté.')],
        ],
      ),
      mc(
        P.best,
        [
          'que je fais allusion',
          'auquel je fais allusion',
          'dont je fais allusion',
          'où je fais allusion',
        ],
        {
          fr: 'C’est précisément à cet article récent ___ depuis le début de la discussion.',
          explain: b('Because à is already in à cet article récent, the cleft closes with que (never auquel or dont).', 'La préposition à figurant déjà devant cet article récent, le clivage impose que.'),
        },
      ),
      gap(
        P.complete,
        '___ (Ce qui / Ce que) frappe le jury, c’est votre aisance. En revanche, ___ (ce dont / ce que) vous devez éviter, c’est de parler trop vite, car ___ (ce dont / ce à quoi) l’auditoire a besoin, c’est de respiration.',
        [['Ce qui'], ['ce que'], ['ce dont']],
        {
          choices: [
            ['Ce qui', 'Ce que'],
            ['ce que', 'ce dont'],
            ['ce dont', 'ce qui'],
          ],
          explain: b('Subject of frappe = ce qui; direct object of éviter = ce que; avoir besoin de = ce dont.', 'Sujet de frappe = ce qui ; COD d’éviter = ce que ; avoir besoin de = ce dont.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Ce qui prime, c’est la fiabilité.', b('What comes first is reliability.', 'L’essentiel reste la fiabilité.')],
          ['C’est de ce point que tout découle.', b('Everything stems from this very point.', 'C’est là l’origine de tout.')],
          ['Ce à quoi il aspire, c’est à plus d’autonomie.', b('What he aspires to is greater autonomy.', 'Il recherche davantage d’autonomie.')],
          ['Ce n’est pas tant le coût que le délai qui gêne.', b('It is not so much the cost as the deadline that causes trouble.', 'Le délai dérange plus encore que le coût.')],
        ],
      ),
      ord(
        P.order,
        'Ce qui m’étonne le plus, c’est qu’on n’ait pas anticipé ce blocage.',
        {
          tr: 'What surprises me most is that nobody anticipated this bottleneck.',
          extra: ['dont'],
          explain: b('Subject pseudo-cleft: Ce qui m’étonne le plus, c’est que + subjunctive (negative/surprise trigger).', 'Pseudo-clivée sujet suivie de c’est que + subjonctif après étonner.'),
        },
      ),
      mc(
        P.best,
        [
          'C’est de cette contradiction que naît le malentendu.',
          'C’est de cette contradiction dont naît le malentendu.',
          'C’est cette contradiction que naît le malentendu.',
          'C’est à cette contradiction dont naît le malentendu.',
        ],
        {
          fr: 'Choisissez la phrase clivée syntaxiquement irréprochable.',
          explain: b('Naître de keeps de at the front (C’est de cette contradiction) and uses que (not dont).', 'Naître de conserve de en tête et se poursuit par que (jamais dont).'),
        },
      ),
      dlg(
        b('Debating a city mobility plan', 'Débattre d’un plan de mobilité'),
        b('Two urban planners compare views on a new car-free zone.', 'Deux urbanistes confrontent leurs analyses sur une zone piétonne.'),
        [['Nadia', 'f'], ['Julien', 'm']],
        [
          [0, 'Franchement, tu trouves que le projet manque d’ambition ?', 'Honestly, do you think the project lacks ambition?'],
          [1, {
            options: [
              'Non, ce n’est pas le manque d’ambition que je regrette, c’est l’absence de concertation avec les commerçants.',
              'Non, ce n’est pas du manque d’ambition dont je regrette.',
              'Non, ce qui je regrette, c’est de la concertation.',
            ],
            explain: b('Regretter takes a direct object (que), giving a balanced C’est… que contrast.', 'Regretter est transitif direct : le contraste s’appuie sur que.'),
          }],
          [0, 'Je comprends. Et côté transports en commun, qu’est-ce qui coince selon toi ?', 'I see. And on the public transit side, what is stalling in your view?'],
          [1, {
            options: [
              'Ce dont le quartier a urgemment besoin, c’est d’une navette électrique fiable dès l’ouverture.',
              'Ce que le quartier a besoin, c’est une navette électrique.',
              'C’est d’une navette dont le quartier a besoin.',
            ],
            explain: b('Avoir besoin de triggers Ce dont … c’est de … cleanly.', 'Avoir besoin de commande Ce dont … c’est de …'),
          }],
        ],
      ),
    ],
    [
      b('Simple clefts (C’est… qui/que) and pseudo-clefts (Ce qui / Ce que / Ce dont… c’est) isolate and contrast arguments sharply.', 'Clivage simple et pseudo-clivées mettent un argument précis en relief et structurent le contraste.'),
      b('When a preposition is already placed before the focused noun (C’est de cela…, C’est à lui…), always follow with que—never dont or auquel.', 'Quand la préposition est déjà devant le groupe mis en relief, la suite prend toujours que, jamais dont ni auquel.'),
      b('In Ce dont… c’est de… and Ce à quoi… c’est à…, repeating the preposition before the second half keeps formal speech balanced.', 'Dans Ce dont… c’est de… et Ce à quoi… c’est à…, le rappel de la préposition équilibre la phrase soutenue.'),
    ],
    [
      ['la concertation', b('stakeholder consultation', 'dialogue organisé avant une décision')],
      ['le nœud du problème', b('the crux of the matter', 'le point central d’une difficulté')],
      ['primer', b('to take precedence, come first', 'l’emporter en importance')],
      ['faire allusion à', b('to allude to, hint at', 'évoquer indirectement')],
    ],
  ),

  lesson(
    C,
    2,
    ['left-right-dislocation-pronouns', 'dislocation-gauche-droite-et-reprise'],
    b('Left & right dislocation and resumptive pronouns', 'Dislocation à gauche, à droite et reprise pronominale'),
    b('Front a topic—or echo it at the end—while choosing the exact pronoun (le, lui, y, en, ça) inside the clause.', 'Détacher un thème en tête ou en fin de phrase en choisissant le pronom de reprise exact (le, lui, y, en, ça).'),
    [
      b('Master left dislocation with stressed pronouns (Moi, ce qui m’étonne… / Eux, ils n’en savent rien)', 'Maîtriser le détachement à gauche avec pronom tonique (Moi, ce qui m’étonne…)'),
      b('Match fronted noun phrases with the right resumptive pronoun (le/la/les, lui/leur, y, en)', 'Associer le groupe détaché au bon pronom de reprise selon le verbe (le, lui, y, en)'),
      b('Use right dislocation naturally for reactions, evaluation, and emphasis (Elle est bluffante, cette expo !)', 'Employer la dislocation à droite pour réagir ou insister (Elle est bluffante, cette expo !)'),
    ],
    13,
    [
      card(
        b('Topic first, grammar inside: how dislocation works', 'Thème d’abord, syntaxe ensuite : la dislocation'),
        b(
          'In lively speech, French rarely buries a long topic inside the clause. Instead, it **detaches the topic** at the left (setting the frame) or right (afterthought/evaluation), then echoes it inside the core clause with a **resumptive pronoun**:\n- **Subject topic**: `Moi, je trouve ça juste.` / `Ce film, il m’a bouleversé.` / `Il est brillant, ce roman !`\n- **Direct object**: `Cette hypothèse, on l’a déjà écartée.`\n- **À + noun**: `À mes collègues, je leur ai tout expliqué.` / `Cette réforme, personne n’y croit.`\n- **De + noun**: `De cette affaire, on n’en parle plus.`',
          'À l’oral vivant, le français place souvent le **thème en tête** (dislocation à gauche) ou en **rappel final** (dislocation à droite), puis le reprend à l’intérieur de la proposition par un **pronom de reprise** :\n- **Sujet** : `Moi, ce qui m’étonne, c’est son calme.` / `Elle est saisissante, cette mise en scène !`\n- **COD** : `Ces chiffres, je les connais par cœur.`\n- **Complément en à** : `Ce projet, tout le monde y tient.` / `Les étudiants, on leur fait confiance.`\n- **Complément en de** : `Cette histoire, personne n’en veut plus.`',
        ),
        {
          table: {
            head: [b('Detached element', 'Élément détaché'), b('Verb construction', 'Construction du verbe'), b('Resumptive pronoun', 'Pronom de reprise')],
            rows: [
              ['Ce dossier (thing + COD)', 'examiner qqch', 'Ce dossier, je l’examine demain.'],
              ['Ces candidats (people + à)', 'répondre à qqn', 'Ces candidats, je leur réponds ce soir.'],
              ['Cette mesure (thing/idea + à)', 'croire à / tenir à / réfléchir à', 'Cette mesure, personne n’y croit.'],
              ['Ce voyage (thing/idea + de)', 'parler de / se souvenir de / douter de', 'Ce voyage, je m’en souviens encore.'],
            ],
          },
          ex: [
            ['Moi, ce qui m’étonne, c’est qu’il ait refusé une telle opportunité.', 'As for me, what surprises me is that he turned down such an opportunity.'],
            ['Elle m’a vraiment bluffé, la dernière conférence d’Hélène !', 'It really blew me away, Hélène’s latest talk!'],
          ],
        },
      ),
      trap(
        b('Lui/leur vs y — and never drop the pronoun!', 'Lui/leur ou y — et n’oubliez jamais la reprise !'),
        b(
          'Even when the fronted noun already has **no preposition** (`Cette réforme, personne n’y croit`), look at the **verb inside the clause**: *croire à* takes **y** for things/ideas (`n’y croit`), whereas *parler à* or *répondre à* takes **lui/leur** for people (`je leur réponds`). And for an abstract idea or whole clause, **ça** or **c’** often precedes **c’est** (`Mentir à son équipe, ça, je ne le tolère pas` / `C’est essentiel, ça`).',
          'Même si le nom détaché arrive sans préposition (`Cette promesse, personne n’y croit`), c’est la **construction du verbe** qui dicte le pronom : *croire à* (chose) impose **y**, *répondre à* (personne) impose **lui/leur**, *se méfier de* impose **en**. Ne laissez jamais le verbe sans pronom de reprise !',
        ),
      ),
      flash(
        b('Expressive oral dislocations', 'Dislocations expressives courantes'),
        [
          ['Moi, ce qui m’étonne…', b('As for me, what surprises me…', 'Personnellement, ce qui me surprend…')],
          ['Cette réforme, personne n’y croit.', b('Nobody believes in this reform.', 'Personne ne croit à cette réforme.')],
          ['Ce détail, je m’en souviens très bien.', b('That detail, I remember it very well.', 'Je me souviens très bien de ce détail.')],
          ['Il est remarquable, ce documentaire !', b('It’s remarkable, this documentary!', 'Ce documentaire est remarquable !')],
          ['Eux, on ne leur a rien demandé.', b('Them, nobody asked them anything.', 'On ne leur a rien demandé, à eux.')],
        ],
      ),
      mc(
        P.word,
        [
          'n’y',
          'n’en',
          'ne le',
          'ne lui',
        ],
        {
          fr: 'Cette promesse électorale, honnêtement, plus personne ___ croit.',
          explain: b('Croire à quelque chose (idea/promise) requires the resumptive pronoun y: plus personne n’y croit.', 'Croire à quelque chose entraîne la reprise par y : plus personne n’y croit.'),
        },
      ),
      sort(
        b('Sort each fronted topic by the resumptive pronoun required inside the clause.', 'Classez selon le pronom de reprise exigé par le verbe.'),
        ['le / la / les', 'y', 'en'],
        [
          ['Ce rapport, je ___ ai lu hier.', 0],
          ['Cette piste, nous ___ avons déjà réfléchi.', 1],
          ['Cette défaite, ils ___ parlent encore.', 2],
          ['Ces erreurs, on ___ corrigera demain.', 0],
          ['Ce projet, toute l’équipe ___ tient beaucoup.', 1],
          ['Un tel budget, la mairie ___ a besoin.', 2],
        ],
      ),
      gap(
        P.complete,
        '___ (Moi / Je), cette explication, je ne ___ (la / y) trouve pas claire du tout ! Quant aux stagiaires, on ___ (leur / les) a déjà envoyé le programme, et ils ___ (en / y) sont ravis.',
        [['Moi'], ['la'], ['leur'], ['en']],
        {
          choices: [
            ['Moi', 'Je'],
            ['la', 'y'],
            ['leur', 'les'],
            ['en', 'y'],
          ],
          explain: b('Stressed pronoun Moi at the left edge; trouver qqch clair -> la; envoyer à qqn -> leur; être ravi de -> en.', 'Pronom tonique Moi en tête ; trouver qqch clair -> la ; envoyer à -> leur ; ravi de -> en.'),
        },
      ),
      ord(
        P.order,
        'Moi, ce qui m’étonne, c’est qu’on n’en ait tiré aucune leçon.',
        {
          tr: 'Personally, what surprises me is that nobody learned any lesson from it.',
          extra: ['y'],
          explain: b('Left-dislocated Moi + pseudo-cleft ce qui m’étonne + c’est que + tirer une leçon de -> en.', 'Détachement Moi + pseudo-clivée ce qui m’étonne + tirer une leçon de -> en.'),
        },
      ),
      dlg(
        b('Reacting to a play at intermission', 'À l’entracte d’une pièce'),
        b('Two friends react passionately to the first act of a play.', 'Deux amis réagissent à chaud au premier acte d’une pièce de théâtre.'),
        [['Camille', 'f'], ['Marc', 'm2']],
        [
          [0, 'Alors, ce premier acte, tu en penses quoi ? Moi, j’ai trouvé le rythme un peu lent au début…', 'So, this first act, what do you think? Personally, I found the pace a bit slow at first…'],
          [1, {
            options: [
              'Elle est incroyable, la comédienne principale ! Mais le décor, j’avoue que je m’en lasse un peu.',
              'Elle est incroyable, la comédienne principale ! Mais le décor, je m’y lasse un peu.',
              'Je suis incroyable, la comédienne principale !',
            ],
            explain: b('Right dislocation (Elle est incroyable, la comédienne !) + se lasser de -> en (je m’en lasse).', 'Dislocation à droite (Elle est incroyable…) et se lasser de -> en (je m’en lasse).'),
          }],
          [0, 'Ah oui ? Moi, les jeux de lumière, ils m’ont carrément fascinée !', 'Oh really? For me, the lighting effects totally fascinated me!'],
          [1, {
            options: [
              'Ça, je te l’accorde : le metteur en scène, on lui doit une mise en espace bluffante.',
              'Ça, je te l’accorde : le metteur en scène, on y doit une mise en espace bluffante.',
              'Ça, je te l’accorde : le metteur en scène, on le doit une mise en espace.',
            ],
            explain: b('Devoir quelque chose à quelqu’un (person) takes lui: on lui doit.', 'Devoir quelque chose à une personne appelle le pronom lui : on lui doit.'),
          }],
        ],
      ),
      mc(
        P.best,
        [
          'Ces critiques, le directeur ne s’en préoccupe guère.',
          'Ces critiques, le directeur ne s’y préoccupe guère.',
          'Ces critiques, le directeur ne les préoccupe guère.',
          'Ces critiques, le directeur ne préoccupe guère.',
        ],
        {
          fr: 'Quelle phrase reprend correctement le complément après « se préoccuper de » ?',
          explain: b('Se préoccuper de requires the resumptive pronoun en: ne s’en préoccupe guère.', 'Se préoccuper de commande le pronom de reprise en : ne s’en préoccupe guère.'),
        },
      ),
    ],
    [
      b('Front a topic to the left (Moi, ce dossier…) or echo it on the right (Il est génial, ce film !) for natural emphasis.', 'Détachez le thème à gauche (Moi, ce dossier…) ou en rappel à droite (Il est génial, ce film !) pour rythmer le propos.'),
      b('Let the verb inside the main clause choose the resumptive pronoun: COD → le/la/les, à + person → lui/leur, à + thing → y, de → en.', 'C’est le verbe principal qui dicte le pronom de reprise : COD → le/la/les, à (personne) → lui/leur, à (chose) → y, de → en.'),
      b('Left-dislocated Moi, toi, lui, eux never drop the core subject pronoun (Moi, je…).', 'Un pronom tonique détaché en tête (Moi, eux…) s’accompagne toujours du pronom sujet (Moi, je… ; eux, ils…).'),
    ],
    [
      ['bluffant(e)', b('stunning, impressive', 'très impressionnant, saisissant')],
      ['se lasser de', b('to grow tired of', 'perdre son intérêt pour quelque chose')],
      ['se préoccuper de', b('to concern oneself with, care about', 's’inquiéter ou s’occuper de')],
      ['guère', b('hardly, scarcely', 'pas beaucoup, presque pas (soutenu)')],
    ],
  ),

  lesson(
    C,
    3,
    ['high-register-oral-framing', 'detachement-et-oral-argumentatif-c1'],
    b('High-register framing & oral rhetoric (C1)', 'Encadrement du propos et oral soutenu (C1)'),
    b('Pivot smoothly between topics in interviews and DALF C1 exposés with Quant à, Toujours est-il que, and Reste à savoir.', 'Changer d’angle avec aisance en entretien ou à l’oral du DALF C1 grâce à Quant à, Toujours est-il que et Reste à savoir.'),
    [
      b('Shift topics cleanly with Quant à, Pour ce qui est de, and S’agissant de', 'Introduire un nouveau volet avec Quant à, Pour ce qui est de et S’agissant de'),
      b('Recenter a debate after a concession using Toujours est-il que and Il n’en demeure pas moins que', 'Recentrer le débat après une concession avec Toujours est-il que et Il n’en demeure pas moins que'),
      b('Combine clefts, fronting, and inverted openers (Reste à savoir si…) in fluent C1 speech', 'Combiner clivage, détachement et formules rhétoriques (Reste à savoir si…) à l’oral C1'),
    ],
    13,
    [
      card(
        b('Topic-fronting in formal C1 speech: from casual to polished', 'Du détachement familier au cadrage soutenu'),
        b(
          'Left dislocation isn’t only casual—in interviews, panels, and **DALF C1 oral exposés**, speakers frame transitions with dedicated **topic-fronting markers**:\n- **Quant à + nom / pronom tonique** (*As for* — never « *En ce qui concerne quant à* »!): `Quant au financement, rien n’est tranché.`\n- **Pour ce qui est de / En ce qui concerne** (*Regarding*): `Pour ce qui est des délais, on reste confiant.`\n- **S’agissant de** (*When it comes to*, crisp administrative/radio style): `S’agissant de la sécurité, les normes se durcissent.`\n- **Toujours est-il que + indicatif** (*Be that as it may, the fact remains that*): `Toujours est-il que le problème persiste.`',
          'Le détachement existe aussi en registre soutenu (entretiens, débats, **exposé DALF C1**) grâce à des **introducteurs de thème** précis :\n- **Quant à + nom / pronom tonique** (jamais *en ce qui concerne quant à*) : `Quant à l’écologie, les avis divergent.`\n- **Pour ce qui est de / En ce qui concerne** : `Pour ce qui est de la méthode, tout reste à bâtir.`\n- **S’agissant de** (registre soutenu) : `S’agissant des coûts, une révision s’impose.`\n- **Toujours est-il que + indicatif** (*Quoi qu’il en soit, le fait demeure que*) : `Toujours est-il que l’écart se creuse.`',
        ),
        {
          table: {
            head: [b('Marker', 'Marqueur'), b('Function', 'Fonction'), b('Example', 'Exemple')],
            rows: [
              ['Quant à…', b('Pivot to second aspect', 'Passer à un autre volet'), 'Quant aux jeunes diplômés, ils hésitent encore.'],
              ['S’agissant de…', b('Formal topic shift', 'Cadrage thématique soutenu'), 'S’agissant de ce décret, deux lectures coexistent.'],
              ['Toujours est-il que…', b('Return to hard fact', 'Revenir au fait indiscutable'), 'Toujours est-il que le délai expire demain.'],
              ['Reste à savoir si…', b('Open key question', 'Poser l’interrogation centrale'), 'Reste à savoir si la mesure suffira.'],
            ],
          },
          ex: [
            ['Quant à moi, ce qui me frappe avant tout, c’est la rapidité du basculement.', 'As for me, what strikes me above all is how quickly the shift happened.'],
            ['On peut discuter des causes ; toujours est-il que la demande explose.', 'One can debate the causes; the fact remains that demand is soaring.'],
          ],
        },
      ),
      culture(
        b('L’art de la nuance à la radio française (France Inter / France Culture)', 'Nuance and cadence on French talk radio'),
        b(
          'Listen to any panel on *France Culture* or *France Inter*: guests rarely answer *« Oui »* or *« Non »*. They open with a **fronted frame** (`Pour ce qui est de cet aspect…`), acknowledge the other side, pivot with **toujours est-il que**, and sharpen their thesis with a **cleft** (`ce qui importe surtout, c’est…`). Mastering this cadence makes your C1 French sound genuinely native.',
          'À l’écoute des débats sur *France Culture* ou *France Inter*, les intervenants répondent rarement par un oui ou un non sec : ils posent un **cadre thématique** (`S’agissant de…`), concèdent une nuance, recentrent avec **toujours est-il que**, puis clivent leur idée maîtresse (`ce qui importe, c’est…`).',
        ),
      ),
      mc(
        P.best,
        [
          'Quant à la question du logement, elle reste entière.',
          'Quand à la question du logement, elle reste entière.',
          'Quant pour la question du logement, elle reste entière.',
          'En ce qui concerne quant au logement, la question reste entière.',
        ],
        {
          fr: 'Choisissez la transition orale sans faute d’orthographe ni pléonasme.',
          explain: b('Quant à (with -t-, never quand) means "as for" and never combines with en ce qui concerne.', 'Quant à s’écrit avec un t (et non quand) et ne se cumule jamais avec en ce qui concerne.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Quant à cet argument…', b('As for this particular argument…', 'Pour passer à cet argument précis…')],
          ['Toujours est-il que…', b('The fact nonetheless remains that…', 'Quoi qu’il en soit, il reste vrai que…')],
          ['S’agissant des délais…', b('When it comes to the deadlines…', 'En ce qui concerne les délais…')],
          ['Reste à savoir si…', b('It remains to be seen whether…', 'La question demeure de savoir si…')],
        ],
      ),
      gap(
        P.complete,
        '___ (S’agissant / Concernant) de la réforme scolaire, les avis restent partagés. ___ (Quant / Quand) aux parents d’élèves, ce ___ (qu’ils / qui) réclament d’abord, c’est de la stabilité. ___ (Toujours est-il que / Reste à savoir si) la rentrée approche vite.',
        [['S’agissant'], ['Quant'], ['qu’ils'], ['Toujours est-il que']],
        {
          choices: [
            ['S’agissant', 'Concernant'],
            ['Quant', 'Quand'],
            ['qu’ils', 'qui'],
            ['Toujours est-il que', 'Reste à savoir si'],
          ],
          explain: b('S’agissant takes de (concernant takes no de); Quant à; ce qu’ils réclament (direct object); Toujours est-il que states an undeniable fact.', 'S’agissant de ; Quant à ; ce qu’ils réclament (COD) ; Toujours est-il que introduit un fait constant.'),
        },
      ),
      ord(
        P.order,
        'Toujours est-il que c’est sur ce terrain que tout se jouera.',
        {
          tr: 'The fact remains that it is on this ground that everything will be decided.',
          extra: ['où'],
          explain: b('Toujours est-il que + cleft c’est sur ce terrain que (not où because sur is already present!).', 'Toujours est-il que + clivage c’est sur ce terrain que (et non où).'),
        },
      ),
      dlg(
        b('C1 oral defence: Q&A with an examiner', 'Entretien DALF C1 : réponse au jury'),
        b('During the Q&A, the examiner challenges your argument on AI in schools.', 'Pendant l’entretien, l’examinateur vous relance sur l’usage de l’IA à l’école.'),
        [['Examinateur', 'm2'], ['Vous', 'f2']],
        [
          [0, 'Vous semblez assez optimiste sur ces outils ; pourtant, plusieurs enseignants s’inquiètent d’une perte d’esprit critique.', 'You seem fairly optimistic about these tools; yet several teachers worry about losing critical thinking.'],
          [1, {
            options: [
              'S’agissant de l’esprit critique, je partage leur vigilance : ce qui m’inquiète surtout, c’est l’absence d’encadrement, mais toujours est-il que l’outil est déjà dans les classes.',
              'Quand à l’esprit critique, je partage leur vigilance : c’est de l’encadrement dont j’ai peur.',
              'En ce qui concerne quant aux enseignants, ils ont raison.',
            ],
            explain: b('S’agissant de + ce qui m’inquiète + toujours est-il que delivers a nuanced, cohesive C1 answer.', 'S’agissant de + pseudo-clivée + toujours est-il que répond avec nuance et cohésion.'),
          }],
          [0, 'Et concernant l’évaluation des élèves à la maison ?', 'And regarding assessing students’ homework?'],
          [1, {
            options: [
              'Pour ce qui est des devoirs maison, les pratiques devront évoluer ; reste à savoir si l’oral prendra davantage de place.',
              'Pour ce qui est des devoirs maison, reste à savoir dont l’oral prendra place.',
              'Pour ce qui est aux devoirs maison, on n’y croit guère.',
            ],
            explain: b('Pour ce qui est de + reste à savoir si cleanly opens the concluding question.', 'Pour ce qui est de + reste à savoir si conclut avec finesse.'),
          }],
        ],
      ),
      write(
        b('Draft a C1 debate intervention (50–80 words)', 'Rédigez une prise de parole C1 (50–80 mots)'),
        b('Write a 50–80 word spoken response on "remote work vs office life" using: 1) a left-dislocated opener or Quant à / S’agissant de, 2) one cleft sentence (Ce qui / Ce dont… c’est or C’est… que), and 3) Toujours est-il que or Reste à savoir si.', 'Rédigez une réponse orale de 50 à 80 mots sur le télétravail en intégrant : 1) une amorce détachée (Moi, / Quant à / S’agissant de), 2) une phrase clivée (Ce qui / Ce dont… c’est ou C’est… que), et 3) Toujours est-il que ou Reste à savoir si.'),
        50,
        80,
        [
          b('Include a natural topic-fronting marker (Quant à, S’agissant de, or Moi…)', 'Intégrer un marqueur de détachement ou de thème en tête'),
          b('Include an accurate cleft or pseudo-cleft sentence', 'Utiliser une phrase clivée ou pseudo-clivée sans erreur'),
          b('Pivot or conclude with Toujours est-il que or Reste à savoir si', 'Recentrer ou conclure avec Toujours est-il que ou Reste à savoir si'),
        ],
        'Moi, ce qui m’étonne dans ce débat, c’est qu’on oppose toujours bureau et télétravail comme deux blocs figés. Quant à la cohésion d’équipe, elle mérite une vraie vigilance, et je comprends ceux qui s’en inquiètent. Toujours est-il que ce modèle hybride, désormais ancré dans les mœurs, exige surtout de nouveaux repères collectifs ; reste à savoir si les managers sauront s’y adapter.',
        { phrases: ['Moi, ce qui m’étonne', 'Quant à', 'Toujours est-il que', 'reste à savoir si'] },
      ),
    ],
    [
      b('Use Quant à, Pour ce qui est de, and S’agissant de to introduce new aspects cleanly in formal speech.', 'Employez Quant à, Pour ce qui est de et S’agissant de pour cadrer vos transitions à l’oral soutenu.'),
      b('Remember the spelling Quant à (with -t-) and never pair it with en ce qui concerne.', 'Écrivez Quant à (avec un t) et ne le cumulez jamais avec en ce qui concerne.'),
      b('Toujours est-il que (+ indicative) anchors a firm fact after a concession, while Reste à savoir si opens a closing question.', 'Toujours est-il que (+ indicatif) ramène au fait établi ; Reste à savoir si ouvre l’interrogation finale.'),
    ],
    [
      ['quant à', b('as for, regarding', 'en ce qui concerne (jamais quand à)')],
      ['s’agissant de', b('when it comes to, regarding', 'à propos de (registre soutenu)')],
      ['toujours est-il que', b('be that as it may, the fact remains that', 'quoi qu’il en soit, il n’en reste pas moins que')],
      ['reste à savoir si', b('it remains to be seen whether', 'il reste à déterminer si')],
    ],
  ),
];

export default lessons;

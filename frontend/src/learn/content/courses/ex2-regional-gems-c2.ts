import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Savour rare idiomatic pearls across the Francophone world at C2—from crisp French literary gems (à brûle-pourpoint, faire florès, partir à vau-l’eau) to expressive Belgian and Swiss turns (il drache, être déçu en bien, ça joue) and poetic Québec idioms (tomber en amour, pelleter des nuages, tirer une bûche).',
    'Savourez au niveau C2 des perles littéraires et régionales de toute la francophonie : tournures classiques de France (à brûle-pourpoint, faire florès, à vau-l’eau), trésors de Belgique et de Suisse (il drache, être déçu en bien, ça joue) et pépites du Québec (tomber en amour, pelleter des nuages, tirer une bûche).',
  ),
  outcomes: [
    b('Wield rare French literary idioms preserving archaic words: à brûle-pourpoint, de but en blanc, faire florès, avoir maille à partir avec and partir à vau-l’eau', 'Manier des tournures littéraires rares : à brûle-pourpoint, de but en blanc, faire florès, avoir maille à partir avec et partir à vau-l’eau'),
    b('Decode celebrated Belgian and Swiss Romand expressions without misreading them (il drache, à tantôt, faire la file, être déçu en bien, ça joue)', 'Comprendre les expressions belges et suisses romandes sans contresens (il drache, à tantôt, faire la file, être déçu en bien, ça joue)'),
    b('Savour Québec’s mix of 17th-century elegance and northern imagery (tomber en amour, tirer une bûche, pelleter des nuages, se faire passer un sapin, avoir du front tout le tour de la tête)', 'Apprécier les idiotismes québécois entre archaïsme classique et poésie boréale'),
    b('Craft a vivid C2 literary vignette or cultural essay weaving Francophone gems gracefully', 'Rédiger un récit ou billet littéraire C2 intégrant ces perles francophones avec justesse'),
  ],
};

const C = 'ex2-regional-gems-c2';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-gems-french-literary-prose', 'ex2-perles-litteraires-france'],
    b('Rare literary gems of classical & modern France', 'Perles littéraires de France : d’anciennes armes aux romans'),
    b('Decode fossilized Old French nouns inside vivid C2 idioms prized from Balzac to contemporary essays.', 'Décoder les mots fossiles cachés dans cinq expressions littéraires de haute volée.'),
    [
      b('Distinguish à brûle-pourpoint (sudden direct question/remark) from de but en blanc (abruptly without preamble)', 'Distinguer à brûle-pourpoint et de but en blanc avec finesse'),
      b('Use faire florès, avoir maille à partir avec and partir à vau-l’eau effortlessly in C2 prose', 'Employer faire florès, avoir maille à partir avec et partir à vau-l’eau dans une prose C2'),
      b('Trace archaic words (pourpoint, maille, vau, florès) that keep these idioms alive', 'Reconnaître les mots anciens (pourpoint, maille, vau) figés dans la langue littéraire'),
    ],
    13,
    [
      card(
        b('Five rare French literary idioms', 'Cinq joyaux du français littéraire'),
        b(
          'Great French writers cherish idioms whose old roots shine vividly: **à brûle-pourpoint** (point-blank / abruptly, catching someone off guard — literally close enough to scorch a doublet), **de but en blanc** (bluntly, out of the blue without transition — from artillery shooting straight at the white centre), **faire florès** (to enjoy dazzling success / make a sensation — note final *-s* pronounced /flɔʁɛs/!), **avoir maille à partir avec** (to have a quarrel or dispute with — from splitting a tiny medieval coin, *la maille*), and **partir (ou aller) à vau-l’eau** (to go to rack and ruin / go down the drain — from Old French *val*, downstream with the current).',
          'La littérature française cultive des tournures dont les mots anciens demeurent pleins d’éclat : **à brûle-pourpoint** (brusquement, sans prévenir, à bout portant), **de but en blanc** (tout net, sans préparation ni transition), **faire florès** (remporter un succès éclatant — on prononce le *-s* final /flɔʁɛs/ !), **avoir maille à partir avec** (avoir un différend ou un démêlé avec quelqu’un, de l’ancienne petite pièce dite *maille*) et **aller / partir à vau-l’eau** (courir à sa perte, péricliter — de l’ancien français *aval*, au fil de l’eau).',
        ),
        {
          table: {
            head: [b('Literary gem', 'Expression'), b('Etymology', 'Origine'), b('Meaning', 'Sens')],
            rows: [
              ['à brûle-pourpoint', b('scorching a doublet (musketry)', 'tir si proche qu’il brûle le pourpoint'), b('abruptly / point-blank', 'brusquement, sans ménagement')],
              ['de but en blanc', b('artillery aim at white target', 'tir tendu droit sur le blanc'), b('bluntly / out of the blue', 'sans préambule ni détour')],
              ['faire florès', b('Latin flores / student renown', 'briller comme une fleur (s prononcé)'), b('to score a resounding success', 'connaître un succès brillant')],
              ['avoir maille à partir avec', b('sharing a tiny medieval coin', 'diviser une demi-obole (maille)'), b('to have a bone to pick / clash with', 'avoir un litige, un conflit avec')],
              ['partir à vau-l’eau', b('downstream down the valley', 'suivre la pente de l’eau (val)'), b('to go to rack and ruin', 'se dégrader, échouer complètement')],
            ],
          },
          ex: [
            ['Le journaliste lui a posé la question de la démission à brûle-pourpoint.', 'The journalist asked him the resignation question point-blank.'],
            ['Cette pièce satirique fit florès dans les salons parisiens dès sa première.', 'That satirical play caused a sensation in Parisian salons from opening night.'],
            ['Faute d’héritier motivé, le domaine familial est parti à vau-l’eau.', 'Lacking a committed heir, the family estate went to rack and ruin.'],
          ],
        },
      ),
      culture(
        b('Pronunciation & usage note: « florès », « partir » and « vau »', 'Précisions d’usage : « florès », « partir » et « vau »'),
        b(
          'Three details separate true C2 speakers: 1) Always pronounce the final **-s** in **faire florès** (/flɔʁɛs/). 2) In **avoir maille à partir avec**, *partir* keeps its archaic Latin meaning **to divide / share** (*partager*), NOT "leave"! 3) Write **à vau-l’eau** (never *veaux l’eau*—it comes from *val*, valley, not calves!).',
          'Trois repères d’érudition vivante : 1) On prononce toujours le **-s** final de **faire florès** (/flɔʁɛs/). 2) Dans **avoir maille à partir avec**, *partir* garde son sens ancien de **partager** (impossible de diviser une si petite pièce sans se quereller !). 3) Écrivez **à vau-l’eau** (de *val*, vallée, et surtout pas *veau* !).',
        ),
      ),
      flash(
        b('French literary gems', 'Perles littéraires'),
        [
          ['à brûle-pourpoint', b('point-blank / catching off guard', 'brusquement, sans avertissement')],
          ['de but en blanc', b('bluntly / without preamble', 'directement, sans préambule')],
          ['faire florès', b('to make a sensation / thrive brilliantly', 'obtenir un succès éclatant')],
          ['avoir maille à partir avec', b('to run into conflict / have a quarrel with', 'avoir un différend avec quelqu’un')],
          ['partir à vau-l’eau', b('to go to rack and ruin', 'aller à la dérive, s’effondrer')],
        ],
      ),
      mc(
        P.best,
        [
          'eu maille à partir avec',
          'fait florès avec',
          'été à vau-l’eau avec',
          'parlé à brûle-pourpoint',
        ],
        {
          fr: 'Dans les Mémoires d’outre-tombe, Chateaubriand raconte avoir souvent ___ la censure impériale.',
          explain: b('Clashing repeatedly with imperial censorship is avoir maille à partir avec.', 'Avoir des démêlés ou un conflit avec une autorité se dit avoir maille à partir avec.'),
        },
      ),
      pairs(
        P.match,
        [
          ['à brûle-pourpoint', b('abruptly, catching someone off guard', 'à l’improviste, sans ménager')],
          ['de but en blanc', b('bluntly, without polite transition', 'sans préambule ni préparation')],
          ['faire florès', b('to enjoy brilliant literary or social success', 'connaître un succès retentissant')],
          ['avoir maille à partir avec', b('to clash / have a dispute with', 'être en conflit avec')],
          ['partir à vau-l’eau', b('to decline into ruin or failure', 'péricliter, tomber en décrépitude')],
        ],
      ),
      gap(
        P.complete,
        'En 1840, le feuilleton ___ florès dans la presse, bien que son éditeur ait eu ___ à partir avec plusieurs créanciers avant que l’imprimerie ne parte à ___-l’eau.',
        [['fit', 'faisait'], ['maille'], ['vau']],
        {
          choices: [
            ['fit', 'mit', 'prit'],
            ['maille', 'but', 'florès'],
            ['vau', 'veau', 'val'],
          ],
          explain: b('Fit florès (made a sensation), avoir maille à partir avec (clash), and partir à vau-l’eau (collapse).', 'Fit florès, avoir maille à partir avec et partir à vau-l’eau.'),
        },
      ),
      ord(
        P.order,
        'Elle lui annonça son départ de but en blanc au milieu du dîner.',
        {
          tr: b('She announced her departure to him point-blank in the middle of dinner.', 'Elle lui annonça son départ de but en blanc au milieu du dîner.'),
          extra: ['maille'],
          explain: b('Passé simple literary narration: Elle lui annonça son départ + de but en blanc + time phrase.', 'Passé simple littéraire suivi de l’adverbe « de but en blanc ».'),
        },
      ),
      dlg(
        b('At a literary society book launch', 'Lors d’une table ronde littéraire'),
        b('Béatrice and Laurent discuss a rediscovered 19th-century novelist.', 'Béatrice et Laurent évoquent un romancier du XIXe siècle récemment réédité.'),
        [['Laurent', 'm'], ['Béatrice', 'f']],
        [
          [0, 'Pourquoi ce roman, qui avait pourtant fait florès à sa parution en 1872, est-il tombé dans l’oubli ensuite ?', 'Why did this novel, which had actually caused a sensation on its 1872 release, fall into oblivion afterward?'],
          [1, {
            options: [
              'L’auteur eut maille à partir avec son éditeur principal, et toute la maison d’édition partit à vau-l’eau l’hiver suivant.',
              'L’auteur partit à brûle-pourpoint dans l’édition d’un maille.',
              'Parce que le roman était écrit de but en blanc sur l’eau.',
            ],
            explain: b('Eut maille à partir avec + partit à vau-l’eau explains the publisher’s collapse cleanly.', '« Eut maille à partir avec » et « partit à vau-l’eau » expliquent avec élégance ce naufrage éditorial.'),
          }],
          [0, 'Et cette réédition préfacée avec fougue, que t’inspire-t-elle ?', 'And this passionately prefaced reissue—what do you make of it?'],
          [1, {
            options: [
              'Le préfacier pose à brûle-pourpoint la question de la postérité, mais son style incisif va encore faire florès !',
              'Le préfacier pose le vau-l’eau de but en blanc sans aucune maille.',
              'Oui, il a eu maille à partir avec la postérité à brûle-pourpoint.',
            ],
            explain: b('À brûle-pourpoint (abrupt opening challenge) + faire florès (succeed brilliantly) sparkles.', '« À brûle-pourpoint » et « faire florès » marient finesse critique et éclat.'),
          }],
        ],
      ),
    ],
    [
      b('À brûle-pourpoint & de but en blanc describe abrupt, unannounced questions or declarations.', 'À brûle-pourpoint et de but en blanc désignent une parole brusque et sans préambule.'),
      b('Faire florès (/flɔʁɛs/) = make a brilliant sensation; partir à vau-l’eau = fall into ruin.', 'Faire florès (/flɔʁɛs/) = connaître un vif succès ; partir à vau-l’eau = sombrer, péricliter.'),
      b('Avoir maille à partir avec quelqu’un = have a dispute or bone to pick with someone.', 'Avoir maille à partir avec quelqu’un = avoir un démêlé ou conflit avec lui.'),
    ],
    [
      ['à brûle-pourpoint', b('point-blank / abruptly', 'brusquement, sans prévenir')],
      ['de but en blanc', b('bluntly / without preamble', 'sans transition ni détour')],
      ['faire florès', b('to make a sensation', 'remporter un grand succès')],
      ['avoir maille à partir avec', b('to have a dispute with', 'avoir un différend avec')],
      ['partir à vau-l’eau', b('to go to rack and ruin', 'péricliter, sombrer')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-gems-belgian-swiss-french', 'ex2-perles-belgique-et-suisse'],
    b('Belgian & Swiss Romand Francophone gems', 'Perles de Belgique et de Suisse romande'),
    b('Savour authentic Belgian and Swiss French idioms immortalized in conversation and literature—without misreading them.', 'Savourez des expressions belges et suisses romandes authentiques sans commettre de contresens.'),
    [
      b('Understand Belgian classics il drache (it pours), à tantôt (see you shortly) and savoir for physical ability', 'Comprendre il drache, à tantôt et l’emploi belge de savoir'),
      b('Avoid the famous Swiss trap être déçu en bien (pleasantly surprised!) and decode ça joue / faire la file', 'Déjouer le piège suisse être déçu en bien (agréablement surpris !) et manier ça joue / faire la file'),
      b('Appreciate Belgian and Swiss literary nuances alongside standard metropolitan French', 'Situer ces tournures dans la richesse littéraire francophone'),
    ],
    13,
    [
      card(
        b('Five celebrated Belgian & Swiss Romand expressions', 'Cinq pépites de Belgique et de Suisse romande'),
        b(
          'Belgian and Swiss French—heard from Brussels to Geneva and celebrated in Simenon, Nothomb or Ramuz—offer delightful gems: **il drache** (Belgium & northern France: it is pouring with rain — *une drache nationale* on Belgium’s National Day!), **à tantôt** (Belgium, regional France & Québec: see you shortly / later today — NOT just noon!), **faire la file** (Belgium, Switzerland, Québec: to queue / stand in line, gracefully replacing *faire la queue*), **être déçu en bien** (Romand Switzerland: to be **pleasantly surprised** when something exceeds low expectations!), and **ça joue** / **ça joue pour moi** (Romand Switzerland: that works / all good / agreed!).',
          'De Bruxelles à Genève, les écrivains francophones et la vie quotidienne offrent des tournures savoureuses : **il drache** (Belgique : il pleut à verse — d’où la célèbre *drache nationale* du 21 juillet !), **à tantôt** (Belgique, Nord, Québec : à tout à l’heure, dans la journée), **faire la file** (Belgique, Suisse, Québec : faire la queue), **être déçu en bien** (Suisse romande : être **agréablement surpris**, constater mieux qu’on ne craignait !) et **ça joue** / **ça joue pour moi** (Suisse romande : cela me convient, c’est entendu !).',
        ),
        {
          table: {
            head: [b('Gem', 'Tournure'), b('Region', 'Région'), b('Exact meaning', 'Sens exact')],
            rows: [
              ['il drache', b('Belgium (also Flanders/Nord)', 'Belgique (et Nord)'), b('it is pouring down heavily', 'il pleut à verse')],
              ['à tantôt', b('Belgium / regional / Québec', 'Belgique / régions / Québec'), b('see you later today / shortly', 'à tout à l’heure (aujourd’hui)')],
              ['faire la file', b('Belgium / Switzerland / Québec', 'Belgique / Suisse / Québec'), b('to stand in line / queue', 'attendre en file (faire la queue)')],
              ['être déçu en bien', b('Romand Switzerland', 'Suisse romande'), b('to be pleasantly surprised', 'avoir une bonne surprise inattendue')],
              ['ça joue (pour moi)', b('Romand Switzerland', 'Suisse romande'), b('that works / sounds good', 'cela fonctionne, ça me convient')],
            ],
          },
          ex: [
            ['Prends ton parapluie à Bruxelles : il drache depuis ce matin !', 'Take your umbrella in Brussels: it has been pouring since this morning!'],
            ['Je redoutais ce colloque interminable, mais j’ai été déçu en bien : les débats étaient passionnants !', 'I dreaded that endless symposium, yet I was pleasantly surprised: the debates were fascinating!'],
            ['On se retrouve à 16 h devant la librairie ? — Ça joue pour moi, à tantôt !', 'Shall we meet at 4 p.m. outside the bookshop? — Works for me, see you shortly!'],
          ],
        },
      ),
      trap(
        b('Swiss « déçu en bien » & Belgian « savoir » vs « pouvoir »', 'Deux perles à ne jamais traduire à contresens !'),
        b(
          '1) If a friend from Lausanne tells you *« Ton exposé m’a vraiment **déçu en bien** ! »*, smile—it is a warm compliment! Unlike standard *déçu* (disappointed), **déçu en bien** means reality turned out **far better** than feared. 2) In Belgian French, **savoir** often expresses ability where Paris uses *pouvoir*: *« Tu **sais** me passer le sel ? »* or *« Je ne **sais** pas venir demain »* (I cannot make it tomorrow — not that I lack know-how!). Also remember **septante** (70), **nonante** (90), and Swiss **huitante** (80, in Vaud/Valais/Fribourg).',
          '1) Si un ami lausannois vous confie : *« Ce restaurant m’a **déçu en bien** ! »*, réjouissez-vous : il a eu une excellente surprise par rapport à ses attentes modestes ! 2) En Belgique, **savoir** exprime la possibilité matérielle là où la France dit *pouvoir* : *« Tu **sais** fermer la fenêtre ? »* ou *« Je ne **sais** pas venir ce soir »*. Sans oublier *septante*, *nonante* et le vaudois *huitante* !',
        ),
      ),
      flash(
        b('Belgium & Switzerland', 'Belgique et Suisse'),
        [
          ['il drache', b('it is pouring rain (BE)', 'il pleut à verse (Belgique)')],
          ['à tantôt', b('see you later today / shortly (BE/QC)', 'à tout à l’heure (Belgique / Québec)')],
          ['faire la file', b('to queue / wait in line (BE/CH/QC)', 'attendre dans une queue (BE/CH/QC)')],
          ['être déçu en bien', b('to be pleasantly surprised (CH)', 'avoir une excellente surprise (Suisse)')],
          ['ça joue', b('that works / agreed (CH)', 'cela convient, c’est bon (Suisse)')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('She expected little from the film and was pleasantly surprised by how moving it was.', 'Elle en attendait peu et a été agréablement surprise par la qualité du film.'),
          b('She hated the film even more than she feared.', 'Elle a été profondément déçue et furieuse après la séance.'),
          b('She could not get into the cinema because the queue was too long.', 'Elle n’a pas pu entrer à cause de la file d’attente.'),
          b('She thought the cinema was too expensive for students.', 'Elle a trouvé le billet beaucoup trop cher.'),
        ],
        {
          fr: 'En sortant du cinéma à Genève, Léa confie : « Honnêtement, je suis déçue en bien par ce documentaire ! »',
          explain: b('Swiss French être déçu en bien always means pleasantly surprised (a happy turnaround from low expectations).', 'L’helvétisme « être déçu en bien » signifie toujours avoir une bonne surprise.'),
        },
      ),
      sort(
        b('Sort into Belgian French gem or Swiss Romand gem.', 'Classez : Belgicisme ou Helvétisme (Suisse romande).'),
        [b('Belgian French', 'Belgique'), b('Swiss Romand French', 'Suisse romande')],
        [
          ['il drache', 0],
          ['être déçu en bien', 1],
          ['Je ne sais pas venir (pouvoir)', 0],
          ['ça joue pour moi', 1],
          ['la drache nationale', 0],
        ],
      ),
      gap(
        P.complete,
        'Sous une vraie ___ bruxelloise, nous avons dû faire la ___ vingt minutes devant le musée ; heureusement, l’exposition nous a déçus en ___, et à la sortie j’ai dit à mon ami suisse : « On prend un café à 17 h ? » — « Ça ___, à ___ ! »',
        [['drache'], ['file'], ['bien'], ['joue'], ['tantôt']],
        {
          choices: [
            ['drache', 'file', 'pluie'],
            ['file', 'drache', 'maille'],
            ['bien', 'mal', 'vau'],
            ['joue', 'sait', 'drache'],
            ['tantôt', 'florès', 'propos'],
          ],
          explain: b('Drache (downpour), faire la file (queue), déçus en bien (pleasantly surprised), ça joue, à tantôt.', 'Une drache, faire la file, déçus en bien, ça joue et à tantôt.'),
        },
      ),
      mc(
        P.best,
        [
          'Tu sais m’aider à porter cette valise ?',
          'Tu veux savoir cette valise ?',
          'Cette valise drache un peu.',
          'La valise fait florès ici.',
        ],
        {
          fr: 'Comment un ami belge vous demanderait-il couramment s’il est possible que vous l’aidiez avec un bagage ?',
          explain: b('In Belgian French, savoir replaces pouvoir for physical or practical possibility: Tu sais m’aider ?', 'En français de Belgique, savoir exprime la capacité ou possibilité : « Tu sais m’aider ? »'),
        },
      ),
      ord(
        P.order,
        'Ça joue pour moi, on se retrouve devant la gare à tantôt !',
        {
          tr: b('Works for me, see you in front of the station later today!', 'Ça joue pour moi, on se retrouve devant la gare à tantôt !'),
          extra: ['drache'],
          explain: b('Open with Swiss ça joue pour moi, then the meetup clause ending in à tantôt !', 'Accroche suisse « Ça joue pour moi » suivie du rendez-vous avec « à tantôt ».'),
        },
      ),
      dlg(
        b('A Belgian and a Swiss colleague in Brussels', 'Une pause entre un Bruxellois et une Vaudoise'),
        b('Thibault (from Brussels) and Céline (from Lausanne) compare the rainy conference day.', 'Thibault (Bruxelles) et Céline (Lausanne) échangent pendant un colloque.'),
        [['Thibault', 'm'], ['Céline', 'f']],
        [
          [0, 'Regarde dehors, il drache déjà ! Tu sais me prêter ton deuxième parapluie pour courir à la librairie ?', 'Look outside, it is already pouring! Can you lend me your second umbrella to run to the bookshop?'],
          [1, {
            options: [
              'Avec plaisir ! Au fait, tu craignais que la conférence de ce matin soit sèche, mais j’ai été déçue en bien par l’orateur !',
              'Avec plaisir ! Oui, je sais que l’orateur a draché en bien toute la salle !',
              'Désolée, j’ai été déçue en bien parce que je n’ai rien aimé.',
            ],
            explain: b('Déçue en bien warmly celebrates an unexpectedly brilliant speaker.', '« Déçue en bien » salue la belle surprise de la conférence.'),
          }],
          [0, 'Moi aussi ! Et il n’y avait même pas trop de monde à faire la file pour les dédicaces. On dîne ensemble à septante-cinq mètres d’ici à 19 h ?', 'Me too! And not even too many people queuing for book signings. Dinner together 75 metres from here at 7 p.m.?'],
          [1, {
            options: [
              'Ça joue pour moi ! À tantôt devant l’entrée du théâtre !',
              'À tantôt : cela veut dire rendez-vous la semaine prochaine !',
              'Non, à Lausanne on ne fait jamais la file à tantôt.',
            ],
            explain: b('Ça joue pour moi + À tantôt blends Swiss and Belgian warmth naturally.', '« Ça joue pour moi » et « À tantôt » unissent avec naturel les deux variétés francophones.'),
          }],
        ],
      ),
    ],
    [
      b('Il drache (BE) = it pours; à tantôt (BE/QC) = see you later today; Belgian savoir = pouvoir.', 'Il drache (Belgique) = il pleut fort ; à tantôt = à tout à l’heure ; savoir (Belgique) = pouvoir.'),
      b('Faire la file replaces faire la queue gracefully in Belgium, Switzerland and Québec.', 'Faire la file s’emploie couramment en Belgique, en Suisse et au Québec.'),
      b('Être déçu en bien (CH) = be pleasantly surprised; ça joue = works / sounds good.', 'Être déçu en bien (Suisse) = avoir une bonne surprise ; ça joue = cela convient.'),
    ],
    [
      ['il drache', b('it is pouring down (Belgium)', 'il pleut à verse (Belgique)')],
      ['à tantôt', b('see you later today (BE/QC)', 'à tout à l’heure')],
      ['faire la file', b('to stand in line (BE/CH/QC)', 'attendre dans une file (faire la queue)')],
      ['être déçu en bien', b('to be pleasantly surprised (CH)', 'être agréablement surpris (Suisse)')],
      ['ça joue', b('that works / sounds good (CH)', 'cela me convient (Suisse)')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-gems-quebec-literature-idioms', 'ex2-perles-quebec-et-francophonie'],
    b('Québec literary & winter poetry gems', 'Pépites du Québec : amour classique et poésie boréale'),
    b('Savour Québec’s living blend of classical 17th-century grace and vivid northern imagery—and weave Francophone idioms into C2 prose.', 'Goûter le mariage québécois d’élégance classique et d’images nordiques dans un récit ou commentaire C2.'),
    [
      b('Master poetic Québec gems: tomber en amour (avec), tirer une bûche and pelleter des nuages', 'Comprendre tomber en amour, tirer une bûche et pelleter des nuages'),
      b('Decode vivid irony in avoir du front tout le tour de la tête and se faire passer un sapin', 'Décoder l’ironie de avoir du front tout le tour de la tête et se faire passer un sapin'),
      b('Write a refined C2 literary vignette or cultural essay blending French, Belgian/Swiss and Québec gems', 'Rédiger un texte C2 élégant mêlant perles littéraires de France, de Suisse/Belgique et du Québec'),
    ],
    13,
    [
      card(
        b('Five celebrated Québec literary & vivid idioms', 'Cinq joyaux du français québécois'),
        b(
          'Québec French—from Gabrielle Roy and Michel Tremblay to Dany Laferrière—pairs 17th-century poetry with forest-and-winter grit: **tomber en amour (avec)** (to fall head over heels in love — classical French archaism alive every day!), **tirer une bûche** (pull up a chair / sit down warmly with us — literally drag up a log by the hearth), **pelleter des nuages** (to chase pipe dreams / live with one’s head in the clouds — literally shovel clouds), **avoir du front tout le tour de la tête** (to have outrageous nerve / shameless audacity), and **se faire passer un sapin** (to get conned / be sold a bill of goods — from lumber fraud swapping pine for inferior fir!).',
          'Le français du Québec — illustré par Gabrielle Roy, Michel Tremblay ou Kim Thúy — unit grâce classique du XVIIe siècle et poésie hivernale : **tomber en amour (avec)** (s’éprendre passionnément), **tirer une bûche** (s’approcher d’un siège et s’installer chaleureusement), **pelleter des nuages** (rêvasser à des projets irréalistes, bâtir des châteaux en Espagne), **avoir du front tout le tour de la tête** (avoir un culot monstre, une audace sans gêne) et **se faire passer un sapin** (se faire duper ou arnaquer, souvenir du commerce du bois).',
        ),
        {
          ex: [
            ['Entre et tire-toi une bûche, le thé vient tout juste d’infuser !', 'Come on in and pull up a chair, the tea has just steeped!'],
            ['Dès son arrivée en Gaspésie, la romancière est tombée en amour avec la lumière du fleuve.', 'As soon as she arrived in Gaspésie, the novelist fell in love with the river light.'],
            ['À ce prix-là pour une voiture sans freins, je crains qu’on t’ait passé un sapin !', 'At that price for a car without brakes, I am afraid you got sold a lemon!'],
          ],
        },
      ),
      culture(
        b('Why Québec French is both older and younger than Paris French', 'Pourquoi le québécois enchante les lettres françaises'),
        b(
          'Far from “anglicized”, literary Québec French preserved pure classical idioms like **tomber en amour** or **à tantôt** while coining sparkling metaphors from winter and logging (**pelleter des nuages**, **tirer une bûche**, **passer un sapin**). Notice too: whereas Metropolitan French says *tomber amoureux de*, Québec uses **tomber en amour avec** (*avec*, never *de*!).',
          'Loin des clichés, la langue littéraire québécoise conserve de purs bijoux classiques (**tomber en amour**, **à tantôt**) tout en forgeant des images forestières d’une rare vigueur (**pelleter des nuages**, **tirer une bûche**, **se faire passer un sapin**). Notez la préposition : on dit **tomber en amour avec** quelqu’un ou un lieu (et non *de*).',
        ),
      ),
      flash(
        b('Québec Francophone gems', 'Perles du Québec'),
        [
          ['tomber en amour avec', b('to fall deeply in love with', 's’éprendre passionnément de')],
          ['tirer une bûche', b('to pull up a chair / join warmly', 'prendre une chaise, s’installer')],
          ['pelleter des nuages', b('to daydream / chase unrealistic plans', 'rêvasser, bâtir des châteaux en l’air')],
          ['avoir du front tout le tour de la tête', b('to have unbelievable nerve / cheek', 'avoir un culot formidable')],
          ['se faire passer un sapin', b('to get tricked / sold a dud', 'se faire duper, arnaquer')],
        ],
      ),
      mc(
        P.best,
        [
          'du front tout le tour de la tête',
          'tiré une bûche avec nous',
          'pelleté des nuages ce matin',
          'tombé en amour avec la facture',
        ],
        {
          fr: 'Après avoir brisé ma guitare sans s’excuser, il ose encore me demander de la lui prêter demain ! Il a vraiment ___ !',
          explain: b('Brazen, shameless audacity is avoir du front tout le tour de la tête.', 'Un culot absolument sans gêne se dit avoir du front tout le tour de la tête.'),
        },
      ),
      pairs(
        P.match,
        [
          ['tomber en amour avec', b('to fall deeply in love with', 's’éprendre passionnément')],
          ['tirer une bûche', b('to pull up a seat warmly', 's’asseoir convivialement')],
          ['pelleter des nuages', b('to chase airy illusions', 'se bercer d’utopies irréalistes')],
          ['avoir du front tout le tour de la tête', b('to display monumental cheek', 'avoir un aplomb sans limite')],
          ['se faire passer un sapin', b('to be cheated in a deal', 'se faire berner')],
        ],
      ),
      gap(
        P.complete,
        'Assieds-toi donc, tire-toi une ___ ! Tu me dis que tu veux ouvrir un cinéma sans un sou en poche ? Je t’aime bien, mais tu ___ des nuages, et ce vendeur risque de te ___ un sapin !',
        [['bûche'], ['pelletes', 'pellettes'], ['passer']],
        {
          choices: [
            ['bûche', 'maille', 'file'],
            ['pelletes', 'tires', 'draches'],
            ['passer', 'couper', 'tomber'],
          ],
          explain: b('Tirer une bûche (sit down), pelleter des nuages (dream unrealistically), passer un sapin (con someone). Note modern 1990/standard spelling pelleter -> tu pelletes or tu pellettes.', 'Tirer une bûche, pelleter des nuages et passer un sapin.'),
        },
      ),
      dlg(
        b('By the fireplace in Charlevoix', 'Au coin du feu dans Charlevoix'),
        b('Émilie welcomes her Parisian friend Bastien to a snowy cabin in Québec.', 'Émilie accueille son ami parisien Bastien dans un chalet québécois.'),
        [['Émilie', 'f'], ['Bastien', 'm']],
        [
          [0, 'Entre vite, il neige fort ! Tire-toi une bûche près du poêle pendant que je verse le cidre chaud.', 'Come right in, it is snowing hard! Pull up a chair near the stove while I pour the hot cider.'],
          [1, {
            options: [
              'Merci Émilie ! Je crois que je suis déjà tombé en amour avec ce paysage d’hiver… mais j’ai failli me faire passer un sapin en louant des raquettes hors de prix au village !',
              'Merci ! J’ai tiré un sapin pour tomber dans les nuages devant le village.',
              'Avec plaisir, j’ai eu du front tout le tour des raquettes.',
            ],
            explain: b('Tomber en amour avec (love the winter scenery) + se faire passer un sapin (almost overcharged) weaves both idioms gracefully.', '« Tombé en amour avec » et « se faire passer un sapin » s’enchaînent avec naturel.'),
          }],
          [0, 'Tu as bien fait de refuser : certains loueurs ont du front tout le tour de la tête avec les touristes ! Et ton projet d’ouvrir une librairie ici ?', 'You did well to refuse: some rental shops have incredible nerve with tourists! And your plan to open a bookshop here?'],
          [1, {
            options: [
              'Mes amis parisiens trouvent que je pellete des nuages, mais avec un vrai plan d’affaires, ça joue — j’espère même être déçu en bien sur la fréquentation !',
              'Oui, je pellete des sapins à brûle-pourpoint depuis ce matin !',
              'Non, ma librairie est déjà partie à tantôt.',
            ],
            explain: b('Blending Québec (pelleter des nuages) and Swiss (ça joue, déçu en bien) celebrates the whole Francophone spectrum!', 'Mêler le québécois (pelleter des nuages) et l’helvétisme (ça joue, déçu en bien) célèbre la francophonie.'),
          }],
        ],
      ),
      write(
        b('Write a C2 Francophone literary vignette', 'Rédiger une vignette littéraire francophone C2'),
        b('Write a vivid literary scene or critical appreciation (120–170 words) celebrating the richness of the French language across France, Belgium, Switzerland and Québec. Weave naturally at least four rare idioms from this course (for example: à brûle-pourpoint, faire florès, avoir maille à partir avec, partir à vau-l’eau, il drache, à tantôt, être déçu en bien, tomber en amour avec, tirer une bûche, pelleter des nuages, se faire passer un sapin).', 'Écrivez une scène littéraire ou un billet critique (120–170 mots) célébrant la vitalité du français entre France, Belgique, Suisse et Québec. Tissez avec justesse au moins quatre perles du cours (à brûle-pourpoint, faire florès, maille à partir avec, vau-l’eau, il drache, à tantôt, déçu en bien, tomber en amour avec, tirer une bûche, pelleter des nuages, passer un sapin…).'),
        120,
        170,
        [
          b('Include at least two Francophone regional gems (Belgian, Swiss or Québec) in authentic context', 'Intégrer au moins deux tournures régionales (belge, suisse ou québécoise) dans leur contexte exact'),
          b('Include at least one classical French literary idiom (à brûle-pourpoint, faire florès, vau-l’eau, maille à partir)', 'Employer au moins une tournure littéraire classique avec précision'),
          b('Maintain rich, cohesive C2 prose celebrating Francophone diversity', 'Soigner l’élégance, le rythme et la cohérence d’une prose de niveau C2'),
        ],
        'À peine descendu du train sous une drache bruxelloise qui ne décourageait guère les passants faisant la file devant les bouquinistes, j’entrai m’abriter chez un vieux libraire chaleureux. « Tirez-vous une bûche, me lança à brûle-pourpoint ce Québécois installé en Belgique depuis vingt ans, vous allez tomber en amour avec cette édition rare ! » Lui-même avait jadis eu maille à partir avec des éditeurs trop pressés, avant que sa revue confidentielle ne finisse par faire florès des bords du Saint-Laurent jusqu’à Lausanne. Je redoutais de but en blanc une réédition anodine ; j’en fus délicieusement déçu en bien. Loin de pelleter des nuages, ce passeur de mots prouvait qu’entre Montréal, Genève, Bruxelles et Paris, la langue n’est pas prête à partir à vau-l’eau.',
      ),
    ],
    [
      b('Tomber en amour avec (never de) = fall passionately in love with; tirer une bûche = pull up a chair warmly.', 'Tomber en amour avec = s’éprendre passionnément ; tirer une bûche = s’installer amicalement.'),
      b('Pelleter des nuages = chase airy illusions; se faire passer un sapin = get swindled.', 'Pelleter des nuages = rêvasser à des chimères ; se faire passer un sapin = se faire berner.'),
      b('Avoir du front tout le tour de la tête = have extraordinary cheek or audacity.', 'Avoir du front tout le tour de la tête = faire preuve d’un culot monumental.'),
    ],
    [
      ['tomber en amour avec', b('to fall deeply in love with (QC)', 's’éprendre passionnément de (Québec)')],
      ['tirer une bûche', b('to pull up a seat warmly (QC)', 'prendre place convivialement (Québec)')],
      ['pelleter des nuages', b('to chase pipe dreams (QC)', 'rêver de projets irréalistes (Québec)')],
      ['avoir du front tout le tour de la tête', b('to have colossal nerve (QC)', 'avoir un culot incroyable (Québec)')],
      ['se faire passer un sapin', b('to get duped / swindled (QC)', 'se faire arnaquer (Québec)')],
    ],
  ),
];

export default lessons;

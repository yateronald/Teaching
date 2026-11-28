import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C2 level, conversation becomes an art of timing, nuance and verbal sparkle. Master French salon wit: wield deadpan understatement (litote), parry playful barbs without breaking stride, feign mock innocence with finesse and pivot effortlessly into a dazzling closing remark.',
    'Au niveau C2, la conversation devient un art du tempo, de l’ellipse et de l’esprit. Maîtrisez la repartie vive à la française : maniez la litote et l’ironie pince-sans-rire, parez une pique du tac au tac sans vous départir de votre sourire, feignez l’étonnement avec grâce et pivotez vers une chute brillante.',
  ),
  outcomes: [
    b('Wield deadpan understatement (litote) and refined irony cleanly', 'Manier la litote et l’ironie pince-sans-rire avec justesse'),
    b('Parry playful jabs du tac au tac without sounding rattled', 'Parer une pique du tac au tac sans jamais perdre son calme'),
    b('Conjugate feindre cleanly for playful rhetorical poise', 'Conjuguer feindre au présent pour jouer la fausse candeur'),
    b('Pivot smoothly across registers and land a classic bon mot', 'Pivoter d’un registre à l’autre et conclure sur un trait d’esprit'),
  ],
};

const C = 'cv-repartee-salons';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-wit-understatement', 'cv-esprit-litote-ironie'],
    b('Understatement, litote & dry irony', 'Litote, sous-entendu et ironie pince-sans-rire'),
    b('Say far more by saying slightly less, using classic French understatement and deadpan elegance.', 'En dire davantage en disant moins, grâce à la litote et à l’ironie pince-sans-rire.'),
    [
      b('Recognise and deploy classic French litotes (C’est peu dire, On a vu plus discret)', 'Employer des litotes élégantes (C’est peu dire, On a vu plus discret)'),
      b('Deliver dry irony without heavy winking or sarcasm', 'Dosage fin d’ironie pince-sans-rire sans sarcasme lourd'),
      b('Qualify sweeping claims gracefully with À ceci près que…', 'Nuancer avec élégance grâce à À ceci près que…'),
    ],
    13,
    [
      card(
        b('The power of saying less (la litote)', 'Dire beaucoup en ayant l’air de retenir ses mots'),
        b(
          'In French salon wit, thunderous superlatives feel clumsy; **understatement** (*la litote*) cuts far deeper with a calm smile: **C’est peu dire.** · **Disons que la modestie ne l’étouffe pas.** · **On a connu démarrage plus serein.** · **À ceci près que le détail change tout.** Keep your delivery deadpan—**pince-sans-rire**—and let the listener connect the dots.',
          'Dans la conversation d’esprit à la française, l’excès de superlatifs paraît lourd ; la **litote** porte bien plus juste : **C’est peu dire.** · **Disons que la modestie ne l’étouffe pas.** · **On a connu entrée en matière plus discrète.** · **À ceci près que ce détail renverse tout.** L’art **pince-sans-rire** laisse l’auditeur savourer le sous-entendu.',
        ),
        {
          table: {
            head: [b('Device', 'Procédé'), b('French line', 'Trait d’esprit'), b('Hidden force', 'Portée réelle')],
            rows: [
              [b('Litote', 'Litote'), 'Ce n’est pas exactement un triomphe.', b('A polite way of saying total flop', 'Échec patent dit avec douceur')],
              [b('Deadpan jab', 'Pince-sans-rire'), 'Vous ne manquez pas de toupet.', b('Admiring/teasing boldness', 'Souligne un culot certain')],
              [b('Sharp caveat', 'Correctif fin'), 'À ceci près que l’inverse est vrai.', b('Flips premise politely', 'Démonte l’argument en un trait')],
              [b('Mock praise', 'Faux éloge'), 'On a vu plus timide comme ambition.', b('Teases grandiosity softly', 'Épingle une démesure souriante')],
            ],
          },
          ex: [
            ['Dire que la soirée fut mouvementée, c’est peu dire.', 'To say the evening was eventful is putting it mildly.'],
            ['L’idée est audacieuse — à ceci près qu’elle suppose de réinventer la gravité.', 'The idea is bold—save for the tiny detail that it requires reinventing gravity.'],
          ],
        },
      ),
      tip(
        b('Why deadpan beats heavy sarcasm', 'Pince-sans-rire plutôt que gros sabots'),
        b(
          'Heavy sarcasm (*« Oh bravo, quel génie ! »*) feels bitter and obvious. True French *esprit* stays serene and slightly admiring in form: **« J’admire la sérénité avec laquelle vous réécrivez l’histoire ! »**',
          'Le sarcasme appuyé (*« Bravo le génie ! »*) sent l’aigreur. Le véritable **esprit** garde une courtoisie glacée ou souriante : **« J’admire l’aisance avec laquelle vous réinventez les faits ! »**',
        ),
      ),
      flash(
        b('Salon understatement & irony', 'Litote et ironie pince-sans-rire'),
        [
          ['C’est peu dire.', b('That’s an understatement.', 'Dit plus par la retenue')],
          ['pince-sans-rire', b('deadpan / wry', 'qui raille sans rire lui-même')],
          ['ne pas manquer de toupet', b('to have some nerve / cheek', 'faire preuve d’un beau culot')],
          ['À ceci près que…', b('Except for the slight fact that…', 'restriction ironique et ciselée')],
          ['la litote', b('understatement', 'dire moins pour suggérer plus')],
        ],
      ),
      mc(
        P.best,
        [
          'Votre scénario ne manque certes pas de souffle — à ceci près que les chiffres refusent obstinément de suivre.',
          'Votre scénario est nul et vous êtes complètement à côté de la plaque.',
          'Oh oui, quel génie absolu, tout le monde vous applaudit !',
          'Je n’ai absolument rien compris à ce que vous venez de raconter.',
        ],
        {
          fr: 'Dans un dîner vif, un convive défend une théorie brillante mais fragile :',
          explain: b('Praising the flair (« ne manque pas de souffle ») before flipping via « à ceci près que » exemplifies polished C2 wit.', 'Saluer l’allure avant de piquer avec « à ceci près que » illustre l’esprit C2.'),
        },
      ),
      sort(
        b('Sort into Subtle C2 wit or Heavy / blunt sarcasm.', 'Classez : trait d’esprit C2 ou sarcasme lourd.'),
        [b('Subtle C2 wit', 'Esprit fin C2'), b('Blunt sarcasm', 'Sarcasme lourd')],
        [
          ['Disons que la nuance n’était pas sa priorité ce soir.', 0],
          ['C’était vraiment stupide comme remarque !', 1],
          ['On a connu des projets plus discrets dans leur modestie.', 0],
          ['Bravo champion, quelle idée ridicule !', 1],
          ['À ceci près que la réalité résiste un peu à l’enthousiasme.', 0],
          ['Franchement, tais-toi, tu dis n’importe quoi.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Dire qu’il aime monopoliser la scène, c’est ___ dire ! Il faut reconnaître qu’il ne manque pas de ___, à ceci ___ qu’il oublie parfois d’écouter.',
        [['peu'], ['toupet'], ['près']],
        {
          choices: [
            ['peu', 'trop', 'bien'],
            ['toupet', 'peine', 'honte'],
            ['près', 'loin', 'tôt'],
          ],
          explain: b('c’est peu dire, ne pas manquer de toupet, à ceci près que.', 'Locutions figées de haut niveau : c’est peu dire, manquer de toupet, à ceci près que.'),
        },
      ),
      ord(
        P.order,
        'Disons que la modestie ne l’étouffe pas tout à fait.',
        {
          tr: 'Let’s say modesty isn’t exactly suffocating him.',
          extra: ['jamais'],
          explain: b('Disons que… frames wry understatement gracefully.', 'Disons que… adoucit en apparence une pique amusée.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le sous-entendu', b('the unspoken implication', 'ce qu’on laisse deviner')],
          ['pince-sans-rire', b('deadpan / dryly witty', 'humour froid et sérieux')],
          ['avoir du culot', b('to have nerve / audacity', 'oser sans complexe')],
          ['à ceci près que', b('save for the fact that', 'réserve décisive')],
          ['manier l’ellipse', b('to use understatement / omission', 'suggérer sans tout dire')],
        ],
      ),
    ],
    [
      b('Use understatement (C’est peu dire / Disons que…) to sharpen wit without raising your voice.', 'Employer la litote (C’est peu dire / Disons que…) pour piquer sans hausser le ton.'),
      b('Deliver dry irony with serene, polite form (pince-sans-rire).', 'Garder une forme courtoise dans l’ironie pince-sans-rire.'),
      b('Flip fragile arguments lightly using À ceci près que…', 'Renverser un propos fragile avec À ceci près que…'),
    ],
    [
      ['la litote', b('understatement', 'figure qui atténue pour renforcer')],
      ['pince-sans-rire', b('deadpan', 'moqueur sans sourire')],
      ['le toupet', b('cheek / audacity', 'hardiesse un peu effrontée')],
      ['à ceci près que', b('except that / save that', 'restriction ironique')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-wit-parrying', 'cv-esprit-esquiver-piquer'],
    b('Parrying barbs & turning remarks', 'Parer une pique et retourner le trait'),
    b('Catch a playful dig mid-air, turn its momentum with grace and show unshakeable composure.', 'Attraper une pique au vol, en retourner l’élan avec élégance et garder un sang-froid souriant.'),
    [
      b('Deflect teasing attacks with self-deprecating poise', 'Désamorcer une pique par l’autodérision maîtrisée'),
      b('Conjugate feindre cleanly for playful rhetorical astonishment', 'Conjuguer feindre au présent pour jouer la fausse candeur'),
      b('Turn a critic’s phrasing back into a witty counter-point', 'Reprendre le mot de l’adversaire pour retourner le trait'),
    ],
    13,
    [
      card(
        b('Jiu-jitsu verbal: absorbing and redirecting', 'L’esquive souriante : absorber et renvoyer'),
        b(
          'In high-register repartee, getting ruffled means losing the exchange. Catch the jab by echoing or exaggerating it lightly: **Je plaide coupable avec enthousiasme !** · **Vous me flattez presque en me croyant si machiavélique.** · **Vous avez raison : j’avoue feindre l’étonnement pour vous faire plaisir.** Redirect with **Pour autant…** or **Reste à savoir si…**',
          'Dans une joute d’esprit, s’agacer revient à perdre la main. Accueillez la pique en l’épousant à demi : **Je plaide coupable avec enthousiasme !** · **Vous me prêtez là un génie presque inquiétant.** · **Je confesse feindre parfois la surprise par pure courtoisie.** Puis relancez : **Reste à savoir si…**',
        ),
        {
          ex: [
            ['Me reprocher ma prudence ? C’est le plus joli compliment qu’on m’ait fait ce trimestre.', 'Reproaching my caution? That’s the nicest compliment I’ve had this quarter.'],
            ['Je feins l’innocence, bien sûr, mais chacun connaît la vraie réponse ici.', 'I feign innocence, of course, though everyone here knows the real answer.'],
          ],
        },
      ),
      trap(
        b('Never lose your smile or turn personal', 'Ne piquez jamais en dessous de la ceinture'),
        b(
          'True *esprit* targets vanity, ideas or contradictions—never appearance, origin or real vulnerability. The golden test: **both sides can still clink glasses five minutes later.**',
          'Le véritable esprit vise l’argument, la vanité ou le paradoxe — jamais la fragilité réelle d’un convive. La règle d’or : **pouvoir encore trinquer ensemble cinq minutes plus tard.**',
        ),
      ),
      flash(
        b('Parrying & counter-wit phrases', 'Parades et ripostes élégantes'),
        [
          ['Je plaide coupable !', b('I plead guilty! (playful)', 'assume avec panache et humour')],
          ['du tac au tac', b('tit for tat / without missing a beat', 'réponse immédiate et vive')],
          ['feindre l’étonnement', b('to feign astonishment', 'jouer la fausse surprise')],
          ['prêter à quelqu’un', b('to attribute to someone', 'supposer chez l’autre')],
          ['tomber à plat', b('to fall flat', 'trait d’esprit raté')],
        ],
      ),
      conj(
        'feindre',
        b('présent', 'présent'),
        [
          ['je', 'feins'],
          ['tu', 'feins'],
          ['il / elle', 'feint'],
          ['nous', 'feignons'],
          ['vous', 'feignez'],
          ['ils / elles', 'feignent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice -nd- disappears in plural: nous feignons, vous feignez, ils feignent (like peindre/craindre).', 'Le -d- disparaît au pluriel devant -gn- : nous feignons, vous feignez, ils feignent.'),
        },
      ),
      mc(
        P.best,
        [
          'Je prends la remarque comme un hommage discret à ma constance — même si je vous soupçonne d’en rajouter un peu !',
          'C’est faux et vous dites ça uniquement par jalousie.',
          'Ne me parlez pas sur ce ton devant nos invités.',
          'Oui, pardon, j’ai sûrement tout gâché encore une fois.',
        ],
        {
          fr: 'Un ami vous taquine au salon : « Avec toi, même les improvisations sont préparées trois semaines à l’avance ! »',
          explain: b('Reframing a tease as « un hommage discret » while teasing back gently keeps the banter sparkling.', 'Transformer la taquinerie en « hommage discret » tout en souriant entretient l’esprit.'),
        },
      ),
      gap(
        P.completeText,
        'Me soupçonner d’un tel calcul ? Je ___ coupable avec joie ! Avouez tout de même que vous ___ l’indignation pour mieux ___ mon propos.',
        [['plaide'], ['feignez'], ['esquiver']],
        {
          choices: [
            ['plaide', 'jure', 'nie'],
            ['feignez', 'feindez', 'feignezs'],
            ['esquiver', 'suivre', 'aider'],
          ],
          explain: b('plaider coupable, vous feignez (not feindez!), esquiver un propos.', 'plaider coupable, vous feignez (et non *feindez), esquiver.'),
        },
      ),
      ord(
        P.order,
        'Vous me prêtez là des intentions bien trop flatteuses.',
        {
          tr: 'You’re attributing far too flattering intentions to me there.',
          extra: ['prêtez-vous'],
          explain: b('Declarative word order Vous me prêtez là… keeps poise unhurried.', 'L’ordre déclaratif Vous me prêtez là… préserve une aisance détendue.'),
        },
      ),
      dlg(
        b('Sparkling banter at a dinner', 'Joute aimable à table'),
        b('Valérie parries Henri’s playful jab about arriving fashionably late.', 'Valérie répond du tac au tac à Henri qui la taquine sur son retard élégant.'),
        [['Henri', 'm'], ['Valérie', 'f']],
        [
          [0, 'Quelle ponctualité toute littéraire, Valérie ! Nous pensions déjà lancer le dessert en votre honneur.', 'What remarkably literary punctuality, Valérie! We were already thinking of starting dessert in your honour.'],
          [1, {
            options: [
              'Voyez mon sens du sacrifice : je voulais vous laisser le temps de médire de moi à l’aise !',
              'Il y avait des bouchons partout, ce n’est vraiment pas de ma faute !',
              'Vous êtes toujours aussi désagréable dès que j’arrive.',
            ],
            explain: b('Playful self-deprecation (« sens du sacrifice ») turns a jab into instant laughter.', 'L’autodérision joueuse (« sens du sacrifice ») retourne aussitôt la pique.'),
          }],
          [0, 'Touché ! Et je parie que vous allez feindre d’avoir oublié le moindre reproche d’ici l’entrée.', 'Touché! And I bet you’ll feign having forgotten the slightest reproach by the starter.'],
          [1, {
            options: [
              'Mieux encore : je vous dispense même de vos excuses pour votre propre avance.',
              'Bien sûr que non, je garde rancune toute la soirée.',
              'Oui, j’oublie toujours tout de toute façon.',
            ],
            explain: b('Flipping « my lateness » into « your earliness » closes the volley with pure C2 flair.', 'Retourner « mon retard » en « votre avance » conclut la passe d’armes avec brio.'),
          }],
        ],
      ),
    ],
    [
      b('Absorb a jab playfully before turning it: Je plaide coupable / Vous me prêtez là…', 'Accueillir la pique en souriant avant de la renvoyer : Je plaide coupable / Vous me prêtez là…'),
      b('Keep wit above the belt: tease ideas and paradoxes, never real vulnerabilities.', 'Viser le paradoxe ou l’idée, jamais une blessure réelle.'),
      b('Master the -gn- stem in feindre plural forms (nous feignons, vous feignez).', 'Maîtriser le radical en -gn- de feindre au pluriel (nous feignons, vous feignez).'),
    ],
    [
      ['plaider coupable', b('to plead guilty (jokingly)', 'reconnaître avec panache')],
      ['feindre', b('to feign / pretend', 'simuler avec art')],
      ['prêter des intentions', b('to ascribe motives', 'supposer une arrière-pensée')],
      ['tomber à plat', b('to fall flat', 'manquer son effet')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-wit-pivoting', 'cv-esprit-pivoter-briller'],
    b('Register pivots & the art of the bon mot', 'Pivots de registre et trait final'),
    b('Glide seamlessly between lofty literary phrasing and crisp colloquial warmth, then end on a sparkling bon mot.', 'Glisser avec grâce du registre soutenu au trait familier choisi, puis conclure sur un mot d’esprit mémorable.'),
    [
      b('Shift registers intentionally for comic or rhetorical contrast', 'Jouer sur la rupture de registre pour créer un contraste vif'),
      b('Rescue awkward silences or faux pas gracefully', 'Rattraper un faux pas ou un silence gênant avec élégance'),
      b('Write a sparkling C2 salon rejoinder or witty toast', 'Rédiger une réplique de salon ou un toast spirituel C2'),
    ],
    13,
    [
      card(
        b('Pivoting registers and landing the bon mot', 'Jouer des registres et ciseler le trait final'),
        b(
          'Master speakers delight listeners by switching tone in half a sentence—pairing grand vocabulary with an earthy conclusion: **On attendait une révolution copernicienne ; nous eûmes droit à un courant d’air.** Rescue awkwardness smoothly with **Fermons vite cette parenthèse avant qu’elle ne fasse jurisprudence !** And finish cleanly with an asymmetric twist—**le mot de la fin**—never over-explained.',
          'Les grands causeurs jouent sur le contraste : vêtir une chute toute simple d’un habit noble — **On nous annonçait un séisme intellectuel ; nous eûmes un courant d’air.** Rattraper un impair avec panache : **Fermons vite cette parenthèse avant qu’elle ne fasse jurisprudence !** Puis laisser résonner **le trait final**, bref et sans commentaire.',
        ),
        {
          ex: [
            ['Bref, pour parler comme Montaigne — ou plutôt comme mon boulanger — tout est question de levain.', 'In short, to speak like Montaigne—or rather like my baker—it’s all a matter of yeast.'],
            ['N’expliquez jamais un bon mot : qui le commente le désamorce.', 'Never explain a bon mot: whoever comments on it defuses it.'],
          ],
        },
      ),
      culture(
        b('L’esprit de l’escalier — and beating it!', 'Prendre de vitesse « l’esprit de l’escalier »'),
        b(
          'Coined by Diderot, **l’esprit de l’escalier** means thinking of the perfect reply only once you are halfway down the stairs leaving the party. The secret of quick French repartee is not rehearsing insults—it is listening closely to **one word** your partner just used and pivoting straight off it.',
          'Forgée par Diderot, l’expression **l’esprit de l’escalier** désigne la réplique brillante qui vous vient trop tard, en descendant l’escalier. Le secret de la vivacité d’esprit ne tient pas à des phrases apprises, mais à l’art de cueillir **un seul mot** de l’autre pour rebondir aussitôt.',
        ),
      ),
      mc(
        P.best,
        [
          'On nous promettait les Lumières ; on s’est contenté d’une lampe de poche — mais reconnaissons qu’elle éclaire bien le buffet.',
          'La conférence était très mauvaise, heureusement qu’il y a à manger.',
          'Haha, c’est ce qu’on appelle une blague sur les Lumières, vous avez compris ?',
          'Bref, voilà, ce n’était pas extraordinaire comme soirée.',
        ],
        {
          fr: 'À la sortie d’une conférence un peu prétentieuse suivie d’un excellent cocktail, vous glissez en souriant :',
          explain: b('Contrasting lofty « les Lumières » with « lampe de poche » and « buffet » nails C2 register shift without bitterness.', 'Contraster « les Lumières », « lampe de poche » et « buffet » réussit une rupture de registre fine et souriante.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’esprit de l’escalier', b('thinking of a witty reply too late', 'trouver la réplique après coup')],
          ['faire jurisprudence', b('to set a dangerous precedent', 'servir de modèle embarrassant')],
          ['un trait d’esprit', b('a flash of wit / witticism', 'formule brève et brillante')],
          ['rupture de registre', b('deliberate shift in tone/register', 'contraste soutenu / familier')],
          ['sauver la mise', b('to save the day / salvage face', 'rattraper une situation délicate')],
        ],
      ),
      sort(
        b('Sort into Effortless C2 polish or Over-explained / awkward.', 'Classez : finition C2 maîtrisée ou commentaire maladroit.'),
        [b('C2 polish', 'Finition C2'), b('Over-explained', 'Lourdeur')],
        [
          ['Fermons cette parenthèse avant qu’elle ne fasse jurisprudence.', 0],
          ['Attendez, je vais vous expliquer pourquoi c’est ironique.', 1],
          ['On attendait un orage ; nous eûmes à peine une brise.', 0],
          ['C’était de l’humour pince-sans-rire, ne le prenez pas mal.', 1],
          ['Tout est dans la chute — et dans l’art de s’arrêter là.', 0],
          ['Bref, c’est drôle parce que les deux mots se ressemblent.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Pour éviter l’___ de l’escalier, cueillez un mot au vol et ___ de registre : vêtir un détail trivial d’un habit noble suffit souvent à ___ la mise.',
        [['esprit'], ['changez'], ['sauver']],
        {
          choices: [
            ['esprit', 'humour', 'élan'],
            ['changez', 'gardez', 'cachez'],
            ['sauver', 'perdre', 'quitter'],
          ],
          explain: b('l’esprit de l’escalier, changer de registre, sauver la mise.', 'Expressions C2 : esprit de l’escalier, changer de registre, sauver la mise.'),
        },
      ),
      dlg(
        b('Rescuing an awkward dinner slip', 'Rattraper un faux pas au dîner'),
        b('At an elegant dinner, Claire accidentally praises a rival author before realising the host invited his editor.', 'Lors d’un dîner chic, Claire critique sans le savoir un livre devant son propre éditeur ; Julien pivote.'),
        [['Claire', 'f'], ['Julien', 'm']],
        [
          [0, 'Personnellement, j’ai trouvé ce roman d’une longueur… Disons que la sieste est venue plus vite que la fin.', 'Personally I found that novel so long… Let’s say a nap arrived sooner than the ending.'],
          [1, {
            options: [
              'Voilà au moins un livre qui prend soin du sommeil de ses lecteurs ! Et puisque notre éditeur ici présent veille sur nos nuits, trinquons à sa bienveillance.',
              'Chut, tu viens de faire une gaffe énorme devant l’éditeur !',
              'C’est vrai que le livre est mauvais, tout le monde le dit.',
            ],
            explain: b('Reframing a blunt slip as a playful compliment (« veille sur nos nuits ») rescues everyone with grace.', 'Transformer une gaffe en hommage souriant (« veille sur nos nuits ») sauve toute la table.'),
          }],
          [0, 'Bien rattrapé — je vous dois un verre pour m’avoir tirée d’affaire !', 'Nicely rescued—I owe you a glass for pulling me out of that!'],
          [1, {
            options: [
              'Disons que l’amitié sert aussi à empêcher nos gaffes de faire jurisprudence.',
              'De rien, fais plus attention la prochaine fois.',
              'Oui, c’était très grave comme erreur.',
            ],
            explain: b('A light, crisp closing line leaves everyone smiling and moves the table onward.', 'Un trait final léger clôt l’incident dans le rire et relance le repas.'),
          }],
        ],
      ),
      write(
        b('Write a C2 salon toast or witty rejoinder', 'Rédiger un toast spirituel ou une réplique de salon C2'),
        b('Write a polished C2 spoken piece (110–160 words): respond to an invitation to speak at a lively dinner or farewell salon where someone teased your love of ambitious projects. Use at least one deadpan understatement (litote), feign mock innocence or plead guilty playfully, pivot registers once for comic contrast, and close on a sharp, unexplained bon mot.', 'Rédigez une prise de parole brillante de niveau C2 (110–160 mots) lors d’un dîner animé ou d’un salon où l’on vient de railler votre goût pour les projets démesurés : placez au moins une litote pince-sans-rire, plaidez coupable ou feignez la candeur avec grâce, opérez une rupture de registre et terminez sur un trait d’esprit bref sans l’expliquer.'),
        110,
        160,
        [
          b('Include authentic C2 understatement (litote) without heavy sarcasm', 'Employer une litote fine sans sarcasme appuyé'),
          b('Parry the tease playfully (feindre / plaider coupable)', 'Retourner la taquinerie avec panache (feindre / plaider coupable)'),
          b('Execute one sharp register pivot and end on a crisp bon mot', 'Réussir une rupture de registre et conclure sur une chute nette'),
        ],
        'Me reprocher de voir trop grand ? Disons que la prudence excessive ne m’a jamais tout à fait étouffé — c’est peu dire ! Je pourrais feindre l’étonnement, voire protester de ma sagesse devant pareille assemblée, mais à quoi bon ? Je plaide coupable avec enthousiasme. Vous me prêtez là une folie méthodique qui, au fond, me flatte presque. Quand on me prédisait un destin modeste, j’ai préféré viser les sommets, à ceci près que le chemin ressemble parfois moins à une épopée antique qu’à un déménagement sous la pluie. Pour autant, chacun ici sait que nos plus belles réussites naissent rarement d’un excès de tiédeur. Bref, levons nos verres à l’audace tranquille : après tout, mieux vaut rater un chef-d’œuvre que réussir un bâillement.',
        { phrases: ['c’est peu dire !', 'feindre l’étonnement', 'Je plaide coupable…', 'à ceci près que…'] },
      ),
    ],
    [
      b('Contrast elevated diction with concrete everyday imagery for sparkle.', 'Marier style soutenu et image concrète du quotidien pour faire mouche.'),
      b('Cue off a partner’s exact word rather than waiting for l’esprit de l’escalier.', 'Rebondir sur un mot précis entendu plutôt que subir l’esprit de l’escalier.'),
      b('Stop right after the bon mot—never explain a joke.', 'S’arrêter juste après la chute : ne jamais expliquer son trait d’esprit.'),
    ],
    [
      ['l’esprit de l’escalier', b('staircase wit (late comeback)', 'réplique trouvée trop tard')],
      ['faire jurisprudence', b('to set an awkward precedent', 'faire école malgré soi')],
      ['sauver la mise', b('to save the situation', 'rétablir l’équilibre')],
      ['un trait d’esprit', b('a flash of wit', 'formule brève et brillante')],
    ],
  ),
];

export default lessons;

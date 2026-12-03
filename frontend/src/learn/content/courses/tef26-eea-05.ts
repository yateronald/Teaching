import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF Expression Écrite Section A (80 words minimum), unexpected local discoveries, contest mix-ups, and neighborhood solidarity stories reward natural pacing and logical backstory. At B1 level, move smoothly from the press lead into past-tense narration (imparfait, passé composé, plus-que-parfait), integrate realistic causes and community mobilization, and close with a warm, believable ending.',
    'En section A de l’expression écrite du TEF (80 mots minimum), les récits de découvertes locales, de quiproquos de concours et d’entraide exigent un enchaînement fluide et une explication crédible. Au niveau B1, prolongez l’amorce journalistique au passé (imparfait, passé composé, plus-que-parfait), expliquez clairement les causes et concluez par une chute chaleureuse et réaliste.',
  ),
  outcomes: [
    b('Hook smoothly onto local-discovery press leads without repeating the prompt verbatim', 'Enchaîner naturellement après une amorce de découverte locale sans recopier le début'),
    b('Explain contest mix-ups and hidden objects using plus-que-parfait and cause markers', 'Éclairer quiproquos de concours et objets cachés grâce au plus-que-parfait et aux marqueurs de cause'),
    b('Narrate neighborhood solidarity campaigns with concrete facts and brief witness quotes', 'Raconter un élan de solidarité local avec des faits concrets et une brève citation'),
    b('Write complete 95-120 word TEF Section A continuations with warm, credible closings', 'Rédiger des suites complètes de 95 à 120 mots dotées d’une chute chaleureuse et crédible'),
  ],
};

const LEAD_GRENIER: Doc = {
  look: 'article',
  title: b('Ouest-Matin - Trouvaille dans un grenier de Saint-Malo', 'Ouest-Matin - Trouvaille dans un grenier de Saint-Malo'),
  text: 'Mardi après-midi, alors qu’ils rénovaient la charpente de leur maison ancienne à Saint-Malo, Claire et Thomas Béranger ont remarqué une cavité dissimulée derrière une poutre. En retirant une planche vermoulue, ils ont extrait une boîte métallique scellée portant la date de 1958...',
};

const LEAD_LOTERIE: Doc = {
  look: 'article',
  title: b('La Tribune de Sherbrooke - Quiproquo lors de la kermesse', 'La Tribune de Sherbrooke - Quiproquo lors de la kermesse'),
  text: 'Dimanche soir, à la clôture de la fête de quartier de Sherbrooke, le président de l’association a annoncé au micro le billet gagnant du grand panier local, le numéro 418. Une demi-heure plus tard, en rangeant les souches, une bénévole a réalisé qu’une erreur d’affichage s’était produite...',
};

const LEAD_BOULANGERIE: Doc = {
  look: 'article',
  title: b('Le Quotidien du Saguenay - Four en panne avant le festival', 'Le Quotidien du Saguenay - Four en panne avant le festival'),
  text: 'Dans la nuit de jeudi à vendredi, le seul four d’une boulangerie artisanale de Saguenay a subi une panne électrique irréparable, à la veille d’un festival caritatif pour lequel le commerce devait livrer quatre cents pains. Dès l’aube, un message publié par les employés a suscité une vague de réactions...',
};

const LEAD_VIOLON: Doc = {
  look: 'article',
  title: b('Lyon Info - Un violon oublié dans le tramway', 'Lyon Info - Un violon oublié dans le tramway'),
  text: 'Mercredi vers 18 h, une jeune élève du conservatoire de Lyon s’est aperçue, en descendant de la rame T2, qu’elle avait laissé son étui à violon sur le siège voisin. Paniquée à l’idée de perdre l’instrument prêté pour son examen du lendemain, elle a immédiatement alerté les agents du réseau...',
};

const LEAD_CAPSULE: Doc = {
  look: 'article',
  title: b('Courrier d’Angers - Une capsule de 1995 sous la cour', 'Courrier d’Angers - Une capsule de 1995 sous la cour'),
  text: 'Lors de travaux de réaménagement dans la cour d’une école d’Angers, des ouvriers ont déterré un tube en cuivre scellé en 1995. L’étiquette encore lisible précisait qu’il contenait des dessins et des lettres destinés « aux élèves de 2026 »...',
};

const LEAD_EXAM_BIJOU: Doc = {
  look: 'article',
  title: b('Le Dauphiné Local - Trésor caché à la brocante d’Annecy', 'Le Dauphiné Local - Trésor caché à la brocante d’Annecy'),
  text: 'Samedi matin, à la brocante d’Annecy, un habitant a acheté un vieux manteau de laine pour douze euros. En rentrant chez lui, il a senti un objet dur cousu dans la doublure intérieure : une montre à gousset ancienne...',
};

const LEAD_EXAM_TOMBOLA: Doc = {
  look: 'article',
  title: b('Écho de Montréal - Un hasard heureux à la fête de rue', 'Écho de Montréal - Un hasard heureux à la fête de rue'),
  text: 'Samedi après-midi, lors de la fête annuelle de la rue Masson à Montréal, le premier prix de la tombola, un vélo tout neuf, a été attribué au billet numéro 209. Le gagnant, un père de famille du quartier, s’était justement fait voler son propre vélo deux jours plus tôt...',
};

const C = 'tef26-eea-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-05-l1-discovery-hooks', 'tef26-eea-05-l1-accroches-decouvertes'],
    b('Hooking onto local discovery leads', 'Accrocher la suite d’une découverte locale'),
    b('Continue local discovery stories cleanly by linking to the lead, revealing backstory, and keeping city, date, and objects exact.', 'Poursuivre une découverte locale avec naturel en reprenant l’amorce, en éclairant le passé et en respectant chaque détail.'),
    [
      b('Pick up directly from the prompt’s final action without copying the headline', 'Enchaîner directement sur le dernier geste de l’amorce sans recopier le titre'),
      b('Shift cleanly between imparfait, passé composé, and plus-que-parfait', 'Alterner avec justesse imparfait, passé composé et plus-que-parfait'),
      b('Preserve 100% factual consistency with places, dates, and discovered objects', 'Maintenir une cohérence totale avec les lieux, dates et objets du début'),
    ],
    12,
    [
      exam(
        b('TEF Section A (B1): Local Discoveries & Rubric', 'Section A du TEF (B1) : découvertes et barème'),
        b(
          'In TEF Expression Écrite Section A (**80 words minimum**, aim for **95-120 words** in **20-25 minutes**), you continue an unfinished news article ending in `...`. Examiners check four things: **1. Smooth link** right after the last word of the lead, **2. Total consistency** (same city, year, and object), **3. Past-tense mastery** (*imparfait / passé composé / plus-que-parfait*), and **4. Neutral journalistic style** ending logically.',
          'En section A du TEF (**80 mots minimum**, visez **95 à 120 mots** en **20 à 25 minutes**), vous écrivez la suite d’un article terminé par `...`. Le jury vérifie quatre points : **1. Enchaînement fluide** dès la fin de l’amorce, **2. Cohérence stricte** (ville, année, objet), **3. Maîtrise des temps du passé** (*imparfait / passé composé / plus-que-parfait*) et **4. Ton journalistique neutre** jusqu’à la chute.',
        ),
      ),
      card(
        b('The 3-Beat Discovery Arc', 'Le schéma en 3 temps d’une découverte'),
        b(
          'Every attic, cellar, or street-find story flows smoothly along three beats:',
          'Tout récit de trouvaille insolite s’organise aisément en trois temps :',
        ),
        {
          ex: [
            ['1. Ouverture immédiate : Intrigué par le poids du coffret, le couple a aussitôt forcé le couvercle.', b('Pick up right from the lead object without repeating the whole first sentence.', 'Reprenez directement sur l’objet de l’amorce sans réécrire le début.')],
            ['2. Antériorité (PQP) : Une famille y avait dissimulé des lettres avant de quitter la région.', b('Use plus-que-parfait to explain who hid it and why.', 'Expliquez au plus-que-parfait qui avait caché l’objet et pourquoi.')],
            ['3. Restitution & chute : Contre toute attente, la mairie a retrouvé la petite-fille des anciens propriétaires.', b('Close with a warm, realistic human outcome.', 'Terminez par un dénouement humain crédible et chaleureux.')],
          ],
        },
      ),
      flash(
        b('Discovery & solidarity vocabulary', 'Vocabulaire des découvertes et de la restitution'),
        [
          ['dissimuler', b('to hide / conceal', 'cacher soigneusement dans un endroit secret')],
          ['jauni par le temps', b('yellowed with age', 'devenu jaune avec les années')],
          ['restituer', b('to return / hand back to rightful owner', 'rendre un objet à son propriétaire légitime')],
          ['un appel à témoins', b('a public appeal for witnesses / tips', 'avis diffusé pour retrouver une personne')],
          ['un descendant', b('a descendant / heir', 'enfant ou petit-enfant d’une famille')],
          ['contre toute attente', b('against all expectations', 'de façon totalement surprenante')],
        ],
      ),
      doc(
        LEAD_GRENIER,
        b('Which opening sentence links smoothly onto LEAD_GRENIER without repeating it or breaking coherence?', 'Quelle phrase d’ouverture enchaîne le mieux sur LEAD_GRENIER sans répétition ni contradiction ?'),
        [
          b('Intrigué par le poids de ce coffret daté de 1958, le couple a délicatement soulevé le couvercle rouillé.', 'Intrigué par le poids de ce coffret daté de 1958, le couple a délicatement soulevé le couvercle rouillé.'),
          b('Mardi après-midi à Saint-Malo, Claire et Thomas rénovaient leur maison et ont trouvé une boîte.', 'Mardi après-midi à Saint-Malo, Claire et Thomas rénovaient leur maison et ont trouvé une boîte.'),
          b('Aujourd’hui, le couple ouvre le sac en plastique trouvé dans le jardin de Nantes.', 'Aujourd’hui, le couple ouvre le sac en plastique trouvé dans le jardin de Nantes.'),
          b('Moi, je trouve fascinant de découvrir des vieux objets quand on répare une toiture.', 'Moi, je trouve fascinant de découvrir des vieux objets quand on répare une toiture.'),
        ],
        {
          explain: b('It moves straight to opening the sealed 1958 box in the past tense, without copying the prompt or changing Saint-Malo to Nantes.', 'Elle prolonge immédiatement le geste sur la boîte scellée de 1958 au passé, sans recopier l’amorce ni changer de lieu.'),
        },
      ),
      mc(
        P.best,
        [
          'À l’intérieur reposaient deux alliances gravées et une dizaine de lettres qu’un jeune marin avait cachées là avant son départ en mer.',
          'Dans la boîte il y a deux bagues et des lettres qu’un marin cache avant de partir.',
          'Le couple a vendu la boîte immédiatement sur internet pour acheter des meubles neufs.',
          'Par hasard, le facteur connaissait déjà tout le contenu secret de cette poutre.',
        ],
        {
          fr: 'Quelle phrase développe le plus naturellement le contenu du coffret avec le temps de l’antériorité ?',
          explain: b('Reposaint (imparfait) describes the contents; avait cachées (plus-que-parfait with feminine plural agreement) explains the 1958 backstory.', 'L’imparfait (reposaient) décrit le contenu et le plus-que-parfait (avait cachées) éclaire l’histoire de 1958.'),
        },
      ),
      mc(
        P.best,
        [
          'Grâce aux archives municipales de Saint-Malo, la petite-fille du marin a reçu les souvenirs familiaux lors d’une rencontre émouvante.',
          'Les propriétaires ont ensuite envoyé la boîte au musée du Louvre à Paris par la poste.',
          'Le couple a gardé les alliances en or parce que la loi autorise tout le monde à garder les trésors.',
          'Et voilà comment cette maison de Saint-Malo est devenue célèbre dans le monde entier.',
        ],
        {
          fr: 'Quelle fin correspond le mieux au ton chaleureux et réaliste d’un fait divers local B1 ?',
          explain: b('Using local municipal archives to reunite an heir with family keepsakes creates a believable, warm regional-press ending.', 'Les archives locales et la remise à la petite-fille offrent une chute humaine, crédible et fidèle à Saint-Malo.'),
        },
      ),
      gap(
        P.completeText,
        'Alors que les artisans ___ la toiture, ils ___ un coffret ancien qu’un habitant ___ derrière une poutre.',
        [['rénovaient'], ['ont découvert'], ['avait dissimulé']],
        {
          choices: [
            ['rénovaient', 'ont rénové', 'rénovent'],
            ['ont découvert', 'découvraient', 'découvriront'],
            ['avait dissimulé', 'dissimule', 'dissimulait'],
          ],
          explain: b('Ongoing work = imparfait (rénovaient); sudden discovery = passé composé (ont découvert); earlier hiding = plus-que-parfait (avait dissimulé).', 'Travaux en cours (rénovaient), découverte soudaine (ont découvert) et fait antérieur (avait dissimulé).'),
        },
      ),
      ord(
        P.order,
        'Le couple a immédiatement confié le coffret précieux à la mairie.',
        {
          tr: b('The couple immediately entrusted the precious box to the town hall.', 'Le couple a immédiatement confié le coffret précieux à la mairie.'),
          extra: ['demain'],
          explain: b('Le couple + a immédiatement confié + le coffret précieux + à la mairie.', 'L’adverbe immédiatement se place entre l’auxiliaire et le participe passé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['dissimuler un objet', b('to hide / conceal an item', 'cacher un objet volontairement')],
          ['jauni par le temps', b('yellowed with age', 'vieilli, coloré par les années')],
          ['s’avérer authentique', b('to turn out to be genuine', 'se révéler vrai après vérification')],
          ['un descendant', b('a descendant / heir', 'membre plus jeune d’une même lignée')],
        ],
      ),
      conj(
        'découvrir',
        b('Passé composé (used for unexpected finds)', 'Passé composé (pour raconter une découverte)'),
        [
          ['j’', 'ai découvert'],
          ['tu', 'as découvert'],
          ['il / elle', 'a découvert'],
          ['nous', 'avons découvert'],
          ['vous', 'avez découvert'],
          ['ils / elles', 'ont découvert'],
        ],
        {
          given: [0, 3],
          explain: b('Découvrir takes avoir + irregular past participle découvert (just like ouvrir -> ouvert).', 'Découvrir se conjugue avec avoir et le participe irrégulier découvert.'),
        },
      ),
    ],
    [
      b('Start directly from the lead’s final moment; never rewrite the prompt or switch cities.', 'Enchaînez dès le dernier geste de l’amorce sans tout recopier ni changer de ville.'),
      b('Use imparfait for background, passé composé for discovery steps, and plus-que-parfait for the hidden backstory.', 'Utilisez imparfait (décor), passé composé (actions) et plus-que-parfait (explication antérieure).'),
      b('End local-find stories with concrete restitution (archives, mairie, grateful heir) rather than vague clichés.', 'Concluez par une restitution concrète (mairie, archives, héritier ému) plutôt que par une phrase vague.'),
    ],
    [
      ['dissimuler', b('to conceal / hide', 'cacher dans un endroit discret')],
      ['restituer', b('to hand back / return', 'rendre à son propriétaire légitime')],
      ['un appel à témoins', b('public call for tips', 'message diffusé pour retrouver quelqu’un')],
      ['contre toute attente', b('against all odds / unexpectedly', 'de manière totalement imprévue')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-05-l2-prize-mixups-backstory', 'tef26-eea-05-l2-erreurs-concours-et-anteriores'],
    b('Prize mix-ups, causes & backstory', 'Erreurs de concours, causes et antériorité'),
    b('Explain raffle or contest mix-ups clearly using plus-que-parfait, cause markers, and fair solidarity outcomes.', 'Expliquer clairement une erreur de tirage ou de concours grâce au plus-que-parfait, aux marqueurs de cause et à une issue solidaire.'),
    [
      b('Use cause and error phrases (par mégarde, faute de, à la suite d’une confusion)', 'Utiliser les marqueurs de cause et d’erreur (par mégarde, faute de, par confusion)'),
      b('Clarify earlier mistakes cleanly with plus-que-parfait', 'Expliquer une erreur antérieure avec le plus-que-parfait'),
      b('Draft fair, generous resolutions typical of regional press stories', 'Construire un dénouement généreux et équitable digne de la presse locale'),
    ],
    12,
    [
      trap(
        b('Never leave a mix-up unexplained!', 'N’omettez jamais la cause du quiproquo !'),
        b(
          'In TEF contest or lost-prize leads, weak B1 essays jump straight from "an error happened" to "everyone was happy" without explaining **HOW** the mistake occurred. Insert one crisp **plus-que-parfait** sentence with **par mégarde** or **à la suite d’une confusion** to make the plot watertight.',
          'Face à une amorce d’erreur de concours, beaucoup d’élèves passent du problème à la joie finale sans expliquer **COMMENT** la confusion est née. Ajoutez une phrase nette au **plus-que-parfait** avec **par mégarde** ou **à la suite d’une confusion** pour rendre le récit solide.',
        ),
      ),
      tip(
        b('Turning a raffle mistake into a solidarity ending', 'Transformer une erreur de tirage en élan solidaire'),
        b(
          'Local newspapers love fair solutions to awkward errors: the first winner offers to **partager le lot à parts égales**, or local merchants donate **un second panier garni** so nobody leaves disappointed (**sans aucun lésé**).',
          'La presse locale valorise les solutions justes : le premier gagnant accepte de **partager le lot à parts égales**, ou les commerçants offrent **un second prix** afin que personne ne soit lésé.',
        ),
      ),
      flash(
        b('Contest mix-up & fairness vocabulary', 'Lexique des concours et des quiproquos'),
        [
          ['une méprise / un quiproquo', b('a misunderstanding / mix-up', 'confusion involontaire entre deux choses ou personnes')],
          ['par mégarde', b('inadvertently / by oversight', 'sans faire exprès, par inattention')],
          ['un tirage au sort', b('a prize draw / raffle', 'sélection d’un billet gagnant au hasard')],
          ['un lauréat / une lauréate', b('a prize winner', 'personne qui remporte un prix ou concours')],
          ['à parts égales', b('in equal shares / fifty-fifty', 'divisé exactement en parts identiques')],
          ['dédommager', b('to compensate / make amends', 'réparer un tort en offrant une compensation')],
        ],
      ),
      doc(
        LEAD_LOTERIE,
        b('Which sentence explains the Sherbrooke raffle mix-up most logically using plus-que-parfait?', 'Quelle phrase explique le plus logiquement l’erreur de Sherbrooke au plus-que-parfait ?'),
        [
          b('Dans la précipitation, l’animateur avait lu les deux derniers chiffres à l’envers sur le billet 481.', 'Dans la précipitation, l’animateur avait lu les deux derniers chiffres à l’envers sur le billet 481.'),
          b('Un voleur inconnu a volé tout l’argent de la caisse pendant le discours du maire.', 'Un voleur inconnu a volé tout l’argent de la caisse pendant le discours du maire.'),
          b('L’association avait décidé la veille d’annuler toute la fête de quartier à cause du vent.', 'L’association avait décidé la veille d’annuler toute la fête de quartier à cause du vent.'),
          b('Le numéro 418 lisait souvent des erreurs quand il allait aux kermesses de Sherbrooke.', 'Le numéro 418 lisait souvent des erreurs quand il allait aux kermesses de Sherbrooke.'),
        ],
        {
          explain: b('Reading 481 backwards as 418 explains the exact number swap stated in LEAD_LOTERIE.', 'Lire 481 à l’envers en 418 justifie exactement la confusion des numéros annoncée dans l’amorce.'),
        },
      ),
      mc(
        P.best,
        [
          'Informé de la méprise, le détenteur du billet 418 a spontanément proposé de partager le panier garni avec le véritable gagnant.',
          'Le détenteur du billet 418 a refusé de répondre et a quitté la fête sans saluer personne.',
          'Les bénévoles ont immédiatement jeté le panier local à la poubelle pour éviter toute dispute.',
          'La police municipale a arrêté l’animateur pour erreur de lecture devant les enfants.',
        ],
        {
          fr: 'Quel rebondissement prolonge le mieux la scène vers une solidarité crédible ?',
          explain: b('A spontaneous offer by ticket holder #418 to share the basket creates warm, believable neighborhood spirit.', 'La proposition spontanée du détenteur du 418 de partager le lot incarne parfaitement la solidarité locale.'),
        },
      ),
      gap(
        P.completeText,
        'Un bénévole ___ les chiffres ___ lors du tirage au sort. ___ vérifier immédiatement les souches, l’erreur n’a été repérée qu’une demi-heure plus tard.',
        [['avait inversé'], ['par mégarde'], ['Faute de']],
        {
          choices: [
            ['avait inversé', 'inverse', 'inversait'],
            ['par mégarde', 'à parts égales', 'contre toute attente'],
            ['Faute de', 'Grâce à', 'En dépit de'],
          ],
          explain: b('Avait inversé (plus-que-parfait cause), par mégarde (by oversight), Faute de vérifier (for lack of checking).', '« Avait inversé par mégarde » explique le geste et « Faute de » exprime le manque de vérification.'),
        },
      ),
      sort(
        b('Sort each clause: Explains earlier cause (PQP) or Reports immediate reaction (Passé composé).', 'Classez : Cause antérieure (PQP) ou Réaction immédiate (Passé composé).'),
        [b('Earlier cause (Plus-que-parfait)', 'Cause antérieure (Plus-que-parfait)'), b('Immediate reaction (Passé composé)', 'Réaction immédiate (Passé composé)')],
        [
          ['Un bénévole avait inscrit deux noms sur la même souche.', 0],
          ['Le président s’est aussitôt excusé devant les participants.', 1],
          ['L’imprimeur avait oublié de numéroter les dix derniers carnets.', 0],
          ['Deux commerçants ont offert un second panier sur-le-champ.', 1],
          ['Personne n’avait remarqué la faute d’orthographe sur l’affiche.', 0],
          ['Les deux familles ont finalement partagé le goûter ensemble.', 1],
        ],
      ),
      ord(
        P.order,
        'Les organisateurs ont décidé de récompenser les deux gagnants à parts égales.',
        {
          tr: b('The organizers decided to reward both winners equally.', 'Les organisateurs ont décidé de récompenser les deux gagnants à parts égales.'),
          extra: ['jamais'],
          explain: b('Les organisateurs + ont décidé de + récompenser les deux gagnants + à parts égales.', 'Structure claire : décider de + infinitif + locution finale à parts égales.'),
        },
      ),
      pairs(
        P.match,
        [
          ['par mégarde', b('accidentally / by oversight', 'sans le vouloir, par étourderie')],
          ['à parts égales', b('split evenly / in equal shares', 'divisé de manière exactement égale')],
          ['un quiproquo', b('a comic or awkward mix-up', 'malentendu entre deux personnes')],
          ['dédommager', b('to compensate', 'indemniser ou compenser une perte')],
        ],
      ),
      conj(
        'remettre',
        b('Passé composé (handing over a prize)', 'Passé composé (remettre un prix ou un objet)'),
        [
          ['j’', 'ai remis'],
          ['tu', 'as remis'],
          ['il / elle', 'a remis'],
          ['nous', 'avons remis'],
          ['vous', 'avez remis'],
          ['ils / elles', 'ont remis'],
        ],
        {
          given: [0, 3],
          explain: b('Remettre follows mettre: avoir + remis (identical across singular and plural).', 'Remettre se conjugue comme mettre : avoir + remis.'),
        },
      ),
      mc(
        P.best,
        [
          'Touchés par ce geste, trois commerçants du quartier ont doublé la mise pour que chacun reparte les mains pleines.',
          'Depuis ce dimanche, la fête de quartier de Sherbrooke est interdite pour toujours.',
          'C’est une bonne leçon qui montre qu’il faut compter lentement quand on lit des numéros.',
          'Voilà la fin de ce malentendu très amusant à la kermesse.',
        ],
        {
          fr: 'Quelle phrase finale conclut le fait divers de Sherbrooke avec le meilleur rythme ?',
          explain: b('Merchants doubling the prize so both winners leave happy makes a vivid, authentic community closing.', 'Le geste supplémentaire des commerçants offre une chute vivante et typique d’un journal régional.'),
        },
      ),
    ],
    [
      b('Always state HOW an administrative or raffle error happened using plus-que-parfait + par mégarde / faute de.', 'Expliquez toujours l’origine de l’erreur avec un plus-que-parfait et par mégarde ou faute de.'),
      b('Solve mix-ups through fair community compromises (partager à parts égales, dédommager).', 'Dénouez le quiproquo par un compromis généreux et crédible (partage, second lot).'),
      b('Keep past tenses consistent from opening explanation through the final press line.', 'Conservez les temps du passé jusqu’à la toute dernière phrase de l’article.'),
    ],
    [
      ['une méprise', b('a mix-up / mistake', 'erreur d’identification ou de compréhension')],
      ['par mégarde', b('inadvertently / by mistake', 'involontairement, par distraction')],
      ['un quiproquo', b('misunderstanding / mix-up', 'situation où l’on prend une chose pour une autre')],
      ['à parts égales', b('in equal shares', 'moitié-moitié, équitablement')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-05-l3-solidarity-reporting-simulation', 'tef26-eea-05-l3-reportage-solidarite-simulation'],
    b('Community solidarity simulation & interview', 'Simulation solidarité et recueil de témoignage'),
    b('Practice timed reading of solidarity press leads, conduct a phone witness interview, and master mobilization vocabulary.', 'Analyser des amorces de solidarité en temps limité, mener un entretien téléphonique et maîtriser le lexique de l’entraide.'),
    [
      b('Identify realistic community-mobilization arcs under a 45-second prompt clock', 'Repérer un scénario crédible de mobilisation locale en 45 secondes'),
      b('Gather concrete numbers and warm witness quotes in a reporter phone call', 'Recueillir chiffres concrets et citations chaleureuses lors d’un appel'),
      b('Distinguish factual press details from vague emotional filler', 'Distinguer les détails journalistiques concrets du remplissage émotionnel'),
    ],
    13,
    [
      card(
        b('Structuring a neighborhood solidarity story', 'Structurer un fait divers de solidarité'),
        b(
          'When a local bakery loses its oven or a student loses an instrument, turn hardship into action in **3 steps**:\n1. **Rapid spread** (*En quelques heures, le message a été partagé plus de mille fois*).\n2. **Concrete help** (*Deux confrères ont prêté leur fournil dès l’aube / Un usager a rapporté l’étui*).\n3. **Human echo** (one brief quote + lasting bond).',
          'Quand un commerce subit un sinistre ou qu’un élève perd son instrument, bâtissez la suite en **3 étapes** :\n1. **Diffusion rapide** (*En quelques heures, l’appel a circulé dans tout le quartier*).\n2. **Aide concrète** (*Deux boulangers ont prêté leur fournil / Un passant a rapporté l’étui*).\n3. **Écho humain** (une courte citation + lien durable).',
        ),
      ),
      doc(
        LEAD_BOULANGERIE,
        b('Which continuation stays 100% consistent with LEAD_BOULANGERIE (Saguenay, broken oven, 400 festival loaves)?', 'Quelle suite respecte intégralement LEAD_BOULANGERIE (Saguenay, four en panne, 400 pains pour le festival) ?'),
        [
          b('Trois boulangers voisins ont aussitôt ouvert leurs propres fournils dès 4 heures du matin afin de cuire les quatre cents pains prévus.', 'Trois boulangers voisins ont aussitôt ouvert leurs propres fournils dès 4 heures du matin afin de cuire les quatre cents pains prévus.'),
          b('La boulangerie de Saguenay a décidé de fermer définitivement et de vendre uniquement des boissons gazeuses.', 'La boulangerie de Saguenay a décidé de fermer définitivement et de vendre uniquement des boissons gazeuses.'),
          b('Les quatre cents gâteaux au chocolat ont finalement été livrés par avion depuis Paris avant midi.', 'Les quatre cents gâteaux au chocolat ont finalement été livrés par avion depuis Paris avant midi.'),
          b('Le festival caritatif a immédiatement annulé la collecte et rendu tout l’argent aux donateurs.', 'Le festival caritatif a immédiatement annulé la collecte et rendu tout l’argent aux donateurs.'),
        ],
        {
          timer: 45,
          explain: b('Fellow bakers opening their ovens to bake the exact 400 loaves fits both the solidarity theme and every fact in the lead.', 'Le prêt des fournils voisins pour cuire les 400 pains reprend exactement les chiffres et l’esprit de l’amorce.'),
        },
      ),
      doc(
        LEAD_VIOLON,
        b('What happened next in Lyon after the student alerted the tram network?', 'Quelle suite reste la plus plausible et journalistique après l’alerte lancée à Lyon ?'),
        [
          b('Un retraité qui avait trouvé l’étui sous un banc a contacté la régie le soir même, permettant à la musicienne de passer son examen à l’heure.', 'Un retraité qui avait trouvé l’étui sous un banc a contacté la régie le soir même, permettant à la musicienne de passer son examen à l’heure.'),
          b('L’élève a acheté un piano le matin même et a remporté le concours national sans jamais revoir son violon.', 'L’élève a acheté un piano le matin même et a remporté le concours national sans jamais revoir son violon.'),
          b('Les conducteurs de tramway ont arrêté toutes les lignes de la ville pendant quarante-huit heures.', 'Les conducteurs de tramway ont arrêté toutes les lignes de la ville pendant quarante-huit heures.'),
          b('Le violon s’était envolé tout seul par la fenêtre de la rame T2 près du Rhône.', 'Le violon s’était envolé tout seul par la fenêtre de la rame T2 près du Rhône.'),
        ],
        {
          timer: 45,
          explain: b('An honest passenger turning in the case that evening so she makes her next-day exam resolves every thread cleanly.', 'Le retraité qui rapporte l’étui le soir même permet de boucler le motif de l’examen du lendemain.'),
        },
      ),
      mc(
        P.best,
        [
          'Touchés par cet appel, près de deux cents habitants ont contribué en ligne en moins d’une journée, permettant de financer un appareil neuf.',
          'Beaucoup de personnes ont écrit des commentaires gentils et le problème est resté pareil.',
          'Moi aussi j’aide toujours mes voisins quand ils ont des pannes à la maison.',
          'Les réseaux sociaux sont parfois utiles mais parfois dangereux pour les commerces locaux.',
        ],
        {
          fr: 'Quelle phrase exprime efficacement une mobilisation citoyenne en style B1 ?',
          explain: b('Concrete figure (près de deux cents habitants) + timeframe (en moins d’une journée) + concrete result (financer un appareil neuf) avoids vague filler.', 'Chiffres concrets, délai précis et résultat net évitent les généralités plates.'),
        },
      ),
      dlg(
        b('Reporter phone interview: Saguenay bakery solidarity', 'Entretien téléphonique : solidarité boulangère à Saguenay'),
        b('You call bakery owner Lucas to collect two concrete details and a brief quote for your local article.', 'Vous appelez Lucas, le boulanger de Saguenay, pour recueillir faits précis et citation.'),
        [['Journaliste', 'f'], ['Lucas', 'm2']],
        [
          [0, 'Bonjour Lucas, comment vos collègues ont-ils réagi en voyant votre message à l’aube ?', 'Hello Lucas, how did your colleagues react when they saw your message at dawn?'],
          [1, {
            options: [
              'Vingt minutes plus tard, trois artisans du secteur nous appelaient déjà pour mettre leurs fournils à notre disposition.',
              'Ils ont trouvé ça très triste mais personne n’avait le temps de venir nous aider.',
              'Je ne sais pas trop, je suis retourné dormir chez moi toute la matinée.',
            ],
            explain: b('Twenty minutes later + three nearby artisans offering their ovens gives concrete, vivid journalistic material.', 'Un délai court (vingt minutes) et un nombre précis (trois artisans) enrichissent aussitôt l’article.'),
          }],
          [0, 'Avez-vous réussi à honorer la commande complète des quatre cents pains pour le festival ?', 'Did you manage to fulfill the full 400-loaf order for the festival?'],
          [1, {
            options: [
              'Oui, la dernière fournée est sortie à onze heures pile : sans cette entraide incroyable, rien n’aurait été possible.',
              'Non, on a laissé tomber le festival et les organisateurs ont dû acheter des biscuits.',
              'On a livré seulement douze baguettes et tout le monde était un peu fâché.',
            ],
            explain: b('Exact completion time + a sincere gratitude line gives an ideal quote for your ending.', 'L’heure exacte et le mot de gratitude forment une excellente citation finale.'),
          }],
        ],
        true,
      ),
      dict(
        'Grâce à l’élan de solidarité des voisins, la collecte a dépassé les espérances.',
        {
          voice: 'f2',
          hint: b('Watch the apostrophe in l’élan and the plural in les espérances.', 'Attention à « l’élan » et au pluriel « les espérances ».'),
        },
      ),
      gap(
        P.completeText,
        'En quelques heures, la ___ du quartier a permis de réunir les fonds nécessaires : ___ ce soutien rapide, le commerce ___ rouvrir dès le lundi suivant.',
        [['mobilisation'], ['grâce à'], ['a pu']],
        {
          choices: [
            ['mobilisation', 'panne', 'méprise'],
            ['grâce à', 'à cause de', 'malgré'],
            ['a pu', 'pouvait', 'pourra'],
          ],
          explain: b('Mobilisation (rallying), grâce à (positive cause: thanks to), a pu (concrete result in passé composé).', '« La mobilisation », « grâce à » (cause positive) et « a pu » (résultat accompli).'),
        },
      ),
      sort(
        b('Sort into Concrete press detail or Vague filler to replace.', 'Classez : Détail journalistique concret ou Remplissage vague à remplacer.'),
        [b('Concrete press detail', 'Détail concret'), b('Vague filler', 'Remplissage vague')],
        [
          ['Trois confrères ont prêté leurs fournils dès 4 heures du matin.', 0],
          ['Beaucoup de gens ont aidé pendant longtemps.', 1],
          ['Plus de deux mille euros ont été réunis en vingt-quatre heures.', 0],
          ['Tout le monde était vraiment très content à la fin de la journée.', 1],
          ['Le conservatoire a adressé une lettre de remerciement au voyageur.', 0],
          ['Cette histoire montre que la vie est parfois pleine de surprises.', 1],
        ],
      ),
      ord(
        P.order,
        'En moins de quarante-huit heures, trente commerçants ont offert leur aide.',
        {
          tr: b('In less than forty-eight hours, thirty shopkeepers offered their help.', 'En moins de quarante-huit heures, trente commerçants ont offert leur aide.'),
          extra: ['toujours'],
          explain: b('En moins de quarante-huit heures, + trente commerçants + ont offert leur aide.', 'Indication temporelle brève suivie de la donnée chiffrée exacte.'),
        },
      ),
      conj(
        'soutenir',
        b('Passé composé (supporting a local initiative)', 'Passé composé (soutenir une initiative locale)'),
        [
          ['j’', 'ai soutenu'],
          ['tu', 'as soutenu'],
          ['il / elle', 'a soutenu'],
          ['nous', 'avons soutenu'],
          ['vous', 'avez soutenu'],
          ['ils / elles', 'ont soutenu'],
        ],
        {
          given: [0, 3],
          explain: b('Soutenir follows tenir: avoir + soutenu (with no extra e or t).', 'Soutenir suit le modèle de tenir : avoir + soutenu.'),
        },
      ),
    ],
    [
      b('Anchor solidarity stories with concrete numbers (3 colleagues, 400 loaves, 48 hours) instead of "many people".', 'Ancrez la solidarité dans des chiffres précis (3 collègues, 48 heures, 200 habitants).'),
      b('Reserve grâce à strictly for positive causes; use à cause de / faute de for setbacks.', 'Réservez grâce à aux causes positives et à cause de / faute de aux incidents.'),
      b('Close with a warm, realistic echo of the rescue or collaboration.', 'Terminez par un écho concret et humain du geste d’entraide.'),
    ],
    [
      ['un élan de solidarité', b('an outpouring of solidarity', 'mouvement spontané d’entraide collective')],
      ['un fournil', b('bakery oven room / bakehouse', 'atelier où le boulanger cuit le pain')],
      ['honorer une commande', b('to fulfill an order', 'livrer la quantité promise à temps')],
      ['une collecte', b('a fundraising drive / collection', 'récolte d’argent ou de dons pour une cause')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-05-l4-guided-writing-workshop', 'tef26-eea-05-l4-atelier-redaction-corrigee'],
    b('Guided writing & self-editing workshop', 'Atelier de rédaction guidée et relecture'),
    b('Analyze an Angers time-capsule lead, eliminate tense and register slips, and write a full 85-130 word Section A continuation.', 'Analyser une amorce sur une capsule temporelle à Angers, corriger fautes de registre et rédiger une suite complète de 85 à 130 mots.'),
    [
      b('Diagnose and repair present-tense slips and personal opinions inside a draft', 'Repérer et corriger glissements au présent et avis personnels dans un brouillon'),
      b('Keep dates (1995 vs 2026) and exact objects aligned across every paragraph', 'Respecter dates (1995 contre 2026) et objets exacts dans chaque paragraphe'),
      b('Write a polished 85-130 word Section A article with a warm ending', 'Rédiger un article de section A complet et soigné de 85 à 130 mots'),
    ],
    13,
    [
      tip(
        b('3-minute Section A self-editing checklist', 'Liste de relecture en 3 minutes pour la section A'),
        b(
          'Before clicking Next to start Section B, run three fast checks:\n1. **Length**: safely above 80 words (target **95-120 words**).\n2. **Coherence**: every city, year, and object from the lead stays intact.\n3. **Past & Third Person**: zero *je/moi*, zero present-tense verbs outside direct quotes.',
          'Avant de passer à la section B, faites trois vérifications rapides :\n1. **Longueur** : bien au-dessus de 80 mots (visez **95 à 120 mots**).\n2. **Cohérence** : ville, année et objet de l’amorce respectés.\n3. **Passé & 3e personne** : ni *je*, ni *moi*, ni verbe au présent hors citation.',
        ),
      ),
      doc(
        LEAD_CAPSULE,
        b('Which detail from LEAD_CAPSULE must stay untouched in your continuation?', 'Quel détail de LEAD_CAPSULE doit rester intact dans votre suite ?'),
        [
          b('An Angers school, a 1995 sealed copper tube, and drawings/letters addressed to 2026 students.', 'Une école d’Angers, un tube en cuivre scellé en 1995 et des dessins/lettres pour les élèves de 2026.'),
          b('A wooden chest buried in 1920 behind a Lyon church.', 'Un coffre en bois enterré en 1920 derrière une église de Lyon.'),
          b('A plastic bag left on a school bus last Friday.', 'Un sac en plastique oublié dans un car scolaire vendredi dernier.'),
          b('Gold coins hidden by a former school principal in 1970.', 'Des pièces d’or cachées par un ancien directeur en 1970.'),
        ],
      ),
      mc(
        P.best,
        [
          'Alerté aussitôt, le directeur de l’école a réuni les enseignants pour ouvrir le tube avec soin : à l’intérieur reposaient vingt-quatre dessins que d’anciens écoliers avaient glissés trente et un ans plus tôt.',
          'Les ouvriers ont ouvert le tube tout de suite et ont tout jeté parce que les papiers étaient trop vieux.',
          'Aujourd’hui, tout le monde lit les lettres et je pense que c’est une merveilleuse surprise pour Angers.',
          'Les élèves de 1995 étaient tous partis habiter au Canada et personne n’a répondu.',
        ],
        {
          fr: 'Quel paragraphe lance le plus efficacement la suite de LEAD_CAPSULE ?',
          explain: b('Direct transition from the workers’ discovery to opening the tube carefully and revealing the 31-year-old drawings in plus-que-parfait.', 'Transition directe des ouvriers à l’ouverture du tube avec antériorité exacte (trente et un ans plus tôt).'),
        },
      ),
      mc(
        P.best,
        [
          'Émus par ces messages venus du passé, une quinzaine d’anciens élèves ont répondu à l’appel et retrouvé leur ancienne cour.',
          'Aujourd’hui, les anciens élèves arrivent à l’école et ils sont trop contents de voir les dessins.',
          'Moi, j’aurais vraiment aimé enterrer une boîte en cuivre dans mon école quand j’étais petit.',
          'Ensuite, la presse dit que l’école d’Angers est la plus gentille de toute la France.',
        ],
        {
          fr: 'Comment corriger ce brouillon maladroit : « Aujourd’hui les anciens élèves arrivent et c’est trop bien » ?',
          explain: b('Switches back to past tense (ont répondu, ont retrouvé), keeps third person, and swaps colloquial "trop bien" for "Émus par ces messages".', 'Rétablit le passé composé et le registre journalistique tout en supprimant le familier « trop bien ».'),
        },
      ),
      gap(
        P.completeText,
        'Le cylindre ___ des lettres intactes que des enfants ___ en 1995. Très ___, plusieurs anciens camarades se sont retrouvés devant les caméras locales.',
        [['renfermait'], ['avaient enterrées'], ['émus']],
        {
          choices: [
            ['renfermait', 'ferme', 'enfermera'],
            ['avaient enterrées', 'enterraient', 'ont enterré'],
            ['émus', 'tristes', 'fâchés'],
          ],
          explain: b('Renfermait (imparfait description), avaient enterrées (plus-que-parfait with feminine plural agreement for lettres), émus (warm emotion).', 'Imparfait (renfermait), plus-que-parfait accordé avec lettres (avaient enterrées), et émus.'),
        },
      ),
      sort(
        b('Keep in your Section A draft or Delete during proofreading?', 'Garder dans le devoir ou Supprimer à la relecture ?'),
        [b('Keep (press-grade French)', 'Garder (style journalistique)'), b('Delete (opinion / cliché)', 'Supprimer (avis perso / cliché)')],
        [
          ['La mairie exposera le cylindre sous vitrine dès la rentrée prochaine.', 0],
          ['À mon avis, chaque école devrait faire la même chose chaque année.', 1],
          ['« Voir nos rêves d’écoliers lus aujourd’hui nous a profondément touchés », a-t-elle confié.', 0],
          ['Et voilà la fin de cette histoire magnifique qui rend le sourire.', 1],
        ],
      ),
      ord(
        P.order,
        'Plusieurs anciens écoliers se sont reconnus avec émotion sur les dessins.',
        {
          tr: b('Several former schoolchildren recognized themselves with emotion in the drawings.', 'Plusieurs anciens écoliers se sont reconnus avec émotion sur les dessins.'),
          extra: ['souvent'],
          explain: b('Plusieurs anciens écoliers + se sont reconnus + avec émotion + sur les dessins.', 'Accord du pronominal se reconnaître : plusieurs écoliers -> reconnus.'),
        },
      ),
      conj(
        'réunir',
        b('Passé composé (bringing former students together)', 'Passé composé (réunir d’anciens camarades)'),
        [
          ['j’', 'ai réuni'],
          ['tu', 'as réuni'],
          ['il / elle', 'a réuni'],
          ['nous', 'avons réuni'],
          ['vous', 'avez réuni'],
          ['ils / elles', 'ont réuni'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ir verb: avoir + réuni.', 'Verbe régulier du 2e groupe : avoir + réuni.'),
        },
      ),
      say(
        '« Retrouver nos rêves d’enfants trente ans plus tard reste un moment inoubliable », a souri l’ancienne déléguée de classe.',
        b('“Rediscovering our childhood dreams thirty years later remains an unforgettable moment,” smiled the former class representative.', '« Retrouver nos rêves d’enfants trente ans plus tard reste un moment inoubliable », a souri l’ancienne déléguée de classe.'),
        { tip: b('Note the crisp comma after the closing guillemet before « a souri ».', 'Marquez une brève pause à la virgule avant l’incise « a souri ». ') },
      ),
      write(
        b('Workshop: Continue the Angers time-capsule article (85-130 words)', 'Atelier : poursuivre la brève d’Angers (85-130 mots)'),
        b('Continue LEAD_CAPSULE: workers in Angers unearth a sealed 1995 copper tube containing drawings and letters addressed to « aux élèves de 2026 ». Write 85-130 words explaining the opening, how former pupils were traced, one short witness quote, and a warm closing.', 'Poursuivez LEAD_CAPSULE : des ouvriers à Angers déterrent un tube en cuivre scellé en 1995 contenant dessins et lettres destinés « aux élèves de 2026 ». Rédigez 85 à 130 mots : ouverture, appel aux anciens élèves, courte citation et chute chaleureuse.'),
        85,
        130,
        [
          b('Seamless pickup in past tenses matching Angers, 1995, and the copper tube', 'Reprise fluide au passé fidèle à Angers, 1995 et au tube en cuivre'),
          b('Clear plus-que-parfait backstory + local solidarity / reunion', 'Antériorité au plus-que-parfait et retrouvailles crédibles'),
          b('Brief punctuated quote (« ... », a confié...) + 85-130 words', 'Courte citation bien ponctuée et longueur de 85 à 130 mots'),
        ],
        'Alerté aussitôt, le directeur de l’établissement a réuni les enseignants pour ouvrir le cylindre avec précaution. À l’intérieur reposaient vingt-quatre dessins colorés et des enveloppes intactes que d’anciens écoliers avaient préparées trente et un ans plus tôt. Intriguée par les signatures encore lisibles, l’école a publié un appel à témoins sur le portail municipal. Contre toute attente, une quinzaine d’anciens élèves se sont manifestés dès le lendemain et ont retrouvé la classe de leur enfance. « Voir nos rêves d’écoliers lus par les enfants d’aujourd’hui nous a profondément émus », a confié l’une des participantes. La mairie exposera la capsule sous vitrine dès la rentrée prochaine.',
        {
          phrases: ['Alerté aussitôt...', 'avaient préparées', 'Contre toute attente,', 'a confié'],
          modelNote: b('104 words: cohesive hook, plus-que-parfait backstory, municipal appeal, brief quote, and museum-case closing.', '104 mots : enchaînement net, plus-que-parfait accordé, appel municipal, citation brève et chute concrète.'),
        },
      ),
    ],
    [
      b('Budget 3 minutes at the end of Section A strictly to audit word count, lead coherence, and past tenses.', 'Gardez 3 minutes à la fin de la section A pour vérifier longueur, cohérence et temps du passé.'),
      b('Check past participle agreements with preceding objects (des enveloppes qu’ils avaient préparées).', 'Vérifiez l’accord du participe passé avec un COD placé avant (des enveloppes qu’ils avaient préparées).'),
      b('Close with a durable local gesture (public display, annual reunion, plaque) to avoid weak clichés.', 'Terminez par une trace durable dans la commune (exposition en vitrine, rencontre annuelle).'),
    ],
    [
      ['déterrer', b('to dig up / unearth', 'sortir de terre en creusant')],
      ['un cylindre', b('a cylinder / tube', 'contenant de forme ronde et allongée')],
      ['se manifester', b('to come forward / respond', 'prendre contact après un appel')],
      ['sous vitrine', b('in a glass display case', 'exposé derrière une vitre de protection')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-05-l5-graded-assignment', 'tef26-eea-05-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Discoveries & Solidarity', 'Devoir noté type TEF : découvertes et solidarité'),
    b('Complete a timed TEF B1 assignment covering attic/flea-market finds, contest mix-ups, grammar checks, and a full capstone Section A article.', 'Réussir un devoir noté type TEF B1 sur découvertes en brocante, quiproquos de tombola, révisions grammaticales et rédaction finale de section A.'),
    [
      b('Evaluate lead continuity, solidarity arcs, and journalistic tone under 40-second timers', 'Évaluer continuité, solidarité et style journalistique en 40 secondes par question'),
      b('Apply plus-que-parfait, cause connectors, and agreement rules accurately', 'Appliquer avec exactitude plus-que-parfait, marqueurs de cause et accords'),
      b('Write a full 85-130 word TEF Section A continuation on the Annecy flea-market lead', 'Rédiger une suite complète TEF section A (85 à 130 mots) sur la trouvaille d’Annecy'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Local Discoveries & Solidarity', 'Devoir noté type TEF : découvertes et solidarité'),
        b(
          '**Exam Conditions**: Complete the 8 diagnostic items cleanly (no negative penalty on TEF), then write your **85-130 word** capstone article in **20-25 minutes** so you keep **35-40 minutes** for Section B. Stay 100% consistent with every city, price, and object in the prompt.',
          '**Conditions d’examen** : répondez aux 8 questions de contrôle (aucun point négatif au TEF), puis rédigez votre article final (**85 à 130 mots**) en **20 à 25 minutes** afin de garder **35 à 40 minutes** pour la section B. Respectez chaque ville, montant et objet de l’amorce.',
        ),
      ),
      doc(
        LEAD_EXAM_BIJOU,
        b('Which detail in LEAD_EXAM_BIJOU is the crucial anchor for your continuation?', 'Quel détail de LEAD_EXAM_BIJOU constitue le fil conducteur indispensable de votre suite ?'),
        [
          b('An Annecy flea market, a 12-euro wool coat, and an antique pocket watch sewn into the lining.', 'Une brocante d’Annecy, un manteau de laine à douze euros et une montre à gousset cousue dans la doublure.'),
          b('A leather briefcase found on a Lyon train with 500 euros inside.', 'Une mallette en cuir trouvée dans un train à Lyon avec cinq cents euros.'),
          b('A necklace gifted at a Sherbrooke raffle by a neighbor.', 'Un collier offert lors d’une tombola à Sherbrooke par une voisine.'),
          b('A new winter jacket bought online without pockets.', 'Une veste d’hiver neuve achetée en ligne sans poches.'),
        ],
        {
          timer: 45,
          explain: b('Keep Annecy, 12 euros, the wool coat, and the sewn-in antique pocket watch exact throughout your story.', 'Conservez Annecy, douze euros, le manteau de laine et la montre à gousset cousue dans la doublure.'),
        },
      ),
      doc(
        LEAD_EXAM_TOMBOLA,
        b('Which continuation best turns LEAD_EXAM_TOMBOLA into a warm Montréal neighborhood solidarity story?', 'Quelle suite transforme le mieux LEAD_EXAM_TOMBOLA en belle histoire de solidarité montréalaise ?'),
        [
          b('Émus en apprenant le vol survenu deux jours plus tôt, les voisins ont aussi réuni de quoi offrir un casque neuf et des sacoches pour ses trajets quotidiens.', 'Émus en apprenant le vol survenu deux jours plus tôt, les voisins ont aussi réuni de quoi offrir un casque neuf et des sacoches pour ses trajets quotidiens.'),
          b('Le gagnant a revendu le vélo dès le soir même parce qu’il préférait marcher sous la neige.', 'Le gagnant a revendu le vélo dès le soir même parce qu’il préférait marcher sous la neige.'),
          b('L’association a repris le vélo en disant que le billet 209 avait déjà été tiré l’an dernier.', 'L’association a repris le vélo en disant que le billet 209 avait déjà été tiré l’an dernier.'),
          b('Moi, je pense qu’il faudrait plus de pistes cyclables rue Masson à Montréal.', 'Moi, je pense qu’il faudrait plus de pistes cyclables rue Masson à Montréal.'),
        ],
        {
          timer: 45,
          explain: b('Neighbors rallying to add a helmet and bike bags ties directly back to the theft two days earlier with real warmth.', 'Le geste supplémentaire des voisins (casque et sacoches) rebondit directement sur le vol récent avec émotion.'),
        },
      ),
      mc(
        P.best,
        [
          'Surpris par cette trouvaille, l’acheteur a aussitôt décousu le tissu et découvert une gravure familiale datée de 1948 au dos du boîtier.',
          'Il a décousu le tissu et a jeté le manteau à la poubelle avant d’aller dormir.',
          'Hier, il achète un manteau et soudain il voit une montre qui parle.',
          'Je vais vous expliquer comment cet homme d’Annecy est devenu riche grâce à sa montre.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase ouvre le plus efficacement la suite de LEAD_EXAM_BIJOU ?',
          explain: b('Past tense, concrete physical action (décousu le tissu), and a believable clue (gravure familiale de 1948) set up the search.', 'Action immédiate au passé et indice concret (gravure de 1948) lancent naturellement la recherche.'),
        },
      ),
      mc(
        P.best,
        [
          'Touchée par ce soutien inattendu, la libraire indépendante a pu rouvrir ses portes quinze jours après l’inondation.',
          'Voilà pourquoi la solidarité est très importante dans la vie moderne.',
          'Tout est bien qui finit bien pour cette petite boutique sympathique.',
          'La libraire a fermé définitivement et a déménagé dans un autre pays.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase conclut le plus sobrement une campagne d’entraide pour une librairie inondée ?',
          explain: b('States a factual outcome (reopening 15 days after the flood) in neutral journalistic third person.', 'Donne un résultat précis et mesurable (réouverture quinze jours après) sans morale naïve.'),
        },
      ),
      gap(
        P.completeText,
        'La propriétaire précédente ___ la montre dans la doublure pour la protéger, puis ___ des recherches dès le lundi matin lorsqu’elle a constaté sa perte. L’honnête acheteur ___ la restituer sans rien demander.',
        [['avait cousue'], ['a entrepris'], ['a tenu à']],
        {
          choices: [
            ['avait cousue', 'cousait', 'a cousu'],
            ['a entrepris', 'entreprenait', 'entreprendra'],
            ['a tenu à', 'tenait pour', 'refusait de'],
          ],
          explain: b('Avait cousue (plus-que-parfait with feminine object la), a entrepris (completed search action), a tenu à (insisted on returning it).', 'Accord de « avait cousue » avec « la », action « a entrepris », et « a tenu à restituer ».'),
        },
      ),
      gap(
        P.completeText,
        '___, la retraitée a été retrouvée en deux jours ___ aux archives de la commune ; profondément ___, elle a invité son sauveur à prendre le café.',
        [['Contre toute attente'], ['grâce'], ['reconnaissante']],
        {
          choices: [
            ['Contre toute attente', 'Par mégarde', 'Faute de'],
            ['grâce', 'malgré', 'selon'],
            ['reconnaissante', 'déçue', 'indifférente'],
          ],
          explain: b('Contre toute attente (against all odds), grâce aux (thanks to), reconnaissante (grateful).', '« Contre toute attente », « grâce aux archives », et « reconnaissante » (féminin de reconnaissant).'),
        },
      ),
      ord(
        P.order,
        'L’acheteur honnête a refusé toute récompense après avoir rendu le bijou de famille.',
        {
          tr: b('The honest buyer refused any reward after returning the family heirloom.', 'L’acheteur honnête a refusé toute récompense après avoir rendu le bijou de famille.'),
          extra: ['bientôt'],
          explain: b('L’acheteur honnête + a refusé toute récompense + après avoir rendu le bijou de famille.', 'Infinitif passé « après avoir rendu » pour marquer l’antériorité immédiate.'),
        },
      ),
      conj(
        'retrouver',
        b('Plus-que-parfait (what someone had already recovered earlier)', 'Plus-que-parfait (antériorité dans le récit)'),
        [
          ['j’', 'avais retrouvé'],
          ['tu', 'avais retrouvé'],
          ['il / elle', 'avait retrouvé'],
          ['nous', 'avions retrouvé'],
          ['vous', 'aviez retrouvé'],
          ['ils / elles', 'avaient retrouvé'],
        ],
        {
          given: [0, 3],
          explain: b('Imparfait of avoir (avais, avions) + past participle retrouvé.', 'Auxiliaire avoir à l’imparfait + participe passé retrouvé.'),
        },
      ),
      dict(
        'Contre toute attente, l’artisan a retrouvé les héritiers grâce à une gravure discrète.',
        {
          voice: 'm',
          hint: b('Watch plural « les héritiers » and feminine « discrète ».', 'Attention au pluriel « les héritiers » et au féminin « discrète ».'),
        },
      ),
      write(
        b('Capstone TEF Section A: The Annecy Flea-Market Watch (85-130 words)', 'Épreuve finale section A : la montre d’Annecy (85-130 mots)'),
        b('Continue LEAD_EXAM_BIJOU: on Saturday morning at the Annecy flea market, a resident buys an old wool coat for 12 euros and finds an antique pocket watch sewn inside the lining. Write a complete 85-130 word Section A article with backstory, search/restitution, one brief quote, and a warm ending.', 'Poursuivez LEAD_EXAM_BIJOU : à la brocante d’Annecy, un habitant achète un vieux manteau de laine pour 12 euros et découvre une montre à gousset cousue dans la doublure. Rédigez une suite complète de 85 à 130 mots : indice et antériorité, recherche de la propriétaire, brève citation et chute chaleureuse.'),
        85,
        130,
        [
          b('100% consistent with Annecy, 12-euro wool coat, and sewn-in pocket watch', 'Cohérence totale avec Annecy, manteau à 12 euros et montre à gousset'),
          b('Clean passé composé, imparfait, and plus-que-parfait shifts', 'Alternance juste entre passé composé, imparfait et plus-que-parfait'),
          b('Brief witness quote + warm, realistic closing (85-130 words)', 'Courte citation bien ponctuée et chute chaleureuse (85-130 mots)'),
        ],
        'Surpris par cette trouvaille inattendue, l’acheteur a immédiatement décousu le tissu et découvert une gravure familiale accompagnée d’une date de 1948 au dos du boîtier. Grâce au nom figurant sur le métal et aux registres de la commune, il a entrepris des recherches dès le lundi matin. Contre toute attente, la propriétaire d’origine, qui avait donné par mégarde le manteau de son défunt mari lors d’un déménagement, a été identifiée deux jours plus tard. Très émue lors de la restitution, la retraitée a vivement remercié l’honnête habitant, qui a refusé toute récompense financière. « Savoir cet objet de retour chez lui suffit à mon bonheur », a-t-il simplement déclaré.',
        {
          phrases: ['Surpris par cette trouvaille...', 'Grâce au nom figurant...', 'qui avait donné par mégarde', 'a-t-il simplement déclaré'],
          modelNote: b('107 words: keeps every prompt anchor intact, explains how the coat was donated by mistake, and closes warmly.', '107 mots : tous les indices de l’amorce sont repris, l’erreur expliquée au plus-que-parfait et la chute reste sobre et émue.'),
        },
      ),
    ],
    [
      b('Keep every lead anchor (city, price, item, timeframe) exact from your first word to your final sentence.', 'Gardez chaque repère de l’amorce (ville, prix, objet, délai) intact du début à la fin.'),
      b('Pair plus-que-parfait backstory (avait donné par mégarde) with concrete local tracing (registres, archives).', 'Associez antériorité au plus-que-parfait et recherches locales crédibles (registres de la commune).'),
      b('Finish Section A within 20-25 minutes so you always have 35-40 minutes for Section B.', 'Bouclez la section A en 20 à 25 minutes pour garder 35 à 40 minutes pour la section B.'),
      b('Aim for 95-120 crisp words so you clear the 80-word floor effortlessly without padding.', 'Visez 95 à 120 mots nets pour dépasser facilement le seuil des 80 mots sans remplissage.'),
    ],
    [
      ['une montre à gousset', b('an antique pocket watch', 'montre ancienne portée dans une poche')],
      ['la doublure', b('inner lining of a coat', 'tissu cousu à l’intérieur d’un vêtement')],
      ['entreprendre des recherches', b('to launch a search / inquiries', 'commencer activement à chercher quelqu’un')],
      ['une gravure', b('an engraving (initials or date)', 'inscription gravée dans le métal')],
      ['une récompense', b('a reward', 'somme ou cadeau offert pour remercier')],
    ],
  ),
];

export default lessons;

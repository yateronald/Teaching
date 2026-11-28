import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French headlines, adverts and wit love double meanings built on silent letters and polysemous words. Decode calembours, homophones, syllepses and subtle double entendres at C1—without missing the wink or overstepping register.',
    'La presse, la publicité et l’esprit français raffolent des doubles sens nés des homophones et de la polysémie. Décodez calembours, syllepses, zeugmes et sous-entendus au niveau C1 avec finesse.',
  ),
  outcomes: [
    b('Decode homophonic press headlines using silent-letter contrasts like sans/cent/sang, voix/voie and verre/vert/vers', 'Décoder les manchettes de presse fondées sur l’homophonie (sans/cent/sang, voix/voie, verre/vert/vers)'),
    b('Identify syllepse and zeugma where one word activates both literal and figurative senses simultaneously', 'Repérer syllepses et zeugmes mêlant sens propre et sens figuré dans la littérature et la publicité'),
    b('Distinguish refined wordplay (mot d’esprit, litote, antiphrase) from risky double entendres (à double tranchant)', 'Distinguer trait d’esprit, litote et antiphrase des formulations à double tranchant'),
    b('Craft a witty C1 headline or slogan with clear stylistic commentary on its double meaning', 'Composer une manchette ou accroche C1 spirituelle tout en analysant son double sens'),
  ],
};

const C = 'ex2-wordplay-double-sense';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-wordplay-homophones-press', 'ex2-calembours-homophones-presse'],
    b('Homophones & French newspaper headlines', 'Homophones et manchettes de la presse française'),
    b('Crack witty French headlines powered by identical sounds with different spellings and meanings.', 'Décrypter les jeux de mots de la presse française fondés sur des mots de même son mais d’orthographe différente.'),
    [
      b('Understand why silent final consonants make French uniquely rich in homophonic calembours', 'Comprendre pourquoi les lettres finales muettes multiplient les calembours en français'),
      b('Decode key press homophones: sans/cent/sang, faim/fin, voix/voie, verre/vert/vers, cher/chère', 'Décoder les homophones fréquents : sans/cent/sang, faim/fin, voix/voie, verre/vert/vers, cher/chère'),
      b('Master the metalanguage of French humour: calembour, homophone, à-peu-près and double sens', 'Maîtriser les termes calembour, homophone, à-peu-près et double sens'),
    ],
    13,
    [
      card(
        b('How French silent letters create headline puns', 'Comment les lettres muettes fabriquent des manchettes'),
        b(
          'Because French drops many final consonants in speech, two or four completely different words sound identical (**les homophones**): **voix** (voice/vote) = **voie** (track/way); **verre** (glass) = **vert** (green) = **vers** (toward/verse) = **ver** (worm); **faim** (hunger) = **fin** (end); **cher** (expensive/dear) = **chère** (food/fare, in *bonne chère*). Journalists exploit this **calembour** (pun) or **à-peu-près** (near-pun) to pack two ideas into five words.',
          'Parce que le français ne prononce pas nombre de consonnes finales, des mots très différents résonnent à l’identique (**homophones**) : **voix / voie**, **verre / vert / vers / ver**, **faim / fin**, **cher / chère** (dans *bonne chère*), **sans / cent / sang**. La presse écrite — du *Canard enchaîné* à *Libération* — joue sur le **calembour** (jeu sur des sons identiques) et l’**à-peu-près** (proximité sonore) pour condenser deux idées en une manchette.',
        ),
        {
          table: {
            head: [b('Headline pun', 'Manchette'), b('Two meanings decoded', 'Double sens décodé')],
            rows: [
              ['« Sans voix sur la voie ferrée »', b('Voix (speechless/voiceless) vs voie (rail track) — strike leaves commuters mute & stranded', 'Voix (sans parole) et voie (rail) : grève ferroviaire sans dialogue')],
              ['« Des vins verts qui mettent dans le rouge »', b('Green/young eco wines vs red balance sheet (in the red)', 'Vins écologiques (« verts ») vs déficit financier (« dans le rouge »)')],
              ['« À bout de faim, quelle fin ? »', b('Faim (hunger) vs fin (ending) — food crisis asks how it will end', 'Faim (pénurie) et fin (issue) : question sur l’issue d’une crise')],
              ['« La bonne chère coûte cher »', b('Chère (fine dining) vs cher (expensive) — gastronomy inflation', 'Bonne chère (gastronomie) et cher (coûteux)')],
              ['« Cent ans sans faute »', b('Cent (100) vs sans (without) — celebrating a century of clean record', 'Cent (siècle) et sans (aucune faute)')],
            ],
          },
          ex: [
            ['En titrant « Le verre vert vers l’avenir », le journal salue le recyclage du verre.', 'With the headline “The green glass toward the future”, the paper salutes glass recycling.'],
            ['L’hebdomadaire multiplie les calembours dès sa une du mercredi.', 'The weekly paper packs its Wednesday front page with puns.'],
          ],
        },
      ),
      culture(
        b('« La une » of French newspapers & « l’à-peu-près »', 'L’esprit de « la une » et « l’à-peu-près »'),
        b(
          'In France, witty front-page headlines (*les manchettes*) are a prized literary sport, especially in satirical weeklies like *Le Canard enchaîné*. Alongside pure **calembours** (exact homophones like *mère / mer / maire* or *compte / conte / comte*), writers adore **l’à-peu-près**—bending a famous phrase by one sound, such as *« Qui dort dîne… mais qui dort trie ? »* or *« Plus dure sera la taxe »* (echoing *Plus dure sera la chute*).',
          'En France, ciseler une **manchette** pleine d’esprit relève d’une tradition littéraire, illustrée notamment par *Le Canard enchaîné*. Outre le **calembour** pur (*maire / mer / mère* ou *compte / conte*), les journalistes cultivent **l’à-peu-près**, qui détourne une expression connue d’un seul son, comme *« Plus dure sera la taxe »* (d’après *Plus dure sera la chute*).',
        ),
      ),
      flash(
        b('Wordplay & homophones', 'Homophones et presse'),
        [
          ['le calembour', b('pun based on identical sounds', 'jeu de mots sur l’homophonie')],
          ['l’à-peu-près', b('near-pun twisting a familiar phrase', 'détournement par proximité sonore')],
          ['voix / voie', b('voice/vote vs track/path (/vwa/)', 'voix (suffrage/parole) et voie (chemin)')],
          ['chère / cher', b('fine food (bonne chère) vs costly (/ʃɛʁ/)', 'bonne chère (cuisine) et cher (coûteux)')],
          ['compte / conte / comte', b('account / fairy tale / count (/kɔ̃t/)', 'compte (budget), conte (récit) et comte (titre)')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('The town hall’s finances read like fiction—a pun on maire (mayor)/mer and comptes (accounts)/contes (fairy tales).', 'Le budget municipal relève de la fiction : jeu sur maire et comptes/contes.'),
          b('A fairy tale about an ocean count was published by the town council.', 'La mairie a publié un récit maritime sur un aristocrate.'),
          b('The mayor is swimming at sea to relax after audits.', 'Le maire se baigne en mer pour oublier ses comptes.'),
          b('Fairy tales are taxed more heavily near the coast.', 'Les contes sont plus lourdement taxés sur le littoral.'),
        ],
        {
          fr: 'Dans la presse locale, un article critique titre : « À la mairie, des comptes qui ressemblent à des contes… »',
          explain: b('Comptes (financial accounts) and contes (fairy tales) are exact homophones (/kɔ̃t/), mocking dubious numbers.', 'Comptes (budget) et contes (fictions) sont homophones (/kɔ̃t/) et critiquent des chiffres peu crédibles.'),
        },
      ),
      pairs(
        P.match,
        [
          ['« Un maire amer face à la mer »', b('mayor / bitter / sea', 'maire, amer (deçu) et mer')],
          ['« Une voie sans voix »', b('rail line / muted voices', 'voie ferrée et voix muettes')],
          ['« La bonne chère devenue trop chère »', b('gastronomy / expensive', 'bonne chère et prix élevé')],
          ['« Cent projets sans budget »', b('hundred / without', 'cent (100) et sans (aucun)')],
          ['« Un ver dans le verre vert »', b('worm / glass / green', 'ver, verre et vert')],
        ],
      ),
      gap(
        P.complete,
        'Pour titrer sur la grève des artistes et des chemins de fer, le journal joue sur les ___ : « Plus de ___ sur les ___ ! » Un pur ___ de presse.',
        [['homophones'], ['voix'], ['voies'], ['calembour']],
        {
          choices: [
            ['homophones', 'à-peu-près', 'sens'],
            ['voix', 'faims', 'chères'],
            ['voies', 'verres', 'contes'],
            ['calembour', 'compte', 'vers'],
          ],
          explain: b('Homophones voix (artists’ voices) and voies (railway tracks) create a classic press calembour.', 'Voix (des artistes) et voies (ferrées) créent un calembour journalistique classique.'),
        },
      ),
      ord(
        P.order,
        'La presse française raffole des calembours fondés sur les homophones.',
        {
          tr: b('The French press loves puns built on homophones.', 'La presse française raffole des calembours fondés sur les homophones.'),
          extra: ['comte'],
          explain: b('Subject (La presse française) + raffole de + plural noun + participle phrase.', 'Sujet + raffole des calembours + participe « fondés sur… ».'),
        },
      ),
      dlg(
        b('At a magazine editorial desk', 'À la conférence de rédaction'),
        b('Clémence and Julien brainstorm a punchy headline on urban bike lanes and noise.', 'Clémence et Julien cherchent une manchette sur les pistes cyclables et le bruit urbain.'),
        [['Julien', 'm'], ['Clémence', 'f']],
        [
          [0, 'On fait un dossier sur les nouvelles pistes cyclables écologiques qui font grincer des dents les automobilistes. Des idées de titre ?', 'We are running a feature on the new eco bike lanes that make drivers grit their teeth. Any headline ideas?'],
          [1, {
            options: [
              'Et si on jouait sur « voie » et « voix » ? Par exemple : « Voies vertes, voix rouges de colère » !',
              'Et si on écrivait simplement : « Des vélos sur la route » pour faire un calembour ?',
              'On pourrait titrer « La bonne chère sur le verre » !',
            ],
            explain: b('Voies vertes (green lanes) vs voix rouges (angry voices) mixes homophony with colour contrast brilliantly.', '« Voies vertes, voix rouges » mêle homophonie et opposition chromatique avec esprit.'),
          }],
          [0, 'Pas mal ! Ou un à-peu-près sur le coût des travaux, vu que les riverains trouvent la facture salée…', 'Not bad! Or a near-pun on construction costs, since residents find the bill steep…'],
          [1, {
            options: [
              '« À vélo sans compter, mais des comptes à régler » — simple, lisible et mordant !',
              '« À vélo, le comte de la mer a faim » — cela résume tout.',
              'Écrivons « C’est un calembour homophone » en gros caractères.',
            ],
            explain: b('Playing on sans compter (freely) and comptes à régler (accounts to settle) delivers sharp editorial wit.', 'Le jeu sur « sans compter » et « comptes à régler » donne un titre incisif.'),
          }],
        ],
      ),
    ],
    [
      b('Calembour = pun built on identical sounds (homophones); à-peu-près = slight sound twist of a known phrase.', 'Calembour = jeu sur l’homophonie ; à-peu-près = détournement d’une tournure par proximité sonore.'),
      b('Silent final letters make voix/voie, verre/vert/vers/ver, compte/conte/comte and cher/chère goldmines for puns.', 'Les consonnes finales muettes multiplient les homophones exploitables en titre.'),
      b('Watch both literal topic and figurative idiom to decode French headlines rapidly.', 'Repérez simultanément le thème littéral et l’expression détournée pour décoder une manchette.'),
    ],
    [
      ['le calembour', b('pun on identical sounds', 'jeu de mots fondé sur l’homophonie')],
      ['l’à-peu-près', b('near-pun twisting a familiar phrase', 'détournement approximatif d’un mot ou proverbe')],
      ['la manchette', b('front-page headline', 'grand titre de une de journal')],
      ['voix / voie', b('voice / track (homophones)', 'homophones : parole et chemin')],
      ['compte / conte', b('account / tale (homophones)', 'homophones : budget et récit')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-wordplay-syllepse-adverts', 'ex2-calembours-syllepse-pub'],
    b('Syllepse, zeugma & double-sense adverts', 'Syllepse, zeugme et polysémie publicitaire'),
    b('Spot how a single word triggers literal and figurative meanings at once in French literature and advertising.', 'Repérer comment un même mot active simultanément sens propre et sens figuré en littérature et en publicité.'),
    [
      b('Distinguish syllepse (one word, two senses) and zeugme (one verb yoking concrete and abstract objects)', 'Distinguer la syllepse (un mot à deux sens) et le zeugme (un verbe pour deux registres)'),
      b('Decode polysemous French nouns often used in slogans: avocat, glace, voler, louer, tirer', 'Décoder les mots polysémiques fréquents : avocat, glace, voler, louer, tirer'),
      b('Recognize how adverts exploit sens propre vs sens figuré simultaneously', 'Comprendre le mécanisme du double sens publicitaire'),
    ],
    13,
    [
      card(
        b('One word, two realities: syllepse & zeugme', 'Un mot, deux sens : syllepse, zeugme et polysémie'),
        b(
          'Whereas a *calembour* plays on two **different words** that sound alike, **la syllepse** (double-sense pun) uses **one single word** in both its **sens propre** (literal) and **sens figuré** (metaphorical) at once: *« Cet avocat défend bien les noyaux comme ses clients »* (**avocat** = avocado / lawyer!). When a single verb governs both a concrete and an abstract noun—*« Il a pris la porte et sa valise »* or *« Il perd la tête et ses clés »*—French calls that a **zeugme** (classic literary comic device!).',
          'Contrairement au calembour (deux mots distincts de même son), **la syllepse** fait résonner dans **un seul mot** le **sens propre** et le **sens figuré** : *« Cet avocat est sans pépins ! »* (**avocat** = fruit ou juriste, et *sans pépins* = sans noyaux ni soucis). Quand un même verbe unit un complément concret et un abstrait — *« Il a pris son parapluie et la mouche »* — on parle de **zeugme**.',
        ),
        {
          table: {
            head: [b('Polysemous word', 'Mot polysémique'), b('Sens propre (literal)', 'Sens propre'), b('Sens figuré / 2nd sense', 'Second sens / figuré')],
            rows: [
              ['un avocat', b('avocado fruit', 'fruit à noyau'), b('lawyer / barrister', 'juriste qui plaide')],
              ['une glace', b('ice cream / ice', 'crème glacée / eau gelée'), b('mirror (« se voir dans la glace »)', 'miroir')],
              ['voler', b('to fly (birds, planes)', 'se déplacer dans les airs'), b('to steal', 'dérober')],
              ['louer', b('to rent (flat, car)', 'prendre ou donner en location'), b('to praise (« louer le mérite »)', 'faire l’éloge de')],
              ['un grain', b('coffee bean / hailstone', 'graine, grêlon'), b('touch of madness (« avoir un grain »)', 'grain de folie')],
            ],
          },
          ex: [
            ['Slogan d’un torréfacteur : « Chez nous, tout le monde a un bon grain ! »', 'Coffee roaster slogan: “Here, everyone has a good bean / is a little crazy!”'],
            ['Zeugme célèbre : « Vêtu de probité candide et de lin blanc » (Victor Hugo).', 'Famous zeugma: “Clothed in candid uprightness and in white linen” (Victor Hugo).'],
            ['Publicité d’opticien : « Regardez-vous dans la glace sans fondre ! »', 'Optician/mirror advert: “Look in the mirror/ice without melting!”'],
          ],
        },
      ),
      tip(
        b('Sens propre vs sens figuré in French idiom comedy', 'L’humour né du télescopage propre / figuré'),
        b(
          'Many humorous French tweets and ads simply reactivate the **literal** meaning inside a dead idiom: *« Il a **cassé sa pipe**… et racheté du tabac »* (to kick the bucket vs literally break a tobacco pipe!), *« J’ai **avalé une couleuvre** au zoo »*, or *« Le temps **presse**, l’orange aussi ! »* Whenever a French pun feels visual rather than phonetic, check whether a single verb or noun is bridging **literal + idiomatic**!',
          'Nombre de traits d’esprit réveillent le **sens propre** endormi sous une expression figée : *« Le temps **presse**, le citron aussi ! »*, *« Elle a **perdu la tête** et ses lunettes »* (zeugme) ou *« Il **n’y voit que du feu** devant sa cheminée »*. Dès qu’un jeu de mots paraît visuel plutôt que sonore, cherchez la polysémie !',
        ),
      ),
      flash(
        b('Syllepse & polysemy', 'Syllepse et polysémie'),
        [
          ['la syllepse', b('one word activating literal + figurative sense', 'double sens simultané sur un même mot')],
          ['le zeugme', b('one verb yoking concrete + abstract nouns', 'verbe unissant un terme concret et un abstrait')],
          ['le sens propre / figuré', b('literal vs metaphorical meaning', 'sens premier matériel contre sens imagé')],
          ['l’équivoque', b('intentional ambiguity / double meaning', 'ambiguïté voulue entre deux lectures')],
          ['louer (polysémie)', b('to rent OR to praise warmly', 'prendre en location OU féliciter')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('It joins an abstract action (taking offence: prendre la mouche) and a concrete object (his umbrella) under one verb—a zeugma.', 'Il associe sous un seul verbe un objet concret (parapluie) et une locution figurée (prendre la mouche) : c’est un zeugme.'),
          b('It uses two homophones spelled differently.', 'Il repose sur deux homophones d’orthographe différente.'),
          b('It is a grammatical mistake with the verb prendre.', 'C’est une faute de grammaire sur le verbe prendre.'),
          b('It compares a fly to rain by simile.', 'C’est une simple comparaison animale.'),
        ],
        {
          fr: '« Vexé par la remarque, il a pris son manteau, son parapluie et la mouche. » Quel procédé stylistique reconnaît-on ici ?',
          explain: b('Yoking concrete objects (manteau, parapluie) with idiomatic prendre la mouche (take offence) is a classic French zeugma.', 'Unir un nom concret et une expression figurée (prendre la mouche) sous le même verbe caractérise le zeugme.'),
        },
      ),
      sort(
        b('Sort into Homophonic pun (sound clash) vs Polysemy / zeugma (two meanings of one word).', 'Classez : Calembour phonétique ou Polysémie / zeugme.'),
        [b('Sound-based pun (calembour)', 'Jeu sur des sons (homophones)'), b('Meaning-based pun (syllepse / zeugme)', 'Jeu sur un mot ou un verbe (polysémie)')],
        [
          ['« Un ver dans le verre vert »', 0],
          ['« Elle a pris son sac et la porte »', 1],
          ['« Des comptes dignes d’un conte »', 0],
          ['« Un avocat sans pépins »', 1],
          ['« Cent ans sans erreur »', 0],
        ],
      ),
      gap(
        P.complete,
        'En jouant sur le mot « ___ », une agence immobilière peut à la fois vanter le mérite d’un logement et proposer de le prendre en bail : cette ___ volontaire entre sens ___ et figuré crée une ___ habile.',
        [['louer'], ['syllepse'], ['propre'], ['équivoque']],
        {
          choices: [
            ['louer', 'voler', 'glacer'],
            ['syllepse', 'litote', 'manchette'],
            ['propre', 'double', 'faux'],
            ['équivoque', 'faute', 'répétition'],
          ],
          explain: b('Louer (praise vs rent) builds a syllepse between literal/second senses, creating deliberate équivoque.', 'Louer (féliciter / prendre à bail), syllepse, sens propre et équivoque.'),
        },
      ),
      mc(
        P.best,
        [
          'une glace qui ne fond jamais',
          'un avocat très vert',
          'un compte sans conte',
          'une voie ferrée',
        ],
        {
          fr: 'Un artisan miroitier cherche un slogan jouant sur le sens propre et figuré pour ses miroirs garantis vingt ans : « Choisissez ___ ! »',
          explain: b('Une glace means both a mirror and ice cream/ice—so "a mirror/ice that never melts" playfully links both meanings!', 'Une glace désigne à la fois un miroir et de la crème glacée : « qui ne fond jamais » active les deux sens.'),
        },
      ),
      ord(
        P.order,
        'Ce slogan réunit avec esprit sens propre et sens figuré.',
        {
          tr: b('This slogan wittily brings together literal and figurative meaning.', 'Ce slogan réunit avec esprit sens propre et sens figuré.'),
          extra: ['zeugme'],
          explain: b('Subject (Ce slogan) + verb + adverbial (avec esprit) + paired objects.', 'Sujet + verbe réunit + complément de manière « avec esprit » + sens propre et figuré.'),
        },
      ),
      dlg(
        b('Reviewing a coffee shop’s new ad campaign', 'Valider le slogan d’un torréfacteur'),
        b('Lina and Théo test clever slogans for an independent coffee roaster.', 'Lina et Théo testent des slogans pour un artisan torréfacteur.'),
        [['Théo', 'm'], ['Lina', 'f']],
        [
          [0, 'On veut montrer que notre café est artisanal et un brin original. Que penses-tu de : « Ici, nous avons tous un grain ! » ?', 'We want to show our coffee is artisanal and a bit quirky. What do you think of: “Here, we all have a bean / a screw loose!”?'],
          [1, {
            options: [
              'J’adore la syllepse ! Grain de café au sens propre, et un peu fou au sens figuré : le client sourit tout de suite.',
              'C’est raté parce que « grain » a exactement le même sens dans les deux cas.',
              'Attention, « avoir un grain » est un calembour sur l’homophone « graine ».',
            ],
            explain: b('Un grain bridges literal coffee bean and the idiom avoir un grain (slightly eccentric) cleanly.', 'La syllepse sur « un grain » relie le café au trait d’humour « avoir un grain ».'),
          }],
          [0, 'Et pour l’affiche d’à côté sur nos livraisons rapides ?', 'And for the poster next to it about our fast deliveries?'],
          [1, {
            options: [
              'Écrivons un petit zeugme : « Nous livrons vos paquets et la bonne humeur à vélo ! »',
              'Écrivons : « Nous livrons les avocats qui volent dans la glace ! »',
              'Mieux vaut écrire « L’équivoque coûte cher en ville ».',
            ],
            explain: b('Livrer + paquets (concrete) + la bonne humeur (abstract) creates an upbeat advertising zeugma.', '« Livrons vos paquets et la bonne humeur » réussit un zeugme publicitaire clair.'),
          }],
        ],
      ),
    ],
    [
      b('Syllepse activates two meanings of a single word simultaneously (sens propre + sens figuré).', 'La syllepse fait entendre simultanément deux sens d’un même mot (sens propre et sens figuré).'),
      b('Zeugme links concrete and abstract nouns under one shared verb (prendre son sac et la porte).', 'Le zeugme associe concret et abstrait sous un seul verbe (prendre son sac et la porte).'),
      b('Avocat, glace, voler, louer and grain are classic C1 polysemous triggers in French wit.', 'Avocat, glace, voler, louer et grain sont des ressorts fréquents de l’humour français.'),
    ],
    [
      ['la syllepse', b('one word used literally and figuratively at once', 'emploi simultané de deux sens d’un mot')],
      ['le zeugme', b('single verb linking concrete and abstract terms', 'verbe unissant concret et abstrait')],
      ['le sens propre', b('literal, primary meaning', 'sens premier, matériel d’un mot')],
      ['l’équivoque', b('deliberate double meaning', 'ambiguïté intentionnelle entre deux sens')],
      ['polysémique', b('having multiple distinct meanings', 'qui possède plusieurs sens')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-wordplay-wit-double-entendre', 'ex2-calembours-esprit-double-sens'],
    b('Subtle wit, understatement & double-edged lines', 'Mot d’esprit, litote et formules à double tranchant'),
    b('Appreciate French understatement, irony and razor-sharp wit—and know when a pun backfires.', 'Goûter la litote, l’antiphrase et le mot d’esprit — et repérer les formules à double tranchant.'),
    [
      b('Distinguish mot d’esprit, litote, antiphrase and ironie mordante at C1', 'Distinguer mot d’esprit, litote, antiphrase et ironie mordante au niveau C1'),
      b('Spot risks with à double tranchant (double-edged) compliments or jokes in formal speech', 'Repérer les plaisanteries à double tranchant dans un contexte sensible'),
      b('Write a clever C1 headline or slogan accompanied by a clear stylistic analysis', 'Rédiger une manchette ou accroche C1 et en analyser brièvement le ressort'),
    ],
    13,
    [
      card(
        b('Five C1 shades of subtle wit & risk', 'Cinq nuances d’esprit et de sous-entendu'),
        b(
          'High-register French humour prefers subtlety over slapstick: **le mot d’esprit** (a sharp, elegant witticism — think Sacha Guitry or Raymond Devos), **la litote** (understatement asserting more by saying less, famously Corneille’s *« Va, je ne te hais point »* or modern *« C’est pas mal du tout »*), **l’antiphrase** (saying the exact opposite of what you mean for ironic effect — *« Bravo, c’est du propre ! »*), **le sous-entendu** (unspoken insinuation reading between the lines), and **à double tranchant** (double-edged — a witty remark that can flatter or wound, or backfire!).',
          'L’humour lettré privilégie la finesse : **le mot d’esprit** (saillie brillante et concise, façon Guitry ou Devos), **la litote** (dire moins pour suggérer beaucoup plus : *« Ce n’est pas inintéressant »* pour louer franchement), **l’antiphrase** (exprimer le contraire de sa pensée réelle par ironie : *« Quel génie ! »*), **le sous-entendu** (allusion implicite glissée entre les lignes) et **à double tranchant** (formule ambiguë susceptible de blesser ou de se retourner contre son auteur).',
        ),
        {
          ex: [
            ['En répondant « Votre projet ne manque pas d’audace », le directeur glissait un sous-entendu mordant.', 'By replying “Your project does not lack boldness”, the director slipped in a biting insinuation.'],
            ['Par pure litote, elle a jugé cette symphonie « loin d’être désagréable ».', 'Through pure understatement, she deemed the symphony “far from unpleasant”.'],
            ['Ce slogan ironique est à double tranchant : la moitié du public le prend au premier degré !', 'This ironic slogan is double-edged: half the audience takes it literally!'],
          ],
        },
      ),
      trap(
        b('Beware taking French « litote » or « antiphrase » literally!', 'Attention au premier degré devant la litote et l’antiphrase !'),
        b(
          'Two C1 comprehension traps: 1) When a French critic writes *« Ce film n’est pas dénué de mérite »*, that **litote** often signals sincere praise—whereas *« C’est intéressant… »* spoken coldly may hide polite disdain! 2) **L’antiphrase** relies entirely on tone and context: *« Quelle merveilleuse idée de lancer une réforme le vendredi à 18 h ! »* always means the exact opposite.',
          'Deux écueils en compréhension fine : 1) Une **litote** écrite (*« Ce travail n’est pas sans qualités »*) marque souvent un éloge retenu, alors qu’un *« C’est… original »* prononcé sèchement recèle une critique. 2) **L’antiphrase** (*« Voilà une brillante organisation ! »* devant un fiasco) s’appuie sur le contexte et l’intonation pour dire exactement l’inverse.',
        ),
      ),
      flash(
        b('Wit & irony', 'Esprit et ironie'),
        [
          ['le mot d’esprit', b('sharp, clever witticism', 'trait d’humour brillant et concis')],
          ['la litote', b('understatement saying less to mean more', 'atténuation qui renforce le sens réel')],
          ['l’antiphrase', b('ironic reversal saying the opposite', 'emploi du contraire pour ironiser')],
          ['le sous-entendu', b('implied hint / innuendo', 'allusion implicite entre les lignes')],
          ['à double tranchant', b('double-edged (can backfire or cut both ways)', 'ambigu et potentiellement risqué')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('It is a classic litote praising the pianist warmly through understatement.', 'C’est une litote classique saluant vivement le talent du pianiste par retenue.'),
          b('The critic means the pianist played terribly.', 'Le critique trouve que le pianiste a très mal joué.'),
          b('It is a homophonic pun on piano.', 'C’est un calembour homophonique sur le piano.'),
          b('It is an accidental contradiction.', 'C’est une contradiction involontaire.'),
        ],
        {
          fr: 'Un critique musical écrit dans Le Monde : « À vingt ans, ce jeune soliste ne joue pas exactement comme un débutant. »',
          explain: b('Denying the weak/negative (not exactly like a beginner) to suggest mastery is the hallmark of litote.', 'Nier la faiblesse (« pas exactement comme un débutant ») pour souligner la virtuosité relève de la litote.'),
        },
      ),
      pairs(
        P.match,
        [
          ['« Quelle ponctualité exemplaire ! » (à un retardataire)', b('antiphrase (ironic opposite)', 'antiphrase ironique')],
          ['« Ce roman n’est pas sans charme. »', b('litote (understated praise)', 'litote élogieuse')],
          ['« Un bon mot qui fait mouche sans blesser »', b('mot d’esprit (clever witticism)', 'mot d’esprit élégant')],
          ['« Une louange qui cache une pique »', b('sous-entendu (biting insinuation)', 'sous-entendu perfide')],
          ['« Une blague qui risque d’offenser la moitié de la salle »', b('à double tranchant (risky wit)', 'trait d’humour à double tranchant')],
        ],
      ),
      gap(
        P.complete,
        'En politique, l’ironie est une arme à double ___ : si le public manque le ___ et prend l’___ au pied de la lettre, le meilleur ___ d’esprit tombe à plat !',
        [['tranchant'], ['sous-entendu'], ['antiphrase'], ['mot']],
        {
          choices: [
            ['tranchant', 'sens', 'bord'],
            ['sous-entendu', 'calembour', 'zeugme'],
            ['antiphrase', 'litote', 'manchette'],
            ['mot', 'verre', 'compte'],
          ],
          explain: b('Arme à double tranchant, manquer le sous-entendu, prendre l’antiphrase au pied de la lettre, mot d’esprit.', 'À double tranchant, sous-entendu, antiphrase et mot d’esprit.'),
        },
      ),
      dlg(
        b('Debriefing a sharp review after an art opening', 'Commenter une critique ambiguë'),
        b('Camille helps Arthur decode a gallery review in a cultural weekly.', 'Camille aide Arthur à décoder une critique parue dans la presse culturelle.'),
        [['Arthur', 'm'], ['Camille', 'f']],
        [
          [0, 'Écoute cette phrase du journaliste sur mon exposition : « Il faut reconnaître que ces toiles ne laissent aucun mur indifférent. » Il aime ou il se moque ?', 'Listen to this line from the critic about my show: “One must admit these canvases leave no wall indifferent.” Does he like it or mock it?'],
          [1, {
            options: [
              'C’est une formule à double tranchant ! Par litote, il dit peut-être qu’elles frappent fort — mais « aucun mur » cache un petit sous-entendu sur la taille ou les couleurs vives.',
              'C’est une antiphrase évidente qui prouve que le mur était blanc sans tableaux.',
              'Non, c’est juste un homophone entre « mur » et « mûr ».',
            ],
            explain: b('Reading both the litote and the subtle sous-entendu captures C1 critical nuance.', 'Analyser à la fois la litote et le sous-entendu révèle la nuance critique.'),
          }],
          [0, 'Et la fin : « Un jeune peintre dont on n’a pas fini d’entendre parler, hélas pour ses rivaux. »', 'And the ending: “A young painter we have not heard the last of, alas for his rivals.”'],
          [1, {
            options: [
              'Là, aucun doute ! Le mot d’esprit final prouve que c’est un vrai éloge : il te félicite avec élégance.',
              'Là, c’est une antiphrase négative qui condamne toute ta carrière.',
              'Oui, il trouve tes rivaux meilleurs grâce au zeugme final.',
            ],
            explain: b('« Hélas pour ses rivaux » turns the closing mot d’esprit into undeniable praise.', '« Hélas pour ses rivaux » transforme la chute en compliment très flatteur.'),
          }],
        ],
      ),
      write(
        b('Write a C1 witty headline & stylistic breakdown', 'Composer une manchette C1 et son analyse'),
        b('Write a short C1 creative brief (110–160 words): 1) invent either a witty French newspaper headline OR a clever advertising slogan using a homophonic calembour, syllepse or zeugme; 2) explain clearly in polished French how the double meaning works (sens propre vs sens figuré, homophonie, sous-entendu) and whether the line carries any risk (à double tranchant).', 'Rédigez une courte note C1 (110–160 mots) en deux temps : 1) proposez une manchette de presse ou un slogan publicitaire spirituel reposant sur un calembour, une syllepse ou un zeugme ; 2) analysez avec précision le mécanisme du double sens (homophonie, sens propre/figuré, sous-entendu ou risque à double tranchant).'),
        110,
        160,
        [
          b('Create an authentic French headline or slogan with two clear meanings', 'Proposer une manchette ou accroche originale à double sens réel'),
          b('Identify the stylistic device precisely (calembour, homophone, syllepse, zeugme, litote)', 'Nommer exactement le procédé stylistique employé'),
          b('Explain both readings and register impact in polished C1 French', 'Expliciter les deux lectures et leur effet stylistique en français C1'),
        ],
        'Proposition de manchette pour un article sur les retards ferroviaires et les augmentations tarifaires :\n« Les voyageurs perdent patience… et la compagnie perd le fil ! »\n\nAnalyse stylistique :\nCette accroche associe deux procédés complémentaires. D’abord, un zeugme discret fait passer du plan psychologique au plan technique autour d’un verbe répété (« perdre patience » / « perdre le fil »). Ensuite, « perdre le fil » constitue une syllepse volontaire : au sens propre, elle évoque les pannes électriques des caténaires qui paralysent le trafic ; au sens figuré, elle suggère que la direction ne maîtrise plus sa communication de crise. L’humour reste mordant sans basculer dans l’injure, même si la formule demeure légèrement à double tranchant vis-à-vis des usagers excédés.',
      ),
    ],
    [
      b('Mot d’esprit = refined wit; litote = understatement reinforcing praise; antiphrase = ironic reversal.', 'Mot d’esprit = saillie brillante ; litote = dire moins pour dire plus ; antiphrase = dire l’inverse.'),
      b('Sous-entendu = unspoken hint; à double tranchant = risky wit that can wound or backfire.', 'Sous-entendu = allusion implicite ; à double tranchant = remarque ambiguë et risquée.'),
      b('Always read tone and context carefully before taking polite French formulas at face value.', 'Observez toujours le ton et le contexte avant de prendre une formule polie au premier degré.'),
    ],
    [
      ['le mot d’esprit', b('clever, concise witticism', 'trait d’humour fin et brillant')],
      ['la litote', b('meaningful understatement', 'atténuation qui suggère davantage')],
      ['l’antiphrase', b('ironic opposite statement', 'ironie exprimant le contraire')],
      ['le sous-entendu', b('implied hint / innuendo', 'allusion dissimulée')],
      ['à double tranchant', b('double-edged / risky', 'qui peut se retourner ou blesser')],
    ],
  ),
];

export default lessons;

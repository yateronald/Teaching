// C2 vocabulary, a workshop: literary words, through a novel found in a drawer.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-langue-des-ecrivains',
  memo: {
    title: b('Reading like a writer', 'Lire en écrivain'),
    body: b(
      'Literary words often have an everyday twin: **choir** and tomber, **une demeure** and une maison. The meaning is the same, the music is not.\n\n**Two words of time are easily confused.** **Jadis**: long ago. **Naguère** comes from il n’y a guère: a short time ago. Many people use it for long ago; careful writers do not.\n\n**Some words mislead.** **Ombrageux** does not describe a shady place, but someone who takes offence easily. **S’éprendre de** quelqu’un is to fall in love, and one is then **épris** or **éprise**.\n\n**Writers soften.** **S’éteindre**, said of a person, is to die peacefully.',
      'Le mot littéraire a souvent un jumeau courant : **choir** et tomber, **une demeure** et une maison. Le sens est le même, la musique change.\n\n**Deux mots du temps se confondent.** **Jadis** : il y a longtemps. **Naguère** vient de « il n’y a guère » : il y a peu de temps. Beaucoup l’emploient pour autrefois, les auteurs soigneux s’en gardent.\n\n**Certains mots trompent.** **Ombrageux** ne parle pas d’ombre fraîche : il se dit d’une personne qui se vexe pour un rien. **S’éprendre de** quelqu’un, c’est en tomber amoureux ; on en est alors **épris** ou **éprise**.\n\n**L’écrivain adoucit.** **S’éteindre**, pour une personne, c’est mourir doucement.',
    ),
    table: {
      head: [b('In a novel', 'Dans un roman'), b('Meaning', 'Sens')],
      rows: [
        ['une lueur', b('a faint light', 'une lumière faible')],
        ['languir', b('to pine, to waste away', 'perdre ses forces, s’ennuyer de quelqu’un')],
        ['le courroux', b('wrath', 'une grande colère')],
        ['l’effroi', b('dread', 'une peur qui glace')],
        ['taciturne', b('who speaks little', 'qui parle peu')],
        ['poindre', b('to appear, said of the day', 'commencer à paraître, en parlant du jour')],
        ['le trépas', b('death', 'la mort')],
      ],
    },
    examples: [
      { fr: 'Demain, dès l’**aube**, à l’heure où blanchit la campagne', note: b('The first line of a poem by Victor Hugo. L’aube is the first white light of day.', 'Le premier vers d’un poème de Victor Hugo. L’aube est la première lumière blanche du jour.') },
      { fr: 'Il **n’avait guère** d’amis.', note: b('Ne… guère: not many, not much.', 'Ne… guère : pas beaucoup.') },
      { fr: 'Elle resta **coite**.', note: b('Coi, coite: silent and still, often from surprise.', 'Coi, coite : silencieux et immobile, souvent de surprise.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 8, prompt: b('In Port-au-Prince, Vanessa finds an old novel in her great-aunt’s drawer. Every page has its light. Is it dawn or dusk?', 'À Port-au-Prince, Vanessa trouve un vieux roman dans le tiroir de sa grand-tante. Chaque page a sa lumière. Est-ce l’aube ou le crépuscule ?'), choices: [b('Dawn', 'L’aube'), b('Dusk', 'Le crépuscule')],
      items: [
        { fr: 'Le jour point derrière les collines.', a: 0, why: b('**Poindre**: to begin to appear. Le jour **point**.', '**Poindre** : commencer à paraître. Le jour **point**.') },
        { fr: 'Le soleil décline sur la baie.', a: 1, why: b('**Décliner**: here, to go down.', '**Décliner** : ici, descendre vers l’horizon.') },
        { fr: 'L’ombre gagne peu à peu la vallée.', a: 1 },
        { fr: 'La nuit s’enfuit, un coq s’égosille.', a: 0, why: b('**S’égosiller**: to sing or shout at the top of one’s voice.', '**S’égosiller** : chanter ou crier de toutes ses forces.') },
        { fr: 'Le soleil darde ses premiers rayons.', a: 0, why: b('**Darder ses rayons**: to throw them like arrows.', '**Darder ses rayons** : les lancer comme des flèches.') },
        { fr: 'Le ciel s’embrase au couchant.', a: 1, why: b('**Le couchant** is the west, where the sun sets. **S’embraser**: to catch fire.', '**Le couchant** est l’ouest, là où le soleil se couche. **S’embraser** : prendre feu.') },
        { fr: 'La rosée perle, la ville s’éveille.', a: 0 },
        { fr: 'Les derniers feux du jour dorent les voiles.', a: 1 },
        { fr: 'Une première lueur blanchit les toits.', a: 0 },
        { fr: 'Le jour se meurt, on allume les lampes.', a: 1, why: b('**Se mourir**: to be about to die, to fade. Found almost only in the present and the imperfect.', '**Se mourir** : être près de finir. Il ne s’emploie guère qu’au présent et à l’imparfait.') },
      ],
      learn: b('**L’aube** (from the Latin alba, white) is the first pale light. **L’aurore** follows, pink and golden, just before the sun.', '**L’aube** (du latin alba, blanche) est la première lumière pâle. **L’aurore** vient ensuite, rose et dorée, juste avant le soleil.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Vanessa notes the words she no longer hears. Match each one with its everyday meaning.', 'Vanessa relève les mots qu’on n’entend plus guère. Associez chacun à son sens courant.'),
      pairs: [
        ['jadis', 'il y a bien longtemps'],
        ['naguère', 'il y a peu de temps'],
        ['ombrageux', 'qui se vexe pour un rien'],
        ['choir', 'tomber'],
        ['une demeure', 'une maison'],
        ['le trépas', 'la mort'],
        ['un songe', 'un rêve'],
      ],
      learn: b('Cut the word and it explains itself: **naguère** = il n’y a guère (de temps). It is recent. **Jadis** is far away.', 'Découpez le mot, il s’explique tout seul : **naguère** = il n’y a guère (de temps). C’est récent. **Jadis**, c’est loin.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('The first page of the novel, half erased by damp. Choose the missing words.', 'La première page du roman, à moitié effacée par l’humidité. Choisissez les mots manquants.'),
      text: 'Solange s’éveillait toujours avant l’___, quand la baie n’était encore qu’une ligne sombre.\n\nCe matin-là, une ___ tremblait derrière les volets du voisin. Sylvestre ne dormait donc pas, lui non plus.\n\nOn le disait ___ : pour un mot de travers, il ne vous saluait plus d’un mois. Elle s’en était pourtant ___ dès le premier regard, et ne l’avait avoué à personne.\n\nDepuis qu’il parlait de partir, elle ___ : elle ne mangeait plus, elle n’ouvrait plus ses livres.\n\nLa grande maison, ___ pleine de rires, ne résonnait plus que de ses pas.',
      gaps: [
        { a: 'aube', o: ['aube', 'aubaine', 'auberge'], why: b('**L’aube**: daybreak. Une aubaine is a stroke of luck, une auberge an inn.', '**L’aube** : le point du jour. Une aubaine est une chance inattendue, une auberge un petit hôtel.') },
        { a: 'lueur', o: ['lueur', 'lieue', 'laideur'], why: b('**Une lueur**: a faint light, here a lamp. Une lieue is an old measure of distance.', '**Une lueur** : une lumière faible, ici une lampe. Une lieue est une ancienne mesure de distance.') },
        { a: 'ombrageux', o: ['ombrageux', 'ombragé', 'ombré'], why: b('He takes offence at a word: **ombrageux**. A garden is **ombragé**, a drawing is **ombré**.', 'Un mot le vexe : il est **ombrageux**. Un jardin est **ombragé**, un dessin est **ombré**.') },
        { a: 'éprise', o: ['éprise', 'apprise', 'comprise'], why: b('**S’éprendre de** quelqu’un: to fall in love. Elle s’**en** était éprise.', '**S’éprendre de** quelqu’un : en tomber amoureux. Elle s’**en** était éprise.') },
        { a: 'languissait', o: ['languissait', 'rugissait', 'jaillissait'], why: b('She no longer eats or reads: she **languit**, she is wasting away.', 'Elle ne mange plus, ne lit plus : elle **languit**, elle perd ses forces.') },
        { a: 'jadis', o: ['jadis', 'déjà', 'désormais'], why: b('The house is silent now: the laughter was **jadis**, long ago. Désormais means from now on.', 'La maison est silencieuse à présent : les rires, c’était **jadis**. Désormais veut dire à partir de maintenant.') },
      ],
      learn: b('**Ombrageux** was first said of a horse that is afraid of its own shadow, then of people who take offence at nothing.', '**Ombrageux** s’est d’abord dit d’un cheval qui a peur de son ombre, puis des personnes qui se vexent pour un rien.'),
    },
    {
      kind: 'odd', prompt: b('Three words belong to the same family of meaning. Which one is the intruder?', 'Trois mots ont un sens voisin. Lequel est l’intrus ?'),
      rounds: [
        { words: ['humer', 'contempler', 'scruter', 'entrevoir'], why: b('**Humer** is for the nose: to breathe in a smell. The others are for the eyes.', '**Humer**, c’est respirer une odeur. Les autres verbes parlent du regard.') },
        { words: ['vermeil', 'blême', 'livide', 'hâve'], why: b('**Vermeil**: bright red, like healthy lips. The others say that a face is far too pale.', '**Vermeil** : d’un rouge vif, comme des lèvres en bonne santé. Les autres disent qu’un visage est trop pâle.') },
        { words: ['volubile', 'taciturne', 'coi', 'mutique'], why: b('**Volubile**: who talks a lot and fast. The others do not speak.', '**Volubile** : qui parle beaucoup et vite. Les autres ne parlent pas, ou très peu.') },
        { words: ['la nue', 'l’onde', 'les flots', 'le ressac'], why: b('**La nue** is the clouds: tomber des nues. The others are water.', '**La nue**, ce sont les nuages : tomber des nues. Les autres désignent l’eau ou ses mouvements.') },
      ],
      learn: b('**Tomber des nues** is to be taken completely by surprise: literally, to fall from the clouds. The literary word survives in the idiom.', '**Tomber des nues**, c’est être très surpris, comme si l’on tombait des nuages. Le mot littéraire survit dans l’expression.'),
    },
    {
      kind: 'categorize', prompt: b('What does the character feel? Sort the words of the novel.', 'Que ressent le personnage ? Classez les mots du roman.'),
      buckets: [b('Love', 'L’amour'), b('Sorrow', 'La tristesse'), b('Anger', 'La colère'), b('Fear', 'La peur')],
      items: [
        { text: 's’éprendre', bucket: 0 }, { text: 'chérir', bucket: 0 }, { text: 'une idylle', bucket: 0 },
        { text: 'l’affliction', bucket: 1 }, { text: 'éploré', bucket: 1 }, { text: 'se lamenter', bucket: 1 },
        { text: 'le courroux', bucket: 2 }, { text: 'fulminer', bucket: 2 }, { text: 'irascible', bucket: 2 },
        { text: 'l’épouvante', bucket: 3 }, { text: 'redouter', bucket: 3 }, { text: 'pusillanime', bucket: 3 },
      ],
      explain: b('**Éploré**: in tears. **Fulminer**: to rage, like thunder. **Irascible**: quick to get angry. **Pusillanime**: who lacks courage. **Une idylle**: a tender love story.', '**Éploré** : en larmes. **Fulminer** : éclater de colère, comme la foudre. **Irascible** : qui s’emporte facilement. **Pusillanime** : qui manque de courage. **Une idylle** : une tendre histoire d’amour.'),
      learn: b('Fear has its degrees: **la crainte** waits for the danger, **l’effroi** freezes you, **l’épouvante** makes you run.', 'La peur a ses degrés : **la crainte** attend le danger, **l’effroi** glace, **l’épouvante** fait fuir.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Between two pages, a letter from Sylvestre. Put each word in its place. Two are not needed.', 'Entre deux pages, une lettre de Sylvestre. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Ma chère Solange,\n\nL’exil n’est pas un voyage : c’est une ___ sans fin. Ici, les rues sont ___ et la pluie ne cesse pas.\n\nLa nuit, je ferme les yeux et j’entends le ___ des palmiers de votre cour.\n\nVotre dernier billet exhalait une ___ que j’ai reconnue aussitôt : celle du vétiver.\n\nNe voyez dans mon silence nul ___ : ma colère est morte depuis longtemps.\n\nDe notre ___ sur le quai, vos bras autour de mon cou, je garde un souvenir qui me tient debout.\n\nSylvestre',
      bank: ['azur', 'logis'],
      gaps: [
        { a: 'errance', why: b('**L’errance**: wandering without an aim. From the verb **errer**.', '**L’errance** : marcher sans but ni maison. Du verbe **errer**.') },
        { a: 'mornes', why: b('**Morne**: dull and sad, said of a place, a day or a look.', '**Morne** : triste et sans éclat, en parlant d’un lieu, d’un jour ou d’un regard.') },
        { a: 'bruissement', why: b('**Le bruissement**: the soft, continuous sound of leaves or silk.', '**Le bruissement** : le bruit doux et continu des feuilles ou de la soie.') },
        { a: 'fragrance', why: b('**Une fragrance**: a pleasant scent. **Exhaler** is to give off a smell.', '**Une fragrance** : une odeur agréable. **Exhaler**, c’est répandre une odeur.') },
        { a: 'courroux', why: b('**Le courroux**: great anger. The rest of the sentence explains it.', '**Le courroux** : une grande colère. La suite de la phrase le confirme.') },
        { a: 'étreinte', why: b('**Une étreinte**: a long, tight embrace.', '**Une étreinte** : le geste de serrer longuement quelqu’un dans ses bras.') },
      ],
      learn: b('Same spelling, two worlds: the adjective **morne** means gloomy, but in Haiti and elsewhere in the Caribbean **un morne** is a hill.', 'Même orthographe, deux mondes : l’adjectif **morne** veut dire triste, mais en Haïti et ailleurs aux Antilles **un morne** est une colline.'),
    },
    {
      kind: 'rewrite', prompt: b('Some lines are missing. Write them in the style of the novel: the first letters are given.', 'Il manque des lignes. Écrivez-les dans le style du roman : les premières lettres sont données.'),
      rounds: [
        { from: 'Sa sœur **est tombée amoureuse d’**un marin. (ép…)', start: 'Sa sœur s’est', answers: ['éprise d’un marin'], why: b('**S’éprendre de**: elle s’est épris**e** **d’**un marin.', '**S’éprendre de** : elle s’est épris**e** **d’**un marin.') },
        { from: 'Il **n’a pas beaucoup d’**amis. (gu…)', start: 'Il n’a', answers: ['guère d’amis'], why: b('**Ne… guère de** + a noun without an article.', '**Ne… guère de** + un nom sans article.') },
        { from: 'Le jour **commence à paraître**. (po…)', start: 'Le jour', answers: ['point'], why: b('**Poindre**, le jour **point**: hence le point du jour, daybreak.', '**Poindre**, le jour **point** : de là vient l’expression le point du jour.') },
        { from: 'Surprise, Solange est restée **muette et immobile**. (co…)', start: 'Surprise, Solange est restée', answers: ['coite'], why: b('**Coi**, feminine **coite**: used mostly with rester, demeurer, se tenir.', '**Coi**, au féminin **coite** : s’emploie surtout avec rester, demeurer, se tenir.') },
      ],
      learn: b('**Ne… guère** is not much. **Ne… point** is the literary twin of ne… pas: il ne dort **guère**, il ne dort **point**.', '**Ne… guère** veut dire pas beaucoup. **Ne… point** est le jumeau littéraire de ne… pas : il ne dort **guère**, il ne dort **point**.'),
    },
    {
      kind: 'talk', who: 'Frantz Sévère, éditeur', prompt: b('Vanessa takes the novel to a publisher. Speak for her.', 'Vanessa apporte le roman à un éditeur. Parlez à sa place.'),
      scene: b('Frantz Sévère speaks like a book. Show that you have understood each word.', 'Frantz Sévère parle comme un livre. Montrez que vous comprenez chaque mot.'),
      turns: [
        { them: 'Votre grand-tante avait une bien belle plume.' },
        { say: ['C’est vrai, elle écrivait à merveille.', 'C’est vrai, elle adorait les oiseaux.', 'C’est vrai, elle portait de grands chapeaux.'], why: b('**Avoir une belle plume**: to write well. La plume stands for the writer’s style.', '**Avoir une belle plume** : bien écrire. La plume désigne ici le style.') },
        { them: 'Son Sylvestre est bien ombrageux, n’est-ce pas ?' },
        { say: ['Un rien le blesse, en effet.', 'Un rien l’amuse, en effet.', 'Il fuit le soleil, en effet.'], why: b('**Ombrageux**: easily offended. The sun plays no part in it.', '**Ombrageux** : qui se vexe facilement. Le soleil n’y est pour rien.') },
        { them: 'Page 12, elle écrit : « Naguère, il m’avait souri. » C’est un souvenir d’enfance ?' },
        { say: ['Non, il est tout récent : naguère, c’est il y a peu.', 'Non, c’est un projet : naguère, c’est bientôt.', 'Non, c’est un rêve : naguère, c’est jamais.'], why: b('**Naguère** = il n’y a guère de temps. She wrote it in its exact sense.', '**Naguère** = il n’y a guère de temps. Elle emploie le mot dans son sens exact.') },
        { them: 'Et cette fin ! « Elle s’éteignit à l’aube. »' },
        { say: ['J’ai pleuré aussi. Quelle mort paisible !', 'J’ai souri aussi. Elle oublie toujours sa lampe.', 'J’ai soupiré aussi. Elle se couche trop tard.'], why: b('**S’éteindre**, said of a person: to die peacefully.', '**S’éteindre**, en parlant d’une personne : mourir doucement.') },
        { them: 'Je le publie, et je garde son titre : « La Demeure ».' },
        { say: ['Tant mieux : « La Maison » aurait moins de charme.', 'Tant mieux : « Le Retard » aurait moins de charme.', 'Tant mieux : « Le Départ » aurait moins de charme.'], why: b('**Une demeure** is a house, often a fine old one.', '**Une demeure** est une maison, souvent belle et ancienne.') },
      ],
      learn: b('To speak of death, writers have gentle words: **s’éteindre**, **rendre l’âme**, **rendre le dernier soupir**. An official form says **décéder**.', 'Pour dire la mort, l’écrivain a des mots doux : **s’éteindre**, **rendre l’âme**, **rendre le dernier soupir**. L’administration dit **décéder**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'same', level: 'C2', fr: 'À soixante ans, il **s’éprit d’**une cantatrice.', options: ['tomba amoureux d’', 'se moqua d’', 'se souvint d’', 'fit le portrait d’'], point: b('Literary verbs', 'Les verbes littéraires'), why: b('**S’éprendre de**: to fall in love with. Il s’éprit is the passé simple.', '**S’éprendre de** : tomber amoureux de. Il s’éprit est un passé simple.') },
      { task: 'gap', level: 'C2', fr: 'À ces mots, une ___ d’espoir passa dans ses yeux.', options: ['lueur', 'rumeur', 'saveur', 'torpeur'], point: b('Words that look alike', 'Les mots qui se ressemblent'), why: b('In the eyes, hope is a faint light: **une lueur d’espoir**.', 'Dans les yeux, l’espoir est une faible lumière : **une lueur d’espoir**.') },
      { task: 'same', level: 'C2', fr: 'D’un naturel **ombrageux**, le comte quitta la table dès la première plaisanterie.', options: ['susceptible', 'généreux', 'distrait', 'joyeux'], point: b('Describing a character', 'Décrire un caractère'), why: b('He leaves at the first joke: he takes offence, he is **ombrageux**, susceptible.', 'Il part à la première plaisanterie : il se vexe, il est **ombrageux**.') },
      { task: 'gap', level: 'C2', fr: 'Ayant perdu son chemin, le voyageur ___ toute la nuit dans la forêt.', options: ['erra', 'huma', 'ourdit', 'chérit'], point: b('Literary verbs', 'Les verbes littéraires'), why: b('**Errer**: to wander. Humer is to smell, ourdir to plot, chérir to love tenderly.', '**Errer** : marcher sans but. Humer, c’est sentir, ourdir, c’est préparer un complot, chérir, c’est aimer tendrement.') },
      { task: 'error', level: 'C2', fr: '[[Au coucher du soleil,]] [[l’aube descendit]] [[sur la baie,]] [[puis la nuit tomba]].', answer: 1, fix: 'le crépuscule descendit', point: b('Words of light', 'Les mots de la lumière'), why: b('**L’aube** is the beginning of the day. Between sunset and night comes **le crépuscule**.', '**L’aube** est le début du jour. Entre le coucher du soleil et la nuit, c’est **le crépuscule** qui descend.') },
      { task: 'same', level: 'C2', fr: 'Il **ne souffla mot** de sa découverte.', options: ['ne dit rien', 'se vanta', 'ne tira aucun profit', 'rit beaucoup'], point: b('Literary phrases', 'Les tournures littéraires'), why: b('**Ne souffler mot de** quelque chose: to keep quiet about it. Note that pas is not needed.', '**Ne souffler mot de** quelque chose : n’en rien dire. Remarquez l’absence de pas.') },
    ],
  },
};

export default drill;

// B2 vocabulary, a workshop: three registers, and the moment when each one is right.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'familier-courant-soutenu',
  memo: {
    title: b('One idea, three outfits', 'Une idée, trois tenues'),
    body: b(
      '**Familier**: with friends and family. Short words, and the « ne » often disappears.\n\n**Courant**: with everybody, in speech and in writing. When in doubt, choose this one.\n\n**Soutenu**: official letters, speeches, literature.\n\nThe golden rule: **one text, one register**. A single familiar word in a formal letter is the only one people will remember.\n\nBe careful: the three words are not always perfect twins. **Un ouvrage** is a book of some importance, and **prendre congé** means to say goodbye before you leave.',
      '**Familier** : avec les amis et la famille. Des mots courts, et un « ne » qui disparaît souvent.\n\n**Courant** : avec tout le monde, à l’oral comme à l’écrit. Dans le doute, choisissez celui-ci.\n\n**Soutenu** : les lettres officielles, les discours, la littérature.\n\nLa règle d’or : **un texte, un registre**. Un seul mot familier dans une lettre officielle, et on ne retient que lui.\n\nAttention : les trois mots ne sont pas toujours de parfaits jumeaux. **Un ouvrage** est un livre d’une certaine importance, et **prendre congé**, c’est saluer avant de partir.',
    ),
    table: {
      head: [b('Familiar', 'Familier'), b('Neutral', 'Courant'), b('Formal', 'Soutenu')],
      rows: [
        ['un bouquin', 'un livre', 'un ouvrage'],
        ['bosser', 'travailler', 'œuvrer'],
        ['se casser', 'partir', 'prendre congé, se retirer'],
        ['bouffer', 'manger', 'se restaurer'],
        ['J’sais pas.', 'Je ne sais pas.', 'Je l’ignore.'],
      ],
    },
    examples: [
      { fr: 'Bon, **je me casse**, j’ai un train !', note: b('Between friends only.', 'Entre amis seulement.') },
      { fr: 'Je dois **partir**, j’ai un train.', note: b('Fine with anybody.', 'Convient avec tout le monde.') },
      { fr: 'Permettez-moi de **prendre congé**.', note: b('At a very formal dinner, for instance.', 'Dans un dîner très officiel, par exemple.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Oscar lives in Nice and writes as he speaks. Find the neutral word for each of his familiar ones.', 'Oscar habite à Nice et il écrit comme il parle. Trouvez le mot courant qui correspond à chacun de ses mots familiers.'),
      pairs: [
        ['la bagnole', 'la voiture'],
        ['les fringues', 'les vêtements'],
        ['un pote', 'un ami'],
        ['la flotte', 'l’eau'],
        ['un gamin', 'un enfant'],
        ['le boulot', 'le travail'],
        ['une baraque', 'une maison'],
      ],
      learn: b('Familiar words travel badly: in Québec, **un char** is a car. In France, un char is above all a tank, and a car is **une bagnole** or une caisse.', 'Les mots familiers voyagent mal : au Québec, **un char** est une voiture. En France, un char est surtout un véhicule de guerre, et la voiture devient **une bagnole**.'),
    },
    {
      kind: 'categorize', prompt: b('Four ideas, three registers. Put each expression in its group.', 'Quatre idées, trois registres. Mettez chaque expression dans son groupe.'),
      buckets: [b('familiar', 'familier'), b('neutral', 'courant'), b('formal', 'soutenu')],
      items: [
        { text: 'se grouiller', bucket: 0 },
        { text: 'se dépêcher', bucket: 1 },
        { text: 'se hâter', bucket: 2 },
        { text: 'être crevé', bucket: 0 },
        { text: 'être fatigué', bucket: 1 },
        { text: 'être las', bucket: 2 },
        { text: 'piquer un vélo', bucket: 0 },
        { text: 'voler un vélo', bucket: 1 },
        { text: 'dérober un vélo', bucket: 2 },
        { text: 'avoir la trouille', bucket: 0 },
        { text: 'avoir peur', bucket: 1 },
        { text: 'être saisi d’effroi', bucket: 2 },
      ],
      explain: b('To hurry: se grouiller, se dépêcher, se hâter. To be tired: crevé, fatigué, las. To steal: piquer, voler, dérober. To be afraid: la trouille, la peur, l’effroi, which is also the strongest of the three.', 'Faire vite : se grouiller, se dépêcher, se hâter. Le besoin de repos : crevé, fatigué, las. Prendre le bien d’autrui : piquer, voler, dérober. La crainte : la trouille, la peur, l’effroi, qui est aussi le plus fort des trois.'),
      learn: b('**Las**, feminine **lasse**, says more than tired: je suis las **d’**attendre means that I have lost patience.', '**Las**, au féminin **lasse**, dit plus que fatigué : je suis las **d’**attendre, c’est-à-dire que je n’ai plus de patience.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Read quickly: is the register the same from start to end, or mixed?', 'Lisez vite : le registre est-il le même du début à la fin, ou bien mélangé ?'),
      choices: [b('the same', 'le même'), b('mixed', 'mélangé')],
      items: [
        { fr: 'T’as pas vu mes clés ?', a: 0, why: b('Familiar all along: t’as, and no ne.', 'Familier du début à la fin : t’as, et pas de ne.') },
        { fr: 'Je vous prie d’agréer, mon pote, mes salutations distinguées.', a: 1, why: b('**Mon pote** has no place in the most formal phrase of a letter.', '**Mon pote** n’a rien à faire dans la formule la plus officielle d’une lettre.') },
        { fr: 'Veuillez patienter, le dirlo arrive.', a: 1, why: b('**Le dirlo** is what pupils call le directeur.', '**Le dirlo**, c’est le directeur, dans la bouche des élèves.') },
        { fr: 'Nous vous remercions de votre patience.', a: 0 },
        { fr: 'Auriez-vous l’obligeance de la fermer ?', a: 1, why: b('**La fermer** (to shut up) is familiar and rude. Auriez-vous l’obligeance de is very formal.', '**La fermer**, c’est se taire, en familier et sans politesse. Auriez-vous l’obligeance de est très soutenu.') },
        { fr: 'Grouille-toi, on va louper le tram !', a: 0, why: b('**Se grouiller** (to hurry) and **louper** (to miss) are both familiar.', '**Se grouiller** (se dépêcher) et **louper** (rater) sont tous deux familiers.') },
        { fr: 'Cet ouvrage est vachement instructif.', a: 1, why: b('**Ouvrage** is formal, **vachement** is familiar.', '**Ouvrage** est soutenu, **vachement** est familier.') },
        { fr: 'J’ai l’honneur de solliciter votre bienveillance.', a: 0 },
        { fr: 'Il est regrettable que vous vous soyez planté.', a: 1, why: b('**Se planter** is a familiar way to say se tromper.', '**Se planter** est une façon familière de dire se tromper.') },
        { fr: 'On s’est bien marrés hier soir, c’était génial.', a: 0 },
        { fr: 'Je vous saurais gré de me filer votre adresse.', a: 1, why: b('**Filer** for donner is familiar.', '**Filer**, au sens de donner, est familier.') },
      ],
      learn: b('In a formal letter, **ça** becomes **cela**, **on** becomes **nous**, and « ne » stays in its place: « Nous **ne** savons pas si **cela** est possible. »', 'Dans une lettre officielle, **ça** devient **cela**, **on** devient **nous**, et le « ne » reste à sa place : « Nous **ne** savons pas si **cela** est possible. »'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Oscar’s aunt Odile is closing her bookshop after forty years. Complete her speech: it is formal from start to end, and two of the words are too familiar for it.', 'Odile, la tante d’Oscar, ferme sa librairie après quarante ans. Complétez son discours : il est soutenu du début à la fin, et deux des mots proposés sont trop familiers.'),
      text: 'Chers amis,\n\nC’est avec émotion que je vous ___ ce soir dans cette ___ du XVIIIe siècle, où ma librairie a ouvert ses portes il y a quarante ans.\n\nJ’ai vendu ici des milliers d’___, et je n’ai ___ pris de vacances. Le moment est venu de me ___.\n\nAvant de prendre ___, je tiens à vous ___ ma profonde gratitude.',
      bank: ['baraque', 'bouquins'],
      gaps: [
        { a: 'accueille', why: b('**Accueillir** quelqu’un: to welcome. The verb is in the present here.', '**Accueillir** quelqu’un : le recevoir chez soi. Ici, il faut un verbe au présent.') },
        { a: 'demeure', why: b('**Une demeure** is a fine house. Une baraque can be a house too, but the word is familiar.', '**Une demeure** est une belle maison. Baraque a un sens proche, mais il est familier.') },
        { a: 'ouvrages', why: b('Formal, and it starts with a vowel: des milliers **d’**ouvrages. Bouquins is familiar.', 'Le mot est soutenu et commence par une voyelle : des milliers **d’**ouvrages. Bouquins est familier.') },
        { a: 'guère', why: b('**Ne… guère**: hardly any.', '**Ne… guère** : presque pas.') },
        { a: 'retirer', why: b('**Se retirer**: to leave a place, or to stop working.', '**Se retirer** : quitter un lieu, ou cesser son activité.') },
        { a: 'congé', why: b('**Prendre congé**: to say goodbye before leaving.', '**Prendre congé** : saluer avant de partir.') },
        { a: 'exprimer', why: b('**Exprimer sa gratitude**: a formal way to say thank you.', '**Exprimer sa gratitude** : une façon soutenue de dire merci.') },
      ],
      learn: b('**Prendre congé**: to say goodbye before leaving. **Prendre un congé**: to take a day off. One small word, two situations.', '**Prendre congé**, c’est saluer avant de partir. **Prendre un congé**, c’est ne pas travailler. Un petit mot change tout.'),
    },
    {
      kind: 'rank', prompt: b('Seven o’clock: one customer will not leave the shop. Go from the most familiar request to the most formal.', 'Dix-neuf heures : un dernier client ne veut pas quitter la librairie. Allez de la demande la plus familière à la plus soutenue.'),
      ends: [b('The most familiar', 'La plus familière'), b('The most formal', 'La plus soutenue')],
      items: [
        { fr: 'Bon, tu te casses ?', tr: 'So, are you clearing off?' },
        { fr: 'Tu peux partir, maintenant ?', tr: 'Can you leave now?' },
        { fr: 'Pourriez-vous sortir, s’il vous plaît ?', tr: 'Could you go out, please?' },
        { fr: 'Auriez-vous l’obligeance de vous diriger vers la sortie ?', tr: 'Would you be so kind as to make your way to the exit?' },
      ],
      why: b('Three things rise together: the verb (se casser, partir, sortir), the pronoun (tu, then vous) and the verb form (present, then conditional).', 'Trois choses changent ensemble : le verbe (se casser, partir, sortir), le pronom (tu, puis vous) et la forme du verbe (le présent, puis le conditionnel).'),
      learn: b('Too much politeness can hide anger: « **Auriez-vous l’obligeance de** baisser la musique ? » often sounds like a reproach.', 'Trop de politesse cache parfois de la colère : « **Auriez-vous l’obligeance de** baisser la musique ? » sonne souvent comme un reproche.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Oscar wants to give the unsold books to the library. His letter starts well, then his habits come back. Replace the seven words that are too familiar.', 'Oscar veut donner les livres invendus à la bibliothèque. Sa lettre commence bien, puis ses habitudes reviennent. Remplacez les sept expressions trop familières.'),
      text: 'Objet : don à la bibliothèque\n\nMadame la Directrice,\n\nMa tante, Mme Odile Hautecœur, tient une librairie dans le Vieux-Nice. Elle y [[bosse]] depuis quarante ans et fermera en juin.\n\nElle souhaite vous offrir trois cents [[bouquins]], tous [[vachement bien]] conservés. La seule difficulté est le transport : notre [[bagnole]] est trop petite et nous manquons de [[fric]] pour louer une camionnette.\n\nPourriez-vous nous [[filer un coup de main]] ? Si cette proposition vous [[botte]], vous pouvez m’appeler à toute heure.\n\nJe vous prie d’agréer, Madame la Directrice, mes salutations respectueuses.\n\nOscar Hautecœur',
      errors: [
        { o: ['travaille', 'trime', 'fonctionne'], why: b('Neutral: **travailler**. Trimer is familiar too, and a machine fonctionne.', 'En courant : **travailler**. Trimer est familier aussi, et ce sont les machines qui fonctionnent.') },
        { o: ['livres', 'pavés', 'libraires'], why: b('Neutral: **des livres**. Un pavé is a familiar word for a very thick book.', 'En courant : **des livres**. Un pavé est un très gros livre, en langue familière.') },
        { o: ['parfaitement', 'super bien', 'drôlement bien'], why: b('**Parfaitement** suits a letter. Super and drôlement belong to conversation.', '**Parfaitement** convient dans une lettre. Super et drôlement appartiennent à la conversation.') },
        { o: ['voiture', 'caisse', 'wagon'], why: b('Neutral: **la voiture**. La caisse is just as familiar as la bagnole.', 'En courant : **la voiture**. La caisse est aussi familier que la bagnole.') },
        { o: ['moyens', 'thunes', 'monnaie'], why: b('**Manquer de moyens**: not to have enough money. Thunes is familiar, la monnaie is small change.', '**Manquer de moyens** : ne pas avoir assez d’argent. Thunes est familier, la monnaie désigne les pièces.') },
        { o: ['prêter main-forte', 'prêter une main', 'filer une main'], why: b('**Prêter main-forte** à quelqu’un: to help. A set phrase, without an article.', '**Prêter main-forte** à quelqu’un : l’aider. L’expression est figée, sans article.') },
        { o: ['convient', 'branche', 'consent'], why: b('**Cela me convient**: it suits me. Ça me botte, ça me branche: familiar.', '**Cela me convient** : je suis d’accord. Ça me botte et ça me branche sont familiers.') },
      ],
      learn: b('A dictionary gives the register: **fam.** for familiar, **sout.** or **litt.** for formal. No label at all: as a rule, the word is safe everywhere.', 'Le dictionnaire donne le registre : **fam.** pour familier, **sout.** ou **litt.** pour soutenu. Pas d’indication ? En général, le mot convient partout.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it in neutral French, so that anybody could hear it.', 'Dites-le en français courant, pour que tout le monde puisse l’entendre.'),
      rounds: [
        { from: 'Ma tante **a la trouille** des souris.', start: 'Ma tante a', answers: ['peur des souris'], why: b('**Avoir peur de**, without an article: peur des = de + les souris.', '**Avoir peur de** : le mot peur n’a plus d’article.') },
        { from: 'Je **me suis gouré** d’étage.', start: 'Je me suis', answers: ['trompé d’étage', 'trompée d’étage'], why: b('**Se tromper de** + noun, without an article: d’étage, de porte, de numéro.', '**Se tromper de** + nom sans article : d’étage, de porte, de numéro.') },
        { from: 'On **a loupé** le dernier tram.', start: 'On a', answers: ['manqué le dernier tram', 'raté le dernier tram', 'manqué le dernier tramway', 'raté le dernier tramway'], why: b('**Manquer** or **rater** un tram, un train, un avion.', '**Manquer** ou **rater** un tram, un train, un avion.') },
        { from: 'Je n’ai rien **pigé** à son discours.', start: 'Je n’ai rien', answers: ['compris à son discours', 'compris de son discours', 'saisi de son discours'], why: b('**Comprendre**: j’ai compris, je n’ai rien compris.', '**Comprendre** : j’ai compris, je n’ai rien compris.') },
      ],
      learn: b('Verlan turns syllables around: **meuf** (femme), **zarbi** (bizarre), **ouf** (fou). Good to understand, but keep them for close friends.', 'Le verlan inverse les syllabes : **meuf** (femme), **zarbi** (bizarre), **ouf** (fou). À comprendre toujours, à employer entre amis.'),
    },
    {
      kind: 'talk', who: 'Mme Costa', prompt: b('The director of the library calls Oscar. Choose the reply that keeps the right register.', 'La directrice de la bibliothèque appelle Oscar. Choisissez la réponse qui garde le bon registre.'),
      scene: b('Neutral French will do: polite, clear and natural.', 'Le français courant suffit : poli, clair et naturel.'),
      turns: [
        { them: 'Bonjour Monsieur, Catherine Costa, de la bibliothèque. J’ai bien reçu votre lettre.' },
        { say: ['Bonjour Madame, merci d’avoir répondu aussi vite.', 'Salut Madame, merci d’avoir répondu aussi vite.', 'Bonjour Madame, c’est sympa d’avoir répondu aussi vite.'], why: b('**Salut** is for people you say tu to. **Sympa**, short for sympathique, is familiar.', '**Salut** se dit aux gens que l’on tutoie. **Sympa**, l’abrégé de sympathique, est familier.') },
        { them: 'Trois cents livres, c’est généreux ! De quoi s’agit-il ?' },
        { say: ['Surtout de romans, et de quelques livres pour enfants.', 'Surtout de romans, et de quelques trucs pour gamins.', 'Surtout de polars, et de quelques machins pour enfants.'], why: b('**Un truc**, **un machin**, un gamin, un polar (a crime novel): all familiar.', '**Un truc**, **un machin**, un gamin, un polar (un roman policier) : tout cela est familier.') },
        { them: 'Très bien. Quand pourrions-nous passer les chercher ?' },
        { say: ['Jeudi matin serait parfait pour nous.', 'Jeudi matin, ça roule pour nous.', 'Jeudi matin, nickel pour nous.'], why: b('**Ça roule** and **nickel** mean that all is well, but only between friends.', '**Ça roule** et **nickel** veulent dire que tout va bien, mais entre amis.') },
        { them: 'Votre tante ne sera pas trop triste ?' },
        { say: ['Elle aura de la peine, mais elle est heureuse de ce don.', 'Elle va chialer, mais elle est heureuse de ce don.', 'Elle va avoir les boules, mais elle est heureuse de ce don.'], why: b('**Avoir de la peine** is neutral. **Chialer** (to cry) and **avoir les boules** (to be gutted) are familiar.', '**Avoir de la peine** est courant. **Chialer**, c’est pleurer, et **avoir les boules**, être très contrarié : deux expressions familières.') },
        { them: 'Entre nous, ça tombe bien : je n’ai plus un rond pour acheter des livres !' },
        { say: ['Alors, tout le monde est content. À jeudi, Madame !', 'T’inquiète, on est tous fauchés. À jeudi, Madame !', 'Moi non plus, je suis à sec. Allez, à jeudi, Catherine !'], why: b('She relaxes (**plus un rond**: no money left), but she still says vous. Stay neutral.', 'Elle se détend (**plus un rond** : plus d’argent), mais elle vous vouvoie toujours. Restez dans le courant.') },
      ],
      learn: b('If the other person lets a familiar word slip, you need not follow. Wait for « **On peut se tutoyer ?** » before you say tu.', 'Votre interlocuteur laisse échapper un mot familier ? Rien ne vous oblige à le suivre. Attendez « **On peut se tutoyer ?** » pour passer au tu.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'same', level: 'B2', fr: 'Mon cousin **s’est fait virer** la semaine dernière.', options: ['a été renvoyé', 'a démissionné', 'a été promu', 'a déménagé'], point: b('Familiar words', 'Les mots familiers'), why: b('**Virer** quelqu’un: a familiar way to say renvoyer, licencier.', '**Virer** quelqu’un : le renvoyer, le licencier, en langue familière.') },
      { task: 'same', level: 'B2', fr: 'Leur grand-père **s’est éteint** à Nice, à l’âge de 96 ans.', options: ['est mort', 's’est installé', 's’est marié', 'est né'], point: b('Formal words', 'Les mots soutenus'), why: b('**S’éteindre**, as a flame does: a gentle and formal way to say mourir.', '**S’éteindre**, comme une flamme : une façon douce et soutenue de dire mourir.') },
      { task: 'situation', level: 'B2', fr: 'Vous serez en retard à un entretien d’embauche. Vous écrivez :', options: ['Je vous prie d’excuser mon retard : je serai là dans dix minutes.', 'Désolé, je suis à la bourre : je serai là dans dix minutes.', 'Je vous prie d’excuser mon retard : je me grouille, promis !', 'Mille excuses, le tram m’a planté : j’arrive tout de suite.'], point: b('The right register for a situation', 'Le registre adapté à la situation'), why: b('**Être à la bourre**, **se grouiller**, **planter** quelqu’un: familiar words that a recruiter should not read.', '**Être à la bourre**, **se grouiller**, **planter** quelqu’un : trois expressions familières, à éviter avec un recruteur.') },
      { task: 'error', level: 'B2', fr: '[[Nous vous prions]] [[de bien vouloir]] [[vous magner]] [[afin de libérer la salle]].', answer: 2, fix: 'vous dépêcher', point: b('Mixed registers', 'Le mélange des registres'), why: b('The sentence is formal, but **se magner** is very familiar: **vous dépêcher**, or vous hâter.', 'La phrase est soutenue, mais **se magner** est très familier : **vous dépêcher**, ou vous hâter.') },
      { task: 'situation', level: 'B2', fr: 'Vous travaillez dans la police. Dans votre rapport officiel, vous écrivez :', options: ['À notre arrivée, le suspect a pris la fuite.', 'À notre arrivée, le suspect a pris la tangente.', 'À notre arrivée, le suspect s’est fait la malle.', 'À notre arrivée, le suspect s’est barré.'], point: b('The right register for a situation', 'Le registre adapté à la situation'), why: b('An official report needs neutral words: **prendre la fuite**. Prendre la tangente, se faire la malle and se barrer say the same thing, but they are familiar.', 'Un rapport officiel demande des mots courants : **prendre la fuite**. Prendre la tangente, se faire la malle et se barrer ont le même sens, mais ils sont familiers.') },
      { task: 'same', level: 'B2', fr: 'La conférence était **barbante**.', options: ['ennuyeuse', 'passionnante', 'gratuite', 'bruyante'], point: b('Familiar words', 'Les mots familiers'), why: b('**Barbant**, familiar: ennuyeux. Ça me barbe: it bores me.', '**Barbant**, en familier : ennuyeux. On dit aussi : ça me barbe.') },
    ],
  },
};

export default drill;

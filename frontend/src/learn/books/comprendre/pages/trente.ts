// 14. Thirty days: the programme, the evening before, the morning itself, and the scarf that comes home.
import type { ComicData, LookData, TagData } from '../types';
import type { MonthData } from '../views/month';
import { board, chapter, ex, exam, f, f2, m, mute, plate, point, view } from './make';

export const TRENTE = chapter('trente',
  plate('Trente lanternes. Une par jour, pas plus.', 'Thirty lanterns. One a day, no more.'),
  board('Le mois d’avant', 'Half an hour a day is enough, mock tests aside. What matters is to come back the next day.',
    ['The thirty days', 'jours'], ['The evening before', 'veille'], ['In the bag', 'x-sac'], ['The morning, in four pictures', 'matin'], ['Where I am, where I am going', 'bilan'], ['To take away', 'emporter']),

  view('jours', 'mois', {
    title: 'S’échauffer', days: 'Jours 1 à 10.', lead: 'Short documents. Light a lantern when the day is done.', from: 0,
    rows: [
      { fr: 'Dix questions, pour voir', t: 'Five to hear, five to read. No clock.', to: ['epreuves-q-oreille', 'epreuves-q-oeil'] },
      { fr: 'Des images', t: 'Look first, listen afterwards.', to: ['images-regarder', 'images-q-vues-a'] },
      { fr: 'Des répliques', t: 'One line, four replies.', to: ['images-x-reponses', 'images-q-mots-a'] },
      { fr: 'Des annonces', t: 'A time, a platform, a price.', to: ['messages-jeu-chiffres', 'messages-q-annonces'] },
      { fr: 'Des panneaux', t: 'Signs and notes, in ten seconds.', to: ['vite-pancartes', 'vite-q-signes'] },
      { fr: 'Des petites annonces', t: 'Who wants what, and until when?', to: ['vite-x-a-qui', 'vite-q-annonces'] },
      { fr: 'Repos, avec la radio', t: 'Ten minutes in French, while you cook.', rest: true },
      { fr: 'Des conversations', t: 'What do they decide in the end?', to: ['dialogues-courbe', 'dialogues-q-voix'] },
      { fr: 'Des courriels', t: 'The real request often comes last.', to: ['courrier-x-casiers', 'courrier-q-boite'] },
      { fr: 'Des lettres', t: 'Polite words, firm ideas.', to: ['courrier-chaleur', 'courrier-q-lettres'] },
    ],
  } satisfies MonthData),
  view('jours-b', 'mois', {
    title: 'Tenir la distance', days: 'Jours 11 à 20.', lead: 'The traps, a first mock test, then the news.', from: 10,
    rows: [
      { fr: 'Les quatre premiers pièges', t: 'Learn to call them by their names.', to: ['pieges-mots', 'pieges-taille'] },
      { fr: 'Mes erreurs, et rien d’autre', t: 'Do again only the questions you missed.', to: ['pieges-miens'] },
      { fr: 'Des désaccords', t: 'Two voices: who thinks what?', to: ['dialogues-q-desaccord', 'dialogues-q-fort'] },
      { fr: 'Repos : une promenade', t: 'Tomorrow, you will need fresh ears.', rest: true },
      { fr: 'Le test blanc : écouter', t: '35 minutes, door closed, in one go.', to: ['blanc-ecouter-q-blanc'] },
      { fr: 'Sa correction', t: 'It teaches more than the test itself.', to: ['blanc-ecouter-resultat', 'blanc-ecouter-suite'] },
      { fr: 'Les informations', t: 'What is sure, what is only possible.', to: ['radio-paroles', 'radio-q-infos'] },
      { fr: 'Les articles', t: 'The idea, then the figures.', to: ['articles-une', 'articles-q-actualite'] },
      { fr: 'Les entretiens', t: 'The four answers say what to listen for.', to: ['radio-liens', 'radio-q-rencontres'] },
      { fr: 'Les reportages', t: 'Several voices: who says what?', to: ['articles-voix', 'articles-q-reportages'] },
    ],
  } satisfies MonthData),
  view('jours-c', 'mois', {
    title: 'Viser juste', days: 'Jours 21 à 30.', lead: 'The long documents, the second mock test, then rest.', from: 20,
    rows: [
      { fr: 'Repos : un film en français', t: 'With subtitles in French, if you need them.', rest: true },
      { fr: 'Les débats', t: 'Wait for the *mais*.', to: ['debats-bascule', 'debats-q-debats'] },
      { fr: 'L’ironie', t: 'When the words say the opposite.', to: ['debats-ironie', 'debats-x-ironie'] },
      { fr: 'Les éditoriaux', t: 'For, against, or for with a *but*?', to: ['textes-nuance', 'textes-q-idees'] },
      { fr: 'Une page de roman', t: 'What the character does not say.', to: ['textes-interligne', 'textes-q-livres'] },
      { fr: 'Les quatre autres pièges', t: 'The finer ones: half-true is not true.', to: ['pieges-envers', 'pieges-moitie'] },
      { fr: 'Le test blanc : lire', t: '60 minutes, three of them for the gaps.', to: ['blanc-lire-q-blanc'] },
      { fr: 'Sa correction', t: 'Two traps to watch for next time.', to: ['blanc-lire-resultat', 'blanc-lire-suite'] },
      { fr: 'Les nombres, et le sac', t: 'Figures by ear, then the bag.', to: ['messages-jeu-chiffres', 'trente-x-sac'] },
      { fr: 'Rien. Vraiment rien.', t: 'Soup, a song, and early to bed.', to: ['trente-veille'], rest: true },
    ],
  } satisfies MonthData),
  ex('calme', {
    kind: 'pick', title: 'Garder son calme', how: 'It happens to everybody, on the day. What do you do?',
    cards: [
      { front: 'Vous avez manqué un mot.', hint: 'You have missed a word.', options: ['J’écoute la suite.', 'Je cherche ce mot.', 'Je retire le casque.'], ok: 0, why: 'The next sentence often says it again. While you look for one word, you lose ten.' },
      { front: 'Le temps est presque fini, et vous hésitez.', hint: 'Time is almost up, and you are hesitating.', options: ['Je laisse un blanc.', 'Je coche une lettre.', 'Je relis tout le texte.'], ok: 1, why: 'A wrong answer takes no point away. An empty line never earns one.' },
      { front: 'La question 37 est vraiment difficile.', hint: 'Question 37 is really hard.', options: ['Je suis trop faible.', 'J’arrête le test ici.', 'C’est normal, à la fin.'], ok: 2, why: 'The questions go from A1 to C2. The last ones are made to resist.' },
      { front: 'Votre voisin a déjà fini.', hint: 'Your neighbour has already finished.', options: ['Je me dépêche aussi.', 'Je garde mon rythme.', 'Je regarde sa feuille.'], ok: 1, why: 'Nobody is marked on speed. Perhaps they have skipped half of it.' },
      { front: 'Un texte vous résiste depuis trois minutes.', hint: 'A text has been resisting for three minutes.', options: ['Je note son numéro.', 'Je le traduis en entier.', 'Je le relis encore.'], ok: 0, why: 'Note the number, go on, and come back at the end. Easier points are waiting.' },
      { front: 'Un mot du document est aussi dans la réponse A.', hint: 'A word of the document is also in answer A.', options: ['Je coche A tout de suite.', 'Je barre A tout de suite.', 'Je vérifie le sens.'], ok: 2, why: 'It may be an echo, and it may be right. Only the sense can tell.' },
      { front: 'Votre cœur bat trop vite.', hint: 'Your heart is beating too fast.', options: ['Je souffle lentement.', 'Je compte mes erreurs.', 'Je ferme ma feuille.'], ok: 0, why: 'Breathe out slowly, twice. It takes six seconds, and it is not wasted time.' },
      { front: 'C’est fini, vous sortez.', hint: 'It is over, you are on your way out.', options: ['Je refais tout le test.', 'Je compare avec les autres.', 'Je vais bien manger.'], ok: 2, why: 'Nothing can be changed now. Soup, cake, or both.' },
    ],
  }),

  view('veille', 'look', {
    title: 'La veille au soir', lead: 'Nothing more will be learnt tonight. But everything can be made ready. Touch the picture.', art: 'veille', hint: 'Five things to look at. One of them is asleep.',
    spots: [
      { at: [22, 48, 24, 37], s: f('Ma pièce d’identité et ma convocation sont dans le sac.', 'My identity document and my exam letter are in the bag.'), facts: [['also', 'une bouteille d’eau, des mouchoirs']] },
      { at: [67, 36, 20, 16], s: m('J’ai réglé deux réveils, à cinq minutes d’écart.', 'I have set two alarm clocks, five minutes apart.'), facts: [['and then', 'au lit de bonne heure, sans écran']] },
      { at: [27, 5, 28, 33], s: f2('J’ai déjà fait le trajet une fois.', 'I have already made the journey once.'), facts: [['if it snows', 'partir une heure plus tôt']] },
      { at: [41, 43, 23, 46], s: exam('Plusieurs épaisseurs : la salle sera peut-être froide, ou surchauffée.', 'Several layers: the room may be cold, or overheated.'), facts: [['on the chair', 'un tee-shirt, un pull, des chaussettes chaudes']] },
      { at: [60, 76, 30, 22], s: f('Ce soir, je n’ouvre plus aucun livre.', 'Tonight, I’m not opening another book.'), facts: [['who sees to it', 'le chat']] },
    ],
  } satisfies LookData),
  ex('sac', {
    kind: 'sort', title: 'Dans le sac, ou à la maison ?', how: 'You are leaving for the exam. What comes with you?', trays: ['Dans le sac', 'À la maison'],
    cards: [
      { front: 'ma pièce d’identité', back: 'my identity document', tray: 0, why: 'The same one as for your registration.' },
      { front: 'cent fiches à relire', back: 'a hundred cards to read again', tray: 1, why: 'On the morning itself, they only teach doubt.' },
      { front: 'ma convocation', back: 'my exam letter', tray: 0, why: 'It says where, when, and what the centre asks for.' },
      { front: 'une bouteille d’eau', back: 'a bottle of water', tray: 0, why: 'For the wait, at least. In the room, ask.' },
      { front: 'l’envie de tout comprendre', back: 'the wish to understand everything', tray: 1, why: 'Nobody understands everything, and nobody is asked to.' },
      { front: 'un pull', back: 'a jumper', tray: 0, why: 'One can take it off. One cannot invent it.' },
      { front: 'l’adresse, sur un papier', back: 'the address, on a piece of paper', tray: 0, why: 'A telephone can be flat. Paper never is.' },
      { front: 'ce qu’a dit la cousine d’un ami', back: 'what a friend’s cousin said', tray: 1, why: 'Rumours weigh a great deal, and they are often wrong.' },
      { front: 'de quoi grignoter', back: 'something to nibble', tray: 0, why: 'The papers follow one another, and hunger makes one deaf.' },
    ],
  }, 'lanternes'),

  view('matin', 'planche', {
    title: 'Le matin du jour J', lead: 'Salma goes first. The times are hers: yours are on your exam letter.',
    panels: [
      { art: 'dejeuner', s: f('Comme tous les matins : du pain, un café.', 'The same as every morning: bread, a coffee.'), means: mute('Sept heures.', 'The same as every morning. It is not the day for novelties.') },
      { art: 'tramway', s: f('J’ai une heure d’avance. Tant mieux.', 'I’m an hour early. So much the better.'), means: mute('Huit heures.', 'An hour early. Snow, roadworks, a wrong door: there is time.') },
      { art: 'guichet', s: f2('Votre nom, s’il vous plaît ?', 'Your name, please?'), means: mute('Huit heures et demie.', 'At the desk. The telephone is off, and stays in the bag.') },
      { art: 'place', s: f('Le son est bon. Je suis prête.', 'The sound is good. I’m ready.'), means: mute('Neuf heures.', 'Too loud, too faint? Now is the time to say so.') },
    ],
    foot: 'One centre is not like another: paper or screen, headphones or loudspeaker. Yours will tell you.',
  } satisfies ComicData),
  ex('phrases', {
    kind: 'match', wide: true, title: 'Ce qu’on vous dira', how: 'On the left, the people of the centre. On the right, what you can answer.', start: 'Choose a sentence on the left, then its reply.',
    pairs: [
      { left: 'Votre convocation ?', right: 'La voici, je l’ai imprimée.', why: '*La voici*: here it is. *La* stands for *la convocation*.' },
      { left: 'Vous entendez bien ?', right: 'Non, c’est un peu faible.', why: 'Say it before the first question: afterwards, it is too late.' },
      { left: 'Votre téléphone est éteint ?', right: 'Oui, il est dans mon sac.', why: '*Éteindre*: to switch off. *Il* is the telephone.' },
      { left: 'Quel est votre numéro ?', right: 'Le douze, près du mur.', why: 'A seat number. With a number, French uses *le*.' },
      { left: 'Il faut signer ici.', right: 'Vous auriez un stylo ?', why: '*Vous auriez…?* is softer than *vous avez…?*' },
    ],
  }),

  view('bilan', 'bilan', {
    title: 'Où j’en suis', lead: 'A goal, two rulers, and the distance that is left.', ask: 'Which NCLC level do you need?',
    papers: [
      { side: 'ear', fr: 'Écouter', id: 'blanc-ecouter-blanc', sheet: 'blanc-ecouter-q-blanc' },
      { side: 'eye', fr: 'Lire', id: 'blanc-lire-blanc', sheet: 'blanc-lire-q-blanc' },
    ],
    foot: 'The estimates are ours, not official scores. The NCLC figures: Government of Canada, October 2026. Check its page before you register.',
  }),
  ex('voyage', {
    kind: 'steps', title: 'Le voyage de l’écharpe', how: 'It has been through the whole book. Put its journey back in order.',
    lines: [
      { text: 'Salma oublie son écharpe dans un train.', why: 'The first sentence says whose scarf it is. After it, a pronoun is enough.' },
      { text: 'Un chien la trouve, et la salit.', why: '*La* is the scarf: it was named just before.' },
      { text: 'Toute sale, elle passe à la machine.', why: '*Toute sale*: because of the dog.' },
      { text: 'Propre, elle attend sur un réverbère.', why: '*Propre*: after the wash. Somebody has tied it there, with a note: « Trouvée ».' },
      { text: 'Une renarde la décroche pendant la nuit.', why: '*Décrocher*: to unhook. It was therefore hanging somewhere.' },
      { text: 'Gaspard la rattrape, et la rend à Salma.', why: '*Rendre*: to give back. Salma has her scarf again: the journey is over.' },
    ],
  }, 'voyage'),

  view('emporter', 'tag', {
    art: 'retour', line: f('Mon écharpe ! Vous l’avez gardée tout ce temps ?', 'My scarf! You’ve kept it all this time?'),
    items: [['One lantern a day', 'is worth more than five on a Sunday.'], ['The sense,', 'never the echo.'], ['Every line', 'has its letter, even by chance.'], ['Tomorrow evening,', 'something good to eat.']],
  } satisfies TagData),
  point,
);

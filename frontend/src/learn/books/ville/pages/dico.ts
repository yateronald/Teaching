// The dictionary. Its words are read from the other chapters by the page itself (../dico.ts);
// here, what goes round them, and the count of the endings.
import { armoire } from './armoire';
import { cafe } from './cafe';
import { classe } from './classe';
import { corps } from './corps';
import { docteur } from './docteur';
import { gare } from './gare';
import { immeuble } from './immeuble';
import { chapter, ex, fin, game, open, by, talk, view, wordsIn } from './make';
import { marche } from './marche';
import { matin } from './matin';
import { nuit } from './nuit';
import { rue } from './rue';
import { saisons } from './saisons';
import { terrasse } from './terrasse';
import { vert } from './vert';
import type { Placed } from '../types';

const NOUNS = [...new Map([matin, cafe, corps, armoire, immeuble, rue, marche, classe, docteur, terrasse, gare, vert, saisons, nuit].flatMap(c => wordsIn(c)).filter(w => /^(le |la |l’)/.test(w.fr)).map(w => [w.fr, w])).values()];
/** « le rouge à lèvres »: the word that counts is « rouge ». */
const first = (fr: string) => fr.replace(/^(le |la |l’)/, '').split(' ')[0];
const row = (end: string, k: 'm' | 'f', a: string, more: string, but?: string) => {
  const all = [...new Map(NOUNS.filter(w => first(w.fr).endsWith(end)).map(w => [`${w.k}${first(w.fr)}`, w])).values()], yes = all.filter(w => w.k === k);
  const at = (x: string): Placed => { const [scene, id] = x.split('/'), w = NOUNS.find(n => n.id === id && n.k === k); if (!w) throw new Error(`no noun « ${x} »`); return { ...w, at: scene }; };
  if (yes.length < all.length && !but) throw new Error(`-${end}: ${all.filter(w => w.k !== k).map(w => w.fr).join(', ')}`);
  return { end, k, yes: yes.length, of: all.length, ...(but ? { but } : {}), ex: at(a), more: more.split(' ').map(id => { const w = all.find(x => x.id === id && x.k === k); if (!w) throw new Error(`no « ${id} » in -${end}`); return w.fr; }).join(', ') };
};
const TRUC: [string, string, string, string, ...string[]][] = [
  ['C’est un truc pour ouvrir les portes.', 'It’s a thing for opening doors.', 'maison/cle', 'a key', 'armoire/chapeau', 'table/tasse', 'maison/velo'],
  ['C’est un machin qui sonne le matin.', 'It’s a thingy that rings in the morning.', 'chambre/reveil', 'an alarm clock', 'tablette/savon', 'marche/banane', 'gare/valise'],
  ['C’est quelque chose qu’on ouvre quand il pleut.', 'It’s something one opens when it rains.', 'saisons/parapluie', 'an umbrella', 'immeuble/cadeau', 'table/croissant', 'classe/globe'],
  ['C’est un grand animal avec un très long cou.', 'It’s a big animal with a very long neck.', 'manege/girafe', 'a giraffe', 'manege/elephant', 'manege/ours', 'manege/lion'],
  ['C’est quelqu’un qui soigne les dents.', 'It’s somebody who looks after teeth.', 'hopital/dentiste', 'a dentist', 'nuit/pirate', 'concert/chanteuse', 'rue/facteur'],
  ['C’est une sorte de voiture qui va à l’hôpital.', 'It’s a kind of car that goes to the hospital.', 'hopital/ambulance', 'an ambulance', 'gare/train', 'gare/avion', 'rue/bus'],
  ['C’est un fruit vert dehors et rouge dedans.', 'It’s a fruit, green outside and red inside.', 'marche/pasteque', 'a watermelon', 'marche/poire', 'marche/fraise', 'marche/clementine'],
  ['Ça sert à voir les étoiles de près.', 'It’s used for seeing the stars close up.', 'ciel/telescope', 'a telescope', 'concert/micro', 'ciel/fusee', 'concert/guitare'],
];
const NAME: Record<string, string> = { chapeau: 'a hat', tasse: 'a cup', velo: 'a bicycle', savon: 'soap', banane: 'a banana', valise: 'a suitcase', cadeau: 'a present', croissant: 'a croissant', globe: 'a globe', elephant: 'an elephant', ours: 'a bear', lion: 'a lion', pirate: 'a pirate', chanteuse: 'a singer', facteur: 'a postman', train: 'a train', avion: 'a plane', bus: 'a bus', poire: 'a pear', fraise: 'a strawberry', clementine: 'a clementine', micro: 'a microphone', fusee: 'a rocket', guitare: 'a guitar' };

export const dico = chapter('dico',
  open('Le lendemain matin. Tout a un nom !', 'The next morning. Everything has a name!'),
  view('garder', 'conseils', { title: ['Garder mille mots', 'Learning them is one thing. Here is how to keep them.'], tips: [
    ['Jamais sans sa plaque', 'Never without its plate', 'Not *porte* but *la porte*: one single word, out loud.'],
    ['Dix par jour', 'Ten a day', 'That is worth more than a hundred on Sunday.'],
    ['Revenez', 'Come back', 'After a day, after a week, after a month.'],
    ['Collez des plaques chez vous', 'Label your home', 'On the door, the lamp, the fridge. You will read them without meaning to.'],
    ['Une phrase, même bête', 'A sentence, even a silly one', '*La lampe a mangé la chaise.* That one will stay.'],
  ] }, undefined),
  view('fenetres', 'fenetres', { half: 'l' }),
  view('fenetres-2', 'fenetres', { half: 'r' }),
  view('lettres', 'lettres', {}, undefined),
  view('lieux', 'lieux', {}, undefined),
  view('fins', 'fins', {
    rows: [row('eau', 'm', 'armoire/chapeau', 'couteau gateau', 'l’eau, la peau'), row('et', 'm', 'armoire/bonnet', 'robinet billet'), row('ier', 'm', 'armoire/collier', 'escalier panier'), row('oir', 'm', 'maison/miroir', 'rasoir tiroir'), row('age', 'm', 'geant/visage', 'fromage village', 'la plage'),
      row('ette', 'f', 'table/fourchette', 'assiette serviette', 'le squelette'), row('ille', 'f', 'table/bouteille', 'aiguille famille'), row('ière', 'f', 'cuisine/cuisiniere', 'riviere infirmiere'), row('ure', 'f', 'rue/voiture', 'confiture chaussure'), row('tion', 'f', 'timbres/natation', 'addition question')],
    note: 'And the *-e* at the end? It is a hint, not a rule: *la lampe*, *la table*, but *le livre*, *le verre*.',
  }, undefined),
  ex('deviner', { kind: 'pick', title: 'Des mots jamais vus', how: 'These nouns are not in the town. Trust your ear: which plate?', same: true, cards: [
    { front: 'Léo agite ___ drapeau.', options: ['le', 'la'], ok: 0, why: '*-eau*: straight, like *le gâteau*. *Un drapeau*, a flag.' },
    { front: 'Zélie note tout dans ___ carnet rouge.', options: ['le', 'la'], ok: 0, why: '*-et*: straight, like *le paquet*. *Un carnet*, a notebook.' },
    { front: 'On a enfin trouvé ___ solution !', options: ['le', 'la'], ok: 1, why: '*-tion*: oval, like *la question*. *Une solution*.' },
    { front: 'L’escargot dort dans ___ coquille.', options: ['le', 'la'], ok: 1, why: '*-ille*: oval, like *la bouteille*. *Une coquille*, a shell.' },
    { front: 'La voiture de Karim est au fond, dans ___ garage.', options: ['le', 'la'], ok: 0, why: '*-age*: straight, like *le fromage*. *Un garage*.' },
    { front: 'Il manque ___ signature, en bas de la page.', options: ['le', 'la'], ok: 1, why: '*-ure*: oval, like *la voiture*. *Une signature*.' },
    { front: 'Mamie dort sous ___ pommier.', options: ['le', 'la'], ok: 0, why: '*-ier*: straight, like *l’escalier*. *Un pommier*, an apple tree.' },
    { front: 'Le lion tourne dans ___ cage.', options: ['le', 'la'], ok: 1, why: 'The trap! *-age* is straight, but a few short words are oval: *la plage, la page, la cage*.' },
  ] }),
  talk('truc', {
    title: ['Le truc, là…', 'When a word runs away'], pic: 'atelier', box: '0 0 500 300',
    intro: 'It happens to everybody, even to a sign painter. Two words help you out: *le truc* and *le machin*, the thing, the thingy.',
    lines: [
      by('Lucien', 'm2', 'Zélie, passe-moi le… le truc, là !', 'Zélie, pass me the… the thing, there!'),
      by('Zélie', 'f2', 'Quel truc ?', 'What thing?'),
      by('Lucien', 'm2', 'Mais si, le machin pour peindre les lettres !', 'You know, the thingy for painting letters!'),
      by('Zélie', 'f2', 'Ah, le pinceau !', 'Oh, the paintbrush!'),
      by('Lucien', 'm2', 'Voilà ! C’est fou, j’ai oublié le mot.', 'That’s it! It’s crazy, I forgot the word.'),
      by('Zélie', 'f2', 'Lucien Pinceau, vous avez oublié votre nom ?', 'Lucien Pinceau, have you forgotten your own name?'),
    ],
    note: '*Pinceau* means paintbrush. With friends, *le truc* does for any word that is missing.',
  }),
  game('truc', 'C’est un truc pour…', 'No name, only a description. What is it?', TRUC.length, 'image', { rounds: TRUC.map(([fr, en, right, name, ...rest]) => ({ fr, en, pics: [[right, name], ...rest.map(x => [x, NAME[x.split('/')[1]]])].map(([x, n]) => { const [scene, id] = x.split('/'); return { scene, id, name: n }; }) })) }),
  game('hasard', 'Dix mots au hasard', 'Ten things drawn from the whole town. What is this one called?', 10, 'hasard', {}),
  fin,
);

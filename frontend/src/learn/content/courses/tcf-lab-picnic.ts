import { tcfLab } from '../tcfLab';

const course = tcfLab('picnic', {
  voice: 'm',
  audio: 'Salut, c’est Luc. J’apporte du pain pour le pique-nique. Tu peux apporter de l’eau ? Nina a déjà acheté les fruits.',
  phrase: 'Tu peux venir avec nous ?',
  contrast: [
    ['Beau temps', 'Rendez-vous au parc', 'Près du grand arbre'],
    ['Pluie', 'Rendez-vous chez Luc', 'Déjeuner à l’intérieur'],
  ],
  listening: [
    'Que demande Luc pour le pique-nique ?',
    'De l’eau', 'Du pain', 'Des fruits', 'Du café',
    '« Tu peux apporter » introduit la demande. Luc s’occupe lui-même du pain.',
  ],
  look: 'sms',
  passage: 'Nina, samedi on se retrouve au parc à midi, près du grand arbre. En cas de pluie, rendez-vous chez Luc à la même heure.',
  reading: [
    'Où faut-il aller s’il pleut ?',
    'Chez Luc', 'Près du grand arbre', 'Chez Nina', 'Au café',
    '« En cas de pluie » présente le deuxième lieu possible. L’heure reste la même.',
  ],
  usage: [
    'Samedi, on ___ au parc.',
    'va', 'vont', 'allez',
    'Le pronom « on » se conjugue comme « il ».',
  ],
  extension: [
    'Vous voulez savoir si Lina vient au pique-nique. Quelle fin choisir ?',
    'Tu peux venir samedi ?', 'Je viens de chez toi.', 'Oui, je suis au parc.', 'Samedi, il pleut.',
    'Une question avec « tu » invite Lina à répondre.',
  ],
  task: 'Invitez une amie au pique-nique. Donnez le jour, le lieu et l’heure. Précisez ce qu’elle peut apporter.',
  model: 'Salut Lina, samedi on mange au parc à midi, près du grand arbre. Tu viens avec nous ? Tu peux apporter de l’eau ? À samedi !',
});

export const about = course.about;
export default course.lessons;

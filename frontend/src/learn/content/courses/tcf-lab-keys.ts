import { tcfLab } from '../tcfLab';

const course = tcfLab('keys', {
  voice: 'f2',
  audio: 'Bonjour Léa, tes clés sont à l’accueil, dans une enveloppe bleue. Le petit sac rouge est déjà dans ta chambre.',
  phrase: 'Mes clés sont dans une enveloppe.',
  contrast: [
    ['À l’accueil', 'Les clés', 'L’enveloppe bleue'],
    ['Dans la chambre', 'Le petit sac', 'L’objet rouge'],
  ],
  listening: [
    'Où Léa doit-elle chercher ses clés ?',
    'À l’accueil', 'Dans son sac', 'Dans sa chambre', 'Au restaurant',
    'Le sac est dans la chambre. Les clés sont à l’accueil, dans l’enveloppe bleue.',
  ],
  look: 'sms',
  passage: 'Léa, je suis au café de l’hôtel. Ta chambre est au deuxième étage. L’ascenseur est en panne. Prends l’escalier à droite du café.',
  reading: [
    'Comment Léa peut-elle monter ?',
    'Par l’escalier', 'En ascenseur', 'Par le jardin', 'En prenant le bus',
    '« En panne » signifie que l’ascenseur ne fonctionne pas.',
  ],
  usage: [
    'Les clés ___ à l’accueil.',
    'sont', 'est', 'sommes',
    '« Les clés » est un sujet pluriel. On peut le remplacer par « elles ».',
  ],
  extension: [
    'Qu’est-ce qui se trouve déjà dans la chambre de Léa ?',
    'Un petit sac rouge', 'Une enveloppe rouge', 'Un sac bleu', 'Une clé bleue',
    'Le message associe le rouge au sac et le bleu à l’enveloppe.',
  ],
  task: 'Expliquez à Léa où prendre les clés et comment monter.',
  model: 'Léa, tes clés sont dans une enveloppe bleue à l’accueil. Prends l’escalier à droite du café pour monter.',
});

export const about = course.about;
export default course.lessons;

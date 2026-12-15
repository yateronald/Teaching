import { tcfLab } from '../tcfLab';

const course = tcfLab('shops', {
  voice: 'f2',
  audio: 'Il y a une banque à gauche de la poste. Juste en face de la banque, vous voyez la pharmacie. Je vous attends là.',
  phrase: 'La banque est près du marché.',
  contrast: [
    ['Ancienne adresse', 'Rue du Lac', 'Près de la gare'],
    ['Nouvelle adresse', 'Rue du Parc', 'Entre la poste et le marché'],
  ],
  listening: [
    'Où la personne attend-elle ?',
    'À la pharmacie', 'À la banque', 'À la poste', 'Au marché',
    '« Là » reprend le dernier lieu indiqué, la pharmacie.',
  ],
  look: 'notice',
  passage: 'Notre boulangerie déménage. Avant : 5, rue du Lac, près de la gare. Dès lundi : 8, rue du Parc, entre la poste et le marché.',
  reading: [
    'Où acheter du pain mardi après le déménagement ?',
    'Entre la poste et le marché', 'Près de la gare', 'Dans la poste', 'Face au lac',
    '« Dès lundi » annonce la nouvelle adresse.',
  ],
  usage: [
    'Je vais ___ marché à pied.',
    'au', 'à le', 'aux',
    'Devant un nom masculin singulier, « à » et « le » deviennent « au ».',
  ],
  extension: [
    'Vous allez voir une personne. Quelle phrase convient ?',
    'Je vais chez Léa.', 'Je vais à Léa.', 'Je vais au Léa.', 'Je vais dans Léa.',
    'Devant le nom d’une personne chez qui on se rend, on emploie « chez ».',
  ],
  task: 'Indiquez à un ami la nouvelle adresse de la boulangerie avec deux repères.',
  model: 'La boulangerie est maintenant au huit, rue du Parc. Elle est entre la poste et le marché. Je t’attends devant la porte.',
});

export const about = course.about;
export default course.lessons;

import { tcfLab } from '../tcfLab';

const course = tcfLab('station', {
  voice: 'f2',
  audio: 'Le train de quinze heures pour Ottawa partira du quai six et non du quai neuf. Le train pour Toronto reste au quai neuf. Les heures de départ ne changent pas.',
  phrase: 'Le départ est prévu à quinze heures.',
  contrast: [
    ['Ottawa', 'Départ à 15 h', 'Quai six'],
    ['Toronto', 'Départ à 15 h 20', 'Quai neuf'],
  ],
  listening: [
    'Qu’est-ce qui change pour les voyageurs à destination d’Ottawa ?',
    'Le quai uniquement', 'L’heure uniquement', 'Le quai et l’heure', 'La destination',
    'L’annonce corrige le quai neuf en quai six et confirme les horaires.',
  ],
  look: 'notice',
  passage: 'Gare centrale. Ottawa : départ à 15 h, contrôle des billets au plus tard dix minutes avant le départ. Toronto : départ à 15 h 20, contrôle au pied du train. Préparez votre billet électronique.',
  reading: [
    'Quelle est l’heure limite de contrôle pour Ottawa ?',
    '14 h 50', '15 h', '15 h 10', '15 h 20',
    'On retranche dix minutes au départ pour Ottawa. Le second horaire concerne Toronto.',
  ],
  usage: [
    'Le train part ___ quai six.',
    'du', 'de le', 'des',
    'Pour indiquer le point de départ, « de » et « le » se contractent en « du ».',
  ],
  extension: [
    'Quel détail reste exact après l’annonce du changement de quai pour Ottawa ?',
    'Le départ est maintenu à quinze heures.', 'Ottawa part du quai neuf.', 'Toronto change de quai.', 'Les deux départs sont retardés.',
    '« Les heures de départ ne changent pas » permet de conserver le premier horaire.',
  ],
  task: 'Envoyez à un ami qui va à Ottawa le nouveau quai, l’heure de départ et l’heure limite de contrôle.',
  model: 'Attention, le train pour Ottawa part maintenant du quai six. L’heure de départ reste la même, quinze heures. Passe au contrôle avant quatorze heures cinquante et prépare ton billet électronique. À tout à l’heure !',
});

export const about = course.about;
export default course.lessons;

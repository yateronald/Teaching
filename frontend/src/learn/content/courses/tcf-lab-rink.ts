import { tcfLab } from '../tcfLab';

const course = tcfLab('rink', {
  voice: 'f',
  audio: 'À cause de la pluie, la patinoire extérieure est fermée. On peut encore patiner à l’intérieur, à condition de réserver sa place avant midi. La location des patins reste gratuite.',
  phrase: 'Il faut réserver avant midi.',
  contrast: [
    ['Séance en famille', 'Début à 18 h', 'Arrivée à 17 h 40'],
    ['Séance adultes', 'Début à 20 h', 'Arrivée à 19 h 40'],
  ],
  listening: [
    'À quelle condition peut-on encore patiner aujourd’hui ?',
    'Réserver avant midi', 'Apporter ses propres patins', 'Attendre la fin de la pluie', 'Payer la location en ligne',
    'La condition porte sur la réservation. La location reste gratuite.',
  ],
  look: 'notice',
  passage: 'Patinoire intérieure. Séance de 18 h réservée aux familles avec enfants. À 20 h, séance pour adultes. Présentez-vous vingt minutes avant le début de votre séance pour retirer vos patins.',
  reading: [
    'À quelle heure deux adultes sans enfant doivent-ils arriver pour retirer leurs patins ?',
    'À 19 h 40', 'À 17 h 40', 'À 20 h 20', 'À 18 h',
    'Deux adultes choisissent la séance de 20 h et arrivent vingt minutes avant.',
  ],
  usage: [
    'On peut patiner à condition ___ réserver.',
    'de', 'à', 'pour',
    'Quand le sujet reste le même, « à condition de » est suivi d’un infinitif.',
  ],
  extension: [
    'Qu’est-ce qui reste gratuit malgré le changement de patinoire ?',
    'La location des patins', 'Le trajet en bus', 'Le repas', 'Le cours particulier',
    '« Reste gratuite » accompagne le nom « location », sans précision sur le prix de l’entrée.',
  ],
  task: 'Vous allez patiner avec un ami adulte. Expliquez le changement de lieu et proposez une heure de rendez-vous.',
  model: 'Il pleut, alors la patinoire extérieure est fermée. Je vais réserver deux places avant midi pour la séance de vingt heures à l’intérieur. Retrouvons-nous à dix-neuf heures quarante pour prendre les patins.',
});

export const about = course.about;
export default course.lessons;

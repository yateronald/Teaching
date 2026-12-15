import { tcfLab } from '../tcfLab';

const course = tcfLab('pool', {
  voice: 'f',
  audio: 'La piscine ferme à huit heures ce soir. Sortez de l’eau quinze minutes avant la fermeture, s’il vous plaît.',
  phrase: 'Le bassin ferme avant les vestiaires.',
  contrast: [
    ['Ouvert à 18 h', 'Mardi', 'Jeudi'],
    ['Fermé à 18 h', 'Mercredi', 'Samedi'],
  ],
  listening: [
    'Quand doit-on quitter l’eau ?',
    'Un quart d’heure avant la fermeture', 'À la fermeture', 'Une heure avant', 'Après huit heures',
    'Quinze minutes, c’est un quart d’heure. Il faut sortir de l’eau avant la fermeture.',
  ],
  look: 'notice',
  passage: 'Piscine du quartier. Lundi : fermée. Mardi et jeudi : 9 h à 20 h. Mercredi et vendredi : 9 h à 17 h. Samedi et dimanche : 10 h à 16 h.',
  reading: [
    'Quel jour peut-on nager à 18 h ?',
    'Jeudi', 'Lundi', 'Vendredi', 'Samedi',
    'Le jeudi, la piscine ferme à 20 h. Le vendredi, elle ferme dès 17 h.',
  ],
  usage: [
    'La piscine ouvre ___ neuf heures.',
    'à', 'en', 'dans',
    'Pour indiquer une heure précise, on utilise « à ».',
  ],
  extension: [
    'Quel jour la piscine est-elle ouverte à 9 h 30 mais fermée à 18 h ?',
    'Mercredi', 'Jeudi', 'Dimanche', 'Lundi',
    'Mercredi, le créneau va de 9 h à 17 h. Dimanche, la piscine ouvre seulement à 10 h.',
  ],
  task: 'Proposez à Inès un jour et une heure pour nager après 17 h. Précisez la fermeture.',
  model: 'Salut Inès, on va à la piscine jeudi à six heures du soir ? Elle ferme à huit heures.',
});

export const about = course.about;
export default course.lessons;

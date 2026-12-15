import { tcfLab } from '../tcfLab';

const course = tcfLab('hobby', {
  voice: 'f',
  audio: 'J’aime le vélo, mais en hiver je préfère nager. Je vais à la piscine le mercredi avec mon cousin.',
  phrase: 'Je préfère nager en hiver.',
  contrast: [
    ['Été', 'Le club propose du vélo.', 'Sortie du matin à vélo'],
    ['Hiver', 'Rendez-vous à la piscine', 'Apporter une serviette'],
  ],
  listening: [
    'Avec qui la personne nage-t-elle ?',
    'Son cousin', 'Son père', 'Une amie', 'Sa sœur',
    'La préposition « avec » introduit la personne qui l’accompagne.',
  ],
  look: 'notice',
  passage: 'Club du mercredi. Vélo le matin en été. En hiver, rendez-vous à la piscine à 16 h. Apportez une serviette. Le club prête des lunettes.',
  reading: [
    'Que faut-il apporter en hiver ?',
    'Une serviette', 'Un vélo', 'Des lunettes', 'Un ballon',
    'Le club prête les lunettes. C’est la serviette qu’il faut apporter.',
  ],
  usage: [
    'Je fais ___ vélo en été.',
    'du', 'de la', 'des',
    'On dit « faire du vélo » et « faire de la natation ».',
  ],
  extension: [
    '« Pourquoi aimez-vous nager ? »',
    'Parce que ça me détend.', 'Le mercredi.', 'Avec ma sœur.', 'Dans une piscine.',
    '« Pourquoi » demande une raison. « Parce que » introduit cette raison.',
  ],
  task: 'Parlez d’un loisir. Dites quand et avec qui vous le pratiquez. Donnez une raison simple.',
  model: 'Le mercredi, je nage avec ma cousine. En été, nous faisons du vélo. J’aime le vélo parce que je peux voir le lac.',
});

export const about = course.about;
export default course.lessons;

import { tcfLab } from '../tcfLab';

const course = tcfLab('parcel', {
  voice: 'm2',
  audio: 'On devait déposer votre colis à l’épicerie, mais elle est fermée pour travaux. Il vous attend donc à la librairie du coin, jusqu’à vendredi inclus.',
  phrase: 'Pensez à apporter votre pièce d’identité.',
  contrast: [
    ['Retrait personnel', 'Je présente ma propre pièce.', 'Je viens chercher mon colis.'],
    ['Retrait pour un ami', 'Il me donne son autorisation écrite.', 'Je retire son colis pour lui.'],
  ],
  listening: [
    'Pourquoi le colis attend-il à la librairie ?',
    'L’épicerie est en travaux.', 'La cliente a changé d’adresse.', 'Le livreur a perdu le reçu.', 'La commande contient des livres.',
    '« On devait » présente le projet initial. « Mais » explique pourquoi il a changé.',
  ],
  look: 'notice',
  passage: 'Retrait des colis à la librairie. Du mardi au vendredi, de 10 h à 18 h. Présentez une pièce d’identité. Une autre personne peut venir avec votre autorisation écrite et sa propre pièce d’identité.',
  reading: [
    'Que faut-il en plus de sa pièce d’identité pour retirer le colis d’un ami ?',
    'Un accord écrit de cet ami', 'Un ticket de caisse', 'La carte de la librairie', 'Une deuxième adresse',
    'Le mot « et » indique que les deux documents sont nécessaires.',
  ],
  usage: [
    'Vous pouvez passer ___ vendredi inclus.',
    'jusqu’à', 'pendant', 'depuis',
    '« Jusqu’à » fixe la limite. « Inclus » signifie que le vendredi est encore possible.',
  ],
  extension: [
    'Quel est le dernier jour annoncé pour le retrait du colis ?',
    'Vendredi', 'Jeudi', 'Samedi', 'Dimanche',
    '« Vendredi inclus » permet encore de passer ce jour-là.',
  ],
  task: 'Expliquez à votre ami où récupérer votre colis jeudi, à quelle heure et avec quels papiers.',
  model: 'Salut Amir, peux-tu passer jeudi vers midi à la librairie du coin ? Mon colis est là, car l’épicerie est fermée. Prends ta pièce d’identité. Je te donne ce soir une autorisation écrite. Merci !',
});

export const about = course.about;
export default course.lessons;

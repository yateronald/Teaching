import { tcfLab } from '../tcfLab';

const course = tcfLab('cats', {
  voice: 'f2',
  audio: 'Merci de passer chez moi. Le chat a déjà mangé ce matin. Ce soir, donne-lui ses croquettes et change son eau. La voisine viendra demain.',
  phrase: 'Laisse la fenêtre de la cuisine fermée.',
  contrast: [
    ['Déjà fait le matin', 'Le chat a mangé.', 'Le premier repas est terminé.'],
    ['À faire le soir', 'Donner les croquettes', 'Changer l’eau'],
  ],
  listening: [
    'Que faut-il faire pour le chat ce soir ?',
    'Le nourrir et changer son eau', 'Le conduire chez la voisine', 'Lui ouvrir la fenêtre', 'Acheter des croquettes',
    'Deux actions sont demandées après « ce soir ». La voisine vient demain.',
  ],
  look: 'sms',
  passage: 'Lou : Les croquettes sont sous l’évier. Avant de partir, vérifie la fenêtre de la cuisine. Si le chat se cache, ne le cherche pas. Envoie-moi juste une photo de sa gamelle.',
  reading: [
    'Que demande Lou si le chat reste caché ?',
    'Photographier sa gamelle', 'Le chercher dans la cuisine', 'Appeler la voisine', 'Ouvrir la fenêtre',
    '« Ne le cherche pas » écarte une action. La photo permet de montrer que tout est prêt.',
  ],
  usage: [
    'Le chat a faim. Donne-___ ses croquettes.',
    'lui', 'le', 'les',
    'On donne quelque chose à quelqu’un. « Lui » remplace « au chat ».',
  ],
  extension: [
    'Avant de quitter le logement de Lou, que faut-il vérifier ?',
    'La fenêtre de la cuisine', 'Le robinet du jardin', 'La porte du garage', 'La boîte aux lettres',
    '« Avant de partir » sert de repère pour la dernière vérification.',
  ],
  task: 'Écrivez à Lou après votre visite. Dites ce que vous avez fait et expliquez pourquoi vous envoyez une photo de la gamelle.',
  model: 'Salut Lou, je viens de passer. J’ai changé l’eau et donné les croquettes. La fenêtre est bien fermée. Comme le chat se cache, je ne le vois pas. Voici une photo de sa gamelle !',
});

export const about = course.about;
export default course.lessons;

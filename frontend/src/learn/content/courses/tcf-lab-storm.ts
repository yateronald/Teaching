import { tcfLab } from '../tcfLab';

const course = tcfLab('storm', {
  voice: 'm',
  audio: 'Je préparais le dîner quand la lumière s’est éteinte. Au début, je pensais que la panne touchait tout le quartier. Puis j’ai vu de la lumière chez mes voisins.',
  phrase: 'Je lisais quand la lumière s’est éteinte.',
  contrast: [
    ['Action en cours', 'Je regardais un film.', 'Nous préparions le repas.'],
    ['Événement ponctuel', 'Le courant est revenu.', 'Le téléphone a sonné.'],
  ],
  listening: [
    'Quel indice fait douter la personne de l’étendue de la panne ?',
    'Les voisins ont de la lumière.', 'Le dîner est prêt.', 'Le téléphone sonne.', 'Le quartier est silencieux.',
    '« Au début » annonce une hypothèse. « Puis » introduit le détail qui la remet en cause.',
  ],
  look: 'sms',
  passage: 'À 19 h, je regardais un film quand la maison est devenue toute noire. J’ai appelé le propriétaire. Pendant que je lui parlais, la lumière est revenue. Il n’a pas eu besoin de venir.',
  reading: [
    'Qu’est-ce qui se passait au retour de la lumière ?',
    'La personne parlait au propriétaire.', 'Le propriétaire entrait dans la maison.', 'Le film commençait.', 'La personne préparait le dîner.',
    '« Pendant que » situe le retour de la lumière au milieu de l’appel.',
  ],
  usage: [
    'Je préparais le repas quand la lumière ___ soudain.',
    's’est éteinte', 's’éteindra', 's’éteindre',
    'L’imparfait décrit l’action en cours. Le passé composé marque l’événement soudain. « Éteinte » s’accorde avec « lumière ».',
  ],
  extension: [
    'Quelle phrase présente deux actions en cours simultanément ?',
    'Je lisais pendant que mon frère dessinait.', 'J’ai lu puis mon frère a dessiné.', 'Je lirai après le dîner.', 'Mon frère a éteint la lampe.',
    'Les deux imparfaits et « pendant que » installent une simultanéité.',
  ],
  task: 'Racontez un petit incident à la maison. Précisez ce que vous faisiez, ce qui est arrivé et comment cela s’est terminé.',
  model: 'Je regardais un film avec mon frère quand la lumière s’est éteinte. Nous avons cherché une lampe dans la cuisine. Pendant que mon frère appelait notre mère, la lumière est revenue. Nous avons fini le film.',
});

export const about = course.about;
export default course.lessons;

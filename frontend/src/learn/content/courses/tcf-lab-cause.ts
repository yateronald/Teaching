import { tcfLab } from '../tcfLab';

const course = tcfLab('cause', {
  voice: 'f2',
  audio: 'Depuis que les horaires sont affichés en temps réel, les plaintes ont diminué. Doit-on en conclure que le service s’est amélioré ? Pas forcément. Il se peut tout simplement que les voyageurs, mieux informés, aient choisi de prendre un autre trajet.',
  phrase: 'Il se peut que les habitudes aient changé.',
  contrast: [
    ['Observation', 'Recul des réclamations', 'Déplacement du formulaire'],
    ['Interprétation à tester', 'Les panneaux expliquent toute la baisse.', 'Des usagers renoncent à se plaindre.'],
  ],
  listening: [
    'Quelle autre explication est proposée pour la baisse des plaintes ?',
    'Des voyageurs évitent désormais le trajet problématique.', 'Les horaires affichés sont faux.', 'Les plaintes ne sont plus enregistrées.', 'La fréquence a nécessairement augmenté.',
    '« Il se peut » signale une hypothèse de changement de comportement, sans prouver une amélioration du service.',
  ],
  look: 'article',
  passage: 'Depuis l’installation de panneaux d’information, les réclamations ont reculé de moitié. Durant la même période, plusieurs lignes ont été déviées et le formulaire de plainte a été déplacé sur le site. La direction attribue pourtant la totalité du recul aux panneaux.',
  reading: [
    'Qu’est-ce qui fragilise le raisonnement de la direction ?',
    'Plusieurs changements simultanés peuvent agir sur le nombre de plaintes.', 'Les plaintes ont continué à augmenter.', 'Les panneaux ont été retirés avant la mesure.', 'La période comparée précède tous les changements.',
    'Une succession temporelle ne suffit pas à isoler une cause lorsque plusieurs facteurs varient ensemble.',
  ],
  revision: [
    'Dans ce bilan, que souligne le connecteur « pourtant » ?',
    'Un décalage entre les changements multiples et la certitude de la direction',
    'Une conséquence attendue du déplacement du formulaire',
    'Une succession de deux déviations de lignes',
    'Une explication de la décision de poser des panneaux',
    'On attendrait de la prudence devant plusieurs explications possibles. « Pourtant » marque la rupture avec cette attente.',
  ],
  usage: [
    'Il se peut que certains usagers ___ abandonné la démarche.',
    'aient', 'ont', 'auraient',
    '« Il se peut que » appelle le subjonctif. Le subjonctif passé situe l’abandon avant le constat.',
  ],
  extension: [
    'Quelle phrase présente une explication possible de la baisse sans conclure à un lien certain ?',
    'Le déplacement du formulaire pourrait y avoir contribué.', 'Le formulaire explique nécessairement toute la baisse.', 'Seuls les panneaux ont joué un rôle.', 'Tout autre facteur est exclu.',
    'Le conditionnel passé et « contribuer » laissent ouverte la possibilité de causes multiples.',
  ],
  task: 'Rédigez une note qui distingue le constat, deux explications possibles et une comparaison permettant de mieux les départager.',
  model: 'Le nombre de plaintes a diminué depuis la pose des panneaux. Il se peut que les voyageurs anticipent mieux les retards. Il est également possible que le nouveau formulaire décourage les réclamations. Comparons deux lignes soumises au même changement de formulaire, dont une seule est équipée de panneaux, en tenant compte du nombre de voyageurs.',
});

export const about = course.about;
export default course.lessons;

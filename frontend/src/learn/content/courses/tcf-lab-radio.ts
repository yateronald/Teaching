import { tcfLab } from '../tcfLab';

const course = tcfLab('radio', {
  voice: 'm2',
  audio: 'On nous écrit que le festival serait annulé. Alors, précision importante : seule la scène du parc est fermée. Les spectacles prévus là-bas auront lieu au gymnase. Pour les autres, rien ne change.',
  phrase: 'Seule la scène du parc est fermée.',
  contrast: [
    ['Confirmé', 'La scène du parc ferme.', 'Le gymnase accueille des spectacles.'],
    ['Démenti', 'Tout le festival est annulé.', 'Toutes les scènes ferment.'],
  ],
  listening: [
    'Quelle nouvelle la radio confirme-t-elle au sujet du festival ?',
    'Certains spectacles changent de lieu.', 'Le festival est annulé.', 'Tous les concerts passent au gymnase.', 'Le parc accueille une scène supplémentaire.',
    'Le conditionnel « serait » signale une information rapportée. La fermeture ne concerne qu’une scène.',
  ],
  look: 'notice',
  passage: 'Festival des rives. Les billets de la scène du parc restent valables au gymnase. Si vous préférez renoncer à la soirée, écrivez au guichet avant vendredi. Les billets des autres scènes ne sont pas remboursables.',
  reading: [
    'Que doit faire une personne qui veut assister au concert déplacé ?',
    'Conserver son billet actuel', 'Écrire au guichet avant vendredi', 'Acheter une autre place', 'Demander un remboursement',
    'Le message au guichet concerne uniquement les personnes qui renoncent à la soirée.',
  ],
  usage: [
    'Les concerts ___ devaient avoir lieu au parc sont déplacés.',
    'qui', 'que', 'dont',
    'Le pronom est sujet de « devaient ». On peut le remplacer par « les concerts ».',
  ],
  extension: [
    'Pourquoi la personne à la radio prend-elle la parole ?',
    'Pour rectifier une information envoyée par le public', 'Pour vendre des billets supplémentaires', 'Pour revenir sur la soirée passée', 'Pour annoncer une tournée nationale',
    '« On nous écrit » et « précision importante » situent la réponse à une rumeur.',
  ],
  task: 'Un ami croit que tout est annulé. Rassurez-le en donnant le nouveau lieu et les conditions d’entrée.',
  model: 'Salut Tom, je viens d’entendre la radio. Contrairement à la rumeur, le festival aura bien lieu. Seuls les spectacles de la scène du parc sont déplacés au gymnase. Garde ton billet, il reste valable. On se retrouve devant l’entrée une demi-heure avant le concert ?',
});

export const about = course.about;
export default course.lessons;

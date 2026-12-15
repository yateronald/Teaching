import { tcfLab } from '../tcfLab';

const course = tcfLab('garden', {
  voice: 'm',
  audio: 'Nous avons reçu deux fois plus de demandes que de parcelles. Les voisins sans balcon seront prioritaires, mais chacun pourra participer aux ateliers, même sans parcelle.',
  phrase: 'Les ateliers restent ouverts à tous.',
  contrast: [
    ['Critère de priorité', 'Habiter le quartier sans balcon ni jardin', 'Ne disposer d’aucun espace extérieur dans le quartier'],
    ['Sans avantage de priorité', 'Envoyer le formulaire en premier', 'Être la personne la plus âgée'],
  ],
  listening: [
    'Que peut faire une personne qui n’obtient pas de terrain ?',
    'Suivre les ateliers', 'Réserver deux parcelles', 'Exiger une place prioritaire', 'Participer uniquement l’année suivante',
    '« Même sans parcelle » élargit l’accès aux ateliers à tous les habitants.',
  ],
  look: 'email',
  passage: 'Jardin des Lilas. Les demandes reçues avant le 15 avril seront examinées ensemble. Les habitants du quartier sans espace extérieur passent en priorité. À situation égale, un tirage au sort départagera les dossiers. La date d’envoi n’intervient pas dans ce choix.',
  reading: [
    'Deux voisins sans balcon ont envoyé leur dossier les 2 et 9 avril. Qui passe en premier ?',
    'Le tirage au sort décidera.', 'La personne qui a écrit le 2.', 'La personne qui a écrit le 9.', 'La personne la plus âgée.',
    'Les deux demandes ont été reçues à temps et les situations sont égales. L’ordre d’envoi ne compte pas.',
  ],
  usage: [
    'Les ateliers sont ouverts ___ ceux qui n’ont pas de parcelle.',
    'à', 'de', 'chez',
    'On ouvre une activité « à » un public. « Ceux qui » désigne les personnes concernées.',
  ],
  extension: [
    'Quelle affirmation décrit le mieux l’ordre de traitement des dossiers du jardin ?',
    'Les demandes reçues à temps sont étudiées ensemble.', 'La première demande obtient toujours une parcelle.', 'Le tirage précède l’examen des priorités.', 'Un balcon donne une priorité.',
    '« Ensemble » et « à situation égale » fixent les deux étapes de sélection.',
  ],
  task: 'Un voisin pense être exclu parce qu’il a un balcon. Expliquez la priorité et proposez une autre façon de participer.',
  model: 'Tu peux déposer un dossier avant le quinze avril. Les voisins sans espace extérieur sont prioritaires, mais cela ne veut pas dire que ta candidature est interdite. Et si tu n’obtiens pas de parcelle, on peut quand même participer ensemble aux ateliers de jardinage.',
});

export const about = course.about;
export default course.lessons;

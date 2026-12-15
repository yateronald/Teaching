import { tcfLab } from '../tcfLab';

const course = tcfLab('library', {
  voice: 'f',
  audio: 'Pour la machine à coudre, il n’y a pas de liste d’attente. Passez mardi avec votre carte. Si vous n’avez jamais utilisé ce modèle, prévoyez un quart d’heure pour la démonstration.',
  phrase: 'La démonstration dure un quart d’heure.',
  contrast: [
    ['Prolongation envisageable', 'Roman non réservé', 'Guide de voyage non réservé'],
    ['Retour obligatoire à la date prévue', 'Perceuse disponible', 'Livre déjà réservé'],
  ],
  listening: [
    'À qui s’adresse le conseil de prévoir du temps supplémentaire ?',
    'Aux personnes qui découvrent ce modèle', 'Aux personnes sans carte', 'À tous les visiteurs du mardi', 'Aux personnes sur liste d’attente',
    'La condition « si vous n’avez jamais utilisé ce modèle » limite le conseil aux nouveaux utilisateurs.',
  ],
  look: 'notice',
  passage: 'Objets en prêt pour sept jours. Prolongation possible une fois si personne n’a réservé l’objet. Exception : les outils électriques doivent être rapportés à la date prévue, même en l’absence de réservation. Retour au comptoir uniquement.',
  reading: [
    'Une perceuse électrique est libre la semaine prochaine. Que doit faire la personne qui la détient ?',
    'La rendre au comptoir à la date prévue', 'La garder sept jours de plus', 'La déposer dans la boîte à livres', 'Attendre une réservation',
    'La perceuse est un outil électrique. L’exception l’emporte sur la règle générale.',
  ],
  usage: [
    'La machine ___ j’ai besoin est disponible.',
    'dont', 'que', 'où',
    'On dit « avoir besoin de la machine ». Le relatif reprend le complément introduit par « de ».',
  ],
  extension: [
    'Un livre de cuisine n’est réservé par personne. Combien de temps peut durer le prêt avec une prolongation de sept jours ?',
    'Quatorze jours', 'Sept jours seulement', 'Vingt et un jours', 'Un mois',
    'La durée initiale est de sept jours. Une seule prolongation de sept jours donne quatorze jours.',
  ],
  task: 'Expliquez à une amie comment emprunter la machine à coudre pour la première fois et comment la rapporter.',
  model: 'Passe mardi avec ta carte. Comme tu ne connais pas encore ce modèle, prévois quinze minutes pour la démonstration. Le prêt dure une semaine. Si tu as besoin de plus de temps, demande une prolongation avant le retour. Pense à rendre la machine au comptoir.',
});

export const about = course.about;
export default course.lessons;

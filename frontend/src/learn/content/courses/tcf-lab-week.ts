import { tcfLab } from '../tcfLab';

const course = tcfLab('week', {
  voice: 'f',
  audio: 'Si on me proposait de travailler quatre jours au lieu de cinq, je demanderais d’abord combien d’heures. Finir à dix-neuf heures quatre soirs par semaine, quand la garderie ferme à dix-huit heures, ce serait compliqué.',
  phrase: 'Tout dépend de la répartition des horaires.',
  contrast: [
    ['Équipe A', 'Neuf heures par jour', 'Trente-six heures en quatre jours'],
    ['Équipe B', 'Huit heures par jour', 'Salaire ajusté'],
  ],
  listening: [
    'Quelle précision manque pour que la personne accepte la semaine de quatre jours ?',
    'L’amplitude de chaque journée', 'Le choix du jour de paie', 'La distance entre collègues', 'Le nombre de semaines de congé',
    'La question porte sur les heures quotidiennes, en particulier sur la sortie après la fermeture de la garderie.',
  ],
  look: 'email',
  passage: 'Notre entreprise propose deux options. L’équipe A répartirait ses trente-six heures sur quatre jours. L’équipe B passerait à trente-deux heures, toujours sur quatre jours, avec ajustement du salaire. Chaque équipe disposerait du même jour de repos.',
  reading: [
    'Que permet de comprendre cette comparaison ?',
    'Une même semaine de quatre jours peut recouvrir des durées différentes.', 'Les deux équipes gagnent exactement le même salaire.', 'Seule l’équipe B obtient un jour libre.', 'L’équipe A passe à temps partiel.',
    'Le nombre de jours ne renseigne pas à lui seul sur le volume horaire.',
  ],
  usage: [
    'Si mes journées duraient neuf heures, je ___ plus tard.',
    'finirais', 'finirai', 'finissais',
    'Pour une hypothèse, « si » suivi de l’imparfait appelle ici le conditionnel présent dans la principale.',
  ],
  extension: [
    '« Mais une journée libre, c’est toujours bon à prendre ! » Quelle réponse concède puis nuance ?',
    'Certes, mais à quel prix si chaque soirée devient impraticable ?', 'Non, aucune journée libre ne sert à rien.', 'Je ne vois pas le rapport avec le travail.', 'Je suis d’accord sur tous les points.',
    '« Certes » reconnaît un bénéfice. « Mais » ouvre l’examen de son coût.',
  ],
  task: 'La semaine de quatre jours améliore-t-elle toujours la vie des salariés ? Donnez votre avis à voix haute, illustrez-le et répondez à une objection.',
  model: 'Je serais favorable à un essai volontaire. Certes, une journée libre évite un trajet et facilite certaines démarches. Mais si le travail finit après la fermeture de la garderie, les parents doivent payer une garde supplémentaire. Je proposerais donc deux horaires au choix et un bilan après trois mois.',
});

export const about = course.about;
export default course.lessons;

import { tcfLab } from '../tcfLab';

const course = tcfLab('brief', {
  voice: 'm2',
  audio: 'Avant d’envoyer l’édition, corrigez le titre. Le conseil s’est prononcé en faveur d’une étude sur la fermeture de deux rues, et non sur la fermeture elle-même. La nuance tient en trois mots, mais elle va nous éviter bien des coups de téléphone.',
  phrase: 'L’étude a été approuvée, pas la fermeture.',
  contrast: [
    ['Acquis', 'Budget de l’étude voté', 'Enquête sur les effets prévue'],
    ['Non décidé', 'Fermeture effective des rues', 'Calendrier des travaux'],
  ],
  listening: [
    'Quelle correction la rédaction doit-elle apporter avant publication ?',
    'Préciser que le vote porte sur une étude', 'Annoncer la fermeture immédiate des deux rues', 'Remplacer deux rues par trois', 'Supprimer toute mention du vote',
    'Le conseil accepte d’étudier une mesure. Il ne se prononce pas encore sur son application.',
  ],
  look: 'article',
  passage: 'Extrait du procès-verbal. Une enveloppe a été votée pour mesurer les effets éventuels de la fermeture de deux rues sur le commerce. Une consultation suivra la remise du rapport. Aucun calendrier de travaux n’a été arrêté.',
  reading: [
    'Quel titre respecte le degré de certitude du procès-verbal ?',
    'Deux rues à l’étude, une enquête financée', 'Deux rues fermées dès le prochain trimestre', 'Les commerçants rejettent les travaux', 'La ville renonce définitivement au projet',
    'Seul le financement est acquis. La consultation est future et rien n’indique son résultat.',
  ],
  usage: [
    'Le conseil a voté le financement ___ étude préalable.',
    'd’une', 'par une', 'dont une',
    'On finance une étude. Le nom « financement » introduit son complément avec « de ».',
  ],
  extension: [
    'Que faut-il insérer avant « la fermeture » dans « La ville finance la fermeture » pour respecter le vote sur l’étude préalable ?',
    'L’étude de', 'Enfin', 'Entièrement', 'Désormais',
    'Le financement concerne l’étude de la fermeture et non sa réalisation.',
  ],
  task: 'Vous avez une minute pour rectifier un titre déjà publié. Rédigez un correctif distinguant ce qui a été voté de ce qui reste à décider.',
  model: 'Contrairement à ce que laissait entendre notre titre, le conseil a financé une étude sur les effets possibles de la fermeture de deux rues. Le rapport sera suivi d’une consultation. Aucune décision de fermeture n’a été prise et aucun calendrier de travaux n’a été fixé. Nous avons corrigé le titre de l’article.',
});

export const about = course.about;
export default course.lessons;

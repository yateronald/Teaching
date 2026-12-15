import { tcfLab } from '../tcfLab';

const course = tcfLab('phones', {
  voice: 'm2',
  audio: 'Je pensais qu’en rangeant les téléphones au début du cours, on gagnerait du temps. J’avais sous-estimé les dix minutes nécessaires pour les récupérer à la sortie. Depuis, ils restent éteints dans les sacs.',
  phrase: 'Il faut distinguer l’outil de son usage.',
  contrast: [
    ['Dépôt collectif', 'Éloigner la tentation', 'Confier son appareil en entrant'],
    ['Usage encadré', 'Consulter le dictionnaire sur demande', 'Apprendre à gérer son appareil'],
  ],
  listening: [
    'Pourquoi les téléphones restent-ils désormais dans les sacs ?',
    'La restitution collective prenait trop de temps.', 'Le cours exige une application.', 'Les élèves refusaient de les éteindre.', 'Les appareils avaient été abîmés.',
    'La personne oppose le gain de temps attendu aux dix minutes perdues à la sortie.',
  ],
  look: 'article',
  passage: 'Avis 1. Une boîte commune à l’entrée évite la tentation de consulter son téléphone et place tous les élèves sur un pied d’égalité.\n\nAvis 2. Mon téléphone me sert de dictionnaire. Apprendre à ne le sortir que sur demande me prépare mieux à travailler seul.',
  reading: [
    'Sur quoi les deux auteurs divergent-ils surtout ?',
    'La façon d’encadrer l’usage du téléphone', 'L’utilité de tout dictionnaire', 'La durée des cours', 'Le coût du matériel',
    'L’un privilégie la séparation physique, l’autre un usage encadré qui développe l’autonomie.',
  ],
  revision: [
    'Quelle phrase permet de passer de la synthèse à un avis personnel argumenté ?',
    'Pour ma part, je distinguerais les moments de recherche des débats, car les besoins diffèrent.',
    'Le premier texte évoque une boîte commune.',
    'Les deux témoignages concernent la vie scolaire.',
    'Le second auteur souhaite utiliser un dictionnaire.',
    '« Pour ma part » signale la prise de position et « car » en donne le motif. Les autres phrases relèvent de la présentation des documents.',
  ],
  usage: [
    'Bien que le téléphone ___ utile, je le range pendant les débats.',
    'soit', 'est', 'sera',
    '« Bien que » introduit une concession au subjonctif.',
  ],
  extension: [
    'Quelle phrase présente les deux avis sur les téléphones sans prendre parti ?',
    'Les uns préfèrent un dépôt commun, les autres un usage sur demande.', 'La boîte est évidemment la seule solution.', 'Les deux camps veulent interdire le dictionnaire.', 'Ceux qui refusent le dépôt manquent de discipline.',
    'Les deux positions sont attribuées sans adjectif évaluatif ni interprétation morale.',
  ],
  task: 'Pour le journal du lycée, comparez les deux avis sur le téléphone en classe, puis défendez votre propre règle.',
  model: 'Pour certains, déposer tous les téléphones à l’entrée supprimerait une source de distraction et garantirait les mêmes conditions de travail à chacun. Pour d’autres, garder son appareil à portée de main permettrait de consulter des ressources utiles tout en apprenant à maîtriser ses habitudes.\n\nJe préfère une règle qui varie selon l’activité. Pendant un débat, une seule notification suffit parfois à faire perdre le fil à toute une rangée. Les appareils devraient donc rester éteints dans les sacs. En revanche, lors de la lecture d’un texte difficile, pourquoi priver les élèves d’un dictionnaire ? Le professeur pourrait annoncer deux minutes de recherche, puis demander à chacun de partager sa découverte. Cette organisation limiterait les interruptions sans imposer la distribution de trente téléphones à chaque fin de cours.',
});

export const about = course.about;
export default course.lessons;

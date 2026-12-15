import { tcfLab } from '../tcfLab';

const course = tcfLab('museum', {
  voice: 'm2',
  audio: 'Quelle excellente idée d’ouvrir le musée gratuitement le premier lundi du mois ! Il ne reste plus qu’à convaincre mon employeur de fermer lui aussi ce jour-là. Plus sérieusement, la mesure attirerait sans doute un public nouveau si elle s’appliquait au moins une fois le week-end.',
  phrase: 'Encore faut-il pouvoir se libérer.',
  contrast: [
    ['Ironie', 'Quelle excellente idée !', 'Convaincre mon employeur de fermer'],
    ['Proposition sérieuse', 'Tester un dimanche gratuit', 'Viser un public nouveau'],
  ],
  listening: [
    'Que vise l’éloge initial de la gratuité au musée ?',
    'Le décalage entre l’intention et les horaires', 'La générosité de l’employeur', 'La qualité des expositions', 'La fréquence excessive des visites',
    'La demande absurde de fermer l’entreprise révèle l’ironie. « Plus sérieusement » marque le retour à une proposition réelle.',
  ],
  look: 'article',
  passage: 'Le musée se félicite du doublement des entrées les lundis gratuits. Or, sur l’ensemble du mois, leur nombre n’a guère varié. Plusieurs habitués reconnaissent simplement avoir décalé leur visite. Le directeur persiste à parler de démocratisation, sans pouvoir préciser qui franchit désormais la porte pour la première fois.',
  reading: [
    'Quelle donnée manque pour étayer le propos du directeur ?',
    'La part de nouveaux publics parmi les visiteurs', 'Le nombre de lundis dans le calendrier', 'Le prix des expositions temporaires', 'La durée moyenne d’une visite guidée',
    'Un déplacement des visites suffit à gonfler un chiffre quotidien. Pour parler de démocratisation, il faut savoir quels publics sont touchés.',
  ],
  usage: [
    'La fréquentation du lundi a doublé sans que celle du mois ___.',
    'augmente', 'augmente-t-elle', 'augmentera',
    'La locution « sans que » appelle le subjonctif. Elle met ici en relief deux évolutions différentes.',
  ],
  extension: [
    'Quelle expression signale que la personne abandonne le ton ironique sur le musée ?',
    'Plus sérieusement', 'Excellente idée', 'Mon employeur', 'Ce jour-là',
    'Le changement de ton sépare la fausse approbation de la proposition de week-end.',
  ],
  task: 'Répondez au directeur. Distinguez un succès de fréquentation d’un réel élargissement du public et proposez un moyen de le vérifier.',
  model: 'Le succès des lundis gratuits mérite d’être salué. Il serait toutefois prématuré d’en déduire que le musée attire de nouveaux publics. Les habitués peuvent simplement avoir reporté leur visite. Pourquoi ne pas alterner lundis et dimanches gratuits pendant trois mois et demander anonymement aux visiteurs s’il s’agit de leur première venue ? On mesurerait alors autre chose qu’un déplacement dans le calendrier.',
});

export const about = course.about;
export default course.lessons;

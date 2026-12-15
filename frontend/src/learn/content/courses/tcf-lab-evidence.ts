import { tcfLab } from '../tcfLab';

const course = tcfLab('evidence', {
  voice: 'f2',
  audio: 'Ce n’est pas tant le chiffre avancé qui me gêne que la discrétion avec laquelle on en a changé le dénominateur. L’an dernier, on interrogeait tous les inscrits. Cette année, seuls les participants assidus ont été sollicités. Belle progression, assurément, si l’on consent à oublier qui manque à l’appel.',
  phrase: 'Le périmètre de l’enquête a changé.',
  contrast: [
    ['Établi', 'Écart numérique de dix-huit points', 'Seuil de neuf séances cette année'],
    ['Non démontré', 'Hausse générale de la satisfaction', 'Effet causal de l’assiduité'],
  ],
  listening: [
    'Que met en cause la dernière remarque sur la progression ?',
    'La comparabilité des populations interrogées', 'La méthode de calcul d’un pourcentage en général', 'La présence de tous les inscrits cette année', 'L’absence de toute progression possible',
    'Le chiffre peut être juste pour chaque groupe. L’ironie vise le passage injustifié de deux taux à une conclusion sur la même population.',
  ],
  look: 'article',
  passage: 'L’an dernier, 64 % des inscrits se déclaraient satisfaits. Cette année, 82 % des participants ayant assisté à au moins neuf séances donnent cet avis. Le rapport conclut que la satisfaction de l’ensemble des inscrits a progressé de dix-huit points. Les réponses des autres participants n’ont pas été recueillies.',
  reading: [
    'Quel énoncé reste défendable sans hypothèse supplémentaire ?',
    'Cette année, 82 % des participants assidus se déclarent satisfaits.', 'La satisfaction de tous les inscrits atteint 82 %.', 'Les absents sont nécessairement mécontents.', 'L’assiduité a fait progresser la satisfaction de dix-huit points.',
    'Les données portent uniquement sur le groupe assidu cette année. Elles ne permettent ni une généralisation ni une inférence causale.',
  ],
  usage: [
    'On ne saurait conclure à une hausse ___ disposer de données comparables.',
    'sans', 'afin de', 'à force de',
    '« Ne saurait… sans » énonce une condition nécessaire. Il ne garantit pas qu’une hausse sera établie.',
  ],
  extension: [
    'Quelle comparaison réduirait le biais de sélection dans le rapport de satisfaction ?',
    'Appliquer le même seuil d’assiduité aux deux années', 'Arrondir les pourcentages à l’unité', 'Augmenter uniquement le nombre de sondés assidus', 'Remplacer l’écart en points par un taux de croissance',
    'Reconstituer deux groupes comparables traite le changement de périmètre. Un calcul différent laisserait le biais intact.',
  ],
  task: 'Réécrivez la conclusion du rapport en distinguant la soustraction exacte de l’inférence injustifiée. Indiquez quelle comparaison vous demanderiez.',
  model: 'L’écart arithmétique entre les deux taux publiés est bien de dix-huit points. Il ne mesure toutefois pas une évolution de la satisfaction générale, puisque seuls les participants assidus ont été interrogés cette année. Demandons le taux correspondant, l’an dernier, aux personnes ayant elles aussi suivi au moins neuf séances. Cette comparaison éclairerait l’évolution au sein de ce groupe, sans autoriser de conclusion sur l’ensemble des inscrits.',
});

export const about = course.about;
export default course.lessons;

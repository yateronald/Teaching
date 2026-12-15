import { tcfLab } from '../tcfLab';

const course = tcfLab('memory', {
  voice: 'f2',
  audio: 'On me demande souvent combien de familles ont protesté. Je peux vous dire combien de lettres le secrétariat a jugé bon de conserver. Confondre ces deux réponses, ce serait prêter à l’archiviste une neutralité dont il ne s’est jamais réclamé.',
  phrase: 'Ce qui subsiste témoigne aussi du tri.',
  contrast: [
    ['Trace disponible', 'La note du directeur', 'Les critères suggérés par le mot « digne »'],
    ['Quantité impossible à établir', 'Nombre de familles ayant protesté', 'Nombre de lettres écartées'],
  ],
  listening: [
    'Quelle substitution la personne refuse-t-elle d’opérer ?',
    'Prendre le nombre de lettres conservées pour celui des familles mobilisées', 'Remplacer les archives écrites par des entretiens', 'Confondre les familles avec le personnel du secrétariat', 'Dater les lettres d’après leur classement',
    'La question porte sur des familles. La réponse disponible porte sur des documents sélectionnés, deux unités distinctes.',
  ],
  look: 'page',
  passage: 'De la première grève, le fonds ne livre qu’une note du directeur, soulagé de n’avoir reçu « aucune plainte digne d’être versée au dossier ». Les guillemets importent davantage que le chiffre. Avant même que l’historien ouvre le carton, quelqu’un a fixé le seuil au-dessous duquel une plainte cesse de compter. Le silence de la boîte est, en somme, une prise de parole.',
  reading: [
    'Comment comprendre la dernière formule ?',
    'L’absence de pièces renseigne sur les critères de l’institution qui les a triées.', 'Les grévistes ont explicitement approuvé la direction.', 'Le directeur a détruit tous les dossiers de grève.', 'La grève n’a donné lieu à aucune expression de mécontentement.',
    '« Digne » révèle une sélection. L’absence devient un indice de cette sélection, sans permettre d’en déduire le nombre de plaintes écartées.',
  ],
  usage: [
    'Pour peu que le seuil de sélection ___ varié, la comparaison devient fragile.',
    'ait', 'a', 'aurait',
    '« Pour peu que » introduit une condition minimale au subjonctif. Le passé présente la variation comme antérieure.',
  ],
  extension: [
    'Quel terme de la note administrative atteste le plus nettement un jugement de valeur ?',
    'Digne', 'Reçu', 'Dossier', 'Plainte',
    '« Digne » implique une hiérarchie préalable entre des documents jugés recevables et les autres.',
  ],
  task: 'Proposez une légende pour une exposition d’archives. Faites apparaître la différence entre absence de plainte et absence de trace, puis indiquez une piste de vérification.',
  model: 'Ce carton ne contient aucune lettre de plainte. La note du directeur révèle toutefois que les courriers étaient sélectionnés selon des critères dont nous ignorons le détail. Le vide observé documente donc une pratique administrative davantage qu’il ne mesure la satisfaction des familles. Des copies conservées par les expéditeurs permettraient peut-être de retrouver des plaintes que le secrétariat n’a pas jugées dignes de rejoindre le dossier.',
});

export const about = course.about;
export default course.lessons;

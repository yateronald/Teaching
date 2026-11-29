import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-assessment-criteria",
  level: "B2",
  title: ["Making grading criteria explicit","Expliciter des critères d’évaluation"],
  objective: ["Clarify what counts as evidence in an assessment rubric.","Précisez ce qui constitue une preuve dans une grille d’évaluation."],
  language: ["Rendre explicite makes an implicit expectation clear. Être évalué sur names a criterion.","Rendre explicite clarifie une attente implicite. Être évalué sur introduit un critère."],
  models: [["La présentation est évaluée sur la clarté du raisonnement.","The presentation is graded on clarity of reasoning."],["Il faut [rendre explicite] le lien entre l’exemple et la conclusion.","The link between the example and the conclusion must be made explicit."]],
  passage: ["La grille valorise la sélection des sources, mais aussi ce que vous en faites. Une liste fournie ne compense pas l’absence de comparaison entre les points de vue.","The rubric rewards both the choice of sources and what you do with them. A long bibliography cannot make up for failing to compare the perspectives."],
  question: ["What does the evaluator value beyond the choice of sources?","Que valorise l’évaluation au-delà du choix des sources ?"],
  options: ["La comparaison des points de vue.","La longueur de la bibliographie.","Le recours à une source unique."],
});

export { about };
export default lessons;

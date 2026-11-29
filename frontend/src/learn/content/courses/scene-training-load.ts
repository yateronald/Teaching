import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-training-load",
  level: "B2",
  title: ["Revising a training plan","Adapter la charge d’entraînement"],
  objective: ["Explain why a training plan needs adjusting and propose a change.","Expliquez pourquoi un plan d’entraînement doit évoluer et proposez une adaptation."],
  language: ["Quitte à accepts a possible downside. Mieux vaut ranks the available choices.","Quitte à introduit un inconvénient que l’on accepte. Mieux vaut aide à hiérarchiser les options."],
  models: [["Mieux vaut maintenir deux séances faciles cette semaine.","It’s better to keep two easy sessions this week."],["Réduisons la distance, [quitte à] reporter la sortie longue.","Let’s cut the distance, even if it means postponing the long run."]],
  passage: ["Les chronos se sont améliorés, mais les coureurs récupèrent moins vite. L’entraîneuse garde trois séances, dont une seule à forte intensité. Elle veut revoir le bilan dans quinze jours.","Times improved, but runners are recovering more slowly. The coach is keeping three sessions, only one of them high intensity. She wants to review things in two weeks."],
  question: ["What does the coach change immediately?","Que change l’entraîneuse dans l’immédiat ?"],
  options: ["La part des séances intenses.","Le nombre total de séances.","La date de la prochaine course."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-mental-load",
  level: "B2",
  title: ["Sharing the work of planning","Partager le travail d’organisation"],
  objective: ["Explain the difference between doing a task and managing it.","Expliquez la différence entre exécuter une tâche et la gérer."],
  language: ["Ne se limite pas à broadens the scope. Prendre en charge includes responsibility for follow-through.","Ne se limite pas à élargit le périmètre. Prendre en charge implique le suivi de la tâche."],
  models: [["La préparation du repas ne se limite pas à la cuisine.","Getting a meal ready goes beyond cooking."],["Je peux [prendre en charge] la liste et les courses cette semaine.","I can handle the shopping list and the shopping this week."]],
  passage: ["L’un fait volontiers les courses dès qu’on lui donne la liste. Ce que l’autre souhaite répartir, c’est le travail qui précède : vérifier les placards, décider des menus et établir cette liste.","One person will happily shop as soon as they have the list. The other wants to share the work that comes first, including checking the cupboards, deciding on meals and making that list."],
  question: ["Which work is being discussed?","Quel travail cherche-t-on à répartir ?"],
  options: ["La planification en amont.","La cuisson des plats.","Le choix du supermarché."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-group-grade",
  level: "B2",
  title: ["Making group grading fairer","Rendre une note de groupe plus équitable"],
  objective: ["Compare a collective outcome with an individual contribution.","Comparez un résultat collectif et une contribution individuelle."],
  language: ["À parts égales describes equal shares. Prendre en compte means factoring something into a decision.","À parts égales indique une répartition égale. Prendre en compte signifie intégrer un élément dans une décision."],
  models: [["Le rendu final crée une note commune.","The final submission receives a shared grade."],["Il faut aussi [prendre en compte] les contributions individuelles.","Individual contributions should be taken into account too."]],
  passage: ["Le groupe recevra une note pour le dossier et chacun remettra une courte note sur les choix dont il était responsable. On évalue ainsi le résultat et le travail qui l’a rendu possible.","The group will receive a grade for its report, and everyone will submit a short note about the choices they were responsible for. That way we assess both the result and the work behind it."],
  question: ["What complements the group grade?","Qu’est-ce qui complète la note collective ?"],
  options: ["Une note individuelle expliquant ses choix.","Un vote public entre les équipes.","Une deuxième note identique pour tout le monde."],
});

export { about };
export default lessons;

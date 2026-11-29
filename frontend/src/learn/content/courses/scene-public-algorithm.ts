import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-public-algorithm",
  level: "B2",
  title: ["Asking about an allocation tool","Questionner un outil de répartition"],
  objective: ["Ask for a concrete explanation of how a public allocation tool is assessed.","Demandez une explication concrète sur l’évaluation d’un outil de répartition."],
  language: ["Selon quels critères asks for grounds. Rendre compte de calls for an explanation supported by evidence.","Selon quels critères demande les fondements. Rendre compte de exige une explication étayée."],
  models: [["Selon quels critères les demandes sont-elles classées ?","What criteria are the requests ranked by?"],["Le bilan doit [rendre compte des] écarts entre quartiers.","The report needs to account for differences between neighbourhoods."]],
  passage: ["Le délai médian a baissé, mais certains quartiers attendent davantage. Avant de pérenniser l’outil, nous publierons les délais quartier par quartier.","The median waiting time has fallen, but some neighbourhoods are waiting longer. Before adopting the tool permanently, we’ll publish the wait times by neighbourhood."],
  question: ["What data will be published?","Quelles données seront publiées ?"],
  options: ["Les délais par quartier.","Uniquement le délai médian.","Les noms des demandeurs."],
});

export { about };
export default lessons;

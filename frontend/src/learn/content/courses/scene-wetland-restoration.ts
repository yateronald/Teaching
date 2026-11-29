import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-wetland-restoration",
  level: "B2",
  title: ["Restoring a wetland","Restaurer une zone humide"],
  objective: ["Compare evidence with an initial ecological objective.","Comparez des observations à un objectif écologique initial."],
  language: ["Par rapport à marks the reference point for a comparison. En deçà de means below an expectation.","Par rapport à donne le repère d’une comparaison. En deçà de indique un résultat inférieur aux attentes."],
  models: [["Le niveau de l’eau a monté par rapport au printemps dernier.","Water levels rose compared with last spring."],["Le retour des oiseaux reste [en deçà des] attentes.","Bird recovery remains below expectations."]],
  passage: ["Les premières mares ont retenu davantage d’eau. Le suivi des oiseaux en revanche n’a duré qu’un mois, trop peu pour conclure à un effet durable.","The first ponds retained more water. Bird monitoring, however, lasted only a month, too little to draw a conclusion about any lasting impact."],
  question: ["Why is a lasting effect on birds uncertain?","Pourquoi l’effet durable sur les oiseaux reste-t-il incertain ?"],
  options: ["Le suivi a été trop court.","Les mares n’ont pas retenu d’eau.","Les objectifs ont été abandonnés."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-first-aid-desk",
  level: "A1",
  title: ["Asking for a plaster","Demander un pansement"],
  objective: ["Name a minor need at an event first-aid desk.","Formulez une demande simple au poste de secours."],
  language: ["Avoir besoin de states a need. J’ai mal à locates discomfort.","Avoir besoin de exprime un besoin. J’ai mal à localise une douleur."],
  models: [["J’ai mal au talon.","My heel hurts."],["J’ai besoin [d’un] pansement.","I need a plaster."]],
  passage: ["Le poste de secours est derrière le stand d’eau. Le bénévole peut vous donner un pansement.","The first-aid station is behind the water stand. The volunteer can give you a plaster."],
  question: ["Where is the first-aid station?","Où est le poste de secours ?"],
  options: ["Derrière le stand d’eau.","Devant le stand d’eau.","À la sortie du parking."],
});

export { about };
export default lessons;

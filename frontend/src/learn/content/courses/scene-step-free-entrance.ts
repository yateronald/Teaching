import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-step-free-entrance",
  level: "A2",
  title: ["Finding a step-free entrance","Trouver une entrée sans marches"],
  objective: ["Ask for a route that avoids stairs.","Demandez un itinéraire sans escalier."],
  language: ["Sans labels something absent. Contourner means going around a place or object.","Sans indique ce qui est absent. Contourner signifie passer autour d’un lieu ou d’un obstacle."],
  models: [["Y a-t-il une entrée sans marches ?","Is there a step-free entrance?"],["Vous pouvez [contourner] le bâtiment à droite.","You can go around the building on the right."]],
  passage: ["Le passage par la cour est fermé aujourd’hui. L’entrée sans marches se trouve côté jardin et son interphone fonctionne.","The way through the courtyard is closed today. The step-free entrance is on the garden side, and its intercom works."],
  question: ["Which entrance should the visitor use?","Quelle entrée faut-il prendre ?"],
  options: ["Celle côté jardin.","Celle de la cour.","L’entrée avec les marches."],
});

export { about };
export default lessons;

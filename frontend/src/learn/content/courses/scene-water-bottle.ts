import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-water-bottle",
  level: "A1",
  title: ["Refilling a bottle","Remplir sa gourde"],
  objective: ["Ask where to refill a bottle.","Demandez où remplir votre gourde."],
  language: ["Où est asks where something is. Près de locates it nearby.","Où est demande un lieu. Près de situe un objet à proximité."],
  models: [["Où est la fontaine à eau ?","Where is the water fountain?"],["Elle est [près de] l’entrée.","It’s near the entrance."]],
  passage: ["Il y a une fontaine à gauche de l’escalier. Celle de l’entrée est fermée.","There is a fountain to the left of the stairs. The one by the entrance is closed."],
  question: ["Where is the working fountain?","Où est la fontaine en service ?"],
  options: ["À gauche de l’escalier.","Près de l’entrée.","À droite de l’escalier."],
});

export { about };
export default lessons;

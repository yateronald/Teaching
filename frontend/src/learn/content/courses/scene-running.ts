import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-running",
  level: "A2",
  title: ["Race day in the rain","La course sous la pluie"],
  objective: ["Confirm where to collect a race bib and what to bring.","Vérifiez où retirer votre dossard et quoi apporter."],
  language: ["Retirer son dossard means to collect it. Se munir de is common in written instructions.","Retirer son dossard veut dire aller le chercher. Se munir de est fréquent dans les consignes écrites."],
  models: [["Je viens retirer mon dossard.","I’m here to collect my race bib."],["Pensez à [apporter] une pièce d’identité.","Remember to bring identification."]],
  passage: ["À cause de la pluie, le retrait des dossards se fait au gymnase. Une pièce d’identité suffit. Le départ reste devant la mairie.","Because of the rain, bib pickup is in the gym. An ID is enough. The start remains in front of town hall."],
  question: ["Where is bib pickup?","Où se fait le retrait des dossards ?"],
  options: ["Au gymnase.","Devant la mairie.","Sur la ligne de départ."],
});

export { about };
export default lessons;

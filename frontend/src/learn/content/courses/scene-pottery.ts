import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-pottery",
  level: "A1",
  title: ["My first clay bowl","Mon premier bol en argile"],
  objective: ["Ask for a tool and follow a simple workshop instruction.","Demandez un outil et suivez une consigne d’atelier."],
  language: ["Je peux + infinitive asks permission. Un peu de comes before an uncounted quantity.","Je peux + infinitif demande la permission. Un peu de précède une quantité non comptée."],
  models: [["Je peux prendre cette éponge ?","Can I take this sponge?"],["Il me faut [un peu d’]eau.","I need a little water."]],
  passage: ["Posez votre bol sur la table. Lissez le bord avec une éponge humide. Ne le mettez pas encore au four.","Put your bowl on the table. Smooth the rim with a damp sponge. Don’t put it in the kiln yet."],
  question: ["What should you use on the rim?","Que faut-il utiliser sur le bord ?"],
  options: ["Une éponge humide.","Un pinceau sec.","Une règle."],
});

export { about };
export default lessons;

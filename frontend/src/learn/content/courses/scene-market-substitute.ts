import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-market-substitute",
  level: "A2",
  title: ["Choosing a substitute at the market","Choisir un autre fruit au marché"],
  objective: ["Ask what can replace an ingredient and compare flavours.","Demandez quel produit peut remplacer un ingrédient et comparez les saveurs."],
  language: ["À la place de presents a substitute. Moins… que forms a comparative.","À la place de présente un remplacement. Moins… que forme un comparatif."],
  models: [["Qu’est-ce que je peux prendre à la place des poires ?","What can I buy instead of pears?"],["Ces pommes sont [moins] sucrées que les pêches.","These apples are less sweet than the peaches."]],
  passage: ["Je n’ai plus de poires. Si vous cherchez un fruit un peu acidulé pour la tarte, prenez ces pommes. Les pêches sont plus sucrées.","I’m out of pears. If you want a slightly tart fruit for the pie, take these apples. The peaches are sweeter."],
  question: ["What does the seller suggest for a tart with a tangy flavour?","Que conseille le vendeur pour une tarte un peu acidulée ?"],
  options: ["Des pommes.","Des pêches.","Des poires."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-library-print",
  level: "A1",
  title: ["Printing at the library","Imprimer à la bibliothèque"],
  objective: ["Ask how to print a page and pay for it.","Demandez comment imprimer une page et la payer."],
  language: ["Est-ce que introduces a yes-or-no question. En noir et blanc names the print mode.","Est-ce que introduit une question fermée. En noir et blanc indique le mode d’impression."],
  models: [["Est-ce que je peux imprimer ici ?","Can I print here?"],["Je voudrais une page [en noir et blanc].","I would like one page in black and white."]],
  passage: ["Pour une page, il faut dix centimes. Payez à l’accueil, puis prenez votre feuille près de l’imprimante.","One page costs ten cents. Pay at reception, then collect your page by the printer."],
  question: ["Where do you pay?","Où faut-il payer ?"],
  options: ["À l’accueil.","Près de l’imprimante.","À la sortie."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-cafe-bill",
  level: "A1",
  title: ["Splitting the café bill","Partager l’addition au café"],
  objective: ["Ask for the bill and pay separately.","Demandez l’addition et payez séparément."],
  language: ["Séparément is an adverb. Par carte names the means of payment.","Séparément est un adverbe. Par carte indique le moyen de paiement."],
  models: [["L’addition, s’il vous plaît.","The bill, please."],["On peut payer [séparément] ?","Can we pay separately?"]],
  passage: ["Vous pouvez payer chacun votre boisson. Si vous payez par carte, venez au comptoir.","You can each pay for your own drink. If you’re paying by card, come to the counter."],
  question: ["Where should card payments be made?","Où faut-il payer par carte ?"],
  options: ["Au comptoir.","À table.","À la terrasse."],
});

export { about };
export default lessons;

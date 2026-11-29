import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-class-supplies",
  level: "A1",
  title: ["Borrowing a pen in class","Emprunter un stylo en cours"],
  objective: ["Ask a classmate for an item and offer an alternative.","Demandez un objet à un camarade et proposez une autre solution."],
  language: ["Tu as… ? is a direct informal question. Je te prête can introduce an offer.","Tu as… ? est une question familière directe. Je te prête permet de proposer un prêt."],
  models: [["Tu as un stylo bleu ?","Do you have a blue pen?"],["Je te [prête] mon crayon si tu veux.","I’ll lend you my pencil if you like."]],
  passage: ["Je n’ai pas de stylo bleu. Je peux te prêter un stylo noir. Le crayon est à Nadia.","I don’t have a blue pen. I can lend you a black one. The pencil belongs to Nadia."],
  question: ["What can the classmate lend?","Que peut prêter le camarade ?"],
  options: ["Un stylo noir.","Un stylo bleu.","Le crayon de Nadia."],
});

export { about };
export default lessons;

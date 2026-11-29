import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-borrow-umbrella",
  level: "A1",
  title: ["Borrowing an umbrella","Emprunter un parapluie"],
  objective: ["Make and accept a simple offer between neighbours.","Faites et acceptez une offre simple entre voisins."],
  language: ["Prêter means to lend. Emprunter means to borrow.","Prêter décrit le geste de la personne qui donne pour un temps. Emprunter décrit celui de la personne qui reçoit."],
  models: [["Tu veux mon parapluie ?","Do you want my umbrella?"],["Je peux t’[emprunter] le tien ?","Can I borrow yours?"]],
  passage: ["Prends le parapluie bleu. Rapporte-le ce soir, s’il te plaît. Le noir est à ma sœur.","Take the blue umbrella. Please bring it back tonight. The black one belongs to my sister."],
  question: ["Which umbrella is offered?","Quel parapluie la personne propose-t-elle ?"],
  options: ["Le bleu.","Le noir.","Les deux."],
});

export { about };
export default lessons;

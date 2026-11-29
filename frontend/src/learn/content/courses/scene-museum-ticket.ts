import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-museum-ticket",
  level: "A1",
  title: ["Two tickets to the museum","Deux places pour le musée"],
  objective: ["Ask the price and buy museum admission.","Demandez le prix et achetez des billets au musée."],
  language: ["Use pour to say who a ticket is for.","Employez pour pour préciser à qui est destiné le billet."],
  models: [["Bonjour, deux places pour l’exposition, s’il vous plaît.","Hello, two tickets for the exhibition, please."],["C’est combien [pour] un enfant ?","How much is it for a child?"]],
  passage: ["L’entrée coûte huit euros. C’est gratuit pour les moins de douze ans. Le vestiaire est à droite.","Admission is eight euros. It’s free for children under twelve. The cloakroom is on the right."],
  question: ["Who can visit for free?","Qui peut entrer gratuitement ?"],
  options: ["Un enfant de dix ans.","Une personne de quinze ans.","Tous les visiteurs."],
});

export { about };
export default lessons;

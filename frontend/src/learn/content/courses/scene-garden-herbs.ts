import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-garden-herbs",
  level: "A1",
  title: ["Mint from the garden","De la menthe du jardin"],
  objective: ["Offer herbs and ask how much someone wants.","Proposez des herbes et demandez quelle quantité la personne veut."],
  language: ["De la and du introduce an unspecified amount. Un peu de indicates a small amount.","De la et du introduisent une quantité non précisée. Un peu de indique une petite quantité."],
  models: [["Vous voulez de la menthe ?","Would you like some mint?"],["Je prends [un peu de] persil.","I’ll take a little parsley."]],
  passage: ["Je veux bien du persil pour la soupe. J’ai déjà de la menthe à la maison.","I’d like some parsley for the soup. I already have mint at home."],
  question: ["Which herb does the person accept?","Quelle herbe la personne accepte-t-elle ?"],
  options: ["Du persil.","De la menthe.","Du basilic."],
});

export { about };
export default lessons;

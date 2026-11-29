import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-delivery-slip",
  level: "A2",
  title: ["Checking a delivery","Vérifier un bon de livraison"],
  objective: ["Tell a delivery driver what is missing before signing.","Signalez ce qui manque au livreur avant de signer."],
  language: ["Il manque + noun reports something absent. Avant de + infinitive places an action before another.","Il manque + nom signale une absence. Avant de + infinitif situe une action avant une autre."],
  models: [["Il manque un carton sur les quatre.","One of the four boxes is missing."],["Je vérifie le contenu [avant de] signer.","I check the contents before signing."]],
  passage: ["Nous avons reçu les quatre cartons, mais l’un est ouvert et il manque deux articles. Je note l’écart sur le bon avant de le signer.","We received all four boxes, but one is open and two items are missing. I’ll note the discrepancy on the slip before signing it."],
  question: ["What is missing in the message?","Que manque-t-il dans ce message ?"],
  options: ["Deux articles.","Un carton entier.","Le bon de livraison."],
});

export { about };
export default lessons;

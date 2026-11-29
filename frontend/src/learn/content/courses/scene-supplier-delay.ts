import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-supplier-delay",
  level: "B2",
  title: ["Responding to a supplier delay","Réagir à un retard fournisseur"],
  objective: ["Negotiate an interim solution during a supply delay.","Négociez une solution provisoire en cas de retard fournisseur."],
  language: ["Dans l’immédiat highlights a short-term action. À défaut introduces a fallback.","Dans l’immédiat annonce une mesure à court terme. À défaut introduit une solution de repli."],
  models: [["Dans l’immédiat, nous pouvons livrer la moitié du lot.","For now we can deliver half the batch."],["[À défaut] de livraison vendredi, le client acceptera un envoi partiel.","If delivery on Friday is impossible, the customer will accept a partial shipment."]],
  passage: ["Le lot complet arrivera mardi. Nous avions proposé un produit de substitution, mais le client préfère garder la référence initiale, quitte à recevoir deux envois.","The full batch will arrive Tuesday. We offered a replacement, but the client prefers keeping the original SKU, even if that means two shipments."],
  question: ["What matters most to the client?","Qu’est-ce qui compte surtout pour le client ?"],
  options: ["Garder la référence initiale.","Recevoir un seul colis.","Changer de produit."],
});

export { about };
export default lessons;

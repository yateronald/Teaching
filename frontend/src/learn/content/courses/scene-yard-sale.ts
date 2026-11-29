import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-yard-sale",
  level: "A2",
  title: ["Asking about a secondhand chair","Se renseigner sur une chaise d’occasion"],
  objective: ["Ask about the condition and price of a secondhand item.","Posez des questions sur l’état et le prix d’un objet d’occasion."],
  language: ["En bon état describes condition. Faire un prix means offering a discount.","En bon état décrit l’état d’un objet. Faire un prix signifie consentir une réduction."],
  models: [["Le dossier est en bon état.","The chair back is in good condition."],["Vous pouvez me [faire un prix] si je prends les deux ?","Could you do me a deal if I take both?"]],
  passage: ["Une chaise coûte douze euros. Je peux faire vingt euros pour les deux, mais celle de gauche a un pied un peu rayé.","One chair costs twelve euros. I can do twenty for both, but the one on the left has a slightly scratched leg."],
  question: ["How much are the two chairs together?","Combien coûtent les deux chaises ensemble ?"],
  options: ["Vingt euros.","Vingt-quatre euros.","Douze euros."],
});

export { about };
export default lessons;

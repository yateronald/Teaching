import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-reusable-canteen",
  level: "B2",
  title: ["Returnable canteen containers","Des boîtes réutilisables à la cantine"],
  objective: ["Explain the practical conditions of a deposit scheme.","Expliquez les modalités d’un système de consigne."],
  language: ["En échange de introduces what is provided in return. À compter de gives a starting date.","En échange de introduit la contrepartie. À compter de fixe un point de départ."],
  models: [["On vous rembourse la consigne en échange de la boîte vide.","We refund the deposit in exchange for the empty container."],["Le système s’applique [à compter du] lundi de la rentrée.","The scheme starts on the first Monday back."]],
  passage: ["Les boîtes prises le midi peuvent être rendues à n’importe quel comptoir du réseau. Gardez le reçu uniquement si vous voulez récupérer la consigne en espèces.","Lunchtime containers can be returned to any counter in the network. Keep the receipt only if you want the deposit back in cash."],
  question: ["When is the receipt necessary?","Quand faut-il garder le reçu ?"],
  options: ["Pour être remboursé en espèces.","Pour rendre la boîte.","Pour emprunter la boîte suivante."],
});

export { about };
export default lessons;

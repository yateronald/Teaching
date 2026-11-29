import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-bakery-prices",
  level: "B2",
  title: ["Explaining a bakery price rise","Expliquer une hausse de prix en boulangerie"],
  objective: ["Explain a price increase clearly and acknowledge its effect.","Expliquez une hausse de prix et reconnaissez son effet sur la clientèle."],
  language: ["Répercuter une hausse means passing on rising costs. En partie limits how much.","Répercuter une hausse signifie la transmettre au client. En partie en limite l’ampleur."],
  models: [["Le prix de la farine a augmenté depuis janvier.","The price of flour has risen since January."],["Nous ne répercutons la hausse qu’[en partie].","We are only passing on part of the increase."]],
  passage: ["Le tarif de la baguette augmente de dix centimes. Le prix du sandwich reste identique, car sa garniture et son emballage ont été renégociés.","A baguette will cost ten cents more. The sandwich price will stay the same because the costs of its filling and packaging were renegotiated."],
  question: ["Which product keeps its price?","Quel produit garde le même prix ?"],
  options: ["Le sandwich.","La baguette.","La farine."],
});

export { about };
export default lessons;

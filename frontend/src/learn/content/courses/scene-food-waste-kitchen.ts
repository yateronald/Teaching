import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-food-waste-kitchen",
  level: "B1",
  title: ["Finding a use for leftover portions","Trouver un débouché pour les portions restantes"],
  objective: ["Report what can be redistributed and explain an exception.","Indiquez ce qui peut être redistribué et expliquez une exception."],
  language: ["Encore emballé describes an unopened item. Mettre de côté means to set aside.","Encore emballé décrit un produit à l’emballage intact. Mettre de côté signifie réserver."],
  models: [["On met de côté les portions intactes.","We’re setting the untouched portions aside."],["Les desserts sont [encore] emballés.","The desserts are still packaged."]],
  passage: ["Il reste six desserts emballés et deux portions servies qui sont revenues en cuisine. L’association prend les desserts et refuse les portions déjà servies.","There are six packaged desserts and two portions that were served and came back to the kitchen. The charity will take the desserts and declines the portions already served."],
  question: ["Which items will be collected?","Quels produits seront récupérés ?"],
  options: ["Les six desserts emballés.","Les deux portions revenues en cuisine.","Les huit portions."],
});

export { about };
export default lessons;

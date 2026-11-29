import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-seasonal-menu",
  level: "C1",
  title: ["Planning a seasonal menu","Composer une carte de saison"],
  objective: ["Justify a menu change while preserving the intent of the original dish.","Justifiez un changement de carte en conservant l’intention du plat initial."],
  language: ["À défaut de introduces an unavailable ingredient. Se prêter à describes suitability.","À défaut de introduit un produit indisponible. Se prêter à indique qu’un produit convient à un usage."],
  models: [["Le céleri-rave se prête bien à une cuisson lente.","Celeriac works well with slow cooking."],["[À défaut de] poireaux, nous proposerons du fenouil braisé.","If leeks are unavailable, we’ll offer braised fennel."]],
  passage: ["Le gel a réduit la livraison. Plutôt que d’acheter des poireaux hors saison, la cheffe retient un légume local au goût différent mais qui supporte la même cuisson. Elle adapte l’assaisonnement en conséquence.","Frost reduced the delivery. Instead of buying out-of-season leeks, the chef chooses a local vegetable that tastes different but works with the same cooking method. She adjusts the seasoning accordingly."],
  question: ["What aspect of the original dish is preserved?","Quel aspect du plat initial est conservé ?"],
  options: ["Le mode de cuisson.","Le goût exact du légume.","Le même assaisonnement."],
});

export { about };
export default lessons;

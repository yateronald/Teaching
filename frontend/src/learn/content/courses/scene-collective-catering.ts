import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-collective-catering",
  level: "B2",
  title: ["Buying for a school canteen","Acheter pour une cantine scolaire"],
  objective: ["Balance a purchasing goal with delivery constraints.","Conciliez un objectif d’achat et des contraintes de livraison."],
  language: ["Dans la mesure du possible expresses a preference subject to feasibility.","Dans la mesure du possible exprime une préférence soumise aux circonstances."],
  models: [["Nous privilégions les producteurs du secteur dans la mesure du possible.","We favour local producers where feasible."],["Les livraisons doivent arriver [au plus tard] à sept heures.","Deliveries must arrive by seven at the latest."]],
  passage: ["Deux producteurs locaux ont répondu. L’un ne peut livrer qu’après le service, l’autre à six heures et demie. Les prix sont identiques. La cantine retient la seconde offre.","Two local growers responded. One can only deliver after service, while the other can deliver at six thirty. The prices are the same. The canteen chooses the second offer."],
  question: ["Why did the canteen choose the second offer?","Pourquoi la cantine a-t-elle retenu la seconde offre ?"],
  options: ["L’horaire est compatible avec le service.","Le prix est inférieur.","Les légumes viennent de plus loin."],
});

export { about };
export default lessons;

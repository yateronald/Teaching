import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-carbon-claims",
  level: "C2",
  title: ["Interpreting a carbon claim","Examiner une promesse carbone"],
  objective: ["Identify which stages a company includes in a carbon comparison.","Repérez les étapes incluses dans une comparaison d’émissions."],
  language: ["À périmètre constant requires matching boundaries. Soustraire changes a figure rather than the emissions themselves.","À périmètre constant suppose un champ de comparaison identique. Soustraire modifie un chiffre, sans supprimer les émissions elles-mêmes."],
  models: [["La comparaison n’a de sens qu’à périmètre constant.","The comparison is meaningful only if the boundaries match."],["Le bilan affiché [fait abstraction des] livraisons au client.","The displayed footprint leaves out customer deliveries."]],
  passage: ["La baisse affichée résulte d’un changement de périmètre. L’ancien bilan comptait les retours et l’acheminement au client, tandis que le nouveau s’arrête à la sortie de l’usine. L’annonce ne dit rien d’une baisse de ces émissions.","The stated decrease comes from changing what the footprint covers. The old figures included customer deliveries and returns, while the new ones stop at the factory gate. The announcement does not show a reduction in those emissions."],
  question: ["What limitation invalidates the comparison?","Quelle limite invalide la comparaison ?"],
  options: ["Les deux bilans couvrent des étapes différentes.","La période de fabrication est identique.","Le chiffre inclut toujours les retours."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-peer-review",
  level: "C1",
  title: ["Responding to peer review","Répondre à une évaluation par les pairs"],
  objective: ["Acknowledge a valid reviewer concern and justify a narrower revision.","Reconnaissez une réserve fondée et justifiez une révision plus ciblée."],
  language: ["Nous convenons que signals agreement. Dans le cadre de restricts the scope.","Nous convenons que marque l’accord. Dans le cadre de précise le périmètre."],
  models: [["Nous convenons que l’échantillon limite la portée des résultats.","We agree that the sample limits the scope of the results."],["Une collecte supplémentaire n’est pas possible [dans le cadre de] cette étude.","Further data collection is not possible within this study."]],
  passage: ["Le rapporteur recommande d’ajouter une comparaison internationale. Les auteurs partagent le diagnostic sur la portée, mais proposent de restreindre leur conclusion et d’expliciter les limites du corpus plutôt que de produire une comparaison hâtive.","The reviewer recommends adding an international comparison. The authors agree about the limited scope, but propose narrowing their conclusion and stating the limits of the material explicitly rather than rushing a comparison."],
  question: ["How do the authors address the concern?","Comment les auteurs répondent-ils à la réserve ?"],
  options: ["Ils réduisent la portée de la conclusion et explicitent ses limites.","Ils promettent une comparaison internationale immédiate.","Ils contestent que le corpus pose une limite."],
});

export { about };
export default lessons;

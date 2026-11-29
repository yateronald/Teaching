import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-participatory-budget",
  level: "B2",
  title: ["Comparing neighbourhood proposals","Comparer des projets de quartier"],
  objective: ["Weigh a proposal’s reach against its recurring cost.","Mettez en balance le public touché et le coût récurrent d’un projet."],
  language: ["À long terme refers to later effects. Alors que contrasts two considerations.","À long terme concerne les effets ultérieurs. Alors que oppose deux éléments."],
  models: [["Le jardin profiterait à davantage d’habitants.","The garden would benefit more residents."],["L’installation est moins chère, [alors que] l’entretien coûte davantage.","Installation is cheaper, whereas maintenance costs more."]],
  passage: ["Le premier projet touche surtout les sportifs. Le second ouvre un espace ombragé à tout le quartier, mais suppose un budget d’entretien chaque année.","The first proposal mainly benefits people who play sport. The second opens up a shaded space for the whole neighbourhood, but it requires a maintenance budget every year."],
  question: ["What ongoing expense comes with the second proposal?","Quelle dépense régulière accompagne le second projet ?"],
  options: ["L’entretien annuel.","Le financement d’une équipe sportive.","L’achat d’un nouvel espace chaque année."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-cheese-counter",
  level: "B1",
  title: ["Choosing cheese for a tasting","Choisir des fromages pour une dégustation"],
  objective: ["Describe texture and intensity to recommend a cheese.","Décrivez la texture et l’intensité pour conseiller un fromage."],
  language: ["Doux and corsé describe strength of flavour. À pâte molle describes texture.","Doux et corsé décrivent l’intensité du goût. À pâte molle décrit la texture."],
  models: [["Je cherche un fromage doux pour commencer.","I’m looking for a mild cheese to start with."],["Celui-ci est [à pâte molle], mais son goût est assez corsé.","This one is soft, but quite strong in flavour."]],
  passage: ["Pour commencer, je vous conseille celui à croûte fleurie. Il est doux malgré son odeur. Le fromage à pâte pressée est plus corsé.","I’d start with the one with the bloomy rind. It tastes mild despite its smell. The pressed cheese is stronger."],
  question: ["What makes the first cheese a good starting point?","Pourquoi le premier fromage convient-il pour commencer ?"],
  options: ["Il a un goût doux.","Il est très corsé.","Il n’a pas d’odeur."],
});

export { about };
export default lessons;

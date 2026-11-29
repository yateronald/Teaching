import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-courtyard-compost",
  level: "B1",
  title: ["Setting up courtyard composting","Composter dans la cour"],
  objective: ["Explain which waste belongs in a shared compost bin.","Expliquez quels déchets vont dans un compost partagé."],
  language: ["Sauf excludes a case. À condition de introduces a requirement.","Sauf écarte un cas. À condition de introduit une exigence."],
  models: [["Les épluchures sont acceptées, sauf celles déjà mélangées à de la sauce.","Peelings are accepted, except ones already mixed with sauce."],["Vous pouvez apporter du carton, [à condition de] le déchirer en petits morceaux.","You can bring cardboard provided you tear it into small pieces."]],
  passage: ["Le bac accepte le marc de café. Les sachets de thé doivent être vidés, car certains sachets contiennent du plastique.","The bin takes coffee grounds. Empty tea bags first, since some bags contain plastic."],
  question: ["What should you do with a tea bag?","Que faut-il faire avec un sachet de thé ?"],
  options: ["Le vider dans le bac.","Jeter le sachet entier dans le bac.","Le mélanger à du plastique."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-community-fridge",
  level: "A2",
  title: ["Using a community fridge","Utiliser un frigo solidaire"],
  objective: ["Ask whether a food donation can be accepted.","Demandez si un don de nourriture est accepté."],
  language: ["Il est possible de expresses permission in a neutral register.","Il est possible de exprime une permission dans un registre neutre."],
  models: [["Peut-on y déposer des fruits ?","Can we leave fruit there?"],["Il est possible [de] donner des yaourts fermés.","Unopened yogurts can be donated."]],
  passage: ["Vous pouvez déposer des fruits et des légumes. En revanche, gardez les plats faits maison, même s’ils sont encore chauds.","You can leave fruit and vegetables. Please keep homemade dishes instead, even if they are still warm."],
  question: ["What can you donate?","Que peut-on déposer ?"],
  options: ["Des fruits et légumes.","Des plats faits maison.","Seulement des plats chauds."],
});

export { about };
export default lessons;

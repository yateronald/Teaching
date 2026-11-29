import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-laundry-label",
  level: "A1",
  title: ["Washing a sweater","Laver un pull"],
  objective: ["Understand a basic laundry instruction.","Comprenez une consigne de lavage simple."],
  language: ["À + a number in degrees gives the washing temperature.","À suivi d’une température indique le réglage du lavage."],
  models: [["Ce pull se lave à la main.","This sweater is hand wash only."],["Lavez le tee-shirt [à] trente degrés.","Wash the T-shirt at thirty degrees."]],
  passage: ["Lavez les deux tee-shirts à trente degrés. Le pull rouge se lave à la main.","Wash both T-shirts at thirty degrees. The red sweater is hand wash only."],
  question: ["Which garment should be washed by hand?","Quel vêtement faut-il laver à la main ?"],
  options: ["Le pull rouge.","Le premier tee-shirt.","Les deux tee-shirts."],
});

export { about };
export default lessons;

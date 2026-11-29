import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-basketball",
  level: "A1",
  title: ["Is the court free?","Le terrain est libre ?"],
  objective: ["Ask whether a basketball court is free at a particular time.","Demandez si un terrain de basket est libre à une heure précise."],
  language: ["À introduces an exact time. Vers gives an approximate time.","À introduit une heure précise. Vers marque l’approximation."],
  models: [["Le terrain est libre à midi.","The court is free at noon."],["On peut jouer [vers] dix heures ?","Can we play around ten?"]],
  passage: ["Le terrain est réservé à partir de onze heures. Avant onze heures, il est libre.","The court is booked from eleven onward. Before eleven, it is free."],
  question: ["When can you play?","Quand peut-on jouer ?"],
  options: ["À dix heures.","À onze heures et demie.","À midi."],
});

export { about };
export default lessons;

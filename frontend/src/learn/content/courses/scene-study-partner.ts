import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-study-partner",
  level: "A1",
  title: ["Setting a study time","Fixer une heure pour réviser"],
  objective: ["Make an appointment to study with someone.","Fixez un rendez-vous pour réviser à deux."],
  language: ["On se retrouve is common when arranging to meet. À marks the hour.","On se retrouve sert à donner rendez-vous. À introduit l’heure."],
  models: [["On révise ensemble demain ?","Shall we study together tomorrow?"],["On se retrouve [à] quatorze heures.","We’ll meet at two p.m."]],
  passage: ["La bibliothèque est fermée demain matin. Retrouvons-nous devant l’entrée à quatorze heures.","The library is closed tomorrow morning. Let’s meet in front of the entrance at two p.m."],
  question: ["When will they meet?","Quand vont-ils se retrouver ?"],
  options: ["Demain à quatorze heures.","Demain matin.","Aujourd’hui à quatorze heures."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-sleep-diary",
  level: "A1",
  title: ["Noting bedtime and wake-up time","Noter son sommeil"],
  objective: ["Say when you go to bed and wake up.","Dites à quelle heure vous vous couchez et vous vous levez."],
  language: ["Se coucher and se lever are reflexive. At je, use me.","Se coucher et se lever sont pronominaux. Avec je, on emploie me."],
  models: [["Je me couche à vingt-trois heures.","I go to bed at eleven p.m."],["Je [me lève] à sept heures.","I get up at seven."]],
  passage: ["Cette semaine, je me couche à vingt-deux heures et je me lève à six heures. Le samedi, je me lève plus tard.","This week, I go to bed at ten p.m. and get up at six. On Saturdays, I get up later."],
  question: ["When does the speaker get up on weekdays?","Quand la personne se lève-t-elle en semaine ?"],
  options: ["À six heures.","À sept heures.","À vingt-deux heures."],
});

export { about };
export default lessons;

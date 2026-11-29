import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-workplace-fatigue",
  level: "B2",
  title: ["Discussing fatigue across shifts","Évoquer la fatigue liée aux horaires"],
  objective: ["Describe a recurring fatigue pattern and suggest a scheduling change.","Décrivez une fatigue récurrente et proposez un changement d’horaires."],
  language: ["Tendre à softens a generalisation. Plutôt que de contrasts two actions.","Tendre à nuance une généralisation. Plutôt que de oppose deux actions."],
  models: [["La fatigue tend à s’accumuler après trois nuits de suite.","Fatigue tends to build up after three nights in a row."],["[Plutôt que de] rallonger la pause, testons une rotation différente.","Instead of making the break longer, let’s try a different rotation."]],
  passage: ["Nous avons davantage de signalements lors du passage d’un service tardif à une reprise matinale. Le nombre total d’heures a peu changé ; c’est le délai entre les deux services qui a diminué.","More people have reported fatigue after going from a late shift to an early start. The total hours barely changed. The time between shifts got shorter."],
  question: ["What change may explain the reports?","Quel changement pourrait expliquer les signalements ?"],
  options: ["Un repos plus court entre deux services.","Une hausse importante du total d’heures.","Une diminution du nombre de signalements."],
});

export { about };
export default lessons;

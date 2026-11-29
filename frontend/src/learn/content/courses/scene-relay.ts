import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-relay",
  level: "B1",
  title: ["Planning a relay","Organiser un relais"],
  objective: ["Agree on a relay order and account for a last-minute change.","Fixez l’ordre d’un relais et tenez compte d’un changement de dernière minute."],
  language: ["Commencer par introduces the first action. Prendre le relais describes the handoff.","Commencer par introduit la première action. Prendre le relais désigne le passage d’un coureur à l’autre."],
  models: [["On commence par le relais le plus court.","We start with the shortest leg."],["Noémie [prendra le relais] après Ilyes.","Noémie will take over after Ilyes."]],
  passage: ["Ilyes devait courir en dernier, mais il doit partir tôt. Il commencera. Noémie courra juste après, puis ce sera au tour de Fatou.","Ilyes was supposed to run last, but he has to leave early. He’ll go first. Noémie will run right after him, then it’s Fatou’s turn."],
  question: ["Who runs last in the revised order?","Qui termine le relais dans le nouvel ordre ?"],
  options: ["Fatou.","Noémie.","Ilyes."],
});

export { about };
export default lessons;

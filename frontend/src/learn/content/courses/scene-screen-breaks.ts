import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-screen-breaks",
  level: "B1",
  title: ["Agreeing on a screen break","Convenir d’une pause sans écran"],
  objective: ["Suggest a break that fits a shared schedule.","Proposez une pause compatible avec l’emploi du temps de l’équipe."],
  language: ["Et si on + imparfait makes a low-pressure suggestion. D’ici là means until then.","Et si on + imparfait formule une suggestion. D’ici là désigne l’intervalle qui précède."],
  models: [["Et si on s’éloignait de l’écran cinq minutes ?","How about stepping away from the screen for five minutes?"],["[D’ici là], on termine la partie en cours.","Until then, we’ll finish what we’re working on."]],
  passage: ["La réunion reprend dans vingt minutes. Gardons les dix premières pour relire le document, puis prenons dix minutes de pause sans écran.","The meeting resumes in twenty minutes. Let’s use the first ten to review the document and take a ten-minute screen break after that."],
  question: ["When is the break planned?","Quand prévoit-on la pause ?"],
  options: ["Après la relecture.","Avant la relecture.","Après la reprise de la réunion."],
});

export { about };
export default lessons;

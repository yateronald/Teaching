import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-backstage",
  level: "A2",
  title: ["Where is the costume?","Où est passé le costume ?"],
  objective: ["Locate a costume and report where you left it.","Retrouvez un costume et indiquez où vous l’avez laissé."],
  language: ["Accrocher takes à for a hook, and dans for a place such as a wardrobe.","On accroche un vêtement à un crochet. On le range dans une armoire."],
  models: [["J’ai accroché la veste à côté du miroir.","I hung the jacket next to the mirror."],["Elle est [sur] le portant à gauche.","It’s on the clothes rack on the left."]],
  passage: ["Le costume noir est revenu du nettoyage. Je l’ai mis sur le portant du fond, derrière les chemises blanches.","The black costume is back from the cleaner. I put it on the rack at the back, behind the white shirts."],
  question: ["Which rack holds the costume?","Sur quel portant se trouve le costume ?"],
  options: ["Celui du fond.","Celui de l’entrée.","Celui près de la scène."],
});

export { about };
export default lessons;

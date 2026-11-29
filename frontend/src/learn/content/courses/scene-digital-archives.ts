import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-digital-archives",
  level: "C2",
  title: ["What makes a digital archive usable?","Qu’est-ce qu’une archive numérique utilisable ?"],
  objective: ["Explain the difference between keeping files and keeping them intelligible.","Expliquez la différence entre conserver des fichiers et les rendre intelligibles dans la durée."],
  language: ["Encore faut-il points to the unmet condition. À supposer que introduces a hypothesis to test.","Encore faut-il désigne la condition restante. À supposer que introduit une hypothèse à examiner."],
  models: [["À supposer que le disque reste lisible, avec quel logiciel ouvrira-t-on les fichiers ?","Assuming the drive remains readable, what software will open the files?"],["Les données ont été conservées ; [encore faut-il] pouvoir en reconstituer le contexte.","The data was kept; it still has to be possible to reconstruct its context."]],
  passage: ["Le dépôt a préservé les fichiers et leur format. En revanche, la documentation qui reliait chaque variable aux choix d’enquête a disparu. Une lecture technique demeure possible, mais la réinterprétation devient hasardeuse.","The repository preserved the files and their format. The documentation linking each variable to the survey’s design choices is gone. You can still open the files, but making sense of them again is risky."],
  question: ["Which loss undermines interpretation?","Quelle perte compromet l’interprétation ?"],
  options: ["La documentation qui donne sens aux variables.","La copie des fichiers d’origine.","Le logiciel capable d’afficher le format."],
});

export { about };
export default lessons;

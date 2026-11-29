import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-missed-lesson",
  level: "A2",
  title: ["Catching up after an absence","Rattraper un cours manqué"],
  objective: ["Ask what was covered and check what is due.","Demandez ce qui a été vu en cours et vérifiez le travail à rendre."],
  language: ["Rattraper means catching up. Pour + day can give a deadline.","Rattraper signifie combler un retard. Pour suivi d’un jour peut donner une échéance."],
  models: [["J’ai manqué le cours de mardi.","I missed Tuesday’s class."],["Qu’est-ce qu’on doit rendre [pour] vendredi ?","What do we have to hand in by Friday?"]],
  passage: ["On a corrigé les exercices en classe. Pour vendredi, il faut lire le chapitre suivant. Le résumé sera à rendre la semaine prochaine.","We went over the exercises in class. Read the next chapter by Friday. The summary is due next week."],
  question: ["What needs to be done by Friday?","Que faut-il faire pour vendredi ?"],
  options: ["Lire le chapitre suivant.","Rendre le résumé.","Corriger les exercices en classe."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-community-radio",
  level: "B1",
  title: ["Interviewing for local radio","Mener un entretien à la radio"],
  objective: ["Ask an open follow-up question during an interview.","Posez une question de relance ouverte pendant un entretien."],
  language: ["Qu’est-ce qui asks what led to an action. Vous voulez dire que checks an interpretation.","Qu’est-ce qui interroge sur la cause. Vous voulez dire que permet de vérifier une interprétation."],
  models: [["Qu’est-ce qui vous a donné envie de lancer cette émission ?","What made you want to start this show?"],["Vous voulez dire que le format a changé [en cours de route] ?","Do you mean the format changed along the way?"]],
  passage: ["Nous pensions enregistrer en studio. Puis des auditeurs nous ont proposé de venir sur leur lieu de travail. Depuis, chaque épisode se fait dans un endroit différent.","We planned to record in the studio. Then listeners offered to host us at their workplaces. Since then every episode is made somewhere different."],
  question: ["What triggered the change in format?","Qu’est-ce qui a déclenché le changement de format ?"],
  options: ["Une invitation des auditeurs.","Une panne du studio.","Une demande du directeur."],
});

export { about };
export default lessons;

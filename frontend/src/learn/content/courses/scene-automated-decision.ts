import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-automated-decision",
  level: "C1",
  title: ["Requesting human review","Demander un examen humain"],
  objective: ["Distinguish an explanation of a process from a review of a specific decision.","Distinguez l’explication d’une procédure du réexamen d’une décision précise."],
  language: ["Au regard de connects a judgement with relevant facts. En l’espèce means in the specific case at hand.","Au regard de relie une appréciation aux éléments pertinents. En l’espèce signifie dans le cas présent."],
  models: [["Je souhaite une révision au regard des pièces déjà transmises.","I want a review in light of the documents already submitted."],["[En l’espèce], la donnée retenue n’est plus à jour.","In this case, the data used is outdated."]],
  passage: ["Le courrier détaille les critères généraux, mais ne dit pas quelle information a motivé le rejet de ce dossier. La demande porte donc sur les raisons du refus et sur un réexamen individuel.","The letter sets out the general criteria but does not explain which piece of information led to this application being rejected. The request asks for the reasons and for an individual review."],
  question: ["Why is the existing letter insufficient?","Pourquoi le courrier reçu est-il insuffisant ?"],
  options: ["Il ne motive pas le refus individuel.","Il ne donne aucun critère général.","Il explique comment fournir une preuve."],
});

export { about };
export default lessons;

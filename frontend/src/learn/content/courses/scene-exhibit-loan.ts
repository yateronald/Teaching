import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-exhibit-loan",
  level: "B2",
  title: ["Arranging an artwork loan","Organiser le prêt d’une œuvre"],
  objective: ["Clarify obligations before accepting an artwork loan.","Précisez les obligations avant d’accepter un prêt d’œuvre."],
  language: ["À la charge de indicates who bears a cost or responsibility.","À la charge de précise qui assume un coût ou une responsabilité."],
  models: [["Le prêteur exige un constat d’état à l’arrivée.","The lender requires a condition report on arrival."],["Le transport reste [à la charge de] l’établissement emprunteur.","Transport remains the borrowing institution’s responsibility."]],
  passage: ["Le musée prête l’œuvre sans frais, mais il exige que l’emprunteur prenne en charge l’assurance du départ au retour. Le transport sera payé par la fondation.","The museum loans the work free of charge, but the borrower must cover insurance from departure to return. Transport will be paid for by the foundation."],
  question: ["What must the borrower pay for?","Que doit financer l’emprunteur ?"],
  options: ["L’assurance de bout en bout.","Le transport.","Les frais de prêt."],
});

export { about };
export default lessons;

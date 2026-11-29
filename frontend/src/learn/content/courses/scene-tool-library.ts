import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-tool-library",
  level: "A2",
  title: ["Borrowing a drill","Emprunter une perceuse"],
  objective: ["Check how long you can borrow a tool and how to renew it.","Vérifiez la durée du prêt d’un outil et comment le prolonger."],
  language: ["Jusqu’à names the end point. Prolonger means extending the loan.","Jusqu’à marque la fin d’une période. Prolonger veut dire ajouter du temps au prêt."],
  models: [["Je voudrais emprunter une perceuse pour le week-end.","I’d like to borrow a drill for the weekend."],["Je peux la garder [jusqu’à] mardi ?","Can I keep it until Tuesday?"]],
  passage: ["Le retour est prévu lundi. Si l’outil n’est pas réservé par quelqu’un d’autre, envoyez-nous un message pour prolonger le prêt.","It’s due back Monday. If no one else has reserved the tool, send us a message to extend the loan."],
  question: ["When can a loan be extended?","Quand peut-on prolonger le prêt ?"],
  options: ["Quand personne d’autre n’a réservé l’outil.","Quand le prêt est déjà terminé depuis un mois.","Quand la perceuse est en panne."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-rail-refund",
  level: "B2",
  title: ["Requesting a train ticket refund","Demander le remboursement d’un billet"],
  objective: ["Explain which part of a journey was interrupted and request a remedy.","Expliquez quelle partie du trajet a été interrompue et demandez une solution."],
  language: ["Au titre de identifies the grounds for a request, while faute de introduces a missing element.","Au titre de précise le motif d’une demande. Faute de introduit un élément qui manque."],
  models: [["Faute de correspondance, je suis restée à Dijon.","With no onward connection, I stayed in Dijon."],["Je demande un remboursement [au titre de] la partie non effectuée.","I’m requesting a refund for the unused leg."]],
  passage: ["Le premier train a circulé et le billet a été utilisé. La correspondance a été supprimée. Nous prenons en charge le prix de ce deuxième tronçon dès que vous joignez le justificatif de réservation.","The first train ran and the ticket was used. The connection was cancelled. We will cover the fare for that second leg as soon as you attach the booking confirmation."],
  question: ["What does the agent offer to refund?","Que propose de rembourser l’agent ?"],
  options: ["Le deuxième tronçon.","L’ensemble du voyage.","Une réservation d’hôtel."],
});

export { about };
export default lessons;

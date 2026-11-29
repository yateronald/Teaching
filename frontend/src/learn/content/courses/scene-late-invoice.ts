import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-late-invoice",
  level: "B1",
  title: ["Following up on an invoice","Relancer une facture"],
  objective: ["Follow up politely on a late invoice and ask for a payment date.","Relancez une facture en retard et demandez une date de règlement."],
  language: ["Sauf erreur de ma part leaves room for correction. Échéance means the due date.","Sauf erreur de ma part laisse la possibilité d’une rectification. L’échéance est la date limite de règlement."],
  models: [["Sauf erreur de ma part, la facture reste impayée.","Unless I’m mistaken, the invoice remains unpaid."],["Pouvez-vous nous indiquer [une date de règlement] ?","Could you give us a payment date?"]],
  passage: ["Le virement a bien été préparé vendredi, mais il nous manque une validation interne. Nous pourrons l’envoyer mercredi au plus tard.","The transfer was prepared on Friday, but an internal approval is missing. We’ll be able to send it by Wednesday at the latest."],
  question: ["What is holding up the payment?","Qu’est-ce qui bloque le paiement ?"],
  options: ["Une validation interne.","Une erreur de montant.","Un changement de banque."],
});

export { about };
export default lessons;

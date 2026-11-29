import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-client-scope",
  level: "C1",
  title: ["Defining the scope of work","Délimiter une prestation"],
  objective: ["Explain whether a client request is covered by an agreed proposal.","Expliquez si une demande du client relève de la prestation convenue."],
  language: ["Relève de classifies a responsibility. Moyennant introduces compensation or a condition.","Relève de rattache une demande à un périmètre. Moyennant introduit une contrepartie ou une condition."],
  models: [["La mise en page relève de la prestation initiale.","Layout is part of the original service."],["Une traduction pourrait être ajoutée [moyennant] un devis complémentaire.","A translation could be added with a separate quote."]],
  passage: ["Les retouches prévues portent sur le document français. La version bilingue change la nature du livrable. Nous pouvons maintenir le délai initial si nous la livrons ensuite, dans le cadre d’une commande distincte.","The agreed edits concern the French document. A bilingual version changes the nature of the deliverable. We can keep the original deadline if we deliver it later under a separate order."],
  question: ["What is the speaker’s proposal?","Que propose la personne qui parle ?"],
  options: ["Séparer la version bilingue de la commande initiale.","Annuler le document français.","Reprendre les deux versions avant la même date."],
});

export { about };
export default lessons;

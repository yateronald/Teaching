import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-meeting-minutes",
  level: "B1",
  title: ["Writing up a residents’ meeting","Rédiger le compte rendu d’une réunion"],
  objective: ["Record what was decided and who will follow up.","Consignez une décision et précisez qui assurera le suivi."],
  language: ["Il a été décidé de introduces an agreed action. Se charger de identifies its owner.","Il a été décidé de introduit une décision. Se charger de désigne la personne responsable."],
  models: [["Il a été décidé de demander un second devis.","It was decided to ask for a second quote."],["Inès [se chargera de] contacter le menuisier.","Inès will contact the carpenter."]],
  passage: ["Nous avons parlé des portes et de l’éclairage. Seule la réparation de la porte a été votée. L’éclairage sera repris à la prochaine réunion.","We discussed the doors and the lighting. Only the door repair was approved. Lighting will be discussed again at the next meeting."],
  question: ["Which decision belongs in the minutes?","Quelle décision faut-il inscrire au compte rendu ?"],
  options: ["La réparation de la porte.","Le remplacement de l’éclairage.","Le report de la réparation."],
});

export { about };
export default lessons;

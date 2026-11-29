import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-community-care",
  level: "C1",
  title: ["Coordinating help without displacing choice","Coordonner l’aide en préservant le choix"],
  objective: ["Express how a service can support someone’s wishes without taking over.","Expliquez comment un service peut soutenir les choix d’une personne sans s’y substituer."],
  language: ["Se substituer à means acting in someone’s place. Il incombe à assigns responsibility.","Se substituer à signifie agir à la place de quelqu’un. Il incombe à attribue une responsabilité."],
  models: [["L’accompagnement doit faciliter la décision de la personne.","Support should make it easier for the person to make their own decision."],["Il ne doit pas [se substituer à] son jugement.","It should not replace the person’s own judgement."]],
  passage: ["Le nouveau dispositif soulage les proches, mais il ne leur délègue pas les décisions de la personne aidée. Les intervenants organisent d’abord un échange direct avec elle pour connaître les horaires qu’elle souhaite.","The new service relieves the family without handing them the decisions of the person receiving support. Staff first speak directly with that person to find out what times they want."],
  question: ["Why is the direct conversation needed?","Pourquoi organiser un échange direct ?"],
  options: ["Pour connaître les préférences de la personne aidée.","Pour transférer les choix à sa famille.","Pour fixer un horaire sans discussion."],
});

export { about };
export default lessons;

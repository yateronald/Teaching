import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-source-check",
  level: "B1",
  title: ["Checking a source before citing it","Vérifier une source avant de la citer"],
  objective: ["Distinguish a source from a later summary of it.","Distinguez une source d’un résumé publié par la suite."],
  language: ["D’après attributes information. Remonter à means tracing it back to the source.","D’après attribue une information. Remonter à indique que l’on revient à son origine."],
  models: [["D’après l’article, le chiffre vient d’une enquête nationale.","According to the article, the figure comes from a national survey."],["Je vais [remonter à] l’enquête avant de citer le chiffre.","I’ll trace it back to the survey before citing it."]],
  passage: ["Le blog reprend un graphique d’un journal. Le journal cite une enquête avec un lien vers le tableau complet. Consulte le tableau avant de reprendre le graphique.","The blog reuses a chart from a newspaper. The newspaper cites a survey and links to the full table. Check the table before using the chart."],
  question: ["Which source should be checked first?","Quelle source faut-il consulter en priorité ?"],
  options: ["Le tableau de l’enquête.","Le blog.","La légende du graphique sans son contexte."],
});

export { about };
export default lessons;

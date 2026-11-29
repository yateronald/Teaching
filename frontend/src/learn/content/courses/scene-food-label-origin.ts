import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-food-label-origin",
  level: "C2",
  title: ["Tracing the origin of a product","Établir l’origine d’un aliment"],
  objective: ["Distinguish where a product was processed from where its ingredients came from.","Distinguez le lieu de transformation de la provenance des ingrédients."],
  language: ["Procéder de identifies a source. Ne saurait expresses a firm constraint in formal writing.","Procéder de indique une origine. Ne saurait marque une impossibilité dans un registre soutenu."],
  models: [["La réputation de cette huile procède en partie du travail des moulins.","This oil’s reputation stems partly from the work of the mills."],["Le lieu de mise en bouteille [ne saurait] prouver l’origine des olives.","The bottling location cannot be taken as proof of the olives’ origin."]],
  passage: ["Le producteur invoque l’ancrage local du moulin pour défendre la mention d’origine. Le comité reconnaît ce savoir-faire mais exige une preuve distincte de la provenance des olives, laquelle n’est pas établie par le seul pressage sur place.","The producer cites the mill’s local roots to support the origin label. The committee acknowledges that expertise but asks for separate proof of where the olives came from. Pressing them locally is insufficient evidence."],
  question: ["What distinction does the committee insist on?","Sur quelle distinction le comité insiste-t-il ?"],
  options: ["Lieu de transformation et provenance des olives.","Type de bouteille et volume des ventes.","Conditionnement et date limite."],
});

export { about };
export default lessons;

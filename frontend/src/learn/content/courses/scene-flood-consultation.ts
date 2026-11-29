import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-flood-consultation",
  level: "C1",
  title: ["Discussing flood protection","Débattre d’un projet contre les crues"],
  objective: ["Explain how a protection measure can redistribute risk.","Expliquez comment une protection peut modifier la répartition du risque."],
  language: ["En amont and en aval locate a place relative to the flow. Au détriment de highlights a cost to another party.","En amont et en aval situent un lieu par rapport au courant. Au détriment de indique le désavantage imposé à un autre groupe."],
  models: [["Le bassin ralentirait le courant avant qu’il n’atteigne les quartiers en aval.","The basin would slow the flow before it reaches downstream neighbourhoods."],["La protection d’une rive ne devrait pas se faire [au détriment de] l’autre.","Protecting one bank should not come at the other’s expense."]],
  passage: ["La digue réduit l’exposition du centre. Reste à examiner si elle accélère l’écoulement vers les communes en aval, où la marge de manœuvre est déjà faible.","The levee reduces the town centre’s exposure. It remains to be seen whether it speeds the flow toward downstream towns, which already have limited options."],
  question: ["Which consequence is still under review?","Quelle conséquence reste à examiner ?"],
  options: ["Le risque transféré vers l’aval.","La valeur des maisons du centre.","Le coût de démolition de la digue."],
});

export { about };
export default lessons;

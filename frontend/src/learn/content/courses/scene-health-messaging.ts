import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-health-messaging",
  level: "C2",
  title: ["When a health message loses context","Quand un message de santé perd son contexte"],
  objective: ["Analyse how a headline changes the meaning of a risk statement.","Analysez comment un titre modifie le sens d’une annonce de risque."],
  language: ["À la faveur de can identify a context enabling change. Relever de distinguishes types of claims.","À la faveur de peut préciser les circonstances d’un changement. Relever de distingue la nature d’une affirmation."],
  models: [["Le constat relève d’une association statistique, pas d’un lien de causalité démontré.","The finding is a statistical association, not a proven causal link."],["Le chiffre [perd de sa portée] si la population de référence disparaît du titre.","The figure loses its meaning if the reference population disappears from the headline."]],
  passage: ["L’étude portait sur un groupe déjà suivi pour un facteur de risque. Le titre a généralisé le résultat à l’ensemble de la population. Ce glissement de portée transforme une observation située en affirmation universelle.","The study looked at a group already being monitored for a risk factor. The headline applied the result to the whole population, turning a finding in one setting into a universal claim."],
  question: ["What distortion is being criticised?","Quelle déformation est dénoncée ?"],
  options: ["La généralisation au-delà du groupe étudié.","Le recours à une population de référence.","Le choix de publier le chiffre dans l’étude."],
});

export { about };
export default lessons;

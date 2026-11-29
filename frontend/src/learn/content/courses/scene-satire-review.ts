import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-satire-review",
  level: "C2",
  title: ["Reading satire without taking it literally","Entendre l’ironie d’une satire"],
  objective: ["Explain how praise can function as criticism in a review.","Expliquez comment un éloge apparent peut servir de critique dans un compte rendu."],
  language: ["À force de can expose an unintended effect. Il fallait oser can signal ironic admiration depending on context.","À force de peut signaler un effet non voulu. Il fallait oser peut prendre une valeur ironique en contexte."],
  models: [["Il fallait oser une comédie dont la première victime est le rire.","It took nerve to stage a comedy whose first casualty is laughter."],["[À force de] souligner la plaisanterie, la mise en scène en étouffe le ressort.","By repeatedly underlining the joke, the staging smothers the mechanism that makes it work."]],
  passage: ["Le critique qualifie la pièce de merveille de ponctualité : à chaque fois qu’un silence pourrait produire un effet, un éclairage ou un roulement de tambour vient au secours du spectateur. Un tel sens du service force, paraît-il, l’admiration.","The critic calls the play a marvel of punctuality: whenever silence might work, a light or drumroll rushes to help the audience. Such service apparently commands admiration."],
  question: ["What criticism is disguised as praise?","Quel reproche prend la forme d’un compliment ?"],
  options: ["La mise en scène ne laisse aucun espace au silence.","Les changements de décor manquent de précision.","Le public ne comprend pas la fin."],
});

export { about };
export default lessons;

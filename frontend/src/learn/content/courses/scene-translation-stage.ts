import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-translation-stage",
  level: "B2",
  title: ["Translating for the stage","Traduire pour la scène"],
  objective: ["Explain why a literal translation can fail in a performance.","Expliquez pourquoi une traduction littérale peut échouer sur scène."],
  language: ["Sans pour autant keeps a distinction between two related choices.","Sans pour autant dissocie deux choix que l’on pourrait confondre."],
  models: [["Cette image parle au public, à condition que le rythme reste vif.","This image connects with the audience provided the pace stays lively."],["On peut déplacer la plaisanterie [sans pour autant] en changer la cible.","We can move the joke without changing whom it is aimed at."]],
  passage: ["Dans la première traduction, le jeu de mots reste fidèle à la lettre mais tombe à plat. Nous allons garder la surprise et remplacer la référence locale par une référence familière au public.","In the first translation the pun is literally faithful but falls flat. We’ll keep the surprise and replace the local reference with one the audience knows."],
  question: ["What is the priority in the rewrite?","Qu’est-ce qui prime dans la réécriture ?"],
  options: ["Retrouver l’effet comique.","Conserver tous les mots d’origine.","Expliquer la référence dans une note."],
});

export { about };
export default lessons;

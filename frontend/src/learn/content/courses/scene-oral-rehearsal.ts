import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-oral-rehearsal",
  level: "B1",
  title: ["Rehearsing a short presentation","Répéter un exposé"],
  objective: ["Give useful feedback on the flow of an oral presentation.","Donnez un retour utile sur l’enchaînement d’un exposé oral."],
  language: ["D’abord and ensuite mark sequence. Afin que introduces a purpose in the subjunctive.","D’abord et ensuite structurent la progression. Afin que introduit un but au subjonctif."],
  models: [["Annonce d’abord le problème, puis donne ton exemple.","State the problem first and then give your example."],["Fais une pause [afin que] le public puisse noter le chiffre.","Pause so the audience can write down the figure."]],
  passage: ["Le début fonctionne bien. À la fin, tu annonces une dernière idée sans expliquer comment elle répond à la question de départ. Essaie de rappeler cette question.","The beginning works well. At the end, you introduce one last idea without explaining how it answers the original question. Try reminding your listeners what that question was."],
  question: ["What should the presentation do at the end?","Que devrait faire l’exposé à la fin ?"],
  options: ["Revenir à la question de départ.","Introduire un sujet supplémentaire.","Répéter le premier exemple mot pour mot."],
});

export { about };
export default lessons;

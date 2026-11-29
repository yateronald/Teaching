import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-knowledge-transfer",
  level: "C2",
  title: ["Can a craft be written down?","Un savoir-faire peut-il s’écrire ?"],
  objective: ["Distinguish explicit instructions from judgements acquired in practice.","Distinguez des consignes explicites de jugements acquis par la pratique."],
  language: ["Tenir à can name what accounts for an effect. En rester à marks a limiting approach.","Tenir à peut indiquer ce qui explique un effet. En rester à marque une démarche qui s’arrête trop tôt."],
  models: [["Une part du geste tient à la capacité de sentir la résistance du bois.","Part of the skill lies in feeling the wood’s resistance."],["On ne saurait [en rester à] la seule description de la posture.","A description of posture alone cannot suffice."]],
  passage: ["La notice décrit la succession des gestes à la perfection. Pourtant l’apprenti doit apprendre quand interrompre un mouvement dont l’échec ne se voit pas encore. Ce jugement s’affine au contact de situations que la notice peut évoquer, mais pas épuiser.","The manual sets out the sequence of movements perfectly. The apprentice still needs to learn when to stop a movement whose failure is yet to show. That judgement develops through situations that a manual can describe but cannot cover exhaustively."],
  question: ["What is the main limitation of the manual?","Quelle limite de la notice est centrale ?"],
  options: ["Elle ne peut couvrir tous les indices qui guident le jugement en situation.","Elle indique les gestes dans le mauvais ordre.","Elle ne contient aucune consigne de posture."],
});

export { about };
export default lessons;

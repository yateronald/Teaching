import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-noise-mediation",
  level: "B2",
  title: ["Finding an agreement over noise","Trouver un accord sur le bruit"],
  objective: ["Turn a complaint into a precise, workable request.","Transformez une plainte en demande précise et réalisable."],
  language: ["Dans la mesure où can state the condition under which an agreement holds. S’engager à marks a commitment.","Dans la mesure où peut poser une condition. S’engager à formule un engagement."],
  models: [["Le problème concerne surtout le bruit après vingt-deux heures.","The problem is mostly noise after ten p.m."],["On peut [s’engager à] prévenir les voisins avant une fête.","We can commit to warning the neighbours before a party."]],
  passage: ["Les voisins sont d’accord pour qu’il y ait des répétitions le samedi, à condition qu’elles se terminent avant dix-neuf heures. Un message est prévu en cas d’horaire exceptionnel.","The neighbours agree to Saturday rehearsals provided they finish before seven p.m. The group plans to send a message if the schedule ever changes."],
  question: ["What makes Saturday rehearsals acceptable?","À quelle condition les répétitions du samedi sont-elles acceptées ?"],
  options: ["Elles se terminent avant dix-neuf heures.","Elles commencent après dix-neuf heures.","Elles sont toujours annulées."],
});

export { about };
export default lessons;

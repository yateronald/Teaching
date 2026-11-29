import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-shift-swap",
  level: "A2",
  title: ["Swapping a shift","Échanger un créneau"],
  objective: ["Propose a shift swap and confirm who will work when.","Proposez un échange d’horaires et confirmez qui travaille quand."],
  language: ["Je peux te remplacer names the person covered. À ta place can mean “in your place” in a schedule.","Je peux te remplacer désigne la personne remplacée. À ta place peut s’employer dans un planning."],
  models: [["Je peux te remplacer samedi matin.","I can cover for you on Saturday morning."],["Tu peux prendre mon créneau [en échange] ?","Can you take my shift in return?"]],
  passage: ["Je prends ton samedi du matin. En échange, est-ce que tu peux travailler à ma place lundi après-midi ? Je préviens la responsable si tu es d’accord.","I’ll take your Saturday morning. In return, can you work for me Monday afternoon? I’ll tell the manager if you agree."],
  question: ["What is the other person asked to work?","Quel créneau l’autre personne doit-elle prendre ?"],
  options: ["Lundi après-midi.","Samedi après-midi.","Lundi matin."],
});

export { about };
export default lessons;

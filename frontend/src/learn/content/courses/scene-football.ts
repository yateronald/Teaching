import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-football",
  level: "A1",
  title: ["Your first football practice","Un premier entraînement"],
  objective: ["Ask where to join a football practice.","Demandez où rejoindre un entraînement de football."],
  language: ["Use jouer au before a masculine team sport. Du terrain means “of the pitch.”","Employez jouer au devant un nom de sport masculin. Du terrain signifie « de + le terrain »."],
  models: [["Je joue au football le samedi.","I play football on Saturdays."],["On se retrouve [près] du terrain.","We’re meeting near the pitch."]],
  passage: ["Salut, l’entraînement commence à dix-huit heures. On se retrouve près du terrain, derrière les vestiaires.","Hi, practice starts at six. We’re meeting near the pitch, behind the changing rooms."],
  question: ["Where should players meet?","Où les joueurs se retrouvent-ils ?"],
  options: ["Derrière les vestiaires.","Dans les tribunes.","À l’entrée du parking."],
});

export { about };
export default lessons;

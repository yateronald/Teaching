import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-office-tour",
  level: "A1",
  title: ["Finding the meeting room","Où est la salle de réunion ?"],
  objective: ["Ask for and follow simple directions at work.","Demandez et suivez des indications simples au travail."],
  language: ["Au fond marks the far end of a space. À droite de needs a reference point.","Au fond indique l’extrémité d’un lieu. À droite de introduit un repère."],
  models: [["La salle est au fond du couloir.","The room is at the end of the corridor."],["Les toilettes sont [à droite de] l’ascenseur.","The restroom is to the right of the elevator."]],
  passage: ["Pour la réunion, prenez le couloir en face de l’accueil. C’est la première porte à gauche, juste avant l’escalier.","For the meeting, take the corridor opposite reception. It’s the first door on the left, just before the stairs."],
  question: ["Which door should you use?","Quelle porte faut-il prendre ?"],
  options: ["La première à gauche.","La première à droite.","La dernière à gauche."],
});

export { about };
export default lessons;

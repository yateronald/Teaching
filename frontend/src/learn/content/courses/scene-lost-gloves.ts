import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-lost-gloves",
  level: "A1",
  title: ["One glove is missing","Un gant a disparu"],
  objective: ["Describe a lost item and say where you last saw it.","Décrivez un objet perdu et indiquez où vous l’avez vu pour la dernière fois."],
  language: ["Use dans for something inside a vehicle, and sur for something resting on a surface.","Dans marque l’intérieur du véhicule. Sur situe l’objet sur une surface."],
  models: [["J’ai perdu un gant gris.","I lost a grey glove."],["Il était [sur] le siège.","It was on the seat."]],
  passage: ["Le chauffeur a trouvé un gant bleu dans le bus. Le gant gris est au bureau des objets trouvés, à côté de la gare.","The driver found a blue glove on the bus. The grey glove is at the lost property office next to the station."],
  question: ["Where is the grey glove?","Où est le gant gris ?"],
  options: ["Au bureau des objets trouvés.","Dans le bus.","Dans la gare."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-ferry-departure",
  level: "A1",
  title: ["When does the ferry leave?","À quelle heure part le bateau ?"],
  objective: ["Read out a ferry time and find its departure point.","Annoncez un horaire et repérez le lieu de départ d’un bateau."],
  language: ["Le bateau part de + place. Il part à + time.","Le bateau part de + lieu. Il part à + heure."],
  models: [["Le bateau part de Saint-Malo.","The boat leaves from Saint-Malo."],["Il part [à] neuf heures.","It leaves at nine o’clock."]],
  passage: ["Le bateau de neuf heures part du quai trois aujourd’hui. Le quai deux est fermé.","Today the nine o’clock boat leaves from dock three. Dock two is closed."],
  question: ["Where does the nine o’clock ferry leave from?","D’où part le bateau de neuf heures ?"],
  options: ["Du quai trois.","Du quai deux.","Du quai un."],
});

export { about };
export default lessons;

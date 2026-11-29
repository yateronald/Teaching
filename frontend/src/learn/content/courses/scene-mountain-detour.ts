import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-mountain-detour",
  level: "B1",
  title: ["Taking a different trail","Changer d’itinéraire en randonnée"],
  objective: ["Explain a detour and compare the time it will take.","Expliquez un détour et comparez la durée des trajets."],
  language: ["Longez means to follow alongside. Comptez expresses an estimated amount.","Longez signifie « suivez le long de ». Comptez annonce une estimation."],
  models: [["Longez le ruisseau jusqu’au pont de bois.","Follow the stream as far as the wooden bridge."],["[Comptez] quarante minutes de plus par le chemin forestier.","Allow forty extra minutes via the forest track."]],
  passage: ["Le raccourci est fermé à cause d’un éboulement. Le chemin forestier rallonge la marche de quarante minutes, mais le sentier du haut en ajoute vingt seulement et reste ouvert.","The shortcut is closed due to a rockslide. The forest track adds forty minutes, but the upper trail adds only twenty and is still open."],
  question: ["Which open route is quicker?","Quel trajet ouvert est le plus rapide ?"],
  options: ["Le sentier du haut.","Le chemin forestier.","Le raccourci."],
});

export { about };
export default lessons;

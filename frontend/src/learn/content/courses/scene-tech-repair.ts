import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-tech-repair",
  level: "B1",
  title: ["Diagnosing a screen problem","Décrire une panne d’écran"],
  objective: ["Explain what happened before a device started malfunctioning.","Expliquez ce qui s’est passé avant une panne."],
  language: ["Depuis que links the ongoing problem to its starting event. Par moments signals intermittent behaviour.","Depuis que relie le problème à son point de départ. Par moments indique une panne intermittente."],
  models: [["L’écran clignote depuis que le téléphone est tombé.","The screen has flickered since I dropped the phone."],["Il s’éteint [par moments] quand je le plie.","It sometimes goes dark when I fold it."]],
  passage: ["L’écran est fissuré, mais le souci principal est ailleurs : le téléphone ne charge que si le câble est incliné. Le technicien commence par vérifier le connecteur.","The screen is cracked, but the main issue is elsewhere. The phone only charges when the cable is tilted. The technician starts by checking the charging port."],
  question: ["What will the technician check first?","Que va vérifier le technicien en premier ?"],
  options: ["Le connecteur de charge.","La fissure de l’écran.","La caméra."],
});

export { about };
export default lessons;

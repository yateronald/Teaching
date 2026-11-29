import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-shared-meal",
  level: "A2",
  title: ["Planning a potluck","Organiser un repas partagé"],
  objective: ["Offer to bring a dish and check what is still needed.","Proposez d’apporter un plat et vérifiez ce qui manque."],
  language: ["Je m’occupe de lets you take responsibility. Quelqu’un apporte déjà avoids doubling up.","Je m’occupe de permet de prendre une tâche en charge. Quelqu’un apporte déjà évite les doublons."],
  models: [["Je m’occupe du dessert.","I’ll take care of dessert."],["Quelqu’un apporte [déjà] du pain ?","Is anyone already bringing bread?"]],
  passage: ["Il y aura deux gâteaux et Samir apporte le pain. Il nous manque surtout un plat salé sans viande.","There will be two cakes, and Samir is bringing bread. What we really need is a savoury dish without meat."],
  question: ["What should another person bring?","Que devrait apporter une autre personne ?"],
  options: ["Un plat salé sans viande.","Un gâteau.","Du pain."],
});

export { about };
export default lessons;

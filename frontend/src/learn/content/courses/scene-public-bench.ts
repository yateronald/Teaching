import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-public-bench",
  level: "C1",
  title: ["Working out where a bench belongs","Choisir où installer un banc"],
  objective: ["Identify what a headline survey result conceals about everyday use.","Repérez ce qu’un résultat global masque dans les usages du quartier."],
  language: ["À première vue signals an initial impression. Il ressort de presents a finding based on evidence.","À première vue annonce une première impression. Il ressort de présente un constat tiré des données."],
  models: [["À première vue, la place centrale recueille le plus de voix.","At first glance, the main square gets the most votes."],["[Il ressort des] entretiens que le trajet vers l’arrêt manque de points de repos.","Interviews show that the route to the stop lacks places to rest."]],
  passage: ["La majorité préfère un banc sur la place. Les entretiens révèlent pourtant que les marcheurs les moins mobiles l’utiliseraient surtout à mi-chemin de l’arrêt, sur un tronçon sans assise.","Most people want a bench in the square. Interviews show that walkers with limited mobility would mainly use it halfway to the stop, where there’s currently nowhere to sit."],
  question: ["What need is hidden by the overall vote?","Quel besoin le résultat global masque-t-il ?"],
  options: ["Un endroit où faire une pause en chemin.","Plus d’espace au centre de la place.","Un nouvel arrêt à côté de la mairie."],
});

export { about };
export default lessons;

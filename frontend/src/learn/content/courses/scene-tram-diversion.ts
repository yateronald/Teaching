import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-tram-diversion",
  level: "A2",
  title: ["Catching the replacement bus","Prendre le bus de remplacement"],
  objective: ["Follow directions when a tram line is temporarily diverted.","Suivez les indications quand un tram est temporairement dévié."],
  language: ["Jusqu’à marks the limit of a route. Au-delà de refers to the section after that point.","Jusqu’à marque la limite d’un trajet. Au-delà de désigne ce qui vient après ce point."],
  models: [["Le tram roule jusqu’à la place du Marché.","The tram runs as far as Market Square."],["[Au-delà] de la place, prenez le bus de remplacement.","Beyond the square, take the replacement bus."]],
  passage: ["Le tram circule normalement jusqu’à la place du Marché. Pour la gare, le bus de remplacement s’arrête devant la mairie, pas devant l’arrêt habituel.","The tram runs as far as Market Square as usual. For the station, the replacement bus stops in front of town hall, not at the usual stop."],
  question: ["Where do you catch the bus to the station?","Où prend-on le bus pour la gare ?"],
  options: ["Devant la mairie.","À l’arrêt habituel.","Sur le quai de la gare."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-slow-tourism",
  level: "C2",
  title: ["Rethinking the pace of tourism","Repenser le rythme du tourisme"],
  objective: ["Distinguish fewer trips from fewer impacts in a tourism argument.","Distinguez la baisse du nombre de voyages de la baisse de leurs effets."],
  language: ["Pour peu que introduces a condition. Rien ne dit que questions an assumption.","Pour peu que pose une condition. Rien ne dit que met en cause une hypothèse."],
  models: [["Rien ne dit qu’un séjour plus long réduise la pression sur le littoral.","There is no guarantee that a longer stay reduces pressure on the coast."],["Le rythme change, [pour peu que] les visiteurs renoncent à multiplier les allers-retours.","The pace changes provided visitors stop making so many return trips."]],
  passage: ["On présente le séjour long comme un frein à la surfréquentation. Or si les dates de départ se concentrent sur trois semaines et que chacun multiplie les excursions en voiture, l’allongement du séjour peut déplacer le problème sans l’atténuer.","Long stays are presented as a brake on overcrowding. But if arrivals cluster in three weeks and everyone makes numerous car trips, longer stays may shift the problem without easing it."],
  question: ["What distinction is central to the argument?","Quelle distinction structure l’argument ?"],
  options: ["La durée du séjour et ses effets réels.","La route et le transport aérien.","La saison haute et le prix des billets."],
});

export { about };
export default lessons;

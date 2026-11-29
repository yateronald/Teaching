import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-accessible-sport",
  level: "B2",
  title: ["Making a club more accessible","Rendre un club plus accessible"],
  objective: ["Distinguish a physical barrier from an organisational barrier at a sports club.","Distinguez un obstacle matériel d’un obstacle d’organisation dans un club sportif."],
  language: ["Si bien que introduces a consequence. Encore faut-il flags a condition still to be met.","Si bien que introduit une conséquence. Encore faut-il signale une condition qui reste à remplir."],
  models: [["La rampe existe, encore faut-il qu’elle soit accessible aux heures d’entraînement.","The ramp exists, but it still needs to be accessible during practice hours."],["Le matériel est partagé, [si bien que] chaque groupe doit réserver un créneau.","The equipment is shared, so each group has to book a slot."]],
  passage: ["La salle et les vestiaires sont accessibles. En revanche, le règlement impose de venir avec son propre fauteuil de sport. Le club envisage donc d’en acheter deux en prêt.","The court and changing rooms are accessible. The rules, however, require players to bring their own sports wheelchair. The club is considering buying two to lend out."],
  question: ["What barrier would the purchase address?","À quel obstacle l’achat répondrait-il ?"],
  options: ["L’obligation de posséder son matériel.","L’accès aux vestiaires.","La distance jusqu’à la salle."],
});

export { about };
export default lessons;

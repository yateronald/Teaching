import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-climbing",
  level: "A2",
  title: ["Trying indoor climbing","Un essai en salle d’escalade"],
  objective: ["Ask what the climbing centre provides for a first session.","Demandez ce que la salle fournit pour une première séance."],
  language: ["Il faut + infinitive expresses a requirement. On peut + infinitive expresses permission.","Il faut + infinitif indique une obligation. On peut + infinitif indique une permission."],
  models: [["Il faut réserver une séance d’essai.","You need to book a trial session."],["On peut [louer] des chaussons sur place.","You can rent climbing shoes there."]],
  passage: ["Pour votre première séance, on vous prête un baudrier. Les chaussons sont en location, sauf si vous apportez les vôtres.","For your first session we lend you a harness. Climbing shoes are available to rent unless you bring your own."],
  question: ["What is lent for free?","Qu’est-ce qui est prêté gratuitement ?"],
  options: ["Un baudrier.","Des chaussons.","Un sac."],
});

export { about };
export default lessons;

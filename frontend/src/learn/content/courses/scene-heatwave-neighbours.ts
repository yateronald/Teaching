import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-heatwave-neighbours",
  level: "B1",
  title: ["Checking in during a heatwave","Prendre des nouvelles pendant une canicule"],
  objective: ["Offer practical help without assuming what someone needs.","Proposez une aide concrète en laissant la personne exprimer ses besoins."],
  language: ["Si vous le souhaitez keeps an offer optional. Avoir besoin de names a need.","Si vous le souhaitez laisse le choix. Avoir besoin de précise le besoin."],
  models: [["Avez-vous besoin qu’on vous apporte quelque chose ?","Do you need us to bring you anything?"],["Je peux passer ce soir, [si vous le souhaitez].","I can stop by this evening if you like."]],
  passage: ["Merci pour la proposition. J’ai assez d’eau. Ce qui m’aiderait vraiment, c’est un appel cet après-midi pendant que je suis seule.","Thanks for the offer. I have enough water. What would really help is a call this afternoon while I’m on my own."],
  question: ["What help would the neighbour prefer?","Quelle aide la voisine préfère-t-elle ?"],
  options: ["Un appel dans l’après-midi.","De l’eau le soir.","Une visite le matin."],
});

export { about };
export default lessons;

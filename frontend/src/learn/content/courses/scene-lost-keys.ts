import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-lost-keys",
  level: "A1",
  title: ["Looking for your keys","Chercher ses clés"],
  objective: ["Say you cannot find your keys and follow a simple clue.","Dites que vous ne trouvez pas vos clés et suivez un indice."],
  language: ["Sur la table means on it. Sous la table means below it.","Sur la table situe un objet au-dessus du plateau. Sous la table le situe en dessous."],
  models: [["Je ne trouve pas mes clés.","I can’t find my keys."],["Elles sont peut-être [sous] la table.","They might be under the table."]],
  passage: ["J’ai trouvé tes clés dans un pot, près de la porte. Je les ai laissées là.","I found your keys in a pot by the door. I left them there."],
  question: ["Where are the keys now?","Où sont les clés maintenant ?"],
  options: ["Dans un pot près de la porte.","Sous la table.","Dans la serrure."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-hostel-arrival",
  level: "A2",
  title: ["Arriving after reception closes","Arriver après la fermeture de l’accueil"],
  objective: ["Ask how to enter a hostel after the reception desk has closed.","Demandez comment entrer dans une auberge après la fermeture de l’accueil."],
  language: ["Si + present introduces a possible situation. Passer par indicates the way in.","Si + présent introduit une situation possible. Passer par indique le passage emprunté."],
  models: [["Si j’arrive tard, où est la clé ?","If I arrive late, where is the key?"],["Après vingt-deux heures, passez [par] la porte latérale.","After ten p.m., use the side door."]],
  passage: ["Si vous arrivez après vingt-deux heures, la clé sera dans une boîte à côté de la porte latérale. Le code est dans notre dernier message.","If you arrive after ten p.m., the key will be in a box next to the side door. The code is in our last message."],
  question: ["Where do guests find the code?","Où les clients trouvent-ils le code ?"],
  options: ["Dans le dernier message.","Sur la porte principale.","À l’intérieur de la boîte."],
});

export { about };
export default lessons;

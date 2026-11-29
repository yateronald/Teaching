import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-reception",
  level: "A1",
  title: ["My first day at reception","Mon premier jour à l’accueil"],
  objective: ["Introduce yourself and ask for the person you are meeting.","Présentez-vous et demandez à voir la personne qui vous attend."],
  language: ["J’ai rendez-vous avec names the person you’re meeting. Je suis followed by a name identifies you.","J’ai rendez-vous avec désigne la personne attendue. Je suis suivi d’un nom permet de s’identifier."],
  models: [["Bonjour, je suis Leïla Benali.","Hello, I’m Leïla Benali."],["J’ai rendez-vous [avec] Madame Leroy.","I have an appointment with Ms Leroy."]],
  passage: ["Bonjour. Madame Leroy vous attend au deuxième étage. Vous pouvez prendre l’ascenseur à gauche.","Hello. Ms Leroy is waiting for you on the second floor. You can take the elevator on the left."],
  question: ["Where is Ms Leroy waiting?","Où Madame Leroy attend-elle ?"],
  options: ["Au deuxième étage.","Au rez-de-chaussée.","Au premier étage."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-appointments-access",
  level: "B1",
  title: ["Calling to change an appointment","Appeler pour déplacer un rendez-vous"],
  objective: ["Ask to move an appointment and explain a practical constraint.","Demandez à déplacer un rendez-vous et expliquez une contrainte concrète."],
  language: ["Je ne pourrai pas signals a future conflict. À partir de specifies when availability begins.","Je ne pourrai pas annonce un empêchement. À partir de marque le début d’une disponibilité."],
  models: [["Je ne pourrai pas me libérer jeudi matin.","I won’t be able to get away Thursday morning."],["Je suis disponible [à partir de] quinze heures.","I am available from three p.m."]],
  passage: ["J’ai un créneau jeudi à quatorze heures ou vendredi à seize heures. Si vous êtes au travail jusqu’à quinze heures jeudi et vendredi, seul le second conviendra.","I have an opening on Thursday at two or Friday at four. If you work until three on both days, only the second one will suit you."],
  question: ["Which appointment fits?","Quel rendez-vous convient ?"],
  options: ["Celui de vendredi à seize heures.","Celui de jeudi à quatorze heures.","Les deux créneaux."],
});

export { about };
export default lessons;

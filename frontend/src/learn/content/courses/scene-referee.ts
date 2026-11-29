import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-referee",
  level: "B1",
  title: ["Clarifying a call","Une décision de l’arbitre"],
  objective: ["Ask for a referee’s explanation without escalating a disagreement.","Demandez une explication à l’arbitre sans envenimer le désaccord."],
  language: ["Pourriez-vous softens a request. De mon côté lets you present your view as one perspective.","Pourriez-vous atténue la demande. De mon côté permet de présenter son point de vue sans l’imposer."],
  models: [["Pourriez-vous m’expliquer ce que vous avez vu ?","Could you explain what you saw?"],["[De mon côté], j’ai cru que le ballon était encore en jeu.","From where I was standing, I thought the ball was still in play."]],
  passage: ["J’ai laissé le jeu continuer car il n’y avait pas faute. Ensuite, le ballon est sorti entièrement et j’ai sifflé.","I let play continue because there was no foul. Then the ball went completely out and I blew the whistle."],
  question: ["Why did the referee blow the whistle?","Pourquoi l’arbitre a-t-il sifflé ?"],
  options: ["Le ballon est sorti.","Un joueur a commis une faute.","Le match était terminé."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-bike-commute",
  level: "A2",
  title: ["Cycling to work in the rain","Aller au travail à vélo sous la pluie"],
  objective: ["Arrange a cycling route and a meeting point.","Convenez d’un trajet à vélo et d’un point de rendez-vous."],
  language: ["On passe par names an intermediate place. On se retrouve devant gives a meeting point.","On passe par indique une étape. On se retrouve devant fixe un point de rencontre."],
  models: [["On passe par la piste du canal.","We’ll take the canal path."],["On se retrouve [devant] le café à huit heures.","We’ll meet in front of the café at eight."]],
  passage: ["La piste du canal est glissante ce matin. Passons plutôt par la rue des Lilas. On garde le même rendez-vous devant le café.","The canal path is slippery this morning. Let’s take Lilac Street instead. We’ll keep the same meeting place in front of the café."],
  question: ["What changes this morning?","Qu’est-ce qui change ce matin ?"],
  options: ["Le trajet.","Le point de rencontre.","L’heure de rendez-vous."],
});

export { about };
export default lessons;

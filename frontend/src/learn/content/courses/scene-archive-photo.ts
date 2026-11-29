import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-archive-photo",
  level: "B1",
  title: ["Tracing an old photograph","Sur la piste d’une vieille photo"],
  objective: ["Describe what is known about a photograph and signal uncertainty.","Décrivez ce que l’on sait d’une photo et signalez les incertitudes."],
  language: ["D’après attributes information to a source. Il se peut que takes the subjunctive.","D’après attribue une information à une source. Il se peut que se construit avec le subjonctif."],
  models: [["D’après ma tante, la photo a été prise à Arles.","According to my aunt, the picture was taken in Arles."],["Il se peut que le bâtiment [ait changé] d’usage depuis.","The building might have changed use since then."]],
  passage: ["La date figure au dos, mais le lieu reste incertain. Un magasin visible dans le reflet de la vitre pourrait nous aider à identifier la rue.","The date is on the back, but the location is uncertain. A shop visible in the window reflection could help us identify the street."],
  question: ["What might identify the place?","Quel indice pourrait permettre de retrouver le lieu ?"],
  options: ["Un commerce visible dans un reflet.","Le nom du photographe au dos.","Le numéro sur une porte."],
});

export { about };
export default lessons;

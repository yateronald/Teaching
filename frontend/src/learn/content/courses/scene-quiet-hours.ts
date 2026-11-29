import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-quiet-hours",
  level: "A2",
  title: ["Asking for quiet after a shift","Demander du calme après son service"],
  objective: ["Explain why you need a quieter time at home.","Expliquez pourquoi vous avez besoin d’un moment plus calme chez vous."],
  language: ["Est-ce que tu pourrais softens a request. Pendant que links simultaneous actions.","Est-ce que tu pourrais atténue une demande. Pendant que relie deux actions simultanées."],
  models: [["Je travaille de nuit cette semaine.","I’m working nights this week."],["Est-ce que tu [pourrais] fermer la porte doucement le matin ?","Could you shut the door quietly in the morning?"]],
  passage: ["Je rentre à six heures et je dors jusqu’à midi. Tu peux passer l’aspirateur après le déjeuner, quand je suis déjà levé.","I get home at six and sleep until noon. You can vacuum after lunch, when I’m up."],
  question: ["When does the person suggest vacuuming?","Quand la personne propose-t-elle de passer l’aspirateur ?"],
  options: ["Après le déjeuner.","Juste avant six heures.","Pendant la matinée."],
});

export { about };
export default lessons;

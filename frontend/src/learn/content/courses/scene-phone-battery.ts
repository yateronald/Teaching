import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-phone-battery",
  level: "A1",
  title: ["Can I charge my phone?","Je peux charger mon téléphone ?"],
  objective: ["Ask to use an outlet briefly.","Demandez à utiliser une prise quelques minutes."],
  language: ["Je peux + infinitive asks permission. Pour gives a purpose or duration.","Je peux + infinitif demande la permission. Pour indique un but ou une durée."],
  models: [["Mon téléphone n’a plus de batterie.","My phone is out of battery."],["Je peux le brancher [pour] cinq minutes ?","Can I plug it in for five minutes?"]],
  passage: ["Vous pouvez utiliser la prise près de la fenêtre. Celle derrière le comptoir est réservée au personnel.","You can use the outlet by the window. The one behind the counter is for staff."],
  question: ["Which outlet can the customer use?","Quelle prise le client peut-il utiliser ?"],
  options: ["Celle près de la fenêtre.","Celle derrière le comptoir.","Celle du personnel."],
});

export { about };
export default lessons;

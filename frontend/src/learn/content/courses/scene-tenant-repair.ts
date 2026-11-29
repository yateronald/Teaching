import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-tenant-repair",
  level: "B1",
  title: ["Reporting a recurring damp patch","Signaler une trace d’humidité qui revient"],
  objective: ["Explain when a housing problem appears and what has already been checked.","Expliquez quand un problème de logement apparaît et ce qui a déjà été vérifié."],
  language: ["Chaque fois que marks recurrence. Avoir déjà + past participle reports a check already done.","Chaque fois que marque une répétition. Avoir déjà + participe passé signale une vérification effectuée."],
  models: [["La tache revient chaque fois qu’il pleut fort.","The patch comes back every time it rains hard."],["Nous avons [déjà] vérifié que la fenêtre ferme bien.","We’ve already checked that the window closes properly."]],
  passage: ["Le joint a été remplacé, mais l’humidité revient les jours où le vent pousse la pluie contre cette façade. Il faudrait inspecter l’extérieur du mur.","The seal was replaced, but the damp returns on days when the wind drives rain against this side of the building. The outside of the wall needs checking."],
  question: ["Which inspection is proposed next?","Quelle vérification est proposée ensuite ?"],
  options: ["Examiner l’extérieur du mur.","Changer encore le joint.","Tester l’eau du robinet."],
});

export { about };
export default lessons;

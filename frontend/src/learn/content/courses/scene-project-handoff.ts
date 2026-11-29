import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-project-handoff",
  level: "B1",
  title: ["Handing over a project","Passer le relais sur un projet"],
  objective: ["Explain what is complete and what is still pending.","Expliquez ce qui est terminé et ce qui reste à faire."],
  language: ["Il reste à points to outstanding work. Dès que places one action right after another.","Il reste à indique une tâche en suspens. Dès que marque l’enchaînement immédiat de deux actions."],
  models: [["Il reste à faire signer le devis.","The quote still needs to be signed."],["Préviens-moi [dès que] le client confirme la date.","Let me know as soon as the client confirms the date."]],
  passage: ["Le fichier final est déjà sur le serveur et le client l’a validé. Le seul point ouvert, c’est la mise en ligne. J’ai demandé une date à l’équipe technique.","The final file is already on the server and the client approved it. The only outstanding issue is publishing it. I asked the technical team for a date."],
  question: ["What remains to be done?","Que reste-t-il à faire ?"],
  options: ["Mettre le fichier en ligne.","Obtenir l’accord du client.","Déposer le fichier sur le serveur."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-password-reset",
  level: "A2",
  title: ["Getting a new reset link","Obtenir un nouveau lien de réinitialisation"],
  objective: ["Explain why you need another reset link.","Expliquez pourquoi vous avez besoin d’un nouveau lien de réinitialisation."],
  language: ["Ne… plus indicates something has stopped working. Renvoyer means to send again.","Ne… plus indique qu’un fonctionnement a cessé. Renvoyer signifie envoyer de nouveau."],
  models: [["Le lien que j’ai reçu ne fonctionne plus.","The link I received no longer works."],["Pouvez-vous m’en [renvoyer] un ?","Could you send me another one?"]],
  passage: ["Le premier lien a expiré. Je vous envoie le nouveau par courriel, pas par SMS. Utilisez uniquement le dernier lien reçu.","The first link expired. I’ll send the new one by email. Use only the most recent link you receive."],
  question: ["How will the new link arrive?","Comment le nouveau lien arrivera-t-il ?"],
  options: ["Par courriel.","Par SMS.","Par courrier postal."],
});

export { about };
export default lessons;

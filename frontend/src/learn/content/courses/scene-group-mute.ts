import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-group-mute",
  level: "B1",
  title: ["Reducing group chat interruptions","Limiter les interruptions d’un groupe de discussion"],
  objective: ["Explain which alerts you want to keep receiving.","Expliquez quelles alertes vous souhaitez continuer à recevoir."],
  language: ["Mettre en sourdine silences notifications. Sauf si introduces an exception.","Mettre en sourdine coupe les notifications. Sauf si introduit une exception."],
  models: [["J’ai mis la conversation en sourdine.","I muted the conversation."],["Je ne reçois rien [sauf si] quelqu’un me mentionne.","I don’t receive anything unless someone mentions me."]],
  passage: ["J’ai désactivé les alertes de la discussion, mais les appels restent actifs. Quand il y a une urgence, appelle-moi au lieu de m’envoyer un message.","I turned off chat alerts, but calls still come through. If it’s urgent, call me instead of sending a message."],
  question: ["What will still alert the person?","Qu’est-ce qui déclenchera encore une alerte ?"],
  options: ["Un appel.","Un message ordinaire.","Chaque nouvelle réaction."],
});

export { about };
export default lessons;

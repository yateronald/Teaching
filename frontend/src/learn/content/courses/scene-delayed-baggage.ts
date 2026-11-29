import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-delayed-baggage",
  level: "B1",
  title: ["Reporting a delayed bag","Déclarer un bagage retardé"],
  objective: ["Report an absent suitcase and confirm where it should be delivered.","Signalez une valise manquante et confirmez le lieu de livraison souhaité."],
  language: ["N’est toujours pas arrivé marks a delay that is ongoing. Au nom de identifies the recipient.","N’est toujours pas arrivé indique que le retard dure. Au nom de identifie le destinataire."],
  models: [["Ma valise n’est toujours pas arrivée.","My suitcase still hasn’t arrived."],["Le bagage est [au nom de] Salim Haddad.","The luggage is in Salim Haddad’s name."]],
  passage: ["Votre valise partira ce soir, puis le livreur vous appellera demain. Votre hôtel de ce soir n’est pas le même que celui de demain : donnez-nous donc l’adresse de demain.","Your suitcase will leave this evening, and the courier will call you tomorrow. Tonight’s hotel is different from tomorrow’s, so please give us tomorrow’s address."],
  question: ["Which address is needed?","Quelle adresse faut-il donner ?"],
  options: ["Celle de l’hôtel de demain.","Celle de l’hôtel de ce soir.","Celle de l’aéroport."],
});

export { about };
export default lessons;

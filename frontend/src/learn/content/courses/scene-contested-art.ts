import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-contested-art",
  level: "C1",
  title: ["Moderating a museum controversy","Modérer une discussion au musée"],
  objective: ["Restate two conflicting views without implying that they are equivalent.","Reformulez deux visions opposées sans les présenter comme équivalentes."],
  language: ["Pour les uns… pour les autres attributes competing claims. Il ne s’ensuit pas que rejects an inference.","Pour les uns… pour les autres attribue les arguments. Il ne s’ensuit pas que écarte une déduction."],
  models: [["Pour les uns, l’œuvre documente un préjugé ; pour les autres, elle le reconduit.","For some, the work documents a prejudice; for others, it reproduces it."],["La contextualisation est nécessaire ; [il ne s’ensuit pas] qu’elle suffise.","Contextualisation is necessary; it doesn’t follow that it is sufficient."]],
  passage: ["La conservatrice reconnaît que le cartel actuel laisse le contexte dans l’ombre. Elle refuse toutefois d’en déduire que le retrait soit la seule réponse. Elle propose une nouvelle présentation élaborée avec des personnes concernées.","The curator acknowledges that the current caption obscures the context. She nevertheless refuses to infer that removal is the only answer. She proposes a new display developed with people affected."],
  question: ["Which conclusion does the curator reject?","Quelle conclusion la conservatrice écarte-t-elle ?"],
  options: ["Le retrait comme seule solution.","La nécessité de revoir le cartel.","La participation des personnes concernées."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-night-train-access",
  level: "C1",
  title: ["Access to a night train","L’accès au train de nuit"],
  objective: ["Identify the difference between a service advertised and one delivered in practice.","Repérez l’écart entre un service annoncé et sa réalisation sur le terrain."],
  language: ["Encore que introduces a qualification with the subjunctive. En pratique refers to the actual situation.","Encore que nuance avec le subjonctif. En pratique renvoie à la réalité concrète."],
  models: [["Le wagon est annoncé accessible, encore que le quai soit difficile à rejoindre.","The carriage is listed as accessible, although the platform is hard to reach."],["[En pratique], la réservation suppose un échange avec la gare de départ.","In practice, booking requires contacting the departure station."]],
  passage: ["La compagnie garantit une aide à l’embarquement sur demande. Au retour, la gare d’arrivée a toutefois fermé son accueil avant l’heure prévue du train. Le problème concerne donc la continuité de l’assistance, pas l’aménagement de la voiture.","The company guarantees boarding assistance on request. At the end of the return trip, however, the arrival station had closed its reception before the scheduled arrival. The issue is continuity of assistance, not carriage design."],
  question: ["What issue does the speaker highlight?","Quel problème est mis en avant ?"],
  options: ["Une interruption de l’assistance.","Un manque de place dans la voiture.","L’absence de personnel au départ."],
});

export { about };
export default lessons;

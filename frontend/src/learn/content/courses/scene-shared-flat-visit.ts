import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-shared-flat-visit",
  level: "B2",
  title: ["Visiting a shared flat","Visiter une colocation"],
  objective: ["Clarify which household costs are included before committing.","Précisez quelles dépenses sont comprises avant de vous engager."],
  language: ["Compris can follow rent or fees. Reste à la charge de identifies the payer.","Compris peut qualifier une dépense incluse. Reste à la charge de précise qui paie."],
  models: [["Le chauffage est compris dans les charges.","Heating is included in the charges."],["L’abonnement internet [reste à la charge des] colocataires.","The flatmates still have to pay for internet."]],
  passage: ["Les charges comprennent l’eau et le ménage des parties communes. Le chauffage fait l’objet d’une régularisation annuelle, et chaque colocataire paie sa part d’internet à côté.","The charges cover water and cleaning of common areas. Heating is adjusted annually, and each flatmate pays their share of internet separately."],
  question: ["Which cost is paid separately throughout the year?","Quel poste est payé à part tout au long de l’année ?"],
  options: ["Internet.","L’eau.","Le ménage des parties communes."],
});

export { about };
export default lessons;

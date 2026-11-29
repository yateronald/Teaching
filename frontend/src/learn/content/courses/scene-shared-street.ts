import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-shared-street",
  level: "C2",
  title: ["What counts as a shared street?","Que partage-t-on dans une rue partagée ?"],
  objective: ["Challenge a vague consensus by making its assumptions explicit.","Interrogez un consensus apparent en rendant ses présupposés explicites."],
  language: ["Pour autant expresses a limit on inference. Tenir pour acquis marks an untested assumption.","Pour autant borne une déduction. Tenir pour acquis désigne un présupposé non vérifié."],
  models: [["L’accord sur le principe du partage ne tranche pas, pour autant, la répartition de l’espace.","Agreement in principle on sharing does not settle how the space is allocated."],["Le dossier [tient pour acquis] que les usages actuels doivent conserver la même place.","The proposal takes it for granted that current uses should retain the same space."]],
  passage: ["Les promoteurs saluent un projet consensuel : chacun garde sa place. Or la place actuelle n’est pas un point de départ neutre. Elle résulte de décennies de décisions qui privilégient la circulation au détriment du séjour dans la rue.","The sponsors praise the proposal as a compromise in which everyone keeps their place. But today’s allocation is hardly a neutral starting point. It reflects decades of prioritising traffic over spending time on the street."],
  question: ["What is the speaker questioning?","Que remet en question la personne qui parle ?"],
  options: ["La neutralité de la répartition actuelle.","L’existence de plusieurs usages.","La possibilité de débattre du projet."],
});

export { about };
export default lessons;

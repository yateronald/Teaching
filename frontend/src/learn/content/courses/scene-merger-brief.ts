import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-merger-brief",
  level: "C2",
  title: ["Reading a merger announcement closely","Lire entre les lignes d’une annonce de fusion"],
  objective: ["Distinguish a commitment from carefully qualified corporate language.","Distinguez un engagement d’une formulation d’entreprise soigneusement nuancée."],
  language: ["À ce stade limits a statement to the present. N’être pas de nature à assesses a likely effect without making a promise.","À ce stade limite le propos au moment présent. Ne pas être de nature à évalue un effet probable sans formuler de promesse."],
  models: [["À ce stade, aucun changement n’a été arrêté pour les sites régionaux.","At this stage, no changes have been decided for the regional sites."],["La communication ne semble pas [de nature à] lever toutes les incertitudes.","The statement does not appear likely to resolve all uncertainty."]],
  passage: ["Le communiqué précise que les contrats en cours se poursuivront. Sur l’organisation future, il se borne à dire qu’aucun transfert n’est envisagé à ce stade. Il ne fixe ni calendrier de décision ni engagement sur les implantations.","The statement says current contracts will continue. On the future structure, it says only that no transfer is being considered at this stage. It sets neither a decision timeline nor a commitment on locations."],
  question: ["What can employees infer about future locations?","Que peut-on déduire sur les implantations futures ?"],
  options: ["Elles ne font l’objet d’aucune garantie.","Leur maintien est garanti.","Leur fermeture a été décidée."],
});

export { about };
export default lessons;

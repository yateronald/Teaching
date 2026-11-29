import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-data-cleanup",
  level: "B2",
  title: ["Tidying a shared folder","Faire le tri dans un dossier partagé"],
  objective: ["Agree on a file-retention rule and its exceptions.","Convenez d’une règle de conservation des fichiers et de ses exceptions."],
  language: ["Faire le tri describes sorting. À l’exception de sets a boundary explicitly.","Faire le tri désigne l’action de classer et d’éliminer. À l’exception de marque précisément une limite."],
  models: [["Nous faisons le tri par date et par version.","We’re sorting by date and version."],["Archivez les anciens brouillons, [à l’exception des] versions validées.","Archive old drafts except approved versions."]],
  passage: ["Les versions approuvées restent dans le dossier actif. Les doublons sans commentaire sont supprimés, mais un brouillon commenté part aux archives pour conserver les décisions.","Approved versions stay in the active folder. Unannotated duplicates are deleted, but a commented draft is archived to preserve the decisions."],
  question: ["How should a commented draft be handled?","Que faire d’un brouillon commenté ?"],
  options: ["L’archiver.","Le supprimer.","Le garder dans le dossier actif."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-process-change",
  level: "B2",
  title: ["Testing a new process","Tester un nouveau processus"],
  objective: ["Report on a pilot workflow and put its results into perspective.","Présentez les résultats d’un projet pilote en nuançant leur portée."],
  language: ["Sur un échantillon limité limits a conclusion. À l’échelle de refers to applying it across a larger group.","Sur un échantillon limité relativise un résultat. À l’échelle de désigne le périmètre auquel il s’applique."],
  models: [["Le gain est visible sur un échantillon limité.","The gain is visible in a small sample."],["Il reste à vérifier le résultat [à l’échelle de] l’équipe.","We still need to check the result across the whole team."]],
  passage: ["Dix dossiers ont été traités plus vite, mais ils étaient tous simples. Avant d’étendre le processus, nous voulons inclure des dossiers qui nécessitent plusieurs validations.","Ten cases were handled faster, but all of them were simple. Before rolling out the workflow, we want to include cases requiring several approvals."],
  question: ["What does the next test need to include?","Que doit inclure le prochain test ?"],
  options: ["Des dossiers plus complexes.","Un délai de traitement plus court.","Un nouveau logiciel."],
});

export { about };
export default lessons;

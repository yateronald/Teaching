import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-feedback-draft",
  level: "A2",
  title: ["Asking for feedback on a draft","Demander un retour sur un brouillon"],
  objective: ["Ask for help with a specific part of a draft.","Demandez une aide ciblée sur une partie de votre brouillon."],
  language: ["Peux-tu me dire si… asks for specific feedback. Surtout narrows the request.","Peux-tu me dire si… demande un retour précis. Surtout cible la demande."],
  models: [["Peux-tu me dire si mon introduction est claire ?","Can you tell me if my introduction is clear?"],["J’aimerais [surtout] un avis sur la dernière partie.","I’d mostly like feedback on the last section."]],
  passage: ["Ton idée principale est claire. Je relirais surtout le deuxième paragraphe : ton exemple arrive avant l’explication et j’ai dû revenir en arrière.","Your main idea is clear. I’d reread the second paragraph in particular. Your example comes before the explanation, so I had to go back."],
  question: ["Which passage should the learner revisit first?","Quel passage faut-il revoir en priorité ?"],
  options: ["Le deuxième paragraphe.","Le titre.","La conclusion."],
});

export { about };
export default lessons;

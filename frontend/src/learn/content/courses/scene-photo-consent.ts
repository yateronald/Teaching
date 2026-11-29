import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-photo-consent",
  level: "A2",
  title: ["Asking permission before sharing a photo","Demander l’autorisation de partager une photo"],
  objective: ["Ask what someone agrees to have published.","Demandez ce qu’une personne accepte de voir publié."],
  language: ["Ça vous dérange si… asks about possible discomfort. D’accord pour limits consent to an action.","Ça vous dérange si… permet de vérifier si une action gêne. D’accord pour précise l’action acceptée."],
  models: [["Ça vous dérange si je prends une photo ?","Does it bother you if I take a photo?"],["Je suis d’accord [pour] une photo de groupe.","I’m happy to be in a group photo."]],
  passage: ["Vous pouvez me prendre en photo avec les bénévoles. Je préfère qu’elle reste dans l’album privé du groupe, pas sur la page publique.","You can photograph me with the volunteers. I’d prefer the photo to stay in the group’s private album and off the public page."],
  question: ["Where can the photo be shared?","Où la photo peut-elle être partagée ?"],
  options: ["Dans l’album privé du groupe.","Sur la page publique.","Sur n’importe quel réseau."],
});

export { about };
export default lessons;

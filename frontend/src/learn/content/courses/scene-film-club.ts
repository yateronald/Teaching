import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-film-club",
  level: "A2",
  title: ["A film club screening","Une séance au ciné-club"],
  objective: ["Check the conditions for attending a film screening.","Vérifiez les conditions pour assister à une projection."],
  language: ["En version originale describes the film’s language. Sous-titré describes the written translation.","En version originale concerne la langue parlée. Sous-titré concerne la traduction écrite."],
  models: [["Le film passe en version originale.","The film is shown in its original language."],["Il est [sous-titré] en français.","It has French subtitles."]],
  passage: ["La séance de vendredi est complète. Une deuxième séance aura lieu dimanche à seize heures. Votre réservation de vendredi ne sera pas transférée automatiquement.","Friday’s screening is full. There will be a second screening Sunday at four. Your Friday booking won’t be transferred automatically."],
  question: ["What must people do to attend on Sunday?","Que faut-il faire pour venir dimanche ?"],
  options: ["Réserver pour dimanche.","Utiliser le billet de vendredi tel quel.","Venir vendredi plus tôt."],
});

export { about };
export default lessons;

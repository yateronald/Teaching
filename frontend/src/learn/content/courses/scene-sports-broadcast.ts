import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-sports-broadcast",
  level: "C2",
  title: ["What the score conceals","Ce que le score masque"],
  objective: ["Interpret the journalist’s qualification of a result.","Interprétez les réserves qu’un journaliste formule à propos d’un résultat."],
  language: ["À en juger par signals a judgement based on limited evidence. N’en demeure pas moins keeps a claim despite an objection.","À en juger par signale une appréciation fondée sur un indice. N’en demeure pas moins maintient un constat malgré une réserve."],
  models: [["À en juger par le score, on croirait le match à sens unique.","Judging by the score, you would think the match was one-sided."],["La domination territoriale [n’en demeure pas moins] stérile faute d’occasions franches.","The territorial dominance nonetheless came to nothing for lack of clear chances."]],
  passage: ["Le quatre à zéro prête à une lecture trompeuse. Jusqu’au dernier quart d’heure, les occasions s’équilibraient. L’écart sanctionne moins un manque de maîtrise que l’effondrement d’une équipe réduite à dix.","The four–nil score is misleading. Until the last fifteen minutes, chances were even. The margin reflects the collapse of a side reduced to ten rather than a lack of control."],
  question: ["What interpretation does the commentator reject?","Quelle lecture le commentateur écarte-t-il ?"],
  options: ["Une supériorité nette tout au long du match.","Un tournant dans le dernier quart d’heure.","Une baisse de niveau après l’expulsion."],
});

export { about };
export default lessons;

import { situation } from '../situation';

const { about, lessons } = situation({
  id: "scene-club-funding",
  level: "C1",
  title: ["Funding a local club","Financer un club de quartier"],
  objective: ["Separate a grant condition from an outcome the club hopes to achieve.","Distinguez une condition de financement d’un objectif du club."],
  language: ["Sous réserve de introduces a condition. Dont can specify part of a stated total.","Sous réserve de introduit une condition. Dont peut préciser une partie d’un total."],
  models: [["Le budget prévoit trois postes de dépenses, dont le transport des jeunes.","The budget has three expenditure headings, including youth transport."],["Le versement est possible [sous réserve de] joindre les devis.","Payment is possible provided quotes are attached."]],
  passage: ["L’aide couvre les déplacements, à condition que les trajets profitent à des jeunes inscrits au club. Le nombre de nouvelles inscriptions sera suivi, mais il ne détermine pas le versement.","The grant covers travel provided it benefits young club members. New registrations will be monitored but do not determine payment."],
  question: ["What determines eligibility for travel support?","De quoi dépend l’éligibilité des trajets ?"],
  options: ["Ils doivent bénéficier aux jeunes inscrits.","Ils doivent entraîner de nouvelles inscriptions.","Ils doivent tous avoir lieu à l’étranger."],
});

export { about };
export default lessons;

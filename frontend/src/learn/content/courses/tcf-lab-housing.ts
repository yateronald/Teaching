import { tcfLab } from '../tcfLab';

const course = tcfLab('housing', {
  voice: 'm2',
  audio: 'Dire qu’il suffit de limiter les locations touristiques pour faire baisser les loyers, c’est aller un peu vite. Encore faudrait-il que les appartements ainsi libérés reviennent sur le marché locatif plutôt que d’être vendus comme résidences secondaires.',
  phrase: 'La mesure risque de déplacer le problème.',
  contrast: [
    ['Collectif de locataires', 'Raréfaction de l’offre', 'Plafond de nuitées souhaité'],
    ['Association de propriétaires', 'Complément de revenu', 'Critique de la règle uniforme'],
  ],
  listening: [
    'Quelle condition implicite limite l’effet attendu de la restriction touristique ?',
    'Les biens doivent revenir à la location de longue durée.', 'La vente de tout logement doit être interdite.', 'Les touristes doivent quitter la ville.', 'Les résidences secondaires doivent être louées à la semaine.',
    '« Encore faudrait-il » introduit une condition qui ne va pas de soi. Un bien peut changer d’usage sans redevenir accessible aux locataires.',
  ],
  look: 'article',
  passage: 'Collectif de locataires. Chaque appartement transformé en hébergement de passage raréfie une offre déjà insuffisante. Plafonner les nuitées rendrait au quartier sa fonction résidentielle.\n\nAssociation de propriétaires. Louer son domicile pendant les vacances permet à des ménages modestes de rester sur place. Une limite uniforme pénaliserait aussi ceux qui ne retirent aucun logement du marché.',
  reading: [
    'Quelle distinction structure le second avis ?',
    'Louer son propre domicile temporairement ou soustraire un logement entier au marché résidentiel', 'Acheter en ville ou à la campagne', 'Recevoir des touristes ou des proches', 'Payer son loyer ou sa taxe foncière',
    'L’association conteste une règle uniforme en opposant deux usages dont les effets sur l’offre ne sont pas équivalents.',
  ],
  usage: [
    'Un plafond uniforme risque de pénaliser les ménages ___ les revenus sont irréguliers.',
    'dont', 'auxquels', 'que',
    'Le lien à rétablir est « les revenus des ménages ». Il exige « dont ».',
  ],
  extension: [
    'Quel début de synthèse restitue équitablement le désaccord sur les nuitées ?',
    'Le collectif vise la raréfaction des logements, les propriétaires soulignent la diversité des usages.', 'Les propriétaires veulent supprimer toute règle.', 'Le collectif condamne les vacances.', 'Tous préconisent le même plafond.',
    'La formulation conserve les objets distincts des deux arguments et évite les généralisations.',
  ],
  task: 'Pour le site de la ville, comparez les deux positions sur les locations de courte durée. Proposez ensuite une politique et expliquez comment en apprécier les effets.',
  model: 'Le collectif de locataires souhaite limiter les nuitées touristiques pour préserver une offre résidentielle devenue rare. Les propriétaires rappellent que louer ponctuellement son propre domicile procure parfois le complément de revenu qui permet précisément de continuer à habiter le quartier.\n\nUne règle uniforme me paraît donc mal ciblée. Je distinguerais la résidence principale louée pendant une absence et les appartements consacrés toute l’année aux visiteurs. Pour ces derniers, la ville pourrait expérimenter un plafond dans deux quartiers où la demande locative est forte. Encore faudrait-il vérifier le devenir des logements concernés. Si leurs propriétaires préfèrent les vendre comme résidences secondaires, les annonces touristiques auront beau diminuer, les familles ne trouveront pas davantage de logements. Le nombre de nouveaux baux de longue durée serait un indicateur plus convaincant.',
});

export const about = course.about;
export default course.lessons;

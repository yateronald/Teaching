import { tcfLab } from '../tcfLab';

const course = tcfLab('rent', {
  voice: 'f2',
  audio: 'Les chiffres publiés portent sur les annonces retirées du site, pas sur les baux signés. Une annonce peut disparaître parce que le logement est loué, certes, mais aussi parce que le propriétaire a renoncé à le louer.',
  phrase: 'Une annonce retirée ne prouve rien à elle seule.',
  contrast: [
    ['Donnée observée', 'Recul de la médiane affichée', 'Part plus élevée de studios'],
    ['Conclusion non établie', 'Baisse de tous les loyers signés', 'Chaque retrait correspond à un bail'],
  ],
  listening: [
    'Quelle précaution faut-il prendre pour interpréter les retraits d’annonces ?',
    'Éviter de les assimiler tous à des locations conclues', 'Les compter comme des ventes', 'Supposer que les propriétaires ont baissé le prix', 'Écarter les logements déjà loués de toute étude',
    'Une disparition du site a plusieurs causes possibles. Elle ne prouve pas la signature d’un bail.',
  ],
  look: 'article',
  passage: 'Le loyer médian des logements proposés sur la plateforme a reculé en septembre. Dans le même temps, les studios ont représenté une part inhabituellement élevée des annonces. Pour chaque type de logement pris séparément, les loyers affichés ont peu varié.',
  reading: [
    'Comment expliquer la baisse globale malgré la stabilité par catégorie ?',
    'Les petits logements pèsent davantage dans l’ensemble.', 'Tous les propriétaires réduisent leur loyer.', 'Le nombre de baux signés a doublé.', 'Le site exclut désormais les studios.',
    'La composition de l’échantillon change. Une part accrue de studios moins chers peut modifier la médiane globale.',
  ],
  usage: [
    'Les loyers affichés sont plus élevés ___ ceux des baux en cours.',
    'que', 'dont', 'comme',
    'Le comparatif « plus » introduit le second terme avec « que ». « Ceux » reprend les loyers.',
  ],
  extension: [
    'Quelle vérification permettrait le mieux de neutraliser l’effet de la proportion de studios ?',
    'Comparer les loyers à type de logement identique', 'Additionner les loyers de toutes les annonces', 'Supprimer les annonces les plus récentes', 'Ne compter que les annonces retirées',
    'À catégorie constante, le changement de proportion entre catégories cesse de brouiller la comparaison.',
  ],
  task: 'Un ami lit que tous les loyers baissent. Répondez en distinguant l’évolution globale, la composition des annonces et les contrats signés.',
  model: 'Le titre est trop général. La baisse porte sur les prix affichés sur un site où les studios sont plus nombreux ce mois-ci. À type de logement comparable, les prix changent à peine. Et sans connaître les loyers effectivement inscrits dans les baux, on ne sait pas ce que paient les nouveaux locataires.',
});

export const about = course.about;
export default course.lessons;

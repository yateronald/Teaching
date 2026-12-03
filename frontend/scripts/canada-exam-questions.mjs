// Original questions for skills that have small lesson pools at the ends of the syllabus.
// Used only by the private assessment pack. The correct response comes first.
const item = (section, prompt, options, explain) => ({
  section, prompt: { en: prompt, fr: prompt }, options, answer: 0, explain,
});

export const canadaExamQuestions = {
  'tcf-A1-writing': [
    item('writing', 'Vous écrivez à Ana pour déplacer votre rendez-vous à samedi. Quel message convient ?',
      ['Salut Ana, je ne peux pas venir vendredi. On se voit samedi ?', 'Salut Ana, à vendredi comme prévu !', 'Salut Ana, je viens samedi à ton cours de danse.'],
      { en: 'The message explains the change and proposes Saturday.', fr: 'Le message annonce le changement et propose le samedi.' }),
  ],
  'tcf-A1-speaking': [
    item('speaking', 'Dans un entretien, on vous demande : « Vous habitez où ? » Que répondez-vous ?',
      ['J’habite à Gatineau.', 'Je travaille à neuf heures.', 'Je parle français et anglais.'],
      { en: '“Où” asks for a place.', fr: '« Où » demande un lieu.' }),
    item('speaking', 'Vous demandez l’heure de fermeture d’une bibliothèque. Que dites-vous ?',
      ['Bonjour, à quelle heure fermez-vous ?', 'Bonjour, combien coûte l’inscription ?', 'Bonjour, je cherche un livre sur le Canada.'],
      { en: 'This question directly asks for the closing time.', fr: 'Cette question porte directement sur l’heure de fermeture.' }),
  ],
  'tcf-C1-speaking': [
    item('speaking', 'Vous défendez une réduction des horaires de livraison en centre-ville. Quelle réponse reconnaît l’objection des commerçants puis propose un aménagement ?',
      ['Je comprends leur souci d’approvisionnement. On pourrait prévoir un créneau matinal pour les produits frais.', 'Les commerçants n’ont qu’à changer d’activité.', 'Les livraisons sont importantes, donc il est inutile de discuter des horaires.'],
      { en: 'The first response acknowledges the concern and offers a specific adjustment.', fr: 'La première réponse reconnaît la difficulté et avance un aménagement concret.' }),
    item('speaking', 'Comment formuler un avis nuancé sur l’ouverture des bibliothèques le dimanche ?',
      ['J’y suis favorable là où la demande le justifie, à condition que les équipes puissent se relayer.', 'Je suis pour, parce que l’ouverture le dimanche, c’est bien.', 'Il faut ouvrir partout, les mêmes horaires conviennent nécessairement à tous.'],
      { en: 'The answer takes a position and explains the conditions under which it applies.', fr: 'La réponse prend position et précise les conditions qui la rendent défendable.' }),
  ],
  'tcf-C2-writing': [
    item('writing', 'Un premier texte présente la gratuité des musées comme un levier d’accès. Le second souligne que le transport reste un frein. Quelle phrase restitue les deux idées avant votre avis ?',
      ['Les deux textes abordent l’accès aux musées. L’un met l’accent sur le prix d’entrée, tandis que l’autre rappelle le poids des déplacements.', 'Les deux textes démontrent que la gratuité échoue systématiquement.', 'Les musées devraient être gratuits, même si le second texte défend le prix actuel.'],
      { en: 'This version attributes each idea accurately and keeps the writer’s opinion separate.', fr: 'Cette formulation attribue correctement chaque idée et réserve la prise de position pour la suite.' }),
    item('writing', 'Deux documents discutent le télétravail. L’un s’appuie sur une enquête de satisfaction, l’autre sur des observations de terrain. Quelle comparaison distingue correctement leurs preuves ?',
      ['Le premier rapporte des perceptions déclarées, alors que le second décrit des pratiques observées.', 'Les deux documents mesurent directement la productivité.', 'Le témoignage des personnes interrogées suffit à invalider les observations.'],
      { en: 'Reported perceptions and observed practices are different kinds of evidence.', fr: 'Les perceptions déclarées et les pratiques observées sont deux types de preuves distincts.' }),
  ],
  'tcf-C2-speaking': [
    item('speaking', 'On vous oppose un cas où la semaine de quatre jours a alourdi la charge. Quelle réponse ajuste votre argument sans ignorer cet exemple ?',
      ['Ce cas montre la limite d’une compression des horaires. Mon argument vaut lorsqu’on réduit aussi la charge ou qu’on réorganise les tâches.', 'Ce cas est gênant, donc tournons-nous vers un autre sujet.', 'Un contre-exemple ne change jamais rien à un raisonnement.'],
      { en: 'The speaker identifies which assumption needs to change and narrows the claim.', fr: 'L’intervenant identifie l’hypothèse en cause et précise la portée de son argument.' }),
    item('speaking', 'La question porte sur la régulation des locations touristiques. Quelle conclusion répond au sujet en affirmant une orientation concrète ?',
      ['Je privilégierais des plafonds dans les quartiers où la pression est démontrée, avec un réexamen après un an.', 'La question est complexe, il existe des arguments dans les deux sens.', 'Pour conclure, mon dernier voyage confirme que les logements de vacances sont pratiques.'],
      { en: 'The conclusion gives a targeted proposal with a way to review it.', fr: 'La conclusion propose une mesure ciblée et précise comment la réexaminer.' }),
  ],
  'tef-A1-writing': [
    item('writing', 'Un bref article commence ainsi : « Ce matin, le train s’est arrêté en pleine campagne. » Quelle phrase peut poursuivre le récit ?',
      ['Quelques minutes plus tard, le conducteur a annoncé une panne.', 'Bonjour, à quelle heure part votre train ?', 'Je préfère toujours voyager le week-end.'],
      { en: 'The continuation says what happened next and keeps the same setting.', fr: 'La suite raconte ce qui arrive ensuite dans la même situation.' }),
    item('writing', 'Vous vous entraînez à donner une raison. Quelle phrase défend clairement l’ouverture d’une salle de sport le soir ?',
      ['Il faut ouvrir le soir parce que beaucoup de gens travaillent la journée.', 'La salle est à côté de la poste.', 'Je vais à la piscine demain matin.'],
      { en: 'The answer states the proposal and supports it with a reason.', fr: 'La phrase formule une proposition et la justifie.' }),
  ],
};

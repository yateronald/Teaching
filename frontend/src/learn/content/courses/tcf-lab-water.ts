import { tcfLab } from '../tcfLab';

const course = tcfLab('water', {
  voice: 'f',
  audio: 'Hier, on évoquait une crue exceptionnelle. Les dernières mesures nous conduisent à relativiser ce scénario, sans pour autant l’écarter. Tout dépendra de la vitesse à laquelle fondra la neige en amont. Lever l’alerte à ce stade serait à mon sens prématuré.',
  phrase: 'Rien ne justifie de lever l’alerte.',
  contrast: [
    ['Constat ou prévision révisée', 'Cote prévue plus basse en amont', 'Scénario exceptionnel moins probable'],
    ['Incertitude persistante', 'Vitesse future de la fonte', 'Apport du second cours d’eau'],
  ],
  listening: [
    'Que recommande la spécialiste à propos de l’alerte ?',
    'La maintenir malgré un scénario moins probable', 'La lever puisque la fonte a cessé', 'Annoncer une crue certaine', 'Attendre de nouvelles chutes de neige pour la lancer',
    '« Relativiser » réduit la probabilité. La précision « sans pour autant l’écarter » maintient le risque.',
  ],
  look: 'notice',
  passage: 'Bulletin du bassin nord. La cote prévue à l’amont a été revue à la baisse. Cette révision ne s’applique pas aux communes situées en aval du confluent, où l’apport du second cours d’eau reste difficile à estimer. Prochaine actualisation à 18 h.',
  reading: [
    'Pourquoi une commune en aval ne peut-elle reprendre telle quelle la nouvelle prévision ?',
    'Un autre affluent introduit une inconnue.', 'La révision ne prendra effet qu’à 18 h.', 'La neige ne fond jamais en aval.', 'La prévision concerne uniquement les routes.',
    'La révision est géographiquement limitée. Le confluent ajoute une variable dont l’effet demeure incertain.',
  ],
  usage: [
    'Une amélioration est possible, ___ le risque ait disparu.',
    'sans que', 'parce que', 'dès que',
    'Le subjonctif après « sans que » permet de dissocier une évolution favorable de la disparition du risque.',
  ],
  extension: [
    'Quelle variable reste déterminante dans le bulletin oral sur la crue ?',
    'La rapidité de la fonte en amont', 'Le prix des travaux', 'La durée de la réunion', 'La hauteur des quais en ville',
    '« Tout dépendra » annonce le facteur qui peut modifier la prévision.',
  ],
  task: 'Préparez une mise au point pour la radio. Distinguez la nouvelle estimation, sa limite géographique et la prochaine étape.',
  model: 'Les dernières mesures rendent le scénario d’une crue exceptionnelle moins probable en amont. Cela ne signifie ni que le risque est écarté ni que cette révision vaut pour toutes les communes. En aval du confluent, l’apport du second cours d’eau reste incertain. Le prochain bulletin, attendu à dix-huit heures, devrait permettre de préciser la situation.',
});

export const about = course.about;
export default course.lessons;

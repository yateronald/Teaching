import { tcfLab } from '../tcfLab';

const course = tcfLab('merit', {
  voice: 'f2',
  audio: 'À supposer même qu’on puisse mesurer l’effort, ce dont je doute, on aurait encore à décider si l’on récompense la distance parcourue ou le point d’arrivée. Les deux coïncident rarement, et c’est bien là ce que masque notre bel éloge du mérite.',
  phrase: 'Encore faudrait-il s’entendre sur le mérite.',
  contrast: [
    ['Performance finale', 'Première place', 'Meilleure note obtenue'],
    ['Progression', 'Places gagnées', 'Écart entre deux notes successives'],
  ],
  listening: [
    'Pourquoi la mesure de l’effort ne suffirait-elle pas à régler le débat ?',
    'Il resterait à choisir ce que l’on veut récompenser.', 'Elle désignerait toujours le même gagnant.', 'Le point de départ serait identique pour tous.', 'Aucun progrès ne pourrait être observé.',
    'Même en accordant provisoirement la possibilité de mesurer l’effort, la personne maintient une objection de principe.',
  ],
  look: 'article',
  passage: 'Une bourse récompense le meilleur résultat final. Le comité la présente comme une reconnaissance des progrès accomplis. Une candidate passée de la dernière à la deuxième place demande simplement si le jury a consulté les résultats de l’année précédente.',
  reading: [
    'Quelle est la force argumentative de la question de la candidate ?',
    'Elle révèle qu’un progrès exige au moins deux repères.', 'Elle démontre qu’elle mérite automatiquement la bourse.', 'Elle conteste la validité de sa note finale.', 'Elle demande un second examen.',
    'Sa question fait apparaître la donnée manquante sans prétendre que son propre progrès soit nécessairement le plus grand.',
  ],
  usage: [
    'À supposer même que l’effort ___ mesurable, que récompenserait-on ?',
    'soit', 'est', 'sera',
    '« À supposer même que » concède une hypothèse au subjonctif sans l’adopter comme vérité.',
  ],
  extension: [
    '« Un classement unique est pourtant plus transparent. » Quelle réponse distingue transparence et pertinence ?',
    'On peut publier un critère parfaitement clair qui mesure autre chose que le progrès.', 'Tout classement transparent est juste par définition.', 'La transparence n’a aucune valeur dans ce débat.', 'Je propose de ne publier aucune règle.',
    'La réponse accepte l’avantage invoqué sans le confondre avec l’adéquation au but poursuivi.',
  ],
  task: 'À l’oral, répondez à la question « Faut-il réserver les bourses aux plus méritants ? ». Proposez une définition, éprouvez-la sur un cas limite et tranchez.',
  model: 'Si par mérite on entend le meilleur classement, je réserverais ce critère aux prix qui distinguent une performance. Une bourse d’études engage aussi l’avenir. Imaginons une candidate qui a remonté toute la promotion sans atteindre la première place et qui, faute de moyens, devra interrompre ses études. Je prendrais en compte sa progression et ses ressources, à condition qu’elle ait atteint le niveau indispensable pour poursuivre. Je refuse donc un classement unique pour ces deux décisions.',
});

export const about = course.about;
export default course.lessons;

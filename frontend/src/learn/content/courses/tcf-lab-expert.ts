import { tcfLab } from '../tcfLab';

const course = tcfLab('expert', {
  voice: 'm2',
  audio: 'Qu’il faille trancher avant que les chercheurs ne se soient mis d’accord ne m’effraie guère. Ce qui m’inquiète, c’est qu’une fois la décision prise, on soit tenté de la présenter comme la seule que la science autorisait, histoire de n’avoir plus à en répondre.',
  phrase: 'Décider n’implique pas que le doute ait disparu.',
  contrast: [
    ['Estimation scientifique', 'Probabilité d’un dommage', 'Ampleur attendue des effets'],
    ['Arbitrage collectif', 'Risque jugé acceptable', 'Poids accordé au coût du retard'],
  ],
  listening: [
    'Que redoute la personne à propos du recours aux experts ?',
    'Que les décideurs invoquent la science pour éluder leur responsabilité', 'Que toute décision précède le consensus', 'Que les chercheurs publient leurs désaccords', 'Que le public exige des explications',
    'La tournure « ce qui m’inquiète » désigne la justification rétrospective, et non le fait de décider dans l’incertitude.',
  ],
  look: 'article',
  passage: 'Deux équipes s’accordent sur les conséquences probables d’un projet. La première préconise de le différer, la seconde de le lancer. À lire leurs rapports, on découvre que les unes et les autres ont chiffré les mêmes risques mais n’ont pas attribué le même poids au coût de l’attente.',
  reading: [
    'Sur quel terrain faut-il chercher l’origine des recommandations opposées ?',
    'La hiérarchie des conséquences jugées acceptables', 'La falsification des risques par une équipe', 'L’absence de données communes', 'Le calendrier de publication des rapports',
    'L’accord sur les estimations n’implique pas un accord sur la valeur accordée à chaque conséquence.',
  ],
  usage: [
    'Il faut trancher avant que les avis ne ___.',
    'convergent', 'convergeront', 'convergeraient',
    '« Avant que » appelle le subjonctif. Le « ne » explétif est facultatif et ne marque pas un refus de converger.',
  ],
  extension: [
    '« Les experts divergent, nous ne pouvons donc rien faire. » Quelle relance remet en cause la neutralité de l’attente ?',
    'Quels risques acceptons-nous en différant le projet ?', 'Quand a eu lieu la dernière réunion ?', 'Combien de pages compte le rapport ?', 'Pouvez-vous répéter le nom du comité ?',
    'La relance réintroduit le report parmi les décisions dont les conséquences doivent être évaluées.',
  ],
  task: 'À l’oral, répondez à un élu qui veut attendre l’unanimité des experts. Distinguez estimation et décision, puis proposez une condition de révision.',
  model: 'Attendre ne nous dispense pas de choisir, puisque le retard peut lui-même avoir un coût. Les experts peuvent s’accorder sur une probabilité sans partager notre appréciation des conséquences. Je lancerais une phase limitée en publiant les raisons de cet arbitrage. Si les effets observés dépassaient le seuil annoncé avant le lancement, nous suspendrions le projet. L’incertitude justifie ici la possibilité de revenir sur la décision, sans imposer l’immobilité.',
});

export const about = course.about;
export default course.lessons;

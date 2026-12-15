import { tcfLab } from '../tcfLab';

const course = tcfLab('award', {
  voice: 'f',
  audio: 'Il aura fallu, pour que le jury découvre cette romancière, qu’un éditeur étranger nous la fasse lire en traduction. Réjouissons-nous donc de la clairvoyance dont nous faisons preuve ce soir, avec, si mes comptes sont bons, une petite vingtaine d’années de retard. Le prix, lui, est amplement mérité.',
  phrase: 'Ce retard en dit long sur le jury.',
  contrast: [
    ['Éloge sincère', 'La qualité de l’œuvre', 'Le bien-fondé du prix'],
    ['Ironie du discours', 'La clairvoyance du jury', 'La rapidité de la découverte'],
  ],
  listening: [
    'Qui le discours de remise du prix égratigne-t-il avant tout ?',
    'Le jury dont fait partie la personne qui parle', 'La romancière récompensée', 'L’éditeur étranger', 'Le traducteur du roman',
    'L’éloge de « notre clairvoyance » est contredit par les vingt ans de retard. Le locuteur s’inclut dans la critique, tout en défendant le mérite de l’œuvre.',
  ],
  look: 'article',
  passage: 'Le palmarès salue une « révélation ». Il faudrait pour cela convenir que l’œuvre, forte de douze romans, attendait pour exister que nous la remarquions. À moins que la révélation ne concerne, plus modestement, l’étendue de nos propres angles morts.',
  reading: [
    'Quelle opération le chroniqueur fait-il subir au mot « révélation » ?',
    'Il en déplace l’objet de la romancière vers les lacunes de la critique.', 'Il en réserve l’usage aux premiers romans traduits.', 'Il s’en sert pour dénoncer le manque de talent de l’autrice.', 'Il en fait un synonyme de succès commercial.',
    'La pointe finale retourne le terme contre ceux qui prétendent découvrir une œuvre déjà abondante.',
  ],
  usage: [
    'Il aura fallu vingt ans pour que le jury la ___.',
    'découvre', 'découvrira', 'découvrirait',
    '« Pour que » impose le subjonctif. Le futur antérieur de la principale dresse ici un bilan rétrospectif.',
  ],
  extension: [
    'Quelle précision empêche d’interpréter l’ironie du discours comme une attaque contre la lauréate ?',
    'L’affirmation finale que le prix est mérité', 'La mention du nombre d’années', 'Le rappel de la traduction', 'L’emploi du pluriel',
    'Le détachement « le prix, lui » oppose la décision légitime à la reconnaissance tardive.',
  ],
  task: 'Écrivez une chronique qui félicite l’autrice tout en critiquant le retard de l’institution. Faites porter l’ironie sur le jury, puis levez toute ambiguïté.',
  model: 'Le jury vient de faire preuve d’une précocité remarquable. Il ne lui aura fallu que douze romans et le détour d’une traduction pour reconnaître une voix que tant de lecteurs suivent depuis vingt ans. Si ce délai prête à sourire, la distinction, elle, ne souffre aucune réserve. Puisse ce prix donner à ceux qui nous ont devancés le plaisir de relire cette œuvre et aux autres celui de la découvrir.',
});

export const about = course.about;
export default course.lessons;

import { tcfLab } from '../tcfLab';

const course = tcfLab('studio', {
  voice: 'f2',
  audio: 'Bonjour, c’est Nora, votre voisine du dessus. Je pars demain matin et je rentre lundi soir. Pouvez-vous arroser mes plantes dimanche ?',
  phrase: 'Je rentre chez moi lundi soir.',
  contrast: [
    ['Nora', 'Part en voyage', 'Possède les plantes'],
    ['Zoé', 'Propose de passer dimanche', 'Demande la clé'],
  ],
  listening: [
    'Quand faut-il arroser les plantes ?',
    'Dimanche', 'Lundi matin', 'Lundi soir', 'Tous les jours',
    'Nora rentre lundi. Elle demande de l’aide pour dimanche.',
  ],
  look: 'email',
  passage: 'Bonjour Nora, je peux passer dimanche matin. Pouvez-vous laisser la clé chez le gardien vendredi ? Il est absent le samedi. Merci ! Zoé',
  reading: [
    'Pourquoi faut-il déposer la clé vendredi ?',
    'Le gardien ne sera pas là samedi.', 'Zoé part vendredi.', 'Nora rentre samedi.', 'Les plantes sont dehors.',
    '« Absent » signifie que le gardien ne sera pas sur place.',
  ],
  usage: [
    'Pouvez-vous arroser ___ plantes ?',
    'mes', 'ma', 'mon',
    '« Plantes » est au pluriel. Le possessif est donc « mes ».',
  ],
  extension: [
    'Comment demander poliment un service à une voisine que vous vouvoyez ?',
    'Pourriez-vous passer dimanche ?', 'Passe chez moi dimanche.', 'Tu peux passer dimanche ?', 'Je passe chez vous dimanche.',
    'Le conditionnel adoucit la demande et « vous » respecte le registre.',
  ],
  task: 'Écrivez à votre voisine. Expliquez votre absence et demandez un service pour dimanche. Remerciez-la.',
  model: 'Bonjour Zoé, je pars vendredi et je rentre lundi. Pouvez-vous arroser mes plantes dimanche matin ? Je laisse la clé chez le gardien. Merci beaucoup ! Nora',
});

export const about = course.about;
export default course.lessons;

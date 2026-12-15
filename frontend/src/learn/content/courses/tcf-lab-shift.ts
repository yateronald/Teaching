import { tcfLab } from '../tcfLab';

const course = tcfLab('shift', {
  voice: 'm2',
  audio: 'Je peux te remplacer samedi matin, mais pas l’après-midi. Si tu veux, on échange avec mon service de mardi soir. Dis-moi avant la réunion de demain.',
  phrase: 'Est-ce que tu peux me remplacer ?',
  contrast: [
    ['Accord des collègues', 'Je peux te remplacer.', 'On échange nos services.'],
    ['Validation de la responsable', 'Mireille donne son accord.', 'Le planning peut être modifié.'],
  ],
  listening: [
    'Quel service la personne propose-t-elle de prendre à votre place ?',
    'Celui du samedi matin', 'Celui du mardi soir', 'Celui du samedi après-midi', 'Celui du vendredi soir',
    'Le mardi soir est le service proposé en échange. La disponibilité concerne le samedi matin.',
  ],
  look: 'email',
  passage: 'Équipe du café. Pour échanger deux services, envoyez un seul message avec vos deux noms, les horaires et l’accord des deux collègues. Attendez ma confirmation avant de modifier le planning. Mireille',
  reading: [
    'Quand peut-on changer le planning ?',
    'Après la réponse positive de Mireille', 'Dès que les collègues sont d’accord', 'Avant d’envoyer le message', 'Pendant la prochaine réunion',
    'L’accord entre collègues est nécessaire, mais la responsable doit encore confirmer.',
  ],
  usage: [
    'Si tu es libre samedi, je ___ travailler mardi.',
    'peux', 'pouvoir', 'peut',
    'Après « si » au présent, une proposition réalisable peut aussi être au présent. Avec « je », on écrit « peux ».',
  ],
  extension: [
    'Quelle formule demande une confirmation à la responsable sans présenter l’échange comme acquis ?',
    'Pourriez-vous valider ce changement ?', 'Le planning a déjà été modifié.', 'Merci pour votre accord de lundi.', 'Nous avons décidé de changer le planning.',
    'La question laisse la décision à la responsable.',
  ],
  task: 'Écrivez à Mireille au nom de Nora et de Jules pour demander un échange. Donnez la raison, les deux horaires et demandez une confirmation.',
  model: 'Bonjour Mireille, je dois accompagner ma fille à un rendez-vous samedi matin et je cherche à échanger mon service. Jules est d’accord pour me remplacer ce samedi de huit heures à midi. En échange, je travaillerai à sa place mardi de seize heures à vingt heures. Nous sommes tous les deux disponibles à ces horaires. Pouvez-vous nous confirmer cet échange avant la réunion de demain ? Merci beaucoup, Nora',
});

export const about = course.about;
export default course.lessons;

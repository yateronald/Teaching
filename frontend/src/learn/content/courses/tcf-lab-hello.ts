import { tcfLab } from '../tcfLab';

const course = tcfLab('hello', {
  voice: 'm2',
  audio: 'Je m’appelle Adam. Je suis né à Dakar, mais maintenant j’habite à Laval. Ma sœur, elle, vit à Québec.',
  phrase: 'J’habite à Laval avec mon frère.',
  contrast: [
    ['Origine', 'Je suis né à Dakar.', 'Je viens du Sénégal.'],
    ['Domicile actuel', 'Maintenant, je vis à Laval.', 'J’habite près du parc.'],
  ],
  listening: [
    'Dans quelle ville Adam vit-il maintenant ?',
    'À Laval', 'À Dakar', 'À Québec', 'À Ottawa',
    '« Je suis né » indique le lieu de naissance. « Maintenant » introduit le domicile actuel.',
  ],
  look: 'ad',
  passage: 'Club de français de Laval. Présentez-vous au premier cours. Dites votre prénom, votre ville et une langue que vous parlez. Pas de photo.',
  reading: [
    'Que demande le club en plus du prénom et de la ville ?',
    'Une langue parlée', 'Une adresse complète', 'Une photo', 'Un numéro de téléphone',
    'Le club veut savoir quelle langue vous parlez.',
  ],
  usage: [
    'Je ___ à Laval depuis un an.',
    'vis', 'vit', 'vivez',
    'Avec « je », le verbe « vivre » se termine par un s.',
  ],
  extension: [
    '« Et vous, depuis quand habitez-vous ici ? »',
    'Depuis le mois de mai.', 'Avec mon cousin.', 'À côté du parc.', 'Dans un studio.',
    '« Depuis quand » appelle un point de départ dans le temps.',
  ],
  task: 'Présentez-vous au club en trois phrases. Ajoutez un détail sur votre famille.',
  model: 'Je m’appelle Awa. J’habite à Laval avec ma sœur. Je parle français et wolof. Mes parents habitent à Dakar.',
});

export const about = course.about;
export default course.lessons;

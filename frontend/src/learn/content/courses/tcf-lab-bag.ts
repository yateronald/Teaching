import { tcfLab } from '../tcfLab';

const course = tcfLab('bag', {
  voice: 'm',
  audio: 'Le sac noir est à moi. La valise verte est à ma mère. Nos billets sont dans la poche de mon sac.',
  phrase: 'Ma valise est près de la porte.',
  contrast: [
    ['Un seul objet', 'Ma valise', 'Ton billet'],
    ['Plusieurs objets', 'Mes lunettes', 'Nos sacs'],
  ],
  listening: [
    'Où sont les billets de la famille ?',
    'Dans le sac noir', 'Dans la valise verte', 'Sur une table', 'Dans la voiture',
    '« Mon sac » reprend le sac noir. La valise verte appartient à la mère.',
  ],
  look: 'sms',
  passage: 'Paul, ton sac est ici. Ta veste aussi. Mes lunettes sont dans ta poche. Peux-tu me les rapporter ? Merci, Anna.',
  reading: [
    'À qui appartiennent les lunettes ?',
    'À Anna', 'À Paul', 'Aux deux amis', 'À la mère de Paul',
    'Anna écrit « mes lunettes ». La poche est celle de Paul, pas les lunettes.',
  ],
  usage: [
    'Paul cherche ___ valise verte.',
    'sa', 'son', 'ses',
    'Le possessif s’accorde avec « valise », féminin singulier, même quand le propriétaire est un homme.',
  ],
  extension: [
    'Paul et Anna ont deux billets en commun. Comment parlent-ils de ces billets ?',
    'Nos billets', 'Notre billets', 'Ma billets', 'Son billets',
    '« Nos » associe plusieurs propriétaires à un nom pluriel.',
  ],
  task: 'Prévenez Paul que vous avez son sac. Demandez-lui de rapporter vos lunettes.',
  model: 'Paul, ton sac est chez moi. Mes lunettes sont dans ta veste. Tu peux me les rapporter demain matin ?',
});

export const about = course.about;
export default course.lessons;

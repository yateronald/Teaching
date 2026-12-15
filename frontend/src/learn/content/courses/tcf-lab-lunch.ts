import { tcfLab } from '../tcfLab';

const course = tcfLab('lunch', {
  voice: 'm2',
  audio: 'Il reste une soupe aux carottes et deux sandwichs. Pour le dessert, nous avons seulement des pommes.',
  phrase: 'Je prends la soupe sans fromage.',
  contrast: [
    ['Dans la formule', 'Le sandwich', 'Le café'],
    ['En supplément', 'Le jus de pomme', 'Le dessert'],
  ],
  listening: [
    'Quel dessert reste-t-il au café ?',
    'Des pommes', 'Des carottes', 'Une tarte', 'Une glace',
    '« Seulement » limite le choix du dessert aux pommes.',
  ],
  look: 'menu',
  passage: 'Formule du midi : 12 dollars. Soupe ou salade, sandwich et café. Jus de pomme : 3 dollars en plus. Dessert : 4 dollars en plus.',
  reading: [
    'Que peut-on boire sans supplément ?',
    'Un café', 'Un jus de pomme', 'Un thé', 'Un chocolat chaud',
    'Le café figure dans la formule. « En plus » annonce un supplément.',
  ],
  usage: [
    'Je voudrais ___ soupe et un sandwich.',
    'une', 'un', 'des',
    '« Soupe » est féminin singulier. On commande une portion.',
  ],
  extension: [
    'Que reçoit-on avec le sandwich dans la formule de base ?',
    'Une entrée au choix', 'Deux entrées et un dessert', 'Un jus au choix', 'Une tarte et une pomme',
    '« Ou » indique un choix entre la soupe et la salade.',
  ],
  task: 'Commandez le menu avec une entrée et une boisson sans supplément.',
  model: 'Bonjour, je voudrais la formule du midi avec une salade, un sandwich et un café, s’il vous plaît.',
});

export const about = course.about;
export default course.lessons;

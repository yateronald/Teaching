import { tcfLab } from '../tcfLab';

const course = tcfLab('bike', {
  voice: 'm',
  audio: 'Le casque est compris dans le prix. En revanche, pour un panier, comptez trois dollars de plus. Vous pouvez rendre le vélo dans une autre boutique sans supplément.',
  phrase: 'Le casque est compris dans le prix.',
  contrast: [
    ['Inclus', 'Le casque', 'Le cadenas'],
    ['En supplément', 'Ajouter un panier', 'Passer de quatre à cinq heures'],
  ],
  listening: [
    'Quel service coûte trois dollars de plus ?',
    'Ajouter un panier', 'Emprunter un casque', 'Rendre le vélo ailleurs', 'Réserver par téléphone',
    '« En revanche » introduit ce qui est payant, après le casque inclus.',
  ],
  look: 'ad',
  passage: 'Vélo du canal. Demi-journée : 14 dollars pour quatre heures au maximum. Journée : 22 dollars. Un cadenas par vélo est fourni. Panier : 3 dollars. Pas de frais pour le retour dans une autre agence.',
  reading: [
    'Combien coûte une promenade de cinq heures avec un panier ?',
    '25 dollars', '17 dollars', '22 dollars', '14 dollars',
    'Cinq heures dépassent la demi-journée. Il faut donc ajouter trois dollars au tarif de la journée.',
  ],
  usage: [
    'Le prix comprend un casque ___ un cadenas.',
    'et', 'mais', 'sans',
    '« Et » additionne les deux accessoires fournis.',
  ],
  extension: [
    'Quel accessoire de sécurité est explicitement fourni par vélo dans l’annonce écrite ?',
    'Un cadenas', 'Une sonnette de rechange', 'Un éclairage neuf', 'Un gilet',
    'La mention « par vélo » indique qu’un cadenas est prévu pour chacun.',
  ],
  task: 'Conseillez la bonne formule à une amie qui veut rouler cinq heures. Précisez le coût du panier et le retour.',
  model: 'Pour cinq heures, prends la formule à la journée. Avec un panier, tu paieras vingt-cinq dollars. Le casque et le cadenas sont inclus. Tu peux rendre le vélo dans une autre agence sans payer plus.',
});

export const about = course.about;
export default course.lessons;

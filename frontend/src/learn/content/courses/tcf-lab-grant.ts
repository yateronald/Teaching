import { tcfLab } from '../tcfLab';

const course = tcfLab('grant', {
  voice: 'm',
  audio: 'Le financement est acquis pour autant que la ville fournisse un local. Je précise que, même si le dossier a été accepté, aucun versement ne sera effectué avant la signature de la convention.',
  phrase: 'Il faut que la ville fournisse un local.',
  contrast: [
    ['Sélection du projet', 'Budget équilibré', 'Activités ouvertes au quartier'],
    ['Versement de l’aide', 'Convention signée avant paiement', 'Aucun paiement avant signature'],
  ],
  listening: [
    'Que doit-il encore se passer avant le premier versement ?',
    'La convention doit être signée.', 'Un second dossier doit être envoyé.', 'Le local doit être vendu.', 'La ville doit retirer son soutien.',
    'L’accord sur le dossier et le versement sont deux étapes distinctes. La signature précède le paiement.',
  ],
  look: 'notice',
  passage: 'Les projets seront retenus à condition que leur budget soit équilibré et que les activités soient ouvertes au quartier. Les associations déjà subventionnées peuvent participer, à moins que leur bilan précédent ne manque au dossier.',
  reading: [
    'Quelle association déjà subventionnée remplit toutes les conditions ?',
    'Celle qui joint son bilan, équilibre ses comptes et accueille le quartier', 'Celle qui réserve les ateliers à ses membres', 'Celle qui oublie son bilan malgré un budget équilibré', 'Celle dont les dépenses dépassent les recettes',
    '« À moins que » introduit une exception. Le « ne » ne transforme pas l’absence de bilan en condition favorable.',
  ],
  usage: [
    'Nous verserons l’aide pourvu que vous ___ la convention.',
    'signiez', 'signez', 'signerez',
    '« Pourvu que » commande le subjonctif. La terminaison de « vous » est ici « iez ».',
  ],
  extension: [
    'Quelle phrase présente une exception à l’attribution de l’aide ?',
    'L’aide sera versée à moins que le projet ne soit retiré.', 'L’aide sera versée puisque le budget est prêt.', 'L’aide a déjà été versée.', 'Le projet est financé depuis mai.',
    '« À moins que » introduit le cas qui empêcherait le versement.',
  ],
  task: 'Expliquez à une association deux conditions de sélection et une étape avant le paiement. Employez le subjonctif.',
  model: 'Votre projet peut être retenu à condition que les dépenses ne dépassent pas les recettes et que tous les habitants du quartier puissent participer. Si vous avez déjà reçu une aide, joignez aussi votre bilan. Une fois le dossier accepté, il faudra encore que vous signiez la convention avant le premier versement.',
});

export const about = course.about;
export default course.lessons;

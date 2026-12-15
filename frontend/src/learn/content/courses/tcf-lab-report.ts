import { tcfLab } from '../tcfLab';

const course = tcfLab('report', {
  voice: 'f2',
  audio: 'Lundi, la directrice nous a assuré que les résultats seraient disponibles le lendemain. Mercredi matin, nous attendions toujours. Depuis, elle a précisé que seul le jury les avait reçus mardi.',
  phrase: 'Elle a annoncé que le jury se réunirait.',
  contrast: [
    ['Annonce du jeudi', 'Demain, nous publierons le classement.', 'Les révisions ouvriront lundi.'],
    ['Récit ultérieur', 'Le classement devait paraître le lendemain.', 'Les révisions ouvriraient le lundi suivant.'],
  ],
  listening: [
    'Qui a eu accès aux résultats mardi ?',
    'Les membres du jury', 'Tous les candidats', 'Les journalistes', 'Les familles des candidats',
    '« Seul le jury » restreint la portée de la promesse initiale. Le public n’a encore rien reçu mercredi.',
  ],
  look: 'email',
  passage: 'Message reçu jeudi. « Nous publierons le classement demain. Vous pourrez demander une révision ici dès lundi. » La rédaction reprend ce message dans son édition du samedi.',
  reading: [
    'Quelle phrase respecte le calendrier initial ?',
    'Jeudi, le comité a annoncé qu’il publierait le classement le lendemain.', 'Le comité a promis de publier le classement le lundi suivant.', 'Le comité avait publié le classement la veille du jeudi.', 'Jeudi, le comité a annoncé que les révisions ouvraient le lendemain.',
    'Le lendemain du jeudi est vendredi. Le lundi concerne les demandes de révision, pas la publication.',
  ],
  usage: [
    'Elle a promis lundi que le résultat ___ disponible le lendemain.',
    'serait', 'soit', 'a été',
    'Le conditionnel situe un événement futur par rapport à une promesse passée.',
  ],
  extension: [
    'Lundi, le jury promet « Nous répondrons demain ». Quel compte rendu fait jeudi est fidèle ?',
    'Lundi, le jury a promis qu’il répondrait le lendemain.', 'Lundi, le jury a promis de répondre jeudi.', 'Le jury a promis lundi qu’il avait répondu la veille.', 'Lundi, le jury a promis de répondre vendredi.',
    'Le futur devient un conditionnel et « demain » se repère par rapport à lundi.',
  ],
  task: 'Résumez le message du jeudi pour un collègue qui lit votre note samedi. Distinguez la promesse de ce que vous pouvez confirmer.',
  model: 'Jeudi, le comité a annoncé que le classement serait publié le lendemain et que les demandes de révision seraient possibles à partir du lundi suivant. Je n’ai pas encore consulté le site. Je peux donc te transmettre le calendrier annoncé, mais je ne peux pas te confirmer que les résultats sont déjà en ligne.',
});

export const about = course.about;
export default course.lessons;

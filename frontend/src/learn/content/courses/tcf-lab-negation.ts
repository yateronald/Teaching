import { tcfLab } from '../tcfLab';

const course = tcfLab('negation', {
  voice: 'f',
  audio: 'Je n’ai pas refusé cette invitation parce qu’elle émanait de la mairie, comme on l’a écrit. J’ai décliné parce que le débat, présenté comme public, devait se tenir à huis clos. Que la mairie l’organise m’était parfaitement indifférent.',
  phrase: 'C’est le motif du refus qui est contesté.',
  contrast: [
    ['Motif écarté', 'L’identité de l’organisateur', 'Le désir de fuir les questions'],
    ['Motif retenu', 'Le huis clos', 'Le temps nécessaire pour lire les comptes'],
  ],
  listening: [
    'Sur quel point porte le démenti concernant l’invitation ?',
    'La raison attribuée au refus', 'L’existence de l’invitation', 'L’identité de l’organisateur', 'Le fait d’avoir décliné',
    'La deuxième phrase confirme le refus et en remplace la cause. La négation ne porte donc pas sur l’acte lui-même.',
  ],
  look: 'letter',
  passage: '« Je n’ai pas demandé que la séance soit reportée pour échapper aux questions. J’en ai demandé le report afin que les comptes, encore inaccessibles au public, puissent être examinés avant le vote. »',
  reading: [
    'Quelle reformulation lève l’ambiguïté sans modifier le sens ?',
    'La demande de report visait l’examen des comptes et non la fuite devant les questions.', 'Il n’y a jamais eu de demande de report.', 'Les comptes ont été examinés avant la demande.', 'L’auteur a obtenu l’annulation du vote.',
    'Le second énoncé confirme la demande, précise sa finalité et ne dit rien de la décision prise.',
  ],
  usage: [
    'Ce n’est pas que je ___ le débat, c’est que le dossier manque.',
    'craigne', 'crains', 'craindrai',
    '« Ce n’est pas que » écarte une explication au subjonctif. « C’est que » introduit le motif retenu.',
  ],
  extension: [
    'Quelle reformulation nie sans équivoque l’existence même d’une demande de report ?',
    'Je n’ai formulé aucune demande de report.', 'Je n’ai pas demandé le report pour ce motif.', 'Ce n’est pas moi seul qui ai demandé le report.', 'Je n’ai demandé que le report.',
    '« Aucune » exclut l’existence de la demande. « Ne… que » serait restrictif.',
  ],
  task: 'Rédigez un démenti sans ambiguïté. Confirmez la demande de report, rejetez le motif allégué et formulez le motif réel avec une autre structure.',
  model: 'J’ai bien demandé le report de la séance. En revanche, je récuse l’idée selon laquelle j’aurais voulu me soustraire aux questions. Si j’ai proposé une autre date, c’est pour que chacun ait le temps de consulter les comptes avant de se prononcer. Je répondrai volontiers aux questions que leur lecture aura suscitées.',
});

export const about = course.about;
export default course.lessons;

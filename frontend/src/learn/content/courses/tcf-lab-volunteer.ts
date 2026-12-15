import { tcfLab } from '../tcfLab';

const course = tcfLab('volunteer', {
  voice: 'f',
  audio: 'Les bénévoles affectés au départ restent sur place. Ceux qui devaient distribuer de l’eau à mi-parcours, rejoignez plutôt la ligne d’arrivée. Une équipe du club s’occupera du ravitaillement.',
  phrase: 'Les consignes ont changé au dernier moment.',
  contrast: [
    ['Départ', 'Équipe qui reste sur place', 'Poste de départ inchangé'],
    ['Arrivée', 'Ancienne équipe de distribution d’eau', 'Nouveau poste après la consigne'],
  ],
  listening: [
    'Où doivent aller les bénévoles initialement chargés de l’eau ?',
    'À l’arrivée', 'Au départ', 'À mi-parcours', 'Au local du club',
    '« Devaient » rappelle l’ancienne affectation. « Plutôt » introduit la nouvelle.',
  ],
  look: 'email',
  passage: 'Course du canal. Présentez votre badge à votre nouveau poste avant 8 h. Les personnes dont le poste change gardent leur badge initial. Les nouveaux bénévoles sans badge passent d’abord au secrétariat, qui ouvre à 7 h.',
  reading: [
    'Vous avez un badge et vous changez de poste. Quelle consigne vous concerne ?',
    'Présenter le même badge au nouveau poste', 'Faire refaire le badge à sept heures', 'Rester au poste initial', 'Remettre le badge au club la veille',
    'Le secrétariat concerne uniquement les personnes sans badge. Un changement de poste ne rend pas le badge invalide.',
  ],
  usage: [
    'Les bénévoles ___ le poste change gardent leur badge.',
    'dont', 'que', 'où',
    'Il s’agit du poste « des bénévoles ». Ce lien de possession se traduit par « dont ».',
  ],
  extension: [
    'Un bénévole affecté au départ a déjà son badge. Que doit-il faire selon l’annonce ?',
    'Rester à son poste', 'Rejoindre l’arrivée', 'Distribuer de l’eau', 'Repasser au secrétariat',
    'La première consigne distingue les bénévoles du départ de ceux du ravitaillement.',
  ],
  task: 'Prévenez une bénévole qui devait distribuer de l’eau. Précisez le nouveau lieu, l’heure, le badge et la raison du changement.',
  model: 'Bonjour Rose, une équipe du club va distribuer l’eau à notre place. Nous devons donc rejoindre la ligne d’arrivée avant huit heures. Garde ton badge et montre-le directement sur place. Comme nous en avons déjà un, nous pouvons aller à notre nouveau poste sans passer au secrétariat.',
});

export const about = course.about;
export default course.lessons;

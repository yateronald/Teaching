import { tcfLab } from '../tcfLab';

const course = tcfLab('voices', {
  voice: 'm',
  audio: 'Marianne replia la lettre. Ainsi, après trente ans de silence, il lui faudrait encore s’excuser, elle ! Le facteur, qui n’avait pas bougé du seuil, lui tendit un second pli. Elle le laissa tomber dans la corbeille, sans l’ouvrir.',
  phrase: 'Il lui faudrait donc encore se justifier !',
  contrast: [
    ['Récit des faits', 'Marianne replia la lettre.', 'Un employé posa une pancarte.'],
    ['Pensée du personnage', 'Encore s’excuser, elle !', 'Et l’on appelait cela simplifier les démarches !'],
  ],
  listening: [
    'À qui attribuer l’indignation exprimée par « elle » en fin de phrase ?',
    'À Marianne, dont la pensée traverse le récit', 'Au facteur qui attend', 'À un narrateur citant ses propres excuses', 'À un second destinataire nommé dans la lettre',
    'La troisième personne reste celle du récit, mais le détachement final et l’exclamation font entendre le jugement de Marianne.',
  ],
  look: 'page',
  passage: 'Paul contempla la file qui serpentait devant le guichet. Deux heures à patienter pour un tampon, et l’on appelait cela simplifier les démarches ! Un employé vint poser sur la vitre une pancarte annonçant la fermeture du bureau.',
  reading: [
    'Où se manifeste le plus nettement la voix du personnage ?',
    'Dans le commentaire sur la simplification des démarches', 'Dans la première mention de Paul', 'Dans le déplacement de l’employé', 'Dans la description de la vitre',
    'L’exclamation évaluative rompt avec le compte rendu des gestes. La pensée n’est introduite par aucun verbe déclaratif.',
  ],
  usage: [
    'Dire qu’il ___ encore patienter le lendemain !',
    'faudrait', 'faudra-t-il', 'falloir',
    'Le conditionnel transpose un futur dans le repère passé du récit. L’exclamation conserve l’impatience du personnage.',
  ],
  extension: [
    'Quel indice distingue le discours indirect libre d’une pensée explicitement rapportée dans le passage du guichet ?',
    'L’absence de verbe introducteur devant un jugement expressif', 'La présence du mot « employé »', 'La mention d’un lieu public', 'La seule présence du passé simple',
    'Le jugement s’insère dans le récit sans « il pensa que » ni guillemets. Le temps verbal ne suffit pas à lui seul.',
  ],
  task: 'Racontez à la troisième personne la fermeture du guichet. Glissez une pensée ironique sans guillemets ni verbe de pensée, puis revenez à une observation neutre.',
  model: 'Paul relut la pancarte avant de regarder sa montre. Il avait donc traversé la ville pour apprendre que le bureau fermait plus tôt le jour où les horaires étaient prolongés ! Quelle heureuse initiative, décidément. Derrière la vitre, l’employé aligna trois tampons dans un tiroir, tourna la clé et éteignit la lampe.',
});

export const about = course.about;
export default course.lessons;

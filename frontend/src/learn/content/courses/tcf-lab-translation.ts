import { tcfLab } from '../tcfLab';

const course = tcfLab('translation', {
  voice: 'f2',
  audio: 'Je n’ai pas voulu que tous les personnages parlent un français impeccable. Leurs hésitations, leurs reprises, tout ce que mon premier correcteur avait soigneusement effacé, c’est précisément ce qui nous permet de les distinguer sans que leur nom soit mentionné.',
  phrase: 'La maladresse peut relever d’un choix délibéré.',
  contrast: [
    ['Thèse de l’éditeur', 'Travail trop rapide', 'Négligence syntaxique'],
    ['Thèse de la traductrice', 'Respect du rythme oral', 'Distinction des personnages'],
  ],
  listening: [
    'Pourquoi la personne a-t-elle rétabli les hésitations ?',
    'Pour rendre les personnages reconnaissables', 'Pour réduire la longueur du texte', 'Pour satisfaire le premier correcteur', 'Pour éviter toute traduction',
    'Les reprises ont une fonction narrative. Elles distinguent les voix sans qu’il soit nécessaire de nommer les personnages.',
  ],
  look: 'article',
  passage: 'Selon l’éditeur, les ruptures de syntaxe trahissent la précipitation de la traductrice. Cette dernière invoque la fidélité aux voix originales. Sans lui donner systématiquement raison, la critique observe que ces prétendues négligences disparaissent dès que le récit quitte la conversation pour la description. Voilà une distraction singulièrement disciplinée.',
  reading: [
    'Qui suggère que la répartition des ruptures est trop régulière pour être accidentelle ?',
    'La critique', 'L’éditeur', 'Un personnage', 'Le narrateur du roman traduit',
    'La critique s’appuie sur la répartition des ruptures. Elle nuance ainsi l’accusation de l’éditeur sans approuver chaque choix.',
  ],
  usage: [
    'La critique relève ces écarts sans pour autant les ___ tous.',
    'approuver', 'approuve', 'approuvés',
    'Après « sans », l’infinitif garde son complément direct « les ». « Pour autant » limite la portée du constat.',
  ],
  extension: [
    'Quelle réserve empêche d’assimiler la critique à une défense inconditionnelle de la traductrice ?',
    'Sans lui donner systématiquement raison', 'Dès que le récit quitte la conversation', 'Selon l’éditeur', 'La précipitation de la traductrice',
    'La réserve initiale empêche de transformer un argument favorable en approbation générale.',
  ],
  task: 'Rédigez une note distinguant les trois positions. Expliquez pourquoi la dernière phrase est ironique.',
  model: 'L’éditeur voit dans les ruptures une faute de méthode. La traductrice y reconnaît au contraire une exigence de fidélité. La critique déplace le débat vers leur répartition, limitée aux dialogues. En qualifiant la distraction de disciplinée, elle associe deux termes qui se contredisent. Elle laisse ainsi entendre que cette régularité révèle une intention, sans garantir la réussite de chaque passage.',
});

export const about = course.about;
export default course.lessons;

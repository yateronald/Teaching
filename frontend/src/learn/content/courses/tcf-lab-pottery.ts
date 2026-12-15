import { tcfLab } from '../tcfLab';

const course = tcfLab('pottery', {
  voice: 'f',
  audio: 'Notre atelier du jeudi est complet. Il reste de la place le samedi, mais ce groupe a déjà suivi trois cours. Pour débuter, attendez le prochain groupe du lundi.',
  phrase: 'Le matériel est-il fourni ?',
  contrast: [
    ['Information connue', 'Le prix des huit séances', 'La durée du cours du lundi'],
    ['À demander', 'Le prix de la cuisson', 'La date du premier cours'],
  ],
  listening: [
    'Quel atelier convient à une personne qui n’a jamais fait de poterie ?',
    'Le nouveau groupe du lundi', 'Le groupe du jeudi', 'Le cours du samedi déjà commencé', 'Le cours du vendredi',
    '« Pour débuter » permet de repérer le groupe conseillé. Une place libre ne suffit pas.',
  ],
  look: 'ad',
  passage: 'Poterie du quartier. Lundi, 18 h à 20 h. Huit séances pour 120 dollars. Argile comprise. Cuisson des pièces facturée séparément. Tablier conseillé. Inscription par téléphone.',
  reading: [
    'Quelle dépense faut-il prévoir en plus des cours ?',
    'La cuisson', 'L’argile', 'La réservation par téléphone', 'L’accès à la salle',
    '« Facturée séparément » annonce un supplément.',
  ],
  usage: [
    '___ coûte la cuisson de deux bols ?',
    'Combien', 'Quand', 'Comment',
    'Pour obtenir un prix, la question commence par « combien ».',
  ],
  extension: [
    '« L’argile est comprise, mais pas la cuisson. » Quelle relance précise le budget ?',
    'Quel supplément faut-il compter par pièce ?', 'Est-ce que l’argile est comprise ?', 'Où se trouve l’arrêt de bus ?', 'Le cours finit-il à vingt heures ?',
    'La première question porte sur le seul coût qui reste inconnu.',
  ],
  task: 'Téléphonez à l’atelier. Dites que vous débutez et posez trois questions sur la date, la cuisson et l’inscription.',
  model: 'Bonjour, je voudrais apprendre la poterie. Quand commence le nouveau groupe du lundi ? Combien coûte la cuisson d’un bol ? Est-ce que je peux m’inscrire tout de suite par téléphone ? Merci pour ces renseignements.',
});

export const about = course.about;
export default course.lessons;

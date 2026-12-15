import { tcfLab } from '../tcfLab';

const course = tcfLab('heritage', {
  voice: 'm',
  audio: 'On nous promet de reconstruire la halle à l’identique. Fort bien, mais à l’identique de quelle époque ? Celle des marchands, celle de la gare routière ou celle des concerts ? Sous couvert de fidélité, il faudra bien choisir le souvenir de qui l’on entend préserver.',
  phrase: 'Restaurer suppose que l’on choisisse une époque.',
  contrast: [
    ['Restitution de l’origine', 'Dégager la charpente', 'Montrer les gestes des premiers artisans'],
    ['Conservation des strates', 'Maintenir la scène associative', 'Documenter les usages successifs'],
  ],
  listening: [
    'Que remet en cause la succession des questions sur la halle ?',
    'L’idée qu’une seule version du passé ferait naturellement référence', 'La possibilité technique de reconstruire la halle', 'L’existence des concerts', 'Le coût du projet de gare',
    'L’énumération de plusieurs usages dévoile un choix de mémoire derrière une promesse apparemment neutre.',
  ],
  look: 'article',
  passage: 'Texte 1. Restituer la charpente d’origine rendrait lisible un savoir-faire que les aménagements successifs ont masqué. L’édifice lui-même redeviendrait un document.\n\nTexte 2. Les transformations sont aussi des archives. Effacer la scène montée par les associations pour retrouver le premier marché, ce serait écrire l’histoire du bâtiment en arrachant ses dernières pages.',
  reading: [
    'À quoi tient précisément le désaccord sur la valeur documentaire du lieu ?',
    'Au choix entre rendre visible un état fondateur et conserver des strates successives', 'Au refus commun de conserver des traces', 'À la date exacte de construction de la charpente', 'À la nécessité de financer de nouveaux concerts',
    'Les deux textes voient dans le bâtiment un document. Ils divergent sur les éléments qui lui donnent cette valeur.',
  ],
  usage: [
    'Sous prétexte de fidélité, on effacerait les traces ___ les habitants tiennent.',
    'auxquelles', 'dont', 'quelles',
    '« Tenir à » impose « à ». L’antécédent féminin pluriel entraîne « auxquelles ».',
  ],
  extension: [
    'Quelle formulation préserve la valeur documentaire que les deux textes reconnaissent à la halle ?',
    'Le différend porte sur les traces à rendre lisibles.', 'Les uns défendent l’histoire, les autres la nient.', 'Le site n’a de valeur que marchande.', 'Chacun préconise une restitution intégrale.',
    'La question commune concerne les traces matérielles. La divergence porte sur l’époque privilégiée.',
  ],
  task: 'Pour le bulletin municipal, présentez les deux conceptions du patrimoine, puis défendez un projet pour la halle en précisant ce qu’il sacrifierait.',
  model: 'Pour les partisans de la restitution, dégager la charpente initiale permettrait de retrouver les gestes des artisans qui ont construit la halle. Leurs contradicteurs accordent une valeur documentaire comparable aux interventions ultérieures, notamment à la scène qui témoigne de la vie associative du quartier.\n\nJe proposerais de dégager une seule travée, assez vaste pour que la logique de la structure ancienne devienne perceptible, et de conserver la scène en activité. Cette solution sacrifierait la vue d’ensemble qu’offrirait une restitution intégrale. Elle éviterait en revanche de réduire les associations à quelques photographies exposées dans un lieu dont elles auraient été chassées. Une fois par an, artisans et comédiens pourraient y commenter ensemble les transformations du bâtiment. La confrontation de leurs récits rendrait tangible ce que le projet architectural, à lui seul, ne saurait raconter.',
});

export const about = course.about;
export default course.lessons;

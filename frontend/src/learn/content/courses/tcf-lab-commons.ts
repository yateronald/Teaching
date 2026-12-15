import { tcfLab } from '../tcfLab';

const course = tcfLab('commons', {
  voice: 'm2',
  audio: 'Depuis qu’on a retiré les bancs, la place, paraît-il, est rendue à tous. À tous ceux, s’entend, que leurs jambes autorisent à rester debout ou que leur portefeuille autorise à s’asseoir à la terrasse du café. Voilà une universalité bien sélective.',
  phrase: 'La gratuité des lieux reste toute relative.',
  contrast: [
    ['Libre circulation', 'Traverser la place', 'Passer sans consommer'],
    ['Possibilité de séjour', 'Se reposer sur un banc', 'Rester assis sans achat'],
  ],
  listening: [
    'Quelle restriction la formule « à tous ceux » introduit-elle dans le commentaire sur la place ?',
    'Il faut pouvoir rester debout ou consommer pour s’asseoir.', 'L’accès est réservé aux clients du café.', 'Seuls les résidents ont le droit de circuler.', 'Les terrasses sont devenues gratuites.',
    'Le propos distingue le libre passage de la possibilité de s’attarder. Il ne prétend pas que l’entrée soit payante.',
  ],
  look: 'article',
  passage: 'La mairie se targue d’avoir rendu la place à la circulation des piétons. Circuler, assurément. Mais celui qui s’arrête pour souffler devient aussitôt un obstacle au projet dont il était censé être le bénéficiaire. Il fallait donc, pour que la place fût enfin publique, qu’elle cessât d’être un lieu où l’on puisse rester.',
  reading: [
    'Quelle contradiction organise l’argumentation ?',
    'L’aménagement destiné aux piétons exclut une partie de leurs usages.', 'L’interdiction des voitures empêche physiquement tout accès.', 'La mairie remplace le mobilier par des commerces publics.', 'Les piétons exigent de supprimer les zones de repos.',
    'Le texte oppose le piéton en mouvement au même piéton qui se repose. Le bénéficiaire devient un obstacle.',
  ],
  usage: [
    'Le projet est censé profiter à ceux ___ il interdit de s’arrêter.',
    'auxquels', 'dont', 'lesquels',
    'On interdit « à quelqu’un » de faire quelque chose. La préposition est conservée dans « auxquels ».',
  ],
  extension: [
    'Que fait le fragment « Circuler, assurément » dans la critique de la place ?',
    'Il accorde au projet une réussite étroitement délimitée.', 'Il dément toute circulation piétonne.', 'Il reprend sans réserve le bilan municipal.', 'Il demande aux lecteurs de quitter les lieux.',
    'L’infinitif isolé ramène le succès à un seul usage avant la mise en cause des autres.',
  ],
  task: 'Dans une réponse au projet municipal, distinguez accessibilité juridique et possibilité réelle de séjourner sur la place. Proposez un critère d’évaluation.',
  model: 'Sur le plan juridique, personne n’est exclu de la place. Encore faut-il que chacun puisse s’y arrêter sans acheter une boisson ni disposer d’une endurance particulière. Une évaluation fondée sur le seul flux des passants récompenserait précisément ce qui pose problème. Observons aussi la durée des pauses et la diversité des personnes qui s’installent après la remise en place de quelques bancs.',
});

export const about = course.about;
export default course.lessons;

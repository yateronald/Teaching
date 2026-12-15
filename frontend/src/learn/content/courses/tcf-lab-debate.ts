import { tcfLab } from '../tcfLab';

const course = tcfLab('debate', {
  voice: 'm',
  audio: 'Qu’on ne me fasse pas dire que je suis contre la gratuité des bus. Simplement, pour quelqu’un qui termine à minuit, un billet gratuit pour le dernier bus de vingt-deux heures, ça ne change pas grand-chose. Commençons par revoir les horaires.',
  phrase: 'Encore faudrait-il que le bus passe.',
  contrast: [
    ['Tarification', 'Supprimer le prix du billet', 'Réduire le coût des trajets'],
    ['Amplitude du service', 'Ajouter un passage à minuit', 'Retarder le dernier départ'],
  ],
  listening: [
    'Quelle priorité défend la personne interrogée à propos des bus ?',
    'Étendre le service en soirée', 'Supprimer les lignes de nuit', 'Rendre les billets plus chers', 'Réserver la gratuité aux salariés',
    'Le billet gratuit ne sert à rien après le dernier départ. La personne conteste l’ordre des priorités, sans rejeter la gratuité.',
  ],
  look: 'article',
  passage: 'Après six mois de gratuité, le réseau annonce une hausse des déplacements. Les comptages ont toutefois lieu avant 21 h. À la demande des salariés de nuit, la ville expérimentera une ligne tardive, mais uniquement le vendredi.',
  reading: [
    'Quelle limite empêche d’évaluer l’effet de la gratuité sur les retours de nuit ?',
    'La plage horaire des relevés', 'La durée de validité des billets', 'La disparition de la ligne du vendredi', 'Le refus des salariés de participer',
    'Les relevés s’arrêtent avant les retours de nuit. Le projet du vendredi n’apporte aucune mesure rétrospective.',
  ],
  usage: [
    'Encore faudrait-il que le bus ___ après minuit.',
    'passe', 'passera', 'passerait',
    '« Il faudrait que » exige le subjonctif, même quand le verbe principal est au conditionnel.',
  ],
  extension: [
    'À quoi sert l’exemple du salarié qui finit à minuit ?',
    'À montrer qu’un avantage tarifaire ne garantit pas l’accès au service', 'À défendre un supplément de nuit', 'À chiffrer le coût de la gratuité', 'À affirmer que personne ne prend le bus à vingt-deux heures',
    'Le dernier départ précède la fin du travail. L’exemple teste donc l’utilité réelle de la mesure.',
  ],
  task: 'Écrivez au conseil municipal en reconnaissant un avantage de la gratuité. Donnez un exemple de limite et proposez un essai mesurable.',
  model: 'La gratuité allège les dépenses des familles. Pourtant, elle aide peu les employés qui quittent leur poste après le dernier passage. Je propose de tester pendant deux mois un départ à minuit en semaine. Comptons les voyageurs de ce départ et demandons aux salariés si cette solution leur permet de rentrer chez eux.',
});

export const about = course.about;
export default course.lessons;

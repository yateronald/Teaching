import { tcfLab } from '../tcfLab';

const course = tcfLab('room', {
  voice: 'm2',
  audio: 'Dans le loyer, vous avez le chauffage et Internet. Pour l’électricité, on partage la facture à trois. Si vous passez ce soir, vous pourrez aussi rencontrer les autres locataires.',
  phrase: 'Serait-il possible de visiter la chambre demain ?',
  contrast: [
    ['Compris dans le loyer', 'Chauffage', 'Internet'],
    ['À préciser pendant la visite', 'Montant moyen de la facture électrique', 'Organisation du ménage'],
  ],
  listening: [
    'Quelle dépense reste à partager entre les colocataires ?',
    'L’électricité', 'Le chauffage', 'Internet', 'La visite',
    'L’expression « dans le loyer » indique les frais déjà compris. L’électricité est facturée à part.',
  ],
  look: 'ad',
  passage: 'Chambre meublée à louer dès le 1er juillet. Loyer de 620 dollars par mois. Électricité en plus. Visites sur rendez-vous après 17 h en semaine. Le samedi, visites libres de 10 h à midi. Merci de ne pas téléphoner le matin.',
  reading: [
    'Comment visiter sans rendez-vous ?',
    'Venir samedi à onze heures', 'Passer vendredi à dix-huit heures', 'Appeler lundi matin', 'Se présenter dimanche à midi',
    'Les visites libres se font le samedi matin. En semaine, il faut convenir d’une heure.',
  ],
  usage: [
    'Pourriez-vous me dire ___ la chambre est encore libre ?',
    'si', 'est-ce que', 'que',
    'Dans une question indirecte à réponse oui ou non, « si » remplace « est-ce que ».',
  ],
  extension: [
    '« L’électricité est à partager entre trois locataires. » Quelle relance permet d’estimer votre budget ?',
    'Quelle est la part moyenne de chacun en hiver ?', 'Combien y a-t-il de colocataires ?', 'Le chauffage est-il électrique ou au gaz ?', 'À quel étage est la chambre ?',
    'La part individuelle et la saison permettent de préciser la dépense. Le nombre de personnes est déjà connu.',
  ],
  task: 'Appelez pour la chambre. Vérifiez les frais mensuels, demandez une estimation et proposez une visite en semaine.',
  model: 'Bonjour, je vous appelle au sujet de la chambre disponible en juillet. Si je comprends bien, le chauffage est compris dans les six cent vingt dollars. À combien revient en moyenne la part d’électricité par personne ? Je travaille le samedi. Pourrais-je passer jeudi vers dix-huit heures et rencontrer les autres colocataires ?',
});

export const about = course.about;
export default course.lessons;

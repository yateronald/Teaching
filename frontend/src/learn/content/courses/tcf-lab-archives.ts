import { tcfLab } from '../tcfLab';

const course = tcfLab('archives', {
  voice: 'm',
  audio: 'Vous êtes libre d’écouter les témoignages sur place. Pour en diffuser des extraits, en revanche, il vous faudra l’accord des personnes interrogées. Notre autorisation à nous ne vaut que pour la reproduction du support, ce qui prête parfois à confusion.',
  phrase: 'Que couvre exactement votre autorisation ?',
  contrast: [
    ['Accord existant', 'Consultation sur place', 'Diffusion en salle pendant le festival'],
    ['Nouvel accord nécessaire', 'Visite virtuelle sur Internet', 'Publication d’extraits sur le site'],
  ],
  listening: [
    'Quelle distinction faut-il faire avant de diffuser des extraits ?',
    'La copie du support et la diffusion des témoignages relèvent d’accords différents.', 'L’écoute sur place suppose une diffusion publique.', 'Une copie autorise automatiquement toute diffusion.', 'Les témoins décident des horaires de consultation.',
    '« Ne vaut que » limite l’autorisation des archives à la reproduction du support.',
  ],
  look: 'email',
  passage: 'Pour votre exposition, nous pouvons fournir une copie de consultation dès cette semaine. L’accord déjà recueilli auprès des témoins couvre la diffusion dans la salle municipale pendant le festival. Toute mise en ligne devra faire l’objet d’une demande distincte.',
  reading: [
    'Quel point faut-il clarifier pour proposer une visite virtuelle après le festival ?',
    'La procédure d’autorisation pour Internet', 'La couleur des affiches', 'La possibilité de consulter la copie cette semaine', 'Le nombre de casques prêtés sur place',
    'Le lieu et la durée de l’accord sont limités. Internet fait expressément l’objet d’une procédure séparée.',
  ],
  usage: [
    'J’aimerais savoir à qui je dois ___ pour obtenir cet accord.',
    'm’adresser', 'm’adresse', 'me suis adressé',
    'Après « devoir », le verbe pronominal reste à l’infinitif. La question indirecte conserve l’ordre sujet puis verbe.',
  ],
  extension: [
    '« Pour le site, il faudra une nouvelle demande. » Quelle relance fait avancer la démarche ?',
    'Pourriez-vous préciser à qui l’adresser et sous quelle forme ?', 'Faut-il vraiment une nouvelle demande ?', 'Puis-je écouter les archives sur place ?', 'Quel âge a le bâtiment ?',
    'Le principe de la demande est établi. Il reste à en préciser les modalités.',
  ],
  task: 'Vous préparez une exposition en ligne. Reformulez la limite indiquée par les archives, puis demandez à qui vous adresser, quels justificatifs fournir et sous quel délai.',
  model: 'Si je vous suis bien, nous pouvons diffuser les témoignages dans la salle pendant le festival, mais cette permission ne couvre pas notre visite virtuelle. À qui devrions-nous adresser la demande complémentaire ? Faut-il joindre le montage définitif ou une liste des extraits suffit-elle ? Enfin, quel délai faudrait-il prévoir si nous souhaitons ouvrir le site en septembre ?',
});

export const about = course.about;
export default course.lessons;

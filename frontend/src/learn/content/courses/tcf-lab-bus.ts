import { tcfLab } from '../tcfLab';

const course = tcfLab('bus', {
  voice: 'm',
  audio: 'Pour le marché, prenez le bus douze. Pardon, le douze ne passe pas le dimanche. Aujourd’hui, c’est le quatorze.',
  phrase: 'Le bus s’arrête devant le marché.',
  contrast: [
    ['Ligne 12', 'Premier numéro annoncé', 'Ne circule pas dimanche'],
    ['Ligne 14', 'Numéro corrigé', 'Bus à prendre aujourd’hui'],
  ],
  listening: [
    'Quel bus faut-il prendre aujourd’hui ?',
    'Le quatorze', 'Le douze', 'Le deux', 'Le quarante',
    'Après « pardon », la personne corrige le numéro. Le douze ne circule pas le dimanche.',
  ],
  look: 'notice',
  passage: 'Marché du dimanche. Ligne 14 : descente devant la mairie, à l’entrée du marché. Traversez le pont à pied pour rejoindre les stands. Retour devant la poste.',
  reading: [
    'Où attend-on le bus du retour ?',
    'Devant la poste', 'Devant la mairie', 'Sur le pont', 'Au marché',
    '« Descente » indique où sortir. Pour repartir, cherchez « retour ».',
  ],
  usage: [
    'Le bus passe ___ la mairie.',
    'devant', 'chez', 'au',
    '« Devant » indique la position par rapport à un bâtiment ou à un lieu.',
  ],
  extension: [
    'Quel mot annonce la correction du numéro ?',
    'Pardon', 'Pour', 'Marché', 'Dimanche',
    '« Pardon » interrompt la première indication et invite à écouter la suite.',
  ],
  task: 'Dites à un ami quel bus prendre dimanche et où descendre.',
  model: 'Dimanche, prends le bus quatorze et descends devant la mairie. Traverse le pont à pied pour aller au marché.',
});

export const about = course.about;
export default course.lessons;

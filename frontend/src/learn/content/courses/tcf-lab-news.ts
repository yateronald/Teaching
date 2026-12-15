import { tcfLab } from '../tcfLab';

const course = tcfLab('news', {
  voice: 'f',
  audio: 'J’entends bien que l’information a un coût. Mais lorsque mon quartier a été évacué, les seules précisions disponibles figuraient dans un article réservé aux abonnés. À mes yeux, la question n’est pas de savoir si tout doit être gratuit, mais ce qui doit le rester.',
  phrase: 'Je vous l’accorde, mais il y a une limite.',
  contrast: [
    ['Accès immédiat défendu', 'Périmètre d’évacuation', 'Liste des rues privées d’eau'],
    ['Abonnement envisageable', 'Enquête sur les responsabilités', 'Analyse du financement des travaux'],
  ],
  listening: [
    'Quelle frontière la personne souhaite-t-elle tracer dans la presse locale ?',
    'Entre information indispensable et contenu pouvant être payant', 'Entre journalistes bénévoles et salariés', 'Entre informations locales et internationales', 'Entre presse papier et numérique',
    'L’évacuation introduit une exception à la logique de l’abonnement. Le coût du journalisme est reconnu.',
  ],
  look: 'letter',
  passage: 'Une lectrice écrit au journal. « Je paie volontiers pour vos enquêtes. Mais lors de la rupture de la conduite, j’ai dû ouvrir un compte pour connaître les rues touchées. Mon voisin, pourtant abonné, avait oublié son mot de passe. »',
  reading: [
    'Quelle objection nouvelle l’exemple du voisin introduit-il ?',
    'L’identification peut bloquer même un lecteur qui paie.', 'Les enquêtes coûtent trop cher.', 'La conduite n’était pas endommagée.', 'La rédaction ignore les noms de rue.',
    'Le voisin dispose déjà d’un abonnement. La difficulté tient à la procédure d’accès, indépendamment du prix.',
  ],
  usage: [
    '___ le coût des enquêtes, je défends un accès libre aux alertes.',
    'Tout en reconnaissant', 'Malgré que', 'Bien que',
    '« Tout en » suivi du participe présent permet de concéder un fait tout en défendant sa position.',
  ],
  extension: [
    '« Sans abonnements, comment financer les enquêtes ? » Quelle réponse traite l’objection en maintenant une exception ?',
    'Je garderais les enquêtes payantes et ouvrirais les alertes essentielles.', 'La question du financement ne mérite aucune réponse.', 'Les enquêtes devraient toutes disparaître.', 'L’abonnement suffirait à régler tous les problèmes.',
    'La concession préserve une ressource pour la rédaction et explicite la frontière proposée.',
  ],
  task: 'Une rédaction peut-elle faire payer toutes ses informations ? Répondez à l’oral en concédant un argument économique, puis délimitez une exception concrète.',
  model: 'Il serait illusoire de réclamer des enquêtes approfondies sans se demander qui les finance. L’abonnement me paraît donc légitime. Je lui fixerais pourtant une limite. Quand une rue doit être évacuée, connaître le périmètre concerné ne devrait exiger ni paiement ni connexion. On pourrait laisser la consigne accessible à tous et réserver aux abonnés l’enquête ultérieure sur les responsabilités.',
});

export const about = course.about;
export default course.lessons;

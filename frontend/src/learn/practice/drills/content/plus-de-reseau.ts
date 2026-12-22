// A2 vocabulary, a workshop: phone and internet, when things work and when they do not.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'plus-de-reseau',
  memo: {
    title: b('When the phone says no', 'Quand le téléphone dit non'),
    body: b(
      'Two verbs that look alike: **charger** the battery, but **télécharger** an app, from the internet to your phone.\n\n**Allumer** is to switch on, **éteindre** is to switch off, **appuyer sur** un bouton is to press a button.\n\nIt does not work: **ça ne marche pas**, or **il est en panne**. A machine does not travaille.\n\nNo signal: **je n’ai plus de réseau**, or **je ne capte pas**.\n\nOn the phone: **décrocher** (to pick up), **raccrocher** (to hang up), **rappeler** (to call back).',
      'Deux verbes qui se ressemblent : on **charge** la batterie, mais on **télécharge** une application, d’internet vers son téléphone.\n\n**Allumer** et **éteindre** sont des contraires. **Appuyer sur** un bouton : poser le doigt dessus.\n\nIl y a un problème : **ça ne marche pas**, **il est en panne**. Une machine ne travaille pas, elle marche.\n\nPas de signal : **je n’ai plus de réseau**, ou **je ne capte pas**.\n\nAu téléphone : **décrocher** (répondre), **raccrocher** (finir l’appel), **rappeler** (appeler de nouveau).',
    ),
    table: {
      head: [b('The problem', 'Le problème'), b('What you do', 'La solution')],
      rows: [
        ['La batterie est vide.', 'Je branche le chargeur.'],
        ['Je n’ai plus de réseau.', 'Je sors de la cave.'],
        ['J’ai oublié mon mot de passe.', 'Je choisis un nouveau mot de passe.'],
        ['L’application est trop vieille.', 'Je fais une mise à jour.'],
      ],
    },
    examples: [
      { fr: 'Mon ordinateur est **en panne**.', note: b('It has broken down.', 'Il ne marche plus.') },
      { fr: 'La photo est **en pièce jointe**.', note: b('It is attached to the email.', 'Elle est attachée au mail.') },
      { fr: '**Ça marche !**', note: b('It works! Also: all right, agreed.', 'La machine fonctionne. On le dit aussi pour : d’accord.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('At seventy, Bachir buys his first smartphone. Help him with the instructions: match the words.', 'À soixante-dix ans, Bachir achète son premier smartphone. Aidez-le à lire le mode d’emploi : associez les mots.'),
      pairs: [
        ['l’écran', b('the screen', 'on y regarde les images et les messages')],
        ['le chargeur', b('the charger', 'il donne de l’énergie à la batterie')],
        ['la prise', b('the socket', 'elle est sur le mur, pour l’électricité')],
        ['le mot de passe', b('the password', 'un code secret pour ouvrir son compte')],
        ['le lien', b('the link', 'on clique dessus pour ouvrir une page')],
        ['la mise à jour', b('the update', 'une nouvelle version de l’application')],
      ],
      learn: b('The same phone has four names: **un portable** in France, **un cellulaire** in Québec, **un GSM** in Belgium, **un natel** in Switzerland.', 'Le même téléphone a quatre noms : **un portable** en France, **un cellulaire** au Québec, **un GSM** en Belgique, **un natel** en Suisse.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('First evening, first problem. Bachir, in Paris, writes to his niece Yasmine, in Tunis. Complete their messages.', 'Premier soir, premier problème. Bachir, à Paris, écrit à sa nièce Yasmine, à Tunis. Complétez leurs messages.'),
      text: 'Yasmine, c’est ton oncle. Mon nouveau téléphone est tout noir ! Je t’écris avec celui de mon voisin Boris.\n\nLa ___ est sûrement vide, mon oncle. Il faut ___ le téléphone.\n\nMais comment ?\n\nAvec le ___. Il est dans la boîte, avec un petit câble blanc. Tu le branches sur une ___.\n\nC’est fait. Et après ?\n\nAttends dix minutes, puis ___ le téléphone. Le bouton est à droite.\n\nMiracle, ça marche ! Mais il me demande un mot de ___.\n\nChoisis-le bien, et ne le donne à personne !',
      gaps: [
        { a: 'batterie', o: ['batterie', 'prise', 'touche'], why: b('**La batterie** keeps the power of the phone.', '**La batterie** garde l’énergie du téléphone.') },
        { a: 'charger', o: ['charger', 'télécharger', 'raccrocher'], why: b('**Charger** la batterie: to charge it. Télécharger is for an app or a song.', 'On **charge** la batterie. On télécharge une application ou une chanson.') },
        { a: 'chargeur', o: ['chargeur', 'clavier', 'lien'], why: b('Charger gives **le chargeur**. Le clavier is where you type.', 'Charger donne **le chargeur**. Le clavier sert à écrire.') },
        { a: 'prise', o: ['prise', 'place', 'page'], why: b('**Une prise**: the socket on the wall.', '**Une prise** est sur le mur. Elle donne de l’électricité.') },
        { a: 'allume', o: ['allume', 'éteins', 'décroche'], why: b('The screen is black: he must switch the phone on, **allumer**.', 'L’écran est noir : il faut **allumer** le téléphone. Éteindre est le contraire.') },
        { a: 'passe', o: ['passe', 'pas', 'passage'], why: b('**Un mot de passe**: a password.', '**Un mot de passe** : un code secret.') },
      ],
      learn: b('**Allumer** and **éteindre** work for a phone, a lamp, a radio and even a candle.', '**Allumer** et **éteindre** s’emploient pour un téléphone, une lampe, une radio et même une bougie.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Where is the problem: the battery, the signal or the password?', 'D’où vient le problème : la batterie, le réseau ou le mot de passe ?'), choices: ['la batterie', 'le réseau', 'le mot de passe'],
      items: [
        { fr: 'Dans le tunnel, l’appel a été coupé.', a: 1 },
        { fr: 'Il me reste deux pour cent !', a: 0, why: b('The number at the top of the screen: 2% of the battery.', 'Le chiffre en haut de l’écran : 2 % de **la batterie**.') },
        { fr: 'Il faut huit lettres, un chiffre et un signe.', a: 2 },
        { fr: 'Je ne capte rien dans cette cave.', a: 1, why: b('**Capter**: to get a signal.', '**Capter** : recevoir le réseau.') },
        { fr: 'Tu me prêtes ton chargeur ?', a: 0 },
        { fr: 'Je l’ai oublié et je ne peux plus ouvrir mon compte.', a: 2, why: b('You forget **un mot de passe**.', 'On oublie **un mot de passe**, pas le réseau.') },
        { fr: 'Je t’entends très mal, tu peux répéter ?', a: 1 },
        { fr: 'J’ai joué tout l’après-midi, et mon téléphone s’est éteint.', a: 0 },
        { fr: 'Chez mes parents, à la montagne, aucun message n’arrive.', a: 1 },
        { fr: 'Trois erreurs : votre compte est bloqué pendant une heure.', a: 2, why: b('Three wrong **mots de passe**, and the site stops you.', 'Après trois **mots de passe** faux, le site vous arrête.') },
      ],
      learn: b('**Plus de réseau !** The s is silent: there is none left. If you hear the s, it means more: je veux **plus** de réseau.', '**Plus de réseau !** On n’entend pas le s : il n’y en a pas. On entend le s dans : je veux **plus** de réseau, encore un peu.'),
    },
    {
      kind: 'table', prompt: b('Bachir learns fast. Write the opposite of each verb.', 'Bachir apprend vite. Écrivez le contraire de chaque verbe.'),
      cols: [b('Verb', 'Verbe'), b('For example', 'Par exemple'), b('Opposite', 'Contraire')],
      rows: [
        ['allumer', 'l’écran', { a: ['éteindre'] }],
        ['envoyer', 'un message', { a: ['recevoir'] }],
        ['brancher', 'le chargeur', { a: ['débrancher'] }],
        ['se connecter', 'à son compte', { a: ['se déconnecter', 'déconnecter'] }],
        ['monter', 'le son', { a: ['baisser', 'diminuer', 'réduire'] }],
        ['ouvrir', 'une page', { a: ['fermer'] }],
        ['décrocher', 'le téléphone', { a: ['raccrocher'] }],
      ],
      why: b('**Décrocher** and **raccrocher** come from the old telephones: people hung the receiver on a hook, un crochet.', '**Décrocher** et **raccrocher** viennent des téléphones d’autrefois : on accrochait l’écouteur à un crochet.'),
      learn: b('**Dé-** often gives the opposite: brancher, **dé**brancher; charger, **dé**charger; connecter, **dé**connecter.', '**Dé-** donne souvent le contraire : brancher, **dé**brancher ; charger, **dé**charger ; connecter, **dé**connecter.'),
    },
    {
      kind: 'talk', who: 'La technicienne', prompt: b('Three days later, nobody can reach Bachir. He calls for help from his neighbour’s phone. Answer for him.', 'Trois jours plus tard, personne ne peut joindre Bachir. Il demande de l’aide avec le téléphone de son voisin. Répondez à sa place.'),
      scene: b('The screen is on and the battery is full, but he cannot call anyone.', 'L’écran est allumé et la batterie est pleine, mais il ne peut appeler personne.'),
      turns: [
        { them: 'Service clients, bonjour. Quel est le problème ?' },
        { say: ['Je n’ai plus de réseau depuis ce matin.', 'Je n’ai plus de batterie depuis ce matin.', 'Je n’ai plus de prise depuis ce matin.'], why: b('He cannot call, but the battery is full: it is **le réseau**.', 'Il ne peut pas appeler, mais la batterie est pleine : c’est **le réseau**.') },
        { them: 'Vous avez essayé d’éteindre le téléphone, puis de le rallumer ?' },
        { say: ['Oui, deux fois, mais ça ne marche pas.', 'Oui, deux fois, mais ça ne travaille pas.', 'Oui, deux fois, mais ça ne court pas.'], why: b('In French, a person travaille, a machine **marche**.', 'Une personne travaille, une machine **marche**.') },
        { them: 'D’accord. Regardez en haut de l’écran. Que voyez-vous ?' },
        { say: ['Un petit avion. Je dois appuyer dessus ?', 'Un petit avion. Je dois l’imprimer ?', 'Un petit avion. Je dois me brancher dessus ?'], why: b('**Appuyer sur** un bouton or une image: to press it. Imprimer is to print.', '**Appuyer sur** un bouton ou une image. Imprimer, c’est mettre sur du papier.') },
        { them: 'Oui. C’est le mode avion : il coupe tout. Alors ?' },
        { say: ['Ça y est, le réseau est revenu !', 'Ça y est, je n’ai plus de réseau !', 'Ça y est, le téléphone est en panne !'], why: b('The problem is over: **le réseau est revenu**. « Ne… plus de réseau » is the problem itself.', 'Le problème est fini : **le réseau est revenu**. « Ne… plus de réseau », c’est le problème.') },
        { them: 'Parfait. Autre chose, monsieur ?' },
        { say: ['Non, merci. Je peux raccrocher.', 'Non, merci. Je peux décrocher.', 'Non, merci. Je peux accrocher.'], why: b('The call is over: **raccrocher**. Décrocher is to pick up.', 'L’appel est fini : **raccrocher**. Décrocher, c’est répondre.') },
      ],
      learn: b('**Ça ne marche pas**: you can say it of a machine, a code or even an idea. **Il est en panne** is for a machine or a car.', '**Ça ne marche pas** se dit d’une machine, d’un code ou même d’une idée. **Il est en panne** se dit d’une machine ou d’une voiture.'),
    },
    {
      kind: 'order', prompt: b('Yasmine gives her uncle one last piece of advice. Build it. One word is not needed.', 'Yasmine donne un dernier conseil à son oncle. Construisez sa phrase. Un mot est en trop.'),
      words: ['Charge', 'ton', 'téléphone', 'avant', 'de', 'prendre', 'le', 'train'], extra: ['télécharge'], alt: [['avant', 'de', 'prendre', 'le', 'train', 'Charge', 'ton', 'téléphone']], tr: 'Charge your phone before you take the train.',
      explain: b('A phone needs power: **charger**. **Télécharger** is for a film or an app.', 'Un téléphone a besoin d’énergie : on le **charge**. On **télécharge** un film, pas un téléphone.'),
      learn: b('**Télé-** means far away: le **télé**phone brings a voice from far away, la **télé**vision brings pictures.', '**Télé-** veut dire « loin » : le **télé**phone apporte une voix de loin, la **télé**vision apporte des images.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the exact word. A clue is given.', 'Dites-le avec le mot précis. Un indice est donné.'),
      rounds: [
        { from: 'L’ordinateur **ne marche plus**. (pan…)', start: 'L’ordinateur est', answers: ['en panne'], why: b('**Être en panne**: to have broken down.', '**Être en panne** : ne plus marcher.') },
        { from: 'Je vais t’**appeler encore une fois** ce soir. (rap…)', start: 'Je vais', answers: ['te rappeler ce soir'], why: b('**Rappeler**: to call back. T’ becomes **te** before a consonant.', '**Rappeler** : appeler de nouveau. T’ devient **te** devant une consonne.') },
        { from: 'Elle a **pris** cette application **sur internet**. (télé…)', start: 'Elle a', answers: ['téléchargé cette application', 'téléchargé cette application sur internet'], why: b('**Télécharger**: from the internet to your device.', '**Télécharger** : d’internet vers son appareil.') },
        { from: 'Il était en colère et il a **fini l’appel**. (rac…)', start: 'Il était en colère et il a', answers: ['raccroché', 'raccroché le téléphone'], why: b('**Raccrocher**: to hang up.', '**Raccrocher** : finir l’appel.') },
      ],
      learn: b('Two phrases you will hear on the phone: **Ne quittez pas** (hold on) and **C’est de la part de qui ?** (who is calling?).', 'Deux phrases à reconnaître au téléphone : **Ne quittez pas** (attendez) et **C’est de la part de qui ?** (qui appelle ?).'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Bachir sends his first email, but his phone « corrects » his words. Find the six words that it has changed.', 'Bachir envoie son premier mail, mais son téléphone « corrige » ses mots. Retrouvez les six mots transformés.'),
      text: 'Objet : ton oncle est moderne\n\nMa chère Yasmine,\n\nVoici mon premier mail ! J’ai [[déchargé]] une application pour la météo et une autre pour écouter la radio. Et j’ai un excellent mot de [[passage]] : trente-deux lettres !\n\nHier, l’ordinateur de Boris était en [[peine]]. J’ai réussi à le réparer et j’ai fait une vidéo ! Clique sur ce [[lieu]] pour la voir.\n\nJe t’envoie aussi une photo de mon chat en pièce [[jointure]]. Il adore dormir sur l’écran, c’est chaud.\n\nJe te laisse, l’écran devient noir : je n’ai presque plus de [[batteur]].\n\nTon oncle Bachir',
      errors: [
        { o: ['téléchargé', 'rechargé', 'raccroché'], why: b('An app comes from the internet: **télécharger**.', 'Une application vient d’internet : **télécharger**.') },
        { o: ['passe', 'pas', 'passé'], why: b('**Un mot de passe**: a password.', 'On dit **un mot de passe**.') },
        { o: ['panne', 'pause', 'pente'], why: b('Bachir has repaired it, so it was **en panne**.', 'Bachir l’a réparé, donc il était **en panne**.') },
        { o: ['lien', 'câble', 'nœud'], why: b('You click on **un lien** to open a page.', 'On clique sur **un lien** pour ouvrir une page.') },
        { o: ['jointe', 'jouée', 'collée'], why: b('**En pièce jointe**: attached.', '**En pièce jointe** : attachée au mail.') },
        { o: ['batterie', 'prise', 'touche'], why: b('His phone is about to switch off: no more **batterie**. Un batteur plays the drums.', 'Son téléphone va s’éteindre : plus de **batterie**. Un batteur est un musicien.') },
      ],
      learn: b('To spell an email address: **@** is **arobase**, a full stop is **point**, a hyphen is **tiret**.', 'Pour dire une adresse mail : **@** se lit **arobase**, le point se lit **point** et le petit trait se lit **tiret**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Vous pouvez ___ ce document sur notre site et l’imprimer chez vous.', options: ['télécharger', 'recharger', 'raccrocher', 'éteindre'], point: b('Charger or télécharger', 'Charger ou télécharger'), why: b('From the site to your computer: **télécharger**.', 'Du site vers votre ordinateur : **télécharger**.') },
      { task: 'same', level: 'A2', fr: 'Excuse-moi, je **ne capte pas** dans ce bâtiment.', options: ['n’ai pas de réseau', 'n’ai pas de batterie', 'n’ai pas d’écran', 'n’ai pas de code'], point: b('Signal and battery', 'Le réseau et la batterie'), why: b('**Capter**: to get a signal, le réseau.', '**Capter**, c’est recevoir le réseau.') },
      { task: 'gap', level: 'A2', fr: 'Pour entrer sur le site, tapez votre adresse mail et votre mot de ___.', options: ['passe', 'clé', 'porte', 'code'], point: b('Accounts and passwords', 'Les comptes et les codes'), why: b('**Un mot de passe**: a password.', 'On dit **un mot de passe**.') },
      { task: 'situation', level: 'A2', fr: 'Votre amie ne répond pas au téléphone. Vous laissez un message :', options: ['Rappelle-moi quand tu peux.', 'Rappelle-toi quand tu peux.', 'Raccroche-moi quand tu peux.', 'Recharge-moi quand tu peux.'], point: b('Phone calls', 'Les appels'), why: b('**Rappelle-moi**: call me back. Rappelle-toi means remember.', '**Rappelle-moi** : téléphone-moi à ton tour. Rappelle-toi veut dire : n’oublie pas.') },
      { task: 'error', level: 'A2', fr: '[[J’ai acheté]] [[ce téléphone en mai,]] [[mais il ne travaille plus]] [[depuis hier]].', answer: 2, fix: 'mais il ne marche plus', point: b('When something does not work', 'Quand un appareil ne marche pas'), why: b('A machine **marche** or **fonctionne**. A person travaille.', 'Une machine **marche** ou **fonctionne**. Une personne travaille.') },
    ],
  },
};

export default drill;

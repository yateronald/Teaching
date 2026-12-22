// B1 grammar, a story: si + imparfait and the conditional, si + present and the future.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'si-j-avais-le-temps',
  memo: {
    title: b('Possible or imagined?', 'Possible ou imaginaire ?'),
    body: b(
      '**It is possible**: si + **present**, then the **future** (or the present, or an order). Si tu viens, je **ferai** un gâteau.\n\n**It is imagined**: si + **imparfait**, then the **conditional**. Si j’étais riche, je **voyagerais**.\n\nIn these sentences, never put a future or a conditional right after **si**. The two parts can change places: Je **ferai** un gâteau si tu **viens**.\n\n**The conditional** is the stem of the future with the endings of the imparfait: -ais, -ais, -ait, -ions, -iez, -aient.',
      '**C’est possible** : si + **présent**, puis le **futur** (ou le présent, ou un ordre). Si tu viens, je **ferai** un gâteau.\n\n**C’est imaginaire** : si + **imparfait**, puis le **conditionnel**. Si j’étais riche, je **voyagerais**.\n\nDans ces phrases, on ne met jamais de futur ni de conditionnel juste après **si**. Les deux parties peuvent changer de place : Je **ferai** un gâteau si tu **viens**.\n\n**Le conditionnel**, c’est le radical du futur avec les terminaisons de l’imparfait : -ais, -ais, -ait, -ions, -iez, -aient.',
    ),
    table: {
      head: ['', b('After si', 'Après si'), b('The other part', 'L’autre partie')],
      rows: [
        [b('Possible', 'Possible'), 's’il **fait** beau (présent)', 'nous **sortirons** (futur)'],
        [b('Possible, with an order', 'Possible, avec un ordre'), 'si tu **as** faim (présent)', '**mange** ! (impératif)'],
        [b('Imagined', 'Imaginaire'), 's’il **faisait** beau (imparfait)', 'nous **sortirions** (conditionnel)'],
      ],
    },
    examples: [
      { fr: 'Si je **finis** tôt, je t’**appellerai**.', note: b('I may finish early: it is possible.', 'Je vais peut-être finir tôt : c’est possible.') },
      { fr: 'Si je **finissais** tôt, je t’**appellerais**.', note: b('But I never do: I imagine it.', 'Mais je finis toujours tard : j’imagine.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', prompt: b('Olivia is an accountant in Geneva. On Sunday evening, she dreams in her diary. Complete the page.', 'Olivia est comptable à Genève. Le dimanche soir, elle rêve dans son journal. Complétez la page.'),
      text: 'Dimanche soir\n\nEncore une semaine qui commence. Si j’___ plus de temps, je ___ tous les livres qui dorment sur ma table.\n\nSi mon appartement ___ moins petit, j’___ mes amis plus souvent.\n\nEt si je ne ___ pas dans un bureau, je ___ à la montagne, avec des chèvres. Enfin, pas avec des chèvres : elles me font peur.\n\nAllez, au lit ! Rêver, c’est gratuit, mais le tram n’attend pas.',
      gaps: [
        { a: 'avais', o: ['avais', 'aurais', 'aurai'], why: b('She has no time, she imagines it: si + imparfait, si j’**avais**.', 'Elle n’a pas le temps, elle l’imagine : si + imparfait, si j’**avais**.') },
        { a: 'lirais', o: ['lirais', 'lirai', 'lisais'], why: b('After si j’avais, the other part is in the conditional: je **lirais**.', 'Après si j’avais, l’autre partie est au conditionnel : je **lirais**.') },
        { a: 'était', o: ['était', 'serait', 'sera'], why: b('Never a conditional right after si: si mon appartement **était**.', 'Jamais de conditionnel juste après si : si mon appartement **était**.') },
        { a: 'inviterais', o: ['inviterais', 'inviterai', 'invitais'], why: b('What she would do in this dream: conditional, j’**inviterais**.', 'Ce qu’elle ferait dans ce rêve : conditionnel, j’**inviterais**.') },
        { a: 'travaillais', o: ['travaillais', 'travaillerais', 'travaillerai'], why: b('She does work in an office, she imagines the opposite: si + imparfait.', 'Elle travaille dans un bureau, elle imagine le contraire : si + imparfait.') },
        { a: 'vivrais', o: ['vivrais', 'vivrai', 'vivais'], why: b('Si + imparfait, then the conditional. Vivre: je vivrai, je **vivrais**.', 'Si + imparfait, puis le conditionnel. Vivre : je vivrai, je **vivrais**.') },
      ],
      learn: b('French children learn: « **Les si n’aiment pas les -rais.** » For a condition, say si j’**avais**, never si j’aurais.', 'Une phrase apprise à l’école : « **Les si n’aiment pas les -rais.** » Pour une condition, on dit si j’**avais**, jamais si j’aurais.'),
    },
    {
      kind: 'table', prompt: b('In the tram, Olivia changes her plans into dreams. Write the conditional.', 'Dans le tram, Olivia change ses projets en rêves. Écrivez le conditionnel.'),
      cols: [b('Verb', 'Verbe'), b('Future: a plan', 'Futur : un projet'), b('Conditional: a dream', 'Conditionnel : un rêve')],
      rows: [
        ['être', 'je serai', { a: ['serais', 'je serais'] }],
        ['avoir', 'j’aurai', { a: ['aurais', 'j’aurais'] }],
        ['aller', 'j’irai', { a: ['irais', 'j’irais'] }],
        ['faire', 'tu feras', { a: ['ferais', 'tu ferais'] }],
        ['pouvoir', 'nous pourrons', { a: ['pourrions', 'nous pourrions'] }],
        ['venir', 'vous viendrez', { a: ['viendriez', 'vous viendriez'] }],
        ['voir', 'ils verront', { a: ['verraient', 'ils verraient'] }],
      ],
      why: b('Keep the stem of the future (**ser-**, **aur-**, **ir-**, **fer-**) and add the endings of the imparfait.', 'Gardez le radical du futur (**ser-**, **aur-**, **ir-**, **fer-**) et ajoutez les terminaisons de l’imparfait.'),
      learn: b('**Je serai** or **je serais**? Say it with nous: « nous serons » is a plan (-ai), « nous serions » is a dream (-ais).', '**Je serai** ou **je serais** ? Essayez avec nous : « nous serons », c’est un projet (-ai), « nous serions », c’est un rêve (-ais).'),
    },
    {
      kind: 'talk', who: 'Fabien', prompt: b('At lunch, a friend shows Olivia an ad. Answer for her.', 'À midi, un ami montre une annonce à Olivia. Répondez à sa place.'),
      scene: b('A mountain hut in the canton of Valais looks for somebody for the summer.', 'Une cabane de montagne, dans le canton du Valais, cherche quelqu’un pour l’été.'),
      turns: [
        { them: 'Regarde : « Cherche personne pour garder une cabane, de juin à septembre. » C’est pour toi !' },
        { say: ['Oh ! Si j’étais plus courageuse, j’écrirais tout de suite.', 'Oh ! Si je serais plus courageuse, j’écrirais tout de suite.', 'Oh ! Si je serai plus courageuse, j’écrirai tout de suite.'], why: b('Imagined: si + **imparfait**, then the **conditional**.', 'C’est imaginaire : si + **imparfait**, puis le **conditionnel**.') },
        { them: 'Qu’est-ce que tu risques ? Écris-leur ce soir !' },
        { say: ['Bon. Si je trouve les bons mots, j’enverrai ma lettre demain.', 'Bon. Si je trouverai les bons mots, j’enverrai ma lettre demain.', 'Bon. Si je trouve les bons mots, j’envoyais ma lettre demain.'], why: b('Now it is a real plan: si + **present**, then the **future**.', 'Maintenant, c’est un vrai projet : si + **présent**, puis le **futur**.') },
        { them: 'Et ta directrice ? Tu vas lui parler ?' },
        { say: ['Oui, mais si je lui demande quatre mois de congé, elle dira non.', 'Oui, mais si je lui demanderai quatre mois de congé, elle dira non.', 'Oui, mais si je lui demande quatre mois de congé, elle disait non.'], why: b('She will really ask: si + **present**, then the **future**.', 'Elle va vraiment demander : si + **présent**, puis le **futur**.') },
        { them: 'Tu n’en sais rien. Imagine que c’est moi qui hésite. Tu me dis quoi ?' },
        { say: ['Si j’étais toi, je partirais sans hésiter.', 'Si je serais toi, je partirais sans hésiter.', 'Si je suis toi, je partirai sans hésiter.'], why: b('I am not you, I imagine it: si j’**étais** toi, je **partirais**.', 'Je ne suis pas toi, je l’imagine : si j’**étais** toi, je **partirais**.') },
      ],
      learn: b('Three ways to give advice: **Si j’étais toi**, je partirais. **À ta place**, je partirais. **Tu devrais** partir.', 'Trois façons de donner un conseil : **Si j’étais toi**, je partirais. **À ta place**, je partirais. **Tu devrais** partir.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('At the office, everybody talks about the summer. Is it possible or imagined?', 'Au bureau, tout le monde parle de l’été. Est-ce possible ou imaginaire ?'), choices: [b('possible', 'possible'), b('imagined', 'imaginaire')],
      items: [
        { fr: 'Si je gagne assez d’argent, j’achèterai un vélo.', a: 0, why: b('Si je **gagne** (present): it may happen.', 'Si je **gagne** (présent) : cela peut arriver.') },
        { fr: 'Si je gagnais au loto, j’achèterais une île.', a: 1, why: b('Si je **gagnais** (imparfait): just imagined.', 'Si je **gagnais** (imparfait) : c’est seulement imaginé.') },
        { fr: 'Si j’étais plus jeune, je ferais le tour du monde.', a: 1 },
        { fr: 'S’il fait beau samedi, nous irons nager.', a: 0, why: b('S’il **fait** beau, nous **irons**: a real plan.', 'S’il **fait** beau, nous **irons** : un vrai projet.') },
        { fr: 'Si les vacances duraient un an, je m’ennuierais.', a: 1, why: b('**Duraient**: imparfait. Nobody has a year of holidays here.', '**Duraient** : imparfait. Ici, personne n’a un an de vacances.') },
        { fr: 'Si tu veux, je te prêterai ma tente.', a: 0 },
        { fr: 'Si j’ai trois jours de congé, j’irai à Marseille.', a: 0, why: b('Si j’**ai** (present): it may happen.', 'Si j’**ai** (présent) : cela peut arriver.') },
        { fr: 'Si nous avions une voiture, ce serait plus simple.', a: 1, why: b('Si nous **avions**: they have no car.', 'Si nous **avions** : ils n’ont pas de voiture.') },
        { fr: 'Je partirais au Japon si je parlais japonais.', a: 1, why: b('The two parts change places, not the tenses: si je **parlais**, je **partirais**.', 'Les deux parties changent de place, pas les temps : si je **parlais**, je **partirais**.') },
        { fr: 'Je prendrai le bus si le train est trop cher.', a: 0 },
      ],
      learn: b('**Si** becomes **s’** only before **il** and **ils**: **s’il** pleut, but **si elle** vient, **si on** veut.', '**Si** devient **s’** seulement devant **il** et **ils** : **s’il** pleut, mais **si elle** vient, **si on** veut.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('A week later, the owner of the hut answers. Complete his email.', 'Une semaine plus tard, le propriétaire de la cabane répond. Complétez son mail.'),
      text: 'Objet : votre lettre\n\nBonjour Madame,\n\nVotre lettre m’a fait rire, et c’est important, là-haut. Si vous ___ toujours libre cet été, la cabane est à vous !\n\nVoici quelques informations. S’il ___ encore en juin, il faudra monter à pied avec vos bagages : trois heures de marche. Si nous ___ un téléphérique, ce ___ plus facile, mais nous avons seulement un âne.\n\nSi un randonneur ___ malade, prévenez les secours par radio : le téléphone ne marche pas.\n\nEt si vous ___ les animaux, vous ne serez jamais seule : il y a aussi douze chèvres.\n\nSi vous avez des questions, je vous ___ avec plaisir.\n\nErnest Favre',
      gaps: [
        { a: 'êtes', o: ['êtes', 'serez', 'seriez'], why: b('It is possible: si + **present**. Never a future right after si.', 'C’est possible : si + **présent**. Jamais de futur juste après si.') },
        { a: 'neige', o: ['neige', 'neigera', 'neigerait'], why: b('It may snow: s’il **neige**, il faudra.', 'Il va peut-être neiger : s’il **neige**, il faudra.') },
        { a: 'avions', o: ['avions', 'aurions', 'aurons'], why: b('They have only a donkey, he imagines it: si + **imparfait**.', 'Ils ont seulement un âne, il imagine : si + **imparfait**.') },
        { a: 'serait', o: ['serait', 'sera', 'soit'], why: b('Si nous avions, then the conditional: ce **serait** plus facile.', 'Si nous avions, puis le conditionnel : ce **serait** plus facile.') },
        { a: 'est', o: ['est', 'sera', 'serait'], why: b('Si + **present**, then an order: prévenez.', 'Si + **présent**, puis un ordre : prévenez.') },
        { a: 'aimez', o: ['aimez', 'aimerez', 'aimeriez'], why: b('Si + **present**, then the future: vous ne serez jamais seule.', 'Si + **présent**, puis le futur : vous ne serez jamais seule.') },
        { a: 'répondrai', o: ['répondrai', 'répondais', 'ai répondu'], why: b('Si vous avez (present), then the future: je vous **répondrai**.', 'Si vous avez (présent), puis le futur : je vous **répondrai**.') },
      ],
      learn: b('A sentence to end an email: **Si vous avez des questions, n’hésitez pas à m’écrire.** Si + present, then an order.', 'Une phrase pour finir un mail : **Si vous avez des questions, n’hésitez pas à m’écrire.** Si + présent, puis un ordre.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Her director said yes at once! In July, Olivia looks after the hut, and the goats. Match the two halves of her sentences.', 'Sa directrice a dit oui tout de suite ! En juillet, Olivia garde la cabane, et les chèvres. Associez les deux moitiés de ses phrases.'),
      pairs: [
        ['S’il pleut demain,', 'les randonneurs resteront à l’intérieur.'],
        ['S’il ne pleuvait jamais,', 'l’herbe serait moins verte.'],
        ['Si le pain arrive demain,', 'nous mangerons enfin des tartines.'],
        ['Si le pain poussait sur les arbres,', 'je n’irais plus en chercher au village.'],
        ['Si une chèvre s’échappe,', 'il faudra la rattraper.'],
        ['Si les chèvres parlaient,', 'elles se moqueraient de moi.'],
      ],
      learn: b('**Et si on partait ?** With on or nous, « et si » + imparfait is often a friendly suggestion, with no second part.', '**Et si on partait ?** Avec on ou nous, « et si » + imparfait sert souvent à faire une proposition, sans deuxième partie.'),
    },
    {
      kind: 'order', prompt: b('There is no network up there, so Olivia writes to Fabien on paper. Build her sentence. One word is not needed.', 'Là-haut, il n’y a pas de réseau : Olivia écrit à Fabien sur du papier. Construisez sa phrase. Un mot est en trop.'),
      words: ['Si', 'le téléphone', 'marchait,', 'je', 't’appellerais', 'tous les soirs'], extra: ['marcherait,'], alt: [['Si', 'le téléphone', 'marchait,', 'tous les soirs', 'je', 't’appellerais']], tr: 'If the phone worked, I would call you every evening.',
      explain: b('The phone does not work, she imagines it: si + **imparfait**, then the **conditional**.', 'Le téléphone ne marche pas, elle imagine : si + **imparfait**, puis le **conditionnel**.'),
      learn: b('In Switzerland, a mountain refuge is called **une cabane**. In France, people say **un refuge**.', 'En Suisse, un refuge de montagne s’appelle **une cabane**. En France, on dit plutôt **un refuge**.'),
    },
    {
      kind: 'rewrite', prompt: b('In August, a tired hiker knocks at the door: it is Olivia’s director! Say their sentences again, starting as shown.', 'En août, une randonneuse fatiguée frappe à la porte : c’est la directrice d’Olivia ! Redites leurs phrases avec le début proposé.'),
      rounds: [
        { from: 'Vous n’avez pas de bonnes chaussures, alors vous avez mal aux pieds.', start: 'Si vous aviez de bonnes chaussures, vous', answers: ['n’auriez pas mal aux pieds', 'n’auriez plus mal aux pieds', 'auriez moins mal aux pieds'], why: b('Si vous aviez, then the conditional: vous **n’auriez pas**.', 'Si vous aviez, puis le conditionnel : vous **n’auriez pas**.') },
        { from: 'S’il faisait beau, nous **mangerions** dehors.', start: 'S’il fait beau demain, nous', answers: ['mangerons dehors'], why: b('S’il fait: now it is possible, so the future, nous **mangerons**.', 'S’il fait : maintenant, c’est possible, donc le futur, nous **mangerons**.') },
        { from: 'Je n’ai pas votre courage, alors je reste au bureau.', start: 'Si j’avais votre courage, je', answers: ['ne resterais pas au bureau', 'ne resterais plus au bureau'], why: b('She imagines the opposite: je **ne resterais pas**.', 'Elle imagine le contraire : je **ne resterais pas**.') },
        { from: 'Si vous restez ici, vous **serez** heureuse.', start: 'Si vous restiez ici, vous', answers: ['seriez heureuse'], why: b('Si vous restiez: imagined, so the conditional, vous **seriez**.', 'Si vous restiez : c’est imaginaire, donc le conditionnel, vous **seriez**.') },
      ],
      learn: b('Another « si » means whether, and it can take a future: Je ne sais pas **si** elle **reviendra** au bureau.', 'Un autre « si » pose une question indirecte, et il accepte le futur : Je ne sais pas **si** elle **reviendra** au bureau.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Olivia adore sa cabane : si elle ___ partir maintenant, elle serait très triste.', options: ['devait', 'devrait', 'devra', 'doive'], point: b('Si + imparfait', 'Si + imparfait'), why: b('Elle serait (conditional), so si + imparfait: si elle **devait**.', 'Elle serait (conditionnel), donc si + imparfait : si elle **devait**.') },
      { task: 'gap', level: 'B1', fr: 'Si vous montez à la cabane en août, vous ___ toute la vallée.', options: ['verrez', 'voyiez', 'aviez vu', 'verront'], point: b('Si + present, future', 'Si + présent, futur'), why: b('Si vous montez (present), then the future: vous **verrez**.', 'Si vous montez (présent), puis le futur : vous **verrez**.') },
      { task: 'same', level: 'B1', fr: '**Si j’étais toi,** je prendrais un manteau pour la nuit.', options: ['À ta place,', 'Grâce à toi,', 'Avec toi,', 'Comme toi,'], point: b('Giving advice', 'Donner un conseil'), why: b('**Si j’étais toi** and **à ta place** both introduce advice.', '**Si j’étais toi** et **à ta place** introduisent un conseil.') },
      { task: 'situation', level: 'B1', fr: 'La directrice n’est pas libre, mais elle rêve de rester avec Olivia. Avant de partir, elle lui écrit :', options: ['Si j’étais libre, je resterais ici.', 'Si je serais libre, je resterais ici.', 'Si j’étais libre, je resterai ici.', 'Si je serai libre, je resterai ici.'], point: b('Si + imparfait, conditional', 'Si + imparfait, conditionnel'), why: b('She imagines it: si j’**étais**, je **resterais**.', 'Elle l’imagine : si j’**étais**, je **resterais**.') },
      { task: 'error', level: 'B1', fr: '[[Si la cabane]] [[serait plus grande,]] [[Olivia pourrait]] [[inviter tous ses collègues]].', answer: 1, fix: 'était plus grande,', point: b('Si + imparfait', 'Si + imparfait'), why: b('Never a conditional after this si: si la cabane **était**.', 'Jamais de conditionnel après ce si : si la cabane **était**.') },
    ],
  },
};

export default drill;

// B1 grammar, a story: reported speech, in the present and in the past.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'il-m-a-dit-que',
  memo: {
    title: b('Someone else’s words, in your sentence', 'Les mots d’un autre, dans votre phrase'),
    body: b(
      'First, choose the link. A statement: dire **que**. A yes or no question: demander **si**. Qu’est-ce que: **ce que**. Où, quand, comment, qui: keep the word, without est-ce que. An order or a request: dire **de**, demander **de** + infinitive.\n\nChange the person: « J’ai faim », dit Rita. Rita dit qu’**elle** a faim.\n\nIf the first verb is in the past (il a dit, il demandait), the tenses and the time words move too: see the table. The imparfait does not change. If a fact is still true, everyday French often keeps the present: Il m’a dit qu’il **habite** ici.',
      'D’abord, choisissez le mot de liaison. Une affirmation : dire **que**. Une question à laquelle on répond par oui ou non : demander **si**. Qu’est-ce que : **ce que**. Où, quand, comment, qui : gardez le mot, sans est-ce que. Un ordre ou une demande : dire **de**, demander **de** + infinitif.\n\nChangez la personne : « J’ai faim », dit Rita. Rita dit qu’**elle** a faim.\n\nSi le premier verbe est au passé (il a dit, il demandait), les temps et les mots de temps changent aussi : voyez le tableau. L’imparfait ne change pas. Quand un fait est toujours vrai, le français courant garde souvent le présent : Il m’a dit qu’il **habite** ici.',
    ),
    table: {
      head: [b('The words', 'Les paroles'), b('Reported in the past', 'Rapportées au passé'), b('What changes', 'Ce qui change')],
      rows: [
        ['« Je **suis** prêt. »', 'Il a dit qu’il **était** prêt.', b('present → imparfait', 'présent → imparfait')],
        ['« J’**ai fini**. »', 'Il a dit qu’il **avait fini**.', b('passé composé → plus-que-parfait', 'passé composé → plus-que-parfait')],
        ['« Je **viendrai**. »', 'Il a dit qu’il **viendrait**.', b('future → conditional', 'futur → conditionnel')],
        ['hier, aujourd’hui, demain', 'la veille, ce jour-là, le lendemain', b('time words', 'mots de temps')],
      ],
    },
    examples: [
      { fr: 'Elle demande **si** tu viens.', note: b('« Est-ce que tu viens ? »', '« Est-ce que tu viens ? »') },
      { fr: 'Il m’a dit **de** t’appeler.', note: b('« Appelle-la ! » A request: de + infinitive.', '« Appelle-la ! » Une demande : de + infinitif.') },
      { fr: 'Elle a dit qu’elle **partirait le lendemain**.', note: b('« Je partirai demain. » Told much later.', '« Je partirai demain. » On le raconte bien plus tard.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'sms', prompt: b('Beirut, Thursday, 2 pm. Ramzi writes a message to his sister Hala. Complete it.', 'Beyrouth, jeudi, 14 heures. Ramzi écrit un message à sa sœur Hala. Complétez-le.'),
      text: 'Hala, monsieur Ghanem, le pâtissier, vient d’appeler pour les 80 ans de Mamie.\n\nIl dit ___ le gâteau est presque prêt.\n\nIl demande ___ quelqu’un sera à la maison demain à midi.\n\nIl veut savoir ___ nous voulons écrire dessus.\n\nIl demande aussi ___ nous habitons : il a perdu l’adresse.\n\nEt il te demande ___ le rappeler avant ce soir.',
      gaps: [
        { a: 'que', o: ['que', 'de', 'ce que'], why: b('He gives a piece of news: dire **que**.', 'Il donne une information : dire **que**.') },
        { a: 'si', o: ['si', 'que', 'est-ce que'], why: b('« Est-ce que quelqu’un sera là ? » The answer is yes or no: demander **si**.', '« Est-ce que quelqu’un sera là ? » On répond par oui ou non : demander **si**.') },
        { a: 'ce que', o: ['ce que', 'que', 'quoi'], why: b('« Qu’est-ce que vous voulez écrire ? » becomes **ce que**.', '« Qu’est-ce que vous voulez écrire ? » devient **ce que**.') },
        { a: 'où', o: ['où', 'ce que', 'que'], why: b('« Où habitez-vous ? » The question word stays. The address is the clue.', '« Où habitez-vous ? » Le mot interrogatif reste. L’adresse est l’indice.') },
        { a: 'de', o: ['de', 'que', 'à'], why: b('« Rappelez-moi ! » A request: demander à quelqu’un **de** + infinitive.', '« Rappelez-moi ! » Une demande : demander à quelqu’un **de** + infinitif.') },
      ],
      learn: b('**Est-ce que** disappears in a reported question. Est-ce que tu viens ? Il demande **si** tu viens.', '**Est-ce que** disparaît dans une question rapportée. Est-ce que tu viens ? Il demande **si** tu viens.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Monsieur Ghanem talks a lot. Match his words with the right report.', 'Monsieur Ghanem parle beaucoup. Associez ses paroles au bon compte rendu.'),
      pairs: [
        ['« Êtes-vous prêts ? »', 'Il demande si nous sommes prêts.'],
        ['« Où êtes-vous ? »', 'Il demande où nous sommes.'],
        ['« Que faites-vous ? »', 'Il demande ce que nous faisons.'],
        ['« Qui est là ? »', 'Il demande qui est là.'],
        ['« Faites attention ! »', 'Il nous dit de faire attention.'],
        ['« Vous faites attention. »', 'Il dit que nous faisons attention.'],
      ],
      learn: b('A negative order stays in one piece: « Ne pars pas ! » Il me dit de **ne pas partir**. Both words stand before the infinitive.', 'Un ordre négatif reste groupé : « Ne pars pas ! » Il me dit de **ne pas partir**. Les deux mots se placent devant l’infinitif.'),
    },
    {
      kind: 'table', prompt: b('Friday evening. Ramzi finds his message: he never pressed Send! What had the pastry chef said the day before? All of that is over now: after « il a dit », change the tense of the verb.', 'Vendredi soir. Ramzi retrouve son message : il ne l’a jamais envoyé ! Qu’avait dit le pâtissier la veille ? Tout cela est passé, maintenant : après « il a dit », changez le temps du verbe.'),
      cols: [b('His words', 'Ses paroles'), b('What Ramzi reports', 'Ce que rapporte Ramzi'), b('Verb', 'Verbe')],
      rows: [
        ['« Le gâteau est presque prêt. »', 'Il a dit que le gâteau … presque prêt.', { a: ['était'] }],
        ['« J’ai perdu votre adresse. »', 'Il a dit qu’il … notre adresse.', { a: ['avait perdu'] }],
        ['« Je passerai à midi. »', 'Il a dit qu’il … à midi.', { a: ['passerait'] }],
        ['« Nous avons deux livraisons. »', 'Il a dit qu’ils … deux livraisons.', { a: ['avaient'] }],
        ['« Vous serez les premiers servis. »', 'Il a dit que nous … les premiers servis.', { a: ['serions'] }],
        ['« Ma fille est partie en livraison. »', 'Il a dit que sa fille … en livraison.', { a: ['était partie'] }],
      ],
      why: b('Il a dit is in the past: present → **imparfait**, passé composé → **plus-que-parfait**, future → **conditional**.', 'Il a dit est au passé : présent → **imparfait**, passé composé → **plus-que-parfait**, futur → **conditionnel**.'),
      learn: b('The conditional is a future seen from the past: « Je **viendrai** » becomes il a dit qu’il **viendrait**.', 'Le conditionnel est un futur vu du passé : « Je **viendrai** » devient il a dit qu’il **viendrait**.'),
    },
    {
      kind: 'talk', who: 'Hala', prompt: b('Ramzi has to tell his sister. Answer for him.', 'Ramzi doit tout avouer à sa sœur. Répondez à sa place.'),
      scene: b('Still Friday evening. The party is tomorrow, and there is no cake.', 'Toujours vendredi soir. La fête est demain, et il n’y a pas de gâteau.'),
      turns: [
        { them: 'Ramzi, le pâtissier n’a toujours pas appelé ?' },
        { say: ['Si, hier. Il a demandé si quelqu’un serait là à midi.', 'Si, hier. Il a demandé que quelqu’un serait là à midi.', 'Si, hier. Il a demandé est-ce que quelqu’un serait là à midi.'], why: b('A yes or no question: demander **si**. Est-ce que disappears.', 'Une question à laquelle on répond par oui ou non : demander **si**. Est-ce que disparaît.') },
        { them: 'À midi ? Mais quel jour ?' },
        { say: ['Il a dit qu’il passerait le lendemain. Donc… aujourd’hui.', 'Il a dit qu’il passera le lendemain. Donc… aujourd’hui.', 'Il a dit qu’il passerait la veille. Donc… aujourd’hui.'], why: b('« Je passerai demain »: future → **conditional**, demain → **le lendemain**, the day after the call.', '« Je passerai demain » : futur → **conditionnel**, demain → **le lendemain**, le jour après l’appel.') },
        { them: 'Aujourd’hui ? Mais il n’y avait personne ! Pourquoi tu ne m’as rien dit ?' },
        { say: ['Je croyais que je t’avais envoyé un message.', 'Je croyais que je t’ai envoyé un message.', 'Je croyais que je t’enverrai un message.'], why: b('Je croyais is in the past, and sending comes before: **plus-que-parfait**.', 'Je croyais est au passé, et l’envoi vient avant : **plus-que-parfait**.') },
        { them: 'Et le texte sur le gâteau ? Tu lui as répondu quoi ?' },
        { say: ['Je lui ai dit de te demander.', 'Je lui ai dit que te demander.', 'Je lui ai dit te demander.'], why: b('« Demandez à ma sœur ! » A request: dire **de** + infinitive.', '« Demandez à ma sœur ! » Une demande : dire **de** + infinitif.') },
      ],
      learn: b('**Dire que** gives a fact: Il dit **que** tu viens. **Dire de** gives an order: Il te dit **de** venir.', '**Dire que** donne une information : Il dit **que** tu viens. **Dire de** donne un ordre : Il te dit **de** venir.'),
    },
    {
      kind: 'rewrite', prompt: b('The delivery man had left a note on the door. A week later, Hala tells the story in the past. Report his words.', 'Le livreur avait laissé un mot sur la porte. Une semaine plus tard, Hala raconte l’histoire au passé. Rapportez ses paroles.'),
      rounds: [
        { from: '« J’ai sonné trois fois. »', start: 'Le livreur a écrit qu’il', answers: ['avait sonné trois fois'], why: b('Passé composé → **plus-que-parfait**: il avait sonné.', 'Passé composé → **plus-que-parfait** : il avait sonné.') },
        { from: '« Je laisse le gâteau au premier étage. »', start: 'Il a expliqué qu’il', answers: ['laissait le gâteau au premier étage'], why: b('Present → **imparfait**: il laissait.', 'Présent → **imparfait** : il laissait.') },
        { from: '« Je reviendrai demain avec la facture. »', start: 'Il a ajouté qu’il', answers: ['reviendrait le lendemain avec la facture', 'reviendrait avec la facture le lendemain', 'reviendrait le jour suivant avec la facture', 'reviendrait avec la facture le jour suivant', 'reviendrait le jour d’après avec la facture', 'reviendrait avec la facture le jour d’après'], why: b('Future → **conditional**. A week later, demain becomes **le lendemain**.', 'Futur → **conditionnel**. Une semaine plus tard, demain devient **le lendemain**.') },
        { from: '« Ne retournez pas la boîte ! »', start: 'Il nous a demandé', answers: ['de ne pas retourner la boîte'], why: b('A request: **de** + infinitive, with **ne pas** in front.', 'Une demande : **de** + infinitif, avec **ne pas** devant.') },
      ],
      learn: b('Ask who is speaking now. « **Je vous** attends », dit Rita. If I am one of the guests: Rita dit qu’**elle nous** attend.', 'Demandez-vous qui parle maintenant. « **Je vous** attends », dit Rita. Si je fais partie des invités : Rita dit qu’**elle nous** attend.'),
    },
    {
      kind: 'rank', prompt: b('To tell a story in the past, Hala needs these words. Put them in order.', 'Pour raconter au passé, Hala a besoin de ces mots. Mettez-les dans l’ordre.'),
      ends: [b('The earliest', 'Le plus tôt'), b('The latest', 'Le plus tard')],
      items: [
        { fr: 'l’avant-veille', tr: 'two days before' },
        { fr: 'la veille', tr: 'the day before' },
        { fr: 'ce jour-là', tr: 'that day' },
        { fr: 'le lendemain', tr: 'the next day' },
        { fr: 'le surlendemain', tr: 'two days later' },
      ],
      why: b('These words count from a day of the story. From today, you say avant-hier, hier, aujourd’hui, demain, après-demain.', 'Ces mots se comptent à partir d’un jour de l’histoire. À partir d’aujourd’hui, on dit avant-hier, hier, aujourd’hui, demain, après-demain.'),
      learn: b('Is the day still to come? Keep **demain**. Is it already over when you tell the story? Say **le lendemain**.', 'Le jour en question n’est pas encore arrivé ? Gardez **demain**. Il est déjà passé quand vous racontez ? Dites **le lendemain**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Que, si or ce que?', 'Que, si ou ce que ?'), choices: ['que', 'si', 'ce que'],
      items: [
        { fr: 'Elle dit ___ la fête est samedi.', a: 0, why: b('A piece of news: dire **que**.', 'Une information : dire **que**.') },
        { fr: 'Dis-moi ___ tu fais demain.', a: 2, why: b('« Qu’est-ce que tu fais ? »: **ce que**.', '« Qu’est-ce que tu fais ? » : **ce que**.') },
        { fr: 'Il demande ___ tu viens.', a: 1, why: b('« Est-ce que tu viens ? »: **si**.', '« Est-ce que tu viens ? » : **si**.') },
        { fr: 'On m’a demandé ___ j’avais faim.', a: 1, why: b('Yes or no: **si**.', 'Oui ou non : **si**.') },
        { fr: 'Il répond ___ c’est trop tard.', a: 0 },
        { fr: 'Je me demande ___ Rita va faire.', a: 2, why: b('« Qu’est-ce que Rita va faire ? »: **ce que**.', '« Qu’est-ce que Rita va faire ? » : **ce que**.') },
        { fr: 'Il veut savoir ___ le magasin est ouvert.', a: 1, why: b('« Est-ce qu’il est ouvert ? »: **si**.', '« Est-ce qu’il est ouvert ? » : **si**.') },
        { fr: 'Elle promet ___ tout sera prêt.', a: 0 },
        { fr: 'Explique-moi ___ ce mot veut dire.', a: 2, why: b('« Qu’est-ce que ce mot veut dire ? »: **ce que**.', '« Qu’est-ce que ce mot veut dire ? » : **ce que**.') },
        { fr: 'Je crois ___ tu as raison.', a: 0, why: b('An opinion: croire **que**.', 'Une opinion : croire **que**.') },
        { fr: 'Tu as entendu ___ Georges a dit ?', a: 2, why: b('« Qu’est-ce que Georges a dit ? »: **ce que**.', '« Qu’est-ce que Georges a dit ? » : **ce que**.') },
        { fr: 'Elle voudrait savoir ___ vous êtes d’accord.', a: 1 },
      ],
      learn: b('**Si** or **ce que**? Ask the question aloud. If you can answer oui or non, it is **si**.', '**Si** ou **ce que** ? Posez la question à voix haute. Si l’on peut répondre par oui ou par non, c’est **si**.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('So, was there a cake? Hala tells her cousin everything. Complete her letter.', 'Alors, ce gâteau ? Hala raconte tout à sa cousine. Complétez sa lettre.'),
      text: 'Beyrouth, le 12 mai\n\nChère Rita,\n\nTu m’as demandé ___ s’était passé l’anniversaire de Mamie. Écoute bien !\n\nVendredi soir, Ramzi m’a avoué que le pâtissier ___ la veille. La boîte était déjà chez Mme Haddad, la voisine du premier. Je lui ai demandé ___ le gâteau était entier. Elle m’a répondu qu’il ___ dans son frigo depuis midi.\n\nLe ___ soir, nous avons ouvert la boîte devant toute la famille. Sur le gâteau, on pouvait lire, en lettres roses : « Joyeux anniversaire, Georgette, et pour le reste, demandez à ma sœur » !\n\nLe pâtissier avait demandé à Ramzi ___ nous voulions écrire. Mon frère lui avait dit ___ me demander. Et lui, il avait tout noté, mot pour mot.\n\nC’est Mamie qui a ri le plus fort.\n\nJe t’embrasse,\nHala',
      gaps: [
        { a: 'comment', o: ['comment', 'ce que', 'que'], why: b('« Comment s’est passé l’anniversaire ? » The question word stays.', '« Comment s’est passé l’anniversaire ? » Le mot interrogatif reste.') },
        { a: 'avait appelé', o: ['avait appelé', 'appellerait', 'appellera'], why: b('**La veille**: the call came before the confession, so **plus-que-parfait**.', '**La veille** : l’appel vient avant l’aveu, donc **plus-que-parfait**.') },
        { a: 'si', o: ['si', 'que', 'est-ce que'], why: b('« Est-ce que le gâteau est entier ? » Yes or no: **si**.', '« Est-ce que le gâteau est entier ? » Oui ou non : **si**.') },
        { a: 'était', o: ['était', 'a été', 'sera'], why: b('« Il est dans mon frigo depuis midi. » Present → **imparfait**.', '« Il est dans mon frigo depuis midi. » Présent → **imparfait**.') },
        { a: 'lendemain', o: ['lendemain', 'demain', 'hier'], why: b('The day after that Friday: **le lendemain** soir. Demain takes no article.', 'Le jour après ce vendredi : **le lendemain** soir. Demain s’emploie sans article.') },
        { a: 'ce que', o: ['ce que', 'que', 'quoi'], why: b('« Qu’est-ce que vous voulez écrire ? »: **ce que**.', '« Qu’est-ce que vous voulez écrire ? » : **ce que**.') },
        { a: 'de', o: ['de', 'que', 'à'], why: b('« Demandez à ma sœur » is a request: dire **de** + infinitive.', '« Demandez à ma sœur » est une demande : dire **de** + infinitif.') },
      ],
      learn: b('To report in the past, check three things: the person, the tense, the time word. « **Je viendrai demain** »: il a dit qu’**il viendrait le lendemain**.', 'Pour rapporter au passé, vérifiez la personne, le temps et le mot de temps. « **Je viendrai demain** » : il a dit qu’**il viendrait le lendemain**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Le médecin m’a demandé ___ je dormais bien.', options: ['si', 'que', 'ce que', 'quoi'], point: b('Reporting a yes or no question', 'Rapporter une question fermée'), why: b('« Est-ce que vous dormez bien ? » Yes or no: **si**.', '« Est-ce que vous dormez bien ? » Oui ou non : **si**.') },
      { task: 'gap', level: 'B1', fr: 'En 2019, elle nous a annoncé qu’elle ___ à Gatineau l’année suivante.', options: ['s’installerait', 's’installera', 's’installe', 's’est installée'], point: b('The future seen from the past', 'Le futur vu du passé'), why: b('« Je m’installerai l’année prochaine »: after a verb in the past, the future becomes the **conditional**.', '« Je m’installerai l’année prochaine » : après un verbe au passé, le futur devient un **conditionnel**.') },
      { task: 'same', level: 'B1', fr: '**« Ne t’inquiète pas », m’a dit Hugo.**', options: ['Hugo m’a dit de ne pas m’inquiéter.', 'Hugo m’a dit de ne pas t’inquiéter.', 'Hugo m’a dit que ne pas m’inquiéter.', 'Hugo m’a dit si je ne m’inquiète pas.'], point: b('Reporting an order', 'Rapporter un ordre'), why: b('An order: **de** + infinitive. Te becomes **me**: he is speaking to me.', 'Un ordre : **de** + infinitif. Te devient **me** : c’est à moi qu’il parle.') },
      { task: 'situation', level: 'B1', fr: 'Hier, un collègue vous a demandé : « Est-ce que tu viens dîner ? » Vous le racontez à une amie :', options: ['Il m’a demandé si je venais dîner.', 'Il m’a demandé que je venais dîner.', 'Il m’a demandé si tu venais dîner.', 'Il m’a demandé est-ce que je venais dîner.'], point: b('Person and tense', 'La personne et le temps'), why: b('**Si** for a yes or no question, tu becomes **je**, and the present becomes the **imparfait**.', '**Si** pour une question fermée, tu devient **je**, et le présent devient un **imparfait**.') },
      { task: 'error', level: 'B1', fr: '[[Elle voulait savoir]] [[qu’est-ce que]] [[nous avions]] [[décidé la veille]].', answer: 1, fix: 'ce que', point: b('Ce que', 'Ce que'), why: b('In a reported question, qu’est-ce que becomes **ce que**.', 'Dans une question rapportée, qu’est-ce que devient **ce que**.') },
      { task: 'gap', level: 'B1', fr: 'Ce soir-là, en mars dernier, il m’a promis qu’il m’appellerait ___.', options: ['le lendemain', 'demain', 'la veille', 'hier'], point: b('Time words in the past', 'Les mots de temps au passé'), why: b('Last March is over: demain becomes **le lendemain**, the day after that evening.', 'Mars dernier est passé : demain devient **le lendemain**, le jour après ce soir-là.') },
    ],
  },
};

export default drill;

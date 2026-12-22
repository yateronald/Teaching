// B1 vocabulary, a workshop: feelings, and the small words that go with them.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ce-que-je-ressens',
  memo: {
    title: b('Three ways to say what you feel', 'Trois façons de dire ce qu’on ressent'),
    body: b(
      '**Je suis** + adjective: déçu (disappointed), soulagé (relieved), fier (proud), inquiet (worried), gêné (embarrassed), vexé (offended), ému (moved).\n\n**J’ai** + noun: honte, peur, hâte de partir, le trac (stage fright), le cafard (the blues).\n\n**Ça me fait**: plaisir, rire, du bien, de la peine. Also: ça me touche, ça m’énerve.\n\nLearn the small word too: fier **de**, inquiet **pour**, en colère **contre**.\n\n**Tu me manques** means I miss you: the person who is far away is the subject.',
      '**Je suis** + adjectif : déçu, soulagé, fier, inquiet, gêné, vexé, ému.\n\n**J’ai** + nom : honte, peur, hâte de partir, le trac (la peur avant de monter sur scène), le cafard (des idées tristes).\n\n**Ça me fait** : plaisir, rire, du bien, de la peine. Et aussi : ça me touche, ça m’énerve.\n\nApprenez aussi le petit mot : fier **de**, inquiet **pour**, en colère **contre**.\n\nDans **Tu me manques**, le sujet est la personne absente : je suis triste parce que tu es loin.',
    ),
    table: {
      head: [b('Feeling', 'Sentiment'), b('Small word', 'Petit mot'), b('Example', 'Exemple')],
      rows: [
        ['fier, jaloux', 'de', 'Je suis fier de ma fille.'],
        ['déçu', 'par, de', 'Il est déçu par ce film.'],
        ['inquiet', 'pour', 'Elle est inquiète pour toi.'],
        ['en colère, fâché', 'contre', 'Il est en colère contre son chef.'],
        ['en avoir marre', 'de', 'J’en ai marre du bruit.'],
        ['en vouloir', 'à', 'J’en veux à mon frère.'],
      ],
    },
    examples: [
      { fr: 'J’ai **hâte de** te voir !', note: b('I am excited to see you. Excité is rather for a child who cannot sit still.', 'Je suis très impatient, et content. Excité se dit plutôt d’un enfant qui ne tient pas en place.') },
      { fr: 'J’**en** ai **marre** d’attendre.', note: b('I am fed up: familiar. Neutral: j’en ai assez.', 'Langue familière. En langue courante : j’en ai assez.') },
      { fr: 'Ne m’**en veux** pas.', note: b('Do not be angry with me. The verb is en vouloir à.', 'Ne sois pas fâché contre moi. Le verbe est en vouloir à.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('How do you feel? Match each situation with a word.', 'Comment vous sentez-vous ? Associez chaque situation à un mot.'),
      pairs: [
        ['Vous retrouvez votre passeport une heure avant le vol.', 'soulagé'],
        ['Vous espériez un voyage. On vous offre un aspirateur.', 'déçu'],
        ['À 60 ans, vous avez appris à nager.', 'fier'],
        ['Il est 3 heures du matin et votre fils ne répond pas.', 'inquiet'],
        ['En réunion, vous appelez votre directrice « maman ».', 'gêné'],
        ['Ce vieux film vous fait pleurer à chaque fois.', 'ému'],
      ],
      learn: b('**Ému** goes with **une émotion**: you are close to tears, from joy or from sadness. A film or a speech can be **émouvant**.', '**Ému** va avec **une émotion** : on a presque les larmes aux yeux, de joie ou de tristesse. Un film, un discours est **émouvant**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Is it a good feeling or a bad one?', 'Est-ce un sentiment agréable ou désagréable ?'), choices: [b('Good', 'Agréable'), b('Bad', 'Désagréable')],
      items: [
        { fr: 'J’en ai marre de la pluie !', a: 1 },
        { fr: 'Ça me fait chaud au cœur.', a: 0, why: b('**Chaud au cœur**: said of a kindness that warms you.', '**Chaud au cœur** : un geste gentil fait du bien.') },
        { fr: 'J’ai hâte d’y être !', a: 0, why: b('**Avoir hâte**: to look forward to something.', '**Avoir hâte** : attendre un moment avec joie.') },
        { fr: 'J’ai le cafard depuis dimanche.', a: 1, why: b('**Le cafard** is a cockroach, and also the blues.', '**Le cafard** est un insecte, mais avoir le cafard, c’est être triste.') },
        { fr: 'Il a ri de mon accent, et je suis vexée.', a: 1, why: b('**Vexé**: hurt in your pride.', '**Vexé** : blessé par une remarque.') },
        { fr: 'Ouf, quel soulagement !', a: 0 },
        { fr: 'Cette histoire me fait de la peine.', a: 1, why: b('**Faire de la peine**: to make someone sad.', '**Faire de la peine** : rendre triste.') },
        { fr: 'Elle a le moral à zéro.', a: 1 },
        { fr: 'Ton message m’a beaucoup touchée.', a: 0, why: b('**Toucher** quelqu’un: to move them, in a good way here.', '**Toucher** quelqu’un : lui donner une émotion.') },
        { fr: 'Je lui en veux encore.', a: 1, why: b('**En vouloir à** quelqu’un: to hold something against them.', '**En vouloir à** quelqu’un : rester fâché contre lui.') },
        { fr: 'Il est aux anges depuis ce matin.', a: 0, why: b('**Être aux anges**: to be delighted.', '**Être aux anges** : être très heureux.') },
      ],
      learn: b('**J’en ai marre** is familiar, **j’en ai assez** is neutral. In Québec, you will also hear **je suis tanné**.', '**J’en ai marre** est familier, **j’en ai assez** est courant. Au Québec, on entend aussi **je suis tanné**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Dounia delivers letters in Namur. Tomorrow, she sings alone on a stage for the first time. Complete her diary.', 'Dounia est factrice à Namur. Demain, elle chante seule sur scène pour la première fois. Complétez son journal.'),
      text: 'Jeudi soir\n\nDemain, trois cents personnes vont m’écouter. J’ai le ___ : mes mains tremblent déjà.\n\nCe matin, j’étais de mauvaise ___ et j’ai crié sur mon frère sans raison. J’ai ___ de moi.\n\nIl ne m’en veut pas. Il m’a même écrit : « Je suis ___ de toi. » Ces mots m’ont fait ___.\n\nTobias chante demain, lui aussi. Il ne dort plus depuis trois jours, et je suis inquiète ___ lui.\n\nJ’ai ___ que ce soit fini, et en même temps, je voudrais que cela dure toujours.',
      gaps: [
        { a: 'trac', o: ['trac', 'truc', 'cafard'], why: b('Her hands shake before she goes on stage: **le trac**. Le cafard is sadness, not fear.', 'Ses mains tremblent de peur avant la scène : c’est **le trac**. Le cafard, c’est la tristesse.') },
        { a: 'humeur', o: ['humeur', 'humour', 'rumeur'], why: b('**Être de mauvaise humeur**: to be in a bad mood. L’humour makes people laugh.', '**Être de mauvaise humeur** : se fâcher pour un rien. L’humour fait rire.') },
        { a: 'honte', o: ['honte', 'gêne', 'colère'], why: b('**Avoir honte de**: to be ashamed of. Gêne and colère do not go with avoir alone: je suis gênée, je suis en colère.', '**Avoir honte de** soi. Pour les autres mots, il faut être : je suis gênée, je suis en colère.') },
        { a: 'fier', o: ['fier', 'confiant', 'ému'], why: b('**Fier de** quelqu’un: proud of someone. For confidence, say j’ai confiance en toi.', '**Fier de** quelqu’un. Pour la confiance, on dit j’ai confiance en toi. Et on est ému par quelqu’un.') },
        { a: 'plaisir', o: ['plaisir', 'content', 'heureuse'], why: b('**Faire plaisir** à quelqu’un. With an adjective, use rendre: ces mots m’ont rendue heureuse.', '**Faire plaisir** à quelqu’un. Avec un adjectif, on emploie rendre : ces mots m’ont rendue heureuse.') },
        { a: 'pour', o: ['pour', 'contre', 'à'], why: b('**Inquiet pour** quelqu’un: worried about someone.', '**Inquiet pour** quelqu’un : on a peur qu’il lui arrive un problème.') },
        { a: 'hâte', o: ['hâte', 'vite', 'pressée'], why: b('**Avoir hâte** que ce soit fini: to be unable to wait for the end.', '**Avoir hâte** que ce soit fini : attendre la fin avec impatience. On dit aussi être pressé.') },
      ],
      learn: b('**Bon courage !** is for something hard, **Bonne chance !** is when luck matters. Before an exam or a concert, you will hear both.', 'On dit **Bon courage !** pour un effort difficile, **Bonne chance !** quand le hasard compte. Avant un examen ou un concert, on entend les deux.'),
    },
    {
      kind: 'categorize', prompt: b('What comes before these words?', 'Que dit-on avant ces mots ?'),
      buckets: ['Je suis…', 'J’ai…', 'Ça me fait…'],
      items: [
        { text: 'soulagée', bucket: 0 }, { text: 'mal à l’aise', bucket: 0 }, { text: 'de bonne humeur', bucket: 0 }, { text: 'en colère', bucket: 0 },
        { text: 'le trac', bucket: 1 }, { text: 'hâte de partir', bucket: 1 }, { text: 'confiance en toi', bucket: 1 }, { text: 'le cafard', bucket: 1 },
        { text: 'plaisir', bucket: 2 }, { text: 'rire', bucket: 2 }, { text: 'du bien', bucket: 2 },
      ],
      explain: b('**Être** describes your state, with an adjective or a set phrase (en colère, de bonne humeur). **Avoir** goes with a noun. **Ça me fait** gives the effect of a thing on you.', '**Être** décrit votre état, avec un adjectif ou une expression (en colère, de bonne humeur). **Avoir** va avec un nom. **Ça me fait** dit l’effet d’une chose sur vous.'),
      learn: b('**L’humeur** is a mood: être de bonne humeur. **L’humour** makes people laugh: avoir de l’humour. One letter, two ideas.', '**L’humeur**, c’est votre état du jour : être de bonne humeur. **L’humour** fait rire : avoir de l’humour. Une lettre change tout.'),
    },
    {
      kind: 'order', prompt: b('Tobias comes from Montréal and lives alone in Namur. Build his sentence. One word is not needed.', 'Tobias vient de Montréal et vit seul à Namur. Construisez sa phrase. Un mot est en trop.'),
      words: ['Mes', 'parents', 'me', 'manquent', 'beaucoup'], extra: ['je'], tr: 'I miss my parents a lot.',
      explain: b('The absent people are the subject: mes parents **me manquent**. Do not start with je.', 'Les personnes absentes sont le sujet : mes parents **me manquent**. La phrase ne commence pas par je.'),
      learn: b('I miss you: **Tu me manques**. You miss me: **Je te manque**. The one who is far away is the subject.', '**Tu me manques** : tu es loin et je suis triste. **Je te manque** : je suis loin et tu es triste.'),
    },
    {
      kind: 'talk', who: 'Tobias', prompt: b('After the concert, Tobias is sitting on the stairs. Answer for Dounia.', 'Après le concert, Tobias est assis dans l’escalier. Répondez à la place de Dounia.'),
      scene: b('Dounia sang well. Tobias forgot his words. She wants to comfort him.', 'Dounia a bien chanté. Tobias a oublié ses paroles. Elle veut le consoler.'),
      turns: [
        { them: 'Tu as entendu ? J’ai oublié la moitié de la chanson.' },
        { say: ['Oui… Je suis désolée pour toi.', 'Oui… Je suis soulagée pour toi.', 'Oui… Je suis contente pour toi.'], why: b('**Désolée pour toi**: I feel sorry for you. The other two are for good news.', '**Désolée pour toi** : votre peine me touche. Les deux autres accompagnent une bonne nouvelle.') },
        { them: 'Tout le monde a ri, j’en suis sûr.' },
        { say: ['Pas du tout ! Ma voisine était émue aux larmes.', 'Pas du tout ! Ma voisine était vexée aux larmes.', 'Pas du tout ! Ma voisine était inquiète aux larmes.'], why: b('A set phrase: **ému aux larmes**, moved to tears.', 'Une expression fixe : **ému aux larmes**, si touché que l’on pleure.') },
        { them: 'Et le chef de chœur ? Il doit être furieux.' },
        { say: ['Non, il n’est pas en colère contre toi.', 'Non, il n’est pas en colère de toi.', 'Non, il n’est pas en colère à toi.'], why: b('**En colère contre** quelqu’un: angry with someone.', 'On est **en colère contre** quelqu’un.') },
        { them: 'Toi, tu étais formidable. Tu dois être heureuse.' },
        { say: ['Merci. Pour une fois, je suis fière de moi.', 'Merci. Pour une fois, je suis fière sur moi.', 'Merci. Pour une fois, je suis fière en moi.'], why: b('**Fier de** soi, de quelqu’un, de son travail: always de.', 'On est **fier de** soi, de quelqu’un, de son travail.') },
        { them: 'Il y a un autre concert en juin. J’essaie encore ?' },
        { say: ['Bien sûr ! J’ai hâte de t’écouter.', 'Bien sûr ! J’ai honte de t’écouter.', 'Bien sûr ! J’en ai marre de t’écouter.'], why: b('She encourages him: **avoir hâte de** is to look forward to. En avoir marre is to be fed up.', 'Elle l’encourage : **avoir hâte de**, c’est attendre avec joie. En avoir marre, c’est ne plus supporter.') },
      ],
      learn: b('Everywhere, you can say **fâché contre** quelqu’un. In Belgium, you will also hear **fâché sur** quelqu’un.', 'Partout, on peut dire **fâché contre** quelqu’un. En Belgique, on entend aussi **fâché sur** quelqu’un.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('On Monday, Tobias receives an email. Complete it. Two words are not needed.', 'Lundi, Tobias reçoit un mail. Complétez-le. Deux mots sont en trop.'),
      text: 'Objet : le concert de vendredi\n\nCher Tobias,\n\nVous êtes parti sous la pluie, sans manteau, et vous ne répondiez plus au téléphone. J’ai imaginé un accident, j’étais très ___ ! Dounia m’a dit que vous alliez bien : me voilà ___.\n\nVous êtes ___, je le comprends : ce n’était pas le concert que vous espériez.\n\nMais écoutez ceci. À ma grande ___, trente personnes m’ont écrit pour savoir qui était « le chanteur triste ». Elles veulent vous réentendre.\n\nMoi aussi, j’ai ___ en vous. Je vous ai donc inscrit au programme de juin, en solo.\n\nNe m’en ___ pas !\n\nThomas Dardenne, chef de chœur',
      bank: ['jaloux', 'humour'],
      gaps: [
        { a: 'inquiet', why: b('He imagined an accident: he was worried, **inquiet**.', 'Il a imaginé un accident : il avait peur pour Tobias, il était **inquiet**.') },
        { a: 'soulagé', why: b('The worry is over: **soulagé**, relieved.', 'L’inquiétude est finie : il est **soulagé**.') },
        { a: 'déçu', why: b('It was not what he hoped for: **déçu**.', 'Ce n’était pas ce qu’il espérait : il est **déçu**.') },
        { a: 'surprise', why: b('**À ma grande surprise**: a set phrase, to my great surprise.', '**À ma grande surprise** : je ne m’y attendais pas du tout.') },
        { a: 'confiance', why: b('**Avoir confiance en** quelqu’un: to trust someone.', '**Avoir confiance en** quelqu’un : croire qu’il va réussir, ou qu’il est honnête.') },
        { a: 'voulez', why: b('**En vouloir à** quelqu’un. Ne m’en **voulez** pas: do not be angry with me.', '**En vouloir à** quelqu’un. Ne m’en **voulez** pas : ne soyez pas fâché contre moi.') },
      ],
      learn: b('To soften bad news, say **Ne m’en veux pas** to a friend, **Ne m’en voulez pas** to a client. It means: do not be angry with me.', 'Pour faire accepter une mauvaise nouvelle, dites **Ne m’en veux pas** à un ami, **Ne m’en voulez pas** à un client.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the words of the practice. The first letters are given.', 'Dites-le avec les mots de cet entraînement. Les premières lettres sont données.'),
      rounds: [
        { from: 'Je suis **très impatiente de** partir. (hâ…)', start: 'J’ai', answers: ['hâte de partir', 'très hâte de partir', 'grande hâte de partir', 'vraiment hâte de partir'], why: b('**Avoir hâte de** + infinitive.', '**Avoir hâte de** + infinitif.') },
        { from: 'Je **ne supporte plus** ce bruit. (mar…)', start: 'J’en ai', answers: ['marre de ce bruit'], why: b('**En avoir marre de** quelque chose, in familiar French.', '**En avoir marre de** quelque chose, en langue familière.') },
        { from: 'Ton message me **rend heureuse**. (pl…)', start: 'Ton message me fait', answers: ['plaisir', 'grand plaisir', 'un grand plaisir', 'très plaisir', 'vraiment plaisir'], why: b('**Faire plaisir** à quelqu’un, without an article. To say more: **grand plaisir**. People also say très plaisir, but avoid it in writing.', '**Faire plaisir** à quelqu’un, sans article. Pour insister : **grand plaisir**. On entend aussi très plaisir, à éviter à l’écrit.') },
        { from: 'Tu es loin, et **je suis triste sans toi**. (man…)', start: 'Tu es loin, et tu', answers: ['me manques', 'me manques beaucoup'], why: b('The absent person is the subject: **tu me manques**.', 'La personne absente est le sujet : **tu me manques**.') },
      ],
      learn: b('**J’ai hâte de te voir** is warm and friendly. To a client or a manager, write **Je me réjouis de vous rencontrer**.', '**J’ai hâte de te voir** est chaleureux. À un client ou à une directrice, écrivez plutôt **Je me réjouis de vous rencontrer**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Elle rêvait de ce poste, mais on ne l’a pas choisie. Elle est très ___.', options: ['déçue', 'fière', 'soulagée', 'émouvante'], point: b('Naming a feeling', 'Nommer un sentiment'), why: b('She did not get what she hoped for: **déçue**.', 'Elle n’a pas eu ce qu’elle espérait : elle est **déçue**.') },
      { task: 'same', level: 'B1', fr: 'Le départ de nos voisins **me fait de la peine**.', options: ['me rend triste', 'me rend service', 'me met en colère', 'me fait du bien'], point: b('Ça me fait…', 'Ça me fait…'), why: b('**Faire de la peine** à quelqu’un: to make someone sad.', '**Faire de la peine** à quelqu’un : le rendre triste.') },
      { task: 'gap', level: 'B1', fr: 'Il est parti sans dire au revoir, et je lui en ___ un peu.', options: ['veux', 'fais', 'mets', 'prends'], point: b('En vouloir à quelqu’un', 'En vouloir à quelqu’un'), why: b('**En vouloir à** quelqu’un: je lui en **veux**.', '**En vouloir à** quelqu’un, c’est rester fâché : je lui en **veux**.') },
      { task: 'situation', level: 'B1', fr: 'Une amie vous annonce qu’elle va se marier. Vous lui répondez :', options: ['Quelle bonne nouvelle ! Je suis ravi pour toi.', 'Quel dommage ! Je suis désolé pour toi.', 'Quel soulagement ! Je suis rassuré pour toi.', 'Quelle honte ! Je suis gêné pour toi.'], point: b('Reacting to news', 'Réagir à une nouvelle'), why: b('You share her joy: **ravi pour toi**.', 'Vous partagez sa joie : **ravi pour toi**.') },
      { task: 'gap', level: 'B1', fr: 'Nous sommes inquiets ___ notre fils : il n’a pas appelé depuis dix jours.', options: ['pour', 'contre', 'à', 'en'], point: b('The small word after a feeling', 'Le petit mot après un sentiment'), why: b('**Inquiet pour** quelqu’un, but en colère **contre** quelqu’un.', '**Inquiet pour** quelqu’un, mais en colère **contre** quelqu’un.') },
    ],
  },
};

export default drill;

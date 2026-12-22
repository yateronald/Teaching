// A2 grammar, a workshop: reflexive verbs in the present, the passé composé and the infinitive.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'se-lever-se-coucher',
  memo: {
    title: b('A verb and its little pronoun', 'Un verbe et son petit pronom'),
    body: b(
      'The pronoun changes with the subject: je **me**, tu **te**, il **se**, nous **nous**, vous **vous**, ils **se**. Before a vowel or a silent h: **m’**, **t’**, **s’**.\n\n**Passé composé**: always with **être**. The participle usually agrees with the subject: elle s’est couché**e**, ils se sont couché**s**.\n\n**Two verbs**: the pronoun stands before the infinitive, and still follows the subject: **je** vais **me** coucher.\n\n**Negative**: ne stands before the pronoun, pas after the verb or after être.',
      'Le pronom change avec le sujet : je **me**, tu **te**, il **se**, nous **nous**, vous **vous**, ils **se**. Devant une voyelle ou un h muet : **m’**, **t’**, **s’**.\n\n**Passé composé** : toujours avec **être**. En général, le participe s’accorde avec le sujet : elle s’est couché**e**, ils se sont couché**s**.\n\n**Deux verbes** : le pronom se place devant l’infinitif, et il suit toujours le sujet : **je** vais **me** coucher.\n\n**Négation** : ne se place devant le pronom, pas après le verbe ou après être.',
    ),
    table: {
      head: ['', b('Affirmative', 'Affirmatif'), b('Negative', 'Négatif')],
      rows: [
        [b('Present', 'Présent'), 'je **me couche**', 'je **ne** me couche **pas**'],
        ['Passé composé', 'je **me suis** couché', 'je **ne** me suis **pas** couché'],
        [b('With an infinitive', 'Avec un infinitif'), 'je vais **me coucher**', 'je **ne** vais **pas** me coucher'],
      ],
    },
    examples: [
      { fr: 'Elle couche son fils, puis elle **se** couche.', note: b('Without se: she puts her son to bed. With se: she goes to bed herself.', 'Sans se : l’action va vers son fils. Avec se : c’est elle qui va au lit.') },
      { fr: 'Nous **nous sommes** promenés.', note: b('Être, never avoir.', 'Être, jamais avoir.') },
      { fr: 'Tu dois **te** reposer.', note: b('The subject is tu, so: te.', 'Le sujet est tu, donc : te.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 7, prompt: b('Does the gap need **se**, or nothing at all?', 'Faut-il « se » dans le trou, ou rien du tout ?'), choices: ['se', b('nothing', 'rien')],
      items: [
        { fr: 'Esther ___ lève à trois heures du matin.', a: 0, why: b('She gets up herself: elle **se** lève.', 'C’est elle qui sort du lit : elle **se** lève.') },
        { fr: 'Esther ___ lève la main pour parler.', a: 1, why: b('She raises something, her hand: no se.', 'Elle lève quelque chose, la main : pas de se.') },
        { fr: 'Oscar ___ promène son chien.', a: 1, why: b('He walks his dog: the action goes to the dog.', 'Il promène son chien : l’action va vers le chien.') },
        { fr: 'Oscar ___ promène au bord du lac.', a: 0, why: b('He goes for a walk himself: il **se** promène.', 'C’est lui qui marche pour le plaisir : il **se** promène.') },
        { fr: 'Fiona ___ réveille sa fille à sept heures.', a: 1, why: b('She wakes someone else, her daughter: no se.', 'Elle réveille une autre personne, sa fille : pas de se.') },
        { fr: 'Fiona ___ réveille toujours de bonne humeur.', a: 0, why: b('She wakes up herself: elle **se** réveille.', 'C’est elle qui ouvre les yeux : elle **se** réveille.') },
        { fr: 'Le soir, il ___ couche les enfants à huit heures.', a: 1, why: b('He puts the children to bed: no se.', 'Il met les enfants au lit : pas de se.') },
        { fr: 'Le vendredi, elle ___ couche très tard.', a: 0, why: b('She goes to bed: elle **se** couche.', 'C’est elle qui va au lit : elle **se** couche.') },
        { fr: 'Elle ___ gare sa voiture devant l’école.', a: 1, why: b('She parks something, her car: no se.', 'Elle gare quelque chose, sa voiture : pas de se.') },
        { fr: 'Après le travail, ils ___ reposent sur le balcon.', a: 0, why: b('They have a rest: ils **se** reposent.', 'Ce sont eux qui prennent du repos : ils **se** reposent.') },
      ],
      learn: b('In a bakery, **la pâte lève** (the dough rises) and **le boulanger se lève** (the baker gets up). One little se, two meanings.', 'Dans une boulangerie, **la pâte lève** et **le boulanger se lève**. Un petit « se », et le sens change.'),
    },
    {
      kind: 'table', prompt: b('Write the verb with its pronoun, in the present.', 'Écrivez le verbe avec son pronom, au présent.'),
      cols: ['', 'se lever', 's’endormir'],
      rows: [
        ['je', 'me lève', { a: ['m’endors', 'je m’endors'] }],
        ['tu', { a: ['te lèves', 'tu te lèves'] }, 't’endors'],
        ['elle', { a: ['se lève', 'elle se lève'] }, { a: ['s’endort', 'elle s’endort'] }],
        ['nous', { a: ['nous levons', 'nous nous levons'] }, 'nous endormons'],
        ['vous', 'vous levez', { a: ['vous endormez', 'vous vous endormez'] }],
        ['ils', { a: ['se lèvent', 'ils se lèvent'] }, { a: ['s’endorment', 'ils s’endorment'] }],
      ],
      why: b('One pronoun for each subject. Me, te, se become **m’, t’, s’** before a vowel: je m’endors.', 'À chaque sujet son pronom. Me, te, se deviennent **m’, t’, s’** devant une voyelle : je m’endors.'),
      learn: b('**Nous nous levons, vous vous levez**: say the word twice. The first one is the subject, the second one is the pronoun.', '**Nous nous levons, vous vous levez** : on dit le mot deux fois. Le premier est le sujet, le deuxième est le pronom.'),
    },
    {
      kind: 'match', prompt: b('These verbs keep their pronoun, but nobody acts on themselves. What do the sentences mean?', 'Ces verbes gardent leur pronom, mais leur sens est particulier. Que veulent dire ces phrases ?'),
      pairs: [
        ['Je m’ennuie.', b('I am bored.', 'Je n’ai rien d’intéressant à faire.')],
        ['Je me trompe.', b('I am wrong.', 'Je fais une erreur.')],
        ['Je me dépêche.', b('I hurry up.', 'Je vais vite, je n’ai pas le temps.')],
        ['Je me souviens de toi.', b('I remember you.', 'Je ne t’ai pas oublié.')],
        ['Je m’entends bien avec elle.', b('I get on well with her.', 'Elle et moi, tout va bien entre nous.')],
        ['Je m’occupe des enfants.', b('I look after the children.', 'Je garde les enfants.')],
      ],
      learn: b('Learn these verbs with their se, as one word: **se souvenir de**, **se dépêcher**, **s’occuper de**, **se taire**.', 'Apprenez ces verbes avec leur « se », comme un seul mot : **se souvenir de**, **se dépêcher**, **s’occuper de**, **se taire**.'),
    },
    {
      kind: 'place', prompt: b('Put the little words in their place.', 'Mettez les petits mots à leur place.'),
      rounds: [
        { from: 'Je me lève à six heures. (demain)', words: ['Demain,', 'je', 'vais', 'lever', 'à six heures'], tiles: [{ w: 'me', at: 3 }], full: 'Demain, je vais me lever à six heures.', why: b('Two verbs: the pronoun stands before the infinitive, **me lever**.', 'Deux verbes : le pronom se place devant l’infinitif, **me lever**.') },
        { from: 'Nous nous couchons avant minuit. (non)', words: ['Nous', 'couchons', 'avant minuit'], tiles: [{ w: 'ne', at: 1 }, { w: 'nous', at: 1 }, { w: 'pas', at: 2 }], full: 'Nous ne nous couchons pas avant minuit.', why: b('Subject, **ne**, pronoun, verb, **pas**.', 'Sujet, **ne**, pronom, verbe, **pas**.') },
        { from: 'Elle s’est réveillée à l’heure. (non)', words: ['Elle', 'est', 'réveillée', 'à l’heure'], tiles: [{ w: 'ne', at: 1 }, { w: 's’', at: 1 }, { w: 'pas', at: 2 }], full: 'Elle ne s’est pas réveillée à l’heure.', why: b('In the passé composé, **ne s’** and **pas** go around **est**.', 'Au passé composé, **ne s’** et **pas** entourent **est**.') },
        { from: 'Tu te reposes un peu. (tu peux)', words: ['Tu', 'peux', 'reposer', 'un peu'], tiles: [{ w: 'te', at: 2 }], full: 'Tu peux te reposer un peu.', why: b('Pouvoir + infinitive: the pronoun stands before **reposer**, and it follows the subject tu: **te**.', 'Pouvoir + infinitif : le pronom se place devant **reposer**, et il suit le sujet tu : **te**.') },
      ],
      learn: b('To say no, **ne** comes before me, te, se, never after: je **ne me** lève pas, je **ne me** suis pas levé.', 'Pour dire non, **ne** vient avant me, te, se, jamais après : je **ne me** lève pas, je **ne me** suis pas levé.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('In Geneva, Esther, a baker, shares a flat with Oscar, who plays the piano in a bar. They only talk with notes on the fridge. Complete them.', 'À Genève, Esther, boulangère, partage un appartement avec Oscar, pianiste dans un bar. Ils se parlent seulement avec des mots sur le frigo. Complétez-les.'),
      text: 'Cher Oscar,\n\nCette nuit, je me suis ___ à une heure : tu jouais du piano dans le salon ! D’habitude, je ___ à trois heures, et c’est déjà tôt.\n\nCe soir, je voudrais ___ à huit heures. S’il te plaît, est-ce que tu peux ___ dans ta chambre avec ton piano ?\n\nEsther\n\nChère Esther,\n\nPardon ! Hier, le bar a fermé plus tôt, et tout seul dans le salon, je me suis ___. Alors, j’ai joué un peu.\n\nTu sais, nous habitons ensemble, mais nous ne ___ jamais ! Dimanche, est-ce que nous pouvons ___ une heure au bord du lac ? Sans piano, c’est promis.\n\nOscar',
      gaps: [
        { a: 'réveillée', o: ['réveillée', 'réveillé', 'réveiller'], why: b('Je me suis + participle. Esther is a woman: réveill**ée**.', 'Je me suis + participe. Esther est une femme : réveill**ée**.') },
        { a: 'me lève', o: ['me lève', 'se lève', 'lève'], why: b('The subject is je, and Esther gets up herself: je **me** lève.', 'Le sujet est je, et c’est Esther qui sort du lit : je **me** lève.') },
        { a: 'me coucher', o: ['me coucher', 'se coucher', 'me couche'], why: b('Je voudrais + infinitive, and the pronoun of je: **me coucher**.', 'Je voudrais + infinitif, avec le pronom de je : **me coucher**.') },
        { a: 't’installer', o: ['t’installer', 's’installer', 't’installes'], why: b('Tu peux + infinitive, and the pronoun of tu: **t’installer**.', 'Tu peux + infinitif, avec le pronom de tu : **t’installer**.') },
        { a: 'ennuyé', o: ['ennuyé', 'ennuyée', 'ennuyer'], why: b('Now Oscar is writing, a man on his own: je me suis ennuy**é**.', 'Maintenant, c’est Oscar qui écrit, un homme seul : je me suis ennuy**é**.') },
        { a: 'nous voyons', o: ['nous voyons', 'se voyons', 'vous voyez'], why: b('The subject is nous, and each one sees the other: nous ne **nous voyons** jamais.', 'Le sujet est nous, et chacun voit l’autre : nous ne **nous voyons** jamais.') },
        { a: 'nous promener', o: ['nous promener', 'se promener', 'nous promenons'], why: b('Nous pouvons + infinitive, and the pronoun of nous: **nous promener**.', 'Nous pouvons + infinitif, avec le pronom de nous : **nous promener**.') },
      ],
      learn: b('The dictionary says **se** coucher, but you say je vais **me** coucher, tu vas **te** coucher: the pronoun follows the subject.', 'Le dictionnaire dit **se** coucher, mais on dit je vais **me** coucher, tu vas **te** coucher : le pronom suit le sujet.'),
    },
    {
      kind: 'order', prompt: b('Sunday evening, after the walk. Build Esther’s sentence. One word is not needed.', 'Dimanche soir, après la promenade. Construisez la phrase d’Esther. Un mot est en trop.'),
      words: ['Nous', 'ne', 'nous', 'sommes', 'pas', 'ennuyés', 'une minute'], extra: ['avons'], alt: [['Nous', 'ne', 'nous', 'sommes', 'pas', 'une minute', 'ennuyés']], tr: 'We were not bored for a single minute.',
      explain: b('A verb with a pronoun takes **être** in the passé composé: nous nous **sommes** ennuyés.', 'Au passé composé, un verbe avec pronom prend **être** : nous nous **sommes** ennuyés.'),
      learn: b('Same verb, two helpers: elle **a** couché les enfants, puis elle **s’est** couchée. The se calls for être.', 'Le même verbe, deux auxiliaires : elle **a** couché les enfants, puis elle **s’est** couchée. Avec « se », c’est être.'),
    },
    {
      kind: 'talk', who: 'Florence, la patronne', prompt: b('Monday, five o’clock in the morning. Esther’s phone rings. Answer for her.', 'Lundi, cinq heures du matin. Le téléphone d’Esther sonne. Répondez à sa place.'),
      scene: b('Florence runs the bakery. At this time, the first croissants should be ready.', 'Florence dirige la boulangerie. À cette heure, les premiers croissants doivent être prêts.'),
      turns: [
        { them: 'Esther ? Il est cinq heures ! Qu’est-ce qui se passe ?' },
        { say: ['Oh non ! Je ne me suis pas réveillée !', 'Oh non ! Je ne m’ai pas réveillée !', 'Oh non ! Je me ne suis pas réveillée !'], why: b('Être, and **ne** before the pronoun: je **ne me suis pas** réveillée.', 'Être, et **ne** devant le pronom : je **ne me suis pas** réveillée.') },
        { them: 'Et ton réveil ?' },
        { say: ['Oscar s’est trompé : il a pris mon réveil !', 'Oscar s’a trompé : il a pris mon réveil !', 'Oscar a se trompé : il a pris mon réveil !'], why: b('Se tromper takes **être**: il **s’est** trompé. Prendre takes avoir: il a pris.', 'Se tromper se conjugue avec **être** : il **s’est** trompé. Prendre se conjugue avec avoir : il a pris.') },
        { them: 'Bon. Tu peux être ici à quelle heure ?' },
        { say: ['Dans dix minutes : je vais me dépêcher !', 'Dans dix minutes : je vais se dépêcher !', 'Dans dix minutes : je me vais dépêcher !'], why: b('The pronoun of je, before the infinitive: je vais **me** dépêcher.', 'Le pronom de je, devant l’infinitif : je vais **me** dépêcher.') },
        { them: 'D’accord. Mais ce soir, au lit de bonne heure !' },
        { say: ['Promis, je me couche à sept heures !', 'Promis, je couche à sept heures !', 'Promis, je se couche à sept heures !'], why: b('She goes to bed herself, and the subject is je: je **me** couche.', 'C’est elle qui va au lit, et le sujet est je : je **me** couche.') },
      ],
      learn: b('To tell someone to do it: **Dépêche-toi ! Levez-vous !** To tell them not to: **Ne te dépêche pas ! Ne vous levez pas !**', 'Pour donner un ordre : **Dépêche-toi ! Levez-vous !** Et à la forme négative : **Ne te dépêche pas ! Ne vous levez pas !**'),
    },
    {
      kind: 'rewrite', prompt: b('Change the time. Keep the rest of the sentence.', 'Changez le moment. Gardez le reste de la phrase.'),
      rounds: [
        { from: 'Aujourd’hui, Fiona **se lève** tard.', start: 'Hier, Fiona', answers: ['s’est levée tard'], why: b('Yesterday: passé composé with être, and a feminine ending, lev**ée**.', 'Hier : passé composé avec être, et le participe au féminin, lev**ée**.') },
        { from: 'Aujourd’hui, mes parents **se promènent** en ville.', start: 'Hier, mes parents', answers: ['se sont promenés en ville'], why: b('Mes parents = ils: ils se **sont** promené**s**.', 'Mes parents = ils : ils se **sont** promené**s**.') },
        { from: 'Aujourd’hui, je **me repose**.', start: 'Demain, je vais', answers: ['me reposer'], why: b('Je vais + infinitive. The pronoun of je stays: **me reposer**.', 'Je vais + infinitif. Le pronom de je reste : **me reposer**.') },
        { from: 'Aujourd’hui, Éric ne **s’endort** pas tout de suite.', start: 'Hier, Éric ne', answers: ['s’est pas endormi tout de suite', 's’est pas tout de suite endormi'], why: b('**S’est** comes between ne and pas: il ne **s’est** pas endormi.', '**S’est** se place entre ne et pas : il ne **s’est** pas endormi.') },
      ],
      learn: b('A small exception: elle s’est lav**ée**, but elle s’est lav**é** les mains. When the object comes after, the participle does not agree.', 'Une petite exception : elle s’est lav**ée**, mais elle s’est lav**é** les mains. Si le complément est placé après, pas d’accord.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Le dimanche, nous ___ à dix heures : pas de réveil !', options: ['nous levons', 'se levons', 'levons', 'vous levez'], point: b('Reflexive verbs in the present', 'Les verbes pronominaux au présent'), why: b('Subject nous + pronoun nous: nous **nous** levons.', 'Sujet nous + pronom nous : nous **nous** levons.') },
      { task: 'gap', level: 'A2', fr: 'Olga est fatiguée : elle s’est ___ à trois heures du matin.', options: ['couchée', 'couché', 'coucher', 'couche'], point: b('Reflexive verbs in the passé composé', 'Les verbes pronominaux au passé composé'), why: b('Elle s’est + participle, in the feminine: couch**ée**.', 'Elle s’est + participe, au féminin : couch**ée**.') },
      { task: 'gap', level: 'A2', fr: 'Tu travailles trop ! Tu dois ___ un peu ce week-end.', options: ['te reposer', 'se reposer', 'te reposes', 'reposer'], point: b('Reflexive verbs in the infinitive', 'Les verbes pronominaux à l’infinitif'), why: b('Tu dois + infinitive, with the pronoun of tu: **te reposer**.', 'Tu dois + infinitif, avec le pronom de tu : **te reposer**.') },
      { task: 'situation', level: 'A2', fr: 'Vous êtes en retard et un ami vous attend. Vous lui écrivez :', options: ['Attends-moi, je me dépêche !', 'Attends-moi, je dépêche !', 'Attends-moi, je se dépêche !', 'Attends-moi, je dépêche-moi !'], point: b('Reflexive verbs in the present', 'Les verbes pronominaux au présent'), why: b('Se dépêcher, with je: je **me** dépêche.', 'Se dépêcher, avec je : je **me** dépêche.') },
      { task: 'error', level: 'A2', fr: '[[Samedi,]] [[mes sœurs]] [[s’ont promenées]] [[au bord de la mer]].', answer: 2, fix: 'se sont promenées', point: b('Reflexive verbs in the passé composé', 'Les verbes pronominaux au passé composé'), why: b('Always **être**: elles **se sont** promenées.', 'Toujours **être** : elles **se sont** promenées.') },
    ],
  },
};

export default drill;

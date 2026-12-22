// A2 grammar, a workshop: passé composé with être or avoir, and the agreement with être.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'elle-est-partie-elle-a-mange',
  memo: {
    title: b('Être or avoir in the passé composé?', 'Être ou avoir au passé composé ?'),
    body: b(
      'Most verbs take **avoir**: elle a mangé. The verbs of the table take **être**, and so do reflexive verbs: elle s’est levée.\n\nWhen a verb of the table takes **être**, the participle agrees with the subject: elle est parti**e**, ils sont parti**s**, elles sont parti**es**.\n\nWith **avoir**, it does not agree with the subject: elle a mangé, elles ont mangé.\n\n**Monter, descendre, sortir, rentrer, retourner, passer** take avoir when they have a direct object: elle a sorti **son manteau**.',
      'La plupart des verbes prennent **avoir** : elle a mangé. Les verbes du tableau prennent **être**, comme les verbes pronominaux : elle s’est levée.\n\nQuand un verbe du tableau prend **être**, le participe s’accorde avec le sujet : elle est parti**e**, ils sont parti**s**, elles sont parti**es**.\n\nAvec **avoir**, il ne s’accorde pas avec le sujet : elle a mangé, elles ont mangé.\n\n**Monter, descendre, sortir, rentrer, retourner, passer** prennent avoir quand ils ont un complément d’objet direct : elle a sorti **son manteau**.',
    ),
    table: {
      head: [b('With être', 'Avec être'), b('Participle', 'Participe')],
      rows: [
        ['aller, venir, revenir, devenir', 'allé, venu, revenu, devenu'],
        ['arriver, partir, repartir', 'arrivé, parti, reparti'],
        ['entrer, sortir, rentrer, retourner', 'entré, sorti, rentré, retourné'],
        ['monter, descendre', 'monté, descendu'],
        ['rester, passer, tomber', 'resté, passé, tombé'],
        ['naître, mourir', 'né, mort'],
      ],
    },
    examples: [
      { fr: 'Elle **est partie** à midi.', note: b('Partir takes être. With elle, add an e.', 'Partir prend être. Avec elle, on ajoute un e.') },
      { fr: 'Elles **ont mangé** au restaurant.', note: b('Avoir: no agreement with elles.', 'Avoir : pas d’accord avec elles.') },
      { fr: 'Il **a monté** les valises.', note: b('Monter what? Les valises: avoir.', 'Monter quoi ? Les valises : avoir.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Match each verb with its past participle.', 'Associez chaque verbe à son participe passé.'),
      pairs: [
        ['naître', 'né'],
        ['mourir', 'mort'],
        ['venir', 'venu'],
        ['voir', 'vu'],
        ['prendre', 'pris'],
        ['ouvrir', 'ouvert'],
        ['descendre', 'descendu'],
      ],
      learn: b('Learn the verbs with être two by two, with their opposites: **arriver** and **partir**, **entrer** and **sortir**, **naître** and **mourir**.', 'Apprenez les verbes avec être deux par deux, avec leur contraire : **arriver** et **partir**, **entrer** et **sortir**, **naître** et **mourir**.'),
    },
    {
      kind: 'categorize', prompt: b('Which verb do they need in the passé composé?', 'De quel verbe ont-ils besoin au passé composé ?'),
      buckets: ['être', 'avoir'],
      items: [
        { text: 'partir', bucket: 0 }, { text: 'rester', bucket: 0 }, { text: 'devenir', bucket: 0 }, { text: 'tomber', bucket: 0 }, { text: 'arriver', bucket: 0 },
        { text: 'marcher', bucket: 1 }, { text: 'courir', bucket: 1 }, { text: 'voyager', bucket: 1 }, { text: 'dormir', bucket: 1 }, { text: 'oublier', bucket: 1 },
      ],
      explain: b('The list with être is short: learn it, and use avoir for the others, except reflexive verbs.', 'La liste des verbes avec être est courte : apprenez-la, et prenez avoir pour les autres, sauf les verbes pronominaux.'),
      learn: b('Moving is not enough to take être: j’**ai marché**, j’**ai couru**, j’**ai voyagé**.', 'Un verbe de mouvement ne prend pas toujours être : j’**ai marché**, j’**ai couru**, j’**ai voyagé**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('In Moncton, Denis writes to his sister. Their mother Thérèse, 82, is not in her room. Complete his email.', 'À Moncton, Denis écrit à sa sœur. Leur mère Thérèse, 82 ans, n’est pas dans sa chambre. Complétez son mail.'),
      text: 'Objet : Maman a disparu !\n\nChantal,\n\nLa résidence ___ téléphoné à dix heures. Ce matin, maman ___ sortie, et elle n’est pas encore ___.\n\nElle ___ pris son manteau rouge et son grand sac. À huit heures et quart, un taxi est ___ devant la porte.\n\nSa voisine ___ descendue avec elle, mais cette dame ne veut pas parler. Elle rit !\n\nEt maman n’a rien ___ à personne. Appelle-moi vite !\n\nDenis',
      gaps: [
        { a: 'a', o: ['a', 'est', 'ont'], why: b('Téléphoner takes **avoir**, and la résidence is singular.', 'Téléphoner prend **avoir**, et la résidence est au singulier.') },
        { a: 'est', o: ['est', 'a', 's’est'], why: b('Sortir takes **être** here: elle est sortie.', 'Sortir prend ici **être** : elle est sortie.') },
        { a: 'rentrée', o: ['rentrée', 'rentré', 'rentrer'], why: b('Être + participle, and elle is feminine: rentré**e**.', 'Être + participe, et elle est féminin : rentré**e**.') },
        { a: 'a', o: ['a', 'est', 'as'], why: b('Prendre takes **avoir**: elle a pris.', 'Prendre se conjugue avec **avoir** : elle a pris.') },
        { a: 'arrivé', o: ['arrivé', 'arrivée', 'arriver'], why: b('Un taxi is masculine singular: arrivé.', 'Un taxi est masculin singulier : arrivé.') },
        { a: 'est', o: ['est', 'a', 's’est'], why: b('Descendre takes **être** when it has no direct object.', 'Descendre prend **être** quand il n’a pas de complément d’objet direct.') },
        { a: 'dit', o: ['dit', 'dite', 'dire'], why: b('Avoir: no agreement with maman. The participle of dire is **dit**.', 'Avoir : pas d’accord avec maman. Le participe de dire est **dit**.') },
      ],
      learn: b('**Rien** stands before the participle, **personne** after it: je n’ai **rien** vu, je n’ai vu **personne**.', '**Rien** se place avant le participe, **personne** après : je n’ai **rien** vu, je n’ai vu **personne**.'),
    },
    {
      kind: 'rank', prompt: b('Chantal has found the taxi driver. Put Thérèse’s day in order.', 'Chantal a retrouvé le chauffeur du taxi. Remettez la journée de Thérèse dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Elle est sortie de la résidence.', tr: 'She went out of the residence.' },
        { fr: 'Elle est montée dans un taxi.', tr: 'She got into a taxi.' },
        { fr: 'Elle est descendue du taxi à la plage de Shediac.', tr: 'She got out of the taxi at Shediac beach.' },
        { fr: 'Elle a mangé un homard devant la mer.', tr: 'She ate a lobster by the sea.' },
        { fr: 'Le soir, elle est rentrée à Moncton.', tr: 'In the evening, she went back to Moncton.' },
      ],
      why: b('You get in before you get out, and you eat by the sea once you are there. Each finished action is in the passé composé.', 'On monte avant de descendre, et on mange devant la mer une fois arrivé. Chaque action terminée est au passé composé.'),
      learn: b('**Monter dans** un taxi, **descendre du** taxi. In Canada, you will also hear **embarquer** and **débarquer**, even for a car.', '**Monter dans** un taxi, **descendre du** taxi. Au Canada, on entend aussi **embarquer** et **débarquer**, même pour une voiture.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Est or a?', 'Est ou a ?'), choices: ['est', 'a'],
      items: [
        { fr: 'Elle ___ tombée dans l’escalier.', a: 0 },
        { fr: 'Elle ___ couru sous la pluie.', a: 1, why: b('Courir takes **avoir**.', 'Courir prend **avoir**.') },
        { fr: 'Il ___ oublié ses clés.', a: 1 },
        { fr: 'Il ___ devenu médecin.', a: 0, why: b('**Devenir**, like venir: être.', '**Devenir**, comme venir : être.') },
        { fr: 'Elle ___ attendu deux heures à la gare.', a: 1, why: b('Attendre takes **avoir**.', 'Attendre prend **avoir**.') },
        { fr: 'Elle ___ restée deux heures à la gare.', a: 0, why: b('**Rester** takes être, even if nobody moves.', '**Rester** prend être, même si on ne bouge pas.') },
        { fr: 'Il ___ monté au troisième étage.', a: 0 },
        { fr: 'Il ___ monté les valises au troisième étage.', a: 1, why: b('Monter what? Les valises: **avoir**.', 'Monter quoi ? Les valises : **avoir**.') },
        { fr: 'Elle ___ revenue à pied.', a: 0 },
        { fr: 'Il ___ neigé toute la nuit.', a: 1, why: b('The weather takes **avoir**: il a plu, il a neigé.', 'Pour la météo, on prend **avoir** : il a plu, il a neigé.') },
        { fr: 'Elle ___ sorti le chien.', a: 1, why: b('Sortir what? Le chien: **avoir**.', 'Sortir quoi ? Le chien : **avoir**.') },
        { fr: 'Elle ___ née au Canada.', a: 0 },
      ],
      learn: b('One verb, two meanings: elle **est sortie** (she went out), elle **a sorti** le chien (she took the dog out).', 'Un verbe, deux constructions : elle **est sortie** (elle a quitté la maison), elle **a sorti** le chien (elle a promené son chien).'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('That afternoon, in Shediac, Thérèse wrote this email on her phone, a little fast. Find and correct her seven mistakes.', 'Cet après-midi-là, à Shediac, Thérèse a écrit ce mail sur son téléphone, un peu vite. Trouvez et corrigez ses sept erreurs.'),
      text: 'Objet : Tout va bien !\n\nMes chers enfants,\n\nNe me cherchez plus. Ce matin, j’ai [[prise]] un taxi et je suis [[arrivé]] à Shediac avant neuf heures. [[J’ai allée]] tout de suite au bord de la mer.\n\nÀ midi, j’ai [[mangée]] un homard énorme. Ensuite, deux étudiantes de Bruxelles sont [[venu]] me parler. Nous [[avons restées]] trois heures sur la plage et nous avons beaucoup [[rit]].\n\nJe rentre ce soir. Demain, je recommence !\n\nMaman',
      errors: [
        { o: ['pris', 'prendre', 'prendu'], why: b('With avoir, no agreement with the subject: j’ai **pris**.', 'Avec avoir, pas d’accord avec le sujet : j’ai **pris**.') },
        { o: ['arrivée', 'arrivées', 'arriver'], why: b('With être, and Thérèse is a woman: je suis arrivé**e**.', 'Avec être, et Thérèse est une femme : je suis arrivé**e**.') },
        { o: ['Je suis allée', 'J’ai allé', 'Je suis allé'], why: b('**Aller** takes être, and the participle agrees: je suis allé**e**.', '**Aller** prend être, et le participe s’accorde : je suis allé**e**.') },
        { o: ['mangé', 'mangés', 'manger'], why: b('With avoir, no agreement with the subject: j’ai **mangé**.', 'Avec avoir, pas d’accord avec le sujet : j’ai **mangé**.') },
        { o: ['venues', 'venue', 'venus'], why: b('Deux étudiantes: feminine plural, venu**es**.', 'Deux étudiantes : féminin pluriel, venu**es**.') },
        { o: ['sommes restées', 'avons resté', 'sommes restés'], why: b('**Rester** takes être. Three women: resté**es**.', '**Rester** prend être. Trois femmes : resté**es**.') },
        { o: ['ri', 'rire', 'rient'], why: b('The participle of rire is **ri**. Il rit is the present.', 'Le participe de rire est **ri**. Il rit, c’est le présent.') },
      ],
      learn: b('One man in the group is enough: **ils sont venus**. Only women: **elles sont venues**.', 'Un seul homme dans le groupe suffit : **ils sont venus**. Seulement des femmes : **elles sont venues**.'),
    },
    {
      kind: 'talk', who: 'Denis', prompt: b('Thérèse is back. Her son has questions. Answer for her.', 'Thérèse est rentrée. Son fils a des questions. Répondez à sa place.'),
      scene: b('Denis and Chantal wait at the door. Thérèse is in excellent spirits.', 'Denis et Chantal attendent à la porte. Thérèse est de très bonne humeur.'),
      turns: [
        { them: 'Maman, enfin ! À quelle heure as-tu quitté la résidence ?' },
        { say: ['Je suis partie à huit heures et quart.', 'J’ai partie à huit heures et quart.', 'J’ai parti à huit heures et quart.'], why: b('**Partir** takes être: je suis partie.', '**Partir** prend être : je suis partie.') },
        { them: 'Et comment es-tu allée à Shediac ?' },
        { say: ['J’ai pris un taxi, tout simplement.', 'Je suis pris un taxi, tout simplement.', 'Je suis prise un taxi, tout simplement.'], why: b('**Prendre** takes avoir: j’ai pris.', '**Prendre** se conjugue avec avoir : j’ai pris.') },
        { them: 'Qu’est-ce que tu as fait toute la journée ?' },
        { say: ['J’ai marché sur la plage.', 'Je suis marché sur la plage.', 'Je suis marchée sur la plage.'], why: b('**Marcher** takes avoir: j’ai marché.', '**Marcher** prend avoir : j’ai marché.') },
        { them: 'Toute seule ?' },
        { say: ['Non, deux étudiantes sont venues me parler.', 'Non, deux étudiantes ont venu me parler.', 'Non, deux étudiantes sont venus me parler.'], why: b('**Venir** takes être. Deux étudiantes: venu**es**.', '**Venir** prend être. Deux étudiantes : venu**es**.') },
        { them: 'Mais pourquoi tu n’as rien dit, à Chantal et à moi ?' },
        { say: ['Parce que vous n’êtes jamais venus avec moi !', 'Parce que vous n’êtes jamais venu avec moi !', 'Parce que vous n’avez jamais venu avec moi !'], why: b('Vous stands for Denis and Chantal, two people: venu**s**.', 'Vous, ce sont Denis et Chantal, deux personnes : venu**s**.') },
      ],
      learn: b('With **vous**, think of who is there. Madame, vous êtes **venue** ? Mes amis, vous êtes **venus** ?', 'Avec **vous**, pensez aux personnes. Madame, vous êtes **venue** ? Mes amis, vous êtes **venus** ?'),
    },
    {
      kind: 'rewrite', prompt: b('Change the subject. Change the verb and the participle if needed.', 'Changez le sujet. Changez le verbe et le participe si nécessaire.'),
      rounds: [
        { from: 'Mon frère est né à Nantes.', start: 'Ma sœur', answers: ['est née à Nantes'], why: b('Ma sœur is feminine: né**e**.', 'Ma sœur est féminin : né**e**.') },
        { from: 'Le train est arrivé en retard.', start: 'Les trains', answers: ['sont arrivés en retard'], why: b('Les trains is masculine plural: **sont** arrivé**s**.', 'Les trains est masculin pluriel : **sont** arrivé**s**.') },
        { from: 'Il a dormi dans le train.', start: 'Elles', answers: ['ont dormi dans le train'], why: b('Dormir takes avoir: **ont** dormi, no agreement with elles.', 'Dormir prend avoir : **ont** dormi, sans accord avec elles.') },
        { from: 'Dimanche, Thérèse est repartie à la plage.', start: 'Dimanche, ses deux enfants', answers: ['sont repartis à la plage', 'sont partis à la plage', 'sont repartis à la plage avec elle'], why: b('Ses deux enfants is masculine plural: **sont** reparti**s**.', 'Ses deux enfants est masculin pluriel : **sont** reparti**s**.') },
      ],
      learn: b('**Parti, partie, partis, parties** sound the same: only writing shows the agreement. With mourir, you hear it: **mort, morte**.', '**Parti, partie, partis, parties** se prononcent de la même façon : l’accord se voit, il ne s’entend pas. Exception : **mort, morte**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Hier, nous ___ marché dix kilomètres.', options: ['avons', 'sommes', 'avez', 'ont'], point: b('Être or avoir', 'Être ou avoir'), why: b('**Marcher** takes avoir: nous **avons** marché.', '**Marcher** prend avoir : nous **avons** marché.') },
      { task: 'gap', level: 'A2', fr: 'Les deux invitées sont ___ à minuit.', options: ['reparties', 'repartie', 'repartis', 'repartir'], point: b('Agreement with être', 'L’accord avec être'), why: b('Les deux invitées: feminine plural, reparti**es**.', 'Les deux invitées : féminin pluriel, reparti**es**.') },
      { task: 'situation', level: 'A2', fr: 'Vous êtes une femme. Après une soirée chez Damien, vous rentrez chez vous et vous lui écrivez :', options: ['Je suis bien rentrée.', 'Je suis bien rentré.', 'J’ai bien rentrée.', 'Je suis bien rentrer.'], point: b('Agreement with être', 'L’accord avec être'), why: b('**Rentrer** takes être, and a woman is writing: rentré**e**.', '**Rentrer** prend être, et une femme écrit : rentré**e**.') },
      { task: 'gap', level: 'A2', fr: 'Ma grand-mère est ___ l’année dernière, à 97 ans.', options: ['morte', 'mort', 'mourue', 'mourir'], point: b('Past participles to know', 'Les participes à connaître'), why: b('The participle of mourir is **mort**, feminine **morte**.', 'Le participe de mourir est **mort**, au féminin **morte**.') },
      { task: 'error', level: 'A2', fr: '[[Elle a descendu]] du bus, [[puis elle a marché]] [[jusqu’à la gare]] [[sous la neige]].', answer: 0, fix: 'Elle est descendue', point: b('Être or avoir', 'Être ou avoir'), why: b('Descendre **du** bus: no direct object, so être. Elle **est descendue**.', 'Descendre **du** bus : pas de complément d’objet direct, donc être. Elle **est descendue**.') },
    ],
  },
};

export default drill;

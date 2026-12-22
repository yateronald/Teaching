// B1 grammar, a workshop: cause and result.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'a-cause-de-grace-a',
  memo: {
    title: b('Why? And what came of it?', 'Pourquoi ? Et alors ?'),
    body: b(
      '**The cause, with a verb.** **Parce que** answers pourquoi. **Car** means the same, mostly in writing, and always comes after the result. **Comme** opens the sentence. **Puisque** gives a reason that the other person already knows.\n\n**The cause, with a noun.** **À cause de** for a bad result (or a neutral one), **grâce à** for a good one. Remember: de + le = **du**, de + les = **des**, à + le = **au**, à + les = **aux**.\n\n**The result.** **Donc**, **c’est pourquoi**. And **si** + adjective or adverb + **que** when the cause is very strong. People also say j’ai **si** froid, **si** faim **que**…',
      '**La cause, avec un verbe.** **Parce que** répond à pourquoi. **Car** a le même sens, surtout à l’écrit, et se place toujours après la conséquence. **Comme** ouvre la phrase. **Puisque** donne une raison que l’autre connaît déjà.\n\n**La cause, avec un nom.** **À cause de** pour un résultat négatif (ou neutre), **grâce à** pour un résultat positif. Attention : de + le = **du**, de + les = **des**, à + le = **au**, à + les = **aux**.\n\n**La conséquence.** **Donc**, **c’est pourquoi**. Et **si** + adjectif ou adverbe + **que** quand la cause est très forte. On dit aussi : j’ai **si** froid, **si** faim **que**…',
    ),
    table: {
      head: [b('Words', 'Mots'), b('Followed by', 'Suivis de'), b('The same idea, five ways', 'La même idée, cinq façons')],
      rows: [
        ['parce que, car', b('a verb', 'un verbe'), 'Je rentre **parce que** j’ai froid.'],
        ['comme, puisque', b('a verb', 'un verbe'), '**Comme** j’ai froid, je rentre.'],
        ['à cause de, grâce à', b('a noun, a pronoun', 'un nom, un pronom'), 'Je rentre **à cause du** froid.'],
        ['donc, c’est pourquoi', b('the result', 'la conséquence'), 'J’ai froid, **donc** je rentre.'],
        ['si… que', b('the result', 'la conséquence'), 'J’ai **si** froid **que** je rentre.'],
      ],
    },
    examples: [
      { fr: '**Puisque** tu as la clé, ouvre !', note: b('You both know who has the key.', 'Vous savez tous les deux qui a la clé.') },
      { fr: '**Grâce à** toi, j’ai ri. **À cause de** toi, j’ai raté mon bus.', note: b('One person, a good result, then a bad one.', 'Une personne, un bon résultat, puis un mauvais.') },
      { fr: 'Il était **si** pressé **qu’**il est sorti sans ses chaussures.', note: b('So much in a hurry that…', 'Il était très pressé : voilà le résultat.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Good result or bad result? Choose the link, and no irony, please.', 'Bon ou mauvais résultat ? Choisissez le lien, sans ironie.'),
      buckets: ['grâce à', 'à cause de'],
      items: [
        { text: 'J’ai trouvé la rue … ton plan.', bucket: 0 }, { text: 'La route est fermée … la tempête.', bucket: 1 },
        { text: 'Elle est guérie … ce traitement.', bucket: 0 }, { text: 'Nous avons perdu … cette erreur.', bucket: 1 },
        { text: 'On a gagné … notre gardienne.', bucket: 0 }, { text: 'J’ai mal dormi … la chaleur.', bucket: 1 },
        { text: 'J’ai fini à temps … ton aide.', bucket: 0 }, { text: 'Tu es trempé … ce vieux parapluie.', bucket: 1 },
      ],
      explain: b('You found it, you won, you finished: **grâce à**. Closed, lost, soaked: **à cause de**.', 'On trouve, on gagne, on finit : **grâce à**. C’est fermé, perdu, trempé : **à cause de**.'),
      learn: b('Say **grâce à** for bad news and it becomes ironic: **Grâce à toi**, on a raté le train ! Your tone does the rest.', 'Avec une mauvaise nouvelle, **grâce à** devient ironique : **Grâce à toi**, on a raté le train ! Le ton fait le reste.'),
    },
    {
      kind: 'table', prompt: b('Complete the cause. Mind the little words: du, des, au, aux.', 'Complétez la cause. Attention aux petits mots : du, des, au, aux.'),
      cols: [b('The cause', 'La cause'), b('Beginning', 'Début'), b('Write the end', 'Écrivez la suite')],
      rows: [
        ['le bruit', 'à cause…', { a: ['du bruit', 'du', 'à cause du bruit'] }],
        ['les travaux', 'à cause…', { a: ['des travaux', 'des', 'à cause des travaux'] }],
        ['l’orage', 'à cause…', { a: ['de l’orage', 'de l’', 'à cause de l’orage'] }],
        ['le GPS', 'grâce…', { a: ['au GPS', 'au', 'grâce au GPS'] }],
        ['les voisins', 'grâce…', { a: ['aux voisins', 'aux', 'grâce aux voisins'] }],
        ['l’échelle', 'grâce…', { a: ['à l’échelle', 'à l’', 'grâce à l’échelle'] }],
      ],
      why: b('**De** and **à** join with le and les: du, des, au, aux. They never join with la or l’.', '**De** et **à** se contractent avec le et les : du, des, au, aux. Jamais avec la ou l’.'),
      learn: b('With a person, use the strong pronoun: grâce à **lui**, à cause d’**elle**, grâce à **eux**. Never « grâce à il ».', 'Avec une personne, prenez le pronom tonique : grâce à **lui**, à cause d’**elle**, grâce à **eux**. Jamais « grâce à il ».'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Is there a verb after the gap? Choose fast.', 'Y a-t-il un verbe après le trou ? Choisissez vite.'), choices: ['parce que', 'à cause de'],
      items: [
        { fr: 'Le vol est annulé ___ la tempête approche.', a: 0, why: b('La tempête **approche**: a verb, so parce que.', 'La tempête **approche** : un verbe, donc parce que.') },
        { fr: 'Le vol est annulé ___ la tempête.', a: 1, why: b('Only a noun, la tempête: à cause de.', 'Un nom seul, la tempête : à cause de.') },
        { fr: 'Je n’ai pas dormi ___ mes voisins.', a: 1, why: b('Only a noun, mes voisins: à cause de.', 'Un nom seul, mes voisins : à cause de.') },
        { fr: 'Je n’ai pas dormi ___ mes voisins dansaient.', a: 0, why: b('Mes voisins **dansaient**: a verb.', 'Mes voisins **dansaient** : un verbe.') },
        { fr: 'Elle a froid ___ la fenêtre est ouverte.', a: 0 },
        { fr: 'On entend tout ___ ces murs trop fins.', a: 1, why: b('No verb after the gap: only ces murs trop fins.', 'Pas de verbe après le trou : seulement ces murs trop fins.') },
        { fr: 'Nous partons ___ nous sommes fatigués.', a: 0 },
        { fr: 'J’ai échoué ___ la dernière question.', a: 1 },
        { fr: 'Tu es en retard ___ ton réveil n’a pas sonné ?', a: 0, why: b('Ton réveil n’**a** pas **sonné**: a verb.', 'Ton réveil n’**a** pas **sonné** : un verbe.') },
        { fr: 'Tu es en retard ___ ton réveil ?', a: 1 },
      ],
      learn: b('English has because and because of: French too. **Parce que** la pluie **tombe**, **à cause de** la pluie.', 'Le même mot peut suivre les deux : tout dépend du verbe. **Parce que** la pluie **tombe**, **à cause de** la pluie.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('In an office in Strasbourg, everybody wants to know what happened on Tuesday. Hugues explains. Complete his email.', 'Dans une entreprise de Strasbourg, tout le monde veut savoir ce qui s’est passé mardi. Hugues s’explique. Complétez son mail.'),
      text: 'Objet : toute la vérité sur l’alarme de mardi\n\nBonjour à tous,\n\n___ c’était l’anniversaire de Roxane, j’avais apporté un gâteau et quarante bougies. La fumée était ___ épaisse que l’alarme s’est déclenchée.\n\nVous avez attendu une heure sous la pluie ___ mes bougies, et j’en suis désolé. Le directeur était dehors, lui aussi : il a ___ raté un appel important.\n\nMais il y a une bonne nouvelle. ___ cette évacuation, nous avons évité un vrai incendie : en faisant le tour du bâtiment, les pompiers ont découvert un câble brûlant au troisième étage !\n\n___ le directeur m’a pardonné. Il m’a même serré la main.\n\nEt ___ vous insistez tous, je referai un gâteau l’an prochain. Avec une seule bougie.\n\nHugues',
      gaps: [
        { a: 'Comme', o: ['Comme', 'Car', 'Donc'], why: b('The cause opens the sentence: **comme**. Car comes after the result.', 'La cause ouvre la phrase : **comme**. Car se place après la conséquence.') },
        { a: 'si', o: ['si', 'très', 'trop'], why: b('After the adjective, **que** brings a result: **si** épaisse **que**.', 'Après l’adjectif, **que** amène une conséquence : **si** épaisse **que**.') },
        { a: 'à cause de', o: ['à cause de', 'parce que', 'grâce à'], why: b('A noun (mes bougies) and a bad result (an hour in the rain): **à cause de**.', 'Un nom (mes bougies) et un mauvais résultat (une heure sous la pluie) : **à cause de**.') },
        { a: 'donc', o: ['donc', 'car', 'puisque'], why: b('He was outside: here is the result. **Donc** often stands after the first part of the verb.', 'Il était dehors : voici la conséquence. **Donc** se place souvent après l’auxiliaire.') },
        { a: 'Grâce à', o: ['Grâce à', 'À cause de', 'Parce que'], why: b('A fire was avoided: a good result, and a noun after the gap, **grâce à**.', 'Un incendie évité : c’est un bon résultat, et un nom suit le trou, **grâce à**.') },
        { a: 'C’est pourquoi', o: ['C’est pourquoi', 'Parce que', 'À cause de'], why: b('The good news is the cause, the pardon is the result: **c’est pourquoi**.', 'La bonne nouvelle est la cause, le pardon est la conséquence : **c’est pourquoi**.') },
        { a: 'puisque', o: ['puisque', 'donc', 'car'], why: b('The readers know this reason: they are the ones who insist. **Puisque** can come before the main verb, car cannot.', 'Les lecteurs connaissent cette raison : ce sont eux qui insistent. **Puisque** peut précéder le verbe principal, car ne le peut pas.') },
      ],
      learn: b('Want to begin with the cause? Use **comme**, not car: **Comme** il pleut, je reste. Je reste, **car** il pleut.', 'Vous voulez commencer par la cause ? Prenez **comme**, pas car : **Comme** il pleut, je reste. Je reste, **car** il pleut.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Put the two halves back together.', 'Réunissez les deux moitiés.'),
      pairs: [
        ['Il pleuvait si fort', 'que le match s’est arrêté.'],
        ['Puisque tu as la voiture,', 'c’est toi qui conduis.'],
        ['Comme le lit était trop petit,', 'il a dormi par terre.'],
        ['Elle parle trois langues,', 'c’est pourquoi on l’a recrutée.'],
        ['Le musée est fermé,', 'car on refait le toit.'],
        ['Grâce à son bonnet rouge,', 'on l’a retrouvé dans la foule.'],
      ],
      learn: b('Two phrases in opposite directions: cause, **c’est pourquoi** + result. Result, **c’est parce que** + cause. Je tremble : **c’est parce que** j’ai froid.', 'Deux sens opposés : la cause, puis **c’est pourquoi** ; le résultat, puis **c’est parce que**. Je tremble : **c’est parce que** j’ai froid.'),
    },
    {
      kind: 'order', prompt: b('Build the sentence. One word is not needed.', 'Construisez la phrase. Un mot est en trop.'),
      words: ['Le film', 'était', 'si', 'long', 'que', 'la moitié de la salle', 's’est endormie'], extra: ['très'], tr: 'The film was so long that half the audience fell asleep.',
      explain: b('**Si** + adjective + **que** + result. Très cannot bring a result with que.', '**Si** + adjectif + **que** + conséquence. Très ne peut pas amener une conséquence avec que.'),
      learn: b('Before a noun, si becomes **tellement de**: Il y avait **tellement de** monde **que** je suis reparti.', 'Devant un nom, on remplace si par **tellement de** : Il y avait **tellement de** monde **que** je suis reparti.'),
    },
    {
      kind: 'rewrite', prompt: b('Say the same thing with the beginning you are given.', 'Dites la même chose avec le début proposé.'),
      rounds: [
        { from: 'La rue est fermée parce qu’il y a **un marathon**.', start: 'La rue est fermée à cause', answers: ['d’un marathon', 'du marathon'], why: b('À cause **de** + a noun: **d’un** marathon. If everyone knows about it, **du** marathon (de + le) is right too.', 'À cause **de** + un nom : **d’un** marathon. Si tout le monde le connaît, **du** marathon (de + le) convient aussi.') },
        { from: 'Je suis arrivé à l’heure parce que tu m’as **aidé**.', start: 'Je suis arrivé à l’heure grâce', answers: ['à ton aide', 'à toi'], why: b('A good result: **grâce à** + a noun (ton aide) or a pronoun (toi).', 'Un bon résultat : **grâce à** + un nom (ton aide) ou un pronom (toi).') },
        { from: 'Je n’avais plus de batterie, **donc** je n’ai pas appelé.', start: 'Comme', answers: ['je n’avais plus de batterie, je n’ai pas appelé'], why: b('**Comme** already shows the link: donc disappears.', '**Comme** montre déjà le lien : donc disparaît.') },
        { from: 'Le café est **très** chaud : on ne peut pas le boire.', start: 'Le café est si', answers: ['chaud qu’on ne peut pas le boire', 'chaud que l’on ne peut pas le boire'], why: b('**Si** chaud **que** + the result.', '**Si** chaud **que** + la conséquence.') },
      ],
      learn: b('One link is enough. **Comme** il pleut, je reste. Or: Il pleut, **donc** je reste. Never comme and donc together.', 'Un seul lien suffit. **Comme** il pleut, je reste. Ou bien : Il pleut, **donc** je reste. Jamais comme et donc ensemble.'),
    },
    {
      kind: 'talk', who: 'Habib', prompt: b('In Beirut, you reach your friend Habib’s house two hours late. Explain yourself.', 'À Beyrouth, vous arrivez chez votre ami Habib avec deux heures de retard. Expliquez-vous.'),
      scene: b('Dinner is on the table. You are holding a big parcel.', 'Le dîner est sur la table. Vous avez un gros paquet dans les bras.'),
      turns: [
        { them: 'Enfin ! On t’attendait à vingt heures !' },
        { say: ['Pardon ! Je suis en retard à cause des embouteillages.', 'Pardon ! Je suis en retard parce que des embouteillages.', 'Pardon ! Je suis en retard grâce aux embouteillages.'], why: b('A noun and a bad result: **à cause des** embouteillages.', 'Un nom et un mauvais résultat : **à cause des** embouteillages.') },
        { them: 'Et tu ne pouvais pas appeler ?' },
        { say: ['Comme mon téléphone était déchargé, je n’ai pas pu.', 'Car mon téléphone était déchargé, je n’ai pas pu.', 'Donc mon téléphone était déchargé, je n’ai pas pu.'], why: b('The cause opens the sentence: **comme**.', 'La cause ouvre la phrase : **comme**.') },
        { them: 'Et comment as-tu trouvé la maison, dans le noir ?' },
        { say: ['Grâce à un chauffeur de taxi qui te connaît !', 'À cause d’un chauffeur de taxi qui te connaît !', 'Parce qu’un chauffeur de taxi qui te connaît !'], why: b('He helped you: **grâce à** + noun.', 'Il vous a aidé : **grâce à** + nom.') },
        { them: 'Le repas est froid, maintenant…' },
        { say: ['Ce n’est rien : j’ai si faim que je le mangerai froid !', 'Ce n’est rien : j’ai très faim que je le mangerai froid !', 'Ce n’est rien : j’ai trop faim que je le mangerai froid !'], why: b('**Si**… **que** gives the result. After très or trop, you cannot go on with **que**.', '**Si**… **que** donne la conséquence. Après très ou trop, on ne peut pas continuer avec **que**.') },
        { them: 'Et ce gros paquet, il est pour qui ?' },
        { say: ['Pour toi, puisque c’est ton anniversaire !', 'Pour toi, à cause de c’est ton anniversaire !', 'Pour toi, c’est pourquoi c’est ton anniversaire !'], why: b('A reason you both know: **puisque**, followed by a verb.', 'Une raison que vous connaissez tous les deux : **puisque**, suivi d’un verbe.') },
      ],
      learn: b('**Puisque** leaves no room for discussion: the reason is known. **Puisque tu es là**, aide-moi !', '**Puisque** ne laisse pas de place à la discussion : la raison est connue. **Puisque tu es là**, aide-moi !'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B1', fr: '___ tu connais bien la ville, c’est toi qui nous guides !', options: ['Puisque', 'Car', 'Donc', 'À cause de'], point: b('Puisque', 'Puisque'), why: b('A reason that everyone knows, at the start of the sentence: **puisque**.', 'Une raison connue de tous, en tête de phrase : **puisque**.') },
      { task: 'gap', level: 'B1', fr: 'Les enfants étaient ___ fatigués qu’ils se sont endormis dans le taxi.', options: ['si', 'très', 'trop', 'assez'], point: b('Si… que', 'Si… que'), why: b('**Si** fatigués **que**: the result follows.', '**Si** fatigués **que** : la conséquence suit.') },
      { task: 'same', level: 'B1', fr: 'J’ai réussi mon examen **grâce à toi**.', options: ['avec ton aide', 'à cause de toi', 'malgré toi', 'sans toi'], point: b('Grâce à, à cause de', 'Grâce à, à cause de'), why: b('**Grâce à toi**: you helped me. Malgré toi would mean that you were against it.', '**Grâce à toi** : tu m’as aidé. Malgré toi voudrait dire que tu étais contre.') },
      { task: 'error', level: 'B1', fr: '[[Nous sommes arrivés]] [[en retard]] [[à cause que]] [[le train était bloqué]].', answer: 2, fix: 'parce que', point: b('Parce que, à cause de', 'Parce que, à cause de'), why: b('A verb follows (était): **parce que**. « À cause que » is old or very familiar: do not write it.', 'Un verbe suit (était) : **parce que**. « À cause que » est vieilli ou très familier : ne l’écrivez pas.') },
      { task: 'same', level: 'B1', fr: 'Il pleuvait, **c’est pourquoi** nous avons pris un taxi.', options: ['donc', 'car', 'parce que', 'puisque'], point: b('The result', 'La conséquence'), why: b('The taxi is the result of the rain: **donc**. The other three introduce a cause.', 'Le taxi est la conséquence de la pluie : **donc**. Les trois autres introduisent une cause.') },
      { task: 'situation', level: 'B1', fr: 'Une voisine vous a donné un bon conseil, et vous avez trouvé un emploi. Vous la remerciez :', options: ['C’est grâce à vous que j’ai eu ce poste.', 'C’est à cause de vous que j’ai eu ce poste.', 'C’est parce que vous que j’ai eu ce poste.', 'C’est pourquoi vous que j’ai eu ce poste.'], point: b('Thanking someone', 'Remercier quelqu’un'), why: b('A good result and a pronoun: **grâce à vous**. « À cause de vous » would be a reproach.', 'Un bon résultat et un pronom : **grâce à vous**. « À cause de vous » serait un reproche.') },
    ],
  },
};

export default drill;

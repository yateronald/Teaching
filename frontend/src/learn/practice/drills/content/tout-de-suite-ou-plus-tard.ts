// A1 grammar, a workshop: futur proche (je vais partir) and passé récent (je viens de partir).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'tout-de-suite-ou-plus-tard',
  memo: {
    title: b('It is just over, or it is coming', 'C’est fini, ou c’est pour bientôt'),
    body: b(
      '**It is coming**: aller in the present + infinitive. Je **vais manger**.\n\n**It is just over**: venir de in the present + infinitive. Je **viens de manger**. Before a vowel, de becomes d’: il vient **d’**arriver.\n\nThe second verb does not change: it stays in the infinitive.\n\n**To say no**, put ne and pas around aller: je **ne** vais **pas** manger.',
      '**C’est pour bientôt** : aller au présent + infinitif. Je **vais manger**.\n\n**C’est fini depuis peu** : venir de au présent + infinitif. Je **viens de manger**. Devant une voyelle, de devient d’ : il vient **d’**arriver.\n\nLe deuxième verbe ne change pas : il reste à l’infinitif.\n\n**Pour dire non**, mettez ne et pas autour de aller : je **ne** vais **pas** manger.',
    ),
    table: {
      head: ['', b('It is coming', 'C’est pour bientôt'), b('It is just over', 'C’est fini depuis peu')],
      rows: [
        ['je', 'vais partir', 'viens de partir'],
        ['tu', 'vas partir', 'viens de partir'],
        ['il, elle, on', 'va partir', 'vient de partir'],
        ['nous', 'allons partir', 'venons de partir'],
        ['vous', 'allez partir', 'venez de partir'],
        ['ils, elles', 'vont partir', 'viennent de partir'],
      ],
    },
    examples: [
      { fr: 'Le film **va commencer** : éteins ton téléphone.', note: b('The film starts in a minute.', 'Le film commence dans une minute.') },
      { fr: 'Le bus **vient de partir**. Quelle malchance !', note: b('The bus left a minute ago.', 'Le bus est parti il y a une minute.') },
      { fr: 'Je **ne vais pas sortir** ce soir.', note: b('Ne and pas stand around vais.', 'Ne et pas sont autour de vais.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Is it over, is it coming, or is it a place? Sort the sentences.', 'C’est fini, c’est pour bientôt, ou c’est un lieu ? Classez les phrases.'),
      buckets: [b('It is just over', 'C’est fini'), b('It is coming', 'C’est pour bientôt'), b('It is a place', 'C’est un lieu')],
      items: [
        { text: 'Le train vient de partir.', bucket: 0 }, { text: 'Je viens de manger.', bucket: 0 }, { text: 'Elle vient d’appeler.', bucket: 0 },
        { text: 'Il va pleuvoir.', bucket: 1 }, { text: 'On va dîner.', bucket: 1 }, { text: 'Nous allons rentrer.', bucket: 1 },
        { text: 'Je vais à Nantes.', bucket: 2 }, { text: 'Elle vient de Belgique.', bucket: 2 }, { text: 'Ils vont au marché.', bucket: 2 },
      ],
      explain: b('After aller or venir de, look at what comes next. A verb: you speak of time. A town, a country, a shop: you speak of a place.', 'Après aller ou venir de, regardez la suite. Un verbe : on parle du temps. Une ville, un pays, un magasin : on parle d’un lieu.'),
      learn: b('Same words, two meanings: **je viens de Nantes** (the town I come from), **je viens de manger** (I have just eaten).', 'Les mêmes mots, deux sens : **je viens de Nantes** (ma ville), **je viens de manger** (mon repas est fini depuis peu).'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Is it still to come (va), or just over (vient de)?', 'C’est pour bientôt (va) ou c’est fini (vient de) ?'), choices: ['va', 'vient de'],
      items: [
        { fr: 'La cuisine est propre : Diane ___ faire le ménage.', a: 1, why: b('The kitchen is clean: the housework is done.', 'La cuisine est propre : le ménage est fini.') },
        { fr: 'Demain, Tarek ___ commencer un nouveau travail.', a: 0, why: b('**Demain**: it is still to come.', '**Demain** : ce n’est pas encore fait.') },
        { fr: 'Vite, monte ! Le train ___ partir.', a: 0, why: b('You can still get on: the train is there.', 'On peut encore monter : le train est là.') },
        { fr: 'Le train n’est plus là : il ___ partir.', a: 1, why: b('You cannot see it any more: it has gone.', 'On ne le voit plus : il est parti.') },
        { fr: 'Tarek n’a plus faim : il ___ manger.', a: 1 },
        { fr: 'Prends ton parapluie : dans dix minutes, il ___ pleuvoir.', a: 0, why: b('**Dans dix minutes**: it is still to come.', '**Dans dix minutes** : c’est pour bientôt.') },
        { fr: 'Chut ! Le bébé dort. Il ___ s’endormir.', a: 1, why: b('The baby is asleep: it is done.', 'Le bébé dort déjà : c’est fait.') },
        { fr: 'La banque ferme à 17 h. Il est 16 h 58 : elle ___ fermer.', a: 0, why: b('Two more minutes: it is still open.', 'Encore deux minutes : elle est ouverte.') },
        { fr: 'La poste ferme à 18 h. Il est 18 h 01 : elle ___ fermer.', a: 1, why: b('One minute too late: it is closed.', 'Une minute trop tard : elle est fermée.') },
        { fr: 'L’année prochaine, Coumba ___ habiter à Bruxelles.', a: 0 },
      ],
      learn: b('Ask one question: is it done? Yes, a moment ago: **venir de**. Not yet: **aller**. Both verbs stay in the present.', 'Posez-vous une question : est-ce que c’est fait ? Oui, depuis peu : **venir de**. Pas encore : **aller**. Les deux verbes sont au présent.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('In Nantes, three friends prepare a surprise party for Thierry. Complete their messages.', 'À Nantes, trois amis préparent une fête surprise pour Thierry. Complétez leurs messages.'),
      text: 'Dounia : Attention ! Thierry ___ quitter le bureau. Il est déjà dans le tram.\n\nCyril : Déjà ? Alors il ___ arriver dans vingt minutes !\n\nChloé : Pas de problème. Je ___ de sortir le gâteau du four. Il est très beau.\n\nCyril : Parfait. Dounia et moi, nous ___ mettre les bougies.\n\nDounia : Oh non ! Thierry écrit : « Ce soir, je ne ___ rentrer tout de suite. Je vais aller au cinéma. »\n\nCyril : Appelle Thierry et dis : « Ton chat vient ___ sortir par la fenêtre ! »',
      gaps: [
        { a: 'vient de', o: ['vient de', 'va', 'vient'], why: b('He is already in the tram: he has just left. **Venir de** + infinitive.', 'Il est déjà dans le tram : il est parti depuis peu. **Venir de** + infinitif.') },
        { a: 'va', o: ['va', 'vient d’', 'vas'], why: b('**Dans vingt minutes**: it is still to come. Il **va** arriver.', '**Dans vingt minutes** : c’est pour bientôt. Il **va** arriver.') },
        { a: 'viens', o: ['viens', 'vais', 'vient'], why: b('The next word is **de**: venir de. With je: je **viens** de sortir.', 'Le mot suivant est **de** : venir de. Avec je : je **viens** de sortir.') },
        { a: 'allons', o: ['allons', 'vont', 'aller'], why: b('Dounia et moi = nous: nous **allons** mettre.', 'Dounia et moi = nous : nous **allons** mettre.') },
        { a: 'vais pas', o: ['vais pas', 'viens pas', 'vais'], why: b('Je **ne vais pas** rentrer: ne and pas around aller.', 'Je **ne vais pas** rentrer : ne et pas autour de aller.') },
        { a: 'de', o: ['de', 'à', 'du'], why: b('Venir **de** + infinitive: the cat has just gone out.', 'Venir **de** + infinitif : le chat est sorti depuis peu.') },
      ],
      learn: b('Aller can follow aller: **je vais aller** au cinéma. It sounds strange, but it is right.', 'On peut mettre aller après aller : **je vais aller** au cinéma. C’est étonnant, mais c’est correct.'),
    },
    {
      kind: 'talk', who: 'Thierry', prompt: b('You are Dounia. Thierry must come home now! Answer him.', 'Vous êtes Dounia. Thierry doit rentrer maintenant ! Répondez.'),
      scene: b('The friends wait in the dark, in Thierry’s flat. The cat is sleeping.', 'Les amis attendent dans le noir, chez Thierry. Le chat dort.'),
      turns: [
        { them: 'Allô, Dounia ? Je suis devant le cinéma. Qu’est-ce qu’il y a ?' },
        { say: ['Ton chat vient de sortir par la fenêtre !', 'Ton chat vient de sorti par la fenêtre !', 'Ton chat vient sortir par la fenêtre !'], why: b('**Venir de** + infinitive: il vient **de sortir**. You need de.', '**Venir de** + infinitif : il vient **de sortir**. Il faut le mot de.') },
        { them: 'Quoi ? Mon chat est sur le toit ?' },
        { say: ['Oui, et il va tomber ! Viens vite !', 'Oui, et il va tombe ! Viens vite !', 'Oui, et il va à tomber ! Viens vite !'], why: b('**Aller** + infinitive, with nothing in between: il va **tomber**.', '**Aller** + infinitif, sans mot entre les deux : il va **tomber**.') },
        { them: 'J’arrive ! Tu appelles les pompiers ?' },
        { say: ['Non, je ne vais pas appeler les pompiers.', 'Non, je ne vais appeler pas les pompiers.', 'Non, je vais n’appeler pas les pompiers.'], why: b('**Ne** and **pas** stand around vais: je **ne** vais **pas** appeler.', '**Ne** et **pas** sont autour de vais : je **ne** vais **pas** appeler.') },
        { them: 'D’accord. Je suis là dans dix minutes !' },
        { say: ['Très bien, on va t’attendre ici.', 'Très bien, on vient de t’attendre ici.', 'Très bien, on va t’attend ici.'], why: b('He comes in ten minutes: you are going to wait. Aller + infinitive.', 'Il arrive dans dix minutes : vous allez l’attendre. Aller + infinitif.') },
        { them: 'Mais… le chat dort sur le canapé ! Et vous êtes tous là ?' },
        { say: ['Surprise ! On va fêter ton anniversaire !', 'Surprise ! On vient de fêter ton anniversaire !', 'Surprise ! On va fête ton anniversaire !'], why: b('The party starts now: on **va fêter**. On vient de fêter: the party is over!', 'La fête commence : on **va fêter**. On vient de fêter : la fête est finie !') },
      ],
      learn: b('**J’arrive !** means I am on my way. People often say it before they even leave.', '**J’arrive !** veut dire : je viens tout de suite. On le dit souvent avant de partir.'),
    },
    {
      kind: 'table', prompt: b('Same person, same verb: write the missing form.', 'Même personne, même verbe : écrivez la forme qui manque.'),
      cols: [b('It is just over', 'C’est fini'), b('It is coming', 'C’est pour bientôt')],
      rows: [
        ['je viens de payer', { a: ['je vais payer', 'vais payer'] }],
        [{ a: ['tu viens de sortir', 'viens de sortir'] }, 'tu vas sortir'],
        ['elle vient d’arriver', { a: ['elle va arriver', 'va arriver'] }],
        [{ a: ['nous venons de téléphoner', 'venons de téléphoner'] }, 'nous allons téléphoner'],
        ['vous venez de boire', { a: ['vous allez boire', 'allez boire'] }],
        [{ a: ['ils viennent d’ouvrir', 'viennent d’ouvrir'] }, 'ils vont ouvrir'],
      ],
      why: b('Venir: je viens, tu viens, elle vient, nous venons, vous venez, ils viennent. Aller: je vais, tu vas, elle va, nous allons, vous allez, ils vont.', 'Venir : je viens, tu viens, elle vient, nous venons, vous venez, ils viennent. Aller : je vais, tu vas, elle va, nous allons, vous allez, ils vont.'),
      learn: b('With **nous** and **vous**, you can see the infinitive: aller, nous **all**ons; venir, vous **ven**ez. The other persons change: je **vais**, ils **viennent**.', 'Avec **nous** et **vous**, on voit l’infinitif : aller, nous **all**ons ; venir, vous **ven**ez. Les autres formes changent : je **vais**, ils **viennent**.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Your neighbour asks a lot of questions. Match each one with its answer.', 'Votre voisin pose beaucoup de questions. Associez chaque question à sa réponse.'),
      pairs: [
        ['Pourquoi tu pleures ?', 'Je viens de couper des oignons.'],
        ['Pourquoi tu as les cheveux mouillés ?', 'Je viens de prendre une douche.'],
        ['Pourquoi tu as de la farine sur le nez ?', 'Je viens de faire du pain.'],
        ['Pourquoi tu cherches ton passeport ?', 'Je vais prendre l’avion.'],
        ['Pourquoi tu dis « bonne nuit » ?', 'Je vais me coucher.'],
        ['Pourquoi tu regardes les nuages ?', 'Je crois qu’il va pleuvoir.'],
      ],
      learn: b('Two useful questions: **Qu’est-ce que tu vas faire ?** (soon) and **Qu’est-ce que tu viens de faire ?** (a moment ago).', 'Deux questions utiles : **Qu’est-ce que tu vas faire ?** (bientôt) et **Qu’est-ce que tu viens de faire ?** (il y a un moment).'),
    },
    {
      kind: 'order', prompt: b('You visit a friend, but you do not have much time. Build the sentence. One word is not needed.', 'Vous passez chez un ami, mais vous n’avez pas beaucoup de temps. Construisez la phrase. Un mot est en trop.'),
      words: ['Nous', 'n’', 'allons', 'pas', 'rester', 'longtemps'], extra: ['restons'], tr: 'We are not going to stay long.',
      explain: b('Aller, then the infinitive: nous n’allons pas **rester**.', 'Aller, puis l’infinitif : nous n’allons pas **rester**.'),
      learn: b('In conversation, **ne** often disappears: you will hear « On va pas rester longtemps ». When you write, keep it: on **ne** va **pas** rester.', 'Dans la conversation, **ne** disparaît souvent : on entend « On va pas rester longtemps ». À l’écrit, gardez-le : on **ne** va **pas** rester.'),
    },
    {
      kind: 'rewrite', prompt: b('Look at the situation. Finish with aller or venir de, and the verb given.', 'Regardez la situation. Terminez avec aller ou venir de, et le verbe donné.'),
      rounds: [
        { from: 'Il est midi. Le film commence à midi cinq. (commencer)', start: 'Le film', answers: ['va commencer', 'va commencer dans cinq minutes', 'va commencer dans 5 minutes', 'va commencer à midi cinq', 'va bientôt commencer', 'va commencer bientôt'], why: b('Five more minutes: it is coming. **Va** + infinitive.', 'Encore cinq minutes : c’est pour bientôt. **Va** + infinitif.') },
        { from: 'Il est midi. Le dernier bus est parti à 11 h 59. (partir)', start: 'Le dernier bus', answers: ['vient de partir', 'vient juste de partir', 'vient tout juste de partir'], why: b('One minute ago: it is just over. **Vient de** + infinitive.', 'Il y a une minute : c’est fini depuis peu. **Vient de** + infinitif.') },
        { from: 'Les enfants sortent de la salle de bain, les cheveux mouillés. (prendre une douche)', start: 'Ils', answers: ['viennent de prendre une douche', 'viennent juste de prendre une douche', 'viennent tout juste de prendre une douche'], why: b('Their hair is wet: it is done. Ils **viennent de** prendre.', 'Leurs cheveux sont mouillés : c’est fait. Ils **viennent de** prendre.') },
        { from: 'Nous avons très faim et le repas est prêt. (manger)', start: 'Nous', answers: ['allons manger', 'allons manger tout de suite', 'allons manger maintenant', 'allons bientôt manger'], why: b('You are still hungry: it is coming. Nous **allons** manger.', 'Vous avez encore faim : c’est pour bientôt. Nous **allons** manger.') },
      ],
      learn: b('**Je vais** + infinitive works for all your plans, even far away: l’année prochaine, **je vais changer** de travail.', '**Je vais** + infinitif convient à tous vos projets, même lointains : l’année prochaine, **je vais changer** de travail.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Ne partez pas ! Le dessert ___ dans cinq minutes.', options: ['va arriver', 'vient d’arriver', 'va arrive', 'vient arriver'], point: b('Aller + infinitive', 'Aller + infinitif'), why: b('**Dans cinq minutes**: it is coming. **Va** + infinitive: va arriver.', '**Dans cinq minutes** : c’est pour bientôt. **Va** + infinitif : va arriver.') },
      { task: 'gap', level: 'A1', fr: 'Je n’ai plus soif : je viens ___ boire un grand verre d’eau.', options: ['de', 'à', 'en', 'du'], point: b('Venir de + infinitive', 'Venir de + infinitif'), why: b('It is just over: venir **de** + infinitive.', 'C’est fini depuis peu : venir **de** + infinitif.') },
      { task: 'situation', level: 'A1', fr: 'Au bureau, une cliente cherche Diane. Diane est partie il y a une minute. Vous dites à la cliente :', options: ['Elle vient de partir, madame.', 'Elle va partir, madame.', 'Elle vient partir, madame.', 'Elle part demain, madame.'], point: b('Venir de + infinitive', 'Venir de + infinitif'), why: b('One minute ago: elle **vient de** partir. Elle va partir: she is still there.', 'Il y a une minute : elle **vient de** partir. Elle va partir : elle est encore là.') },
      { task: 'same', level: 'A1', fr: '**Nous mangeons dans un instant.**', options: ['Nous allons manger.', 'Nous venons de manger.', 'Nous mangeons souvent.', 'Nous ne mangeons plus.'], point: b('Aller + infinitive', 'Aller + infinitif'), why: b('**Dans un instant** means very soon: nous **allons manger**.', '**Dans un instant** veut dire très bientôt : nous **allons manger**.') },
      { task: 'error', level: 'A1', fr: '[[Ce soir,]] [[mes amis et moi]] [[vont dîner]] [[au restaurant]].', answer: 2, fix: 'allons dîner', point: b('The forms of aller', 'Les formes de aller'), why: b('Mes amis et moi = **nous**: nous **allons** dîner.', 'Mes amis et moi = **nous** : nous **allons** dîner.') },
    ],
  },
};

export default drill;

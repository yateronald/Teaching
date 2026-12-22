// B2 grammar, a story: the sequence of tenses in the past, and its time words.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'elle-avait-promis',
  memo: {
    title: b('Told in the past, everything moves back', 'Au passé, tout recule d’un cran'),
    body: b(
      'When the main verb is in the past (elle a dit, il savait, nous pensions), the second verb depends on one question: **before, at the same time, or after?** See the table.\n\nThe future becomes a **conditional**: « Je viendrai » → Elle a promis qu’elle **viendrait**.\n\nTime words move too: hier → **la veille**, demain → **le lendemain**, aujourd’hui → **ce jour-là**, dans une heure → **une heure plus tard**.\n\nWhat is still true today can stay in the present: Il m’a rappelé que l’eau **bout** à 100 degrés.',
      'Quand le verbe principal est au passé (elle a dit, il savait, nous pensions), le second verbe dépend d’une question : **avant, en même temps ou après ?** Regardez le tableau.\n\nLe futur devient un **conditionnel** : « Je viendrai » → Elle a promis qu’elle **viendrait**.\n\nLes mots de temps changent aussi : hier → **la veille**, demain → **le lendemain**, aujourd’hui → **ce jour-là**, dans une heure → **une heure plus tard**.\n\nCe qui reste vrai aujourd’hui peut rester au présent : Il m’a rappelé que l’eau **bout** à 100 degrés.',
    ),
    table: {
      head: [b('The second action comes…', 'La seconde action a lieu…'), b('Tense', 'Temps'), 'Elle a dit que…'],
      rows: [
        [b('before', 'avant'), b('plus-que-parfait', 'plus-que-parfait'), '… son vol **avait été** annulé.'],
        [b('at the same time', 'en même temps'), b('imparfait', 'imparfait'), '… son vol **était** en retard.'],
        [b('after', 'après'), b('conditional', 'conditionnel'), '… son vol **partirait** à midi.'],
      ],
    },
    examples: [
      { fr: 'Je savais que tu **réussirais**.', note: b('First I knew it, then you succeeded: conditional.', 'Je le savais d’abord, tu as réussi ensuite : conditionnel.') },
      { fr: 'Il croyait qu’elle **avait oublié**.', note: b('She had forgotten before: plus-que-parfait.', 'L’oubli venait avant : plus-que-parfait.') },
      { fr: 'Elle est partie le 3 mai. **La veille**, elle avait tout rangé.', note: b('The day before 3 May. Hier would mean the day before today.', 'Le jour avant le 3 mai. Hier voudrait dire le jour avant aujourd’hui.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', prompt: b('The story starts with a promise. Choose the tenses.', 'L’histoire commence par une promesse. Choisissez les temps.'),
      text: 'L’an dernier, en mars, Idriss a annoncé à sa sœur Jihane qu’il ___ son restaurant à Casablanca le samedi 14 juin.\n\nJihane ___ à Lille depuis dix ans, mais elle n’a pas hésité : elle a promis qu’elle ___ là. Elle a même ajouté qu’elle ___ le carnet de recettes de leur grand-mère Itto, un vieux cahier qu’elle ___ par hasard l’hiver précédent.\n\nIdriss était ravi. Il était sûr que les clients ___ la pastilla d’Itto. Il ne savait pas encore que, deux jours avant l’ouverture, tous les avions ___ au sol.',
      gaps: [
        { a: 'ouvrirait', o: ['ouvrirait', 'ouvrira', 'a ouvert'], why: b('The announcement is in March, the opening in June of last year: a future seen from the past, **ouvrirait**.', 'L’annonce a lieu en mars, l’ouverture en juin de l’an dernier : un futur vu du passé, **ouvrirait**.') },
        { a: 'vivait', o: ['vivait', 'a vécu', 'vivrait'], why: b('**Depuis dix ans**, and it was still going on: imparfait.', '**Depuis dix ans**, et cela durait encore : imparfait.') },
        { a: 'serait', o: ['serait', 'sera', 'soit'], why: b('A promise made in the past about what comes after: conditional.', 'Une promesse faite dans le passé sur la suite : conditionnel.') },
        { a: 'apporterait', o: ['apporterait', 'apportera', 'apporte'], why: b('« J’apporterai le carnet » becomes: elle a ajouté qu’elle l’**apporterait**.', '« J’apporterai le carnet » devient : elle a ajouté qu’elle l’**apporterait**.') },
        { a: 'avait retrouvé', o: ['avait retrouvé', 'retrouvait', 'retrouverait'], why: b('**L’hiver précédent** is before March: plus-que-parfait.', '**L’hiver précédent** vient avant le mois de mars : plus-que-parfait.') },
        { a: 'adoreraient', o: ['adoreraient', 'adoreront', 'aient adoré'], why: b('He was sure of something still to come: conditional.', 'Il était sûr d’une chose à venir : conditionnel.') },
        { a: 'resteraient', o: ['resteraient', 'resteront', 'restent'], why: b('**Il ne savait pas encore**: the rest comes later, conditional.', '**Il ne savait pas encore** : la suite vient plus tard, conditionnel.') },
      ],
      learn: b('Trick: say the future, then swap its ending. Il viendr**a** → il viendr**ait**. Same stem, and you have the future of the past.', 'Astuce : dites le futur, puis changez la terminaison. Il viendr**a** → il viendr**ait**. Même radical, et voilà le futur du passé.'),
    },
    {
      kind: 'rank', prompt: b('Everything turns around Saturday 14 June. Put these time words in order.', 'Tout tourne autour du samedi 14 juin. Mettez ces repères dans l’ordre.'),
      ends: [b('Before the opening', 'Avant l’ouverture'), b('After the opening', 'Après l’ouverture')],
      items: [
        { fr: 'le mois précédent', tr: 'the month before' },
        { fr: 'l’avant-veille', tr: 'two days before' },
        { fr: 'la veille', tr: 'the day before' },
        { fr: 'le jour même', tr: 'on the very day' },
        { fr: 'le lendemain', tr: 'the day after' },
        { fr: 'le surlendemain', tr: 'two days after' },
      ],
      why: b('**L’avant-veille** is Thursday 12, **la veille** Friday 13, **le lendemain** Sunday 15, **le surlendemain** Monday 16.', '**L’avant-veille** est le jeudi 12, **la veille** le vendredi 13, **le lendemain** le dimanche 15, **le surlendemain** le lundi 16.'),
      learn: b('Say **la veille au soir**, the evening before, but **le lendemain matin**, the next morning, without au. Christmas Eve is **la veille de Noël**.', 'On dit **la veille au soir**, mais **le lendemain matin**, sans « au ». Et le 24 décembre, c’est **la veille de Noël**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('When does the second action happen, compared with the first?', 'Quand la seconde action a-t-elle lieu, par rapport à la première ?'), choices: [b('before', 'avant'), b('at the same time', 'en même temps'), b('after', 'après')],
      items: [
        { fr: 'Elle a dit qu’elle avait fait sa valise.', a: 0, why: b('**Avait fait**, plus-que-parfait: already done.', '**Avait fait**, plus-que-parfait : c’est déjà fait.') },
        { fr: 'Elle a dit qu’elle ferait sa valise.', a: 2, why: b('**Ferait**, conditional: still to be done.', '**Ferait**, conditionnel : c’est encore à faire.') },
        { fr: 'Il a répondu qu’il cuisinait.', a: 1, why: b('**Cuisinait**, imparfait: he is doing it as he answers.', '**Cuisinait**, imparfait : il le fait au moment où il répond.') },
        { fr: 'On a appris que l’aéroport avait fermé.', a: 0, why: b('**Avait fermé**, plus-que-parfait.', '**Avait fermé**, plus-que-parfait.') },
        { fr: 'On a appris que l’aéroport rouvrirait lundi.', a: 2, why: b('**Rouvrirait**, conditional.', '**Rouvrirait**, conditionnel.') },
        { fr: 'Il a compris qu’elle avait raison.', a: 1, why: b('**Avait raison** is an imparfait: no participle here.', '**Avait raison** est un imparfait : il n’y a pas de participe.') },
        { fr: 'Il a compris qu’elle avait menti.', a: 0, why: b('**Avait menti**, plus-que-parfait: the lie comes first.', '**Avait menti**, plus-que-parfait : le mensonge vient avant.') },
        { fr: 'Elle croyait qu’il restait des places.', a: 1, why: b('**Restait**, imparfait.', '**Restait**, imparfait.') },
        { fr: 'Elle espérait qu’il resterait des places.', a: 2, why: b('**Resterait**, conditional. Spot the r just before the ending.', '**Resterait**, conditionnel. Repérez le r juste devant la terminaison.') },
        { fr: 'Nous étions certains qu’il gagnerait.', a: 2 },
      ],
      learn: b('**Elle avait peur** is an imparfait, **elle avait menti** a plus-que-parfait. Look for a past participle after avait.', '**Elle avait peur** est un imparfait, **elle avait menti** un plus-que-parfait. Cherchez s’il y a un participe passé après avait.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('A year later, Idriss tells the story. How do his time words change?', 'Un an plus tard, Idriss raconte. Comment ses mots de temps changent-ils ?'),
      pairs: [
        ['aujourd’hui', 'ce jour-là'],
        ['hier', 'la veille'],
        ['demain', 'le lendemain'],
        ['ce soir', 'ce soir-là'],
        ['la semaine prochaine', 'la semaine suivante'],
        ['il y a deux jours', 'deux jours plus tôt'],
        ['dans une heure', 'une heure plus tard'],
      ],
      learn: b('**Demain** is counted from today, **le lendemain** from the day you are telling: On se voit **demain**. On s’est revus **le lendemain**.', '**Demain** se compte à partir d’aujourd’hui, **le lendemain** à partir du jour raconté : On se voit **demain**. On s’est revus **le lendemain**.'),
    },
    {
      kind: 'rewrite', prompt: b('Thursday and Friday: Jihane sends four messages. A year later, report them.', 'Jeudi et vendredi, Jihane envoie quatre messages. Un an plus tard, rapportez-les.'),
      rounds: [
        { from: '« Mon vol **est** annulé. »', start: 'Elle a écrit que son vol', answers: ['était annulé'], why: b('Present → imparfait: son vol **était** annulé.', 'Présent → imparfait : son vol **était** annulé.') },
        { from: '« J’**ai trouvé** une voiture. »', start: 'Elle a ajouté qu’elle', answers: ['avait trouvé une voiture'], why: b('Passé composé → plus-que-parfait: elle **avait trouvé**.', 'Passé composé → plus-que-parfait : elle **avait trouvé**.') },
        { from: '« Je **serai** là **demain**. »', start: 'Elle a promis qu’elle', answers: ['serait là le lendemain', 'serait là le jour suivant', 'serait là le jour d’après'], why: b('Futur → conditional, and demain → **le lendemain**.', 'Futur → conditionnel, et demain → **le lendemain**.') },
        { from: '« Vous **pourrez** commencer sans moi. »', start: 'Elle a précisé qu’ils', answers: ['pourraient commencer sans elle'], why: b('Futur → conditional: ils **pourraient**. Sans moi becomes **sans elle**.', 'Futur → conditionnel : ils **pourraient**. Sans moi devient **sans elle**.') },
      ],
      learn: b('When you report words, check three things: the **tense**, the **time words**, and the **people** (je → elle, sans moi → sans elle).', 'Pour rapporter des paroles, vérifiez trois choses : le **temps** du verbe, les **mots de temps** et les **personnes** (je → elle, sans moi → sans elle).'),
    },
    {
      kind: 'hunt', look: 'article', prompt: b('Jérémie writes a food blog. He was there on the night. Correct his six mistakes.', 'Jérémie tient un blog de cuisine. Il était là ce soir-là. Corrigez ses six erreurs.'),
      text: 'Une ouverture qu’on n’oubliera pas\n\nLe 14 juin, à 20 heures, la salle était pleine, mais le patron semblait inquiet. Il m’a avoué que, la veille, sa sœur [[a disparu]] quelque part en Espagne. Elle lui avait écrit qu’elle [[sera]] là à midi. Depuis, plus rien : il ne savait même pas si elle [[a pris]] le bateau ce matin-là.\n\nÀ 21 heures, la porte s’est ouverte. Une femme décoiffée a crié qu’elle [[a]] faim et que le carnet [[est]] dans son sac. Idriss a lâché une pile d’assiettes.\n\nLe [[demain]], tout le quartier parlait de la femme au carnet.',
      errors: [
        { o: ['avait disparu', 'disparaîtrait', 'disparaisse'], why: b('**La veille** is before his confession: plus-que-parfait.', '**La veille** vient avant son aveu : plus-que-parfait.') },
        { o: ['serait', 'soit', 'a été'], why: b('A promise about what would come after: conditional.', 'Une promesse sur la suite : conditionnel.') },
        { o: ['avait pris', 'prenne', 'prendra'], why: b('Idriss was wondering about something that came before: plus-que-parfait.', 'Idriss s’interrogeait sur un fait antérieur : plus-que-parfait.') },
        { o: ['avait', 'ait', 'aurait'], why: b('She is hungry as she shouts: imparfait.', 'Elle a faim au moment où elle crie : imparfait.') },
        { o: ['était', 'sera', 'soit'], why: b('The notebook is there as she speaks: imparfait.', 'Le carnet est là au moment où elle parle : imparfait.') },
        { o: ['lendemain', 'veille', 'après-demain'], why: b('The day after 14 June, told later: **le lendemain**.', 'Le jour après le 14 juin, raconté plus tard : **le lendemain**.') },
      ],
      learn: b('No conditional after the si of a condition, but it is right after **savoir si**: Je ne savais pas **si elle viendrait**.', 'Pas de conditionnel après le si de condition, mais il est juste après **savoir si** : Je ne savais pas **si elle viendrait**.'),
    },
    {
      kind: 'talk', who: 'Idriss', prompt: b('Jihane has just walked in. Explain yourself: speak for her.', 'Jihane vient d’entrer. Expliquez-vous : parlez à sa place.'),
      scene: b('It is 9 p.m. There is broken china on the floor, and everybody is listening.', 'Il est 21 heures. Il y a des assiettes cassées par terre, et tout le monde écoute.'),
      turns: [
        { them: 'Jihane ! Je croyais que tu ne viendrais plus !' },
        { say: ['Je t’avais promis que je serais là.', 'Je t’avais promis que je serai là.', 'Je t’avais promis que je sois là.'], why: b('The promise is in the past, and she is here now: **serais**, without a future.', 'La promesse est passée, et elle est maintenant là : **serais**, et non un futur.') },
        { them: 'Mais comment as-tu fait, sans avion ?' },
        { say: ['J’ai appelé Violaine : elle m’a dit qu’elle avait une voiture et trois jours libres.', 'J’ai appelé Violaine : elle m’a dit qu’elle ait une voiture et trois jours libres.', 'J’ai appelé Violaine : elle m’a dit qu’elle aura une voiture et trois jours libres.'], why: b('True at the time of the call: imparfait, **avait**.', 'C’était vrai au moment de l’appel : imparfait, **avait**.') },
        { them: 'Et pourquoi es-tu si en retard ?' },
        { say: ['Au port, on nous a dit que le bateau partirait six heures plus tard.', 'Au port, on nous a dit que le bateau partira six heures plus tard.', 'Au port, on nous a dit que le bateau parte six heures plus tard.'], why: b('After on nous a dit, what comes next is in the conditional: **partirait**.', 'Après on nous a dit, la suite se met au conditionnel : **partirait**.') },
        { them: 'Et ton téléphone ? J’ai appelé vingt fois !' },
        { say: ['Tombé à l’eau ! J’espérais que tu ne t’inquiéterais pas.', 'Tombé à l’eau ! J’espérais que tu ne t’inquiéteras pas.', 'Tombé à l’eau ! J’espérais que tu ne te sois pas inquiété.'], why: b('**Espérer que** in the past + conditional: que tu ne **t’inquiéterais** pas.', '**Espérer que** au passé + conditionnel : que tu ne **t’inquiéterais** pas.') },
      ],
      learn: b('Promettre, espérer, être sûr: no subjunctive in the affirmative. J’espère que tu **viendras**, j’espérais que tu **viendrais**.', 'Promettre, espérer, être sûr : pas de subjonctif à la forme affirmative. J’espère que tu **viendras**, j’espérais que tu **viendrais**.'),
    },
    {
      kind: 'order', prompt: b('Jihane was seasick all the way. Build the sentence. One word is not needed.', 'Jihane a eu le mal de mer pendant toute la traversée. Construisez la phrase. Un mot est en trop.'),
      words: ['Jihane', 'avait', 'juré', 'qu’elle', 'ne', 'prendrait', 'plus', 'jamais', 'le bateau'], extra: ['prenne'],
      alt: [['Jihane', 'avait', 'juré', 'qu’elle', 'ne', 'prendrait', 'jamais', 'plus', 'le bateau']], tr: 'Jihane had sworn that she would never take the boat again.',
      explain: b('Jurer que, in the past, about the future: **prendrait**. No subjunctive after jurer.', 'Jurer que, au passé, à propos de l’avenir : **prendrait**. Pas de subjonctif après jurer.'),
      learn: b('**Ne… plus jamais** or **ne… jamais plus**: both orders are right, and both mean never again.', '**Ne… plus jamais** ou **ne… jamais plus** : les deux ordres sont justes et ont le même sens.'),
    },
    {
      kind: 'cloze', look: 'menu', prompt: b('A year later, this story is printed on the menu. Two words are not needed.', 'Un an plus tard, cette histoire figure sur la carte. Deux mots sont en trop.'),
      text: 'La pastilla en retard\n\nLe soir de l’ouverture, ma sœur n’était pas là. Son avion avait été annulé, et je pensais qu’elle ne ___ pas.\n\nEn réalité, elle ___ l’Espagne en voiture, puis elle avait attendu le bateau pendant six heures. Elle est entrée avec le carnet de notre grand-mère à la main.\n\nSur la dernière page, Itto avait laissé un mot : elle savait que ses petits-enfants ___ un jour un restaurant.\n\nNous avons servi sa pastilla dès le ___, un dimanche. Et nous avons tenu la promesse que nous ___ au milieu des assiettes cassées : ici, il y a toujours une table libre pour ceux qui arrivent en retard.',
      bank: ['viendra', 'veille'],
      gaps: [
        { a: 'viendrait', why: b('**Je pensais que** + what comes next: conditional.', '**Je pensais que** + la suite : conditionnel.') },
        { a: 'avait traversé', why: b('Before she came in, like avait attendu: plus-que-parfait.', 'Avant son arrivée, comme avait attendu : plus-que-parfait.') },
        { a: 'ouvriraient', why: b('Itto was thinking of the future: **elle savait que** + conditional.', 'Itto pensait à l’avenir : **elle savait que** + conditionnel.') },
        { a: 'lendemain', why: b('The opening was on a Saturday, so Sunday is **le lendemain**. Veille is feminine, and it is the day before.', 'L’ouverture avait lieu un samedi : dimanche, c’est **le lendemain**. Veille est féminin et désigne le jour d’avant.') },
        { a: 'avions faite', why: b('They made it first, they kept it later: plus-que-parfait. **Faite** agrees with la promesse.', 'Ils l’ont d’abord faite, puis tenue : plus-que-parfait. **Faite** s’accorde avec la promesse.') },
      ],
      learn: b('One step further: Elle a promis qu’elle appellerait **quand elle serait arrivée**. She arrives first, then calls: past conditional.', 'Pour aller plus loin : Elle a promis qu’elle appellerait **quand elle serait arrivée**. L’arrivée vient d’abord : conditionnel passé.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Quand je l’ai croisé, en 2019, il m’a assuré qu’il ___ bientôt à Montréal.', options: ['s’installerait', 's’installera', 's’est installé', 's’installe'], point: b('The future seen from the past', 'Le futur dans le passé'), why: b('In 2019, the move was still to come: conditional, **s’installerait**.', 'En 2019, le déménagement était à venir : conditionnel, **s’installerait**.') },
      { task: 'same', level: 'B2', fr: 'Ils se sont mariés le 6 juillet. **Le jour d’avant**, il pleuvait.', options: ['La veille', 'Hier', 'Le lendemain', 'L’avant-veille'], point: b('La veille, le lendemain', 'La veille, le lendemain'), why: b('The day before a date in the past: **la veille**. Hier is the day before today.', 'Le jour avant une date passée : **la veille**. Hier est le jour avant aujourd’hui.') },
      { task: 'gap', level: 'B2', fr: 'À son retour, la police lui a appris que des voleurs ___ son appartement.', options: ['avaient vidé', 'videraient', 'vident', 'aient vidé'], point: b('What happened before: plus-que-parfait', 'Ce qui précède : plus-que-parfait'), why: b('The theft comes before the news: plus-que-parfait, **avaient vidé**.', 'Le vol précède l’annonce : plus-que-parfait, **avaient vidé**.') },
      { task: 'error', level: 'B2', fr: '[[Nous étions sûrs]] [[qu’il fera]] [[un temps magnifique]] [[ce jour-là]].', answer: 1, fix: 'qu’il ferait', point: b('The future seen from the past', 'Le futur dans le passé'), why: b('After **nous étions sûrs**, the future becomes a conditional: qu’il **ferait**.', 'Après **nous étions sûrs**, le futur devient un conditionnel : qu’il **ferait**.') },
      { task: 'situation', level: 'B2', fr: 'Il y a un mois, votre voisin a dit : « Je t’aiderai demain. » Vous racontez la scène :', options: ['Il m’a dit qu’il m’aiderait le lendemain.', 'Il m’a dit qu’il m’aidera demain.', 'Il m’a dit qu’il m’aide le lendemain.', 'Il m’a dit qu’il m’avait aidé demain.'], point: b('Reporting words in the past', 'Rapporter des paroles au passé'), why: b('Futur → conditional, and demain → **le lendemain**.', 'Futur → conditionnel, et demain → **le lendemain**.') },
    ],
  },
};

export default drill;

// Point 12. Rapporter, supposer, comparer: the coast road, a quarter past eight, the sun goes down.
import { abreast, art, article, ban, bis, brief, cafe, chapter, danger, ex, f, f2, game, grid, info, l, lane, lanes, m, m2, must, p, park, plate, point, scene, signs } from './make';

export const C12 = chapter('rapporter',
  plate('« Si on s’arrêtait ? Le gardien a dit qu’il nous attendrait. »', 'A quarter past eight, and there it is: the sea. One hour left, to pass on what others say, to dream aloud, and to choose the best.'),
  brief({
    time: '20 h 15.', text: 'Three things one does on a coast road in the evening. One **reports** what the others said, with the tense that steps back in the mirror. One **supposes**: *si j’avais vingt ans*… And one **compares**: the biggest wave, the best chips.',
    skids: [
      { bad: 'Si j’aurais le temps…', good: f('Si j’**avais** le temps…', 'If I had the time…') },
      { bad: 'Il a demandé est-ce que je viens.', good: m('Il a demandé **si** je venais.', 'He asked if I was coming.') },
      { bad: 'Elle est plus grande comme moi.', good: f2('Elle est plus grande **que** moi.', 'She is taller than me.') },
      { bad: 'la plus belle plage dans le pays', good: m2('la plus belle plage **du** pays', 'the finest beach in the country') },
    ],
    stops: [['12-1', '*Il dit que*', 'dire'], ['12-2', '*Il a dit que*', 'passe'], ['12-3', '*Le lendemain, la veille*', 'veille'], ['12-4', '*Si j’avais*', 'si'], ['12-5', '*Plus que, autant que*', 'plus'], ['12-6', '*La plus belle du monde*', 'monde'], ['', 'Game: the mirror', 'jeu-retroviseur']],
  }),
  article('dire', '12-1', 'Il dit que',
    p('You pass on what somebody says. The quotation marks go, the pronouns turn round, and each kind of sentence has its own little word.'),
    grid(['She says:', 'You report:'], '1fr 1.15fr', [['« **Je** suis prête. »', 'Elle dit **qu’elle** est prête.'], ['« **Tu** viens ? »', 'Elle demande **si je** viens.'], ['« **Qu’est-ce que** tu veux ? »', 'Elle demande **ce que** je veux.'], ['« **Où** vas-tu ? »', 'Elle demande **où** je vais.'], ['« **Attends** ! »', 'Elle me dit **d’attendre**.']]),
    signs(
      danger('English may drop “that”. French never drops *que*.', undefined, m('Je crois **qu’**il dort.', 'I think he is asleep.')),
      must('A reported question is no longer a question: the subject comes first, and there is no *est-ce que*.'),
      must('*Si* and *il* melt: *s’il vient, s’ils viennent*. Never with *elle*.'),
    )),
  ex('dire', {
    kind: 'match', title: 'Au téléphone', how: 'Solange repeats what the voice on the phone says. Match them.', start: 'Begin with the one that is ready.', wide: true,
    pairs: [
      { left: '« Je suis prêt. »', right: 'Il dit qu’il est prêt.', why: 'A plain sentence: *que*. And *je* becomes *il*.' },
      { left: '« Tu es prête ? »', right: 'Il demande si je suis prête.', why: 'A yes-or-no question: *si*. And *tu* becomes *je*.' },
      { left: '« Qu’est-ce que tu fais ? »', right: 'Il demande ce que je fais.', why: '*Qu’est-ce que* → *ce que*.' },
      { left: '« Qu’est-ce qui se passe ? »', right: 'Il demande ce qui se passe.', why: '*Qu’est-ce qui* → *ce qui*.' },
      { left: '« Dépêche-toi ! »', right: 'Il me dit de me dépêcher.', why: 'An order: *de* and the infinitive.' },
      { left: '« Quand arrives-tu ? »', right: 'Il demande quand j’arrive.', why: '*Quand* stays, and the subject goes back in front of the verb.' },
    ],
  }),
  article('passe', '12-2', 'Il a dit que',
    p('When *dire* is in the past, everything is seen in the mirror: each tense takes **one step back**.'),
    grid(['She said:', 'Elle a dit que…'], '1fr 1.2fr', [['« Je **suis** fatiguée. »', 'elle **était** fatiguée.'], ['« J’**ai oublié**. »', 'elle **avait oublié**.'], ['« Je **viendrai**. »', 'elle **viendrait**.'], ['« Il **faisait** nuit. »', 'il **faisait** nuit.']]),
    signs(
      must('Present → *imparfait*. *Passé composé* → *plus-que-parfait*. Future → conditional. The *imparfait* is already far enough.'),
      bis('Is it still true? The tense may stay. *Il a dit qu’il **est** suédois* is heard every day.'),
      must('Orders do not care about tenses.', undefined, f2('Je lui ai dit **de ralentir**.', 'I told him to slow down.')),
    )),
  ex('passe', {
    kind: 'type', title: 'Un pas en arrière', how: 'What they said is in brackets. Report it, and mind the tense.',
    items: [
      { q: 'Il a dit qu’il ___ faim.', verb: '« J’ai faim. »', answers: ['avait'], why: 'Present → *imparfait*: *il **avait***.' },
      { q: 'Elle a promis qu’elle ___.', verb: '« Je reviendrai. »', answers: ['reviendrait'], why: 'Future → conditional: *elle **reviendrait***.' },
      { q: 'Il a dit qu’il ___ sa clé.', verb: '« J’ai perdu ma clé. »', answers: ['avait perdu'], why: '*Passé composé* → *plus-que-parfait*: *il **avait perdu***.' },
      { q: 'Elle m’a écrit qu’il ___.', verb: '« Il pleut. »', answers: ['pleuvait'], why: 'Present → *imparfait*: *il **pleuvait***.' },
      { q: 'Ils ont dit qu’ils ___ tard.', verb: '« Nous arriverons tard. »', answers: ['arriveraient'], why: 'Future → conditional: *ils **arriveraient***.' },
      { q: 'J’ai dit que nous ___ perdus.', verb: '« Nous sommes perdus. »', answers: ['étions'], why: 'Present → *imparfait*: *nous **étions***.' },
    ],
  }),
  article('veille', '12-3', 'Le lendemain, la veille',
    p('The day steps back as well. In a story, “tomorrow” is no longer tomorrow for the one who listens.'),
    park({ cols: 2, bays: [
      { head: 'what was said', items: [['aujourd’hui', 'today'], ['demain', 'tomorrow'], ['hier', 'yesterday'], ['ce soir', 'tonight'], ['la semaine prochaine', 'next week'], ['dans deux jours', 'in two days']] },
      { head: 'what one reports', items: [['ce jour-là', 'that day'], ['le lendemain', 'the next day'], ['la veille', 'the day before'], ['ce soir-là', 'that evening'], ['la semaine suivante', 'the following week'], ['deux jours plus tard', 'two days later']] },
    ] }),
    signs(
      must('Is it the same day still? Then nothing changes.', undefined, m('Il a dit ce matin qu’il viendrait **ce soir**.', 'He said this morning that he would come tonight.')),
      info('*Ici* often becomes *là*, and *il y a deux jours* becomes *deux jours plus tôt*.'),
    )),
  ex('veille', {
    kind: 'fill', title: 'La plus belle histoire de Farid', how: 'It began over a counter, long ago. Choose a gap, then a word.',
    items: [{
      text: ['C’était un lundi. Une jeune femme est entrée. Elle m’a dit qu’elle [cherchait] une tarte pour le [lendemain]. Je lui ai répondu que j’en [avais vendu] trois la [veille], et que je n’en avais plus.', 'Elle m’a demandé [si] je pouvais en faire une. Je lui ai promis qu’elle [serait] prête à huit heures. Elle est revenue la semaine [suivante]. Six ans plus tard, elle a dit oui.'],
      en: ['She said: « Je cherche… » → *imparfait*.', 'She said: « pour demain » → *le lendemain*.', 'He answered: « J’en ai vendu trois » → *plus-que-parfait*.', 'He answered: « hier » → *la veille*.', 'She asked: « Pouvez-vous… ? » → *si*.', 'He promised: « Elle sera prête » → conditional.', '*La semaine prochaine* → *la semaine suivante*: “She came back the following week”.'],
      extra: ['demain', 'sera'],
    }],
  }),
  scene('mer', {
    art: 'mer', fr: 'Si on s’arrêtait ?', en: 'After the last bend, there is nothing in front of them any more. Only water.',
    lines: [
      l('ines', 'La mer ! La mer ! Si on s’arrêtait ?', 'The sea! The sea! What if we stopped?', 'smile'),
      l('solange', 'Si on s’arrête, on arrivera en retard.', 'If we stop, we will be late.', 'calm'),
      l('nils', 'Le gardien a dit qu’il nous attendrait.', 'The keeper said he would wait for us.', 'talk'),
      l('solange', 'Il a surtout dit qu’il fermait à dix heures.', 'What he mostly said is that he closed at ten.', 'stern'),
      l('farid', 'Si j’avais vingt ans, je me baignerais.', 'If I were twenty, I would go for a swim.', 'smile'),
      l('nils', 'C’est le plus beau coucher de soleil de ma vie.', 'It is the most beautiful sunset of my life.', 'proud'),
      l('solange', 'Cinq minutes. Et c’est moi qui compte.', 'Five minutes. And I am the one counting.', 'smile'),
    ],
  }),
  ex('mer', {
    kind: 'order', title: 'Des si', how: 'Put the pieces in order, the capital first.',
    items: [
      { words: ['Si tu', 'veux,', 'on', 's’arrête.'], en: 'If you want, we can stop.', why: '*Si* + present, then the present: everything is possible.' },
      { words: ['Si j’étais', 'riche,', 'je', 'voyagerais.'], en: 'If I were rich, I would travel.', why: '*Si* + *imparfait*, then the conditional.' },
      { words: ['Et', 'si', 'on', 'dansait ?'], en: 'What if we danced?', why: '*Si* + *imparfait*, alone: an invitation.' },
      { words: ['S’il', 'pleut,', 'nous', 'rentrerons.'], en: 'If it rains, we will go in.', why: '*Si* + present, then the future.' },
    ],
  }),
  article('si', '12-4', 'Si j’avais',
    p('Three pairs to know by heart. The *si* never goes with *-rais* or *-ra*: these are for the **other half** of the sentence. After a present, a present will do too: *si tu veux, on s’arrête*.'),
    lanes(
      lane('Si | **j’ai** | le temps, je | **viendrai.**', f('Si j’ai le temps, je viendrai.', 'If I have time, I will come.')),
      lane('Si | **j’avais** | le temps, je | **viendrais.**', f('Si j’avais le temps, je viendrais.', 'If I had time, I would come.')),
      lane('Si | **j’avais eu** | le temps, je | **serais venue.**', f('Si j’avais eu le temps, je serais venue.', 'If I had had time, I would have come.')),
    ),
    signs(
      ban('-rais', '~Si j’aurais~, ~si je serais~: children say it, and are corrected for years.'),
      info('When *si* means “whether”, it is another word: the future comes back.', undefined, m('Je ne sais pas **s’il viendra**.', 'I do not know if he will come.')),
    )),
  ex('si', {
    kind: 'pick', title: 'Avec des si', how: 'Look at the other half of the sentence.', same: true,
    cards: [
      { front: 'Si j’___ le temps, je dormirais.', options: ['aurais', 'avais', 'aurai'], ok: 1, why: '*Dormirais*: so *si* + *imparfait*.' },
      { front: 'S’il fait beau demain, nous ___.', options: ['sortirons', 'sortirions', 'sortions'], ok: 0, why: '*S’il fait*, present: the other half in the future.' },
      { front: 'Que ferais-tu si tu ___ à ma place ?', options: ['serais', 'seras', 'étais'], ok: 2, why: '*Que ferais-tu*: so *si* + *imparfait*.' },
      { front: 'Si tu étais venu, tu l’___.', options: ['avais vue', 'aurais vue', 'auras vue'], ok: 1, why: '*Si* + *plus-que-parfait*, then the past conditional.' },
      { front: 'Je me demande s’il ___ demain.', options: ['viendra', 'venait', 'vienne'], ok: 0, why: 'This *si* means “whether”: the future is welcome.' },
      { front: 'Si vous ___ faim, il y a des sandwichs.', options: ['aurez', 'auriez', 'avez'], ok: 2, why: 'Something possible, now: *si* + present.' },
    ],
  }),
  article('plus', '12-5', 'Plus que, autant que',
    p('First ask: **what** are you comparing? A quality, a quantity, or an action?'),
    grid(['', '+', '−', '='], '1.15fr 1fr 1.1fr 1.15fr', [['a quality', '*plus* grand', '*moins* grand', '*aussi* grand'], ['a quantity', '*plus de* pain', '*moins de* pain', '*autant de* pain'], ['an action', 'dort *plus*', 'dort *moins*', 'dort *autant*']]),
    signs(
      must('Then always *que*, never *comme*: *plus grand **que** moi*.', undefined, f2('Il dort **autant que** moi.', 'He sleeps as much as I do.')),
      info('*Comme* makes a picture, without *plus* or *aussi*: *têtu **comme** une mule*.'),
      must('With a number, *plus **de***: *plus **de** vingt voitures*.'),
      must('At the end of a sentence, *plus* meaning “more” is said with its *s*.', undefined, m('J’en veux plus.', 'I want more.', 'J’en veux plusse.')),
    )),
  ex('plus', {
    kind: 'choose', title: 'Égaux ou pas', how: 'Which sentence says it in French?',
    items: [
      { q: 'She is as tall as her brother.', fr: true, options: [{ text: 'Elle est aussi grande comme son frère.', why: '*Aussi* calls *que*, never *comme*.' }, { text: 'Elle est aussi grande que son frère.', ok: true, why: 'A quality: *aussi… que*.' }] },
      { q: 'I have as many books as you.', fr: true, options: [{ text: 'J’ai autant de livres que toi.', ok: true, why: 'A quantity: *autant de… que*.' }, { text: 'J’ai aussi de livres que toi.', why: '*Aussi* is for qualities. A quantity wants *autant de*.' }] },
      { q: 'There are fewer cars than yesterday.', fr: true, options: [{ text: 'Il y a moins voitures qu’hier.', why: 'A quantity: *moins **de***.' }, { text: 'Il y a moins de voitures qu’hier.', ok: true, why: 'A quantity: *moins de… que*.' }] },
      { q: 'He works more than me.', fr: true, options: [{ text: 'Il travaille plus que moi.', ok: true, why: 'An action: *plus que*. And after *que*, *moi*.' }, { text: 'Il travaille plus que je.', why: 'After *que*, the strong pronoun: *moi*.' }] },
      { q: 'It lasted more than two hours.', fr: true, options: [{ text: 'Ça a duré plus que deux heures.', why: 'With a number: *plus **de***.' }, { text: 'Ça a duré plus de deux heures.', ok: true, why: 'With a number: *plus de*.' }] },
    ],
  }),
  article('monde', '12-6', 'La plus belle du monde',
    art('chateaux'),
    abreast(m('grand', 'big'), m('plus grand', 'bigger'), m('**le** plus grand', 'the biggest')),
    lanes(
      lane('**la plus belle** | plage | **du** | monde', f2('la plus belle plage du monde', 'the finest beach in the world')),
      lane('la plage | **la plus calme** | **de** | la région', f2('la plage la plus calme de la région', 'the quietest beach in the region')),
    ),
    signs(
      must('After the noun, the article is said **twice**. And “in the world” is *du monde*, never ~dans le monde~.'),
      info('*Plus… plus…*, two things that grow together: no article.', undefined, m2('**Plus** je vieillis, **plus** je mange.', 'The older I get, the more I eat.')),
      info('*Bon* and *bien* have their own: *le meilleur, le mieux* (Article 11-2).'),
    )),
  ex('monde', {
    kind: 'cross', title: 'Le livre des records', how: 'Always the most. Cross out the wrong word.',
    items: [
      'C’est le plus vieux phare [du|dans le|After the most, the least: *de*.] pays.',
      'C’est le virage [le plus serré|plus serré|After the noun, the article comes back.] de la route.',
      'Voici l’élève [le plus|plus|After the noun, the article comes back.] patient de l’école.',
      'De nous quatre, c’est elle qui conduit [le mieux|le meilleur|How does she drive? *Bien* → *le mieux*.].',
      '[Plus|Le plus|Two things that grow together: no article.] on avance, plus il fait frais.',
      'C’est la ville la moins chère [de|dans|After the most, the least: *de*.] la côte.',
      'Voilà [la meilleure|la plus bonne|*Bonne* → *la meilleure*.] glace du port !',
    ],
  }),
  cafe({
    en: 'The last café before the sea. “I was expecting you”, says the last cousin of Mado’s. “She told me you would come.”',
    rows: [
      { say: f('Il m’a dit comme quoi c’était fermé.', 'He told me it was closed.'), full: 'Il m’a dit que c’était fermé.', reg: 'familiar', d: '*Comme quoi* reports, and keeps its distance: that is what he says.' },
      { say: f('Elle me fait : « T’es où ? »', 'She goes: “Where are you?”'), full: 'Elle m’a dit : « Où es-tu ? »', reg: 'familiar', d: '*Faire*, to quote somebody word for word.' },
      { say: m('Genre, il savait pas !', 'As if he didn’t know!'), full: 'Il prétend qu’il ne savait pas.', reg: 'very familiar' },
      { say: m2('Autant partir tout de suite.', 'We may as well leave now.'), full: 'Nous ferions mieux de partir maintenant.', reg: 'everywhere', d: '*Autant*, alone, before an infinitive: “just as well”.' },
    ],
    note: 'Reporting: **one step back**. Supposing: **si**, and never *-rais* behind it. Comparing: **que**. The most: **de**.',
  }),
  ex('mail', {
    kind: 'spot', title: 'Inès raconte tout', how: 'A long message to Léa, from the beach. Six words are wrong.', mistakes: 6, miss: 'This is right. Who is being quoted? Is there a *si*, a *plus*?',
    text: [
      'Solange a promis [on=>qu’on|French never drops *que*.] arriverait à l’heure. Nils m’a demandé [que=>si|A yes-or-no question: *si*.] j’avais peur. Moi, jamais.',
      'S’il [ferait=>faisait|Never *-rais* right after *si*.] plus chaud, on se baignerait. Farid est aussi bavard [comme=>que|*Aussi… que*.] ma grand-mère. Il dit que sa tarte (était|Right: a story in the past.) la meilleure [dans=>de|After the most: *de*.] la ville.',
      'Si j’ai mon permis, il en [ferait=>fera|*Si* and the present, then the future.] une pour mon anniversaire. Si tu (viens|Right: *si* and the present.), tu en auras aussi. Bises',
    ],
  }),
  game('retroviseur', 'Le rétroviseur', 'In the mirror, somebody speaks. On the board, you report it. Everything steps back.', 8, {
    rounds: [
      { who: 'nils', d: '« Je suis prêt. »', q: 'Il a dit qu’il ___ prêt.', opts: ['serait', 'était', 'a été'], ok: 'était', ...f2('Il a dit qu’il était prêt.', 'He said he was ready.'), why: 'Present → *imparfait*.' },
      { who: 'ines', d: '« J’ai oublié mon sac ! »', q: 'Elle a dit qu’elle ___ son sac.', opts: ['avait oublié', 'oublierait', 'oubliait'], ok: 'avait oublié', ...m('Elle a dit qu’elle avait oublié son sac.', 'She said she had forgotten her bag.'), why: '*Passé composé* → *plus-que-parfait*.' },
      { who: 'solange', d: '« Nous arriverons à l’heure. »', q: 'Elle a promis que nous ___ à l’heure.', opts: ['arrivions', 'étions arrivés', 'arriverions'], ok: 'arriverions', ...m2('Elle a promis que nous arriverions à l’heure.', 'She promised we would arrive on time.'), why: 'Future → conditional.' },
      { who: 'farid', d: '« Vous avez faim ? »', q: 'Il a demandé ___ nous avions faim.', opts: ['si', 'que', 'est-ce que'], ok: 'si', ...f('Il a demandé si nous avions faim.', 'He asked if we were hungry.'), why: 'A yes-or-no question: *si*.' },
      { who: 'ines', d: '« Qu’est-ce que tu manges ? »', q: 'Elle a demandé ___ je mangeais.', opts: ['si', 'qu’est-ce que', 'ce que'], ok: 'ce que', ...m('Elle a demandé ce que je mangeais.', 'She asked what I was eating.'), why: '*Qu’est-ce que* → *ce que*.' },
      { who: 'solange', d: '« Ralentissez ! »', q: 'Elle lui a dit ___ ralentir.', opts: ['de', 'à', 'que'], ok: 'de', ...f('Elle lui a dit de ralentir.', 'She told him to slow down.'), why: 'An order: *de* and the infinitive.' },
      { who: 'nils', d: '« Je partirai demain. »', q: 'Il a dit qu’il partirait ___.', opts: ['la veille', 'le lendemain', 'hier'], ok: 'le lendemain', ...f2('Il a dit qu’il partirait le lendemain.', 'He said he would leave the next day.'), why: '*Demain* → *le lendemain*.' },
      { who: 'farid', d: '« J’ai vu la mer hier. »', q: 'Il a dit qu’il avait vu la mer ___.', opts: ['ce jour-là', 'le lendemain', 'la veille'], ok: 'la veille', ...f2('Il a dit qu’il avait vu la mer la veille.', 'He said he had seen the sea the day before.'), why: '*Hier* → *la veille*.' },
    ],
  }),
  point,
);

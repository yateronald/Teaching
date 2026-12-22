// C1 grammar, a workshop: quoique, quoi que, quel que, quelque… que, où que, qui que.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'quoique-ou-quoi-que',
  memo: {
    title: b('One word or two?', 'En un mot ou en deux ?'),
    body: b(
      'All these words are followed by the **subjunctive**.\n\n**Quoique**, one word, can be replaced by bien que. **Quoi que**, two words, means peu importe ce que (whatever).\n\n**Quel que**, two words, comes before the verb être, and quel agrees with the noun: quel**les** que soient tes raisons.\n\n**Quelque**, one word, comes before an adjective and does not change: **quelque** prudents que nous soyons. Before a plural noun, it takes an s: **quelques** efforts que tu fasses.',
      'Tous ces mots sont suivis du **subjonctif**.\n\n**Quoique**, en un mot, peut être remplacé par bien que. **Quoi que**, en deux mots, veut dire peu importe ce que.\n\n**Quel que**, en deux mots, se place devant le verbe être, et quel s’accorde avec le nom : quel**les** que soient tes raisons.\n\n**Quelque**, en un mot, se place devant un adjectif et ne change pas : **quelque** prudents que nous soyons. Devant un nom pluriel, il prend un s : **quelques** efforts que tu fasses.',
    ),
    table: {
      head: [b('Form', 'Forme'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
      rows: [
        ['quoique', b('although', 'bien que'), 'Quoique la route **soit** longue, j’irai à pied.'],
        ['quoi que', b('whatever', 'peu importe ce que'), 'Quoi que tu **répondes**, j’irai à pied.'],
        ['quel que', b('whatever + noun', 'peu importe + nom'), 'Quelle que **soit** la distance, j’irai à pied.'],
        ['quelque… que', b('however + adjective', 'si + adjectif + que'), 'Quelque longue que **soit** la route, j’irai à pied.'],
        ['où que', b('wherever', 'peu importe l’endroit où'), 'Où que tu **habites**, j’irai à pied.'],
        ['qui que', b('whoever', 'peu importe la personne'), 'Qui que tu **sois**, je t’attendrai.'],
      ],
    },
    examples: [
      { fr: 'J’accepte l’offre, **quelle qu’elle soit**.', note: b('Quel also agrees with a pronoun: l’offre, elle.', 'Quel s’accorde aussi avec un pronom : l’offre, elle.') },
      { fr: '**Quoi qu’il en soit**, merci d’être venus.', note: b('A set phrase: in any case.', 'Une expression figée : de toute façon.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('What does each phrase mean? Match it with its explanation.', 'Que veut dire chaque expression ? Associez-la à son explication.'),
      pairs: [
        ['quoi que tu dises', 'peu importent tes paroles'],
        ['où que tu ailles', 'peu importe l’endroit'],
        ['qui que tu sois', 'peu importe ton identité'],
        ['quel que soit le prix', 'peu importe le coût'],
        ['quoique tu sois fatigué', 'bien que tu manques de sommeil'],
        ['quelque riche que tu sois', 'même avec toute ta fortune'],
      ],
      learn: b('In conversation, **peu importe où tu vas** often replaces **où que tu ailles**: the same idea, and no subjunctive.', 'Dans la conversation, **peu importe où tu vas** remplace souvent **où que tu ailles** : la même idée, sans subjonctif.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Quoique or quoi que?', 'Quoique ou quoi que ?'), choices: ['quoique', 'quoi que'],
      items: [
        { fr: '___ tu fasses, ne touche pas au bouton rouge.', a: 1, why: b('Whatever you do: **quoi que**, two words.', 'Peu importe ce que tu fais : **quoi que**, en deux mots.') },
        { fr: '___ tu fasses des efforts, tes résultats baissent.', a: 0, why: b('**Bien que** tu fasses des efforts: one word.', '**Bien que** tu fasses des efforts : en un mot.') },
        { fr: '___ les critiques en disent, ce film est magnifique.', a: 1, why: b('Peu importe ce qu’ils en disent: **quoi que**.', 'Peu importe ce qu’ils en disent : **quoi que**.') },
        { fr: 'Je suis venue, ___ personne ne m’ait invitée.', a: 0 },
        { fr: '___ mes voisins soient bruyants, je les apprécie.', a: 0, why: b('**Bien que** mes voisins soient bruyants: one word.', '**Bien que** mes voisins soient bruyants : en un mot.') },
        { fr: 'Ne signez rien, ___ le vendeur vous promette.', a: 1, why: b('Peu importe ce que le vendeur vous promet: **quoi que**.', 'Peu importe ce que le vendeur vous promet : **quoi que**.') },
        { fr: '___ je connaisse la route, je prends toujours une carte.', a: 0 },
        { fr: '___ vous en pensiez, la décision est prise.', a: 1, why: b('Peu importe ce que vous en pensez: **quoi que**.', 'Peu importe ce que vous en pensez : **quoi que**.') },
        { fr: 'Il a signé, ___ le prix soit excessif.', a: 0, why: b('**Bien que** le prix soit excessif: one word.', '**Bien que** le prix soit excessif : en un mot.') },
        { fr: '___ les critiques en disent du bien, ce film m’a ennuyé.', a: 0, why: b('Dire already has its object, du bien: **quoique**, although.', 'Dire a déjà son complément, du bien : **quoique**, au sens de bien que.') },
        { fr: 'Je t’aiderai, ___ tu me demandes.', a: 1 },
      ],
      learn: b('Test: say **bien que**. If it works, write **quoique** in one word. If a word is missing, as in « bien que tu dises », write **quoi que**.', 'Test : dites **bien que**. Si cela marche, écrivez **quoique**. S’il manque un mot, comme dans « bien que tu dises », écrivez **quoi que**.'),
    },
    {
      kind: 'categorize', prompt: b('Séraphine has an answer to everything. Which form goes before each ending?', 'Séraphine a réponse à tout. Quelle forme placer devant chaque fin de phrase ?'),
      buckets: ['quel que', 'quelle que', 'quels que', 'quelles que'],
      items: [
        { text: 'soit votre signe', bucket: 0 }, { text: 'soit le problème', bucket: 0 }, { text: 'soit l’endroit', bucket: 0 },
        { text: 'soit l’heure', bucket: 1 }, { text: 'soit votre réponse', bucket: 1 }, { text: 'soit la météo', bucket: 1 },
        { text: 'soient les risques', bucket: 2 }, { text: 'soient vos doutes', bucket: 2 }, { text: 'soient les obstacles', bucket: 2 },
        { text: 'soient vos dépenses', bucket: 3 }, { text: 'soient leurs raisons', bucket: 3 }, { text: 'soient mes erreurs', bucket: 3 },
      ],
      explain: b('**Quel** agrees with the noun after être: le problème, l’heure (feminine), les risques, les erreurs (feminine).', '**Quel** s’accorde avec le nom placé après être : le problème, l’heure (féminin), les risques, les erreurs (féminin).'),
      learn: b('« Quelque soit » is a very common spelling mistake. Before **soit** or **soient**, always two words: **quel que soit** le jour.', '« Quelque soit » est une faute très fréquente. Devant **soit** ou **soient**, toujours deux mots : **quel que soit** le jour.'),
    },
    {
      kind: 'cloze', look: 'page', title: b('Séraphine’s stars', 'Les astres de Séraphine'), prompt: b('Here is this week’s horoscope for the station’s website. Complete it.', 'Voici l’horoscope de la semaine pour le site de la radio. Complétez-le.'),
      text: 'Bélier. ___ vous entrepreniez cette semaine, lisez d’abord le mode d’emploi.\n\nTaureau. ___ soient vos dettes, offrez-vous un beignet.\n\nGémeaux. Où que vous ___, un passant vous demandera son chemin. Vous serez aussi perdu que lui.\n\nCancer. ___ vous dormiez peu, vos idées seront claires.\n\nLion. ___ charmants que soient vos collègues, ne prêtez plus votre agrafeuse.\n\nVierge. Un visiteur frappera à votre porte. ___ que ce soit, faites-le patienter : rangez d’abord le salon.\n\nBalance. Refusez toute invitation, ___ qu’elle soit : vous avez du sommeil à rattraper.\n\nPour tous les signes. Quoi qu’il ___, Séraphine l’avait prévu.',
      gaps: [
        { a: 'Quoi que', o: ['Quoi que', 'Quoique', 'Quelque'], why: b('Peu importe ce que vous entreprenez: **quoi que**, two words. Bien que does not work here, entreprendre needs an object.', 'Peu importe ce que vous entreprenez : **quoi que**, en deux mots. Bien que ne convient pas, car entreprendre demande un complément.') },
        { a: 'Quelles que', o: ['Quelles que', 'Quels que', 'Quelques'], why: b('Vos dettes: feminine plural, and the verb être follows. **Quelles que** soient vos dettes.', 'Vos dettes : féminin pluriel, et le verbe être suit. **Quelles que** soient vos dettes.') },
        { a: 'alliez', o: ['alliez', 'allez', 'irez'], why: b('**Où que** + subjunctive: que vous **alliez**.', '**Où que** + subjonctif : que vous **alliez**.') },
        { a: 'Quoique', o: ['Quoique', 'Quoi que', 'Où que'], why: b('**Bien que** vous dormiez peu: a contrast, so **quoique** in one word.', '**Bien que** vous dormiez peu : une opposition, donc **quoique** en un mot.') },
        { a: 'Quelque', o: ['Quelque', 'Quelques', 'Quels'], why: b('Before the adjective charmants, **quelque** means si and takes no s.', 'Devant l’adjectif charmants, **quelque** a le sens de si et ne prend pas de s.') },
        { a: 'Qui', o: ['Qui', 'Quoi', 'Quel'], why: b('A visitor is a person: **qui que ce soit**. For a thing, quoi que ce soit.', 'Un visiteur est une personne : **qui que ce soit**. Pour une chose, quoi que ce soit.') },
        { a: 'quelle', o: ['quelle', 'quelque', 'quoi'], why: b('Elle stands for l’invitation: **quelle qu’elle soit**.', 'Elle représente l’invitation : **quelle qu’elle soit**.') },
        { a: 'arrive', o: ['arrive', 'arrivera', 'arriverait'], why: b('**Quoi que** + subjunctive: quoi qu’il **arrive**, whatever happens.', '**Quoi que** + subjonctif : quoi qu’il **arrive**, c’est-à-dire dans tous les cas.') },
      ],
      learn: b('Keep these whole: **quoi qu’il arrive** (whatever happens), **quoi qu’il en soit** (in any case), **qui que ce soit** (anyone at all).', 'À retenir en bloc : **quoi qu’il arrive** (dans tous les cas), **quoi qu’il en soit** (de toute façon), **qui que ce soit** (n’importe qui).'),
    },
    {
      kind: 'rewrite', prompt: b('Say the same thing with the start shown.', 'Dites la même chose avec le début proposé.'),
      rounds: [
        { from: 'Il pleut, mais le défilé continue.', start: 'Quoiqu’il', answers: ['pleuve, le défilé continue'], why: b('Quoique + subjunctive: qu’il **pleuve**. Mais disappears.', 'Quoique + subjonctif : qu’il **pleuve**. Mais disparaît.') },
        { from: 'Peu importe ce que vous décidez, je vous suivrai.', start: 'Quoi que vous', answers: ['décidiez, je vous suivrai'], why: b('Quoi que + subjunctive: que vous **décidiez**.', 'Quoi que + subjonctif : que vous **décidiez**.') },
        { from: 'Peu importe l’endroit où il va, il se perd.', start: 'Où qu’il', answers: ['aille, il se perd'], why: b('Où que + subjunctive of aller: qu’il **aille**.', 'Où que + subjonctif d’aller : qu’il **aille**.') },
        { from: 'Peu importent ses raisons, il a tort.', start: 'Quelles que', answers: ['soient ses raisons, il a tort', 'puissent être ses raisons, il a tort'], why: b('Ses raisons is feminine plural: quelles que **soient** ses raisons.', 'Ses raisons est au féminin pluriel : quelles que **soient** ses raisons.') },
        { from: 'Elle est prudente, mais elle se trompe parfois.', start: 'Quelque prudente', answers: ['qu’elle soit, elle se trompe parfois'], why: b('Quelque + adjective + que + subjunctive: quelque prudente **qu’elle soit**.', 'Quelque + adjectif + que + subjonctif : quelque prudente **qu’elle soit**.') },
      ],
      learn: b('One link word is enough. With **quoique** or **bien que**, drop **mais** in the second half: Quoiqu’il pleuve, le défilé continue.', 'Un seul mot de liaison suffit. Avec **quoique** ou **bien que**, supprimez **mais** : Quoiqu’il pleuve, le défilé continue.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Lamine, who runs the station, writes to Séraphine. Correct his six mistakes.', 'Lamine, le directeur de la radio, écrit à Séraphine. Corrigez ses six erreurs.'),
      text: 'Objet : ton émission de dimanche\n\nChère Séraphine,\n\nLes auditeurs t’adorent, [[quoi que]] certains se plaignent. M. Landry a perdu son parapluie le jour où tu lui promettais la fortune, et il menace d’appeler.\n\nJe te propose donc trois règles. [[Quelque soit]] le signe, ne parle jamais d’argent. [[Quoique]] tu prédises, reste vague. [[Quels que]] soient tes sources, ne les cite pas : tout le monde sait que c’est ton chat.\n\n[[Quelques]] habiles que soient tes phrases, parle aussi un peu moins longtemps. La météo attend.\n\nEnfin, où que tu [[es]] dimanche matin, appelle-moi une heure avant l’émission.\n\nAmitiés,\nLamine',
      errors: [
        { o: ['quoique', 'quoi', 'quelque'], why: b('**Bien que** certains se plaignent: a contrast, one word.', '**Bien que** certains se plaignent : une opposition, en un mot.') },
        { o: ['Quel que soit', 'Quelque soient', 'Quelle que soit'], why: b('Before être, two words, and le signe is masculine: **quel que soit** le signe.', 'Devant être, deux mots, et le signe est masculin : **quel que soit** le signe.') },
        { o: ['Quoi que', 'Quoi', 'Quel que'], why: b('Peu importe ce que tu prédis: **quoi que**, two words.', 'Peu importe ce que tu prédis : **quoi que**, en deux mots.') },
        { o: ['Quelles que', 'Quelque', 'Quelle que'], why: b('Une source: feminine. Tes sources: **quelles que** soient tes sources.', 'Une source : féminin. Tes sources : **quelles que** soient tes sources.') },
        { o: ['Quelque', 'Quels que', 'Quelles que'], why: b('Before an adjective (habiles), **quelque** takes no s.', 'Devant un adjectif (habiles), **quelque** ne prend pas de s.') },
        { o: ['sois', 'seras', 'serais'], why: b('**Où que** + subjunctive: où que tu **sois**.', '**Où que** + subjonctif : où que tu **sois**.') },
      ],
      learn: b('**Quelque** before a number means about, and takes no s: **quelque** trois cents auditeurs, around three hundred.', '**Quelque** devant un nombre veut dire environ et ne prend pas de s : **quelque** trois cents auditeurs.'),
    },
    {
      kind: 'talk', who: 'M. Landry', prompt: b('M. Landry is on the air. Answer for Séraphine.', 'M. Landry est à l’antenne. Répondez à la place de Séraphine.'),
      scene: b('He lost his umbrella on the very day you had promised him a fortune. Read each reply with care: a letter can change everything.', 'Il a perdu son parapluie le jour où vous lui aviez promis la fortune. Lisez bien chaque réponse : une lettre peut tout changer.'),
      turns: [
        { them: 'Madame Séraphine, vous m’aviez promis la fortune, et j’ai perdu mon parapluie !' },
        { say: ['Quoi que j’aie dit, je n’ai donné aucune date.', 'Quoique j’aie dit, je n’ai donné aucune date.', 'Quoi que j’ai dit, je n’ai donné aucune date.'], why: b('Peu importe ce que j’ai dit: **quoi que**, then the subjunctive, **j’aie** dit.', 'Peu importe ce que j’ai dit : **quoi que**, puis le subjonctif, **j’aie** dit.') },
        { them: 'Il était presque neuf, vous savez.' },
        { say: ['Quelle que soit sa valeur, un parapluie se remplace.', 'Quel que soit sa valeur, un parapluie se remplace.', 'Quelque soit sa valeur, un parapluie se remplace.'], why: b('La valeur is feminine: **quelle que** soit sa valeur.', 'La valeur est un nom féminin : **quelle que** soit sa valeur.') },
        { them: 'Vous pourriez au moins me dire où il est.' },
        { say: ['Où qu’il se trouve, il pense à vous.', 'Où qu’il se trouvera, il pense à vous.', 'Où qu’il est, il pense à vous.'], why: b('**Où que** + subjunctive: où qu’il se **trouve**, où qu’il **soit**.', '**Où que** + subjonctif : où qu’il se **trouve**, où qu’il **soit**.') },
        { them: 'Ma femme dit que vous inventez tout.' },
        { say: ['Quoi qu’en dise votre femme, les astres sont formels.', 'Quoiqu’en dise votre femme, les astres sont formels.', 'Quoi qu’en dit votre femme, les astres sont formels.'], why: b('Peu importe ce qu’elle en dit: **quoi que** + subjunctive, quoi qu’en **dise** votre femme.', 'Peu importe ce qu’elle en dit : **quoi que** + subjonctif, quoi qu’en **dise** votre femme.') },
        { them: 'Attendez… Je le vois. Il est dans ma voiture.' },
        { say: ['Vous voyez ! Quoique vous ayez douté, j’avais raison.', 'Vous voyez ! Quoi que vous ayez douté, j’avais raison.', 'Vous voyez ! Quoique vous avez douté, j’avais raison.'], why: b('**Bien que** vous ayez douté: a contrast, one word, and the subjunctive.', '**Bien que** vous ayez douté : une opposition, un seul mot, et le subjonctif.') },
      ],
      learn: b('**Quoi qu’en dise** ta femme, **quoi qu’en disent** les experts: the subject comes after the verb, and the verb agrees with it.', '**Quoi qu’en dise** ta femme, **quoi qu’en disent** les experts : le sujet vient après le verbe, et le verbe s’accorde avec lui.'),
    },
    {
      kind: 'order', prompt: b('Séraphine ends her show with some advice. Build it. One word is not needed.', 'Séraphine termine son émission par un conseil. Construisez-le. Un mot est en trop.'),
      words: ['Quelque', 'prudents', 'que', 'nous', 'soyons', 'un accident', 'reste', 'possible'], extra: ['quelques'],
      alt: [['un accident', 'reste', 'possible', 'Quelque', 'prudents', 'que', 'nous', 'soyons']],
      tr: { en: 'However careful we are, an accident is still possible.', fr: 'Même avec beaucoup de prudence, un accident peut arriver.' },
      explain: b('**Quelque** + adjective + que + subjunctive. Quelque does not change, but the adjective agrees with nous: **prudents**.', '**Quelque** + adjectif + que + subjonctif. Quelque ne change pas, mais l’adjectif s’accorde avec nous : **prudents**.'),
      learn: b('**Si prudents que nous soyons** says exactly the same as **quelque prudents que nous soyons**, with a less literary tone.', '**Si prudents que nous soyons** dit la même chose que **quelque prudents que nous soyons**, sur un ton moins littéraire.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'C1', fr: '___ soient les circonstances, gardez une copie de votre passeport.', options: ['Quelles que', 'Quels que', 'Quelques', 'Quelque'], point: b('Quel que: agreement', 'Quel que : l’accord'), why: b('Une circonstance is feminine, and the verb être follows: **quelles que** soient.', 'Une circonstance est un nom féminin, et le verbe être suit : **quelles que** soient.') },
      { task: 'same', level: 'C1', fr: '**Peu importe ce qu’il fait**, ses parents sont fiers de lui.', options: ['Quoi qu’il fasse', 'Quoiqu’il fasse', 'Quel qu’il soit', 'Où qu’il aille'], point: b('Quoi que or quoique', 'Quoi que ou quoique'), why: b('Peu importe ce que = **quoi que**, in two words. Quoique means although.', 'Peu importe ce que = **quoi que**, en deux mots. Quoique signifie bien que.') },
      { task: 'gap', level: 'C1', fr: '___ difficile que paraisse l’épreuve, vous la réussirez.', options: ['Quelque', 'Quelle', 'Quoique', 'Quelques'], point: b('Quelque + adjective + que', 'Quelque + adjectif + que'), why: b('Before an adjective followed by que: **quelque**, which means si.', 'Devant un adjectif suivi de que : **quelque**, au sens de si.') },
      { task: 'error', level: 'C1', fr: '[[Quelque soit]] votre décision, [[prévenez-nous]] [[avant la fin]] [[du mois]].', answer: 0, fix: 'Quelle que soit', point: b('Quel que before être', 'Quel que devant être'), why: b('Before soit, two words, and décision is feminine: **quelle que soit** votre décision.', 'Devant soit, deux mots, et décision est féminin : **quelle que soit** votre décision.') },
      { task: 'gap', level: 'C1', fr: 'Elle a refusé ce poste, ___il soit très bien payé.', options: ['quoiqu’', 'quoi qu’', 'où qu’', 'quel qu’'], point: b('Quoique or quoi que', 'Quoique ou quoi que'), why: b('**Bien qu’**il soit très bien payé: a contrast, so **quoiqu’** in one word.', '**Bien qu’**il soit très bien payé : une opposition, donc **quoiqu’** en un mot.') },
      { task: 'situation', level: 'C1', fr: 'Pour clore une discussion malgré les désaccords, vous écrivez :', options: ['Quoi qu’il en soit, ma décision est prise.', 'Quoiqu’il en soit, ma décision est prise.', 'Quel qu’il en soit, ma décision est prise.', 'Quoi qu’il en est, ma décision est prise.'], point: b('Set phrases', 'Les expressions figées'), why: b('**Quoi qu’il en soit**: in any case. Two words, and the subjunctive.', '**Quoi qu’il en soit** : de toute façon. En deux mots, avec le subjonctif.') },
    ],
  },
};

export default drill;

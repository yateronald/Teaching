import type { CourseAbout } from '../../types';
import { b, card, conj, dlg, doc, exam, gap, lesson, mc, ord, P, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In the new AQA and Pearson Edexcel GCSE French, examined since summer 2026, you translate in both directions, and the writing paper goes from a few sentences to a text of about 150 words. This course is for students aged 14 to 16 who lose marks there. You learn to find the tense before you translate, to avoid false friends, to build French sentences piece by piece and to answer every bullet point. The rules of both boards were checked on their official websites in December 2026. Ask your teacher which board you take.',
    'Au nouveau GCSE de français d’AQA et de Pearson Edexcel, en place depuis l’été 2026, on traduit dans les deux sens, et l’épreuve d’écriture va de quelques phrases à un texte d’environ 150 mots. Ce cours s’adresse aux élèves de 14 à 16 ans qui y perdent des points. Vous apprenez à trouver le temps du verbe avant de traduire, à éviter les faux amis, à construire vos phrases morceau par morceau et à répondre à chaque point de la consigne. Les règles ont été vérifiées sur les sites officiels en décembre 2026. Demandez à votre professeur quel examen vous passez.',
  ),
  outcomes: [
    b('Translate a short French text into natural English', 'Traduire un court texte français en anglais naturel'),
    b('Translate into French starting from the verb', 'Traduire vers le français en partant du verbe'),
    b('Recognise the most common false friends', 'Reconnaître les faux amis les plus fréquents'),
    b('Plan and write texts of about 90 and 150 words', 'Préparer et écrire des textes d’environ 90 et 150 mots'),
  ],
};

const C = 'gcse-translation-writing';
export default [
  lesson(C, 1, ['from-french-into-english', 'du-francais-vers-l-anglais'],
    b('From French into English', 'Du français vers l’anglais'),
    b('Find the tense, watch the small words and write real English.', 'Repérer le temps du verbe, faire attention aux petits mots et écrire un anglais naturel.'),
    [b('Find who does what, and when', 'Trouver qui fait quoi, et quand'), b('Avoid false friends', 'Éviter les faux amis'), b('Translate depuis, ne… plus and ne… que', 'Traduire depuis, ne… plus et ne… que')],
    13,
    [
      exam(b('Two translations and a long text', 'Deux traductions et un texte long'), b('The first translation is in the reading paper, the second one in the writing paper. You may not use a dictionary.', 'La première traduction est dans l’épreuve de lecture, la deuxième dans l’épreuve d’écriture. Le dictionnaire est interdit.'), {
        table: {
          head: ['', 'AQA', 'Pearson Edexcel'],
          rows: [
            [b('Each translation', 'Chaque traduction'), b('At least 35 words (Foundation) or 50 (Higher)', 'Au moins 35 mots (Foundation) ou 50 (Higher)'), b('Five sentences (Foundation) or one short text (Higher)', 'Cinq phrases (Foundation) ou un court texte (Higher)')],
            [b('Texts to write, Foundation', 'Textes à écrire, Foundation'), b('About 50 words, then about 90', 'Environ 50 mots, puis environ 90'), b('40 to 50 words, then 80 to 90', '40 à 50 mots, puis 80 à 90')],
            [b('Texts to write, Higher', 'Textes à écrire, Higher'), b('About 90 words, then about 150', 'Environ 90 mots, puis environ 150'), b('80 to 90 words, then 130 to 150', '80 à 90 mots, puis 130 à 150')],
          ],
        },
      }),
      card(b('Four steps, never word by word', 'Quatre étapes, jamais mot à mot'), b('**1.** Read to the end. **2.** Underline the verbs: who, and when? **3.** Translate groups of words, not single words. **4.** Read your English without looking at the French: does it sound natural?', '**1.** Lisez jusqu’au bout. **2.** Soulignez les verbes : qui, et quand ? **3.** Traduisez des groupes de mots, pas des mots seuls. **4.** Relisez votre anglais sans regarder le français : est-ce qu’il est naturel ?'), {
        ex: [
          ['Elle est en train de manger.', 'She is eating.'],
          ['Il y a deux ans, j’habitais à Londres.', 'Two years ago, I was living in London.'],
          ['Je viens de finir mes devoirs.', 'I have just finished my homework.'],
        ],
      }),
      sort(b('When does it happen?', 'Quand est-ce que cela se passe ?'), [b('past', 'passé'), b('present', 'présent'), b('future', 'futur')], [
        ['Nous avons perdu le match.', 0],
        ['Elle attend son frère.', 1],
        ['Tu seras content.', 2],
        ['Il pleuvait beaucoup.', 0],
        ['Ils habitent en Suisse.', 1],
        ['Elle va acheter un vélo.', 2],
      ]),
      mc(b('Choose the best translation.', 'Choisissez la meilleure traduction.'), ['She spent her holidays in the mountains.', 'She passed her holidays in the mountains.', 'She spends her holidays in the mountains.', 'She is going to spend her holidays in the mountains.'], { fr: 'Elle a passé ses vacances à la montagne.', explain: b('« a passé » is past. In English you « spend » your holidays, you do not « pass » them.', '« a passé » est au passé. En anglais, on dit « spend » pour les vacances, pas « pass ».') }),
      card(b('False friends', 'Les faux amis'), b('These words look like English words, but they have another meaning.', 'Ces mots ressemblent à des mots anglais, mais ils ont un autre sens.'), {
        table: {
          head: [b('French', 'Français'), b('It means', 'Cela veut dire'), b('It does not mean', 'Cela ne veut pas dire')],
          rows: [
            ['rester', 'to stay', 'to rest'],
            ['attendre', 'to wait for', 'to attend'],
            ['une journée', 'a day', 'a journey'],
            ['une librairie', 'a bookshop', 'a library'],
            ['passer un examen', 'to take an exam', 'to pass an exam'],
            ['sensible', 'sensitive', 'sensible'],
          ],
        },
      }),
      pairs(b('Match each sentence with its translation.', 'Associez chaque phrase à sa traduction.'), [
        ['Je reste ici.', 'I am staying here.'],
        ['J’attends le car.', 'I am waiting for the coach.'],
        ['Je vais à la librairie.', 'I am going to the bookshop.'],
        ['Je passe un examen.', 'I am taking an exam.'],
        ['Bonne journée !', 'Have a nice day!'],
      ]),
      card(b('Small words, big difference', 'Petits mots, grande différence'), b('Forget one of these words and the sentence changes its meaning. Underline them first.', 'Si vous oubliez un de ces mots, la phrase change de sens. Soulignez-les en premier.'), {
        variant: 'trap',
        ex: [
          ['Je ne mange plus de viande.', 'I no longer eat meat.'],
          ['Il n’a que dix euros.', 'He only has ten euros.'],
          ['Elle habite toujours ici.', 'She still lives here.'],
          ['Je joue au tennis depuis trois ans.', 'I have been playing tennis for three years.'],
        ],
      }),
      gap(P.word, 'J’apprends le français ___ cinq ans : j’ai commencé à l’école primaire. J’ai visité Paris pour la première fois ___ deux ans. L’été dernier, j’ai travaillé dans un café ___ un mois.', ['depuis', 'il y a', 'pendant'], {
        choices: [['depuis', 'il y a', 'pendant'], ['il y a', 'depuis', 'pendant'], ['pendant', 'depuis', 'il y a']],
        tr: 'I have been learning French for five years: I started at primary school. I visited Paris for the first time two years ago. Last summer, I worked in a café for a month.',
        explain: b('depuis = it is still true. il y a = ago. pendant = for a finished time.', 'depuis = c’est encore vrai. il y a = un moment dans le passé. pendant = une durée finie.'),
      }),
      doc({ look: 'email', title: b('An email from Léa', 'Un e-mail de Léa'), text: 'Salut Adam,\n\nJe suis en Belgique depuis une semaine. Ma correspondante est très sympa, mais ses frères font trop de bruit. Hier, nous avons visité un musée. Demain, il n’y a plus de cours, donc nous allons faire du vélo. J’espère qu’il ne pleuvra pas !\n\nLéa' },
        b('How do you translate the first sentence?', 'Comment traduire la première phrase ?'), ['I have been in Belgium for a week.', 'I am in Belgium since one week.', 'I was in Belgium for one week.', 'I am going to Belgium for a week.'], { explain: b('« depuis » + present: it started a week ago and it is still true. English uses « have been… for… ».', '« depuis » + présent : cela a commencé il y a une semaine et c’est encore vrai. L’anglais dit « have been… for… ».') }),
      mc(b('And this sentence from the email?', 'Et cette phrase de l’e-mail ?'), ['Tomorrow there are no more lessons, so we are going cycling.', 'Tomorrow there are more lessons, so we are going cycling.', 'Tomorrow there are no more lessons, so we went cycling.', 'Tomorrow there are lots of lessons, but we are going cycling.'], { fr: 'Demain, il n’y a plus de cours, donc nous allons faire du vélo.', explain: b('« ne… plus » = no more. « donc » = so. « nous allons faire » = future.', '« ne… plus » = no more. « donc » = so. « nous allons faire » = futur.') }),
    ],
    [
      b('First the verb: who, and when?', 'D’abord le verbe : qui, et quand ?'),
      b('Underline ne… plus, ne… que, depuis, toujours.', 'Soulignez ne… plus, ne… que, depuis, toujours.'),
      b('Your English must sound like English.', 'Votre anglais doit être naturel.'),
    ],
    [['un faux ami', b('a false friend', 'mot qui ressemble à un mot étranger mais a un autre sens')], ['attendre', b('to wait for', 'rester jusqu’à l’arrivée de quelqu’un')], ['une librairie', b('a bookshop', 'magasin de livres')], ['le bruit', b('noise', 'ce que l’on entend et qui gêne')], ['il y a deux ans', b('two years ago', 'deux ans avant aujourd’hui')]],
  ),

  lesson(C, 2, ['from-english-into-french', 'de-l-anglais-vers-le-francais'],
    b('From English into French', 'De l’anglais vers le français'),
    b('Start from the verb, put the words in the French order, then check the agreements.', 'Partir du verbe, mettre les mots dans l’ordre français, puis vérifier les accords.'),
    [b('Choose the right tense', 'Choisir le bon temps'), b('Place adjectives and make them agree', 'Placer et accorder les adjectifs'), b('Translate a short text', 'Traduire un court texte')],
    13,
    [
      card(b('Find the verb first', 'Trouvez d’abord le verbe'), b('English often needs two or three words where French needs one. Learn these lines as models.', 'L’anglais utilise souvent deux ou trois mots là où le français en utilise un seul. Prenez ces lignes comme modèles.'), {
        table: {
          head: [b('English', 'Anglais'), b('French', 'Français')],
          rows: [
            ['I play, I am playing', 'je joue'],
            ['I played, I have played', 'j’ai joué'],
            ['I was playing, I used to play', 'je jouais'],
            ['I am going to play', 'je vais jouer'],
            ['I would like to play', 'je voudrais jouer'],
            ['I have been playing for a year', 'je joue depuis un an'],
          ],
        },
      }),
      mc(b('« My brother is watching a film. » Choose the translation.', '« My brother is watching a film. » Choisissez la traduction.'), ['Mon frère regarde un film.', 'Mon frère est regarder un film.', 'Mon frère est regardé un film.', 'Mon frère regardait un film.'], { explain: b('« is watching » = one word in French, in the present. Never « est » + verb for this.', '« is watching » = un seul mot en français, au présent. Jamais « est » + verbe dans ce cas.') }),
      conj('aller', b('passé composé', 'passé composé'), [['il', 'est allé'], ['elle', 'est allée'], ['ils', 'sont allés'], ['elles', 'sont allées']], { given: [0], explain: b('With « être », the past participle agrees with the subject: e for feminine, s for plural.', 'Avec « être », le participe passé s’accorde avec le sujet : e au féminin, s au pluriel.') }),
      card(b('Order and agreement', 'L’ordre et les accords'), b('Most adjectives come **after** the noun: une voiture rouge. Short, common ones come **before**: petit, grand, beau, bon, jeune, vieux, nouveau. All of them agree. For places: **à** + town, **en** + feminine country (or masculine, if it begins with a vowel), **au** + other masculine countries, **aux** + plural.', 'La plupart des adjectifs se placent **après** le nom : une voiture rouge. Les petits adjectifs fréquents se placent **avant** : petit, grand, beau, bon, jeune, vieux, nouveau. Tous s’accordent. Pour les lieux : **à** + ville, **en** + pays féminin (ou masculin, s’il commence par une voyelle), **au** + autres pays masculins, **aux** + pluriel.'), {
        ex: [
          ['Elle a une petite maison blanche.', 'She has a small white house.'],
          ['J’ai mis mes nouvelles chaussures noires.', 'I put on my new black shoes.'],
          ['Il est allé en Espagne, au Canada et aux États-Unis.', 'He went to Spain, Canada and the United States.'],
        ],
      }),
      ord(b('Translate by putting the words in order.', 'Traduisez en remettant les mots dans l’ordre : « My little sister does not like black dogs. »'), 'Ma petite sœur n’aime pas les chiens noirs.', { tr: 'My little sister does not like black dogs.' }),
      gap(b('Complete the translation. The speaker is a girl.', 'Complétez la traduction. C’est une fille qui parle : « Last year, I went to Canada with my family. It was very cold, but it was great. »'), 'L’année ___, je ___ allée au Canada avec ma famille. Il ___ très froid, mais c’était génial.', [['dernière', 'passée'], 'suis', ['faisait', 'a fait']], {
        tr: 'Last year, I went to Canada with my family. It was very cold, but it was great.',
        hint: b('« It was cold » does not use « être » in French.', '« Il… froid » : ce n’est pas le verbe « être ».'),
        explain: b('« aller » goes with « être », and French says « il fait froid ».', '« aller » se conjugue avec « être », et on dit « il fait froid ».'),
      }),
      dlg(b('Checking together', 'On relit ensemble'), b('Emma reads Lucas’s translation. You are Lucas.', 'Emma relit la traduction de Lucas. Vous êtes Lucas.'), [['Lucas', 'm'], ['Emma', 'f']], [
        [1, 'Tu as écrit : « Hier, je mange au restaurant. »', 'You wrote: « Hier, je mange au restaurant. »'],
        [0, { options: ['Ah oui, c’est au passé : hier, j’ai mangé au restaurant.', 'Ah oui, c’est au futur : hier, je vais manger au restaurant.', 'Non, c’est juste : hier, c’est le jour après aujourd’hui.'], explain: b('« Hier » = yesterday, so the verb is in the past.', '« Hier » est le jour avant aujourd’hui : le verbe est au passé.') }],
        [1, 'Exact ! Et ici : « une maison blanc », ça va ?', 'Exactly! And here: « une maison blanc », is that right?'],
        [0, { options: ['Non, « maison » est féminin : une maison blanche.', 'Oui, parce que « maison » est masculin.', 'Non, il faut dire : une blanche maison.'], explain: b('« une » shows that the noun is feminine: blanc becomes blanche, and colours come after the noun.', '« une » montre que le nom est féminin : blanc devient blanche, et la couleur se place après le nom.') }],
        [1, 'Dernière phrase : « Je suis quinze ans. »', 'Last sentence: « Je suis quinze ans. »'],
        [0, { options: ['Oups ! On dit : j’ai quinze ans.', 'Oups ! On dit : je fais quinze ans.', 'C’est bon, c’est comme en anglais.'], explain: b('French « has » an age. « Je fais quinze ans » would mean « I look fifteen ».', 'En français, on « a » un âge. « Je fais quinze ans » voudrait dire « on me donne quinze ans ».') }],
        [1, 'Voilà ! Ta traduction est bien meilleure maintenant.', 'There you are! Your translation is much better now.'],
      ]),
      trap(b('You do not know the word', 'Vous ne connaissez pas le mot'), b('Never leave a gap, never write the English word. Find a word with a **similar meaning**. It may earn something; a gap earns nothing.', 'Ne laissez jamais de blanc, n’écrivez jamais le mot anglais. Trouvez un **mot proche**. Il peut rapporter quelque chose ; un blanc ne rapporte rien.'), {
        table: {
          head: [b('The English says', 'L’anglais dit'), b('You can write', 'Vous pouvez écrire')],
          rows: [
            ['huge', 'très grand'],
            ['delicious', 'très bon'],
            ['a mansion', 'une grande maison'],
            ['I am fond of', 'j’aime bien'],
          ],
        },
      }),
      mc(b('« They live in Canada and they speak French. » Choose the translation.', '« They live in Canada and they speak French. » Choisissez la traduction.'), ['Ils habitent au Canada et ils parlent français.', 'Ils habitent en Canada et ils parlent français.', 'Ils habite au Canada et ils parle français.', 'Ils sont habiter au Canada et parler français.'], { explain: b('« le Canada » is masculine: au Canada. « Ils » asks for -ent, even if you do not hear it.', '« le Canada » est masculin : au Canada. « Ils » demande la terminaison -ent, même si on ne l’entend pas.') }),
      write(b('Translate this text (40 to 60 words)', 'Traduisez ce texte (40 à 60 mots)'), b('« My name is Sam and I live in a small town near the sea. I love swimming because it is relaxing. Last weekend, I went to the beach with my cousins. It was windy, but it was fun. Next year, I am going to learn to sail. »', 'Traduisez en français : « My name is Sam and I live in a small town near the sea. I love swimming because it is relaxing. Last weekend, I went to the beach with my cousins. It was windy, but it was fun. Next year, I am going to learn to sail. »'), 40, 60, [
        b('Nothing is missing: five sentences', 'Rien ne manque : cinq phrases'),
        b('Present, past and future are in the right place', 'Le présent, le passé et le futur sont à leur place'),
        b('« petite » agrees with « ville »', '« petite » s’accorde avec « ville »'),
      ], 'Je m’appelle Sam et j’habite dans une petite ville près de la mer. J’adore nager parce que c’est relaxant. Le week-end dernier, je suis allé à la plage avec mes cousins. Il y avait du vent, mais c’était amusant. L’année prochaine, je vais apprendre à faire de la voile.', { phrases: ['J’adore + verbe…', 'Il y avait…', 'Je vais apprendre à…'], modelNote: b('Other good translations exist, for example « la natation » for « swimming » or « je suis allée » if Sam is a girl.', 'D’autres traductions sont justes, par exemple « la natation » pour « swimming », ou « je suis allée » si Sam est une fille.') }),
    ],
    [
      b('« I am playing » = je joue: one word.', '« I am playing » = je joue : un seul mot.'),
      b('Check each adjective: place and agreement.', 'Vérifiez chaque adjectif : sa place et son accord.'),
      b('A word with a similar meaning is better than a gap.', 'Un mot proche vaut mieux qu’un blanc.'),
    ],
    [['relaxant', b('relaxing', 'qui repose')], ['faire de la voile', b('to sail', 'naviguer avec un bateau à voile')], ['il y a du vent', b('it is windy', 'le vent souffle')], ['dernier, dernière', b('last', 'juste avant maintenant')], ['une traduction', b('a translation', 'le même texte dans une autre langue')]],
  ),

  lesson(C, 3, ['the-longer-writing-task', 'le-texte-plus-long'],
    b('The longer writing task', 'Le texte plus long'),
    b('Cover every bullet point, link your ideas and check your work.', 'Répondre à chaque point, relier ses idées et se relire.'),
    [b('Read the task like a plan', 'Lire la consigne comme un plan'), b('Make a simple sentence richer', 'Enrichir une phrase simple'), b('Write about 90, then about 150 words', 'Écrire environ 90, puis environ 150 mots')],
    13,
    [
      card(b('The task is already a plan', 'La consigne est déjà un plan'), b('Here is a task: « Write to a French friend about your free time. Say what you like doing and why. Say what you did last weekend. Say what you are going to do this summer. » Three points, three tenses, about **thirty words each**. Tick each point when it is done: a very good text that forgets one point loses marks.', 'Voici une consigne : « Écrivez à un ami français pour parler de vos loisirs. Dites ce que vous aimez faire et pourquoi. Dites ce que vous avez fait le week-end dernier. Dites ce que vous allez faire cet été. » Trois points, trois temps, environ **trente mots pour chacun**. Cochez chaque point quand il est fait : un très bon texte qui oublie une partie de la consigne perd des points.')),
      sort(b('Which point of the task does each sentence answer?', 'À quel point de la consigne répond chaque phrase ?'), [b('what I like', 'ce que j’aime'), b('last weekend', 'le week-end dernier'), b('this summer', 'cet été')], [
        ['J’adore la photo, parce que c’est créatif.', 0],
        ['Nous sommes allés au bord d’un lac.', 1],
        ['Je vais faire un stage de photo.', 2],
        ['Il faisait un peu froid.', 1],
        ['S’il fait beau, j’irai à la plage.', 2],
        ['Je préfère les sports d’équipe.', 0],
      ]),
      card(b('From a simple sentence to a better one', 'D’une phrase simple à une phrase plus riche'), b('Keep your idea and add one thing: a moment, a reason, a condition or a contrast.', 'Gardez votre idée et ajoutez une chose : un moment, une raison, une condition ou un contraste.'), {
        table: {
          head: [b('Simple', 'Simple'), b('Richer', 'Plus riche')],
          rows: [
            ['J’aime le foot.', 'J’adore le foot, surtout quand je joue avec mes copains.'],
            ['C’était bien.', 'C’était génial, parce que nous avons gagné.'],
            ['Je vais aller à la plage.', 'S’il fait beau, j’irai à la plage.'],
            ['Le collège est difficile.', 'Même si le collège est difficile, j’apprends beaucoup.'],
          ],
        },
      }),
      ord(P.order, 'Même si je suis fatigué, je fais du sport le mercredi.', { tr: 'Even if I am tired, I do sport on Wednesdays.' }),
      gap(b('Choose the best linking word.', 'Choisissez le meilleur mot de liaison.'), 'Le samedi, je fais ___ de la natation, ___ je déjeune chez mon ami Karim. J’aime nager, ___ l’eau est souvent froide. Je rentre tard, ___ je suis fatigué le soir.', ['d’abord', 'puis', 'mais', 'donc'], {
        choices: [['d’abord', 'parce que', 'même si'], ['puis', 'parce que', 'même si'], ['mais', 'donc', 'puis'], ['donc', 'pour', 'surtout']],
        tr: 'On Saturdays I go swimming first, then I have lunch at my friend Karim’s house. I like swimming, but the water is often cold. I get home late, so I am tired in the evening.',
        explain: b('d’abord, puis = order. mais = contrast. donc = result.', 'd’abord, puis = l’ordre. mais = le contraste. donc = le résultat.'),
      }),
      write(b('About 90 words (80 to 110)', 'Environ 90 mots (80 à 110)'), b('Write to a French friend about your free time. Say what you like doing and why. Say what you did last weekend. Say what you are going to do this summer.', 'Écrivez à un ami français ou à une amie française pour parler de vos loisirs. Dites ce que vous aimez faire et pourquoi. Dites ce que vous avez fait le week-end dernier. Dites ce que vous allez faire cet été.'), 80, 110, [
        b('The three points are there', 'Les trois points sont traités'),
        b('Present, past and future', 'Présent, passé et futur'),
        b('Two opinions, one of them with a reason', 'Deux avis, dont un avec une raison'),
        b('A greeting and an ending', 'Une formule au début et à la fin'),
      ], 'Salut Manon !\n\nJ’adore la photo, parce que c’est créatif et que je peux sortir avec mes amis. Je fais aussi du vélo le dimanche avec mon père.\n\nLe week-end dernier, nous sommes allés au bord d’un lac. Il faisait un peu froid, mais j’ai pris de belles photos d’oiseaux. Après, nous avons mangé une pizza et c’était très bon.\n\nCet été, je vais faire un stage de photo dans ma ville. S’il fait beau, j’irai aussi à la plage avec mes cousins. Et toi, qu’est-ce que tu vas faire ?\n\nÀ bientôt,\nAlex', { phrases: ['J’adore…, parce que…', 'Le week-end dernier, …', 'Cet été, je vais…'] }),
      card(b('The long task at Higher', 'Le texte long au niveau Higher'), b('About 150 words. With Pearson Edexcel, you give the good and the bad sides, you explain and you describe something that happened. With AQA, the task has two bullet points and you must write about both. Here is a plan in four parts: adapt it to your task.', 'Environ 150 mots. Avec Pearson Edexcel, on donne les bons et les mauvais côtés, on explique et on raconte quelque chose qui est arrivé. Avec AQA, la consigne a deux points et il faut répondre aux deux. Voici un plan en quatre parties : adaptez-le à votre sujet.'), {
        points: [
          b('**1. The subject and your opinion**, in two sentences.', '**1. Le sujet et votre avis**, en deux phrases.'),
          b('**2. The good side**: D’un côté, … De plus, …', '**2. Le bon côté** : D’un côté, … De plus, …'),
          b('**3. The bad side, with a story in the past**: De l’autre côté, … Un jour, …', '**3. Le mauvais côté, avec une histoire au passé** : De l’autre côté, … Un jour, …'),
          b('**4. Your conclusion and an idea for the future**: Pour conclure, …', '**4. Votre conclusion et une idée pour l’avenir** : Pour conclure, …'),
        ],
      }),
      mc(b('You are writing an article about phones at school. Which first sentence is best?', 'Vous écrivez un article sur le téléphone au collège. Quelle première phrase est la meilleure ?'), [
        'Le téléphone au collège divise les élèves et les parents.',
        'Dans ce texte, je vais écrire environ cent cinquante mots.',
        'Mon téléphone est noir et je l’ai acheté l’année dernière.',
        'Bonjour, je m’appelle Alex et mon collège est très grand.',
      ], { explain: b('It gives the subject and shows that there are two sides. The others say nothing about the question.', 'Elle donne le sujet et montre qu’il y a deux côtés. Les autres ne disent rien sur la question.') }),
      write(b('About 150 words (130 to 165)', 'Environ 150 mots (130 à 165)'), b('Write an article for the website of your French partner school: « No phones at school: a good idea? » Explain the good and the bad sides, describe something that happened to you, and say what you would like to change.', 'Écrivez un article pour le site de votre collège partenaire en France : « Le téléphone interdit au collège, une bonne idée ? » Expliquez les bons et les mauvais côtés, racontez quelque chose qui vous est arrivé et dites ce que vous aimeriez changer.'), 130, 165, [
        b('A clear subject in the first sentence', 'Un sujet clair dès la première phrase'),
        b('Good and bad sides, with linking words', 'Les bons et les mauvais côtés, avec des mots de liaison'),
        b('A short story in the past', 'Une petite histoire au passé'),
        b('A conclusion with an idea', 'Une conclusion avec une idée'),
      ], 'Le téléphone au collège divise les élèves et les parents. À mon avis, la question n’est pas simple.\n\nD’un côté, l’interdiction est utile. Sans téléphone, les élèves se parlent pendant la pause et ils écoutent mieux en classe. De plus, on ne perd pas de temps à regarder des vidéos au lieu de travailler.\n\nDe l’autre côté, il y a des inconvénients. Avec un téléphone, on peut appeler ses parents quand le bus est en retard. Un jour, l’année dernière, j’ai raté le dernier bus et je n’ai pas pu prévenir ma mère. Elle était très inquiète ! Heureusement, un professeur m’a prêté son téléphone.\n\nPour conclure, je pense que l’interdiction est une bonne idée, mais il faut penser aux urgences. J’aimerais avoir un téléphone à l’accueil du collège, pour appeler ma famille en cas de problème. Comme ça, tout le monde serait content.', { phrases: ['D’un côté, … De l’autre côté, …', 'Un jour, …', 'Pour conclure, je pense que…'], modelNote: b('Read the model for its plan, then write your own ideas. Learn the openings, not the text.', 'Regardez le plan du modèle, puis écrivez vos propres idées. Retenez les débuts de phrase, pas le texte.') }),
      trap(b('The last five minutes', 'Les cinq dernières minutes'), b('Do not reread everything at once. Check one thing at a time, in this order.', 'Ne relisez pas tout en même temps. Vérifiez une chose à la fois, dans cet ordre.'), {
        points: [
          b('**Points**: is each one ticked?', '**Les points** : sont-ils tous cochés ?'),
          b('**Verbs**: the right person, the right tense?', '**Les verbes** : la bonne personne, le bon temps ?'),
          b('**Adjectives and plurals**: e, s?', '**Les adjectifs et les pluriels** : e, s ?'),
          b('**Accents**: j’ai joué, not « j’ai joue ».', '**Les accents** : j’ai joué, pas « j’ai joue ».'),
        ],
      }),
    ],
    [
      b('Share your words between the points of the task, and choose the right tense for each one.', 'Partagez vos mots entre les points de la consigne et choisissez le bon temps pour chacun.'),
      b('Add a moment, a reason, a condition or a contrast.', 'Ajoutez un moment, une raison, une condition ou un contraste.'),
      b('Check points, verbs, adjectives, accents.', 'Vérifiez les points, les verbes, les adjectifs, les accents.'),
    ],
    [['surtout', b('especially', 'en particulier')], ['même si', b('even if, even though', 'malgré le fait que')], ['au lieu de', b('instead of', 'à la place de')], ['un inconvénient', b('a disadvantage', 'un mauvais côté')], ['rater', b('to miss (a bus, a train)', 'arriver trop tard, pour un bus ou un train')]],
  ),
];

import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Lecturers rarely read from a text. They start a sentence, correct a date, tell a story about a clock, come back to the subject and say « ça, notez-le ». This course is for students at level B2 who understand French well in class but lose the thread in a lecture hall. You follow one history lecture from beginning to end, on how the railway gave France a single time. You learn what to write, what to shorten, what to leave out, and you turn your notes into a short summary that you can still use three weeks later.',
    'Un professeur lit rarement son cours. Il commence une phrase, corrige une date, raconte une histoire d’horloge, revient à son sujet et dit « ça, notez-le ». Ce cours s’adresse aux étudiants de niveau B2 qui comprennent bien le français en classe, mais perdent le fil dans un amphithéâtre. Vous suivez un cours d’histoire du début à la fin : comment le chemin de fer a donné à la France une heure unique. Vous apprenez ce qu’il faut écrire, abréger ou laisser passer, puis vous transformez vos notes en un court résumé, encore utile trois semaines plus tard.',
  ),
  outcomes: [
    b('Follow a lecturer who hesitates, corrects and digresses', 'Suivre un enseignant qui hésite, se corrige et s’écarte du sujet'),
    b('Decide in a second what deserves to be written', 'Décider en une seconde ce qui mérite d’être noté'),
    b('Shorten words and still be able to read them again', 'Abréger les mots tout en restant lisible'),
    b('Turn a page of notes into a summary of 80 to 120 words', 'Transformer une page de notes en un résumé de 80 à 120 mots'),
  ],
};

const C = 'university-notes';
export default [
  lesson(C, 1, ['follow-a-real-lecturer', 'suivre-un-vrai-cours-magistral'],
    b('Do not lose the thread', 'Garder le fil'),
    b('Hesitations, corrections, stories: hear what they do, and stay with the lecturer.', 'Hésitations, corrections, anecdotes : entendre leur rôle et rester avec le professeur.'),
    [b('Recognise a correction in the middle of a sentence', 'Reconnaître une correction en pleine phrase'), b('Understand the spoken grammar of a lecture', 'Comprendre la grammaire orale d’un cours'), b('Let an anecdote pass', 'Laisser passer une anecdote')],
    13,
    [
      card(b('Spoken French thinks aloud', 'L’oral pense à voix haute'), b('Lecturers build their sentences in front of you. The small words that seem useless tell you **what they are doing**.', 'Un professeur construit ses phrases devant vous. Les petits mots qui semblent inutiles vous disent **ce qu’il est en train de faire**.'), {
        table: {
          head: [b('You hear', 'Vous entendez'), b('The lecturer is…', 'Le professeur est en train de…'), b('You…', 'Vous…')],
          rows: [
            ['« enfin, plutôt… »', b('correcting a mistake', 'se corriger'), b('cross out', 'barrez')],
            ['« autrement dit… »', b('saying it again', 'redire la même chose'), b('check your note', 'vérifiez votre note')],
            ['« ça, notez-le »', b('pointing out what matters', 'signaler l’essentiel'), b('write and underline', 'écrivez et soulignez')],
            ['« on y reviendra »', b('putting it off', 'remettre à plus tard'), b('leave a blank', 'laissez un espace')],
          ],
        },
      }),
      doc({ look: 'page', title: b('Transcript of the first minute', 'Transcription de la première minute'), text: '« Bon, alors, on va commencer. Euh, la semaine dernière, on avait vu comment le train a transformé les villes, hein, les nouveaux quartiers, les hôtels près des gares, tout ça. Aujourd’hui, je voudrais vous montrer qu’il a aussi transformé quelque chose de, comment dire, de moins visible : l’heure. Parce que l’heure, figurez-vous, elle n’a pas toujours été la même partout en France. »' },
        b('What is today’s lecture about?', 'Quel est le sujet du cours d’aujourd’hui ?'), [
          b('The effect of the train on time', 'L’effet du train sur l’heure'),
          b('The effect of the train on towns', 'L’effet du train sur les villes'),
          b('The invention of the first clocks', 'L’invention des premières horloges'),
          b('The architecture of large stations', 'L’architecture des grandes gares'),
        ], { explain: b('The opening often sums up the last lecture. Wait for « aujourd’hui » before you write a title.', 'Le début résume souvent le cours précédent. Attendez « aujourd’hui » avant d’écrire un titre.') }),
      sort(b('What is the lecturer doing?', 'Que fait le professeur ?'), [b('correcting', 'il se corrige'), b('rephrasing', 'il reformule'), b('going back to the subject', 'il reprend le fil')], [
        ['Non, pardon, c’est l’inverse.', 0],
        ['En clair, chacun avait son heure.', 1],
        ['Où en étais-je ? Ah oui, les gares.', 2],
        ['Enfin, quand je dis Paris, je veux dire Versailles.', 0],
        ['Ce qui revient à dire que personne n’était d’accord.', 1],
        ['Refermons la parenthèse et revenons à nos trains.', 2],
      ], { listen: true }),
      hear('La loi qui donne la même heure à tout le pays, c’est 1911. Non, pardon, je vais trop vite. 1911, c’est le passage à l’heure de Greenwich. L’heure de Paris pour tout le monde, c’est vingt ans plus tôt, en 1891. Ne mélangez pas les deux dates, on me les confond tous les ans.', b('When did Paris time become the time of the whole country?', 'Quand l’heure de Paris est-elle devenue celle de tout le pays ?'), [
        b('In 1891', 'En 1891'),
        b('In 1911', 'En 1911'),
        b('In 1871', 'En 1871'),
        b('In 1931', 'En 1931'),
      ], { voice: 'm', explain: b('The first date is the wrong one. Write in pencil, or leave the line open for a few seconds: a correction arrives fast.', 'La première date est fausse. Écrivez au crayon ou attendez quelques secondes : une correction arrive vite.') }),
      card(b('Lecture grammar', 'La grammaire du cours oral'), b('What the sentence is about comes first, then a pronoun takes it up again, as subject or object. In a book, this would be heavy. In a lecture, it helps you: the first words are **the topic**.', 'Ce dont on parle est posé d’abord, puis repris par un pronom, sujet ou complément. Dans un livre, ce serait lourd. Dans un cours, cela vous aide : les premiers mots donnent **le thème**.'), {
        ex: [
          ['Le train, lui, il n’attend pas le soleil.', 'The train does not wait for the sun.'],
          ['Ce qu’il faut retenir, c’est la cause.', 'What you must remember is the cause.'],
          ['Les horaires, on en avait besoin partout.', 'Timetables were needed everywhere.'],
        ],
      }),
      mc(b('How would you write this sentence in a summary?', 'Comment écririez-vous cette phrase dans un résumé ?'), [
        'Les horloges des gares ne suivaient pas le soleil.',
        'Les horloges des gares, elles suivaient le soleil, elles.',
        'Le soleil ne se voyait pas sur les horloges des gares.',
        'Dans les gares, il y a des horloges, mais pas de soleil.',
      ], { fr: '« Les horloges des gares, elles, le soleil, elles ne le suivaient pas. »', explain: b('Put the pieces back in the order of written French: subject, verb, object. « Elles » and « le » disappear.', 'Remettez les morceaux dans l’ordre de l’écrit : sujet, verbe, complément. « Elles » et « le » disparaissent.') }),
      hear('Avant le train, chaque ville vivait à l’heure de son soleil. Entre Strasbourg et Brest, cela faisait presque cinquante minutes d’écart. D’ailleurs, si vous passez par Strasbourg, allez voir l’horloge de la cathédrale, c’est une merveille. Où en étais-je ? Oui : pas d’heure nationale, donc, avant le chemin de fer.', b('Which idea goes into your notes?', 'Quelle idée notez-vous ?'), [
        b('Each town had its own time', 'Chaque ville avait sa propre heure'),
        b('Strasbourg has a wonderful clock', 'Strasbourg possède une horloge superbe'),
        b('Brest was ahead of Strasbourg', 'Brest était en avance sur Strasbourg'),
        b('National time is older than trains', 'L’heure nationale est plus ancienne que le train'),
      ], { voice: 'm', explain: b('The clock is an aside, not a point of the lecture: listen, smile, put your pen down. « Où en étais-je ? » tells you to pick it up again.', 'L’horloge est une parenthèse, pas un point du cours : écoutez, souriez, posez le stylo. « Où en étais-je ? » vous dit de le reprendre.') }),
      ord(P.order, 'Autrement dit, chaque ville vivait à sa propre heure.', { tr: 'In other words, each town lived by its own time.' }),
      dict('Ce qu’il faut retenir, c’est que le train a créé un besoin nouveau.', { voice: 'm2' }),
      say('Excusez-moi, pourriez-vous répéter la deuxième date, s’il vous plaît ?', 'Excuse me, could you repeat the second date, please?', { tip: b('A precise question (« la deuxième date ») gets a precise answer. « Vous pouvez répéter ? » makes everyone lose time.', 'Une question précise (« la deuxième date ») obtient une réponse précise. « Vous pouvez répéter ? » fait perdre du temps à tous.') }),
    ],
    [
      b('Small words tell you what the lecturer is doing.', 'Les petits mots disent ce que le professeur est en train de faire.'),
      b('Wait a few seconds after a date: it may be corrected.', 'Attendez quelques secondes après une date : elle peut être corrigée.'),
      b('An anecdote is for listening, not for writing.', 'Une anecdote s’écoute, elle ne s’écrit pas.'),
    ],
    [['un amphithéâtre', b('a lecture hall', 'une grande salle de cours en gradins')], ['perdre le fil', b('to lose the thread', 'ne plus suivre')], ['figurez-vous', b('believe it or not', 'imaginez, c’est étonnant')], ['un écart', b('a gap, a difference', 'une différence entre deux mesures')], ['en clair', b('in plain words', 'pour le dire simplement')]],
  ),

  lesson(C, 2, ['take-useful-notes', 'prendre-des-notes-utiles'],
    b('Notes you can read again', 'Des notes que l’on peut relire'),
    b('Choose, shorten and arrange the page while the lecture goes on.', 'Choisir, abréger et organiser la page pendant que le cours continue.'),
    [b('Sort what you hear in a second', 'Trier ce que l’on entend en une seconde'), b('Build your own abbreviations', 'Créer ses propres abréviations'), b('Complete your notes with a classmate', 'Compléter ses notes avec un camarade')],
    13,
    [
      card(b('Not everything deserves the same ink', 'Tout ne mérite pas la même encre'), b('Nobody can write as fast as people speak. So decide what kind of information it is.', 'Personne n’écrit aussi vite que l’on parle. Décidez donc de quel type d’information il s’agit.'), {
        table: {
          head: [b('You hear…', 'Vous entendez…'), b('You write…', 'Vous écrivez…')],
          rows: [
            [b('a definition', 'une définition'), b('**every word**', '**mot à mot**')],
            [b('a cause, a consequence', 'une cause, une conséquence'), b('key words and an arrow', 'des mots clés et une flèche')],
            [b('an example', 'un exemple'), b('two words', 'deux mots')],
            [b('a date, a name', 'une date, un nom'), b('in the margin, saying what it refers to', 'dans la marge, en précisant à quoi cela correspond')],
            [b('a joke, a memory', 'une plaisanterie, un souvenir'), b('nothing', 'rien')],
          ],
        },
      }),
      sort(b('Word for word, in two words, or nothing?', 'Mot à mot, en deux mots, ou rien ?'), [b('word for word', 'mot à mot'), b('in two words', 'en deux mots'), b('nothing', 'rien')], [
        ['On appelle « heure légale » l’heure fixée par la loi.', 0],
        ['Un exemple parmi d’autres : les marchés de Bretagne.', 1],
        ['Figurez-vous que j’ai moi-même raté mon train hier.', 2],
        ['Prenons aussi le cas des usines de Lille.', 1],
        ['Je définis l’« heure locale » comme l’heure du soleil en un lieu donné.', 0],
        ['Il fait froid dans cette salle, non ?', 2],
      ]),
      hear('Alors, comment font les compagnies de chemin de fer ? Elles choisissent l’heure de Paris pour toutes les gares. Résultat : dans une même ville, vous avez l’heure de la gare et l’heure de l’église. Deux heures différentes, à trois cents mètres. Imaginez le nombre de rendez-vous manqués.', b('Which note is the best?', 'Quelle note est la meilleure ?'), [
        'gares = heure de Paris → 2 heures ds une ville',
        'gares = heure du soleil → 1 heure par ville',
        'églises = heure de Paris → rdv manqués',
        'Paris = 2 gares à 300 m → retards',
      ], { voice: 'm', explain: b('« Résultat » becomes an arrow. The missed appointments are only an illustration.', '« Résultat » devient une flèche. Les rendez-vous manqués ne sont qu’une illustration.') }),
      card(b('Shorten the end, keep the beginning', 'Abréger la fin, garder le début'), b('A good abbreviation follows a **rule**, so that you can read it again. Choose five rules and never change them during the year.', 'Une bonne abréviation suit une **règle** : c’est ce qui permet de la relire. Choisissez cinq règles et n’en changez plus de l’année.'), {
        table: {
          head: [b('Rule', 'Règle'), b('Example', 'Exemple')],
          rows: [
            [b('-tion becomes t°', '-tion devient t°'), 'unification : unificat°'],
            [b('-ment becomes mt', '-ment devient mt'), 'seulement : seulemt'],
            [b('-ique becomes q', '-ique devient q'), 'historique : historq'],
            [b('keep only a few consonants of common words', 'ne garder que quelques consonnes des mots courants'), 'toujours : tjs, nombreux : nbx'],
            [b('the key term of the lecture: its initials', 'le terme clé du cours : ses initiales'), 'chemin de fer : CF'],
          ],
        },
      }),
      pairs(b('Match each word with its short form.', 'Associez chaque mot à sa forme courte.'), [
        ['c’est-à-dire', 'càd'],
        ['toujours', 'tjs'],
        ['nombreux', 'nbx'],
        ['unification', 'unificat°'],
        ['par rapport à', 'p/r à'],
      ]),
      gap(b('Read the note, then complete the sentence: « avt CF : chq ville = heure du soleil → écarts nbx ».', 'Lisez la note, puis complétez la phrase : « avt CF : chq ville = heure du soleil → écarts nbx ».'), 'Avant l’___ du chemin de fer, chaque ville ___ à l’heure du soleil, ce qui ___ de nombreux écarts.', ['arrivée', 'vivait', 'créait'], {
        choices: [['arrivée', 'abandon', 'achat'], ['vivait', 'vivra', 'vivrait'], ['créait', 'évitait', 'cachait']],
        explain: b('The arrow means a consequence: « ce qui créait ». A note keeps the logic; you put back the verbs.', 'La flèche marque une conséquence : « ce qui créait ». La note garde la logique ; vous remettez les verbes.'),
      }),
      doc({ look: 'page', title: b('Transcript, twenty minutes later', 'Transcription, vingt minutes plus tard'), text: '« Et les trains, eux, ils partaient cinq minutes après l’heure affichée sur la façade de la gare. Alors attention, ce n’était pas de la négligence, c’était voulu : on laissait une petite marge aux voyageurs. Notez bien la raison, hein, parce qu’à l’examen on me donne toujours le chiffre, et jamais l’explication. »' },
        b('What must your note contain?', 'Que doit contenir votre note ?'), [
          b('The figure and its reason', 'Le chiffre et sa raison'),
          b('The figure and its date', 'Le chiffre et sa date'),
          b('The reason and an example', 'La raison et un exemple'),
          b('The date of the exam', 'La date de l’examen'),
        ], { explain: b('The lecturer has just told you what earns marks. For example: « trains : + 5 min / façade = marge pr voyageurs ».', 'L’enseignant vient de vous dire ce qui rapporte des points. Par exemple : « trains : + 5 min / façade = marge pr voyageurs ».') }),
      doc({ look: 'page', title: b('Kwame’s page', 'La page de Kwame'), text: 'Histoire, cours 4\n\n« Bon, on va commencer, la semaine dernière on avait vu comment le train a transfor… » (pas eu le temps)\n\n1891\n\n5 minutes !!!\n\nhorloge cathédrale Strasbourg = une merveille\n\n1911 (ou 1891 ?)' },
        b('What makes this page hard to use?', 'Qu’est-ce qui rend cette page difficile à utiliser ?'), [
          b('The figures have no explanation', 'Les chiffres ne sont pas expliqués'),
          b('The abbreviations are unclear', 'Les abréviations sont obscures'),
          b('The field of study is not given', 'La matière n’est pas indiquée'),
          b('The examples are too long', 'Les exemples sont trop longs'),
        ], { explain: b('« 1891 » alone means nothing three weeks later. Always note the event with the date: « 1891 : heure de Paris = heure légale ».', '« 1891 » seul ne veut plus rien dire trois semaines plus tard. Notez toujours l’événement avec la date : « 1891 : heure de Paris = heure légale ».') }),
      dlg(b('After the lecture', 'Après le cours'), b('Kwame and Inès compare their notes in the corridor.', 'Kwame et Inès comparent leurs notes dans le couloir.'), [['Kwame', 'm2'], ['Inès', 'f']], [
        [1, 'Alors, tu as réussi à tout suivre ?', 'So, did you manage to follow everything?'],
        [0, { options: ['Pas tout. J’ai décroché au moment des cinq minutes. Tu as noté la raison ?', 'Oui, je crois. Mais tu pourrais quand même me donner toutes tes notes ?', 'Non, rien du tout. De toute façon, il parle beaucoup trop vite pour tout le monde.'], explain: b('He says where he lost the thread and what he needs. It is easy to help him.', 'Il dit où il a perdu le fil et ce qu’il cherche. Il est facile de l’aider.') }],
        [1, 'Oui : c’était pour laisser une marge aux voyageurs.', 'Yes: it was to leave travellers some extra time.'],
        [0, { options: ['Ah, d’accord. Donc ce n’était pas un retard, c’était prévu.', 'Ah, d’accord. Donc les trains tombaient souvent en panne à cette époque.', 'Ah, d’accord. Donc on punissait les voyageurs en retard.'], explain: b('Rephrasing with « donc » lets the other person confirm, or correct you.', 'Reformuler avec « donc » permet à l’autre de confirmer, ou de vous corriger.') }],
        [1, 'Exactement. Moi, j’ai un trou pour 1911.', 'Exactly. As for me, I have a gap for 1911.'],
        [0, { options: ['C’est le passage à l’heure de Greenwich. L’heure de Paris, c’était en 1891.', 'C’est l’année où Paris a eu sa première gare, avec une grande horloge sur la façade.', 'C’est sûrement écrit quelque part dans le manuel, tu n’as qu’à chercher.'] }],
        [1, 'Parfait : à nous deux, on a tout.', 'Perfect, between us we have everything.'],
      ]),
      say('J’ai décroché au milieu du cours. Tu as noté la raison ?', 'I lost the thread halfway through the lecture. Did you write down the reason?'),
    ],
    [
      b('Definitions word for word, examples in two words, jokes not at all.', 'Les définitions mot à mot, les exemples en deux mots, les plaisanteries jamais.'),
      b('Five rules of abbreviation, always the same.', 'Cinq règles d’abréviation, toujours les mêmes.'),
      b('Note a date with its event, and a figure with its explanation.', 'Une date se note avec son événement, un chiffre avec son explication.'),
    ],
    [['abréger', b('to shorten', 'rendre plus court')], ['la marge', b('the margin; some leeway', 'le bord de la page ; un temps en plus')], ['la négligence', b('carelessness', 'le manque de soin')], ['avoir un trou', b('to have a gap (in one’s notes)', 'avoir oublié ou manqué une partie')], ['décrocher', b('to lose the thread, to tune out', 'arrêter de suivre')]],
  ),

  lesson(C, 3, ['from-notes-to-summary', 'des-notes-au-resume'],
    b('From the page to the summary', 'De la page au résumé'),
    b('Sort your notes, find the mechanism and write 80 to 120 clear words.', 'Trier ses notes, trouver le mécanisme et rédiger 80 à 120 mots clairs.'),
    [b('Find the central idea of a page of notes', 'Trouver l’idée centrale d’une page de notes'), b('Turn verbs into nouns', 'Transformer des verbes en noms'), b('Write a neutral, linked summary', 'Rédiger un résumé neutre et lié')],
    13,
    [
      card(b('The same evening, in twenty minutes', 'Le soir même, en vingt minutes'), b('Your memory still fills the gaps. Tomorrow, it will fill fewer. Three passes are enough.', 'Votre mémoire comble encore les trous. Demain, elle en comblera moins. Trois passages suffisent.'), {
        points: [
          b('**Sort**: cross out anecdotes, complete the blanks.', '**Trier** : barrez les anecdotes, complétez les espaces vides.'),
          b('**Link**: write in the margin « cause », « conséquence », « mais ».', '**Relier** : écrivez dans la marge « cause », « conséquence », « mais ».'),
          b('**Write**: one sentence for the central idea, then the steps that lead to it.', '**Rédiger** : une phrase pour l’idée centrale, puis les étapes qui y mènent.'),
        ],
      }),
      doc({ look: 'page', title: b('Inès’s page', 'La page d’Inès'), text: 'HIST. 4 : LE TRAIN ET L’HEURE\n\navt CF : chq ville = heure du soleil (Strasbourg, Brest : 50 min d’écart)\n\nCF → besoin d’horaires communs → heure de Paris ds ttes les gares\n→ 2 heures ds une même ville\n\ntrains : + 5 min p/r à la façade = marge pr voyageurs\n\nloi 1891 : heure de Paris = heure légale partout\nloi 1911 : heure de Greenwich\n\n!! technique → habitude → loi' },
        b('What is the central idea of the lecture?', 'Quelle est l’idée centrale du cours ?'), [
          b('The railway imposed a common time', 'Le chemin de fer a imposé une heure commune'),
          b('The law forced trains to be punctual', 'La loi a obligé les trains à être ponctuels'),
          b('Travellers used to miss their trains', 'Les voyageurs manquaient souvent leur train'),
          b('Paris had the most accurate clocks', 'Paris possédait les horloges les plus exactes'),
        ], { explain: b('Look at the last line, with its two exclamation marks: technology, habit, law. The railway first imposes a common time; the law only comes afterwards.', 'Regardez la dernière ligne, avec ses deux points d’exclamation : la technique, l’habitude, la loi. Le chemin de fer impose d’abord une heure commune ; la loi ne vient qu’ensuite.') }),
      sort(b('Keep it in the summary, or leave it out?', 'À garder dans le résumé, ou à laisser ?'), [b('keep', 'garder'), b('leave out', 'laisser')], [
        ['La loi de 1891 étend l’heure de Paris à tout le pays.', 0],
        ['L’horloge de Strasbourg mérite une visite.', 1],
        ['Les compagnies ont besoin d’horaires communs.', 0],
        ['L’enseignant a parlé plus vite que sa collègue.', 1],
        ['Deux heures différentes coexistent dans une même ville.', 0],
        ['Les étudiants confondent souvent les deux dates.', 1],
      ]),
      hear('Alors, qu’est-ce qu’on garde de tout cela ? Pas les dates, vous les retrouverez partout. On garde un mécanisme : une technique arrive, elle crée une habitude, et la loi vient seulement après. La semaine prochaine, nous verrons que le téléphone a suivi à peu près le même chemin.', b('What does the lecturer want you to remember?', 'Que faut-il retenir, selon le professeur ?'), [
        b('The law follows new habits', 'La loi suit les habitudes nouvelles'),
        b('Dates must be learnt by heart', 'Les dates doivent être apprises par cœur'),
        b('The law creates new technologies', 'La loi fait naître des techniques'),
        b('The telephone replaced the train', 'Le téléphone a remplacé le train'),
      ], { voice: 'm', explain: b('Never leave before the last three minutes: the lecturer often gives the skeleton of the whole class there.', 'Ne partez jamais avant les trois dernières minutes : le professeur y donne souvent le squelette de tout le cours.') }),
      card(b('Nouns save space', 'Les noms font gagner de la place'), b('In a summary, a verb often becomes a noun. The sentence can then say **one more thing**.', 'Dans un résumé, un verbe devient souvent un nom. La phrase peut alors dire **une chose de plus**.'), {
        ex: [
          ['Les gares adoptent l’heure de Paris.', 'The stations adopt Paris time.'],
          ['L’adoption de l’heure de Paris par les gares fait coexister deux heures dans une même ville.', 'The adoption of Paris time by the stations means that two times exist side by side in the same town.'],
          ['La disparition des heures locales se fait en quelques décennies.', 'Local times disappear within a few decades.'],
        ],
      }),
      gap(b('Turn the verbs in brackets into nouns.', 'Transformez les verbes entre parenthèses en noms.'), 'L’___ (arriver) du train exige des horaires communs. L’___ (unifier) de l’heure facilite la ___ (circuler) des voyageurs, mais elle entraîne la ___ (disparaître) des usages locaux.', ['arrivée', 'unification', 'circulation', 'disparition']),
      ord(P.order, 'La loi ne fait que confirmer une habitude déjà installée.', { tr: 'The law only confirms a habit that is already established.' }),
      mc(b('Which first sentence suits the summary?', 'Quelle première phrase convient au résumé ?'), [
        'Le cours montre comment le chemin de fer a conduit la France à adopter une heure unique.',
        'Dans ce cours très intéressant, le professeur nous a parlé des trains, des gares et des horloges.',
        'Bon, alors avant le train, chaque ville, elle vivait à sa propre heure, et ça posait des problèmes.',
        'Je pense que l’heure unique est une bonne chose, car il faut bien arriver à l’heure à la gare.',
      ], { explain: b('One sentence, the whole idea, no « je », no opinion, no list of topics.', 'Une phrase, toute l’idée, pas de « je », pas d’avis, pas de liste de thèmes.') }),
      write(b('Your summary (80 to 120 words)', 'Votre résumé (80 à 120 mots)'), b('From Inès’s page, write the summary of the lecture for a classmate who was ill. Present tense, no opinion, full sentences.', 'À partir de la page d’Inès, rédigez le résumé du cours pour une camarade malade. Au présent, sans avis personnel, avec des phrases complètes.'), 80, 120, [
        b('The central idea in the first sentence', 'L’idée centrale dès la première phrase'),
        b('The steps in order, with logical links', 'Les étapes dans l’ordre, avec des liens logiques'),
        b('The two dates, each with its event', 'Les deux dates, chacune avec son événement'),
        b('At least two nouns made from verbs', 'Au moins deux noms formés à partir de verbes'),
      ], 'Le cours montre comment le chemin de fer a conduit la France à adopter une heure unique. À l’origine, chaque ville vit à l’heure du soleil, ce qui crée de grands écarts d’une région à l’autre. L’arrivée du train exige des horaires communs : les compagnies imposent donc l’heure de Paris dans toutes les gares, si bien que deux heures coexistent parfois dans une même ville. La loi de 1891 étend l’heure de Paris à l’ensemble du pays, avant le passage à l’heure de Greenwich en 1911. L’exemple révèle un mécanisme : une technique crée une habitude, que la loi ne fait ensuite que confirmer.', {
        phrases: ['Le cours montre comment…', 'À l’origine, …', '…, si bien que…', 'L’exemple révèle…'],
        modelNote: b('The five minutes have gone: a true detail, but not a step of the reasoning.', 'Les cinq minutes ont disparu : un détail exact, mais pas une étape du raisonnement.'),
      }),
      tip(b('Write tomorrow’s question today', 'Écrire aujourd’hui la question de demain'), b('Under your summary, write one question that the examiner could ask, for example: « En quoi le train a-t-il changé le rapport au temps ? » Before the exam, you will revise with questions, not with pages.', 'Sous votre résumé, écrivez une question que l’examinateur pourrait poser, par exemple : « En quoi le train a-t-il changé le rapport au temps ? » Avant l’examen, vous réviserez avec des questions, pas avec des pages.')),
    ],
    [
      b('Sort, link, write, the same evening.', 'Trier, relier, rédiger, le soir même.'),
      b('The central idea first, then the steps.', 'L’idée centrale d’abord, puis les étapes.'),
      b('A summary has no « je », no anecdote and no opinion.', 'Un résumé ne contient ni « je », ni anecdote, ni avis.'),
    ],
    [['combler', b('to fill', 'remplir un vide')], ['coexister', b('to exist side by side', 'exister en même temps')], ['étendre', b('to extend', 'appliquer à un espace plus grand')], ['si bien que', b('so that, with the result that', 'ce qui a pour conséquence que')], ['une étape', b('a step, a stage', 'une partie d’un parcours')]],
  ),
];

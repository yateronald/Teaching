import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'With AQA and Pearson Edexcel, the new GCSE French, examined since summer 2026, asks you to do two things that surprise many students: write down sentences you hear, and read a short text aloud. Both use the same skill: linking French sounds to French spelling. This course is for students aged 14 to 16. You practise silent endings, liaisons, nasal vowels and the spellings of the « é » sound, then you do dictations and read aloud. The rules of both boards were checked on their official websites in December 2026. Ask your teacher which board you take.',
    'Avec AQA et Pearson Edexcel, le nouveau GCSE de français, passé pour la première fois à l’été 2026, demande deux choses qui surprennent souvent : écrire des phrases que l’on entend et lire un court texte à voix haute. C’est la même compétence : relier les sons du français à leur orthographe. Ce cours s’adresse aux élèves de 14 à 16 ans. Vous travaillez les lettres muettes, les liaisons, les voyelles nasales et le son « é », puis la dictée et la lecture. Les règles ont été vérifiées sur les sites officiels en décembre 2026. Demandez à votre professeur quel examen vous passez.',
  ),
  outcomes: [
    b('Know which final letters are silent and which are heard', 'Savoir quelles lettres finales sont muettes et lesquelles s’entendent'),
    b('Choose between -é, -er and -ez without hesitating', 'Choisir entre -é, -er et -ez sans hésiter'),
    b('Use three listenings to write a sentence correctly', 'Utiliser trois écoutes pour écrire une phrase juste'),
    b('Prepare a text, read it aloud and answer questions about it', 'Préparer un texte, le lire à voix haute et répondre aux questions'),
  ],
};

const C = 'gcse-dictation-reading';
export default [
  lesson(C, 1, ['french-sounds-and-spellings', 'les-sons-et-leur-orthographe'],
    b('Sounds and spellings', 'Les sons et leur orthographe'),
    b('Silent endings, the « é » sound and the nasal vowels: three habits that help everywhere.', 'Les lettres muettes, le son « é » et les voyelles nasales : trois réflexes utiles partout.'),
    [b('Write the letters that you do not hear', 'Écrire aussi les lettres que l’on n’entend pas'), b('Spell the « é » sound', 'Écrire le son « é »'), b('Tell an, on and in apart', 'Distinguer an, on et in')],
    13,
    [
      exam(b('Two tasks, one skill', 'Deux épreuves, une compétence'), b('The dictation is in the listening paper. Reading aloud is in the speaking test. « Foundation » and « Higher » are the two levels of the exam.', 'La dictée fait partie de l’épreuve d’écoute. La lecture à voix haute fait partie de l’oral. « Foundation » et « Higher » sont les deux niveaux de l’examen.'), {
        table: {
          head: [b('Task', 'Épreuve'), 'AQA', 'Pearson Edexcel'],
          rows: [
            [b('Dictation', 'Dictée'), b('At least 20 words (Foundation) or 30 (Higher). Each sentence is heard three times.', 'Au moins 20 mots (Foundation) ou 30 (Higher). Chaque phrase est lue trois fois.'), b('10 marks. Each extract is heard three times.', '10 points. Chaque extrait est lu trois fois.')],
            [b('Reading aloud', 'Lecture à voix haute'), b('At least 35 words (Foundation) or 50 (Higher), then four questions', 'Au moins 35 mots (Foundation) ou 50 (Higher), puis quatre questions'), b('35 to 40 words (Foundation) or 50 to 55 (Higher), then two questions', '35 à 40 mots (Foundation) ou 50 à 55 (Higher), puis deux questions')],
          ],
        },
      }),
      card(b('The letters you do not hear', 'Les lettres que l’on n’entend pas'), b('At the end of a French word, **d, p, s, t, x** and **z** are usually silent. So is the **-ent** of a verb after **ils** or **elles**. The letters **c, f, l** and **r** are often heard, but the **r** of the ending **-er** is usually silent: jouer, premier, papier. You hear it in a few words, such as « hiver » and « mer ».', 'À la fin d’un mot français, **d, p, s, t, x** et **z** sont le plus souvent muets. La terminaison **-ent** d’un verbe après **ils** ou **elles** est muette aussi. Les lettres **c, f, l** et **r** s’entendent souvent, mais le **r** de la terminaison **-er** est le plus souvent muet : jouer, premier, papier. On l’entend dans quelques mots, comme « hiver » et « mer ».'), {
        ex: [
          ['Il est petit, elle est petite.', b('He is small, she is small. (You hear the t only in « petite ».)', 'On entend le t seulement dans « petite ».')],
          ['Mes parents parlent trop vite.', b('My parents speak too fast. (s, -ent and p are silent.)', 'Les lettres s, -ent et p sont muettes.')],
          ['Je pars avec mon sac neuf.', b('I am leaving with my new bag. (c and f are heard.)', 'On entend le c et le f.')],
        ],
      }),
      mc(b('In which word do you hear the last letter?', 'Dans quel mot entend-on la dernière lettre ?'), ['avril', 'beaucoup', 'toujours', 'souvent'], { explain: b('The l of « avril » is heard. The p, the s and the t of the other words are silent.', 'On entend le l de « avril ». Le p, le s et le t des autres mots sont muets.') }),
      sort(b('Is the last letter heard or silent?', 'La dernière lettre : on l’entend ou elle est muette ?'), [b('heard', 'on l’entend'), b('silent', 'muette')], [
        ['avec', 0],
        ['froid', 1],
        ['hiver', 0],
        ['trop', 1],
        ['sportif', 0],
        ['jamais', 1],
        ['cheval', 0],
        ['deux', 1],
      ], { explain: b('c, f, l and r are often heard. d, p, s, t, x and z are usually silent.', 'c, f, l et r s’entendent souvent. d, p, s, t, x et z sont le plus souvent muets.') }),
      card(b('One sound, three endings: -é, -er, -ez', 'Un son, trois terminaisons : -é, -er, -ez'), b('Your ear cannot choose, because the three endings sound the same. Look at **the word before**.', 'L’oreille ne peut pas choisir, car les trois terminaisons se prononcent de la même façon. Regardez **le mot d’avant**.'), {
        points: [
          b('After **avoir** or **être**: **-é**. J’ai regardé.', 'Après **avoir** ou **être** : **-é**. J’ai regardé.'),
          b('After another verb, or after **à, de, pour**: **-er**. J’aime regarder.', 'Après un autre verbe, ou après **à, de, pour** : **-er**. J’aime regarder.'),
          b('When **vous** is the subject: **-ez**. Vous parlez. But: Je voudrais vous parler.', 'Quand **vous** est le sujet : **-ez**. Vous parlez. Mais : Je voudrais vous parler.'),
        ],
      }),
      gap(P.spelling, 'Hier, j’ai ___ au football. Ce soir, je vais ___ avec mon frère. Et vous, à quoi est-ce que vous ___ ?', ['joué', 'jouer', 'jouez'], {
        choices: [['joué', 'jouer', 'jouez'], ['jouer', 'joué', 'jouez'], ['jouez', 'jouer', 'joué']],
        tr: 'Yesterday I played football. Tonight I am going to play with my brother. And you, what do you play?',
        explain: b('j’ai + -é, je vais + -er, vous + -ez.', 'j’ai + -é, je vais + -er, vous + -ez.'),
      }),
      card(b('The nasal vowels', 'Les voyelles nasales'), b('The air goes through your nose and you **do not say the n**. The word **un** is nasal too: many French people say it like « in ». Before **b** and **p**, the n is almost always written **m**: le temps, combien, simple. One exception: un bonbon.', 'L’air passe par le nez et **on ne dit pas le n**. Le mot **un** est nasal aussi : beaucoup de Français le disent comme « in ». Devant **b** et **p**, on écrit presque toujours **m** : le temps, combien, simple. Une exception : un bonbon.'), {
        table: {
          head: [b('Sound', 'Son'), b('Spellings', 'On écrit'), b('Words', 'Mots')],
          rows: [
            ['an', 'an, am, en, em', 'blanc, jambe, dent, temps'],
            ['on', 'on, om', 'bon, nombre'],
            ['in', 'in, im, ain', 'matin, simple, pain'],
          ],
        },
      }),
      hear('Le matin, je prends un grand bol de lait et du pain avec de la confiture. Mon frère Nathan mange toujours une orange. On part ensemble à huit heures, parce que le collège est loin de la maison.', b('What does Nathan eat?', 'Que mange Nathan ?'), [
        b('An orange', 'Une orange'),
        b('Some bread', 'Du pain'),
        b('Some jam', 'De la confiture'),
        b('A croissant', 'Un croissant'),
      ], { voice: 'm', explain: b('« Mon frère Nathan mange toujours une orange. » The bread and the jam are for the speaker.', '« Mon frère Nathan mange toujours une orange. » Le pain et la confiture sont pour celui qui parle.') }),
      gap(P.spelling, 'Le ___, je mange du ___ avec de la ___. Dehors, il fait un ___ magnifique.', ['matin', 'pain', 'confiture', 'temps'], {
        choices: [['matin', 'matain', 'maten'], ['pain', 'pin', 'pan'], ['confiture', 'comfiture', 'canfiture'], ['temps', 'tant', 'tamps']],
        tr: 'In the morning I eat bread with jam. Outside, the weather is magnificent.',
        explain: b('« le pin » is a tree and « tant » means « so much »: the sound is the same, so the meaning decides.', '« le pin » est un arbre et « tant » veut dire « tellement » : le son est le même, c’est donc le sens qui décide.'),
      }),
      dict('Mes cousins mangent souvent du pain blanc.', { voice: 'f', hint: b('The subject is plural. Think about the end of the verb.', 'Le sujet est au pluriel. Pensez à la fin du verbe.') }),
      say('Le matin, mon cousin prend un grand bol de lait chaud.', 'In the morning, my cousin has a big bowl of hot milk.', { tip: b('Six nasal vowels: matin, mon, cousin, prend, un, grand. Do not say the n.', 'Six voyelles nasales : matin, mon, cousin, prend, un, grand. Ne dites pas le n.') }),
    ],
    [
      b('Final d, p, s, t, x and z are usually silent. So is -ent after ils and elles.', 'À la fin d’un mot, d, p, s, t, x et z sont le plus souvent muets. La terminaison -ent après ils et elles aussi.'),
      b('For the « é » sound, look at the word before.', 'Pour le son « é », regardez le mot d’avant.'),
      b('Before b and p, n almost always becomes m.', 'Devant b et p, n devient presque toujours m.'),
    ],
    [['le temps', b('the weather, the time', 'la météo, ou la durée')], ['combien', b('how much, how many', 'quel nombre, quel prix')], ['neuf', b('brand new', 'qui n’a pas encore servi')], ['toujours', b('always', 'tout le temps')], ['ensemble', b('together', 'l’un avec l’autre')]],
  ),

  lesson(C, 2, ['dictation-in-three-listenings', 'la-dictee-en-trois-ecoutes'],
    b('The dictation, step by step', 'La dictée, étape par étape'),
    b('Give each listening one job, catch the liaisons and check the small words.', 'Donner un rôle à chaque écoute, repérer les liaisons et vérifier les petits mots.'),
    [b('Use the three listenings well', 'Bien utiliser les trois écoutes'), b('Recognise a liaison', 'Reconnaître une liaison'), b('Check words that sound alike', 'Vérifier les mots que l’on confond à l’oreille')],
    13,
    [
      card(b('Three listenings, three jobs', 'Trois écoutes, trois rôles'), b('AQA plays the whole sentence, then short parts, then the whole sentence again. With Pearson Edexcel you also hear each extract three times. The same method works for both.', 'Avec AQA, on entend la phrase entière, puis de petits morceaux, puis de nouveau la phrase entière. Avec Pearson Edexcel, on entend aussi chaque extrait trois fois. La même méthode marche pour les deux.'), {
        points: [
          b('**First time: understand.** Who? What? When? Write nothing, or only the first letters.', '**Première fois : comprendre.** Qui ? Quoi ? Quand ? N’écrivez rien, ou seulement les premières lettres.'),
          b('**Second time: write.** Leave no space empty.', '**Deuxième fois : écrire.** Ne laissez pas de blanc.'),
          b('**Third time: check.** Plurals, verb endings, accents.', '**Troisième fois : vérifier.** Les pluriels, les terminaisons des verbes, les accents.'),
        ],
      }),
      card(b('The liaison: a silent letter wakes up', 'La liaison : une lettre muette se réveille'), b('Before a vowel or a silent h, a final letter can be heard. **s** and **x** sound like **z**. **t** and **d** sound like **t**. **n** sounds like **n**. Always write the letter of the word, never the sound: « les amis », not « les zamis ».', 'Devant une voyelle ou un h muet, une lettre finale peut s’entendre. **s** et **x** font le son **z**. **t** et **d** font le son **t**. **n** fait le son **n**. Écrivez toujours la lettre du mot, jamais le son : « les amis », pas « les zamis ».'), {
        ex: [
          ['Nous avons deux enfants.', 'We have two children.'],
          ['On a un petit appartement.', 'We have a small flat.'],
          ['C’est un grand hôtel.', 'It is a big hotel.'],
        ],
      }),
      mc(b('You hear « lé-zé-lèv ». What do you write?', 'Vous entendez « lé-zé-lèv ». Qu’écrivez-vous ?'), ['les élèves', 'les zélèves', 'les élève', 'lait élèves'], { explain: b('The z sound is the s of « les ». This « les » also tells you that the noun is plural: élèves, with an s.', 'Le son z, c’est le s de « les ». Ce « les » annonce aussi un nom au pluriel : élèves, avec un s.') }),
      dict('Les élèves arrivent à deux heures.', { voice: 'm', hint: b('Two liaisons: one after « les », one after « deux ».', 'Deux liaisons : une après « les », une après « deux ».') }),
      card(b('Small words that sound alike', 'Les petits mots que l’on confond à l’oreille'), b('Replace the word in your head. If the sentence still works, you have the right spelling.', 'Remplacez le mot dans votre tête. Si la phrase marche encore, vous avez la bonne orthographe.'), {
        table: {
          head: [b('Words', 'Mots'), b('Test', 'Test'), b('Example', 'Exemple')],
          rows: [
            ['a, à', b('You can say « avait »: a', 'On peut dire « avait » : a'), 'Il a un chien. Il va à Nice.'],
            ['est, et', b('You can say « était »: est', 'On peut dire « était » : est'), 'Elle est grande et sportive.'],
            ['sont, son', b('You can say « étaient »: sont', 'On peut dire « étaient » : sont'), 'Ils sont chez son père.'],
            ['ou, où', b('You can say « ou bien »: ou', 'On peut dire « ou bien » : ou'), 'Où vas-tu ? Au parc ou au cinéma ?'],
          ],
        },
      }),
      gap(P.word, 'Mon frère ___ quinze ans ___ il adore le sport. Le samedi, il va ___ la piscine. Ses amis ___ très sympas.', ['a', 'et', 'à', 'sont'], {
        choices: [['a', 'à', 'as'], ['et', 'est', 'es'], ['à', 'a', 'as'], ['sont', 'son', 'sons']],
        tr: 'My brother is fifteen and he loves sport. On Saturdays he goes to the swimming pool. His friends are very nice.',
        explain: b('« Il avait quinze ans » works: a. « Ses amis étaient sympas » works: sont.', '« Il avait quinze ans » marche : a. « Ses amis étaient sympas » marche : sont.'),
      }),
      hear('Salut, c’est Inès ! Mes cousines arrivent ce soir à sept heures. Elles sont belges et elles adorent le sport. Demain matin, on va visiter le musée et, l’après-midi, on va nager. Tu viens avec nous ?', b('When is Inès going swimming?', 'Quand Inès va-t-elle nager ?'), [
        b('Tomorrow afternoon', 'Demain après-midi'),
        b('Tomorrow morning', 'Demain matin'),
        b('This evening at seven', 'Ce soir à sept heures'),
        b('Tomorrow evening', 'Demain soir'),
      ], { voice: 'f2', explain: b('« Demain matin, on va visiter le musée et, l’après-midi, on va nager. » Did you hear the liaison in « elles adorent »? It tells you the verb is plural.', '« Demain matin, on va visiter le musée et, l’après-midi, on va nager. » Avez-vous entendu la liaison dans « elles adorent » ? Elle montre que le verbe est au pluriel.') }),
      trap(b('A word you have never seen', 'Un mot jamais vu'), b('In the AQA dictation, two words come from outside the vocabulary list. Do not stop. Cut the word into small pieces and write each sound with a spelling you know: **pa-ra-pluie**. An empty space earns nothing; a word written as it sounds may earn something.', 'Dans la dictée d’AQA, deux mots ne sont pas dans la liste de vocabulaire. Ne vous arrêtez pas. Coupez le mot en petits morceaux et écrivez chaque son avec une orthographe que vous connaissez : **pa-ra-pluie**. Un blanc ne rapporte rien ; un mot écrit comme il se prononce peut rapporter quelque chose.')),
      dict('Ma sœur a un petit chien noir et blanc.', { voice: 'f2', hint: b('Two small words to check: « a » and « et ».', 'Deux petits mots à vérifier : « a » et « et ».') }),
      mc(b('You check your work. Which sentence has no mistake?', 'Vous vous relisez. Quelle phrase est sans faute ?'), ['Mes amies sont gentilles.', 'Mes amies son gentilles.', 'Mes amie sont gentilles.', 'Mes amies sont gentils.'], { explain: b('« Mes » asks for an s at the end of the noun, « étaient » works so it is « sont », and the adjective is feminine plural.', '« Mes » demande un s à la fin du nom, « étaient » marche, donc c’est « sont », et l’adjectif est au féminin pluriel.') }),
      dict('Pendant les vacances, ils vont nager dans un grand lac.', { voice: 'm2', hint: b('« vont » + verb: which ending?', '« vont » + verbe : quelle terminaison ?') }),
    ],
    [
      b('Understand, write, check: one job for each listening.', 'Comprendre, écrire, vérifier : un rôle pour chaque écoute.'),
      b('A z sound between two words is nearly always an s or an x (but: chez elle).', 'Un son z entre deux mots, c’est presque toujours un s ou un x (mais : chez elle).'),
      b('Test small words: avait, était, étaient, ou bien.', 'Testez les petits mots : avait, était, étaient, ou bien.'),
    ],
    [['une dictée', b('a dictation', 'texte que quelqu’un lit et que l’on écrit')], ['un élève', b('a pupil', 'enfant ou jeune qui va à l’école')], ['nager', b('to swim', 'avancer dans l’eau')], ['pendant', b('during', 'au cours de')], ['un lac', b('a lake', 'grande étendue d’eau dans les terres')]],
  ),

  lesson(C, 3, ['reading-aloud', 'lire-a-voix-haute'],
    b('Reading aloud', 'Lire à voix haute'),
    b('Prepare the text, say the difficult letters well, then answer the questions.', 'Préparer le texte, bien dire les lettres difficiles, puis répondre aux questions.'),
    [b('Prepare a text in a few minutes', 'Préparer un texte en quelques minutes'), b('Pronounce the difficult groups of letters', 'Prononcer les groupes de lettres difficiles'), b('Answer with a reason and a detail', 'Répondre avec une raison et un détail')],
    13,
    [
      card(b('Prepare the text', 'Préparer le texte'), b('You have **15 minutes** to prepare the whole speaking test, so keep four or five for the text. With AQA you prepare in silence. With Pearson Edexcel, the last minute is in the exam room and you may practise aloud. Ask your teacher where you may write your notes.', 'Vous avez **15 minutes** pour préparer tout l’oral : gardez-en quatre ou cinq pour le texte. Avec AQA, on prépare en silence. Avec Pearson Edexcel, la dernière minute se passe dans la salle d’examen et on peut s’entraîner à voix haute. Demandez à votre professeur où vous pouvez écrire vos notes.'), {
        points: [
          b('Find the **silent letters**.', 'Repérez les **lettres muettes**.'),
          b('Find the **liaisons**.', 'Repérez les **liaisons**.'),
          b('Breathe at the **commas** and **full stops**, not in the middle of a group of words.', 'Respirez aux **virgules** et aux **points**, pas au milieu d’un groupe de mots.'),
          b('Say the two or three hardest words in your head, slowly.', 'Dites dans votre tête, lentement, les deux ou trois mots les plus difficiles.'),
        ],
      }),
      card(b('Letters that trick English readers', 'Les lettres pièges'), b('Learn one word for each line. It will help you with almost all the others.', 'Retenez un mot par ligne. Il vous aidera pour presque tous les autres.'), {
        table: {
          head: [b('Letters', 'Lettres'), b('Say', 'On dit'), b('Words', 'Mots')],
          rows: [
            ['ch', b('sh, as in shop', 'comme « sh » en anglais, jamais « tch »'), 'chat, dimanche'],
            ['qu', b('k, with no w', '« k », sans « w »'), 'qui, musique'],
            ['th', b('t', '« t »'), 'théâtre, maths'],
            ['gn', b('ny, as in canyon', '« n » et « y » ensemble'), 'gagner, montagne'],
            ['ille', b('ee + y', '« i » et « y »'), 'famille, billet'],
            ['tion', b('see-on, said quickly', '« sion »'), 'natation, pollution'],
            ['oi', b('wa', '« oua »'), 'moi, soir'],
            ['h', b('nothing', 'rien'), 'hôtel, hiver'],
          ],
        },
      }),
      pairs(b('Find the word with the same difficult letters.', 'Trouvez le mot qui a les mêmes lettres difficiles.'), [
        ['fille', 'juillet'],
        ['gagner', 'montagne'],
        ['voiture', 'soir'],
        ['chercher', 'dimanche'],
        ['musique', 'quinze'],
      ], true),
      mc(b('In one of these words, « ille » is said with a real l. Which one?', 'Dans un de ces mots, « ille » se dit avec un vrai l. Lequel ?'), ['la ville', 'la famille', 'la fille', 'la cheville'], { explain: b('« ville », « mille » and « tranquille » are the exceptions to remember.', '« ville », « mille » et « tranquille » sont les exceptions à retenir.') }),
      say('Tu as vu Lucas ? Il joue toujours dans la rue.', 'Have you seen Lucas? He always plays in the street.', { tip: b('For the u of « tu », say « ee » and round your lips. For « ou », say « oo ».', 'Pour le u de « tu », dites « i » et arrondissez les lèvres. Pour « ou », dites le son de « loup ».') }),
      mc(b('Which liaisons must you make?', 'Quelles liaisons faut-il faire ?'), [
        b('mes amis, deux animaux', 'mes amis, deux animaux'),
        b('amis ont, ont deux', 'amis ont, ont deux'),
        b('only « ont deux »', 'seulement « ont deux »'),
        b('none in this sentence', 'aucune dans cette phrase'),
      ], { fr: 'Mes amis ont deux animaux.', explain: b('After « mes » and after « deux », the liaison is compulsory before a vowel. You hear a z both times.', 'Après « mes » et après « deux », la liaison est obligatoire devant une voyelle. On entend un z les deux fois.') }),
      say('Dans ma ville, il y a un grand parc. Le samedi matin, mes amis et moi jouons au tennis. Ma sœur préfère la natation. Après, nous mangeons en famille. C’est toujours un très bon moment.', 'In my town there is a big park. On Saturday mornings, my friends and I play tennis. My sister prefers swimming. Afterwards, we eat as a family. We always have a very good time.', { prompt: b('Prepare this text for two minutes, then read it aloud.', 'Préparez ce texte pendant deux minutes, puis lisez-le à voix haute.'), tip: b('Watch out for « ville » and « famille », « mes amis », « natation », and the -ons endings.', 'Attention à « ville » et « famille », à « mes amis », à « natation » et aux terminaisons en -ons.') }),
      card(b('After the text: the questions', 'Après le texte : les questions'), b('The questions are linked to the subject of the text. You do not know them before. Never stop after one word: **answer, reason, detail**.', 'Les questions sont liées au sujet du texte. Vous ne les connaissez pas à l’avance. Ne vous arrêtez jamais après un mot : **réponse, raison, détail**.'), {
        ex: [
          ['Oui, j’aime beaucoup le sport.', b('Yes, I like sport a lot. (answer)', 'la réponse')],
          ['Parce que c’est bon pour le moral.', b('Because it is good for your mood. (reason)', 'la raison')],
          ['Je joue au badminton le mardi.', b('I play badminton on Tuesdays. (detail)', 'le détail')],
        ],
      }),
      hear('Moi, je préfère les sports d’équipe, parce que c’est plus amusant. Je joue au basket le mercredi avec mes copains. Par contre, je n’aime pas beaucoup courir, surtout en hiver, quand il fait froid.', b('Why does he prefer team sports?', 'Pourquoi préfère-t-il les sports d’équipe ?'), [
        b('They are more fun', 'C’est plus amusant'),
        b('They are easier', 'C’est plus facile'),
        b('He is good at running', 'Il court très bien'),
        b('He can play indoors', 'Il peut jouer à l’intérieur'),
      ], { voice: 'm2', explain: b('He gives an answer, a reason and a detail: « Je préfère… parce que… Je joue… ».', 'Il donne une réponse, une raison et un détail : « Je préfère… parce que… Je joue… ».') }),
      dlg(b('Your turn to answer', 'À vous de répondre'), b('The teacher asks you questions after your reading.', 'La professeure vous pose des questions après votre lecture.'), [['Vous', 'm'], ['La professeure', 'f2']], [
        [1, 'Merci. Qu’est-ce que tu fais le week-end ?', 'Thank you. What do you do at the weekend?'],
        [0, { options: ['Le samedi, je fais du vélo avec mon père, parce que j’aime être dehors.', 'Le samedi et le dimanche, parce que le collège est fermé ces deux jours-là.', 'Oui, j’aime beaucoup le week-end, parce que je n’ai pas cours.'], explain: b('The question asks for an activity: « je fais du vélo ». The detail and the reason come in the same sentence.', 'La question porte sur une activité : « je fais du vélo ». Le détail et la raison viennent dans la même phrase.') }],
        [1, 'Quel sport est-ce que tu n’aimes pas ?', 'Which sport do you not like?'],
        [0, { options: ['Je n’aime pas la boxe. À mon avis, c’est trop dangereux.', 'J’aime tous les sports avec un ballon.', 'Je n’aime pas ma chambre, elle est petite.'], explain: b('The question has « ne… pas »: you must talk about something you do not like.', 'La question contient « ne… pas » : il faut parler de quelque chose que vous n’aimez pas.') }],
        [1, 'Avec qui est-ce que tu passes tes vacances ?', 'Who do you spend your holidays with?'],
        [0, { options: ['Avec ma famille. Nous allons souvent chez ma tante, au bord de la mer.', 'En août, pendant deux semaines, parce que mes parents ne travaillent pas.', 'À la mer, dans un petit hôtel. Il y a une piscine et un grand jardin.'], explain: b('« Avec qui » asks for a person, not for a date or a place.', '« Avec qui » demande une personne, pas une date ni un lieu.') }],
        [1, 'Très bien, merci.', 'Very good, thank you.'],
      ]),
      ord(P.order, 'Je préfère la natation parce que c’est moins fatigant.', { tr: 'I prefer swimming because it is less tiring.' }),
    ],
    [
      b('Prepare: silent letters, liaisons, places to breathe.', 'Préparer : les lettres muettes, les liaisons, les pauses.'),
      b('ville, mille and tranquille keep their l.', 'ville, mille et tranquille gardent leur l.'),
      b('Answer, reason, detail.', 'Réponse, raison, détail.'),
    ],
    [['la natation', b('swimming', 'le sport où l’on nage')], ['gagner', b('to win', 'être le premier')], ['un sport d’équipe', b('a team sport', 'un sport où l’on joue à plusieurs')], ['dehors', b('outside', 'pas dans la maison')], ['fatigant', b('tiring', 'qui fatigue')]],
  ),
];

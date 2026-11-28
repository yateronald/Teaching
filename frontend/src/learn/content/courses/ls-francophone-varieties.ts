import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French shifts rhythm, numbers, vocabulary, and melody as you travel from Montréal and Québec City to Brussels, Geneva, Dakar, and Abidjan. This B2 listening-comprehension course trains you to decode regional transcripts, phonetic cues like Québec affrication, Belgian and Swiss numbers (septante, huitante, nonante), and African Francophone idioms without losing the thread.',
    'Le français change de rythme, de nombres, de lexique et de mélodie entre Montréal, Québec, Bruxelles, Genève, Dakar et Abidjan. Ce cours de compréhension B2 entraîne votre oreille et votre œil à décoder marqueurs régionaux, affrication québécoise, numération belge et suisse (septante, huitante, nonante) et tournures d’Afrique francophone sans perdre le fil.',
  ),
  outcomes: [
    b('Decode Québec discourse markers, affrication [ts]/[dz] and -tu questions in rapid exchanges', 'Décoder les marqueurs québécois, l’affrication [ts]/[dz] et la particule -tu à l’oral rapide'),
    b('Process septante, huitante, nonante and Belgian or Swiss turns of phrase instantly', 'Comprendre sans calculer septante, huitante, nonante et les tournures belges et suisses'),
    b('Follow West, Central and North African syllable-timed cadences and everyday expressions', 'Suivre le rythme syllabique net et les expressions d’Afrique subsaharienne et du Maghreb'),
    b('Synthesise multi-accent Francophone broadcasts and respond in the appropriate register', 'Synthétiser des échanges francophones variés et réagir avec justesse selon la situation'),
  ],
};

const C = 'ls-francophone-varieties';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['quebec-french-rhythm-markers', 'francais-quebecois-rythme-et-marqueurs'],
    b('Québec rhythms, affrication & markers', 'Québec : rythme, affrication et marqueurs'),
    b('Recognise Québec affrication, the -tu question tag, and key conversational connectors.', 'Reconnaître l’affrication québécoise, la particule -tu et les charnières de l’oral.'),
    [
      b('Spot [ts] and [dz] affrication before i and u (tu dis → tsu dzi)', 'Repérer l’affrication de t/d devant i et u (tu dis → tsu dzi)'),
      b('Decode fait que, mettons, pantoute, ben correct and -tu questions', 'Décoder fait que, mettons, pantoute, ben correct et les questions en -tu'),
      b('Distinguish Québec everyday words from metropolitan equivalents', 'Relier le lexique courant du Québec à son équivalent standard'),
    ],
    13,
    [
      culture(
        b('What changes your ear in Québec?', 'Ce qui surprend l’oreille au Québec'),
        b(
          'Two phonetic habits and four connectors explain 80 % of fast Montréal speech. First, **affrication**: **t** and **d** before **i, u, y** add a crisp hiss—*petit* sounds like [pətsi] and *tu dis* like [tsydzi]. Second, the **-tu** particle turns any statement into a yes/no question: **C’est-tu loin ?** (Is it far?). Connectors like **fait que** (so), **mettons** (say / for example), **pantoute** (not at all), and **c’est ben correct** (that’s totally fine) glue sentences together.',
          'Deux réflexes phonétiques et quatre charnières expliquent l’essentiel de l’oral montréalais. D’abord, l’**affrication** : **t** et **d** devant **i, u, y** s’accompagnent d’un léger sifflement — *petit* sonne [pətsi] et *tu dis* sonne [tsydzi]. Ensuite, la particule **-tu** transforme une phrase en question fermée : **C’est-tu loin ?**. Enfin, **fait que** (donc), **mettons** (disons), **pantoute** (pas du tout) et **c’est ben correct** (ça va très bien) soudent le discours.',
        ),
        {
          table: {
            head: [b('Québec cue', 'Indice québécois'), b('Sound / Meaning', 'Son / Sens'), b('Example', 'Exemple')],
            rows: [
              ['t + i/u → [ts]', b('Affricated T before i/u', 'T affriqué devant i/u'), 'petit [pətsi], voiture [vwatsyʁ]'],
              ['d + i/u → [dz]', b('Affricated D before i/u', 'D affriqué devant i/u'), 'mardi [maʁdzi], dur [dzyʁ]'],
              ['verbe + -tu ?', b('Yes/no question tag', 'Question fermée (est-ce que…)'), 'Tu viens-tu ce soir ?'],
              ['fait que / pantoute', b('so / not at all', 'donc / pas du tout'), 'Fait que j’y vais pas pantoute.'],
            ],
          },
          ex: [
            ['Fait que, mettons qu’on prend le métro jusqu’à Berri, c’est-tu ben correct pour toi ?', 'So, say we take the metro to Berri, is that totally fine with you?'],
            ['L’autobus est pas passé pantoute à cause du verglas.', 'The bus didn’t show up at all because of the freezing rain.'],
          ],
        },
      ),
      tip(
        b('Don’t confuse -tu with the pronoun tu', 'Ne confondez pas -tu et le pronom tu'),
        b(
          'In **Il fait-tu froid dehors ?** or **C’est-tu prêt ?**, **-tu** is NOT “you”—it is an invariant question marker placed right after the conjugated verb. Also expect compressed pronouns: **j’ai** → *j’ai*, **je vais** → *m’as* or *j’vas*, **tu sais** → *tsé*, **il y a** → *y a*.',
          'Dans **Il fait-tu froid dehors ?** ou **C’est-tu prêt ?**, **-tu** ne désigne pas l’interlocuteur : c’est une particule interrogative invariable placée après le verbe. Repérez aussi **m’as** / **j’vas** (je vais) et **tsé** (tu sais).',
        ),
      ),
      flash(
        b('Core Québec markers & lexicon', 'Marqueurs et lexique québécois'),
        [
          ['fait que', b('so, therefore (Québec spoken connector)', 'donc, par conséquent (oral québécois)')],
          ['pantoute', b('not at all (always reinforces negation)', 'pas du tout (renforce la négation)')],
          ['mettons', b('let’s say, suppose, for example', 'disons, par exemple, supposons')],
          ['achalandé', b('busy, crowded (a café, street, store)', 'très fréquenté, bondé (lieu, commerce)')],
          ['un char / une tuque', b('a car / a knitted winter beanie', 'une voiture / un bonnet d’hiver')],
        ],
      ),
      mc(
        b('Read this Montréal radio clip. Why did Nadia leave the café early?', 'Lisez cet extrait radio de Montréal. Pourquoi Nadia est-elle partie tôt du café ?'),
        [
          b('Because the café was packed and too noisy for working', 'Parce que le café était bondé et trop bruyant pour travailler'),
          b('Because the café had no winter coats', 'Parce qu’il n’y avait pas de manteaux d’hiver'),
          b('Because her car broke down outside', 'Parce que sa voiture est tombée en panne'),
          b('Because she disagreed completely with her friend', 'Parce qu’elle n’était pas du tout d’accord avec son amie'),
        ],
        {
          fr: '« Tsé, j’voulais réviser mon dossier au café du coin, mais c’était tellement achalandé que j’m’entendais pas penser pantoute. Fait que j’ai pris mon portable pis j’suis rentrée ! »',
          explain: b('« Achalandé » means busy/crowded in Québec (not “well-stocked”), and « pas pantoute » means “not at all”.', '« Achalandé » signifie très fréquenté au Québec, et « pas pantoute » signifie pas du tout.'),
        },
      ),
      sort(
        b('Sort each feature into Québec Phonetics or Québec Vocabulary/Markers.', 'Classez chaque indice : phonétique québécoise ou lexique/marqueurs.'),
        [b('Phonetics (sound shift)', 'Phonétique (prononciation)'), b('Vocabulary & markers', 'Lexique et marqueurs')],
        [
          ['mardi [maʁdzi]', 0],
          ['pas pantoute', 1],
          ['voiture [vwatsyʁ]', 0],
          ['c’est-tu prêt ?', 1],
          ['petit [pətsi]', 0],
          ['un endroit achalandé', 1],
        ],
        {
          explain: b('Before i and u, t and d affricate to [ts] and [dz]; -tu, pantoute and achalandé are lexical/syntactic markers.', 'Devant i et u, t et d s’affriquent en [ts] et [dz] ; -tu, pantoute et achalandé relèvent de la syntaxe et du lexique.'),
        },
      ),
      pairs(
        b('Match each Québec spoken expression with its standard French equivalent.', 'Associez chaque tournure québécoise à son équivalent standard.'),
        [
          ['fait que', 'donc, alors'],
          ['pas pantoute', 'pas du tout'],
          ['C’est-tu vrai ?', 'Est-ce que c’est vrai ?'],
          ['c’est ben correct', 'c’est très bien'],
          ['à cette heure', 'maintenant'],
        ],
        true,
      ),
      gap(
        P.complete,
        '___ qu’on prenne le train de huit heures, ça te ___ ben pour arriver avant la réunion ?',
        [['Mettons'], ['convient']],
        {
          choices: [
            ['Mettons', 'Pantoute', 'Achalandé'],
            ['convient', 'pantoute', 'tuque'],
          ],
          tr: b('Suppose we take the 8 o’clock train, does that suit you well to arrive before the meeting?', 'Disons qu’on prend le train de 8 heures, cela te convient bien pour arriver avant la réunion ?'),
          explain: b('« Mettons que… » introduces a suggestion (“Suppose…”); « ça te convient ben » means “it suits you well”.', '« Mettons que… » pose une hypothèse ; « ça te convient ben » signifie que cela vous arrange.'),
        },
      ),
      ord(
        P.order,
        'Fait que finalement elle ne vient pas pantoute ce soir.',
        {
          tr: b('So in the end she isn’t coming at all tonight.', 'Donc finalement elle ne vient pas du tout ce soir.'),
          extra: ['achalandée'],
          explain: b('Start with the connector « Fait que », then « finalement elle ne vient pas pantoute ce soir. »', 'Commencez par « Fait que », puis placez « pantoute » juste après « pas ».'),
        },
      ),
      dlg(
        b('Carpooling in snowy Québec', 'Covoiturage sous la neige à Québec'),
        b('Marc and Sophie check traffic and winter gear before leaving Sainte-Foy.', 'Marc et Sophie vérifient la route et l’équipement avant de partir de Sainte-Foy.'),
        [['Marc', 'm'], ['Sophie', 'f2']],
        [
          [0, 'Salut Sophie ! T’as-tu trouvé ta tuque ? Il annonce moins vingt dehors à matin.', 'Hi Sophie! Did you find your beanie? They’re calling for minus twenty outside this morning.'],
          [1, {
            options: [
              'Oui, c’est ben correct ! Par contre, le boulevard Laurier est-tu encore bloqué ?',
              'Oui, je suis achalandée sur ma tuque pantoute !',
              'Non, septante degrés dans le char, fait que j’attends.',
            ],
            explain: b('« C’est ben correct » reassures Marc, and « est-tu encore bloqué ? » is a natural -tu yes/no question.', '« C’est ben correct » rassure Marc, et « est-tu encore bloqué ? » utilise la particule -tu.'),
          }],
          [0, 'Pas pantoute ! La déneigeuse vient de passer, fait qu’on devrait être au bureau en quinze minutes.', 'Not at all! The snowplow just went by, so we should be at the office in fifteen minutes.'],
          [1, 'Parfait, mettons qu’on s’arrête deux minutes chercher un café en chemin ?', 'Perfect, say we stop for two minutes to grab a coffee on the way?'],
        ],
      ),
    ],
    [
      b('Affrication adds [s]/[z] after t/d before i and u: petit [pətsi], mardi [maʁdzi].', 'L’affrication ajoute [s]/[z] après t/d devant i et u : petit [pətsi], mardi [maʁdzi].'),
      b('The post-verbal particle -tu asks a yes/no question regardless of the subject (C’est-tu prêt ?).', 'La particule -tu après le verbe forme une question fermée quel que soit le sujet (C’est-tu prêt ?).'),
      b('Key glue words: fait que (so), mettons (say), pas pantoute (not at all), achalandé (busy).', 'Mots clés : fait que (donc), mettons (disons), pas pantoute (pas du tout), achalandé (fréquenté).'),
    ],
    [
      ['fait que', b('so, therefore (Québec)', 'donc, par conséquent')],
      ['pantoute', b('at all (with negation)', 'pas du tout')],
      ['mettons', b('let’s say / for example', 'disons / par exemple')],
      ['achalandé', b('busy, crowded (Québec)', 'très fréquenté')],
      ['une tuque', b('a winter knit hat (Québec)', 'bonnet d’hiver')],
    ],
  ),

  lesson(
    C,
    2,
    ['belgian-swiss-numbers-idioms', 'belgique-et-suisse-nombres-et-tournures'],
    b('Belgium & Switzerland: numbers & turns of phrase', 'Belgique et Suisse : nombres et tournures'),
    b('Process septante, huitante, nonante at speed and catch Belgian and Swiss everyday idioms.', 'Saisir septante, huitante, nonante à la volée et décoder les usages belges et suisses.'),
    [
      b('Convert septante (70), huitante (80) and nonante (90) automatically', 'Comprendre sans traduire septante (70), huitante (80) et nonante (90)'),
      b('Spot Belgian savoir = pouvoir and polite cues like « S’il vous plaît » and « à tantôt »', 'Repérer savoir = pouvoir, « S’il vous plaît » au comptoir et « à tantôt »'),
      b('Recognise Swiss words (natel, Service !, déçu en bien, panosse) and shared meal names', 'Reconnaître le lexique suisse (natel, Service !, déçu en bien) et les noms des repas'),
    ],
    13,
    [
      card(
        b('Base-10 numbers & everyday life in Brussels and Romandy', 'Numération décimale et quotidien à Bruxelles et en Suisse romande'),
        b(
          'In Belgium and French-speaking Switzerland, counting stays logical: **septante** = 70 (soixante-dix) and **nonante** = 90 (quatre-vingt-dix). In several Swiss cantons (Vaud, Valais, Fribourg), 80 is **huitante** (while Geneva and Belgium say *quatre-vingts*). Watch the **vowel rhythm** too: Belgian French often lengthens final nasal vowels and softens *-tion*, while Vaudois Swiss has a gentle singing rise before pauses. And remember **les repas**: across Belgium, Switzerland, and Québec, **le dîner** = lunch and **le souper** = dinner!',
          'En Belgique et en Suisse romande, la numération reste décimale : **septante** = 70 et **nonante** = 90 ; dans les cantons de Vaud, Fribourg et du Valais, 80 se dit **huitante** (Genève et la Belgique disent *quatre-vingts*). Côté rythme, le français belge allonge souvent les voyelles finales, et l’accent vaudois module doucement la fin de phrase. Enfin, dans ces pays comme au Québec, **le dîner** désigne le repas de midi et **le souper** celui du soir !',
        ),
        {
          table: {
            head: [b('Region', 'Région'), b('Phrase', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['BE + CH', 'septante / nonante', '70 / 90'],
              ['CH (VD, FR, VS)', 'huitante-quatre', '84 (quatre-vingt-quatre)'],
              ['BE', 'Tu sais m’aider ? / à tantôt', b('Can you help me? / see you later today', 'Tu peux m’aider ? / à tout à l’heure')],
              ['BE', 'S’il vous plaît ! (handing item)', b('Here you go!', 'Tenez / voilà !')],
              ['CH', 'natel / Service ! / déçu en bien', b('mobile phone / You’re welcome! / pleasantly surprised', 'portable / De rien ! / agréablement surpris')],
            ],
          },
          ex: [
            ['Ça vous fera nonante-cinq francs huitante, s’il vous plaît !', 'That will be 95.80 francs—here is your receipt!'],
            ['Tu sais garder le dossier sur ton bureau ? On en reparle à tantôt.', 'Can you keep the file on your desk? We’ll talk about it later today.'],
          ],
        },
      ),
      trap(
        b('False friend in Brussels: savoir ≠ to know here', 'Faux ami à Bruxelles : savoir ne veut pas dire connaître'),
        b(
          'In Belgium, **savoir** routinely replaces **pouvoir** for physical possibility or polite requests: *« Je ne sais pas ouvrir cette porte »* means **I can’t open this door** (not “I don’t know how”!). Similarly, Swiss **« J’ai été déçu en bien »** is a **compliment**: “I was pleasantly surprised!”',
          'En Belgique, **savoir** remplace couramment **pouvoir** : *« Je ne sais pas ouvrir cette porte »* signifie **Je n’arrive pas à l’ouvrir**. De même, en Suisse romande, **« J’ai été déçu en bien »** est très positif : cela veut dire « agréablement surpris » !',
        ),
      ),
      flash(
        b('Belgium & Switzerland essentials', 'Essentiels de Belgique et de Suisse'),
        [
          ['septante / nonante', b('70 / 90 (Belgium & Switzerland)', '70 / 90 (Belgique et Suisse)')],
          ['huitante', b('80 (Vaud, Fribourg, Valais in Switzerland)', '80 (Vaud, Fribourg, Valais en Suisse)')],
          ['Tu sais venir ?', b('Can you come? (Belgian: savoir = pouvoir)', 'Tu peux venir ? (Belgique : savoir = pouvoir)')],
          ['un natel / Service !', b('mobile phone / You’re welcome! (Switzerland)', 'téléphone portable / De rien ! (Suisse)')],
          ['être déçu en bien', b('to be pleasantly surprised (Switzerland)', 'être agréablement surpris (Suisse)')],
        ],
      ),
      mc(
        b('Read this Lausanne café announcement. How much is the total bill?', 'Lisez cet échange à Lausanne. Quel est le montant total de la note ?'),
        [
          b('82.70 CHF', '82,70 CHF'),
          b('72.90 CHF', '72,90 CHF'),
          b('92.70 CHF', '92,70 CHF'),
          b('82.90 CHF', '82,90 CHF'),
        ],
        {
          fr: '« Alors pour vos deux menus du dîner et les cafés, cela fait huitante-deux francs septante. Vous réglez par carte ? — Oui, merci ! — Service ! »',
          explain: b('Huitante-deux = 82, septante = 70 centimes, and « Service ! » means “You’re welcome!”.', 'Huitante-deux = 82, septante = 70 centimes, et « Service ! » équivaut à « De rien ! ».'),
        },
      ),
      mc(
        b('A colleague in Liège leaves this note. What is she asking you?', 'Une collègue de Liège vous laisse ce mot. Que vous demande-t-elle ?'),
        [
          b('If you can send her the file before this afternoon, since she cannot open it', 'Si vous pouvez lui envoyer le dossier avant cet après-midi, car elle n’arrive pas à l’ouvrir'),
          b('If you know how the company was founded seventy years ago', 'Si vous connaissez l’histoire de l’entreprise il y a soixante-dix ans'),
          b('If you want to go out for lunch next month', 'Si vous voulez déjeuner ensemble le mois prochain'),
          b('If she can borrow your mobile phone right now', 'Si elle peut emprunter votre téléphone portable tout de suite'),
        ],
        {
          fr: '« Dis, je ne sais pas ouvrir la pièce jointe sur mon ordinateur. Tu sais me la renvoyer en PDF avant qu’on se voie à tantôt ? »',
          explain: b('In Belgium, « je ne sais pas ouvrir » = I cannot open, « Tu sais me la renvoyer ? » = Can you resend it?, and « à tantôt » = later today.', 'En Belgique, « savoir » = pouvoir et « à tantôt » = à tout à l’heure.'),
        },
      ),
      sort(
        b('Sort each expression into Belgian usage, Swiss usage, or Shared outside France.', 'Classez chaque tournure : Belgique, Suisse ou usage partagé hors de France.'),
        [b('Belgian usage', 'Usage belge'), b('Swiss usage', 'Usage suisse'), b('Shared (BE, CH, QC)', 'Partagé (BE, CH, QC)')],
        [
          ['Tu sais fermer la porte ?', 0],
          ['huitante-neuf pour cent', 1],
          ['le dîner de midi', 2],
          ['On se voit à tantôt !', 0],
          ['Appelle-moi sur mon natel', 1],
          ['le souper de 19 h 30', 2],
        ],
        {
          explain: b('Savoir = pouvoir and à tantôt are characteristically Belgian; huitante and natel are Swiss; dîner (noon) and souper (evening) are shared across BE, CH, and QC.', 'Savoir = pouvoir et à tantôt sont belges ; huitante et natel sont suisses ; dîner et souper sont communs aux trois aires.'),
        },
      ),
      pairs(
        b('Match each regional number or phrase with its meaning.', 'Associez chaque nombre ou expression à son sens.'),
        [
          ['septante-six', b('76 (seventy-six)', 'soixante-seize')],
          ['nonante-trois', b('93 (ninety-three)', 'quatre-vingt-treize')],
          ['huitante et un', b('81 (Vaud / Fribourg)', 'quatre-vingt-un')],
          ['déçu en bien', b('pleasantly surprised (Switzerland)', 'agréablement surpris (Suisse)')],
          ['une drache', b('a heavy downpour (Belgium)', 'une grosse averse (Belgique)')],
        ],
      ),
      gap(
        P.complete,
        'Le train de Genève arrive sur le quai ___ avec ___ minutes de retard ; appelez-moi sur mon ___ si vous attendez.',
        [['quatre'], ['septante'], ['natel']],
        {
          choices: [
            ['quatre', 'drache', 'service'],
            ['septante', 'tantôt', 'dîner'],
            ['natel', 'souper', 'savoir'],
          ],
          tr: b('The Geneva train arrives on platform 4 seventy minutes late; call my mobile if you are waiting.', 'Le train de Genève arrive voie 4 avec 70 minutes de retard ; appelez-moi sur mon portable si vous attendez.'),
          explain: b('Septante = 70; natel is the everyday Swiss word for a mobile phone.', 'Septante = 70 ; natel désigne le téléphone portable en Suisse.'),
        },
      ),
      ord(
        P.order,
        'Il fait nonante kilomètres pour venir dîner à midi.',
        {
          tr: b('He drives ninety kilometres to come have lunch at noon.', 'Il parcourt quatre-vingt-dix kilomètres pour venir déjeuner à midi.'),
          extra: ['souper'],
          explain: b('« dîner » corresponds to « à midi » (lunch), while « nonante » means 90.', '« dîner » correspond à midi, contrairement à « souper » (le soir).'),
        },
      ),
    ],
    [
      b('septante = 70, huitante = 80 (CH), nonante = 90.', 'septante = 70, huitante = 80 (CH), nonante = 90.'),
      b('In Belgium: savoir = pouvoir, à tantôt = later today, s’il vous plaît = here you go.', 'En Belgique : savoir = pouvoir, à tantôt = à tout à l’heure, s’il vous plaît = voilà.'),
      b('In Switzerland: natel = mobile, Service ! = you’re welcome, déçu en bien = pleasantly surprised.', 'En Suisse : natel = portable, Service ! = de rien, déçu en bien = agréablement surpris.'),
    ],
    [
      ['septante / nonante', b('70 / 90 (BE, CH)', 'soixante-dix / quatre-vingt-dix')],
      ['huitante', b('80 (parts of Switzerland)', 'quatre-vingts (Suisse romande)')],
      ['à tantôt', b('see you later today (Belgium)', 'à tout à l’heure (Belgique)')],
      ['un natel', b('mobile phone (Switzerland)', 'téléphone portable (Suisse)')],
      ['déçu en bien', b('pleasantly surprised (Switzerland)', 'agréablement surpris (Suisse)')],
    ],
  ),

  lesson(
    C,
    3,
    ['african-maghreb-francophone-voices', 'voix-francophones-afrique-et-maghreb'],
    b('African & Maghreb cadences and idioms', 'Afrique et Maghreb : cadences et tournures'),
    b('Follow West, Central, and North African French rhythm, vowel clarity, and lively everyday phrases.', 'Suivre la cadence syllabique nette et les expressions vivantes d’Afrique et du Maghreb.'),
    [
      b('Adapt quickly to syllable-timed West African rhythm and Maghreb R pronunciation', 'S’adapter au rythme syllabique ouest-africain et au R roulé/battu du Maghreb'),
      b('Understand c’est géré, on est ensemble, y a pas match, du courage and Maghreb borrowings', 'Comprendre c’est géré, on est ensemble, y a pas match, du courage et les emprunts du Maghreb'),
      b('Synthesise a multi-accent Francophone panel and write a B2 listening summary', 'Synthétiser une table ronde multi-accents et rédiger un compte rendu B2'),
    ],
    13,
    [
      culture(
        b('Rhythm & warmth across Dakar, Abidjan, Kinshasa, and Algiers', 'Rythme et chaleur de Dakar à Abidjan, Kinshasa et Alger'),
        b(
          'Sub-Saharan Francophone speech often has a **clean, syllable-timed cadence**: every syllable receives nearly equal clarity and unaccented *e* is rarely swallowed, making words surprisingly transparent once your ear stops expecting Parisian elisions. In North Africa (Morocco, Algeria, Tunisia), speakers often use an **apical (lightly rolled or tapped) R** [r] and warm expressions shared between Arabic and French (**saha** = thank you / cheers, **inch’Allah** = hopefully, **wallah** = honestly). Meanwhile, lively phrases travel across West and Central Africa: **c’est géré** (it’s handled), **y a pas match** (no contest), **on est ensemble** (we’re with you / see you), and **c’est carré** (it’s rock-solid).',
          'En Afrique subsaharienne, la parole suit souvent un **rythme syllabique très net** : chaque syllabe garde sa pleine valeur et le e tombe peu, ce qui rend la prononciation limpide dès qu’on adopte cette cadence. Au Maghreb, on entend volontiers un **R légèrement roulé ou battu** [r] et des touches d’arabe intégrées (**saha** = merci / bravo, **inch’Allah** = si Dieu veut). En Afrique de l’Ouest et centrale, des formules imagées ponctuent les échanges : **c’est géré**, **y a pas match**, **on est ensemble**, **c’est carré**.',
        ),
        {
          ex: [
            ['Ne t’inquiète même pas pour la logistique du festival, c’est géré !', 'Don’t even worry about festival logistics—it’s taken care of!'],
            ['Saha pour le coup de main, on se capte demain, on est ensemble !', 'Thanks a lot for the help—catch you tomorrow, we’re with you!'],
          ],
        },
      ),
      tip(
        b('How to tune in within ten seconds', 'S’accorder à l’accent en dix secondes'),
        b(
          'Notice two common sound adjustments: 1) In some West African varieties, **u** [y] may lean closer to **i** [i] or **ou** [u], and **ch/j** may sound slightly lighter; context locks the word immediately. 2) **Du courage !** is said warmly *during* an effort (“Hang in there / keep going!”), whereas France more often says *Bon courage !* before you start.',
          'Repérez deux nuances : 1) Dans certaines variétés ouest-africaines, **u** peut se rapprocher de **i** ou **ou**, mais le contexte tranche aussitôt. 2) **Du courage !** encourage chaleureusement quelqu’un *en plein effort*, là où la France privilégie *Bon courage !*.',
        ),
      ),
      flash(
        b('African & Maghreb French cues', 'Repères d’Afrique francophone et du Maghreb'),
        [
          ['c’est géré', b('it’s all handled / under control', 'c’est réglé, maîtrisé')],
          ['y a pas match', b('no contest, not even close', 'aucune comparaison possible')],
          ['on est ensemble', b('we’re in this together / take care', 'solidarité, à très bientôt')],
          ['du courage !', b('keep going, stay strong!', 'courage, tenez bon !')],
          ['saha / c’est carré', b('thank you (Maghreb) / rock-solid, properly done', 'merci (Maghreb) / impeccable, bien ficelé')],
        ],
      ),
      mc(
        b('Read this Dakar podcast excerpt. What is Aminata’s verdict on the solar micro-grid project?', 'Lisez cet extrait d’un balado enregistré à Dakar. Quel est le bilan d’Aminata sur le micro-réseau solaire ?'),
        [
          b('It works reliably and clearly outperforms the old diesel generators', 'Il fonctionne de façon fiable et surpasse nettement les anciens groupes diesel'),
          b('It failed because nobody managed the logistics', 'Il a échoué faute de gestion logistique'),
          b('It costs exactly the same as before', 'Il coûte exactement le même prix qu’avant'),
          b('It will not be tested until next year', 'Il ne sera testé que l’an prochain'),
        ],
        {
          fr: '« Au début, les habitants hésitaient un peu, mais depuis six mois la maintenance est gérée par des techniciens du village. Entre les anciens groupes électrogènes bruyants et le solaire, franchement, y a pas match : c’est carré, même pendant la saison des pluies. »',
          explain: b('« Gérée » = handled cleanly, « y a pas match » = no contest (solar wins easily), « c’est carré » = solid and reliable.', '« Gérée » = maîtrisée, « y a pas match » = sans comparaison possible, « c’est carré » = fiable.'),
        },
      ),
      pairs(
        b('Match each Francophone expression with its conversational meaning.', 'Associez chaque expression à son sens dans l’échange.'),
        [
          ['c’est géré', b('sorted out, under control', 'affaire réglée sans stress')],
          ['y a pas match', b('hands down, no contest', 'supériorité indiscutable')],
          ['on est ensemble', b('we’ve got your back / see you', 'marque de solidarité et d’au revoir')],
          ['du courage !', b('keep going! (mid-effort support)', 'encouragement pendant l’effort')],
          ['saha !', b('thanks / cheers / well done (Maghreb)', 'merci / bravo (Maghreb)')],
        ],
      ),
      gap(
        P.complete,
        'Pour l’accueil des journalistes à Abidjan, tout est ___ ; entre le train et l’avion sur ce trajet, il n’y a pas ___.',
        [['carré'], ['match']],
        {
          choices: [
            ['carré', 'pantoute', 'natel'],
            ['match', 'drache', 'tuque'],
          ],
          tr: b('For welcoming the journalists in Abidjan, everything is set; between the train and the plane on this route, there is no contest.', 'Pour l’accueil des journalistes à Abidjan, tout est carré ; entre le train et l’avion sur ce trajet, il n’y a pas match.'),
          explain: b('« tout est carré » = everything is neatly organised; « il n’y a pas match » = one option clearly beats the other.', '« tout est carré » = bien organisé ; « il n’y a pas match » = aucune hésitation possible.'),
        },
      ),
      dlg(
        b('Cross-Francophone festival briefing', 'Point festival entre quatre villes'),
        b('A coordinator in Abidjan checks in with partners in Tunis, Montréal, and Brussels.', 'Une coordinatrice à Abidjan fait le point avec des partenaires de Tunis, Montréal et Bruxelles.'),
        [['Awa (Abidjan)', 'f2'], ['Karim (Tunis)', 'm2']],
        [
          [0, 'Salut Karim ! Ici à Abidjan, la sonorisation de la grande scène est gérée. Et chez vous à Tunis pour le direct ?', 'Hi Karim! Here in Abidjan, sound for the main stage is handled. And how is the live feed in Tunis?'],
          [1, {
            options: [
              'C’est carré ! Et nos collègues de Bruxelles confirment que nonante pour cent des billets sont déjà réservés.',
              'Pas pantoute, j’ai appelé sur mon natel à septante heures.',
              'Oui, y a pas match parce que la drache a annulé le concert.',
            ],
            explain: b('« C’est carré » confirms readiness, and « nonante pour cent » accurately reflects Brussels usage (90 %).', '« C’est carré » confirme que tout est prêt, et « nonante pour cent » reprend l’usage belge (90 %).'),
          }],
          [0, 'Formidable ! On m’a dit que l’équipe de Montréal se connecte à midi heure locale—donc pour leur dîner.', 'Wonderful! I heard the Montréal team is connecting at noon local time—their lunch hour.'],
          [1, 'Exact ! Du courage pour la dernière ligne droite, Awa. On se retrouve à l’antenne tout à l’heure, on est ensemble !', 'Exactly! Keep going for the final stretch, Awa. See you on air shortly, we’re in this together!'],
        ],
      ),
      write(
        b('Write a B2 Francophone listener’s field note', 'Rédigez une note d’écoute francophone (B2)'),
        b(
          'In 45–80 words, summarise a short Francophone radio roundtable involving guests from Montréal, Brussels, and Dakar. Mention at least one regional number or marker from each area and explain what the speakers agreed on.',
          'En 45 à 80 mots, résumez une courte table ronde réunissant des invités de Montréal, Bruxelles et Dakar. Mentionnez au moins un repère régional par aire (nombre, marqueur ou tournure) et l’accord final des intervenants.',
        ),
        45,
        80,
        [
          b('Include a Québec marker (e.g. fait que, mettons, achalandé)', 'Intégrer un repère québécois (fait que, mettons, achalandé…)'),
          b('Include a Belgian/Swiss number or usage (septante, nonante, à tantôt)', 'Intégrer un usage belge/suisse (septante, nonante, à tantôt…)'),
          b('Include an African/Maghreb phrase (c’est géré, on est ensemble…)', 'Intégrer une tournure d’Afrique/Maghreb (c’est géré, on est ensemble…)'),
        ],
        'Lors de l’émission, l’invitée de Montréal a rappelé que les festivals de quartier étaient très achalandés, fait qu’il faut réserver tôt. De Bruxelles, le programmateur a précisé que nonante pour cent des places partaient avant juin et a donné rendez-vous à tantôt. Enfin, le producteur de Dakar a rassuré tout le monde : la tournée est déjà gérée, et chacun a salué la solidité du projet avec un chaleureux « on est ensemble ».',
        {
          phrases: ['fait que', 'nonante pour cent', 'c’est géré', 'on est ensemble'],
        },
      ),
    ],
    [
      b('West/Central African French features crisp syllable timing; Maghreb French often lightly taps/rolls R.', 'L’Afrique subsaharienne privilégie un rythme syllabique net ; le Maghreb roule ou bat souvent le R.'),
      b('Key phrases: c’est géré (handled), y a pas match (no contest), c’est carré (solid), on est ensemble (solidarity).', 'Formules clés : c’est géré, y a pas match, c’est carré, on est ensemble, du courage !'),
      b('Across the Francophonie, tune into rhythm and connectors first—vocabulary clicks from context.', 'Dans toute la francophonie, appuyez-vous d’abord sur le rythme et les connecteurs.'),
    ],
    [
      ['c’est géré', b('it’s handled / under control', 'c’est maîtrisé')],
      ['y a pas match', b('no contest, hands down', 'aucune comparaison possible')],
      ['on est ensemble', b('we’re with you / see you soon', 'solidarité, à bientôt')],
      ['du courage !', b('keep going! (mid-task)', 'tenez bon !')],
      ['c’est carré', b('solid, properly organised', 'bien ficelé, fiable')],
    ],
  ),
];

export default lessons;

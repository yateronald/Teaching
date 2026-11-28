import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Why do B2 speakers still sound slightly English even when every vowel is right? Because French rhythm stresses breath groups, not individual words. Learn to slice sentences into smooth rhythmic groups, keep non-final syllables crisp and equal, and shape natural rising and falling intonation.',
    'Pourquoi garde-t-on un léger accent anglais au niveau B2 même quand chaque voyelle est juste ? Parce que le français accentue des groupes de souffle, jamais des mots isolés. Apprenez à découper vos phrases en groupes rythmiques fluides, à garder des syllabes régulières et à maîtriser l’intonation montante et descendante.',
  ),
  outcomes: [
    b('Replace choppy word-by-word English stress with smooth French syllable timing', 'Remplacer l’accent lexical anglais par un débit syllabique français régulier'),
    b('Lengthen only the final pronounced syllable of each rhythmic breath group', 'Allonger uniquement la dernière syllabe prononcée de chaque groupe rythmique'),
    b('Link words smoothly inside a breath group using consonant and vowel enchaînement', 'Lier les mots à l’intérieur d’un groupe par enchaînement consonantique et vocalique'),
    b('Use rising continuation contours, falling closure, and emphatic initial stress naturally', 'Dosage naturel entre intonation montante, chute finale et accent d’insistance'),
  ],
};

const C = 'pr-rhythm-breath-groups';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['syllable-timing-and-final-stress', 'isochronie-et-accent-final'],
    b('Group-final lengthening vs word stress', 'Allongement final et égalité syllabique'),
    b('Stop stressing individual French words and anchor your rhythm on the final syllable of each breath group.', 'Cesser d’accentuer chaque mot séparément pour poser l’allongement sur la dernière syllabe du groupe rythmique.'),
    [
      b('Keep non-final syllables even without swallowing unstressed vowels into schwa', 'Garder des syllabes régulières sans avaler les voyelles non accentuées'),
      b('Place gentle lengthening on the last pronounced syllable of a group', 'Allonger légèrement la dernière syllabe prononcée du groupe'),
      b('Count rhythmic syllables accurately by excluding silent final -e', 'Compter les syllabes rythmiques en excluant le -e final muet'),
    ],
    13,
    [
      card(
        b('In French, the phrase is the real word', 'En français, le groupe est le vrai mot'),
        b(
          'English is **stress-timed**: words like *DE-vel-op-ment* punch one syllable and crush the others into *uh*. French is **syllable-timed**: inside a breath group, every syllable gets **equal clarity and duration**, and only the **very last pronounced syllable** lengthens slightly (**l’accent rythmique**). Think of **un petit café chaud** not as four separate words, but as one six-syllable wave: *un-pe-tit-ca-fé-CHAUD*.',
          'L’anglais écrase les syllabes non accentuées. Le français fonctionne par **groupes rythmiques** : toutes les syllabes internes ont **la même netteté et la même durée**, et seule la **toute dernière syllabe prononcée** s’allonge doucement. Prononcez **un petit café chaud** non comme quatre mots isolés, mais comme un seul mot de six syllabes : *un-pe-tit-ca-fé-CHAUD*.',
        ),
        {
          table: {
            head: [b('Phrase', 'Groupe'), b('Spoken rhythm', 'Rythme oral'), b('Lengthened syllable', 'Syllabe allongée')],
            rows: [
              ['un café', 'un-ca-FÉ', '-fé (3rd syllable)'],
              ['un café chaud', 'un-ca-fé-CHAUD', '-chaud (4th syllable)'],
              ['une grande maison', 'une-grande-mai-SON', '-son (silent e ignored)'],
              ['à la boulangerie', 'à-la-bou-lan-ge-RIE', '-rie (last sounded vowel)'],
            ],
          },
          ex: [
            ['Nous habitons | dans un quartier très calme.', b('We live | in a very quiet neighbourhood.', 'Deux groupes : allongement sur -tons, puis sur calme.')],
            ['Il prépare | un excellent gâteau | au chocolat.', b('He is making | an excellent cake | with chocolate.', 'Trois allongements doux : -pare, -teau, -lat.')],
          ],
        },
      ),
      trap(
        b('Don’t punch the English cognate!', 'Ne frappez pas la syllabe anglaise !'),
        b(
          'English speakers instinctively stress the first or middle syllable of shared words: *IN-té-res-sant*, *im-POR-tant*, *u-NI-ver-si-té*, *cho-CO-lat*. In French, that sounds clipped and foreign. Keep the opening syllables light and crisp, and glide cleanly to the end: *in-té-res-SANT*, *im-por-TANT*, *u-ni-ver-si-TÉ*, *cho-co-LAT*.',
          'Les anglophones ont le réflexe de frapper la syllabe tonique de l’anglais : *IN-té-res-sant*, *im-POR-tant*, *cho-CO-lat*. En français, allégez le début et glissez jusqu’à la fin : *in-té-res-SANT*, *im-por-TANT*, *cho-co-LAT*.',
        ),
      ),
      flash(
        b('Where does the group lengthening land?', 'Où tombe l’allongement du groupe ?'),
        [
          ['C’est très intéressant.', b('Stress lands on -sant (not IN- or -res-)', 'L’allongement tombe sur -sant')],
          ['Une voiture rouge', b('Stress lands on rouge (silent -e drops)', 'L’allongement tombe sur rouge (e muet ignoré)')],
          ['À l’université', b('Stress lands on -té (equal weight before it)', 'L’allongement tombe sur -té')],
          ['Tout à fait d’accord', b('Stress lands on -cord (one single 5-syllable group)', 'L’allongement tombe sur -cord')],
          ['Il travaille beaucoup.', b('Two options: one group (-coup) or two (-vaille | -coup)', 'Un groupe (-coup) ou deux (-vaille | -coup)')],
        ],
      ),
      mc(
        b('Which syllable receives the rhythmic lengthening in « un appartement lumineux »?', 'Quelle syllabe reçoit l’allongement rythmique dans « un appartement lumineux » ?'),
        [
          '-neux (only the final pronounced syllable of the whole phrase)',
          '-par- and -mi- (both lexical stresses)',
          '-ment and -neux equally strong',
          'un and lu- (initial syllables)',
        ],
        {
          explain: b('When spoken as one breath group, only the last pronounced syllable (-neux) lengthens; -ment stays unaccented inside the phrase.', 'Dans un seul groupe rythmique, seule la dernière syllabe prononcée (-neux) s’allonge ; -ment reste neutre à l’intérieur.'),
        },
      ),
      mc(
        b('Why does saying « un CA-fé CHAUD » sound unnatural in French?', 'Pourquoi dire « un CA-fé CHAUD » paraît-il peu naturel en français ?'),
        [
          'Because French drops lexical stress inside a phrase and waits for -chaud',
          'Because café should never follow un in a noun phrase',
          'Because French requires lengthening every vowel twice',
          'Because chaud is an adjective and cannot take final stress',
        ],
        {
          explain: b('Inside a noun phrase, café loses its individual accent and flows straight to the final syllable chaud.', 'À l’intérieur du groupe nominal, café perd son accent propre et cède la place à la dernière syllabe chaud.'),
        },
      ),
      sort(
        b('Sort each phrase by which syllable lengthens when spoken as one group.', 'Classez chaque groupe selon la syllabe finale qui s’allonge.'),
        [b('Ends on the final -e-less word', 'Allongement sur la dernière syllabe pleine'), b('Ends on a consonant-ending word (silent -e dropped)', 'Allongement sur la syllabe avant -e muet')],
        [
          ['un bon restaurant', 0],
          ['une belle chanson', 0],
          ['un projet sérieux', 0],
          ['à l’aéroport', 0],
          ['une petite table', 1],
          ['une grande valise', 1],
          ['la porte ouverte', 1],
          ['une idée claire', 1],
        ],
      ),
      gap(
        P.complete,
        'En français, l’accent rythmique tombe sur la ___ syllabe prononcée d’un ___, et non sur une syllabe fixe de chaque ___.',
        [['dernière'], ['groupe rythmique'], ['mot']],
        {
          choices: [
            ['dernière', 'première', 'deuxième'],
            ['groupe rythmique', 'dictionnaire', 'paragraphe'],
            ['mot', 'verbe', 'article'],
          ],
          explain: b('French places group stress on the last sounded syllable of a rhythmic group, not on each individual word.', 'Le français place l’accent sur la dernière syllabe prononcée d’un groupe rythmique, pas sur chaque mot.'),
        },
      ),
      ord(
        P.order,
        'Toutes les syllabes internes gardent la même netteté avant la fin du groupe.',
        {
          tr: b('All internal syllables keep the same clarity before the end of the group.', 'Toutes les syllabes internes gardent la même netteté avant la fin du groupe.'),
          extra: ['jamais'],
          explain: b('Keep internal vowels clear and unreduced rather than turning them into English schwas.', 'Gardez les voyelles internes nettes sans les réduire.'),
        },
      ),
    ],
    [
      b('French stress belongs to the breath group, not the dictionary word.', 'L’accent français appartient au groupe rythmique, pas au mot isolé.'),
      b('Keep internal syllables crisp and equal without crushing unstressed vowels.', 'Gardez les syllabes internes égales et nettes sans écraser les voyelles.'),
      b('Lengthen only the last sounded syllable of each group (ignore silent final -e).', 'N’allongez que la dernière syllabe prononcée du groupe (le -e final reste muet).'),
    ],
    [
      ['un groupe rythmique', b('a rhythmic breath group', 'unité de souffle et de sens')],
      ['l’isochronie', b('equal syllable timing', 'régularité de durée entre syllabes')],
      ['l’allongement final', b('group-final lengthening', 'légère tenue de la dernière syllabe')],
      ['une syllabe atone', b('an unstressed syllable', 'syllabe sans allongement final')],
    ],
  ),

  lesson(
    C,
    2,
    ['cutting-natural-breath-groups', 'decouper-les-groupes-rythmiques'],
    b('Slicing breath groups & smooth enchaînement', 'Découper le souffle et enchaîner les sons'),
    b('Break long B2 sentences at natural grammatical seams and glide consonants smoothly across word boundaries.', 'Couper les longues phrases B2 aux frontières syntaxiques naturelles et enchaîner les consonnes entre les mots.'),
    [
      b('Segment sentences into balanced 3-to-7-syllable breath groups', 'Découper les phrases en groupes équilibrés de 3 à 7 syllabes'),
      b('Avoid awkward pauses between articles, prepositions, or pronouns and their heads', 'Éviter de couper entre déterminant, préposition ou pronom et le mot suivant'),
      b('Connect consonants and vowels smoothly via enchaînement inside each group', 'Lier consonnes et voyelles par enchaînement fluide dans chaque groupe'),
    ],
    13,
    [
      card(
        b('Where to slice — and where never to pause', 'Où couper — et où ne jamais couper'),
        b(
          'A natural French breath group typically runs **3 to 7 syllables** and follows grammar seams: **Subject | Verb + Object | Place or Time**. Never cut a tight pair such as *article + noun* (**une | décision** ✗), *preposition + noun* (**dans | le métro** ✗), or *subject pronoun + verb* (**nous | avons** ✗). Inside each group, **enchaînement consonantique** shifts a pronounced final consonant onto the next vowel: *il arrive* sounds like **i-la-rrive**, *une autre histoire* like **u-no-tris-toire**.',
          'Un groupe rythmique naturel compte en général **3 à 7 syllabes** et suit la syntaxe : **Sujet | Verbe + Objet | Complément**. Ne coupez jamais un bloc soudé : *déterminant + nom* (**une | décision** ✗), *préposition + nom* (**dans | le métro** ✗), *pronom sujet + verbe* (**nous | avons** ✗). Dans le groupe, l’**enchaînement consonantique** attache la consonne finale prononcée à la voyelle suivante : *il arrive* devient **i-la-rrive**.',
        ),
        {
          table: {
            head: [b('Natural cut (|)', 'Découpage naturel (|)'), b('Syllables', 'Syllabes'), b('Enchaînement inside', 'Enchaînement interne')],
            rows: [
              ['Depuis quelques mois | je prends le vélo.', '5 | 5', 'quel-ques mois / je prends'],
              ['Pour être honnête | cette offre m’intéresse.', '4 | 6', 'pou-rê-tro-nête'],
              ['Elle a accepté | sans hésiter | notre proposition.', '5 | 4 | 6', 'el-la-ak-sep-té / san-zé-zi-ter'],
            ],
          },
          ex: [
            ['Avec un peu de patience | tout finira | par s’arranger.', b('With a little patience | everything will end up | working out.', 'On enchaîne a-ve-kun-peu, sans couper après avec.')],
            ['Il est arrivé | à l’heure exacte.', b('He arrived | at the exact time.', 'L’enchaînement soude à-l’heu-rex-acte.')],
          ],
        },
      ),
      tip(
        b('Avoid the English glottal stop between vowels', 'Évitez le coup de glotte devant les voyelles'),
        b(
          'In English, speakers often insert a tiny throat catch before vowel-initial words: *il a ? accepté*, *tu ? as ? été*. In French, keep the airflow continuous (**enchaînement vocalique**): glide smoothly from *a* to *a* and *tu* to *as* without breaking your breath inside the group.',
          'En anglais, on sépare souvent deux voyelles par un petit arrêt de gorge (*tu ? as ? été*). En français, gardez le souffle continu (**enchaînement vocalique**) : passez d’une voyelle à l’autre dans la même coulée d’air.',
        ),
      ),
      flash(
        b('Enchaînement vs awkward cut', 'Enchaînement fluide ou coupure fautive'),
        [
          ['il a une idée', b('Flows as i-la-u-ni-dée (continuous air)', 'Coule en i-la-u-ni-dée sans coup de glotte')],
          ['avec elle', b('Consonant k moves right: a-ve-kelle', 'La consonne [k] passe à droite : a-ve-kelle')],
          ['une grande entreprise', b('d attaches to en-: une-gran-den-tre-prise', 'Le [d] s’attache à en- : une-gran-den-tre-prise')],
          ['Ce matin | il pleuvait.', b('Clean break between time phrase and main clause', 'Coupure nette entre complément de temps et proposition')],
          ['Le nouveau directeur | a pris la parole.', b('Long subject NP gets its own breath group', 'Le groupe sujet long forme son propre groupe')],
        ],
      ),
      mc(
        b('Which segmentation sounds most natural for « Demain matin, mon collègue partira très tôt à Lyon »?', 'Quel découpage est le plus naturel pour « Demain matin, mon collègue partira très tôt à Lyon » ?'),
        [
          'Demain matin | mon collègue | partira très tôt | à Lyon.',
          'Demain | matin mon | collègue partira | très tôt à | Lyon.',
          'Demain matin mon | collègue | partira très | tôt à Lyon.',
          'Demain matin, mon | collègue partira très tôt à | Lyon.',
        ],
        {
          explain: b('Keep mon + collègue, partira + très tôt, and à + Lyon intact inside their own breath groups.', 'Gardez mon + collègue, partira + très tôt et à + Lyon soudés dans leurs groupes.'),
        },
      ),
      mc(
        b('How does « pour arriver à l’heure » break into spoken syllables inside one group?', 'Comment « pour arriver à l’heure » se découpe-t-il en syllabes orales dans un même groupe ?'),
        [
          'pou-ra-rri-vé-a-l’heure',
          'pour | ar-ri-ver | à | l’heure',
          'pour-ar-ri-ver-à-l’-heure',
          'pou-ar-ri-vé-l’heure',
        ],
        {
          explain: b('Final [ʁ] of pour attaches to a- (pou-ra-rri-vé) and the vowels flow continuously.', 'Le [ʁ] final de pour se soude à la voyelle suivante (pou-ra-rri-vé) sans coupure.'),
        },
      ),
      sort(
        b('Is the vertical bar (|) placed at a natural pause or an awkward break?', 'La barre de pause (|) est-elle placée à un endroit naturel ou fautif ?'),
        [b('Natural rhythmic cut', 'Coupure rythmique naturelle'), b('Awkward cut (breaks tight unit)', 'Coupure fautive (casse un bloc)')],
        [
          ['Pour être franc | j’ai hésité.', 0],
          ['Ce projet ambitieux | avance vite.', 0],
          ['Elle a répondu | sans aucune hésitation.', 0],
          ['Dans la cuisine | il faisait chaud.', 0],
          ['Elle a | répondu sans hésitation.', 1],
          ['Dans la | cuisine il faisait chaud.', 1],
          ['Un très | bon résultat pour l’équipe.', 1],
          ['Nous | avons décidé de partir.', 1],
        ],
      ),
      gap(
        P.complete,
        'Dans « avec elle », la consonne finale [k] s’attache à la ___ suivante : c’est l’___ consonantique. Il ne faut jamais placer de pause entre un ___ et son nom.',
        [['voyelle'], ['enchaînement'], ['déterminant']],
        {
          choices: [
            ['voyelle', 'consonne', 'phrase'],
            ['enchaînement', 'accent', 'arrêt'],
            ['déterminant', 'adverbe', 'complément'],
          ],
          explain: b('Consonant enchaînement links a pronounced final consonant onto the following vowel; never split a determiner from its noun.', 'L’enchaînement consonantique attache la consonne finale prononcée à la voyelle suivante ; on ne sépare jamais déterminant et nom.'),
        },
      ),
      ord(
        P.order,
        'Ne coupez jamais le souffle entre le sujet pronominal et son verbe.',
        {
          tr: b('Never cut your breath between a subject pronoun and its verb.', 'Ne coupez jamais le souffle entre le sujet pronominal et son verbe.'),
          extra: ['toujours'],
          explain: b('Pronoun + verb form an indivisible core inside the rhythmic group.', 'Pronom sujet et verbe forment un noyau inséparable du groupe rythmique.'),
        },
      ),
    ],
    [
      b('Cut long sentences into 3–7 syllable breath groups along grammar boundaries.', 'Découpez les phrases longues en groupes de 3 à 7 syllabes aux frontières grammaticales.'),
      b('Never pause inside determiner + noun, preposition + noun, or pronoun + verb.', 'Ne faites jamais de pause entre déterminant + nom, préposition + nom ou pronom + verbe.'),
      b('Let final pronounced consonants attach to the next vowel (enchaînement) without glottal stops.', 'Laissez la consonne finale prononcée s’attacher à la voyelle suivante sans coup de glotte.'),
    ],
    [
      ['l’enchaînement consonantique', b('consonant linking across words', 'passage d’une consonne prononcée vers la voyelle suivante')],
      ['le coup de glotte', b('glottal stop between vowels', 'petit arrêt brusque de la gorge à éviter')],
      ['un bloc soudé', b('an indivisible phrase unit', 'groupe grammatical inséparable')],
      ['le débit', b('speaking pace / flow', 'vitesse et fluidité de parole')],
    ],
  ),

  lesson(
    C,
    3,
    ['pitch-contours-and-emphasis', 'contours-melodiques-et-insistance'],
    b('Continuation rise, closure & emphasis', 'Intonation montante, chute finale et insistance'),
    b('Signal unfinished clauses with a steady pitch rise, close statements cleanly, and add crisp emphatic stress without breaking French rhythm.', 'Annoncer la suite par une montée de la voix, conclure nettement et utiliser l’accent d’insistance avec justesse.'),
    [
      b('Distinguish continuation rises (↗) from statement-closing falls (↘)', 'Distinguer la montée de continuation (↗) de la chute conclusive (↘)'),
      b('Apply initial-syllable accent d’insistance on expressive adjectives and adverbs', 'Placer l’accent d’insistance sur la première syllabe expressive d’un mot clé'),
      b('Deliver multi-clause B2 explanations with smooth breath control', 'Enchaîner des explications B2 à plusieurs propositions avec aisance'),
    ],
    13,
    [
      card(
        b('The French melody: climb, climb, close', 'La mélodie française : monter, monter, conclure'),
        b(
          'A French declarative sentence resembles a musical arch. Each non-final breath group ends with a **rising pitch (↗)** that tells the listener "keep following, I’m not done yet". Only the final group drops to a **firm falling tone (↘)** at the period. If your voice drops too early in the middle of a sentence, French listeners think you have finished speaking!',
          'Une phrase déclarative française dessine un arc musical. Chaque groupe non final s’achève sur une **montée de la voix (↗)** qui signale : « attendez, je continue ». Seul le tout dernier groupe descend nettement (**↘**) au point final. Si votre voix chute au milieu de la phrase, votre interlocuteur croit que vous avez fini !',
        ),
        {
          table: {
            head: [b('Breath group', 'Groupe de souffle'), b('Pitch target', 'Hauteur'), b('Function', 'Fonction')],
            rows: [
              ['Quand je suis arrivé à Lyon ↗', 'Rising pitch on -on', 'Sets scene, signals more coming'],
              ['il pleuvait déjà très fort ↗', 'Higher rise on fort', 'Builds tension before result'],
              ['mais le concert a quand même commencé ↘', 'Clear drop on -cé', 'Closes the sentence cleanly'],
            ],
          },
          ex: [
            ['Si vous avez des questions ↗, n’hésitez pas à m’interrompre ↘.', b('If you have questions ↗, do not hesitate to interrupt me ↘.', 'La virgule appelle une montée ; le point final appelle une descente.')],
          ],
        },
      ),
      culture(
        b('Accent d’insistance: adding emotional punch', 'L’accent d’insistance : souligner sans trahir le rythme'),
        b(
          'Wait — can the start of a French word ever be stressed? Yes, for **emotion or contrast**! Called **l’accent d’insistance**, it briefly reinforces the **initial consonant** of a key word while keeping the final rhythmic lengthening intact: *C’est **for**midable !*, *C’est **ab**solument **in**croyable !*, *Il a **par**faitement raison*. Use it sparingly on one or two key words per sentence so it retains its expressive punch.',
          'Peut-on parfois accentuer le début d’un mot ? Oui, pour exprimer l’**émotion** ou le **contraste** ! C’est **l’accent d’insistance** : on appuie brièvement sur la **consonne initiale** d’un mot fort tout en gardant l’allongement final : *C’est **for**midable !*, *C’est **ab**solument **in**croyable !* Employez-le avec sobriété pour garder son impact.',
        ),
      ),
      mc(
        b('What happens if a speaker lets their pitch drop (↘) right after « Quand je travaillais à Montréal »?', 'Que se passe-t-il si la voix chute (↘) juste après « Quand je travaillais à Montréal » ?'),
        [
          'Listeners feel the sentence has prematurely ended before the main clause',
          'The sentence automatically turns into an open question',
          'Every liaison in Montréal becomes obligatory',
          'It conveys sarcastic surprise about Montréal',
        ],
        {
          explain: b('Subordinate clauses at the start of a sentence must end with a continuation rise (↗) so listeners expect the main clause.', 'Une subordonnée placée en tête demande une montée de continuation (↗) pour annoncer la proposition principale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Non-final breath group (↗)', b('Signals continuation to the listener', 'Annonce que la phrase continue')],
          ['Final breath group (↘)', b('Signals sentence closure at the period', 'Clôt nettement l’énoncé au point')],
          ['Accent d’insistance', b('Brief push on the opening syllable for emotion', 'Appui expressif sur le début d’un mot fort')],
          ['Wh-question with word at end', b('Rising pitch on the question word (Tu pars quand ↗ ?)', 'Voix qui monte sur le mot interrogatif final')],
        ],
      ),
      gap(
        P.complete,
        'Dans « Bien que ce projet soit complexe ___, notre équipe est ___-mi-dable et certaine qu’il réussira ___ ».',
        [['↗'], ['for'], ['↘']],
        {
          choices: [
            ['↗', '↘', '?'],
            ['for', 'mi', 'ble'],
            ['↘', '↗', ','],
          ],
          explain: b('The opening clause rises (↗), emphatic stress hits the initial consonant of formidable (for-), and the final period drops (↘).', 'La proposition initiale monte (↗), l’insistance touche la consonne initiale de formidable et le point final chute (↘).'),
        },
      ),
      ord(
        P.order,
        'Une phrase bien rythmée monte avant chaque virgule et descend au point final.',
        {
          tr: b('A well-paced sentence rises before each comma and falls at the final period.', 'Une phrase bien rythmée monte avant chaque virgule et descend au point final.'),
          extra: ['jamais'],
          explain: b('Keep the rising-falling contour clear across multi-clause sentences.', 'Gardez le contraste montée / descente bien net dans les phrases complexes.'),
        },
      ),
      dlg(
        b('Rehearsing a podcast intro with a coach', 'Répéter une introduction de balado avec une coach'),
        b('Nadia coaches Thomas on smoothing out a complex B2 sentence.', 'Nadia aide Thomas à fluidifier une longue phrase B2.'),
        [['Nadia', 'f'], ['Thomas', 'm']],
        [
          [0, 'Thomas, ta phrase avait quatre pauses, mais tu as coupé juste après « dans ». Pourquoi ?', b('Thomas, your sentence had four pauses, and you cut right after “dans”. Why?', 'Thomas, tu as coupé juste après « dans ». Pourquoi ?')],
          [1, {
            options: [
              'J’ai voulu reprendre mon souffle avant le nom, mais j’aurais dû grouper « dans ce quartier animé » ensemble !',
              'Parce qu’on doit toujours faire une pause de deux secondes après une préposition.',
              'Parce que dans demande une chute finale descendante.',
            ],
            explain: b('Preposition + determiner + noun + adjective form a single breath group.', 'Préposition + déterminant + nom + adjectif forment un seul groupe de souffle.'),
          }],
          [0, 'Exactement ! Et pour « Même si les débuts sont exigeants », ta voix doit monter ou descendre sur « exigeants » ?', b('Exactly! And for “Even if beginnings are demanding”, should your pitch rise or fall on “exigeants”?', 'Et sur « exigeants », ta voix monte ou descend ?')],
          [1, {
            options: [
              'Elle doit monter légèrement pour annoncer la suite, puis redescendre à la toute fin.',
              'Elle doit descendre très bas sur « exigeants » pour montrer que j’ai fini.',
              'Elle doit rester exactement sur la même note du début à la fin.',
            ],
            explain: b('Rising on non-final clauses (↗) keeps the listener hooked until the final drop (↘).', 'La montée sur la proposition non finale (↗) maintient l’écoute jusqu’à la chute finale (↘).'),
          }],
          [0, 'Bravo, là on dirait un vrai animateur de radio !', b('Well done, now you sound like a real radio host!', 'Bravo, là on dirait un vrai animateur de radio !')],
        ],
      ),
      write(
        b('Script and annotate a B2 mini-pitch with breath groups', 'Rédiger et annoter un mini-discours B2 avec groupes rythmiques'),
        b('Write a 35–60 word B2 opinion paragraph (2–3 sentences) about remote work or city transport. Mark breath-group breaks with « | » and add « ↗ » or « ↘ » at the end of each group to show your intonation plan.', 'Rédigez un paragraphe B2 de 35 à 60 mots sur le télétravail ou les transports. Indiquez les groupes rythmiques avec « | » et terminez chaque groupe par « ↗ » ou « ↘ ».'),
        35,
        60,
        [
          b('Split sentences into natural 3–7 syllable breath groups with |', 'Découper les phrases en groupes naturels de 3 à 7 syllabes avec |'),
          b('Never cut inside article + noun or pronoun + verb pairs', 'Ne jamais couper entre déterminant + nom ou pronom + verbe'),
          b('Mark continuation rises (↗) on non-final groups and falls (↘) at periods', 'Noter les montées (↗) avant la fin et les descentes (↘) au point'),
        ],
        'Depuis deux ans ↗ | le télétravail a profondément transformé nos habitudes quotidiennes ↘. Même s’il demande parfois ↗ | une réelle discipline personnelle ↗ | il offre surtout aux équipes ↗ | un équilibre de vie durable ↗ | et une autonomie précieuse pour travailler sereinement chaque matin ↘.',
      ),
    ],
    [
      b('Non-final breath groups rise (↗) to signal continuation; only the sentence end drops (↘).', 'Les groupes non finaux montent (↗) pour annoncer la suite ; seule la fin de phrase chute (↘).'),
      b('Use l’accent d’insistance sparingly on the opening syllable of an expressive word without killing final lengthening.', 'Placez l’accent d’insistance avec mesure sur le début d’un mot expressif sans supprimer l’allongement final.'),
      b('Smooth breath grouping + consistent vowel clarity eliminate choppy word-by-word accent.', 'Des groupes rythmiques fluides et des voyelles nettes suppriment l’effet haché mot à mot.'),
    ],
    [
      ['la montée de continuation', b('non-final rising pitch (↗)', 'intonation montante annonçant la suite')],
      ['la chute conclusive', b('sentence-final pitch drop (↘)', 'descente de la voix au point final')],
      ['l’accent d’insistance', b('expressive initial stress', 'appui expressif sur la première syllabe')],
      ['une proposition subordonnée', b('a subordinate clause', 'proposition dépendant d’une principale')],
    ],
  ),
];

export default lessons;

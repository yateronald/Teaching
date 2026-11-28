import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Delivering classical French verse or literary prose at C2 level demands far more than fluency—it requires counting the 12 syllables of an alexandrine, voicing e caduc accurately, navigating elevated optional liaisons, and carrying meaning across enjambement without robotic sing-song.',
    'Dire des vers classiques ou lire une prose littéraire au niveau C2 exige bien plus que l’aisance courante : il faut compter les douze syllabes de l’alexandrin, doser le e caduc, maîtriser les liaisons soutenues et franchir l’enjambement sans scansion mécanique.',
  ),
  outcomes: [
    b('Scans and deliver classical 12-syllable alexandrines (6 + 6) with accurate e caduc and diérèse', 'Scander et dire l’alexandrin classique (6 + 6) en respectant le e caduc et la diérèse'),
    b('Distinguish obligatory, optional learned, and forbidden liaisons in formal verse and prose', 'Distinguer liaisons obligatoires, facultatives soutenues et interdites en poésie et en prose'),
    b('Handle enjambement and rejet gracefully without dropping pitch artificially at line ends', 'Franchir l’enjambement et le rejet avec naturel sans casser le sens à la rime'),
    b('Sustain poise, suspended subordinate melody, and unhurried final cadence in literary prose', 'Tenir les périodes de prose littéraire avec souffle, suspension et chute grave'),
  ],
};

const C = 'pr-verse-literary-diction';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['alexandrines-e-caduc-and-cesure', 'alexandrins-e-muet-et-cesure'],
    b('Alexandrines, e caduc & classical metre', 'L’alexandrin, le e caduc et la césure'),
    b('Count 12 syllables reliably in classical verse by applying the golden rules of e caduc, elision at the césure, and diérèse.', 'Compter avec exactitude les douze syllabes de l’alexandrin grâce aux lois du e caduc, de l’élision et de la diérèse.'),
    [
      b('Balance the 6 + 6 hemistichs around the central césure pause', 'Équilibrer les deux hémistiches (6 + 6) autour de la césure centrale'),
      b('Sound e caduc before a consonant inside a line while muting it before vowels and at line end', 'Prononcer le e caduc devant consonne à l’intérieur du vers et l’élider devant voyelle ou à la rime'),
      b('Recognise classical diérèse (tri-om-phe, o-ri-ent, pas-si-on) to preserve the 12-syllable count', 'Reconnaître la diérèse classique (tri-om-phe, pas-si-on) pour préserver le compte des douze syllabes'),
    ],
    13,
    [
      card(
        b('Counting the 12 syllables of an alexandrine', 'Compter les douze syllabes de l’alexandrin'),
        b(
          'The classical **alexandrin** splits into **two balanced halves (*hémistiches*) of 6 syllables** separated by a central breath mark (**la césure //**). To hit 12 syllables, follow three strict metrical laws: **1) Inside a line, final -e (*e caduc*) IS pronounced** as a light syllable (**[ə]**) before a **consonant** (*« Nous par-tî-**mes** cinq cents »* = 6). **2) It vanishes (elides)** before a **vowel or silent h** (*« l’au-**b’à** l’heu-**r’où** »*) and **at the very end of the line** (*rimes féminines* never count as a 13th syllable!). **3) Diérèse** splits certain vowel clusters into two syllables (*tri-om-phe*, *na-ti-on*, *pas-si-on*) to complete the count.',
          'L’**alexandrin classique** se divise en **deux hémistiches de six syllabes** séparés par la **césure (//)**. Trois lois règlent le décompte : **1) À l’intérieur du vers, le e final compte et se prononce** légèrement devant une **consonne** (*« Nous par-tî-**mes** cinq cents »* = 6). **2) Il s’élide** devant **voyelle ou h muet** (*« l’au-**b’à** l’heu-**r’où** »*) et ne compte **jamais** en fin de vers (*rime féminine*). **3) La diérèse** sépare certaines voyelles en deux syllabes (*tri-om-phe*, *na-ti-on*, *pas-si-on*).',
        ),
        {
          table: {
            head: [b('Classical line', 'Vers classique'), b('Metrical scansion (6 // 6)', 'Scansion métrique (6 // 6)')],
            rows: [
              ['Le jour n’est pas plus pur // que le fond de mon cœur. (Racine)', 'Le jour n’est pas plus pur (6) // que le fond de mon cœur (6)'],
              ['Ô temps ! suspends ton vol, // et vous, heures propices ! (Lamartine)', 'Ô temps ! sus-pends ton vol (6) // et vous, heu-res pro-pi-(ces) (6)'],
              ['À vaincre sans péril, // on triomphe sans gloire. (Corneille)', 'À vain-cre sans pé-ril (6) // on tri-om-phe sans gloi-(re) (6)'],
              ['Demain, dès l’aube, à l’heure // où blanchit la campagne… (Hugo)', 'De-main, dès l’aub’ à l’heur’ (6) // où blan-chit la cam-pa-(gne) (6)'],
            ],
          },
          ex: [
            ['Souvent, pour s’amuser, // les hommes d’équipage… (Baudelaire)', b('6 + 6: hom-mes (2 syllables before d’) and -pa-(ge) silent at end.', 'hom-mes devant consonne d’ compte 2 syllabes ; -ge final reste muet.')],
          ],
        },
      ),
      trap(
        b('Never turn e caduc into a loud “EUH”!', 'Ne transformez jamais le e caduc en « EUH » lourd !'),
        b(
          'Even when poetry demands counting *heu-**res** pro-pi-(ces)*, modern C2 diction does **not** shout *heure-EUH*. Keep the sounded **e caduc** feather-light, central, and unaccented—just long enough to mark the rhythmic beat without breaking word cohesion. Equally, never count the silent *-e* of plural verb endings like *-aient* (*chantaient* = 2 syllables, never 3!).',
          'Même lorsque le mètre demande d’entendre *heu-**res** pro-pi-(ces)*, la diction C2 moderne ne martèle pas *heure-EUH* ! Gardez ce **e caduc** léger, discret et sans accent, juste assez présent pour soutenir le rythme. Et ne comptez jamais le *-e-* muet de la terminaison verbale *-aient* (*chantaient* = 2 syllabes).',
        ),
      ),
      flash(
        b('Scansion keys in classical verse', 'Repères de scansion classique'),
        [
          ['e + consonne (milieu de vers)', b('Pronounced & counted as 1 syllable (heu-res pro-pices)', 'Prononcé et compté pour 1 syllabe')],
          ['e + voyelle / h muet', b('Elided & NOT counted (l’aub’ à l’heur’)', 'Élidé et non compté dans le mètre')],
          ['-e / -es / -ent en fin de vers', b('Feminine ending: silent, never counted as 13th beat', 'Rime féminine : finale toujours hors décompte')],
          ['La diérèse (tri-om-phe)', b('Splits two vowels into 2 beats (vs synérèse = 1 beat)', 'Sépare deux voyelles en 2 syllabes')],
          ['La césure (6 // 6)', b('Central rhythmic pivot after syllable 6', 'Pause rythmique centrale après la 6e syllabe')],
        ],
      ),
      mc(
        b('In Lamartine’s « Ô temps ! suspends ton vol, et vous, heures propices ! », why do we pronounce the e of « heures » lightly while silencing the e of « propices »?', 'Dans le vers « Ô temps ! suspends ton vol, et vous, heures propices ! », pourquoi fait-on entendre légèrement le e de « heures » mais pas celui de « propices » ?'),
        [
          'heures precedes the consonant p (counted as syllable 10), whereas propices sits at the line end (feminine rhyme)',
          'heures is plural so -es always sounds in French, whereas propices is an adjective',
          'propices contains a consonant cluster that deletes every final vowel',
          'heures requires a diérèse, whereas propices forbids it',
        ],
        {
          explain: b('Before a consonant inside the verse, e caduc counts (heu-res pro-pi-ces = 4 counted beats); at the end of the line, feminine -es never counts.', 'Devant consonne dans le vers, le e caduc compte ; en fin de vers, la finale féminine ne compte jamais.'),
        },
      ),
      mc(
        b('How does Corneille’s « on triomphe sans gloire » reach 6 syllables in the second hemistich?', 'Comment « on triomphe sans gloire » atteint-il 6 syllabes au second hémistiche ?'),
        [
          'tri-om-phe splits into 3 syllables via diérèse + counted e before s: on (1) tri (2) om (3) phe (4) sans (5) gloi (6)',
          'gloi-re counts as 2 syllables at the end of the line',
          'tri-omphe counts as 2 syllables and sans counts as 2',
          'on inserts an extra pause counted as a full syllable',
        ],
        {
          explain: b('Diérèse on tri-om-phe gives 2 beats for i-o plus 1 for -phe before sans; final -re at line end is silent.', 'La diérèse sur tri-om-phe donne deux syllabes à i-o, plus -phe devant sans ; le -re final ne compte pas.'),
        },
      ),
      sort(
        b('Is the highlighted final -e counted in classical verse scansion or elided/silent?', 'La terminaison en gras compte-t-elle pour une syllabe ou reste-t-elle muette dans le vers ?'),
        [b('Counted (+1 syllable)', 'Comptée (+1 syllabe)'), b('Elided / Silent (0 syllable)', 'Élidée / Muet (0 syllabe)')],
        [
          ['heure**s** propices (devant p)', 0],
          ['à vaincr**e** sans péril (devant s)', 0],
          ['les homm**es** d’équipage (devant d)', 0],
          ['nous partîm**es** cinq cents (devant c)', 0],
          ['l’aub**e** à l’heure (devant à)', 1],
          ['l’heur**e** où blanchit (devant où)', 1],
          ['la campagn**e** (fin de vers)', 1],
          ['mon âm**e** affligée (devant a)', 1],
        ],
      ),
      gap(
        P.complete,
        'Dans « Demain, dès l’aube, à l’heure // où blanchit la campagne », le e de « l’aube » s’___ devant « à », celui de « l’heure » disparaît à la ___ devant « où », et la finale « -gne » de fin de vers reste ___.',
        [['élide'], ['césure'], ['hors décompte']],
        {
          choices: [
            ['élide', 'allonge', 'accentue'],
            ['césure', 'diérèse', 'rime'],
            ['hors décompte', 'accentuée', 'comptée'],
          ],
          explain: b('Both internal e vowels elide before following vowels (à, où), and the final feminine -gne sits outside the 12-beat count.', 'Les deux e s’élident devant voyelle (à, où), et la finale féminine en fin de vers reste hors décompte.'),
        },
      ),
      ord(
        P.order,
        'Dans l’alexandrin classique, le e caduc sonne légèrement devant toute consonne.',
        {
          tr: b('In the classical alexandrine, e caduc sounds lightly before any consonant.', 'Dans l’alexandrin classique, le e caduc sonne légèrement devant toute consonne.'),
          extra: ['jamais'],
          explain: b('Keeping the sounded e feather-light maintains both metre and modern naturalness.', 'Un e caduc très léger respecte à la fois le mètre et le naturel moderne.'),
        },
      ),
    ],
    [
      b('The classical alexandrine divides 6 + 6 across the central césure.', 'L’alexandrin classique se partage en 6 + 6 autour de la césure.'),
      b('Inside a verse, final -e counts and sounds lightly before a consonant, elides before a vowel/h muet, and never counts at line end.', 'Dans le vers, le e final compte devant consonne, s’élide devant voyelle/h muet et ne compte pas en fin de vers.'),
      b('Classical diérèse (o-ri-ent, tri-om-phe) splits vowel pairs to honour the 12-syllable line.', 'La diérèse classique (o-ri-ent, tri-om-phe) sépare certaines voyelles pour maintenir les douze syllabes.'),
    ],
    [
      ['un hémistiche', b('half-line (6 syllables of an alexandrine)', 'moitié d’alexandrin (6 syllabes)')],
      ['la césure', b('central metrical break at syllable 6', 'coupe médiane après la 6e syllabe')],
      ['la diérèse', b('pronouncing adjacent vowels as two syllables', 'dissociation de deux voyelles en deux syllabes')],
      ['une rime féminine', b('line ending in silent -e/-es/-ent', 'rime terminée par un e muet hors décompte')],
    ],
  ),

  lesson(
    C,
    2,
    ['learned-liaisons-and-poetic-prose', 'liaisons-soutenues-et-prose-poetique'],
    b('Optional learned liaisons & forbidden blunders', 'Liaisons soutenues et liaisons interdites'),
    b('Elevate C2 reading and verse with tasteful optional liaisons while steering strictly clear of forbidden cuirs and velours.', 'Enrichir la lecture C2 grâce aux liaisons facultatives soutenues tout en évitant absolument les liaisons interdites.'),
    [
      b('Select tasteful optional liaisons in poetry and formal prose (vers‿elle, des temps‿anciens, ils ont‿aimé)', 'Dosage élégant des liaisons facultatives en poésie et prose soutenue'),
      b('Keep obligatory liaisons intact across determiners, pronouns, and pre-nominal adjectives', 'Respecter sans faille les liaisons obligatoires (déterminant, pronom, adjectif antéposé)'),
      b('Strictly avoid forbidden liaisons after et, after singular nouns, and before h aspiré or onze', 'Proscrire les liaisons interdites après et, après un nom singulier et devant h aspiré ou onze'),
    ],
    13,
    [
      card(
        b('The three tiers of French liaison at C2', 'Les trois degrés de la liaison au niveau C2'),
        b(
          'At C2, liaison reveals mastery of register. **1) Obligatory everywhere**: determiner + noun (*les‿amis*), pronoun + verb (*nous‿avons*), pre-posed adjective + noun (*un‿ancien projet*), fixed phrases (*tout‿à coup*). **2) Optional learned (*liaisons facultatives soutenues*)**: rare in casual speech, yet essential for classical verse and poised formal reading—verb + participle/complement (*je suis‿allé*, *ils ont‿aimé*), preposition/adverb + vowel (*vers‿elle*, *toujours‿utile*, *fort‿étonné*), and plural noun + adjective (*des temps‿anciens*, *les hommes‿illustres*). **3) Strictly forbidden (*interdites*)**: **never** link after **et** (*et | il part*), **never** link from a **singular noun** (*un vent | impétueux*, *un savant | anglais*), and **never** link before **h aspiré** (*les | héros*) or **onze / oui**.',
          'Au niveau C2, la liaison signe la maîtrise du registre. **1) Obligatoires partout** : déterminant + nom (*les‿amis*), pronom + verbe (*nous‿avons*), adjectif antéposé + nom (*un‿ancien projet*). **2) Facultatives soutenues** : discrètes dans la rue, mais précieuses en poésie et en lecture soutenue — auxiliaire + participe (*je suis‿allé*, *ils ont‿aimé*), adverbe/préposition + voyelle (*vers‿elle*, *toujours‿utile*), nom pluriel + adjectif (*des temps‿anciens*). **3) Strictement interdites** : **jamais** après **et** (*et | il part*), **jamais** après un **nom singulier** (*un vent | impétueux*), **jamais** devant **h aspiré** (*les | héros*) ni **onze / oui**.',
        ),
        {
          table: {
            head: [b('Tier', 'Catégorie'), b('Examples', 'Exemples'), b('C2 guidance', 'Conseil C2')],
            rows: [
              ['Obligatory', 'les‿ombres, un‿écho, très‿ancien', 'Always link; dropping sounds broken'],
              ['Learned optional', 'vers‿elle, des temps‿heureux, il est‿allé', 'Link in verse, stage reading, formal prose'],
              ['Forbidden', 'et | il vient, un temps | infini, les | héros', 'NEVER link — marks an error (cuir/velours)'],
            ],
          },
          ex: [
            ['Nous sommes‿allés vers‿elle à travers des temps‿obscurs.', b('We went toward her through dark times.', 'Trois liaisons soutenues élégantes : sommes‿allés, vers‿elle, temps‿obscurs.')],
            ['Un poète | inspiré écrivait avec calme et | audace.', b('An inspired poet wrote with calm and audacity.', 'Liaison interdite après le nom singulier poète et après et !')],
          ],
        },
      ),
      trap(
        b('Beware the “singular noun + adjective” trap!', 'Gare au piège du nom singulier suivi d’un adjectif !'),
        b(
          'Even seasoned speakers sometimes over-correct in formal prose and link a **singular noun** to the next word: *« un savant‿anglais »* ✗ or *« un bruit‿étrange »* ✗. Remember the iron rule: **plural** nouns *may* link in elevated diction (*des savants‿anglais* ✓, *des bruits‿étranges* ✓), while **singular** nouns **never** link forward (*un savant | anglais*, *un bruit | étrange*)! Notice the exception only for fixed historical forms like *les Champs-Élysées* or *un pot-au-feu*, whereas *un savant | anglais* has zero link.',
          'Par excès de zèle en lecture solennelle, on risque parfois de lier un **nom singulier** au mot suivant : *« un savant‿anglais »* ✗ ou *« un bruit‿étrange »* ✗. Retenez la règle d’airain : un nom **pluriel** peut lier en style soutenu (*des savants‿anglais* ✓), un nom **singulier** ne lie **jamais** (*un savant | anglais*, *un bruit | étrange*) !',
        ),
      ),
      flash(
        b('Elevated liaisons vs strict taboos', 'Liaisons élégantes contre interdits absolus'),
        [
          ['des temps‿anciens', b('Plural noun + adj: learned optional [z]', 'Nom pluriel + adjectif : liaison [z] soutenue')],
          ['un temps | ancien', b('Singular noun + adj: strictly forbidden!', 'Nom singulier + adjectif : liaison interdite !')],
          ['vers‿elle / sans‿attendre', b('Preposition + vowel: elevated [z] / [ʁ]', 'Préposition + voyelle : liaison ou enchaînement soigné')],
          ['et | elle sourit', b('After et: strictly forbidden in all registers', 'Après et : liaison toujours interdite')],
          ['des | héros / des | hasards', b('Before h aspiré: strictly forbidden', 'Devant h aspiré : liaison toujours interdite')],
          ['je suis‿heureux / il faut‿agir', b('Verb + adj/infinitive: refined C2 optional link', 'Verbe + attribut/infinitif : liaison soutenue élégante')],
        ],
      ),
      mc(
        b('In a formal C2 literary reading, which sentence handles every liaison rule impeccably?', 'Lors d’une lecture littéraire C2, quelle phrase respecte parfaitement toutes les règles de liaison ?'),
        [
          'Des voix‿anciennes résonnaient encore, et | un silence | immense suivit.',
          'Des voix | anciennes résonnaient‿encore, et‿un silence‿immense suivit.',
          'Des voix‿anciennes résonnaient‿encore, et un silence‿immense suivit.',
          'Des voix | anciennes résonnaient encore, et‿un silence | immense suivit.',
        ],
        {
          explain: b('Plural voix‿anciennes allows learned [z], whereas et | un and singular silence | immense forbid liaison.', 'Le pluriel voix‿anciennes admet la liaison [z], alors que et | un et le singulier silence | immense l’interdisent.'),
        },
      ),
      mc(
        b('Why is « les‿héros » considered an error even when reciting 17th-century tragedy?', 'Pourquoi « les‿héros » constitue-t-il une faute même dans la déclamation d’une tragédie du XVIIe siècle ?'),
        [
          'Because héros begins with an h aspiré that blocks both elision and liaison (unlike l’héroïne)',
          'Because plural determiners never link before nouns starting with h',
          'Because tragedy forbids any [z] liaison sounds',
          'Because héros is borrowed from English',
        ],
        {
          explain: b('héros has an h aspiré (le héros, les | héros), though its derivatives héroïne and héroïsme take silent h (l’héroïne, les‿héroïnes)!', 'héros possède un h aspiré (les | héros), alors que héroïne et héroïsme ont un h muet (les‿héroïnes) !'),
        },
      ),
      sort(
        b('Sort each potential liaison into Elevated / Acceptable in C2 Verse or Strictly Forbidden.', 'Classez chaque liaison potentielle : Admise en diction soutenue ou Strictement interdite.'),
        [b('Acceptable / Elegant in C2 diction', 'Admise en diction soutenue'), b('Strictly forbidden (even at C2)', 'Strictement interdite')],
        [
          ['des temps‿anciens', 0],
          ['ils ont‿aimé', 0],
          ['toujours‿ému', 0],
          ['je suis‿allé', 0],
          ['un temps | ancien', 1],
          ['et | il écouta', 1],
          ['les | héros antiques', 1],
          ['un regard | ardent', 1],
        ],
      ),
      gap(
        P.complete,
        'En lecture littéraire, on peut lier un nom ___ à l’adjectif suivant (« des vers‿immortels »), mais la liaison est toujours ___ après « ___ » et après un nom ___.',
        [['pluriel'], ['interdite'], ['et'], ['singulier']],
        {
          choices: [
            ['pluriel', 'singulier', 'propre'],
            ['interdite', 'obligatoire', 'poétique'],
            ['et', 'sans', 'dans'],
            ['singulier', 'composé', 'féminin'],
          ],
          explain: b('Plural nouns allow elevated liaison before adjectives; singular nouns and the conjunction et strictly forbid it.', 'Le nom pluriel autorise la liaison soutenue devant adjectif ; le nom singulier et la conjonction et l’interdisent toujours.'),
        },
      ),
      ord(
        P.order,
        'Un nom singulier ne fait jamais de liaison avec l’adjectif qui le suit.',
        {
          tr: b('A singular noun never makes a liaison with the adjective that follows it.', 'Un nom singulier ne fait jamais de liaison avec l’adjectif qui le suit.'),
          extra: ['souvent'],
          explain: b('Keep this distinction rigid so formal readings never suffer from false hyper-corrections.', 'Cette limite nette évite toute faute d’hypercorrection en lecture soutenue.'),
        },
      ),
    ],
    [
      b('Optional learned liaisons (ils ont‿aimé, vers‿elle, des temps‿anciens) enrich C2 verse and literary prose.', 'Les liaisons facultatives soutenues (ils ont‿aimé, vers‿elle, des temps‿anciens) rehaussent la diction C2.'),
      b('Never link after et, after a singular noun, or before h aspiré / onze / oui.', 'Ne faites jamais de liaison après et, après un nom singulier, ni devant h aspiré, onze ou oui.'),
      b('Remember the famous pair: les | héros (h aspiré, no link) vs les‿héroïnes (h muet, link).', 'Retenez le contraste célèbre : les | héros (h aspiré) face à les‿héroïnes (h muet).'),
    ],
    [
      ['une liaison facultative', b('optional formal liaison', 'liaison liée au registre soutenu')],
      ['un h aspiré', b('aspirated h blocking liaison/elision', 'h initial interdisant liaison et élision')],
      ['l’hypercorrection', b('false over-linking (e.g. after singular noun)', 'liaison abusive par excès de zèle')],
      ['la déclamation', b('theatrical / classical verse delivery', 'art de dire les vers à haute voix')],
    ],
  ),

  lesson(
    C,
    3,
    ['rhythmic-prose-enjambement-and-poise', 'prose-oratoire-enjambement-et-tenue'],
    b('Enjambement & poise in literary prose', 'Enjambement et tenue de la prose littéraire'),
    b('Avoid robotic line-end stops across enjambement and sustain classical French periodic sentences with unhurried poise.', 'Éviter l’arrêt mécanique à la rime lors d’un enjambement et porter les longues phrases périodiques avec tenue.'),
    [
      b('Carry syntactic and vocal flow smoothly across enjambement and rejet without breaking meaning', 'Respecter la continuité du sens à travers l’enjambement et le rejet sans couper la phrase'),
      b('Distinguish the light rhyme pulse from a full sentence stop in Romantic and modern poetry', 'Distinguer la légère suspension de la rime d’une chute de fin de phrase'),
      b('Shape long C2 prose periods (Proust, Chateaubriand, Yourcenar style) without rushing the closing cadence', 'Conduire les grandes phrases périodiques sans précipiter la chute finale'),
    ],
    13,
    [
      card(
        b('Never turn verse into a ticking metronome', 'Ne transformez jamais les vers en métronome'),
        b(
          'Beginners reciting Hugo or Baudelaire often drop their voice and pause heavily at the end of every single line—even when the sentence spills right over the line break (**l’enjambement**)! Look at Hugo: *« Elle avait pris ce pli dans son âge enfantin / De venir dans ma chambre un peu chaque matin »*. Because *De venir* completes *ce pli*, dropping your pitch on *enfantin* breaks the grammar. Instead, **sustain the pitch gently (↗)** across the rhyme and let the phrase settle cleanly on the **rejet** or syntactic landing.',
          'En récitant Hugo ou Baudelaire, l’erreur classique consiste à baisser la voix et couper sèchement à chaque fin de vers — même quand la phrase déborde au vers suivant (**l’enjambement**) ! Chez Hugo : *« Elle avait pris ce pli dans son âge enfantin / De venir dans ma chambre un peu chaque matin »*. Ne tombez pas la voix sur *enfantin* : **suspendez légèrement la hauteur (↗)** sur la rime et portez le sens jusqu’à la complétude du groupe.',
        ),
        {
          table: {
            head: [b('Literary device', 'Procédé'), b('Example cue', 'Exemple'), b('Voice delivery', 'Interprétation')],
            rows: [
              ['Enjambement', '…dans son âge enfantin / De venir…', 'Sustain pitch ↗ across line end; faint rhythmic touch only'],
              ['Rejet (short landing word)', '…Et le beffroi / Sonne…', 'Light suspense on rhyme, firm weight on Sonne'],
              ['Contre-rejet (start at end)', '…un seul mot. / Demain…', 'Clear pause at period inside line, brisk lift into Demain'],
              ['Période littéraire', 'Long subordinate stack → main verb', 'Hold ascending breath arc ↗ until final resolution ↘'],
            ],
          },
          ex: [
            ['Alors que s’apaisaient les rumeurs du port ↗, une cloche lointaine ↗ tinta sur l’eau immobile ↘.', b('As the harbour murmurs quieted ↗, a distant bell ↗ chimed over the still water ↘.', 'Prose cadencée : tenir la suspension jusqu’au verbe principal tinta.')],
          ],
        },
      ),
      culture(
        b('Why great French prose refuses to rush the last three words', 'Pourquoi la grande prose française ne précipite jamais la fin'),
        b(
          'English speakers often accelerate or trail off softly on the final three words of a long sentence. Classic French prose—from Chateaubriand to Marguerite Yourcenar—relies on **la cadence majeure**: clauses gradually expand toward a weighted, unhurried, clear closing chord (*une chute noble et posée*). Give every final syllable its full breathing space so the last image lingers in the air.',
          'On a parfois tendance à accélérer ou à murmurer les trois derniers mots d’une longue phrase. La prose française — de Chateaubriand à Marguerite Yourcenar — repose sur la **cadence majeure** : la phrase s’élargit vers une chute ample, posée et pleinement articulée, qui laisse l’image finale résonner.',
        ),
      ),
      mc(
        b('When reciting Hugo’s « Elle avait pris ce pli dans son âge enfantin / De venir dans ma chambre un peu chaque matin », what happens if you make a long downward pause after « enfantin »?', 'En disant « Elle avait pris ce pli dans son âge enfantin / De venir dans ma chambre un peu chaque matin », que provoque une chute lourde après « enfantin » ?'),
        [
          'It breaks the infinitive complement (« De venir… ») away from « ce pli » and makes the delivery sing-song',
          'It properly honours classical césure rules',
          'It forces an obligatory liaison between enfantin and de',
          'It turns the alexandrine into a ten-syllable line',
        ],
        {
          explain: b('Across enjambement, syntax wins over a full stop: suspend pitch slightly on the rhyme without dropping.', 'En cas d’enjambement, la continuité syntaxique prime : maintenez une légère suspension sur la rime sans chuter.'),
        },
      ),
      mc(
        b('How should a reader approach a three-clause literary period before reaching the main verb?', 'Comment conduire une phrase périodique à trois subordonnées avant d’atteindre le verbe principal ?'),
        [
          'Keep non-final clauses suspended on gentle continuation rises (↗), then resolve calmly on the main verb and closing cadence (↘)',
          'Drop pitch to a period at the end of every subordinate comma',
          'Race quickly through the closing words so the audience forgets the opening',
          'Pronounce every silent final -e loudly as in 17th-century tragedy',
        ],
        {
          explain: b('Suspended pitch arcs keep the grammatical promise open until the main clause resolves cleanly.', 'Les montées de suspension tiennent la phrase en haleine jusqu’à la résolution du verbe principal.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Enjambement', b('Sentence flows over a line break without a drop', 'La syntaxe franchit la fin du vers sans chute')],
          ['Rejet', b('Short element pushed onto start of next line', 'Bref élément rejeté au début du vers suivant')],
          ['Cadence majeure', b('Broad, unhurried closing balance in literary prose', 'Fin de phrase ample et posée en prose')],
          ['Hémistiche', b('One 6-syllable half of an alexandrine', 'Moitié d’alexandrin de six syllabes')],
        ],
      ),
      gap(
        P.complete,
        'Face à un ___, le récitant maintient une légère ___ sur la rime et porte le sens jusqu’au ___, tandis que la prose périodique achève son mouvement sur une ___ posée.',
        [['enjambement'], ['suspension'], ['rejet'], ['cadence']],
        {
          choices: [
            ['enjambement', 'point final', 'hémistiche'],
            ['suspension', 'chute lourde', 'coupure sèche'],
            ['rejet', 'début', 'titre'],
            ['cadence', 'vitesse', 'ellipse'],
          ],
          explain: b('Enjambement calls for light suspension carrying cleanly to the rejet; literary prose closes on a measured cadence.', 'L’enjambement appelle une légère suspension jusqu’au rejet ; la prose littéraire se conclut sur une cadence posée.'),
        },
      ),
      dlg(
        b('Coaching a reading for a cultural radio programme', 'Préparer une lecture littéraire pour France Culture'),
        b('Director Hélène coaches an actor, Damien, recording a literary passage and two lines of verse.', 'Hélène dirige Damien lors de l’enregistrement d’une lecture poétique et littéraire.'),
        [['Hélène', 'f'], ['Damien', 'm']],
        [
          [0, 'Damien, sur le premier quatrain, tu marques encore la rime comme un métronome ! Regarde : « …les arbres / Frissonnaient… ».', b('Damien, on the first quatrain, you’re still punching the rhyme like a metronome! Look: “…the trees / Shivered…”.', 'Tu marques encore la rime comme un métronome sur « les arbres / Frissonnaient ».')],
          [1, {
            options: [
              'C’est un rejet ! Je vais suspendre légèrement sur arbres, sans couper le souffle, puis poser Frissonnaient avec gravité.',
              'Je vais ajouter une liaison en [z] après arbres singulier et couper une seconde avant Frissonnaient.',
              'Je vais accélérer très vite sur Frissonnaient pour rattraper le temps de la pause.',
            ],
            explain: b('Light suspension across the line break honours both the verse line and the subject-verb link.', 'La suspension légère respecte à la fois le vers et le lien sujet-verbe.'),
          }],
          [0, 'Beaucoup mieux ! Et dans la phrase de Chateaubriand ensuite, attention à tes trois derniers mots…', b('Much better! And in the Chateaubriand sentence next, watch your last three words…', 'Beaucoup mieux ! Attention aux trois derniers mots de Chateaubriand…')],
          [1, {
            options: [
              'Oui, je les ai précipités. Je vais tenir l’arc jusqu’à la fin et poser la chute sans faiblir.',
              'Oui, j’aurais dû placer une césure obligatoire de six syllabes après chaque virgule.',
              'Oui, je vais prononcer les trois derniers mots sur un plateau très aigu.',
            ],
            explain: b('Literary prose asks for unhurried final closure rather than trailing off or rushing the last image.', 'La prose littéraire demande une chute posée et pleine, jamais précipitée ni étouffée.'),
          }],
          [0, 'Parfait, on garde cette prise !', b('Perfect, we’ll keep that take!', 'Parfait, on garde cette prise !')],
        ],
      ),
      write(
        b('Write and annotate a 40–65 word literary prose sentence or alexandrine couplet for delivery', 'Rédiger et annoter 40–65 mots de prose littéraire ou deux alexandrins'),
        b('Write 40–65 words of evocative French literary prose (one well-structured periodic sentence with two subordinate clauses and an unhurried closing image) OR two classical 12-syllable lines plus a brief performance note marking //, ↗, ↘, and any optional learned liaison (‿).', 'Rédigez 40 à 65 mots : soit une belle phrase périodique littéraire (deux subordonnées et une cadence finale ample), soit deux alexandrins suivis d’une note de diction indiquant //, ↗, ↘ et les liaisons soutenues (‿).'),
        40,
        65,
        [
          b('Include clear delivery marks (↗, ↘, and optional liaison ‿ where appropriate)', 'Intégrer des repères de diction (↗, ↘ et liaison soutenue ‿ si pertinente)'),
          b('Observe strict liaison accuracy (no forbidden link after et or singular nouns)', 'Respecter strictement les interdits de liaison (jamais après et ni nom singulier)'),
          b('Shape a balanced, unhurried closing cadence', 'Soigner une chute finale ample et posée'),
        ],
        'Lorsque le soir descend sur les quais‿endormis ↗, que les dernières voiles glissent vers‿elle dans l’ombre dorée ↗, la ville semble retenir son souffle ↗ avant de s’abandonner, lente et silencieuse, au calme profond de la nuit ↘. Note : pas de liaison après « ville » ni avant « calme », cadence finale ralentie.',
      ),
    ],
    [
      b('During enjambement and rejet, follow grammar across the line break with gentle pitch suspension rather than mechanical stops.', 'En cas d’enjambement ou de rejet, suivez la syntaxe par une légère suspension sans chute mécanique.'),
      b('In periodic literary prose, hold ascending continuation contours until the main verb and close on a calm, full cadence.', 'En prose périodique, tenez la suspension jusqu’au verbe principal et posez la chute avec calme.'),
      b('Combine clean metrical awareness, tasteful learned liaisons, and zero hyper-corrections for effortless C2 poise.', 'Alliez justesse métrique, liaisons soutenues choisies et absence d’hypercorrection pour une tenue C2.'),
    ],
    [
      ['un enjambement', b('sentence continuing past a verse line end', 'dépassement de la phrase au-delà du vers')],
      ['un rejet', b('short word/phrase placed at next line’s start', 'mot court rejeté au début du vers suivant')],
      ['une phrase périodique', b('multi-clause literary sentence building to a climax', 'longue phrase structurée vers sa chute')],
      ['la cadence majeure', b('expanded, dignified prose closing rhythm', 'équilibre ample d’une fin de phrase')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Natural French flows in connected breath groups—yet one wrong liaison sounds robotic, while missing an obligatory one sounds choppy. This B1 clinic masters the three main liaison sounds ([z], [t], [n]), locks in the daily blocks where liaison is mandatory, and shows you strictly where to stop (after et, singular nouns, and before h aspiré).',
    'Le français naturel s’écoule d’un seul souffle grâce aux liaisons — mais une liaison manquante coupe le rythme et une liaison fautive choque l’oreille. Ce cours B1 maîtrise les trois sons clés ([z], [t], [n]), fixe les groupes où la liaison est obligatoire et indique exactement où l’interdire (après et, un nom singulier et devant h aspiré).',
  ),
  outcomes: [
    b('Transform written -s/-x/-z into [z], -d/-t into [t], and -n into [n] automatically in nous avons, deux heures, c’est un ami', 'Transformer automatiquement -s/-x/-z en [z], -d/-t en [t] et -n en [n] dans nous avons, deux heures, c’est un ami'),
    b('Separate liaison from enchaînement and use [z] liaison to tell ils ont apart from ils sont', 'Distinguer liaison et enchaînement et séparer nettement ils ont [z] de ils sont [s]'),
    b('Apply obligatory liaisons reliably inside determiner + noun, pronoun + verb, and adjective + noun groups', 'Réaliser sans hésiter les liaisons obligatoires (déterminant + nom, pronom + verbe, adjectif + nom)'),
    b('Skip forbidden liaisons after et, after singular nouns, and before h aspiré (les haricots, un héros, en haut)', 'Éviter les liaisons interdites après et, après un nom singulier et devant h aspiré (les haricots, en haut)'),
  ],
};

const C = 'pr-liaison-everyday';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['three-core-liaison-sounds-z-t-n', 'les-trois-sons-de-liaison-z-t-n'],
    b('The three liaison sounds: [z], [t] & [n]', 'Les trois sons de liaison : [z], [t] et [n]'),
    b('Wake up silent final consonants cleanly as [z], [t], or [n] before a vowel or silent h.', 'Réveiller la consonne finale muette en [z], [t] ou [n] devant voyelle ou h muet.'),
    [
      b('Produce [z] for s/x/z (nous avons, deux heures), [t] for d/t (grand ami, c’est un), and [n] for n (un ami)', 'Produire [z] (s/x/z), [t] (d/t, dont grand ami) et [n] (un, mon, on, en)'),
      b('Know the two handy bonus shifts: [v] in neuf heures / neuf ans and [ʁ] in premier étage', 'Connaître les deux cas spéciaux utiles : [v] (neuf heures/ans) et [ʁ] (premier étage)'),
      b('Distinguish ils ont [ilzɔ̃] from ils sont [ilsɔ̃] solely by liaison voicing', 'Séparer nettement ils ont [ilzɔ̃] de ils sont [ilsɔ̃] grâce au voisement de la liaison'),
    ],
    13,
    [
      card(
        b('Liaison wakes up a silent letter—and shifts its sound!', 'La liaison réveille une lettre muette — et transforme son son !'),
        b(
          'In **liaison**, a normally silent final consonant wakes up and attaches to the **start of the next word** when that word begins with a **vowel or silent h**. Watch the letter-to-sound rules carefully: 1) **-s, -x, -z** ALWAYS become a voiced **[z]**: *nous avons* [nu-za-vɔ̃], *deux heures* [dø-zœʁ], *chez eux* [ʃe-zø]. 2) **-t** AND **-d** BOTH become a crisp **[t]**: *c’est un ami* [sɛ-tɛ̃-nami], *un grand hôtel* [ɡʁɑ̃-totɛl] (NOT *[d]*!). 3) **-n** sounds **[n]** while keeping or lightly softening nasality: *un ami* [ɛ̃-nami], *en été* [ɑ̃-nete]. Bonus: **neuf** turns into **[v]** before *heures* and *ans* (*neuf heures* = [nœ-vœʁ])!',
          'Dans une **liaison**, une consonne finale normalement muette se réveille et passe **au début du mot suivant** (commençant par une voyelle ou un h muet). Attention aux changements de son : 1) **-s, -x, -z** deviennent toujours **[z]** : *nous avons*, *deux heures*, *chez eux*. 2) **-t** ET **-d** deviennent tous deux **[t]** : *c’est un ami*, *un grand hôtel* (jamais *[d]* !). 3) **-n** sonne **[n]** : *un ami*, *en été*. Bonus : **neuf** passe à **[v]** devant *heures* et *ans* (*neuf heures* = [nœvœʁ]) !',
        ),
        {
          table: {
            head: [b('Written ending', 'Fin écrite'), b('Liaison sound', 'Son de liaison'), b('Examples', 'Exemples')],
            rows: [
              ['-s, -x, -z', '[z]', 'nous avons [nu-za-vɔ̃], deux heures [dø-zœʁ], chez eux [ʃe-zø]'],
              ['-t, -d', '[t]', 'c’est un [sɛ-tœ̃], grand ami [gʁɑ̃-tami], quand il [kɑ̃-til]'],
              ['-n', '[n]', 'un ami [œ̃-nami], mon école [mɔ̃-nekɔl], on arrive [ɔ̃-naʁiv]'],
              ['-f (heures / ans)', '[v]', 'neuf heures [nœ-vœʁ], neuf ans [nœ-vɑ̃]'],
            ],
          },
          ex: [
            ['Nous avons deux heures de libre chez eux.', 'We have two hours free at their place.'],
            ['C’est un grand ami : il arrive à neuf heures.', 'He is a close friend: he arrives at nine o’clock.'],
          ],
        },
      ),
      tip(
        b('ils ont [ilzɔ̃] vs. ils sont [ilsɔ̃]: one buzz changes the verb!', 'ils ont [ilzɔ̃] contre ils sont [ilsɔ̃] : un seul bourdonnement change le verbe !'),
        b(
          'In **ils ont** (*they have*), the **-s** makes a voiced **[z]** liaison (*il-zont* [ilzɔ̃]). In **ils sont** (*they are*), the **s-** of *sont* is a voiceless hiss **[s]** (*il-ssont* [ilsɔ̃]). Put your fingers lightly on your throat: **[z]** buzzes; **[s]** does not!',
          'Dans **ils ont**, la liaison met un **[z]** sonore qui vibre (*il-zont*). Dans **ils sont**, le **s** initial de *sont* reste un **[s]** sourd qui siffle (*il-ssont*). Posez deux doigts sur la gorge : **[z]** vibre, **[s]** reste muet de vibration !',
        ),
      ),
      flash(
        b('Liaison sound shifts', 'Les sons de liaison essentiels'),
        [
          ['nous avons [nu-za-vɔ̃]', b('we have (-s → [z] attached to avons)', 'nous avons (-s → [z] lié à avons)')],
          ['deux heures [dø-zœʁ]', b('two hours / two o’clock (-x → [z])', 'deux heures (-x → [z])')],
          ['grand ami [gʁɑ̃-tami]', b('great friend (-d becomes [t], never [d]!)', 'grand ami (-d sonne [t], jamais [d] !)')],
          ['c’est un ami [sɛ-tɛ̃-nami]', b('double link: -t → [t], then -n → [n]', 'double liaison : -t → [t], puis -n → [n]')],
          ['neuf heures [nœ-vœʁ]', b('nine o’clock (-f shifts to [v] before heures/ans)', 'neuf heures (-f devient [v] devant heures/ans)')],
        ],
      ),
      mc(
        b('How is « un grand ami » pronounced in natural French?', 'Comment prononce-t-on « un grand ami » en français naturel ?'),
        [
          b('un gran-t-ami (written -d shifts to [t] in liaison)', '« un gran-t-ami » (le -d final se prononce [t] en liaison)'),
          b('un gran-d-ami (keep a hard [d] sound between the words)', '« un gran-d-ami » (on garde un [d] sonore)'),
          b('un grand / ami (leave a crisp pause with no link)', '« un grand / ami » (on coupe sans aucune liaison)'),
          b('un gran-z-ami (add a [z] sound before ami)', '« un gran-z-ami » (on ajoute un [z])'),
        ],
        {
          explain: b('In liaison, both -t and -d always sound [t]: grand ami = [gʁɑ̃tami], quand il vient = [kɑ̃til].', 'En liaison, -d devient toujours [t] : grand ami [gʁɑ̃tami], quand il [kɑ̃til].'),
        },
      ),
      conj(
        'avoir',
        b('Present tense (watch the [z] liaison on nous, vous, ils!)', 'Présent (liaisons en [z] obligatoires au pluriel !)'),
        [
          ['j’', 'ai'],
          ['tu', 'as'],
          ['il', 'a'],
          ['nous', 'avons'],
          ['vous', 'avez'],
          ['ils', 'ont'],
        ],
        {
          given: [0, 2],
          prompt: b('Conjugate avoir in the present—remember nous avons, vous avez, ils ont ALL carry a [z] liaison!', 'Conjuguez avoir au présent : nous avons, vous avez et ils ont portent tous une liaison en [z] !'),
          explain: b('nous_avons [nuzavɔ̃], vous_avez [vuzave], ils_ont [ilzɔ̃] — the [z] prevents confusion with ils sont [ilsɔ̃]!', 'nous_avons, vous_avez, ils_ont prennent tous [z], à la différence de ils sont [ilsɔ̃].'),
        },
      ),
      sort(
        b('Sort each phrase by the liaison sound heard between the words: [z], [t], or [n].', 'Classez chaque groupe selon le son de liaison entendu : [z], [t] ou [n].'),
        [b('Sound [z]', 'Son [z]'), b('Sound [t]', 'Son [t]'), b('Sound [n]', 'Son [n]')],
        [
          ['nous avons', 0],
          ['grand hôtel', 1],
          ['un ami', 2],
          ['deux heures', 0],
          ['quand il arrive', 1],
          ['mon école', 2],
        ],
      ),
      pairs(
        b('Match each written pair with its contrasting liaison partner.', 'Associez chaque forme avec liaison en [z] à sa forme voisine à distinguer.'),
        [
          ['ils ont', 'ils sont'],
          ['nous avons', 'nous savons'],
          ['les auteurs', 'les sauteurs'],
          ['deux ans', 'deux cents'],
        ],
        true,
      ),
      gap(
        P.complete,
        '___ un ___ hôtel où ___ déjà séjourné à ___ heures pour voir nos amis ___ Italie.',
        [['C’est'], ['grand'], ['nous avons'], ['neuf'], ['en']],
        {
          choices: [
            ['C’est', 'Chez', 'Deux'],
            ['grand', 'neuf', 'nous'],
            ['nous avons', 'ils sont', 'je suis'],
            ['neuf', 'c’est', 'mon'],
            ['en', 'grand', 'chez'],
          ],
          tr: b('It’s a big hotel where we already stayed at nine o’clock to see our friends in Italy.', 'C’est un grand hôtel où nous avons déjà séjourné à neuf heures pour voir nos amis en Italie.'),
          explain: b('Practise every link smoothly: C’est_un [t], grand_hôtel [t], nous_avons [z], neuf_heures [v], amis_en [z] / en_Italie [n].', 'Enchaînez : C’est_un [t], grand_hôtel [t], nous_avons [z], neuf_heures [v], en_Italie [n].'),
        },
      ),
      ord(
        P.order,
        'Quand il arrive à deux heures, nous avons une réunion.',
        {
          tr: b('When he arrives at two o’clock, we have a meeting.', 'Quand il arrive à deux heures, nous avons une réunion.'),
          extra: ['sont'],
          explain: b('Chain [t] (quand_il), [z] (deux_heures), and [z] (nous_avons) seamlessly.', 'Enchaînez quand_il [t], deux_heures [z] et nous_avons [z].'),
        },
      ),
    ],
    [
      b('In liaison: -s/-x/-z → [z], -d/-t → [t], -n → [n], and neuf heures/ans → [v].', 'En liaison : -s/-x/-z → [z], -d/-t → [t], -n → [n], et neuf heures/ans → [v].'),
      b('Buzzing [z] keeps ils ont [ilzɔ̃] distinct from voiceless ils sont [ilsɔ̃].', 'Le [z] sonore sépare nettement ils ont [ilzɔ̃] de ils sont [ilsɔ̃].'),
      b('Say the liaison consonant as the START of the second word: deux_heures = [dø-zœʁ].', 'Placez la consonne de liaison au DÉBUT du second mot : deux_heures = [dø-zœʁ].'),
    ],
    [
      ['nous avons [nuzavɔ̃]', b('we have (-s → [z])', 'nous avons (-s → [z])')],
      ['deux heures [døzœʁ]', b('two o’clock (-x → [z])', 'deux heures (-x → [z])')],
      ['grand ami [gʁɑ̃tami]', b('great friend (-d → [t])', 'grand ami (-d → [t])')],
      ['neuf heures [nœvœʁ]', b('nine o’clock (-f → [v])', 'neuf heures (-f → [v])')],
      ['ils ont / ils sont', b('they have [z] / they are [s]', 'ils ont [z] / ils sont [s]')],
    ],
  ),

  lesson(
    C,
    2,
    ['obligatory-liaisons-daily-blocks', 'liaisons-obligatoires-du-quotidien'],
    b('Obligatory liaisons in daily rhythm blocks', 'Les liaisons obligatoires du quotidien'),
    b('Connect tight grammatical groups smoothly while distinguishing liaison from enchaînement.', 'Savoir quels blocs exigent la liaison et séparer liaison et enchaînement.'),
    [
      b('Always link Determiner + Noun (les enfants), Pronoun + Verb (on écoute), and Adjective + Noun (bon appétit)', 'Toujours lier Déterminant + Nom, Pronom + Verbe et Adjectif + Nom'),
      b('Link short prepositions/adverbs (en été, dans un mois, très utile, chez elle) and c’est + vowel', 'Lier prépositions/adverbes courts (en été, dans un mois, très utile, chez elle) et c’est'),
      b('Distinguish liaison (waking a silent letter: un_ami) from enchaînement (linking a pronounced letter: une_amie)', 'Distinguer liaison (lettre muette réveillée) et enchaînement (consonne déjà prononcée)'),
    ],
    13,
    [
      card(
        b('Where native speakers ALWAYS make the liaison', 'Où la liaison est systématique dans la langue courante'),
        b(
          'You never need to guess: liaison is **obligatory** whenever two words are tightly welded inside the same small rhythm block: 1) **Determiner + noun/adj**: *les_enfants, des_amis, mes_idées, deux_étages*. 2) **Pronoun + verb** (or verb + pronoun): *on_arrive, nous_écoutons, vous_allez, ils_aiment, vient-il ?*. 3) **Adjective BEFORE noun**: *petit_ami, bon_appétit, beaux_yeux*. 4) **Short 1-syllable prep/adverb + next word**: *en_été, dans_un mois, sans_hésiter, très_utile, plus_intéressant*, plus **c’est_impossible / il est_ici**.',
          'Nul besoin d’hésiter : la liaison est **obligatoire** à l’intérieur des petits blocs soudés : 1) **Déterminant + nom/adj** : *les_enfants, des_amis, mes_idées, deux_étages*. 2) **Pronom + verbe** (et inversion) : *on_arrive, nous_écoutons, vous_allez, vient-il ?*. 3) **Adjectif AVANT le nom** : *petit_ami, bon_appétit, beaux_yeux*. 4) **Petits mots outils** (*en_été, dans_un mois, sans_hésiter, très_utile*) ainsi que **c’est_impossible / il est_ici**.',
        ),
        {
          table: {
            head: [b('Block', 'Bloc grammatical'), b('Liaison examples', 'Liaisons obligatoires'), b('Sound', 'Son')],
            rows: [
              [b('Determiner + noun', 'Déterminant + nom'), 'les_enfants, ces_étudiants, aucun_effort', '[z], [n]'],
              [b('Pronoun + verb', 'Pronom + verbe'), 'on_a, nous_habitons, elles_écrivent', '[n], [z]'],
              [b('Adjective + noun', 'Adjectif + nom'), 'petit_appartement, beaux_yeux, premiers_étages', '[t], [z]'],
              [b('Short prep/adv + word', 'Mot outil court + mot'), 'en_avance, dans_une heure, très_aimable', '[n], [z]'],
            ],
          },
          ex: [
            ['Les_enfants arrivent dans_une heure : bon_appétit !', 'The children arrive in an hour: enjoy your meal!'],
            ['C’est_une très_ancienne maison avec de beaux_arbres.', 'It is a very old house with lovely trees.'],
          ],
        },
      ),
      tip(
        b('Liaison vs. Enchaînement: spot the difference!', 'Liaison contre enchaînement : ne les confondez pas'),
        b(
          'In **un_ami** [ɛ̃-nami], the *n* only wakes up before *ami*—that is **liaison**. In **une_amie** [y-nami], the *n* of *une* is **already pronounced** even alone—it just glides over onto *amie* (**enchaînement**)! Same for **pour_elle** [pu-ʁɛl] and **il_arrive** [i-laʁiv]. Both give French its seamless legato!',
          'Dans **un_ami**, le *n* ne s’entend qu’en **liaison**. Dans **une_amie**, le *n* de *une* se prononce déjà seul : il glisse simplement sur la voyelle suivante (**enchaînement**), comme dans **pour_elle** ou **il_arrive** ! Les deux créent le même débit continu.',
        ),
      ),
      flash(
        b('Daily obligatory liaison blocks', 'Blocs de liaison obligatoires'),
        [
          ['les enfants [le-zɑ̃fɑ̃]', b('the children (determiner + noun: [z])', 'les enfants (déterminant + nom : [z])')],
          ['bon appétit [bɔ-napeti]', b('enjoy your meal (adj + noun: [n])', 'bon appétit (adjectif + nom : [n])')],
          ['beaux yeux [bo-zjø]', b('lovely eyes (adj + noun: -x → [z])', 'beaux yeux (adjectif + nom : -x → [z])')],
          ['très utile [tʁɛ-zytil]', b('very useful (short adverb + adj: [z])', 'très utile (adverbe court + adj : [z])')],
          ['en avance [ɑ̃-navɑ̃s]', b('early / ahead (short prep + noun: [n])', 'en avance (préposition courte + nom : [n])')],
        ],
      ),
      mc(
        b('In which phrase is liaison OBLIGATORY in all registers of French?', 'Dans quel groupe la liaison est-elle OBLIGATOIRE dans tous les registres ?'),
        [
          b('des_études intéressantes (determiner + noun)', 'des_études intéressantes (déterminant + nom)'),
          b('des études_intéressantes (plural noun + adjective after it)', 'des études_intéressantes (nom pluriel + adjectif placé après)'),
          b('un étudiant_aimable (singular noun + adjective)', 'un étudiant_aimable (nom singulier + adjectif)'),
          b('tu parles_avec lui (2nd-person -es + preposition)', 'tu parles_avec lui (verbe en -es + préposition)'),
        ],
        {
          explain: b('Determiner + noun (des_études) is strictly obligatory; plural noun + adjective is optional/formal, and singular noun + adjective is forbidden!', 'Déterminant + nom (des_études) est toujours obligatoire ; nom pluriel + adjectif est facultatif ; nom singulier + adjectif est interdit.'),
        },
      ),
      sort(
        b('Sort each phrase into Liaison (wakes silent letter) or Enchaînement (glides already-spoken consonant).', 'Classez chaque groupe : liaison (lettre muette réveillée) ou enchaînement (consonne déjà prononcée).'),
        [b('Liaison (silent letter wakes)', 'Liaison (lettre muette)'), b('Enchaînement (spoken letter glides)', 'Enchaînement (consonne déjà orale)')],
        [
          ['un ami', 0],
          ['une amie', 1],
          ['les enfants', 0],
          ['il arrive', 1],
          ['très utile', 0],
          ['pour elle', 1],
        ],
        {
          explain: b('un, les, très have silent final consonants when said alone (liaison); une, il, pour already sound their final consonant (enchaînement).', 'un, les, très ont une finale muette isolément (liaison) ; une, il, pour prononcent déjà leur consonne (enchaînement).'),
        },
      ),
      pairs(
        b('Match each obligatory liaison block with its grammatical category.', 'Associez chaque liaison obligatoire à sa catégorie.'),
        [
          ['mes idées', b('determiner + noun [z]', 'déterminant + nom [z]')],
          ['vous écoutez', b('pronoun + verb [z]', 'pronom + verbe [z]')],
          ['petit appartement', b('pre-noun adjective + noun [t]', 'adjectif antéposé + nom [t]')],
          ['dans un mois', b('short preposition + determiner [z]', 'préposition courte + déterminant [z]')],
          ['c’est impossible', b('c’est + adjective [t]', 'c’est + adjectif [t]')],
        ],
      ),
      gap(
        P.complete,
        '___ bien que ___ est ___ pour visiter les ___ quartiers ___ été.',
        [['On sait'], ['c’est'], ['très utile'], ['anciens'], ['en']],
        {
          choices: [
            ['On sait', 'Nous allons', 'Très utile'],
            ['c’est', 'dans', 'mes'],
            ['très utile', 'bon appétit', 'en avance'],
            ['anciens', 'en', 'chez'],
            ['en', 'petit', 'beaux'],
          ],
          tr: b('We know that it is very useful for visiting the old neighbourhoods in summer.', 'On sait bien que c’est très utile pour visiter les anciens quartiers en été.'),
          explain: b('Notice four tight obligatory links: c’est_un/très_utile [t/z], les_anciens [z], en_été [n].', 'Enchaînez c’est, très_utile [z], les_anciens [z] et en_été [n].'),
        },
      ),
      ord(
        P.order,
        'Nous arrivons en avance dans un petit hôtel.',
        {
          tr: b('We arrive early at a small hotel.', 'Nous arrivons en avance dans un petit hôtel.'),
          extra: ['beaux'],
          explain: b('Every boundary here takes a smooth link: Nous_arrivons [z], en_avance [n], dans_un [z], petit_hôtel [t]!', 'Chaque limite se lie naturellement : Nous_arrivons [z], en_avance [n], dans_un [z], petit_hôtel [t] !'),
        },
      ),
      dlg(
        b('Greeting dinner guests at the door', 'Accueillir des invités pour le dîner'),
        b('Léo and Sarah make every everyday liaison smoothly without pausing.', 'Léo et Sarah accueillent leurs invités en enchaînant les liaisons du quotidien.'),
        [['Sarah', 'f2'], ['Léo', 'm']],
        [
          [0, 'Bonsoir Léo ! Tu es en avance, entre vite : nous avons déjà préparé l’apéritif !', 'Good evening Léo! You’re early, come right in: we’ve already set up the aperitif!'],
          [1, {
            options: [
              'Merci beaucoup ! C’est un très joli appartement, et les enfants vont déjà beaucoup mieux ?',
              'Oui, les_haricots et un_ami et_un chat.',
              'Non, c’est_impossible chez moi en_automne.',
            ],
            explain: b('« C’est_un » [t], « les_enfants » [z] sound completely natural as a welcoming reply.', '« C’est_un » [t] et « les_enfants » [z] sonnent tout à fait naturels.'),
          }],
          [0, 'Oui, merci ! Ils ont encore faim après deux heures de parc. Bon appétit à tous !', 'Yes, thanks! They’re still hungry after two hours at the park. Enjoy your meal, everyone!'],
          [1, 'Merci ! Ces assiettes ont l’air délicieuses !', 'Thanks! These plates look delicious!'],
        ],
      ),
    ],
    [
      b('Liaison is obligatory in determiner+noun, pronoun+verb, pre-noun adjective+noun, and short prep/adv blocks.', 'La liaison est obligatoire dans déterminant+nom, pronom+verbe, adjectif+nom et mot outil court.'),
      b('Liaison wakes a silent letter (un_ami); enchaînement carries over an already-spoken one (une_amie).', 'La liaison réveille une lettre muette (un_ami) ; l’enchaînement glisse une consonne déjà orale (une_amie).'),
      b('Say the linked consonant lightly at the start of the following word for clean French flow.', 'Prononcez la consonne de liaison au début du mot suivant sans coupure.'),
    ],
    [
      ['les enfants [lezɑ̃fɑ̃]', b('the children (obligatory [z])', 'les enfants (liaison [z])')],
      ['bon appétit [bɔnapeti]', b('enjoy your meal (obligatory [n])', 'bon appétit (liaison [n])')],
      ['beaux yeux [bozjø]', b('lovely eyes (-x → [z])', 'beaux yeux (-x → [z])')],
      ['très utile [tʁɛzytil]', b('very useful (adverb + adj [z])', 'très utile (liaison [z])')],
      ['en avance [ɑ̃navɑ̃s]', b('early (prep + noun [n])', 'en avance (liaison [n])')],
    ],
  ),

  lesson(
    C,
    3,
    ['forbidden-liaisons-et-and-h-aspire', 'liaisons-interdites-et-h-aspire'],
    b('Forbidden liaisons: skip et, singular nouns & h aspiré', 'Liaisons interdites : et, nom singulier et h aspiré'),
    b('Stop making the #1 learner error by cleanly skipping et, singular noun boundaries, and h aspiré words.', 'Éviter la faute n° 1 en coupant net après et, après un nom singulier et devant h aspiré.'),
    [
      b('NEVER link after the conjunction et (un café / et un croissant — never *et_t_un*)', 'Ne JAMAIS lier après la conjonction et (un café et / un croissant, jamais *et_t_un*)'),
      b('Stop liaison after any singular noun (un train / agréable, un étudiant / anglais)', 'Couper la liaison après un nom singulier (un train / agréable, un étudiant / anglais)'),
      b('Separate h muet (les_hommes, un_hôtel) from h aspiré (les / haricots, les / héros, en / haut) and onze/oui', 'Séparer h muet (les_hommes, un_hôtel) du h aspiré (les / haricots, les / héros, en / haut) et de onze/oui'),
    ],
    13,
    [
      card(
        b('The three golden STOP signs of French liaison', 'Les trois feux rouges absolus de la liaison'),
        b(
          'Even advanced learners sometimes link where native speakers **never** do—making French sound stilted or wrong! Lock in three strict **forbidden liaisons**: 1) **After ET** (and): NEVER link *et* to the next word! Say **un café et / un thé** (never *et-t-un*). 2) **After a singular noun**: NEVER link a singular noun to the word after it: **un train / important**, **un étudiant / italien**, **un chat / adorable**. 3) **Before H ASPIRÉ** (and *onze / oui / uh*): words like **haricot, héros, haut, hasard, hamburger, hockey, Hollande** block liaison like a wall! Say **les / haricots** [le aʁiko], **en / haut** [ɑ̃ o], **les / héros** [le eʁo]—whereas **h muet** (*hôtel, homme, heure, hiver*) links normally (**les_hommes, un_hôtel**)!',
          'Même à un bon niveau, lier là où il ne faut pas trahit aussitôt ! Retenez trois **liaisons formellement interdites** : 1) **Après ET** : jamais de liaison ! Dites **un café et / un thé** (jamais *et-t-un*). 2) **Après un nom singulier** : **un train / important**, **un étudiant / italien**, **un chat / adorable** — coupure nette ! 3) **Devant un H ASPIRÉ** (et devant *onze, oui*) : **haricot, héros, haut, hasard, hamburger, hockey** dressent un mur ! Dites **les / haricots**, **en / haut**, **les / héros** — contrairement au **h muet** (*les_hommes, un_hôtel*) !',
        ),
        {
          table: {
            head: [b('Rule', 'Règle'), b('Forbidden ❌', 'Interdit ❌'), b('Correct ✅', 'Correct ✅')],
            rows: [
              [b('Never after et', 'Jamais après et'), '*et_t_un ami*', 'et / un_ami'],
              [b('Never after singular noun', 'Jamais après nom singulier'), '*un étudiant_t_anglais*', 'un_étudiant / anglais'],
              [b('Never before h aspiré', 'Jamais devant h aspiré'), '*les_z_haricots / les_z_héros*', 'les / haricots · les / héros'],
              [b('Never before onze / oui', 'Jamais devant onze / oui'), '*les_z_onze joueurs*', 'les / onze joueurs'],
            ],
          },
          ex: [
            ['J’ai commandé un café et / un croissant avec des_œufs.', 'I ordered a coffee and a croissant with eggs.'],
            ['Les_hommes admirent les / héros et mangent des / haricots verts.', 'The men admire the heroes and eat green beans.'],
          ],
        },
      ),
      trap(
        b('One silent letter—two completely opposite behaviours: héroïne vs. héros!', 'H muet contre H aspiré : le piège classique de héros / héroïne'),
        b(
          'Compare **un_hôtel** [n], **les_hommes** [z], **des_heures** [z] (**h muet**: links smoothly) with **les / héros** [le eʁo], **en / haut** [ɑ̃ o], **un / hasard** [ɛ̃ azaʁ], **les / haricots** (**h aspiré**: zero liaison and NO *l’* contraction—you say *le héros*, *la Hollande*!). Fun quirk: *un / héros* blocks liaison, yet *une_héroïne* links by enchaînement!',
          'Comparez **un_hôtel**, **les_hommes**, **des_heures** (**h muet** : liaison normale) avec **les / héros**, **en / haut**, **un / hasard**, **les / haricots** (**h aspiré** : aucune liaison ni élision : *le héros*, *la Hollande* !).',
        ),
      ),
      flash(
        b('H aspiré & forbidden liaison watchlist', 'Mots pièges : liaisons interdites et h aspiré'),
        [
          ['et / un ami', b('and a friend — NEVER pronounce the t of et!', 'et / un ami — ne prononcez jamais le t de et !')],
          ['les / haricots', b('the beans (h aspiré: no [z], clear break)', 'les / haricots (h aspiré : aucune liaison [z])')],
          ['les / héros', b('the heroes (h aspiré: le héros, les / héros)', 'les / héros (h aspiré : le héros, sans [z])')],
          ['en / haut', b('upstairs / at the top (h aspiré: never *en-n-haut*)', 'en / haut (h aspiré : jamais *en-n-haut*)')],
          ['les / onze joueurs', b('the eleven players (onze blocks liaison like h aspiré)', 'les / onze joueurs (onze bloque la liaison)')],
        ],
      ),
      mc(
        b('Which sentence has ONLY valid liaisons (no forbidden link)?', 'Quelle phrase contient UNIQUEMENT des liaisons justes (sans liaison fautive) ?'),
        [
          b('J’aime les_hommes courageux, mais je n’aime pas les / haricots ni le thé et / un café fort.', 'J’aime les_hommes courageux, mais je n’aime pas les / haricots ni le thé et / un café fort.'),
          b('Je commande du pain et_un croissant avec des_haricots.', 'Je commande du pain et_un croissant avec des_haricots.'),
          b('Un train_utile arrive à les_onze heures.', 'Un train_utile arrive à les_onze heures.'),
          b('Mon cousin habite en_haut d’un_héros.', 'Mon cousin habite en_haut d’un_héros.'),
        ],
        {
          explain: b('les_hommes links (h muet), while les / haricots (h aspiré) and et / un (after et) stay separated!', 'les_hommes prend la liaison (h muet), tandis que les / haricots et et / un coupent nettement !'),
        },
      ),
      sort(
        b('Sort each pair by whether liaison is Obligatory or Forbidden.', 'Classez chaque groupe : liaison obligatoire ou liaison interdite.'),
        [b('Obligatory liaison ✅', 'Liaison obligatoire ✅'), b('Forbidden liaison ❌', 'Liaison interdite ❌')],
        [
          ['les hôtels', 0],
          ['les haricots', 1],
          ['nous arrivons', 0],
          ['et un café', 1],
          ['en été', 0],
          ['en haut', 1],
        ],
      ),
      pairs(
        b('Match each forbidden liaison with the exact reason it is blocked.', 'Associez chaque coupure à la règle qui interdit la liaison.'),
        [
          ['un café et / un jus', b('conjunction « et » NEVER takes a liaison', 'la conjonction « et » ne se lie jamais')],
          ['un train / agréable', b('singular noun never links to the following word', 'un nom singulier ne se lie jamais à la suite')],
          ['les / héros', b('h aspiré blocks liaison completely', 'le h aspiré bloque toute liaison')],
          ['les / onze élèves', b('onze blocks liaison just like h aspiré', 'onze bloque la liaison comme un h aspiré')],
        ],
      ),
      gap(
        P.complete,
        'En ___ de l’escalier, ___ arrivent à ___ heures pour manger ___ verts et boire un thé ___ un jus.',
        [['haut'], ['les hommes'], ['onze'], ['des haricots'], ['et']],
        {
          choices: [
            ['haut', 'hôtel', 'hiver'],
            ['les hommes', 'un étudiant', 'et'],
            ['onze', 'deux', 'neuf'],
            ['des haricots', 'des œufs', 'des oranges'],
            ['et', 'en', 'dans'],
          ],
          tr: b('At the top of the stairs, the men arrive at eleven o’clock to eat green beans and drink a tea and a juice.', 'En haut de l’escalier, les hommes arrivent à onze heures pour manger des haricots verts et boire un thé et un jus.'),
          explain: b('Notice the switches: en / haut (no link), les_hommes ([z]), à onze (no link), des / haricots (no link), thé et / un (no link)!', 'Alternez : en / haut, les_hommes [z], des / haricots, thé et / un !'),
        },
      ),
      dlg(
        b('Ordering lunch cleanly at a bistro', 'Commander au bistrot sans faute de liaison'),
        b('Paul and Nadia place their lunch order while dodging every forbidden liaison.', 'Paul et Nadia commandent au bistrot en respectant les liaisons obligatoires et interdites.'),
        [['Serveur', 'm2'], ['Nadia', 'f']],
        [
          [0, 'Bonjour ! Vous prenez la formule à onze euros avec le plat du jour ?', 'Hello! Would you like the eleven-euro set menu with today’s special?'],
          [1, {
            options: [
              'Oui ! Je voudrais le poisson avec des haricots verts, et un grand verre d’eau, s’il vous plaît.',
              'Oui, je veux des_z_haricots et_t_un grand_d_verre.',
              'Non, je suis en_n_haut chez les_z_héros.',
            ],
            explain: b('Remember: no [z] in « des / haricots » and no [t] in « et / un »!', 'Zéro [z] sur « des / haricots » et zéro [t] sur « et / un » !'),
          }],
          [0, 'Très bien ! Et en dessert, les oranges confites ou la tarte aux pommes ?', 'Very well! And for dessert, candied oranges or apple tart?'],
          [1, 'Les oranges confites, merci ! Bon appétit à la table voisine !', 'The candied oranges, thank you! Enjoy your meal at the next table!'],
        ],
      ),
      write(
        b('Annotate & write a B1 liaison-check paragraph', 'Rédigez un court texte avec repères de liaison (B1)'),
        b(
          'In 35–60 words, write a short scene about meeting friends at a hotel or restaurant. Mark at least three OBLIGATORY liaisons with an underscore (e.g. les_enfants, c’est_un, deux_heures) and include at least two FORBIDDEN spots separated by a slash (e.g. et / un, en / haut, des / haricots).',
          'En 35 à 60 mots, rédigez une courte scène d’accueil à l’hôtel ou au restaurant. Marquez au moins trois liaisons OBLIGATOIRES avec « _ » (ex. les_enfants, c’est_un, deux_heures) et au moins deux liaisons INTERDITES avec « / » (ex. et / un, en / haut, des / haricots).',
        ),
        35,
        60,
        [
          b('Include 3+ obligatory liaisons marked with _ (determiner, pronoun, adj, prep)', 'Marquer 3+ liaisons obligatoires avec _'),
          b('Include 2+ forbidden liaisons marked with / (et, singular noun, h aspiré)', 'Marquer 2+ liaisons interdites avec /'),
          b('Keep the paragraph natural and grammatically accurate', 'Garder un texte naturel et correct'),
        ],
        'À neuf heures, nous_arrivons dans_un grand_hôtel où nos_amis attendent déjà en / haut de la terrasse. C’est_un endroit calme pour prendre un café et / un croissant avant de visiter les_anciens musées et de manger des / haricots frais à midi.',
        {
          phrases: ['nous_arrivons', 'dans_un', 'grand_hôtel', 'en / haut', 'et / un', 'des / haricots'],
        },
      ),
    ],
    [
      b('Three absolute STOP signs: after et, after any singular noun, and before h aspiré (or onze/oui).', 'Trois feux rouges absolus : après et, après un nom singulier et devant h aspiré (et onze/oui).'),
      b('Separate h muet (les_hommes, un_hôtel) from h aspiré (les / haricots, les / héros, en / haut, un / hasard).', 'Distinguez h muet (les_hommes, un_hôtel) et h aspiré (les / haricots, les / héros, en / haut).'),
      b('Avoiding false liaisons makes your B1 spoken French sound effortlessly authentic.', 'Supprimer les liaisons fautives rend aussitôt votre français B1 naturel.'),
    ],
    [
      ['et / un ami', b('and a friend (NEVER link et!)', 'et / un ami (jamais de liaison après et)')],
      ['les / haricots', b('the green beans (h aspiré)', 'les / haricots (h aspiré)')],
      ['les / héros', b('the heroes (h aspiré)', 'les / héros (h aspiré)')],
      ['en / haut', b('upstairs / at the top (h aspiré)', 'en / haut (h aspiré)')],
      ['les_hommes / un_hôtel', b('the men / a hotel (h muet links)', 'les_hommes / un_hôtel (h muet)')],
    ],
  ),
];

export default lessons;

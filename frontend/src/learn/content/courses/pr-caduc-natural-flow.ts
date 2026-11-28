import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Native speakers rarely pronounce every written “e” in samedi, médecin, petit, or je ne sais pas—yet they do not drop them randomly either. This B1 course teaches the exact syllable rule (V+C+e+C+V), the famous three-consonant rule (loi des trois consonnes) that keeps e in appartement and vendredi, and natural alternating rhythm in fast chains like je te le dis.',
    'À l’oral, les francophones prononcent rarement tous les « e » de samedi, médecin, petit ou je ne sais pas — mais ils ne les effacent jamais au hasard. Ce cours B1 révèle la règle V+C+e+C+V, la fameuse loi des trois consonnes (appartement, vendredi) et l’alternance rythmique naturelle dans je te le dis.',
  ),
  outcomes: [
    b('Spot when internal e caduc drops naturally (sam’di, méd’cin, maint’nant, p’tit, boulang’rie)', 'Repérer la chute naturelle du e caduc interne (sam’di, méd’cin, maint’nant, p’tit, boulang’rie)'),
    b('Apply the three-consonant rule (loi des trois consonnes) to know where e MUST stay (appartement, vendredi)', 'Appliquer la loi des trois consonnes pour savoir où le e DOIT rester (appartement, vendredi)'),
    b('Rhythmically alternate drop and keep in monosyllable chains like je n’sais pas and je te le dis', 'Alterner naturellement chute et maintien dans les chaînes de monosyllabes (je n’sais pas, je te le dis)'),
    b('Distinguish everyday conversational flow from formal, southern, or poetic retention', 'Adapter la chute du e caduc selon le registre (conversation, Sud, discours soigné)'),
  ],
};

const C = 'pr-caduc-natural-flow';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['when-mute-e-drops-inside-words', 'chute-du-e-caduc-dans-les-mots'],
    b('Internal e caduc: sam’di, méd’cin, maint’nant', 'Le e caduc interne : sam’di, méd’cin, maint’nant'),
    b('Recognise why one-consonant neighbours let unaccented e vanish smoothly inside words.', 'Comprendre pourquoi un e entre deux consonnes simples tombe naturellement au cœur des mots.'),
    [
      b('Understand the V + C + e + C + V formula behind sam’di, méd’cin, maint’nant, and boulang’rie', 'Maîtriser la règle V + C + e + C + V derrière sam’di, méd’cin, maint’nant et boulang’rie'),
      b('Separate written unaccented e [ə] (can drop) from accented é/è/ê (NEVER drops!)', 'Distinguer le e muet sans accent (chute possible) des é/è/ê accentués (jamais effacés !)'),
      b('Link common spoken reductions (p’tit, s’maine, ach’ter, app’ler) to standard French spelling', 'Relier les formes orales (p’tit, s’maine, ach’ter, app’ler) à leur orthographe exacte'),
    ],
    13,
    [
      card(
        b('Why samedi becomes sam’di—and why café never loses its é', 'Pourquoi samedi devient sam’di — et jamais café'),
        b(
          'Only an **unaccented plain e** (**e caduc** [ə]) can disappear in natural speech—**never** *é, è, ê*! Inside a word, an unaccented **e** almost always drops when it sits gently **between ONE preceding consonant sound and ONE following consonant sound** (with vowels on the outside: **V + C + e + C + V**). Look: **sa-me-di** has *m* before *e* and *d* after *e* → **sam’di** [samdi] (two easy consonants touching!). Same for **mé-de-cin** → **méd’cin** [medsɛ̃], **main-te-nant** → **maint’nant** [mɛ̃tnɑ̃], **bou-lan-ge-rie** → **boulang’rie** [bulɑ̃ʒʁi], and **pe-tit** after a vowel (*un/le p’tit*, *la s’maine*)!',
          'Seul un **e sans accent** (**e caduc** [ə]) peut s’effacer à l’oral — **jamais** *é, è, ê* ! À l’intérieur d’un mot, le **e** tombe presque toujours lorsqu’il est encadré par **UNE seule consonne avant et UNE seule consonne après** (**V + C + e + C + V**). Vérifiez : **sa-me-di** place *m* avant *e* et *d* après → **sam’di** [samdi]. Même mécanique pour **mé-de-cin** → **méd’cin**, **main-te-nant** → **maint’nant**, **bou-lan-ge-rie** → **boulang’rie** et **le p’tit** / **la s’maine** après voyelle !',
        ),
        {
          table: {
            head: [b('Written', 'Écrit'), b('Natural flow', 'Débit naturel'), b('Why it drops', 'Pourquoi il tombe')],
            rows: [
              ['samedi', 'sam’di [samdi]', 'm + e + d → only 2 consonants meet'],
              ['médecin', 'méd’cin [medsɛ̃]', 'd + e + c → 2 consonants meet cleanly'],
              ['maintenant', 'maint’nant [mɛ̃tnɑ̃]', 't + e + n → smooth 2-consonant contact'],
              ['boulangerie', 'boulang’rie [bulɑ̃ʒʁi]', 'g [ʒ] + e + r → smooth 2-consonant flow'],
              ['le petit / la semaine', 'le p’tit / la s’maine', 'vowel before p / s → only 2 consonants'],
            ],
          },
          ex: [
            ['Sam’di matin, j’vais à la boulang’rie maint’nant !', 'Saturday morning, I’m going to the bakery right now!'],
            ['Chez l’méd’cin, y a un p’tit garçon dans l’entrée.', 'At the doctor’s, there’s a little boy in the entryway.'],
          ],
        },
      ),
      tip(
        b('Southern French & careful radio keep more e’s—both are valid!', 'Accent du Midi et registre soutenu gardent plus de e'),
        b(
          'In Toulouse, Marseille, poetry, or slow official announcements, speakers often keep *sa-me-di* and *pe-tit* as three/two full syllables. In everyday Parisian, Lyon, Belgian, or Montréal conversation, dropping internal *e* between single consonants is the default!',
          'À Toulouse, à Marseille, en poésie ou dans une annonce solennelle, on garde volontiers *sa-me-di* et *pe-tit* complets. En conversation courante à Paris, Lyon, Bruxelles ou Montréal, l’effacement entre consonnes simples est la norme.',
        ),
      ),
      flash(
        b('Everyday internal e-drops', 'Chutes internes fréquentes du e caduc'),
        [
          ['sam’di (samedi)', b('Saturday — 2 syllables [samdi]', 'samedi — 2 syllabes à l’oral [samdi]')],
          ['méd’cin (médecin)', b('doctor — 2 syllables [medsɛ̃]', 'médecin — 2 syllabes [medsɛ̃]')],
          ['maint’nant (maintenant)', b('now — 2 syllables [mɛ̃tnɑ̃]', 'maintenant — 2 syllabes [mɛ̃tnɑ̃]')],
          ['boulang’rie (boulangerie)', b('bakery — 3 syllables [bulɑ̃ʒʁi]', 'boulangerie — 3 syllabes [bulɑ̃ʒʁi]')],
          ['ach’ter / app’ler', b('to buy / to call — drop middle e before -ter/-ler', 'acheter / appeler — chute du e interne')],
        ],
      ),
      mc(
        b('Which « e » in « téléphone » or « fenêtre » can drop in rapid everyday French?', 'Quel « e » peut disparaître à l’oral rapide dans « fenêtre » ou « téléphone » ?'),
        [
          b('Only the unaccented first « e » of « fenêtre » → « f’nêtre »', 'Uniquement le premier « e » sans accent de « fenêtre » → « f’nêtre »'),
          b('The accented « é » of « téléphone » → « t’léphone »', 'Le « é » accentué de « téléphone » → « t’léphone »'),
          b('All three vowels in « téléphone » drop equally', 'Les trois voyelles de « téléphone » disparaissent'),
          b('Neither can ever drop in French', 'Aucun « e » ne tombe jamais à l’oral'),
        ],
        {
          explain: b('Only unaccented plain e [ə] drops (*f’nêtre*); accented é [e] in *téléphone* is NEVER an e caduc!', 'Seul un e sans accent tombe (*f’nêtre*) ; les voyelles accentuées (é, è, ê) ne disparaissent jamais.'),
        },
      ),
      sort(
        b('Sort each word: can its highlighted vowel drop in natural speech (e caduc), or must it NEVER drop?', 'Classez chaque mot : son e interne tombe-t-il couramment (e caduc) ou JAMAIS ?'),
        [b('Drops naturally (e caduc)', 'Tombe couramment (e caduc)'), b('NEVER drops (é / è / full vowel)', 'Ne tombe JAMAIS (é / è / voyelle pleine)')],
        [
          ['samedi → sam’di', 0],
          ['café (é)', 1],
          ['médecin → méd’cin', 0],
          ['cinéma (é)', 1],
          ['maintenant → maint’nant', 0],
          ['téléphone (é)', 1],
        ],
      ),
      pairs(
        b('Match each rapid spoken form with its full written French word.', 'Associez chaque forme orale contractée à son orthographe complète.'),
        [
          ['sam’di', 'samedi'],
          ['méd’cin', 'médecin'],
          ['maint’nant', 'maintenant'],
          ['boulang’rie', 'boulangerie'],
          ['f’nêtre', 'fenêtre'],
        ],
        true,
      ),
      gap(
        P.complete,
        '___ matin, je vais ___ du pain à la ___ avant mon rendez-vous chez le ___.',
        [['Samedi'], ['acheter'], ['boulangerie'], ['médecin']],
        {
          choices: [
            ['Samedi', 'Maintenant', 'Petit'],
            ['acheter', 'appeler', 'donner'],
            ['boulangerie', 'fenêtre', 'semaine'],
            ['médecin', 'samedi', 'café'],
          ],
          tr: b('Saturday morning, I’m going to buy bread at the bakery before my appointment at the doctor’s.', 'Samedi matin, je vais acheter du pain à la boulangerie avant mon rendez-vous chez le médecin.'),
          explain: b('Notice four smooth drops when spoken aloud: « Sam’di matin, j’vais ach’ter du pain à la boulang’rie… chez l’méd’cin. »', 'À l’oral, les quatre mots perdent leur e caduc : sam’di, ach’ter, boulang’rie, méd’cin.'),
        },
      ),
      ord(
        P.order,
        'Cette semaine, je dois appeler le médecin samedi.',
        {
          tr: b('This week, I have to call the doctor on Saturday.', 'Cette semaine, je dois appeler le médecin samedi.'),
          extra: ['maintenant'],
          explain: b('In rapid speech, « Cette s’maine, j’dois app’ler l’méd’cin sam’di » cuts four silent e’s cleanly!', 'En débit vif, « s’maine, app’ler, méd’cin, sam’di » allègent quatre e caducs.'),
        },
      ),
    ],
    [
      b('Only unaccented plain e [ə] can drop; é, è, and ê never vanish.', 'Seul le e sans accent tombe ; é, è et ê ne s’effacent jamais.'),
      b('The V + C + e + C + V pattern explains sam’di, méd’cin, maint’nant, boulang’rie, and ach’ter.', 'Le schéma V + C + e + C + V explique sam’di, méd’cin, maint’nant, boulang’rie et ach’ter.'),
      b('Speak the written spelling normally at first, then notice which unaccented e disappears in native speech.', 'Apprenez à reconnaître ces chutes à l’oreille tout en gardant l’orthographe intacte à l’écrit.'),
    ],
    [
      ['samedi [samdi]', b('Saturday (often sam’di in speech)', 'samedi (souvent sam’di à l’oral)')],
      ['médecin [medsɛ̃]', b('doctor (often méd’cin)', 'médecin (souvent méd’cin)')],
      ['maintenant [mɛ̃tnɑ̃]', b('now (often maint’nant)', 'maintenant (souvent maint’nant)')],
      ['boulangerie [bulɑ̃ʒʁi]', b('bakery (often boulang’rie)', 'boulangerie (souvent boulang’rie)')],
    ],
  ),

  lesson(
    C,
    2,
    ['three-consonant-rule-keeps-e', 'garder-e-caduc-trois-consonnes'],
    b('The three-consonant rule: when e MUST stay', 'La loi des trois consonnes : quand le e reste'),
    b('Keep e caduc whenever dropping it would collide three consonants—as in appartement and vendredi.', 'Maintenir le e caduc dès que sa chute créerait un bloc de trois consonnes (appartement, vendredi).'),
    [
      b('Apply the loi des trois consonnes: keep e when TWO consonants precede it or follow it', 'Appliquer la loi des trois consonnes : garder e s’il est précédé ou suivi de deux consonnes'),
      b('Spot why appartement, vendredi, mercredi, and gouvernement ALWAYS pronounce their e [ə]', 'Comprendre pourquoi appartement, vendredi, mercredi et gouvernement gardent leur e [ə]'),
      b('Hear why « la p’tite table » drops e after a vowel while « une petite table » keeps e after [n]', 'Sentir pourquoi « la p’tite table » efface e alors que « une petite table » le garde'),
    ],
    13,
    [
      card(
        b('La loi des trois consonnes: why French keeps its balance', 'La loi des trois consonnes : l’équilibre sonore du français'),
        b(
          'If dropping *e* would force **three pronounced consonants to crash together** (`C + C + C`), French speakers **automatically KEEP the e** so the word stays easy to say! Look at **appartement**: before *e* sit TWO consonants (*r + t*), and after it sits *m* (`r-t-m` = 3 consonants!). Therefore nobody says *appart’ment*—everyone pronounces **ap-par-te-ment** [apaʁtəmɑ̃]! Same in **ven-dre-di** (*d-r-d* → keep *e*), **mer-cre-di** (*r-c-r* → keep *e*), **gou-ver-ne-ment** (*r-n-m* → keep *e*), and **une pe-tite fille** (after consonant *n* of *une*, dropping *e* makes *n-p-t* → so you hear **une pe-tite**, whereas **la p’tite** follows vowel *a* and drops easily!).',
          'Si effacer le *e* faisait se heurter **trois consonnes prononcées à la suite** (`C + C + C`), la langue **maintient automatiquement le e** ! Observez **appartement** : *r* et *t* précèdent le *e*, *m* le suit (`r-t-m` = 3 consonnes !). On dit donc toujours **ap-par-te-ment** [apaʁtəmɑ̃] ! Même logique pour **ven-dre-di** (`d-r-d`), **mer-cre-di** (`r-c-r`), **gou-ver-ne-ment** (`r-n-m`) et **une pe-tite table** (le *n* de *une* imposerait `n-p-t` si le *e* tombait, alors que **la p’tite table** après la voyelle *a* glisse sans effort !).',
        ),
        {
          table: {
            head: [b('Word / Phrase', 'Mot / Groupe'), b('Consonant cluster check', 'Test des consonnes'), b('Result', 'Résultat')],
            rows: [
              ['un appartement', 'r-t + e + m (3 C!)', b('KEEP e → [apaʁtəmɑ̃]', 'GARDER e → [apaʁtəmɑ̃]')],
              ['vendredi / mercredi', 'd-r + e + d / r-c-r (3 C!)', b('KEEP e → [vɑ̃dʁədi]', 'GARDER e → [vɑ̃dʁədi]')],
              ['la petite table', 'vowel a + p + e + t (2 C)', b('DROP e → la p’tite table', 'EFFACER e → la p’tite table')],
              ['une petite table', 'consonant n + p + e + t (3 C!)', b('KEEP e → une pe-tite table', 'GARDER e → une pe-tite table')],
            ],
          },
        },
      ),
      trap(
        b('Don’t drop « e » after a consonant + r/l like « vendredi » or « autrement »—wait!', 'Attention à vendredi, mercredi, autrement : 3 consonnes = e obligatoire !'),
        b(
          'Even in fast Parisian French, **vendredi, mercredi, exactement, appartement, gouvernement, autrement** KEEP their middle **e** because two consonants precede it (*dr, cr, ct, rt, rn, tr*). Contrast **samedi** (*m-d* = 2 consonants → *sam’di*) with **vendredi** (*d-r-d* = 3 consonants → *ven-dre-di*)!',
          'Même à débit rapide, **vendredi, mercredi, exactement, appartement, gouvernement, autrement** gardent leur **e** car deux consonnes le précèdent. Comparez **samedi** (*m-d* = 2 consonnes → *sam’di*) et **vendredi** (*d-r-d* = 3 consonnes → *ven-dre-di*) !',
        ),
      ),
      flash(
        b('Keep vs. drop: 3-consonant contrasts', 'Garder ou effacer : le test des 3 consonnes'),
        [
          ['un appartement [apaʁtəmɑ̃]', b('KEEP e — r-t-m would make 3 consonants', 'GARDER e — r-t-m ferait 3 consonnes')],
          ['vendredi [vɑ̃dʁədi]', b('KEEP e — d-r-d blocks dropping e', 'GARDER e — d-r-d empêche la chute')],
          ['mercredi [mɛʁkʁədi]', b('KEEP e — r-k-r blocks dropping e', 'GARDER e — c-r-d empêche la chute')],
          ['la p’tite table', b('DROP e — vowel « la » leaves only p + t', 'EFFACER e — « la » laisse juste p + t')],
          ['une petite table', b('KEEP e — « une » ends in [n], preventing n-p-t', 'GARDER e — le [n] de « une » bloque n-p-t')],
        ],
      ),
      mc(
        b('Why do native speakers keep the « e » in « vendredi » while dropping it in « samedi »?', 'Pourquoi prononce-t-on le « e » dans « vendredi » alors qu’il tombe souvent dans « samedi » ?'),
        [
          b('Dropping it in vendredi would collide three consonants (d-r-d), whereas samedi only joins m-d', 'Le supprimer dans vendredi collerait trois consonnes (d-r-d), contre seulement deux dans samedi (m-d)'),
          b('Because vendredi is always stressed on its middle syllable', 'Parce que vendredi est toujours accentué au milieu'),
          b('Because vendredi has an invisible accent aigu on the e', 'Parce que vendredi porte un accent aigu caché'),
          b('Actually both words drop the e identically (“vendr’di”)', 'En fait les deux mots perdent toujours leur e pareillement'),
        ],
        {
          explain: b('La loi des trois consonnes keeps e in ven-dre-di (d-r-d) while allowing sam’di (m-d).', 'La loi des trois consonnes protège le e de ven-dre-di (d-r-d) mais laisse tomber celui de sam’di (m-d).'),
        },
      ),
      conj(
        'acheter',
        b('Present tense (written è [ɛ] NEVER drops; unaccented e CAN drop!)', 'Présent (è [ɛ] reste toujours ; e sans accent peut tomber)'),
        [
          ['j’', 'achète'],
          ['tu', 'achètes'],
          ['il', 'achète'],
          ['nous', 'achetons'],
          ['vous', 'achetez'],
          ['ils', 'achètent'],
        ],
        {
          given: [0, 5],
          prompt: b('Conjugate acheter! Notice how j’achète keeps open [ɛ], while nous achetons / vous achetez often drop e → [aʃtɔ̃ / aʃte].', 'Conjuguez acheter : j’achète garde [ɛ], tandis que nous achetons / vous achetez s’allègent en [aʃtɔ̃ / aʃte] !'),
          explain: b('Unaccented e in achetons/achetez sits between [ʃ] and [t] (2 consonants), so it drops cleanly to [aʃtɔ̃]!', 'Le e sans accent de achetons/achetez tombe entre [ʃ] et [t] : [aʃtɔ̃ / aʃte].'),
        },
      ),
      sort(
        b('Sort each item by whether the highlighted e DROPS naturally or STAYS because of 3 consonants.', 'Classez chaque cas : le e tombe-t-il ou reste-t-il à cause des trois consonnes ?'),
        [b('e DROPS naturally (2 C)', 'e EFFACÉ (2 consonnes)'), b('e MUST STAY (3 C rule)', 'e MAINTENU (3 consonnes)')],
        [
          ['sam(e)di matin', 0],
          ['vendr(e)di soir', 1],
          ['la p(e)tite rue', 0],
          ['un appart(e)ment', 1],
          ['nous ach(e)tons', 0],
          ['mercr(e)di midi', 1],
        ],
      ),
      gap(
        P.complete,
        '___ soir, je visite un ___ clair près de ___ ___ gare, puis ___ deux croissants.',
        [['Vendredi'], ['appartement'], ['la'], ['petite'], ['nous achetons']],
        {
          choices: [
            ['Vendredi', 'Samedi', 'Maintenant'],
            ['appartement', 'boulangerie', 'médecin'],
            ['la', 'une', 'cette'],
            ['petite', 'grande', 'belle'],
            ['nous achetons', 'j’achète', 'tu achètes'],
          ],
          tr: b('Friday evening, I visit a bright apartment near the small station, then we buy two croissants.', 'Vendredi soir, je visite un appartement clair près de la petite gare, puis nous achetons deux croissants.'),
          explain: b('Keep e in Vendredi and appartement (3 C rule); drop e in « la p’tite gare » and « nous ach’tons » (2 C)!', 'Gardez le e dans Vendredi et appartement (3 consonnes) ; effacez-le dans la p’tite et nous ach’tons !'),
        },
      ),
      ord(
        P.order,
        'Mercredi, il visite un appartement calme avec une petite terrasse.',
        {
          tr: b('Wednesday, he visits a quiet apartment with a small terrace.', 'Mercredi, il visite un appartement calme avec une petite terrasse.'),
          extra: ['samedi'],
          explain: b('In « Mercredi », « appartement », and « une petite » (after n!), the three-consonant rule keeps every e!', 'Dans « Mercredi », « appartement » et « une petite », la loi des trois consonnes maintient chaque e !'),
        },
      ),
    ],
    [
      b('The three-consonant rule keeps e caduc whenever dropping it would stack 3+ consonants (appartement, vendredi, mercredi).', 'La loi des trois consonnes maintient le e caduc dès que 3 consonnes risquent de se heurter (appartement, vendredi).'),
      b('Context outside the word counts too: « la p’tite » (drops after vowel a) vs. « une petite » (keeps after consonant n).', 'Le mot précédent joue aussi : « la p’tite » (chute après voyelle) contre « une petite » (maintien après [n]).'),
      b('In verbs like acheter, accented è never drops (j’achète) while unaccented e drops easily (nous ach’tons).', 'Dans acheter, è reste fixe (j’achète) alors que le e sans accent tombe souvent (nous ach’tons).'),
    ],
    [
      ['un appartement [apaʁtəmɑ̃]', b('an apartment (keeps e: r-t-m)', 'appartement (garde e : r-t-m)')],
      ['vendredi [vɑ̃dʁədi]', b('Friday (keeps e: d-r-d)', 'vendredi (garde e : d-r-d)')],
      ['mercredi [mɛʁkʁədi]', b('Wednesday (keeps e: c-r-d)', 'mercredi (garde e : c-r-d)')],
      ['la p’tite / une petite', b('drops after la, stays after une', 'tombe après la, reste après une')],
      ['nous achetons [aʃtɔ̃]', b('we buy (e drops between [ʃ] and [t])', 'nous achetons (chute du e)')],
    ],
  ),

  lesson(
    C,
    3,
    ['phrase-initial-chains-je-ne-sais-pas', 'chaines-de-monosyllabes-et-cadence'],
    b('Monosyllable chains: je n’sais pas, je te le dis', 'Chaînes de monosyllabes : je n’sais pas, je te le dis'),
    b('Alternate drop and keep rhythmically across little words (je, me, te, se, ne, le, de, ce, que).', 'Alterner chute et maintien sur les petits mots (je, me, te, se, ne, le, de, ce, que).'),
    [
      b('Decode fast negative and pronoun chains: je n’sais pas, je te l’dis, ce que tu veux', 'Décoder les chaînes courantes : je n’sais pas, je te l’dis, ce que tu veux'),
      b('Alternate drops instead of dropping two e’s in a row (j’te l’dis OR je t’le dis, never *j’t’l’dis*)', 'Alterner les chutes (j’te l’dis ou je t’le dis) plutôt que d’effacer deux e de suite'),
      b('Write and mark a realistic B1 spoken dialogue showing where e drops and stays', 'Écrire et annoter un bref dialogue B1 montrant e effacés et maintenus'),
    ],
    13,
    [
      card(
        b('The alternating wave in fast French chains', 'La vague alternée dans les chaînes de petits mots'),
        b(
          'French has nine tiny 1-syllable words ending in *e caduc*: **je, me, te, se, ne, le, de, ce, que**. When two or three stand together (*je ne sais pas, je te le dis, ce que je veux*), you **CANNOT drop all the e’s at once**—that would crush four consonants together! Instead, native rhythm creates a smooth **alternating wave (drop – keep – drop)**: **je n’sais pas** (keep *je*, drop *ne* — or collapse both in ultra-casual *chais pas*), **j’te l’dis** OR **je t’le dis** (drop 1 & 3, keep 2 — OR keep 1 & 3, drop 2!), **c’que j’veux** or **ce qu’tu veux**, and **parce que** → **parc’que** (*pars-ke*, keep final *que*!).',
          'Neuf petits mots finissent en *e caduc* : **je, me, te, se, ne, le, de, ce, que**. Quand ils s’enchaînent (*je ne sais pas, je te le dis, ce que je veux*), **il est impossible de tout effacer d’un coup** ! Le débit naturel crée une **alternance fluide** : **je n’sais pas** (garde *je*, efface *ne* — ou *chais pas* très familier), **j’te l’dis** OU **je t’le dis** (on efface un mot sur deux !), **c’que j’veux** ou **ce qu’tu veux**, et **parce que** → **parc’que** (le second *e* reste toujours !).',
        ),
        {
          table: {
            head: [b('Full written chain', 'Chaîne écrite'), b('Natural alternating options', 'Alternances naturelles'), b('Illegal crash ❌', 'Blocage impossible ❌')],
            rows: [
              ['je ne sais pas', 'je n’sais pas / j’sais pas', '*j’n’s’pas*'],
              ['je te le dis', 'j’te l’dis / je t’le dis', '*j’t’l’dis*'],
              ['ce que tu veux', 'c’que tu veux / ce qu’tu veux', '*c’q’tu veux*'],
              ['je ne le veux pas', 'j’le veux pas / je n’le veux pas', '*j’n’l’veux pas*'],
              ['parce que tu viens', 'parc’que tu viens', '*parce qu’tu* (if 3 C clash)'],
            ],
          },
        },
      ),
      tip(
        b('At the very start of a sentence, « j’ » and « t’ » feel easiest before a single consonant', 'En début de phrase, gardez une attaque simple'),
        b(
          'Sentence-initial **Je n’peux pas** or **J’te jure** only creates 2 consonants (*j’n*, *j’t*), which slides effortlessly—especially as **j’** softens slightly toward *ch* before voiceless *p, t, k, s* (*j’te* sounds close to *chte*, *j’peux* close to *chpeu*). Never drop **e** if you haven’t practised the consonant pair clearly!',
          'En début de phrase, **Je n’peux pas** ou **J’te jure** ne réunit que deux consonnes (*j’t*, *j’p* souvent assourdis vers *ch*). Si le groupe est inconfortable, gardez simplement le premier *e* et effacez le suivant : **je t’le dis** est 100 % naturel !',
        ),
      ),
      flash(
        b('Natural monosyllable chains', 'Chaînes naturelles de monosyllabes'),
        [
          ['je n’sais pas', b('I don’t know — drop ne, keep je [ʒənsepa]', 'je n’sais pas — ne tombe, je reste')],
          ['j’te l’dis / je t’le dis', b('I’m telling you — alternate drops, never all three', 'j’te l’dis ou je t’le dis — un sur deux !')],
          ['c’que tu veux / ce qu’tu veux', b('what you want — drop ce OR que, never both', 'c’que tu veux ou ce qu’tu veux')],
          ['pas d’problème', b('no problem — drop e of de after vowel pas', 'pas d’problème — de s’efface après pas')],
          ['parc’que (parce que)', b('because — first e drops cleanly, final que stays', 'parce que — premier e effacé, que conservé')],
        ],
      ),
      mc(
        b('Which pronunciation of « je te le dis » follows natural French alternating rhythm?', 'Quelle prononciation de « je te le dis » respecte le rythme alterné naturel ?'),
        [
          b('Either « j’te l’dis » or « je t’le dis »—dropping alternating e’s', 'Soit « j’te l’dis », soit « je t’le dis » — en alternant les chutes'),
          b('« j’t’l’dis »—dropping all three vowels together', '« j’t’l’dis » — en supprimant les trois voyelles d’un bloc'),
          b('Pronouncing « dis » without its vowel', 'En supprimant la voyelle de « dis »'),
          b('Never dropping any e in monosyllable pronouns', 'En interdisant toute chute dans les petits mots'),
        ],
        {
          explain: b('Three consecutive consonants (j-t-l) cannot all merge; alternating drop-keep-drop or keep-drop-keep keeps flow effortless.', 'Effacer tous les e collerait j-t-l ; l’alternance garde toujours une voyelle tampon.'),
        },
      ),
      pairs(
        b('Match each full written phrase with its natural spoken cadence.', 'Associez chaque phrase complète à sa cadence orale naturelle.'),
        [
          ['je ne sais pas', 'je n’sais pas'],
          ['je te le donne', 'je t’le donne'],
          ['ce que je sais', 'c’que j’sais'],
          ['il n’y a pas de souci', 'y a pas d’souci'],
          ['parce que je pars', 'parc’que j’pars'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Excuse-moi, ___ pas encore ___ Paul vient ___ ; ___ demain, promis !',
        [['je n’sais'], ['ce que'], ['faire'], ['je t’le dis']],
        {
          choices: [
            ['je n’sais', 'appartement', 'vendredi'],
            ['ce que', 'parce', 'sam’di'],
            ['faire', 'partir', 'acheter'],
            ['je t’le dis', 'mercredi', 'j’t’l’dis'],
          ],
          tr: b('Sorry, I don’t know yet what Paul is coming to do; I’ll tell you tomorrow, I promise!', 'Excuse-moi, je n’sais pas encore ce que Paul vient faire ; je t’le dis demain, promis !'),
          explain: b('Notice « je n’sais » (1 drop) and « je t’le dis » (alternating drop) keep the whole sentence smooth and natural.', 'Notez l’alternance fluide sur « je n’sais » et « je t’le dis ».'),
        },
      ),
      dlg(
        b('Quick phone catch-up before Saturday', 'Coup de fil rapide avant samedi'),
        b('Nadia and Tom plan their weekend using natural e-caduc rhythm while keeping 3-consonant clusters intact.', 'Nadia et Tom organisent leur week-end avec un débit naturel respectant la loi des trois consonnes.'),
        [['Tom', 'm2'], ['Nadia', 'f']],
        [
          [0, 'Salut Nadia ! Tu sais à quelle heure on visite l’appartement vendredi ?', 'Hi Nadia! Do you know what time we’re touring the apartment on Friday?'],
          [1, {
            options: [
              'Je n’sais pas encore exactement, mais je t’le dis dès que l’agence me rappelle tout à l’heure.',
              'J’t’l’dis pas parc’qu’app’art’ment vendr’di.',
              'Non, sam’di a trois consonnes dans café.',
            ],
            explain: b('« Je n’sais pas », « exactement » (keeps e), « je t’le dis » (alternating) models authentic B1 rhythm.', '« Je n’sais pas », « exactement » (e maintenu) et « je t’le dis » (alterné) donnent un débit parfaitement authentique.'),
          }],
          [0, 'Pas de souci ! Au fait, on passe à la boulangerie samedi matin ?', 'No problem! By the way, are we stopping by the bakery Saturday morning?'],
          [1, 'Avec plaisir ! Prends juste une petite veste, il fait encore frais le matin.', 'With pleasure! Just grab a light jacket, it’s still chilly in the morning.'],
        ],
      ),
      write(
        b('Mark e-caduc drops & keeps in a B1 mini-dialogue', 'Écrivez et annotez un mini-dialogue sur le e caduc (B1)'),
        b(
          'In 35–60 words, write a 3- or 4-line everyday dialogue about visiting a doctor, an apartment, or a bakery on Friday/Saturday. Use apostrophes to mark at least three natural e-drops (e.g. sam’di, p’tite, je n’sais pas, je t’le dis) and keep at least two words protected by the 3-consonant rule (e.g. vendredi, appartement, exactement, une petite).',
          'En 35 à 60 mots, écrivez un court dialogue de 3 à 4 répliques sur un rendez-vous ou une visite vendredi/samedi. Marquez par une apostrophe au moins trois chutes naturelles (sam’di, p’tite, je n’sais pas, je t’le dis…) et conservez au moins deux mots protégés par la loi des trois consonnes (vendredi, appartement, exactement, une petite…).',
        ),
        35,
        60,
        [
          b('Show at least 3 natural e-caduc drops using apostrophes', 'Montrer au moins 3 chutes naturelles du e caduc'),
          b('Include at least 2 words where the 3-consonant rule keeps e intact', 'Inclure au moins 2 mots protégés par la loi des trois consonnes'),
          b('Keep the dialogue natural and idiomatic', 'Garder un dialogue naturel et juste'),
        ],
        '— Salut ! On visite l’appartement vendredi ou sam’di ?\n— Je n’sais pas encore exactement, mais je t’le dis maint’nant dès que l’agent appelle.\n— Pas d’problème ! On passe aussi à la boulang’rie après ?\n— Oui, apporte juste une petite veste pour la p’tite terrasse !',
        {
          phrases: ['appartement', 'vendredi', 'sam’di', 'Je n’sais pas', 'je t’le dis', 'maint’nant', 'une petite'],
        },
      ),
    ],
    [
      b('Monosyllable chains (je, me, te, se, ne, le, de, ce, que) alternate drop-keep-drop rather than crashing.', 'Les chaînes de monosyllabes alternent chute et maintien (j’te l’dis ou je t’le dis) sans tout écraser.'),
      b('Common authentic rhythms: je n’sais pas, pas d’problème, c’que tu veux, parc’que.', 'Rythmes courants : je n’sais pas, pas d’problème, c’que tu veux, parc’que.'),
      b('Combine V+C+e+C+V drops with the 3-consonant safeguard to sound natural without losing clarity.', 'Combinez chute V+C+e+C+V et garde-fou des trois consonnes pour un débit naturel et limpide.'),
    ],
    [
      ['je n’sais pas', b('I don’t know (drop ne, keep je)', 'je n’sais pas (ne effacé)')],
      ['j’te l’dis / je t’le dis', b('I’m telling you (alternating drops)', 'je te le dis (chutes alternées)')],
      ['c’que tu veux / ce qu’tu veux', b('what you want (alternate)', 'ce que tu veux (alterné)')],
      ['pas d’problème', b('no problem (de drops after pas)', 'pas de problème (de effacé)')],
      ['parc’que (parce que)', b('because (first e drops, que stays)', 'parce que (premier e effacé)')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In French, a tiny shift in the letter e changes singular to plural (le / les, ce / ces), turns a fairy into a fact (fée / fait), and flips present tense into past tense (je parle / j’ai parlé). This A1 clinic trains mouth shape, vowel length, and spelling links through clean minimal pairs.',
    'En français, une nuance sur le son e change le singulier en pluriel (le / les, ce / ces), transforme une fée en fait (fée / fait) et fait passer du présent au passé (je parle / j’ai parlé). Ce cours A1 entraîne position de bouche, ouverture et liens son-orthographe par paires minimales.',
  ),
  outcomes: [
    b('Separate closed é [e] from open è [ɛ] cleanly in ces/c’est, dé/dès and pré/près', 'Distinguer nettement é fermé [e] et è ouvert [ɛ] dans ces/c’est, dé/dès et pré/près'),
    b('Hear and produce neutral e [ə] vs smiling é [e] in le/les, de/des and ce/ces', 'Entendre et produire le e neutre [ə] contre é [e] dans le/les, de/des et ce/ces'),
    b('Keep tense cues distinct in je/j’ai/j’avais and silent -e vs -é [-er, -ez]', 'Distinguer les repères de temps entre je/j’ai/j’avais et -e muet contre -é [-er, -ez]'),
    b('Know why homophones like père/pair/paire share [ɛ] while pré uses [e]', 'Comprendre pourquoi père/pair/paire partagent [ɛ] alors que pré utilise [e]'),
  ],
};

const C = 'pr-minimal-pairs-e';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['closed-e-vs-open-e-pairs', 'paires-minimales-e-ferme-et-e-ouvert'],
    b('Closed é [e] vs. open è [ɛ] minimal pairs', 'Paires minimales : é fermé [e] contre è ouvert [ɛ]'),
    b('Drop your jaw slightly on è [ɛ] so ces/c’est, dé/dès, and pré/près never blur.', 'Ouvrir légèrement la mâchoire sur è [ɛ] pour séparer ces/c’est, dé/dès et pré/près.'),
    [
      b('Contrast smiling, tense é [e] with lower, relaxed è [ɛ]', 'Opposer é [e] souriant et tendu à è [ɛ] plus ouvert'),
      b('Separate minimal pairs: ces/c’est, pré/près, fée/fait, dé/dès', 'Séparer les paires minimales : ces/c’est, pré/près, fée/fait, dé/dès'),
      b('Understand why père, pair, and paire all share open [ɛ]', 'Savoir que père, pair et paire partagent exactement le même [ɛ]'),
    ],
    13,
    [
      card(
        b('Smile tight for é [e], open wider for è [ɛ]', 'Sourire tendu pour é [e], mâchoire plus basse pour è [ɛ]'),
        b(
          'Two vowels sit side by side at the front of your mouth. **Closed é [e]** (*été, café, pré, ces*) stretches the corners of the lips almost flat with a high tongue. **Open è [ɛ]** (*mère, fête, près, c’est*) drops your lower jaw gently so the mouth opens wider. Compare **ces** [se] (these) with **c’est** [sɛ] (it is), and note a classic spelling trap: **père, pair, paire** are exact homophones—all three use open **[ɛ]** [pɛʁ], unlike closed **[e]** in **pré** [pʁe]!',
          'Deux voyelles voisines se jouent à l’avant de la bouche. Le **é fermé [e]** (*été, café, pré, ces*) étire les lèvres avec la langue haute. Le **è ouvert [ɛ]** (*mère, fête, près, c’est*) abaisse la mâchoire pour ouvrir davantage le son. Comparez **ces** [se] et **c’est** [sɛ], et retenez que **père, pair et paire** se prononcent tous avec le même **[ɛ]** [pɛʁ], à la différence de **pré** [pʁe] !',
        ),
        {
          table: {
            head: [b('Closed é [e]', 'é fermé [e]'), b('Open è [ɛ]', 'è ouvert [ɛ]'), b('Spelling rule', 'Repère écrit')],
            rows: [
              ['ces [se]', 'c’est [sɛ]', 'ces / les / des = [e] · -est = [ɛ]'],
              ['pré [pʁe]', 'près [pʁɛ]', 'é = [e] · è, ê = [ɛ]'],
              ['dé [de]', 'dès [dɛ]', 'é = [e] · ès = [ɛ]'],
              ['fée [fe]', 'fait [fɛ]', '-ée = [e] · -ait = [ɛ]'],
              ['épée [epe]', 'père / pair / paire [pɛʁ]', 'e + r / air = [ɛ]'],
            ],
          },
          ex: [
            ['Ces livres ? C’est super !', 'These books? That’s great!'],
            ['Mon père marche près du pré avec une paire de gants.', 'My father walks near the meadow with a pair of gloves.'],
          ],
        },
      ),
      tip(
        b('The “e + two consonants” shortcut for [ɛ]', 'Le raccourci « e + deux consonnes » pour [ɛ]'),
        b(
          'Whenever plain **e** stands before two pronounced consonants (or a final pronounced consonant like *-r, -l, -t*), French opens it automatically to **è [ɛ]** without needing an accent: **merci, belle, cette, terre, mer, avec**.',
          'Dès qu’un **e** sans accent précède deux consonnes ou une consonne finale prononcée (*-r, -l, -t*), il s’ouvre automatiquement en **[ɛ]** : **merci, belle, cette, terre, mer, avec**.',
        ),
      ),
      flash(
        b('Key [e] vs. [ɛ] pairs', 'Paires clés [e] contre [ɛ]'),
        [
          ['ces [se] / c’est [sɛ]', b('these / it is — tight smile vs lowered jaw', 'ces / c’est — [e] tendu contre [ɛ] ouvert')],
          ['pré [pʁe] / près [pʁɛ]', b('meadow / near — closed é vs open è', 'pré / près — é fermé contre è ouvert')],
          ['dé [de] / dès [dɛ]', b('die (dice) / as soon as — pure [e] vs open [ɛ]', 'dé / dès — [e] net contre [ɛ] ouvert')],
          ['fée [fe] / fait [fɛ]', b('fairy / fact — -ée [e] vs -ait [ɛ]', 'fée / fait — terminaison [e] contre [ɛ]')],
          ['père / pair / paire [pɛʁ]', b('father / even / pair — identical open [ɛ] sound', 'père / pair / paire — trois homophones en [ɛ]')],
        ],
      ),
      mc(
        b('How do « père », « pair », and « paire » relate in standard pronunciation?', 'Comment se prononcent « père », « pair » et « paire » ?'),
        [
          b('All three sound identical with open [ɛ]: [pɛʁ]', 'Les trois ont exactement le même son ouvert [ɛ] : [pɛʁ]'),
          b('« père » uses [e], whereas « pair » uses neutral [ə]', '« père » utilise [e] et « pair » utilise le e neutre [ə]'),
          b('« pair » has a silent r, unlike « père »', 'Le r final est muet dans « pair » mais pas dans « père »'),
          b('Each word has a completely different vowel sound', 'Chaque mot porte une voyelle différente'),
        ],
        {
          explain: b('è and ai before pronounced [ʁ] both produce open [ɛ], making père, pair, and paire homophones.', 'è et ai devant [ʁ] prononcé donnent tous deux [ɛ] : les trois mots sont homophones.'),
        },
      ),
      sort(
        b('Sort each word by its vowel sound: closed é [e] or open è [ɛ].', 'Classez chaque mot : é fermé [e] ou è ouvert [ɛ].'),
        [b('Closed é [e]', 'é fermé [e]'), b('Open è [ɛ]', 'è ouvert [ɛ]')],
        [
          ['le café', 0],
          ['la fête', 1],
          ['parler', 0],
          ['merci', 1],
          ['le pré', 0],
          ['le lait', 1],
        ],
        {
          explain: b('café, parler, pré use [e]; fête (ê), merci (e + 2 consonants), lait (ai) use [ɛ].', 'café, parler, pré ont [e] ; fête (ê), merci (e + 2 consonnes) et lait (ai) ont [ɛ].'),
        },
      ),
      pairs(
        b('Match each closed [e] word with its open [ɛ] minimal-pair partner.', 'Associez chaque mot en [e] fermé à son jumeau en [ɛ] ouvert.'),
        [
          ['ces', 'c’est'],
          ['pré', 'près'],
          ['dé', 'dès'],
          ['fée', 'fait'],
          ['été', 'être'],
        ],
        true,
      ),
      gap(
        P.complete,
        '___ chaussures ? ___ un cadeau de mon ___ !',
        [['Ces'], ['C’est'], ['père']],
        {
          choices: [
            ['Ces', 'C’est', 'Pré'],
            ['C’est', 'Ces', 'Dès'],
            ['père', 'pré', 'fée'],
          ],
          tr: b('These shoes? It’s a gift from my father!', 'Ces chaussures ? C’est un cadeau de mon père !'),
          explain: b('« Ces » [se] modifies plural « chaussures »; « C’est » [sɛ] introduces « un cadeau »; « père » [pɛʁ] has open [ɛ].', '« Ces » [se] introduit le pluriel ; « C’est » [sɛ] signifie cela est ; « père » porte [ɛ].'),
        },
      ),
      ord(
        P.order,
        'Mon père habite tout près du pré.',
        {
          tr: b('My father lives very near the meadow.', 'Mon père habite tout près du pré.'),
          extra: ['pair'],
          explain: b('Notice « père » [ɛ], « près » [ɛ], and « pré » [e] in the same sentence.', 'Opposez « père » [ɛ] et « près » [ɛ] à « pré » [e] dans la même phrase.'),
        },
      ),
    ],
    [
      b('Closed é [e] = tense smile (é, -er, -ez, ces); open è [ɛ] = lower jaw (è, ê, ai, ei, e + 2 consonants).', 'é fermé [e] = sourire tendu (é, -er, -ez, ces) ; è ouvert [ɛ] = mâchoire plus basse (è, ê, ai, ei, e + 2 consonnes).'),
      b('Watch minimal pairs: ces [se] / c’est [sɛ], pré [pʁe] / près [pʁɛ], dé [de] / dès [dɛ], fée [fe] / fait [fɛ].', 'Repérez ces/c’est, pré/près, dé/dès, fée/fait.'),
      b('père, pair, and paire are exact homophones [pɛʁ] with open [ɛ].', 'père, pair et paire sont homophones en [ɛ] ouvert.'),
    ],
    [
      ['ces / c’est', b('these [se] / it is [sɛ]', 'ces [se] / c’est [sɛ]')],
      ['pré / près', b('meadow [pʁe] / near [pʁɛ]', 'pré [pʁe] / près [pʁɛ]')],
      ['dé / dès', b('die [de] / as soon as [dɛ]', 'dé [de] / dès [dɛ]')],
      ['père / pair / paire', b('father / even / pair (all [pɛʁ])', 'père / pair / paire (tous [pɛʁ])')],
    ],
  ),

  lesson(
    C,
    2,
    ['neutral-e-vs-les-des-ces', 'e-muet-neutre-contre-les-des-ces'],
    b('Singular vs. plural determiners: le/les, ce/ces, de/des', 'Singulier ou pluriel : le/les, ce/ces, de/des'),
    b('Use neutral e [ə] vs. smiling é [e] so listeners immediately hear singular vs. plural nouns.', 'Opposer le e neutre [ə] au é souriant [e] pour faire entendre singulier et pluriel.'),
    [
      b('Produce relaxed, slightly rounded neutral [ə] in le, de, ce, je, me, te, se', 'Produire le [ə] neutre détendu et légèrement arrondi dans le, de, ce, je, me, te, se'),
      b('Contrast [ə] sharply with smiling [e] in les, des, ces, mes, tes, ses', 'Opposer nettement [ə] au [e] souriant de les, des, ces, mes, tes, ses'),
      b('Hear plurality even when the noun itself has a silent final -s', 'Identifier le pluriel même quand le -s final du nom est totalement muet'),
    ],
    13,
    [
      card(
        b('In spoken French, the plural lives in the vowel!', 'À l’oral, le pluriel vit dans la voyelle !'),
        b(
          'Say **livre** and **livres**: both sound identical [livʁ] because the final **-s** is silent! How do French listeners know whether you mean one book or several? Solely through the determiner’s vowel! **le, de, ce, je, me, te, se** use **neutral e [ə]**—lips slightly rounded and relaxed forward, tongue resting in the middle. **les, des, ces, mes, tes, ses** snap open into a **bright, smiling é [e]**!',
          'Prononcez **livre** et **livres** : le son est identique [livʁ] car le **-s** final est muet ! Comment savoir s’il y a un livre ou plusieurs ? Grâce à la voyelle du déterminant ! **le, de, ce, je, me, te, se** utilisent le **e neutre [ə]** — lèvres légèrement arrondies et détendues. **les, des, ces, mes, tes, ses** s’étirent en un **é [e] net et souriant** !',
        ),
        {
          table: {
            head: [b('Singular [ə] (rounded, relaxed)', 'Singulier [ə] (arrondi, neutre)'), b('Plural [e] (wide smile)', 'Pluriel [e] (sourire net)')],
            rows: [
              ['le livre [lə livʁ]', 'les livres [le livʁ]'],
              ['ce sac [sə sak]', 'ces sacs [se sak]'],
              ['de l’eau / de Paris [də]', 'des amis [dezami] / des tables [de]'],
              ['je cherche [ʒə]', 'j’ai cherché [ʒe]'],
            ],
          },
          ex: [
            ['Je prends le stylo bleu et les cahiers rouges.', 'I’m taking the blue pen and the red notebooks.'],
            ['Ce vélo est neuf, mais ces vélos sont anciens.', 'This bike is new, but these bikes are old.'],
          ],
        },
      ),
      trap(
        b('Never use an English “er” or loose “uh” on le / ce — round your lips gently', 'Arrondissez légèrement le, de, ce sans son « euh » anglais'),
        b(
          'Neutral **e [ə]** is NOT the wide-open lazy English “uh” in *sofa*, and it certainly has no *r*! Purse your lips just a touch (halfway toward *deux*) while relaxing your tongue. That soft rounding immediately separates **le** [lə] from both **la** [la] and **les** [le].',
          'Le **e neutre [ə]** n’est ni un « a » relâché ni un « er » : arrondissez très légèrement les lèvres (à mi-chemin vers *deux*), langue détendue. Ce léger arrondi sépare aussitôt **le** [lə] de **la** [la] et de **les** [le].',
        ),
      ),
      flash(
        b('Neutral [ə] vs. smiling [e]', 'Contraste [ə] neutre contre [e] souriant'),
        [
          ['le [lə] / les [le]', b('the (m. sg.) / the (pl.) — rounded neutral vs wide smile', 'le [lə] / les [le] — arrondi neutre contre sourire net')],
          ['ce [sə] / ces [se]', b('this / these — crucial audible plural cue', 'ce [sə] / ces [se] — seule marque du pluriel à l’oral')],
          ['de [də] / des [de]', b('of / some — rounded [ə] vs bright [e]', 'de [də] / des [de] — [ə] doux contre [e] tendu')],
          ['me [mə] / mes [me]', b('me / my (pl.) — object pronoun vs plural possessive', 'me [mə] / mes [me] — pronom objet contre possessif pluriel')],
          ['se [sə] / ses [se]', b('oneself / his, her (pl.) — reflexive vs plural possessive', 'se [sə] / ses [se] — réfléchi contre possessif pluriel')],
        ],
      ),
      mc(
        b('In « Je cherche les clés », what tells a listener there is MORE than one key?', 'Dans « Je cherche les clés », qu’est-ce qui indique à l’oreille qu’il y a PLUSIEURS clés ?'),
        [
          b('The smiling [e] sound of « les » instead of [ə] or [a]', 'Le son [e] souriant de « les » au lieu de [ə] ou [a]'),
          b('A loudly pronounced -s at the end of « clés »', 'Un -s fortement prononcé à la fin de « clés »'),
          b('The verb « cherche » changes vowel in the plural', 'Le verbe « cherche » change de voyelle au pluriel'),
          b('The final -e of « cherche » turns into [e]', 'Le -e final de « cherche » devient [e]'),
        ],
        {
          explain: b('« clé » and « clés » sound identical [kle]; only « la » [la] vs « les » [le] signals singular vs plural.', '« clé » et « clés » se prononcent pareil [kle] ; seul « la / les » marque le nombre.'),
        },
      ),
      sort(
        b('Sort each phrase by the vowel of its determiner or pronoun: neutral [ə] or smiling [e].', 'Classez selon la voyelle du petit mot : [ə] neutre ou [e] souriant.'),
        [b('Neutral [ə] (singular / simple)', '[ə] neutre (singulier)'), b('Smiling [e] (plural)', '[e] souriant (pluriel)')],
        [
          ['le sac', 0],
          ['les sacs', 1],
          ['ce film', 0],
          ['ces films', 1],
          ['de l’eau', 0],
          ['des pommes', 1],
        ],
      ),
      pairs(
        b('Match each singular [ə] phrase with its plural [e] twin.', 'Associez chaque groupe singulier [ə] à son jumeau pluriel [e].'),
        [
          ['le livre', 'les livres'],
          ['ce billet', 'ces billets'],
          ['de la chance', 'des chances'],
          ['le train', 'les trains'],
          ['ce jardin', 'ces jardins'],
        ],
        true,
      ),
      gap(
        P.complete,
        'J’achète ___ cahier bleu pour l’école, et aussi ___ stylos rouges pour ___ amis.',
        [['le'], ['des'], ['mes']],
        {
          choices: [
            ['le', 'les', 'des'],
            ['des', 'de', 'le'],
            ['mes', 'me', 'ce'],
          ],
          tr: b('I’m buying the blue notebook for school, and also some red pens for my friends.', 'J’achète le cahier bleu pour l’école, et aussi des stylos rouges pour mes amis.'),
          explain: b('« cahier » is singular (le [lə]), while « stylos » and « amis » are plural (des [de], mes [me]).', '« cahier » est au singulier (le [lə]), tandis que « stylos » et « amis » sont au pluriel (des, mes [e]).'),
        },
      ),
      ord(
        P.order,
        'Ce garçon range les livres sur le bureau.',
        {
          tr: b('This boy puts the books away on the desk.', 'Ce garçon range les livres sur le bureau.'),
          extra: ['ces'],
          explain: b('Contrast neutral « Ce » [sə] and « le » [lə] with bright plural « les » [le].', 'Opposez « Ce » [sə] et « le » [lə] au pluriel « les » [le].'),
        },
      ),
      dlg(
        b('Packing a school backpack', 'Préparer le cartable'),
        b('Camille and Tom check singular vs. plural items before leaving for class.', 'Camille et Tom vérifient le singulier et le pluriel de leurs affaires avant de partir.'),
        [['Camille', 'f'], ['Tom', 'm']],
        [
          [0, 'Tom, tu as pris le grand cahier vert et les trois stylos ?', 'Tom, did you grab the big green notebook and the three pens?'],
          [1, {
            options: [
              'Oui ! J’ai mis le cahier dans le sac, et j’ai aussi pris ces clés et des mouchoirs.',
              'Oui, j’ai mis les cahier dans ces sac et de mouchoirs.',
              'Non, j’ai pris ce trois stylos et le clés.',
            ],
            explain: b('« le cahier » (singular) vs « ces clés, des mouchoirs » (plural) aligns determiners and nouns accurately.', '« le cahier » (singulier) contre « ces clés, des mouchoirs » (pluriel) respecte l’accord oral.'),
          }],
          [0, 'Super ! N’oublie pas ce ticket de métro sur la table !', 'Great! Don’t forget this metro ticket on the table!'],
          [1, 'Merci, je le prends tout de suite !', 'Thanks, I’m grabbing it right away!'],
        ],
      ),
    ],
    [
      b('Final -s on nouns is silent—so le/les, ce/ces, and de/des carry the entire plural cue.', 'Le -s final des noms est muet : le/les, ce/ces et de/des portent seuls le pluriel.'),
      b('Neutral [ə] (le, ce, de, je) has gently rounded, relaxed lips; plural [e] (les, ces, des) smiles cleanly.', 'Le [ə] neutre arrondit doucement les lèvres ; le [e] pluriel sourit nettement.'),
      b('Always check determiner vowels in speech so one key never sounds like ten keys.', 'Soignez la voyelle du déterminant pour éviter toute ambiguïté entre un et plusieurs.'),
    ],
    [
      ['le / les', b('the sg. [lə] / the pl. [le]', 'le [lə] / les [le]')],
      ['ce / ces', b('this [sə] / these [se]', 'ce [sə] / ces [se]')],
      ['de / des', b('of [də] / some [de]', 'de [də] / des [de]')],
      ['me / mes', b('me [mə] / my pl. [me]', 'me [mə] / mes [me]')],
    ],
  ),

  lesson(
    C,
    3,
    ['tense-contrasts-ai-avais-e-muet', 'contraster-ai-avais-et-e-final-muet'],
    b('Grammar in sound: j’ai / j’avais & silent -e / -é', 'Temps et grammaire : j’ai / j’avais et -e muet / -é'),
    b('Use pure [e], [ɛ], [ə], and silent final -e to separate present, passé composé, and imperfect.', 'Utiliser [e], [ɛ], [ə] et le -e muet final pour séparer présent, passé composé et imparfait.'),
    [
      b('Contrast je [ʒə] (present), j’ai [ʒe] (passé composé), and j’avais [ʒavɛ] (imperfect)', 'Distinguer je [ʒə] (présent), j’ai [ʒe] (passé composé) et j’avais [ʒavɛ] (imparfait)'),
      b('Separate silent final -e in parle [paʁl] from pronounced -é / -er / -ez [e] and -ais [ɛ]', 'Séparer le -e muet de parle [paʁl] du -é / -er / -ez [e] et du -ais [ɛ]'),
      b('Lock in present-tense silent endings (-e, -es, -ent) vs pronounced -ez [e] in verb tables', 'Fixer terminaisons muettes (-e, -es, -ent) contre -ez [e] dans la conjugaison'),
    ],
    13,
    [
      card(
        b('One vowel separates “I do”, “I did”, and “I used to have”', 'Une seule voyelle sépare présent, passé composé et imparfait'),
        b(
          'Beginners often blur **je** [ʒə] with **j’ai** [ʒe]—turning *I eat* into *I ate*! Listen to the three-way grid: 1) **je parle** [ʒə paʁl] = neutral [ə] on *je*, and the final **-e** is **100 % silent** (the word stops on the consonant *l*!). 2) **j’ai parlé** [ʒe paʁle] = two smiling **[e]** sounds: *j’ai* [ʒe] + *parlé* [paʁle]. 3) **j’avais / je parlais** [ʒavɛ / ʒə paʁlɛ] = lower, open **[ɛ]** on *-ais*!',
          'On confond souvent **je** [ʒə] et **j’ai** [ʒe], ce qui mélange présent et passé ! Retenez les trois paliers : 1) **je parle** [ʒə paʁl] = [ə] neutre sur *je*, et le **-e** final est **totalement muet** (le mot s’arrête sur *l*). 2) **j’ai parlé** [ʒe paʁle] = deux **[e]** tendus (*j’ai* + *parlé*). 3) **j’avais / je parlais** [ʒavɛ / ʒə paʁlɛ] = **[ɛ]** ouvert sur *-ais* !',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('IPA', 'API'), b('Tense clue', 'Indice temporel')],
            rows: [
              ['je parle / je fais', '[ʒə paʁl] / [ʒə fɛ]', b('Present: neutral [ə], silent -e on parle', 'Présent : [ə] neutre, -e muet final')],
              ['j’ai parlé / j’ai fait', '[ʒe paʁle] / [ʒe fɛ]', b('Passé composé: smiling [e] on j’ai and -é', 'Passé composé : [e] souriant sur j’ai et -é')],
              ['j’avais / je parlais', '[ʒavɛ] / [ʒə paʁlɛ]', b('Imperfect: two syllables on j’avais, open [ɛ]', 'Imparfait : deux syllabes j’avais, [ɛ] ouvert')],
              ['parler / parlez / parlé', '[paʁle]', b('All three endings sound identical [e]!', 'Les trois terminaisons sonnent pareil [e] !')],
            ],
          },
          ex: [
            ['Aujourd’hui, je parle français. Hier, j’ai parlé anglais.', 'Today I speak French. Yesterday I spoke English.'],
            ['J’ai un vélo maintenant ; avant, j’avais une vieille moto.', 'I have a bike now; before, I had an old motorbike.'],
          ],
        },
      ),
      tip(
        b('Don’t invent an extra “uh” at the end of « parle » or « aime »!', 'Ne prononcez pas le -e final de « parle » ou « aime » !'),
        b(
          'In everyday speech, **je parle**, **tu parles**, **il parle**, and **ils parlent** all sound identical: **[paʁl]**—stopping crisply on the **l**, with **no final -e vowel**. Only **parlez** [paʁle] (and **parlé / parler**) adds the bright **[e]** sound!',
          'À l’oral courant, **je parle**, **tu parles**, **il parle** et **ils parlent** sonnent exactement pareil : **[paʁl]** — arrêt net sur le **l**, **sans voyelle finale**. Seul **parlez** (et **parlé / parler**) ajoute le son **[e]** !',
        ),
      ),
      flash(
        b('Verb sound contrasts', 'Contrastes sonores des verbes'),
        [
          ['je [ʒə] / j’ai [ʒe]', b('I (present) / I have (passé composé) — neutral vs smiling', 'je [ʒə] / j’ai [ʒe] — neutre contre souriant')],
          ['j’ai [ʒe] / j’avais [ʒavɛ]', b('I have (1 syllable [e]) / I had (2 syllables, open [ɛ])', 'j’ai [ʒe] (1 syllabe) / j’avais [ʒavɛ] (2 syllabes, [ɛ])')],
          ['parle [paʁl] / parlé [paʁle]', b('speaks (silent -e) / spoken (smiling [e])', 'parle (arrêt sur l) / parlé ([e] final)')],
          ['j’ai fait [ʒe fɛ] / je fais [ʒə fɛ]', b('I did / I do — only je vs j’ai tells the tense!', 'j’ai fait / je fais — seul je/j’ai distingue le temps !')],
          ['parlons [paʁlɔ̃] / parlez [paʁle]', b('we speak / you speak — nasal [ɔ̃] vs pure [e]', 'parlons [ɔ̃] / parlez [e]')],
        ],
      ),
      mc(
        b('Listen in your head to « Je fais mes devoirs » vs « J’ai fait mes devoirs ». Where is the ONLY audible difference?', 'Comparez « Je fais mes devoirs » et « J’ai fait mes devoirs ». Où se situe la SEULE différence sonore ?'),
        [
          b('Between neutral « je » [ʒə] and smiling « j’ai » [ʒe] at the very start', 'Entre « je » [ʒə] neutre et « j’ai » [ʒe] souriant tout au début'),
          b('The final -t of « fait » is pronounced loudly in the past tense', 'Le -t final de « fait » se prononce fortement au passé'),
          b('« fais » uses [e] whereas « fait » uses [i]', '« fais » a le son [e] tandis que « fait » a le son [i]'),
          b('There is no difference at all in pronunciation', 'Il n’y a strictement aucune différence à l’oral'),
        ],
        {
          explain: b('Both « fais » and « fait » sound [fɛ]; only je [ʒə] vs j’ai [ʒe] tells present apart from past!', '« fais » et « fait » se prononcent tous deux [fɛ] ; seul je [ʒə] contre j’ai [ʒe] indique le temps !'),
        },
      ),
      conj(
        'parler',
        b('Present tense (silent -e/-es/-ent vs. [e] on vous)', 'Présent (-e/-es/-ent muets contre -ez [e])'),
        [
          ['je', 'parle'],
          ['tu', 'parles'],
          ['il', 'parle'],
          ['nous', 'parlons'],
          ['vous', 'parlez'],
          ['ils', 'parlent'],
        ],
        {
          given: [1, 3],
          prompt: b('Complete the present tense of parler—remember four forms sound [paʁl] and vous adds [e]!', 'Complétez le présent de parler : quatre formes sonnent [paʁl], et vous ajoute [e] !'),
          explain: b('je parle, tu parles, il parle, ils parlent all stop on [l]; vous parlez ends in [e].', 'je parle, tu parles, il parle, ils parlent s’arrêtent sur [l] ; vous parlez finit en [e].'),
        },
      ),
      pairs(
        b('Match each present-tense form (silent -e) with its past-tense partner (-é [e]).', 'Associez chaque forme au présent (-e muet) à son équivalent au passé composé (-é [e]).'),
        [
          ['je parle', 'j’ai parlé'],
          ['je mange', 'j’ai mangé'],
          ['je travaille', 'j’ai travaillé'],
          ['j’écoute', 'j’ai écouté'],
          ['je regarde', 'j’ai regardé'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Avant, ___ très peur de parler ; hier, ___ avec mon voisin et maintenant je ___ sans stress.',
        [['j’avais'], ['j’ai parlé'], ['parle']],
        {
          choices: [
            ['j’avais', 'j’ai', 'je'],
            ['j’ai parlé', 'je parle', 'parler'],
            ['parle', 'parlé', 'parlez'],
          ],
          tr: b('Before, I used to be very afraid to speak; yesterday, I spoke with my neighbour and now I speak without stress.', 'Avant, j’avais très peur de parler ; hier, j’ai parlé avec mon voisin et maintenant je parle sans stress.'),
          explain: b('Imperfect « j’avais » [ʒavɛ] (past state), passé composé « j’ai parlé » [ʒe paʁle] (yesterday), present « parle » [paʁl] (now).', 'Imparfait « j’avais » (avant), passé composé « j’ai parlé » (hier), présent « parle » (maintenant).'),
        },
      ),
      dlg(
        b('Comparing yesterday and today', 'Comparer hier et aujourd’hui'),
        b('Lina tells Marc about her day while keeping je, j’ai, and j’avais crisp.', 'Lina raconte sa journée à Marc en séparant nettement je, j’ai et j’avais.'),
        [['Marc', 'm2'], ['Lina', 'f2']],
        [
          [0, 'Lina, tu avais l’air occupée hier ! Qu’est-ce que tu as fait ?', 'Lina, you looked busy yesterday! What did you do?'],
          [1, {
            options: [
              'Hier matin, j’avais un rendez-vous, puis j’ai déjeuné avec Paul et j’ai travaillé tard.',
              'Hier matin, je déjeune avec Paul et j’avais travaille tard.',
              'Hier, j’ai avait un rendez-vous mais je parlé pas.',
            ],
            explain: b('« j’avais » (state/appointment), « j’ai déjeuné » and « j’ai travaillé » (completed past actions with [e]).', '« j’avais » (imparfait) et « j’ai déjeuné / j’ai travaillé » (passé composé en [e]).'),
          }],
          [0, 'Et aujourd’hui, tu travailles encore tard ?', 'And today, are you still working late?'],
          [1, 'Non ! Aujourd’hui je rentre tôt et je regarde un bon film.', 'No! Today I’m going home early and watching a good movie.'],
        ],
      ),
    ],
    [
      b('je [ʒə] (present) vs j’ai [ʒe] (passé composé) vs j’avais [ʒavɛ] (imperfect).', 'je [ʒə] (présent) contre j’ai [ʒe] (passé) et j’avais [ʒavɛ] (imparfait).'),
      b('Final -e, -es, -ent on verbs are silent (je parle, ils parlent = [paʁl]); -é, -er, -ez sound [e].', 'Les fins -e, -es, -ent sont muettes (je parle, ils parlent = [paʁl]) ; -é, -er, -ez sonnent [e].'),
      b('One tiny vowel flip tells your listener whether an action happened now, once yesterday, or repeatedly before.', 'Un seul changement de voyelle indique aussitôt le temps du verbe à l’oreille.'),
    ],
    [
      ['je / j’ai / j’avais', b('I [ʒə] / I have [ʒe] / I had [ʒavɛ]', 'je [ʒə] / j’ai [ʒe] / j’avais [ʒavɛ]')],
      ['je parle / j’ai parlé', b('I speak [paʁl] / I spoke [paʁle]', 'je parle [paʁl] / j’ai parlé [paʁle]')],
      ['je fais / j’ai fait', b('I do [ʒə fɛ] / I did [ʒe fɛ]', 'je fais [ʒə fɛ] / j’ai fait [ʒe fɛ]')],
      ['vous parlez', b('you speak (-ez = [e])', 'vous parlez (-ez = [e])')],
    ],
  ),
];

export default lessons;

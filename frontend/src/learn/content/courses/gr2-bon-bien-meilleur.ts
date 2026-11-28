import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Bon or bien? Meilleur or mieux? Stop confusing adjectives and adverbs in French. Master agreement, comparisons, and everyday phrases like C’est bon, C’est bien, and Tant mieux.',
    'Bon ou bien ? Meilleur ou mieux ? Ne confondez plus adjectif et adverbe en français. Maîtrisez les accords, les comparatifs et les expressions courantes comme C’est bon, C’est bien et Tant mieux.',
  ),
  outcomes: [
    b('Separate adjective bon(ne)(s) from invariable adverb bien', 'Distinguer l’adjectif bon(ne)(s) de l’adverbe invariable bien'),
    b('Use meilleur(e)(s) and mieux accurately without saying *plus bon or *plus bien', 'Employer meilleur(e)(s) et mieux sans jamais dire *plus bon ni *plus bien'),
    b('Contrast C’est bon vs C’est bien and C’est meilleur vs C’est mieux', 'Opposer C’est bon / C’est bien et C’est meilleur / C’est mieux avec justesse'),
    b('Use natural everyday idioms like tant mieux, sentir bon, and bon marché', 'Utiliser les expressions usuelles comme tant mieux, sentir bon et bon marché'),
  ],
};

const C = 'gr2-bon-bien-meilleur';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['bon-vs-bien-essentials', 'bon-contre-bien-bases'],
    b('Bon (adjective) vs bien (adverb)', 'Bon (adjectif) contre bien (adverbe)'),
    b('Tell apart noun-describing bon from action-describing bien—and learn why French says sentir bon.', 'Distinguer bon qui qualifie un nom de bien qui précise un verbe, et comprendre des tournures comme sentir bon.'),
    [
      b('Match bon / bonne / bons / bonnes to the noun’s gender and number', 'Accorder bon / bonne / bons / bonnes avec le nom'),
      b('Keep bien invariable before or after verbs and adjectives', 'Laisser bien invariable avec les verbes et les adjectifs'),
      b('Use C’est bon for taste/smell and C’est bien for approval/quality', 'Employer C’est bon pour le goût/l’odeur et C’est bien pour la qualité'),
    ],
    13,
    [
      card(
        b('Adjective bon vs adverb bien', 'Adjectif bon contre adverbe bien'),
        b(
          '**bon** is an **adjective**: it describes a **noun** and changes form (**bon, bonne, bons, bonnes**). **bien** is an **adverb**: it modifies a **verb**, an **adjective**, or another adverb, and it **never changes spelling**!',
          '**bon** est un **adjectif** : il qualifie un **nom** et s’accorde (**bon, bonne, bons, bonnes**). **bien** est un **adverbe** : il modifie un **verbe**, un **adjectif** ou un autre adverbe, et reste **toujours invariable** !',
        ),
        {
          table: {
            head: [b('Word', 'Mot'), b('Role', 'Rôle'), b('Examples', 'Exemples')],
            rows: [
              ['bon / bonne / bons / bonnes', b('Describes a noun', 'Qualifie un nom'), 'un **bon** livre, une **bonne** idée, de **bons** amis'],
              ['bien', b('Describes a verb or adjective', 'Modifie un verbe ou un adjectif'), 'Elle chante **bien**. Ce thé est **bien** chaud.'],
            ],
          },
          ex: [
            ['Tu as eu une très bonne idée !', 'You had a very good idea!'],
            ['Mon frère parle bien espagnol.', 'My brother speaks Spanish well.'],
            ['Ce restaurant est bien situé et ses plats sont bons.', 'This restaurant is well located and its dishes are good.'],
          ],
        },
      ),
      trap(
        b('C’est bon vs C’est bien—and sensory verbs', 'C’est bon contre C’est bien — et les sens'),
        b(
          'Use **C’est bon !** for **taste, smell, or pleasure** (*Cette tarte est bonne ! Ça sent bon !*). Use **C’est bien !** to praise an **action, effort, or plan** (*Tu as fini tôt ? C’est bien !*). Also notice sensory verbs (**sentir bon**, **faire bon**): *Il fait bon dehors !*',
          'Employez **C’est bon !** pour **le goût, l’odeur ou le plaisir** (*Cette tarte est bonne ! Ça sent bon !*). Employez **C’est bien !** pour approuver **une action, un effort ou un projet** (*Tu as fini tôt ? C’est bien !*). Attention aux verbes de sensation (**sentir bon**, **faire bon**) : *Il fait bon dehors !*',
        ),
      ),
      flash(
        b('Bon & bien essentials', 'Les bases de bon et bien'),
        [
          ['un bon film', b('a good movie (masc. adj.)', 'adjectif masculin singulier')],
          ['une bonne journée', b('a good day (fem. adj.)', 'adjectif féminin singulier')],
          ['parler bien français', b('to speak French well (adverb)', 'adverbe avec un verbe')],
          ['C’est très bon !', b('It tastes great!', 'appréciation du goût')],
          ['Je suis bien ici.', b('I feel comfortable here.', 'sensation de bien-être')],
        ],
      ),
      mc(
        P.form,
        ['bonne', 'bon', 'bien', 'bonnes'],
        {
          fr: 'Tu as trouvé une ___ solution pour notre voyage.',
          explain: b('Solution is feminine singular, so the adjective is bonne.', 'Solution est féminin singulier : l’adjectif s’accorde en bonne.'),
        },
      ),
      mc(
        P.word,
        ['bien', 'bon', 'bonne', 'bons'],
        {
          fr: 'Ces enfants écoutent toujours très ___ en classe.',
          explain: b('Écouter is a verb, so use the invariable adverb bien.', 'Écouter est un verbe : il faut l’adverbe invariable bien.'),
        },
      ),
      sort(
        b('Sort into Adjective (bon/bonne) or Adverb (bien).', 'Classez : adjectif (bon/bonne) ou adverbe (bien).'),
        [b('Adjective (noun)', 'Adjectif (nom)'), b('Adverb (verb / adj.)', 'Adverbe (verbe / adj.)')],
        [
          ['un bon café', 0],
          ['chanter bien', 1],
          ['une bonne réponse', 0],
          ['dormir bien', 1],
          ['de bons conseils', 0],
          ['bien organisé', 1],
        ],
      ),
      gap(
        P.complete,
        'Cette pizza est vraiment ___, et tu as ___ choisi le restaurant !',
        [['bonne'], ['bien']],
        {
          choices: [
            ['bonne', 'bon', 'bien'],
            ['bien', 'bonne', 'bon'],
          ],
          explain: b('Pizza takes the feminine adjective bonne; choisi (verb) takes the adverb bien.', 'Pizza prend l’adjectif féminin bonne ; le verbe choisi prend l’adverbe bien.'),
        },
      ),
      ord(
        P.order,
        'Ce café sent bon et il est bien chaud.',
        {
          tr: 'This coffee smells good and it is nice and hot.',
          extra: ['bonne', 'bons'],
          explain: b('sentir bon describes smell; bien modifies the adjective chaud.', 'sentir bon décrit l’odeur ; bien renforce l’adjectif chaud.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sentir bon', b('to smell good', 'dégager une odeur agréable')],
          ['aller bien', b('to be doing well', 'être en bonne santé / forme')],
          ['une bonne nouvelle', b('good news', 'une nouvelle heureuse')],
          ['très bien écrit', b('very well written', 'rédigé avec qualité')],
          ['de bonnes vacances', b('a great holiday', 'des vacances réussies')],
        ],
      ),
    ],
    [
      b('bon agrees with nouns (bon, bonne, bons, bonnes); bien modifies verbs/adjectives and never changes.', 'bon s’accorde avec le nom (bon, bonne, bons, bonnes) ; bien modifie un verbe ou un adjectif et reste invariable.'),
      b('Use C’est bon for taste/smell and C’est bien for approval, behaviour, or comfort.', 'Utilisez C’est bon pour le goût/l’odeur et C’est bien pour la qualité ou le confort.'),
      b('Sensory phrases like sentir bon and faire bon always take bon.', 'Les tournures sensorielles comme sentir bon et faire bon prennent toujours bon.'),
    ],
    [
      ['bon / bonne', b('good (adjective)', 'qualifie un nom')],
      ['bien', b('well / very / nice (adverb)', 'précise un verbe ou un adjectif')],
      ['sentir bon', b('to smell good', 'avoir une bonne odeur')],
    ],
  ),

  lesson(
    C,
    2,
    ['meilleur-vs-mieux-comparatives', 'meilleur-contre-mieux'],
    b('Better & best: meilleur vs mieux', 'Comparatifs : meilleur contre mieux'),
    b('Banish *plus bon and *plus bien forever by pairing bon → meilleur and bien → mieux.', 'Bannissez *plus bon et *plus bien en associant clairement bon → meilleur et bien → mieux.'),
    [
      b('Form comparatives and superlatives of bon with meilleur(e)(s)', 'Former le comparatif et le superlatif de bon avec meilleur(e)(s)'),
      b('Form comparatives and superlatives of bien with mieux', 'Former le comparatif et le superlatif de bien avec mieux'),
      b('Contrast C’est meilleur (quality/taste) with C’est mieux (preferable)', 'Distinguer C’est meilleur (goût/qualité) de C’est mieux (préférable)'),
    ],
    13,
    [
      card(
        b('Two separate ladders: bon → meilleur, bien → mieux', 'Deux échelles distinctes : bon → meilleur, bien → mieux'),
        b(
          'In English, *good* and *well* share the same comparative (*better*). In French, they stay completely separate:\n\n• **bon** → **meilleur / meilleure / meilleurs / meilleures** (adjective)\n• **bien** → **mieux** (adverb, invariable)\n\nNever say **\*plus bon** or **\*plus bien**!',
          'En anglais, *good* et *well* partagent le même comparatif (*better*). En français, les deux mots restent distincts :\n\n• **bon** → **meilleur / meilleure / meilleurs / meilleures** (adjectif)\n• **bien** → **mieux** (adverbe invariable)\n\nNe dites jamais **\*plus bon** ni **\*plus bien** !',
        ),
        {
          table: {
            head: [b('Base', 'Base'), b('Comparative', 'Comparatif'), b('Superlative', 'Superlatif')],
            rows: [
              ['bon / bonne', '**meilleur(e)** que', '**le / la / les meilleur(e)(s)**'],
              ['bien', '**mieux** que', '**le mieux**'],
            ],
          },
          ex: [
            ['Cette boulangerie est meilleure que l’autre.', 'This bakery is better than the other one.'],
            ['Tu joues du piano mieux que l’an dernier.', 'You play the piano better than last year.'],
            ['C’est le meilleur film de l’année !', 'It is the best film of the year!'],
          ],
        },
      ),
      tip(
        b('C’est meilleur vs C’est mieux', 'C’est meilleur contre C’est mieux'),
        b(
          'Compare food or quality of a noun with **meilleur(e)**: *Le thé vert est **meilleur** que le thé noir.* Compare a choice, situation, or action with **mieux**: *Prendre le train, **c’est mieux** que la voiture.* And for health: *Je vais **mieux**.*',
          'Pour le goût ou la qualité d’un nom, utilisez **meilleur(e)** : *Le thé vert est **meilleur** que le thé noir.* Pour un choix, une situation ou une action, utilisez **mieux** : *Prendre le train, **c’est mieux** que la voiture.* Pour la santé : *Je vais **mieux**.*',
        ),
      ),
      flash(
        b('Meilleur & mieux', 'Meilleur et mieux'),
        [
          ['meilleur que', b('better than (adj.)', 'comparatif de bon')],
          ['la meilleure idée', b('the best idea (fem. superlative)', 'superlatif féminin')],
          ['mieux que', b('better than (adverb)', 'comparatif de bien')],
          ['aller mieux', b('to feel/be better (health)', 'se sentir en meilleure santé')],
          ['faire de son mieux', b('to do one’s best', 'donner le maximum possible')],
        ],
      ),
      mc(
        P.word,
        ['meilleur', 'mieux', 'plus bon', 'plus bien'],
        {
          fr: 'Ce fromage est ___ que celui d’hier.',
          explain: b('Fromage is a masculine singular noun, so the adjective is meilleur.', 'Fromage est un nom masculin singulier : il faut l’adjectif meilleur.'),
        },
      ),
      mc(
        P.word,
        ['mieux', 'meilleure', 'meilleur', 'plus bien'],
        {
          fr: 'Depuis qu’elle se repose, Sophie va beaucoup ___.',
          explain: b('Aller (to feel/be) takes the adverb mieux: aller mieux.', 'Le verbe aller (santé) se construit avec l’adverbe mieux : aller mieux.'),
        },
      ),
      gap(
        P.complete,
        'Claire parle ___ français que moi, mais j’ai une ___ prononciation qu’avant.',
        [['mieux'], ['meilleure']],
        {
          choices: [
            ['mieux', 'meilleur', 'meilleure'],
            ['meilleure', 'meilleur', 'mieux'],
          ],
          explain: b('Parler (verb) takes mieux; prononciation (fem. noun) takes meilleure.', 'Parler (verbe) demande mieux ; prononciation (nom féminin) demande meilleure.'),
        },
      ),
      sort(
        b('Sort into meilleur(e)(s) or mieux.', 'Classez : meilleur(e)(s) ou mieux.'),
        [b('meilleur(e)(s) (noun)', 'meilleur(e)(s) (nom)'), b('mieux (verb / choice)', 'mieux (verbe / choix)')],
        [
          ['C’est le meilleur roman.', 0],
          ['Tu travailles mieux le matin.', 1],
          ['Une meilleure solution', 0],
          ['Je dors mieux ici.', 1],
          ['De meilleurs résultats', 0],
          ['Il explique mieux.', 1],
        ],
      ),
      ord(
        P.order,
        'Cette soupe est meilleure quand elle est bien chaude.',
        {
          tr: 'This soup is better when it is nice and hot.',
          extra: ['mieux', 'bon'],
          explain: b('Soupe takes the feminine adjective meilleure; bien modifies chaude.', 'Soupe prend l’adjectif féminin meilleure ; bien renforce chaude.'),
        },
      ),
    ],
    [
      b('bon → meilleur(e)(s); bien → mieux. Never say *plus bon or *plus bien.', 'bon → meilleur(e)(s) ; bien → mieux. Ne dites jamais *plus bon ni *plus bien.'),
      b('meilleur agrees in gender and number; mieux is always invariable.', 'meilleur s’accorde en genre et en nombre ; mieux est toujours invariable.'),
      b('Compare actions, options, and health with mieux; compare nouns and taste with meilleur(e).', 'Comparez les actions, les choix et la santé avec mieux ; comparez les noms et le goût avec meilleur(e).'),
    ],
    [
      ['meilleur(e)', b('better / best (adjective)', 'comparatif et superlatif de bon')],
      ['mieux', b('better / best (adverb)', 'comparatif et superlatif de bien')],
      ['faire de son mieux', b('to do one’s best', 'faire tous ses efforts')],
    ],
  ),

  lesson(
    C,
    3,
    ['bon-bien-everyday-expressions', 'bon-bien-expressions-du-quotidien'],
    b('Real-life nuances & everyday phrases', 'Nuances du quotidien et expressions utiles'),
    b('Use C’est bon, C’est mieux, tant mieux, and bon marché naturally in conversation and writing.', 'Employer C’est bon, C’est mieux, tant mieux et bon marché naturellement à l’oral comme à l’écrit.'),
    [
      b('Use everyday idioms with bon, bien, meilleur, and mieux', 'Employer les expressions courantes avec bon, bien, meilleur et mieux'),
      b('Choose between c’est mieux and c’est meilleur in context', 'Choisir entre c’est mieux et c’est meilleur selon le contexte'),
      b('Compare two places fluently using all four forms', 'Comparer deux endroits avec aisance en utilisant les quatre formes'),
    ],
    13,
    [
      card(
        b('High-frequency everyday expressions', 'Expressions très fréquentes à connaître'),
        b(
          'Native speakers rely on quick phrases built from **bon, bien, meilleur, mieux**. Notice how each one has a fixed job in conversation.',
          'Les francophones utilisent sans cesse de petites expressions avec **bon, bien, meilleur, mieux**. Chacune a un usage précis dans la conversation.',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
            rows: [
              ['tant mieux !', b('so much the better! / good!', 'c’est une bonne chose !'), 'Tu as réussi ? **Tant mieux !**'],
              ['bon marché', b('inexpensive / good value', 'pas cher (invariable)'), 'Un café **bon marché**'],
              ['ça me va bien', b('that suits me / works for me', 'cela me convient'), 'Mardi à 10 h, **ça me va bien**.'],
              ['c’est mieux ainsi', b('it is better this way', 'la situation est préférable'), 'Partons tôt, **c’est mieux** ainsi.'],
            ],
          },
          ex: [
            ['Tu es guéri ? Tant mieux, je suis content !', 'You’re recovered? So much the better, I’m glad!'],
            ['Ce petit restaurant est bon marché et très bien tenu.', 'This small restaurant is inexpensive and very well run.'],
            ['Si tu préfères, on se voit demain : c’est mieux pour toi ?', 'If you prefer, we can meet tomorrow: is that better for you?'],
          ],
        },
      ),
      culture(
        b('“C’est bon !” = “I’m good / All set!”', '« C’est bon ! » pour dire « Ça suffit / C’est réglé »'),
        b(
          'At a table or counter, **C’est bon, merci !** often means “That’s enough, thank you” (when someone pours water or serves food), or “All set, I’ve got my keys!”. Meanwhile, **bon marché** is invariable—never add an **-s** or **-e** to *marché*!',
          'À table ou au comptoir, **C’est bon, merci !** signifie souvent « Ça suffit, merci » (quand on vous sert) ou « C’est prêt ! ». De son côté, **bon marché** est invariable : ne mettez jamais d’**-e** ni de **-s** à *marché* !',
        ),
      ),
      mc(
        P.best,
        ['c’est mieux', 'c’est meilleur', 'c’est bonne', 'c’est plus bien'],
        {
          fr: 'Tu peux prendre le métro plutôt que la voiture : ___ pour éviter les bouchons.',
          explain: b('Comparing two choices or actions uses c’est mieux (never c’est meilleur).', 'Pour comparer deux options ou actions, on dit c’est mieux (et non c’est meilleur).'),
        },
      ),
      mc(
        P.best,
        ['Tant mieux', 'Tant meilleur', 'Très bon', 'Plus bien'],
        {
          fr: 'Ton train est à l’heure aujourd’hui ? — Oui ! — ___ !',
          explain: b('“Good / all the better!” in reaction to good news is always Tant mieux !', 'Pour réagir à une bonne nouvelle, on dit toujours Tant mieux !'),
        },
      ),
      gap(
        P.complete,
        'Ce gâteau est ___ : il est ___ que celui d’hier, et tu as ___ décoré la table !',
        [['bon'], ['meilleur'], ['bien']],
        {
          choices: [
            ['bon', 'bien', 'bonne'],
            ['meilleur', 'mieux', 'bon'],
            ['bien', 'bon', 'meilleur'],
          ],
          explain: b('Gâteau (masc.) takes bon and meilleur; décoré (verb) takes bien.', 'Gâteau (masc.) prend bon et meilleur ; le verbe décoré prend bien.'),
        },
      ),
      pairs(
        P.match,
        [
          ['tant mieux', b('so much the better', 'c’est une très bonne chose')],
          ['bon marché', b('affordable / inexpensive', 'à petit prix')],
          ['c’est bon, merci !', b('that’s enough, thanks!', 'ça suffit, merci !')],
          ['ça me va bien', b('that works for me', 'cela me convient')],
          ['se sentir bien', b('to feel comfortable / well', 'être à l’aise')],
        ],
      ),
      dlg(
        b('Choosing a café', 'Choisir un café'),
        b('Camille and Lucas compare two cafés in the neighbourhood.', 'Camille et Lucas comparent deux cafés du quartier.'),
        [['Camille', 'f'], ['Lucas', 'm']],
        [
          [0, 'On va au café du Parc ou à la Boulangerie Bleue pour travailler ?', 'Shall we go to Café du Parc or Boulangerie Bleue to work?'],
          [1, {
            options: [
              'Au café du Parc, le Wi-Fi marche mieux et la salle est bien calme.',
              'Au café du Parc, le Wi-Fi marche meilleur et la salle est bon calme.',
              'Au café du Parc, le Wi-Fi marche plus bien et la salle est bonne calme.',
            ],
            explain: b('Marcher (verb) takes mieux; calme (adjective) takes bien.', 'Marcher (verbe) prend mieux ; calme (adjectif) prend bien.'),
          }],
          [0, 'C’est vrai, mais à la Boulangerie Bleue, les croissants sont meilleurs !', 'True, though at Boulangerie Bleue, the croissants are better!'],
          [1, {
            options: [
              'C’est vrai, ils sont très bons ! Alors prenons les croissants là-bas, puis allons au Parc : c’est mieux pour réviser.',
              'C’est vrai, ils sont très biens ! Alors prenons les croissants là-bas : c’est meilleur pour réviser.',
              'C’est vrai, ils sont beaucoup bien ! Tant meilleur pour réviser.',
            ],
            explain: b('Croissants (masc. pl. noun) take bons; “it’s better for studying” takes c’est mieux.', 'Croissants (masc. pl.) prend bons ; « c’est préférable pour réviser » se dit c’est mieux.'),
          }],
          [0, 'Parfait, ça me va très bien !', 'Perfect, that works really well for me!'],
        ],
      ),
      write(
        b('Compare two cafés or restaurants', 'Comparez deux cafés ou restaurants'),
        b('Write 2–4 sentences (20–45 words) comparing two cafés, bakeries, or restaurants you know. Include bon/bonne, bien, meilleur(e), and mieux.', 'Écrivez 2 à 4 phrases (20 à 45 mots) pour comparer deux cafés, boulangeries ou restaurants que vous connaissez, en utilisant bon/bonne, bien, meilleur(e) et mieux.'),
        20,
        45,
        [
          b('Use bon or bonne with a noun or food', 'Employer bon ou bonne avec un nom ou un plat'),
          b('Use bien with a verb or adjective', 'Employer bien avec un verbe ou un adjectif'),
          b('Contrast meilleur(e) and mieux accurately', 'Opposer correctement meilleur(e) et mieux'),
        ],
        'Le café du coin est très bien : on y travaille bien et le thé est bon. Mais la boulangerie en face a de meilleurs croissants, et leurs prix sont mieux adaptés. Pour le goûter, c’est vraiment meilleur !',
        { phrases: ['est bon', 'travaille bien', 'meilleurs', 'mieux'] },
      ),
    ],
    [
      b('Tant mieux! (Good!), bon marché (affordable), and C’est bon, merci (I’m good/enough) are daily staples.', 'Tant mieux !, bon marché et C’est bon, merci sont indispensables au quotidien.'),
      b('Use C’est meilleur for food/quality and C’est mieux for a better choice or plan.', 'Utilisez C’est meilleur pour la qualité/le goût et C’est mieux pour un choix préférable.'),
      b('Never add -e or -s to bien, mieux, or bon marché.', 'Ne mettez jamais de -e ni de -s à bien, mieux ou bon marché.'),
    ],
    [
      ['tant mieux', b('so much the better', 'c’est une bonne nouvelle')],
      ['bon marché', b('inexpensive (invariable)', 'pas cher (invariable)')],
      ['ça me va bien', b('that suits me fine', 'cela me convient')],
    ],
  ),
];

export default lessons;

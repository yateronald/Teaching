import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B1 on the 2026 TEF Listening exam, street interviews (micro-trottoirs) test how fast you can read real spoken opinions. In 20 seconds, three or four passers-by react to remote work, bike lanes, or a four-day week with hesitations, polite concessions ("c’est bien, mais…"), and colloquial markers ("bof", "franchement"). This course trains rapid classification into for, against, mixed, or indifferent on a single listen.',
    'Au niveau B1 du TEF Compréhension orale 2026, les micro-trottoirs vérifient votre capacité à classer des avis spontanés en pleine rue. En vingt secondes, trois ou quatre passants réagissent au télétravail, aux pistes cyclables ou à la semaine de quatre jours avec concessions (« c’est bien, mais… ») et tournures orales (« bof », « franchement »). Ce cours vous apprend à trier pour, contre, nuancé et indifférent en une seule écoute.',
  ),
  outcomes: [
    b('Classify rapid street speakers into favourable, opposed, mixed, or indifferent in seconds', 'Classer immédiatement les passants entre favorable, opposé, nuancé ou indifférent'),
    b('Spot "false yes" concession traps where a speaker praises first and rejects afterward', 'Déjouer les faux accords où le passant complimente d’abord puis rejette l’idée'),
    b('Track 3 to 4 quick speakers in one micro-trottoir clip without mixing up their stances', 'Suivre 3 ou 4 passants à la suite sans confondre leurs positions'),
    b('Decode spoken French tone, hesitations ("bof", "disons que"), and street irony', 'Décoder le ton oral, les hésitations (« bof », « disons que ») et l’ironie'),
  ],
};

const C = 'tef26-co-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-06-l1-opinion-stamps-for-against-mixed', 'tef26-co-06-l1-marqueurs-avis-favorable-oppose-nuance'],
    b('Spotting for, against & mixed stances fast', 'Repérer vite pour, contre et nuancé'),
    b('Identify instant French opinion markers in street interviews before moving past the first sentence.', 'Identifier immédiatement les marqueurs d’opinion orale dans les micro-trottoirs.'),
    [
      b('Recognise clear approval phrases: tout à fait pour, génial, ça change la vie', 'Reconnaître les marques d’adhésion : tout à fait pour, génial, ça change la vie'),
      b('Recognise strong rejection phrases: hors de question, absurde, pas question', 'Reconnaître les rejets nets : hors de question, absurde, pas question'),
      b('Separate balanced or conditional stances (ça dépend, sur le principe… mais) from pure praise', 'Distinguer les avis nuancés (ça dépend, sur le principe… mais) des avis tranchés'),
    ],
    12,
    [
      exam(
        b('How TEF B1 tests micro-trottoirs', 'Les micro-trottoirs au TEF B1'),
        b(
          'In TEF B1 Listening, street interviews last **15 to 25 seconds** and ask: *Quelle est l’opinion de cette personne ?* or *Combien de personnes sont favorables ?* Remember the **single-play tunnel rule** and **zero penalty**: listen for **stance verbs and connectors** (**pour**, **contre**, **à condition que**, **bof**) rather than every noun.',
          'Au TEF B1, les micro-trottoirs durent **15 à 25 secondes** et posent la question : *Quel est l’avis de cette personne ?* ou *Combien de passants sont pour ?* En **écoute unique** et **sans point négatif**, écoutez les **marqueurs de position** (**pour**, **contre**, **à condition que**, **bof**) plutôt que chaque nom.',
        ),
      ),
      card(
        b('Instant French street-opinion signals', 'Signaux rapides d’opinion dans la rue'),
        b(
          'Passers-by rarely say a textbook "Je suis d’accord". Listen for natural spoken triggers:',
          'Dans la rue, les gens disent rarement « Je suis d’accord ». Guettez ces tournures naturelles :',
        ),
        {
          ex: [
            ['Je suis carrément pour, c’est une bouffée d’air !', b('I’m totally for it, it’s a breath of fresh air!', 'Totalement favorable, très enthousiaste.')],
            ['Franchement, c’est n’importe quoi, je suis contre.', b('Honestly, it’s nonsense, I’m against it.', 'Opposition franche et directe.')],
            ['Sur le principe oui, mais en pratique ça coince.', b('In principle yes, yet in practice it falls short.', 'Avis mitigé ou nuancé.')],
          ],
        },
      ),
      flash(
        b('Core street-opinion vocabulary', 'Vocabulaire des avis spontanés'),
        [
          ['carrément pour', b('completely in favour', 'totalement favorable')],
          ['hors de question', b('out of the question / no way', 'refus absolu')],
          ['nuancé / mitigé', b('mixed / qualified opinion', 'avis partagé, ni tout pour ni tout contre')],
          ['sur le principe', b('in principle / in theory', 'en théorie, avant de voir les détails')],
          ['être convaincu(e)', b('to be convinced', 'croire que l’idée est bonne')],
          ['ça dépend de…', b('it depends on…', 'condition nécessaire avant d’approuver')],
        ],
      ),
      hear(
        'Ah moi, la semaine de quatre jours, je suis carrément pour ! Avec un vendredi libre, on profite enfin de sa famille et on revient au bureau beaucoup plus motivé le lundi matin.',
        b('What is this passer-by’s opinion of the four-day workweek?', 'Quel est l’avis de ce passant sur la semaine de quatre jours ?'),
        [
          b('Strongly in favour', 'Tout à fait favorable.'),
          b('Completely against', 'Totalement opposé.'),
          b('Mixed and hesitant', 'Très nuancé et hésitant.'),
          b('Indifferent with no view', 'Complètement indifférent.'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Je suis carrément pour" plus positive effects ("profite de sa famille", "plus motivé") confirms clear enthusiasm.', '« Je suis carrément pour » suivi d’arguments positifs indique une adhésion totale.'),
        },
      ),
      hear(
        'Fermer le centre-ville aux voitures ? Hors de question ! Les commerçants perdent déjà assez de clients comme ça. Sans parking proche, personne ne viendra acheter des objets lourds ici.',
        b('How does this speaker react to banning cars downtown?', 'Comment cet intervenant réagit-il à l’interdiction des voitures au centre-ville ?'),
        [
          b('Firmly against the idea', 'Fermement opposé à cette mesure.'),
          b('Enthusiastic about quieter streets', 'Enthousiaste pour le calme des rues.'),
          b('In favour on weekends only', 'Favorable uniquement le week-end.'),
          b('Unsure because he does not shop downtown', 'Sans avis car il ne va jamais en centre-ville.'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Hors de question !" and fears of losing shop customers show firm opposition.', '« Hors de question ! » et la crainte pour les commerçants traduisent un rejet net.'),
        },
      ),
      sort(
        b('Listen to each street quote and sort it: Favorable, Opposé, or Nuancé / Mitigé.', 'Écoutez chaque avis de passant et classez : Favorable, Opposé ou Nuancé.'),
        [b('Favorable', 'Favorable'), b('Opposé', 'Opposé'), b('Nuancé / Mitigé', 'Nuancé')],
        [
          ['C’est une mesure formidable pour le quartier.', 0],
          ['Je suis totalement opposé à ce projet.', 1],
          ['L’idée est bonne, à condition d’ajouter des bus.', 2],
          ['Ça améliore vraiment notre qualité de vie !', 0],
          ['Pas question de payer encore plus cher pour ça.', 1],
          ['D’un côté c’est pratique, mais ça coûte cher.', 2],
        ],
        {
          listen: true,
          explain: b('Unconditional praise = Favorable; "totalement opposé" / "pas question" = Opposé; "à condition de" / "d’un côté… mais" = Nuancé.', 'Éloge direct = Favorable ; rejet net = Opposé ; « à condition de » ou « d’un côté… mais » = Nuancé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['favorable', b('in favour / supportive', 'qui approuve l’idée')],
          ['opposé', b('against / opposed', 'qui rejette l’idée')],
          ['mitigé', b('mixed / lukewarm', 'qui voit du positif et du négatif')],
          ['indifférent', b('unconcerned / neutral', 'qui n’a pas d’intérêt pour le sujet')],
          ['une bouffée d’air', b('a breath of fresh air / relief', 'soulagement bienvenu')],
        ],
      ),
      gap(
        P.completeText,
        'Sur le ___ , cette règle est utile, mais je reste peu ___ par son application. Il est hors de ___ d’accepter sans garanties.',
        [['principe'], ['convaincu'], ['question']],
        {
          choices: [
            ['principe', 'quartier', 'bureau'],
            ['convaincu', 'libre', 'rapide'],
            ['question', 'réponse', 'bouffée'],
          ],
          explain: b('Sur le principe (in principle), peu convaincu (unconvinced), hors de question (out of the question).', '« Sur le principe », « peu convaincu », « hors de question ».'),
        },
      ),
      ord(
        P.order,
        'Je suis carrément pour cette nouvelle mesure.',
        {
          tr: b('I am completely in favour of this new measure.', 'Je suis carrément pour cette nouvelle mesure.'),
          extra: ['jamais'],
          explain: b('Subject (Je) + verb (suis) + intensifier (carrément) + stance (pour) + noun.', 'Sujet + verbe + adverbe d’intensité + préposition + groupe nominal.'),
        },
      ),
      dict(
        'Sur le principe oui, mais cela dépend vraiment du coût.',
        {
          voice: 'm2',
          hint: b('Watch "principe", "mais", and the circumflex accent on "coût".', 'Attention à « principe » et à l’accent circonflexe de « coût ».'),
        },
      ),
      say(
        'Franchement, je suis plutôt nuancé sur ce projet pour l’instant.',
        b('Honestly, I have mixed feelings about this project for now.', 'Franchement, je suis plutôt nuancé sur ce projet pour l’instant.'),
        { tip: b('Pause slightly after "Franchement," just like a native street interviewee.', 'Marquez une petite pause après « Franchement, » pour un débit naturel.') },
      ),
    ],
    [
      b('Listen for stance triggers ("carrément pour", "hors de question", "à condition que") before details.', 'Repérez d’abord les marqueurs d’opinion (« carrément pour », « hors de question », « à condition que »).'),
      b('Conditional approvals ("oui, à condition de…") count as mixed/conditional, not unconditional support.', 'Un accord sous condition (« oui, à condition de… ») correspond à une position nuancée, non absolue.'),
      b('Never judge an entire street clip on the opening compliment alone.', 'Ne jugez jamais tout un témoignage uniquement sur ses cinq premiers mots.'),
    ],
    [
      ['carrément pour', b('totally in favour', 'complètement favorable')],
      ['hors de question', b('out of the question', 'totalement refusé')],
      ['mitigé / nuancé', b('mixed / qualified', 'partagé entre avantages et réserves')],
      ['sur le principe', b('in principle / theoretically', 'en théorie')],
      ['peu convaincu', b('unconvinced / doubtful', 'sceptique face à une idée')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-06-l2-false-yes-concession-traps', 'tef26-co-06-l2-pieges-concession-faux-oui'],
    b('The "false yes" & concession trap', 'Les pièges de concession et faux accords'),
    b('Wait past sentence one when passers-by start with a polite compliment ("C’est bien, mais…") before opposing.', 'Attendre la suite quand un passant commence par un compliment (« C’est bien, mais… ») avant de critiquer.'),
    [
      b('Spot concession pivots: certes, sur le papier, j’avoue que… mais / toutefois / en réalité', 'Repérer les charnières de concession : certes, j’avoue que… mais / toutefois / en réalité'),
      b('Identify the speaker’s true bottom line located AFTER the word "mais"', 'Identifier la vraie position finale située APRÈS le mot « mais »'),
      b('Avoid MCQ distractors that quote the opening compliment out of context', 'Éviter les options pièges qui recopient le compliment du début hors contexte'),
    ],
    12,
    [
      trap(
        b('The "False Yes" trap after sentence one', 'Le piège du faux accord en début de phrase'),
        b(
          'In B1 micro-trottoirs, speakers frequently sound polite first: **« Sur le papier, c’est génial… MAIS dans la vraie vie, c’est impossible ! »** If you stop listening after *c’est génial*, you pick **Pour** when the speaker actually means **Contre** or **Nuancé**! In French, the real stance always lives **after** *mais, pourtant, par contre, sauf que*.',
          'Dans les micro-trottoirs B1, les passants commencent souvent par un constat positif : **« Sur le papier, c’est génial… MAIS en pratique, c’est ingérable ! »** En français, l’opinion décisive arrive toujours **après** *mais, pourtant, par contre, sauf que* !',
        ),
      ),
      card(
        b('How concessions shift a speaker’s real opinion', 'Comment la concession retourne l’opinion'),
        b(
          'Compare the opening concession with the real conclusion after the pivot:',
          'Comparez l’ouverture polie à la conclusion réelle après le mot pivot :',
        ),
        {
          table: {
            head: [b('Opening bait', 'Amorce polie'), b('Pivot word', 'Mot pivot'), b('True bottom line', 'Vraie conclusion')],
            rows: [
              ['C’est moderne, certes,', 'mais', b('it excludes seniors -> Against', 'ça exclut les aînés -> Contre')],
              ['Sur le papier j’approuve,', 'par contre', b('the cost is absurd -> Against/Sceptical', 'le coût est absurde -> Opposé/Sceptique')],
              ['J’aime gagner du temps,', 'toutefois', b('I miss colleagues -> Mixed', 'les collègues me manquent -> Nuancé')],
            ],
          },
        },
      ),
      flash(
        b('Concession & contrast pivot words', 'Charnières de concession et d’opposition'),
        [
          ['certes… mais', b('admittedly… yet', 'il est vrai que… cependant')],
          ['sur le papier', b('on paper / in theory', 'en théorie seulement')],
          ['par contre / en revanche', b('on the other hand', 'au contraire, pour équilibrer')],
          ['toutefois / pourtant', b('however / nevertheless', 'cependant, malgré cela')],
          ['sauf que', b('except that (spoken)', 'mais le problème est que')],
          ['à la longue', b('over time / in the long run', 'au bout d’un certain temps')],
        ],
      ),
      hear(
        'Les trottinettes électriques en libre-service ? Certes, c’est rapide pour traverser la ville le matin. Mais franchement, les gens roulent n’importe comment sur les trottoirs et les laissent partout. Moi, je suis pour leur interdiction totale.',
        b('What is this speaker’s final position on shared electric scooters?', 'Quelle est finalement la position de cet intervenant sur les trottinettes en libre-service ?'),
        [
          b('In favour of banning them completely', 'Favorable à leur interdiction totale.'),
          b('Delighted to use them every morning', 'Ravi de les utiliser chaque matin.'),
          b('Asking for more scooters on sidewalks', 'Souhaitant davantage de trottinettes sur les trottoirs.'),
          b('Indifferent because he takes the metro', 'Indifférent car il prend toujours le métro.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('"Certes, c’est rapide" is only a concession; after "Mais franchement", she calls for a total ban ("interdiction totale").', '« Certes, c’est rapide » n’est qu’une concession ; après « Mais », elle demande leur interdiction totale.'),
        },
      ),
      hear(
        'Le télétravail à temps plein, j’avoue qu’au début j’ai adoré éviter une heure de métro. Toutefois, à la longue, on se sent un peu isolé et les échanges avec l’équipe manquent. Deux jours à la maison me paraissent suffisants.',
        b('How does this worker feel about full-time remote work?', 'Que pense ce salarié du télétravail à temps plein ?'),
        [
          b('Mixed: appreciates no commute, yet prefers a hybrid two-day limit', 'Nuancé : apprécie l’absence de trajet, mais préfère deux jours par semaine maximum.'),
          b('Enthusiastic about working from home five days a week', 'Enthousiaste à l’idée de télétravailler cinq jours sur cinq.'),
          b('Opposed to any remote work at all', 'Totalement opposé au télétravail même un jour par semaine.'),
          b('Sad that his metro line takes longer now', 'Mécontent parce que son trajet de métro s’allonge.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('He enjoyed avoiding the commute ("j’ai adoré"), yet ("Toutefois") feels isolated full-time and prefers 2 days.', 'Il apprécie le gain de trajet mais trouve le temps plein isolant : il préfère deux jours à la maison.'),
        },
      ),
      hear(
        'Payer sans espèces partout ? C’est pratique quand on est pressé, bien sûr. Sauf que mes parents âgés n’utilisent ni téléphone ni carte sans contact. Supprimer le liquide serait vraiment injuste pour eux.',
        b('Why does the speaker oppose eliminating cash payments everywhere?', 'Pourquoi cette passante s’oppose-t-elle à la suppression des paiements en espèces ?'),
        [
          b('Because older people without smartphones or contactless cards would be excluded', 'Parce que cela pénaliserait les personnes âgées qui paient uniquement en liquide.'),
          b('Because cash payments are much faster at the checkout', 'Parce que payer en liquide est beaucoup plus rapide aux caisses.'),
          b('Because she refuses to carry a bank card herself', 'Parce qu’elle refuse personnellement d’avoir une carte bancaire.'),
          b('Because shops want higher contactless fees', 'Parce que les magasins préfèrent uniquement les pièces.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('After acknowledging convenience ("C’est pratique, bien sûr"), "Sauf que" introduces unfair exclusion of elderly parents.', 'Après la concession (« c’est pratique »), « Sauf que » explique l’exclusion injuste des aînés.'),
        },
      ),
      sort(
        b('Listen to each sentence and sort the final stance: Fully Supports, Nuanced / Conditional, or Clearly Opposes.', 'Écoutez chaque extrait et classez l’avis final : Soutient, Nuancé ou S’oppose.'),
        [b('Fully Supports', 'Soutient totalement'), b('Nuanced / Conditional', 'Nuancé / Conditionnel'), b('Clearly Opposes', 'S’oppose')],
        [
          ['C’est une réussite complète, j’approuve à cent pour cent.', 0],
          ['Sur le papier c’est bien, à condition de baisser les prix.', 1],
          ['Certes c’est rapide, mais c’est beaucoup trop dangereux.', 2],
          ['Ça facilite vraiment la vie de tout le quartier.', 0],
          ['J’aime le concept, toutefois il manque encore de contrôles.', 1],
          ['C’est pratique en théorie, sauf que personne ne l’applique.', 2],
        ],
        {
          listen: true,
          explain: b('Look after "mais", "toutefois", "à condition de", and "sauf que" to hear whether the speaker modifies or rejects the idea.', 'Écoutez toujours ce qui suit « mais », « toutefois », « à condition de » et « sauf que ».'),
        },
      ),
      gap(
        P.completeText,
        '___ , l’application est facile à utiliser ; ___ , elle pose problème ___ qu’il n’y a aucun service client humain.',
        [['Certes'], ['en revanche'], ['d’autant']],
        {
          choices: [
            ['Certes', 'Hors', 'Sans'],
            ['en revanche', 'auparavant', 'également'],
            ['d’autant', 'autant', 'depuis'],
          ],
          explain: b('Certes (admittedly), en revanche (on the other hand), d’autant qu’il n’y a… (especially since there is no…).', '« Certes… en revanche… d’autant qu’il n’y a aucun service humain ».'),
        },
      ),
      ord(
        P.order,
        'Sur le papier c’est bien, mais en pratique c’est compliqué.',
        {
          tr: b('On paper it’s good, yet in practice it’s complicated.', 'Sur le papier c’est bien, mais en pratique c’est compliqué.'),
          extra: ['donc'],
          explain: b('Concession (Sur le papier c’est bien,) + pivot (mais) + reality check (en pratique c’est compliqué.).', 'Concession théorique + pivot « mais » + réalité pratique.'),
        },
      ),
      conj(
        'croire',
        b('Present tense (expressing beliefs & scepticism)', 'Présent (exprimer son avis ou son doute)'),
        [
          ['je', 'crois'],
          ['tu', 'crois'],
          ['il / elle', 'croit'],
          ['nous', 'croyons'],
          ['vous', 'croyez'],
          ['ils / elles', 'croient'],
        ],
        {
          given: [0, 3],
          explain: b('Notice -i- in singular and ils croient vs -y- in nous croyons / vous croyez.', 'On écrit -i- au singulier et à ils croient, mais -y- pour nous croyons / vous croyez.'),
        },
      ),
      tip(
        b('Listen for the sigh or pause right before "mais"', 'Repérez l’hésitation juste avant « mais »'),
        b(
          'In authentic street audio, speakers often take a brief breath or say **euh…** or **après…** right before reversing themselves. When a voice rises gently on a positive phrase and drops into **mais franchement…**, the true message is coming next!',
          'À l’oral spontané, la voix monte sur le compliment de départ puis descend juste avant **mais franchement…** ou **après…**. C’est là que commence la vraie critique !',
        ),
      ),
    ],
    [
      b('Never choose an MCQ answer based only on the first clause before "mais", "toutefois", or "sauf que".', 'Ne choisissez jamais une réponse uniquement d’après la première phrase avant « mais » ou « sauf que ».'),
      b('"Certes" and "sur le papier" almost always announce an upcoming contradiction.', '« Certes » et « sur le papier » annoncent presque toujours une critique juste après.'),
      b('A speaker who likes part of an idea yet caps it ("deux jours suffisent") holds a nuanced/mixed stance.', 'Quelqu’un qui retient du positif tout en fixant une limite a une position nuancée.'),
    ],
    [
      ['certes', b('admittedly / true enough', 'il faut reconnaître que (annonce un « mais »)')],
      ['sur le papier', b('on paper / theoretically', 'en théorie')],
      ['en revanche', b('on the other hand', 'par contre, pour opposer un fait')],
      ['à la longue', b('over time / in the long run', 'après une longue durée')],
      ['sauf que', b('except that (colloquial)', 'mais le problème est que')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-06-l3-multi-speaker-street-roundups', 'tef26-co-06-l3-micro-trottoirs-a-quatre-passants'],
    b('Multi-speaker micro-trottoirs (3-4 voices)', 'Micro-trottoirs à trois ou quatre passants'),
    b('Track three or four passers-by in rapid succession without confusing who supports, opposes, or qualifies the topic.', 'Suivre trois ou quatre passants en rafale sans confondre qui approuve, qui refuse et qui nuance.'),
    [
      b('Score each speaker immediately in mental shorthand: + (for), - (against), ~ (mixed)', 'Noter mentalement chaque passant au vol : + (pour), - (contre), ~ (nuancé)'),
      b('Answer TEF counting questions ("Combien de passants approuvent… ?") without losing track', 'Répondre aux questions de comptage (« Combien de personnes sont favorables ? ») sans erreur'),
      b('Engage in a live street-reporter micro-trottoir exchange with balanced arguments', 'Participer à un échange micro-trottoir en donnant une position argumentée'),
    ],
    13,
    [
      card(
        b('The instant tally method for 4-speaker clips', 'La méthode du comptage rapide à 4 voix'),
        b(
          'When TEF plays four quick street voices back to back, don’t memorize full sentences! Tag each speaker with a single symbol in your head as they speak:',
          'Quand quatre passants se succèdent au TEF, ne retenez pas des phrases entières ! Attribuez un seul signe à chaque voix en direct :',
        ),
        {
          ex: [
            ['Passant 1 : « Génial pour les enfants ! » -> (+)', b('Speaker 1: Clear Plus (+)', 'Voix 1 : Pour (+)')],
            ['Passant 2 : « Ça crée trop de bouchons. » -> (-)', b('Speaker 2: Clear Minus (-)', 'Voix 2 : Contre (-)')],
            ['Passant 3 : « Bonne idée si les bus suivent. » -> (~)', b('Speaker 3: Conditional / Mixed (~)', 'Voix 3 : Nuancé (~)')],
          ],
        },
      ),
      flash(
        b('Multi-speaker interview & roundup phrases', 'Expressions des micro-trottoirs rapides'),
        [
          ['un passant / une passante', b('a passer-by on the street', 'personne interrogée dans la rue')],
          ['être favorable à', b('to be in favour of', 'approuver une idée')],
          ['être réticent(e) à', b('to be reluctant / hesitant about', 'avoir des doutes, hésiter à accepter')],
          ['faire l’unanimité', b('to have unanimous support', 'recevoir l’accord de tout le monde')],
          ['diviser l’opinion', b('to divide public opinion', 'partager les gens entre pour et contre')],
          ['rejoindre l’avis de', b('to share someone else’s view', 'penser comme une autre personne')],
        ],
      ),
      hear(
        'Rues piétonnes devant les écoles ? Voix un : « Super, nos enfants seront en sécurité ! » Voix deux : « Impossible pour moi, je dois déposer mon fils en voiture. » Voix trois : « D’accord, si ça dure seulement trente minutes ! »',
        b('How do the three passers-by split on closing school streets to cars in the morning?', 'Comment se répartissent les trois passants sur les rues piétonnes devant les écoles ?'),
        [
          b('One clearly in favour, one opposed, and one supportive only for a short 30-minute window', 'Un clairement favorable, un opposé et un favorable sous réserve de limiter à trente minutes.'),
          b('All three passers-by strongly support closing the streets all morning.', 'Les trois passants approuvent tous sans aucune réserve.'),
          b('Two passers-by completely oppose it and one agrees.', 'Deux passants s’y opposent totalement et un seul est d’accord.'),
          b('None of them have children at school.', 'Aucun d’eux n’a d’avis car ils n’ont pas d’enfants.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Voice 1 = yes (+), Voice 2 = complicates driving (-), Voice 3 = conditional 30-min limit (~).', 'Voix 1 = oui (+), Voix 2 = problème de voiture (-), Voix 3 = condition de 30 minutes (~).'),
        },
      ),
      hear(
        'Micro-trottoir sur l’ouverture des commerces le dimanche. Passant un : « Super pratique quand on travaille toute la semaine ! » Passante deux : « Pensez aux vendeurs qui ont besoin d’un vrai repos familial. » Passant trois : « Moi aussi, je préfère garder le dimanche calme en famille. »',
        b('What is the main argument shared by the second and third speakers?', 'Quel argument partagent les deuxième et troisième passants ?'),
        [
          b('Preserving Sunday as a family rest day for workers and families', 'Préserver le dimanche comme journée de repos en famille.'),
          b('Shopping on Sunday saves time during the workweek.', 'Faire les courses le dimanche aide les salariés en semaine.'),
          b('Stores should close earlier on Saturdays too.', 'Les magasins devraient aussi fermer plus tôt le samedi.'),
          b('Sunday shopping creates better salaries for shop staff.', 'Ouvrir le dimanche garantit de meilleurs salaires.'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Speaker 1 is in favour for convenience, while both Speaker 2 and Speaker 3 prioritize family rest on Sunday.', 'Les passants 2 et 3 défendent tous les deux le repos en famille le dimanche.'),
        },
      ),
      hear(
        'Hausse du stationnement en centre-ville ? Un : « Normal contre la pollution ! » Deux : « C’est une punition pour les travailleurs ! » Trois : « C’est déjà beaucoup trop cher ! » Quatre : « Si ça paie de nouveaux bus, oui ! »',
        b('How many of the four speakers clearly OPPOSE raising downtown parking fees?', 'Combien des quatre passants s’opposent clairement à la hausse du stationnement ?'),
        [
          b('Two speakers (speakers 2 and 3)', 'Deux passants (les voix 2 et 3).'),
          b('Only one speaker (speaker 2)', 'Un seul passant (la voix 2).'),
          b('Three speakers (speakers 2, 3, and 4)', 'Trois passants (les voix 2, 3 et 4).'),
          b('All four speakers without exception', 'Les quatre passants sans exception.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Speaker 1 approves (+), Speakers 2 and 3 clearly oppose (-, -), and Speaker 4 accepts conditionally (~).', 'Voix 1 approuve, voix 2 et 3 critiquent clairement, voix 4 pose une condition sur les bus.'),
        },
      ),
      dlg(
        b('Street micro-trottoir: free public transit on weekends', 'Micro-trottoir : transports gratuits le week-end'),
        b('A radio journalist stops two residents on Sainte-Catherine Street to ask about free metro and buses on weekends. Join the exchange with a balanced stance.', 'Une journaliste interroge deux passants sur la gratuité des transports le week-end. Donnez une réponse nuancée.'),
        [['Journaliste', 'f'], ['Passant', 'm2']],
        [
          [0, 'Bonjour ! La ville envisage de rendre le métro et le bus gratuits chaque week-end. Qu’en pensez-vous ?', 'Hello! The city is considering making the metro and buses free every weekend. What do you think?'],
          [1, 'Ah, pour les familles et les jeunes, ce serait une vraie aide pour le budget !', 'Oh, for families and young people, that would be a real help for the budget!'],
          [0, 'Et vous, vous êtes entièrement favorable à cette gratuité ?', 'And you, are you completely in favour of making it free?'],
          [1, {
            options: [
              'Sur le principe oui, mais il faudrait d’abord augmenter la fréquence des bus pour éviter la foule.',
              'Non, je prends le métro tous les samedis et je veux payer le double.',
              'Oui, les transports doivent être gratuits uniquement le mardi matin à trois heures.',
            ],
            explain: b('A balanced B1 answer praises the idea in principle while raising a realistic practical condition (bus frequency).', 'Une réponse B1 équilibrée salue le principe tout en posant une condition concrète sur la fréquence.'),
          }],
          [0, 'Un point très juste sur la capacité du réseau ! Merci pour votre avis.', 'A very fair point about network capacity! Thanks for your view.'],
        ],
      ),
      dict(
        'Ce projet divise vraiment les habitants du quartier.',
        {
          voice: 'm',
          hint: b('Watch "projet", plural "habitants", and "quartier" (-ier).', 'Attention à « projet », au pluriel « habitants » et à « quartier ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire l’unanimité', b('everyone agrees', 'tout le monde partage le même avis')],
          ['diviser l’opinion', b('people strongly disagree', 'les avis sont très partagés')],
          ['être réticent', b('to be hesitant / reluctant', 'avoir des doutes face à une mesure')],
          ['la qualité de vie', b('quality of life', 'confort et bien-être au quotidien')],
          ['le pouvoir d’achat', b('purchasing power / household budget', 'capacité financière des ménages')],
        ],
      ),
      gap(
        P.completeText,
        'Cette idée ne fait pas l’___ : les commerçants restent ___ , tandis que les parents la trouvent ___ pour la sécurité.',
        [['unanimité'], ['réticents'], ['utile']],
        {
          choices: [
            ['unanimité', 'opinion', 'école'],
            ['réticents', 'gratuits', 'lourds'],
            ['utile', 'fermée', 'chère'],
          ],
          explain: b('Faire l’unanimité (receive unanimous support), réticents (reluctant), utile (useful).', '« Ne fait pas l’unanimité », « restent réticents », « utile pour la sécurité ».'),
        },
      ),
      ord(
        P.order,
        'Deux passants sur quatre soutiennent cette proposition.',
        {
          tr: b('Two passers-by out of four support this proposal.', 'Deux passants sur quatre soutiennent cette proposition.'),
          extra: ['contre'],
          explain: b('Fraction (Deux passants sur quatre) + plural verb (soutiennent) + object.', 'Sujet chiffré + verbe au pluriel + complément.'),
        },
      ),
      say(
        'À mon avis, cette mesure est bonne si les transports suivent.',
        b('In my opinion, this measure is good if public transport keeps up.', 'À mon avis, cette mesure est bonne si les transports suivent.'),
        { tip: b('Link "À mon avis" smoothly before "cette mesure".', 'Enchaînez « À mon avis » avec naturel avant d’introduire votre condition.') },
      ),
    ],
    [
      b('Use quick mental tags (+, -, ~) for each speaker so 4-voice clips stay clear.', 'Utilisez des repères simples (+, -, ~) au vol pour classer quatre voix à la suite.'),
      b('Pay attention when two speakers agree on the same side with different words ("repos familial").', 'Repérez quand deux passants défendent la même idée avec des mots différents.'),
      b('Conditional stances ("si ça finance des bus", "à condition de") count separately from unconditional "pour".', 'Distinguez l’accord sous condition de l’approbation sans réserve.'),
    ],
    [
      ['faire l’unanimité', b('to achieve unanimous agreement', 'être approuvé par tout le monde')],
      ['être réticent(e)', b('to be reluctant / hesitant', 'hésiter avant d’accepter')],
      ['diviser l’opinion', b('to split public opinion', 'opposer partisans et adversaires')],
      ['un passant', b('a passer-by', 'personne interrogée dans la rue')],
      ['la fréquence (des bus)', b('bus frequency', 'nombre de passages par heure')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-06-l4-tone-hesitation-informal-french', 'tef26-co-06-l4-ton-hesitations-et-francais-parle'],
    b('Spoken French, hesitations & street tone', 'Français parlé, hésitations et ton dans la rue'),
    b('Decode colloquial fillers ("bof", "en fait"), vocal hesitation, indifference, and sarcasm in natural street clips.', 'Décoder les mots familiers (« bof », « en fait »), l’hésitation, l’indifférence et l’ironie dans la rue.'),
    [
      b('Recognise everyday spoken opinion markers: bof, franchement, pas emballé, ça m’est égal', 'Reconnaître les marques familières : bof, franchement, pas emballé, ça m’est égal'),
      b('Tell genuine enthusiasm apart from sarcastic praise ("Ah génial, encore une taxe !")', 'Distinguer enthousiasme sincère et ironie moqueuse (« Ah génial, encore une taxe ! »)'),
      b('Identify true indifference ("ça ne me concerne pas") vs hidden criticism', 'Distinguer l’indifférence réelle (« ça m’est égal ») d’une critique cachée'),
    ],
    13,
    [
      tip(
        b('Don’t take ironic praise literally!', 'Attention à l’ironie déguisée en compliment'),
        b(
          'In casual street interviews, a speaker can sound upbeat on one word (**« Ah super ! Encore une appli obligatoire pour acheter un ticket de métro ! »**) while actually feeling **annoyed or sarcastic**. Look at the **absurd or frustrating fact** following *super* or *génial*!',
          'Dans la rue, un passant peut lancer un mot joyeux (**« Ah génial, encore une appli obligatoire pour acheter un simple billet ! »**) tout en exprimant de l’**agacement**. Vérifiez toujours si la suite décrit quelque chose de positif ou de pénible !',
        ),
      ),
      flash(
        b('Everyday spoken opinion & tone expressions', 'Expressions orales de ton et de sentiment'),
        [
          ['bof / sans plus', b('meh / not really impressed', 'sans grand enthousiasme')],
          ['ne pas être emballé(e)', b('not to be excited / sold on it', 'ne pas être très motivé par l’idée')],
          ['ça m’est égal', b('I don’t mind either way / I don’t care', 'indifférent, peu importe')],
          ['c’est pas gagné', b('it won’t be easy / unlikely to work', 'difficile à réussir')],
          ['franchement', b('honestly / frankly', 'pour dire la vérité sans détour')],
          ['avoir du mal à y croire', b('to find it hard to believe', 'rester très sceptique')],
        ],
      ),
      hear(
        'Un réfrigérateur connecté qui commande le lait tout seul ? Bof, franchement, je ne suis pas du tout emballé. Je préfère encore ouvrir la porte et vérifier ce qu’il reste moi-même au lieu de payer le double pour un gadget.',
        b('How does this man feel about smart refrigerators?', 'Que pense cet homme des réfrigérateurs connectés ?'),
        [
          b('Unimpressed and sceptical about paying extra for a gadget', 'Peu convaincu et sceptique face au prix d’un gadget inutile.'),
          b('Excited to buy one right away', 'Très enthousiaste à l’idée d’en acheter un.'),
          b('Worried that regular fridges cannot hold milk', 'Inquiet de ne plus trouver de lait en magasin.'),
          b('Completely indifferent because he never cooks', 'Indifférent car il n’a pas de cuisine.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('"Bof", "pas du tout emballé", and calling it a pricey "gadget" express clear scepticism.', '« Bof », « pas du tout emballé » et le mot « gadget » montrent son scepticisme.'),
        },
      ),
      hear(
        'Ah vraiment, quelle idée brillante de supprimer les guichets humains à la gare ! Comme ça, quand la borne tombe en panne sous la pluie, on est sûrs de rater son train. Bravo le progrès !',
        b('What tone does this woman express toward removing staffed ticket counters?', 'Quel ton cette femme emploie-t-elle au sujet de la suppression des guichets humains ?'),
        [
          b('Sarcastic and critical of relying only on ticket machines', 'Ironique et critique envers les bornes automatiques sans personnel.'),
          b('Genuinely grateful to the railway company', 'Sincèrement reconnaissante envers la compagnie ferroviaire.'),
          b('Delighted to buy train tickets faster in the rain', 'Ravie de gagner du temps sous la pluie.'),
          b('Indifferent because she prefers taking the bus', 'Indifférente car elle voyage uniquement en bus.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('"Quelle idée brillante" and "Bravo le progrès" paired with missing a train when machines break in the rain is classic French sarcasm.', '« Quelle idée brillante » et « Bravo le progrès » associés au risque de rater son train révèlent une ironie critique.'),
        },
      ),
      hear(
        'Ah là, pour une fois, je dis chapeau ! Installer des fontaines d’eau potable gratuites dans tous les parcs, ça change vraiment la vie l’été, surtout pour les coureurs et les personnes âgées.',
        b('What is the speaker’s attitude toward free drinking fountains in parks?', 'Quelle est l’attitude de l’intervenante envers les fontaines d’eau dans les parcs ?'),
        [
          b('Warmly admiring and supportive ("je dis chapeau !")', 'Sincèrement admirative et très favorable (« je dis chapeau ! »).'),
          b('Mocking the city’s summer budget', 'Moqueuse envers le budget d’été de la ville.'),
          b('Worried about runners crowding the parks', 'Inquiète de voir trop de coureurs dans les parcs.'),
          b('Hesitant because fountains are rarely used', 'Hésitante car elle pense que personne ne les utilise.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Je dis chapeau !" (hats off!) and naming concrete beneficiaries (runners, seniors) confirm genuine praise.', '« Je dis chapeau ! » suivi des bénéfices concrets exprime un enthousiasme sincère.'),
        },
      ),
      hear(
        'Le changement de couleur des billets de bus ? Écoutez, moi je prends uniquement mon vélo toute l’année, été comme hiver. Alors bleu, vert ou jaune, très honnêtement, ça m’est complètement égal.',
        b('Why is this passer-by indifferent to the new bus ticket colour?', 'Pourquoi ce passant est-il indifférent à la nouvelle couleur des billets de bus ?'),
        [
          b('He cycles everywhere all year and does not care what colour bus tickets are.', 'Il circule uniquement à vélo toute l’année et le sujet ne le concerne pas.'),
          b('He strongly prefers blue tickets over green ones.', 'Il préfère nettement les billets bleus aux billets verts.'),
          b('He complains that yellow tickets cost more in winter.', 'Il se plaint que les billets jaunes coûtent plus cher en hiver.'),
          b('He supports changing the ticket colour every season.', 'Il milite pour changer la couleur chaque saison.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('"Ça m’est complètement égal" (I don’t care at all) because he rides his bike year-round.', '« Ça m’est complètement égal » montre son indifférence puisqu’il prend uniquement son vélo.'),
        },
      ),
      sort(
        b('Listen to each spoken reaction and sort it: Enthusiastic, Sceptical / Ironic, or Indifferent.', 'Écoutez chaque réaction orale et classez : Enthousiaste, Sceptique / Ironique ou Indifférent.'),
        [b('Enthusiastic', 'Enthousiaste'), b('Sceptical / Ironic', 'Sceptique / Ironique'), b('Indifferent', 'Indifférent')],
        [
          ['Franchement, je dis chapeau pour cette initiative !', 0],
          ['Bof, j’ai beaucoup de mal à y croire.', 1],
          ['Bleu ou gris, moi ça m’est bien égal.', 2],
          ['Ça change vraiment le quotidien du quartier !', 0],
          ['Super, encore un formulaire de dix pages à remplir…', 1],
          ['Ça ne me concerne pas du tout, je n’ai pas d’avis.', 2],
        ],
        {
          listen: true,
          explain: b('"Chapeau" / "change le quotidien" = praise; "bof" / sarcastic "super, encore un formulaire" = sceptical/ironic; "égal" / "concerne pas" = indifferent.', '« Chapeau » = enthousiaste ; « bof » ou « super, encore… » = sceptique/ironique ; « égal » = indifférent.'),
        },
      ),
      dict(
        'Franchement, je ne suis pas convaincu par ce gadget.',
        {
          voice: 'f2',
          hint: b('Watch "Franchement" (-che-), "convaincu", and "gadget" (d before g).', 'Attention à « Franchement », « convaincu » et « gadget ».'),
        },
      ),
      gap(
        P.completeText,
        'Ce projet ? ___ , je ne suis pas très ___ . Quant aux horaires du week-end, cela m’est complètement ___ .',
        [['Bof'], ['emballé'], ['égal']],
        {
          choices: [
            ['Bof', 'Chapeau', 'Certes'],
            ['emballé', 'utile', 'gratuit'],
            ['égal', 'sceptique', 'rapide'],
          ],
          explain: b('Bof (meh), pas très emballé (not very excited), m’est complètement égal (completely indifferent).', '« Bof », « pas très emballé », « complètement égal ».'),
        },
      ),
      ord(
        P.order,
        'J’ai du mal à croire à cette promesse.',
        {
          tr: b('I find it hard to believe this promise.', 'J’ai du mal à croire à cette promesse.'),
          extra: ['sans'],
          explain: b('Subject+verb (J’ai) + idiom (du mal à croire à) + object (cette promesse.).', 'Locution « avoir du mal à » + infinitif + préposition « à » + nom.'),
        },
      ),
      conj(
        'soutenir',
        b('Present tense (supporting a proposal or view)', 'Présent (soutenir un projet ou un avis)'),
        [
          ['je', 'soutiens'],
          ['tu', 'soutiens'],
          ['il / elle', 'soutient'],
          ['nous', 'soutenons'],
          ['vous', 'soutenez'],
          ['ils / elles', 'soutiennent'],
        ],
        {
          given: [0, 4],
          explain: b('Watch the single -n- in "nous soutenons" / "vous soutenez" vs double -nn- in "ils soutiennent"!', 'Attention : un seul n à « nous soutenons / vous soutenez », mais deux n à « ils / elles soutiennent ».'),
        },
      ),
    ],
    [
      b('Wait for the real-life consequence after words like "super" or "bravo" to catch sarcasm.', 'Vérifiez si l’exemple qui suit « super » ou « bravo » est positif ou absurde pour repérer l’ironie.'),
      b('"Bof", "pas emballé", and "c’est pas gagné" signal casual street scepticism.', '« Bof », « pas emballé » et « c’est pas gagné » expriment le doute à l’oral.'),
      b('"Ça m’est égal" and "ça ne me concerne pas" express genuine indifference.', '« Ça m’est égal » et « ça ne me concerne pas » marquent l’indifférence.'),
    ],
    [
      ['bof', b('meh / lukewarm reaction', 'réaction sans enthousiasme')],
      ['ne pas être emballé', b('not excited / unconvinced', 'être peu séduit par une idée')],
      ['chapeau !', b('hats off! / well done!', 'félicitations sincères')],
      ['ça m’est égal', b('I couldn’t care less / either is fine', 'cela n’a aucune importance pour moi')],
      ['avoir du mal à y croire', b('to find it hard to believe', 'rester sceptique')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-06-l5-devoir-note-tef', 'tef26-co-06-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Micro-Trottoirs', 'Devoir noté type TEF : micro-trottoirs B1'),
    b('Pass a timed TEF B1 listening assessment across multi-speaker street polls, hidden concessions, irony, and a 4-speaker Montréal capstone.', 'Réussir un devoir noté chronométré type TEF sur micro-trottoirs, concessions cachées, ironie et sondage final à quatre voix.'),
    [
      b('Solve 7 single-play B1 micro-trottoir recordings under 35-40 second countdowns', 'Réussir 7 extraits B1 de micro-trottoirs en une écoute sous 35 à 40 secondes'),
      b('Separate sarcastic remarks and concessive traps from true support', 'Distinguer remarques ironiques et concessions pièges d’un réel accord'),
      b('Compute the exact 4-speaker opinion split in the final Montréal four-day workweek capstone', 'Compter exactement la répartition des quatre voix dans l’extrait final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Street Opinions (B1)', 'Devoir noté type TEF : micro-trottoirs (B1)'),
        b(
          '**2026 TEF CO B1 Rules**: Single play only, live timer (35-40 s), and **zero penalty for guessing**. Tag each speaker instantly (**+ / - / ~ / indifferent**), never fall for an opening **Certes / Sur le papier**, and verify the final tone!',
          '**Règles du TEF CO B1 2026** : écoute unique, chrono actif (35-40 s) et **aucun point négatif**. Notez chaque voix au vol (**+ / - / ~ / neutre**), méfiez-vous des ouvertures en **Certes / Sur le papier**, et vérifiez le ton final !',
        ),
      ),
      hear(
        'Interdire le plastique au marché ? Voix un : « C’est urgent pour la planète ! » Voix deux : « Sans sac, mon poisson coule dans mon panier ! » Voix trois : « Oui pour les fruits, mais non pour les produits humides. »',
        b('How does Voice 3 differ from Voices 1 and 2?', 'En quoi la troisième voix se distingue-t-elle des deux premières ?'),
        [
          b('Voice 3 favours banning plastic for fruit only, not wet fresh items.', 'La voix 3 propose d’interdire le plastique pour les fruits, mais pas pour les produits humides.'),
          b('Voice 3 demands banning every plastic bag without exception.', 'La voix 3 veut interdire tous les sacs sans exception.'),
          b('Voice 3 agrees completely with Voice 2 that banning bags is impossible everywhere.', 'La voix 3 rejette l’interdiction partout comme la voix 2.'),
          b('Voice 3 refuses to shop at open-air markets.', 'La voix 3 refuse désormais d’aller au marché.'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Voice 1 supports a full ban (+), Voice 2 worries about fish leaking (-), and Voice 3 takes a split middle path (~) for dry fruit vs wet items.', 'La voix 1 est pour, la 2 craint les fuites pour le poisson, la 3 nuance entre fruits et produits humides.'),
        },
      ),
      hear(
        'Limiter toutes les rues de la ville à trente kilomètres à l’heure ? Sur le principe, je comprends très bien que ce soit plus sûr pour les vélos. Sauf que sur les grands boulevards déserts le soir, rouler à trente, franchement, ça rend fou et personne ne respecte.',
        b('What is this driver’s opinion of the citywide 30 km/h speed limit?', 'Quel est l’avis de ce conducteur sur la limitation généralisée à 30 km/h ?'),
        [
          b('Nuanced/critical: understands safety in theory, yet thinks 30 km/h on empty boulevards is unrealistic', 'Critique / nuancé : comprend la sécurité en théorie, mais juge la limite absurde sur les grands boulevards'),
          b('Totally supportive on every avenue day and night', 'Totalement favorable sur toutes les avenues jour et nuit.'),
          b('Indifferent because he walks everywhere at night', 'Indifférent car il marche à pied le soir.'),
          b('Demanding an even lower speed limit of 20 km/h', 'Réclamant une limite encore plus basse à 20 km/h.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('After the concession ("Sur le principe, je comprends"), "Sauf que" expresses frustration at 30 km/h on wide empty boulevards.', 'Après « Sur le principe », « Sauf que » critique l’application uniforme sur les grands boulevards.'),
        },
      ),
      hear(
        'L’uniforme à l’école ? Un : « Super, ça évite les moqueries ! » Deux : « Les jeunes doivent exprimer leur style. » Trois : « Bof, ça coûte trop cher aux parents. » Quatre : « Tout à fait pour, ça renforce l’égalité ! »',
        b('Which speakers clearly SUPPORT mandatory school uniforms?', 'Quels passants sont clairement FAVORABLES à l’uniforme obligatoire à l’école ?'),
        [
          b('Speakers 1 and 4', 'Les passants 1 et 4.'),
          b('Speakers 1 and 2', 'Les passants 1 et 2.'),
          b('Speakers 2 and 3', 'Les passants 2 et 3.'),
          b('Speakers 3 and 4', 'Les passants 3 et 4.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Speakers 1 (stops teasing) and 4 (strengthens equality) support uniforms; 2 (personal style) and 3 (cost) oppose.', 'Les voix 1 et 4 approuvent (moins de moqueries, égalité) ; les voix 2 et 3 critiquent.'),
        },
      ),
      hear(
        'Passante un : « Piétonniser cette rue l’été, c’est génial pour les terrasses ! » Passant deux : « C’est vrai, par contre mes livraisons du matin prennent maintenant trois fois plus de temps. »',
        b('Where do these two speakers disagree?', 'Sur quel point ces deux passants divergent-ils ?'),
        [
          b('She enjoys the lively pedestrian terraces, while he suffers from much slower morning deliveries.', 'Elle apprécie l’espace pour les terrasses, tandis qu’il souffre de livraisons beaucoup plus lentes.'),
          b('He wants more summer terraces while she misses car traffic.', 'Il réclame plus de terrasses alors qu’elle regrette la circulation.'),
          b('Both want cars back on the street immediately.', 'Tous deux veulent rouvrir la rue aux voitures tout de suite.'),
          b('She runs deliveries and he owns a café terrace.', 'Elle fait des livraisons et il tient une terrasse de café.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Speaker 1 praises summer terraces; Speaker 2 concedes foot traffic ("c’est vrai") yet highlights morning delivery delays.', 'La passante 1 salue les terrasses d’été ; le passant 2 souligne les retards de livraison le matin.'),
        },
      ),
      hear(
        'Payer quinze dollars de plus à l’aéroport pour passer la sécurité cinq minutes plus vite ? Magnifique ! Bientôt on paiera aussi un supplément pour respirer dans la salle d’embarquement. Non merci, j’arrive juste dix minutes plus tôt.',
        b('What does this traveller think of paying extra for express airport security?', 'Que pense ce voyageur du supplément payant pour la file rapide à l’aéroport ?'),
        [
          b('He mocks the fee sarcastically and prefers arriving 10 minutes earlier instead.', 'Il s’en moque avec ironie et préfère arriver dix minutes plus tôt gratuitement.'),
          b('He happily pays $15 on every trip to save five minutes.', 'Il paie volontiers quinze dollars à chaque voyage pour gagner cinq minutes.'),
          b('He thinks $15 is too cheap for express security.', 'Il trouve ce tarif de quinze dollars encore trop bas.'),
          b('He supports charging extra inside the boarding lounge.', 'Il souhaite qu’on facture aussi l’attente en salle d’embarquement.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Magnifique !" + absurd comparison ("payer pour respirer") + "Non merci" signals clear sarcastic refusal.', '« Magnifique ! » suivi de l’exagération ironique et de « Non merci » marque un rejet moqueur.'),
        },
      ),
      gap(
        P.completeText,
        'Certes, l’uniforme renforce l’___ ; ___ , certains parents craignent un coût trop élevé. Sur ce point, les passants restent très ___ .',
        [['égalité'], ['en revanche'], ['partagés']],
        {
          choices: [
            ['égalité', 'ironie', 'vitesse'],
            ['en revanche', 'auparavant', 'carrément'],
            ['partagés', 'gratuits', 'muets'],
          ],
          explain: b('Renforce l’égalité (strengthens equality), en revanche (on the other hand), restent très partagés (remain divided).', '« Renforce l’égalité », « en revanche », « très partagés ».'),
        },
      ),
      ord(
        P.order,
        'Deux personnes soutiennent ce projet, mais la troisième hésite.',
        {
          tr: b('Two people support this project, yet the third hesitates.', 'Deux personnes soutiennent ce projet, mais la troisième hésite.'),
          extra: ['aucune'],
          explain: b('Clause 1 (Deux personnes soutiennent ce projet,) + contrast (mais) + Clause 2 (la troisième hésite.).', 'Première proposition + « mais » + opposition avec la troisième personne.'),
        },
      ),
      conj(
        'craindre',
        b('Present tense (expressing worries or objections in street opinions)', 'Présent (exprimer une crainte dans un débat)'),
        [
          ['je', 'crains'],
          ['tu', 'crains'],
          ['il / elle', 'craint'],
          ['nous', 'craignons'],
          ['vous', 'craignez'],
          ['ils / elles', 'craignent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular drops the d (je crains, il craint); plural changes -nd- to -gn- (nous craignons, ils craignent).', 'Au singulier on garde crain- ; au pluriel le radical devient craign- (nous craignons, ils craignent).'),
        },
      ),
      dict(
        'Ces deux avis semblent vraiment irréconciliables aujourd’hui.',
        {
          voice: 'm',
          hint: b('Watch "semblent" (-ent) and double r in "irréconciliables".', 'Attention à « semblent » (-ent) et aux deux r de « irréconciliables ».'),
        },
      ),
      hear(
        'Semaine de quatre jours à Montréal. Un : « Je signe tout de suite ! » Deux : « Irréaliste dans la restauration, il manque du personnel. » Trois : « Oui pour les bureaux, pas pour les hôpitaux. » Quatre : « Génial, on serait plus efficaces ! »',
        b('Capstone check: In this 4-speaker Montréal street poll, what is the exact breakdown of opinions?', 'Synthèse : dans ce micro-trottoir montréalais à quatre voix, quelle est la répartition exacte des avis ?'),
        [
          b('Two strongly in favour (1 and 4), one clearly opposed (2), and one conditional/sector-based (3)', 'Deux très favorables (1 et 4), une opposée (2) et un nuancé selon le secteur (3).'),
          b('Three completely against and one in favour', 'Trois totalement opposés et un seul favorable.'),
          b('All four supportive without mentioning hospitals or restaurants', 'Tous les quatre favorables sans mentionner hôpitaux ni restaurants.'),
          b('Two opposed (2 and 3) and two indifferent', 'Deux opposés (2 et 3) et deux indifférents.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Tag each voice: 1 = "Je signe tout de suite" (+), 2 = "Irréaliste" (-), 3 = yes for offices, no for hospitals (~), 4 = "Super mesure" (+).', 'Comptage final : voix 1 (+), voix 2 (-), voix 3 (~ selon le secteur), voix 4 (+).'),
        },
      ),
    ],
    [
      b('In 4-speaker roundups, keep a silent score (+ / - / ~) as each voice enters.', 'Dans un micro-trottoir à 4 voix, notez silencieusement (+ / - / ~) à chaque passage.'),
      b('Watch sector-specific nuances ("oui pour les bureaux, non pour les hôpitaux") = conditional/mixed.', 'Une distinction selon le métier ou le lieu classe la voix en « nuancé », pas en « pour » absolu.'),
      b('Sarcastic praise ("Magnifique !") followed by an exaggerated drawback always means opposition.', 'Un compliment sarcastique (« Magnifique ! ») suivi d’une critique absurde exprime un refus.'),
      b('Read past "Sur le principe…" until the speaker finishes their "Sauf que…" or "En revanche…".', 'Attendez la fin de « Sauf que… » ou « En revanche… » avant de conclure.'),
    ],
    [
      ['irréconciliables', b('irreconcilable / completely opposed', 'impossibles à mettre d’accord')],
      ['la restauration', b('restaurant & food-service industry', 'secteur des restaurants et cafés')],
      ['l’équilibre (vie pro / perso)', b('work-life balance', 'juste milieu entre travail et famille')],
      ['cohérent', b('consistent / logical', 'logique avec un objectif')],
      ['l’égalité (f.)', b('equality / fairness', 'traitement juste pour tous')],
    ],
  ),
];

export default lessons;

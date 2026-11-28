import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Stop translating “that makes me happy” with *faire*! Master rendre + adjective for emotional and physical causes, and contrast it with devenir (becoming) and rester (staying), including gender agreement and être auxiliaries.',
    'Ne traduisez plus « that makes me happy » avec *faire* ! Maîtrisez rendre + adjectif pour exprimer ce qui provoque un état, et distinguez-le de devenir et rester avec les bons accords et auxiliaires.',
  ),
  outcomes: [
    b('Use rendre + object + adjective naturally (Ça me rend heureux / triste)', 'Employer rendre + complément + adjectif naturellement (Ça me rend heureux / triste)'),
    b('Separate rendre + adjective from faire + infinitive (faire rire)', 'Distinguer rendre + adjectif de faire + infinitif (faire rire)'),
    b('Conjugate devenir and rester with être in the passé composé', 'Conjuguer devenir et rester avec l’auxiliaire être au passé composé'),
    b('Agree adjectives accurately with either object (rendre) or subject (devenir / rester)', 'Accorder les adjectifs avec l’objet (rendre) ou le sujet (devenir / rester)'),
  ],
};

const C = 'gr2-rendre-devenir-rester';
const PRESENT = b('présent', 'présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['rendre-plus-adjective', 'rendre-suivi-dun-adjectif'],
    b('Rendre + adjective: “that makes me…”', 'Rendre + adjectif : provoquer un état'),
    b('Replace literal *faire with rendre whenever a situation makes someone feel or become an adjective.', 'Remplacer *faire par rendre dès qu’une situation met quelqu’un ou quelque chose dans un état.'),
    [
      b('Build rendre + noun/pronoun + adjective accurately', 'Construire rendre + nom/pronom + adjectif'),
      b('Agree the adjective with the person or thing affected', 'Accorder l’adjectif avec la personne ou la chose affectée'),
      b('Contrast rendre + adjective with faire + infinitive', 'Distinguer rendre + adjectif de faire + infinitif'),
    ],
    13,
    [
      card(
        b('Causing a state: rendre + adjective', 'Provoquer un état : rendre + adjectif'),
        b(
          'In English, *make* works before adjectives (*makes me happy*) AND verbs (*makes me laugh*). French separates them:\n\n• **rendre + personne/chose + adjectif**: *Cette nouvelle me **rend** heureux.* (NEVER *me fait heureux*!)\n• **faire + infinitif**: *Cette blague me **fait** rire.*\n\nWatch agreement: the adjective after **rendre** matches the **object** (*Elle **la** rend folle*, *Ça **les** rend nerveux*).',
          'En anglais, *make* fonctionne avec un adjectif (*makes me happy*) ET un verbe (*makes me laugh*). Le français les sépare :\n\n• **rendre + personne/chose + adjectif** : *Cette nouvelle me **rend** heureux.* (JAMAIS *me fait heureux* !)\n• **faire + infinitif** : *Cette blague me **fait** rire.*\n\nAttention à l’accord : l’adjectif s’accorde avec le **complément d’objet** (*Elle **la** rend folle*, *Ça **les** rend nerveux*).',
        ),
        {
          table: {
            head: [b('Pattern', 'Construction'), b('Followed by', 'Suivi de'), b('Example', 'Exemple')],
            rows: [
              ['rendre + objet', b('Adjective', 'Adjectif'), 'Le soleil me **rend** joyeux.'],
              ['rendre + fém./pluriel', b('Agreed adjective', 'Adjectif accordé'), 'Ce film **les rend tristes**.'],
              ['faire + infinitif', b('Verb', 'Verbe à l’infinitif'), 'Tu me **fais sourire**.'],
            ],
          },
          ex: [
            ['Trop de café me rend nerveux le soir.', 'Too much coffee makes me nervous in the evening.'],
            ['Ce parfum rend la pièce plus agréable.', 'This scent makes the room more pleasant.'],
            ['Cette chanson rend ma mère nostalgique.', 'This song makes my mother nostalgic.'],
          ],
        },
      ),
      trap(
        b('Don’t forget object agreement!', 'Pensez à l’accord avec l’objet !'),
        b(
          'In **Ce bruit rend Claire furieuse**, **furieuse** agrees with **Claire** (feminine), NOT with *ce bruit*. Same with object pronouns: if **la** or **me** refers to a woman, write **Ça la rend contente** / **Ça me rend fatiguée**.',
          'Dans **Ce bruit rend Claire furieuse**, **furieuse** s’accorde avec **Claire** (féminin), et non avec *ce bruit*. Même règle avec les pronoms : **Ça la rend contente**, **Ça nous rend fiers**.',
        ),
      ),
      conj(
        'rendre',
        PRESENT,
        [['je', 'rends'], ['tu', 'rends'], ['il / elle', 'rend'], ['nous', 'rendons'], ['vous', 'rendez'], ['ils / elles', 'rendent']],
        { given: [0, 3], explain: b('Regular -re verb: je rends, il rend, ils rendent.', 'Verbe régulier en -re : je rends, il rend, ils rendent.') },
      ),
      flash(
        b('Rendre & faire contrasts', 'Rendre et faire'),
        [
          ['rendre heureux', b('to make happy (adj.)', 'rendre + adjectif')],
          ['rendre triste', b('to make sad (adj.)', 'provoquer de la tristesse')],
          ['rendre nerveux', b('to make nervous (adj.)', 'provoquer de la nervosité')],
          ['rendre malade', b('to make sick (adj.)', 'provoquer une maladie')],
          ['faire rire', b('to make laugh (infinitive)', 'faire + infinitif')],
        ],
      ),
      mc(
        P.form,
        ['rendent', 'font', 'deviennent', 'restent'],
        {
          fr: 'Les longues réunions ___ souvent les collègues fatigués.',
          explain: b('Before an adjective (fatigués) caused by something, use rendre: rendent.', 'Devant un adjectif provoqué par une cause (fatigués), on emploie rendre : rendent.'),
        },
      ),
      mc(
        P.form,
        ['contente', 'content', 'contents', 'contentes'],
        {
          fr: 'Cette bonne nouvelle a rendu ma sœur très ___.',
          explain: b('The adjective agrees with ma sœur (feminine singular): contente.', 'L’adjectif s’accorde avec ma sœur (féminin singulier) : contente.'),
        },
      ),
      gap(
        P.complete,
        'Ce film me ___ (rendre) triste, mais tes blagues me ___ (faire) toujours sourire.',
        [['rend'], ['font']],
        {
          choices: [
            ['rend', 'fait', 'rends'],
            ['font', 'rendent', 'fait'],
          ],
          explain: b('Adjective triste takes rendre (rend); infinitive sourire takes faire (font).', 'L’adjectif triste demande rendre (rend) ; l’infinitif sourire demande faire (font).'),
        },
      ),
      ord(
        P.order,
        'Le soleil du matin me rend toujours joyeux.',
        {
          tr: 'The morning sun always makes me cheerful.',
          extra: ['fait', 'devenir'],
          explain: b('Use rendre before the adjective joyeux.', 'Employez rendre devant l’adjectif joyeux.'),
        },
      ),
    ],
    [
      b('Use rendre + object + adjective for “make someone/something + adjective”.', 'Utilisez rendre + objet + adjectif pour dire qu’une chose met quelqu’un dans un état.'),
      b('Keep faire for infinitives: faire rire, faire pleurer, faire sourire.', 'Gardez faire devant un infinitif : faire rire, faire pleurer, faire sourire.'),
      b('The adjective after rendre agrees with the object, not the subject.', 'L’adjectif après rendre s’accorde avec l’objet, jamais avec le sujet.'),
    ],
    [
      ['rendre (+ adj.)', b('to make / render (+ adj.)', 'provoquer un état (+ adj.)')],
      ['faire rire', b('to make laugh (+ inf.)', 'provoquer le rire (+ inf.)')],
      ['nerveux / nerveuse', b('nervous / jittery', 'agité, tendu')],
    ],
  ),

  lesson(
    C,
    2,
    ['devenir-and-rester', 'devenir-et-rester'],
    b('Devenir (become) & rester (stay)', 'Devenir et rester suivis d’un adjectif'),
    b('Express change with devenir and stability with rester—including subject agreement and être in the past.', 'Exprimer le changement avec devenir et la continuité avec rester, avec les accords et l’auxiliaire être.'),
    [
      b('Conjugate devenir in the present and passé composé with être', 'Conjuguer devenir au présent et au passé composé avec être'),
      b('Use rester + adjective with subject agreement and auxiliary être', 'Employer rester + adjectif avec l’accord du sujet et l’auxiliaire être'),
      b('Drop the article before professions after devenir', 'Supprimer l’article devant une profession après devenir'),
    ],
    13,
    [
      card(
        b('Change (devenir) vs continuity (rester)', 'Changement (devenir) contre stabilité (rester)'),
        b(
          'Unlike **rendre** (where X affects Y), **devenir** (“to become”) and **rester** (“to stay / remain”) describe the **subject itself**, so their adjectives agree with the **subject**.\n\nCrucial past rule: in the passé composé, BOTH **devenir** and **rester** take **être**—never *avoir*!\n• *Elle **est devenue** célèbre.*\n• *Ils **sont restés** calmes.*',
          'Contrairement à **rendre** (où X agit sur Y), **devenir** et **rester** décrivent le **sujet lui-même** : l’adjectif s’accorde donc avec le **sujet**.\n\nRègle essentielle au passé composé : **devenir** et **rester** se conjuguent tous les deux avec **être**, jamais *avoir* !\n• *Elle **est devenue** célèbre.*\n• *Ils **sont restés** calmes.*',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Meaning', 'Sens'), b('Passé composé', 'Passé composé')],
            rows: [
              ['devenir', b('to become (change)', 'changer d’état'), 'il **est devenu** / elle **est devenue**'],
              ['rester', b('to stay (no change)', 'garder le même état'), 'il **est resté** / elles **sont restées**'],
            ],
          },
          ex: [
            ['En octobre, les jours deviennent plus courts.', 'In October, the days become shorter.'],
            ['Après la nouvelle, nous sommes restés silencieux.', 'After the news, we remained silent.'],
            ['Mon amie est devenue architecte l’an dernier.', 'My friend became an architect last year.'],
          ],
        },
      ),
      tip(
        b('Zero article before professions with devenir!', 'Pas d’article devant un métier avec devenir !'),
        b(
          'Just like with **être**, drop **un / une** before a profession, nationality, or status after **devenir** and **rester**: say **Il est devenu professeur**, never *Il est devenu un professeur* (unless you add an adjective: *un bon professeur*).',
          'Comme avec **être**, supprimez **un / une** devant un métier ou un statut après **devenir** et **rester** : dites **Il est devenu professeur**, jamais *Il est devenu un professeur* (sauf avec un adjectif : *un bon professeur*).',
        ),
      ),
      conj(
        'devenir',
        PRESENT,
        [['je', 'deviens'], ['tu', 'deviens'], ['il / elle', 'devient'], ['nous', 'devenons'], ['vous', 'devenez'], ['ils / elles', 'deviennent']],
        { given: [0, 4], explain: b('Conjugates just like venir: je deviens, ils deviennent.', 'Se conjugue comme venir : je deviens, ils deviennent.') },
      ),
      mc(
        P.form,
        ['est devenue', 'a devenu', 'a rendue', 'est rendue'],
        {
          fr: 'Après son séjour au Canada, Léa ___ beaucoup plus patiente.',
          explain: b('devenir uses être and agrees with Léa (feminine singular): est devenue.', 'devenir prend l’auxiliaire être et s’accorde avec Léa : est devenue.'),
        },
      ),
      mc(
        P.form,
        ['sont restés', 'ont resté', 'ont rendus', 'sont devenus calme'],
        {
          fr: 'Malgré le retard du train, les voyageurs ___ très calmes.',
          explain: b('rester uses être and agrees with les voyageurs (masc. plural): sont restés.', 'rester prend être et s’accorde avec les voyageurs : sont restés.'),
        },
      ),
      sort(
        b('Sort by meaning: rendre, devenir, or rester.', 'Classez selon le sens : rendre, devenir ou rester.'),
        [b('rendre (cause)', 'rendre (cause)'), b('devenir (change)', 'devenir (changement)'), b('rester (unchanged)', 'rester (stabilité)')],
        [
          ['Ce bruit me rend fou.', 0],
          ['Le ciel devient gris.', 1],
          ['La porte reste fermée.', 2],
          ['Ce message l’a rendue heureuse.', 0],
          ['Il est devenu médecin.', 1],
          ['Restez calmes !', 2],
        ],
      ),
      gap(
        P.complete,
        'Quand il pleut toute la semaine, je ___ (devenir) impatient, mais ma collègue ___ (rester) calme.',
        [['deviens'], ['reste']],
        {
          choices: [
            ['deviens', 'rends', 'reste'],
            ['reste', 'devient', 'rend'],
          ],
          explain: b('First verb shows a change (deviens); second shows stability (reste).', 'Le premier verbe exprime un changement (deviens) ; le second une stabilité (reste).'),
        },
      ),
      ord(
        P.order,
        'Elles sont restées silencieuses pendant toute la réunion.',
        {
          tr: 'They stayed silent throughout the entire meeting.',
          extra: ['ont', 'devenues'],
          explain: b('rester uses être (sont restées) and agrees with elles (silencieuses).', 'rester prend être (sont restées) et s’accorde avec elles (silencieuses).'),
        },
      ),
    ],
    [
      b('devenir (become) and rester (stay) agree adjectives with the subject.', 'devenir et rester accordent l’adjectif avec le sujet.'),
      b('Both devenir and rester use auxiliary être in the passé composé.', 'devenir et rester se conjuguent tous deux avec être au passé composé.'),
      b('Drop un/une before professions after devenir: Elle est devenue médecin.', 'Supprimez un/une devant un métier après devenir : Elle est devenue médecin.'),
    ],
    [
      ['devenir (+ adj.)', b('to become', 'changer d’état')],
      ['rester (+ adj.)', b('to stay / remain', 'garder le même état')],
      ['être devenu(e)', b('became (with être)', 'passé composé avec être')],
    ],
  ),

  lesson(
    C,
    3,
    ['rendre-devenir-rester-context', 'rendre-devenir-rester-en-contexte'],
    b('Speaking clinic: rendre, devenir & rester', 'Atelier : rendre, devenir et rester à l’oral'),
    b('Choose effortlessly between external cause, personal evolution, and staying calm in everyday life.', 'Choisir sans hésiter entre cause extérieure, évolution personnelle et maintien d’un état.'),
    [
      b('Contrast rendre, devenir, and rester within the same narrative', 'Combiner rendre, devenir et rester dans un même récit'),
      b('Use natural conversational phrases like Ça me rend fou ! and Restons calmes', 'Utiliser des expressions naturelles comme Ça me rend fou ! et Restons calmes'),
      b('Write a personal reflection using all three verbs accurately', 'Rédiger un court texte personnel avec les trois verbes'),
    ],
    13,
    [
      card(
        b('Putting all three verbs together', 'Réunir les trois verbes avec justesse'),
        b(
          'Think of the three verbs as a story:\n\n1. Something happens and affects you → **rendre** (*Ce retard me **rend** nerveux.*)\n2. You change over time → **devenir** (*Avec l’expérience, on **devient** plus calme.*)\n3. You keep your balance → **rester** (*Malgré le stress, il **reste** souriant.*)',
          'Voyez ces trois verbes comme une petite histoire :\n\n1. Un élément extérieur agit sur vous → **rendre** (*Ce retard me **rend** nerveux.*)\n2. Vous évoluez avec le temps → **devenir** (*Avec l’expérience, on **devient** plus calme.*)\n3. Vous gardez votre attitude → **rester** (*Malgré le stress, il **reste** souriant.*)',
        ),
        {
          ex: [
            ['Le manque de sommeil rend les gens irritables.', 'Lack of sleep makes people irritable.'],
            ['Avec la pratique, la grammaire devient plus claire.', 'With practice, grammar becomes clearer.'],
            ['Même sous la pluie, le stade est resté plein.', 'Even in the rain, the stadium stayed full.'],
          ],
        },
      ),
      culture(
        b('“Ça me rend fou !” & “Reste zen !”', '« Ça me rend fou ! » et « Reste zen ! »'),
        b(
          'In everyday French, **Ça me rend fou !** (masculine) or **Ça me rend folle !** (feminine) is the natural reaction to traffic, bugs, or endless noise. Friends answer with **Reste calme !** or **Reste zen !**—never *Deviens calme* when telling someone to stay composed.',
          'Dans le français courant, **Ça me rend fou !** (au masculin) ou **Ça me rend folle !** (au féminin) exprime spontanément l’exaspération devant les embouteillages ou le bruit. En face, on répond **Reste calme !** ou **Reste zen !**',
        ),
      ),
      mc(
        P.best,
        ['me rendent', 'me font', 'me deviennent', 'me restent'],
        {
          fr: 'Les embouteillages du lundi matin ___ vraiment furieuse !',
          explain: b('Traffic causes an emotional state (furieuse), so use rendre: me rendent.', 'Les embouteillages provoquent un état (furieuse) : on emploie me rendent.'),
        },
      ),
      mc(
        P.best,
        ['es devenu', 'as rendu', 'as devenu', 'es rendu'],
        {
          fr: 'Bravo pour ton discours : tu ___ très à l’aise devant le public !',
          explain: b('Gradual progress by the subject takes devenir with être: tu es devenu.', 'Une évolution du sujet utilise devenir avec être : tu es devenu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['rendre jaloux', b('to make jealous', 'provoquer de la jalousie')],
          ['devenir rouge', b('to turn red / blush', 'rougir sous l’effet d’une émotion')],
          ['rester discret', b('to stay discreet', 'demeurer réservé')],
          ['rendre la vie facile', b('to make life easy', 'simplifier le quotidien')],
          ['rester ouvert', b('to stay open', 'ne pas fermer')],
        ],
      ),
      gap(
        P.complete,
        'Ce changement ___ la situation difficile, mais Paul ___ efficace et nous ___ confiants.',
        [['rend'], ['devient'], ['restons']],
        {
          choices: [
            ['rend', 'fait', 'reste'],
            ['devient', 'rend', 'a devenu'],
            ['restons', 'rendons', 'devenons'],
          ],
          explain: b('External cause (rend), personal growth (devient), steady attitude (restons).', 'Cause extérieure (rend), évolution personnelle (devient), maintien (restons).'),
        },
      ),
      dlg(
        b('After a busy week', 'Une semaine mouvementée'),
        b('Hugo and Maëlle talk about stress, yoga, and staying positive.', 'Hugo et Maëlle parlent du stress de la semaine et de leurs astuces.'),
        [['Hugo', 'm'], ['Maëlle', 'f']],
        [
          [0, 'Quelle semaine ! Les retards de métro tous les matins me rendent complètement fou !', 'What a week! The metro delays every morning drive me completely crazy!'],
          [1, {
            options: [
              'Je comprends, ça me rend nerveuse aussi, mais j’essaie de rester calme avec un livre.',
              'Je comprends, ça me fait nerveuse aussi, mais j’essaie de rester calmes.',
              'Je comprends, ça me devient nerveuse aussi, mais j’essaie de rendre calme.',
            ],
            explain: b('Use rendre before the adjective nerveuse and rester + singular calme.', 'Employez rendre devant l’adjectif nerveuse et rester + calme au singulier.'),
          }],
          [0, 'Tu as raison ! D’ailleurs, depuis que tu fais du sport, tu es devenue super sereine.', 'You’re right! Besides, since you started exercising, you’ve become super serene.'],
          [1, {
            options: [
              'Merci ! Oui, courir au parc le soir me rend vraiment heureuse et je dors mieux.',
              'Merci ! Oui, courir au parc le soir me fait vraiment heureuse.',
              'Merci ! Oui, courir au parc le soir m’a devenu vraiment heureuse.',
            ],
            explain: b('“Makes me happy” is always me rend heureuse.', '« Me rend heureuse » utilise toujours rendre.'),
          }],
        ],
      ),
      write(
        b('Share what affects your mood', 'Partagez ce qui influence votre humeur'),
        b('Write 3 sentences (25–50 words): name something that makes you happy or stressed (rendre), one way you have changed (devenir), and how you handle busy days (rester).', 'Écrivez 3 phrases (25 à 50 mots) : dites ce qui vous rend joyeux ou nerveux (rendre), comment vous avez évolué (devenir) et comment vous réagissez (rester).'),
        25,
        50,
        [
          b('Use rendre + pronoun/noun + agreed adjective', 'Employer rendre + pronom/nom + adjectif accordé'),
          b('Use devenir accurately (present or passé composé with être)', 'Utiliser devenir correctement (présent ou passé composé avec être)'),
          b('Use rester + adjective', 'Employer rester + adjectif'),
        ],
        'La musique et le soleil me rendent toujours joyeux. Par contre, les retards de métro me rendent nerveux ! Avec le temps, je suis devenu plus patient, et quand j’ai beaucoup de travail, j’essaie de rester calme et optimiste.',
        { phrases: ['me rendent', 'je suis devenu', 'rester calme'] },
      ),
    ],
    [
      b('External trigger → rendre + adj.; internal evolution → devenir + adj.; unchanged state → rester + adj.', 'Cause extérieure → rendre + adj. ; évolution → devenir + adj. ; continuité → rester + adj.'),
      b('Watch adjective agreement: object agreement with rendre, subject agreement with devenir and rester.', 'Accordez avec l’objet après rendre, et avec le sujet après devenir et rester.'),
      b('Never translate “make someone + adj.” with faire.', 'Ne traduisez jamais « make someone + adj. » par faire.'),
    ],
    [
      ['rendre fou / folle', b('to drive crazy', 'exaspérer vivement')],
      ['rester zen', b('to stay calm / chill', 'garder son calme')],
      ['devenir patient(e)', b('to become patient', 'acquérir de la patience')],
    ],
  ),
];

export default lessons;

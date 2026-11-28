import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Pinpoint when an action started and whether it is still happening. Master depuis, ça fait… que, and il y a across ongoing situations, past events (“ago”), and natural French conversations.',
    'Situez avec précision le début et la continuité d’une action. Maîtrisez depuis, ça fait… que et il y a pour distinguer ce qui dure encore de ce qui est terminé, dans de vraies conversations.',
  ),
  outcomes: [
    b('Pair depuis with the present tense for actions continuing into now', 'Associer depuis au présent pour des actions toujours en cours'),
    b('Use ça fait … que and il y a … que fluently in spoken conversations', 'Employer ça fait … que et il y a … que naturellement à l’oral'),
    b('Separate il y a + duration (“ago” + passé composé) from il y a … que', 'Distinguer il y a + durée (passé terminé) de il y a … que (action en cours)'),
    b('Contrast depuis, il y a, pendant, and dans on a single timeline', 'Placer depuis, il y a, pendant et dans sur une même ligne du temps'),
  ],
};

const C = 'gr2-depuis-il-y-a-ca-fait';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['depuis-ongoing-duration', 'depuis-duree-en-cours'],
    b('Depuis: started in the past, still true now', 'Depuis : commencé avant, toujours vrai'),
    b('Understand why French pairs depuis with the present tense—and when negative passé composé is allowed.', 'Comprendre pourquoi le français associe depuis au présent, et quand on peut l’utiliser à la forme négative.'),
    [
      b('Use depuis + présent for ongoing states and habits', 'Employer depuis + présent pour un état ou une habitude en cours'),
      b('Use depuis with both durations (deux ans) and starting points (mai)', 'Employer depuis avec une durée (deux ans) ou un point de départ (mai)'),
      b('Use negative passé composé with depuis when the absence continues', 'Utiliser le passé composé négatif avec depuis quand l’absence dure encore'),
    ],
    13,
    [
      card(
        b('Why depuis uses the present tense', 'Pourquoi depuis prend le présent'),
        b(
          'English uses *have been doing* for an action that started earlier and continues today. French looks at the fact that it is **happening right now**, so it uses **depuis + présent**! You can put either a **duration** (*depuis trois ans*) or a **starting point** (*depuis 2021*, *depuis lundi*) after **depuis**.',
          'Là où l’anglais emploie *have been doing*, le français regarde l’action qui continue **encore maintenant** et emploie **depuis + présent** ! Après **depuis**, on place soit une **durée** (*depuis trois ans*), soit un **point de départ** (*depuis 2021*, *depuis lundi*).',
        ),
        {
          table: {
            head: [b('What follows', 'Ce qui suit'), b('Tense', 'Temps'), b('Example', 'Exemple')],
            rows: [
              [b('Duration', 'Durée'), b('Présent', 'Présent'), 'J’habite à Nantes **depuis trois ans**.'],
              [b('Start date / time', 'Point de départ'), b('Présent', 'Présent'), 'Il travaille ici **depuis janvier**.'],
              [b('Question', 'Question'), b('Présent', 'Présent'), 'Tu attends **depuis combien de temps** ?'],
            ],
          },
          ex: [
            ['Nous apprenons le français depuis six mois.', 'We have been learning French for six months.'],
            ['Il neige depuis ce matin.', 'It has been snowing since this morning.'],
            ['Depuis quand travailles-tu dans cette librairie ?', 'Since when have you been working in this bookshop?'],
          ],
        },
      ),
      trap(
        b('Avoid *J’ai habité depuis…—unless it is negative!', 'Évitez *J’ai habité depuis… — sauf à la négation !'),
        b(
          'Do **NOT** use the passé composé for an ongoing affirmative habit: say **J’étudie ici depuis deux ans**, NEVER *J’ai étudié ici depuis deux ans*. **One clear exception**: when something has **NOT happened** up to now, French uses the negative passé composé: **Je n’ai pas vu Paul depuis mai** (I haven’t seen Paul since May).',
          'N’employez **pas** le passé composé à l’affirmatif pour une action qui continue : dites **J’étudie ici depuis deux ans**, jamais *J’ai étudié ici depuis deux ans*. **Exception utile** : quand une chose **n’est pas arrivée** jusqu’à maintenant, on emploie le passé composé négatif : **Je n’ai pas vu Paul depuis mai**.',
        ),
      ),
      flash(
        b('Depuis essentials', 'Les bases de depuis'),
        [
          ['depuis deux ans', b('for two years (still ongoing)', 'depuis deux ans (toujours en cours)')],
          ['depuis ce matin', b('since this morning', 'à partir de ce matin')],
          ['depuis quand ?', b('since when?', 'à partir de quel moment ?')],
          ['depuis combien de temps ?', b('for how long?', 'quelle durée jusqu’ici ?')],
          ['Je ne l’ai pas vu depuis juin.', b('I haven’t seen him since June.', 'absence continue jusqu’à présent')],
        ],
      ),
      mc(
        P.form,
        ['travaille', 'a travaillé', 'travaillera', 'va travailler'],
        {
          fr: 'Claire ___ dans cette entreprise depuis cinq ans.',
          explain: b('Claire still works there today, so depuis requires the present tense: travaille.', 'Claire y travaille encore aujourd’hui : depuis demande le présent (travaille).'),
        },
      ),
      mc(
        P.form,
        ['n’avons pas reçu', 'ne recevrons pas', 'allons recevoir', 'recevons déjà'],
        {
          fr: 'Nous ___ de nouvelles de Lucas depuis trois semaines.',
          explain: b('Ongoing absence uses negative passé composé + depuis: n’avons pas reçu.', 'Une absence qui continue prend le passé composé négatif avec depuis.'),
        },
      ),
      gap(
        P.complete,
        'Tu ___ (attendre) le bus depuis combien de temps ? — Je l’___ (attendre) depuis vingt minutes !',
        [['attends'], ['attends']],
        {
          choices: [
            ['attends', 'as attendu', 'attendras'],
            ['attends', 'ai attendu', 'attendrai'],
          ],
          explain: b('Both speaker and listener are still waiting now, so use the present tense.', 'On attend encore au moment où l’on parle : le présent est obligatoire.'),
        },
      ),
      ord(
        P.order,
        'J’habite dans ce quartier depuis quatre ans.',
        {
          tr: 'I have lived in this neighbourhood for four years.',
          extra: ['pendant', 'ai'],
          explain: b('Ongoing residence uses present tense (J’habite) + depuis.', 'Une résidence toujours actuelle emploie le présent + depuis.'),
        },
      ),
      pairs(
        P.match,
        [
          ['depuis quand', b('since when', 'à partir de quand')],
          ['depuis hier', b('since yesterday', 'dès hier jusqu’ici')],
          ['depuis dix minutes', b('for ten minutes (so far)', 'durée en cours')],
          ['depuis 2020', b('since 2020', 'depuis l’année 2020')],
          ['depuis longtemps', b('for a long time', 'dès un moment lointain')],
        ],
      ),
    ],
    [
      b('Use depuis + présent for an action that started in the past and continues now.', 'Employez depuis + présent pour une action commencée avant et toujours en cours.'),
      b('depuis works with both durations (deux ans) and starting points (lundi, 2022).', 'depuis s’emploie avec une durée (deux ans) et avec un point de départ (lundi, 2022).'),
      b('For an ongoing negative gap, use negative passé composé + depuis.', 'Pour une absence qui dure encore, utilisez le passé composé négatif + depuis.'),
    ],
    [
      ['depuis', b('since / for (ongoing)', 'point de départ ou durée en cours')],
      ['depuis combien de temps', b('for how long', 'question sur une durée en cours')],
      ['depuis longtemps', b('for a long time', 'dès un passé lointain jusqu’ici')],
    ],
  ),

  lesson(
    C,
    2,
    ['ca-fait-et-il-y-a', 'ca-fait-et-il-y-a'],
    b('Ça fait… que vs il y a (“ago”)', 'Ça fait… que contre il y a (passé)'),
    b('Use ça fait… que like a native for ongoing duration, and keep standalone il y a for finished past events (“ago”).', 'Employer ça fait… que à l’oral pour ce qui dure, et réserver il y a seul aux événements passés.'),
    [
      b('Swap depuis for ça fait + duration + que and il y a + duration + que', 'Remplacer depuis par ça fait + durée + que ou il y a + durée + que'),
      b('Distinguish il y a … que (ongoing) from il y a + duration (“ago”)', 'Distinguer il y a … que (en cours) de il y a + durée (passé terminé)'),
      b('Pair standalone il y a + duration with the passé composé', 'Associer il y a + durée seul au passé composé'),
    ],
    13,
    [
      card(
        b('With que vs without que', 'Avec que contre sans que'),
        b(
          'In everyday speech, **ça fait + durée + que** and **il y a + durée + que** mean the exact same thing as **depuis**—and take the **present tense** (*Ça fait deux ans que j’habite ici*).\n\nTake away **que**, and **il y a + durée** completely changes meaning: it becomes **“ago”** and takes the **passé composé** (*Je suis arrivé il y a dix minutes*).',
          'À l’oral, **ça fait + durée + que** et **il y a + durée + que** équivalent exactement à **depuis**, avec le **présent** (*Ça fait deux ans que j’habite ici*).\n\nSans **que**, **il y a + durée** change complètement de sens : il situe un événement **terminé dans le passé** et demande le **passé composé** (*Je suis arrivé il y a dix minutes*).',
        ),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Meaning', 'Sens'), b('Tense', 'Temps')],
            rows: [
              ['**Ça fait** deux ans **que**…', b('for two years (still now)', 'dure encore'), b('Présent', 'Présent')],
              ['**Il y a** deux ans **que**…', b('for two years (still now)', 'dure encore'), b('Présent', 'Présent')],
              ['… **il y a** deux ans.', b('two years ago (finished)', 'terminé'), b('Passé composé', 'Passé composé')],
            ],
          },
          ex: [
            ['Ça fait trente minutes que je t’attends devant le cinéma !', 'I have been waiting for you outside the cinema for thirty minutes!'],
            ['Il y a cinq ans que nous travaillons ensemble.', 'We have been working together for five years.'],
            ['Le train est parti il y a cinq minutes.', 'The train left five minutes ago.'],
          ],
        },
      ),
      tip(
        b('Notice where each phrase sits in the sentence', 'Repérez la place dans la phrase'),
        b(
          '**Ça fait … que** and **il y a … que** usually open the sentence before **que + subject + present verb** (*Ça fait une heure qu’il pleut*). Standalone **il y a** (“ago”) cannot take **que**, and usually sits after the verb (*J’ai envoyé le mail il y a deux heures*).',
          '**Ça fait … que** et **il y a … que** se placent d’ordinaire en tête de phrase devant **que + sujet + verbe au présent** (*Ça fait une heure qu’il pleut*). **Il y a** sans **que** (passé révolu) se place généralement après le verbe (*J’ai envoyé le mail il y a deux heures*).',
        ),
      ),
      flash(
        b('Ça fait & il y a', 'Ça fait et il y a'),
        [
          ['Ça fait longtemps que…', b('It’s been a long time since… (ongoing)', 'Cela dure depuis longtemps')],
          ['il y a dix minutes', b('ten minutes ago (finished)', 'événement passé il y a 10 min')],
          ['Il y a un an que…', b('For a year now… (ongoing)', 'action qui dure depuis un an')],
          ['Ça fait combien de temps que… ?', b('How long have you been…?', 'question à l’oral sur la durée')],
          ['il y a deux semaines', b('two weeks ago (finished)', 'événement passé terminé')],
        ],
      ),
      mc(
        P.word,
        ['il y a', 'depuis', 'pendant', 'ça fait que'],
        {
          fr: 'Le bus vient de passer : il est parti ___ deux minutes.',
          explain: b('“Two minutes ago” (finished action in passé composé) requires standalone il y a.', 'Un fait passé et terminé (« ago ») utilise il y a sans que.'),
        },
      ),
      mc(
        P.word,
        ['Ça fait', 'Il y a eu', 'Pendant', 'Depuis que'],
        {
          fr: '___ trois heures que nous cherchons les clés !',
          explain: b('Ongoing search with “… que + present” uses Ça fait (or Il y a).', 'Une action en cours construite avec « … que + présent » prend Ça fait.'),
        },
      ),
      sort(
        b('Sort into Ongoing now or Finished ago.', 'Classez : action encore en cours ou passée et terminée.'),
        [b('Ongoing (depuis / … que)', 'Encore en cours'), b('Finished ago (il y a)', 'Terminé (il y a)')],
        [
          ['Je suis rentré il y a une heure.', 1],
          ['Ça fait deux mois que je cours.', 0],
          ['Il a déménagé il y a six ans.', 1],
          ['Il y a deux jours qu’il pleut.', 0],
          ['J’étudie ici depuis septembre.', 0],
          ['Le film a fini il y a dix minutes.', 1],
        ],
      ),
      gap(
        P.complete,
        'Je suis arrivé à Lyon ___ deux jours, et ___ deux jours que je visite la ville !',
        [['il y a'], ['ça fait']],
        {
          choices: [
            ['il y a', 'depuis', 'pendant'],
            ['ça fait', 'pendant', 'dans'],
          ],
          explain: b('Arrived two days ago = il y a; still visiting for two days = ça fait (+ que).', 'Arrivée terminée = il y a ; action continue avec que = ça fait.'),
        },
      ),
      ord(
        P.order,
        'Ça fait combien de temps que tu connais Paul ?',
        {
          tr: 'How long have you known Paul?',
          extra: ['pendant', 'connu'],
          explain: b('Ongoing acquaintance uses present tense (connais) with Ça fait combien de temps que.', 'Connaître quelqu’un encore aujourd’hui demande le présent avec Ça fait combien de temps que.'),
        },
      ),
    ],
    [
      b('Ça fait + durée + que (+ présent) = informal spoken equivalent of depuis.', 'Ça fait + durée + que (+ présent) = équivalent oral très courant de depuis.'),
      b('Il y a + durée + que (+ présent) = ongoing; il y a + durée (no que, passé composé) = ago.', 'Il y a + durée + que (+ présent) = dure encore ; il y a + durée sans que (+ passé composé) = révolu.'),
      b('Never add que to “ago”: say J’ai fini il y a une heure.', 'N’ajoutez jamais que pour un fait terminé : dites J’ai fini il y a une heure.'),
    ],
    [
      ['ça fait … que', b('it has been … that (ongoing)', 'durée en cours à l’oral')],
      ['il y a + durée', b('… ago (finished past)', 'événement terminé dans le passé')],
      ['ça fait longtemps', b('it’s been a long time', 'cela fait un long moment')],
    ],
  ),

  lesson(
    C,
    3,
    ['time-markers-in-conversation', 'reperes-de-temps-en-conversation'],
    b('Timeline clinic: depuis, il y a, pendant, dans', 'Ligne du temps : depuis, il y a, pendant, dans'),
    b('Combine past markers, ongoing duration, and future waits seamlessly in real French dialogue and writing.', 'Combiner repères passés, durée en cours et attente future dans de vraies conversations.'),
    [
      b('Distinguish depuis, il y a, pendant, and dans on one timeline', 'Distinguer depuis, il y a, pendant et dans sur la ligne du temps'),
      b('Choose the natural conversational phrasing between depuis and ça fait… que', 'Choisir naturellement entre depuis et ça fait… que à l’oral'),
      b('Narrate your background and plans with accurate time anchors', 'Raconter son parcours et ses projets avec des repères précis'),
    ],
    13,
    [
      card(
        b('Four time markers on one timeline', 'Quatre repères sur une seule ligne du temps'),
        b(
          'Putting **depuis**, **il y a**, **pendant**, and **dans** side by side locks in every nuance:\n\n• **il y a** + durée = **back then** (finished start/event)\n• **pendant** + durée = **closed block** of time\n• **depuis / ça fait… que** = **started earlier, still true now**\n• **dans** + durée = **from now into the future**',
          'Mettre **depuis**, **il y a**, **pendant** et **dans** côte à côte évite toute confusion :\n\n• **il y a** + durée = **dans le passé** (fait terminé)\n• **pendant** + durée = **durée fermée**\n• **depuis / ça fait… que** = **toujours en cours maintenant**\n• **dans** + durée = **à venir dans le futur**',
        ),
        {
          table: {
            head: [b('Marker', 'Marqueur'), b('Timeline', 'Repère'), b('Example', 'Exemple')],
            rows: [
              ['il y a 2 ans', b('Past point (ago)', 'Moment passé'), 'Je suis parti **il y a** deux ans.'],
              ['pendant 2 ans', b('Closed block', 'Bloc fermé'), 'J’y ai vécu **pendant** deux ans.'],
              ['depuis 2 ans', b('Up to now (still on)', 'Toujours en cours'), 'J’habite ici **depuis** deux ans.'],
              ['dans 2 jours', b('Future wait', 'Délai futur'), 'Je repars **dans** deux jours.'],
            ],
          },
          ex: [
            ['J’ai étudié le droit pendant trois ans, puis j’ai changé il y a deux mois.', 'I studied law for three years, then switched two months ago.'],
            ['Ça fait un an qu’on prépare ce festival, et il ouvre dans cinq jours !', 'We’ve been preparing this festival for a year, and it opens in five days!'],
          ],
        },
      ),
      culture(
        b('How French speakers ask “How long?”', 'Comment poser la question à l’oral'),
        b(
          'In daily life, you will constantly hear **Ça fait combien de temps que tu habites ici ?** right alongside **Tu habites ici depuis combien de temps ?** And to exclaim about not seeing someone, natives almost always start with **Ça fait tellement longtemps !**',
          'Dans la vie courante, on entend sans cesse **Ça fait combien de temps que tu habites ici ?** autant que **Tu habites ici depuis combien de temps ?** Et quand on retrouve quelqu’un après une longue absence, le réflexe naturel est **Ça fait tellement longtemps !**',
        ),
      ),
      mc(
        P.word,
        ['pendant', 'depuis', 'il y a', 'ça fait'],
        {
          fr: 'J’ai travaillé à Genève ___ deux ans, de 2021 à 2023.',
          explain: b('2021 to 2023 is a finished block of time, so use pendant.', 'De 2021 à 2023 représente une période achevée : on emploie pendant.'),
        },
      ),
      mc(
        P.word,
        ['dans', 'il y a', 'depuis', 'pendant'],
        {
          fr: 'Ne bouge pas, le médecin arrive ___ cinq minutes.',
          explain: b('“In five minutes” (wait until a future event) uses dans.', 'Un délai avant un événement futur s’exprime avec dans.'),
        },
      ),
      gap(
        P.complete,
        'Emma a quitté son travail ___ un an. Elle étudie le design ___ dix mois et elle va passer son diplôme ___ trois semaines.',
        [['il y a'], ['depuis'], ['dans']],
        {
          choices: [
            ['il y a', 'depuis', 'dans'],
            ['depuis', 'il y a', 'dans'],
            ['dans', 'il y a', 'depuis'],
          ],
          explain: b('Past event (il y a), ongoing studies (depuis + present), future exam (dans).', 'Événement passé (il y a), études en cours (depuis + présent), futur (dans).'),
        },
      ),
      pairs(
        P.match,
        [
          ['il y a deux jours', b('two days ago (finished)', 'passé il y a 2 jours')],
          ['depuis deux jours', b('for two days (still ongoing)', 'en cours depuis 2 jours')],
          ['pendant deux jours', b('for two days (closed span)', 'durée complète de 2 jours')],
          ['dans deux jours', b('in two days (from now)', 'dans le futur, d’ici 2 jours')],
          ['ça fait deux jours que', b('it’s been two days that', 'durée en cours à l’oral')],
        ],
      ),
      dlg(
        b('Catching up at a café', 'Retrouvailles au café'),
        b('Sophie and Karim meet after several months apart.', 'Sophie et Karim se retrouvent après plusieurs mois sans se voir.'),
        [['Sophie', 'f'], ['Karim', 'm']],
        [
          [0, 'Karim ! Quel plaisir de te voir ! Ça fait six mois qu’on ne s’est pas vus !', 'Karim! So good to see you! It’s been six months since we saw each other!'],
          [1, {
            options: [
              'C’est vrai ! Je suis désolé pour le petit retard, je suis arrivé dans le quartier il y a dix minutes.',
              'C’est vrai ! Je suis désolé, je suis arrivé dans le quartier depuis dix minutes.',
              'C’est vrai ! Je suis arrivé dans le quartier pendant dix minutes.',
            ],
            explain: b('Arriving ten minutes ago (completed action) requires il y a dix minutes.', 'Une arrivée achevée prend il y a dix minutes.'),
          }],
          [0, 'Aucun souci ! Alors, tu travailles toujours dans la même agence ?', 'No worries! So, are you still working at the same agency?'],
          [1, {
            options: [
              'Oui, j’y travaille depuis deux ans, et j’adore mon équipe ! Et toi, tu pars bientôt en vacances ?',
              'Oui, j’y ai travaillé depuis deux ans déjà maintenant, et j’adore !',
              'Oui, j’y travaille pendant deux ans maintenant, et j’adore !',
            ],
            explain: b('Still working there now takes present tense + depuis deux ans.', 'Travailler encore au même endroit demande le présent + depuis deux ans.'),
          }],
          [0, 'Oui ! Je pars en Bretagne dans quatre jours !', 'Yes! I leave for Brittany in four days!'],
        ],
      ),
      write(
        b('Write your timeline update', 'Rédigez votre parcours chronologique'),
        b('Write 3–4 sentences (25–50 words) about your city, work or studies, and plans using il y a (“ago”), pendant, depuis or ça fait… que, and dans.', 'Écrivez 3 à 4 phrases (25 à 50 mots) sur votre ville, vos activités et vos projets avec il y a, pendant, depuis ou ça fait… que, et dans.'),
        25,
        50,
        [
          b('Include a finished past event with il y a', 'Inclure un fait passé avec il y a'),
          b('Include an ongoing situation with depuis or ça fait… que + present', 'Inclure une situation actuelle avec depuis ou ça fait… que + présent'),
          b('Include pendant or dans accurately', 'Employer correctement pendant ou dans'),
        ],
        'Je suis arrivé à Toulouse il y a deux ans. Avant, j’ai étudié à Lyon pendant trois ans. Depuis septembre, je travaille dans une librairie, et ça fait deux mois que je prends des cours de guitare. Dans une semaine, je pars en vacances !',
        { phrases: ['il y a', 'pendant', 'Depuis', 'ça fait', 'Dans'] },
      ),
    ],
    [
      b('il y a + duration = ago (passé composé); dans + duration = in X time (future).', 'il y a + durée = passé révolu ; dans + durée = délai futur.'),
      b('pendant measures a closed block of time; depuis and ça fait… que continue into the present.', 'pendant mesure un bloc fermé ; depuis et ça fait… que continuent jusqu’au présent.'),
      b('Match the tense carefully: present for ongoing duration, passé composé for ago.', 'Accordez le temps avec précision : présent pour ce qui dure, passé composé pour « il y a ».'),
    ],
    [
      ['dans (+ durée)', b('in (+ future time)', 'd’ici (+ délai futur)')],
      ['pendant (+ durée)', b('for (closed duration)', 'durée complète')],
      ['ça fait … que', b('for / it’s been … that', 'durée en cours à l’oral')],
    ],
  ),
];

export default lessons;

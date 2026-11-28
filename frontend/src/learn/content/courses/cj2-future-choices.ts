import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French offers two everyday ways to look forward: the futur proche (je vais partir) and the futur simple (je partirai). In this B1 course, you will pair natural immediacy with distance and projection, lock in irregular stems like serai, irai, ferai, and verrai, and avoid classic mistakes after quand and si.',
    'Le français dispose de deux temps essentiels pour parler de l’avenir : le futur proche (je vais partir) et le futur simple (je partirai). Ce cours B1 vous entraîne à choisir entre immédiateté et projection, à maîtriser les radicaux irréguliers (serai, irai, ferai, verrai) et à éviter les pièges après quand et si.',
  ),
  outcomes: [
    b('Choose naturally between futur proche (imminent/visible) and futur simple (plans/promises)', 'Choisir avec justesse entre futur proche (imminent/concret) et futur simple (projets/promesses)'),
    b('Conjugate key irregular future stems: serai, aurai, irai, ferai, verrai, viendrai, saurai', 'Conjuguer les radicaux irréguliers du futur : serai, aurai, irai, ferai, verrai, viendrai, saurai'),
    b('Apply the futur simple accurately after quand, lorsque, and dès que', 'Employer le futur simple après quand, lorsque et dès que'),
    b('Build natural real-condition sentences using si + présent → futur', 'Construire des hypothèses réalistes avec si + présent → futur'),
  ],
};

const C = 'cj2-future-choices';
const FS = b('futur simple', 'futur simple');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['futur-proche-vs-simple-logic', 'futur-proche-ou-futur-simple-logique'],
    b('Futur proche vs futur simple', 'Futur proche ou futur simple'),
    b('Match immediate evidence and concrete plans with aller + infinitif, and longer horizons with futur simple.', 'Associer évidence immédiate et projets proches à aller + infinitif, et horizons lointains au futur simple.'),
    [
      b('Contrast imminent / visible events (futur proche) with distant plans and promises (futur simple)', 'Distinguer événements imminents (futur proche) et promesses ou projets lointains (futur simple)'),
      b('Place negation and object pronouns accurately in the futur proche', 'Placer correctement la négation et les pronoms au futur proche'),
      b('Conjugate aller in the futur simple (j’irai, nous irons)', 'Conjuguer aller au futur simple (j’irai, nous irons)'),
    ],
    13,
    [
      card(
        b('Near & visible vs distant & formal', 'Proche et visible contre lointain et posé'),
        b(
          'Use **futur proche** (**aller + infinitif**) for what is **about to happen right now**, **visible from signs in the present**, or **already decided in daily life**. Use **futur simple** for **longer-term projects**, **promises**, **predictions**, **formal notices**, and **hypotheses**.',
          'Employez le **futur proche** (**aller + infinitif**) pour ce qui **va arriver tout de suite**, ce qui est **déjà visible dans le présent** ou un **projet concret imminent**. Employez le **futur simple** pour un **avenir plus lointain**, une **promesse**, une **annonce formelle** ou une **condition**.',
        ),
        {
          table: {
            head: [b('Context', 'Contexte'), b('Choice', 'Temps choisi'), b('Example', 'Exemple')],
            rows: [
              [b('Visible sign right now', 'Indice visible maintenant'), b('Futur proche', 'Futur proche'), 'Regarde ces nuages : il va pleuvoir !'],
              [b('Immediate plan today', 'Projet immédiat'), b('Futur proche', 'Futur proche'), 'On va prendre un café après la réunion.'],
              [b('Long-term dream / career', 'Projet à long terme'), b('Futur simple', 'Futur simple'), 'Dans cinq ans, j’ouvrirai ma propre agence.'],
              [b('Promise or official schedule', 'Promesse ou annonce'), b('Futur simple', 'Futur simple'), 'Je te rappellerai demain, c’est promis.'],
            ],
          },
          ex: [
            ['Attention, le verre est au bord de la table : il va tomber !', 'Watch out, the glass is on the edge of the table: it is going to fall!'],
            ['Un jour, nous vivrons peut-être au bord de la mer.', 'One day, we will perhaps live by the sea.'],
          ],
        },
      ),
      trap(
        b('Negation & pronouns in the futur proche', 'Négation et pronoms au futur proche'),
        b(
          'In the **futur proche**, **ne… pas** wraps **aller**, NOT the infinitive: **Je ne vais pas oublier** (never *Je vais ne pas oublier*). And an object pronoun sits right before the infinitive it belongs to: **Je vais le faire**, **Je ne vais pas lui répondre ce soir**.',
          'Au **futur proche**, **ne… pas** encadre le verbe **aller**, jamais l’infinitif : **Je ne vais pas oublier**. Et le pronom complément se place juste devant l’infinitif : **Je vais le faire**, **Je ne vais pas lui répondre ce soir**.',
        ),
      ),
      flash(
        b('Future time cues', 'Repères temporels du futur'),
        [
          ['tout de suite / dans cinq minutes', b('right away / in five minutes (futur proche)', 'imminence → futur proche')],
          ['ce soir / tout à l’heure', b('tonight / shortly (futur proche)', 'avenir immédiat → futur proche')],
          ['dans dix ans / un jour', b('in ten years / one day (futur simple)', 'horizon lointain → futur simple')],
          ['promis, je le ferai', b('I promise I will do it (futur simple)', 'engagement → futur simple')],
          ['regarde, il va neiger !', b('look, it is going to snow! (futur proche)', 'signe visible → futur proche')],
        ],
      ),
      conj(
        'aller',
        FS,
        [
          ['j’', 'irai'],
          ['tu', 'iras'],
          ['il / elle', 'ira'],
          ['nous', 'irons'],
          ['vous', 'irez'],
          ['ils / elles', 'iront'],
        ],
        {
          given: [0, 3],
          explain: b('Aller has the completely irregular future stem ir- + standard endings -ai, -as, -a, -ons, -ez, -ont.', 'Aller a le radical irrégulier ir- + les terminaisons -ai, -as, -a, -ons, -ez, -ont.'),
        },
      ),
      sort(
        b('Sort by most natural future form: Futur proche or Futur simple.', 'Classez selon le temps le plus naturel : futur proche ou futur simple.'),
        [b('Futur proche', 'Futur proche'), b('Futur simple', 'Futur simple')],
        [
          ['Dépêche-toi, le train va partir dans deux minutes !', 0],
          ['Regarde les nuages noirs, il va pleuvoir.', 0],
          ['Un jour, les voitures voleront peut-être.', 1],
          ['Je vais acheter du pain à la boulangerie du coin.', 0],
          ['L’exposition ouvrira ses portes en octobre prochain.', 1],
          ['Ne t’inquiète pas, je ne t’oublierai jamais.', 1],
        ],
      ),
      mc(
        P.best,
        [
          'va tomber',
          'tombera',
          'est tombé',
          'tombait',
        ],
        {
          fr: 'Attention à ta tasse sur le bord du bureau, elle ___ !',
          explain: b('An imminent event with visible evidence right now calls for the futur proche: elle va tomber.', 'Un événement imminent visible dans le présent appelle le futur proche : elle va tomber.'),
        },
      ),
      gap(
        P.complete,
        'Ce soir, nous ___ voir un film au cinéma ; mais l’été prochain, nous ___ en Bretagne pour trois semaines.',
        [['allons'], ['irons']],
        {
          choices: [
            ['allons', 'irons', 'sommes allés'],
            ['irons', 'allons aller', 'allons'],
          ],
          explain: b('Tonight’s concrete plan takes futur proche (nous allons voir); next summer’s longer horizon takes futur simple (nous irons).', 'Le projet immédiat de ce soir prend le futur proche (nous allons voir) ; l’été prochain prend le futur simple (nous irons).'),
        },
      ),
      ord(
        P.order,
        'Je ne vais pas le lui dire ce soir.',
        {
          tr: b('I am not going to tell him or her tonight.', 'Je ne vais pas le lui dire ce soir.'),
          extra: ['dirai'],
          explain: b('Negation wraps vais, and object pronouns (le lui) sit directly before the infinitive dire.', 'La négation encadre vais et les pronoms (le lui) se placent juste devant l’infinitif dire.'),
        },
      ),
      dlg(
        b('This evening vs next year', 'Ce soir ou l’année prochaine'),
        b('Camille and Hugo discuss tonight’s dinner and next year’s move.', 'Camille et Hugo parlent du dîner de ce soir et de leur déménagement l’an prochain.'),
        [['Camille', 'f'], ['Hugo', 'm']],
        [
          [0, 'Il est déjà dix-neuf heures ! Tu vas cuisiner maintenant ou on sort ?', b('It’s already seven! Are you going to cook now or are we going out?', 'Il est déjà dix-neuf heures ! Tu vas cuisiner maintenant ou on sort ?')],
          [1, {
            options: [
              'Je vais préparer des pâtes tout de suite, ça va être prêt en dix minutes.',
              'Je préparerai des pâtes dans dix ans.',
              'Je vais ne pas préparer des pâtes ce soir.',
            ],
            explain: b('Immediate action in ten minutes uses futur proche: je vais préparer / ça va être.', 'Une action immédiate utilise le futur proche : je vais préparer / ça va être.'),
          }],
          [0, 'Super ! Tu sais, en septembre prochain, je changerai probablement d’entreprise.', b('Great! You know, next September I will probably change companies.', 'Super ! Tu sais, en septembre prochain, je changerai probablement d’entreprise.')],
          [1, {
            options: [
              'Vraiment ? Tu iras toujours travailler dans le même quartier ou tu déménageras ?',
              'Vraiment ? Tu vas aller peut-être dans dix ans ?',
              'Vraiment ? Tu alleras travailler ailleurs ?',
            ],
            explain: b('Distant horizon and hypothetical uncertainty take futur simple: iras / déménageras.', 'Un projet plus lointain prend le futur simple : tu iras / tu déménageras.'),
          }],
        ],
      ),
    ],
    [
      b('Futur proche (aller + infinitive) fits immediate plans and visible evidence.', 'Le futur proche (aller + infinitif) exprime l’imminence et l’évidence présente.'),
      b('Futur simple fits distant plans, promises, announcements, and predictions.', 'Le futur simple exprime les projets lointains, promesses, annonces et prévisions.'),
      b('In the negative futur proche, ne… pas wraps aller: Je ne vais pas partir.', 'À la forme négative, ne… pas encadre aller : Je ne vais pas partir.'),
    ],
    [
      ['tout de suite', b('right away', 'dans l’instant qui suit')],
      ['dans cinq ans', b('in five years', 'horizon lointain')],
      ['se dépêcher', b('to hurry up', 'aller vite pour ne pas être en retard')],
      ['ouvrir ses portes', b('to open its doors', 'commencer à accueillir le public')],
      ['un nuage', b('a cloud', 'masse de vapeur dans le ciel')],
    ],
  ),

  lesson(
    C,
    2,
    ['irregular-future-stems', 'radicaux-irreguliers-du-futur'],
    b('Irregular future stems drill', 'Les radicaux irréguliers du futur'),
    b('Lock in serai, aurai, irai, ferai, verrai, viendrai, and other essential stems.', 'Maîtriser serai, aurai, irai, ferai, verrai, viendrai et les autres radicaux clés.'),
    [
      b('Recognise the three irregular stem patterns: new stems, double-r stems, and -d- stems', 'Reconnaître les trois familles de radicaux : nouveaux radicaux, double r et radicaux en -d-'),
      b('Conjugate faire and voir cleanly across all six persons', 'Conjuguer faire et voir sans erreur à toutes les personnes'),
      b('Spot spoken contractions like j’verrai or il faudra without spelling traps', 'Écrire correctement verrai, enverrai, recevrai et faudra'),
    ],
    13,
    [
      card(
        b('Every irregular future uses the same endings', 'Un seul jeu de terminaisons pour tous'),
        b(
          'Even when the stem is irregular, **every single French verb** takes the exact same future endings: **-ai, -as, -a, -ons, -ez, -ont** (derived from *avoir*!). Group the key irregular stems into three families so they stick fast.',
          'Même lorsque le radical est irrégulier, **tous les verbes français** prennent exactement les mêmes terminaisons au futur : **-ai, -as, -a, -ons, -ez, -ont**. Regroupez les radicaux en trois familles pour les retenir sans effort.',
        ),
        {
          table: {
            head: [b('Family', 'Famille'), b('Verbs & stems', 'Verbes et radicaux'), b('Example (je / il)', 'Exemple (je / il)')],
            rows: [
              [b('Total stem shift', 'Nouveau radical'), 'être (ser-), avoir (aur-), aller (ir-), faire (fer-), savoir (saur-)', 'je serai, j’aurai, je ferai'],
              [b('Double -rr-', 'Double -rr-'), 'voir (verr-), pouvoir (pourr-), envoyer (enverr-), courir (courr-)', 'je verrai, nous pourrons, tu enverras'],
              [b('-dr- / drop vowel', '-dr- / chute voyelle'), 'venir (viendr-), tenir (tiendr-), vouloir (voudr-), devoir (devr-), recevoir (recevr-), falloir (faudr-)', 'je viendrai, il faudra, ils voudront'],
            ],
          },
          ex: [
            ['Demain, nous verrons le directeur et nous ferons le point ensemble.', 'Tomorrow, we will see the director and review everything together.'],
            ['Tu recevras ton billet par courriel et il faudra l’imprimer.', 'You will receive your ticket by email and you will need to print it.'],
          ],
        },
      ),
      tip(
        b('Two spelling traps: fErai and vErrai', 'Deux pièges d’orthographe : ferai et verrai'),
        b(
          'Remember: **faire** becomes **je ferai** (pronounced /fəʁe/, single **r**), never *fairai*. Meanwhile **voir** and **envoyer** double the **r**: **je verrai**, **j’enverrai**—even though you barely hear two r’s in speech.',
          'Retenez bien : **faire** devient **je ferai** (un seul **r**), jamais *fairai*. En revanche, **voir** et **envoyer** prennent deux **r** : **je verrai**, **j’enverrai**.',
        ),
      ),
      flash(
        b('Irregular future stems', 'Radicaux irréguliers du futur'),
        [
          ['je serai à l’heure', b('I will be on time', 'futur du verbe être')],
          ['nous aurons le temps', b('we will have time', 'futur du verbe avoir')],
          ['ils viendront samedi', b('they will come on Saturday', 'futur de venir (double -nd-)')],
          ['vous verrez bientôt', b('you will see soon', 'futur de voir (double -rr-)')],
          ['il faudra réserver', b('it will be necessary to book', 'futur impersonnel de falloir')],
        ],
      ),
      conj(
        'faire',
        FS,
        [
          ['je', 'ferai'],
          ['tu', 'feras'],
          ['il / elle', 'fera'],
          ['nous', 'ferons'],
          ['vous', 'ferez'],
          ['ils / elles', 'feront'],
        ],
        {
          given: [0, 3],
          explain: b('Stem fer- (with e, never ai!) + -ai, -as, -a, -ons, -ez, -ont.', 'Radical fer- (avec e, jamais ai !) + -ai, -as, -a, -ons, -ez, -ont.'),
        },
      ),
      conj(
        'voir',
        FS,
        [
          ['je', 'verrai'],
          ['tu', 'verras'],
          ['il / elle', 'verra'],
          ['nous', 'verrons'],
          ['vous', 'verrez'],
          ['ils / elles', 'verront'],
        ],
        {
          given: [0, 3],
          explain: b('Double r on voir → verr- across all six persons.', 'Deux r pour voir → verr- à toutes les personnes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['être', 'je serai'],
          ['avoir', 'j’aurai'],
          ['savoir', 'je saurai'],
          ['venir', 'je viendrai'],
          ['envoyer', 'j’enverrai'],
          ['recevoir', 'je recevrai'],
        ],
        true,
      ),
      mc(
        P.spelling,
        ['faudra', 'fallera', 'fautra', 'faudrait'],
        {
          fr: 'Pour monter dans ce train de nuit, il ___ réserver une place à l’avance.',
          explain: b('The future of il faut (falloir) is il faudra (never *fallera).', 'Le futur de falloir est il faudra (jamais *fallera).'),
        },
      ),
      gap(
        P.complete,
        'Demain matin, vous ___ (recevoir) les clés, vous ___ (pouvoir) visiter l’appartement et nous ___ (savoir) s’il vous plaît.',
        [['recevrez'], ['pourrez'], ['saurons']],
        {
          choices: [
            ['recevrez', 'receverez', 'reçevrez'],
            ['pourrez', 'pouvez', 'pouvrerez'],
            ['saurons', 'savons', 'saverons'],
          ],
          explain: b('Irregular future stems: recevr-, pourr-, saur-.', 'Radicaux irréguliers du futur : recevr-, pourr-, saur-.'),
        },
      ),
      ord(
        P.order,
        'Mes parents viendront nous voir dès que possible.',
        {
          tr: b('My parents will come to see us as soon as possible.', 'Mes parents viendront nous voir dès que possible.'),
          extra: ['venirent'],
          explain: b('Venir in the future with ils/mes parents → viendront.', 'Venir au futur à la 3e personne du pluriel → viendront.'),
        },
      ),
    ],
    [
      b('All future verbs take -ai, -as, -a, -ons, -ez, -ont.', 'Tous les verbes au futur prennent -ai, -as, -a, -ons, -ez, -ont.'),
      b('Key irregular stems: ser-, aur-, ir-, fer-, verr-, pourr-, saur-, viendr-, faudr-.', 'Radicaux irréguliers clés : ser-, aur-, ir-, fer-, verr-, pourr-, saur-, viendr-, faudr-.'),
      b('Watch double -rr- in verrai, pourrai, enverrai, and single -r- in ferai.', 'Attention aux deux r dans verrai, pourrai, enverrai, et à un seul r dans ferai.'),
    ],
    [
      ['faire le point', b('to review / take stock', 'faire un bilan rapide')],
      ['il faudra', b('it will be necessary', 'futur du verbe falloir')],
      ['recevoir', b('to receive', 'obtenir ce qui a été envoyé')],
      ['envoyer', b('to send', 'faire parvenir à quelqu’un')],
      ['à l’avance', b('in advance', 'avant le moment prévu')],
    ],
  ),

  lesson(
    C,
    3,
    ['time-clauses-and-real-conditions', 'quand-des-que-et-si-au-futur'],
    b('Quand, dès que & si in future sentences', 'Quand, dès que et si au futur'),
    b('Master the French rule that puts futur simple after quand/dès que and présent after si.', 'Maîtriser le futur simple après quand/dès que et le présent après si.'),
    [
      b('Use futur simple (not present!) after quand, lorsque, dès que, and aussitôt que for future events', 'Employer le futur simple (et non le présent) après quand, lorsque, dès que et aussitôt que'),
      b('Keep the présent after conditional si (si tu viens → nous irons)', 'Garder le présent après si conditionnel (si tu viens → nous irons)'),
      b('Write a cohesive future-oriented message combining both future tenses', 'Rédiger un message fluide combinant futur proche, futur simple et clauses temporelles'),
    ],
    13,
    [
      card(
        b('Quand + future vs Si + present', 'Quand + futur contre Si + présent'),
        b(
          'English uses the present after *when* (*When you arrive, call me*), so watch out! Whenever the action is in the future, French requires the **futur simple** after **quand, lorsque, dès que, aussitôt que, tant que**. By contrast, conditional **si** rejects the future and takes the **présent**: *Si tu arrives à midi, nous déjeunerons ensemble.*',
          'En anglais, on utilise le présent après *when*, mais en français, pour un événement à venir, il faut le **futur simple** après **quand, lorsque, dès que, aussitôt que, tant que**. En revanche, le **si** conditionnel refuse le futur et prend le **présent** : *Si tu arrives à midi, nous déjeunerons ensemble.*',
        ),
        {
          table: {
            head: [b('Conjunction', 'Conjonction'), b('Tense inside clause', 'Temps après la conjonction'), b('Example', 'Exemple')],
            rows: [
              ['quand / lorsque', b('Futur simple', 'Futur simple'), 'Quand il sera prêt, nous partirons.'],
              ['dès que / aussitôt que', b('Futur simple', 'Futur simple'), 'Dès que tu auras le code, entre !'],
              ['tant que', b('Futur simple', 'Futur simple'), 'Tant qu’il pleuvra, on restera dedans.'],
              ['si (condition)', b('Présent (never future!)', 'Présent (jamais futur !)'), 'Si tu as faim, je ferai des crêpes.'],
            ],
          },
          ex: [
            ['Aussitôt que j’aurai fini ce rapport, je t’appellerai.', 'As soon as I finish this report, I will call you.'],
            ['Si vous prenez le train de huit heures, vous arriverez avant midi.', 'If you take the eight o’clock train, you will arrive before noon.'],
          ],
        },
      ),
      trap(
        b('Do not mix up si (if) and si (whether)!', 'Ne confondez pas si conditionnel et si interrogatif !'),
        b(
          'Conditional **si** ("if") never takes the future: *Si tu viens demain, je serai ravi.* But after **je ne sais pas si** or **demande-lui si** ("whether"), the future IS completely correct: **Je ne sais pas s’il viendra demain.**',
          'Le **si** de condition (« if ») ne prend jamais le futur : *Si tu viens demain, je serai ravi.* Mais après **je ne sais pas si** ou **demande-lui si** (« whether »), le futur est tout à fait normal : **Je ne sais pas s’il viendra demain.**',
        ),
      ),
      conj(
        'venir',
        FS,
        [
          ['je', 'viendrai'],
          ['tu', 'viendras'],
          ['il / elle', 'viendra'],
          ['nous', 'viendrons'],
          ['vous', 'viendrez'],
          ['ils / elles', 'viendront'],
        ],
        {
          given: [0, 3],
          explain: b('Venir (and tenir, devenir, revenir) builds its future on viendr- / tiendr-.', 'Venir (comme tenir, devenir, revenir) prend le radical viendr-.'),
        },
      ),
      sort(
        b('Sort by which tense belongs right after the starter when talking about tomorrow.', 'Classez selon le temps attendu juste après l’expression pour parler de demain.'),
        [b('+ Futur simple', '+ Futur simple'), b('+ Présent', '+ Présent')],
        [
          ['Quand nous ___ à Lyon…', 0],
          ['Si vous ___ le temps…', 1],
          ['Dès qu’elle ___ prête…', 0],
          ['S’il ___ beau demain…', 1],
          ['Aussitôt que tu ___ ce message…', 0],
          ['Si nous ___ ce train…', 1],
        ],
      ),
      mc(
        P.form,
        ['arrivera', 'arrive', 'va arriver', 'arrivait'],
        {
          fr: 'Dès que ton vol ___ à Orly, envoie-moi un petit message !',
          explain: b('After dès que referring to a future arrival, French requires the futur simple: arrivera.', 'Après dès que pour un fait à venir, on emploie le futur simple : arrivera.'),
        },
      ),
      mc(
        P.form,
        ['avez', 'aurez', 'auriez', 'aviez'],
        {
          fr: 'Si vous ___ besoin d’aide pendant le déménagement, appelez-moi sans hésiter.',
          explain: b('Conditional si ("if") takes the present tense: Si vous avez besoin…', 'Le si de condition prend toujours le présent : Si vous avez besoin…'),
        },
      ),
      gap(
        P.complete,
        'Quand tu ___ (être) à Marseille, tu ___ (voir) la mer depuis le train. Si nous ___ (pouvoir), nous irons dîner sur le Vieux-Port.',
        [['seras'], ['verras'], ['pouvons']],
        {
          choices: [
            ['seras', 'es', 'sera'],
            ['verras', 'vois', 'voiras'],
            ['pouvons', 'pourrons', 'pouvez'],
          ],
          explain: b('Quand + futur simple (seras) → futur simple (verras); conditional si + présent (pouvons).', 'Quand + futur simple (seras) → futur simple (verras) ; si conditionnel + présent (pouvons).'),
        },
      ),
      dlg(
        b('Coordinating a train arrival', 'Organiser l’arrivée à la gare'),
        b('Lucas and Inès confirm timing by message before tomorrow’s trip.', 'Lucas et Inès règlent les détails de l’arrivée avant le voyage de demain.'),
        [['Inès', 'f'], ['Lucas', 'm']],
        [
          [0, 'Je suis presque prête ! Je vais faire ma valise ce soir avant de dormir.', b('I’m almost ready! I’m going to pack tonight before going to sleep.', 'Je suis presque prête ! Je vais faire ma valise ce soir avant de dormir.')],
          [1, {
            options: [
              'Parfait ! Dès que je serai sur le quai demain, je t’enverrai un SMS.',
              'Parfait ! Dès que je suis sur le quai demain, je t’envoie un SMS.',
              'Parfait ! Si je serai sur le quai demain, je t’enverrai un SMS.',
            ],
            explain: b('Dès que + futur simple (serai) paired with futur simple (enverrai).', 'Dès que + futur simple (serai) suivi du futur simple (enverrai).'),
          }],
          [0, 'Super. Et s’il pleut à notre arrivée à Annecy ?', b('Great. And what if it rains when we arrive in Annecy?', 'Super. Et s’il pleut à notre arrivée à Annecy ?')],
          [1, {
            options: [
              'S’il pleut, nous irons d’abord au musée et nous ferons le tour du lac vendredi.',
              'S’il pleuvra, nous allons aller au musée.',
              'Quand il pleut, nous faisons le tour du lac demain.',
            ],
            explain: b('Real condition uses si + présent (s’il pleut) → futur simple (nous irons, nous ferons).', 'Condition réaliste : si + présent (s’il pleut) → futur simple (nous irons, nous ferons).'),
          }],
        ],
      ),
      write(
        b('Write about your upcoming trip or project', 'Présentez votre prochain voyage ou projet'),
        b('Write 40 to 75 words to a friend about something you are going to do soon and a longer-term plan. Include at least one futur proche, two irregular futur simple verbs, and one quand + futur or si + présent clause.', 'Écrivez 40 à 75 mots à un ami sur une action imminente et un projet plus lointain. Utilisez au moins un futur proche, deux verbes irréguliers au futur simple et une phrase avec quand + futur ou si + présent.'),
        40,
        75,
        [
          b('Use futur proche (aller + infinitive) for an immediate plan', 'Employer le futur proche pour une action immédiate'),
          b('Conjugate at least two irregular future verbs accurately (serai, irai, ferai, verrai…)', 'Conjuguer au moins deux verbes irréguliers au futur simple'),
          b('Include quand/dès que + futur simple or si + présent → futur', 'Utiliser quand/dès que + futur simple ou si + présent → futur'),
        ],
        'Ce soir, je vais réserver nos billets pour Lyon ! Dès que j’aurai la confirmation, je t’enverrai l’horaire exact par message. En juillet, nous ferons un grand tour en vélo le long du fleuve et nous verrons aussi nos cousins à Grenoble. Si tu as une semaine libre, viens avec nous !',
        {
          phrases: ['Dès que j’aurai', 'nous ferons', 'nous verrons'],
        },
      ),
    ],
    [
      b('Use futur simple after quand, lorsque, dès que, and aussitôt que when referring to the future.', 'Employez le futur simple après quand, lorsque, dès que et aussitôt que pour parler de l’avenir.'),
      b('Keep conditional si + présent → futur simple (never put futur right after conditional si).', 'Avec le si conditionnel, gardez si + présent → futur simple.'),
      b('After verbs of asking/uncertainty (je ne sais pas si…), future tense is normal.', 'Après je ne sais pas si (« whether »), le futur est tout à fait correct.'),
    ],
    [
      ['dès que', b('as soon as', 'aussitôt que')],
      ['aussitôt que', b('the moment / as soon as', 'immédiatement après que')],
      ['tant que', b('as long as', 'pendant tout le temps où')],
      ['un quai', b('a train platform', 'bord où s’arrête le train')],
      ['je ne sais pas si', b('I do not know whether', 'interrogation indirecte')],
    ],
  ),
];

export default lessons;

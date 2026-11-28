import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Why is “Elle est descendue” right for going downstairs, yet “Elle a descendu les valises” right for carrying the bags down? Six everyday movement verbs—monter, descendre, sortir, rentrer, passer, retourner—flip from être to avoir the moment they take a direct object. Lock in the switch once and for all.',
    'Pourquoi dit-on « Elle est descendue » pour l’escalier, mais « Elle a descendu les valises » pour les bagages ? Six verbes très fréquents — monter, descendre, sortir, rentrer, passer, retourner — passent d’être à avoir dès qu’ils ont un complément d’objet direct (COD). Maîtrisez la règle sans hésiter.',
  ),
  outcomes: [
    b('Use être with subject agreement when monter, descendre, sortir, rentrer, passer, and retourner describe pure movement', 'Employer être avec accord du sujet quand monter, descendre, sortir, rentrer, passer et retourner expriment un déplacement'),
    b('Switch cleanly to avoir when a direct object (COD) follows the verb (j’ai monté la valise, il a sorti le chien)', 'Basculer vers avoir dès qu’un COD suit le verbe (j’ai monté la valise, il a sorti le chien)'),
    b('Spot the prepositional clue: “descendre du train” (être) vs “descendre les poubelles” (avoir)', 'Repérer l’indice prépositionnel : « descendre du train » (être) face à « descendre les poubelles » (avoir)'),
    b('Separate high-frequency passer expressions: passer chez (être), passer du temps / un examen (avoir), se passer (être)', 'Distinguer les sens de passer : passer chez (être), passer un examen / du temps (avoir), se passer (être)'),
  ],
};

const C = 'cj2-etre-vs-avoir-traps';
const PC = b('passé composé', 'passé composé');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['movement-verbs-with-etre', 'verbes-de-mouvement-avec-etre'],
    b('Pure movement with être (no direct object)', 'Déplacement pur avec être (sans COD)'),
    b('Master monter, descendre, sortir, rentrer, passer, and retourner when you simply move from one place to another.', 'Maîtriser monter, descendre, sortir, rentrer, passer et retourner quand ils décrivent un simple déplacement.'),
    [
      b('Use être + subject agreement when no direct object follows the verb', 'Utiliser être + accord du sujet lorsqu’aucun COD ne suit le verbe'),
      b('Remember that places introduced by à, en, de, dans, chez, or par still count as intransitive (être)', 'Retenir qu’un lieu introduit par à, de, dans, chez ou par garde l’auxiliaire être'),
      b('Conjugate monter, descendre, sortir, and rentrer accurately across all subjects', 'Conjuguer monter, descendre, sortir et rentrer au passé composé avec être'),
    ],
    13,
    [
      card(
        b('Move your body? Take être (and agree with the subject!)', 'Vous vous déplacez ? Prenez être (et accordez !)'),
        b(
          'Six everyday movement verbs usually take **être** when they tell **where someone goes** (with **no direct object** after the verb):\n**monter** (*go up*), **descendre** (*go down*), **sortir** (*go out*), **rentrer** (*go home / come back in*), **passer** (*drop by / pass through*), **retourner** (*go back*).\n\nBecause they take **être**, the participle agrees with the subject: `Elle est montée au troisième étage`, `Ils sont sortis à vingt heures`, `Elles sont rentrées tard`.\nImportant: a **preposition** (`au deuxième`, `du bus`, `chez Paul`, `par Lyon`) introduces a *place*, NOT a direct object—so it STILL takes **être**!',
          'Six verbes très courants prennent **être** quand ils décrivent le **déplacement du sujet** (sans **COD** après le verbe) :\n**monter**, **descendre**, **sortir**, **rentrer**, **passer**, **retourner**.\n\nAvec **être**, le participe s’accorde au sujet : `Elle est montée au 3e étage`, `Ils sont sortis ensemble`, `Elles sont rentrées tard`.\nAttention : un lieu introduit par une **préposition** (`au 2e`, `du train`, `chez Paul`, `par ici`) n’est PAS un COD — on garde donc **être** !',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Intransitive example (être)', 'Déplacement pur (être)'), b('Clue', 'Indice')],
            rows: [
              ['monter', 'Elle est montée à pied.', b('No object / preposition à', 'Pas de COD')],
              ['descendre', 'Il est descendu à la station Gare.', b('Preposition à (where)', 'Préposition de lieu à')],
              ['sortir', 'Elles sont sorties sans manteau.', b('Preposition sans / no object', 'Aucun COD')],
              ['rentrer', 'Nous sommes rentrés chez nous.', b('Preposition chez (where)', 'Préposition chez')],
              ['passer', 'Je suis passé(e) par le parc.', b('Preposition par (via)', 'Préposition par')],
              ['retourner', 'Vous êtes retournés à Nice.', b('Preposition à (where)', 'Préposition à')],
            ],
          },
          ex: [
            ['Julie est descendue à l’arrêt Opéra et elle est montée dans le bus 21.', 'Julie got off at the Opéra stop and got onto bus 21.'],
            ['Mes parents sont retournés en Bretagne ce week-end.', 'My parents went back to Brittany this weekend.'],
          ],
        },
      ),
      tip(
        b('A preposition after the verb is your green light for être!', 'Une préposition après le verbe = feu vert pour être !'),
        b(
          'See words like **à, au, à la, de, du, dans, sur, chez, par, vers** right after the verb? Then there is NO direct object—keep **être**! Example: `Elle est descendue du train` (`du` = preposition → **être**!), `Ils sont montés dans l’avion` (`dans` = preposition → **être**!).',
          'Vous voyez **à, au, de, du, dans, sur, chez, par, vers** juste après le verbe ? Ce n’est pas un COD : gardez **être** ! Exemple : `Elle est descendue du train` (`du` = préposition → **être** !), `Ils sont montés dans le bus` (`dans` = préposition → **être** !).',
        ),
      ),
      flash(
        b('Six movement verbs with être', 'Six verbes de déplacement avec être'),
        [
          ['elle est montée', b('she went up / got on', 'déplacement vers le haut')],
          ['elle est descendue', b('she went down / got off', 'déplacement vers le bas')],
          ['elle est sortie', b('she went out', 'aller à l’extérieur')],
          ['elle est rentrée', b('she came home / went back inside', 'revenir chez soi ou à l’intérieur')],
          ['elle est passée (chez / par)', b('she stopped by / passed through', 'venir brièvement ou traverser')],
        ],
      ),
      conj('monter', PC, [
        ['il', 'est monté'],
        ['elle', 'est montée'],
        ['nous (Tom et moi)', 'sommes montés'],
        ['vous (Léa et Ana)', 'êtes montées'],
        ['ils', 'sont montés'],
        ['elles', 'sont montées'],
      ], { given: [0] }),
      conj('sortir', PC, [
        ['je (Tom)', 'suis sorti'],
        ['tu (Léa)', 'es sortie'],
        ['elle', 'est sortie'],
        ['nous (Luc et moi)', 'sommes sortis'],
        ['vous (Inès et Zoé)', 'êtes sorties'],
        ['elles', 'sont sorties'],
      ], { given: [0] }),
      mc(
        P.form,
        ['est descendue', 'a descendu', 'est descendu', 'a descendue'],
        {
          fr: 'Ce matin, ma sœur ___ du métro à Bastille.',
          explain: b('Descendre du métro names a place with preposition du (not a COD), so use être + feminine agreement: est descendue.', 'Descendre du métro comporte la préposition du (pas de COD) : auxiliaire être et accord féminin → est descendue.'),
        },
      ),
      gap(
        P.complete,
        'Hier soir, Claire ___ (sortir) avec ses collègues, puis elle ___ (rentrer) chez elle vers minuit. Ce matin, nous ___ (passer, Paul et moi) devant sa porte et elle ___ (descendre) en pyjama !',
        [['est sortie'], ['est rentrée'], ['sommes passés'], ['est descendue']],
        {
          strict: true,
          choices: [
            ['est sortie', 'a sorti'],
            ['est rentrée', 'a rentré'],
            ['sommes passés', 'avons passé'],
            ['est descendue', 'a descendu'],
          ],
          explain: b('All four describe pure movement with prepositions (avec, chez, devant) or no object, so all take être + subject agreement.', 'Tous expriment un déplacement sans COD : auxiliaire être + accord avec le sujet.'),
        },
      ),
      ord(
        P.order,
        'Les touristes sont montés tout en haut de la tour avant la pluie.',
        {
          tr: 'The tourists climbed right to the top of the tower before the rain.',
          extra: ['ont'],
          explain: b('No direct object after montés → sont montés (masculine plural agreement).', 'Pas de COD après monter → sont montés.'),
        },
      ),
      pairs(
        P.match,
        [
          ['elle est montée dans le train', b('she got onto the train', 'elle a pris le train')],
          ['elles sont sorties tôt', b('they went out early', 'elles ont quitté la maison tôt')],
          ['je suis passé chez toi', b('I stopped by your place', 'je suis venu brièvement chez toi')],
          ['ils sont retournés à Rome', b('they went back to Rome', 'ils sont revenus à Rome')],
        ],
      ),
    ],
    [
      b('Pure movement without a direct object uses être + subject agreement: elle est montée, ils sont sortis.', 'Le déplacement pur sans COD prend être avec accord du sujet : elle est montée, ils sont sortis.'),
      b('Prepositions of place (à, de/du, dans, chez, par) do NOT count as direct objects: keep être!', 'Une préposition de lieu (à, du, dans, chez, par) n’est pas un COD : gardez être !'),
      b('Always check subject gender and number when using être.', 'Vérifiez toujours le genre et le nombre du sujet avec être.'),
    ],
    [
      ['un arrêt', b('a bus / tram stop', 'lieu où s’arrête le bus ou le tram')],
      ['tout en haut de', b('right at the top of', 'au sommet de')],
      ['à pied', b('on foot', 'en marchant')],
      ['chez soi', b('at home, one’s place', 'à son domicile')],
    ],
  ),

  lesson(
    C,
    2,
    ['transitive-switch-to-avoir', 'bascule-vers-avoir-avec-cod'],
    b('The switch to avoir: direct objects (COD)', 'La bascule vers avoir : quand il y a un COD'),
    b('Ask “quoi ?” or “qui ?” after the verb: whenever a direct object answers, switch immediately to avoir!', 'Posez la question « quoi ? » ou « qui ? » après le verbe : dès qu’un COD répond, passez à avoir !'),
    [
      b('Switch all six verbs to avoir when followed by a direct object (j’ai monté la valise, j’ai sorti le chien)', 'Basculer vers avoir dès qu’un COD suit le verbe (j’ai monté la valise, j’ai sorti le chien)'),
      b('Keep the past participle invariable with avoir when the COD follows the verb (elle a monté les sacs)', 'Laisser le participe invariable avec avoir quand le COD est placé après le verbe'),
      b('Use everyday transitive pairs fluently (descendre les escaliers / la poubelle, rentrer la voiture, passer un examen)', 'Employer les expressions courantes avec COD (descendre les escaliers, rentrer la voiture, passer un examen)'),
    ],
    13,
    [
      card(
        b('Ask « quoi ? » after the verb → Direct Object → AVOIR!', 'Posez la question « quoi ? » → COD → AVOIR !'),
        b(
          'Whenever **monter, descendre, sortir, rentrer, passer, retourner** act **on something or someone** (answering **quoi ?** or **qui ?** with NO preposition in between), they become **transitive** and immediately switch to **avoir**!\n- **monter quoi ?** → `J’ai monté la valise au grenier.` (*I carried the suitcase up*)\n- **descendre quoi ?** → `Elle a descendu les poubelles` / `Nous avons descendu les escaliers.` (*took down / walked down the stairs*)\n- **sortir quoi ?** → `Tu as sorti le chien ?` (*took the dog out*)\n- **rentrer quoi ?** → `Il a rentré la voiture au garage.` (*brought the car in*)\n- **passer quoi ?** → `J’ai passé un bon week-end` / `Elle a passé le bac.` (*spent time / took an exam*)\n- **retourner quoi ?** → `J’ai retourné la crêpe.` (*flipped the crêpe*)',
          'Dès que **monter, descendre, sortir, rentrer, passer, retourner** portent **sur une chose ou un être** (réponse directe à **quoi ?** ou **qui ?** sans préposition), ils deviennent **transitifs** et prennent **avoir** !\n- `J’ai monté la valise` (monté **quoi** ? la valise)\n- `Elle a descendu les escaliers` / `les poubelles` (descendu **quoi** ?)\n- `Tu as sorti le chien ?` (sorti **qui/quoi** ? le chien)\n- `Il a rentré les chaises` (rentré **quoi** ? les chaises)\n- `Nous avons passé un examen` / `deux heures` (passé **quoi** ?)\n- `J’ai retourné la carte` (retourné **quoi** ? la carte)',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('With être (movement)', 'Avec être (déplacement)'), b('With avoir (verb + COD)', 'Avec avoir (verbe + COD)')],
            rows: [
              ['monter', 'Elle est montée en haut.', 'Elle a monté les cartons.'],
              ['descendre', 'Il est descendu à la cave.', 'Il a descendu les escaliers.'],
              ['sortir', 'Elles sont sorties hier.', 'Elles ont sorti les vélos.'],
              ['rentrer', 'Je suis rentré(e) tôt.', 'J’ai rentré la voiture.'],
              ['passer', 'Tu es passé(e) me voir.', 'Tu as passé une bonne soirée.'],
              ['retourner', 'Nous sommes retournés à Lyon.', 'Nous avons retourné le matelas.'],
            ],
          },
          ex: [
            ['Julie a descendu les escaliers en courant, puis elle est sortie dans la rue.', 'Julie ran down the stairs, then went out into the street.'],
            ['Tu as déjà passé ton permis ou tu le passes le mois prochain ?', 'Have you already taken your driving test or are you taking it next month?'],
          ],
        },
      ),
      trap(
        b('Classic trap: « descendre les escaliers » vs « descendre à la cave »!', 'Piège classique : « descendre les escaliers » vs « descendre à la cave » !'),
        b(
          'Even though walking down stairs feels like movement, **les escaliers** has NO preposition before it (*descendre quoi ? les escaliers* = COD)! So standard French says **J’ai descendu les escaliers** (or **J’ai monté l’escalier**) with **avoir**! In contrast, **Je suis descendu(e) par l’escalier** uses the preposition `par` → **être**.',
          'Même s’il s’agit d’un trajet à pied, **les escaliers** est un COD direct sans préposition (*descendre quoi ?*) : on dit donc **J’ai descendu les escaliers** (avec **avoir**). Si vous ajoutez la préposition `par`, on revient à **être** : **Je suis descendu(e) par l’escalier**.',
        ),
      ),
      mc(
        P.form,
        ['a sorti', 'est sortie', 'est sorti', 'a sortie'],
        {
          fr: 'Avant de partir travailler, Nora ___ le chien dans le jardin.',
          explain: b('Sortir qui/quoi ? le chien (direct object) → auxiliary avoir with no subject agreement: a sorti.', 'Sortir le chien comporte un COD : auxiliaire avoir et participe invariable → a sorti.'),
        },
      ),
      sort(
        b('Sort each sentence by auxiliary: être or avoir?', 'Classez chaque phrase : auxiliaire être ou avoir ?'),
        [b('Takes être', 'Prend être'), b('Takes avoir', 'Prend avoir')],
        [
          ['Elle ___ montée au 4e étage.', 0],
          ['Elle ___ monté les courses.', 1],
          ['Nous ___ sorti les vélos du garage.', 1],
          ['Nous ___ sortis dîner au restaurant.', 0],
          ['Tu ___ rentré le linge avant la pluie ?', 1],
          ['Tu ___ rentré très tard hier soir ?', 0],
        ],
      ),
      gap(
        P.complete,
        'Ce matin, Paul ___ (descendre) la poubelle, puis il ___ (monter) chercher son manteau et il ___ (passer) une excellente journée au bureau. Le soir, sa sœur et lui ___ (rentrer) les chaises du balcon.',
        [['a descendu'], ['est monté'], ['a passé'], ['ont rentré']],
        {
          strict: true,
          choices: [
            ['a descendu', 'est descendu'],
            ['est monté', 'a monté'],
            ['a passé', 'est passé'],
            ['ont rentré', 'sont rentrés'],
          ],
          explain: b('descendu la poubelle (COD → avoir); est monté chercher (no COD → être); a passé une journée (COD → avoir); ont rentré les chaises (COD → avoir).', 'a descendu la poubelle (COD) ; est monté chercher (déplacement) ; a passé une journée (COD) ; ont rentré les chaises (COD).'),
        },
      ),
      pairs(
        P.match,
        [
          ['j’ai passé l’examen', b('I took / sat the exam', 'passer un examen (avoir)')],
          ['je suis passé devant la gare', b('I walked/drove past the station', 'passer devant un lieu (être)')],
          ['elle a retourné la crêpe', b('she flipped the crêpe over', 'retourner un objet (avoir)')],
          ['elle est retournée au musée', b('she went back to the museum', 'revenir dans un lieu (être)')],
        ],
      ),
      ord(
        P.order,
        'Nous avons monté toutes les valises et nous sommes descendus au jardin.',
        {
          tr: 'We carried all the suitcases up and went down to the garden.',
          extra: ['sommes montés'],
          explain: b('monté toutes les valises has a COD → avons monté; descendus au jardin has preposition au → sommes descendus.', 'monté toutes les valises a un COD → avons monté ; descendus au jardin → sommes descendus.'),
        },
      ),
      dlg(
        b('Moving into a new flat', 'Emménagement dans un nouvel appartement'),
        b('Two friends unpack after carrying boxes upstairs.', 'Deux amis font le point après avoir monté les cartons du déménagement.'),
        [['Hugo', 'm'], ['Samira', 'f']],
        [
          [0, 'Ouf ! Quelle matinée ! Tu as déjà monté tous tes livres au troisième ?', 'Phew! What a morning! Have you already carried all your books up to the third floor?'],
          [1, {
            options: [
              'Oui, j’ai monté les derniers cartons il y a dix minutes, et ensuite je suis descendue acheter de l’eau.',
              'Oui, je suis montée les derniers cartons, et ensuite j’ai descendu acheter de l’eau.',
              'Oui, j’ai monté les derniers cartons et j’ai descendu à la boulangerie.',
            ],
            explain: b('monté les derniers cartons (COD → avoir); descendue acheter (no COD → être + feminine agreement).', 'monté les derniers cartons (COD → avoir) ; descendue acheter (déplacement → être + accord).'),
          }],
          [0, 'Super ! Moi, j’ai aussi sorti les vieux journaux et j’ai rentré la plante sur le rebord.', 'Great! I also took out the old newspapers and brought the plant inside from the ledge.'],
          [1, {
            options: [
              'Merci ! On a passé une matinée sportive, mais ce soir on sort fêter notre nouveau salon !',
              'Merci ! On est passés une matinée sportive !',
              'Merci ! On est sorti les vieux journaux.',
            ],
            explain: b('passer une matinée has a direct object (une matinée) → On a passé.', 'passer une matinée comporte un COD → On a passé.'),
          }],
        ],
      ),
      mc(
        P.best,
        [
          'avez passé',
          'êtes passés',
          'êtes passé',
          'avez passés',
        ],
        {
          fr: 'Alors, vous ___ de bonnes vacances en Bretagne ?',
          explain: b('Passer de bonnes vacances takes a direct object (de bonnes vacances), so use avoir without subject agreement: vous avez passé.', 'Passer de bonnes vacances comporte un COD : on emploie avoir sans accord → vous avez passé.'),
        },
      ),
    ],
    [
      b('If a direct object (answering quoi ? / qui ?) follows the verb, switch immediately to avoir: j’ai monté la valise, j’ai sorti le chien.', 'Si un COD (réponse à quoi ? / qui ?) suit le verbe, passez à avoir : j’ai monté la valise, j’ai sorti le chien.'),
      b('Remember “avoir + les escaliers” (j’ai descendu les escaliers) vs “être + par l’escalier”.', 'Retenez « j’ai descendu les escaliers » (COD → avoir) face à « je suis descendu(e) par l’escalier » (préposition → être).'),
      b('Passer un examen / du temps / de bonnes vacances ALWAYS takes avoir.', 'Passer un examen, du temps ou de bonnes vacances prend toujours avoir.'),
    ],
    [
      ['une poubelle', b('a rubbish bin / trash bag', 'sac ou récipient pour les ordures')],
      ['un carton', b('a moving box, cardboard box', 'boîte en carton pour ranger ou déménager')],
      ['passer un examen', b('to take / sit an exam (NOT necessarily pass!)', 'se présenter à une épreuve (avec avoir)')],
      ['retourner une crêpe', b('to flip a crêpe', 'tourner une crêpe de l’autre côté')],
    ],
  ),

  lesson(
    C,
    3,
    ['subtle-meanings-passer-rentrer-descendre', 'nuances-passer-rentrer-descendre-au-passe'],
    b('Passer, se passer, descendre & rentrer in real stories', 'Nuances de passer, se passer, descendre et rentrer au passé'),
    b('Tell a smooth past story without tripping over passer chez vs passer du temps vs se passer or descendre de vs descendre.', 'Raconter sa journée au passé sans confondre passer chez, passer du temps et se passer, ni descendre de et descendre.'),
    [
      b('Separate all three uses of passer in the past (passer chez = être, passer un moment = avoir, se passer = être)', 'Distinguer les trois emplois de passer au passé (passer chez = être, passer un moment = avoir, se passer = être)'),
      b('Distinguish descendre de (get off a train/bus → être) from descendre + object (carry down → avoir)', 'Distinguer descendre de (quitter un transport → être) et descendre + objet (porter en bas → avoir)'),
      b('Write a lively short story combining être movement verbs and avoir transitive verbs accurately', 'Rédiger un bref récit combinant correctement les deux auxiliaires'),
    ],
    13,
    [
      card(
        b('Three faces of passer — and two sneaky lookalikes!', 'Trois visages de passer — et deux faux amis à surveiller !'),
        b(
          'Even advanced learners pause on **passer**. Here is the complete map:\n1. **passer + place preposition (`chez, devant, par`)** = *drop by / pass through* → **être** (`Elle est passée chez le boulanger`).\n2. **passer + time / test / noun (`une heure, des vacances, un entretien, un appel`)** = *spend / sit / make* → **avoir** (`Nous avons passé trois jours à Nice`).\n3. **se passer** (*to happen / go well or badly*) = pronominal → **être** (`Comment ça s’est passé ? — Ça s’est très bien passé !`).\n\nAlso watch:\n- **Passer un examen** means **to sit/take** an exam—NOT to pass it! (*To pass* an exam is **réussir un examen**.)\n- **Rentrer chez soi** (*go home*) takes **être**, whereas **rentrer une plante / la voiture** (*bring inside*) takes **avoir**.',
          'Voici la carte complète de **passer** au passé composé :\n1. **passer + lieu (`chez, devant, par`)** → **être** (`Elle est passée chez moi`).\n2. **passer + durée / épreuve / objet (`une heure, un examen, le sel`)** → **avoir** (`J’ai passé un bon week-end`, `Elle a passé le bac`).\n3. **se passer** (*arriver, se dérouler*) → pronominal, donc **être** (`Tout s’est très bien passé !`).\n\nEt deux nuances utiles :\n- **Passer un examen** signifie *se présenter à l’épreuve* (le succès se dit **réussir un examen**).\n- **Descendre du train** (*quitter le wagon*) prend **être** ; **descendre sa valise** (*la porter sur le quai*) prend **avoir**.',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Auxiliary', 'Auxiliaire'), b('Meaning', 'Sens')],
            rows: [
              ['passer chez un ami', 'être', b('to drop by a friend’s place', 'rendre une brève visite')],
              ['passer deux heures à lire', 'avoir', b('to spend two hours reading', 'employer son temps à lire')],
              ['ça s’est bien passé', 'être', b('it went well', 'cela s’est déroulé sans problème')],
              ['descendre du train', 'être', b('to get off the train', 'quitter le train')],
              ['descendre le sac du train', 'avoir', b('to take the bag down from the train', 'porter le sac vers le bas')],
            ],
          },
          ex: [
            ['Tout s’est bien passé : j’ai passé mon entretien, puis je suis passé chez ma sœur.', 'Everything went well: I had my interview, then I dropped by my sister’s.'],
            ['Quand elle est descendue du bus, elle a tout de suite sorti son parapluie.', 'When she got off the bus, she immediately took out her umbrella.'],
          ],
        },
      ),
      trap(
        b('Don’t confuse « tout s’est bien passé » with « j’ai passé un bon moment »!', 'Ne confondez pas « ça s’est bien passé » et « j’ai passé… » !'),
        b(
          'When there is **no s’** and **a noun follows** (`un bon moment`, `trois jours`, `l’examen`), use **avoir**: **J’ai passé une super soirée**. When you use **se passer** (*how did it go?*), use **être**: **La soirée s’est bien passée**!',
          'Sans **se** et avec un COD (`une soirée`, `deux jours`, `un examen`), utilisez **avoir** : **J’ai passé une belle soirée**. Avec le pronominal **se passer**, utilisez **être** : **La soirée s’est bien passée** !',
        ),
      ),
      mc(
        P.best,
        [
          's’est très bien passé',
          'a très bien passé',
          'est très bien passée',
          'a très bien passée',
        ],
        {
          fr: 'Alors, ton entretien d’hier ? Comment ça ___ ?',
          explain: b('With ça (= cela), se passer ("to go / happen") takes être and masculine singular agreement: ça s’est très bien passé.', 'Avec ça, le verbe pronominal se passer prend être au masculin singulier : ça s’est très bien passé.'),
        },
      ),
      sort(
        b('Sort each phrase into its exact auxiliary: être or avoir.', 'Classez chaque tournure selon son auxiliaire au passé composé.'),
        [b('Uses être', 'Prend être'), b('Uses avoir', 'Prend avoir')],
        [
          ['La réunion ___ bien passée (se passer).', 0],
          ['Nous ___ passé trois jours à Marseille.', 1],
          ['Elle ___ descendue du TGV à midi.', 0],
          ['Elle ___ descendu sa valise sur le quai.', 1],
          ['Je ___ passé devant chez toi ce matin.', 0],
          ['Tu ___ passé le sel à ton voisin ?', 1],
        ],
      ),
      gap(
        P.complete,
        'Hier, Nina ___ (passer) son examen de français le matin. Heureusement, tout ___ (se passer) à merveille ! À midi, elle ___ (descendre) du tramway et elle ___ (passer) une heure au parc avant de rentrer.',
        [['a passé'], ['s’est passé'], ['est descendue'], ['a passé']],
        {
          strict: true,
          choices: [
            ['a passé', 'est passée'],
            ['s’est passé', 'a passé'],
            ['est descendue', 'a descendu'],
            ['a passé', 'est passée'],
          ],
          explain: b('a passé son examen (COD → avoir); tout s’est passé (pronominal → être); est descendue du tramway (movement + du → être + fem.); a passé une heure (COD → avoir).', 'a passé son examen (COD → avoir) ; tout s’est passé (pronominal → être) ; est descendue du tramway (être + accord) ; a passé une heure (COD → avoir).'),
        },
      ),
      ord(
        P.order,
        'Je suis descendu du train et j’ai tout de suite sorti mon billet.',
        {
          tr: 'I got off the train and immediately took out my ticket.',
          extra: ['suis sorti'],
          explain: b('descendu du train (preposition du → être); sorti mon billet (COD mon billet → avoir).', 'descendu du train (préposition du → être) ; sorti mon billet (COD → avoir).'),
        },
      ),
      pairs(
        P.match,
        [
          ['J’ai passé l’examen.', b('I took / sat the exam.', 'Je me suis présenté à l’épreuve.')],
          ['J’ai réussi l’examen.', b('I passed the exam.', 'J’ai obtenu mon diplôme / ma note.')],
          ['Ça s’est mal passé.', b('It went badly.', 'L’événement s’est mal déroulé.')],
          ['Elle est passée chez la fleuriste.', b('She stopped by the florist’s.', 'Elle a fait un arrêt chez la fleuriste.')],
        ],
      ),
      dlg(
        b('Back from a weekend trip', 'Retour d’un week-end'),
        b('Yanis tells Emma how his train journey and family visit went.', 'Yanis raconte à Emma son trajet en train et son week-end en famille.'),
        [['Emma', 'f'], ['Yanis', 'm']],
        [
          [0, 'Salut Yanis ! Alors, comment s’est passé ton week-end à Bordeaux ?', 'Hi Yanis! So how did your weekend in Bordeaux go?'],
          [1, {
            options: [
              'Franchement, ça s’est super bien passé ! Nous avons passé deux jours au soleil et je suis même passé voir mon cousin.',
              'Franchement, ça a super bien passé ! Nous sommes passés deux jours au soleil.',
              'Franchement, j’ai passé voir mon cousin.',
            ],
            explain: b('ça s’est passé (se passer → être), nous avons passé deux jours (COD → avoir), je suis passé voir (+ place/person → être).', 'ça s’est passé (être), nous avons passé deux jours (avoir), je suis passé voir (être).'),
          }],
          [0, 'Génial ! Et le retour en train ce matin, pas trop chargé ?', 'Awesome! And the train ride back this morning, not too busy?'],
          [1, {
            options: [
              'Un peu ! Quand je suis descendu du train, j’ai monté ma grosse valise seul dans les escaliers : quel sport !',
              'Quand j’ai descendu du train, je suis monté ma grosse valise !',
              'Quand je suis descendu les escaliers du quai, je suis monté la valise.',
            ],
            explain: b('descendu du train (preposition du → être); monté ma grosse valise (COD → avoir).', 'descendu du train (préposition → être) ; monté ma valise (COD → avoir).'),
          }],
        ],
      ),
      write(
        b('Write a past-tense mini-story with both auxiliaries (30–55 words)', 'Racontez un court récit au passé avec être et avoir (30–55 mots)'),
        b('Write 3–4 sentences (30–55 words) in the passé composé using at least three of these tricky verbs—showing BOTH an être use (pure movement or se passer) and an avoir use (with a direct object like une valise, les poubelles, le chien, un examen, or du temps).', 'Écrivez 3 à 4 phrases (30–55 mots) au passé composé en utilisant au moins trois des verbes vus ici, avec AU MOINS un emploi avec être (déplacement ou se passer) et un emploi avec avoir (suivi d’un COD comme une valise, le chien, un examen ou du temps).'),
        30,
        55,
        [
          b('Include at least one être verb (e.g. est monté(e), est descendu(e) du…, est passé(e) chez, or s’est passé)', 'Inclure au moins un emploi avec être et le bon accord'),
          b('Include at least one transitive avoir use (e.g. a monté la valise, a sorti le chien, a passé du temps)', 'Inclure au moins un emploi transitif avec avoir + COD'),
          b('Keep tenses and past participles consistent across the story', 'Garder des participes passés exacts tout au long du récit'),
        ],
        'Samedi matin, j’ai sorti le chien très tôt, puis je suis passée chez ma grand-mère. Elle m’a demandé de l’aider, alors j’ai descendu ses vieux cartons à la cave. Ensuite, nous avons passé une très belle journée ensemble : tout s’est parfaitement passé !',
        { phrases: ['j’ai sorti le chien', 'je suis passée chez', 'j’ai descendu ses vieux cartons', 'nous avons passé', 's’est parfaitement passé'] },
      ),
    ],
    [
      b('passer chez / devant / par takes être; passer + duration / test / noun takes avoir; se passer takes être.', 'passer chez / devant / par prend être ; passer + durée / examen / objet prend avoir ; se passer prend être.'),
      b('descendre du train/bus takes être (preposition du); descendre la valise/les escaliers takes avoir (direct object).', 'descendre du train/bus prend être (préposition du) ; descendre la valise/les escaliers prend avoir (COD).'),
      b('To say “I passed the exam”, use j’ai réussi l’examen (j’ai passé l’examen means I took/sat it).', 'Pour dire « réussir », dites j’ai réussi l’examen (j’ai passé l’examen signifie seulement qu’on s’y est présenté).'),
    ],
    [
      ['se passer', b('to happen, take place, go (well/badly)', 'se dérouler, avoir lieu')],
      ['réussir un examen', b('to pass an exam', 'être reçu à une épreuve')],
      ['un quai', b('a train platform', 'bord où s’arrête le train')],
      ['à merveille', b('wonderfully, marvellously', 'très bien, parfaitement')],
    ],
  ),
];

export default lessons;

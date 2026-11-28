import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Four everyday irregular verbs—boire, voir, croire, and recevoir—appear in cafés, plans, and conversations all day long. Once you spot their stem rhythms (je bois / nous buvons / ils boivent and je reçois / nous recevons / ils reçoivent), you conjugate them cleanly without memorizing random lists.',
    'Boire, voir, croire et recevoir reviennent sans cesse au café, au travail et entre amis. En repérant leurs rythmes simples (je bois / nous buvons / ils boivent, je reçois / nous recevons / ils reçoivent), vous les conjuguez naturellement dès le niveau A1.',
  ),
  outcomes: [
    b('Master the three-stem pattern of boire and recevoir—including the cedilla ç in je reçois', 'Maîtriser les trois radicaux de boire et recevoir, sans oublier la cédille ç dans je reçois'),
    b('Conjugate voir and croire smoothly using the y/i switch (nous voyons vs ils voient)', 'Conjuguer voir et croire avec aisance grâce à l’alternance y/i (nous voyons / ils voient)'),
    b('Use croire en vs croire à vs croire que and daily expressions with boire and voir', 'Employer croire que, se voir et les expressions courantes avec boire, voir et recevoir'),
    b('Recognize their crisp past participles (bu, vu, cru, reçu) in short everyday exchanges', 'Reconnaître leurs participes passés courts (bu, vu, cru, reçu) dans des échanges courants'),
  ],
};

const C = 'cj2-boire-voir-croire';
const PRESENT = b('présent', 'présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['boire-and-recevoir-three-stems', 'boire-et-recevoir-trois-radicaux'],
    b('Boire & recevoir: the three-stem rhythm', 'Boire et recevoir : le rythme à trois radicaux'),
    b('Learn why boire and recevoir change their vowel between je/tu/il, nous/vous, and ils/elles.', 'Comprendre l’alternance des trois radicaux dans boire et recevoir au présent.'),
    [
      b('Conjugate boire cleanly across all six persons (bois, buvons, boivent)', 'Conjuguer boire sans hésiter à toutes les personnes (bois, buvons, boivent)'),
      b('Conjugate recevoir with the right cedilla ç (reçois, recevons, reçoivent)', 'Conjuguer recevoir avec la cédille ç aux bonnes personnes (reçois, recevons, reçoivent)'),
      b('Recognize related -cevoir verbs like apercevoir and décevoir', 'Reconnaître les verbes de la même famille : apercevoir et décevoir'),
    ],
    13,
    [
      card(
        b('Three groups of persons, three stem sounds', 'Trois groupes de personnes, trois sons de radical'),
        b(
          '**Boire** (to drink) and **recevoir** (to receive) share a handy **1-2-3 stem rhythm**:\n1. **Singular (`je, tu, il/elle`)**: short **oi** stem → `je bois, tu bois, il boit` / `je reçois, tu reçois, il reçoit`.\n2. **Nous & vous**: weaker **u / e** stem → `nous buvons, vous buvez` / `nous recevons, vous recevez` (Notice **no cedilla** before `e`!).\n3. **Ils / elles**: strong **oi + v** stem → `ils boivent`, `ils reçoivent`!\n\nEvery verb ending in **-cevoir** (like **apercevoir** = to glimpse, **décevoir** = to disappoint) copies **recevoir** exactly.',
          '**Boire** et **recevoir** suivent un rythme clair à **trois radicaux** :\n1. **Singulier (`je, tu, il/elle`)** : radical en **oi** → `je bois, tu bois, il boit` / `je reçois, tu reçois, il reçoit`.\n2. **Nous et vous** : radical différent (`buv-` / `recev-`) → `nous buvons, vous buvez` / `nous recevons, vous recevez` (sans cédille devant **e** !).\n3. **Ils / elles** : retour à **oi + v** → `ils boivent`, `ils reçoivent` !\n\nLes verbes en **-cevoir** (**apercevoir**, **décevoir**) suivent exactement le modèle de **recevoir**.',
        ),
        {
          table: {
            head: ['', 'boire', 'recevoir', 'apercevoir'],
            rows: [
              ['je / j’', 'bois', 'reçois', 'aperçois'],
              ['tu', 'bois', 'reçois', 'aperçois'],
              ['il / elle / on', 'boit', 'reçoit', 'aperçoit'],
              ['nous', 'buvons', 'recevons', 'apercevons'],
              ['vous', 'buvez', 'recevez', 'apercevez'],
              ['ils / elles', 'boivent', 'reçoivent', 'aperçoivent'],
            ],
          },
          ex: [
            ['Le matin, je bois un café, mais mes parents boivent du thé.', 'In the morning, I drink coffee, but my parents drink tea.'],
            ['Nous recevons souvent nos amis le vendredi soir.', 'We often host / receive our friends on Friday nights.'],
          ],
        },
      ),
      trap(
        b('When does recevoir need ç?', 'Quand mettre la cédille ç dans recevoir ?'),
        b(
          'Use **ç** ONLY before **o** (and **u** in the past participle `reçu`): **je reçois, tu reçois, il reçoit, ils reçoivent**. With **nous** and **vous**, the letter after **c** is an **e**, so **c** already sounds like [s]—NEVER write « nous reçoivons » or « nous reçevons »! Write **nous recevons, vous recevez**.',
          'Mettez **ç** uniquement devant **o** (et devant **u** dans `reçu`) : **je reçois, tu reçois, il reçoit, ils reçoivent**. Avec **nous** et **vous**, la lettre qui suit **c** est un **e** : on écrit donc **nous recevons, vous recevez**, jamais « reçevons » ni « reçoivons » !',
        ),
      ),
      flash(
        b('Core forms of boire & recevoir', 'Formes clés de boire et recevoir'),
        [
          ['je bois / nous buvons / ils boivent', b('I drink / we drink / they drink', 'boire au présent')],
          ['je reçois / nous recevons / ils reçoivent', b('I receive / we receive / they receive', 'recevoir au présent')],
          ['il reçoit un colis', b('he receives a parcel', 'recevoir un colis')],
          ['elles boivent de l’eau', b('they (f.) drink water', 'boire de l’eau')],
          ['j’aperçois le train', b('I catch sight of the train', 'apercevoir le train')],
        ],
      ),
      conj('boire', PRESENT, [
        ['je', 'bois'],
        ['tu', 'bois'],
        ['il / elle', 'boit'],
        ['nous', 'buvons'],
        ['vous', 'buvez'],
        ['ils / elles', 'boivent'],
      ], { given: [0] }),
      conj('recevoir', PRESENT, [
        ['je', 'reçois'],
        ['tu', 'reçois'],
        ['il / elle', 'reçoit'],
        ['nous', 'recevons'],
        ['vous', 'recevez'],
        ['ils / elles', 'reçoivent'],
      ], { given: [0] }),
      mc(
        P.form,
        ['boivent', 'buvent', 'boient', 'boivont'],
        {
          fr: 'Après le match, les joueurs ___ beaucoup d’eau.',
          explain: b('With ils/elles, boire uses the strong stem boiv- + -ent: ils boivent.', 'Avec ils/elles, boire prend le radical boiv- + -ent : ils boivent.'),
        },
      ),
      gap(
        P.complete,
        'Chaque matin, je ___ (boire) un jus d’orange et je ___ (recevoir) mes messages. À midi, nous ___ (boire) de l’eau gazeuse et nous ___ (recevoir) parfois des clients au bureau.',
        [['bois'], ['reçois'], ['buvons'], ['recevons']],
        {
          strict: true,
          choices: [
            ['bois', 'boit'],
            ['reçois', 'recois'],
            ['buvons', 'boivons'],
            ['recevons', 'reçoivons'],
          ],
          explain: b('je bois, je reçois (with ç), nous buvons, nous recevons (no ç before e!).', 'je bois, je reçois (cédille devant o), nous buvons, nous recevons (sans cédille devant e).'),
        },
      ),
      ord(
        P.order,
        'Mes cousins reçoivent souvent des amis et boivent du thé à la menthe.',
        {
          tr: 'My cousins often host friends and drink mint tea.',
          extra: ['buvent'],
          explain: b('Plural subject mes cousins takes reçoivent and boivent.', 'Le sujet pluriel mes cousins appelle reçoivent et boivent.'),
        },
      ),
      dlg(
        b('At a lively café terrace', 'En terrasse au café'),
        b('A waiter takes orders from you and your friends.', 'Un serveur prend votre commande en terrasse.'),
        [['Serveur', 'm'], ['Vous', 'f']],
        [
          [0, 'Bonjour ! Qu’est-ce que vous buvez aujourd’hui ? Il fait très chaud !', 'Hello! What are you drinking today? It’s very hot!'],
          [1, {
            options: [
              'Moi, je bois un citron pressé, et mes amis boivent une grande carafe d’eau fraîche.',
              'Moi, je boit un citron pressé, et mes amis buvent de l’eau.',
              'Moi, je buvons un citron pressé.',
            ],
            explain: b('je bois (s) and mes amis boivent.', 'je bois et mes amis boivent.'),
          }],
          [0, 'Très bien ! Et vous attendez d’autres personnes ?', 'Very good! Are you waiting for other people?'],
          [1, {
            options: [
              'Oui, nous recevons notre amie Léa de Lyon ; d’ailleurs, je crois que j’aperçois son bus !',
              'Oui, nous reçoivons notre amie Léa ; j’apercois son bus !',
              'Oui, nous recevez notre amie Léa.',
            ],
            explain: b('nous recevons (no cedilla!) and j’aperçois (with ç before o).', 'nous recevons (sans cédille) et j’aperçois (avec cédille devant o).'),
          }],
        ],
      ),
    ],
    [
      b('boire has three stems: je bois / nous buvons / ils boivent.', 'boire a trois radicaux : je bois / nous buvons / ils boivent.'),
      b('recevoir has three stems: je reçois / nous recevons / ils reçoivent (ç before o, plain c before e).', 'recevoir a trois radicaux : je reçois / nous recevons / ils reçoivent (ç devant o, c simple devant e).'),
      b('apercevoir and décevoir follow recevoir exactly.', 'apercevoir et décevoir se conjuguent exactement comme recevoir.'),
    ],
    [
      ['boire', b('to drink', 'avaler un liquide')],
      ['recevoir', b('to receive, host', 'obtenir quelque chose ou accueillir quelqu’un')],
      ['apercevoir', b('to glimpse, notice', 'voir brièvement ou de loin')],
      ['un citron pressé', b('freshly squeezed lemon juice', 'boisson au jus de citron frais')],
    ],
  ),

  lesson(
    C,
    2,
    ['voir-and-croire-y-to-i', 'voir-et-croire-alternance-y-i'],
    b('Voir & croire: the y ↔ i twin pattern', 'Voir et croire : deux jumeaux en y ↔ i'),
    b('Conjugate voir, revoir, prévoir, and croire effortlessly by spotting where y replaces i.', 'Conjuguer voir, revoir, prévoir et croire sans effort grâce à l’alternance y / i.'),
    [
      b('Conjugate voir cleanly (je vois, nous voyons, ils voient) along with revoir and prévoir', 'Conjuguer voir (je vois, nous voyons, ils voient), revoir et prévoir'),
      b('Conjugate croire identically in the present (je crois, nous croyons, ils croient)', 'Conjuguer croire sur le même modèle au présent (je crois, nous croyons, ils croient)'),
      b('Use croire que and se voir naturally in everyday opinions and plans', 'Employer croire que et se voir pour donner un avis et fixer un rendez-vous'),
    ],
    13,
    [
      card(
        b('Twin verbs: voir and croire mirror each other!', 'Deux verbes jumeaux : voir et croire !'),
        b(
          '**Voir** (to see) and **croire** (to think/believe) have the **exact same pattern** in the present tense!\n- Inside the boot (`je, tu, il/elle, ils/elles`): keep **i** → `je vois, tu vois, il voit, ils voient` and `je crois, tu crois, il croit, ils croient`.\n- Outside the boot (**nous, vous**): replace **i** with **y** → `nous voyons, vous voyez` and `nous croyons, vous croyez`!\n\nNotice that **il voit** and **ils voient** sound identical (`[vwa]`), just like **il croit** and **ils croient** (`[kʁwa]`). Use **revoir** (to see again) and **prévoir** (to plan/forecast) on the exact same pattern!',
          '**Voir** et **croire** suivent **exactement le même modèle** au présent !\n- Dans la botte (`je, tu, il/elle, ils/elles`), on écrit **i** → `je vois, tu vois, il voit, ils voient` et `je crois, tu crois, il croit, ils croient`.\n- Hors de la botte (**nous, vous**), **i** devient **y** → `nous voyons, vous voyez` et `nous croyons, vous croyez` !\n\nÀ l’oral, **il voit** et **ils voient** se prononcent pareil (`[vwa]`), comme **il croit** et **ils croient** (`[kʁwa]`). **Revoir** et **prévoir** suivent le même chemin.',
        ),
        {
          table: {
            head: ['', 'voir', 'croire', 'prévoir'],
            rows: [
              ['je', 'vois', 'crois', 'prévois'],
              ['tu', 'vois', 'crois', 'prévois'],
              ['il / elle / on', 'voit', 'croit', 'prévoit'],
              ['nous', 'voyons', 'croyons', 'prévoyons'],
              ['vous', 'voyez', 'croyez', 'prévoyez'],
              ['ils / elles', 'voient', 'croient', 'prévoient'],
            ],
          },
          ex: [
            ['Vous voyez la tour Eiffel depuis le balcon ?', 'Can you see the Eiffel Tower from the balcony?'],
            ['Je crois qu’il va pleuvoir : la météo prévoit de l’orage.', 'I think it’s going to rain: the forecast predicts a storm.'],
          ],
        },
      ),
      tip(
        b('Never mix croire with boire in nous/vous!', 'Ne confondez pas croire et boire avec nous/vous !'),
        b(
          'Although `je bois` and `je crois` rhyme, their **nous/vous** forms are completely different! **Boire** switches to **buv-** (**nous buvons**), whereas **croire** and **voir** simply replace **i** with **y** (**nous croyons, nous voyons**—NEVER « nous cruvons » or « nous croivons »!).',
          'Même si `je bois` et `je crois` riment, **nous/vous** sont très différents ! **Boire** fait **nous buvons**, alors que **croire** et **voir** remplacent juste **i** par **y** (**nous croyons, nous voyons** — jamais « croivons » !).',
        ),
      ),
      conj('voir', PRESENT, [
        ['je', 'vois'],
        ['tu', 'vois'],
        ['il / elle', 'voit'],
        ['nous', 'voyons'],
        ['vous', 'voyez'],
        ['ils / elles', 'voient'],
      ], { given: [0] }),
      conj('croire', PRESENT, [
        ['je', 'crois'],
        ['tu', 'crois'],
        ['il / elle', 'croit'],
        ['nous', 'croyons'],
        ['vous', 'croyez'],
        ['ils / elles', 'croient'],
      ], { given: [0] }),
      mc(
        P.spelling,
        ['croyons', 'croions', 'croivons', 'cruvons'],
        {
          fr: 'Oui, nous ___ que ce projet est une très bonne idée.',
          explain: b('With nous, croire replaces i with y: nous croyons.', 'Avec nous, croire change i en y : nous croyons.'),
        },
      ),
      sort(
        b('Sort each conjugated verb form: keep i (boot) or switch to y (nous/vous)?', 'Classez chaque forme : radical avec i ou avec y ?'),
        [b('Boot forms (with i)', 'Formes en i (je, tu, il, ils)'), b('nous / vous forms (with y)', 'Formes en y (nous, vous)')],
        [
          ['ils voient', 0],
          ['nous voyons', 1],
          ['elle croit', 0],
          ['vous croyez', 1],
          ['ils prévoient', 0],
          ['vous voyez', 1],
        ],
      ),
      gap(
        P.complete,
        'De notre fenêtre, nous ___ (voir) le parc. Vous ___ (croire) qu’il va neiger ? Mes voisins ___ (prévoir) de partir tôt parce qu’ils ___ (voir) des nuages noirs.',
        [['voyons'], ['croyez'], ['prévoient'], ['voient']],
        {
          strict: true,
          choices: [
            ['voyons', 'voions'],
            ['croyez', 'croiez'],
            ['prévoient', 'prévoyent'],
            ['voient', 'voyent'],
          ],
          explain: b('nous voyons, vous croyez (y); ils prévoient, ils voient (i + -ent).', 'nous voyons, vous croyez (y) ; ils prévoient, ils voient (i + -ent).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je crois que oui.', b('I think so.', 'Je pense que oui.')],
          ['On se voit demain ?', b('Shall we meet tomorrow?', 'On se retrouve demain ?')],
          ['Tu vois ce que je veux dire ?', b('Do you see what I mean?', 'Tu comprends mon idée ?')],
          ['La météo prévoit du soleil.', b('The weather forecast predicts sun.', 'On annonce du beau temps.')],
        ],
      ),
      ord(
        P.order,
        'Nous voyons souvent nos amis et nous croyons toujours à leur projet.',
        {
          tr: 'We often see our friends and we still believe in their project.',
          extra: ['voions'],
          explain: b('Both nous verbs switch i to y: nous voyons, nous croyons.', 'Les deux verbes avec nous prennent y : nous voyons, nous croyons.'),
        },
      ),
    ],
    [
      b('voir and croire follow the exact same present pattern: i inside the boot (vois, croit, voient), y in nous/vous (voyons, croyez).', 'voir et croire suivent le même modèle : i dans la botte (vois, croit, voient), y avec nous/vous (voyons, croyez).'),
      b('Never confuse nous croyons (from croire) with nous buvons (from boire).', 'Ne confondez pas nous croyons (croire) avec nous buvons (boire).'),
      b('revoir and prévoir copy voir completely.', 'revoir et prévoir se conjuguent exactement comme voir.'),
    ],
    [
      ['revoir', b('to see again, meet again', 'voir de nouveau')],
      ['prévoir', b('to plan, forecast, foresee', 'organiser à l’avance ou annoncer (météo)')],
      ['je crois que…', b('I think / believe that…', 'je pense que…')],
      ['se voir', b('to meet up, see each other', 'se retrouver à un rendez-vous')],
    ],
  ),

  lesson(
    C,
    3,
    ['boire-voir-croire-recevoir-everyday', 'boire-voir-croire-recevoir-au-quotidien'],
    b('All four in real life + their past participles', 'Les quatre verbes en contexte + leurs participes passés'),
    b('Combine boire, voir, croire, and recevoir smoothly in dialogue, opinions, and simple past sentences.', 'Enchaîner boire, voir, croire et recevoir au présent et découvrir leurs participes passés courts (bu, vu, cru, reçu).'),
    [
      b('Contrast all four verbs naturally in one dialogue without mixing their stems', 'Enchaîner les quatre verbes sans confondre leurs radicaux dans une même conversation'),
      b('Use the short -u past participles bu, vu, cru, and reçu with avoir', 'Employer leurs participes passés courts en -u avec avoir : j’ai bu, j’ai vu, j’ai cru, j’ai reçu'),
      b('Write short A1 messages about plans, drinks, opinions, and messages received', 'Rédiger un message A1 simple sur un rendez-vous, une boisson, un avis et un message reçu'),
    ],
    13,
    [
      card(
        b('Four verbs, four twin pairs in the past!', 'Quatre verbes, quatre participes très courts en -u !'),
        b(
          'Good news when you talk about yesterday: all four verbs form their **passé composé** with **avoir** and a tiny two-syllable or one-syllable participle ending in **-u**:\n- **boire** → **j’ai bu** (*I drank*)\n- **voir** → **j’ai vu** (*I saw*)\n- **croire** → **j’ai cru** (*I thought / believed*)\n- **recevoir** → **j’ai reçu** (*I received* — keep that **ç** before **u**!)',
          'Bonne nouvelle pour parler d’hier : ces quatre verbes prennent **avoir** et ont un participe passé très court en **-u** :\n- **boire** → **j’ai bu**\n- **voir** → **j’ai vu**\n- **croire** → **j’ai cru**\n- **recevoir** → **j’ai reçu** (n’oubliez pas la cédille **ç** devant **u** !)',
        ),
        {
          table: {
            head: [b('Infinitive', 'Infinitif'), b('je / nous (présent)', 'je / nous (présent)'), b('ils (présent)', 'ils (présent)'), b('Passé composé (j’)', 'Passé composé (j’)')],
            rows: [
              ['boire', 'je bois / nous buvons', 'ils boivent', 'j’ai bu'],
              ['recevoir', 'je reçois / nous recevons', 'ils reçoivent', 'j’ai reçu'],
              ['voir', 'je vois / nous voyons', 'ils voient', 'j’ai vu'],
              ['croire', 'je crois / nous croyons', 'ils croient', 'j’ai cru'],
            ],
          },
          ex: [
            ['J’ai reçu ton message ce matin, mais je n’ai pas encore vu Paul.', 'I received your message this morning, though I haven’t seen Paul yet.'],
            ['Nous avons bu un chocolat chaud parce qu’on a cru qu’il allait neiger.', 'We drank a hot chocolate because we thought it was going to snow.'],
          ],
        },
      ),
      mc(
        P.spelling,
        ['reçu', 'recu', 'recevu', 'reçut'],
        {
          fr: 'Merci beaucoup ! J’ai bien ___ ton colis ce matin.',
          explain: b('The past participle of recevoir is reçu—with ç before u so it sounds like [s]!', 'Le participe passé de recevoir est reçu, avec une cédille ç devant u !'),
        },
      ),
      pairs(
        P.match,
        [
          ['nous buvons → j’ai bu', b('boire (to drink)', 'verbe boire')],
          ['nous voyons → j’ai vu', b('voir (to see)', 'verbe voir')],
          ['nous croyons → j’ai cru', b('croire (to believe / think)', 'verbe croire')],
          ['nous recevons → j’ai reçu', b('recevoir (to receive)', 'verbe recevoir')],
        ],
      ),
      gap(
        P.complete,
        'Hier, j’ai ___ (voir) Marie au café : nous avons ___ (boire) un thé ensemble. Elle m’a dit qu’elle a ___ (recevoir) une bonne nouvelle, et je ___ (croire, présent) qu’elle est très contente !',
        [['vu'], ['bu'], ['reçu'], ['crois']],
        {
          strict: true,
          choices: [
            ['vu', 'voi'],
            ['bu', 'buvé'],
            ['reçu', 'recu'],
            ['crois', 'croit'],
          ],
          explain: b('j’ai vu, nous avons bu, elle a reçu (with ç!), je crois (present).', 'j’ai vu, nous avons bu, elle a reçu (avec ç), je crois (au présent).'),
        },
      ),
      sort(
        b('Present or Passé composé?', 'Présent ou passé composé ?'),
        [b('Present (happening now / habit)', 'Présent'), b('Passé composé (finished past)', 'Passé composé')],
        [
          ['ils boivent du jus', 0],
          ['elles ont bu du thé', 1],
          ['nous voyons la mer', 0],
          ['nous avons vu le film', 1],
          ['tu reçois un appel', 0],
          ['vous avez reçu le mail', 1],
        ],
      ),
      ord(
        P.order,
        'J’ai reçu ton message et je crois que nous nous voyons samedi.',
        {
          tr: 'I got your message and I think we’re seeing each other on Saturday.',
          extra: ['bu'],
          explain: b('j’ai reçu (past participle with ç), je crois (present), nous nous voyons (y in nous).', 'j’ai reçu (participe avec ç), je crois (présent), nous nous voyons (y avec nous).'),
        },
      ),
      dlg(
        b('Catching up after a busy week', 'Nouvelles après une semaine chargée'),
        b('Two friends meet in town and catch up on emails, movies, and plans.', 'Deux amis se retrouvent en ville et échangent leurs nouvelles.'),
        [['Hugo', 'm'], ['Inès', 'f2']],
        [
          [0, 'Salut Inès ! Tu as reçu mon message hier soir ?', 'Hi Inès! Did you get my message last night?'],
          [1, {
            options: [
              'Oui, je l’ai reçu tard, désolée ! Hier, j’ai vu ma sœur et nous avons bu un café après le cinéma.',
              'Oui, je l’ai recu tard ! Hier, j’ai voi ma sœur.',
              'Oui, je reçois tard hier et nous buvons un café.',
            ],
            explain: b('Past forms: j’ai reçu (with ç), j’ai vu, nous avons bu.', 'Au passé composé : j’ai reçu (avec ç), j’ai vu, nous avons bu.'),
          }],
          [0, 'Super ! Vous avez vu quel film ? Tu crois qu’il est bien pour vendredi ?', 'Great! Which film did you see? Do you think it’s good for Friday?'],
          [1, {
            options: [
              'Oui, je crois qu’il va te plaire ! D’ailleurs, mes collègues prévoient aussi d’y aller ce week-end.',
              'Oui, je croyons qu’il va te plaire ! Mes collègues prévoyent aussi d’y aller.',
              'Oui, je cru qu’il va te plaire !',
            ],
            explain: b('Present forms: je crois (s), mes collègues prévoient (i + -ent).', 'Au présent : je crois, mes collègues prévoient.'),
          }],
        ],
      ),
      write(
        b('Write a short message to a friend (25–50 words)', 'Écrivez un petit message à un ami (25–50 mots)'),
        b('Write 3–4 simple sentences (25–50 words) using at least three of the four verbs (boire, voir, croire, recevoir)—in the present or passé composé—to mention a message received, a drink, and a plan to meet.', 'Écrivez 3 à 4 phrases simples (25–50 mots) avec au moins trois des quatre verbes (boire, voir, croire, recevoir), au présent ou au passé composé, pour parler d’un message reçu, d’une boisson et d’un rendez-vous.'),
        25,
        50,
        [
          b('Use recevoir correctly (je reçois / nous recevons / j’ai reçu)', 'Employer recevoir sans oublier la cédille si besoin (je reçois / j’ai reçu)'),
          b('Include boire or voir in present or past', 'Utiliser boire ou voir au présent ou au passé composé'),
          b('Share an opinion or plan with croire (je crois que…)', 'Donner un avis ou un projet avec croire (je crois que…)'),
        ],
        'Salut Tom ! J’ai bien reçu ton invitation ce matin. Aujourd’hui, je vois ma famille et nous buvons un thé ensemble. Je crois que samedi après-midi est libre : on se voit vers quinze heures ?',
        { phrases: ['J’ai bien reçu', 'je vois', 'nous buvons', 'Je crois que', 'on se voit'] },
      ),
    ],
    [
      b('All four verbs use avoir and short -u past participles: j’ai bu, j’ai vu, j’ai cru, j’ai reçu.', 'Les quatre verbes prennent avoir et un participe court en -u : j’ai bu, j’ai vu, j’ai cru, j’ai reçu.'),
      b('Always keep the cedilla ç in reçu (just as in je reçois, ils reçoivent).', 'Gardez toujours la cédille ç dans reçu (comme dans je reçois et ils reçoivent).'),
      b('Compare nous stems carefully: buvons, recevons, voyons, croyons.', 'Comparez bien les formes avec nous : buvons, recevons, voyons, croyons.'),
    ],
    [
      ['un colis', b('a parcel, package', 'un paquet envoyé par la poste')],
      ['de l’eau gazeuse', b('sparkling water', 'de l’eau avec des bulles')],
      ['une bonne nouvelle', b('good news', 'une information heureuse')],
      ['libre', b('free, available', 'disponible')],
    ],
  ),
];

export default lessons;

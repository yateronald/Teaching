import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2, regular subjunctives come naturally—what separates hesitant speakers from fluent ones are the high-frequency irregulars: sois, aie, fasse, aille, puisse, sache, veuille, and vaille. This intensive course locks in every stem, distinguishes tricky homophones, and deploys them in authentic B2 argumentation.',
    'Au niveau B2, les subjonctifs réguliers viennent naturellement ; la vraie aisance repose sur la maîtrise des irréguliers incontournables : sois, aie, fasse, aille, puisse, sache, veuille et vaille. Ce cours fixe chaque radical, lève les confusions d’homophones et les met en action dans l’argumentation B2.',
  ),
  outcomes: [
    b('Conjugate être, avoir, faire, pouvoir, and savoir effortlessly across all six subjunctive persons', 'Conjuguer être, avoir, faire, pouvoir et savoir au subjonctif sans hésiter'),
    b('Master two-stem irregulars: aller (aille/allions), vouloir (veuille/voulions), and valoir (vaille/valions)', 'Maîtriser les irréguliers à deux radicaux : aller, vouloir, valoir, venir et prendre'),
    b('Distinguish homophones such as qu’il ait vs il est and fasse vs face in writing', 'Distinguer à l’écrit qu’il ait de il est et fasse de face'),
    b('Deploy irregular subjunctives fluently after B2 conjunctions, superlatives, and in the past subjunctive', 'Employer les subjonctifs irréguliers avec les conjonctions B2, les superlatifs et au subjonctif passé'),
  ],
};

const C = 'cj2-subjunctive-irregulars';
const SUBJ = b('subjonctif présent', 'subjonctif présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['auxiliaries-and-one-stem-irregulars', 'auxiliaires-et-irreguliers-a-un-radical'],
    b('Être, avoir, faire, pouvoir & savoir', 'Être, avoir, faire, pouvoir et savoir'),
    b('Lock in the two auxiliaries and the three rock-solid one-stem irregulars.', 'Fixer les deux auxiliaires et les trois irréguliers à radical unique.'),
    [
      b('Conjugate être and avoir in the subjunctive, watching out for -y- in nous/vous (soyons, ayons)', 'Conjuguer être et avoir au subjonctif en notant le y de soyons/ayons'),
      b('Automate faire (fasse), pouvoir (puisse), and savoir (sache) across all persons', 'Automatiser fasse, puisse et sache à toutes les personnes'),
      b('Separate homophones like qu’il ait / il est and qu’ils soient / ils sont', 'Distinguer qu’il ait de il est et qu’ils soient de ils sont'),
    ],
    13,
    [
      card(
        b('Auxiliaries & one-stem power verbs', 'Les auxiliaires et les trois irréguliers à un radical'),
        b(
          'Five verbs carry half of all B2 subjunctive clauses. **Être** and **avoir** are completely irregular—notice there is **no silent -e** on *qu’il soit* or *qu’il ait*, and **nous/vous** use **y** (*soyons, ayons*, never *soiyons*). Meanwhile, **faire, pouvoir, savoir** each keep **one rock-solid irregular stem** for all six persons: **fass-, puiss-, sach-**.',
          'Cinq verbes portent la moitié des phrases B2 au subjonctif. **Être** et **avoir** sont uniques — remarquez l’absence de **-e** sur *qu’il soit* et *qu’il ait*, et le **y** de *soyons, ayons*. De leur côté, **faire, pouvoir et savoir** gardent **un seul radical** aux six personnes : **fass-, puiss-, sach-**.',
        ),
        {
          table: {
            head: [b('Person', 'Personne'), 'être', 'avoir', 'faire / pouvoir / savoir'],
            rows: [
              ['que je / j’', 'sois', 'aie', 'fasse / puisse / sache'],
              ['que tu', 'sois', 'aies', 'fasses / puisses / saches'],
              ['qu’il / elle', 'soit', 'ait', 'fasse / puisse / sache'],
              ['que nous', 'soyons', 'ayons', 'fassions / puissions / sachions'],
              ['que vous', 'soyez', 'ayez', 'fassiez / puissiez / sachiez'],
              ['qu’ils / elles', 'soient', 'aient', 'fassent / puissent / sachent'],
            ],
          },
          ex: [
            ['Il est indispensable que vous sachiez lire entre les lignes.', 'It is essential that you know how to read between the lines.'],
            ['Bien qu’il ait peu d’expérience, il fait preuve de rigueur.', 'Although he has little experience, he shows rigour.'],
          ],
        },
      ),
      trap(
        b('Sound-alike traps: qu’il ait vs il est & no double i!', 'Homophones et orthographe : ait / est et soyons'),
        b(
          '**Qu’il ait** (subjunctive of *avoir*) and **il est** (present of *être*) sound identical! Ask *"avoir or être?"*: *Il faut qu’il ait son badge* (*avoir*). Also watch **que nous soyons / ayons**: never write *soiions* or *aiyons*—the **y** already stands for two i’s.',
          '**Qu’il ait** (subjonctif d’*avoir*) et **il est** (présent d’*être*) se prononcent pareil ! Demandez-vous s’il s’agit d’*avoir* ou d’*être* : *Il faut qu’il ait son badge* (*avoir*). De même, écrivez **soyons, ayons** avec un simple **y**, sans **i** après.',
        ),
      ),
      conj(
        'être',
        SUBJ,
        [
          ['que je', 'sois'],
          ['que tu', 'sois'],
          ['qu’il / elle', 'soit'],
          ['que nous', 'soyons'],
          ['que vous', 'soyez'],
          ['qu’ils / elles', 'soient'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the single -t on soit and the y without extra i in soyons / soyez.', 'Notez le -t final de soit et le y sans i supplémentaire dans soyons / soyez.'),
        },
      ),
      conj(
        'savoir',
        SUBJ,
        [
          ['que je', 'sache'],
          ['que tu', 'saches'],
          ['qu’il / elle', 'sache'],
          ['que nous', 'sachions'],
          ['que vous', 'sachiez'],
          ['qu’ils / elles', 'sachent'],
        ],
        {
          given: [0, 3],
          explain: b('One stem sach- + regular subjunctive endings (-e, -es, -e, -ions, -iez, -ent).', 'Un seul radical sach- + terminaisons régulières du subjonctif.'),
        },
      ),
      mc(
        P.form,
        ['puissent', 'peuvent', 'pouvions', 'pourront'],
        {
          fr: 'Nous avons traduit la notice afin que tous les usagers ___ la comprendre.',
          explain: b('Afin que triggers the subjunctive; pouvoir uses the single stem puiss- → qu’ils puissent.', 'Afin que appelle le subjonctif ; pouvoir garde son radical puiss- → qu’ils puissent.'),
        },
      ),
      gap(
        P.complete,
        'Il faut qu’elle ___ (avoir) confiance en elle, que nous ___ (faire) équipe et que vous ___ (être) prêts à l’aider.',
        [['ait'], ['fassions'], ['soyez']],
        {
          choices: [
            ['ait', 'est', 'aie'],
            ['fassions', 'faisions', 'faissions'],
            ['soyez', 'êtes', 'soiyez'],
          ],
          explain: b('Subjunctive forms: qu’elle ait (avoir), que nous fassions (faire), que vous soyez (être).', 'Formes du subjonctif : qu’elle ait (avoir), que nous fassions (faire), que vous soyez (être).'),
        },
      ),
      pairs(
        P.match,
        [
          ['qu’il ait le dossier', b('that he has the file (avoir)', 'verbe avoir au subjonctif')],
          ['qu’il soit prêt', b('that he is ready (être)', 'verbe être au subjonctif')],
          ['que nous fassions mieux', b('that we do better', 'verbe faire au subjonctif')],
          ['que je puisse parler', b('that I can speak', 'verbe pouvoir au subjonctif')],
          ['qu’ils sachent la vérité', b('that they know the truth', 'verbe savoir au subjonctif')],
        ],
      ),
      ord(
        P.order,
        'Bien qu’il soit tard, il faut que nous fassions cet effort.',
        {
          tr: b('Although it is late, we must make this effort.', 'Bien qu’il soit tard, il faut que nous fassions cet effort.'),
          extra: ['faisons'],
          explain: b('Both bien que and il faut que call for irregular subjunctives: soit and fassions.', 'Bien que et il faut que demandent chacun le subjonctif : soit et fassions.'),
        },
      ),
      dlg(
        b('Before the board presentation', 'Avant la présentation devant la direction'),
        b('Céline briefs Maxime on what needs to be checked before the client arrives.', 'Céline fait le point avec Maxime avant l’arrivée des clients.'),
        [['Céline', 'f'], ['Maxime', 'm']],
        [
          [0, 'Le client arrive dans une heure. Il faut que tout soit prêt dans la salle.', b('The client arrives in an hour. Everything must be ready in the room.', 'Le client arrive dans une heure. Il faut que tout soit prêt dans la salle.')],
          [1, {
            options: [
              'Oui, je veille à ce que chacun ait son dossier et que nous puissions lancer les slides sans souci.',
              'Oui, je veille à ce que chacun est son dossier et que nous pouvons lancer les slides.',
              'Oui, je veille à ce que chacun aie son dossier et que nous pouvions lancer les slides.',
            ],
            explain: b('Veiller à ce que takes the subjunctive: qu’il ait (not est, not aie) and que nous puissions.', 'Veiller à ce que exige le subjonctif : chacun ait (3e personne) et nous puissions.'),
          }],
          [0, 'Parfait. Tu penses que le directeur saura répondre aux questions techniques ?', b('Perfect. Do you think the director will know how to answer the technical questions?', 'Parfait. Tu penses que le directeur saura répondre aux questions techniques ?')],
          [1, {
            options: [
              'Il vaut mieux que tu saches tous les chiffres clés au cas où il te passerait la parole.',
              'Il vaut mieux que tu sais tous les chiffres clés au cas où.',
              'Il vaut mieux que tu fasses savoir qu’il sait tout.',
            ],
            explain: b('Il vaut mieux que triggers the subjunctive of savoir: que tu saches.', 'Il vaut mieux que demande le subjonctif de savoir : que tu saches.'),
          }],
        ],
      ),
    ],
    [
      b('Auxiliaries: sois/sois/soit/soyons/soyez/soient and aie/aies/ait/ayons/ayez/aient.', 'Auxiliaires : sois/soit/soyons/soyez/soient et aie/ait/ayons/ayez/aient.'),
      b('One-stem irregulars: fass- (faire), puiss- (pouvoir), sach- (savoir).', 'Irréguliers à un radical : fass- (faire), puiss- (pouvoir), sach- (savoir).'),
      b('Never write *soiions or *aiyons, and tell qu’il ait (avoir) apart from il est (être).', 'Écrivez soyons / ayons avec un seul y, et distinguez qu’il ait d’il est.'),
    ],
    [
      ['faire preuve de', b('to show / demonstrate', 'manifester une qualité')],
      ['lire entre les lignes', b('to read between the lines', 'comprendre un sens implicite')],
      ['veiller à ce que', b('to make sure that', 's’assurer de quelque chose (+ subjonctif)')],
      ['il vaut mieux que', b('it is better that', 'préférence forte (+ subjonctif)')],
      ['au cas où', b('in case', 'dans l’éventualité où (+ conditionnel)')],
    ],
  ),

  lesson(
    C,
    2,
    ['two-stem-irregulars-aller-vouloir-valoir', 'irreguliers-a-deux-radicaux-aller-vouloir-valoir'],
    b('Two-stem irregulars: aller, vouloir, valoir…', 'Irréguliers à deux radicaux : aille, veuille, vaille'),
    b('Master the “boot” verbs whose nous/vous stem snaps back to normal.', 'Maîtriser les verbes dont les formes nous/vous reviennent au radical régulier.'),
    [
      b('Conjugate aller (aille / allions), vouloir (veuille / voulions), and valoir (vaille / valions)', 'Conjuguer aller, vouloir et valoir au subjonctif avec leurs deux radicaux'),
      b('Apply the same two-stem logic to venir, prendre, boire, and recevoir', 'Appliquer cette même logique à venir, prendre, boire et recevoir'),
      b('Distinguish the subjunctive que vous vouliez from the formal imperative veuillez', 'Distinguer le subjonctif que vous vouliez de l’impératif de politesse veuillez'),
    ],
    13,
    [
      card(
        b('Inside vs outside the boot', 'Deux radicaux : l’alternance avec nous et vous'),
        b(
          'Several high-frequency irregulars change stem inside the "boot" (**je, tu, il, ils**) while **nous** and **vous** step straight back to the regular **nous** present stem! Memorise **aller** (**aille / allions**), **vouloir** (**veuille / voulions**), and **valoir** (**vaille / valions**), alongside **prendre, venir, boire, devoir, recevoir**.',
          'Plusieurs verbes très fréquents adoptent un radical irrégulier à **je, tu, il, ils**, tandis que **nous** et **vous** reprennent le radical régulier du présent ! Retenez **aller** (**aille / allions**), **vouloir** (**veuille / voulions**) et **valoir** (**vaille / valions**), comme **prendre, venir, boire, devoir, recevoir**.',
        ),
        {
          table: {
            head: [b('Infinitive', 'Infinitif'), b('je / tu / il / ils', 'je / tu / il / ils'), b('nous / vous', 'nous / vous')],
            rows: [
              ['aller', 'aille / ailles / aille / aillent', 'allions / alliez'],
              ['vouloir', 'veuille / veuilles / veuille / veuillent', 'voulions / vouliez'],
              ['valoir', 'vaille / vailles / vaille / vaillent', 'valions / valiez'],
              ['venir', 'vienne / viennes / vienne / viennent', 'venions / veniez'],
              ['recevoir', 'reçoive / reçoives / reçoive / reçoivent', 'recevions / receviez'],
              ['boire', 'boive / boives / boive / boivent', 'buvions / buviez'],
            ],
          },
          ex: [
            ['Je doute que cette réforme vaille autant d’efforts, mais j’espère que nous irons au bout.', 'I doubt this reform is worth so much effort, though I hope we see it through.'],
            ['Il est préférable que vous alliez vérifier sur place avant que le chantier ne commence.', 'It is preferable that you go check on site before the works begin.'],
          ],
        },
      ),
      tip(
        b('Que vous vouliez vs Veuillez', 'Que vous vouliez ou Veuillez'),
        b(
          'After **que**, **vouloir** takes **que nous voulions / que vous vouliez** (with **ou**, never *eu*!): *Bien que vous vouliez partir tôt…* The famous form **veuillez** without *que* is actually the **polite imperative**, used in formal correspondence: **Veuillez agréer…**, **Veuillez patienter.**',
          'Après **que**, **vouloir** donne **que nous voulions / que vous vouliez** (avec **ou** !). La forme célèbre **veuillez** sans *que* est l’**impératif de politesse** des lettres et panneaux : **Veuillez patienter**, **Veuillez trouver ci-joint…**',
        ),
      ),
      flash(
        b('Two-stem subjunctives in B2 speech', 'Subjonctifs à deux radicaux'),
        [
          ['avant que j’aille plus loin', b('before I go any further', 'aller au subjonctif singulier')],
          ['bien que nous allions vite', b('although we are going fast', 'aller avec nous/vous → allions')],
          ['je doute que ça vaille le coup', b('I doubt it is worth it', 'valoir le coup au subjonctif')],
          ['sans qu’ils veuillent l’admettre', b('without their wanting to admit it', 'vouloir au pluriel → veuillent')],
          ['pourvu que vous receviez le colis', b('provided you receive the parcel', 'recevoir avec vous → receviez')],
        ],
      ),
      conj(
        'aller',
        SUBJ,
        [
          ['que j’', 'aille'],
          ['que tu', 'ailles'],
          ['qu’il / elle', 'aille'],
          ['que nous', 'allions'],
          ['que vous', 'alliez'],
          ['qu’ils / elles', 'aillent'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular stem aill- in the boot, returning to all- for nous and vous.', 'Radical aill- pour je/tu/il/ils, retour au radical all- pour nous/vous.'),
        },
      ),
      conj(
        'vouloir',
        SUBJ,
        [
          ['que je', 'veuille'],
          ['que tu', 'veuilles'],
          ['qu’il / elle', 'veuille'],
          ['que nous', 'voulions'],
          ['que vous', 'vouliez'],
          ['qu’ils / elles', 'veuillent'],
        ],
        {
          given: [0, 3],
          explain: b('Veuill- for singular and ils/elles, returning to voul- for nous and vous.', 'Radical veuill- au singulier et à ils/elles, mais voul- pour nous et vous.'),
        },
      ),
      mc(
        P.form,
        ['vaille', 'vale', 'vaudra', 'valait'],
        {
          fr: 'Je ne suis pas sûr que ce compromis ___ vraiment la peine.',
          explain: b('Negated certainty expresses doubt → subjunctive of valoir: qu’il vaille.', 'La négation d’une certitude exprime le doute → subjonctif de valoir : qu’il vaille.'),
        },
      ),
      gap(
        P.complete,
        'Il faut que tu ___ (aller) voir la directrice avant qu’elle ne ___ (prendre) sa décision, et j’aimerais que vous ___ (vouloir) bien soutenir le projet.',
        [['ailles'], ['prenne'], ['vouliez']],
        {
          choices: [
            ['ailles', 'vas', 'alles'],
            ['prenne', 'prend', 'prene'],
            ['vouliez', 'veuillez', 'voulez'],
          ],
          explain: b('Two-stem subjunctives: que tu ailles, qu’elle prenne, que vous vouliez.', 'Subjonctifs à deux radicaux : que tu ailles, qu’elle prenne, que vous vouliez.'),
        },
      ),
      sort(
        b('Sort the irregular subjunctive forms: One stem (same for nous/vous) or Two stems (nous/vous switches back).', 'Classez : un seul radical (même pour nous/vous) ou deux radicaux (nous/vous change).'),
        [b('One irregular stem', 'Un seul radical'), b('Two stems (boot pattern)', 'Deux radicaux (alternance)')],
        [
          ['que nous fassions (faire)', 0],
          ['que nous allions (aller)', 1],
          ['que vous sachiez (savoir)', 0],
          ['que vous vouliez (vouloir)', 1],
          ['que nous puissions (pouvoir)', 0],
          ['que nous buvions (boire)', 1],
        ],
      ),
      dlg(
        b('Negotiating a tight schedule', 'Négocier un calendrier serré'),
        b('Camille and Yann try to agree on deadlines with an external partner.', 'Camille et Yann discutent des délais avec un partenaire exigeant.'),
        [['Yann', 'm'], ['Camille', 'f']],
        [
          [0, 'Le client exige que l’équipe aille à Lyon dès lundi matin.', b('The client demands that the team go to Lyon on Monday morning.', 'Le client exige que l’équipe aille à Lyon dès lundi matin.')],
          [1, {
            options: [
              'Honnêtement, je doute que cela vaille un déplacement si court, à moins que nous voulions signer sur place.',
              'Honnêtement, je doute que cela vaut un déplacement, à moins que nous veuillez signer.',
              'Honnêtement, je doute que cela vaudra la peine si nous allions.',
            ],
            explain: b('Je doute que + vaille (valoir) and à moins que + voulions (vouloir).', 'Je doute que + vaille (valoir) et à moins que + voulions (vouloir).'),
          }],
          [0, 'D’accord, mais il préfère que nous prenions le temps de rencontrer ses ingénieurs.', b('Right, though he prefers that we take the time to meet his engineers.', 'D’accord, mais il préfère que nous prenions le temps de rencontrer ses ingénieurs.')],
          [1, {
            options: [
              'Très bien, alors organisons ça pour qu’ils reçoivent notre planning avant ce soir.',
              'Très bien, alors organisons ça pour qu’ils recevront notre planning.',
              'Très bien, alors organisons ça pour qu’ils recevent notre planning.',
            ],
            explain: b('Pour que + subjunctive of recevoir → qu’ils reçoivent.', 'Pour que + subjonctif de recevoir → qu’ils reçoivent.'),
          }],
        ],
      ),
    ],
    [
      b('Two-stem verbs shift at nous/vous: aille/allions, veuille/voulions, vaille/valions.', 'Deux radicaux : aille/allions, veuille/voulions, vaille/valions.'),
      b('Same rule for prendre (prenne/prenions), venir (vienne/venions), boire (boive/buvions), recevoir (reçoive/recevions).', 'Même principe pour prendre, venir, boire et recevoir.'),
      b('Subjunctive que vous vouliez ≠ formal imperative veuillez.', 'Subjonctif que vous vouliez ≠ impératif veuillez.'),
    ],
    [
      ['valoir la peine', b('to be worth the effort', 'mériter l’effort engagé')],
      ['valoir le coup', b('to be worth it (informal)', 'en valoir la peine, à l’oral')],
      ['aller au bout', b('to go all the way / see it through', 'achever ce qu’on a entrepris')],
      ['sur place', b('on site / on the spot', 'directement sur les lieux')],
      ['veuillez…', b('please… (formal imperative)', 'formule polie sans que')],
    ],
  ),

  lesson(
    C,
    3,
    ['b2-triggers-and-past-subjunctive-intro', 'declencheurs-b2-et-subjonctif-passe'],
    b('B2 triggers, superlatives & past subjunctive', 'Conjonctions B2, superlatifs et subjonctif passé'),
    b('Put your irregular subjunctives to work in B2 conjunctions, superlative claims, and past regrets.', 'Déployer les subjonctifs irréguliers dans les conjonctions B2, superlatifs et regrets passés.'),
    [
      b('Use bien que, quoique, pourvu que, sans que, and à moins que (+ ne explétif) cleanly', 'Manier bien que, quoique, pourvu que, sans que et à moins que (+ ne explétif)'),
      b('Choose the subjunctive after superlatives and restrictive expressions (le seul… qui)', 'Employer le subjonctif après les superlatifs et les restrictifs (le seul… qui)'),
      b('Form the subjonctif passé with sois / aie + past participle for earlier actions', 'Former le subjonctif passé avec sois / aie + participe passé'),
    ],
    13,
    [
      card(
        b('Putting irregular subjunctives into B2 syntax', 'Les subjonctifs irréguliers en syntaxe B2'),
        b(
          'At B2, three high-impact structures show instant command: **1) Conjunctions**: **bien que / quoique** (although), **pourvu que** (provided that), **à moins que… ne** (unless). **2) Superlatives & exclusives**: **le plus… que, le seul… qui, le premier… qui** (*C’est la meilleure idée qu’on ait eue*). **3) Le subjonctif passé**: **sois / aie** (subjunctive) + past participle when the action happened **before** the main verb.',
          'Au niveau B2, trois structures font la différence : **1) Les conjonctions** : **bien que / quoique**, **pourvu que**, **à moins que… ne**. **2) Les superlatifs et restrictifs** : **le plus… que, le seul… qui** (*C’est la meilleure idée qu’on ait eue*). **3) Le subjonctif passé** : **sois / aie** + participe passé quand l’action est **antérieure** au verbe principal.',
        ),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Verb tense', 'Temps du subjonctif'), b('Example', 'Exemple')],
            rows: [
              ['bien que / quoique', b('Present subjunctive', 'Subjonctif présent'), 'Quoiqu’il faille patienter, la réforme avance.'],
              ['à moins que… ne', b('Present subjunctive', 'Subjonctif présent'), 'Nous irons demain, à moins qu’il ne pleuve.'],
              ['le seul / le meilleur… qui/que', b('Present or past subjunctive', 'Subjonctif présent ou passé'), 'C’est le meilleur essai que j’aie lu cette année.'],
              ['regretter que / être ravi que', b('Past subjunctive (earlier)', 'Subjonctif passé'), 'Je suis ravi que vous soyez venus si nombreux.'],
            ],
          },
          ex: [
            ['Bien qu’elle ait fait de grands progrès, elle doute encore d’elle-même.', 'Although she has made great progress, she still doubts herself.'],
            ['C’est la seule décision qui vaille dans ce contexte.', 'It is the only decision worth taking in this context.'],
          ],
        },
      ),
      exam(
        b('The “ne explétif” after à moins que and avant que', 'Le « ne explétif » après à moins que et avant que'),
        b(
          'In formal French (DELF B2 essays and press), **à moins que** and **avant que** often carry a stylistic **ne** that is NOT negative: *À moins qu’il n’y ait un imprévu* means "unless there is an unexpected event". Notice it has no *pas*!',
          'Dans la langue soignée (essais DELF B2, presse), **à moins que** et **avant que** s’accompagnent souvent d’un **ne explétif**, sans valeur négative : *À moins qu’il n’y ait un imprévu* (« sauf imprévu »). Il s’emploie sans *pas* !',
        ),
      ),
      mc(
        P.form,
        ['ait', 'a', 'avait', 'aie'],
        {
          fr: 'C’est sans doute l’exposition la plus audacieuse que ce musée ___ jamais organisée.',
          explain: b('Superlative (la plus audacieuse) + completed past experience → past subjunctive qu’il ait organisée (agreeing with l’exposition).', 'Le superlatif appelle le subjonctif passé : que ce musée ait organisée (accord avec l’exposition).'),
        },
      ),
      mc(
        P.form,
        ['faille', 'faut', 'faudra', 'fallait'],
        {
          fr: 'Quoiqu’il ___ encore convaincre quelques élus, le plan vélo a déjà reçu un large soutien.',
          explain: b('Quoique ("although") always triggers the subjunctive; falloir → qu’il faille.', 'Quoique entraîne toujours le subjonctif ; falloir donne qu’il faille.'),
        },
      ),
      gap(
        P.complete,
        'Je regrette que vous n’___ pas ___ (pouvoir) assister au débat d’hier ; j’espère pourtant que nous ___ (trouver) un accord avant qu’il ne ___ (être) trop tard.',
        [['ayez'], ['pu'], ['trouverons'], ['soit']],
        {
          choices: [
            ['ayez', 'avez', 'soyez'],
            ['pu', 'pouvoir', 'pus'],
            ['trouverons', 'trouvions', 'trouvons'],
            ['soit', 'est', 'sera'],
          ],
          explain: b('Past regret → subjonctif passé (ayez pu); j’espère que takes indicative (trouverons); avant que takes subjunctive (soit).', 'Regret antérieur → subjonctif passé (ayez pu) ; j’espère que → indicatif (trouverons) ; avant que → subjonctif (soit).'),
        },
      ),
      pairs(
        P.match,
        [
          ['quoiqu’il en soit', b('be that as it may', 'quelle que soit la situation')],
          ['à moins qu’il ne pleuve', b('unless it rains', 'sauf s’il se met à pleuvoir')],
          ['pourvu qu’elle réussisse', b('provided she succeeds', 'à la seule condition qu’elle réussisse')],
          ['sans que personne le sache', b('without anyone knowing', 'discrètement, à l’insu de tous')],
          ['c’est le seul qui vaille', b('it is the only one worthwhile', 'unique option valable')],
        ],
      ),
      ord(
        P.order,
        'Quoiqu’il faille du temps, j’aimerais que nous allions jusqu’au bout.',
        {
          tr: b('Although it takes time, I would like us to see it through.', 'Quoiqu’il faille du temps, j’aimerais que nous allions jusqu’au bout.'),
          extra: ['faut'],
          explain: b('Quoique + subjunctive faille; j’aimerais que + subjunctive allions.', 'Quoique + subjonctif faille ; j’aimerais que + subjonctif allions.'),
        },
      ),
      dlg(
        b('Debating remote work policies', 'Débattre du télétravail'),
        b('Two colleagues weigh pros and cons during a policy review.', 'Deux collègues pèsent le pour et le contre lors d’une réunion.'),
        [['Clara', 'f'], ['Nassim', 'm']],
        [
          [0, 'Bien que le télétravail ait amélioré notre qualité de vie, certains regrettent le manque de lien.', b('Although remote work has improved our quality of life, some miss the lack of connection.', 'Bien que le télétravail ait amélioré notre qualité de vie, certains regrettent le manque de lien.')],
          [1, {
            options: [
              'C’est vrai, mais c’est la meilleure organisation que nous ayons eue jusqu’ici, pourvu qu’on garde deux jours au bureau.',
              'C’est vrai, mais c’est la meilleure organisation que nous avons eue, pourvu qu’on gardera deux jours.',
              'C’est vrai, mais c’est le seul accord qui vaut, bien qu’on fait des efforts.',
            ],
            explain: b('Superlative + past subjunctive (ayons eue) and pourvu que + subjunctive (garde).', 'Superlatif + subjonctif passé (ayons eue) et pourvu que + subjonctif (garde).'),
          }],
          [0, 'D’accord. Il est essentiel que chacun sache quand l’équipe se réunit en présentiel.', b('Agreed. It’s essential that everyone knows when the team meets in person.', 'D’accord. Il est essentiel que chacun sache quand l’équipe se réunit en présentiel.')],
          [1, {
            options: [
              'Exactement, et il faudrait que la direction fasse confiance aux équipes avant que de nouveaux départs n’aient lieu.',
              'Exactement, et il faudrait que la direction fait confiance avant que des départs ont lieu.',
              'Exactement, bien que la direction ferait confiance aux équipes.',
            ],
            explain: b('Il faudrait que + subjunctive (fasse) and avant que… ne + subjunctive (n’aient lieu).', 'Il faudrait que + subjonctif (fasse) et avant que… ne + subjonctif (n’aient lieu).'),
          }],
        ],
      ),
      write(
        b('Write a B2 opinion paragraph on a workplace or city change', 'Rédigez un paragraphe d’opinion B2'),
        b('Write 60 to 100 words giving your reasoned view on remote work, car-free city centres, or four-day weeks. Use at least four irregular subjunctives (such as soit, ait, fasse, aille, puisse, sache, veuille, faille, vaille) and one B2 conjunction (bien que, quoique, pourvu que, à moins que).', 'Écrivez 60 à 100 mots pour défendre votre point de vue sur le télétravail, les centres-villes piétons ou la semaine de quatre jours. Employez au moins quatre subjonctifs irréguliers (soit, ait, fasse, aille, puisse, sache, veuille, faille, vaille) et une conjonction B2.'),
        60,
        100,
        [
          b('Include at least four distinct irregular subjunctive forms accurately', 'Utiliser au moins quatre subjonctifs irréguliers distincts et corrects'),
          b('Introduce at least one B2 conjunction (bien que, quoique, pourvu que, à moins que)', 'Employer au moins une conjonction B2 suivie du subjonctif'),
          b('Present a clear, nuanced B2 argument with connectors', 'Structurer un raisonnement B2 nuancé avec des connecteurs'),
        ],
        'Bien que la piétonnisation des centres-villes puisse inquiéter certains commerçants au début, je suis convaincu qu’elle reste la meilleure mesure qu’une mairie puisse adopter pour la santé publique. Encore faut-il que la ville fasse de vrais efforts sur les transports en commun et que les habitants sachent à l’avance comment se déplacer. Pourvu qu’on aille jusqu’au bout avec du dialogue, tout le monde y gagnera, à moins qu’on ne manque de patience.',
        {
          phrases: ['Bien que', 'il faut que', 'Pourvu qu’on'],
        },
      ),
    ],
    [
      b('Conjunctions requiring the subjunctive: bien que, quoique, pourvu que, sans que, à moins que… ne, avant que… ne.', 'Conjonctions du subjonctif : bien que, quoique, pourvu que, sans que, à moins que… ne, avant que… ne.'),
      b('Superlatives & exclusives (le meilleur… que, le seul… qui) normally take the subjunctive.', 'Les superlatifs et restrictifs (le meilleur… que, le seul… qui) appellent le subjonctif.'),
      b('Subjonctif passé = sois / aie (subjunctive) + past participle for earlier actions.', 'Subjonctif passé = sois / aie + participe passé pour marquer l’antériorité.'),
    ],
    [
      ['quoiqu’il en soit', b('be that as it may / regardless', 'quoi qu’il arrive par ailleurs')],
      ['à moins que (+ ne)', b('unless', 'sauf dans le cas où')],
      ['pourvu que', b('provided that / as long as', 'à condition que')],
      ['en présentiel', b('in person / on-site', 'physiquement sur le lieu de travail ou d’étude')],
      ['la piétonnisation', b('pedestrianisation', 'transformation d’une rue en zone piétonne')],
    ],
  ),
];

export default lessons;

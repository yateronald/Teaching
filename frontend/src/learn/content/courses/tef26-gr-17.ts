import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1 on the TEF (NCLC 9-10+), choosing between indicative and subjunctive is no longer a mechanical checklist: it encodes your exact degree of certainty, doubt, or argumentative stance. Master negative and interrogative opinion verbs (croire, penser), the classic split between il semble que and il me semble que, superlative/restrictive relative clauses, and dual-mood conjunctions like de sorte que and après que.',
    'Au niveau C1 du TEF (NCLC 9-10+), le choix entre indicatif et subjonctif dépasse la simple règle mécanique : il exprime le degré exact de certitude, de réserve ou de distance du locuteur. Maîtrisez croire et penser à la forme négative ou interrogative, l’opposition entre il semble que et il me semble que, les relatives au superlatif et les conjonctions nuancées comme de sorte que ou après que.',
  ),
  outcomes: [
    b('Modulate certainty accurately with affirmative, negative, and inverted interrogative croire/penser', 'Moduler le degré de certitude avec croire et penser aux formes négative et interrogative'),
    b('Distinguish il semble que (+ subjunctive) from il me semble que and il paraît que (+ indicative)', 'Distinguer sans faute il semble que (+ subjonctif) de il me semble que et il paraît que (+ indicatif)'),
    b('Control mood selection in hypothetical relatives and superlative / restrictive clauses', 'Choisir le bon mode dans les relatives hypothétiques, restrictives et au superlatif'),
    b('Apply dual-mood conjunctions (de sorte que, après que, avant que) cleanly in C1 writing and speaking', 'Employer avec rigueur de sorte que, après que et avant que à l’écrit et à l’oral C1'),
  ],
};

const DOC_REFORM: Doc = {
  look: 'article',
  title: b('Chronique politique - Une réforme encore en suspens', 'Chronique politique - Une réforme encore en suspens'),
  text: 'À l’issue des débats parlementaires d’hier soir, plusieurs observateurs ne pensent pas que le projet de loi fiscale puisse être adopté sans amendements majeurs. S’il est indéniable que le texte répond à une urgence budgétaire, il est peu probable que la majorité obtienne le soutien de l’opposition sur l’article 4. Néanmoins, tout porte à croire que des négociations reprendront dès lundi matin.',
};

const DOC_HOUSING: Doc = {
  look: 'letter',
  title: b('Courrier des lecteurs - Pour un logement réellement abordable', 'Courrier des lecteurs - Pour un logement réellement abordable'),
  text: 'Madame la Rédactrice,\n\nLa ville cherche depuis des années un modèle d’urbanisme qui garantisse la mixité sociale sans décourager les investissements locaux. Or, le programme présenté mardi est sans doute le dispositif le plus ambitieux que le conseil ait voté depuis vingt ans. Pourtant, l’unique garantie qui a été intégrée au règlement concerne le plafonnement des loyers durant trois ans seulement, ce qui reste insuffisant.',
};

const DOC_C1_TEST: Doc = {
  look: 'article',
  title: b('Éditorial - Quelle gouvernance pour les données publiques ?', 'Éditorial - Quelle gouvernance pour les données publiques ?'),
  text: 'Il semble que les municipalités sous-estiment encore les risques liés à la sous-traitance numérique. Il n’en demeure pas moins que la dématérialisation des guichets a réduit de moitié les délais administratifs. Dès lors, les citoyens attendent un cadre juridique qui protège efficacement la vie privée, avant que de nouveaux incidents ne viennent entamer la confiance publique.',
};

const C = 'tef26-gr-17';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-17-l1-polarity-opinion', 'tef26-gr-17-l1-polarite-opinion'],
    b('Opinion polarity: croire & penser in negative and interrogative clauses', 'Polarité et certitude : croire et penser négatifs et interrogatifs'),
    b('Control mood shifts when opinion verbs move from assertion to doubt, negation, or inverted questions.', 'Maîtriser le basculement indicatif/subjonctif selon la forme affirmative, négative ou interrogative de croire et penser.'),
    [
      b('Contrast affirmative assertion (+ indicative) with negative/interrogative doubt (+ subjunctive)', 'Opposer assertion affirmative (+ indicatif) et doute négatif ou interrogatif (+ subjonctif)'),
      b('Handle negative-interrogative rhetorical questions (Ne pensez-vous pas que + indicative)', 'Reconnaître les interro-négatives rhétoriques suivies de l’indicatif'),
      b('Conjugate irregular subjunctive stems (pouvoir) accurately in formal C1 clauses', 'Conjuguer sans erreur le subjonctif présent de verbes irréguliers clés comme pouvoir'),
    ],
    12,
    [
      exam(
        b('Why TEF C1 treats mood as semantic modulation', 'Pourquoi le TEF C1 teste le mode comme nuance de sens'),
        b(
          'At B1, learners memorize simple triggers like *il faut que*. At **C1 (NCLC 9-10+)**, TEF Reading, Listening, and Writing test **stance modulation**: the same verb (**croire, penser, trouver, être sûr**) takes the **indicative** when presenting an assumption as real, and shifts to the **subjunctive** when negation or inverted questioning suspends commitment.',
          'Au B1, on retient des déclencheurs automatiques (*il faut que*). Au **C1 (NCLC 9-10+)**, le TEF évalue la **modulation énonciative** : un même verbe (**croire, penser, trouver, être certain**) appelle l’**indicatif** pour poser un fait assumé, et bascule au **subjonctif** dès que la négation ou l’inversion interrogative suspend l’adhésion.',
        ),
      ),
      card(
        b('Affirmative vs negative vs interrogative opinion verbs', 'Verbes d’opinion : affirmatif, négatif et interrogatif'),
        b(
          'Compare all four sentence polarities before picking a mood in C1 Lexique or Reading.',
          'Comparez les quatre polarités avant de choisir le mode en contexte C1.',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Default mood', 'Mode dominant'), b('Nuance & example', 'Nuance et exemple')],
            rows: [
              [b('Affirmative', 'Affirmative'), b('Indicative', 'Indicatif'), 'Je crois qu’il **a** raison.'],
              [b('Negative (doubt)', 'Négative (doute)'), b('Subjunctive', 'Subjonctif'), 'Je ne crois pas qu’il **ait** raison.'],
              [b('Inverted question', 'Interrogative inversée'), b('Subjunctive', 'Subjonctif'), 'Croyez-vous qu’il **puisse** réussir ?'],
              [b('Negative-interrogative (rhetorical)', 'Interro-négative'), b('Indicative', 'Indicatif'), 'Ne pensez-vous pas qu’il **est** temps d’agir ?'],
            ],
          },
          ex: [
            ['Il est indéniable que cette réforme produit déjà des effets.', 'It is undeniable that this reform is already producing effects.'],
            ['On ne saurait affirmer que ce modèle soit infaillible.', 'One could hardly claim that this model is infallible.'],
          ],
        },
      ),
      flash(
        b('Certainty & doubt modulators at C1', 'Modulateurs de certitude et de doute C1'),
        [
          ['il est indéniable que (+ ind.)', b('it is undeniable that', 'il est impossible de nier que')],
          ['tout porte à croire que (+ ind.)', b('everything suggests that', 'tout indique fortement que')],
          ['il va sans dire que (+ ind.)', b('it goes without saying that', 'cela est évident')],
          ['je doute fort que (+ subj.)', b('I strongly doubt that', 'j’ai de très sérieux doutes que')],
          ['il n’est pas certain que (+ subj.)', b('it is not certain that', 'rien ne garantit que')],
          ['on ne saurait affirmer que (+ subj.)', b('one cannot claim that', 'on ne peut pas soutenir que')],
        ],
      ),
      doc(
        DOC_REFORM,
        b('In DOC_REFORM, why does the journalist switch from « puisse » / « obtienne » to « reprendront »?', 'Dans cet article, pourquoi le chroniqueur passe-t-il de « puisse » / « obtienne » au futur « reprendront » ?'),
        [
          b('Because the first two verbs express parliamentary doubt, whereas the final clause states a highly likely resumption.', 'Parce que les deux premiers verbes expriment l’incertitude politique, tandis que la dernière phrase exprime une forte probabilité.'),
          b('Because « tout porte à croire que » always requires the subjunctive in French.', 'Parce que « tout porte à croire que » exige toujours le subjonctif en français.'),
          b('Because the reporter considers the tax reform already passed yesterday evening.', 'Parce que le journaliste considère que la loi fiscale a déjà été votée hier soir.'),
          b('Because negative opinions in the plural never trigger the subjunctive.', 'Parce que les verbes d’opinion négatifs au pluriel n’appellent jamais le subjonctif.'),
        ],
        {
          explain: b('« Ne pensent pas que » and « il est peu probable que » trigger subjunctive (« puisse », « obtienne »); « tout porte à croire que » expresses strong probability -> indicative (« reprendront »).', '« Ne pensent pas que » et « peu probable que » appellent le subjonctif ; « tout porte à croire que » traduit une forte quasi-certitude -> indicatif.'),
        },
      ),
      mc(
        P.form,
        ['puisse', 'peut', 'pourra', 'pouvait'],
        {
          fr: 'Franchement, je ne pense pas qu’une telle mesure ___ résoudre à elle seule la crise du recrutement.',
          explain: b('Negative « je ne pense pas que » marks doubt/rejection -> present subjunctive « puisse ».', '« Je ne pense pas que » introduit un doute ou une réserve -> subjonctif présent « puisse ».'),
        },
      ),
      mc(
        P.form,
        ['a fait', 'ait fait', 'fasse', 'ferait'],
        {
          fr: 'En examinant les résultats de l’an passé, ne trouvez-vous pas que cette stratégie ___ déjà ses preuves ?',
          explain: b('A negative-interrogative question (« Ne trouvez-vous pas que… ») expects agreement and asserts a fact -> indicative « a fait ».', 'L’interro-négative rhétorique (« Ne trouvez-vous pas que… ») exprime une quasi-certitude partagée -> indicatif « a fait ».'),
        },
      ),
      conj(
        'pouvoir',
        b('present subjunctive', 'subjonctif présent'),
        [
          ['que je', 'puisse'],
          ['que tu', 'puisses'],
          ['qu’il / elle', 'puisse'],
          ['que nous', 'puissions'],
          ['que vous', 'puissiez'],
          ['qu’ils / elles', 'puissent'],
        ],
        {
          given: [0],
          explain: b('Note the uniform irregular stem « puiss- » across all six persons (no « pouv- » in subjunctive!).', 'Retenez le radical unique « puiss- » à toutes les personnes du subjonctif présent.'),
        },
      ),
      gap(
        P.completeText,
        'Il n’est pas évident que ce compromis ___ durable ; pourtant, il est indéniable qu’il ___ une avancée réelle, même si personne ne croit qu’il ___ à tous les syndicats.',
        [['soit'], ['constitue'], ['convienne']],
        {
          choices: [
            ['soit', 'est', 'sera'],
            ['constitue', 'constitua', 'constituât'],
            ['convienne', 'convient', 'conviendra'],
          ],
          explain: b('il n’est pas évident que -> subj. « soit »; il est indéniable que -> ind. « constitue »; personne ne croit que -> subj. « convienne ».', 'Doute (« soit »), constat certain (« constitue ») et négation (« convienne »).'),
        },
      ),
      sort(
        b('Sort each sentence opener: Calls for Indicative or Calls for Subjunctive.', 'Classez chaque amorce : appelle l’indicatif ou appelle le subjonctif.'),
        [b('Indicative (high certainty)', 'Indicatif (certitude)'), b('Subjunctive (doubt / reserve)', 'Subjonctif (doute / réserve)')],
        [
          ['Il est indéniable que…', 0],
          ['Pensez-vous réellement que…', 1],
          ['Tout porte à croire que…', 0],
          ['On ne saurait prétendre que…', 1],
          ['Ne croyez-vous pas que…', 0],
          ['Il n’est pas acquis que…', 1],
        ],
      ),
      ord(
        P.order,
        'Croyez-vous vraiment que cette concession suffise à rassurer les investisseurs ?',
        {
          tr: b('Do you really believe this concession is enough to reassure investors?', 'Croyez-vous vraiment que cette concession suffise à rassurer les investisseurs ?'),
          extra: ['suffit'],
          explain: b('Inverted question « Croyez-vous… que » opens genuine uncertainty -> subjunctive « suffise ».', 'L’interrogation par inversion exprime le doute et appelle le subjonctif « suffise ».'),
        },
      ),
    ],
    [
      b('Affirmative croire/penser -> indicative; negative or inverted interrogative -> subjunctive.', 'Croire/penser affirmatif -> indicatif ; négatif ou interrogatif inversé -> subjonctif.'),
      b('Rhetorical negative questions (« Ne pensez-vous pas que… ») take the indicative because they assert an obvious point.', 'L’interro-négative (« Ne pensez-vous pas que… ») prend l’indicatif car le locuteur cherche l’accord sur une évidence.'),
      b('Lock in « tout porte à croire que + indicatif » vs « il n’est pas certain / acquis que + subjonctif ».', 'Retenez « tout porte à croire que + indicatif » face à « il n’est pas certain que + subjonctif ».'),
    ],
    [
      ['indéniable', b('undeniable', 'qu’on ne peut pas nier')],
      ['être acquis que', b('to be settled / taken as certain that', 'être tenu pour certain')],
      ['on ne saurait', b('one could not / hardly', 'on ne pourrait pas')],
      ['tout porte à croire', b('everything points to / suggests', 'tout laisse fortement penser')],
      ['une avancée', b('a breakthrough / step forward', 'progrès notable')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-17-l2-il-semble-que', 'tef26-gr-17-l2-il-semble-que-fr'],
    b('The classic C1 split: il semble que vs il me semble que', 'L’opposition reine du C1 : il semble que ou il me semble que'),
    b('Master the mood contrast between impersonal il semble que, personal il me semble que, hearsay il paraît que, and probable vs possible.', 'Maîtriser le choix du mode après il semble que, il me semble que, il paraît que, il est probable et il est possible.'),
    [
      b('Distinguish il semble que (+ subjunctive) from il me/lui semble que (+ indicative)', 'Opposer il semble que (+ subjonctif) et il me/lui semble que (+ indicatif)'),
      b('Contrast il est probable / vraisemblable que (+ indicative) with il est possible / il se peut que (+ subjunctive)', 'Distinguer probabilité (+ indicatif) et simple possibilité (+ subjonctif)'),
      b('Recognize hearsay « il paraît que » as an indicative rumour marker', 'Reconnaître « il paraît que » suivi de l’indicatif'),
    ],
    12,
    [
      trap(
        b('Why adding « me / nous / lui » flips the mood of « il semble que »', 'Pourquoi l’ajout de « me / nous / lui » renverse le mode'),
        b(
          'This is one of the most tested C1 traps in TEF Lexique & Structure: **Il semble que** (purely impersonal, no pronoun) presents an uncertain appearance and normally takes the **subjunctive** (*Il semble que le dossier **soit** incomplet*). Add a personal pronoun (**il me / te / lui / nous semble que**), and the speaker states a **personal conviction** -> **indicative** (*Il me semble que le dossier **est** complet*). Likewise, **il paraît que** (rumour/hearsay) always takes the **indicative**.',
          'C’est l’un des pièges favoris du TEF C1 : **Il semble que** (impersonnel, sans pronom) évoque une simple apparence incertaine et appelle normalement le **subjonctif** (*Il semble que le dossier **soit** incomplet*). Dès qu’on ajoute un pronom personnel (**il me / lui / nous semble que**), on formule un jugement personnel assumé -> **indicatif** (*Il me semble que le dossier **est** complet*). De même, **il paraît que** (ouï-dire) appelle toujours l’**indicatif**.',
        ),
      ),
      card(
        b('Probability vs possibility at C1', 'Probabilité et possibilité : la frontière des modes'),
        b(
          'Probability leans toward reality (**indicative**); mere possibility leaves the door open to doubt (**subjunctive**).',
          'La probabilité s’oriente vers le réel (**indicatif**) ; la simple possibilité maintient le doute (**subjonctif**).',
        ),
        {
          table: {
            head: [b('Expression', 'Tournure'), b('Standard TEF mood', 'Mode attendu au TEF'), b('Example', 'Exemple')],
            rows: [
              ['il semble que', b('Subjunctive', 'Subjonctif'), 'Il semble que la grève **dure** encore.'],
              ['il me / nous semble que', b('Indicative', 'Indicatif'), 'Il me semble que cette grève **est** légitime.'],
              ['il paraît que', b('Indicative', 'Indicatif'), 'Il paraît que le directeur **a** démissionné.'],
              ['il est probable / vraisemblable que', b('Indicative', 'Indicatif'), 'Il est probable qu’il **viendra**.'],
              ['il est possible / il se peut que', b('Subjunctive', 'Subjonctif'), 'Il se peut qu’il **vienne**.'],
              ['il est peu probable / peu vraisemblable que', b('Subjunctive', 'Subjonctif'), 'Il est peu probable qu’elle **accepte**.'],
            ],
          },
        },
      ),
      flash(
        b('Epistemic mood triggers', 'Déclencheurs épistémiques (certitude / doute)'),
        [
          ['il semble que (+ subj.)', b('it seems that (unverified appearance)', 'il apparaît sans certitude que')],
          ['il me semble que (+ ind.)', b('it seems to me that (personal view)', 'à mon avis, j’ai le sentiment que')],
          ['il paraît que (+ ind.)', b('reportedly / people say that', 'selon la rumeur, on raconte que')],
          ['il est vraisemblable que (+ ind.)', b('it is likely / plausible that', 'il est hautement probable que')],
          ['il se peut que (+ subj.)', b('it may be that', 'il est possible que')],
          ['il est peu vraisemblable que (+ subj.)', b('it is unlikely that', 'il paraît peu probable que')],
        ],
      ),
      hear(
        'À la rédaction économique ce matin, il me semble que la direction a nettement sous-estimé l’impact de la hausse des taux. En revanche, il semble que les représentants syndicaux soient encore divisés sur le calendrier de reprise des discussions.',
        b('In the radio commentary, how does the speaker treat the two statements differently?', 'Dans cette chronique, comment le journaliste nuance-t-il les deux affirmations ?'),
        [
          b('He presents the underestimated rate impact as his personal conviction, and the union division as a tentative outward observation.', 'Il présente la sous-estimation comme sa conviction personnelle, et la division syndicale comme une apparence encore incertaine.'),
          b('He treats both claims as confirmed official press releases.', 'Il présente les deux informations comme des communiqués officiels confirmés.'),
          b('He doubts that management underestimated rate hikes at all.', 'Il doute totalement que la direction ait sous-estimé la hausse des taux.'),
          b('He asserts with 100% certainty that unions have already ended talks.', 'Il affirme avec une certitude absolue que les syndicats ont rompu le dialogue.'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('« Il me semble que + a sous-estimé » (personal judgment, indicative) contrasts with « il semble que + soient divisés » (uncertain appearance, subjunctive).', '« Il me semble que » + indicatif traduit une conviction personnelle ; « il semble que » + subjonctif signale une apparence non vérifiée.'),
        },
      ),
      mc(
        P.form,
        ['a pris', 'ait pris', 'prenne', 'prendrait'],
        {
          fr: 'En relisant le procès-verbal, il me semble que le comité ___ la décision la plus sage.',
          explain: b('With personal pronoun « me », « il me semble que » expresses personal belief -> indicative « a pris ».', 'Avec le pronom « me », « il me semble que » appelle l’indicatif (« a pris »).'),
        },
      ),
      mc(
        P.form,
        ['pourra', 'puisse', 'pouvoir', 'ait pu'],
        {
          fr: 'Vu l’ampleur des fonds déjà débloqués, il est très vraisemblable que le chantier ___ ouvrir avant l’hiver.',
          explain: b('Affirmative « il est vraisemblable que » expresses strong probability -> indicative « pourra » (unlike « peu vraisemblable », which takes subjunctive).', '« Il est vraisemblable que » (affirmatif) exprime la forte probabilité -> indicatif futur « pourra ».'),
        },
      ),
      gap(
        P.completeText,
        'Il semble que l’accord ___ encore fragile ; toutefois, il paraît que les deux parties ___ signé un protocole d’attente, bien qu’il se ___ que le vote final soit reporté.',
        [['soit'], ['ont'], ['puisse']],
        {
          choices: [
            ['soit', 'est', 'sera'],
            ['ont', 'aient', 'soient'],
            ['puisse', 'peut', 'pourra'],
          ],
          explain: b('il semble que -> subj. « soit »; il paraît que -> ind. « ont »; il se peut que -> subj. « puisse ».', 'Il semble que + subjonctif (« soit »), il paraît que + indicatif (« ont »), il se peut que + subjonctif (« puisse »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['il me semble que', b('indicative (personal conviction)', 'indicatif (opinion personnelle)')],
          ['il semble que', b('subjunctive (uncertain appearance)', 'subjonctif (apparence incertaine)')],
          ['il est probable que', b('indicative (high likelihood)', 'indicatif (forte probabilité)')],
          ['il se peut que', b('subjunctive (mere possibility)', 'subjonctif (simple éventualité)')],
          ['il paraît que', b('indicative (hearsay / rumour)', 'indicatif (ouï-dire, rumeur)')],
        ],
      ),
      ord(
        P.order,
        'Il semble que la municipalité ait retenu l’option la plus prudente.',
        {
          tr: b('It seems that the municipality chose the most cautious option.', 'Il semble que la municipalité ait retenu l’option la plus prudente.'),
          extra: ['a'],
          explain: b('Impersonal « Il semble que » triggers the past subjunctive « ait retenu ».', '« Il semble que » appelle le subjonctif passé « ait retenu ».'),
        },
      ),
      dict(
        'Il me semble que ce calendrier reste réaliste, bien qu’il puisse paraître ambitieux.',
        {
          voice: 'm',
          hint: b('Watch the mood contrast: indicative « reste » after « il me semble que », then subjunctive « puisse » after « bien qu’il ».', 'Observez le contraste : indicatif « reste » après « il me semble que », puis subjonctif « puisse » après « bien que ».'),
        },
      ),
    ],
    [
      b('Il semble que -> subjunctive (impersonal appearance); il me/nous/lui semble que -> indicative (personal conviction).', 'Il semble que -> subjonctif (apparence) ; il me/lui semble que -> indicatif (jugement personnel).'),
      b('Il paraît que (rumour) and affirmative il est probable / vraisemblable que always take the indicative.', 'Il paraît que et les tournures affirmatives il est probable / vraisemblable que exigent l’indicatif.'),
      b('Negative probability (il est peu probable / peu vraisemblable que) and possibility (il est possible / il se peut que) call for the subjunctive.', 'La probabilité niée (peu probable) et la possibilité (il est possible, il se peut que) appellent le subjonctif.'),
    ],
    [
      ['il paraît que', b('reportedly / word has it that', 'on dit que, selon la rumeur')],
      ['vraisemblable', b('plausible / likely', 'qui a l’apparence du vrai')],
      ['il se peut que', b('it may happen that', 'il est possible que')],
      ['un protocole d’attente', b('an interim agreement', 'accord provisoire en attendant mieux')],
      ['sous-estimer', b('to underestimate', 'évaluer au-dessous de sa valeur réelle')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-17-l3-relatives-superlatives', 'tef26-gr-17-l3-relatives-superlatifs'],
    b('Relative clauses: hypothetical search & superlative scope', 'Relatives C1 : recherche hypothétique et portée du superlatif'),
    b('Decode how mood shifts relative clauses between concrete facts and ideal searches, and master le seul / le meilleur / aucun.', 'Distinguer fait avéré et quête hypothétique dans les relatives, et maîtriser le seul, le meilleur et aucun.'),
    [
      b('Contrast hypothetical relatives (+ subjunctive) with concrete factual relatives (+ indicative)', 'Opposer relative hypothétique (+ subjonctif) et relative factuelle (+ indicatif)'),
      b('Choose indicative vs subjunctive after le seul, l’unique, le premier, and le meilleur', 'Choisir avec nuance entre indicatif et subjonctif après le seul, l’unique, le premier et le meilleur'),
      b('Apply relative modulation cleanly in a live municipal policy debate and oral turn', 'Utiliser la nuance modale des relatives dans un débat municipal et à l’oral'),
    ],
    13,
    [
      tip(
        b('Two C1 questions in one relative clause: does it exist yet, and is it a judgment or a raw fact?', 'Deux questions clés dans la relative C1 : existence incertaine et jugement subjectif'),
        b(
          '1. **Existence vs search**: *« Nous cherchons un juriste qui **maîtrise** le droit maritime »* (subjunctive: we are not sure such a person is available) vs *« Nous avons recruté un juriste qui **maîtrise** ce domaine »* (indicative: verified reality!).\n2. **Superlatives & restrictives** (**le meilleur, le seul, l’unique, le premier**): use the **subjunctive** for subjective praise or sweeping judgment (*C’est la meilleure piste qu’on **ait** explorée*), and the **indicative** for an indisputable factual record (*Voici la seule candidate qui **a** déjà déposé son dossier ce matin*).',
          '1. **Quête ou réalité** : *« Nous cherchons un juriste qui **sache**… »* (subjonctif : existence non garantie) contre *« Nous collaborons avec un juriste qui **sait**… »* (indicatif : fait avéré).\n2. **Superlatifs et restrictifs** (**le meilleur, le seul, l’unique, le premier**) : employez le **subjonctif** pour un jugement de valeur subjectif (*C’est l’étude la plus fine qui **ait** été publiée*), mais l’**indicatif** pour un fait objectif vérifiable (*C’est l’unique clause qui **a** été signée hier*).',
        ),
      ),
      card(
        b('Side-by-side relative mood contrasts', 'Contrastes de sens dans les propositions relatives'),
        b(
          'Notice how changing one verb form changes whether the speaker guarantees existence or states an open wish.',
          'Observez comment un seul changement de mode modifie le statut réel ou hypothétique de l’antécédent.',
        ),
        {
          ex: [
            ['Je veux un logement qui soit lumineux et bien isolé.', 'I want an apartment that is bright and well insulated (wish/criteria -> subjunctive).'],
            ['J’ai visité un logement qui est lumineux et bien isolé.', 'I visited an apartment that is bright and well insulated (concrete fact -> indicative).'],
            ['Il n’y a personne ici qui puisse contester ce chiffre.', 'There is nobody here who can challenge this figure (negative antecedent -> subjunctive).'],
            ['C’est le premier train qui part pour Québec à 6 h.', 'This is the first train that leaves for Québec City at 6 a.m. (objective timetable -> indicative).'],
          ],
        },
      ),
      doc(
        DOC_HOUSING,
        b('In DOC_HOUSING, why does the author use subjunctive « garantisse » and « ait voté », then indicative « a été intégrée »?', 'Dans cette lettre, pourquoi l’auteur emploie-t-il « garantisse » et « ait voté », puis l’indicatif « a été intégrée » ?'),
        [
          b('« Garantisse » expresses an unfulfilled goal, « ait voté » expresses a subjective superlative judgment, and « a été intégrée » states a verified rule in Tuesday’s text.', '« Garantisse » exprime un idéal encore cherché, « ait voté » un jugement superlatif, et « a été intégrée » un fait vérifié dans le texte voté.'),
          b('Because passive verbs in relative clauses can never take the subjunctive.', 'Parce que les verbes passifs dans une relative ne se mettent jamais au subjonctif.'),
          b('Because « l’unique » never accepts the subjunctive in modern French.', 'Parce que « l’unique » refuse toujours le subjonctif en français moderne.'),
          b('Because the author forgot the rule on Tuesday’s housing program.', 'Parce que l’auteur hésite sur l’existence du programme voté mardi.'),
        ],
        {
          explain: b('Ideal aim (« qui garantisse ») + subjective praise (« le plus ambitieux que… ait voté ») -> subjunctive; concrete clause actually printed in the bylaw (« qui a été intégrée ») -> indicative.', 'Objectif idéal et jugement superlatif au subjonctif ; clause objective réellement inscrite au règlement à l’indicatif.'),
        },
      ),
      mc(
        P.form,
        ['sache', 'sait', 'saura', 'savait'],
        {
          fr: 'Pour ce poste stratégique, nous sommes à la recherche d’un médiateur qui ___ concilier fermeté et diplomatie.',
          explain: b('« À la recherche d’un médiateur qui… » seeks a profile not yet found -> hypothetical relative -> subjunctive « sache ».', 'On cherche un profil idéal qui n’est pas encore identifié -> relative hypothétique au subjonctif (« sache »).'),
        },
      ),
      mc(
        P.form,
        ['a', 'ait', 'soit', 'aura'],
        {
          fr: 'Voici le dossier complet : c’est la seule candidate qui ___ déjà validé toutes les épreuves techniques ce matin.',
          explain: b('« Voici… » + concrete verified event this morning -> objective factual statement with « la seule » -> indicative « a ».', '« Voici » désigne un fait objectif vérifié ce matin même -> indicatif « a » malgré « la seule ».'),
        },
      ),
      hear(
        'Chers collègues, nous avons déjà recruté une directrice de projet qui maîtrise parfaitement les marchés publics. En revanche, nous cherchons encore un analyste financier qui puisse modéliser les scénarios sur dix ans avant la présentation de décembre.',
        b('Which statement accurately reflects the recruitment status announced by the speaker?', 'Quelle affirmation correspond exactement au bilan du recrutement annoncé ?'),
        [
          b('The project director is already hired, whereas the financial analyst is still being sought.', 'La directrice de projet est déjà recrutée, alors que l’analyste financier reste encore à trouver.'),
          b('Both the project director and the financial analyst have already started work.', 'La directrice de projet et l’analyste financier ont tous deux déjà pris leurs fonctions.'),
          b('Neither position has been filled yet before December.', 'Aucun des deux postes n’a encore été pourvu avant décembre.'),
          b('The financial analyst has already modelled the ten-year scenarios.', 'L’analyste financier a déjà modélisé les scénarios sur dix ans.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('« Avons déjà recruté… qui maîtrise » (fact) vs « cherchons encore… qui puisse » (hypothetical search, subjunctive).', '« Qui maîtrise » (poste pourvu) contraste avec « cherchons encore… qui puisse » (recherche encore ouverte).'),
        },
      ),
      dlg(
        b('Debating a municipal transit plan with relative nuance', 'Débattre d’un plan de mobilité avec nuance relative'),
        b('Julie doubts your city’s new shuttle proposal. Respond using C1 relative and concessive mood modulation.', 'Julie doute du nouveau projet de navettes. Répondez en modulant avec précision indicatif et subjonctif.'),
        [['Julie', 'f'], ['Vous', 'm']],
        [
          [0, 'Tu défends cette ligne de navettes, mais y a-t-il vraiment une entreprise locale qui dispose de véhicules électriques fiables ?'],
          [1, {
            options: [
              'Justement, j’ai visité hier une société régionale qui dispose déjà de douze minibus silencieux ; c’est même l’offre la plus solide que nous ayons reçue.',
              'Non, nous espérons qu’une entreprise existera qui a déjà douze minibus silencieux.',
              'Bien qu’aucune société n’a de véhicules fiables, je suis sûr que c’est parfait.',
            ],
            explain: b('First clause states a verified company you visited (« qui dispose » indicative); second uses subjective superlative (« que nous ayons reçue » subjunctive).', 'Fait constaté (« qui dispose » à l’indicatif) puis évaluation superlative (« que nous ayons reçue » au subjonctif).'),
          }],
          [0, 'Et si la fréquentation chute en janvier dès qu’il gèle ?'],
          [1, {
            options: [
              'C’est justement pour éviter cela que nous voulons un contrat qui prévoie des horaires modulables selon la saison, bien que le tarif de base reste fixe.',
              'Il faut un contrat qui prévoit des horaires modulables même si personne ne sait s’il existe.',
              'Je ne connais aucun contrat qui prévoit cela mais je veux le signer aujourd’hui.',
            ],
            explain: b('Desired contract feature not yet signed (« qui prévoie » subjunctive) + concession (« bien que… reste »).', 'Clause recherchée dans le futur contrat (« qui prévoie » au subjonctif) et concession (« bien que »).'),
          }],
        ],
      ),
      conj(
        'savoir',
        b('present subjunctive', 'subjonctif présent'),
        [
          ['que je', 'sache'],
          ['que tu', 'saches'],
          ['qu’il / elle', 'sache'],
          ['que nous', 'sachions'],
          ['que vous', 'sachiez'],
          ['qu’ils / elles', 'sachent'],
        ],
        {
          given: [0],
          explain: b('Irregular stem « sach- » throughout the present subjunctive: essential for « chercher quelqu’un qui sache… ».', 'Radical irrégulier « sach- » à toutes les personnes : indispensable pour les relatives hypothétiques.'),
        },
      ),
      gap(
        P.completeText,
        'Y a-t-il ici un juriste qui ___ trancher ce litige ? Nous avons consulté le meilleur avocat que le barreau ___ désigner, mais l’unique preuve qui ___ au dossier demeure insuffisante.',
        [['puisse'], ['ait pu'], ['figure']],
        {
          choices: [
            ['puisse', 'peut', 'pourra'],
            ['ait pu', 'a pu', 'pouvait'],
            ['figure', 'figurât', 'soit figuré'],
          ],
          explain: b('Questioning existence (« Y a-t-il… qui puisse » -> subj.); superlative (« le meilleur… que… ait pu » -> past subj.); concrete file evidence (« qui figure » -> ind.).', 'Existence interrogée (« puisse »), superlatif (« ait pu ») et fait matériel dans le dossier (« figure »).'),
        },
      ),
      say(
        'C’est sans doute l’approche la plus équilibrée que nous ayons envisagée jusqu’ici.',
        b('This is without doubt the most balanced approach we have considered so far.', 'C’est sans doute l’approche la plus équilibrée que nous ayons envisagée jusqu’à présent.'),
        { tip: b('Deliver the superlative subjunctive « ayons envisagée » fluidly with natural C1 rhythm.', 'Enchaînez avec naturel le subjonctif superlatif « que nous ayons envisagée ».'), },
      ),
    ],
    [
      b('Hypothetical/desired antecedents (« chercher un expert qui sache ») take the subjunctive; verified ones (« j’ai trouvé un expert qui sait ») take the indicative.', 'Antécédent recherché ou hypothétique -> subjonctif ; réalité vérifiée -> indicatif.'),
      b('After le seul / l’unique / le meilleur, use the subjunctive for subjective evaluation, and the indicative for an indisputable objective fact.', 'Après le seul / l’unique / le meilleur : subjonctif pour un jugement subjectif, indicatif pour un fait objectif brut.'),
      b('Negative antecedents (personne qui…, aucun projet qui…, rien qui…) take the subjunctive.', 'Un antécédent négatif (personne, aucun, rien qui…) entraîne le subjonctif.'),
    ],
    [
      ['un litige', b('a legal dispute', 'désaccord ou conflit juridique')],
      ['le barreau', b('the bar association', 'ordre professionnel des avocats')],
      ['la mixité sociale', b('social diversity in housing', 'cohabitation de revenus variés')],
      ['modulable', b('adjustable / flexible', 'qu’on peut adapter selon les besoins')],
      ['trancher un litige', b('to settle a dispute', 'résoudre un différend par décision')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-17-l4-conjunctions-moods', 'tef26-gr-17-l4-conjonctions-modes'],
    b('Conjunctions & mood shifts: de sorte que, après que, à supposer que', 'Conjonctions nuancées : de sorte que, après que, à supposer que'),
    b('Control subordinating conjunctions that flip between goal and result, and avoid the widespread « après que + subjonctif » error.', 'Distinguer but et conséquence après de sorte que, et maîtriser après que + indicatif face à avant que + subjonctif.'),
    [
      b('Contrast de sorte que / de manière que + subjunctive (purpose) vs + indicative (observed result)', 'Opposer de sorte que + subjonctif (but) et + indicatif (conséquence réelle)'),
      b('Respect the formal TEF standard « après que + indicative » vs « avant que (+ ne) + subjunctive »', 'Appliquer la norme TEF « après que + indicatif » face à « avant que (+ ne) + subjonctif »'),
      b('Use C1 conditional & concessive conjunctions (à supposer que, pourvu que, sans que, bien que)', 'Manier à supposer que, pourvu que, sans que et bien que sans faute de mode'),
    ],
    13,
    [
      card(
        b('Conjunctions that flip mood with meaning', 'Les conjonctions à double mode selon le sens'),
        b(
          'In TEF C1, **de sorte que**, **de façon que**, and **de manière que** change mood depending on whether the clause expresses an **intended purpose** or an **actual result**.',
          'Au TEF C1, **de sorte que**, **de façon que** et **de manière que** changent de mode selon qu’ils expriment un **objectif visé** ou une **conséquence constatée**.',
        ),
        {
          table: {
            head: [b('Conjunction', 'Conjonction'), b('With Subjunctive', 'Avec subjonctif'), b('With Indicative', 'Avec indicatif')],
            rows: [
              ['de sorte que / de façon que', b('Purpose / goal: Agissez de sorte qu’il comprenne.', 'But recherché : Agissez de sorte qu’il comprenne.'), b('Actual result: Il a agi de sorte qu’on l’a compris.', 'Résultat réel : Il a agi de sorte qu’on l’a compris.')],
              ['tout… que', b('Concession (formal/literary): Tout habile qu’il soit…', 'Concession soutenue : Tout habile qu’il soit…'), b('Also acceptable for concrete reality: Tout habile qu’il est…', 'Fait constaté : Tout habile qu’il est…')],
              ['si bien que', b('Never subjunctive!', 'Jamais de subjonctif !'), b('Always indicative (result): …si bien qu’il a cédé.', 'Toujours indicatif : …si bien qu’il a cédé.')],
              ['avant que / jusqu’à ce que', b('Always subjunctive: avant qu’il ne parte.', 'Toujours subjonctif : avant qu’il ne parte.'), b('Never indicative', 'Jamais d’indicatif')],
              ['après que', b('Avoided in formal TEF norms', 'Évité dans la norme écrite TEF'), b('Always indicative (real prior event): après qu’il est parti.', 'Toujours indicatif : après qu’il est parti.')],
            ],
          },
        },
      ),
      trap(
        b('Two traps TEF graders catch instantly: « après que » and « malgré que »', 'Deux fautes repérées aussitôt : « après que » et « malgré que »'),
        b(
          'Even though spoken French often puts the subjunctive after **après que**, official academic French and TEF Lexique require the **indicative** because the action has already occurred (*après que la loi **a été votée** / **fut votée** / **aura été votée***). Second trap: avoid *malgré que* in formal writing! Use **bien que + subjunctive** or **malgré + noun**.',
          'Bien que l’oral familier glisse souvent vers le subjonctif après **après que**, la norme académique et le TEF exigent l’**indicatif**, car l’action est accomplie (*après que le texte **a été voté** / **aura été voté***). Second piège : bannissez *malgré que* à l’écrit ; employez **bien que + subjonctif** ou **malgré + nom**.',
        ),
      ),
      flash(
        b('C1 conjunctions & required moods', 'Conjonctions C1 et modes exigés'),
        [
          ['de sorte que (+ subj.)', b('so that (intended goal)', 'dans le but que')],
          ['de sorte que (+ ind.)', b('with the result that (actual outcome)', 'si bien que (fait avéré)')],
          ['après que (+ ind.)', b('after (accomplished fact)', 'une fois que (fait réel)')],
          ['avant que (+ ne + subj.)', b('before (not yet realized)', 'auparavant, avant le moment où')],
          ['à supposer que (+ subj.)', b('assuming / supposing that', 'en admettant l’hypothèse que')],
          ['sans que (+ subj., NO pas)', b('without (someone doing)', 'sans le fait que')],
        ],
      ),
      mc(
        P.form,
        ['puissent', 'peuvent', 'ont pu', 'pouvaient'],
        {
          fr: 'Le règlement sera simplifié dès le mois prochain de manière que les nouveaux arrivants ___ déposer leur dossier en ligne sans délai.',
          explain: b('Future goal/purpose (« sera simplifié… de manière que ») -> subjunctive « puissent ».', 'Objectif visé pour le mois prochain (« de manière que » = afin que) -> subjonctif « puissent ».'),
        },
      ),
      mc(
        P.form,
        ['a rendu', 'ait rendu', 'rende', 'rendît'],
        {
          fr: 'La séance plénière n’a repris qu’après que la commission juridique ___ son avis motivé.',
          explain: b('« Après que » + completed real event requires the indicative (« a rendu »), NOT subjunctive.', '« Après que » introduit un fait accompli et appelle l’indicatif (« a rendu »).'),
        },
      ),
      sort(
        b('Sort each conjunction: Always Subjunctive vs Always Indicative (in formal TEF standard).', 'Classez chaque locution : toujours subjonctif ou toujours indicatif (norme TEF).'),
        [b('Always Subjunctive', 'Toujours subjonctif'), b('Always Indicative', 'Toujours indicatif')],
        [
          ['avant que', 0],
          ['après que', 1],
          ['à moins que', 0],
          ['si bien que', 1],
          ['pourvu que', 0],
          ['tandis que', 1],
        ],
      ),
      gap(
        P.completeText,
        'À supposer que ce décret ___ adopté demain, nous réagirons sans qu’il y ___ de rupture de service, mais seulement après que le ministère ___ publié la circulaire officielle.',
        [['soit'], ['ait'], ['aura']],
        {
          choices: [
            ['soit', 'est', 'sera'],
            ['ait', 'a', 'aura'],
            ['aura', 'ait', 'eût'],
          ],
          explain: b('à supposer que -> subj. « soit »; sans qu’il y -> subj. « ait »; après que (future anteriority) -> ind. futur antérieur « aura publié ».', 'À supposer que + subjonctif (« soit »), sans que + subjonctif (« ait »), après que + futur antérieur indicatif (« aura »).'),
        },
      ),
      ord(
        P.order,
        'Nous modifierons le protocole de sorte que chaque dossier soit traité équitablement.',
        {
          tr: b('We will modify the protocol so that each file is handled fairly.', 'Nous modifierons le protocole de sorte que chaque dossier soit traité équitablement.'),
          extra: ['est'],
          explain: b('Intended aim of modifying the protocol -> subjunctive « soit traité ».', 'Finalité voulue de la modification -> subjonctif passif « soit traité ».'),
        },
      ),
      hear(
        'Attention au calendrier réglementaire : vous devez transmettre vos pièces avant qu’il ne soit trop tard, à moins que le greffe ne vous accorde une prolongation écrite. En aucun cas la commission ne statuera avant que votre justificatif n’ait été versé au dossier, et la notification suivra après que le président aura signé l’acte.',
        b('Which sequence of steps accurately reflects the procedural warning?', 'Quel enchaînement correspond exactement à la consigne juridique entendue ?'),
        [
          b('Submit documents before the deadline (unless granted an extension); the board acts only after filing, and notice comes after the chair signs.', 'Déposer les pièces avant l’échéance (sauf prolongation écrite) ; la commission ne décide qu’après enregistrement et notifie après signature du président.'),
          b('The board makes its ruling immediately, even before any document is added to the file.', 'La commission statue immédiatement avant même que le justificatif soit versé.'),
          b('Notifications are mailed out prior to the chair’s official signature.', 'La notification est envoyée avant même que le président signe l’acte.'),
          b('Applicants must wait until after the deadline before requesting a written extension.', 'Les candidats doivent attendre l’expiration du délai pour transmettre leurs pièces.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Note the sequence: submit before (« avant que » + subj.), unless (« à moins que » + subj.), wait until filing (« avant que… n’ait été versé »), notify after signature (« après que… aura signé » ind.).', 'Notez la chronologie stricte portée par « avant que », « à moins que » (subjonctif) et « après que » (futur antérieur indicatif).'),
        },
      ),
      dict(
        'Bien qu’il ait convaincu le jury, nous attendrons qu’il signe après que le décret sera paru.',
        {
          voice: 'm',
          hint: b('Pay attention to past subjunctive « ait convaincu », present subjunctive « signe », and future perfect indicative « sera paru » after « après que ».', 'Attention au subjonctif passé « ait convaincu », au subjonctif « signe » et au futur antérieur indicatif « sera paru ».'),
        },
      ),
    ],
    [
      b('De sorte que / de façon que + subjunctive = intended goal; + indicative = observed actual result.', 'De sorte que / de façon que + subjonctif = but ; + indicatif = conséquence constatée.'),
      b('Formal TEF norm: après que + indicative (completed/real), avant que (+ ne) + subjunctive (not yet done).', 'Norme TEF : après que + indicatif (fait accompli), avant que (+ ne) + subjonctif.'),
      b('Replace « malgré que » with « bien que + subjunctive » or « malgré + noun » in formal writing.', 'Évitez « malgré que » à l’écrit : utilisez « bien que + subjonctif » ou « malgré + nom ».'),
    ],
    [
      ['de sorte que', b('so that / with the result that', 'afin que (subj.) ou si bien que (ind.)')],
      ['à supposer que', b('assuming that', 'dans l’hypothèse où')],
      ['statuer', b('to rule / deliver a decision', 'rendre une décision officielle')],
      ['une circulaire', b('an official administrative directive', 'instruction écrite officielle')],
      ['verser au dossier', b('to file / add to the record', 'joindre officiellement aux pièces')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-17-l5-devoir-note', 'tef26-gr-17-l5-devoir-note-fr'],
    b('Graded TEF Assignment: C1 Subjunctive vs Indicative Modulation', 'Devoir noté type TEF : modulation subjonctif / indicatif C1'),
    b('Complete a timed C1 assessment combining editorial reading, listening mood shifts, tricky conjugations, and an analytical paragraph.', 'Réussissez un devoir noté C1 mêlant éditorial minuté, écoute de nuances, conjugaison avancée et paragraphe analytique.'),
    [
      b('Interpret subtle mood shifts in timed C1 press reading and audio commentary', 'Interpréter les changements de mode en lecture et en écoute C1 sous contrainte de temps'),
      b('Choose accurately between indicative and subjunctive across polarity, il semble, and conjunction traps', 'Choisir avec précision entre indicatif et subjonctif face aux pièges C1 classiques'),
      b('Write a 95-135 word C1 policy critique weaving three explicit mood modulations naturally', 'Rédiger une critique de politique publique de 95 à 135 mots intégrant trois modulations modales'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Precision Rules', 'Devoir noté type TEF : barème et stratégie C1'),
        b(
          'Answer every timed item carefully (zero penalty on TEF CE/CO, so never leave blanks). Focus on **why** the speaker switches mood (**il semble que** vs **il me semble que**, **après que** vs **avant que**, **de sorte que** goal vs outcome), complete the conjugation of **valoir**, and finish with a **95-135 word** analytical paragraph.',
          'Répondez à chaque question minutée sans rien laisser vide (zéro point négatif en CE/CO au TEF). Repérez la **valeur exacte** de chaque mode (**il semble que** / **il me semble que**, **après que** / **avant que**, **de sorte que** but ou résultat), conjuguez **valoir**, puis rédigez un paragraphe analytique de **95 à 135 mots**.',
        ),
      ),
      doc(
        DOC_C1_TEST,
        b('In DOC_C1_TEST, what contrast is the editorialist drawing across the first two sentences?', 'Dans cet éditorial, quel contraste l’auteur établit-il entre les deux premières phrases ?'),
        [
          b('Cities appear to underestimate digital outsourcing risks, yet it remains a solid fact that online portals cut waiting times in half.', 'Les villes semblent sous-estimer les risques numériques, mais il reste incontestable que la dématérialisation a réduit les délais de moitié.'),
          b('Digital portals failed to shorten waiting times despite municipalities protecting privacy.', 'La dématérialisation n’a pas réduit les délais bien que les mairies protègent les données.'),
          b('New security incidents have already destroyed public confidence in every municipality.', 'De nouveaux incidents ont déjà détruit toute confiance dans les mairies.'),
          b('Citizens want municipalities to abolish online portals immediately.', 'Les citoyens exigent la suppression immédiate des guichets en ligne.'),
        ],
        {
          timer: 75,
          explain: b('« Il semble que… sous-estiment » raises tentative concern; « il n’en demeure pas moins que… a réduit » asserts a solid factual benefit; « qui protège » + « avant que… ne viennent » frame future legal urgency.', 'Opposition entre inquiétude probable (« il semble que ») et gain factuel établi (« il n’en demeure pas moins que »).'),
        },
      ),
      hear(
        'Soyons clairs : je ne crois pas qu’il faille suspendre ce programme du jour au lendemain. En revanche, il me semble que les chiffres du dernier trimestre montrent un essoufflement réel, et j’attends qu’on ajuste le budget avant qu’il ne soit trop tard.',
        b('Why does the speaker use « faille » in sentence 1 and « montrent » in sentence 2?', 'Pourquoi l’intervenant emploie-t-il « faille » puis « montrent » ?'),
        [
          b('« Je ne crois pas que » rejects an abrupt suspension (subjunctive), while « il me semble que » states his personal reading of concrete quarterly data (indicative).', '« Je ne crois pas que » écarte une suspension brutale (subjonctif), tandis que « il me semble que » affirme son constat personnel sur les chiffres (indicatif).'),
          b('Because « falloir » does not exist in the present indicative.', 'Parce que le verbe « falloir » ne possède pas de présent de l’indicatif.'),
          b('Because the speaker doubts that the quarterly figures are real.', 'Parce que l’intervenant pense que les chiffres du trimestre sont inventés.'),
          b('Because « montrer » cannot be conjugated in the subjunctive.', 'Parce que le verbe « montrer » ne peut pas se conjuguer au subjonctif.'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Negative opinion (« je ne crois pas qu’il faille » -> subj.) vs personal observation (« il me semble que… montrent » -> ind.).', 'Négation d’opinion au subjonctif (« faille ») face à une conviction personnelle appuyée sur des chiffres à l’indicatif (« montrent »).'),
        },
      ),
      mc(
        P.form,
        ['soit', 'est', 'sera', 'serait'],
        {
          fr: 'À en croire les déclarations contradictoires de ce matin, il semble que la médiation ___ encore loin d’avoir abouti.',
          timer: 35,
          explain: b('Impersonal « il semble que » (no personal pronoun) signals uncertain outward appearance -> subjunctive « soit ».', '« Il semble que » (sans pronom « me/lui ») traduit une apparence incertaine -> subjonctif « soit ».'),
        },
      ),
      mc(
        P.form,
        ['a rendu', 'ait rendu', 'rende', 'rendrait'],
        {
          fr: 'La réouverture de la ligne n’a été annoncée qu’après que l’organisme de sécurité ___ son rapport final.',
          timer: 35,
          explain: b('« Après que » + real completed report -> indicative (« a rendu ») in standard TEF French.', '« Après que » porte sur un fait accompli et exige l’indicatif (« a rendu »).'),
        },
      ),
      mc(
        P.form,
        ['se sont dissipés', 'se soient dissipés', 'se dissipent', 'se dissiperaient'],
        {
          fr: 'Le directeur a répondu avec une franchise remarquable, de sorte que tous les malentendus ___ dès la fin de la séance.',
          timer: 35,
          explain: b('Here « de sorte que » states an actual past outcome (« dès la fin de la séance ») -> indicative « se sont dissipés ».', 'Ici, « de sorte que » introduit un résultat réel déjà constaté en fin de séance -> indicatif passé composé (« se sont dissipés »).'),
        },
      ),
      conj(
        'valoir',
        b('present subjunctive', 'subjonctif présent'),
        [
          ['que je', 'vaille'],
          ['que tu', 'vailles'],
          ['qu’il / elle', 'vaille'],
          ['que nous', 'valions'],
          ['que vous', 'valiez'],
          ['qu’ils / elles', 'vaillent'],
        ],
        {
          given: [0],
          explain: b('Two stems in present subjunctive: « vaill- » for singular + 3rd plural, and « val- » for nous/vous (« valions », « valiez »)!', 'Double radical au subjonctif présent de valoir : « vaill- » (je, tu, il, ils) et « val- » (nous valions, vous valiez).'),
        },
      ),
      gap(
        P.completeText,
        'On ne saurait prétendre que cette loi ___ réglé tous les conflits ; pourtant, il me semble qu’elle ___ indispensable, pourvu que son application ___ rester souple.',
        [['ait'], ['est'], ['puisse']],
        {
          choices: [
            ['ait', 'a', 'aura'],
            ['est', 'soit', 'fût'],
            ['puisse', 'peut', 'pourra'],
          ],
          explain: b('on ne saurait prétendre que -> past subj. « ait réglé »; il me semble que -> ind. « est »; pourvu que -> subj. « puisse ».', 'Négation nuancée (« ait réglé »), conviction personnelle (« est »), condition (« puisse »).'),
        },
      ),
      ord(
        P.order,
        'Croyez-vous vraiment qu’il faille sacrifier la qualité à la rapidité ?',
        {
          tr: b('Do you really think we have to sacrifice quality for speed?', 'Croyez-vous vraiment qu’il faille sacrifier la qualité à la rapidité ?'),
          extra: ['faut'],
          explain: b('Inverted question « Croyez-vous… que » opens real doubt -> subjunctive « faille ».', 'L’interrogation par inversion « Croyez-vous » appelle le subjonctif « faille ».'),
        },
      ),
      write(
        b('Capstone C1 Response: Modulate stance on a road-closure plan (95-135 words)', 'Tâche finale C1 : nuancer votre avis sur un plan de voirie (95-135 mots)'),
        b('React to a plan to close several downtown side streets this summer (95-135 words). Demonstrate C1 mood control by weaving in: (1) negative croire/penser + subjunctive, (2) il semble que (+ subjunctive) contrasted with il me semble que (+ indicative), (3) de sorte que (purpose, + subjunctive) or avant que (+ ne + subjunctive), and (4) one restrictive/superlative relative clause.', 'Réagissez au projet municipal de fermer plusieurs rues secondaires dès cet été (95 à 135 mots). Intégrez avec naturel : (1) croire ou penser à la forme négative (+ subjonctif), (2) il semble que (+ subjonctif) opposé à il me semble que (+ indicatif), (3) de sorte que (but, + subjonctif) ou avant que (+ ne + subjonctif), et (4) une relative restrictive ou au superlatif.'),
        95,
        135,
        [
          b('Accurately uses negative croire/penser + subjunctive and avant que / de sorte que (+ subjunctive)', 'Emploie avec exactitude croire/penser négatif (+ subjonctif) et avant que / de sorte que (+ subjonctif)'),
          b('Contrasts il semble que (+ subjunctive) cleanly with il me semble que (+ indicative)', 'Oppose nettement il semble que (+ subjonctif) et il me semble que (+ indicatif)'),
          b('Stays between 95 and 135 words in formal C1 editorial tone', 'Respecte la longueur de 95 à 135 mots dans un registre éditorial C1'),
        ],
        'Madame, Monsieur,\nÀ la lecture du projet de réaménagement routier, je ne crois pas qu’il faille précipiter la fermeture des axes secondaires avant qu’une étude complète n’ait évalué le report de trafic. Certes, il semble que la mairie soit prête à réduire les nuisances sonores dès l’été prochain ; néanmoins, il me semble que les commerçants de proximité n’ont pas été suffisamment consultés. C’est d’ailleurs la raison la plus sérieuse qui justifie un report raisonnable. Encore conviendrait-il d’élargir l’offre de navettes électriques de sorte que les usagers puissent adopter ce changement sans rupture brutale. Une concertation transparente demeure l’unique voie qui garantisse une adhésion durable. Tout porte à croire que ce compromis permettra d’apaiser les tensions.',
        {
          phrases: ['je ne crois pas qu’il faille', 'avant qu’une étude… n’ait évalué', 'il semble que… soit prête', 'il me semble que… n’ont pas été', 'de sorte que… puissent', 'l’unique voie qui garantisse'],
          modelNote: b('Count the modulations: negative croire -> subj. (« faille »); avant que -> ne + past subj.; il semble que -> subj. (« soit »); il me semble que -> ind. (« n’ont pas été »); de sorte que purpose -> subj.; l’unique voie -> subj. (« garantisse »); tout porte à croire -> ind.', 'Sept modulations C1 parfaitement articulées entre certitude, constat, but et réserve.'),
        },
      ),
    ],
    [
      b('Negative/interrogative croire/penser -> subjunctive, whereas rhetorical negative questions (« Ne pensez-vous pas que… ») take the indicative.', 'Croire/penser négatif ou interrogatif -> subjonctif ; interro-négative rhétorique -> indicatif.'),
      b('Il semble que (+ subjunctive) marks unverified appearance; il me semble que (+ indicative) states personal conviction.', 'Il semble que (+ subjonctif) marque l’apparence ; il me semble que (+ indicatif) exprime une conviction personnelle.'),
      b('In formal TEF prose, match mood to semantics on relatives (desired vs real) and conjunctions (de sorte que goal vs result; après que + indicative).', 'Dans les relatives et conjonctions (de sorte que, après que + indicatif), appuyez toujours le choix du mode sur le sens réel.'),
    ],
    [
      ['un report de trafic', b('traffic spillover / diversion', 'déplacement de la circulation vers d’autres rues')],
      ['un essoufflement', b('a loss of momentum / slowdown', 'ralentissement, perte de dynamisme')],
      ['une concertation', b('stakeholder consultation', 'dialogue organisé avant décision')],
      ['à la hâte / précipiter', b('to rush / precipitate', 'accélérer sans préparation suffisante')],
      ['valoir (qu’il vaille)', b('to be worth (subjunctive)', 'avoir de la valeur, mériter (subjonctif)')],
    ],
  ),
];

export default lessons;

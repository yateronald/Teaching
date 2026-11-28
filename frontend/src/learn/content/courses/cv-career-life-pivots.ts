import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Whether you are switching industries, launching a project or talking through future ambitions, French listeners look for a coherent thread. At B2 level, learn how to explain a career pivot without sounding impulsive, connect transferable skills naturally and pitch your next chapter with conviction.',
    'Que vous soyez en reconversion, en lancement de projet ou en pleine évolution professionnelle, vos interlocuteurs cherchent un fil conducteur. Au niveau B2, apprenez à raconter un virage sans paraître hésitant, relier vos compétences transférables et présenter la suite avec conviction.',
  ),
  outcomes: [
    b('Explain why you pivoted as a deliberate step forward', 'Présenter une reconversion comme un choix mûri et cohérent'),
    b('Bridge past experience and new ambitions through transferable skills', 'Relier passé et avenir grâce aux compétences transférables'),
    b('Conjugate acquérir cleanly to highlight hard-won expertise', 'Maîtriser acquérir au présent pour valoriser ses acquis'),
    b('Pitch upcoming projects smoothly over coffee or at interviews', 'Présenter ses ambitions avec aisance en réseau ou en entretien'),
  ],
};

const C = 'cv-career-life-pivots';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-pivots-story', 'cv-reconversion-parcours'],
    b('Explaining a career move with clarity', 'Raconter un virage avec cohérence'),
    b('Frame a change of direction as a logical evolution rather than an escape.', 'Présenter un changement de voie comme une évolution réfléchie plutôt qu’une fuite.'),
    [
      b('Trace a natural trigger and turning point (déclic)', 'Nommer le déclic et le tournant de son parcours'),
      b('Replace negative excuses with constructive motivation', 'Remplacer les plaintes par un élan constructif'),
      b('Show deliberate preparation behind the move', 'Mettre en avant le cheminement réfléchi'),
    ],
    13,
    [
      card(
        b('Turning a detour into a clear arc', 'Donner un fil rouge à sa reconversion'),
        b(
          'When people ask *« Pourquoi avoir changé de voie ? »*, avoid dwelling on frustration alone. Frame your shift around a growing curiosity or turning point (**le déclic**): **À un moment donné, j’ai senti que j’avais fait le tour.** · **Ce qui a servi de déclic, c’est…** · **Ce n’est pas une rupture, c’est plutôt un prolongement vers ce qui m’anime vraiment.**',
          'Quand on vous demande *« Pourquoi avoir changé de voie ? »*, évitez de tout ramener à un ras-le-bol. Appuyez votre récit sur **le déclic** et l’élan : **À un moment donné, j’ai senti que j’avais fait le tour de mon poste.** · **Ce qui a servi de déclic, c’est…** · **Ce n’est pas une rupture, c’est plutôt un prolongement logique.**',
        ),
        {
          table: {
            head: [b('Stage', 'Temps du récit'), b('Natural B2 phrasing', 'Formule B2'), b('Impression given', 'Effet produit')],
            rows: [
              [b('Saturation', 'Maturité'), 'J’avais le sentiment d’avoir fait le tour.', b('Shows growth, not failure', 'Montre qu’on a progressé')],
              [b('Spark', 'Déclic'), 'Ce qui a agi comme un déclic, c’est…', b('Pinpoints motivation', 'Donne du sens')],
              [b('Continuity', 'Continuité'), 'C’est dans le prolongement de…', b('Keeps career coherent', 'Crée un fil rouge')],
              [b('Commitment', 'Cap'), 'J’ai mûri ce projet pendant un an.', b('Proves seriousness', 'Rassure sur la réflexion')],
            ],
          },
          ex: [
            ['Après six ans dans la logistique, j’avais fait le tour et j’avais envie d’un métier plus humain.', 'After six years in logistics, I felt I’d covered the ground and wanted a more people-focused role.'],
            ['Ce virage vers la formation s’inscrit vraiment dans le prolongement de mon rôle de tuteur.', 'This shift into training really follows on from my role as a mentor.'],
          ],
        },
      ),
      trap(
        b('Never frame your pivot as running away', 'Évitez le récit de fuite'),
        b(
          'Saying *« Je ne supportais plus mon secteur, alors j’ai tout plaqué »* makes listeners wonder if you will leave again quickly. Show what drew you forward: **J’avais besoin de retrouver du sens** and **J’ai pris le temps de tester cette voie avant de sauter le pas.**',
          'Dire *« Je ne supportais plus mon secteur, alors j’ai tout plaqué »* inquiète souvent l’interlocuteur. Montrez plutôt ce qui vous attire : **J’avais besoin de retrouver du sens** et **J’ai pris le temps de mûrir ce virage avant de sauter le pas.**',
        ),
      ),
      flash(
        b('Career-story landmarks', 'Repères du récit de parcours'),
        [
          ['faire le tour de', b('to outgrow / have seen all of', 'avoir épuisé ce qu’un poste apprend')],
          ['un déclic', b('a lightbulb moment / turning point', 'prise de conscience décisive')],
          ['dans le prolongement de', b('as a natural continuation of', 'en suite logique de')],
          ['sauter le pas', b('to take the plunge', 'passer à l’action')],
          ['retrouver du sens', b('to regain a sense of purpose', 'aligner travail et valeurs')],
        ],
      ),
      mc(
        P.best,
        [
          'Après huit ans en audit, j’avais le sentiment d’avoir fait le tour, et accompagner des jeunes entrepreneurs a été un vrai déclic.',
          'J’ai démissionné parce que mon chef m’énervait et je voulais essayer autre chose au hasard.',
          'Mon ancien métier ne m’a rien appris du tout, donc j’ai tout oublié.',
          'Je change souvent d’avis sur ce que je veux faire dans la vie.',
        ],
        {
          fr: 'Dans une discussion réseau, on vous demande pourquoi vous passez de la finance au conseil associatif :',
          explain: b('Combining « fait le tour » with a positive « déclic » makes the pivot sound thoughtful and purposeful.', 'Associer « fait le tour » et un « déclic » positif rend le parcours solide et cohérent.'),
        },
      ),
      sort(
        b('Sort into Coherent, forward-looking framing or Impulsive / negative framing.', 'Classez : discours cohérent et tourné vers l’avenir ou discours impulsif / négatif.'),
        [b('Coherent & forward', 'Cohérent et positif'), b('Impulsive / negative', 'Impulsif / négatif')],
        [
          ['Ce projet s’inscrit dans le prolongement de mes missions.', 0],
          ['J’en avais juste assez de tout le monde là-bas.', 1],
          ['J’ai mûri cette reconversion avant de sauter le pas.', 0],
          ['J’ai tout plaqué du jour au lendemain sans plan.', 1],
          ['Ce qui m’a attiré, c’est l’impact concret du secteur.', 0],
          ['Honnêtement, j’ai choisi ça par défaut.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Après cinq ans dans ce poste, j’ai senti que j’avais fait le ___. Une mission bénévole a servi de ___ : j’ai mûri mon projet six mois avant de ___ le pas.',
        [['tour'], ['déclic'], ['sauter']],
        {
          choices: [
            ['tour', 'bout', 'fond'],
            ['déclic', 'hasard', 'frein'],
            ['sauter', 'courir', 'prendre'],
          ],
          explain: b('faire le tour, servir de déclic, sauter le pas.', 'Expressions idiomatiques : faire le tour, servir de déclic, sauter le pas.'),
        },
      ),
      ord(
        P.order,
        'Ce virage s’inscrit vraiment dans le prolongement de mon parcours.',
        {
          tr: 'This shift really fits as a continuation of my background.',
          extra: ['rupture'],
          explain: b('s’inscrire dans le prolongement de emphasizes continuity across a change.', 's’inscrire dans le prolongement de souligne la logique du parcours.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une reconversion', b('a career change / retraining', 'changement de métier préparé')],
          ['le fil conducteur', b('the common thread', 'idée centrale qui relie les étapes')],
          ['mûrir un projet', b('to mature / carefully plan a project', 'réfléchir longuement avant d’agir')],
          ['à contrecœur', b('reluctantly', 'sans vrai désir')],
          ['trouver sa voie', b('to find one’s calling / path', 'découvrir le domaine qui convient')],
        ],
      ),
    ],
    [
      b('Show growth with j’avais fait le tour rather than bitterness.', 'Montrer une fin de cycle avec j’avais fait le tour plutôt qu’avec rancœur.'),
      b('Anchor motivation around un déclic and dans le prolongement de.', 'Appuyer sa motivation sur un déclic et dans le prolongement de.'),
      b('Prove seriousness by mentioning how you tested or planned the move.', 'Rassurer en montrant comment le projet a mûri avant de sauter le pas.'),
    ],
    [
      ['un déclic', b('a turning point / spark', 'événement révélateur')],
      ['faire le tour de', b('to outgrow / exhaust a role', 'ne plus avoir grand-chose à y apprendre')],
      ['sauter le pas', b('to take the plunge', 'passer à l’action')],
      ['le fil conducteur', b('the unifying thread', 'cohérence d’un parcours')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-pivots-skills', 'cv-reconversion-competences'],
    b('Bridging worlds & transferable skills', 'Relier ses acquis et compétences transférables'),
    b('Translate past experience into value for your new field without underselling your background.', 'Traduire votre expérience passée en atouts concrets pour votre nouveau domaine.'),
    [
      b('Name transferable strengths naturally (compétences transversales)', 'Formuler ses compétences transversales avec naturel'),
      b('Conjugate acquérir cleanly in the present tense', 'Conjuguer acquérir au présent sans erreur d’accent ou de radical'),
      b('Handle doubts about lacking direct experience calmly', 'Répondre calmement aux doutes sur un profil atypique'),
    ],
    13,
    [
      card(
        b('Building bridges between past and future', 'Jeter des ponts entre deux métiers'),
        b(
          'Even across completely different sectors, your core strengths travel with you: **Ce que j’ai acquis dans l’hôtellerie me sert tous les jours aujourd’hui.** · **La gestion de crise, ça se transpose très bien au numérique.** · **Mon profil un peu hybride apporte justement un regard neuf.** Avoid apologising for being new (*« Je n’y connais rien encore »*); stress adaptability instead.',
          'Même en changeant totalement de secteur, vos savoir-faire restent précieux : **Ce que j’ai acquis dans l’hôtellerie me sert tous les jours aujourd’hui.** · **La gestion de crise se transpose très bien dans le numérique.** · **Ce profil hybride m’apporte justement un regard neuf.** Évitez de vous excuser (*« Je débute de zéro »*) ; montrez ce qui se réinvestit.',
        ),
        {
          ex: [
            ['On acquiert vite le réflexe d’écouter avant de proposer, quel que soit le secteur.', 'You quickly acquire the habit of listening before proposing, whatever the sector.'],
            ['Plutôt que de repartir de zéro, je m’appuie sur dix ans de relation client.', 'Rather than starting from scratch, I’m building on ten years of client relations.'],
          ],
        },
      ),
      tip(
        b('Turn « profil atypique » into an asset', 'Transformer « profil atypique » en atout'),
        b(
          'French recruiters and partners often notice unconventional paths. Own the label gracefully: **C’est vrai que mon parcours est un peu atypique, et c’est précisément ce qui me permet de faire le lien entre la technique et le terrain.**',
          'En France, un parcours non linéaire intrigue souvent. Revendiquez-le avec aisance : **C’est vrai que j’ai un parcours un peu atypique, et c’est précisément cette double culture qui m’aide à relier technique et terrain.**',
        ),
      ),
      flash(
        b('Skill-bridging expressions', 'Relier expériences et nouveaux défis'),
        [
          ['compétences transversales', b('transferable skills', 'savoir-faire utiles dans plusieurs métiers')],
          ['se transposer à', b('to carry over to', 's’adapter à un autre contexte')],
          ['s’appuyer sur', b('to build / draw upon', 'utiliser comme base solide')],
          ['un regard neuf', b('a fresh perspective', 'vision libre d’habitudes figées')],
          ['une double culture', b('dual background / expertise', 'maîtrise de deux univers')],
        ],
      ),
      conj(
        'acquérir',
        b('présent', 'présent'),
        [
          ['j’', 'acquiers'],
          ['tu', 'acquiers'],
          ['il / elle', 'acquiert'],
          ['nous', 'acquérons'],
          ['vous', 'acquérez'],
          ['ils / elles', 'acquièrent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the stem change: acquier- (sg + 3pl, with è in acquièrent) vs acquér- (nous/vous).', 'Attention à l’alternance : acquier- (sing. + 3e pl. avec è dans acquièrent) contre acquér- (nous/vous).'),
        },
      ),
      mc(
        P.best,
        [
          'Je ne pars pas de zéro : les réflexes de coordination que j’ai acquis en événementiel se transposent directement à la gestion de produit.',
          'C’est vrai que mon passé dans l’événementiel n’a aucun rapport et ne sert à rien ici.',
          'J’espère que vous ne me jugerez pas trop durement comme je suis débutant.',
          'J’ai tout appris il y a longtemps donc je sais déjà tout faire.',
        ],
        {
          fr: 'Un recruteur remarque que vous n’avez jamais travaillé dans son secteur précis :',
          explain: b('Reframing past habits as transferable reflexes shows confidence without arrogance.', 'Montrer comment vos réflexes se transposent rassure sans arrogance.'),
        },
      ),
      gap(
        P.completeText,
        'Loin de repartir de ___, je m’appuie sur les réflexes que j’ai ___ en enseignement. Cette double ___ apporte un regard ___ sur les besoins des équipes.',
        [['zéro'], ['acquis'], ['culture'], ['neuf']],
        {
          choices: [
            ['zéro', 'rien', 'bas'],
            ['acquis', 'perdus', 'oubliés'],
            ['culture', 'faute', 'peine'],
            ['neuf', 'vieux', 'fermé'],
          ],
          explain: b('repartir de zéro, acquérir (p.p. acquis), double culture, regard neuf.', 'Expressions clés : repartir de zéro, acquis, double culture, regard neuf.'),
        },
      ),
      ord(
        P.order,
        'Mon expérience passée se transpose très bien à ce nouveau rôle.',
        {
          tr: 'My past experience carries over very well to this new role.',
          extra: ['oppose'],
          explain: b('se transposer à describes applying skills smoothly in a new environment.', 'se transposer à exprime le transfert réussi d’une compétence.'),
        },
      ),
      dlg(
        b('Addressing a sceptical question', 'Répondre à une question sceptique'),
        b('During an informal coffee chat, David asks Leïla about switching from journalism to UX writing.', 'Autour d’un café pro, David interroge Leïla sur son passage du journalisme à la rédaction UX.'),
        [['David', 'm'], ['Leïla', 'f']],
        [
          [0, 'Passer de la presse écrite aux interfaces numériques, ce n’est pas un grand écart un peu risqué ?', 'Moving from print journalism to digital interfaces—isn’t that a bit of a risky leap?'],
          [1, {
            options: [
              'En apparence oui, mais en réalité je m’appuie sur les mêmes bases : aller à l’essentiel et guider le lecteur vite et bien.',
              'Oui, ça n’a rien à voir, j’essaie juste pour voir si ça paie mieux.',
              'Non, n’importe qui peut écrire trois boutons sur un écran.',
            ],
            explain: b('Acknowledge the apparent gap (« En apparence oui »), then bridge with concrete shared skills.', 'Reconnaître le contraste apparent avant de montrer le socle commun.'),
          }],
          [0, 'Vu comme ça, l’art de synthétiser doit beaucoup t’aider au quotidien !', 'Seen like that, knowing how to distil info must help you a lot day to day!'],
          [1, {
            options: [
              'Énormément ! Et cette double culture me permet souvent d’apporter un regard neuf sur des écrans trop techniques.',
              'Oui, d’ailleurs j’en sais déjà plus que mes collègues développeurs.',
              'Bof, j’ai quand même beaucoup de mal avec les outils.',
            ],
            explain: b('Highlighting « double culture » + « regard neuf » positions the pivot as distinct value.', 'Valoriser la double culture et le regard neuf conclut l’échange positivement.'),
          }],
        ],
      ),
    ],
    [
      b('Show continuity: Je ne pars pas de zéro / Je m’appuie sur… / Ça se transpose à…', 'Affirmer la continuité : Je ne pars pas de zéro / Je m’appuie sur… / Ça se transpose à…'),
      b('Own an unconventional background with double culture and regard neuf.', 'Assumer un parcours original grâce à double culture et regard neuf.'),
      b('Watch the stem alternations in acquérir (j’acquiers, nous acquérons, ils acquièrent).', 'Maîtriser l’alternance de acquérir (j’acquiers, nous acquérons, ils acquièrent).'),
    ],
    [
      ['compétences transversales', b('transferable skills', 'compétences réutilisables partout')],
      ['se transposer à', b('to carry over to', 's’adapter à un autre cadre')],
      ['un regard neuf', b('a fresh pair of eyes', 'vision renouvelée')],
      ['une double culture', b('dual expertise / background', 'connaissance de deux mondes')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-pivots-pitch', 'cv-reconversion-cap'],
    b('Pitching goals & what comes next', 'Présenter ses projets et son cap'),
    b('Articulate medium-term ambitions naturally without sounding vague, boastful or rehearsed.', 'Formuler ses ambitions à moyen terme avec naturel, sans paraître flou ni réciter un texte.'),
    [
      b('State next-step goals clearly with À court terme / D’ici deux ans', 'Structurer son cap avec À court terme / D’ici deux ans'),
      b('Express drive without sounding rigid or arrogant', 'Montrer son ambition sans rigidité ni prétention'),
      b('Deliver a concise B2 career-pivot pitch', 'Rédiger un récit de reconversion structuré de niveau B2'),
    ],
    13,
    [
      card(
        b('Talking about ambition in natural French', 'Dire son ambition avec justesse'),
        b(
          'In French conversation, bragging falls flat, yet sounding aimless weakens trust. Balance drive and modesty: **À court terme, je veux surtout consolider mes bases.** · **D’ici deux ou trois ans, j’aimerais piloter des projets de A à Z.** · **Ce qui me motive aujourd’hui, c’est de…** · **Je me donne les moyens d’y arriver.**',
          'En français, la vantardise déplaît, mais le flou n’inspire pas confiance. Alliez élan et mesure : **À court terme, je cherche d’abord à consolider mes bases.** · **D’ici deux ou trois ans, j’aimerais piloter des projets de bout en bout.** · **Ce qui m’anime aujourd’hui, c’est de…** · **Je me donne les moyens d’y arriver.**',
        ),
        {
          ex: [
            ['À court terme, je vise un poste de terrain ; à plus long terme, j’aimerais monter ma propre structure.', 'In the short run I’m aiming for a hands-on role; longer term, I’d like to build my own outfit.'],
            ['L’idée, c’est de gagner en autonomie tout en continuant à apprendre au contact d’une équipe.', 'The idea is to grow my autonomy while still learning alongside a team.'],
          ],
        },
      ),
      culture(
        b('French discomfort with over-polished elevator pitches', 'Éviter l’effet « discours appris par cœur »'),
        b(
          'While concise storytelling matters, an overly slick, buzzword-heavy speech can feel artificial in France. Using conversational hinges—**L’idée, c’est…**, **Concrètement…**, **Ce que je cherche avant tout…**—makes your ambition sound grounded and human.',
          'Si la clarté compte beaucoup, un discours trop calibré ou saturé de jargon paraît vite artificiel en France. Des charnières simples — **L’idée, c’est…**, **Concrètement…**, **Ce que je recherche avant tout…** — rendent votre ambition vivante et crédible.',
        ),
      ),
      mc(
        P.best,
        [
          'À court terme, je veux consolider ma pratique sur des dossiers concrets ; d’ici deux ans, j’aimerais encadrer une petite équipe.',
          'Je vise le poste de directeur général dès les six premiers mois.',
          'Honnêtement, je n’ai aucune idée de ce que je ferai l’an prochain, on verra.',
          'Mon objectif est simplement d’avoir moins d’heures et plus d’argent.',
        ],
        {
          fr: 'On vous demande comment vous voyez la suite de votre projet d’ici deux ans :',
          explain: b('Distinguishing short-term grounding from a 2-year horizon sounds realistic and motivated.', 'Distinguer court terme concret et horizon à deux ans allie ambition et réalisme.'),
        },
      ),
      pairs(
        P.match,
        [
          ['à court terme', b('in the short term', 'dans les prochains mois')],
          ['se donner les moyens de', b('to put in what it takes to', 'agir concrètement pour réussir')],
          ['consolider ses bases', b('to solidify one’s foundations', 'maîtriser solidement les bases')],
          ['de bout en bout', b('from start to finish', 'du début jusqu’à la fin')],
          ['monter sa structure', b('to start one’s own venture', 'créer son activité')],
        ],
      ),
      sort(
        b('Sort into Grounded, convincing goal or Vague / over-the-top claim.', 'Classez : objectif crédible ou formule floue / excessive.'),
        [b('Grounded goal', 'Objectif crédible'), b('Vague or excessive', 'Flou ou excessif')],
        [
          ['À court terme, je veux apprendre les codes du secteur.', 0],
          ['Je compte révolutionner tout le marché en trois mois.', 1],
          ['D’ici deux ans, j’aimerais piloter des projets complets.', 0],
          ['Je veux juste faire quelque chose de sympa un jour.', 1],
          ['Ce qui m’anime, c’est de voir l’impact sur les usagers.', 0],
          ['Peu importe le métier, tant que c’est nouveau.', 1],
        ],
      ),
      gap(
        P.completeText,
        'À court ___, je veux surtout ___ mes bases techniques. D’ici trois ans, j’aimerais ___ un atelier indépendant : c’est un cap qui me motive vraiment.',
        [['terme'], ['consolider'], ['monter']],
        {
          choices: [
            ['terme', 'temps', 'bout'],
            ['consolider', 'casser', 'quitter'],
            ['monter', 'descendre', 'fermer'],
          ],
          explain: b('à court terme, consolider ses bases, monter un atelier/une structure.', 'Expressions usuelles : à court terme, consolider ses bases, monter un atelier.'),
        },
      ),
      dlg(
        b('Networking over coffee', 'Café réseau entre anciens collègues'),
        b('Nora meets her former manager Julien and shares her new direction.', 'Nora retrouve son ancien responsable Julien et lui parle de son nouveau cap.'),
        [['Julien', 'm'], ['Nora', 'f']],
        [
          [0, 'Ça fait plaisir de te revoir ! Alors, qu’est-ce que tu deviens depuis ton départ ?', 'Great to see you again! So what have you been up to since leaving?'],
          [1, {
            options: [
              'Je me suis lancée dans la formation professionnelle ! J’avais fait le tour de la vente, et transmettre me manquait.',
              'Pas grand-chose, j’ai fui l’entreprise parce que j’en avais marre.',
              'Je cherche un peu tout et n’importe quoi en ce moment.',
            ],
            explain: b('Framing the shift positively around what drew you in sets a confident tone.', 'Mettre en avant ce qui vous attire donne tout de suite de la clarté.'),
          }],
          [0, 'Franchement, ça te va bien ! Et tu te vois faire quoi concrètement d’ici un an ou deux ?', 'Honestly it suits you! And where do you see yourself in practice a year or two from now?'],
          [1, {
            options: [
              'À court terme, je veux consolider mes premiers programmes avec deux écoles ; à terme, j’aimerais monter mon propre organisme.',
              'Dans six mois je serai sûrement numéro un nationale.',
              'Aucune idée, je verrai au jour le jour sans réfléchir.',
            ],
            explain: b('Combining immediate grounding with a medium-term horizon sounds poised and realistic.', 'Allier consolidation immédiate et cap à moyen terme convainc sans arrogance.'),
          }],
        ],
      ),
      write(
        b('Pitch your career move and next chapter', 'Présenter sa reconversion et ses ambitions'),
        b('Write a natural spoken-style pitch (85–120 words) explaining a real or imagined career pivot or life project to a peer or mentor: state why you outgrew your previous path (« fait le tour », « déclic »), highlight one transferable strength (« s’appuyer sur », « se transposer »), and lay out your short- and medium-term goals (« À court terme… », « D’ici deux ans… »).', 'Rédigez une prise de parole naturelle de niveau B2 (85–120 mots) pour présenter une reconversion ou un projet à un pair ou mentor : expliquez le virage (« fait le tour », « déclic »), reliez une compétence transférable (« s’appuyer sur », « se transposer ») et tracez votre cap (« À court terme… », « D’ici deux ans… »).'),
        85,
        120,
        [
          b('Explain the turning point without bitter framing', 'Expliquer le déclic sans ton négatif'),
          b('Bridge past and future with transferable skills', 'Relier passé et avenir par des acquis transférables'),
          b('State realistic short- and medium-term goals', 'Formuler des objectifs réalistes à court et moyen terme'),
        ],
        'Après sept ans en gestion de boutique, j’ai senti que j’avais fait le tour du métier. Ce qui a servi de déclic, c’est quand j’ai accompagné la refonte de notre site : j’ai découvert que j’adorais rendre les parcours clients plus simples. Je ne pars pas de zéro pour autant : l’écoute et la gestion d’imprévus que j’ai acquises en magasin se transposent directement dans le numérique. À court terme, je veux consolider mes bases techniques au sein d’une petite agence ; d’ici deux ans, j’aimerais piloter des projets complets de bout en bout.',
        { phrases: ['j’avais fait le tour…', 'servi de déclic', 'se transposent directement', 'À court terme…'] },
      ),
    ],
    [
      b('Separate short-term grounding from medium-term ambition: À court terme… / D’ici deux ans…', 'Distinguer court terme et moyen terme : À court terme… / D’ici deux ans…'),
      b('Keep pitch language conversational: L’idée, c’est… / Concrètement…', 'Garder un ton vivant plutôt qu’un jargon figé : L’idée, c’est… / Concrètement…'),
      b('Pair modesty with resolve: consolider ses bases, se donner les moyens.', 'Allier modestie et détermination : consolider ses bases, se donner les moyens.'),
    ],
    [
      ['à court terme', b('in the short run', 'à brève échéance')],
      ['consolider ses bases', b('to build solid foundations', 'renforcer sa maîtrise')],
      ['de bout en bout', b('end to end', 'du début à la fin')],
      ['se donner les moyens', b('to commit the effort/resources', 'faire le nécessaire pour réussir')],
    ],
  ),
];

export default lessons;

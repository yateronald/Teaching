import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF Expression Ecrite Section A, you read the opening two lines of a short newspaper story (fait divers) and write a logical continuation of at least 80 words. At A2 level, the fastest way to score securely is the 5W grid (Qui, Quoi, Ou, Quand, Comment), clear chronological connectors (D’abord, Ensuite, Soudain, Finalement), and clean past-tense control without repeating the prompt.',
    'Dans la section A d’Expression Ecrite du TEF, vous lisez les deux premieres lignes d’un fait divers et vous écrivez une suite logique d’au moins 80 mots. Au niveau A2, la méthode la plus sûre repose sur les 5 repères (Qui, Quoi, Où, Quand, Comment), des connecteurs chronologiques simples et des verbes au passé maîtrisés sans recopier l’amorce.',
  ),
  outcomes: [
    b('Identify all 5W facts (Who, What, Where, When, Why/How) inside any TEF Section A press lead', 'Repérer aussitôt les 5 repères (Qui, Quoi, Où, Quand, Comment) dans toute amorce de presse TEF'),
    b('Chain a clear beginning, middle, and ending using A2 time connectors without skipping steps', 'Enchaîner début, rebondissement et fin grâce aux connecteurs temporels A2 sans saut logique'),
    b('Choose accurately between avoir and etre auxiliaries in passe compose plus basic imparfait background', 'Alterner correctement auxiliaires avoir/être au passé composé et imparfait de décor simple'),
    b('Write complete 85-120 word A2 continuations cleanly in 20 minutes under TEF exam rules', 'Rédiger des suites complètes de 85 à 120 mots en 20 minutes selon les règles du TEF'),
  ],
};

const LEAD_BAKERY: Doc = {
  look: 'article',
  title: b('Breve locale - Boulangerie du Rhone (Lyon)', 'Brève locale - Boulangerie du Rhône (Lyon)'),
  text: 'Hier matin, vers 7 h 30, une cliente pressée a payé deux croissants à la boulangerie du Rhône et a oublié une grosse enveloppe blanche sur le comptoir avant de monter dans le tramway…',
};

const LEAD_LIBRARY: Doc = {
  look: 'article',
  title: b('Faits divers - Bibliotheque de Sherbrooke', 'Faits divers - Bibliothèque de Sherbrooke'),
  text: 'Mardi après-midi, vers 16 h 00, la bibliothécaire de Sherbrooke a remarqué un grand sac d’école bleu posé tout seul près de la porte d’entrée, alors que la salle allait bientôt fermer…',
};

const LEAD_TRAIN: Doc = {
  look: 'article',
  title: b('Gare de Nantes - Un violon sur le quai', 'Gare de Nantes - Un violon oublié dans le train'),
  text: 'Vendredi soir, à 19 h 10, un jeune voyageur est descendu très vite du train en gare de Nantes, mais il a laissé un étui de violon noir sur son siège…',
};

const LEAD_PHARMACY: Doc = {
  look: 'article',
  title: b('Chronique locale - Pharmacie Saint-Jean (Quebec)', 'Chronique locale - Pharmacie Saint-Jean (Québec)'),
  text: 'Hier soir, vers 18 h 15, à la pharmacie Saint-Jean de Québec, une dame âgée a oublié son portefeuille près de la caisse avant de sortir sous la pluie…',
};

const LEAD_MARKET: Doc = {
  look: 'article',
  title: b('Marche du samedi - Annecy', 'Marché du samedi - Annecy'),
  text: 'Ce matin, vers 9 h 00, au marché du samedi à Annecy, un marchand de pommes a découvert une petite boîte rouge posée sous son étal de bois…',
};

const C = 'tef26-eea-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-01-l1-5w-grid-chronology', 'tef26-eea-01-l1-grille-5w-et-chronologie'],
    b('The 5W grid & clean A2 chronology', 'La grille 5W et la chronologie claire'),
    b('Read any TEF Section A press lead with the 5W checklist and plan three simple chronological beats from the final words.', 'Analyser toute amorce de fait divers avec les 5 repères et bâtir trois étapes chronologiques claires.'),
    [
      b('Understand the 2026 TEF Expression Ecrite Section A format (80+ words in ~20 min)', 'Comprendre l’épreuve Section A d’Expression Écrite du TEF (80+ mots en ~20 min)'),
      b('Extract Who, What, Where, When, and Next Step before typing your first word', 'Extraire Qui, Quoi, Où, Quand et Suite avant de rédiger la première phrase'),
      b('Order events cleanly with D’abord, Ensuite, et Finalement', 'Ordonner le récit nettement avec D’abord, Ensuite et Finalement'),
    ],
    12,
    [
      exam(
        b('TEF Expression Ecrite Section A: format & 2026 timing budget', 'TEF Expression Écrite Section A : format et gestion du temps'),
        b(
          'In **TEF Writing (60 minutes total)**, **Section A** gives you a short newspaper opening ending with `…` and asks you to **continue the article (minimum 80 words; aim for 95-115 words)**. Spend **20 minutes max** on Section A so **40 minutes remain for Section B** (200+ words). At A2 (NCLC 4-5), examiners check three basics: **do you continue the exact story, use past tenses consistently, and write a clear beginning, middle, and ending?**',
          'À l’**Expression Écrite du TEF (60 minutes au total)**, la **Section A** présente un court début d’article terminé par `…` et demande d’écrire **la suite (minimum 80 mots ; visez 95-115 mots)**. Accordez **20 minutes maximum** à la Section A pour garder **40 minutes pour la Section B** (200+ mots). Au niveau A2, le jury vérifie trois piliers : **poursuivre l’histoire exacte, rester au passé et boucler un récit logique.**',
        ),
      ),
      card(
        b('The 5W reading check in 30 seconds', 'Le réflexe des 5 repères en 30 secondes'),
        b(
          'Before typing a single word, underline five answers inside the prompt:\n• **Qui ?** (main person + witnesses)\n• **Quoi ?** (key object or incident)\n• **Où ?** (exact place: bakery, tram, park)\n• **Quand ?** (yesterday morning, Tuesday evening)\n• **Suite logique ?** (what happens 2 minutes later, 15 minutes later, and at the end?)',
          'Avant de taper la première phrase, repérez cinq éléments dans l’amorce :\n• **Qui ?** (personne principale et témoins)\n• **Quoi ?** (objet clé ou incident)\n• **Où ?** (lieu précis : boulangerie, tramway, parc)\n• **Quand ?** (hier matin, mardi soir)\n• **Suite logique ?** (que se passe-t-il 2 minutes après, 15 minutes après et à la fin ?)',
        ),
        {
          table: {
            head: [b('Step', 'Étape'), b('Question to answer', 'Question à résoudre'), b('Starter phrase', 'Mot charnière')],
            rows: [
              [b('1. Discovery', '1. Découverte'), b('Who notices the problem right away?', 'Qui remarque le problème aussitôt ?'), 'D’abord, / Aussitôt,'],
              [b('2. Action', '2. Action'), b('How do they look for the owner or fix it?', 'Comment cherche-t-on une solution ?'), 'Ensuite, / Quelques minutes plus tard,'],
              [b('3. Closing', '3. Fin'), b('How does the story end peacefully?', 'Comment l’incident se termine-t-il ?'), 'Finalement, / Heureusement,'],
            ],
          },
        },
      ),
      flash(
        b('Essential A2 chronology & action starters', 'Repères chronologiques et verbes d’action A2'),
        [
          ['D’abord', b('First / At first', 'Au tout début de la suite')],
          ['Ensuite', b('Next / Then', 'À l’étape suivante du récit')],
          ['Quelques minutes plus tard', b('A few minutes later', 'Peu de temps après le premier geste')],
          ['Soudain / Tout à coup', b('Suddenly / All of a sudden', 'Brusquement, sans prévenir')],
          ['Finalement / Heureusement', b('Finally / Fortunately', 'Pour conclure l’histoire par chance')],
          ['sur le comptoir', b('on the counter', 'posé sur la table du magasin')],
        ],
      ),
      doc(
        LEAD_BAKERY,
        b('Which detail is NOT stated in the bakery lead and belongs in your continuation?', 'Quel élément ne figure PAS encore dans l’amorce et doit apparaître dans votre suite ?'),
        [
          b('What was inside the white envelope and how the baker returned it', 'Ce que contenait l’enveloppe blanche et comment le boulanger l’a rendue'),
          b('The approximate time the woman visited the bakery (around 7:30 a.m.)', 'L’heure approximative du passage de la cliente (vers 7 h 30)'),
          b('What the hurried customer bought before leaving', 'Ce que la cliente pressée a acheté avant de partir'),
          b('Where the customer boarded public transport afterward', 'Quel transport la cliente a pris en sortant'),
        ],
        {
          explain: b('Time (7:30 a.m.), purchase (two croissants), and transport (tramway) are already given; your job is to tell what happened next with the envelope.', 'L’heure, les croissants et le tramway sont déjà dans le texte ; votre suite raconte l’ouverture de l’enveloppe et la restitution.'),
        },
      ),
      mc(
        P.best,
        [
          'D’abord, le boulanger a pris l’enveloppe pour regarder s’il y avait un nom dessus.',
          'Hier matin, une cliente a acheté deux croissants à 7 h 30 à la boulangerie du Rhône.',
          'J’aime beaucoup acheter des croissants frais tous les matins avant mon travail.',
          'L’enveloppe est blanche et la boulangerie vend du pain depuis dix ans maintenant.',
        ],
        {
          fr: 'Quelle première phrase continue directement l’amorce de la boulangerie sans la recopier ?',
          explain: b('Option 1 immediately moves the plot forward ("le boulanger a pris l’enveloppe"). Option 2 repeats the prompt word-for-word, which wastes words and earns zero marks.', 'La première phrase fait avancer l’action sans recopier l’amorce ni parler de soi.'),
        },
      ),
      sort(
        b('Sort each sentence into Strong A2 continuation step or Prompt repetition / off-topic filler.', 'Classez : Bonne étape de suite A2 ou Répétition / hors-sujet.'),
        [b('Strong A2 continuation', 'Bonne étape de suite A2'), b('Prompt repetition / filler', 'Répétition ou hors-sujet')],
        [
          ['D’abord, le vendeur a regardé dans la rue pour retrouver la dame.', 0],
          ['Une cliente pressée a donc payé deux croissants à 7 h 30.', 1],
          ['Ensuite, il a vu une adresse écrite sur une carte bleue.', 0],
          ['En France, les boulangeries ouvrent souvent très tôt le matin.', 1],
          ['Finalement, la cliente est revenue chercher son enveloppe avec joie.', 0],
          ['Ce fait divers est vraiment très intéressant pour les lecteurs.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['un fait divers', b('a short local news incident', 'un court récit d’événement quotidien dans le journal')],
          ['un témoin', b('a witness', 'une personne qui a vu la scène')],
          ['à l’intérieur', b('inside', 'dedans, dans le sac ou l’enveloppe')],
          ['remercier', b('to thank', 'dire merci avec reconnaissance')],
          ['soulagé(e)', b('relieved', 'rassuré après une inquiétude')],
        ],
      ),
      gap(
        P.completeText,
        '___ , le boulanger a regardé par la vitrine. ___ , il a ouvert l’enveloppe pour chercher un téléphone. ___ , la dame est revenue dix minutes après.',
        [['D’abord'], ['Ensuite'], ['Finalement']],
        {
          choices: [
            ['D’abord', 'Finalement', 'Hier'],
            ['Ensuite', 'Bonjour', 'Demain'],
            ['Finalement', 'Avant', 'Toujours'],
          ],
          explain: b('Clean 3-step chronological order: D’abord (step 1) -> Ensuite (step 2) -> Finalement (closing).', 'Ordre logique en trois étapes : D’abord -> Ensuite -> Finalement.'),
        },
      ),
      ord(
        P.order,
        'Quelques minutes plus tard, la cliente est revenue très soulagée.',
        {
          tr: b('A few minutes later, the customer came back very relieved.', 'Quelques minutes plus tard, la cliente est revenue très soulagée.'),
          extra: ['demain'],
          explain: b('Time marker (Quelques minutes plus tard,) + subject (la cliente) + passe compose with etre (est revenue) + state (très soulagée).', 'Marqueur de temps suivi du sujet et du verbe revenir avec être (est revenue).'),
        },
      ),
      conj(
        'arriver',
        b('Passe compose (movement verb with etre!)', 'Passé composé (verbe de mouvement avec être)'),
        [
          ['je', 'suis arrivé'],
          ['tu', 'es arrivé'],
          ['il', 'est arrivé'],
          ['elle', 'est arrivée'],
          ['nous', 'sommes arrivés'],
          ['elles', 'sont arrivées'],
        ],
        {
          given: [0, 4],
          explain: b('Arriver always uses etre and agrees with the subject: elle est arrivée, elles sont arrivées.', 'Arriver se conjugue avec être et s’accorde avec le sujet : elle est arrivée, elles sont arrivées.'),
        },
      ),
    ],
    [
      b('Never rewrite the prompt lead in your answer: pick up directly from the final words after "...".', 'Ne recopiez jamais l’amorce : démarrez tout de suite à la suite des points de suspension.'),
      b('Use the 5W checklist plus three time beats (D’abord, Ensuite, Finalement) to stay clear from start to finish.', 'Suivez les 5 repères et trois temps nets (D’abord, Ensuite, Finalement) pour rester structuré.'),
      b('Keep Section A to 20 minutes max and aim for 95-115 words so Section B gets 40 full minutes.', 'Limitez la Section A à 20 minutes et visez 95 à 115 mots afin de garder 40 minutes pour la Section B.'),
    ],
    [
      ['un fait divers', b('a short local news story', 'court article racontant un événement réel du quotidien')],
      ['sur le comptoir', b('on the shop counter', 'posé sur le meuble de caisse')],
      ['aussitôt', b('immediately / right away', 'tout de suite après')],
      ['soulagé(e)', b('relieved', 'tranquillisé après une peur')],
      ['remercier', b('to thank', 'exprimer sa gratitude')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-01-l2-past-tenses-traps', 'tef26-eea-01-l2-temps-du-passe-et-pieges'],
    b('A2 past-tense traps & smooth continuity', 'Temps du passé et pièges fréquents au TEF A2'),
    b('Avoid tense slips into the present, choose avoir or etre cleanly, and keep your continuation anchored in real local-press tone.', 'Éviter le basculement au présent, choisir entre avoir et être et garder un ton de presse locale réaliste.'),
    [
      b('Keep the entire news continuation in past tenses without slipping into present tense', 'Maintenir tout le récit au passé sans revenir par erreur au présent'),
      b('Use passe compose for actions and simple imparfait (était, portait, pleuvait) for scene details', 'Employer le passé composé pour les actions et l’imparfait simple pour le décor'),
      b('Avoid personal opinion intros ("Je pense que") or unrealistic movie endings', 'Éviter les commentaires personnels (« Je pense que ») ou fins invraisemblables'),
    ],
    12,
    [
      trap(
        b('Two A2 mistakes that drop your TEF Section A score', 'Deux erreurs A2 qui font perdre des points en Section A'),
        b(
          'Examiners immediately spot two common mistakes in A2 scripts:\n1. **Sliding into the present tense mid-story**: *"Il a ouvert le sac, puis il regarde dedans et appelle la dame."* -> Every event must stay in **passé composé** (*a regardé*, *a appelé*).\n2. **Breaking third-person news tone**: Writing *"Bonjour, je m’appelle..."* or *"Je trouve cette histoire belle."* Remember: you are writing a **short newspaper article** in the third person (*il, elle, les passants*).',
          'Les correcteurs repèrent vite deux fautes fréquentes au niveau A2 :\n1. **Glisser au présent en plein récit** : *« Il a ouvert le sac, puis il regarde dedans et appelle la dame. »* -> Chaque action reste au **passé composé** (*a regardé*, *a appelé*).\n2. **Quitter le ton journalistique à la 3e personne** : Évitez *« Je trouve cette histoire jolie. »* Vous rédigez un **article de journal** (*il, elle, le personnel*).',
        ),
      ),
      tip(
        b('Simple A2 rule: Action = Passé Composé, State/Weather = Imparfait', 'Règle simple A2 : Action = Passé Composé, État/Météo = Imparfait'),
        b(
          'You only need four or five **imparfait** verbs at A2 to sound natural:\n• **il pleuvait / il faisait froid** (weather)\n• **elle était très inquiète** (emotion/state)\n• **le sac contenait...** (what was inside)\n• **personne ne répondait** (ongoing situation)\nEverything that **happens next** stays in **passé composé** (*a ouvert, a cherché, est revenu, a souri*).',
          'Quatre ou cinq verbes simples à l’**imparfait** suffisent au niveau A2 :\n• **il pleuvait / il faisait nuit** (météo)\n• **il était très inquiet** (état d’esprit)\n• **le sac contenait...** (contenu immobile)\n• **la rue était calme** (décor)\nToutes les **actions nouvelles** vont au **passé composé** (*a pris, a téléphoné, est rentré*).',
        ),
      ),
      flash(
        b('Essential A2 past verbs & story nouns', 'Verbes clés au passé et noms du récit A2'),
        [
          ['contenir (il contenait)', b('it contained (imparfait state)', 'renfermait à l’intérieur')],
          ['partir (elle est partie)', b('she left (etre verb)', 'a quitté le lieu')],
          ['revenir (il est revenu)', b('he came back (etre verb)', 'est retourné sur place')],
          ['rendre (il a rendu)', b('he gave back / returned an item', 'a redonné l’objet à son propriétaire')],
          ['prévenir (elle a prévenu)', b('she notified / alerted', 'a informé la police ou la famille')],
          ['une carte d’étudiant', b('a student ID card', 'document indiquant le nom d’un élève')],
        ],
      ),
      doc(
        LEAD_LIBRARY,
        b('Which sentence picks up cleanly from LEAD_LIBRARY in third-person journalistic style?', 'Quelle phrase reprend fidèlement l’amorce de la bibliothèque dans un ton journalistique ?'),
        [
          b('Tout de suite, la bibliothécaire a regardé autour des tables, mais personne n’était encore dans la salle.', 'Tout de suite, la bibliothécaire a regardé autour des tables, mais personne n’était encore dans la salle.'),
          b('À mon avis, les étudiants oublient souvent leurs affaires parce qu’ils travaillent trop tard.', 'À mon avis, les étudiants oublient souvent leurs affaires parce qu’ils travaillent trop tard.'),
          b('Elle regarde dans le sac bleu et téléphone tout de suite à la police municipale.', 'Elle regarde dans le sac bleu et téléphone tout de suite à la police municipale.'),
          b('Puis une petite fée est sortie du sac bleu et a rangé tous les livres toute seule.', 'Puis une petite fée est sortie du sac bleu et a rangé tous les livres toute seule.'),
        ],
        {
          explain: b('First option keeps third-person news voice, accurate past tenses (a regardé / était), and logical next action right before closing.', 'La première phrase garde la 3e personne, les temps du passé exacts (a regardé / était) et la logique du lieu.'),
        },
      ),
      mc(
        P.best,
        [
          'Le sac contenait deux cahiers et une carte d’étudiant avec un numéro de téléphone.',
          'Le sac a contenu hier un cahier et maintenant il contient toujours une carte bleue.',
          'Le sac était contenir des cahiers et une carte avec un numéro écrit.',
          'Dans le sac il y a eu deux cahiers quand elle ouvre la fermeture.',
        ],
        {
          fr: 'Quelle phrase décrit correctement le contenu du sac trouvé dans un récit au passé ?',
          explain: b('"Le sac contenait..." uses imparfait cleanly to describe what was inside at that moment.', '« Le sac contenait... » emploie l’imparfait de description de manière simple et correcte.'),
        },
      ),
      sort(
        b('Sort each sentence into Consistent past tense (A2-ready) or Tense / register mistake.', 'Classez : Temps du passé cohérents ou Erreur de temps / registre.'),
        [b('Consistent past tense', 'Temps du passé cohérents'), b('Tense / register mistake', 'Erreur de temps ou de registre')],
        [
          ['Il pleuvait dehors quand le gardien a fermé la porte.', 0],
          ['Elle a ouvert la poche et trouve une clé dorée.', 1],
          ['Le jeune homme était inquiet parce qu’il avait perdu son cahier.', 0],
          ['Salut les lecteurs, je vais vous raconter cette drôle d’histoire.', 1],
          ['Les deux employés ont souri en voyant l’étudiant heureux.', 0],
          ['À 16 heures, elle prend son téléphone et appelle son père.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La salle ___ presque vide. La bibliothécaire ___ le sac avec soin et ___ un cahier marqué du nom d’un élève.',
        [['était'], ['a ouvert'], ['a trouvé']],
        {
          choices: [
            ['était', 'est', 'a été'],
            ['a ouvert', 'ouvre', 'ouvrait'],
            ['a trouvé', 'trouve', 'trouvera'],
          ],
          explain: b('Background state -> était (imparfait); consecutive actions -> a ouvert, a trouvé (passe compose).', 'Décor immobile (était) puis deux actions successives au passé composé (a ouvert, a trouvé).'),
        },
      ),
      ord(
        P.order,
        'La dame était très inquiète avant de retrouver son sac.',
        {
          tr: b('The lady was very worried before getting her bag back.', 'La dame était très inquiète avant de retrouver son sac.'),
          extra: ['souvent'],
          explain: b('Subject (La dame) + imparfait state (était très inquiète) + time clause (avant de retrouver son sac).', 'État émotionnel à l’imparfait suivi de « avant de + infinitif ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une fermeture éclair', b('a zipper', 'système pour fermer un sac ou un manteau')],
          ['un numéro de téléphone', b('a phone number', 'suite de chiffres pour appeler quelqu’un')],
          ['l’accueil', b('the reception / front desk', 'comptoir d’entrée d’un bâtiment public')],
          ['prévenir', b('to notify / warn', 'avertir quelqu’un rapidement')],
          ['rendre un objet', b('to return an item', 'redonner une chose perdue à son propriétaire')],
        ],
      ),
      conj(
        'partir',
        b('Passe compose (etre auxiliary + agreement)', 'Passé composé (auxiliaire être et accord)'),
        [
          ['je', 'suis parti'],
          ['tu', 'es parti'],
          ['il', 'est parti'],
          ['elle', 'est partie'],
          ['nous', 'sommes partis'],
          ['elles', 'sont parties'],
        ],
        {
          given: [0, 3],
          explain: b('Partir uses etre and matches gender/number: il est parti, elle est partie, elles sont parties.', 'Partir se conjugue avec être : attention au -e féminin et au -s pluriel.'),
        },
      ),
    ],
    [
      b('Keep every story verb in past tenses: never shift into present tense like "il ouvre" mid-paragraph.', 'Restez toujours au passé sans jamais glisser vers le présent en milieu de paragraphe.'),
      b('Use simple imparfait (était, contenait, pleuvait) for background and passe compose for every action.', 'Employez l’imparfait simple pour le décor et le passé composé pour chaque action nouvelle.'),
      b('Stay in neutral third-person newspaper style from the opening connector to the closing sentence.', 'Conservez un style de presse neutre à la 3e personne du début jusqu’à la chute.'),
    ],
    [
      ['contenait', b('contained (imparfait)', 'avait à l’intérieur (imparfait de description)')],
      ['inquiet / inquiète', b('worried / anxious', 'qui a peur d’avoir perdu quelque chose')],
      ['prévenir', b('to notify / alert', 'informer quelqu’un par téléphone ou sur place')],
      ['rendre', b('to give back / return', 'remettre à son propriétaire')],
      ['l’accueil', b('the front desk / reception', 'bureau d’entrée où l’on dépose les objets trouvés')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-01-l3-timed-lead-simulation', 'tef26-eea-01-l3-simulation-amorce-et-enquete'],
    b('Timed lead analysis & reporter role-play', 'Analyse chronométrée et entretien de presse'),
    b('Analyze an authentic railway press lead under a timer, practise a journalist-witness phone call, and assemble crisp A2 sentences.', 'Analyser une amorce de gare sous chrono, mener un bref appel journaliste-témoin et assembler des phrases nettes.'),
    [
      b('Extract key clues from a TEF article prompt in under 40 seconds', 'Extraire les indices d’une amorce de journal TEF en moins de 40 secondes'),
      b('Select natural past-tense answers during a journalist-witness verification call', 'Choisir des répliques naturelles au passé lors d’un appel journaliste-témoin'),
      b('Write clean dictated sentences with accurate accents and past participles', 'Écrire sous la dictée des phrases A2 exactes avec accents et participes justes'),
    ],
    13,
    [
      card(
        b('Connecting every paragraph back to the lead’s key object', 'Relier chaque paragraphe à l’objet clé de l’amorce'),
        b(
          'In `LEAD_TRAIN`, the prompt gives you **a black violin case** left on a seat in Nantes at **19:10**. A strong Section A story never forgets that object! Track the violin through all three scenes:\n• **Beginning**: Another passenger notices the black case on the empty seat.\n• **Middle**: Station staff open it carefully and see a concert flyer or music-school sticker.\n• **Ending**: The young musician rushes back before his evening rehearsal and recovers it safely.',
          'Dans l’amorce `Gare de Nantes`, l’objet central est **un étui de violon noir** oublié à **19 h 10**. Ne le perdez jamais de vue ! Suivez cet objet dans les trois étapes :\n• **Début** : Un voisin de siège ou un agent remarque l’étui noir.\n• **Milieu** : Au bureau de la gare, on trouve l’adresse d’un conservatoire sur une étiquette.\n• **Fin** : Le jeune musicien revient juste avant son concert et récupère son instrument.',
        ),
      ),
      doc(
        LEAD_TRAIN,
        b('Timed check: Which middle development best explains how Nantes station staff located the musician?', 'Sous chrono : quelle suite intermédiaire explique le mieux comment le personnel a retrouvé le musicien ?'),
        [
          b('An attendant checked the luggage tag inside the pocket and spotted the phone number of the local conservatory.', 'Un agent a vérifié l’étiquette dans la poche de l’étui et a lu le numéro du conservatoire local.'),
          b('The violin case suddenly started speaking aloud to give the young passenger’s address.', 'L’étui de violon s’est mis tout à coup à parler pour donner l’adresse du jeune voyageur.'),
          b('Everyone in the station bought new violins to celebrate Friday evening together.', 'Tous les voyageurs de la gare ont acheté des violons pour fêter le vendredi soir.'),
          b('The train driver drove the train backward to Paris without telling anyone.', 'Le conducteur a fait reculer le train jusqu’à Paris sans prévenir personne.'),
        ],
        {
          timer: 40,
          explain: b('Checking an inside tag for a conservatory phone number is realistic, clear at A2, and directly prepares a plausible happy ending.', 'Vérifier une étiquette et appeler le conservatoire est logique, crédible et parfaitement accessible en A2.'),
        },
      ),
      dlg(
        b('Local reporter call: verifying the 5W timeline', 'Appel du journal local : vérifier la chronologie 5W'),
        b('A reporter from a Nantes evening paper calls the station attendant who found the black violin case.', 'Une journaliste du journal local appelle l’agent de la gare qui a recueilli l’étui de violon.'),
        [['Journaliste', 'f'], ['Agent SNCF', 'm2']],
        [
          [0, 'Bonsoir monsieur, vers quelle heure avez-vous remarqué cet étui noir dans le wagon ?', 'Good evening sir, around what time did you notice that black case in the train car?'],
          [1, {
            options: [
              'Vers dix-neuf heures quinze, juste après le départ des voyageurs, sur une banquette près de la porte.',
              'Demain matin très tôt avant l’arrivée des premiers trains à Paris.',
              'Je n’ai rien vu du tout parce que j’aime écouter du violon à la maison.',
            ],
            explain: b('Matches the 19:10 train arrival in the prompt and supplies an exact, credible 5W place ("sur une banquette près de la porte").', 'L’heure (19 h 15) et le lieu (« sur une banquette près de la porte ») s’accordent exactement avec l’amorce.'),
          }],
          [0, 'Et comment avez-vous réussi à contacter le jeune propriétaire aussi vite ?', 'And how did you manage to reach the young owner so quickly?'],
          [1, {
            options: [
              'En ouvrant la petite poche extérieure, j’ai trouvé sa carte du conservatoire de musique avec son numéro.',
              'J’ai jeté l’étui dans la rivière parce que personne ne répondait sur le quai.',
              'Il a deviné mon numéro par télépathie depuis le centre-ville.',
            ],
            explain: b('Concrete, realistic clue ("carte du conservatoire avec son numéro") gives a clean A2 middle beat.', 'Un indice concret (carte avec numéro) explique clairement la suite de l’enquête.'),
          }],
        ],
        true,
      ),
      dict(
        'Le jeune musicien est arrivé très vite au bureau des objets trouvés.',
        {
          voice: 'f',
          hint: b('Watch est arrivé (no -e for masculine) and plural objets trouvés.', 'Attention : est arrivé (masculin singulier) et objets trouvés (pluriel).'),
        },
      ),
      mc(
        P.best,
        [
          'Vingt minutes plus tard, le jeune homme est entré dans le bureau, pâle d’inquiétude, puis il a souri en voyant son violon.',
          'Alors le jeune homme est content, il prend son instrument et il joue deux heures sur le quai.',
          'Ensuite l’agent est parti dormir parce que la gare a fermé à midi.',
          'Par chance, le violon n’était pas dans le train de Nantes ce vendredi soir.',
        ],
        {
          fr: 'Quelle phrase conclut logiquement l’incident à la gare de Nantes ?',
          explain: b('Stays in passe compose, conveys simple emotion ("pâle d’inquiétude, puis il a souri"), and wraps up the 19:10 Friday timeline.', 'Reste au passé composé, rend une émotion juste et clôt l’événement de 19 h 10.'),
        },
      ),
      sort(
        b('Sort each sentence into Tells Who/When/Where (5W setup) or Tells Action/Resolution.', 'Classez : Repère Qui/Quand/Où ou Action / Dénouement.'),
        [b('5W setup / scene', 'Repère 5W / décor'), b('Action / resolution', 'Action / dénouement')],
        [
          ['Le vendredi soir, le hall de la gare était encore animé.', 0],
          ['Un agent de quai a aussitôt ramassé l’étui noir.', 1],
          ['L’objet se trouvait sous une banquette du wagon trois.', 0],
          ['Il a téléphoné immédiatement au secrétariat du conservatoire.', 1],
          ['Le jeune violoniste préparait un concert le soir même.', 0],
          ['Heureusement, il a récupéré son instrument à temps.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Un voyageur a remarqué ___ sur le siège vide. Il ___ immédiatement à un contrôleur qui ___ l’étiquette du propriétaire.',
        [['l’étui'], ['l’a confié'], ['a lu']],
        {
          choices: [
            ['l’étui', 'le train', 'la gare'],
            ['l’a confié', 'a confié', 'confiait'],
            ['a lu', 'lisait', 'lit'],
          ],
          explain: b('Direct object pronoun l’ avoids repeating "l’étui" too often ("l’a confié"); consecutive event uses "a lu".', 'Le pronom « l’ » évite la répétition lourde (« l’a confié »), suivi de « a lu » au passé composé.'),
        },
      ),
      ord(
        P.order,
        'L’étudiant a récupéré son violon juste avant le concert.',
        {
          tr: b('The student got his violin back right before the concert.', 'L’étudiant a récupéré son violon juste avant le concert.'),
          extra: ['hier'],
          explain: b('Subject (L’étudiant) + verb (a récupéré) + object (son violon) + time phrase (juste avant le concert).', 'Phrase simple S + V + COD + complément de temps.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les objets trouvés', b('lost and found office', 'service qui garde les affaires oubliées')],
          ['un quai', b('a train platform', 'trottoir où s’arrêtent les trains')],
          ['récupérer', b('to get back / retrieve', 'reprendre un objet perdu')],
          ['à temps', b('in time', 'assez tôt avant qu’il soit trop tard')],
          ['confier à', b('to hand over / entrust to', 'remettre un objet à une personne responsable')],
        ],
      ),
      conj(
        'revenir',
        b('Passe compose (etre verb, same pattern as venir)', 'Passé composé (avec être, comme venir)'),
        [
          ['je', 'suis revenu'],
          ['tu', 'es revenu'],
          ['il', 'est revenu'],
          ['elle', 'est revenue'],
          ['nous', 'sommes revenus'],
          ['ils', 'sont revenus'],
        ],
        {
          given: [0, 3],
          explain: b('Revenir takes etre + revenu(e)(s). Watch agreement: elle est revenue, ils sont revenus.', 'Revenir prend être + revenu : n’oubliez pas l’accord au féminin et au pluriel.'),
        },
      ),
    ],
    [
      b('Track the main object from the lead through every paragraph so your story never wanders off-topic.', 'Suivez l’objet clé de l’amorce du début à la fin sans changer de sujet.'),
      b('Use simple pronouns like l’ (l’a ouvert, l’a confié) instead of repeating the same noun four times.', 'Utilisez le pronom simple « l’ » (l’a ouvert, l’a confié) pour éviter de répéter le même nom.'),
      b('Always supply a realistic clue (label, receipt, ID card) explaining how the owner was found.', 'Ajoutez toujours un indice concret (étiquette, carte, ticket) qui rend les retrouvailles plausibles.'),
    ],
    [
      ['un étui', b('a protective case (for a violin, glasses)', 'boîte rigide qui protège un instrument')],
      ['confier à', b('to entrust / hand over to', 'remettre à quelqu’un de sûr')],
      ['récupérer', b('to get back / recover', 'retrouver et reprendre')],
      ['les objets trouvés', b('lost-and-found office', 'bureau où l’on dépose les affaires égarées')],
      ['à temps', b('just in time', 'avant l’heure limite')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-01-l4-guided-drafting-workshop', 'tef26-eea-01-l4-atelier-redaction-guidee'],
    b('Guided drafting & editing workshop (85-130 words)', 'Atelier d’écriture et révision guidée (85-130 mots)'),
    b('Fix weak transitions, practise verb consistency on the Québec City pharmacy lead, and type a complete 85-130 word continuation.', 'Corriger les transitions faibles sur la brève de Québec et rédiger une suite complète de 85 à 130 mots.'),
    [
      b('Replace weak "et... et..." chains with crisp A2 time markers', 'Remplacer les suites répétitives en « et... et... » par des charnières nettes'),
      b('Spot missing past-tense agreements and missing accents during self-proofreading', 'Corriger accords et accents oubliés lors de la relecture'),
      b('Write and check a full 85-130 word Section A continuation against an annotated model', 'Rédiger puis comparer une suite de 85 à 130 mots avec un modèle annoté'),
    ],
    13,
    [
      tip(
        b('The 3-paragraph frame that guarantees 90-115 words', 'Le plan en 3 paragraphes qui garantit 90 à 115 mots'),
        b(
          'Even at A2, dividing your text into **three short paragraphs** makes word count easy to hit and pleasant to read:\n• **Paragraph 1 (~35 words)**: Who finds the lost item immediately after the lead + what is inside.\n• **Paragraph 2 (~35 words)**: How they look for or contact the owner.\n• **Paragraph 3 (~30 words)**: The owner returns, reacts happily, and a warm closing sentence wraps up.',
          'Même au niveau A2, trois courts paragraphes assurent un volume idéal et une lecture claire :\n• **Paragraphe 1 (~35 mots)** : Qui remarque l’objet juste après l’amorce + ce qu’on trouve dedans.\n• **Paragraphe 2 (~35 mots)** : Comment on cherche ou prévient le propriétaire.\n• **Paragraphe 3 (~30 mots)** : Retour de la personne, réaction chaleureuse et phrase de fin.',
        ),
      ),
      doc(
        LEAD_PHARMACY,
        b('Before drafting: Which three clues fit LEAD_PHARMACY best without inventing impossible events?', 'Avant de rédiger : quels trois indices conviennent le mieux à la brève de la pharmacie Saint-Jean ?'),
        [
          b('The pharmacist spots the wallet, checks a client file/ID inside to phone her, and she comes back relieved under her umbrella.', 'Le pharmacien remarque le portefeuille, trouve son numéro via sa carte ou son dossier client, et la dame revient soulagée.'),
          b('The pharmacist flies in a helicopter above Québec City to throw the wallet through her window.', 'Le pharmacien loue un hélicoptère au-dessus de Québec pour jeter le portefeuille par la fenêtre.'),
          b('The pharmacy closes forever the next morning because nobody uses wallets anymore.', 'La pharmacie ferme définitivement le lendemain parce que plus personne n’utilise de portefeuille.'),
          b('The old lady forgets she ever owned a wallet and buys five new coats instead.', 'La dame oublie qu’elle avait un portefeuille et préfère acheter cinq manteaux.'),
        ],
        {
          explain: b('Notice the prompt detail "dame âgée" + "pharmacie": checking a pharmacy client file or ID card to call her is completely natural!', 'À la pharmacie, vérifier le dossier client régulier ou une pièce d’identité pour téléphoner est tout à fait naturel !'),
        },
      ),
      mc(
        P.best,
        [
          'Il a cherché son numéro dans le dossier des clients réguliers et lui a téléphoné aussitôt.',
          'Il cherche son numéro sur le téléphone et il l’appelle vite pendant la pluie.',
          'Et puis il a cherché et il a trouvé un numéro et il a parlé avec elle.',
          'Le pharmacien a décidé de garder le portefeuille dans son bureau pour deux mois.',
        ],
        {
          fr: 'Quelle phrase évite la répétition « et... et... » tout en restant au niveau A2 ?',
          explain: b('Clean passe compose + indirect pronoun "lui a téléphoné aussitôt" avoids both present tense and childish "et puis... et...".', 'Passé composé exact et pronom « lui » (« lui a téléphoné aussitôt ») sans répétition lourde.'),
        },
      ),
      sort(
        b('Sort each draft line into Ready to include in Section A or Needs editing first.', 'Classez : Prêt pour la copie TEF ou À corriger avant de rendre.'),
        [b('Ready for TEF script', 'Prêt pour la copie TEF'), b('Needs editing first', 'À corriger d’abord')],
        [
          ['Cinq minutes plus tard, le jeune pharmacien a remarqué le portefeuille.', 0],
          ['Puis il sort sous la pluie mais la cliente est déjà loin.', 1],
          ['Très soulagée, elle a remercié chaleureusement l’employé honnête.', 0],
          ['La dame est très content et elle a offert des chocolats à lui.', 1],
          ['À l’intérieur, il a découvert une carte d’identité et un ticket de bus.', 0],
          ['Dans la pharmacie, tout le monde a sourire beaucoup.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La retraitée ___ dix minutes plus tard avec un grand sourire. Très ___, elle a remercié le pharmacien et ___ une boîte de chocolats.',
        [['est revenue'], ['soulagée'], ['lui a offert']],
        {
          choices: [
            ['est revenue', 'a revenu', 'revient'],
            ['soulagée', 'soulagé', 'soulager'],
            ['lui a offert', 'a offert à elle', 'l’a offert'],
          ],
          explain: b('Etre + feminine agreement (est revenue, soulagée) + indirect pronoun lui ("lui a offert").', 'Accord féminin avec être (est revenue, soulagée) et pronom COI correct (« lui a offert »).'),
        },
      ),
      ord(
        P.order,
        'Très soulagée, la dame a remercié chaleureusement le pharmacien honnête.',
        {
          tr: b('Very relieved, the lady warmly thanked the honest pharmacist.', 'Très soulagée, la dame a remercié chaleureusement le pharmacien honnête.'),
          extra: ['toujours'],
          explain: b('Adjective opener (Très soulagée,) + subject + verb + adverb (chaleureusement) + object.', 'Apposition initiale suivie du sujet, du verbe, de l’adverbe et du complément.'),
        },
      ),
      conj(
        'trouver',
        b('Passe compose (regular -er verb with avoir)', 'Passé composé (verbe régulier avec avoir)'),
        [
          ['j’', 'ai trouvé'],
          ['tu', 'as trouvé'],
          ['il / elle', 'a trouvé'],
          ['nous', 'avons trouvé'],
          ['vous', 'avez trouvé'],
          ['ils / elles', 'ont trouvé'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er past participle always ends in -é (trouvé). Remember the acute accent when typing!', 'Le participe passé régulier en -er prend toujours l’accent aigu : trouvé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un client régulier', b('a regular customer', 'une personne qui vient souvent dans ce magasin')],
          ['en cuir brun', b('made of brown leather', 'matière marron d’un portefeuille ou sac')],
          ['chaleureusement', b('warmly / heartily', 'avec beaucoup de gentillesse et de cœur')],
          ['honnête', b('honest / trustworthy', 'qui rend ce qui ne lui appartient pas')],
          ['un ticket de bus', b('a bus ticket', 'billet utilisé dans les transports en commun')],
        ],
      ),
      mc(
        P.best,
        [
          b('Check passe compose auxiliaries (avoir vs etre), acute accents (-é), and word count (85+ words).', 'Vérifier auxiliaires avoir/être, accents aigus sur les participes (-é) et nombre de mots (85+ mots).'),
          b('Rewrite the two-line prompt from scratch so your answer looks longer.', 'Recopier intégralement les deux lignes du sujet pour allonger le texte.'),
          b('Switch the ending into the future tense to make the reader guess what happens.', 'Passer la fin au futur simple pour laisser l’histoire sans conclusion.'),
          b('Replace all commas with exclamation marks to show excitement.', 'Remplacer toutes les virgules par des points d’exclamation.'),
        ],
        {
          fr: 'Quel réflexe de relecture de 2 minutes rapporte le plus de points en Section A ?',
          explain: b('A quick 2-minute check of avoir/etre, -é accents, and word count eliminates almost every careless A2 point loss.', 'Deux minutes de relecture sur avoir/être, les accents en -é et les 85+ mots suffisent à éviter les fautes bêtes.'),
        },
      ),
      write(
        b('Workshop Task: Continue the Québec City Pharmacy lead (85-130 words)', 'Atelier : poursuivre la brève de la pharmacie Saint-Jean (85-130 mots)'),
        b(
          'Read the lead again:\n*"Hier soir, vers 18 h 15, à la pharmacie Saint-Jean de Québec, une dame âgée a oublié son portefeuille près de la caisse avant de sortir sous la pluie…"* \n\nWrite an 85-130 word continuation in 3 short paragraphs using D’abord / Ensuite / Finalement and clean past tenses.',
          'Relisez l’amorce :\n*« Hier soir, vers 18 h 15, à la pharmacie Saint-Jean de Québec, une dame âgée a oublié son portefeuille près de la caisse avant de sortir sous la pluie… »* \n\nRédigez une suite de 85 à 130 mots en 3 courts paragraphes avec D’abord / Ensuite / Finalement au passé.',
        ),
        85,
        130,
        [
          b('Continue directly from "sortir sous la pluie..." without copying the lead', 'Reprendre directement après « sortir sous la pluie... » sans recopier l’amorce'),
          b('Use D’abord / Ensuite / Finalement across 3 clear chronological steps', 'Structurer en 3 étapes nettes avec D’abord, Ensuite et Finalement'),
          b('Keep every action in passe compose (and state/weather in imparfait) between 85 and 130 words', 'Rester au passé composé / imparfait et atteindre 85 à 130 mots'),
        ],
        'D’abord, le jeune pharmacien a remarqué le portefeuille en cuir brun cinq minutes après le départ de la cliente. Il l’a ouvert prudemment pour chercher une adresse et a trouvé une carte d’identité ainsi qu’un ticket de bus récent.\n\nEnsuite, il est vite sorti dans la rue, mais la dame avait déjà disparu sous la pluie. De retour au magasin, il a cherché son numéro dans le dossier des clients réguliers et lui a téléphoné aussitôt.\n\nFinalement, la retraitée est revenue dix minutes plus tard avec un grand sourire. Très soulagée, elle a remercié chaleureusement l’employé honnête et lui a offert une boîte de chocolats.',
        {
          phrases: ['D’abord,', 'cinq minutes après', 'Ensuite,', 'lui a téléphoné aussitôt', 'Finalement,', 'Très soulagée,'],
          modelNote: b('Notice the clean 105-word 3-paragraph arc: discovery (39 words) -> phone search (37 words) -> happy return (29 words), using zero prompt repetition.', 'Observez la progression en 105 mots et 3 paragraphes nets : découverte, recherche téléphonique puis retour soulagé sans aucune répétition de l’amorce.'),
        },
      ),
    ],
    [
      b('Three short paragraphs (~35 + 35 + 30 words) effortlessly clear the 80-word TEF minimum with crisp structure.', 'Trois courts paragraphes (~35 + 35 + 30 mots) dépassent aisément le seuil des 80 mots tout en restant aérés.'),
      b('Replace repetitive "et... et..." with clean connectors (D’abord, Ensuite, De retour au magasin, Finalement).', 'Évitez la chaîne « et... et... » grâce aux repères chronologiques nets.'),
      b('Spend 2 minutes proofreading -é accents, feminine agreements (est revenue, soulagée), and pronoun lui.', 'Gardez 2 minutes pour vérifier accents en -é, accords féminins et pronom « lui ».'),
    ],
    [
      ['un dossier client', b('a customer file / record', 'fiche enregistrant les coordonnées d’un client')],
      ['disparaître (avait disparu)', b('to disappear (had disappeared)', 'ne plus être visible dans la rue')],
      ['aussitôt', b('right away / immediately', 'tout de suite après')],
      ['soulagée', b('relieved (feminine)', 'rassurée après une inquiétude')],
      ['offrir', b('to give as a gift / thank-you', 'donner par gentillesse')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-01-l5-graded-tef-assignment', 'tef26-eea-01-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Sec A 5W Continuation', 'Devoir noté type TEF : suite complète en 5W'),
    b('Complete a graded TEF-style check covering 5W reading speed, tense repair, word order, conjugation, dictation, and a full 85-130 word Saturday-market article.', 'Réussir un devoir noté type TEF : repérage 5W, temps du passé, remise en ordre, conjugaison, dictée et rédaction complète de 85 à 130 mots sur le marché d’Annecy.'),
    [
      b('Solve 8 timed accuracy items on chronology, past auxiliaries, pronouns, and accents', 'Réussir 8 exercices notés sur chronologie, auxiliaires, pronoms et accents'),
      b('Diagnose the Annecy Saturday market lead accurately before drafting', 'Analyser avec précision l’amorce du marché du samedi à Annecy'),
      b('Produce a complete, proofread 85-130 word TEF Section A continuation on the market story', 'Rédiger et relire une suite complète de 85 à 130 mots pour le devoir final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Section A (A2) Final Check & 20-Min Task', 'Devoir noté type TEF : validation Section A (A2)'),
        b(
          '**2026 TEF Section A Rules**: First complete **8 timed verification drills** covering the exact grammar and structure examiners grade at A2, then type your **85-130 word continuation** of the Annecy market story. Remember: **zero negative marking** on MCQs, never copy the lead into your answer, and keep every action cleanly in past tenses.',
          '**Règles du devoir TEF Section A** : réussissez d’abord les **8 exercices notés** portant sur les points vérifiés par le jury A2, puis rédigez votre **suite de 85 à 130 mots** sur le marché d’Annecy. Ne recopiez jamais l’amorce et restez au passé du début à la fin.',
        ),
      ),
      doc(
        LEAD_MARKET,
        b('Timed check: Which 5W plan builds the most credible continuation for LEAD_MARKET?', 'Sous chrono : quel plan en 5W prépare la suite la plus crédible pour l’amorce du marché d’Annecy ?'),
        [
          b('Vendor asks nearby stalls -> opens the red box carefully -> finds a watch & phone note -> calls the worried groom who runs back happily.', 'Le marchand demande à ses voisins -> ouvre la boîte -> trouve une montre et un numéro -> appelle le jeune marié qui arrive en courant.'),
          b('Vendor hides the red box under apples -> goes home early -> buys a bigger stand next Saturday.', 'Le vendeur cache la boîte sous les pommes -> rentre chez lui tôt -> achète un plus grand stand.'),
          b('Customer complains apples are expensive -> throws a red box at the market wall -> police close the market.', 'Un client trouve les pommes chères -> lance une boîte contre le mur -> la police ferme le marché.'),
          b('A talking bird jumps out of the red box and sells all the fruit in ten minutes.', 'Un oiseau qui parle sort de la boîte rouge et vend tous les fruits en dix minutes.'),
        ],
        {
          timer: 40,
          explain: b('Asking neighbors first, finding a watch + contact note, and returning a sentimental gift gives a natural, warm A2 press story.', 'Demander aux voisins puis découvrir un indice et rendre le cadeau crée un récit réaliste et touchant.'),
        },
      ),
      doc(
        LEAD_MARKET,
        b('Which sentence repeats the prompt and should be rejected immediately?', 'Quelle phrase recopie l’amorce et doit être évitée immédiatement ?'),
        [
          b('Ce matin vers neuf heures à Annecy, un vendeur de fruits a trouvé une petite boîte rouge sous sa table en bois.', 'Ce matin vers neuf heures à Annecy, un vendeur de fruits a trouvé une petite boîte rouge sous sa table en bois.'),
          b('Au début, le commerçant a pensé qu’un enfant avait oublié un petit jouet devant son étal.', 'Au début, le commerçant a pensé qu’un enfant avait oublié un petit jouet devant son étal.'),
          b('Puis, comme personne ne répondait autour de lui, il a décidé d’ouvrir le couvercle prudemment.', 'Puis, comme personne ne répondait autour de lui, il a décidé d’ouvrir le couvercle prudemment.'),
          b('Aussitôt, le commerçant honnête a composé le numéro écrit sur la petite carte blanche.', 'Aussitôt, le commerçant honnête a composé le numéro écrit sur la petite carte blanche.'),
        ],
        {
          timer: 35,
          explain: b('Option 1 merely paraphrases the given two lines! TEF graders ignore repeated prompt text when counting meaningful content.', 'La première option reformule simplement l’amorce déjà donnée ; elle n’apporte rien à la suite.'),
        },
      ),
      mc(
        P.best,
        [
          'Comme personne ne répondait, il a ouvert la boîte avec précaution et y a découvert une belle montre.',
          'Comme personne n’a répondu, il ouvre la boîte doucement et trouve dedans une montre.',
          'Comme personne ne répond, il avait ouvert la boîte et découvre une belle montre.',
          'Il n’y avait pas personne, alors il a ouvri la boîte pour regarder la montre.',
        ],
        {
          fr: 'Quelle phrase combine correctement imparfait (situation), passé composé (action) et participe passé irrégulier ?',
          explain: b('"Personne ne répondait" (imparfait background) + "il a ouvert" (correct participle of ouvrir, never *ouvri) + "y a découvert" (pronoun y = inside it).', 'Imparfait de situation (répondait), participe juste d’ouvrir (ouvert) et pronom « y » (« dedans »).'),
        },
      ),
      gap(
        P.completeText,
        'À sa grande ___, le marchand ___ une carte écrite à la main. Vingt minutes plus tard, un jeune homme ___ en courant.',
        [['surprise'], ['a trouvé'], ['est arrivé']],
        {
          choices: [
            ['surprise', 'colère', 'fatigue'],
            ['a trouvé', 'trouve', 'trouvait'],
            ['est arrivé', 'a arrivé', 'arrive'],
          ],
          explain: b('Fixed expression "À sa grande surprise", action "a trouvé", movement verb with etre "est arrivé".', '« À sa grande surprise », « a trouvé » (avoir) et « est arrivé » (être).'),
        },
      ),
      ord(
        P.order,
        'Le jeune homme est arrivé en courant pour récupérer ce précieux cadeau.',
        {
          tr: b('The young man arrived running to get back this precious gift.', 'Le jeune homme est arrivé en courant pour récupérer ce précieux cadeau.'),
          extra: ['demain'],
          explain: b('Subject (Le jeune homme) + passe compose (est arrivé) + manner (en courant) + purpose (pour récupérer ce précieux cadeau).', 'Sujet + passé composé avec être + manière + but.'),
        },
      ),
      conj(
        'ouvrir',
        b('Passe compose (watch irregular participle ouvert!)', 'Passé composé (attention au participe irrégulier ouvert !)'),
        [
          ['j’', 'ai ouvert'],
          ['tu', 'as ouvert'],
          ['il / elle', 'a ouvert'],
          ['nous', 'avons ouvert'],
          ['vous', 'avez ouvert'],
          ['ils / elles', 'ont ouvert'],
        ],
        {
          given: [0, 4],
          explain: b('Ouvrir takes avoir + ouvert (never *ouvri!). Same family: découvrir -> découvert.', 'Ouvrir se conjugue avec avoir et le participe irrégulier « ouvert » (comme découvrir -> découvert).'),
        },
      ),
      dict(
        'À sa grande surprise, il a découvert une montre ancienne dans la boîte.',
        {
          voice: 'm',
          hint: b('Watch grave accent on À, participle découvert, and circumflex on boîte.', 'Attention à l’accent grave de À, à découvert et au circonflexe de boîte.'),
        },
      ),
      sort(
        b('Final pre-write check: Sort each phrase into Good A2 Section A choice or Avoid / wrong tense.', 'Dernier contrôle avant d’écrire : Bon choix A2 ou À éviter / erreur de temps.'),
        [b('Good A2 choice', 'Bon choix A2'), b('Avoid / wrong tense', 'À éviter / erreur')],
        [
          ['Au début, le commerçant a interrogé ses voisins.', 0],
          ['Ensuite, il ouvre la boîte et appelle la police.', 1],
          ['Vingt minutes plus tard, le jeune marié est arrivé en courant.', 0],
          ['Ce matin vers 9 h, un vendeur trouve une boîte sous son stand.', 1],
        ],
      ),
      write(
        b('Graded Capstone: Continue the Annecy Market lead (85-130 words)', 'Devoir final : poursuivre la brève du marché d’Annecy (85-130 mots)'),
        b(
          'Read the exam prompt carefully:\n*"Ce matin, vers 9 h 00, au marché du samedi à Annecy, un marchand de pommes a découvert une petite boîte rouge posée sous son étal de bois…"* \n\nWrite a complete 85-130 word continuation following the 3-paragraph 5W method, staying cleanly in past tenses and ending smoothly.',
          'Lisez attentivement le sujet d’examen :\n*« Ce matin, vers 9 h 00, au marché du samedi à Annecy, un marchand de pommes a découvert une petite boîte rouge posée sous son étal de bois… »* \n\nRédigez une suite complète de 85 à 130 mots en 3 paragraphes, au passé du début à la fin.',
        ),
        85,
        130,
        [
          b('Starts directly after "...sous son étal de bois" without repeating the prompt', 'Démarre juste après « ...sous son étal de bois » sans recopier le début'),
          b('Clear 3-step chronology (Au début / Puis / Aussitôt - Vingt minutes plus tard)', 'Chronologie claire en 3 temps (Au début / Puis / Vingt minutes plus tard)'),
          b('Clean passe compose + imparfait control, 85-130 words, warm realistic closing', 'Temps du passé justes, 85 à 130 mots et dénouement réaliste'),
        ],
        'Au début, le commerçant a pensé qu’un enfant avait oublié un jouet pendant que sa mère choisissait des fruits. Il a donc appelé ses voisins pour demander si quelqu’un connaissait ce petit objet.\n\nPuis, comme personne ne répondait, il a ouvert la boîte avec précaution. À sa grande surprise, il y a découvert une belle montre ancienne et une carte écrite à la main avec un prénom et un numéro de téléphone.\n\nAussitôt, le vendeur a appelé le propriétaire inquiet. Vingt minutes plus tard, un jeune marié est arrivé en courant pour récupérer ce cadeau d’anniversaire précieux et a remercié tout le marché.',
        {
          phrases: ['Au début,', 'Puis,', 'À sa grande surprise,', 'il y a découvert', 'Aussitôt,', 'Vingt minutes plus tard,'],
          modelNote: b('This 103-word model keeps simple A2 grammar spotless (avait oublié, choisissait, a ouvert, y a découvert, est arrivé) while telling a complete, believable local story.', 'Ce modèle de 103 mots garde une grammaire A2 irréprochable (avait oublié, choisissait, a ouvert, y a découvert, est arrivé) tout en racontant un fait divers complet et humain.'),
        },
      ),
    ],
    [
      b('Check irregular participles like ouvert and découvert before hitting submit in Section A.', 'Vérifiez les participes irréguliers comme « ouvert » et « découvert » avant de valider.'),
      b('Use "il y a découvert" or "il l’a ouvert" to connect cleanly to objects already mentioned.', 'Servez-vous des pronoms « y » et « l’ » pour enchaîner sans répétitions lourdes.'),
      b('A clear 3-paragraph continuation of 95-115 words shows mastery at A2 and protects 40 full minutes for Section B.', 'Trois paragraphes clairs de 95 à 115 mots assurent la note A2 et préservent 40 minutes pour la Section B.'),
      b('Always check word count, accents (-é / À / boîte), and past-tense consistency in your final two minutes.', 'Consacrez les deux dernières minutes au compteur de mots, aux accents et à la tenue du passé.'),
    ],
    [
      ['un étal', b('a market stall / table', 'table sur laquelle le marchand dispose ses fruits')],
      ['avec précaution', b('carefully / gently', 'doucement pour ne rien abîmer')],
      ['à sa grande surprise', b('to his great surprise', 'avec beaucoup d’étonnement')],
      ['en courant', b('running / at a run', 'en se déplaçant très vite')],
      ['précieux / précieuse', b('precious / valuable', 'qui a une grande valeur affective ou financière')],
    ],
  ),
];

export default lessons;

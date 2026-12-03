import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Build solid B1 persuasion skills for TEF Expression Orale Section B. Across this 10-minute friendly role-play, you stop reading ads aloud robotically and instead open with a crisp 60-second hook tailored to your friend, highlight concrete personal benefits, invite reactions, and overcome everyday excuses warmly using tu.',
    'Développez vos réflexes de persuasion B1 pour la section B de l’expression orale du TEF. Dans ce jeu de rôle amical de dix minutes, vous évitez de lire l’annonce mot à mot pour lancer une accroche vivante d’une minute adaptée à votre ami, valoriser des avantages concrets, solliciter son avis et lever ses objections simples au tutoiement.',
  ),
  outcomes: [
    b('Open Section B with a 45-60 second personalized hook instead of reading the prompt verbatim', 'Lancer la section B par une accroche personnalisée en soixante secondes sans lire le texte'),
    b('Frame practical benefits (savings, relaxation, low commitment, shared fun) for your friend', 'Présenter des avantages concrets adaptés à votre ami : budget, détente, essai sans risque'),
    b('Use natural informal French (tu, on, ça te dirait de) instead of stiff formal register', 'Employer un tutoiement naturel et chaleureux plutôt qu’un vouvoiement scolaire'),
    b('Handle common B1 excuses smoothly with Acknowledge-Reframe-Resolve compromises', 'Répondre aux excuses classiques grâce à la méthode Reconnaître-Recadrer-Résoudre'),
  ],
};

const DOC_CAFE_LANGUES: Doc = {
  look: 'ad',
  title: b('Annonce : Café Polyglotte Saint-Denis Montréal', 'Annonce : Café Polyglotte Saint-Denis Montréal'),
  text: 'CAFÉ POLYGLOTTE SAINT-DENIS MONTRÉAL\nSoirées d’échange français-espagnol et jeux de société tous les jeudis à 19 h\nEntrée à 8 $ avec une boisson chaude incluse\nAmbiance détendue pour tous les niveaux, sans inscription obligatoire.',
};

const DOC_PASS_CINEMA: Doc = {
  look: 'page',
  title: b('Page web : Carte Ciné-Quartier Lyon', 'Page web : Carte Ciné-Quartier Lyon'),
  text: 'CARTE CINÉ-QUARTIER LYON\nQuatre places de cinéma valables six mois pour 24 € seulement\nSéances en version originale, avant-premières le dimanche matin et café offert après le film\nCarte partageable avec un ami lors de la même séance.',
};

const DOC_ATELIER_POTERIE: Doc = {
  look: 'notice',
  title: b('Affiche : Atelier Terre & Mains Toulouse', 'Affiche : Atelier Terre & Mains Toulouse'),
  text: 'ATELIER TERRE & MAINS TOULOUSE\nSéance découverte de poterie sur tour en petit groupe de six personnes\nArgile, tablier et cuisson de votre bol compris\nTarif découverte : 29 € ce samedi de 14 h à 16 h 30.',
};

const DOC_CLUB_CUISINE_MONDE: Doc = {
  look: 'ad',
  title: b('Annonce : Table Partagée Québec', 'Annonce : Table Partagée Québec'),
  text: 'TABLE PARTAGÉE QUÉBEC\nAtelier de cuisine du monde chaque dimanche de 16 h à 18 h 30\nPréparez deux plats faciles, dégustez ensemble et repartez avec les fiches recettes\nIngrédients locaux fournis - Aucune expérience demandée.',
};

const DOC_EXAM_REPAIR_CAFE: Doc = {
  look: 'notice',
  title: b('Annonce type TEF : Atelier Répare & Partage Bordeaux', 'Annonce type TEF : Atelier Répare & Partage Bordeaux'),
  text: 'ATELIER RÉPARE & PARTAGE BORDEAUX\nApprenez à réparer un vélo, un petit appareil ou un vêtement avec des bénévoles patients\nOutils prêtés gratuitement sur place - Goûter maison à prix libre\nTous les samedis de 14 h à 17 h à la Maison de Quartier.',
};

const C = 'tef26-eob-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-01-l1-60s-hook-no-reading', 'tef26-eob-01-l1-accroche-sans-lire'],
    b('The 60-second hook: pitch without reading aloud', 'L’accroche en 60 secondes : présenter sans lire'),
    b('Understand the 10-minute TEF Section B task and launch with a warm, personalized hook instead of reading the ad.', 'Comprendre l’épreuve de dix minutes en section B et démarrer par une accroche amicale sans lire l’annonce.'),
    [
      b('Distinguish the 10-minute Section B friend role-play from the Section A phone inquiry', 'Distinguer le jeu de rôle amical de la section B de l’appel formel de section A'),
      b('Build a 3-beat B1 hook: warm greeting, personal link to your friend, and main idea in your own words', 'Construire une accroche en trois temps : salut amical, lien personnel et idée principale'),
      b('Invite your friend’s opinion naturally instead of giving a long monologue', 'Solliciter rapidement la réaction de votre ami au lieu de réciter un monologue'),
    ],
    12,
    [
      exam(
        b('TEF Speaking Section B: 10 Minutes to Persuade a Friend', 'TEF Expression Orale Section B : 10 minutes pour convaincre un ami'),
        b(
          'In **Section B**, the examiner plays **a close friend** (always use **tu**!) and you have **10 minutes** to present a document and convince them to join you or try the offer. After brief prep, give a crisp **45-60 second hook** in your own words, then spend ~9 minutes responding warmly to your friend’s doubts.',
          'En **section B**, l’examinateur joue **un ami proche** (utilisez toujours **tu** !) et vous avez **dix minutes** pour présenter un document et le motiver à vous accompagner ou à essayer l’offre. Commencez par une **accroche vive de quarante-cinq à soixante secondes** avec vos propres mots, puis répondez avec chaleur à ses hésitations.',
        ),
      ),
      card(
        b('The 3-step B1 hook (never read the flyer word-for-word)', 'L’accroche B1 en 3 étapes sans jamais lire l’annonce'),
        b(
          'Instead of reading every printed detail aloud, connect the core offer straight to **your friend’s life** and ask a question:',
          'Au lieu de relire l’affiche ligne par ligne, reliez tout de suite l’offre à **la vie de votre ami** puis ouvrez l’échange :',
        ),
        {
          ex: [
            ['Salut Thomas, devine sur quoi je viens de tomber pour notre jeudi soir !', b('Hey Thomas, guess what I just found for our Thursday evening!', 'Salutation complice et naturelle entre amis.')],
            ['Toi qui voulais pratiquer ton espagnol sans stress, il y a un café génial près de Saint-Denis.', b('Since you wanted to practice your Spanish without stress, there is a great café near Saint-Denis.', 'Relie l’offre à un souhait précis de l’ami.')],
            ['On peut juste passer boire un thé et faire deux jeux, qu’est-ce que tu en penses ?', b('We can just drop by for a tea and play two games, what do you think?', 'Résume l’essentiel sans chiffres excessifs et passe la parole.')],
          ],
        },
      ),
      flash(
        b('Natural B1 friend-pitch starters', 'Amorces amicales B1 pour lancer l’échange'),
        [
          ['Tu sais quoi ?', b('You know what?', 'introduit une idée enthousiaste à l’oral familier')],
          ['J’ai tout de suite pensé à toi !', b('I immediately thought of you!', 'montre que l’offre correspond à ses goûts')],
          ['Toi qui cherchais justement…', b('Since you were just looking for…', 'crée un lien personnel fort dès la deuxième phrase')],
          ['Ça te dirait de… ?', b('Would you feel like…?', 'invitation amicale et légère au tutoiement')],
          ['Qu’est-ce que tu en penses ?', b('What do you think of it?', 'ouvre le dialogue après votre accroche')],
          ['Promis, ça reste tout simple !', b('I promise, it stays super simple!', 'rassure rapidement un ami hésitant')],
        ],
      ),
      doc(
        DOC_CAFE_LANGUES,
        b('Look at the Café Polyglotte ad. Which opening delivers the strongest B1 hook to your friend Sofia?', 'Sur l’annonce Café Polyglotte, quelle ouverture constitue la meilleure accroche B1 pour votre amie Sofia ?'),
        [
          b('Salut Sofia, j’ai pensé à toi tout de suite ! Toi qui veux parler espagnol sans pression, j’ai trouvé un café jeux super sympa jeudi soir, ça te dirait de venir avec moi ?', 'Salut Sofia, j’ai pensé à toi tout de suite ! Toi qui veux parler espagnol sans pression, j’ai trouvé un café jeux super sympa jeudi soir, ça te dirait de venir avec moi ?'),
          b('Bonjour Madame, l’annonce parle du Café Polyglotte Saint-Denis Montréal avec soirées français-espagnol à dix-neuf heures pour huit dollars avec boisson incluse.', 'Bonjour Madame, l’annonce parle du Café Polyglotte Saint-Denis Montréal avec soirées français-espagnol à dix-neuf heures pour huit dollars avec boisson incluse.'),
          b('Écoute, il faut absolument que tu viennes jeudi parce que c’est obligatoire de pratiquer les langues chaque semaine.', 'Écoute, il faut absolument que tu viennes jeudi parce que c’est obligatoire de pratiquer les langues chaque semaine.'),
          b('Salut Sofia, je vais te lire tout le prospectus mot à mot pour que tu connaisses le tarif exact.', 'Salut Sofia, je vais te lire tout le prospectus mot à mot pour que tu connaisses le tarif exact.'),
        ],
        {
          timer: 35,
          explain: b('Uses friendly tu, ties the ad to Sofia’s personal goal, summarizes without reading line by line, and invites her reaction!', 'Emploie le tutoiement complice, cible le besoin personnel de Sofia et lui donne la parole sans réciter l’affiche.'),
        },
      ),
      hear(
        'Franchement, je ne sais pas trop… Le jeudi soir après le travail je suis souvent fatiguée, et en plus j’ai un peu honte de parler espagnol devant des inconnus.',
        b('Your friend gives two classic B1 doubts. What are they?', 'Votre amie exprime deux hésitations classiques. Lesquelles ?'),
        [
          b('She feels tired after work on Thursdays and shy about speaking Spanish in front of strangers', 'Elle est fatiguée le jeudi après le travail et timide à l’idée de parler devant des inconnus'),
          b('She already speaks fluent Spanish and prefers staying home on Sunday mornings', 'Elle parle déjà parfaitement espagnol et préfère rester chez elle le dimanche matin'),
          b('She thinks eighty dollars is far too expensive for one cup of coffee', 'Elle trouve que quatre-vingts dollars est bien trop cher pour une boisson chaude'),
          b('She does not live in Montreal and dislikes board games', 'Elle n’habite pas à Montréal et déteste les jeux de société'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Listen for « fatiguée » (tired after work) and « j’ai un peu honte de parler… devant des inconnus » (shyness).', 'Repérez la fatigue du jeudi soir et la gêne de parler devant des inconnus.'),
        },
      ),
      mc(
        P.best,
        [
          b('Je comprends tout à fait, moi aussi je suis timide au début ! Mais justement, c’est autour de jeux très simples pour tous les niveaux, donc zéro pression.', 'Je comprends tout à fait, moi aussi je suis timide au début ! Mais justement, c’est autour de jeux très simples pour tous les niveaux, donc zéro pression.'),
          b('Mais non, tu as tort d’avoir honte, tout le monde doit parler fort dès le premier soir !', 'Mais non, tu as tort d’avoir honte, tout le monde doit parler fort dès le premier soir !'),
          b('L’annonce précise pourtant huit dollars boisson chaude incluse et sans inscription obligatoire.', 'L’annonce précise pourtant huit dollars boisson chaude incluse et sans inscription obligatoire.'),
          b('Bon d’accord, alors restons chacune chez nous jeudi soir puisque tu es fatiguée.', 'Bon d’accord, alors restons chacune chez nous jeudi soir puisque tu es fatiguée.'),
        ],
        {
          fr: 'Comment répondre avec chaleur à la peur de parler devant des inconnus ?',
          explain: b('Validates her feeling first (« Je comprends tout à fait… »), then reframes the low-pressure game format warmly.', 'Reconnaît d’abord son ressenti puis recadre grâce à l’ambiance détendue et ludique sans la brusquer.'),
        },
      ),
      pairs(
        P.match,
        [
          ['J’ai pensé à toi tout de suite.', b('I thought of you right away.', 'montre que vous connaissez les goûts de votre ami')],
          ['Ça te dirait de venir ?', b('Would you feel like coming?', 'invitation naturelle et sans pression')],
          ['L’ambiance est super détendue.', b('The vibe is super relaxed.', 'rassure sur l’absence de stress ou de jugement')],
          ['On n’est pas obligés de rester tard.', b('We do not have to stay late.', 'offre un compromis facile face à la fatigue')],
          ['Qu’est-ce que tu en dis ?', b('What do you say?', 'redonne la parole à votre ami avec naturel')],
        ],
      ),
      gap(
        P.completeText,
        'Salut Lucas ! J’ai ___ à toi tout de suite : toi qui voulais rencontrer du monde, ça te ___ d’aller au café polyglotte jeudi ? Promis, l’ambiance est ___ !',
        [['pensé'], ['dirait'], ['détendue']],
        {
          choices: [
            ['pensé', 'parlé', 'demandé'],
            ['dirait', 'ferait', 'donnerait'],
            ['détendue', 'stressante', 'obligatoire'],
          ],
          explain: b('Natural spoken pitch: « j’ai pensé à toi », « ça te dirait de », and feminine agreement « l’ambiance est détendue ».', 'Accords exacts : « j’ai pensé à toi », « ça te dirait de » et féminin singulier « l’ambiance est détendue ».'),
        },
      ),
      ord(
        P.order,
        'Toi qui voulais pratiquer ton espagnol , ça te dirait de venir ?',
        {
          tr: b('Since you wanted to practice your Spanish, would you feel like coming?', 'Toi qui voulais pratiquer ton espagnol, ça te dirait de venir ?'),
          extra: ['vous'],
          explain: b('Personal link « Toi qui voulais… » + friendly invitation « ça te dirait de venir ? ».', 'Rappel personnel suivi de l’invitation amicale « ça te dirait de venir ? ».'),
        },
      ),
      conj(
        'dire',
        b('Present & conditional (friendly invitations: ça te dirait ?)', 'Présent et conditionnel (proposer gentiment à un ami)'),
        [
          ['je', 'dis'],
          ['tu', 'dis'],
          ['ça te', 'dirait'],
          ['nous', 'disons'],
          ['vous', 'dites'],
        ],
        {
          given: [0, 3],
          explain: b('Conditional « ça te dirait de… ? » is the most natural B1-B2 way to invite a friend without sounding pushy.', 'Le conditionnel « ça te dirait de… ? » adoucit toute invitation entre amis.'),
        },
      ),
      say(
        'Salut Sofia, j’ai tout de suite pensé à toi ! Toi qui voulais pratiquer l’espagnol tranquillement, ça te dirait d’essayer ce café jeudi soir ?',
        b('Hey Sofia, I immediately thought of you! Since you wanted to practice Spanish calmly, would you like to try this café Thursday evening?', 'Salut Sofia, j’ai tout de suite pensé à toi ! Toi qui voulais pratiquer l’espagnol tranquillement, ça te dirait d’essayer ce café jeudi soir ?'),
        { tip: b('Sound genuinely excited and keep the "tu" tone light and conversational.', 'Gardez une voix enthousiaste et complice, comme dans une vraie discussion entre amis.') },
      ),
    ],
    [
      b('Never read a Section B ad aloud line by line; pitch the personal benefit in 45-60 seconds.', 'Ne lisez jamais l’affiche mot à mot ; présentez l’idée principale en quarante-cinq à soixante secondes.'),
      b('Always use friendly tu with your friend in Section B; never switch back to formal vous.', 'Employez systématiquement le tutoiement amical en section B, jamais le vouvoiement.'),
      b('Link the offer directly to your friend’s interests (« Toi qui cherchais… ») and hand the turn over.', 'Reliez aussitôt l’offre à ses goûts (« Toi qui cherchais… ») puis demandez son avis.'),
    ],
    [
      ['une accroche', b('an opening hook / pitch', 'première prise de parole courte pour donner envie')],
      ['ça te dirait de… ?', b('would you feel like…?', 'proposition amicale et naturelle au conditionnel')],
      ['zéro pression', b('zero pressure / super low-key', 'sans obligation de résultat ni stress')],
      ['une boisson chaude', b('a hot drink (tea, coffee, hot chocolate)', 'thé, café ou chocolat chaud compris')],
      ['sur place', b('on site / right there', 'directement au lieu de l’activité')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-01-l2-framing-benefits-register-traps', 'tef26-eob-01-l2-avantages-personnels-et-pieges'],
    b('Framing personal benefits & dodging B1 register traps', 'Valoriser les avantages personnels et éviter les pièges'),
    b('Turn dry flyer facts into concrete lifestyle benefits for your friend while avoiding stiff register and pushiness.', 'Transformer les faits secs d’une offre en bénéfices concrets pour votre ami sans ton raide ni insistance.'),
    [
      b('Spot three B1 Section B traps: formal vous, dry feature-listing, and bossy obligations', 'Éviter trois pièges classiques : le vouvoiement, la liste sèche et les ordres autoritaires'),
      b('Translate raw price/schedule specs into personal advantages (savings, flexibility, shared moments)', 'Traduire tarifs et conditions en avantages personnels (économies, souplesse, moment partagé)'),
      b('Sort friend-pitch sentences into Persuasive Benefit vs Robotic / Bossy Trap', 'Distinguer une formulation motivante d’une réplique mécanique ou autoritaire'),
    ],
    12,
    [
      trap(
        b('Three Section B Traps That Block B1 -> B2 Progress', 'Trois erreurs qui bloquent votre note en Section B'),
        b(
          'Examiners immediately spot three common errors: **1. Using *vous*** instead of *tu* with your friend; **2. Listing raw features** (*« La carte coûte vingt-quatre euros et dure six mois »*) instead of **translating them into benefits** (*« Ça ne fait que six euros la place et on peut se la partager »*); **3. Sounding bossy** (*« Tu dois absolument venir ! »*) instead of warm encouragement.',
          'Le jury repère tout de suite trois fautes : **1. Vouvoyer** son ami au lieu de le **tutoyer** ; **2. Réciter des données sèches** (*« La carte coûte vingt-quatre euros pour six mois »*) au lieu de **traduire en avantage concret** (*« Ça revient à six euros la place seulement ! »*) ; **3. Donner des ordres** (*« Tu dois venir »*) au lieu d’encourager.',
        ),
      ),
      tip(
        b('The Feature -> Benefit Formula for B1 Persuasion', 'La règle Caractéristique -> Bénéfice pour motiver votre ami'),
        b(
          'Whenever you mention a detail from the document, attach **why it helps your friend personally** (*ce qui veut dire que…*, *du coup…*, *résultat…*):',
          'À chaque détail important du document, ajoutez **ce que ça lui apporte concrètement** (*ce qui veut dire que…*, *du coup…*) :',
        ),
        {
          ex: [
            ['La carte coûte vingt-quatre euros pour quatre places, ce qui revient à six euros seulement par séance.', b('The pass costs twenty-four euros for four tickets, which comes out to only six euros per movie.', 'Transforme un prix global en économie concrète immédiate.')],
            ['Comme elle est partageable, on peut l’utiliser ensemble dimanche matin et profiter du café offert.', b('Since it can be shared, we can use it together Sunday morning and enjoy the free coffee.', 'Met en avant le moment partagé et le bonus inclus.')],
            ['En plus tu as six mois devant toi, donc aucune obligation de tout utiliser ce mois-ci.', b('Plus you have six months ahead, so no pressure to use it all this month.', 'Rassure sur le manque de contrainte de temps.')],
          ],
        },
      ),
      flash(
        b('Benefit-framing expressions for Section B', 'Formules B1 pour mettre en valeur un avantage'),
        [
          ['ce qui revient à…', b('which comes out to / equals…', 'montre le faible coût réel par séance ou par personne')],
          ['l’avantage, c’est que…', b('the great thing / perk is that…', 'met en lumière un point fort concret')],
          ['du coup, tu peux…', b('so as a result, you can…', 'relie un détail de l’offre à la liberté de votre ami')],
          ['en plus, c’est compris', b('on top of that, it’s included', 'valorise un petit bonus gratuit dans l’annonce')],
          ['ça nous permettrait de…', b('that would let us…', 'met l’accent sur le plaisir partagé à deux')],
          ['aucune contrainte de…', b('no hassle / constraint of…', 'lève une inquiétude sur la durée ou le niveau')],
        ],
      ),
      doc(
        DOC_PASS_CINEMA,
        b('Using the Carte Ciné-Quartier page, which sentence frames the BEST personal benefit for your friend?', 'D’après la page Ciné-Quartier, quelle phrase transforme le mieux l’offre en avantage personnel ?'),
        [
          b('Quatre places pour vingt-quatre euros, ça nous fait la sortie à six euros seulement avec le café offert après, parfait pour notre dimanche !', 'Quatre places pour vingt-quatre euros, ça nous fait la sortie à six euros seulement avec le café offert après, parfait pour notre dimanche !'),
          b('Le document indique quatre places de cinéma valables six mois à Lyon avec séances en version originale.', 'Le document indique quatre places de cinéma valables six mois à Lyon avec séances en version originale.'),
          b('Il faut que vous achetiez cette carte aujourd’hui parce que j’adore les avant-premières.', 'Il faut que vous achetiez cette carte aujourd’hui parce que j’adore les avant-premières.'),
          b('Si tu n’aimes pas le cinéma le dimanche matin, cette offre ne vaut vraiment pas la peine.', 'Si tu n’aimes pas le cinéma le dimanche matin, cette offre ne vaut vraiment pas la peine.'),
        ],
        {
          timer: 35,
          explain: b('Converts 24 € / 4 seats into « six euros seulement », highlights free coffee, and frames a shared Sunday outing in natural tu.', 'Convertit le tarif en économie par place, ajoute le café offert et projette une sortie agréable à deux.'),
        },
      ),
      hear(
        'Six euros la place, ce n’est vraiment pas cher ! Mais moi, le dimanche matin je dors tard et je déteste me lever tôt pour aller au cinéma.',
        b('What does your friend admit, and what excuse blocks them right now?', 'Qu’est-ce que votre ami reconnaît, et quel frein le bloque encore ?'),
        [
          b('He agrees the 6-euro price is great, but dislikes waking up early on Sunday mornings', 'Il trouve le tarif à six euros très intéressant, mais n’aime pas se lever tôt le dimanche matin'),
          b('He finds six euros too costly and hates drinking coffee after movies', 'Il trouve six euros trop cher et n’aime pas prendre un café après le film'),
          b('He only watches films dubbed into English on Tuesday nights', 'Il regarde uniquement des films doublés le mardi soir'),
          b('He refuses to share a cinema pass for six months', 'Il refuse de partager une carte valable six mois'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Notice « ce n’est vraiment pas cher » (price obstacle cleared!) followed by « le dimanche matin je dors tard » (morning schedule excuse).', 'Il valide déjà le prix ; son unique réserve porte sur le créneau du dimanche matin.'),
        },
      ),
      mc(
        P.best,
        [
          b('Je te rassure, les avant-premières du dimanche sont juste une option ! La carte marche aussi le soir en semaine quand tu veux.', 'Je te rassure, les avant-premières du dimanche sont juste une option ! La carte marche aussi le soir en semaine quand tu veux.'),
          b('Mais non, dormir le dimanche matin c’est mauvais pour la santé, lève-toi à neuf heures avec moi !', 'Mais non, dormir le dimanche matin c’est mauvais pour la santé, lève-toi à neuf heures avec moi !'),
          b('Tant pis pour toi alors, j’irai voir l’avant-première tout seul sans toi.', 'Tant pis pour toi alors, j’irai voir l’avant-première tout seul sans toi.'),
          b('D’accord, on peut peut-être regarder un film à la télévision chez moi.', 'D’accord, on peut peut-être regarder un film à la télévision chez moi.'),
        ],
        {
          fr: 'Comment recadrer la peur de devoir se lever tôt le dimanche matin ?',
          explain: b('Shows flexibility: Sunday previews are optional, so evening weekday showings work too, keeping the goal of buying/using the pass alive!', 'Lève le frein sans abandonner l’offre : les séances du soir en semaine restent possibles avec la même carte.'),
        },
      ),
      sort(
        b('Sort each line into Persuasive B1 Benefit Framing vs Exam Trap (dry reading, formal vous, or pushy).', 'Classez chaque réplique : Avantage motivant B1 vs Piège (lecture sèche, vous ou ton autoritaire).'),
        [b('Motivating B1 friend pitch', 'Présentation motivante B1'), b('Trap to avoid', 'Piège à éviter')],
        [
          ['Ce qui est top, c’est qu’on peut partager la carte à deux dès la première séance.', 0],
          ['Monsieur, la carte Ciné-Quartier donne droit à quatre entrées pour vingt-quatre euros.', 1],
          ['Tu as six mois pour l’utiliser, donc aucune pression si on est occupés en mai.', 0],
          ['Tu dois venir avec moi dimanche matin, c’est un ordre !', 1],
          ['Et en plus les films sont en version originale, exactement ce que tu préfères.', 0],
          ['C’est écrit dans le troisième paragraphe que le café est offert.', 1],
        ],
      ),
      gap(
        P.completeText,
        'L’avantage, c’est ___ la carte reste valable six mois. Du ___ , on n’a aucune ___ de se dépêcher, et ça nous revient à six euros la place !',
        [['que'], ['coup'], ['obligation']],
        {
          choices: [
            ['que', 'qui', 'si'],
            ['coup', 'prix', 'temps'],
            ['obligation', 'cinéma', 'café'],
          ],
          explain: b('Natural spoken B1 connectors: « L’avantage, c’est que… », « Du coup… », and « aucune obligation de… ».', 'Connecteurs oraux fluides : « L’avantage, c’est que », « Du coup » et « aucune obligation ».'),
        },
      ),
      ord(
        P.order,
        'Ça nous permettrait de passer un bon moment ensemble dimanche !',
        {
          tr: b('That would allow us to spend a great time together on Sunday!', 'Ça nous permettrait de passer un bon moment ensemble dimanche !'),
          extra: ['vous'],
          explain: b('Conditional benefit frame « Ça nous permettrait de » + infinitive « passer un bon moment ensemble dimanche ! ».', 'Mise en valeur chaleureuse du moment partagé entre amis.'),
        },
      ),
      conj(
        'pouvoir',
        b('Present & conditional (showing flexibility to a friend)', 'Présent et conditionnel (montrer la souplesse d’une offre)'),
        [
          ['tu', 'peux'],
          ['on', 'pourrait'],
          ['nous', 'pouvons'],
          ['tu', 'pourrais'],
          ['vous', 'pouvez'],
        ],
        {
          given: [0, 4],
          explain: b('Use conditional « on pourrait » / « tu pourrais » to suggest flexible solutions without sounding pushy.', 'Le conditionnel « on pourrait » / « tu pourrais » transforme une objection en possibilité souple.'),
        },
      ),
      say(
        'L’avantage, c’est que la carte est valable six mois et qu’on peut la partager ensemble le soir en semaine si tu préfères.',
        b('The great thing is that the pass is valid for six months and we can share it together on a weekday evening if you prefer.', 'L’avantage, c’est que la carte est valable six mois et qu’on peut la partager ensemble le soir en semaine si tu préfères.'),
        { tip: b('Emphasize "L’avantage, c’est que" warmly and end lightly on "si tu préfères".', 'Mettez en relief « L’avantage » puis adoucissez la fin avec « si tu préfères ».') },
      ),
    ],
    [
      b('Convert every number or rule into a concrete benefit (« ce qui revient à six euros seulement »).', 'Traduisez chaque chiffre ou règle en bénéfice clair pour votre ami (« ça revient à six euros seulement »).'),
      b('Highlight shared fun (« ça nous permettrait de… ») and zero pressure (« aucune obligation »).', 'Insistez sur le plaisir partagé (« ça nous permettrait de… ») et l’absence de contrainte.'),
      b('Never abandon the ad to agree with your friend’s stay-home plan; adapt the schedule or option inside the offer.', 'N’abandonnez jamais l’offre pour rester à la maison ; ajustez plutôt l’horaire ou la formule.'),
    ],
    [
      ['ce qui revient à', b('which works out to / equals', 'montre le prix avantageux par personne ou par séance')],
      ['valable six mois', b('valid for six months', 'utilisable pendant une durée de six mois')],
      ['partageable', b('shareable (can be shared)', 'utilisable à deux personnes sur une même carte')],
      ['du coup', b('so / as a result (conversational)', 'connecteur oral très naturel pour montrer une conséquence')],
      ['en version originale', b('in the original language (with subtitles)', 'film projeté dans sa langue d’origine')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-01-l3-acknowledge-reframe-resolve', 'tef26-eob-01-l3-reconnaitre-recadrer-resoudre'],
    b('Handling skeptical friend excuses (3-step method)', 'Répondre aux objections : reconnaître, recadrer, résoudre'),
    b('Use the Acknowledge-Reframe-Resolve method in a realistic friend dialogue when your partner objects on skill and cost.', 'Appliquer la méthode Reconnaître-Recadrer-Résoudre dans un dialogue réaliste face aux excuses d’adresse ou de budget.'),
    [
      b('Apply the 3-step B1 persuasion loop: Acknowledge feelings, Reframe the obstacle, Resolve with an easy step', 'Enchaîner les trois temps B1 : Reconnaître l’émotion, Recadrer le problème, Résoudre simplement'),
      b('Stay warm and persuasive through multi-turn skepticism on a pottery workshop ad', 'Rester souriant et convaincant face aux hésitations d’un ami sur un atelier de poterie'),
      b('Write from dictation and deliver natural spoken objection replies in tu', 'Écrire sous la dictée et prononcer des réponses d’objection fluides au tutoiement'),
    ],
    13,
    [
      card(
        b('The 3-Step Objection Shield: Reconnaître -> Recadrer -> Résoudre', 'Le réflexe en 3 étapes : Reconnaître -> Recadrer -> Résoudre'),
        b(
          'When your friend says *« Non, je suis nul »* or *« Vingt-neuf euros c’est un peu cher »*, never reply *« Mais non, tu te trompes ! »*. Always walk calmly through **three beats**:',
          'Quand votre ami lance *« Je suis nul »* ou *« C’est cher »*, ne dites jamais *« Mais non, tu exagères ! »*. Suivez toujours **ces trois temps** :',
        ),
        {
          ex: [
            ['Je comprends que tu hésites si tu n’as jamais touché d’argile.', b('Acknowledge: I understand you hesitate if you have never touched clay.', '1. Reconnaître : valide son sentiment sans le juger.')],
            ['Mais justement, c’est une séance découverte en tout petit groupe où personne n’a d’expérience.', b('Reframe: But precisely, it is a taster session in a tiny group where nobody has experience.', '2. Recadrer : transforme sa peur en atout de l’atelier.')],
            ['Au pire, on passe deux heures à rigoler ensemble et tu repars avec ton propre bol !', b('Resolve: At worst, we spend two hours laughing together and you go home with your own bowl!', '3. Résoudre : propose un résultat simple, concret et rassurant.')],
          ],
        },
      ),
      doc(
        DOC_ATELIER_POTERIE,
        b('Read the Atelier Terre & Mains notice. Which 3 arguments counter "I am clumsy and 29 € is pricey"?', 'D’après l’affiche Terre & Mains, quels arguments répondent le mieux à « je suis maladroit et 29 € c’est cher » ?'),
        [
          b('It is a beginner taster in a small group of 6, all clay/apron/firing are included, and you keep a finished bowl', 'C’est une découverte en petit groupe de six, tout le matériel et la cuisson sont compris, et tu gardes ton bol'),
          b('You must bring your own apron and clay, and the class lasts only twenty minutes', 'Il faut apporter son tablier et son argile, et la séance ne dure que vingt minutes'),
          b('The workshop is only open to professional ceramic artists in Toulouse', 'L’atelier est réservé uniquement aux professionnels de la céramique à Toulouse'),
          b('You have to sign up for an entire year before trying Saturday afternoon', 'Il faut s’inscrire pour toute une année avant de pouvoir essayer samedi'),
        ],
        {
          timer: 35,
          explain: b('Small group of 6 + "séance découverte" answers shyness/clumsiness, while included clay + apron + kiln firing + finished bowl justify the 29 € value!', 'Petit groupe de six rassure sur le niveau débutant ; matériel, cuisson et bol final justifient le tarif découverte.'),
        },
      ),
      dlg(
        b('Friend conversation: persuading Thomas on pottery class', 'Discussion entre amis : convaincre Thomas d’essayer la poterie'),
        b('Thomas doubts his manual skills and hesitates on the 29 € price. Use Acknowledge-Reframe-Resolve in friendly tu.', 'Thomas doute de son habileté et trouve le tarif un peu élevé. Utilisez Reconnaître-Recadrer-Résoudre au tutoiement.'),
        [['Vous', 'f'], ['Thomas', 'm']],
        [
          [0, { options: ['Salut Thomas ! Toi qui disais vouloir faire une pause loin des écrans samedi, j’ai trouvé un atelier découverte de poterie trop sympa à Toulouse. Ça te tenterait ?', 'Bonjour Thomas, l’atelier Terre et Mains propose une séance découverte de poterie sur tour en petit groupe de six personnes.', 'Tu viens absolument faire de la poterie avec moi samedi après-midi à quatorze heures, c’est décidé !'], explain: b('Open warmly in tu with a personal screen-break hook rather than reciting the flyer or giving orders.', 'Ouverture amicale reliée à son besoin de déconnecter sans réciter l’affiche ni imposer.') }],
          [1, 'Honnêtement, je suis vraiment maladroit de mes mains et je n’ai jamais fait de poterie de ma vie… J’ai peur d’être complètement ridicule.', 'Honestly, I am really clumsy with my hands and I have never done pottery in my life… I am afraid of looking totally ridiculous.'],
          [0, { options: ['Je comprends tout à fait ta crainte si tu n’as jamais essayé. Mais justement, c’est une séance découverte à six personnes seulement, et même moi je suis débutante !', 'Mais non, tu dis n’importe quoi, la poterie c’est facile même pour les gens maladroits !', 'Ah bon, si tu as peur d’être ridicule, alors oublions l’atelier de poterie tout de suite.'], explain: b('Acknowledge first (« Je comprends tout à fait… »), then reframe around small beginner group + shared first-timer experience.', 'Valide sa crainte puis recadre sur le groupe de six débutants et votre propre niveau novice.') }],
          [1, 'Bon, d’accord pour l’ambiance, mais vingt-neuf euros pour deux heures et demie, ça reste quand même un petit budget ce mois-ci.', 'Okay, fine about the atmosphere, though twenty-nine euros for two and a half hours is still a bit of a budget this month.'],
          [0, { options: ['C’est vrai que c’est une sortie à prévoir, mais regarde ce qui est inclus : argile, tablier et cuisson de ton bol, donc zéro matériel à acheter ! Et si tu veux, je t’invite pour ton anniversaire en avance.', 'Vingt-neuf euros ce n’est rien du tout aujourd’hui, tout coûte plus cher que ça !', 'Tu n’as qu’à juste me regarder faire sans payer la séance alors.'], explain: b('Acknowledge the budget point (« C’est vrai… »), highlight all-inclusive value, and offer a generous friendly compromise.', 'Reconnaît le budget, démontre la valeur tout compris et propose un geste amical simple.') }],
          [1, 'Oh, si tout est inclus et qu’on y va sans pression pour rigoler ensemble, alors je veux bien tenter le coup samedi !', 'Oh, if everything is included and we go without pressure to laugh together, then I am up for giving it a try Saturday!'],
        ],
      ),
      hear(
        'D’accord pour l’atelier de samedi, mais je n’ai ni vieux vêtements adaptés ni tablier, et je ne sais pas quoi faire ensuite de mes affaires sales.',
        b('What new practical excuse is your friend raising now?', 'Quelle nouvelle excuse pratique votre ami avance-t-il maintenant ?'),
        [
          b('He worries about having no apron or getting his clothes dirty', 'Il s’inquiète de ne pas avoir de tablier et de salir ses vêtements'),
          b('He says Saturday afternoon at two o’clock is too late in the evening', 'Il trouve que quatorze heures samedi est bien trop tard le soir'),
          b('He refuses to bring a finished bowl home by bus', 'Il refuse de ramener un bol chez lui en bus'),
          b('He asks whether twelve people is too big a class', 'Il trouve qu’un groupe de douze personnes est trop grand'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('He mentions lacking an apron (« ni tablier ») and worrying about dirty clothes (« affaires sales ») - which the ad solves because aprons are provided!', 'Il craint de salir ses habits faute de tablier, alors que le tablier est justement fourni sur place.'),
        },
      ),
      dict(
        'Je comprends que tu hésites, mais le matériel et le tablier sont fournis sur place.',
        {
          voice: 'f',
          hint: b('Watch the verb ending « hésites » (with tu) and plural agreement « fournis ».', 'Attention à la terminaison « tu hésites » et au pluriel « fournis ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Je te rassure tout de suite : le tablier et l’argile sont fournis sur place, et l’argile part à l’eau très facilement !', 'Je te rassure tout de suite : le tablier et l’argile sont fournis sur place, et l’argile part à l’eau très facilement !'),
          b('Tu n’as qu’à acheter un tablier neuf demain matin avant le cours.', 'Tu n’as qu’à acheter un tablier neuf demain matin avant le cours.'),
          b('Franchement, tout le monde se salit un peu, ce n’est pas un drame.', 'Franchement, tout le monde se salit un peu, ce n’est pas un drame.'),
          b('Alors reste chez toi si tu as peur d’abîmer ton pull préféré.', 'Alors reste chez toi si tu as peur d’abîmer ton pull préféré.'),
        ],
        {
          fr: 'Comment lever immédiatement son inquiétude sur les vêtements et le tablier ?',
          explain: b('Uses the printed detail (« tablier fourni ») naturally as a reassuring practical answer, plus easy cleanup!', 'Mobilise un détail utile de l’affiche (« tablier fourni ») pour rassurer sans minimiser son souci.'),
        },
      ),
      sort(
        b('Sort each sentence into the 3 phases: 1. Acknowledge, 2. Reframe, 3. Resolve.', 'Classez chaque phrase selon l’étape : 1. Reconnaître, 2. Recadrer, 3. Résoudre.'),
        [b('1. Acknowledge (Reconnaître)', '1. Reconnaître'), b('2. Reframe (Recadrer)', '2. Recadrer'), b('3. Resolve (Résoudre)', '3. Résoudre')],
        [
          ['Je comprends tout à fait que tu sois un peu fatigué après ta semaine.', 0],
          ['Mais justement, travailler avec ses mains détend vraiment l’esprit.', 1],
          ['Au pire, on teste juste cette séance sans aucun abonnement derrière.', 2],
          ['C’est vrai que vingt-neuf euros représente une petite somme.', 0],
          ['Sauf qu’à ce prix-là, tout le matériel et la cuisson sont déjà compris.', 1],
          ['Si tu veux, je m’occupe de réserver nos deux places dès ce soir.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Je ___ que tu aies peur d’être maladroit, mais ___ c’est une séance pour débutants. Au ___ , on aura bien ri ensemble !',
        [['comprends'], ['justement'], ['pire']],
        {
          choices: [
            ['comprends', 'refuse', 'promets'],
            ['justement', 'malheureusement', 'jamais'],
            ['pire', 'mieux', 'début'],
          ],
          explain: b('Classic 3-step glue words: « Je comprends que… » (acknowledge), « mais justement… » (reframe), « Au pire… » (resolve).', 'Mots-outils du trio : « Je comprends que », « mais justement » et « Au pire ».'),
        },
      ),
      ord(
        P.order,
        'Je comprends que tu hésites , mais tout est fourni !',
        {
          tr: b('I understand that you hesitate, but everything is provided!', 'Je comprends que tu hésites, mais tout est fourni !'),
          extra: ['vous'],
          explain: b('Acknowledge (« Je comprends que tu hésites , ») + contrast/reassure (« mais tout est fourni ! »).', 'Enchaînement exact entre empathie (« Je comprends que tu hésites ») et réassurance (« mais tout est fourni ! »).'),
        },
      ),
      say(
        'Je comprends tout à fait que tu hésites si tu n’as jamais essayé, mais justement c’est une séance découverte en petit groupe pour débutants.',
        b('I completely understand that you hesitate if you have never tried, but precisely it is a taster session in a small group for beginners.', 'Je comprends tout à fait que tu hésites si tu n’as jamais essayé, mais justement c’est une séance découverte en petit groupe pour débutants.'),
        { tip: b('Deliver "Je comprends tout à fait" gently, then brighten your voice on "mais justement".', 'Adoptez un ton compréhensif au début, puis dynamique sur « mais justement ». ') },
      ),
    ],
    [
      b('Follow the 3-step loop for every objection: Acknowledge (« Je comprends… ») -> Reframe (« Mais justement… ») -> Resolve (« Au pire… »).', 'Appliquez le trio sur chaque frein : Reconnaître (« Je comprends ») -> Recadrer (« Mais justement ») -> Résoudre (« Si tu veux… »).'),
      b('Never dismiss a friend’s excuse (« Tu as tort ! »); validate it first so they stay open.', 'Ne niez jamais le ressenti de votre ami ; validez-le d’abord pour désamorcer sa résistance.'),
      b('Save specific ad details (free apron, small group, included firing) as ammunition to answer doubts rather than dumping them all at the start.', 'Gardez certains détails pratiques en réserve pour répondre aux objections plutôt que de tout lire dès le début.'),
    ],
    [
      ['reconnaître', b('to acknowledge / validate', 'montrer à l’autre que son objection est compréhensible')],
      ['recadrer', b('to reframe positively', 'présenter la situation sous un angle rassurant ou avantageux')],
      ['maladroit(e)', b('clumsy / awkward with hands', 'qui manque d’habileté manuelle')],
      ['tenter le coup', b('to give it a try / take a shot', 'accepter d’essayer une nouveauté sans garantie')],
      ['au pire', b('at worst (low-risk fallback)', 'présente le scénario minimum comme très positif')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-01-l4-keeping-dialogue-going-compromises', 'tef26-eob-01-l4-relancer-et-proposer-des-compromis'],
    b('Sustaining dialogue & offering low-risk compromises', 'Relancer l’échange et proposer des compromis faciles'),
    b('Practice sustained 10-minute friend dialogue with multiple objections, playful reassurance, and easy low-risk compromises.', 'Tenir une conversation complète face à plusieurs objections successives grâce aux compromis sans risque.'),
    [
      b('Bounce smoothly through two or three consecutive excuses without repeating the same argument', 'Enchaîner face à deux ou trois excuses successives sans répéter toujours le même argument'),
      b('Offer concrete low-risk compromises (sharing transport, leaving early, zero commitment) in natural tu', 'Proposer des compromis concrets (covoiturage, partir tôt, essai unique) en tutoiement naturel'),
      b('Deliver three distinct B1 spoken persuasion turns covering hook, benefit, and objection resolution', 'Réussir trois prises de parole B1 : accroche personnalisée, bénéfice et levée d’objection'),
    ],
    13,
    [
      tip(
        b('How to Keep Section B Going for Full 10 Minutes', 'Comment tenir facilement les 10 minutes en Section B'),
        b(
          'In TEF Section B, the examiner keeps testing you with **a second and third excuse** even after you answer the first one! Don’t rush or repeat yourself: use **specific details from the document** (*pas d’expérience demandée*, *dégustation sur place*, *fiches recettes*), offer **concrete friendly help** (*je passe te chercher*, *on rentre dès dix-huit heures trente*), and always end with a **warm question**.',
          'En section B, l’examinateur multiplie volontairement les **objections successives** pour tester vos dix minutes d’endurance ! Évitez de vous répéter : puisez de **nouveaux atouts dans l’annonce**, proposez une **aide concrète d’ami** (*je passe te prendre*, *on rentre tôt*) et terminez vos tours par une **question ouverte**.',
        ),
      ),
      flash(
        b('Friendly compromises & sustained-dialogue phrases', 'Compromis amicaux et relances naturelles'),
        [
          ['Je passe te chercher si tu veux.', b('I can swing by to pick you up if you want.', 'enlève le souci du trajet ou de la fatigue')],
          ['On teste une seule fois.', b('We try it just once.', 'supprime la peur d’un engagement à long terme')],
          ['On rentre juste après, promis !', b('We go straight home right after, I promise!', 'rassure sur l’heure de retour le soir')],
          ['Zéro préparation à la maison !', b('Zero prep at home!', 'montre que tout est prêt et simple sur place')],
          ['Ça te fera une vraie coupure.', b('It will give you a real break.', 'recadre l’effort comme un moment de bien-être')],
          ['Qu’est-ce qui te ferait plaisir alors ?', b('What would make you feel comfortable then?', 'associe votre ami à la décision')],
        ],
      ),
      doc(
        DOC_CLUB_CUISINE_MONDE,
        b('On Table Partagée Québec, which compromise best answers "I hate Sunday evening chores and I cannot cook"?', 'Pour Table Partagée Québec, quel compromis répond le mieux à « je déteste cuisiner et sortir le dimanche soir » ?'),
        [
          b('It finishes early at 6:30 p.m., you already eat dinner on site with local ingredients provided, and zero cooking skill is required', 'Ça finit tôt à dix-huit heures trente, le souper est déjà prêt sur place avec ingrédients fournis et sans niveau requis'),
          b('You should take an advanced culinary course first so you do not embarrass yourself on Sunday', 'Tu devrais d’abord suivre un cours avancé pour éviter de te tromper dimanche'),
          b('Sunday from 4:00 to 6:30 p.m. in Quebec City is mandatory every single week of the year', 'L’atelier du dimanche à Québec est obligatoire toutes les semaines de l’année'),
          b('Bring your own pans and groceries and we will start cleaning up at midnight', 'Apporte tes casseroles et tes courses et nous rangerons vers minuit'),
        ],
        {
          timer: 35,
          explain: b('Reframes the Sunday evening slot as a huge bonus: dinner is already cooked and eaten by 6:30 p.m. with zero groceries or dishwashing stress!', 'Transforme la sortie du dimanche en avantage : le dîner est déjà fait et dégusté dès dix-huit heures trente sans corvée de courses.'),
        },
      ),
      dlg(
        b('Sustained friend dialogue: overcoming stacked Sunday excuses', 'Dialogue suivi : répondre aux excuses en cascade d’Amélie'),
        b('Amélie keeps finding new reasons to stay home Sunday. Keep responding warmly in tu with fresh benefits and compromises.', 'Amélie enchaîne plusieurs excuses pour rester chez elle dimanche. Répondez avec chaleur, arguments variés et compromis.'),
        [['Vous', 'm'], ['Amélie', 'f']],
        [
          [0, 'Salut Amélie ! Toi qui dis souvent que tu veux varier tes recettes de semaine, j’ai vu un atelier cuisine du monde super convivial dimanche après-midi à Québec. Ça te dit de venir avec moi ?', 'Hey Amélie! Since you often say you want to vary your weekday recipes, I saw a super friendly world-cooking workshop Sunday afternoon in Quebec City. Feel like coming with me?'],
          [1, 'Franchement, je suis nulle en cuisine… Je brûle même les pâtes, alors je vais être gênée devant les autres participants !', 'Honestly, I am terrible at cooking… I even burn pasta, so I will feel embarrassed in front of the other participants!'],
          [0, { options: ['Je te comprends tellement, moi non plus je ne suis pas un grand chef ! Mais justement, ils précisent qu’aucune expérience n’est demandée et qu’on fait seulement deux plats très faciles ensemble.', 'C’est bizarre de brûler des pâtes à ton âge, raison de plus pour venir apprendre sérieusement !', 'Si tu as vraiment honte devant les autres, reste devant une vidéo sur internet chez toi.'], explain: b('Acknowledge with self-deprecating humor, then cite « aucune expérience demandée » + « deux plats faciles ».', 'Dédramatise avec humour et rassure grâce à la simplicité annoncée des deux recettes.') }],
          [1, 'Mouais… Sauf que le dimanche en fin d’après-midi j’aime être tranquille chez moi et ne pas rentrer tard avant le boulot du lundi.', 'Yeah maybe… Except on late Sunday afternoons I like to chill at home and not get back late before Monday work.'],
          [0, { options: ['C’est vrai que le dimanche soir passe vite ! Sauf que ça commence à seize heures et finit à dix-huit heures trente avec le repas déjà dégusté sur place : tu rentres chez toi sans même devoir préparer ton souper !', 'Arrête de faire ta paresseuse le dimanche, ça va te faire du bien de sortir jusqu’à vingt-trois heures.', 'D’accord, alors on y va seulement à dix-huit heures trente juste pour goûter les plats.'], explain: b('Reframe the 4:00-6:30 p.m. timing as a Sunday-evening time-saver: dinner is already sorted before Monday!', 'Recadre l’horaire de fin d’après-midi en gain de temps : plus besoin de cuisiner le soir avant le lundi.') }],
          [1, 'Vu comme ça, ne pas avoir à cuisiner ni faire la vaisselle dimanche soir, c’est vrai que c’est malin ! Bon, allez, on tente dimanche prochain ?', 'Seen that way, not having to cook or wash dishes Sunday night really is smart! Okay then, shall we try next Sunday?'],
        ],
      ),
      hear(
        'Le seul souci, c’est que ma voiture est au garage cette semaine et je n’ai pas envie de prendre deux bus différents sous la pluie dimanche.',
        b('How should you immediately solve Amélie’s transport obstacle?', 'Comment devez-vous résoudre aussitôt ce dernier frein de transport ?'),
        [
          b('Offer to pick her up directly at her place and drive her straight home right at 6:30 p.m.', 'Proposer de passer la chercher en voiture et de la ramener juste après dix-huit heures trente'),
          b('Tell her to walk forty minutes in the rain for exercise', 'Lui conseiller de marcher quarante minutes sous la pluie pour faire du sport'),
          b('Explain that the ingredients are locally grown in Quebec', 'Lui rappeler que les ingrédients locaux sont fournis dans l’atelier'),
          b('Suggest she cancel her garage repair until next month', 'Lui suggérer d’annuler son rendez-vous au garage pour un mois'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('In Section B role-plays, offering practical friend logistics (« Je passe te chercher ») resolves transit excuses instantly.', 'En jeu de rôle amical, proposer de passer chercher son ami lève immédiatement le blocage transport.'),
        },
      ),
      mc(
        P.best,
        [
          b('Et en plus, on repart avec les fiches recettes ! Comme ça lundi soir tu épateras tout le monde sans effort.', 'Et en plus, on repart avec les fiches recettes ! Comme ça lundi soir tu épateras tout le monde sans effort.'),
          b('D’après l’annonce, tous les ingrédients locaux sont fournis et la dégustation a lieu sur place.', 'D’après l’annonce, tous les ingrédients locaux sont fournis et la dégustation a lieu sur place.'),
          b('Tu verras bien quand on arrivera là-bas si tu aimes ou pas.', 'Tu verras bien quand on arrivera là-bas si tu aimes ou pas.'),
          b('C’est vraiment dommage que tu refuses toujours mes bonnes idées.', 'C’est vraiment dommage que tu refuses toujours mes bonnes idées.'),
        ],
        {
          fr: 'Quelle relance positive ajoute un bénéfice à long terme pour convaincre complètement votre amie ?',
          explain: b('Turns « fiches recettes » into lasting weekday payoff (« lundi soir tu épateras tout le monde ») with upbeat friend warmth.', 'Transforme les fiches recettes en bénéfice durable pour ses repas de la semaine.'),
        },
      ),
      gap(
        P.completeText,
        'C’est ___ que tu préfères rester calme le dimanche soir, mais ___ on dine déjà sur place à dix-huit heures trente ! Si tu veux, je ___ te chercher en voiture.',
        [['vrai'], ['justement'], ['passe']],
        {
          choices: [
            ['vrai', 'faux', 'interdit'],
            ['justement', 'jamais', 'rarement'],
            ['passe', 'laisse', 'cherche'],
          ],
          explain: b('« C’est vrai que… » (acknowledge), « mais justement… » (reframe), « je passe te chercher » (solve).', 'Enchaînement exact : « C’est vrai que… », « mais justement… » et « je passe te chercher ». '),
        },
      ),
      ord(
        P.order,
        'Si tu veux , je passe te chercher devant chez toi !',
        {
          tr: b('If you want, I will come pick you up in front of your place!', 'Si tu veux, je passe te chercher devant chez toi !'),
          extra: ['vous'],
          explain: b('Low-pressure compromise opener « Si tu veux , » + practical help « je passe te chercher devant chez toi ! ».', 'Proposition de compromis amical : « Si tu veux , je passe te chercher devant chez toi ! ».'),
        },
      ),
      say(
        'Salut Amélie, toi qui cherchais des idées simples pour tes dîners de semaine, j’ai trouvé un atelier cuisine du monde super sympa ce dimanche. Ça te dirait d’essayer avec moi ?',
        b('Hey Amélie, since you were looking for simple ideas for your weekday dinners, I found a super fun world-cooking workshop this Sunday. Would you feel like trying it with me?', 'Salut Amélie, toi qui cherchais des idées simples pour tes dîners de semaine, j’ai trouvé un atelier cuisine du monde super sympa ce dimanche. Ça te dirait d’essayer avec moi ?'),
        { tip: b('Sound warm and natural, linking the workshop directly to her weekday dinner routine.', 'Gardez un ton naturel et complice en reliant l’atelier à ses repas de la semaine.') },
      ),
      say(
        'L’avantage, c’est qu’aucune expérience n’est demandée et que le repas est prêt dès dix-huit heures trente, donc tu rentres tranquille sans avoir à cuisiner.',
        b('The advantage is that no experience is needed and the meal is ready by six thirty, so you get home relaxed without having to cook.', 'L’avantage, c’est qu’aucune expérience n’est demandée et que le repas est prêt dès dix-huit heures trente, donc tu rentres tranquille sans avoir à cuisiner.'),
        { tip: b('Keep numbers clear ("dix-huit heures trente") and emphasize the relief at the end.', 'Détachez bien « dix-huit heures trente » et souriez sur « sans avoir à cuisiner ». ') },
      ),
      say(
        'C’est vrai que la pluie n’aide pas, mais justement je passe te chercher directement chez toi en voiture et on teste juste cette séance sans engagement.',
        b('It is true that the rain does not help, but precisely I can swing by your place by car and we just try this one session with no commitment.', 'C’est vrai que la pluie n’aide pas, mais justement je passe te chercher directement chez toi en voiture et on teste juste cette séance sans engagement.'),
        { tip: b('Hit all three beats clearly: acknowledge rain -> reframe/offer ride -> low-risk single session.', 'Marquez nettement les trois temps : reconnaître la pluie, proposer la voiture, rassurer sur l’essai unique.') },
      ),
    ],
    [
      b('Hold one or two details back during your opening pitch so you have fresh arguments for later objections.', 'Gardez un ou deux atouts en réserve pour répondre aux deuxième et troisième objections.'),
      b('Offer friendly logistical favors (rides, booking tickets, leaving early) to remove friction.', 'Proposez des coups de main concrets (covoiturage, réserver, rentrer tôt) pour lever les freins.'),
      b('Reframe time spent as saved effort (e.g., dinner cooked on site, zero prep at home).', 'Transformez l’effort perçu en gain réel (repas déjà fait sur place, zéro préparation).'),
    ],
    [
      ['passer chercher quelqu’un', b('to swing by and pick someone up', 'venir prendre un ami en voiture devant chez lui')],
      ['zéro engagement', b('zero long-term commitment', 'essai libre sans obligation de revenir ensuite')],
      ['déguster sur place', b('to taste / eat right there', 'manger le plat préparé directement à l’atelier')],
      ['faire une vraie coupure', b('to take a real break', 'décrocher complètement de sa routine quotidienne')],
      ['épater ses amis', b('to impress one’s friends', 'surprendre agréablement avec une nouvelle réussite')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-01-l5-devoir-note-tef', 'tef26-eob-01-l5-devoir-note-tef'],
    b('Graded TEF Assignment: EO Section B Friend Persuasion', 'Devoir noté type TEF : convaincre un ami en Section B'),
    b('Complete your graded B1 TEF Section B assignment persuading a skeptical friend to join a neighborhood Repair Café.', 'Réussir le devoir noté type TEF Section B (B1) pour convaincre un ami sceptique d’aller à un atelier Répare & Partage.'),
    [
      b('Build a 60-second personalized hook without reading a Repair Café notice verbatim', 'Présenter un atelier Répare & Partage en soixante secondes sans lire le texte mot à mot'),
      b('Counter B1 objections on skill, cost, tools, and Saturday afternoon schedules', 'Répondre aux excuses de maladresse, budget, outils et emploi du temps du samedi'),
      b('Complete a multi-turn friend role-play and deliver a confident B1 objection response aloud', 'Réussir un jeu de rôle complet au tutoiement et prononcer une réplique de persuasion fluide'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B Friend Pitch (B1)', 'Devoir noté type TEF : EO Section B Persuasion B1'),
        b(
          '**2026 Exam Protocol**: Read the Repair Café notice carefully, pass the **8 graded B1 tasks** testing personalized hooks, benefit framing, listening comprehension, sentence building, and dictation (zero penalty on MCQs), then complete the **capstone friend role-play** using friendly **tu** and **Acknowledge-Reframe-Resolve**.',
          '**Protocole TEF 2026** : lisez l’affiche Répare & Partage, réussissez les **huit épreuves notées B1** (accroche sans lecture, avantages personnels, écoute, grammaire et dictée, zéro point négatif en QCM), puis menez le **jeu de rôle final** au tutoiement avec la méthode **Reconnaître-Recadrer-Résoudre**.',
        ),
      ),
      doc(
        DOC_EXAM_REPAIR_CAFE,
        b('Read DOC_EXAM_REPAIR_CAFE. Which 60-second hook avoids reading the notice word-for-word while targeting your friend Leo?', 'Lisez l’affiche Répare & Partage. Quelle accroche évite de lire le texte tout en ciblant votre ami Léo ?'),
        [
          b('Salut Léo ! Toi qui râlais justement cette semaine parce que ton vélo grince et que ton grille-pain est en panne, j’ai trouvé un atelier super convivial samedi après-midi où des bénévoles nous apprennent à tout réparer gratuitement ! Ça te dit ?', 'Salut Léo ! Toi qui râlais justement cette semaine parce que ton vélo grince et que ton grille-pain est en panne, j’ai trouvé un atelier super convivial samedi après-midi où des bénévoles nous apprennent à tout réparer gratuitement ! Ça te dit ?'),
          b('Bonjour Léo, je vous présente l’atelier Répare et Partage Bordeaux où l’on apprend à réparer un vélo ou un vêtement avec des outils prêtés et un goûter maison.', 'Bonjour Léo, je vous présente l’atelier Répare et Partage Bordeaux où l’on apprend à réparer un vélo ou un vêtement avec des outils prêtés et un goûter maison.'),
          b('Léo, tu es obligé de venir à la Maison de Quartier samedi de quatorze heures à dix-sept heures pour réparer ton grille-pain.', 'Léo, tu es obligé de venir à la Maison de Quartier samedi de quatorze heures à dix-sept heures pour réparer ton grille-pain.'),
          b('Salut Léo, je vais lire l’affiche avec toi ligne par ligne pour voir si les bénévoles sont vraiment patients.', 'Salut Léo, je vais lire l’affiche avec toi ligne par ligne pour voir si les bénévoles sont vraiment patients.'),
        ],
        {
          timer: 40,
          explain: b('Hooks Leo via his broken toaster and squeaky bike, highlights free volunteer help in warm tu, and asks an inviting question!', 'Relie directement l’offre au vélo et au grille-pain de Léo, emploie un tutoiement naturel et pose une vraie question.'),
        },
      ),
      hear(
        'Oui mais bon, je n’y connais rien en bricolage et je n’ai même pas un tournevis chez moi… En plus je n’ai pas vingt euros à mettre là-dedans cette semaine.',
        b('What two obstacles does Leo raise here, and which flyer facts solve both?', 'Quels deux freins Léo soulève-t-il, et quels atouts du document les règlent ?'),
        [
          b('He lacks tools/skill and money; patient volunteers teach beginners, tools are lent free, and snacks are pay-what-you-want', 'Il manque d’outils, d’expérience et d’argent ; des bénévoles patients guident, les outils sont gratuits et le goûter est à prix libre'),
          b('He lacks a bicycle and clothes; the workshop sells brand-new appliances at twenty euros', 'Il manque de vélo et d’habits ; l’atelier vend des appareils neufs à vingt euros'),
          b('He hates homemade snacks and wants a private Saturday morning appointment', 'Il déteste les goûters maison et exige un rendez-vous individuel samedi matin'),
          b('He prefers throwing broken items away because repairs are banned in Bordeaux', 'Il préfère jeter ses objets car la réparation est interdite à Bordeaux'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('« Bénévoles patients » solves skill, « outils prêtés gratuitement » solves missing screwdriver, and « prix libre » solves the 20-euro budget worry!', 'Trois faits précis répondent point par point : bénévoles patients, outils gratuits et goûter à prix libre.'),
        },
      ),
      hear(
        'Ah oui, prix libre c’est cool ! Par contre, trois heures de quatorze heures à dix-sept heures le samedi, ça va me bloquer toute mon après-midi pour faire mes courses.',
        b('Which friendly B1 compromise best handles Leo’s Saturday afternoon schedule worry?', 'Quel compromis amical répond le mieux à cette crainte sur l’après-midi du samedi ?'),
        [
          b('Je comprends totalement ! Mais on n’est pas obligés de rester trois heures : on passe juste une petite heure pour ton vélo et après tu es libre pour tes courses.', 'Je comprends totalement ! Mais on n’est pas obligés de rester trois heures : on passe juste une petite heure pour ton vélo et après tu es libre pour tes courses.'),
          b('Tant pis pour tes courses alimentaires cette semaine, le grille-pain est bien plus urgent !', 'Tant pis pour tes courses alimentaires cette semaine, le grille-pain est bien plus urgent !'),
          b('D’après l’annonce, il faut rester exactement de quatorze heures à dix-sept heures sinon on ne peut pas entrer.', 'D’après l’annonce, il faut rester exactement de quatorze heures à dix-sept heures sinon on ne peut pas entrer.'),
          b('Alors vas-y dimanche matin tout seul pendant que je dors.', 'Alors vas-y dimanche matin tout seul pendant que je dors.'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Validates errands (« Je comprends totalement ! ») and reframes the 14h-17h window as flexible drop-in hours rather than a mandatory 3-hour lock-in.', 'Reconnaît ses courses puis montre que la plage horaire reste libre : une petite heure suffit.'),
        },
      ),
      mc(
        P.best,
        [
          b('En plus, au lieu de racheter un grille-pain neuf, tu économises au moins quarante euros tout en apprenant un truc super utile !', 'En plus, au lieu de racheter un grille-pain neuf, tu économises au moins quarante euros tout en apprenant un truc super utile !'),
          b('Vous devez absolument réparer votre appareil selon le règlement de la Maison de Quartier.', 'Vous devez absolument réparer votre appareil selon le règlement de la Maison de Quartier.'),
          b('L’annonce dit que c’est à Bordeaux tous les samedis avec un goûter maison.', 'L’annonce dit que c’est à Bordeaux tous les samedis avec un goûter maison.'),
          b('De toute façon personne ne sait réparer les vélos aujourd’hui.', 'De toute façon personne ne sait réparer les vélos aujourd’hui.'),
        ],
        {
          timer: 30,
          fr: 'Quelle phrase met en valeur un bénéfice concret pour motiver votre ami ?',
          explain: b('Translates repair into concrete savings (« au moins quarante euros ») plus useful personal skill in friendly tu.', 'Traduit l’atelier en économie concrète immédiate et en compétence utile dans un ton amical.'),
        },
      ),
      gap(
        P.completeText,
        'Je ___ que tu craignes de ne rien y connaître, mais ___ les bénévoles sont super patients et tous les outils sont ___ gratuitement.',
        [['comprends'], ['justement'], ['prêtés']],
        {
          choices: [
            ['comprends', 'refuse', 'jette'],
            ['justement', 'jamais', 'pourtant'],
            ['prêtés', 'vendus', 'cassés'],
          ],
          explain: b('Acknowledge (« Je comprends que tu craignes ») + reframe (« mais justement ») + resolve (« outils prêtés gratuitement »).', 'Structure exacte de persuasion : reconnaître la crainte, recadrer avec « justement » et rassurer sur les outils.'),
        },
      ),
      ord(
        P.order,
        'Au pire , on passe une heure et on prend un goûter !',
        {
          tr: b('At worst, we spend one hour and grab a snack!', 'Au pire, on passe une heure et on prend un goûter !'),
          extra: ['vous'],
          explain: b('Low-risk compromise frame « Au pire , » + casual shared plan « on passe une heure et on prend un goûter ! ».', 'Compromis amical rassurant en cas de doute sur la durée.'),
        },
      ),
      conj(
        'apprendre',
        b('Present & conditional (learning together without pressure)', 'Présent et conditionnel (apprendre ensemble sans stress)'),
        [
          ['j’', 'apprends'],
          ['tu', 'apprends'],
          ['on', 'apprendrait'],
          ['nous', 'apprenons'],
          ['ils', 'apprennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like prendre, singular forms keep d (« tu apprends »), plural drops d and doubles n in 3rd plural (« apprennent »).', 'Comme prendre : conserve le d au singulier (« tu apprends ») et double le n à « ils apprennent ».'),
        },
      ),
      dict(
        'Si tu veux, je passe te chercher samedi après-midi avec ton vélo.',
        {
          voice: 'f',
          hint: b('Watch the hyphen in « après-midi » and « je passe te chercher ».', 'Attention au trait d’union dans « après-midi » et aux pronoms « je passe te chercher ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Friend Persuasion: Neighborhood Repair Café', 'Épreuve notée TEF EO-B : convaincre Léo sur Répare & Partage'),
        b('Persuade your friend Leo to try the Saturday Repair Café in natural tu, handling skill doubts, budget worries, and Saturday errands.', 'Menez la discussion amicale complète avec Léo : accroche sans lecture, doute sur ses compétences, budget et courses du samedi.'),
        [['Vous', 'f'], ['Léo', 'm']],
        [
          [0, { options: ['Salut Léo ! Toi qui cherchais comment réparer ton vieux vélo sans te ruiner, j’ai repéré un atelier génial samedi après-midi près de chez nous où des bénévoles t’aident gratuitement. Ça te dit de venir ?', 'Bonjour Léo, vous devriez lire cette affiche de la Maison de Quartier Bordeaux de quatorze heures à dix-sept heures.', 'Léo, prends tes outils tout de suite, samedi on va réparer des grille-pains pendant trois heures !'], explain: b('Open warmly in tu with Leo’s bike problem, natural summary, and open invitation.', 'Accroche personnalisée au tutoiement sans réciter l’affiche ni imposer le plan.') }],
          [1, 'Oh là là, tu me connais, je suis incapable de tenir un tournevis sans tout casser, et je n’ai aucun outil à la maison…', 'Oh boy, you know me, I cannot hold a screwdriver without breaking everything, and I do not own a single tool at home…'],
          [0, { options: ['Je comprends complètement, moi non plus je ne suis pas bricoleuse ! Mais justement, les bénévoles te guident étape par étape avec patience et tous les outils sont prêtés gratuitement sur place.', 'Ce n’est pas grave d’être nul en bricolage, tu n’as qu’à juste payer pour regarder.', 'D’accord, alors jette ton vélo à la poubelle si tu ne veux faire aucun effort !'], explain: b('Acknowledge first with empathy, then reframe using patient volunteers and free loaner tools from the flyer.', 'Valide sa gêne avec empathie puis mobilise bénévoles patients et prêt gratuit d’outils.') }],
          [1, 'C’est rassurant pour les outils ! Mais tu sais, c’est la fin du mois, j’ai zéro budget pour des ateliers payants et j’ai aussi mes courses à faire samedi après-midi.', 'That is reassuring about the tools! Still, you know it is the end of the month, I have zero budget for paid workshops and I also have groceries to do Saturday afternoon.'],
          [0, { options: ['C’est normal de faire attention à ton budget ! Justement, l’entrée est gratuite et même le goûter est à prix libre. Et pour tes courses, on reste juste une heure à quatorze heures avant que les magasins ne soient pleins !', 'Vingt euros ce n’est rien du tout, emprunte de l’argent et oublie tes courses pour cette fois.', 'Si tu préfères faire tes courses, laisse tomber le vélo, on ira boire un café dimanche alors.'], explain: b('Acknowledge budget care, highlight free entry + pay-what-you-want snacks, and offer a crisp 1-hour compromise before errands.', 'Reconnaît le souci budgétaire, précise gratuité et prix libre, et propose le compromis d’une heure avant les courses.') }],
          [1, 'Si ça dure une heure, que ça ne coûte rien et qu’on partage un gâteau maison en plus, tu m’as convaincu ! On se retrouve à quatorze heures devant la Maison de Quartier ?', 'If it takes one hour, costs nothing, and we even share homemade cake, you convinced me! Shall we meet at two o’clock outside the community center?'],
        ],
      ),
      say(
        'Je comprends que tu veuilles garder du temps pour tes courses samedi, mais justement on peut passer juste une petite heure à quatorze heures puis tu rentres tranquille avec un vélo réparé.',
        b('I understand that you want to keep time for your errands Saturday, but precisely we can drop by for just one short hour at two p.m. and then you go home smoothly with a fixed bike.', 'Je comprends que tu veuilles garder du temps pour tes courses samedi, mais justement on peut passer juste une petite heure à quatorze heures puis tu rentres tranquille avec un vélo réparé.'),
        { tip: b('Deliver all three steps smoothly: acknowledge errands -> reframe 1-hour drop-in -> emphasize the happy outcome!', 'Gardez un ton chaleureux du début à la fin en souriant sur « un vélo réparé ». ') },
      ),
    ],
    [
      b('Open every Section B task in tu with a 45-60s tailored hook rather than reading the printed document.', 'Démarrez chaque épreuve B1 en soixante secondes avec un lien personnel au tutoiement sans lire l’affiche.'),
      b('Save key flyer details (free tools, pay-what-you-want snacks, beginner patience) to answer specific excuses.', 'Gardez les atouts pratiques de l’affiche pour répondre précisément aux objections de votre ami.'),
      b('Stay flexible with short-stay or shared-ride compromises without ever abandoning the offered activity.', 'Restez souple grâce aux compromis pratiques sans jamais renoncer à l’activité du document.'),
    ],
    [
      ['des bénévoles patients', b('patient volunteers', 'personnes qui aident gratuitement et sans jugement')],
      ['à prix libre', b('pay-what-you-want', 'chacun donne la somme qu’il souhaite selon ses moyens')],
      ['le bricolage', b('DIY / hands-on repairs', 'petits travaux manuels de réparation')],
      ['s’en tirer sans dépenser', b('to manage without spending money', 'résoudre un problème gratuitement')],
      ['tu m’as convaincu(e)', b('you convinced me!', 'formule finale marquant l’accord de votre ami')],
    ],
  ),
];

export default lessons;

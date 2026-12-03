import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Elevate your TEF Expression Orale Section B from textbook correctness to effortless C1 human persuasion. Master light self-deprecating humor, affectionate teasing, natural spoken connectors (entre nous, avoue quand même, sans blague), and living French idioms or proverbs (se jeter à l’eau, faire d’une pierre deux coups, qui ne tente rien n’a rien) while keeping complete socio-cultural tact with your friend.',
    'Passez d’un français correct mais scolaire à une persuasion C1 chaleureuse, vivante et humaine en section B du TEF. Maîtrisez l’humour léger et l’autodérision, la taquinerie bienveillante, les connecteurs oraux authentiques (entre nous, avoue quand même, sans blague) ainsi que les proverbes et expressions idiomatiques (se jeter à l’eau, faire d’une pierre deux coups, qui ne tente rien n’a rien) dosés avec justesse.',
  ),
  outcomes: [
    b('Replace stiff textbook transitions with warm, expressive C1 spoken French connectors', 'Remplacer les transitions scolaires par des connecteurs oraux C1 vivants et naturels'),
    b('Defuse awkwardness or shyness using self-deprecation and gentle friendly teasing', 'Dédramatiser la timidité grâce à l’autodérision et à une taquinerie affectueuse sans blesser'),
    b('Integrate French idioms and proverbs seamlessly where they fit the conversation', 'Insérer proverbes et expressions idiomatiques avec justesse sans jamais paraître forcé'),
    b('Win over skeptical friends in multi-turn C1 role-plays using empathy, humor, and shared fun', 'Rallier des amis sceptiques grâce à l’écoute, l’humour et le plaisir partagé'),
  ],
};

const DOC_AD_IMPRO_THEATRE: Doc = {
  look: 'ad',
  title: b('Annonce : Atelier Impro & Prise de Parole - Lyon / Montréal', 'Annonce : Atelier Impro & Prise de Parole - Lyon / Montréal'),
  text: 'ATELIER IMPRO & PRISE DE PAROLE SANS PRESSION\nLundi soir (19 h - 21 h) - Niveau grand débutant bienvenu.\n• Zéro texte à apprendre par cœur : on joue des situations du quotidien en riant\n• Idéal pour gagner en aisance à l’oral sans jamais monter sur une grande scène\n• Première soirée « viens observer et rire » gratuite, pot d’accueil offert.',
};

const DOC_PAGE_BENEVOLAT_FESTIVAL: Doc = {
  look: 'page',
  title: b('Appel à bénévoles : Festival Ciné-Quartier', 'Appel à bénévoles : Festival Ciné-Quartier'),
  text: 'REJOIGNEZ L’ÉQUIPE DU FESTIVAL CINÉ-QUARTIER (AUTOMNE)\nUne mission courte d’accueil ou de billetterie (4 heures sur un seul soir).\n• En échange : 3 places de cinéma offertes pour les projections de votre choix + repas d’équipe chaud\n• Inscription en binôme garantie : travaillez au même poste que votre ami\n• Ambiance décontractée, tee-shirt collector et rencontre avec les réalisateurs invités.',
};

const DOC_ARTICLE_HUMOUR_CONVICTION: Doc = {
  look: 'article',
  title: b('Note com’ : Pourquoi une pointe d’humour désarme mieux', 'Note com’ : Pourquoi une pointe d’humour désarme mieux'),
  source: b('Revue Parole & Lien', 'Revue Parole & Lien'),
  text: 'DÉDRAMATISER POUR MIEUX CONVAINCRE ENTRE PROCHES\nLorsqu’une personne craint de paraître ridicule ou maladroite, une argumentation purement logique renforce parfois sa crispation. À l’inverse, partager une petite anecdote autodérisoire ou sourire ensemble d’un cliché lève la tension et rend l’essai beaucoup moins solennel.',
};

const DOC_AD_POTAGER_PARTAGE: Doc = {
  look: 'ad',
  title: b('Annonce : Jardin partagé Les Pousses Urbaines', 'Annonce : Jardin partagé Les Pousses Urbaines'),
  text: 'JARDIN PARTAGÉ LES POUSSES URBAINES (CENTRE-VILLE)\nParcelles collectives cultivées ensemble : nul besoin d’avoir la main verte.\n• Outils, gants et graines fournis : conseils bienveillants des jardiniers expérimentés\n• Apéro-récolte convivial tous les vendredis à 18 h 30 avec les légumes du jardin\n• Participation symbolique de 15 € par saison, aucune présence hebdomadaire obligatoire.',
};

const DOC_EXAM_ATELIER_BD_CARNET: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Club Carnet de Voyage & Croquis Urbain', 'Annonce type TEF : Club Carnet de Voyage & Croquis Urbain'),
  text: 'CLUB CARNET DE VOYAGE & CROQUIS URBAIN (PARIS / QUÉBEC)\nSorties dessin au café ou dans les parcs le dimanche de 14 h 30 à 17 h.\n• Nul besoin de savoir dessiner : initiation ludique au trait libre, zéro jugement ni note\n• Carnet et stylos prêtés pour votre première sortie ; thé et viennoiseries maison inclus\n• Tarif découverte : 12 € la séance ponctuelle sans aucun abonnement.',
};

const C = 'tef26-eob-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-07-l1-warmth-over-stiffness', 'tef26-eob-07-l1-chaleur-et-registre-c1'],
    b('Warmth over textbook stiffness: C1 register & empathy', 'Chaleur humaine contre ton scolaire : le juste registre C1'),
    b('Leave robotic textbook phrasing behind and bring natural spoken warmth, self-deprecation, and rhythm to Section B.', 'Quitter le français rigide de manuel pour adopter la chaleur, l’autodérision et le rythme vivant attendus au niveau C1.'),
    [
      b('Distinguish stiff essay French from authentic C1 spoken friendliness in Section B', 'Distinguer un français de dissertation figé d’un oral C1 vivant et complice'),
      b('Use self-deprecation to lower a shy friend’s fear of looking foolish at a new activity', 'Employer l’autodérision pour rassurer un ami qui craint d’être ridicule'),
      b('Master natural C1 spoken openers such as entre nous, écoute, and sans blague', 'Manier naturellement entre nous, écoute et sans blague à l’oral'),
    ],
    12,
    [
      exam(
        b('Why Register & Warmth Separate C1 from B2', 'Pourquoi le naturel et la chaleur séparent le C1 du B2'),
        b(
          'At **B2**, candidates are clear and polite, yet often sound like they are delivering a written essay (*"Premièrement, cet atelier présente trois avantages notables"*). To hit **C1**, the jury listens for **living conversational ease**: **light warmth**, **empathy**, **subtle humor**, and **idiomatic spoken transitions** appropriate for talking with a close friend, without ever slipping into crude slang.',
          'Au palier **B2**, les candidats sont clairs mais parlent souvent comme une rédaction (*"Premièrement, cet atelier comporte trois atouts majeurs"*). Pour décrocher le **C1**, le jury attend une **aisance conversationnelle authentique** : **chaleur amicale**, **empathie**, **humour fin** et **tournures orales idiomatiques**, sans jamais tomber dans la vulgarité.',
        ),
      ),
      card(
        b('Upgrading stiff B2 lines to living C1 speech', 'Passer du français figé au français oral C1 vivant'),
        b(
          'Notice how a touch of self-deprecation and natural rhythm transforms an improv-class pitch:',
          'Voyez comment une pointe d’autodérision et un rythme spontané rendent une proposition irrésistible :',
        ),
        {
          ex: [
            ['Écoute, entre nous, moi aussi je suis le roi de la bafouille devant un public !', b('Listen, between us, I am also the king of stumbling over my words in front of an audience!', 'Utilise l’autodérision amicale pour désamorcer la timidité.')],
            ['Avoue quand même que ce serait drôle d’aller rire un lundi soir au lieu de traîner devant nos écrans.', b('Admit it anyway, it would be fun to go laugh on a Monday night instead of lounging in front of screens.', '« Avoue quand même… » crée une complicité immédiate.')],
            ['Au pire, on s’assoit au fond avec un verre au pot d’accueil et on regarde sans rien faire.', b('At worst, we sit in the back with a drink at the welcome mixer and watch without doing anything.', 'Dédramatise complètement l’essai grâce à la formule « viens observer et rire ».')],
          ],
        },
      ),
      flash(
        b('C1 conversational warmth & humor phrases', 'Tournures C1 de chaleur et d’humour léger'),
        [
          ['entre nous', b('between you and me', 'crée une connivence immédiate et naturelle')],
          ['avoue quand même que…', b('admit it though, …', 'taquinerie douce qui invite l’ami à sourire et concéder')],
          ['se jeter à l’eau', b('to take the plunge', 'oser enfin essayer quelque chose de nouveau')],
          ['sans se prendre au sérieux', b('without taking oneself too seriously', 'atmosphère détendue où l’erreur fait rire')],
          ['ce n’est pas la mer à boire', b('it is not the end of the world / not that hard', 'relativise avec légèreté une petite appréhension')],
          ['briser la glace', b('to break the ice', 'détendre l’atmosphère dès les premières minutes')],
        ],
      ),
      doc(
        DOC_AD_IMPRO_THEATRE,
        b('Your friend Nora is terrified of theater because she hates memorizing scripts and dreads performing on stage. Which pitch blends warmth, humor, and ad accuracy?', 'Votre amie Nora redoute le théâtre parce qu’elle déteste apprendre des textes par cœur et panique sur scène. Quelle accroche mêle humour, empathie et fidélité au texte ?'),
        [
          b('Écoute Nora, entre nous j’ai la mémoire d’un poisson rouge pour les textes aussi ! Là-bas il n’y a rien à apprendre par cœur et zéro grande scène : la première soirée on vient juste observer et rire autour d’un verre.', 'Écoute Nora, entre nous j’ai la mémoire d’un poisson rouge pour les textes aussi ! Là-bas il n’y a rien à apprendre par cœur et zéro grande scène : la première soirée on vient juste observer et rire autour d’un verre.'),
          b('Premièrement, l’atelier d’improvisation permet de développer vos compétences oratoires de dix-neuf heures à vingt et une heures.', 'Premièrement, l’atelier d’improvisation permet de développer vos compétences oratoires de dix-neuf heures à vingt et une heures.'),
          b('Tu devrais arrêter d’être aussi timide et monter sur scène dès lundi devant tout le monde.', 'Tu devrais arrêter d’être aussi timide et monter sur scène dès lundi devant tout le monde.'),
          b('L’affiche dit niveau grand débutant bienvenu et pot d’accueil offert chaque lundi soir.', 'L’affiche dit niveau grand débutant bienvenu et pot d’accueil offert chaque lundi soir.'),
        ],
        {
          timer: 40,
          explain: b('Uses charming self-deprecating humor (« mémoire d’un poisson rouge ») and reassures with zero scripts, no big stage, and free observation night.', 'Allie autodérision souriante et faits précis : zéro texte à retenir, pas de scène imposée et soirée découverte offerte.'),
        },
      ),
      hear(
        'Non mais sérieux, tu me vois vraiment faire de l’improvisation ? Je vais rester plantée là comme un piquet et tout le monde va me regarder bizarrement.',
        b('Which C1 reply uses light humor and empathy best?', 'Quelle réponse C1 manie le mieux l’humour léger et l’empathie ?'),
        [
          b('Haha, si tu restes plantée comme un piquet, on fera la statue à deux et on rira bien ! Plus sérieusement, le premier soir tu peux juste observer sans jouer une seule seconde.', 'Haha, si tu restes plantée comme un piquet, on fera la statue à deux et on rira bien ! Plus sérieusement, le premier soir tu peux juste observer sans jouer une seule seconde.'),
          b('Ce n’est pas drôle de dire ça, il faut vraiment travailler ta confiance en public.', 'Ce n’est pas drôle de dire ça, il faut vraiment travailler ta confiance en public.'),
          b('En conséquence, vous devrez simplement mémoriser deux petites répliques avant lundi.', 'En conséquence, vous devrez simplement mémoriser deux petites répliques avant lundi.'),
          b('Personne ne regarde jamais les débutants quand ils restent silencieux au milieu de la salle.', 'Personne ne regarde jamais les débutants quand ils restent silencieux au milieu de la salle.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Playfully echoes her metaphor (« on fera la statue à deux ») to dissolve tension, then pivots smoothly (« Plus sérieusement… ») to the observer option.', 'Rebondit avec tendresse sur sa propre image puis rassure sérieusement grâce à l’option d’observer sans jouer.'),
        },
      ),
      mc(
        P.best,
        [
          b('Avoue quand même que passer deux heures à rigoler le lundi soir vaut mieux que de broyer du noir devant les infos !', 'Avoue quand même que passer deux heures à rigoler le lundi soir vaut mieux que de broyer du noir devant les infos !'),
          b('Deuxièmement, il convient de souligner que le rire améliore la santé mentale des citoyens le lundi.', 'Deuxièmement, il convient de souligner que le rire améliore la santé mentale des citoyens le lundi.'),
          b('Si tu ne ris pas avec nous lundi, tu vas regretter ta décision pendant toute l’année.', 'Si tu ne ris pas avec nous lundi, tu vas regretter ta décision pendant toute l’année.'),
          b('C’est vraiment pathétique d’avoir peur de parler devant huit grands débutants.', 'C’est vraiment pathétique d’avoir peur de parler devant huit grands débutants.'),
        ],
        {
          fr: 'Quelle réplique sonne comme une vraie conversation complice de niveau C1 ?',
          explain: b('« Avoue quand même… » + idiomatic « broyer du noir » sounds natural, warm, and playfully persuasive.', '« Avoue quand même… » et « broyer du noir » sonnent vivants, complices et humains sans formalisme figé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['broyer du noir', b('to brood / feel gloomy', 'ruminer des pensées tristes ou moroses')],
          ['se prendre au sérieux', b('to take oneself too seriously', 'manquer d’autodérision ou craindre toute erreur')],
          ['rester planté comme un piquet', b('to stand frozen like a post', 'rester figé sans savoir quoi dire ou faire')],
          ['avoir une mémoire de poisson rouge', b('to have a goldfish memory (playful)', 'oublier vite, souvent dit en plaisantant sur soi')],
          ['détendre l’atmosphère', b('to lighten the mood', 'faire tomber la tension par le sourire')],
        ],
      ),
      gap(
        P.completeText,
        'Entre ___ , moi aussi j’avais peur de me jeter à l’ ___ au début, mais comme personne ne se prend au ___ , on rit tout de suite.',
        [['nous'], ['eau'], ['sérieux']],
        {
          choices: [
            ['nous', 'eux', 'vous'],
            ['eau', 'air', 'feu'],
            ['sérieux', 'hasard', 'travail'],
          ],
          explain: b('« Entre nous » + idiom « se jeter à l’eau » (take the plunge) + « se prendre au sérieux ».', 'Tournures idiomatiques exactes : « entre nous », « se jeter à l’eau » et « se prendre au sérieux ».'),
        },
      ),
      ord(
        P.order,
        'Avoue quand même que ce n’est pas la mer à boire d’observer tranquillement lundi soir .',
        {
          tr: b('Admit it though, it is not that big a deal to just watch calmly on Monday evening.', 'Avoue quand même que ce n’est pas la mer à boire d’observer tranquillement lundi soir.'),
          extra: ['obligatoire'],
          explain: b('Spoken opener « Avoue quand même que » + idiom « ce n’est pas la mer à boire » + light action « d’observer… ».', 'Ouverture complice suivie de l’idiome « ce n’est pas la mer à boire ».'),
        },
      ),
      conj(
        'taquiner',
        b('Present tense (gentle friendly teasing without hurting feelings)', 'Présent (verbe clé pour la taquinerie amicale)'),
        [
          ['je', 'taquine'],
          ['tu', 'taquines'],
          ['il / elle', 'taquine'],
          ['nous', 'taquinons'],
          ['vous', 'taquinez'],
          ['ils / elles', 'taquinent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Je te taquine gentiment, mais au fond tu sais que j’ai raison ! »', 'Verbe régulier en -er : « je te taquine », « on se taquine gentiment ».'),
        },
      ),
      say(
        'Écoute, entre nous, j’ai moi-même une mémoire de poisson rouge pour les textes, alors le fait qu’il n’y ait rien à apprendre par cœur me rassure autant que toi !',
        b('Listen, between you and me, I myself have the memory of a goldfish for scripts, so the fact that there is nothing to learn by heart reassures me just as much as you!', 'Écoute, entre nous, j’ai moi-même une mémoire de poisson rouge pour les textes, alors le fait qu’il n’y ait rien à apprendre par cœur me rassure autant que toi !'),
        { tip: b('Deliver "j’ai moi-même une mémoire de poisson rouge" with a warm smile so the self-deprecation lands playfully.', 'Souriez en prononçant « mémoire de poisson rouge » pour que l’autodérision reste légère et complice.') },
      ),
    ],
    [
      b('Drop essay markers (« Premièrement », « Il convient de noter ») in Section B; speak like an animated friend.', 'Bannissez « Premièrement » ou « En conclusion » en section B ; parlez avec le naturel d’un proche.'),
      b('Use light self-deprecation (« moi aussi je bafouille parfois ! ») before inviting a shy friend to join.', 'Commencez par rire doucement de vos propres défauts pour rassurer un ami timide.'),
      b('Pair playful humor with a clear factual exit (« Plus sérieusement, tu peux juste observer le premier soir »).', 'Enchaînez toujours le clin d’œil humoristique avec le fait concret rassurant (« Plus sérieusement… »).'),
    ],
    [
      ['se jeter à l’eau', b('to take the plunge', 'oser enfin se lancer malgré une petite peur')],
      ['ce n’est pas la mer à boire', b('it is no big deal / not impossible', 'ce n’est pas aussi difficile qu’on le croit')],
      ['broyer du noir', b('to feel down / gloom', 'ressasser des pensées pessimistes')],
      ['avoue quand même que…', b('admit it anyway, …', 'interpellation souriante invitant l’ami à reconnaître un bon point')],
      ['l’autodérision (f.)', b('self-deprecating humor', 'capacité à rire gentiment de soi-même pour détendre')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-07-l2-proverbs-idioms-naturally', 'tef26-eob-07-l2-proverbes-et-idiomes-dosage'],
    b('Using idioms & proverbs without sounding forced', 'Placer proverbes et expressions idiomatiques avec justesse'),
    b('Weave French proverbs and idioms into persuasion organically rather than dropping memorized clichés at random.', 'Intégrer proverbes et expressions imagées au bon moment sans jamais donner l’impression de réciter une liste apprise par cœur.'),
    [
      b('Spot the exam trap of stuffing forced proverbs or mismatched slang into Section B', 'Éviter le piège de réciter des proverbes hors sujet ou de basculer dans un argot déplacé'),
      b('Match core persuasive idioms (faire d’une pierre deux coups, couper la poire en deux, l’appétit vient en mangeant) to exact situations', 'Associer chaque expression idiomatique à son contexte exact de persuasion'),
      b('Defend festival volunteering with playful reciprocity and duo perks', 'Défendre le bénévolat culturel avec réciprocité gagnante et humour léger'),
    ],
    12,
    [
      trap(
        b('C1 Trap: Stuffing memorized proverbs or coarse slang', 'Piège C1 : empiler les proverbes appris par cœur ou glisser vers la vulgarité'),
        b(
          'Two things hurt C1 scores in opposite ways: **1. Artificial idiom stuffing** (*"Comme dit le proverbe, pierre qui roule n’amasse pas mousse, donc viens au cinéma"*), which sounds memorized and irrelevant; **2. Crude slang** (*"Arrête de flipper, c’est trop nul chez toi"*), which breaks educated C1 quality. **One well-timed, accurate idiom** beats five forced clichés.',
          'Deux excès pénalisent la note C1 : **1. Empiler des proverbes hors contexte** (*"Pierre qui roule n’amasse pas mousse, donc viens bénévole"*), qui sonne artificiel ; **2. Glisser vers l’argot familier excessif** (*"Arrête de flipper"*). **Une seule expression bien placée** au bon moment vaut mieux que cinq clichés plaqués.',
        ),
      ),
      tip(
        b('Four high-utility idioms that fit Section B naturally', 'Quatre expressions fiables pour convaincre avec finesse'),
        b(
          'Keep these versatile idioms ready for genuine situations: **1. Faire d’une pierre deux coups** (kill two birds with one stone: double benefit). **2. Couper la poire en deux** (meet halfway on a compromise). **3. L’appétit vient en mangeant** (enjoyment grows once you start). **4. Qui ne tente rien n’a rien** (light encouraging nudge near the end).',
          'Quatre tournures toujours justes au bon moment : **1. Faire d’une pierre deux coups** (double gain concret). **2. Couper la poire en deux** (compromis équitable). **3. L’appétit vient en mangeant** (l’envie grandit en essayant). **4. Qui ne tente rien n’a rien** (clin d’œil final encourageant).',
        ),
      ),
      flash(
        b('Idiomatic levers & nuanced spoken connectors', 'Idiomes utiles et nuances de persuasion'),
        [
          ['faire d’une pierre deux coups', b('to kill two birds with one stone', 'obtenir deux avantages réels par une seule action')],
          ['couper la poire en deux', b('to split the difference / meet halfway', 'trouver un compromis juste entre deux positions')],
          ['l’appétit vient en mangeant', b('appetite grows with eating / the more you try, the more you like it', 'on prend goût à une activité après le premier pas')],
          ['qui ne tente rien n’a rien', b('nothing ventured, nothing gained', 'clin d’œil léger pour pousser à un essai sans risque')],
          ['voir le bon côté des choses', b('to look on the bright side', 'garder un regard positif face à un petit effort')],
          ['sans blague', b('no kidding / seriously', 'marque une surprise complice ou un enthousiasme vrai')],
        ],
      ),
      doc(
        DOC_PAGE_BENEVOLAT_FESTIVAL,
        b('Your friend Lucas loves cinema and hates eating alone, yet balks at "working for free" for four hours at Ciné-Quartier. Which idiom + fact pairing fits naturally?', 'Votre ami Lucas adore le cinéma mais rechigne à « travailler gratuitement » quatre heures au festival Ciné-Quartier. Quelle combinaison expression + fait sonne le plus juste ?'),
        [
          b('Explain he kills two birds with one stone (faire d’une pierre deux coups): four hours together at the same booth earns three free film tickets, a warm team meal, and meeting directors.', 'Montrer qu’il fait d’une pierre deux coups : quatre heures en binôme au même poste rapportent trois places de cinéma offertes, un repas chaud d’équipe et des rencontres.'),
          b('Tell him « Pierre qui roule n’amasse pas mousse » and insist four hours is mandatory every night for a month.', 'Lui lancer « Pierre qui roule n’amasse pas mousse » et exiger quatre heures chaque soir du mois.'),
          b('Use « Comme on dit, après la pluie le beau temps » without mentioning the 3 free tickets or duo booth.', 'Dire « Après la pluie le beau temps » sans mentionner les trois places offertes ni le binôme.'),
          b('Warn him that refusing makes him ungrateful toward neighborhood cinema.', 'Le traiter d’ingrat envers le cinéma de quartier s’il ne vient pas.'),
        ],
        {
          timer: 40,
          explain: b('« Faire d’une pierre deux coups » matches the exact dual reward (fun duo shift + 3 free films and team dinner) seamlessly.', '« Faire d’une pierre deux coups » épouse exactement le double bénéfice (soirée complice + 3 places offertes et repas).'),
        },
      ),
      hear(
        'Oui bon, bénévole ça veut dire bosser gratuitement tout seul dans un coin pendant que les autres regardent les films tranquilles.',
        b('Which C1 response balances warmth, natural idiom, and concrete benefits?', 'Quelle réponse C1 allie chaleur, expression idiomatique juste et faits concrets ?'),
        [
          b('Sans blague, je te comprends si c’était en solo ! Mais justement on est inscrits en binôme au même poste, on dîne avec l’équipe et on repart chacun avec trois places offertes : avoue que c’est faire d’une pierre deux coups !', 'Sans blague, je te comprends si c’était en solo ! Mais justement on est inscrits en binôme au même poste, on dîne avec l’équipe et on repart chacun avec trois places offertes : avoue que c’est faire d’une pierre deux coups !'),
          b('Comme on dit souvent, qui dort dîne, alors tu n’as qu’à rester devant ta télévision.', 'Comme on dit souvent, qui dort dîne, alors tu n’as qu’à rester devant ta télévision.'),
          b('Arrête de faire ton flemmard, quatre heures gratuites ce n’est rien du tout dans une semaine.', 'Arrête de faire ton flemmard, quatre heures gratuites ce n’est rien du tout dans une semaine.'),
          b('Vous recevrez aussi un t-shirt collector selon la troisième ligne de la page web.', 'Vous recevrez aussi un t-shirt collector selon la troisième ligne de la page web.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Uses « Sans blague » + validates solo boredom + pivots to buddy pairing, meal, 3 tickets, and naturally lands « faire d’une pierre deux coups ».', 'Valide la crainte de l’ennui solo puis place naturellement « faire d’une pierre deux coups » sur des gains réels.'),
        },
      ),
      mc(
        P.best,
        [
          b('On peut couper la poire en deux : on prend juste un créneau d’accueil de quatre heures ensemble vendredi, et samedi on profite de nos places offertes.', 'On peut couper la poire en deux : on prend juste un créneau d’accueil de quatre heures ensemble vendredi, et samedi on profite de nos places offertes.'),
          b('On peut couper la poire en deux en refusant complètement le bénévolat et le cinéma.', 'On peut couper la poire en deux en refusant complètement le bénévolat et le cinéma.'),
          b('Comme dit l’adage ancien, il ne faut jamais vendre la peau de l’ours avant de l’avoir tué au festival.', 'Comme dit l’adage ancien, il ne faut jamais vendre la peau de l’ours avant de l’avoir tué au festival.'),
          b('Arrête de flipper mec, c’est trop stylé ce festival de ouf.', 'Arrête de flipper mec, c’est trop stylé ce festival de ouf.'),
        ],
        {
          fr: 'Quelle phrase intègre une expression idiomatique au bon sens et au bon registre C1 ?',
          explain: b('« Couper la poire en deux » correctly bridges one short shift with enjoying the free tickets the next day, staying natural yet refined.', '« Couper la poire en deux » propose un compromis concret et juste sans basculer dans l’argot ni le cliché forcé.'),
        },
      ),
      sort(
        b('Sort each phrase into Natural C1 Idiomatic Fit vs Forced Cliché / Excess Slang.', 'Classez : Idiome C1 naturel et juste ou Cliché forcé / argot excessif.'),
        [b('Natural C1 idiomatic fit', 'Idiome C1 juste et naturel'), b('Forced cliché / excess slang', 'Cliché forcé ou argot à éviter')],
        [
          ['Entre le repas et les places offertes, tu fais d’une pierre deux coups !', 0],
          ['Pierre qui roule n’amasse pas mousse, alors inscris-toi au cinéma.', 1],
          ['Tu verras, l’appétit vient en mangeant dès qu’on accueille les premiers spectateurs.', 0],
          ['Arrête de flipper franchement, ce plan est trop dingue de ouf !', 1],
          ['On coupe la poire en deux : un seul soir ensemble et zéro engagement après.', 0],
          ['Tout ce qui brille n’est pas or mais le bénévolat c’est top.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Avec les trois places offertes et le dîner d’équipe, on fait vraiment d’une ___ deux ___ , et comme on bosse en binôme, le temps passe à toute ___ .',
        [['pierre'], ['coups'], ['allure']],
        {
          choices: [
            ['pierre', 'branche', 'table'],
            ['coups', 'pas', 'jours'],
            ['allure', 'peine', 'fin'],
          ],
          explain: b('« Faire d’une pierre deux coups » + « passer à toute allure » (fly by fast).', 'Expressions idiomatiques exactes : « d’une pierre deux coups » et « à toute allure ».'),
        },
      ),
      ord(
        P.order,
        'Avec les places offertes et le dîner d’équipe , on fait vraiment d’une pierre deux coups .',
        {
          tr: b('With the free tickets and the team dinner, we really kill two birds with one stone.', 'Avec les places offertes et le dîner d’équipe, on fait vraiment d’une pierre deux coups.'),
          extra: ['jamais'],
          explain: b('Benefit setup « Avec les places offertes et le dîner d’équipe , » + idiomatic payoff « on fait vraiment d’une pierre deux coups . ».', 'Contexte concret d’abord, suivi de la chute idiomatique naturelle.'),
        },
      ),
      conj(
        'oser',
        b('Present tense (persuading a hesitant friend to dare trying)', 'Présent (verbe clé pour encourager à franchir le pas)'),
        [
          ['j’', 'ose'],
          ['tu', 'oses'],
          ['il / elle', 'ose'],
          ['nous', 'osons'],
          ['vous', 'osez'],
          ['ils / elles', 'osent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Dès que tu oses faire le premier soir, tu vois que l’ambiance est géniale. »', 'Verbe régulier en -er : « tu oses tester », « on ose se lancer ».'),
        },
      ),
      say(
        'Avoue quand même qu’entre le repas d’équipe et les trois places de cinéma offertes pour une seule soirée en binôme, on fait vraiment d’une pierre deux coups !',
        b('Admit it anyway, between the team dinner and the three free movie tickets for a single evening as a pair, we really kill two birds with one stone!', 'Avoue quand même qu’entre le repas d’équipe et les trois places de cinéma offertes pour une seule soirée en binôme, on fait vraiment d’une pierre deux coups !'),
        { tip: b('Keep a lively upward melody on "Avoue quand même" and land crisply on "d’une pierre deux coups !".', 'Donnez de l’élan sur « Avoue quand même » puis posez bien la chute « d’une pierre deux coups ». ') },
      ),
    ],
    [
      b('Place idioms ONLY when the exact meaning matches your sentence (« faire d’une pierre deux coups » = two real perks).', 'N’employez une expression idiomatique que si son sens colle exactement aux faits.'),
      b('Keep spoken register vivid yet clean: avoid crude slang (« de ouf », « flipper ») in TEF C1.', 'Restez vivant mais élégant : évitez l’argot trop relâché devant le jury TEF C1.'),
      b('Use « Sans blague » and « Avoue quand même que… » to create genuine conversational momentum.', 'Servez-vous de « Sans blague » et « Avoue quand même que… » pour relancer la complicité.'),
    ],
    [
      ['faire d’une pierre deux coups', b('to kill two birds with one stone', 'atteindre deux objectifs utiles en une seule action')],
      ['couper la poire en deux', b('to meet halfway', 'partager un effort ou trouver un compromis équilibré')],
      ['à toute allure', b('at full speed / in a flash', 'très vite, sans voir le temps passer')],
      ['l’appétit vient en mangeant', b('appetite grows as you eat / try', 'le plaisir naît souvent une fois qu’on a commencé')],
      ['en binôme', b('as a buddy pair', 'à deux au même poste pour s’entraider')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-07-l3-teasing-self-deprecation-roleplay', 'tef26-eob-07-l3-taquinerie-autoderision-jeu-de-role'],
    b('Light teasing & self-deprecation in live role-play', 'Taquinerie légère et autodérision en jeu de rôle'),
    b('Defuse a friend’s cynical skepticism using gentle humor, empathetic validation, and communication psychology.', 'Désamorcer le cynisme d’un ami par l’humour bienveillant, l’empathie et l’art de dédramatiser.'),
    [
      b('Apply communication-psychology insights on why solemn logic stiffens shy friends', 'Comprendre pourquoi une logique trop grave crispe un proche qui craint le ridicule'),
      b('Balance gentle teasing (« Tu ne vas pas te transformer en moine ! ») with sincere reassurance', 'Dosage précis entre taquinerie affectueuse et écoute sincère sans blesser'),
      b('Persuade skeptical friend Karim in a lively C1 role-play filled with human rapport', 'Convaincre Karim dans un dialogue C1 spontané mêlant sourire, empathie et logique'),
    ],
    13,
    [
      card(
        b('The Golden Rule of Gentle Teasing in TEF Section B', 'La règle d’or de la taquinerie bienveillante au TEF'),
        b(
          'Light teasing makes you sound like a **real close friend** rather than a customer-service bot. The secret: **tease the exaggerated fear, NEVER the person’s intelligence or worth**, and immediately follow up with genuine reassurance:',
          'La taquinerie légère prouve au jury que vous jouez un **vrai ami proche**, pas un agent commercial. Règle clé : **moquez-vous gentiment de l’excuse exagérée, JAMAIS de la personne**, puis rassurez tout de suite avec tendresse :',
        ),
        {
          ex: [
            ['Haha, on te demande juste de tenir un micro quatre heures, pas de présenter le journal de vingt heures !', b('Haha, they are just asking you to welcome people for a bit, not anchor the eight o’clock evening news!', 'Exagère avec humour le scénario catastrophe pour faire sourire l’ami.')],
            ['Blague à part, je serai juste à côté de toi si jamais il y a un couac.', b('Joking aside, I will be right next to you if anything ever goes sideways.', 'Revient instantanément au soutien concret avec « Blague à part… ».')],
          ],
        },
      ),
      doc(
        DOC_ARTICLE_HUMOUR_CONVICTION,
        b('According to this communication note, why can pure logic backfire when a friend fears looking clumsy?', 'D’après cette note de communication, pourquoi la logique pure peut-elle bloquer face à un ami qui craint d’être maladroit ?'),
        [
          b('When someone fears looking foolish, solemn logical arguments heighten tension, whereas light self-deprecating humor makes trying feel informal.', 'Quand une personne redoute le ridicule, les arguments graves renforcent sa crispation, alors qu’une anecdote autodérisoire dédramatise l’essai.'),
          b('Logical explanations completely eliminate shyness without needing any emotional warmth.', 'Les explications purement logiques suppriment toujours la timidité sans besoin de chaleur humaine.'),
          b('Teasing someone harshly about their weaknesses builds faster persuasion.', 'Se moquer durement des défauts d’un ami accélère la persuasion.'),
          b('Friends only agree to new activities after reading scientific psychology manuals.', 'Les amis n’acceptent une activité qu’après avoir lu des revues scientifiques.'),
        ],
        {
          timer: 40,
          explain: b('Heavy serious debate makes the risk feel monumental; a smile or shared self-deprecation shrinks the stakes instantly.', 'Le sérieux excessif grossit l’enjeu ; l’humour léger et l’autodérision rendent l’essai simple et accessible.'),
        },
      ),
      hear(
        'Non mais laisse tomber, moi dès que je dois parler ou guider des gens que je ne connais pas, je deviens tout rouge et j’oublie même comment je m’appelle !',
        b('Which response uses gentle teasing + « Blague à part » reassurance best?', 'Quelle réplique manie le mieux taquinerie douce et transition « Blague à part » ?'),
        [
          b('Haha, promis je te ferai un grand badge avec ton prénom écrit en gras ! Blague à part, on sera en binôme à l’accueil et on va juste sourire en tendant les programmes, rien de solennel.', 'Haha, promis je te ferai un grand badge avec ton prénom écrit en gras ! Blague à part, on sera en binôme à l’accueil et on va juste sourire en tendant les programmes, rien de solennel.'),
          b('C’est vraiment problématique à ton âge de rougir encore devant des inconnus.', 'C’est vraiment problématique à ton âge de rougir encore devant des inconnus.'),
          b('D’après les études psychologiques, l’argumentation logique renforce votre crispation.', 'D’après les études psychologiques, l’argumentation logique renforce votre crispation.'),
          b('Alors reste caché derrière le comptoir sans parler à personne pendant quatre heures.', 'Alors reste caché derrière le comptoir sans parler à personne pendant quatre heures.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Playfully jokes about making a bold-print name badge (laughing WITH his exaggeration), then drops tension via « Blague à part » and concrete duo support.', 'Sourit gentiment de sa propre boutade (badge géant) avant de rassurer concrètement avec « Blague à part ».'),
        },
      ),
      dlg(
        b('C1 Role-play: disarming Karim’s shyness & sarcasm with humor', 'Jeu de rôle C1 : désamorcer le cynisme de Karim avec humour et tact'),
        b('Karim covers his shyness with sarcastic excuses about volunteering at the film festival. Use self-deprecation, playful teasing, and warmth.', 'Karim cache sa timidité derrière l’ironie face au festival Ciné-Quartier. Répondez par l’autodérision, la taquinerie douce et l’empathie.'),
        [['Vous', 'f'], ['Karim', 'm']],
        [
          [0, { options: ['Dis Karim, toi qui râles toujours sur le prix des places de ciné, j’ai trouvé un bon plan où on se fait payer trois séances juste en tenant la porte quatre heures ensemble !', 'Karim, lis cet appel à bénévoles : Festival Ciné-Quartier, quatre heures d’accueil contre trois places.', 'Tu dois absolument faire du bénévolat au festival parce que c’est bon pour ton CV.'], explain: b('Playfully connects to Karim’s habit of complaining about ticket prices and frames the swap lightly.', 'Part avec malice de ses remarques sur le prix des places pour éveiller son sourire.') }],
          [1, 'Haha, très drôle ! Tu me vois vraiment jouer le vigile sérieux à l’entrée alors que je perds mes moyens dès qu’on me pose deux questions de suite ?', 'Haha, very funny! Do you really see me playing the stern bouncer at the door when I lose my composure whenever people ask me two questions in a row?'],
          [0, { options: ['Oh là là, on ne te demande pas de garder la Banque de France non plus ! Entre nous, la dernière fois j’ai indiqué les toilettes à quelqu’un en le dirigeant vers la sortie de secours. À deux au même poste, on gérera en rigolant.', 'Arrête de te dévaloriser, tu as largement le niveau intellectuel pour répondre à deux questions.', 'L’annonce dit ambiance décontractée et tee-shirt collector, donc il n’y aura aucun souci.'], explain: b('Exaggerates playfully (« garder la Banque de France »), shares an embarrassing anecdote of her own, and underlines buddy support.', 'Exagère avec humour puis raconte une petite gaffe personnelle pour normaliser le droit à l’erreur.') }],
          [1, 'J’avoue que la sortie de secours c’est fort… Mais bon, passer mon vendredi soir à bosser debout au lieu de me poser tranquillement devant un bon repas, bof.', 'I admit the emergency exit one is good… Still, spending Friday night working on my feet instead of relaxing over a good meal, meh.'],
          [0, { options: ['Justement, regarde comme ça tombe bien : le repas chaud d’équipe est inclus, les trois places offertes nous servent tout le week-end, et qui ne tente rien n’a rien ! On tente juste ce soir-là ensemble ?', 'Bon eh bien tant pis, va manger tes pâtes tout seul chez toi vendredi soir.', 'C’est une obligation d’aider les associations culturelles quand on aime le cinéma.'], explain: b('Answers his dinner excuse directly with the included warm meal + 3 free weekend passes + playful « qui ne tente rien n’a rien ».', 'Retourne l’objection du repas avec le dîner d’équipe inclus, les trois places et une touche proverbiale légère.') }],
          [1, 'Bon, si j’ai le droit de me tromper de porte et qu’on dîne chaud avant nos trois films gratuits, difficile de résister ! Tu m’as eu, inscris-nous !', 'Well, if I am allowed to mix up the doors and we get a hot meal before our three free films, hard to resist! You got me, sign us up!'],
        ],
        false,
      ),
      dict(
        'Blague à part, personne ne s’attend à ce que tu sois parfait dès le premier soir sans même avoir essayé.',
        {
          voice: 'f',
          hint: b('Watch subjunctive « tu sois » after « s’attend à ce que » and past participle « essayé ».', 'Attention au subjonctif « que tu sois » et à l’infinitif passé « avoir essayé ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Blague à part, ce qui rend le truc sympa, c’est qu’on se retrouve en binôme sans aucune pression ni jugement.', 'Blague à part, ce qui rend le truc sympa, c’est qu’on se retrouve en binôme sans aucune pression ni jugement.'),
          b('Arrête de faire l’enfant, personne ne te demande de pleurer devant les spectateurs.', 'Arrête de faire l’enfant, personne ne te demande de pleurer devant les spectateurs.'),
          b('L’humour désarme la crispation psychologique selon la revue Parole et Lien.', 'L’humour désarme la crispation psychologique selon la revue Parole et Lien.'),
          b('Si tu n’es pas capable d’accueillir des gens quatre heures, c’est inquiétant pour ton avenir.', 'Si tu n’es pas capable d’accueillir des gens quatre heures, c’est inquiétant pour ton avenir.'),
        ],
        {
          fr: 'Quelle transition ramène doucement de la plaisanterie à l’argument sérieux ?',
          explain: b('« Blague à part… » cleanly pivots from teasing back to authentic empathy and duo reassurance.', '« Blague à part… » est le pivot C1 idéal entre le clin d’œil et la réassurance concrète.'),
        },
      ),
      gap(
        P.completeText,
        'On ne te demande pas de ___ la Banque de France ! ___ à part, je reste juste à côté de toi pour qu’on ___ bien.',
        [['garder'], ['Blague'], ['rie']],
        {
          choices: [
            ['garder', 'acheter', 'fermer'],
            ['Blague', 'Peine', 'Chance'],
            ['rie', 'paye', 'dorme'],
          ],
          explain: b('Playful exaggeration « garder la Banque de France », pivot « Blague à part », and subjunctive « pour qu’on rie bien ».', 'Hyperbole drôle « garder », pivot « Blague à part » et subjonctif « pour qu’on rie bien ».'),
        },
      ),
      ord(
        P.order,
        'Blague à part , partager une petite anecdote autodérisoire rend l’essai beaucoup moins solennel .',
        {
          tr: b('Joking aside, sharing a small self-deprecating story makes trying far less solemn.', 'Blague à part, partager une petite anecdote autodérisoire rend l’essai beaucoup moins solennel.'),
          extra: ['triste'],
          explain: b('Pivot « Blague à part , » + infinitive subject « partager une petite anecdote autodérisoire » + result « rend l’essai beaucoup moins solennel . ».', 'Pivot oral puis sujet infinitif menant à la conclusion nuancée.'),
        },
      ),
      conj(
        'dédramatiser',
        b('Present tense (key communication verb: to take the drama/stress out of something)', 'Présent (verbe clé pour apaiser et relativiser avec humour)'),
        [
          ['je', 'dédramatise'],
          ['tu', 'dédramatises'],
          ['il / elle', 'dédramatise'],
          ['nous', 'dédramatisons'],
          ['vous', 'dédramatisez'],
          ['ils / elles', 'dédramatisent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Avec un sourire et un peu d’autodérision, tu dédramatises tout de suite la situation. »', 'Verbe régulier en -er : « on dédramatise la situation en en riant ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['blague à part', b('joking aside', 'formule de transition après un trait d’humour')],
          ['perdre ses moyens', b('to lose one’s nerve / freeze up', 'être paralysé par le trac ou la timidité')],
          ['dédramatiser la situation', b('to take the pressure / drama out of it', 'enlever l’aspect grave ou intimidant d’un moment')],
          ['avoir droit à l’erreur', b('to be allowed to make mistakes', 'pouvoir se tromper sans être jugé sévèrement')],
          ['tu m’as eu !', b('you got me! / you win me over!', 'aveu souriant qu’on cède volontiers à l’argument')],
        ],
      ),
      say(
        'Oh là là, on ne te demande pas non plus de garder un musée national ! Blague à part, on sera côte à côte au même poste pour accueillir les gens avec le sourire.',
        b('Oh come on, nobody is asking you to guard a national museum either! Joking aside, we will be side by side at the same booth welcoming people with a smile.', 'Oh là là, on ne te demande pas non plus de garder un musée national ! Blague à part, on sera côte à côte au même poste pour accueillir les gens avec le sourire.'),
        { tip: b('Playfully stretch "Oh là là", pause briefly, then warm your tone on "Blague à part".', 'Mettez un brin de malice sur « Oh là là », puis adoucissez la voix dès « Blague à part ». ') },
      ),
    ],
    [
      b('Tease the exaggerated fear (« garder la Banque de France »), never your friend’s personality.', 'Taquinez l’excuse exagérée, jamais la personne elle-même.'),
      b('Share a tiny funny blunder of your own to normalize imperfection before asking them to join.', 'Glissez une petite anecdote personnelle amusante pour dédramatiser le droit à l’erreur.'),
      b('Always follow humor with « Blague à part… » and concrete buddy support.', 'Revenez toujours au concret rassurant grâce à « Blague à part… ».'),
    ],
    [
      ['blague à part', b('joking aside', 'revient du sourire au propos sérieux avec naturel')],
      ['perdre ses moyens', b('to lose one’s composure', 'perdre ses mots sous l’effet du trac')],
      ['dédramatiser', b('to defuse / make light of', 'enlever son caractère intimidant à un défi')],
      ['avoir le droit de se tromper', b('to have the right to slip up', 'pouvoir apprendre sans jugement sévère')],
      ['côte à côte', b('side by side', 'ensemble au même endroit pour s’épauler')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-07-l4-idiomatic-connectors-workshop', 'tef26-eob-07-l4-atelier-complicite-et-idiomes'],
    b('Workshop: idiomatic fluency & affectionate complicity', 'Atelier : fluidité idiomatique et complicité amicale'),
    b('Practice juggling banter, idioms like « ne pas avoir la main verte », and warm persuasion against playful pushback.', 'S’exercer à manier taquinerie, expressions imagées et écoute bienveillante autour d’un jardin partagé de quartier.'),
    [
      b('Counter « I kill every plant I touch » objections with matching idioms and zero-obligation trial perks', 'Désamorcer « je tue toutes mes plantes » grâce aux tournures imagées et aux essais légers'),
      b('Handle playful counter-teasing from friend Julie while steering back to an enthusiastic agreement', 'Répondre avec répartie aux piques amicales de Julie jusqu’à obtenir son accord'),
      b('Deliver three expressive C1 spoken prompts mixing humor, idiom, and warm persuasion', 'Prononcer avec aisance trois répliques C1 mêlant humour, idiome et chaleur humaine'),
    ],
    13,
    [
      tip(
        b('Matching their humor when they tease YOU back', 'Renvoyer la balle quand votre ami vous taquine en retour'),
        b(
          'At C1, the examiner may joke back (*"Toi au jardin ? Tu as déjà oublié d’arroser ton basilic !"*). Never stiffen up defensively! Laugh along (*"Justement, c’est bien pour ça qu’on a besoin des pros sur place !"*), keep the warmth flowing, and land the friendly payoff (like Friday harvest drinks!).',
          'Au niveau C1, l’examinateur peut vous taquiner en retour (*"Toi au potager ? Tu as déjà noyé ton basilic !"*). Ne vous braquez surtout pas : riez avec lui (*"Justement, c’est bien pour ça qu’on va profiter des conseils sur place !"*), gardez l’élan et rappelez le moment convivial.',
        ),
      ),
      doc(
        DOC_AD_POTAGER_PARTAGE,
        b('Your friend Julie swears she has zero green thumb (« pas la main verte »), hates buying expensive tools, and dislikes mandatory Sunday chores. Which pitch from the flyer wins her over with humor?', 'Votre amie Julie jure ne pas avoir la main verte, refuse d’acheter des outils et fuit les corvées obligatoires. Quelle accroche transforme le mieux ses freins en envie ?'),
        [
          b('Tell her nobody needs a green thumb since experienced neighbors advise, all tools are provided, there is zero weekly obligation, and Fridays end with a harvest drink.', 'Lui rappeler qu’on n’a pas besoin d’avoir la main verte grâce aux conseils des habitués, que tout est fourni sans présence obligatoire, et qu’on profite de l’apéro-récolte du vendredi.'),
          b('Insist that she must buy her own spade and attend every weekend without exception.', 'Exiger qu’elle achète sa propre bêche et vienne sans exception chaque fin de semaine.'),
          b('Lecture her for fifteen minutes about urban ecology and biodiversity indexes.', 'Lui faire un exposé sérieux de quinze minutes sur la biodiversité urbaine.'),
          b('Recite the 15-euro seasonal fee and exact Friday 6:30 p.m. schedule without connecting to her life.', 'Lire 15 € par saison et 18 h 30 le vendredi sans relier cela à son quotidien.'),
        ],
        {
          timer: 40,
          explain: b('Turns « pas la main verte » into shared fun with mentors, free tools, flexible presence, and Friday harvest apéro.', 'Rassure sur le manque d’expérience, les outils fournis, la liberté de présence et la convivialité du vendredi soir.'),
        },
      ),
      mc(
        P.best,
        [
          b('Justement, comme moi non plus je n’ai pas la main verte, les jardiniers du coin nous évitent de noyer nos pauvres tomates, et à dix-huit heures trente il y a l’apéro-récolte !', 'Justement, comme moi non plus je n’ai pas la main verte, les jardiniers du coin nous évitent de noyer nos pauvres tomates, et à dix-huit heures trente il y a l’apéro-récolte !'),
          b('C’est vraiment dommage que tu ne saches même pas faire pousser une simple salade verte.', 'C’est vraiment dommage que tu ne saches même pas faire pousser une simple salade verte.'),
          b('Tout le monde sait que la terre nourrit l’esprit humain depuis l’Antiquité romaine.', 'Tout le monde sait que la terre nourrit l’esprit humain depuis l’Antiquité romaine.'),
          b('Il faut absolument payer quinze euros parce que ce n’est vraiment rien comparé au marché.', 'Il faut absolument payer quinze euros parce que ce n’est vraiment rien comparé au marché.'),
        ],
        {
          fr: 'Quelle réplique rebondit avec autodérision sur l’expression « ne pas avoir la main verte » ?',
          explain: b('Shares the « pas la main verte » weakness playfully (« noyer nos pauvres tomates ») and highlights local guidance + Friday apéro.', 'Partage le défaut en souriant (« noyer nos tomates ») puis met en avant entraide et convivialité.'),
        },
      ),
      sort(
        b('Sort each reaction into Playful C1 Banter & Pivot vs Defensive / Preachy Reply.', 'Classez : Répartie C1 joueuse et complice ou Réponse susceptible / moralisatrice.'),
        [b('Playful C1 banter & pivot', 'Répartie C1 joueuse et complice'), b('Defensive / preachy reply', 'Réponse susceptible / moralisatrice')],
        [
          ['Haha coupable pour le basilic ! Justement c’est pour ça qu’on a besoin de leurs conseils !', 0],
          ['Ce n’est pas drôle de rappeler mon basilic, je faisais de mon mieux !', 1],
          ['On n’y va pas pour passer un examen d’agronomie, juste pour profiter du jardin et de l’apéro.', 0],
          ['Si tu ne sais même pas arroser une plante, tu devrais vraiment avoir honte.', 1],
          ['Entre les légumes frais et le verre du vendredi, l’appétit vient en mangeant !', 0],
          ['L’écologie urbaine est un devoir moral que tu devrais prendre plus au sérieux.', 1],
        ],
      ),
      dlg(
        b('C1 Banter Workshop: winning over teasing friend Julie', 'Atelier C1 répartie : convaincre Julie malgré ses taquineries'),
        b('Julie jokes about your dead houseplant and insists gardening equals muddy backaches. Match her warmth and win her over.', 'Julie se moque de votre plante fanée et craint les corvées boueuses. Répondez du tac au tac avec sourire et tact.'),
        [['Vous', 'm'], ['Julie', 'f']],
        [
          [0, { options: ['Dis Julie, toi qui rêves de manger de vraies tomates sans te ruiner et de prendre l’air le vendredi soir, j’ai repéré un jardin partagé génial à deux pas d’ici.', 'Julie, lis l’annonce Les Pousses Urbaines : quinze euros par saison et apéro le vendredi soir.', 'Tu dois jardiner chaque semaine si tu veux avoir une alimentation saine et locale.'], explain: b('Paints the tasty personal payoff (real tomatoes + Friday fresh air) without lecturing on eco-duties.', 'Ouvre sur le plaisir concret (vraies tomates, grand air le vendredi) sans ton moralisateur.') }],
          [1, 'Attends, c’est toi qui as réussi à faire mourir un cactus l’été dernier et qui veux m’emmener au potager ? Sans blague !', 'Wait, you are the one who managed to kill a cactus last summer and you want to drag me to a vegetable patch? Seriously!'],
          [0, { options: ['Haha, bas les masques, j’avoue pour le cactus ! Mais justement, là-bas il n’y a pas besoin d’avoir la main verte : les habitués te conseillent gentiment, tout le matériel est prêté et on partage un apéro-récolte à dix-huit heures trente.', 'Arrête de te moquer de mon cactus, ça n’a rien à voir avec une parcelle collective !', 'Ce n’est pas grave du tout parce que le jardin coûte seulement quinze euros pour la saison.'], explain: b('Owns the cactus joke cheerfully (« Haha, bas les masques ! »), then flips it into why guided community gardening + provided tools suit beginners.', 'Rit volontiers de son propre cactus, puis rebondit sur les conseils bienveillants et les outils prêtés.') }],
          [1, 'C’est déjà plus rassurant si on est guidés… Mais bon, si ça devient une corvée obligatoire tous les week-ends dès qu’il pleut, très peu pour moi.', 'That is already more reassuring if we are guided… Still, if it turns into a mandatory weekend chore every time it rains, count me out.'],
          [0, { options: ['T’inquiète, aucune présence hebdomadaire n’est obligatoire ! Tu viens quand tu veux pour arroser ou juste pour l’apéro du vendredi avec les légumes du jardin. Et franchement, à quinze euros la saison, l’appétit vient en mangeant : on tente juste vendredi prochain ?', 'Alors viens seulement quand il fait vingt-cinq degrés et soleil radieux !', 'Si tu ne viens pas toutes les semaines, les tomates vont pourrir immédiatement.'], explain: b('Clarifies zero mandatory schedule, pairs Friday apéro fun with the 15 € seasonal bargain and smooth « l’appétit vient en mangeant » nudge.', 'Rassure sur l’absence de présence imposée, rappelle le prix symbolique et conclut avec légèreté.') }],
          [1, 'Va pour vendredi prochain à dix-huit heures trente ! Mais si je repars avec une seule vraie tomate et un bon verre, je te pardonne l’histoire du cactus !', 'Friday next week at 6:30 p.m. it is! Though if I walk away with even one real tomato and a good drink, I will forgive you the cactus story!'],
        ],
        false,
      ),
      gap(
        P.completeText,
        'Je n’ai pas non plus la main ___ , mais avec les conseils des habitués et les outils ___ , tu prends vite goût au ___ sans aucune corvée.',
        [['verte'], ['fournis'], ['jardin']],
        {
          choices: [
            ['verte', 'bleue', 'noire'],
            ['fournis', 'vendus', 'cassés'],
            ['jardin', 'bureau', 'métro'],
          ],
          explain: b('Idiom « avoir la main verte », masculine plural agreement « outils fournis », and « goût au jardin ».', 'Expression « la main verte », accord masculin pluriel « outils fournis » et « goût au jardin ».'),
        },
      ),
      ord(
        P.order,
        'Nul besoin d’avoir la main verte quand des voisins bienveillants partagent leurs astuces avec humour .',
        {
          tr: b('No need to have a green thumb when friendly neighbors share their tips with humor.', 'Nul besoin d’avoir la main verte quand des voisins bienveillants partagent leurs astuces avec humour.'),
          extra: ['toujours'],
          explain: b('Concise C1 opener « Nul besoin de + inf. » + idiom « avoir la main verte » + warm clause.', 'Tournure élégante « Nul besoin d’avoir… » liée à l’expression idiomatique.'),
        },
      ),
      conj(
        'se moquer',
        b('Present tense (playfully teasing / laughing off a worry: ne te moque pas / on se moque gentiment)', 'Présent (se taquiner sans méchanceté ou relativiser)'),
        [
          ['je', 'me moque'],
          ['tu', 'te moques'],
          ['il / elle', 'se moque'],
          ['nous', 'nous moquons'],
          ['vous', 'vous moquez'],
          ['ils / elles', 'se moquent'],
        ],
        {
          given: [0, 3],
          explain: b('Reflexive -er verb + « de »: « Tu te moques de mon cactus, mais justement c’est pour ça qu’on y va ! »', 'Verbe pronominal suivi de « de » : « tu te moques gentiment », « on se moque du regard des autres ».'),
        },
      ),
      say(
        'Haha, tu te moques de mon pauvre cactus, mais justement, nul besoin d’avoir la main verte là-bas puisque les habitués nous guident en toute simplicité !',
        b('Haha, you are teasing me about my poor cactus, yet there is no need for a green thumb there since the regulars guide us really simply!', 'Haha, tu te moques de mon pauvre cactus, mais justement, nul besoin d’avoir la main verte là-bas puisque les habitués nous guident en toute simplicité !'),
        { tip: b('Step 1 (Laugh Along & Pivot): Keep a breezy laugh on "mon pauvre cactus" before pivoting cleanly with "mais justement".', 'Étape 1 (Rire et pivoter) : riez de bonne grâce puis lancez « mais justement » avec assurance.') },
      ),
      say(
        'Et entre nous, aucune présence n’est obligatoire le week-end : tu passes quand ça te chante et on profite surtout de l’apéro-récolte du vendredi soir.',
        b('And between us, no weekend attendance is mandatory: you drop by whenever you feel like it and we especially enjoy the Friday evening harvest drink.', 'Et entre nous, aucune présence n’est obligatoire le week-end : tu passes quand ça te chante et on profite surtout de l’apéro-récolte du vendredi soir.'),
        { tip: b('Step 2 (Warm Spoken Idiom): Try "quand ça te chante" smoothly to sound genuinely Francophone.', 'Étape 2 (Idiotisme oral) : prononcez « quand ça te chante » avec un rythme naturel et léger.') },
      ),
      say(
        'À quinze euros la saison avec tous les outils fournis, qui ne tente rien n’a rien : on va juste voir l’ambiance ensemble vendredi ?',
        b('At fifteen euros for the season with all tools provided, nothing ventured nothing gained: shall we just check out the vibe together Friday?', 'À quinze euros la saison avec tous les outils fournis, qui ne tente rien n’a rien : on va juste voir l’ambiance ensemble vendredi?'),
        { tip: b('Step 3 (Proverbial Nudge): Land warmly on "qui ne tente rien n’a rien" as a friendly wink, never a command.', 'Étape 3 (Clin d’œil final) : posez « qui ne tente rien n’a rien » comme une invitation souriante.') },
      ),
    ],
    [
      b('Laugh effortlessly when a friend teases you back; self-deprecation makes your persuasion unshakeable.', 'Ne vous braquez jamais si l’ami vous taquine ; rire de vous-même renforce votre charme persuasif.'),
      b('Use crisp C1 starters like « Nul besoin de + inf. » alongside playful idioms (« avoir la main verte »).', 'Alliez tournures C1 nettes (« Nul besoin de… ») et expressions imagées naturelles.'),
      b('Pair any small seasonal fee with shared social enjoyment so the trial feels effortless.', 'Reliez la faible participation aux moments conviviaux partagés pour lever les dernières hésitations.'),
    ],
    [
      ['ne pas avoir la main verte', b('to lack a green thumb', 'ne pas être très doué pour faire pousser des plantes')],
      ['quand ça te chante', b('whenever you feel like it', 'à ton envie, sans aucune contrainte d’horaire')],
      ['bas les masques !', b('fair enough / hands up!', 'aveu amusé et franc qu’on nous a percé à jour')],
      ['nul besoin de…', b('there is no need to…', 'formule concise et soignée pour rassurer d’emblée')],
      ['une corvée', b('a chore / burdensome duty', 'tâche pénible perçue comme une obligation ennuyeuse')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-07-l5-devoir-note-tef', 'tef26-eob-07-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Humor, Empathy & Idioms (C1)', 'Devoir noté type TEF : humour, empathie et expressions (C1)'),
    b('Complete your C1 TEF Section B graded assignment on an urban sketch club, blending empathy, light teasing, and living idioms.', 'Réussir votre devoir noté type TEF Section B (C1) sur un club de carnet de voyage en alliant empathie, humour léger et idiomes vivants.'),
    [
      b('Open a Section B artistic-club pitch with self-deprecation instead of stiff ad reading', 'Lancer l’accroche sur un club de dessin avec autodérision sans réciter le prospectus'),
      b('Weave idiomatic French naturally across fear-of-talent, price, and time objections', 'Intégrer des tournures idiomatiques justes face aux craintes de maladresse, prix et temps'),
      b('Close a lively multi-turn C1 dialogue and speak a warm idiomatic wrap-up aloud', 'Mener le jeu de rôle C1 jusqu’au bout et prononcer une conclusion chaleureuse et naturelle'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B (C1 Humor & Idioms)', 'Devoir noté type TEF : EO Section B (C1 Humour et aisance)'),
        b(
          '**Exam Protocol**: Read **Club Carnet de Voyage & Croquis Urbain** once, complete the 7 timed C1 evaluation items (zero penalty on MCQs), then persuade your skeptical friend **Antoine** in the full role-play and deliver your spoken closer. Balance **warm empathy**, **light teasing**, **natural idioms**, and **zero memorized clichés**.',
          '**Protocole d’examen** : parcourez l’annonce **Club Carnet de Voyage & Croquis Urbain**, réussissez les 7 épreuves notées C1 (écoute, dosage idiomatique, syntaxe, dictée), puis ralliez votre ami **Antoine** dans le jeu de rôle complet avant votre conclusion orale. Alliez **empathie sincère**, **taquinerie fine**, **expressions vivantes** et **zéro récitation**.',
        ),
      ),
      doc(
        DOC_EXAM_ATELIER_BD_CARNET,
        b('Your friend Antoine insists he cannot draw a stick figure without ruining it and refuses buying expensive art supplies. Which opening hook best uses C1 warmth and ad specifics?', 'Votre ami Antoine jure ne pas savoir tracer un bonhomme sans le rater et refuse d’acheter du matériel cher. Quelle accroche allie le mieux humour C1 et faits exacts du tract ?'),
        [
          b('Tell him your own drawings look like tangled spaghetti, yet the club welcomes pure beginners with zero judgment, lends sketchbooks and pens on day one, and includes coffee-shop pastries for just 12 €.', 'Lui avouer en souriant que vos propres dessins ressemblent à des gribouillis, puis souligner qu’il n’y a zéro jugement, que carnet et stylos sont prêtés pour l’essai à douze euros, viennoiseries comprises.'),
          b('Read aloud Paris / Québec, Sundays 2:30 p.m. to 5:00 p.m., and tell him he must study classical anatomy first.', 'Lire mot à mot Paris / Québec, dimanche 14 h 30 à 17 h, et lui conseiller d’étudier d’abord l’anatomie classique.'),
          b('Say « Qui vole un œuf vole un bœuf » and insist he buys professional oil paints immediately.', 'Lancer « Qui vole un œuf vole un bœuf » et lui demander d’acheter de la peinture à l’huile.'),
          b('Inform him that artistic failure is shameful at his age.', 'Lui dire qu’à son âge, ne pas savoir dessiner est franchement gênant.'),
        ],
        {
          timer: 45,
          explain: b('Charming self-deprecation lowers talent fear instantly, while loaned supplies + pastries + 12 € single-session cap remove all friction.', 'L’autodérision désamorce la peur du ridicule, tandis que matériel prêté, viennoiseries et séance unique à 12 € lèvent tout frein.'),
        },
      ),
      hear(
        'Non mais tu es sérieux ? Moi, dessiner au café devant des gens qui savent sûrement faire de vrais tableaux ? Je vais passer pour un élève de maternelle !',
        b('Pick the strongest C1 reply balancing gentle humor and genuine reassurance.', 'Choisissez la réponse C1 la plus juste mêlant clin d’œil complice et réassurance.'),
        [
          b('Haha, au pire on comparera nos chefs-d’œuvre de maternelle autour d’un croissant ! Blague à part, c’est justement pensé pour les gens qui ne savent pas dessiner, sans aucune note ni jugement.', 'Haha, au pire on comparera nos chefs-d’œuvre de maternelle autour d’un croissant ! Blague à part, c’est justement pensé pour les gens qui ne savent pas dessiner, sans aucune note ni jugement.'),
          b('Il ne faut jamais se comparer à des enfants de maternelle quand on veut réussir dans l’art.', 'Il ne faut jamais se comparer à des enfants de maternelle quand on veut réussir dans l’art.'),
          b('Comme dit le proverbe, l’habit ne fait pas le moine, donc prends tes pinceaux dès dimanche.', 'Comme dit le proverbe, l’habit ne fait pas le moine, donc prends tes pinceaux dès dimanche.'),
          b('Vous devez payer douze euros sans abonnement puis acheter votre matériel la semaine suivante.', 'Vous devez payer douze euros sans abonnement puis acheter votre matériel la semaine suivante.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Echoes his « maternelle » joke warmly (« chefs-d’œuvre de maternelle autour d’un croissant »), then pivots with « Blague à part » to the zero-judgment beginner focus.', 'Rebondit avec humour sur sa boutade avant de rassurer nettement avec « Blague à part » et l’absence de jugement.'),
        },
      ),
      hear(
        'Mouais, mais acheter un beau carnet et des stylos spéciaux pour n’y aller qu’une fois, et bloquer tout mon dimanche après-midi si je m’ennuie, ça me tente moyen.',
        b('Which response resolves supply cost, schedule worry, and fun value with idiomatic C1 poise?', 'Quelle réponse résout dépense, crainte d’ennui et plaisir avec aisance C1 ?'),
        [
          b('Justement, tu ne dépenses pas un sou en matériel puisqu’ils prêtent carnet et stylos au départ, et à douze euros avec thé et viennoiseries maison inclus, on fait vraiment d’une pierre deux coups : zéro engagement et un super goûter au parc !', 'Justement, tu ne dépenses pas un sou en matériel puisqu’ils prêtent carnet et stylos au départ, et à douze euros avec thé et viennoiseries maison inclus, on fait vraiment d’une pierre deux coups : zéro engagement et un super goûter au parc !'),
          b('Arrête de te plaindre pour douze euros et achète-toi un carnet neuf tout de suite.', 'Arrête de te plaindre pour douze euros et achète-toi un carnet neuf tout de suite.'),
          b('Si tu t’ennuies au bout de dix minutes, tu n’as qu’à dormir sur le banc du parc.', 'Si tu t’ennuies au bout de dix minutes, tu n’as qu’à dormir sur le banc du parc.'),
          b('C’est dommage, car le dimanche après-midi de quatorze heures trente à dix-sept heures est fixe.', 'C’est dommage, car le dimanche après-midi de quatorze heures trente à dix-sept heures est fixe.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Uses loaned kit (« pas un sou en matériel ») + « d’une pierre deux coups » linking single-session freedom with café pastries and park air.', 'Rassure sur le prêt gratuit puis place « d’une pierre deux coups » autour de la sortie sans abonnement et du goûter inclus.'),
        },
      ),
      mc(
        P.best,
        [
          b('Avoue quand même que si le premier dessin est raté, il te restera toujours les viennoiseries maison pour te consoler : c’est sans doute pas la mer à boire !', 'Avoue quand même que si le premier dessin est raté, il te restera toujours les viennoiseries maison pour te consoler : c’est sans doute pas la mer à boire !'),
          b('Premier avantage : prêt gratuit ; deuxième avantage : absence de note ; en conclusion, viens.', 'Premier avantage : prêt gratuit ; deuxième avantage : absence de note ; en conclusion, viens.'),
          b('Comme dit l’adage, qui sème le vent récolte la tempête au café du dimanche après-midi.', 'Comme dit l’adage, qui sème le vent récolte la tempête au café du dimanche après-midi.'),
          b('Franchement t’es trop relou de refuser douze balles pour dessiner deux heures.', 'Franchement t’es trop relou de refuser douze balles pour dessiner deux heures.'),
        ],
        {
          timer: 30,
          fr: 'Quelle réplique reflète le meilleur équilibre C1 entre humour fin, idiome naturel et bon registre ?',
          explain: b('Warmly playful (« il te restera toujours les viennoiseries »), natural connector (« Avoue quand même »), and accurate idiom (« pas la mer à boire ») without crude slang.', 'Allie sourire amical, connecteur vivant et idiome juste sans tomber dans la vulgarité ni le ton scolaire.'),
        },
      ),
      gap(
        P.completeText,
        'Blague à ___ , comme ils prêtent le matériel et qu’il n’y a ___ abonnement, on coupe la ___ en deux : on tente une seule séance dimanche.',
        [['part'], ['aucun'], ['poire']],
        {
          choices: [
            ['part', 'côté', 'main'],
            ['aucun', 'toujours', 'souvent'],
            ['poire', 'pomme', 'table'],
          ],
          explain: b('« Blague à part », « aucun abonnement », and compromise idiom « couper la poire en deux ».', 'Tournures exactes : « blague à part », « aucun abonnement » et « couper la poire en deux ».'),
        },
      ),
      ord(
        P.order,
        'Entre nous , jeter son trait au café sans aucune pression reste la meilleure façon de briser la glace .',
        {
          tr: b('Between us, sketching loosely at a café without any pressure remains the best way to break the ice.', 'Entre nous, jeter son trait au café sans aucune pression reste la meilleure façon de briser la glace.'),
          extra: ['jamais'],
          explain: b('Friendly opener « Entre nous , » + infinitive subject + idiomatic ending « de briser la glace . ».', 'Ouverture complice suivie du sujet infinitif et de l’expression « briser la glace ».'),
        },
      ),
      conj(
        'se laisser tenter',
        b('Present tense (idiomatic verb for giving in playfully to a good idea)', 'Présent (tournure idiomatique : céder avec plaisir à une envie)'),
        [
          ['je', 'me laisse tenter'],
          ['tu', 'te laisses tenter'],
          ['il / elle', 'se laisse tenter'],
          ['nous', 'nous laissons tenter'],
          ['vous', 'vous laissez tenter'],
          ['ils / elles', 'se laissent tenter'],
        ],
        {
          given: [0, 3],
          explain: b('« Allez, laisse-toi tenter juste pour un dimanche, et tu jugeras ensuite ! »', 'Très fréquent en persuasion amicale : « tu te laisses tenter pour une fois ? ».'),
        },
      ),
      dict(
        'Tu verras, l’appétit vient en mangeant dès qu’on pose le premier trait autour d’un bon thé.',
        {
          voice: 'f',
          hint: b('Watch future « Tu verras » (double r) and singular « l’appétit ».', 'Attention au futur « Tu verras » (deux r) et à l’orthographe de « l’appétit ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Role-Play: Persuading Antoine (C1)', 'Jeu de rôle noté TEF EO-B : convaincre Antoine (C1)'),
        b('Win over skeptical Antoine with self-deprecating warmth, natural idioms, and zero-pressure Plan C comfort.', 'Ralliez Antoine avec autodérision, chaleur amicale et tournures idiomatiques justes sur l’atelier carnet urbain.'),
        [['Vous', 'f'], ['Antoine', 'm']],
        [
          [0, { options: ['Dis Antoine, toi qui dis toujours qu’on ne fait rien de créatif le dimanche à part traîner en jogging, j’ai repéré une sortie dessin au café et au parc sans aucun besoin de talent.', 'Antoine, lis cette annonce : Club Carnet de Voyage, dimanche 14 h 30 à 17 h, douze euros.', 'Tu dois apprendre à dessiner correctement dès dimanche après-midi pour progresser.'], explain: b('Hooks playfully on his own Sunday complaint and removes talent anxiety immediately.', 'Reprend avec humour sa remarque sur les dimanches passifs et lève d’emblée la peur du talent.') }],
          [1, 'Haha, moi au dessin ? Entre nous, même mes bonshommes bâtons ont l’air tordus, je vais être la risée de toute la table.', 'Haha, me drawing? Between us, even my stick figures look crooked; I will be the laughingstock of the whole table.'],
          [0, { options: ['Oh là là, tu n’as pas vu mes chefs-d’œuvre cubistes involontaires non plus ! Blague à part, ils précisent bien zéro jugement ni note, et tout le groupe vient juste s’amuser au trait libre.', 'Arrête d’exagérer, personne ne rit jamais de bonshommes bâtons tordus.', 'C’est écrit dans l’annonce que le niveau débutant est accepté sans souci.'], explain: b('Shares a funny self-deprecating label (« chefs-d’œuvre cubistes involontaires ») then reassures cleanly with « Blague à part ».', 'Rit de ses propres gribouillis avant de rassurer sur le zéro jugement avec « Blague à part ». ') }],
          [1, 'D’accord pour le côté détendu, mais je n’ai ni carnet ni feutres chez moi, et je n’ai pas envie d’investir dans du matériel cher ou un abonnement.', 'Okay for the relaxed vibe, yet I have neither a sketchbook nor markers at home, and I do not want to invest in pricey gear or a membership.'],
          [0, { options: ['Justement, tu ne risques rien du tout : ils prêtent carnet et stylos dès la première fois, il n’y a aucun abonnement, et pour douze euros tu as même le thé et les viennoiseries maison inclus. Avoue qu’on fait d’une pierre deux coups : on tente juste ce dimanche ?', 'Tant pis alors, reste chez toi devant une série si douze euros te bloquent encore.', 'Si tu aimes le dessin ensuite, il faudra bien que tu achètes des stylos chers un jour.'], explain: b('Solves supplies + subscription fear directly, links 12 € with included tea/pastries via « d’une pierre deux coups », and invites smoothly.', 'Répond par le prêt complet, l’absence d’abonnement et le clin d’œil « d’une pierre deux coups » sur le goûter.') }],
          [1, 'Bon, si on me prête le stylo, qu’il y a des viennoiseries pour me consoler de mes bonshommes tordus et zéro engagement derrière, qui ne tente rien n’a rien : j’en suis dimanche !', 'Alright, if they lend me the pen, there are pastries to comfort me over my crooked stick figures, and zero lock-in afterward, nothing ventured nothing gained: count me in Sunday!'],
        ],
        false,
      ),
      say(
        'Parfait, laisse-toi tenter pour ce dimanche sans prise de tête : au pire on aura partagé un super thé chaud, et au mieux tu te découvriras une âme d’artiste !',
        b('Perfect, let yourself try it this Sunday with zero fuss: at worst we will have shared a great hot tea, and at best you will discover an artist’s soul!', 'Parfait, laisse-toi tenter pour ce dimanche sans prise de tête : au pire on aura partagé un super thé chaud, et au mieux tu te découvriras une âme d’artiste !'),
        { tip: b('Deliver "au pire… et au mieux…" with warm smiling contrast: pure C1 poise and charm.', 'Faites ressortir le contraste souriant entre « au pire » et « au mieux » pour finir avec brio.') },
      ),
    ],
    [
      b('Balance self-deprecation, gentle teasing of excuses, and sincere « Blague à part » reassurance.', 'Équilibrez autodérision, taquinerie légère sur les excuses et réassurance sincère (« Blague à part »).'),
      b('Let idioms like « d’une pierre deux coups » and « couper la poire en deux » emerge naturally from real perks.', 'Laissez les idiomes surgir des vrais avantages du document sans jamais les plaquer de force.'),
      b('Close with human warmth (« au pire… au mieux… ») so the recorded rater hears genuine spontaneity.', 'Concluez avec chaleur (« au pire… au mieux… ») pour faire entendre au double jury un naturel authentique.'),
    ],
    [
      ['un trait libre', b('freehand / loose sketching style', 'dessin spontané sans règle ni modèle rigide')],
      ['être la risée de…', b('to be the laughingstock of…', 'craindre que tout le monde se moque de soi')],
      ['sans prise de tête', b('fuss-free / zero stress', 'détendu, sans complication ni pression')],
      ['se consoler de…', b('to console oneself for…', 'trouver une compensation agréable à un petit échec')],
      ['se découvrir une âme de…', b('to discover an inner …', 'révéler un goût ou talent inattendu')],
    ],
  ),
];

export default lessons;

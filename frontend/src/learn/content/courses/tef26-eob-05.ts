import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for TEF Expression Orale Section B at B2 level on digital detox, screen-free events, wellness clubs, and healthy habit apps. Learn to pitch community wellness swaps and unplugged retreats to a skeptical friend in informal tu without sounding preachy or dogmatic. Counter "my boss messages me on weekends", FOMO, and "I am not sporty" objections with grounded, practical B2 persuasion.',
    'Préparez la section B de l’expression orale du TEF au niveau B2 autour de la déconnexion numérique, des applis de sobriété digitale et des clubs de bien-être. Apprenez à défendre une pause sans écran ou un atelier collectif auprès d’un ami sceptique en tutoiement, sans jamais adopter un ton moralisateur. Répondez aux objections sur la disponibilité au travail, la peur de rater des nouvelles ou la crainte de manquer de niveau sportif.',
  ),
  outcomes: [
    b('Pitch digital-detox events and apps casually without lecturing your friend about screen time', 'Présenter un atelier déconnecté ou une appli de bien-être sans faire la morale à son ami'),
    b('Defuse work-availability anxiety (« What if my manager calls? ») with realistic safety boundaries', 'Désamorcer la peur de manquer un appel professionnel grâce à des garde-fous réalistes'),
    b('Turn FOMO and « wellness sounds cheesy » skepticism into concrete shared curiosity', 'Transformer la peur de rater quelque chose et les préjugés en envie concrète d’essayer'),
    b('Guide a multi-turn tu role-play on wellness retreats from initial refusal to mutual compromise', 'Mener un jeu de rôle complet en tutoiement jusqu’à un compromis concret et accepté'),
  ],
};

const DOC_AD_DIMANCHE_SANS_ECRAN: Doc = {
  look: 'ad',
  title: b('Annonce : Dimanches Débranchés - Parc Lafontaine', 'Annonce : Dimanches Débranchés - Parc Lafontaine'),
  text: 'DIMANCHES DÉBRANCHÉS AU PARC LAFONTAINE (MONTRÉAL)\nDe 9 h 30 à 12 h 30 : marche douce, lecture libre et café-discussion sans téléphone.\n• Casier sécurisé surveillé à l’entrée (numéro d’urgence familial conservé par l’accueil)\n• Zéro discours culpabilisant : on profite simplement d’une matinée au calme\n• Contribution libre sur place, boisson chaude offerte.',
};

const DOC_PAGE_APPLI_SOMMEIL: Doc = {
  look: 'page',
  title: b('Présentation : Application Pause Claire', 'Présentation : Application Pause Claire'),
  text: 'PAUSE CLAIRE - APPLI CITOYENNE DÉVELOPPÉE À TOULOUSE\nReprenez la main sur votre attention sans supprimer vos outils utiles.\n• Mode soirée : filtre uniquement les réseaux sociaux tout en laissant passer appels et SMS pro urgents\n• Défi amical en binôme pour comparer son temps de sommeil retrouvé\n• Sans publicité ni revente de données : version complète gratuite trente jours.',
};

const DOC_ARTICLE_HYPERCONNEXION: Doc = {
  look: 'article',
  title: b('Chronique travail : Couper deux heures le soir', 'Chronique travail : Couper deux heures le soir'),
  source: b('Revue Santé & Travail', 'Revue Santé & Travail'),
  text: 'POURQUOI RÉPONDRE AUX COURRIELS À 22 H NUIT À LA CONCENTRATION\nSelon une étude menée auprès de salariés européens et québécois, consulter ses messages tard le soir fragmente le sommeil et augmente les erreurs dès le lendemain matin. Instaurer une coupure claire entre 20 h et le réveil améliore la réactivité au travail sans baisser la disponibilité en journée.',
};

const DOC_AD_CLUB_MARCHE_BIENETRE: Doc = {
  look: 'ad',
  title: b('Club local : Respire & Bouge Genève', 'Club local : Respire & Bouge Genève'),
  text: 'CLUB RESPIRE & BOUGE - QUARTIER DES EAUX-VIVES, GENÈVE\nMarche active le long du lac et étirements doux le mercredi à 18 h 30.\n• Aucun niveau sportif exigé : deux allures au choix, zéro chrono ni compétition\n• Bâtons de marche prêtés gratuitement pour les trois premières séances\n• Première séance découverte offerte, puis inscription au mois sans engagement.',
};

const DOC_EXAM_RETRAITE_NUMERIQUE: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Week-end Parenthèse Sans Wi-Fi', 'Annonce type TEF : Week-end Parenthèse Sans Wi-Fi'),
  text: 'WEEK-END PARENTHÈSE SANS WI-FI - GÎTE DES LAURENTIDES\nDu samedi 10 h au dimanche 16 h : cuisine collective, balade accessible en forêt et jeux de société.\n• Coffre d’accueil sécurisé pour les téléphones + ligne fixe disponible en cas d’urgence familiale ou pro\n• Tarif duo réduit si vous venez avec un ami (repas végétariens ou classiques au choix)\n• Objectif détente simple : pas de méditation imposée ni de réveil à l’aube.',
};

const C = 'tef26-eob-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-05-l1-pitch-detox-without-preaching', 'tef26-eob-05-l1-proposer-deconnexion-sans-lecon'],
    b('Pitching digital detox without sounding preachy', 'Proposer une pause sans écran sans faire la morale'),
    b('Frame screen-free mornings and wellness swaps as refreshing breaks for your friend rather than moral lectures.', 'Présenter un atelier sans écran comme une bouffée d’air concrète plutôt que comme une leçon de morale.'),
    [
      b('Contrast preachy screen-time lecturing with friendly curiosity-driven pitching', 'Distinguer un ton moralisateur d’une invitation amicale et curieuse'),
      b('Summarize a local screen-free event in tu without quoting the poster word for word', 'Résumer un événement déconnecté en tutoiement sans lire l’affiche littéralement'),
      b('Use grounded B2 expressions for mental breathing room and screen fatigue', 'Employer des tournures B2 naturelles pour parler de fatigue numérique et de détente'),
    ],
    12,
    [
      exam(
        b('TEF Section B Tone Rule: Friend, Never Preacher', 'Règle de ton en section B : ami complice, jamais donneur de leçons'),
        b(
          'Topics like digital detox, sleep, or wellness easily trap candidates into lecturing (*"Tu passes trop de temps sur ton téléphone, c’est mauvais pour toi !"*). In TEF **Section B**, examiners penalize preachy or parental tones. Sound like an **equal friend** sharing a cool break because you noticed your friend looks exhausted lately.',
          'Les sujets de déconnexion ou de bien-être poussent souvent à moraliser (*"Tu es accro à ton écran, c’est mauvais pour ta santé !"*). En **section B**, ce ton paternaliste fait perdre des points. Parlez en **ami égal** qui partage un bon plan léger parce qu’il voit son proche fatigué.',
        ),
      ),
      card(
        b('How to pitch a screen-free morning naturally', 'Présenter une matinée sans écran avec naturel'),
        b(
          'Lead with sensory relief and shared fun (coffee, walking, chatting) rather than banning phones:',
          'Mettez en avant le plaisir du moment partagé (café, marche, vraie discussion) plutôt que l’interdiction du téléphone :',
        ),
        {
          ex: [
            ['Dis, comme tu me disais que tu n’arrives plus à décrocher le week-end, j’ai repéré un truc chouette au parc.', b('Hey, since you told me you cannot switch off on weekends anymore, I spotted something neat at the park.', 'Part d’une plainte récente de l’ami sans le juger.')],
            ['C’est juste trois heures le dimanche matin : on marche tranquille, on lit au soleil et le café est offert.', b('It is just three hours on Sunday morning: an easy walk, reading in the sun, and free coffee.', 'Décrit le bénéfice positif concret.')],
            ['Zéro discours moralisateur, tu laisses juste ton téléphone au casier si ça te tente d’essayer avec moi.', b('Zero lecturing, you just leave your phone in a locker if you feel like trying with me.', 'Désamorce la crainte d’une ambiance rigide ou culpabilisante.')],
          ],
        },
      ),
      flash(
        b('Natural B2 words for unplugging & mental rest', 'Lexique B2 de la déconnexion sans cliché'),
        [
          ['décrocher du boulot', b('to switch off from work', 'cesser de penser au travail pendant son temps libre')],
          ['avoir le cerveau saturé', b('to have an overloaded brain', 'se sentir épuisé par trop d’informations et d’écrans')],
          ['sans discours culpabilisant', b('with zero guilt-tripping', 'sans faire de reproches ni juger les habitudes')],
          ['recharger les batteries', b('to recharge one’s batteries', 'retrouver de l’énergie calmement')],
          ['à contribution libre', b('pay-what-you-can / voluntary contribution', 'chacun donne selon ses moyens sans tarif fixe')],
          ['se changer les idées', b('to take one’s mind off things', 'sortir du quotidien pour penser à autre chose')],
        ],
      ),
      doc(
        DOC_AD_DIMANCHE_SANS_ECRAN,
        b('Your friend Julie complains her weekends feel like an endless scroll, yet hates strict wellness rules. Which two details from the Montréal flyer belong in your pitch?', 'Votre amie Julie trouve qu’elle passe ses week-ends sur son téléphone, mais déteste les règles strictes. Quels deux éléments de l’affiche choisir ?'),
        [
          b('It lasts only Sunday morning with free coffee and zero guilt-tripping, plus a supervised locker keeping an emergency contact.', 'Cela dure seulement le dimanche matin avec café offert et zéro discours culpabilisant, plus un casier gardant un numéro d’urgence.'),
          b('She has to throw her phone away forever and read poetry aloud for six hours.', 'Elle doit abandonner son téléphone pour toujours et lire de la poésie à voix haute pendant six heures.'),
          b('It costs eighty dollars upfront and forbids any talking during the morning.', 'Cela coûte quatre-vingts dollars à l’avance et interdit de parler toute la matinée.'),
          b('Reading the address Parc Lafontaine and exact clock times line by line without explaining why she would enjoy it.', 'Lire Parc Lafontaine et les horaires ligne par ligne sans montrer ce qui lui plairait.'),
        ],
        {
          timer: 40,
          explain: b('Highlights the relaxed 3-hour format, free coffee, zero lecturing, and safety contact instead of strict deprivation.', 'Met en valeur le format court et convivial, l’absence de culpabilisation et le contact d’urgence sécurisé.'),
        },
      ),
      hear(
        'Franchement, je ne suis pas du tout fan des trucs de détox où des inconnus te font la morale sur ton temps d’écran comme si on était à l’école.',
        b('How should you answer this friend’s skepticism?', 'Comment répondre à ce scepticisme ?'),
        [
          b('Moi non plus je n’aime pas les leçons de morale ! Justement là-bas c’est tout l’inverse : juste une balade au parc, un bon café et zéro discours culpabilisant.', 'Moi non plus je n’aime pas les leçons de morale ! Justement là-bas c’est tout l’inverse : juste une balade au parc, un bon café et zéro discours culpabilisant.'),
          b('Tu as tort, quelqu’un doit bien t’expliquer que les écrans détruisent ta santé mentale.', 'Tu as tort, quelqu’un doit bien t’expliquer que les écrans détruisent ta santé mentale.'),
          b('Alors ne pose plus de questions, tu as déjà l’information sur le casier à l’entrée.', 'Alors ne pose plus de questions, tu as déjà l’information sur le casier à l’entrée.'),
          b('Si vous n’aimez pas ça, vous pouvez toujours acheter un autre téléphone plus moderne.', 'Si vous n’aimez pas ça, vous pouvez toujours acheter un autre téléphone plus moderne.'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Aligns with her dislike of lecturing (« Moi non plus… ») and pivots to the easygoing reality of walking and coffee.', 'Rejoint son avis contre le ton moralisateur puis recadre sur la balade simple et conviviale.'),
        },
      ),
      mc(
        P.best,
        [
          b('Je ne te dis pas de jeter ton téléphone, juste de souffler trois heures au soleil avec un café.', 'Je ne te dis pas de jeter ton téléphone, juste de souffler trois heures au soleil avec un café.'),
          b('Tu es vraiment trop accro à ton smartphone et il faut absolument te soigner dimanche.', 'Tu es vraiment trop accro à ton smartphone et il faut absolument te soigner dimanche.'),
          b('Tout le monde sait que les réseaux sociaux rendent les gens paresseux et stressés.', 'Tout le monde sait que les réseaux sociaux rendent les gens paresseux et stressés.'),
          b('Je vais te lire le règlement complet des Dimanches Débranchés avant que tu répondes.', 'Je vais te lire le règlement complet des Dimanches Débranchés avant que tu répondes.'),
        ],
        {
          fr: 'Quelle phrase évite le ton moralisateur tout en donnant envie d’essayer ?',
          explain: b('« Je ne te dis pas de jeter ton téléphone, juste de souffler… » respects autonomy and highlights pleasure over guilt.', 'Évite tout reproche en proposant simplement une respiration agréable au soleil.'),
        },
      ),
      pairs(
        P.match,
        [
          ['couper les écrans un moment', b('to step away from screens briefly', 'faire une pause sans téléphone ni ordinateur')],
          ['éviter le ton moralisateur', b('to avoid sounding preachy', 'parler en égal sans juger ni faire la leçon')],
          ['laisser le téléphone au casier', b('to leave one’s phone in a locker', 'déposer son appareil en lieu sûr à l’entrée')],
          ['souffler un peu', b('to catch a breather', 'relâcher la pression pendant quelques heures')],
          ['en cas d’urgence', b('in case of emergency', 'si une situation grave demande d’être joint vite')],
        ],
      ),
      gap(
        P.completeText,
        'Je ne veux surtout pas te faire la ___ , mais je trouve que ce serait chouette de ___ trois heures au parc ___ téléphone dimanche matin.',
        [['morale'], ['souffler'], ['sans']],
        {
          choices: [
            ['morale', 'guerre', 'facture'],
            ['souffler', 'courir', 'payer'],
            ['sans', 'contre', 'entre'],
          ],
          explain: b('« Faire la morale » (to lecture), « souffler » (to take a breather), and « sans téléphone ».', 'Formules clés : « te faire la morale », « souffler trois heures » et « sans téléphone ».'),
        },
      ),
      ord(
        P.order,
        'Justement , on profite juste du parc sans aucun discours culpabilisant sur les écrans .',
        {
          tr: b('Actually, we just enjoy the park without any guilt-tripping speech about screens.', 'Justement, on profite juste du parc sans aucun discours culpabilisant sur les écrans.'),
          extra: ['interdit'],
          explain: b('Pivot « Justement , » + relaxed subject « on profite juste du parc » + reassurance « sans aucun discours culpabilisant… ».', 'Ouverture « Justement , », puis l’activité simple « on profite juste du parc » et l’assurance finale.'),
        },
      ),
      conj(
        'déconnecter',
        b('Present tense (everyday verb for unplugging from devices or work)', 'Présent (verbe clé pour parler de coupure numérique)'),
        [
          ['je', 'déconnecte'],
          ['tu', 'déconnectes'],
          ['il / elle', 'déconnecte'],
          ['nous', 'déconnectons'],
          ['vous', 'déconnectez'],
          ['ils / elles', 'déconnectent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: used both intransitively (« Tu déconnectes trois heures ») and reflexively (« On se déconnecte du boulot »).', 'Verbe régulier en -er, employé seul (« tu déconnectes ») ou à la forme pronominale (« on se déconnecte »).'),
        },
      ),
      say(
        'Écoute, loin des discours moralisateurs, on laisse juste nos téléphones trois heures au casier dimanche matin pour marcher au parc et boire un café tranquilles.',
        b('Listen, far from any preachy speeches, we just leave our phones in the locker for three hours Sunday morning to walk in the park and have coffee peacefully.', 'Écoute, loin des discours moralisateurs, on laisse juste nos téléphones trois heures au casier dimanche matin pour marcher au parc et boire un café tranquilles.'),
        { tip: b('Sound casual and inviting on "boire un café tranquilles", never robotic or strict.', 'Gardez un ton détendu et amical, comme pour proposer une simple balade entre amis.') },
      ),
    ],
    [
      b('Drop the word « addiction » or scolding tone; pitch digital detox as pleasure, fresh air, and calm.', 'Évitez le vocabulaire moralisateur ; présentez la pause comme un vrai moment de plaisir et de respiration.'),
      b('Highlight practical safety nets like lockers with emergency contact numbers right away.', 'Rassurez tout de suite sur le casier sécurisé et le numéro d’urgence.'),
      b('Agree when your friend criticizes cheesy wellness stereotypes (« Moi non plus j’aime pas la morale ! »).', 'Rejoignez votre ami s’il critique les clichés pour mieux le surprendre avec un format simple.'),
    ],
    [
      ['faire la morale à quelqu’un', b('to lecture / preach to someone', 'critiquer quelqu’un en se plaçant au-dessus de lui')],
      ['souffler un peu', b('to take a breather', 'relâcher la fatigue mentale du quotidien')],
      ['un casier sécurisé', b('a secure locker', 'coffre fermé pour déposer ses affaires en confiance')],
      ['à contribution libre', b('pay-what-you-want', 'participation financière libre sans tarif imposé')],
      ['se changer les idées', b('to get a change of scenery / clear one’s head', 'sortir de ses soucis habituels')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-05-l2-work-dependency-excuses', 'tef26-eob-05-l2-peur-manquer-appel-pro'],
    b('Reframing work-dependency & "always on call" fears', 'Désamorcer la peur de rater un appel professionnel'),
    b('Tackle the classic "What if my manager or family needs me?" objection using smart app filters and nuanced boundaries.', 'Répondre à l’excuse « Et si mon chef ou ma famille m’appelle ? » grâce aux filtres intelligents et limites réalistes.'),
    [
      b('Spot the trap of suggesting complete isolation to an anxious colleague or parent', 'Éviter le piège de proposer une coupure totale aveugle à un ami anxieux'),
      b('Explain selective notification filters so urgent work or family calls still get through', 'Expliquer les filtres sélectifs qui laissent passer les vrais appels urgents'),
      b('Contrast smart digital boundaries with rigid all-or-nothing rules', 'Opposer la sobriété numérique souple au tout-ou-rien irréaliste'),
    ],
    12,
    [
      trap(
        b('Exam Trap: Pushing "100% unreachable" on a worried friend', 'Piège d’examen : imposer d’être « 100 % injoignable »'),
        b(
          'If your friend says *"Je ne peux pas couper mon téléphone, mon chef ou mes parents peuvent avoir une urgence"*, insisting *"Éteins tout complètement, le travail peut attendre !"* makes you sound naive and stubborn. Instead, show how modern **selective filters** keep **urgent calls active** while silencing noisy feeds.',
          'Quand votre ami répond *"Je dois rester joignable pour mon chef ou mes parents"*, lui répliquer *"Éteins tout complètement !"* paraît naïf et borné. Montrez plutôt comment un **filtre sélectif** bloque le bruit inutile tout en **laissant passer les vraies urgences**.',
        ),
      ),
      tip(
        b('Filter the noise, keep the essential', 'Filtrer le bruit, garder l’essentiel'),
        b(
          'Use selective boundary language so your friend feels **safer, not exposed**: *L’appli ne te coupe pas du monde : elle bloque juste les réseaux le soir tout en laissant passer tes appels prioritaires.*',
          'Formulez la limite comme une protection intelligente : *L’appli ne te coupe pas du monde : elle bloque uniquement les réseaux le soir tout en laissant passer les appels importants.*',
        ),
      ),
      flash(
        b('B2 phrases for smart digital boundaries', 'Tournures B2 pour des limites numériques souples'),
        [
          ['rester joignable en cas d’urgence', b('to stay reachable in an emergency', 'pouvoir être contacté uniquement si c’est vraiment grave')],
          ['filtrer les notifications', b('to filter notifications', 'trier les alertes utiles des distractions continues')],
          ['faire la part des choses', b('to separate what matters from noise', 'distinguer l’essentiel du superflu')],
          ['être sollicité en continu', b('to be constantly pinged / contacted', 'recevoir des messages sans répit')],
          ['sans revente de données', b('with no data resale', 'respect de la vie privée garanti')],
          ['un défi amical en binôme', b('a friendly buddy challenge', 'se motiver à deux sans esprit de compétition lourde')],
        ],
      ),
      doc(
        DOC_PAGE_APPLI_SOMMEIL,
        b('Your friend Maxime refuses any screen-blocker app because he must stay reachable for urgent client calls and hates invasive ads. Which two points from Pause Claire solve both concerns?', 'Votre ami Maxime refuse les applis bloqueuses car il doit recevoir les appels clients urgents et déteste la pub. Quels deux points de Pause Claire répondent exactement ?'),
        [
          b('It filters only social networks at night while allowing urgent calls/texts, and has zero ads or data resale.', 'Elle filtre uniquement les réseaux sociaux le soir en laissant passer appels et SMS pro urgents, sans publicité ni revente de données.'),
          b('It permanently deletes all messaging contacts and charges after the first three days.', 'Elle supprime tous ses contacts professionnels et devient payante dès le troisième jour.'),
          b('It posts his private sleep hours publicly on social media every morning.', 'Elle publie automatiquement ses heures de sommeil sur les réseaux sociaux chaque matin.'),
          b('It is a hardware phone case sold only inside Toulouse stores.', 'C’est une coque de téléphone vendue uniquement dans les boutiques de Toulouse.'),
        ],
        {
          timer: 40,
          explain: b('Mode soirée filters social feeds without blocking urgent pro calls/SMS, and guarantees no ads or data resale.', 'Le mode soirée trie sans bloquer les appels urgents, et garantit zéro pub ni revente de données.'),
        },
      ),
      hear(
        'Le problème avec ces applis de bien-être, c’est que si je bloque mon téléphone à vingt heures, je risque de rater un appel important d’un client ou de ma famille.',
        b('Which response resolves Maxime’s concern with B2 accuracy?', 'Quelle réponse lève l’inquiétude de Maxime avec justesse au niveau B2 ?'),
        [
          b('Justement, cette appli ne coupe pas tes appels importants : elle bloque seulement les réseaux sociaux le soir pour que tu gardes l’esprit tranquille tout en restant joignable.', 'Justement, cette appli ne coupe pas tes appels importants : elle bloque seulement les réseaux sociaux le soir pour que tu gardes l’esprit tranquille tout en restant joignable.'),
          b('De toute façon, tes clients et ta famille peuvent bien attendre lundi matin sans te déranger.', 'De toute façon, tes clients et ta famille peuvent bien attendre lundi matin sans te déranger.'),
          b('Il faut que tu achètes un deuxième téléphone professionnel pour le laisser au bureau.', 'Il faut que tu achètes un deuxième téléphone professionnel pour le laisser au bureau.'),
          b('Cette appli vient de Toulouse et elle coûte très cher après un mois complet.', 'Cette appli vient de Toulouse et elle coûte très cher après un mois complet.'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Clarifies selective filtering (social media off, urgent calls/SMS on) so he retains full peace of mind.', 'Explique le tri intelligent : réseaux bloqués, appels urgents maintenus, donc sérénité sans risque.'),
        },
      ),
      mc(
        P.best,
        [
          b('En pratique, tu ne deviens pas injoignable : tu fais juste le tri entre les vraies urgences et le bruit inutile.', 'En pratique, tu ne deviens pas injoignable : tu fais juste le tri entre les vraies urgences et le bruit inutile.'),
          b('Si tu as peur de rater un appel, c’est que tu es trop faible devant ton patron.', 'Si tu as peur de rater un appel, c’est que tu es trop faible devant ton patron.'),
          b('Coupe tout internet chez toi tous les soirs dès dix-huit heures sans prévenir personne.', 'Coupe tout internet chez toi tous les soirs dès dix-huit heures sans prévenir personne.'),
          b('L’application vérifie tes messages privés pour savoir qui a le droit de t’écrire.', 'L’application vérifie tes messages privés pour savoir qui a le droit de t’écrire.'),
        ],
        {
          fr: 'Quelle reformulation distingue le mieux « rester joignable » et « être distrait » ?',
          explain: b('« En pratique, tu ne deviens pas injoignable : tu fais juste le tri… » reframes cleanly without dismissing responsibility.', 'Reformulation claire : distinction nette entre vraies urgences et bruit numérique inutile.'),
        },
      ),
      sort(
        b('Sort each point into Smart Flexible Boundary vs Unrealistic Extreme.', 'Classez : Limite numérique réaliste ou Exigence extrême irréaliste.'),
        [b('Smart flexible boundary', 'Limite réaliste et souple'), b('Unrealistic extreme', 'Exigence extrême à éviter')],
        [
          ['Laisser passer les appels prioritaires tout en bloquant les réseaux le soir', 0],
          ['Jeter son smartphone et interdire tout SMS familial le week-end', 1],
          ['Tester la version complète gratuite pendant trente jours sans pub', 0],
          ['Changer de métier demain si ton chef t’envoie un message le soir', 1],
          ['Faire un défi léger en binôme pour comparer son temps de sommeil', 0],
          ['Supprimer tous ses comptes professionnels sans prévenir ses clients', 1],
        ],
      ),
      gap(
        P.completeText,
        'Ne t’inquiète pas, tu restes ___ pour les urgences : l’outil filtre ___ les réseaux sociaux le soir, sans ___ tes données.',
        [['joignable'], ['uniquement'], ['revendre']],
        {
          choices: [
            ['joignable', 'invisible', 'fermé'],
            ['uniquement', 'jamais', 'rarement'],
            ['revendre', 'payer', 'couper'],
          ],
          explain: b('« Tu restes joignable » + « filtre uniquement les réseaux » + « sans revendre tes données ».', 'Mots exacts : « joignable », « uniquement » et « revendre ».'),
        },
      ),
      ord(
        P.order,
        'Cette appli filtre les notifications inutiles tout en laissant passer les appels urgents .',
        {
          tr: b('This app filters useless notifications while letting urgent calls through.', 'Cette appli filtre les notifications inutiles tout en laissant passer les appels urgents.'),
          extra: ['jamais'],
          explain: b('Main clause « Cette appli filtre les notifications inutiles » + simultaneous connector « tout en laissant passer les appels urgents . ».', 'Proposition principale suivie de la structure B2 « tout en + gérondif » (« tout en laissant passer… »).'),
        },
      ),
      conj(
        'couper',
        b('Present tense (everyday verb for switching off notifications / screens)', 'Présent (verbe fréquent pour parler de coupure d’alertes)'),
        [
          ['je', 'coupe'],
          ['tu', 'coupes'],
          ['il / elle', 'coupe'],
          ['nous', 'coupons'],
          ['vous', 'coupez'],
          ['ils / elles', 'coupent'],
        ],
        {
          given: [0, 4],
          explain: b('Regular -er verb: « Quand tu coupes les alertes à 21 h, tu dors beaucoup mieux. »', 'Verbe régulier en -er : « tu coupes les alertes », « ils coupent leur écran ».'),
        },
      ),
      say(
        'En pratique, tu ne deviens pas injoignable : tu laisses passer tes appels importants tout en bloquant les notifications qui fatiguent le cerveau le soir.',
        b('In practice, you do not become unreachable: you let your important calls through while blocking the notifications that tire your brain at night.', 'En pratique, tu ne deviens pas injoignable : tu laisses passer tes appels importants tout en bloquant les notifications qui fatiguent le cerveau le soir.'),
        { tip: b('Deliver "tout en bloquant" smoothly to show B2 grammatical control aloud.', 'Articulez bien « tout en bloquant » pour valoriser cette structure B2 à l’oral.') },
      ),
    ],
    [
      b('Never demand total disconnect when a friend fears emergencies; highlight selective call filtering.', 'N’imposez jamais la coupure absolue face à la peur d’une urgence ; expliquez le filtrage sélectif.'),
      b('Use « tout en + participe présent » (« tout en laissant passer… ») to express simultaneous balance at B2.', 'Utilisez « tout en laissant passer… » pour montrer deux actions simultanées avec fluidité B2.'),
      b('Reassure privacy-conscious friends with explicit ad facts (« sans publicité ni revente de données »).', 'Mettez en avant les garanties de confidentialité (« zéro pub, zéro revente de données »).'),
    ],
    [
      ['rester joignable', b('to stay reachable', 'pouvoir répondre si quelqu’un a vraiment besoin de nous')],
      ['tout en laissant passer…', b('while still letting … through', 'gérondif montrant qu’on conserve l’essentiel')],
      ['faire le tri', b('to sort / filter out', 'séparer l’utile de l’inutile')],
      ['la revente de données', b('data resale', 'vente des informations personnelles à des entreprises')],
      ['être sollicité en continu', b('to be constantly pinged / called upon', 'recevoir des demandes sans arrêt')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-05-l3-defending-evening-boundaries', 'tef26-eob-05-l3-jeu-de-role-soiree-et-sommeil'],
    b('Role-play: turning evening fatigue into better focus', 'Jeu de rôle : transformer la coupure du soir en efficacité'),
    b('Practice a realistic Section B conversation where your friend insists checking late emails makes them more productive.', 'S’entraîner dans un échange réaliste où votre ami pense qu’être joignable à 22 h le rend plus efficace.'),
    [
      b('Use study evidence naturally in tu without sounding like a textbook professor', 'Citer un constat d’article naturellement entre amis sans ton universitaire'),
      b('Reframe evening unplugging as higher daytime focus and fewer mistakes, not laziness', 'Recadrer la coupure du soir comme un gain de lucidité au travail plutôt que de la paresse'),
      b('Complete a multi-turn friendly dialogue with Mehdi from skepticism to trial buddy pact', 'Convaincre Mehdi dans un dialogue en plusieurs étapes jusqu’à tester l’appli en binôme'),
    ],
    13,
    [
      card(
        b('Turning an article’s data into casual friend talk', 'Transformer une donnée d’article en conversation amicale'),
        b(
          'When TEF Section B gives you an **article** instead of an ad, do NOT recite percentages like a news anchor. Turn the insight into an everyday realization:',
          'Quand le sujet de section B est un **article**, ne récitez pas les chiffres comme au journal télévisé. Transformez l’idée en constat concret entre amis :',
        ),
        {
          ex: [
            ['Justement, je lisais une étude qui montre que répondre aux mails à 22 h casse le sommeil et fait faire plus d’erreurs le matin.', b('Actually, I was reading a study showing that answering emails at 10 p.m. fragments sleep and causes more mistakes in the morning.', 'Résume le mécanisme cause-effet avec des mots simples.')],
            ['Au final, couper à 20 h te rend même plus efficace au bureau le lendemain !', b('In the end, switching off at 8 p.m. actually makes you even more effective at the office the next day!', 'Relie le bien-être à un résultat pro valorisant.')],
          ],
        },
      ),
      doc(
        DOC_ARTICLE_HYPERCONNEXION,
        b('According to this health-at-work article, what actually happens when employees check emails late at night?', 'D’après cet article santé-travail, quel effet réel entraîne la lecture tardive des courriels ?'),
        [
          b('It fragments sleep and increases morning mistakes, whereas cutting off at 8 p.m. improves next-day responsiveness.', 'Cela fragmente le sommeil et augmente les erreurs le matin, alors qu’une coupure dès 20 h améliore la réactivité le lendemain.'),
          b('It permanently doubles salary bonuses across European and Québec companies.', 'Cela double automatiquement les primes dans les entreprises européennes et québécoises.'),
          b('It protects daytime focus even if employees sleep less than four hours.', 'Cela protège la concentration même avec moins de quatre heures de sommeil.'),
          b('It requires banning all laptops and emails during regular daytime office hours.', 'Cela impose d’interdire ordinateurs et courriels même pendant la journée de travail.'),
        ],
        {
          timer: 40,
          explain: b('Late-night messages fragment sleep and hurt morning accuracy; a clear 8 p.m. cutoff boosts daytime responsiveness.', 'Les messages tardifs abîment le sommeil et créent des erreurs le matin ; couper à 20 h rend plus vif en journée.'),
        },
      ),
      hear(
        'Franchement, si je coupe mes courriels à vingt heures, j’ai peur que mes collègues croient que je ne m’implique pas assez dans mes projets.',
        b('Which counter-argument fits this workplace worry best?', 'Quel argument répond le mieux à cette crainte sur l’image professionnelle ?'),
        [
          b('En fait, quand tu reposes ton cerveau le soir, tu arrives frais à neuf heures et tu fais moins d’erreurs : c’est ça qui montre ton sérieux.', 'En fait, quand tu reposes ton cerveau le soir, tu arrives frais à neuf heures et tu fais moins d’erreurs : c’est ça qui montre ton sérieux.'),
          b('Tes collègues ont raison, un salarié sérieux doit répondre jusqu’à minuit tous les jours.', 'Tes collègues ont raison, un salarié sérieux doit répondre jusqu’à minuit tous les jours.'),
          b('Change tout de suite d’entreprise si tu as des collègues exigeants.', 'Change tout de suite d’entreprise si tu as des collègues exigeants.'),
          b('Tu peux simplement supprimer ta boîte mail professionnelle sans prévenir ton équipe.', 'Tu peux simplement supprimer ta boîte mail professionnelle sans prévenir ton équipe.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Reframes late replying from « dedication » to daytime clarity and fewer errors, solving his reputation fear directly.', 'Recadre la notion de sérieux : être lucide et réactif dès 9 h compte plus que répondre fatigué à 22 h.'),
        },
      ),
      dlg(
        b('Role-play: convincing Mehdi to test an 8 p.m. screen cutoff', 'Jeu de rôle : convaincre Mehdi d’essayer une coupure à 20 h'),
        b('Mehdi thinks checking work messages at 10 p.m. keeps him ahead. Use article insights and friendly accountability.', 'Mehdi pense que consulter ses messages à 22 h lui fait gagner du temps. Utilisez l’article et un défi amical.'),
        [['Vous', 'f'], ['Mehdi', 'm']],
        [
          [0, { options: ['Dis Mehdi, tu me disais encore hier que tu te réveilles crevé et que tu fais des fautes d’étourderie le matin. Tu crois pas que les mails tardifs y sont pour quelque chose ?', 'Mehdi, lis avec moi cet article de la Revue Santé et Travail sur les courriels à vingt-deux heures.', 'Tu es complètement fou de regarder ton téléphone le soir, arrête immédiatement.'], explain: b('Connects warmly to Mehdi’s own complaint (morning tiredness/mistakes) before proposing the idea.', 'Part de son propre constat (fatigue et étourderies matinales) sans ton accusateur.') }],
          [1, 'Bof, je regarde mes messages le soir justement pour prendre de l’avance sur ma journée du lendemain, sinon j’ai l’impression de perdre le contrôle.', 'Meh, I check my messages in the evening specifically to get ahead for the next day, otherwise I feel like I am losing control.'],
          [0, { options: ['Je comprends cette envie de garder la main ! Mais justement, une étude montre que répondre à vingt-deux heures coupe le sommeil profond et te fait perdre du temps en erreurs le matin.', 'Tu as totalement tort de vouloir garder le contrôle, laisse tomber ton travail après dix-huit heures.', 'L’article dit que quatre-vingts pour cent des Québécois et Européens changent de bureau chaque année.'], explain: b('Validates his desire for control, then flips the logic: late emails actually cost time the next morning.', 'Valide son besoin de maîtrise puis retourne la logique grâce au constat de l’article.') }],
          [1, 'C’est vrai que le matin j’ai parfois du mal à démarrer… Mais tout seul, je sais très bien que je vais craquer au bout de deux jours et ouvrir mes mails.', 'True, in the morning I sometimes struggle to get going… Yet alone, I know very well I will cave after two days and open my emails.'],
          [0, { options: ['Justement, on pourrait utiliser l’appli gratuite en défi binôme pendant une petite semaine ! Comme ça les vrais appels urgents passent, et on compare nos matins vendredi autour d’un café.', 'Alors tant pis, si tu n’as aucune volonté je ne peux rien faire pour toi.', 'Tu dois payer l’abonnement annuel pour que ça devienne obligatoire pendant un an.'], explain: b('Resolves his willpower doubt with a shared 1-week buddy test keeping urgent calls open.', 'Lève sa crainte d’abandonner seul grâce au défi amical d’une semaine sans risque.') }],
          [1, 'À deux pendant une semaine sans bloquer les appels importants, là j’avoue que ça me tente bien. Allez, on tente le coup dès ce soir !', 'Together for one week without blocking important calls, I admit that really appeals to me. Go on, let us give it a shot tonight!'],
        ],
        false,
      ),
      dict(
        'Quand tu coupes les notifications le soir, tu arrives beaucoup plus lucide au bureau dès le lendemain matin.',
        {
          voice: 'm',
          hint: b('Notice silent -s on « tu coupes » and « tu arrives », and masculine singular « lucide ».', 'Attention au -s de la 2e personne (« tu coupes », « tu arrives ») et à « dès le lendemain matin ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Au fond, ce n’est pas travailler moins, c’est récupérer la nuit pour être nettement plus vif dès neuf heures.', 'Au fond, ce n’est pas travailler moins, c’est récupérer la nuit pour être nettement plus vif dès neuf heures.'),
          b('Si tu as besoin de travailler à vingt-deux heures, c’est que tu organises très mal ta journée.', 'Si tu as besoin de travailler à vingt-deux heures, c’est que tu organises très mal ta journée.'),
          b('Tout le monde devrait éteindre son ordinateur pendant les vacances et même en semaine à midi.', 'Tout le monde devrait éteindre son ordinateur pendant les vacances et même en semaine à midi.'),
          b('La revue Santé et Travail explique qu’il ne faut plus jamais lire ses courriels professionnels.', 'La revue Santé et Travail explique qu’il ne faut plus jamais lire ses courriels professionnels.'),
        ],
        {
          fr: 'Quelle phrase recadre le mieux la coupure du soir en atout professionnel ?',
          explain: b('« Ce n’est pas X, c’est Y » (« ce n’est pas travailler moins, c’est récupérer… ») is a sharp B2 reframing move.', 'La structure « ce n’est pas X, c’est Y » recadre efficacement le repos en performance matinale.'),
        },
      ),
      gap(
        P.completeText,
        'Ce n’est pas une question de ___ , c’est juste que fragmenter son ___ le soir provoque davantage d’ ___ le lendemain matin.',
        [['paresse'], ['sommeil'], ['erreurs']],
        {
          choices: [
            ['paresse', 'salaire', 'chance'],
            ['sommeil', 'bureau', 'repas'],
            ['erreurs', 'vacances', 'appels'],
          ],
          explain: b('« Paresse » (laziness), « fragmenter son sommeil » (fragment sleep), and « davantage d’erreurs » (more mistakes).', 'Lexique juste : « paresse », « sommeil » et « davantage d’erreurs ».'),
        },
      ),
      ord(
        P.order,
        'Instaurer une coupure claire le soir améliore nettement ta concentration dès le lendemain matin .',
        {
          tr: b('Setting a clear evening cutoff markedly improves your focus from the very next morning.', 'Instaurer une coupure claire le soir améliore nettement ta concentration dès le lendemain matin.'),
          extra: ['jamais'],
          explain: b('Infinitive subject « Instaurer une coupure claire le soir » + verb « améliore nettement » + object « ta concentration… ».', 'Sujet infinitif en tête, puis le verbe « améliore nettement » et le résultat.'),
        },
      ),
      conj(
        'se reposer',
        b('Present tense (reflexive verb for resting / recharging)', 'Présent (verbe pronominal clé pour parler de récupération)'),
        [
          ['je', 'me repose'],
          ['tu', 'te reposes'],
          ['il / elle', 'se repose'],
          ['nous', 'nous reposons'],
          ['vous', 'vous reposez'],
          ['ils / elles', 'se reposent'],
        ],
        {
          given: [0, 3],
          explain: b('Always include the reflexive pronoun: « Quand tu te reposes vraiment le soir, tu réfléchis mieux le matin. »', 'N’oubliez jamais le pronom réfléchi : « tu te reposes », « on se repose ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['prendre de l’avance', b('to get ahead', 'préparer son travail à l’avance')],
          ['avoir du mal à démarrer', b('to struggle to get going', 'peiner à se concentrer le matin')],
          ['des fautes d’étourderie', b('careless mistakes', 'petites erreurs dues à la fatigue')],
          ['fragmenter le sommeil', b('to break up sleep', 'empêcher un repos continu et profond')],
          ['tenter le coup en binôme', b('to give it a shot as a pair', 'essayer à deux pour se motiver')],
        ],
      ),
      say(
        'Ce n’est pas une question de travailler moins, c’est juste que couper deux heures le soir te rend beaucoup plus vif et efficace dès le matin.',
        b('It is not about working less; it is just that switching off for two hours in the evening makes you far sharper and more effective first thing in the morning.', 'Ce n’est pas une question de travailler moins, c’est juste que couper deux heures le soir te rend beaucoup plus vif et efficace dès le matin.'),
        { tip: b('Contrast "travailler moins" and "plus vif et efficace" with natural rising-falling stress.', 'Mettez en relief l’opposition entre « travailler moins » et « plus vif et efficace ». ') },
      ),
    ],
    [
      b('When working from an article, cite the cause-and-effect in casual tu instead of reciting stats.', 'À partir d’un article, traduisez les faits en conséquences concrètes sans réciter les chiffres comme un journal.'),
      b('Use « Ce n’est pas X, c’est Y » to reframe rest into daytime sharpness and fewer mistakes.', 'Employez « Ce n’est pas X, c’est Y » pour montrer le gain de lucidité au travail.'),
      b('Offer a shared 1-week buddy pact whenever a friend doubts their own solo willpower.', 'Proposez un défi amical en binôme dès qu’un ami craint d’abandonner seul.'),
    ],
    [
      ['des fautes d’étourderie', b('careless slips / mistakes', 'erreurs d’inattention liées à la fatigue')],
      ['garder la main', b('to stay in control', 'conserver la maîtrise sur ses dossiers')],
      ['fragmenter le sommeil', b('to disrupt / fragment sleep', 'couper les cycles de repos nocturne')],
      ['tenter le coup', b('to give it a shot', 'essayer une solution pour voir ce qu’elle donne')],
      ['être lucide', b('to be sharp / clear-headed', 'avoir l’esprit clair et réactif')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-05-l4-wellness-clubs-fomo-workshop', 'tef26-eob-05-l4-atelier-clubs-bien-etre-fomo'],
    b('Workshop: handling FOMO & "I am not sporty" excuses', 'Atelier : répondre au FOMO et au « je ne suis pas sportif »'),
    b('Practice a lively Section B persuasion workshop around neighborhood walking and wellness clubs with multiple pushbacks.', 'S’entraîner à convaincre une amie réticente d’essayer un club de marche douce malgré le manque d’endurance ou la crainte de s’ennuyer.'),
    [
      b('Defuse « I am out of shape » and FOMO excuses using zero-competition club perks', 'Lever les craintes liées au niveau sportif et au manque de temps grâce aux formules sans compétition'),
      b('Manage two sequential objections smoothly in a friendly tu role-play with Claire', 'Surmonter deux refus successifs de Claire dans un jeu de rôle fluide en tutoiement'),
      b('Deliver three crisp B2 persuasion lines aloud (hook, reframe, buddy close)', 'Prononcer avec aisance trois répliques clés de persuasion B2'),
    ],
    13,
    [
      tip(
        b('Neutralizing "I am not sporty" & FOMO together', 'Désamorcer « je ne suis pas sportif » et la peur de s’ennuyer'),
        b(
          'Wellness clubs often fail to convince friends who hear *"sport"* and picture exhausting drills, or think *"I will miss my Wednesday series"*. Highlight **two pace groups**, **free gear loans**, **zero stopwatch**, and **the social coffee/lake walk factor**.',
          'Face à un club de bien-être, un ami craint soit la souffrance physique (*"Je vais être à la traîne"*), soit l’ennui. Mettez en avant **les deux allures au choix**, **le prêt gratuit de matériel**, **l’absence de chronomètre** et le plaisir du moment partagé.',
        ),
      ),
      doc(
        DOC_AD_CLUB_MARCHE_BIENETRE,
        b('Your friend Claire says she hates competitive sports, owns zero hiking poles, and refuses long-term gym contracts. Which two points from the Geneva ad answer all three doubts?', 'Votre amie Claire déteste la compétition, n’a pas de bâtons et refuse les abonnements longs. Quels deux points de l’annonce répondent à ces trois freins ?'),
        [
          b('Two pace choices with zero stopwatch, free pole loans for three sessions, and a free trial then no-commitment monthly sign-up.', 'Deux allures sans chrono ni compétition, prêt gratuit de bâtons pendant trois séances, puis séance découverte offerte et inscription au mois sans engagement.'),
          b('Mandatory mountain marathons every Wednesday regardless of weather.', 'Des marathons obligatoires en montagne chaque mercredi par tous les temps.'),
          b('A twelve-month non-refundable membership paid before the first walk.', 'Un abonnement annuel non remboursable exigé avant la première marche.'),
          b('Bringing personal Nordic poles and passing a fitness test on arrival.', 'Apporter ses propres bâtons et réussir un test d’endurance dès l’arrivée.'),
        ],
        {
          timer: 40,
          explain: b('Two pace options + zero stopwatch removes fitness fear, free poles cover gear, and trial + monthly no-commitment removes lock-in.', 'Les deux allures sans chrono, le prêt de bâtons et la formule sans engagement répondent aux trois freins.'),
        },
      ),
      mc(
        P.best,
        [
          b('Rassure-toi, il n’y a aucun chrono ni compétition : on prend l’allure douce pour papoter tranquilles le long du lac.', 'Rassure-toi, il n’y a aucun chrono ni compétition : on prend l’allure douce pour papoter tranquilles le long du lac.'),
          b('Si tu n’es pas sportive, c’est exactement pour ça qu’il faut te forcer à courir vite avec les meilleurs.', 'Si tu n’es pas sportive, c’est exactement pour ça qu’il faut te forcer à courir vite avec les meilleurs.'),
          b('Vous devrez acheter des bâtons professionnels dès la première semaine au bord du lac.', 'Vous devrez acheter des bâtons professionnels dès la première semaine au bord du lac.'),
          b('De toute façon, rester sur ton canapé le mercredi soir gâche toute ta semaine.', 'De toute façon, rester sur ton canapé le mercredi soir gâche toute ta semaine.'),
        ],
        {
          fr: 'Comment rassurer une amie qui a peur d’être à la traîne dans un club de marche ?',
          explain: b('Directly reassures on pace (« allure douce »), turns it into social chatting time (« papoter tranquilles »), and removes pressure.', 'Rassure immédiatement sur le rythme doux et transforme l’effort en moment convivial pour discuter.'),
        },
      ),
      sort(
        b('Sort each reply into Reassuring B2 Framing vs Counterproductive Pressure.', 'Classez : Recadrage B2 rassurant ou Pression contre-productive.'),
        [b('Reassuring B2 framing', 'Recadrage B2 rassurant'), b('Counterproductive pressure', 'Pression à éviter')],
        [
          ['Ils prêtent les bâtons gratuitement les trois premières fois, zéro dépense à prévoir.', 0],
          ['À ton âge, si tu ne fais pas de sport intensif maintenant ce sera trop tard.', 1],
          ['On choisit le groupe allure douce, c’est surtout l’occasion de discuter au grand air.', 0],
          ['Tu dois venir tous les mercredis pendant un an sinon ça ne sert à rien.', 1],
          ['La première séance est offerte et ensuite c’est au mois sans engagement.', 0],
          ['Arrête de trouver des excuses, tout le monde adore transpirer le mercredi.', 1],
        ],
      ),
      dlg(
        b('Workshop role-play: convincing Claire despite fitness & lock-in worries', 'Jeu de rôle : convaincre Claire malgré ses doutes sportifs et financiers'),
        b('Claire rejects the walking club twice (thinks she will lag behind + dislikes buying gear and signing contracts). Pivot smoothly.', 'Claire refuse deux fois (peur d’être lente + pas envie d’acheter du matériel ni de s’engager). Pivotez avec chaleur.'),
        [['Vous', 'm'], ['Claire', 'f']],
        [
          [0, { options: ['Dis Claire, comme on se plaint toutes les deux de rester collées aux écrans après le boulot, j’ai vu un groupe de marche douce au bord du lac le mercredi soir, avec première séance gratuite.', 'Claire, lis ce tract : Club Respire et Bouge, quartier des Eaux-Vives, mercredi à dix-huit heures trente.', 'Il faut absolument que tu fasses du sport intensif mercredi soir pour te remettre en forme.'], explain: b('Includes yourself (« toutes les deux ») to remove judgment and mentions gentle walk + free trial right away.', 'Inclut un « nous » complice sans juger et met en avant la marche douce offerte.') }],
          [1, 'Oh là là, moi un club de sport ? Je vais être complètement essoufflée derrière des athlètes, en plus je n’ai ni bâtons ni envie de payer un abonnement annuel !', 'Oh boy, me in a sports club? I will be totally out of breath behind athletes, plus I have neither poles nor any desire to pay an annual membership!'],
          [0, { options: ['Justement, je t’assure qu’il n’y a zéro compétition : il y a une allure douce spéciale débutants, et ils prêtent les bâtons gratuitement pendant trois séances.', 'Mais si, tu verras bien, courir derrière les athlètes te fera progresser beaucoup plus vite.', 'Les bâtons ne coûtent pas si cher que ça dans les magasins de Genève.'], explain: b('Addresses both pace anxiety (« allure douce ») and gear cost (« prêt gratuit trois séances ») right away.', 'Lève aussitôt la peur d’être essoufflée et la question du matériel grâce au prêt gratuit.') }],
          [1, 'C’est déjà mieux, mais bon, si je signe un contrat et qu’en novembre il pleut ou que j’ai trop de travail, je vais encore payer dans le vide.', 'That is already better, yet if I sign a contract and in November it rains or I have too much work, I will end up paying for nothing again.'],
          [0, { options: ['Sur ce point-là tu es tranquille aussi : la première sortie est gratuite, et même après c’est au mois sans aucun engagement. On teste juste mercredi prochain pour voir l’ambiance au lac ?', 'Oui, les abonnements annuels sont malheureusement obligatoires dans tous les clubs suisses.', 'Alors reste devant ta télé toute seule tous les mercredis soirs de l’automne.'], explain: b('Clarifies monthly no-lock-in flexibility after the free session and extends a light single-evening invite.', 'Rassure sur la souplesse mensuelle sans engagement après la séance offerte et invite pour un seul essai.') }],
          [1, 'Bon, s’il n’y a ni chrono, ni matériel à acheter, ni engagement annuel, je n’ai plus vraiment d’excuse pour refuser mercredi prochain !', 'Well, if there is no stopwatch, no gear to buy, and no annual contract, I really have no excuse left to say no next Wednesday!'],
        ],
        false,
      ),
      gap(
        P.completeText,
        'Rassure-toi, il n’y a ___ chrono ni compétition : ils prêtent les bâtons ___ et l’inscription reste ___ engagement.',
        [['aucun'], ['gratuitement'], ['sans']],
        {
          choices: [
            ['aucun', 'toujours', 'souvent'],
            ['gratuitement', 'chèrement', 'rarement'],
            ['sans', 'avec', 'contre'],
          ],
          explain: b('« Aucun chrono », « prêtent les bâtons gratuitement », « sans engagement ».', 'Tournures exactes : « aucun », « gratuitement », « sans ».'),
        },
      ),
      ord(
        P.order,
        'On choisit simplement l’allure douce pour marcher au bord du lac sans aucune pression .',
        {
          tr: b('We simply pick the gentle pace to walk along the lake without any pressure.', 'On choisit simplement l’allure douce pour marcher au bord du lac sans aucune pression.'),
          extra: ['courir'],
          explain: b('Subject-verb « On choisit simplement l’allure douce » + purpose « pour marcher au bord du lac » + reassurance.', 'Proposition claire puis but convivial et rassurant « sans aucune pression ».'),
        },
      ),
      conj(
        'profiter',
        b('Present tense (positive leisure verb: profiter de + noun)', 'Présent (verbe clé du bien-être : profiter de…)'),
        [
          ['je', 'profite'],
          ['tu', 'profites'],
          ['il / elle', 'profite'],
          ['nous', 'profitons'],
          ['vous', 'profitez'],
          ['ils / elles', 'profitent'],
        ],
        {
          given: [0, 3],
          explain: b('Always use preposition « de » after profiter: « On profite de la première séance gratuite au grand air. »', 'Construit avec « de » : « tu profites de la séance gratuite », « on profite du grand air ».'),
        },
      ),
      say(
        'Comme on cherche toutes les deux à décrocher un peu des écrans après le boulot, j’ai repéré un club de marche tout doux au bord du lac le mercredi soir.',
        b('Since we are both looking to unplug a bit from screens after work, I spotted a super gentle walking club by the lake on Wednesday evenings.', 'Comme on cherche toutes les deux à décrocher un peu des écrans après le boulot, j’ai repéré un club de marche tout doux au bord du lac le mercredi soir.'),
        { tip: b('Step 1 (Shared Hook): Use "toutes les deux" or "tous les deux" naturally so your friend never feels singled out.', 'Étape 1 (Accroche complice) : incluez-vous dans le besoin de couper les écrans.') },
      ),
      say(
        'Pas d’inquiétude pour le rythme, il n’y a aucun chrono ni compétition, et ils prêtent même les bâtons gratuitement pendant les trois premières séances.',
        b('No worries about the pace, there is no stopwatch or competition at all, and they even lend poles for free during the first three sessions.', 'Pas d’inquiétude pour le rythme, il n’y a aucun chrono ni compétition, et ils prêtent même les bâtons gratuitement pendant les trois premières séances.'),
        { tip: b('Step 2 (Reframe): Stress "aucun chrono" and "gratuitement" to erase effort and budget fears together.', 'Étape 2 (Recadrer) : mettez en relief « aucun chrono » et « gratuitement ».') },
      ),
      say(
        'Au pire, on fait juste la séance découverte gratuite mercredi prochain, et si ça ne te plaît pas, on ne continue pas.',
        b('At worst, we just do the free trial session next Wednesday, and if you do not like it, we do not continue.', 'Au pire, on fait juste la séance découverte gratuite mercredi prochain, et si ça ne te plaît pas, on ne continue pas.'),
        { tip: b('Step 3 (Resolve): Close smoothly with a zero-risk, reversible invitation.', 'Étape 3 (Résoudre) : terminez sur une sortie facile et réversible.') },
      ),
    ],
    [
      b('Include yourself in the problem (« comme on reste tous les deux collés aux écrans… ») to stay collaborative.', 'Incluez-vous dans le constat pour éviter de pointer les défauts de votre ami.'),
      b('Bundle zero-competition pace + free gear loan + no lock-in whenever fitness and money collide.', 'Associez rythme doux, prêt gratuit et absence d’engagement quand sport et budget freinent votre ami.'),
      b('Never argue over an objection already solved; state the exact ad fact calmly and invite a trial.', 'Répondez par un fait concret du document puis proposez un simple essai commun.'),
    ],
    [
      ['être à la traîne', b('to lag behind', 'rester en arrière faute de rythme ou d’entraînement')],
      ['l’allure douce', b('the gentle pace', 'rythme tranquille accessible sans essoufflement')],
      ['payer dans le vide', b('to pay for nothing / waste money on unused subs', 'régler un abonnement sans en profiter')],
      ['papoter tranquilles', b('to chat casually', 'discuter librement sans stress ni hâte')],
      ['au grand air', b('out in the fresh air', 'à l’extérieur, dans la nature ou un parc')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-05-l5-devoir-note-tef', 'tef26-eob-05-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Screen-Free Weekend Pitch', 'Devoir noté type TEF : week-end sans Wi-Fi entre amis'),
    b('Complete your graded B2 TEF Section B assignment by pitching a screen-free weekend retreat against work, boredom, and cliché objections.', 'Réussir votre devoir noté type TEF Section B (B2) en défendant un week-end sans Wi-Fi face aux objections travail, ennui et clichés.'),
    [
      b('Deliver a warm, non-preachy Section B opening from a dense weekend retreat flyer', 'Lancer une accroche chaleureuse sans ton moralisateur à partir d’une annonce complète'),
      b('Counter work-emergency, boredom, and strict-wellness-cliché doubts with grounded B2 facts', 'Répondre aux peurs d’urgence pro, d’ennui et de règles rigides grâce aux détails du document'),
      b('Sustain the full Section B role-play and close persuasively aloud', 'Mener le jeu de rôle complet en tutoiement et conclure avec aisance à l’oral'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B (B2 Digital Detox)', 'Devoir noté type TEF : EO Section B (B2 Déconnexion)'),
        b(
          '**Exam Protocol**: Scan **Week-end Parenthèse Sans Wi-Fi** once without memorizing lines, complete the 7 timed graded exercises (zero penalty on MCQs), then persuade your skeptical friend **Sébastien** in the full multi-turn role-play and record your closing sentence. Maintain **tu**, zero lecturing, and nimble pivots.',
          '**Protocole d’examen** : parcourez l’annonce **Week-end Parenthèse Sans Wi-Fi** sans l’apprendre par cœur, réussissez les 7 épreuves notées (écoute, stratégie, grammaire, dictée), puis convainquez votre ami **Sébastien** dans le dialogue complet avant votre phrase finale. Gardez le **tutoiement**, aucun ton moralisateur et des pivots agiles.',
        ),
      ),
      doc(
        DOC_EXAM_RETRAITE_NUMERIQUE,
        b('Your friend Sébastien works nonstop, hates forced meditation or 6 a.m. wakeups, and needs emergency family contact. Which two points from the flyer belong in your opening hook?', 'Votre ami Sébastien travaille sans arrêt, déteste la méditation imposée ou les réveils à l’aube et veut rester joignable en cas d’urgence familiale. Quels deux points retenir ?'),
        [
          b('There is a landline available for family or work emergencies, and zero imposed meditation or dawn wakeups: just cooking, easy walks, and board games.', 'Il y a une ligne fixe pour les urgences familiales ou pro, et zéro méditation imposée ni réveil à l’aube : juste cuisine, balade et jeux.'),
          b('He must wake up at 5:30 a.m. for silent meditation and give up any contact with his family.', 'Il doit se lever à 5 h 30 pour méditer en silence et couper tout contact familial.'),
          b('Reading out the hours Saturday 10 a.m. to Sunday 4 p.m. and the strict vegetarian-only menu.', 'Lire mot à mot samedi 10 h à dimanche 16 h et lui imposer des repas uniquement végétariens.'),
          b('Telling him he is addicted to Wi-Fi and needs a strict medical cure immediately.', 'Lui dire qu’il est accro au Wi-Fi et qu’il lui faut une cure stricte immédiate.'),
        ],
        {
          timer: 45,
          explain: b('The emergency landline answers safety anxiety, and « pas de méditation imposée ni de réveil à l’aube » destroys the flaky wellness stereotype.', 'La ligne fixe répond à la sécurité familiale, et l’absence de méditation ou de réveil tôt détruit les clichés.'),
        },
      ),
      hear(
        'Franchement, je ne veux pas partir deux jours dans un gîte pour me lever à six heures du matin à faire du yoga obligatoire et manger uniquement des graines.',
        b('Pick the strongest B2 reply correcting his misconception with warmth.', 'Choisissez la réponse B2 la plus efficace pour corriger ce malentendu avec chaleur.'),
        [
          b('Haha rassure-toi, j’aurais fui aussi ! Là c’est tout l’inverse : aucun réveil à l’aube, zéro méditation forcée, repas classiques ou végés au choix et jeux de société au coin du feu.', 'Haha rassure-toi, j’aurais fui aussi ! Là c’est tout l’inverse : aucun réveil à l’aube, zéro méditation forcée, repas classiques ou végés au choix et jeux de société au coin du feu.'),
          b('Tu as plein de préjugés ridicules, le yoga à six heures fait énormément de bien à tout le monde.', 'Tu as plein de préjugés ridicules, le yoga à six heures fait énormément de bien à tout le monde.'),
          b('Lis mieux le document, c’est écrit en bas que ce n’est pas du yoga obligatoire.', 'Lis mieux le document, c’est écrit en bas que ce n’est pas du yoga obligatoire.'),
          b('Si tu n’aimes pas les graines, tu n’as qu’à apporter tes propres boîtes de conserve.', 'Si tu n’aimes pas les graines, tu n’as qu’à apporter tes propres boîtes de conserve.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Uses light humor (« j’aurais fui aussi ! »), immediately contrasts the cliché with relaxed reality (choice of meals, board games, no early wakeups).', 'Désamorce par une touche d’humour complice puis oppose les faits concrets du gîte aux clichés.'),
        },
      ),
      hear(
        'D’accord pour l’ambiance, mais laisser mon téléphone dans un coffre tout le week-end alors que mes parents sont âgés, ça m’angoisse franchement.',
        b('How should you resolve his family emergency concern?', 'Comment lever immédiatement sa crainte d’urgence familiale ?'),
        [
          b('Je comprends totalement pour tes parents, mais justement l’accueil garde une ligne fixe dédiée en cas d’urgence familiale, donc tu es joignable à tout moment sans subir les notifications.', 'Je comprends totalement pour tes parents, mais justement l’accueil garde une ligne fixe dédiée en cas d’urgence familiale, donc tu es joignable à tout moment sans subir les notifications.'),
          b('Tes parents peuvent très bien se débrouiller sans toi pendant quarante-huit heures.', 'Tes parents peuvent très bien se débrouiller sans toi pendant quarante-huit heures.'),
          b('Cache ton téléphone dans ton sac à dos en secret et ne le dis à personne.', 'Cache ton téléphone dans ton sac à dos en secret et ne le dis à personne.'),
          b('Le tarif duo réduit compense largement ce petit souci de téléphone.', 'Le tarif duo réduit compense largement ce petit souci de téléphone.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Validates care for aging parents and turns the reception emergency landline into complete reassurance.', 'Valide son inquiétude légitime puis met en avant la ligne fixe d’urgence disponible à l’accueil.'),
        },
      ),
      mc(
        P.best,
        [
          b('En plus, comme ils proposent un tarif duo si on vient ensemble, ça reste très abordable pour un week-end tout compris en forêt.', 'En plus, comme ils proposent un tarif duo si on vient ensemble, ça reste très abordable pour un week-end tout compris en forêt.'),
          b('Voici la ligne suivante du texte : tarif duo réduit si vous venez avec un ami.', 'Voici la ligne suivante du texte : tarif duo réduit si vous venez avec un ami.'),
          b('Si vous refusez ce tarif duo, vous devrez payer deux chambres séparées plein tarif.', 'Si vous refusez ce tarif duo, vous devrez payer deux chambres séparées plein tarif.'),
          b('Ce gîte est vraiment trop cher si on compare avec rester chez soi devant la télé.', 'Ce gîte est vraiment trop cher si on compare avec rester chez soi devant la télé.'),
        ],
        {
          timer: 30,
          fr: 'Comment présenter naturellement l’avantage tarifaire pour clore une hésitation budget ?',
          explain: b('Integrates the duo discount naturally into shared enjoyment (« si on vient ensemble… tout compris en forêt ») without quoting verbatim.', 'Intègre le tarif duo dans un projet commun naturel sans lire le prospectus mot à mot.'),
        },
      ),
      gap(
        P.completeText,
        'Je te rassure, ce n’est ni une ___ rigide ni une coupure ___ : il y a une ligne fixe en cas d’urgence et zéro ___ imposée.',
        [['retraite'], ['totale'], ['méditation']],
        {
          choices: [
            ['retraite', 'entreprise', 'réunion'],
            ['totale', 'partielle', 'courte'],
            ['méditation', 'musique', 'cuisine'],
          ],
          explain: b('« Retraite rigide », « coupure totale », « zéro méditation imposée ».', 'Termes précis du contexte : « retraite », « totale » et « méditation ».'),
        },
      ),
      ord(
        P.order,
        'On profite du tarif duo tout en gardant un contact d’urgence à l’accueil .',
        {
          tr: b('We benefit from the duo rate while keeping an emergency contact at reception.', 'On profite du tarif duo tout en gardant un contact d’urgence à l’accueil.'),
          extra: ['seul'],
          explain: b('Main clause « On profite du tarif duo » + B2 simultaneous bridge « tout en gardant un contact d’urgence à l’accueil . ».', 'Proposition principale suivie de « tout en + gérondif » pour lier économie et sécurité.'),
        },
      ),
      conj(
        'souffler',
        b('Present tense (everyday verb for catching one’s breath / relaxing)', 'Présent (verbe clé pour parler de détente et de répit)'),
        [
          ['je', 'souffle'],
          ['tu', 'souffles'],
          ['il / elle', 'souffle'],
          ['nous', 'soufflons'],
          ['vous', 'soufflez'],
          ['ils / elles', 'soufflent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Ce week-end te permet juste de souffler deux jours au vert sans pression. »', 'Verbe régulier en -er : « tu souffles enfin », « on souffle deux jours au calme ».'),
        },
      ),
      dict(
        'L’accueil conserve une ligne fixe pour les urgences pendant qu’on profite tranquillement du grand air.',
        {
          voice: 'f',
          hint: b('Watch the apostrophe in « L’accueil » and plural « les urgences ».', 'Attention à la graphie « L’accueil » et au pluriel « les urgences ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Role-Play: Persuading Sébastien', 'Jeu de rôle noté TEF EO-B : convaincre Sébastien'),
        b('Persuade your skeptical friend Sébastien from the opening personalized hook to an enthusiastic weekend agreement.', 'Menez l’échange complet en section B avec Sébastien, de l’accroche personnalisée à l’accord final.'),
        [['Vous', 'f'], ['Sébastien', 'm']],
        [
          [0, { options: ['Dis Séb, toi qui rêvais d’un week-end au vert pour vraiment couper du boulot sans te lever aux aurores, j’ai trouvé un gîte sans Wi-Fi avec balades, cuisine entre amis et tarif duo.', 'Sébastien, lis cette annonce : Week-end Parenthèse Sans Wi-Fi, du samedi 10 h au dimanche 16 h.', 'Tu es tellement stressé par tes écrans que tu dois venir à cette retraite obligatoire.'], explain: b('Opens warmly in tu, tailored to his wish for rest without dawn wakeups, summarizing key perks.', 'Accroche ciblée en tutoiement qui reprend ses goûts sans lire le tract ni faire la morale.') }],
          [1, 'Houla, un week-end détox sans Wi-Fi ? J’ai l’impression qu’on va nous obliger à méditer à six heures du matin devant une tisane tiède.', 'Whoa, a Wi-Fi-free detox weekend? I feel like they are going to force us to meditate at 6 a.m. over lukewarm herbal tea.'],
          [0, { options: ['Haha je comprends le cliché, moi non plus je ne tiendrais pas cinq minutes ! Justement, zéro méditation ni réveil tôt : on cuisine ensemble, on marche à notre rythme et le menu reste libre.', 'Mais si, la méditation matinale à six heures est excellente pour corriger ton caractère nerveux.', 'C’est écrit dans la troisième puce qu’il n’y a pas de réveil à l’aube, tu n’écoutes pas.'], explain: b('Laughs warmly with him (« Haha… ») and busts the strict stereotype with normal food, cooking, and easy pace.', 'Rit de bon cœur avec lui puis balaie les clichés grâce à la liberté du programme.') }],
          [1, 'C’est vrai que cuisiner au calme ça change tout. Par contre, laisser mon téléphone au coffre alors que mes parents ou mon chef peuvent appeler en urgence, ça me freine un peu.', 'True, cooking calmly changes everything. Still, leaving my phone in a safe when my parents or boss might call urgently holds me back a bit.'],
          [0, { options: ['C’est super normal d’y penser, mais ils ont tout prévu : l’accueil garde une ligne fixe joignable à toute heure en cas d’urgence familiale ou pro, et comme on y va à deux on a le tarif duo. On réserve pour le prochain pont ?', 'Si tes parents ont besoin de toi, ils attendront dimanche soir comme tout le monde.', 'Alors garde ton téléphone allumé dans ta poche pendant la balade, personne ne vérifiera.'], explain: b('Validates responsibility, solves emergency access with the reception landline, and bundles the duo rate into a specific date invite.', 'Valide son sens des responsabilités, rassure via la ligne fixe et propose le tarif duo.') }],
          [1, 'Si l’accueil garde un numéro d’urgence et qu’on paie moins cher à deux sans réveil forcé, là je signe tout de suite ! Regarde les dates pour le prochain pont !', 'If reception keeps an emergency number and we pay less as a duo with no forced wakeups, then I am in right away! Check the dates for the next long weekend!'],
        ],
        false,
      ),
      say(
        'Parfait, je regarde les places au tarif duo ce soir, et je t’envoie le numéro de la ligne fixe d’urgence pour rassurer tes parents avant notre départ.',
        b('Perfect, I will check the duo-rate spots tonight, and I will send you the emergency landline number to reassure your parents before we leave.', 'Parfait, je regarde les places au tarif duo ce soir, et je t’envoie le numéro de la ligne fixe d’urgence pour rassurer tes parents avant notre départ.'),
        { tip: b('Speak clearly and warmly, showing thoughtful care for your friend’s real priorities.', 'Concluez avec attention et entrain en rappelant le détail qui le rassure le plus.') },
      ),
    ],
    [
      b('Counter wellness clichés with warmth and light humor (« Haha moi non plus je ne tiendrais pas ! »).', 'Désamorcez les clichés bien-être avec humour et complicité avant de donner les faits.'),
      b('Solve « emergency contact » worries with concrete safeguards (selective filters or reception landline).', 'Répondez aux craintes d’urgence par des garanties précises (filtres sélectifs ou ligne fixe).'),
      b('Never preach; frame digital breaks around pleasure, sleep quality, and shared time.', 'Ne moralisez jamais ; valorisez le plaisir, la lucidité et les moments partagés.'),
    ],
    [
      ['le tarif duo', b('two-person discounted rate', 'réduction accordée à deux amis qui s’inscrivent ensemble')],
      ['la ligne fixe d’accueil', b('reception landline', 'téléphone classique joignable à la réception du gîte')],
      ['aux aurores', b('at the crack of dawn', 'très tôt le matin dès le lever du jour')],
      ['un cliché bien-être', b('a wellness stereotype', 'idée reçue rigide sur les retraites ou ateliers détente')],
      ['le prochain pont', b('the next long holiday weekend', 'week-end prolongé grâce à un jour férié')],
    ],
  ),
];

export default lessons;

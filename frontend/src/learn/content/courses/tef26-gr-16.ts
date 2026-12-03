import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2 to C1 on the TEF 2026 (NCLC 7-10), candidates frequently lose points not on basic grammar, but on near-identical paronyms (censé vs sensé, collision vs collusion), deceptive English false friends (éventuellement, supporter, assumer), and tricky verb prepositions (pallier quelque chose, se rappeler quelque chose vs se souvenir de). Train your eye and ear to catch every lexical trap under exam timing.',
    'Aux niveaux B2 à C1 du TEF 2026 (NCLC 7-10), les candidats perdent souvent des points sur des pièges lexicaux précis : paronymes proches (censé / sensé, collision / collusion), faux amis venus de l’anglais (éventuellement, supporter, assumer) et constructions verbales trompeuses (pallier un manque, se rappeler un détail). Apprenez à les déjouer sous contrainte de temps.',
  ),
  outcomes: [
    b('Distinguish high-frequency TEF paronyms like censé/sensé, collision/collusion, and conjoncture/conjecture', 'Distinguer sans hésiter les paronymes clés du TEF (censé/sensé, collision/collusion, conjoncture/conjecture)'),
    b('Eliminate English false friends and calques from TEF Writing and Speaking tasks', 'Éliminer faux amis et calques de l’anglais dans les épreuves d’expression écrite et orale'),
    b('Use direct vs prepositional verbs cleanly (pallier, se rappeler, emprunter à, remédier à)', 'Maîtriser les régimes verbaux directs et prépositionnels (pallier, se rappeler, emprunter à, remédier à)'),
    b('Pass timed TEF B2-C1 comprehension and lexical-editing drills without hesitation', 'Réussir les exercices minutés de repérage lexical et de révision B2-C1 du TEF'),
  ],
};

const DOC_AUDIT: Doc = {
  look: 'article',
  title: b('Chronique municipale - Audit des marchés publics', 'Chronique municipale - Audit des marchés publics'),
  text: 'Selon le rapport publié mardi par la vérificatrice générale de Montréal, deux entreprises auraient agi en collusion lors du dernier appel d’offres de déneigement. Loin d’une simple coïncidence ou d’une conjoncture hivernale difficile, les enquêteurs évoquent des soumissions coordonnées destinées à gonfler artificiellement les tarifs. Les élus étaient pourtant censés vérifier la conformité de chaque dossier avant la signature.',
};

const DOC_CALQUES: Doc = {
  look: 'email',
  title: b('Courriel interne - Révision de la note de service', 'Courriel interne - Révision de la note de service'),
  text: 'Bonjour Camille,\n\nAvant d’envoyer notre bilan au comité de direction, il faudrait corriger trois tournures calquées sur l’anglais. Écris « en fait » au lieu d’« actuellement » au deuxième paragraphe, remplace « supporter cette initiative » par « soutenir cette initiative », et précise que la réunion « reprendra » à 14 h plutôt que « résumera ». Enfin, si une réforme doit voir le jour « à terme », évite « éventuellement », qui prêterait à confusion.\n\nMerci d’avance,\nLaurent',
};

const DOC_EXAM_PRESS: Doc = {
  look: 'article',
  title: b('Actualités - Incident ferroviaire et enquête interne', 'Actualités - Incident ferroviaire et enquête interne'),
  text: 'La collision survenue jeudi matin entre deux rames de banlieue près de Laval n’a heureusement fait aucun blessé grave. Toutefois, les syndicats dénoncent des économies malavisées : la direction était censée moderniser la signalisation dès l’automne dernier. Pour se défendre, l’exploitant invoque des retards de livraison chez ses fournisseurs, une explication que plusieurs experts jugent peu sensée au vu des rapports précédents.',
};

const C = 'tef26-gr-16';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-16-l1-paronyms', 'tef26-gr-16-l1-paronymes'],
    b('High-stakes TEF paronyms: censé/sensé, collision/collusion', 'Paronymes piégeux au TEF : censé/sensé, collision/collusion'),
    b('Stop confusing similar-sounding French words that reverse sentence meaning in TEF reading and Lexique.', 'Distinguer les paires de mots phonétiquement proches qui inversent le sens en lecture et en lexique au TEF.'),
    [
      b('Contrast censé vs sensé and collision vs collusion in press sentences', 'Opposer censé/sensé et collision/collusion dans des articles de presse'),
      b('Separate conjoncture (economic climate) from conjecture (unproven guess)', 'Distinguer conjoncture (contexte réel) et conjecture (hypothèse)'),
      b('Spot évoquer vs invoquer and effraction vs infraction under time pressure', 'Repérer évoquer/invoquer et effraction/infraction rapidement'),
    ],
    12,
    [
      exam(
        b('Why paronyms decide NCLC 7 vs NCLC 9 in TEF 2026', 'Pourquoi les paronymes départagent NCLC 7 et NCLC 9'),
        b(
          'In the modernized TEF Canada and TEF IRN 2026 exams, there is **zero penalty for wrong answers**, so never leave a blank. In Reading (40 MCQs / 60 min) and Lexique & Structure, distractors frequently swap a **paronym** - two words that look or sound nearly alike yet mean totally different things (**censé** vs **sensé**, **collision** vs **collusion**). Catching one letter saves an entire question.',
          'Dans le TEF 2026 modernisé (zéro point négatif : ne laissez jamais de question vide), les concepteurs glissent souvent un **paronyme** dans les distracteurs : deux mots très proches par le son ou l’orthographe mais opposés par le sens (**censé** / **sensé**, **collision** / **collusion**). Repérer une seule lettre évite le contresens.',
        ),
      ),
      card(
        b('Five classic TEF paronym pairs', 'Cinq paires de paronymes incontournables'),
        b(
          'Compare root, spelling, and usage carefully before choosing under exam pressure.',
          'Comparez l’orthographe exacte et le contexte d’emploi avant de choisir.',
        ),
        {
          table: {
            head: [b('Pair', 'Paire'), b('Word A', 'Mot A'), b('Word B', 'Mot B')],
            rows: [
              ['censé / sensé', b('supposed to (+ inf.)', 'supposé devoir (+ inf.)'), b('sensible, reasonable (sens)', 'qui a du bon sens')],
              ['collision / collusion', b('physical crash / impact', 'choc matériel entre véhicules'), b('secret illicit agreement', 'entente secrète illégale')],
              ['conjoncture / conjecture', b('current economic/social climate', 'situation économique actuelle'), b('hypothesis, guesswork', 'supposition non vérifiée')],
              ['évoquer / invoquer', b('to mention / bring to mind', 'rappeler, mentionner'), b('to cite as excuse / appeal to', 'alléguer comme justification')],
              ['effraction / infraction', b('breaking and entering', 'ouverture forcée (vol)'), b('legal offence / violation', 'violation d’une loi, d’un règlement')],
            ],
          },
          ex: [
            ['Vous êtes censé présenter une pièce d’identité.', 'You are supposed to present an ID.'],
            ['Voilà une proposition tout à fait sensée.', 'That is a completely sensible proposal.'],
          ],
        },
      ),
      flash(
        b('Core paronyms to lock in', 'Paronymes clés à mémoriser'),
        [
          ['être censé (+ inf.)', b('to be supposed to', 'être supposé faire quelque chose')],
          ['une remarque sensée', b('a sensible remark', 'remarque pleine de bon sens')],
          ['une collusion secrète', b('secret collusion', 'entente illicite dissimulée')],
          ['la conjoncture actuelle', b('current economic situation', 'contexte économique du moment')],
          ['invoquer un motif', b('to invoke / cite a reason', 'avancer une raison pour se justifier')],
          ['une infraction routière', b('a traffic offence', 'entorse au code de la route')],
        ],
      ),
      doc(
        DOC_AUDIT,
        b('In DOC_AUDIT, what do investigators accuse the two snow-removal firms of?', 'Dans cet article, que reproche-t-on aux deux entreprises de déneigement ?'),
        [
          b('Having made a secret illegal deal to inflate prices.', 'D’avoir conclu une entente secrète illégale pour gonfler les prix.'),
          b('Having suffered a traffic accident between two snowploughs.', 'D’avoir provoqué un accident matériel entre deux camions.'),
          b('Having failed to predict winter weather conditions accurately.', 'D’avoir fait de mauvaises prévisions météorologiques.'),
          b('Having refused to sign the contract presented by city councillors.', 'D’avoir refusé de signer le contrat municipal.'),
        ],
        {
          explain: b('« Collusion » means secret illicit coordination; « collision » would mean a physical crash.', '« Collusion » désigne une entente secrète illicite, à ne pas confondre avec « collision » (choc physique).'),
        },
      ),
      mc(
        P.word,
        ['censée', 'sensée', 'recensée', 'insensée'],
        {
          fr: 'La nouvelle loi était ___ entrer en vigueur le 1er janvier, mais le décret a pris du retard.',
          explain: b('« Être censé + infinitive » = supposed to. Remember agreement: « la loi » is feminine -> « censée ».', '« Être censé + infinitif » = être supposé. Accord féminin avec « la loi » : « censée ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une collision', b('a physical impact between vehicles', 'choc matériel entre deux corps')],
          ['une collusion', b('secret unlawful cooperation', 'entente secrète illégale')],
          ['une conjecture', b('an unverified hypothesis', 'supposition sans preuve')],
          ['une conjoncture', b('the current economic climate', 'situation économique du moment')],
          ['une effraction', b('a forced break-in', 'entrée par force en brisant une serrure')],
        ],
      ),
      gap(
        P.completeText,
        'Face à une ___ économique tendue, la présidente a ___ le manque de subventions pour expliquer le retard, tout en présentant une réforme jugée ___ par les économistes.',
        [['conjoncture'], ['invoqué'], ['sensée']],
        {
          choices: [
            ['conjoncture', 'conjecture', 'collusion'],
            ['invoqué', 'évoqué', 'révoqué'],
            ['sensée', 'censée', 'légère'],
          ],
          explain: b('conjoncture économique (climate); invoquer (cite as justification); jugée sensée (considered reasonable).', 'Conjoncture économique, invoquer une raison et une réforme sensée (raisonnable).'),
        },
      ),
      sort(
        b('Sort each sentence: Accurate paronym or Paronym trap.', 'Classez chaque phrase : paronyme exact ou confusion de paronyme.'),
        [b('Accurate usage', 'Emploi exact'), b('Paronym error', 'Erreur de paronyme')],
        [
          ['Ce conducteur a commis une grave infraction au code de la route.', 0],
          ['Le voleur est entré dans le bureau par infraction.', 1],
          ['Nous ne pouvons formuler que des conjectures sur l’issue du scrutin.', 0],
          ['Cette mesure est très censée et pleine de réalisme.', 1],
          ['Le témoin a évoqué son enfance avec beaucoup d’émotion.', 0],
        ],
        {
          explain: b('Break-in = « par effraction »; reasonable/wise = « sensée ».', 'On entre « par effraction » (pas infraction) et une mesure raisonnable est « sensée » (pas censée).'),
        },
      ),
      ord(
        P.order,
        'La directrice n’était pas censée invoquer la conjoncture économique.',
        {
          tr: b('The director was not supposed to cite the economic climate as an excuse.', 'La directrice n’était pas censée invoquer la conjoncture économique.'),
          extra: ['sensée'],
          explain: b('La directrice + n’était pas censée + invoquer + la conjoncture économique.', '« Censée » exprime ce qui était attendu ou prévu ; « invoquer » signifie avancer un motif.'),
        },
      ),
      say(
        'Le rapport était censé rester confidentiel, mais sa conclusion semble tout à fait sensée.',
        b('The report was supposed to stay confidential, yet its conclusion seems completely sensible.', 'Le rapport devait rester confidentiel, mais sa conclusion paraît très raisonnable.'),
        { tip: b('Keep both words crisp: « censé » (supposed) vs « sensé » (sensible).', 'Distinguez nettement à l’oral : « censé » (supposé) et « sensé » (raisonnable).') },
      ),
    ],
    [
      b('Censé (+ infinitive) = supposed to; sensé (adjective) = sensible, full of good sense.', 'Censé (+ infinitif) = supposé ; sensé (adjectif) = plein de bon sens.'),
      b('Collision = physical crash; collusion = secret illicit agreement.', 'Collision = choc physique ; collusion = entente secrète illégale.'),
      b('Conjoncture = real economic/political situation; conjecture = guess or hypothesis.', 'Conjoncture = contexte réel ; conjecture = hypothèse non vérifiée.'),
    ],
    [
      ['censé', b('supposed to', 'supposé devoir')],
      ['sensé', b('sensible / reasonable', 'qui a du bon sens')],
      ['la collusion', b('secret illicit agreement', 'entente secrète répréhensible')],
      ['la conjoncture', b('economic/political climate', 'situation d’ensemble à un moment donné')],
      ['invoquer', b('to cite as excuse / appeal to', 'alléguer pour se justifier')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-16-l2-verb-regimes', 'tef26-gr-16-l2-regimes-verbaux'],
    b('Directional pairs & direct-object traps: pallier, se rappeler', 'Paires directionnelles et régimes directs : pallier, se rappeler'),
    b('Master amener/apporter, emmener/emporter, emprunter/prêter, and stop adding illegal prepositions to pallier or se rappeler.', 'Maîtriser amener/apporter, emprunter/prêter et éviter les prépositions fautives après pallier ou se rappeler.'),
    [
      b('Never write « pallier à » or « se rappeler de » in formal TEF prose', 'Supprimer les fautes « pallier à » et « se rappeler de » à l’écrit'),
      b('Choose accurately between amener/apporter and emmener/emporter', 'Choisir avec précision entre amener/apporter et emmener/emporter'),
      b('Distinguish emprunter à (borrow from) from prêter à (lend to)', 'Opposer emprunter à et prêter à sans contresens'),
    ],
    12,
    [
      trap(
        b('The two #1 grammar-lexicon traps: « pallier » and « se rappeler »', 'Deux pièges majeurs : « pallier » et « se rappeler »'),
        b(
          'Even advanced Francophone speakers slip orally, yet the TEF strictly tests the standard rule: **pallier** takes a **direct object** (**pallier un manque**, **pallier une absence**, NEVER *pallier à*), whereas **remédier** takes **à** (**remédier à un manque**). Likewise, **se rappeler quelque chose** has **NO « de »** (*Je me rappelle cette réunion*), unlike **se souvenir de quelque chose** (*Je me souviens de cette réunion*).',
          'Même à l’oral courant, la faute est fréquente, mais le TEF applique la norme stricte : **pallier** est transitif direct (**pallier un manque**, **pallier une pénurie**, jamais *pallier à*), alors que **remédier** exige **à** (**remédier à un problème**). De même : **se rappeler quelque chose** (sans *de*), mais **se souvenir de quelque chose**.',
        ),
      ),
      card(
        b('Carrying vs accompanying, borrowing vs lending', 'Porter ou accompagner, emprunter ou prêter'),
        b(
          'Pick the right verb along two axes: **living being vs object**, and **toward destination vs away from start**.',
          'Choisissez selon deux critères : **être animé ou objet**, et **mouvement vers l’arrivée ou depuis le départ**.',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('What / Direction', 'Objet / Direction'), b('Example', 'Exemple')],
            rows: [
              ['apporter', b('carried object -> here/there', 'objet porté -> vers l’arrivée'), 'Apportez votre passeport.'],
              ['emporter', b('carried object -> away with you', 'objet porté -> avec soi en partant'), 'N’oubliez pas d’emporter votre manteau.'],
              ['amener', b('person/animal -> lead to a place', 'personne/animal -> conduire à un lieu'), 'Elle amène son fils à l’école.'],
              ['emmener', b('person/animal -> take along on exit', 'personne/animal -> emmener en partant'), 'Nous emmenons nos collègues déjeuner.'],
              ['emprunter à', b('borrow FROM someone', 'recevoir temporairement DE'), 'J’emprunte ce livre à Marc.'],
              ['prêter à', b('lend TO someone', 'donner temporairement À'), 'Marc me prête son livre.'],
            ],
          },
        },
      ),
      flash(
        b('Direct & directional collocations', 'Collocations directes et directionnelles'),
        [
          ['pallier une pénurie', b('to make up for a shortage (NO à)', 'compenser un manque (sans à)')],
          ['se rappeler un détail', b('to recall a detail (NO de)', 'avoir un détail en mémoire (sans de)')],
          ['se souvenir d’un détail', b('to remember a detail (with de)', 'garder la mémoire de')],
          ['apporter une pièce justificative', b('to bring a supporting document', 'venir avec un document')],
          ['emprunter un ouvrage à', b('to borrow a book from', 'recevoir en prêt de quelqu’un')],
          ['emmener un collègue', b('to take a colleague along', 'partir avec un collègue')],
        ],
      ),
      hear(
        'Bonjour Sophie, c’est Karim du service logistique. N’oublie pas d’apporter le disque dur chiffré à la réunion de 10 heures : il nous permettra de pallier l’absence temporaire de notre serveur central. Quant au stagiaire, je l’emmènerai moi-même jusqu’au troisième bâtiment.',
        b('According to Karim’s voicemail, what must Sophie do before 10 a.m.?', 'D’après le message vocal de Karim, que doit faire Sophie avant 10 heures ?'),
        [
          b('Bring the encrypted hard drive to help cover for the missing central server.', 'Apporter le disque dur chiffré pour compenser l’absence du serveur central.'),
          b('Accompany the intern personally to the third building.', 'Accompagner elle-même le stagiaire au troisième bâtiment.'),
          b('Borrow a backup server from the logistics office.', 'Emprunter un serveur de secours au service logistique.'),
          b('Take the hard drive home at the end of the morning.', 'Emporter le disque dur chez elle en fin de matinée.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Karim asks Sophie to bring (« apporter ») the drive to compensate (« pallier l’absence »); Karim himself will take the intern (« je l’emmènerai »).', 'Karim demande à Sophie d’apporter le disque dur pour pallier l’absence du serveur ; c’est lui qui emmène le stagiaire.'),
        },
      ),
      mc(
        P.form,
        ['pallier cette carence', 'pallier à cette carence', 'remédier cette carence', 'se rappeler de cette carence'],
        {
          fr: 'Pour ___ budgétaire, la municipalité a réaffecté trois postes vacants.',
          explain: b('« Pallier » takes a direct object (« pallier cette carence »); « remédier » would need « à » (« remédier à »).', '« Pallier » est transitif direct (« pallier cette carence »), tandis que « remédier » exige « à ».'),
        },
      ),
      mc(
        P.word,
        ['emprunter', 'prêter', 'amener', 'emporter'],
        {
          fr: 'Comme ma voiture est au garage, j’ai dû ___ la sienne à mon voisin pour me rendre à l’entrevue.',
          explain: b('« Emprunter quelque chose à quelqu’un » = borrow from someone. « Prêter » would mean giving it to the neighbour.', '« Emprunter quelque chose à quelqu’un » = recevoir en prêt. Ici, le locuteur reçoit la voiture de son voisin.'),
        },
      ),
      gap(
        P.completeText,
        'Avant de quitter le bureau, pensez à ___ votre ordinateur portable, car nous devrons ___ des documents imprimés demain matin et ___ un projecteur au service audiovisuel.',
        [['emporter'], ['apporter'], ['emprunter']],
        {
          choices: [
            ['emporter', 'emmener', 'prêter'],
            ['apporter', 'amener', 'remédier'],
            ['emprunter', 'prêter', 'pallier'],
          ],
          explain: b('Take away with you on leaving = emporter; bring to tomorrow’s venue = apporter; borrow from AV = emprunter à.', 'Emporter (partir avec un objet), apporter (venir avec un objet) et emprunter à (recevoir en prêt).'),
        },
      ),
      sort(
        b('Sort each verb: Requires « à » or « de » vs Direct object (NO preposition).', 'Classez chaque verbe : exige « à » / « de » ou objet direct (sans préposition).'),
        [b('Requires « à » or « de »', 'Exige « à » ou « de »'), b('Direct object (no prep.)', 'Objet direct (sans prép.)')],
        [
          ['se souvenir de', 0],
          ['pallier', 1],
          ['remédier à', 0],
          ['se rappeler', 1],
          ['emprunter à', 0],
          ['intégrer (un groupe)', 1],
        ],
        {
          explain: b('Pallier, se rappeler, and intégrer take direct objects; se souvenir de, remédier à, and emprunter à require prepositions.', 'Pallier, se rappeler et intégrer sont transitifs directs ; les trois autres exigent une préposition.'),
        },
      ),
      ord(
        P.order,
        'Pour pallier ce manque de personnel, nous devons apporter des solutions concrètes.',
        {
          tr: b('To make up for this staff shortage, we must bring concrete solutions.', 'Pour pallier ce manque de personnel, nous devons apporter des solutions concrètes.'),
          extra: ['à'],
          explain: b('Pour pallier ce manque de personnel, + nous devons apporter + des solutions concrètes (no « à » after pallier!).', 'Jamais de « à » après « pallier » : « pallier ce manque ».'),
        },
      ),
      dict(
        'Je me rappelle parfaitement le dossier que vous avez emprunté à la bibliothèque.',
        {
          voice: 'f2',
          hint: b('Notice there is NO « de » after « se rappelle », and « à » precedes « la bibliothèque ».', 'Attention : pas de « de » après « se rappelle », et « à » devant « la bibliothèque ».'),
        },
      ),
    ],
    [
      b('Pallier + direct noun (never « pallier à »), vs remédier à + noun.', 'Pallier quelque chose (jamais « pallier à »), mais remédier à quelque chose.'),
      b('Se rappeler quelque chose (no « de »), vs se souvenir de quelque chose.', 'Se rappeler quelque chose (sans « de »), mais se souvenir de quelque chose.'),
      b('Apporter/emporter = carried objects; amener/emmener = people/animals; emprunter à = borrow from.', 'Apporter/emporter = objets ; amener/emmener = personnes ; emprunter à = recevoir en prêt de.'),
    ],
    [
      ['pallier', b('to remedy / make up for (direct obj.)', 'compenser, atténuer (sans préposition)')],
      ['une carence', b('a deficiency / shortage', 'manque, insuffisance')],
      ['se rappeler', b('to recall (direct obj.)', 'revoir en mémoire (sans « de »)')],
      ['emprunter à', b('to borrow from', 'obtenir en prêt de quelqu’un')],
      ['apporter', b('to bring (an object)', 'porter avec soi vers un lieu')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-16-l3-false-friends', 'tef26-gr-16-l3-faux-amis'],
    b('False friends & English calques in TEF Writing', 'Faux amis et calques de l’anglais à l’écrit TEF'),
    b('Hunt down English interference (actuellement, éventuellement, résumer, supporter, assumer) and replace it with idiomatic French.', 'Éliminer les anglicismes fréquents (actuellement, éventuellement, résumer, supporter, assumer) pour viser le C1.'),
    [
      b('Replace deceptive false friends with exact French equivalents (en fait, à terme, reprendre)', 'Remplacer les faux amis trompeurs par le mot juste (en fait, à terme, reprendre)'),
      b('Avoid calques like « supporter une thèse » or « assumer que » in formal writing', 'Éviter les calques comme « supporter une thèse » ou « assumer que » en rédaction'),
      b('Edit an office draft and defend lexical choices in an interactive team dialogue', 'Corriger un brouillon professionnel et justifier ses choix à l’oral'),
    ],
    13,
    [
      exam(
        b('How English calques cap your TEF score at B1-B2', 'Pourquoi les calques de l’anglais plafonnent votre note'),
        b(
          'TEF examiners immediately notice when a candidate translates English word-for-word: writing *« Éventuellement, la ville supportera le projet »* or *« J’assume qu’il viendra »* causes instant ambiguity because in French **éventuellement** means *possibly*, **supporter** means *to put up with / tolerate*, and **assumer** means *to take responsibility for*!',
          'Les correcteurs du TEF repèrent aussitôt la traduction mot à mot de l’anglais. Écrire *« Éventuellement, la ville supportera le projet »* ou *« J’assume qu’il viendra »* crée un contresens : en français, **éventuellement** veut dire *peut-être*, **supporter** signifie *tolérer / endurer*, et **assumer** veut dire *prendre en charge*.',
        ),
      ),
      card(
        b('Six high-frequency false friends & their true French matches', 'Six faux amis fréquents et leur véritable équivalent'),
        b(
          'Memorize what the French word REALLY means versus the French word you actually wanted.',
          'Comparez le vrai sens du mot français et la tournure exacte à employer.',
        ),
        {
          table: {
            head: [b('False friend', 'Faux ami'), b('Real French meaning', 'Vrai sens en français'), b('What you mean (English)', 'Équivalent juste')],
            rows: [
              ['actuellement', b('at present / right now', 'en ce moment'), b('en fait / à vrai dire (actually)', 'en fait / en réalité')],
              ['éventuellement', b('possibly / if need be', 'peut-être, le cas échéant'), b('finalement / à terme (eventually)', 'à terme / finalement')],
              ['résumer', b('to summarize', 'faire un résumé'), b('reprendre (to resume)', 'reprendre (après une pause)')],
              ['supporter', b('to tolerate / bear', 'tolérer, endurer'), b('soutenir / étayer (to support)', 'soutenir un projet, une idée')],
              ['assumer', b('to take responsibility for', 'prendre en charge'), b('supposer / présumer (to assume)', 'supposer, présumer')],
              ['opportunité', b('timeliness / advisability', 'caractère opportun'), b('occasion (chance / opening)', 'une occasion (à saisir)')],
            ],
          },
        },
      ),
      flash(
        b('Idiomatic replacements for calques', 'Remplacements idiomatiques des calques'),
        [
          ['éventuellement', b('possibly / if necessary', 'peut-être, le cas échéant')],
          ['à terme / en fin de compte', b('eventually / in the long run', 'au bout du compte, avec le temps')],
          ['se rendre compte que', b('to realize that (mental)', 'prendre conscience que')],
          ['soutenir / appuyer', b('to back / support a plan', 'appuyer, défendre un projet')],
          ['reprendre le travail', b('to resume work', 'recommencer après une pause')],
          ['présumer / supposer', b('to assume / presume', 'tenir pour probable sans preuve')],
        ],
      ),
      doc(
        DOC_CALQUES,
        b('Why does Laurent warn Camille against writing « éventuellement » in DOC_CALQUES?', 'Pourquoi Laurent déconseille-t-il d’écrire « éventuellement » dans ce courriel ?'),
        [
          b('Because in French it suggests the reform is merely optional, not certain in the long run.', 'Parce qu’en français cela laisse entendre que la réforme est facultative, et non prévue à terme.'),
          b('Because « éventuellement » is an outdated slang word never used in emails.', 'Parce que « éventuellement » est un mot familier banni des courriels.'),
          b('Because it means the reform was already cancelled two months ago.', 'Parce qu’il signifie que la réforme a déjà été annulée il y a deux mois.'),
          b('Because Laurent wants to say the meeting will end at 2 p.m.', 'Parce que Laurent veut indiquer que la réunion se terminera à 14 h.'),
        ],
        {
          explain: b('In French, « éventuellement » means « maybe / if applicable », whereas English « eventually » = « finalement / à terme ».', 'En français, « éventuellement » veut dire « peut-être / le cas échéant », et non « à terme » ou « finalement ».'),
        },
      ),
      mc(
        P.best,
        [
          'Les chiffres présentés étayent solidement notre proposition budgétaire.',
          'Les chiffres présentés supportent solidement notre proposition budgétaire.',
          'Les chiffres présentés assument solidement notre proposition budgétaire.',
          'Les chiffres présentés résument solidement notre proposition budgétaire.',
        ],
        {
          fr: 'Quelle phrase exprime sans anglicisme l’idée « The figures strongly support our budget proposal » ?',
          explain: b('Use « étayer » or « soutenir » for backing an argument; « supporter » means endure/tolerate.', 'On dit « étayer » ou « soutenir » une proposition ; « supporter » signifie endurer ou tolérer.'),
        },
      ),
      hear(
        'Chers auditeurs, la circulation sur le pont Jacques-Cartier reste actuellement très dense en raison d’un chantier d’entretien. Les autorités espèrent toutefois que le trafic reprendra son rythme normal d’ici une heure, ce qui permettra à terme de sécuriser l’ouvrage avant l’hiver.',
        b('According to the radio bulletin, what is the traffic outlook on the bridge?', 'Selon ce flash radio, quelle est la situation sur le pont Jacques-Cartier ?'),
        [
          b('Traffic is heavy right now, should return to normal within an hour, and the work secures the bridge in the long run.', 'Le trafic est dense en ce moment, devrait reprendre normalement sous une heure, et les travaux sécuriseront le pont à terme.'),
          b('Traffic actually flowed smoothly earlier, and repairs will be summarized in an hour.', 'La circulation était fluide tout à l’heure et les travaux seront résumés dans une heure.'),
          b('The bridge may possibly close permanently before winter starts.', 'Le pont fermera peut-être définitivement avant l’arrivée de l’hiver.'),
          b('Engineers tolerate heavy trucks on the bridge only during rush hour.', 'Les ingénieurs tolèrent les poids lourds uniquement aux heures de pointe.'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('actuellement = right now; reprendra = will resume; à terme = in the long run / eventually.', '« Actuellement » = en ce moment ; « reprendra » = retrouvera son cours ; « à terme » = à longue échéance.'),
        },
      ),
      dlg(
        b('Fixing an anglicism-heavy draft before submission', 'Corriger un brouillon truffé d’anglicismes'),
        b('Your teammate Marc asks you to review two sentences of a briefing note before sending it to Ottawa.', 'Votre collègue Marc vous demande de relire deux phrases d’une note avant son envoi à Ottawa.'),
        [['Marc', 'm'], ['Vous', 'f2']],
        [
          [0, 'Écoute, j’ai écrit : « J’assume que le ministère va supporter notre demande et qu’on aura une réponse éventuellement. » Ça passe ?'],
          [1, {
            options: [
              'Attention, il y a trois faux amis : écris plutôt « Je présume que le ministère appuiera notre demande et que nous obtiendrons une réponse à terme. »',
              'Oui, c’est parfait ! « Supporter » et « assumer » font très administratif.',
              'Remplace seulement « éventuellement » par « actuellement », le reste est impeccable.',
            ],
            explain: b('Replace « j’assume » -> « je présume », « supporter » -> « appuyer / soutenir », and « éventuellement » -> « à terme / finalement ».', 'Trois corrections clés : « présumer » (et non assumer), « appuyer » (et non supporter) et « à terme » (et non éventuellement).'),
          }],
          [0, 'Merci ! Et pour dire que la séance redémarre à 15 h, je mets « La séance résumera à 15 h » ?'],
          [1, {
            options: [
              'Non, « résumer » veut dire faire un résumé ! Dis plutôt : « La séance reprendra à 15 h. »',
              'Oui, « résumer » s’emploie très bien pour redémarrer une réunion.',
              'Mets plutôt « La séance supportera à 15 h », c’est plus soutenu.',
            ],
            explain: b('To resume = reprendre; résumer = to summarize.', '« Reprendre » = recommencer après une interruption ; « résumer » = synthétiser en peu de mots.'),
          }],
        ],
      ),
      gap(
        P.completeText,
        'On ne saurait ___ sans preuve que les usagers adhèrent au projet ; après une pause estivale, les consultations doivent ___ dès septembre pour aboutir ___ à un accord durable.',
        [['présumer'], ['reprendre'], ['finalement']],
        {
          choices: [
            ['présumer', 'assumer', 'résumer'],
            ['reprendre', 'résumer', 'supporter'],
            ['finalement', 'actuellement', 'éventuellement'],
          ],
          explain: b('présumer (assume), reprendre (resume), finalement (eventually).', 'Présumer (supposer), reprendre (redémarrer) et finalement (en fin de compte).'),
        },
      ),
      pairs(
        P.match,
        [
          ['eventually (in the end)', b('finalement / à terme', 'au bout du compte')],
          ['actually (in fact)', b('en fait / en réalité', 'contrairement aux apparences')],
          ['to resume (restart)', b('reprendre', 'recommencer après une pause')],
          ['to assume (suppose)', b('supposer / présumer', 'tenir pour probable')],
          ['to support (a thesis)', b('soutenir / étayer', 'apporter des arguments à')],
        ],
      ),
      dict(
        'Nous reprendrons la séance dès que chacun aura pris connaissance des données actuelles.',
        {
          voice: 'm',
          hint: b('Watch « reprendrons » (resume) and « actuelles » (current, feminine plural agreeing with données).', 'Attention à « reprendrons » et à l’accord féminin pluriel « actuelles ».'),
        },
      ),
    ],
    [
      b('Actuellement = currently (not actually -> en fait); éventuellement = possibly (not eventually -> finalement / à terme).', 'Actuellement = en ce moment (et non « en fait ») ; éventuellement = peut-être (et non « à terme »).'),
      b('To resume = reprendre (never résumer); to assume = supposer / présumer (never assumer); to support = soutenir / étayer.', 'Reprendre (et non résumer) ; supposer / présumer (et non assumer) ; soutenir / étayer (et non supporter).'),
      b('In formal TEF prose, replace « opportunité » (timeliness) with « occasion » when referring to a chance or job opening.', 'À l’écrit soutenu, préférez « occasion » à « opportunité » pour désigner une chance à saisir.'),
    ],
    [
      ['à terme', b('eventually / in the long run', 'au bout d’un certain délai')],
      ['étayer', b('to substantiate / back up', 'appuyer par des preuves')],
      ['présumer', b('to assume / presume', 'tenir pour probable')],
      ['reprendre', b('to resume', 'recommencer après une pause')],
      ['une occasion', b('an opportunity / chance', 'circonstance favorable')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-16-l4-preposition-clinic', 'tef26-gr-16-l4-prepositions-verbales'],
    b('Verb preposition clinic: meaning-shifting constructions', 'Clinique des prépositions verbales : sens et construction'),
    b('Control verbs whose meaning transforms when you switch between à, de, en, or no preposition.', 'Maîtriser les verbes dont le sens bascule selon la préposition (à, de, en ou construction directe).'),
    [
      b('Distinguish manquer de vs manquer à and tenir à vs tenir de', 'Distinguer manquer de / manquer à et tenir à / tenir de'),
      b('Master croire quelqu’un, croire à, and croire en with C1 accuracy', 'Employer avec justesse croire quelqu’un, croire à et croire en'),
      b('Choose accurately between décider de, se décider à, s’attendre à, and consentir à', 'Alterner correctement décider de, se décider à, s’attendre à et consentir à'),
    ],
    13,
    [
      tip(
        b('One verb, two worlds: how a single preposition flips meaning', 'Une seule préposition qui change tout le sens'),
        b(
          'In TEF Lexique & Structure and Listening, verbs paired with the wrong preposition change meaning completely: **manquer de temps** means *to lack time*, whereas **manquer à ses engagements** means *to fail in one’s commitments*! Always read the three words **after** the blank before picking `à`, `de`, or `en`.',
          'En lexique et à l’écoute au TEF, changer de préposition renverse le sens : **manquer de temps** signifie *ne pas avoir assez de temps*, mais **manquer à ses engagements** signifie *trahir ses promesses* ! Lisez toujours les mots situés **après** le trou avant de choisir `à`, `de` ou `en`.',
        ),
      ),
      card(
        b('Six high-value prepositional contrasts', 'Six oppositions prépositionnelles décisives'),
        b(
          'Study each pair side by side to lock in both syntax and nuance.',
          'Observez chaque paire côte à côte pour fixer construction et nuance.',
        ),
        {
          table: {
            head: [b('Construction A', 'Construction A'), b('Construction B', 'Construction B')],
            rows: [
              ['manquer de + nom (lack: manquer d’argent)', 'manquer à + devoir/personne (fail in / miss: manquer à sa parole)'],
              ['tenir à + inf./nom (care deeply / insist on)', 'tenir de + nom (resemble / inherit from: tenir de son père)'],
              ['servir à + inf./nom (be used for: sert à écrire)', 'servir de + nom (act as / serve as: sert de bureau)'],
              ['décider de + inf. (decide promptly)', 'se décider à + inf. (finally make up one’s mind)'],
              ['attendre qqn/qqch (wait for)', 's’attendre à + nom/inf. (expect something)'],
              ['croire à (believe in existence/truth)', 'croire en (have deep faith/trust in: croire en l’avenir)'],
            ],
          },
        },
      ),
      flash(
        b('High-yield C1 prepositional verbs', 'Verbes prépositionnels clés (B2-C1)'),
        [
          ['consentir à (+ inf./nom)', b('to agree / consent to', 'accepter volontiers')],
          ['renoncer à (+ inf./nom)', b('to give up / abandon', 'abandonner un projet')],
          ['se méfier de', b('to distrust / be wary of', 'n’avoir pas confiance en')],
          ['contribuer à', b('to contribute to', 'participer à un résultat')],
          ['s’en prendre à', b('to attack / blame someone', 'attaquer, critiquer vivement')],
          ['se passer de', b('to do without', 'vivre ou agir sans')],
        ],
      ),
      mc(
        P.form,
        ['à', 'de', 'sur', 'pour'],
        {
          fr: 'Malgré de longues hésitations, la municipalité a finalement consenti ___ financer la piste cyclable.',
          explain: b('« Consentir à + infinitive » = agree to do something.', 'Le verbe « consentir » se construit toujours avec la préposition « à » devant un infinitif ou un nom.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The minister failed to honour her public commitments.', 'La ministre n’a pas respecté ses promesses publiques.'),
          b('The minister did not have enough official commitments.', 'La ministre n’avait pas assez de responsabilités publiques.'),
          b('The minister missed her colleagues during the summit.', 'Ses collègues lui ont beaucoup manqué durant le sommet.'),
          b('The minister hesitated before making a new promise.', 'La ministre a hésité avant de faire une nouvelle promesse.'),
        ],
        {
          fr: 'Que signifie : « En refusant de publier les comptes, la ministre a manqué à ses engagements » ?',
          explain: b('« Manquer à ses engagements » = fail in one’s duties/promises; « manquer de » would mean lacking.', '« Manquer à » + devoir/promesse signifie ne pas tenir parole ; « manquer de » exprime l’absence.'),
        },
      ),
      gap(
        P.completeText,
        'Nos bénévoles tiennent ___ remercier les donateurs : ce local provisoire nous sert ___ entrepôt cet hiver, mais nous devons aussi veiller ___ ce que personne ne manque ___ matériel essentiel.',
        [['à'], ['de'], ['à'], ['de']],
        {
          choices: [
            ['à', 'de', 'en'],
            ['de', 'à', 'pour'],
            ['à', 'de', 'sur'],
            ['de', 'à', 'en'],
          ],
          explain: b('tenir à + inf. (insist on); servir de + noun (act as); veiller à ce que (ensure that); manquer de (lack).', 'Tenir à remercier, servir d’entrepôt, veiller à ce que, manquer de matériel.'),
        },
      ),
      sort(
        b('Sort each verb by its required preposition: « à » or « de ».', 'Classez chaque verbe selon la préposition exigée : « à » ou « de ».'),
        [b('Followed by « à »', 'Suivi de « à »'), b('Followed by « de »', 'Suivi de « de »')],
        [
          ['renoncer', 0],
          ['se méfier', 1],
          ['contribuer', 0],
          ['se passer', 1],
          ['s’attendre', 0],
          ['se souvenir', 1],
        ],
      ),
      ord(
        P.order,
        'Le comité a finalement renoncé à imposer cette mesure coûteuse.',
        {
          tr: b('The committee finally gave up imposing this costly measure.', 'Le comité a finalement renoncé à imposer cette mesure coûteuse.'),
          extra: ['de'],
          explain: b('Renoncer ALWAYS takes « à » before an infinitive or noun.', '« Renoncer » est toujours suivi de la préposition « à ».'),
        },
      ),
      hear(
        'Attention au piège fréquent : ne dites pas que nous attendons une hausse des prix si vous voulez dire que nous l’anticipons. Dites plutôt que nous nous attendons à une hausse modérée, et que nous comptons remédier à ce déséquilibre avant l’été.',
        b('What distinction does the speaker emphasize?', 'Quelle distinction le locuteur met-il en avant ?'),
        [
          b('Using « s’attendre à » for anticipating a price rise and « remédier à » for fixing the imbalance.', 'Employer « s’attendre à » pour anticiper une hausse et « remédier à » pour corriger le déséquilibre.'),
          b('Waiting physically for prices to rise before taking any action.', 'Attendre passivement que les prix montent avant d’intervenir.'),
          b('Replacing « remédier à » with « pallier à » in summer reports.', 'Remplacer « remédier à » par « pallier à » dans les rapports d’été.'),
          b('Giving up on regulating prices before the end of summer.', 'Renoncer à réguler les prix avant la fin de l’été.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('« Attendre » = wait for; « s’attendre à » = anticipate/expect; « remédier à » = fix/remedy.', '« Attendre » = patienter ; « s’attendre à » = anticiper ; « remédier à » = corriger.'),
        },
      ),
      say(
        'Je tiens à souligner que cette salle sert d’accueil provisoire et que nous ne manquons pas de ressources.',
        b('I want to stress that this room serves as a temporary reception area and that we do not lack resources.', 'Je tiens à rappeler que cette salle sert d’accueil provisoire et que nous ne manquons pas de moyens.'),
        { tip: b('Contrast « tenir à » (insist), « servir de » (act as), and « manquer de » (lack) smoothly.', 'Enchaînez nettement « tenir à », « servir de » et « manquer de ».'), },
      ),
      pairs(
        P.match,
        [
          ['veiller à', b('to ensure / make sure that', 's’assurer attentivement de')],
          ['s’en prendre à', b('to lash out at / blame', 'attaquer ou accuser quelqu’un')],
          ['se passer de', b('to do without', 'se dispenser de')],
          ['s’en remettre à', b('to leave it up to / trust', 'confier la décision à')],
          ['revenir sur', b('to revisit / go back on', 'réexaminer ou annuler un choix')],
        ],
      ),
    ],
    [
      b('Manquer de = lack; manquer à = fail in (a duty) or be missed by someone.', 'Manquer de = être privé de ; manquer à = ne pas respecter (un devoir) ou provoquer l’absence.'),
      b('Tenir à = value / insist on; tenir de = take after / resemble.', 'Tenir à = attacher du prix à ; tenir de = ressembler à.'),
      b('S’attendre à = expect/anticipate; servir de = function as; renoncer à / consentir à / veiller à always take « à ».', 'S’attendre à = prévoir ; servir de = faire office de ; renoncer à, consentir à et veiller à prennent toujours « à ».'),
    ],
    [
      ['consentir à', b('to consent / agree to', 'donner son accord pour')],
      ['manquer à', b('to fail in (a promise/duty)', 'ne pas honorer un engagement')],
      ['se méfier de', b('to distrust / be wary of', 'rester prudent envers')],
      ['veiller à', b('to see to / ensure', 'prendre soin que quelque chose soit fait')],
      ['s’en remettre à', b('to leave it to / rely on', 'faire confiance à quelqu’un pour décider')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-16-l5-devoir-note', 'tef26-gr-16-l5-devoir-note-fr'],
    b('Graded TEF Assignment: Paronyms, False Friends & Prepositions', 'Devoir noté type TEF : paronymes, faux amis et prépositions'),
    b('Put your B2-C1 lexical precision to the test in a timed TEF-style assessment combining reading, listening, syntax, and corrective writing.', 'Validez votre maîtrise B2-C1 grâce à un devoir noté type TEF mêlant lecture, écoute, syntaxe et réécriture corrective.'),
    [
      b('Solve timed TEF Reading and Listening questions with paronym and calque distractors', 'Résoudre des questions minutées de CE et CO piégées par des paronymes et des faux amis'),
      b('Select exact verbal prepositions and direct objects in multi-blank cloze items', 'Choisir avec rigueur prépositions verbales et compléments directs en texte lacunaire'),
      b('Write a 85-125 word corrective memo eliminating English calques and paronym errors', 'Rédiger une note corrective de 85 à 125 mots sans calques ni confusions paronymiques'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Rules & Timing', 'Devoir noté type TEF : consignes et barème'),
        b(
          'Simulate official TEF 2026 testing conditions: answer every timed prompt carefully (zero penalty for guessing in CE/CO, so never skip an item). Watch for **one-letter paronyms**, **direct-object traps** (**pallier**, **se rappeler**), and **false friends**, then finish with a **85-125 word** corrective memo.',
          'Conditions proches de l’examen TEF 2026 : répondez à chaque question minutée sans jamais laisser de blanc (aucun point négatif en CE/CO). Surveillez les **paronymes à une lettre près**, les **régimes directs** (**pallier**, **se rappeler**) et les **faux amis**, puis rédigez une note corrective de **85 à 125 mots**.',
        ),
      ),
      doc(
        DOC_EXAM_PRESS,
        b('In DOC_EXAM_PRESS, why do experts reject the rail operator’s explanation?', 'Dans cet article, pourquoi les experts contestent-ils l’explication de l’exploitant ferroviaire ?'),
        [
          b('Because the operator was supposed to upgrade signals earlier and its excuse appears unreasonable.', 'Parce que la direction devait moderniser la signalisation plus tôt et que son motif paraît peu crédible.'),
          b('Because the two trains engaged in secret illegal collusion near Laval.', 'Parce que les deux trains se sont livrés à une collusion illicite près de Laval.'),
          b('Because suppliers broke into the station by force to delay deliveries.', 'Parce que les fournisseurs sont entrés dans la gare par effraction.'),
          b('Because the incident resulted from a brand-new law enacted last fall.', 'Parce que l’incident découle d’une loi entrée en vigueur à l’automne.'),
        ],
        {
          timer: 75,
          explain: b('« Collision » = crash; « était censée » = was supposed to; « invoque » = cites as excuse; « peu sensée » = unreasonable.', '« Était censée moderniser » + « explication jugée peu sensée » montrent le décalage entre obligation prévue et justification.'),
        },
      ),
      hear(
        'Mesdames, Messieurs, la séance du conseil reprendra finalement à seize heures. Avant de voter le budget, les élus entendent évoquer le rapport d’audit afin de pallier les retards constatés l’hiver dernier, et non assumer de nouvelles dépenses superflues.',
        b('What will the council actually do when the session resumes at 4 p.m.?', 'Que fera réellement le conseil lors de la reprise de la séance à 16 h ?'),
        [
          b('Restart at 4 p.m. and bring up the audit report to address last winter’s delays without taking on unnecessary new expenses.', 'Reprendre à 16 h et mentionner le rapport d’audit pour compenser les retards sans engager de dépenses superflues.'),
          b('Summarize the budget at 4 p.m. and possibly approve extra unnecessary spending.', 'Résumer le budget à 16 h et approuver éventuellement de nouvelles dépenses.'),
          b('Assume that the audit report already resolved all delays last winter.', 'Présumer que le rapport d’audit a déjà résolu tous les retards l’hiver dernier.'),
          b('Cancel the winter budget vote to tolerate delays from suppliers.', 'Annuler le vote du budget pour tolérer les retards des fournisseurs.'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('reprendra finalement = will eventually resume; évoquer = mention; pallier les retards = make up for delays; assumer = take on.', '« Reprendra finalement » (redémarrer au bout du compte), « évoquer » (mentionner), « pallier les retards » et « assumer des dépenses ».'),
        },
      ),
      mc(
        P.best,
        [
          'Pour pallier ce déficit, le conseil devra remédier aux failles du contrôle interne.',
          'Pour pallier à ce déficit, le conseil devra remédier les failles du contrôle interne.',
          'Pour pallier ce déficit, le conseil devra se rappeler de toutes les failles.',
          'Pour pallier à ce déficit, le conseil devra consentir de contrôler les failles.',
        ],
        {
          fr: 'Choisissez la phrase grammaticalement irréprochable en style soutenu :',
          timer: 35,
          explain: b('« Pallier » takes a direct object (« pallier ce déficit ») while « remédier » takes « à » (« remédier aux failles »).', '« Pallier » est transitif direct et « remédier » se construit avec « à ».'),
        },
      ),
      mc(
        P.word,
        ['présume', 'assume', 'supporte', 'résume'],
        {
          fr: 'Dans l’attente d’un avis officiel, la direction ___ que le calendrier initial demeure valable.',
          timer: 35,
          explain: b('« Présumer que » = suppose/assume tentatively; « assumer » means take responsibility for a role or fact.', 'Pour « supposer sans certitude », le français emploie « présumer » ou « supposer », jamais « assumer ».'),
        },
      ),
      mc(
        P.form,
        ['à', 'de', 'sur', 'pour'],
        {
          fr: 'Bien qu’elle ait longtemps hésité, l’équipe s’est finalement décidée ___ accepter ce compromis.',
          timer: 35,
          explain: b('« Décider de » (active) vs « se décider à » (reflexive: make up one’s mind to).', 'Attention au pronominal : « décider de faire », mais « se décider à faire ».'),
        },
      ),
      gap(
        P.completeText,
        'Les responsables étaient ___ prévenir les usagers avant la fermeture ; compte tenu de la ___ actuelle, ils cherchent désormais à ___ à ce manque de communication.',
        [['censés'], ['conjoncture'], ['remédier']],
        {
          choices: [
            ['censés', 'sensés', 'assurés'],
            ['conjoncture', 'conjecture', 'collision'],
            ['remédier', 'pallier', 'renoncer'],
          ],
          explain: b('être censé + inf.; la conjoncture actuelle; remédier à (note the « à » right after the blank!).', '« Étaient censés » (supposés), « conjoncture actuelle » et « remédier » (à cause du « à » qui suit le trou).'),
        },
      ),
      ord(
        P.order,
        'Cette clause vise à pallier toute ambiguïté dans le contrat de location.',
        {
          tr: b('This clause aims to eliminate any ambiguity in the lease contract.', 'Cette clause vise à pallier toute ambiguïté dans le contrat de location.'),
          extra: ['pour'],
          explain: b('Viser à + pallier (direct object!) toute ambiguïté.', '« Viser à » + « pallier » sans « à » devant « toute ambiguïté ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['invoquer', b('to cite as a justification', 'avancer comme excuse ou preuve')],
          ['évoquer', b('to mention / call to mind', 'rappeler à l’esprit')],
          ['effraction', b('break-in / forced entry', 'ouverture forcée d’un accès')],
          ['infraction', b('violation of a rule or law', 'transgression d’une règle')],
          ['présumer', b('to assume / suppose', 'croire probable avant preuve')],
        ],
      ),
      write(
        b('Capstone Memo: Rectify a trap-filled draft (85-125 words)', 'Tâche finale : rédiger une note corrective (85-125 mots)'),
        b('Write an 85-125 word corrective internal memo regarding winter bus delays. State clearly: (1) what the transit operator was supposed to do (être censé), (2) how it must compensate for the driver shortage (pallier + direct object), (3) why it cannot cite winter weather conditions (invoquer + conjoncture), and (4) how it will ultimately support (soutenir / finalement) local teams starting Monday.', 'Rédigez une note interne corrective (85 à 125 mots) au sujet de retards de bus hivernaux. Précisez : (1) ce que l’exploitant était censé faire, (2) comment pallier la pénurie de conducteurs (sans « à »), (3) pourquoi il ne saurait invoquer la conjoncture hivernale, et (4) comment l’entreprise s’engage finalement à soutenir vos équipes dès lundi.'),
        85,
        125,
        [
          b('Uses censé(e), conjoncture, and invoquer accurately', 'Emploie avec exactitude censé(e), conjoncture et invoquer'),
          b('Uses pallier with a direct object (and remédier à if used) + se rappeler without « de »', 'Respecte le régime direct de pallier (et de se rappeler sans « de »)'),
          b('Replaces English calques with finalement, soutenir, and reprendre within 85-125 words', 'Remplace les faux amis par finalement, soutenir et reprendre en 85 à 125 mots'),
        ],
        'À l’attention de la direction,\nLa note interne diffusée hier comporte plusieurs imprécisions qu’il convient de rectifier sans tarder. Tout d’abord, la société de transport n’était pas censée réduire la cadence matinale : elle devait uniquement pallier la pénurie temporaire de conducteurs en réorganisant les lignes secondaires. Par ailleurs, le prestataire ne saurait invoquer la conjoncture hivernale pour justifier ces retards, puisque ses engagements contractuels prévoyaient ces aléas. Nous nous rappelons parfaitement les garanties formulées lors de l’appel d’offres. En conséquence, le service reprendra son horaire normal dès lundi, et l’entreprise s’engage finalement à soutenir nos équipes locales pour remédier durablement à ces dysfonctionnements.',
        {
          phrases: ['n’était pas censée', 'pallier la pénurie', 'invoquer la conjoncture', 'nous nous rappelons', 'reprendra', 'finalement à soutenir', 'remédier durablement à'],
          modelNote: b('Notice every trap neutralized cleanly: censée, pallier + direct noun, invoquer la conjoncture, se rappeler + direct noun, reprendre, finalement, soutenir, remédier à.', 'Chaque piège est déjoué : censée, pallier + COD, invoquer la conjoncture, se rappeler + COD, reprendre, finalement, soutenir, remédier à.'),
        },
      ),
    ],
    [
      b('Always check the word immediately after a verb blank before picking à, de, or a direct object.', 'Vérifiez toujours le mot qui suit le verbe avant de choisir à, de ou un complément direct.'),
      b('In TEF Reading and Listening, catch one-letter paronym swaps (censé/sensé, collision/collusion, conjoncture/conjecture).', 'En CE et CO au TEF, repérez les paronymes à une lettre près (censé/sensé, collision/collusion, conjoncture/conjecture).'),
      b('Eliminate English calques (supporter, assumer, résumer, éventuellement) systematically during self-editing.', 'Chassez systématiquement les calques anglais (supporter, assumer, résumer, éventuellement) lors de votre relecture.'),
    ],
    [
      ['pallier un manque', b('to make up for a shortage', 'compenser une insuffisance (sans « à »)')],
      ['remédier à', b('to fix / remedy', 'apporter une solution à')],
      ['être censé', b('to be supposed to', 'être supposé devoir faire')],
      ['sensé', b('sensible / wise', 'qui a du bon sens')],
      ['la conjoncture', b('current economic climate', 'ensemble des circonstances présentes')],
    ],
  ),
];

export default lessons;

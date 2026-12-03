import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'TEF Canada and TEFAQ listening recordings regularly feature Québec and Canadian Francophone speakers alongside European French voices. This B1 course adapts your ear to key Québec phonetic shifts (including tu/di assibilation and interrogative -tu), everyday Canadian vocabulary (achalandé, dépanneur, fin de semaine, courriel, cellulaire, magasinage, être tanné de), winter and transit announcements, and Radio-Canada interviews.',
    'Les enregistrements de compréhension orale du TEF Canada et du TEFAQ mêlent régulièrement voix québécoises ou canadiennes et français d’Europe. Ce cours B1 habitue votre oreille aux particularités phonétiques du Québec (assibilation de t/d devant i/u, particule -tu), au vocabulaire courant canadien (achalandé, dépanneur, fin de semaine, courriel, cellulaire, magasinage, être tanné de), aux annonces d’hiver et aux entrevues radio.',
  ),
  outcomes: [
    b('Recognize everyday Canadian French vocabulary (courriel, cellulaire, dépanneur, magasinage, fin de semaine) instantly', 'Reconnaître instantanément le lexique canadien courant (courriel, cellulaire, dépanneur, magasinage, fin de semaine)'),
    b('Decode Québec tu/di assibilation, meal terms, and colloquial feelings like être tanné de', 'Décoder l’assibilation québécoise (tu/di), les repas et des expressions comme être tanné de'),
    b('Follow municipal snow-removal, STM transit, and service voicemails in Montréal, Québec City, and Ottawa', 'Comprendre annonces de déneigement, transports et messageries de Montréal, Québec et Ottawa'),
    b('Catch key facts and speaker attitudes in Radio-Canada style reports and workplace calls', 'Saisir faits clés et attitudes dans des chroniques type Radio-Canada et appels professionnels'),
  ],
};

const C = 'tef26-co-09';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-09-l1-canadian-french-lexicon', 'tef26-co-09-l1-lexique-quebec-canada'],
    b('Everyday Canadian French vocabulary in TEF & TEFAQ', 'Lexique canadien courant au TEF et TEFAQ'),
    b('Master core Québec and Canadian words heard across offices, shops, and weekend plans without hesitation.', 'Maîtriser les mots canadiens et québécois essentiels entendus au travail, dans les commerces et pour la fin de semaine.'),
    [
      b('Understand why Canadian French appears on TEF Canada and TEFAQ listening items', 'Comprendre la place du français canadien dans la CO du TEF Canada et du TEFAQ'),
      b('Match courriel, cellulaire, dépanneur, magasinage, fin de semaine, and achalandé to their meanings', 'Associer courriel, cellulaire, dépanneur, magasinage, fin de semaine et achalandé à leur sens exact'),
      b('Track schedule and crowd cues in Montreal and Québec City voicemails', 'Suivre horaires et affluence dans des messages vocaux de Montréal et de Québec'),
    ],
    12,
    [
      exam(
        b('TEF Canada & TEFAQ: understand Québec usage, speak clear standard French', 'TEF Canada et TEFAQ : comprendre le Québec, parler un français clair'),
        b(
          'The modernized **TEF Canada / TEFAQ Listening test** (40 questions, 40 minutes, single play, zero penalty) includes voices from **Montréal, Québec City, Ottawa, and Radio-Canada** as well as France. You never have to imitate a Québec accent in speaking, **only understand Canadian vocabulary and pronunciation naturally** when listening.',
          'Le **TEF Canada / TEFAQ (CO)** modernisé (40 questions, 40 minutes, écoute unique, zéro point négatif) intègre des voix de **Montréal, Québec, Ottawa et Radio-Canada** en plus de la France. Vous n’avez pas à imiter l’accent québécois à l’oral : il suffit de **comprendre naturellement ce vocabulaire et cette prononciation** à l’écoute.',
        ),
      ),
      culture(
        b('Six Canadian French words you hear every week', 'Six mots canadiens incontournables'),
        b(
          'In Canadian offices, ads, and daily calls, six standard terms replace common France expressions:\n• **un courriel** (an email, used officially across Canada instead of *un mail*)\n• **un cellulaire** (a mobile phone, instead of *un portable*)\n• **la fin de semaine** (the weekend, instead of *le week-end*)\n• **le magasinage / magasiner** (shopping / to go shopping)\n• **un dépanneur** (a neighborhood convenience store open late)\n• **achalandé** (busy / crowded with customers, e.g., *un centre commercial très achalandé*).',
          'Au Canada, six termes courants remplacent des mots fréquents en France :\n• **un courriel** (messagerie électronique, terme officiel au lieu de *mail*)\n• **un cellulaire** (téléphone mobile, au lieu de *portable*)\n• **la fin de semaine** (samedi et dimanche, au lieu de *week-end*)\n• **le magasinage / magasiner** (achats en magasin / faire du shopping)\n• **un dépanneur** (épicerie de proximité ouverte tard)\n• **achalandé** (très fréquenté, plein de monde, comme *un magasin achalandé*).',
        ),
        {
          ex: [
            ['Envoie-moi le devis par courriel ou appelle-moi sur mon cellulaire.', b('Send me the quote by email or call my cell phone.', 'Envoie-moi le devis par e-mail ou appelle mon portable.')],
            ['Je fais mon magasinage le matin pour éviter les rues trop achalandées.', b('I do my shopping in the morning to avoid crowded streets.', 'Je fais mes achats le matin pour éviter la foule.')],
          ],
        },
      ),
      flash(
        b('Core Canadian French flashcards', 'Cartes mémoire : français canadien'),
        [
          ['un courriel', b('an email', 'message électronique')],
          ['un cellulaire', b('a mobile / cell phone', 'téléphone mobile')],
          ['la fin de semaine', b('the weekend', 'samedi et dimanche')],
          ['le magasinage', b('shopping', 'fait de visiter les magasins pour acheter')],
          ['un dépanneur', b('corner / convenience store', 'petit commerce de quartier ouvert tard')],
          ['achalandé', b('busy / crowded (Québec usage)', 'très fréquenté par les clients')],
        ],
      ),
      hear(
        'Allô Sophie ! Cette fin de semaine, je vais faire du magasinage sur la rue Sainte-Catherine, mais comme le quartier est très achalandé le samedi après-midi, je préfère y aller dimanche matin dès l’ouverture.',
        b('Why does the speaker prefer going shopping on Sunday morning?', 'Pourquoi la locutrice préfère-t-elle faire ses achats dimanche matin ?'),
        [
          b('Because Rue Sainte-Catherine is too crowded on Saturday afternoon', 'Parce que la rue Sainte-Catherine est trop fréquentée le samedi après-midi'),
          b('Because all stores in Montreal are closed on Saturdays', 'Parce que tous les magasins de Montréal ferment le samedi'),
          b('Because she has to work at the office all Saturday', 'Parce qu’elle travaille au bureau tout le samedi'),
          b('Because Sunday morning has a 50 % discount everywhere', 'Parce que tout est à moitié prix le dimanche matin'),
        ],
        {
          voice: 'f',
          explain: b('"Très achalandé" in Québec means very busy/crowded, so she avoids Saturday afternoon and shops Sunday morning.', '« Achalandé » signifie très fréquenté au Québec : elle évite la foule du samedi après-midi.'),
        },
      ),
      hear(
        'Salut Marc, c’est Patrick ! J’arrête au dépanneur du coin chercher du lait et du pain. Appelle-moi sur mon cellulaire si tu as besoin d’autre chose, parce que je ne consulte pas mes courriels dans l’auto.',
        b('How should Marc reach Patrick if he needs something else?', 'Comment Marc doit-il joindre Patrick s’il a besoin d’autre chose ?'),
        [
          b('By calling him on his mobile phone', 'En l’appelant sur son téléphone portable'),
          b('By sending him an urgent email right away', 'En lui envoyant tout de suite un courriel'),
          b('By meeting him inside his office building', 'En le retrouvant directement à son bureau'),
          b('By waiting until the corner store closes tonight', 'En attendant la fermeture du magasin ce soir'),
        ],
        {
          voice: 'm',
          explain: b('Patrick is in the car stopping at the corner store ("dépanneur") and checks his cell phone ("cellulaire"), not emails ("courriels").', 'Patrick s’arrête au dépanneur et ne lit pas ses courriels en voiture : il faut l’appeler sur son cellulaire.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un courriel', b('an email', 'courrier électronique')],
          ['un cellulaire', b('a mobile phone', 'téléphone portable')],
          ['la fin de semaine', b('the weekend', 'le samedi et le dimanche')],
          ['le magasinage', b('going shopping', 'visite des boutiques')],
          ['un dépanneur', b('convenience store', 'épicerie de quartier')],
          ['achalandé', b('busy / crowded', 'plein de clients')],
        ],
      ),
      sort(
        b('Sort each word into Québec / Canada standard or France standard.', 'Classez chaque mot selon son usage courant : Québec / Canada ou France.'),
        [b('Québec / Canada', 'Québec / Canada'), b('France', 'France')],
        [
          ['la fin de semaine', 0],
          ['le week-end', 1],
          ['un courriel', 0],
          ['un e-mail', 1],
          ['le magasinage', 0],
          ['le shopping', 1],
        ],
      ),
      gap(
        P.completeText,
        'Cette ___ , j’évite les boutiques pour mon ___ parce que c’est trop ___ ; j’achèterai juste du jus au ___ près de chez moi.',
        [['fin de semaine'], ['magasinage'], ['achalandé'], ['dépanneur']],
        {
          choices: [
            ['fin de semaine', 'matinée', 'réunion'],
            ['magasinage', 'courriel', 'bureau'],
            ['achalandé', 'calme', 'fermé'],
            ['dépanneur', 'cellulaire', 'calendrier'],
          ],
          explain: b('Weekend (fin de semaine), shopping (magasinage), busy (achalandé), convenience store (dépanneur).', 'Fin de semaine, magasinage, magasin achalandé, dépanneur de quartier.'),
        },
      ),
      ord(
        P.order,
        'Envoie-moi les documents par courriel avant la fin de semaine.',
        {
          tr: b('Send me the documents by email before the weekend.', 'Envoie-moi les documents par courriel avant la fin de semaine.'),
          extra: ['jamais'],
          explain: b('Imperative verb + indirect pronoun (Envoie-moi) + object + method (par courriel) + deadline.', 'Impératif avec pronom (Envoie-moi) + objet + moyen + échéance.'),
        },
      ),
      conj(
        'magasiner',
        b('Present tense (Québec: going shopping)', 'Présent (faire du shopping au Québec)'),
        [
          ['je', 'magasine'],
          ['tu', 'magasines'],
          ['il / elle', 'magasine'],
          ['nous', 'magasinons'],
          ['vous', 'magasinez'],
          ['ils / elles', 'magasinent'],
        ],
        {
          given: [0, 3],
          explain: b('Standard regular -er verb in Québec and Canadian French: je magasine, nous magasinons.', 'Verbe régulier du 1er groupe : je magasine, nous magasinons, ils magasinent.'),
        },
      ),
      say(
        'Le stationnement du centre commercial est vraiment achalandé cette fin de semaine.',
        b('The shopping-mall parking lot is really busy this weekend.', 'Le parking du centre commercial est très fréquenté ce week-end.'),
      ),
    ],
    [
      b('Notice six core equivalents: courriel (email), cellulaire (mobile), fin de semaine (weekend), magasinage (shopping), dépanneur (corner shop), achalandé (crowded).', 'Retenez six équivalents clés : courriel, cellulaire, fin de semaine, magasinage, dépanneur, achalandé.'),
      b('In Québec, achalandé describes how busy or crowded a place is with people, not how well-stocked its shelves are.', 'Au Québec, achalandé veut dire très fréquenté par le public.'),
      b('You only need passive comprehension of Canadian usage on TEF/TEFAQ listening: answer in clear standard French.', 'Au TEF/TEFAQ, comprenez les expressions canadiennes sans avoir à les imiter à l’oral.'),
      b('Canadian terms like courriel and fin de semaine are formal as well as everyday in Montréal and Ottawa.', 'Courriel et fin de semaine s’emploient aussi bien dans un bureau qu’entre amis au Canada.'),
    ],
    [
      ['un dépanneur', b('a neighborhood convenience store', 'petit commerce ouvert tard')],
      ['achalandé', b('busy / crowded with customers', 'où il y a beaucoup de monde')],
      ['le magasinage', b('shopping', 'achats dans les commerces')],
      ['un cellulaire', b('a mobile phone', 'téléphone portable')],
      ['un courriel', b('an email', 'message électronique')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-09-l2-phonetics-assibilation', 'tef26-co-09-l2-assibilation-et-voyelles'],
    b('Québec phonetics: tu/di assibilation & spoken cues', 'Phonétique québécoise : assibilation tu/di et expressions'),
    b('Tune your ear to Québec tu/di assibilation, the question marker -tu, and emotional cues like être tanné de.', 'Habituer son oreille à l’assibilation tu/di, à la particule -tu et à des expressions comme être tanné de.'),
    [
      b('Recognize t -> ts and d -> dz before i and u (tu/di assibilation) in fast speech', 'Reconnaître l’assibilation (t -> ts, d -> dz devant i et u) à débit normal'),
      b('Decode the Québec yes/no particle -tu (Tu viens-tu ?) without misreading grammar', 'Comprendre la particule interrogative -tu (Tu viens-tu ?) sans contresens'),
      b('Understand emotional expressions: être tanné de, avoir de la misère à, pantoute', 'Saisir les nuances affectives : être tanné de, avoir de la misère à, pantoute'),
    ],
    12,
    [
      culture(
        b('How tu/di assibilation works in Québec French', 'Comment fonctionne l’assibilation tu/di au Québec'),
        b(
          'One of the clearest features of Québec and Canadian French is **assibilation**: when **/t/** or **/d/** comes right before the high vowels **i** or **u**, speakers add a crisp **s** or **z** friction:\n• **t + i / u** sounds like **ts**: *tu* ("tsu"), *petit* ("petsit"), *matin* ("matsin"), *voiture* ("voitsure")\n• **d + i / u** sounds like **dz**: *dire* ("dzire"), *lundi* ("lundzi"), *midi* ("midzi"), *étudiant* ("étsudzian")\nOnce your ear expects this **ts / dz** texture, words like *petit* and *mardi* become effortless!',
          'Un trait très caractéristique du français québécois est l’**assibilation** : devant les voyelles fermées **i** ou **u**, **/t/** et **/d/** prennent un léger souffle **s** ou **z** :\n• **t + i / u** s’entend **ts** : *tu* (« tsu »), *petit* (« petsit »), *matin* (« matsin »), *voiture* (« voitsure »)\n• **d + i / u** s’entend **dz** : *dire* (« dzire »), *lundi* (« lundzi »), *midi* (« midzi »), *étudiant* (« étsudziant »)\nUne fois ce réflexe acquis, vous reconnaissez immédiatement chaque mot familier !',
        ),
        {
          ex: [
            ['Ce petit mardi matin, tu prends l’autobus à midi ?', b('Are you taking the bus at noon this Tuesday morning?', 'Mots clés avec i/u : petit, mardi, matin, tu, midi.')],
            ['Il a dit qu’il étudie le droit du lundi au vendredi.', b('He said he studies law from Monday to Friday.', 'Assibilation de d/t dans dit, étudie, du, lundi, vendredi.')],
          ],
        },
      ),
      trap(
        b('Three Québec listening traps: -tu, achalandé & être tanné de', 'Trois pièges d’écoute : -tu, achalandé et être tanné de'),
        b(
          '1. **Question particle -tu**: *« Tu viens-tu ce soir ? »* or *« C’est-tu prêt ? »* simply asks a **yes/no question** (*Est-ce que… ?*), even with *il*, *elle*, or *c’est*!\n2. **Être tanné de**: means **to be fed up with / sick of**, NOT "tanned" or "tired from sun"!\n3. **Achalandé**: in Québec it means **crowded / full of shoppers**, so *« trop achalandé »* explains why a speaker **avoids** a store.',
          '1. **Particule -tu** : *« Tu viens-tu ? »* ou *« C’est-tu prêt ? »* pose simplement une **question fermée** (*Est-ce que… ?*), même avec *c’est* ou *elle* !\n2. **Être tanné de** : signifie **en avoir assez / être lassé de**, jamais bronzé !\n3. **Achalandé** : au Québec, veut dire **plein de monde**, donc *« trop achalandé »* explique pourquoi on évite un lieu.',
        ),
      ),
      flash(
        b('Phonetics & colloquial Québec cues', 'Repères phonétiques et expressions'),
        [
          ['tu / petit [ts]', b('assibilated t before u or i', 't prononcé ts devant u ou i')],
          ['dire / lundi [dz]', b('assibilated d before i or u', 'd prononcé dz devant i ou u')],
          ['être tanné de', b('to be fed up with / sick of', 'en avoir assez de')],
          ['avoir de la misère à', b('to have a hard time / struggle to', 'avoir du mal à')],
          ['c’est correct', b('it’s fine / no problem', 'ça va, pas de souci')],
          ['pantoute', b('not at all', 'pas du tout')],
        ],
      ),
      hear(
        'Salut Nadia ! Ce midi, j’ai pris l’autobus pour aller chercher mon petit colis rue Saint-Denis. Tu viens-tu manger avec nous lundi devant l’université, ou tu dois étudier jusqu’à dix-sept heures ?',
        b('What does the speaker ask Nadia to do on Monday?', 'Que propose le locuteur à Nadia pour lundi ?'),
        [
          b('Have lunch together in front of the university if she does not have to study', 'Manger ensemble devant l’université si elle n’a pas à étudier'),
          b('Pick up a small parcel on Rue Saint-Denis on Monday morning', 'Aller chercher un colis rue Saint-Denis lundi matin'),
          b('Wait on the bus until 5:00 p.m. today', 'Attendre dans l’autobus jusqu’à 17 h aujourd’hui'),
          b('Visit two classmates at the university clinic', 'Rendre visite à deux camarades à la clinique'),
        ],
        {
          voice: 'm',
          explain: b('Lots of tu/di assibilation here (midi, petit, tu viens-tu, lundi, université, étudier): "Tu viens-tu manger avec nous lundi?" simply asks "Are you coming to eat with us Monday?".', 'On entend beaucoup de sons i/u après t/d (midi, petit, lundi, étudier). « Tu viens-tu… ? » signifie « Est-ce que tu viens… ? ».'),
        },
      ),
      hear(
        'Franchement, je suis tannée d’attendre l’autobus vingt-cinq minutes dans le froid chaque matin ! Dès lundi prochain, je pars quinze minutes plus tôt et je marche directement jusqu’à la station de métro.',
        b('How does the speaker feel and what will she change next Monday?', 'Que ressent la locutrice et que change-t-elle dès lundi prochain ?'),
        [
          b('She is fed up waiting for the bus and will leave earlier to walk to the metro', 'Elle en a assez d’attendre le bus et partira plus tôt pour marcher au métro'),
          b('She loves taking the bus in winter and will sleep later', 'Elle adore attendre le bus l’hiver et dormira plus tard'),
          b('She bought a new winter coat to stay at the bus stop', 'Elle a acheté un manteau pour rester à l’arrêt de bus'),
          b('She is quitting her job because the metro closed', 'Elle démissionne parce que le métro a fermé'),
        ],
        {
          voice: 'f2',
          explain: b('"Je suis tannée de" expresses frustration/being fed up; she switches from waiting for the bus to walking earlier to the metro.', '« Je suis tannée de » exprime la lassitude ; elle préfère désormais partir plus tôt à pied jusqu’au métro.'),
        },
      ),
      mc(
        P.choose,
        [
          b('He avoids the store on Saturdays because it is overcrowded and tiring.', 'Il évite le magasin le samedi parce qu’il est bondé et fatigant.'),
          b('He thinks the store lacks products on Saturdays.', 'Il trouve que le magasin manque de marchandises le samedi.'),
          b('He goes every Saturday afternoon to enjoy the calm atmosphere.', 'Il y va chaque samedi après-midi pour profiter du calme.'),
          b('He is tanned after waiting outdoors in line.', 'Il a pris un coup de soleil en attendant dehors.'),
        ],
        {
          fr: 'Dans une conversation à Montréal : « A : Tu vas-tu au centre commercial samedi ? B : Non pantoute, je suis tanné de ces allées trop achalandées ! » Que veut dire le second locuteur ?',
          explain: b('Pantoute = not at all; je suis tanné de = I am fed up with; achalandées = crowded.', 'Pantoute = pas du tout ; être tanné de = en avoir assez ; achalandé = bondé de clients.'),
        },
      ),
      sort(
        b('Sort each Québec expression by speaker mood or meaning.', 'Classez chaque expression québécoise selon l’attitude exprimée.'),
        [b('Frustration / Difficulty', 'Lassitude / Difficulté'), b('OK / Positive / Not worried', 'Accord / Positif / Tranquille')],
        [
          ['Je suis tanné d’attendre', 0],
          ['C’est correct, laisse faire', 1],
          ['J’ai de la misère à suivre', 0],
          ['C’est pas pire du tout', 1],
          ['C’est pas évident l’hiver', 0],
          ['Ça a pas mal d’allure', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je suis ___ de payer aussi cher : j’ai de la ___ à trouver un commerce qui ne soit pas ___ la fin de semaine, alors appelle-moi sur mon ___ .',
        [['tanné'], ['misère'], ['achalandé'], ['cellulaire']],
        {
          choices: [
            ['tanné', 'correct', 'ravi'],
            ['misère', 'chance', 'facilité'],
            ['achalandé', 'ouvert', 'vide'],
            ['cellulaire', 'dépanneur', 'colis'],
          ],
          explain: b('Tanné de (fed up with), avoir de la misère à (struggle to), achalandé (crowded), cellulaire (mobile phone).', 'Tanné de, avoir de la misère à, trop achalandé, sur mon cellulaire.'),
        },
      ),
      ord(
        P.order,
        'Je suis vraiment tanné d’attendre dans le trafic chaque matin.',
        {
          tr: b('I am really fed up with waiting in traffic every morning.', 'Je suis vraiment tanné d’attendre dans le trafic chaque matin.'),
          extra: ['aucun'],
          explain: b('Être tanné de + infinitive is the natural Québec structure for "to be fed up doing something".', 'Structure courante : être tanné de + infinitif + complément.'),
        },
      ),
      pairs(
        P.match,
        [
          ['être tanné de', b('to be fed up with', 'en avoir assez de')],
          ['avoir de la misère à', b('to struggle to', 'avoir du mal à')],
          ['c’est correct', b('it’s fine / don’t worry', 'ça va, aucun problème')],
          ['pas pire', b('not bad / quite good', 'plutôt bien, pas mal')],
          ['pantoute', b('not at all', 'pas du tout')],
        ],
      ),
      dict(
        'Je suis tannée des files d’attente dans ce magasin trop achalandé.',
        {
          voice: 'f',
          hint: b('Notice feminine agreement on tannée and plural on files.', 'Attention au féminin tannée et au pluriel files d’attente.'),
        },
      ),
    ],
    [
      b('Expect ts (tu, petit, matin) and dz (dire, lundi, midi) before i and u in Québec speech.', 'Attendez-vous aux sons ts et dz devant i et u dans les voix québécoises.'),
      b('"-tu" in "Tu viens-tu ?" or "C’est-tu ouvert ?" simply signals a yes/no question.', 'La particule « -tu » indique simplement une question fermée (Est-ce que…).'),
      b('"Être tanné de" means to be fed up with; "avoir de la misère à" means to have difficulty doing something.', '« Être tanné de » exprime la lassitude ; « avoir de la misère à » marque une difficulté.'),
      b('"Pas pire" is positive ("not bad at all") and "pantoute" strengthens negation ("not at all").', '« Pas pire » est plutôt positif et « pantoute » renforce la négation (pas du tout).'),
    ],
    [
      ['assibilation', b('ts/dz friction added to t/d before i or u', 'léger son s/z après t/d devant i ou u')],
      ['être tanné de', b('to be fed up with', 'en avoir assez de')],
      ['avoir de la misère à', b('to struggle / have difficulty', 'éprouver du mal à faire quelque chose')],
      ['pantoute', b('not at all (Québec colloquial)', 'absolument pas')],
      ['pas pire', b('not bad / pretty decent', 'plutôt satisfaisant')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-09-l3-services-transit-weather', 'tef26-co-09-l3-services-hiver-et-transports'],
    b('Québec services, winter alerts & transit calls', 'Services au Québec, avis d’hiver et appels'),
    b('Navigate snow-removal announcements, Québec meal schedules, corner-store calls, and grocery promotions.', 'Comprendre avis de déneigement, horaires de repas québécois, appels et annonces de commerces.'),
    [
      b('Decode winter alerts (poudrerie, déneigement, remorquage) and parking deadlines', 'Décoder avis hivernaux (poudrerie, déneigement, remorquage) et heures limites'),
      b('Separate déjeuner (breakfast), dîner (lunch), and souper (dinner) in Canadian speech', 'Distinguer déjeuner, dîner et souper dans les conversations canadiennes'),
      b('Handle live Canadian service dialogues using courriel, cellulaire, and dépanneur', 'Gérer un appel de service et un échange de quartier au Québec'),
    ],
    13,
    [
      card(
        b('Daily-life Québec anchors: winter, meals & services', 'Repères du quotidien au Québec : hiver, repas et services'),
        b(
          'Three high-frequency areas tested on TEF Canada / TEFAQ:\n• **Winter**: *la poudrerie* (blowing snow cutting visibility), *le déneigement* (street snow clearing), *la gadoue* (slush), *le remorquage* (towing parked cars)\n• **Meals**: **déjeuner** = breakfast, **dîner** = lunch (noon!), **souper** = dinner\n• **Services**: *un stationnement* (parking), *un breuvage* (drink), *une boîte vocale* (voicemail).',
          'Trois domaines très testés au TEF Canada / TEFAQ :\n• **Hiver** : *la poudrerie* (neige soufflée par le vent), *le déneigement*, *la gadoue*, *le remorquage*\n• **Repas** : **déjeuner** = petit-déjeuner, **dîner** = repas de midi, **souper** = repas du soir\n• **Services** : *un stationnement*, *un breuvage* (boisson), *une boîte vocale*.',
        ),
        {
          ex: [
            ['On se rejoint pour dîner à midi et quart près du métro.', b('Let’s meet for lunch at 12:15 near the metro.', 'Au Canada, dîner = repas du midi.')],
            ['Déplacez votre auto avant 23 h pour le déneigement.', b('Move your car before 11 p.m. for snow clearing.', 'Attention aux interdictions de stationner lors du déneigement.')],
          ],
        },
      ),
      trap(
        b('The "Dîner" meal-time trap', 'Le piège horaire du « dîner »'),
        b(
          'When a Montréal colleague asks *« Tu es-tu libre pour dîner ? »*, they mean **lunch around noon**, NOT dinner at 8:00 p.m.! Evening dinner is **le souper** (*souper à 18 h 30*). Always check the clock clue or speaker context.',
          'Quand un collègue de Montréal demande *« Tu es-tu libre pour dîner ? »*, il parle du **repas de midi**, pas du soir ! Le repas du soir s’appelle **le souper** (*souper à 18 h 30*).',
        ),
      ),
      hear(
        'Avis aux automobilistes de Longueuil : en raison de la poudrerie prévue cette nuit, les opérations de déneigement débutent dès minuit. Vous devez déplacer votre voiture avant vingt-trois heures dans un stationnement municipal gratuit, sinon elle sera remorquée.',
        b('What must drivers in Longueuil do before 11:00 p.m. tonight?', 'Que doivent faire les automobilistes de Longueuil avant 23 h ce soir ?'),
        [
          b('Move their car into a free municipal parking lot to avoid towing', 'Déplacer leur voiture dans un stationnement municipal gratuit pour éviter le remorquage'),
          b('Clear the snow around their street before midnight', 'Déneiger eux-mêmes la rue avant minuit'),
          b('Leave their car on the street until tomorrow morning', 'Laisser leur voiture dans la rue jusqu’au lendemain matin'),
          b('Pay for an indoor private garage before 11:00 p.m.', 'Payer un garage privé avant 23 h'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Snow-clearing starts at midnight; drivers must move cars before 11 p.m. to a free municipal lot ("stationnement municipal gratuit") or face towing ("remorquée").', 'Le déneigement commence à minuit : il faut garer l’auto avant 23 h dans un stationnement municipal gratuit.'),
        },
      ),
      hear(
        'Allô Nadia, c’est Patrick ! Je suis pris en réunion jusqu’à onze heures quarante-cinq, mais es-tu disponible pour dîner ensemble vers midi et quart au bistro près du métro ? Laisse-moi un texto sur mon cellulaire pour confirmer.',
        b('When and where does Patrick suggest meeting Nadia?', 'Quand et où Patrick propose-t-il de retrouver Nadia ?'),
        [
          b('Around 12:15 p.m. for lunch at the bistro near the metro', 'Vers 12 h 15 pour le repas de midi au bistro près du métro'),
          b('At 7:30 p.m. for dinner after work', 'À 19 h 30 pour le repas du soir après le travail'),
          b('At 11:45 a.m. inside the meeting room', 'À 11 h 45 dans la salle de réunion'),
          b('Tomorrow morning for breakfast before work', 'Demain matin pour le petit-déjeuner'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('In Québec, "dîner vers midi et quart" confirms lunch at 12:15 p.m. after his meeting ends at 11:45 a.m.', '« Dîner vers midi et quart » désigne bien le déjeuner de midi au bistro près du métro.'),
        },
      ),
      dlg(
        b('Clinic appointment call in Montréal', 'Appel à une clinique médicale de Montréal'),
        b('Phone call to confirm an appointment and contact method. Listen carefully before choosing.', 'Appel pour confirmer un rendez-vous et vos coordonnées.'),
        [['Réceptionniste', 'f'], ['Client', 'm']],
        [
          [0, 'Clinique Saint-Laurent, bonjour ! Je vous appelle pour votre rendez-vous de vendredi à treize heures trente.', 'Saint-Laurent Clinic, hello! I am calling about your Friday 1:30 p.m. appointment.'],
          [0, 'Comme le vendredi est très achalandé, nous envoyons désormais les rappels par courriel ou sur votre cellulaire.', 'Since Friday is very busy, we now send reminders by email or to your cell phone.'],
          [1, {
            options: [
              'Parfait ! Préférez-vous mon numéro de cellulaire pour un message texte ou mon courriel ?',
              'D’accord, je vous envoie une carte postale par la poste pour vendredi soir.',
              'Très bien, le vendredi étant calme, je viens sans rendez-vous vers minuit.',
            ],
            explain: b('Offering your cell phone or email matches the receptionist’s exact preference.', 'Proposer son cellulaire ou son courriel répond directement à la demande de la clinique.'),
          }],
          [0, 'Votre numéro de cellulaire est parfait. Et si vous souhaitez dîner avant, le bistro du coin ouvre dès onze heures.', 'Your cell number is great. And if you want lunch before, the corner bistro opens at 11 a.m.'],
          [1, {
            options: [
              'Merci beaucoup ! Je mangerai là-bas à midi juste avant de passer à la clinique à treize heures trente.',
              'Merci, j’irai donc y souper tard le soir après vingt-deux heures.',
              'Je suis tanné de manger, je reviendrai seulement la semaine prochaine.',
            ],
            explain: b('Eating at noon ("à midi") before a 1:30 p.m. appointment correctly matches Canadian "dîner".', 'Manger à midi avant le rendez-vous de 13 h 30 correspond bien au sens canadien de « dîner ».'),
          }],
        ],
        true,
      ),
      dlg(
        b('At a Québec convenience store (dépanneur)', 'Au dépanneur du quartier'),
        b('Quick in-person exchange at a neighborhood shop on Saturday.', 'Court échange au dépanneur du quartier un samedi.'),
        [['Commerçant', 'm2'], ['Cliente', 'f2']],
        [
          [0, 'Bonjour madame ! Il y a du monde aujourd’hui, c’est vraiment achalandé pour une fin de semaine de pluie !', 'Hello ma’am! It is really busy today for a rainy weekend!'],
          [1, 'Oui, je fais juste un arrêt rapide après mon magasinage : avez-vous encore des breuvages sans sucre ?', 'Yes, just a quick stop after my shopping: do you still have sugar-free drinks?'],
          [0, {
            options: [
              'Bien sûr, tout au fond dans le frigo à gauche. C’est-tu correct comme ça ?',
              'Non, nous vendons uniquement des manteaux d’hiver ici.',
              'Revenez plutôt au dépanneur la semaine prochaine après minuit.',
            ],
            explain: b('A dépanneur sells drinks and everyday groceries, and "C’est-tu correct comme ça ?" checks if that works for the customer.', 'Un dépanneur vend boissons et produits de base ; « C’est-tu correct… ? » signifie « Ça vous convient ? ».'),
          }],
        ],
        false,
      ),
      dict(
        'Les opérations de déneigement commencent ce soir à minuit dans tout le quartier.',
        {
          voice: 'm',
          hint: b('Watch plural on opérations and commencent.', 'Attention au pluriel opérations et commencent.'),
        },
      ),
      gap(
        P.completeText,
        'En raison de la ___ , le ___ commence à minuit. Avant de partir travailler après le ___ du matin, vérifiez où garer votre auto pour le ___ de midi.',
        [['poudrerie'], ['déneigement'], ['déjeuner'], ['dîner']],
        {
          choices: [
            ['poudrerie', 'boutique', 'pluie'],
            ['déneigement', 'magasinage', 'courriel'],
            ['déjeuner', 'souper', 'colis'],
            ['dîner', 'déjeuner', 'soir'],
          ],
          explain: b('Blowing snow (poudrerie), snow clearing (déneigement), morning breakfast (déjeuner), noon lunch (dîner).', 'Poudrerie, déneigement, déjeuner du matin et dîner de midi.'),
        },
      ),
      ord(
        P.order,
        'On se retrouve pour dîner près du métro à midi et quart.',
        {
          tr: b('Let’s meet for lunch near the metro at twelve fifteen.', 'On se retrouve pour dîner près du métro à midi et quart.'),
          extra: ['jamais'],
          explain: b('On se retrouve + pour dîner (lunch) + location + time (à midi et quart).', 'Structure : On se retrouve + pour dîner + lieu + heure.'),
        },
      ),
      say(
        'Merci de m’envoyer la confirmation par courriel ou de m’appeler sur mon cellulaire.',
        b('Please send me the confirmation by email or call me on my cell phone.', 'Merci de confirmer par courriel ou sur mon cellulaire.'),
      ),
      hear(
        'Bonne nouvelle à notre épicerie de quartier : nous restons ouverts toute la fin de semaine de sept heures à vingt-deux heures. Pour un magasinage plus tranquille sans file aux caisses, passez dimanche matin avant l’heure la plus achalandée.',
        b('When is the best time to shop peacefully at this grocery store?', 'Quel est le meilleur moment pour faire ses courses tranquillement dans cette épicerie ?'),
        [
          b('Sunday morning before the busiest hours', 'Dimanche matin avant l’heure la plus fréquentée'),
          b('Saturday afternoon during peak rush', 'Samedi après-midi à l’heure la plus chargée'),
          b('Monday night after 10:00 p.m.', 'Lundi soir après 22 h'),
          b('Only on weekdays before 7:00 a.m.', 'Uniquement en semaine avant 7 h'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('"Pour un magasinage plus tranquille… passez dimanche matin avant l’heure la plus achalandée" gives the clear advice.', 'Pour éviter la foule (« l’heure la plus achalandée »), l’épicerie conseille dimanche matin.'),
        },
      ),
    ],
    [
      b('In Québec, déjeuner = breakfast, dîner = lunch (noon), souper = dinner (evening).', 'Au Québec : déjeuner (matin), dîner (midi), souper (soir).'),
      b('Winter alerts use poudrerie (blowing snow), déneigement (snow clearing), and remorquage (towing).', 'Les avis d’hiver emploient poudrerie, déneigement et remorquage.'),
      b('A dépanneur is a neighborhood corner shop for milk, snacks, and drinks, not a repair garage.', 'Un dépanneur est une épicerie de proximité, pas un atelier de réparation.'),
      b('"C’est-tu correct ?" simply checks whether something works for you.', '« C’est-tu correct ? » sert à vérifier si tout convient.'),
    ],
    [
      ['la poudrerie', b('blowing snow reducing visibility', 'neige soulevée par un vent fort')],
      ['le déneigement', b('snow removal / clearing', 'nettoyage de la neige dans les rues')],
      ['le dîner (Québec)', b('lunch (midday meal)', 'repas pris vers midi')],
      ['le souper (Québec)', b('dinner / supper (evening meal)', 'repas du soir')],
      ['un breuvage', b('a beverage / drink', 'boisson proposée avec un repas')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-09-l4-radiocanada-workplace', 'tef26-co-09-l4-entrevues-et-appels-canada'],
    b('Radio-Canada interviews & Québec workplace calls', 'Entrevues Radio-Canada et appels au travail'),
    b('Follow Canadian public-radio reports, hiring voicemails, and shop-owner interviews with precision.', 'Suivre reportages radio canadiens, messages de recrutement et témoignages de commerçants.'),
    [
      b('Recognize Canadian institutional terms (entrevue, dotation, pourriel, traversier, balado)', 'Reconnaître le vocabulaire canadien officiel (entrevue, dotation, pourriel, traversier, balado)'),
      b('Track speaker attitude shifts in Radio-Canada news interviews', 'Suivre l’évolution d’opinion dans les entrevues type Radio-Canada'),
      b('Verify email, spam-folder, and phone instructions in Canadian HR calls', 'Vérifier consignes de courriel, pourriel et téléphone dans les appels RH canadiens'),
    ],
    13,
    [
      tip(
        b('Canadian media & workplace equivalents you must recognize', 'Équivalents médias et travail au Canada'),
        b(
          'In Radio-Canada broadcasts and federal/provincial HR calls, French avoids English loans using vivid official Canadian terms:\n• **un balado** = a podcast\n• **un pourriel** = spam / junk email (from *poubelle + courriel*)\n• **une entrevue** = a job or media interview (*entretien* in France)\n• **la dotation** = staffing / recruitment service\n• **un traversier** = a ferry boat (*ferry* in France).',
          'À Radio-Canada et dans les entreprises canadiennes, plusieurs mots officiels remplacent les anglicismes :\n• **un balado** = un podcast\n• **un pourriel** = un courrier indésirable (spam)\n• **une entrevue** = un entretien d’embauche ou d’actualité\n• **la dotation** = le service de recrutement\n• **un traversier** = un ferry.',
        ),
      ),
      hear(
        'À Lévis, les usagers du traversier vers Québec doivent prévoir vingt minutes d’attente ce matin à cause des vents forts. Plusieurs travailleurs se disent tannés des retards répétés, mais la direction annonce la mise en service d’un second navire dès la fin de semaine prochaine.',
        b('What good news does management announce for ferry users?', 'Quelle bonne nouvelle la direction annonce-t-elle aux usagers du traversier ?'),
        [
          b('A second ferry will begin service next weekend', 'Un second navire entrera en service dès la fin de semaine prochaine'),
          b('The waiting time has already dropped by twenty minutes today', 'Le temps d’attente a déjà diminué de vingt minutes aujourd’hui'),
          b('Ferry tickets will become completely free all winter', 'Les traversées deviennent gratuites tout l’hiver'),
          b('All workers can stop commuting because winds stopped', 'Le vent est tombé et les retards sont terminés aujourd’hui'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Today commuters face a 20-minute delay and feel fed up ("tannés"), while the new second boat ("second navire") launches next weekend.', 'Les usagers sont tannés des 20 minutes d’attente aujourd’hui, mais un second navire arrive la fin de semaine prochaine.'),
        },
      ),
      hear(
        'Bonjour monsieur Tremblay, ici Sophie du service de dotation à Sherbrooke. Votre entrevue de mardi est confirmée à dix heures en visioconférence. Vérifiez vos courriels, y compris vos pourriels, pour récupérer le lien de connexion, ou appelez-moi sur mon cellulaire.',
        b('Why does Sophie tell Mr Tremblay to check his junk/spam folder (pourriels)?', 'Pourquoi Sophie conseille-t-elle à M. Tremblay de vérifier ses pourriels ?'),
        [
          b('Because the video link for Tuesday’s 10 a.m. interview was sent by email', 'Parce que le lien de visioconférence pour l’entrevue de mardi 10 h a été envoyé par courriel'),
          b('Because his job interview was cancelled by mistake', 'Parce que son entrevue a été annulée par erreur'),
          b('Because HR lost his cell phone number', 'Parce que le service a perdu son numéro de cellulaire'),
          b('Because the interview moved to an in-person meeting in Montreal', 'Parce que l’entrevue se déroule finalement en personne à Montréal'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('HR ("service de dotation") confirmed Tuesday at 10 a.m. online; the connection link may land in spam ("pourriels").', 'Le service de recrutement (dotation) a envoyé le lien de l’entrevue par courriel, parfois classé dans les pourriels.'),
        },
      ),
      hear(
        'Depuis que l’avenue est piétonne la fin de semaine, notre librairie est beaucoup plus achalandée. Au début, j’avais un peu de misère avec l’horaire des livraisons, mais aujourd’hui je ne reviendrais pas en arrière pantoute !',
        b('How does this bookstore owner view the pedestrian weekend street now?', 'Que pense finalement ce libraire de la rue piétonne la fin de semaine ?'),
        [
          b('He is enthusiastic and would never go back, as the shop is much busier', 'Il est ravi et ne reviendrait jamais en arrière, car la librairie est plus fréquentée'),
          b('He is fed up because deliveries are still completely blocked', 'Il est exaspéré car ses livraisons restent toujours impossibles'),
          b('He regrets losing weekend customers since cars left', 'Il regrette la baisse de clientèle depuis le départ des voitures'),
          b('He wants cars allowed again every Saturday morning', 'Il demande le retour des voitures chaque samedi matin'),
        ],
        {
          voice: 'm',
          explain: b('Initially he struggled ("j’avais un peu de misère") with deliveries, but now the shop is busier ("plus achalandée") and he would not go back at all ("pantoute").', 'Malgré des débuts difficiles pour les livraisons, sa boutique est plus achalandée et il ne reviendrait en arrière pour rien au monde (pantoute).'),
          timer: 40,
        },
      ),
      dict(
        'Vérifiez vos courriels et vos pourriels avant l’entrevue de demain matin.',
        {
          voice: 'f2',
          hint: b('Notice plural -s on courriels and pourriels, plus silent -e on entrevue.', 'Attention au pluriel courriels / pourriels et au -e final d’entrevue.'),
        },
      ),
      sort(
        b('Sort each Canadian French term into Work & Digital or Transport & City.', 'Classez chaque mot canadien : Travail & Numérique ou Transport & Ville.'),
        [b('Work & Digital', 'Travail & Numérique'), b('Transport & City', 'Transport & Ville')],
        [
          ['un courriel', 0],
          ['un pourriel', 0],
          ['une entrevue', 0],
          ['un traversier', 1],
          ['un stationnement', 1],
          ['un dépanneur', 1],
        ],
      ),
      gap(
        P.completeText,
        'La responsable de la ___ a confirmé votre ___ par ___ ; si vous ne le trouvez pas, regardez dans vos ___ .',
        [['dotation'], ['entrevue'], ['courriel'], ['pourriels']],
        {
          choices: [
            ['dotation', 'poudrerie', 'fin de semaine'],
            ['entrevue', 'épicerie', 'voiture'],
            ['courriel', 'traversier', 'magasinage'],
            ['pourriels', 'cellulaires', 'stationnements'],
          ],
          explain: b('Staffing unit (dotation), interview (entrevue), email (courriel), spam folder (pourriels).', 'Service de dotation, entrevue confirmée par courriel, vérification des pourriels.'),
        },
      ),
      ord(
        P.order,
        'La rue est beaucoup plus achalandée depuis les nouveaux aménagements piétons.',
        {
          tr: b('The street is much busier since the new pedestrian layout.', 'La rue est beaucoup plus achalandée depuis les nouveaux aménagements piétons.'),
          extra: ['jamais'],
          explain: b('Subject (La rue) + est beaucoup plus achalandée + time clause (depuis…).', 'Sujet + est beaucoup plus achalandée + depuis…'),
        },
      ),
      pairs(
        P.match,
        [
          ['un traversier', b('a ferry boat', 'bateau transportant passagers et voitures')],
          ['un pourriel', b('spam / junk email', 'courriel indésirable')],
          ['un balado', b('a podcast', 'émission audio à écouter en ligne')],
          ['une entrevue', b('a job or radio interview', 'entretien d’embauche ou médiatique')],
          ['la dotation', b('staffing / hiring office', 'service chargé du recrutement')],
        ],
      ),
      say(
        'J’ai un peu de misère à suivre quand la salle est trop achalandée, mais ça va aller.',
        b('I have a bit of trouble following when the room is too crowded, but it will be fine.', 'J’ai un peu de mal à suivre quand la salle est pleine, mais ça va aller.'),
      ),
      conj(
        'rappeler',
        b('Present tense (calling back on a cell phone)', 'Présent (rappeler un candidat ou collègue)'),
        [
          ['je', 'rappelle'],
          ['tu', 'rappelles'],
          ['il / elle', 'rappelle'],
          ['nous', 'rappelons'],
          ['vous', 'rappelez'],
          ['ils / elles', 'rappellent'],
        ],
        {
          given: [0, 3],
          explain: b('Doubles the l before silent endings (je rappelle, ils rappellent), single l in nous rappelons / vous rappelez.', 'Deux l devant e muet (je rappelle, ils rappellent), un seul l avec nous/vous.'),
        },
      ),
    ],
    [
      b('Learn official Canadian French terms: courriel, pourriel, entrevue, dotation, traversier, balado.', 'Retenez les termes officiels du Canada : courriel, pourriel, entrevue, dotation, traversier, balado.'),
      b('In testimonials, distinguish past difficulty ("Au début j’avais de la misère") from final endorsement ("je ne reviendrais pas pantoute").', 'Séparez la difficulté passée (« Au début… ») du bilan actuel (« je ne reviendrais pas pantoute »).'),
      b('Always note which communication channel HR asks you to check (courriel, pourriel, or cellulaire).', 'Repérez le canal indiqué par les RH (courriel, pourriel ou cellulaire).'),
      b('Remember ferry delays ("traversier") and snow warnings follow the same change-vs-solution pattern.', 'Les bulletins de transport suivent la même logique : problème actuel puis solution annoncée.'),
    ],
    [
      ['la dotation', b('staffing / recruitment department', 'service qui gère les embauches')],
      ['un pourriel', b('spam / junk email', 'message électronique publicitaire non désiré')],
      ['un traversier', b('a ferry', 'bateau reliant deux rives')],
      ['un balado', b('a podcast', 'émission audio numérique')],
      ['une entrevue', b('an interview', 'entretien professionnel ou médiatique')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-09-l5-devoir-note-tef', 'tef26-co-09-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Canadian French Audio', 'Devoir noté type TEF : français du Québec et du Canada'),
    b('Pass a timed TEF / TEFAQ B1 listening assignment featuring errands, manager voicemails, transit delays, shopping surveys, and a Montreal synthesis report.', 'Réussir un devoir noté chronométré type TEF / TEFAQ B1 sur courses, messages vocaux, transports, magasinage et synthèse finale.'),
    [
      b('Solve 6 single-play timed Canadian listening questions in 40 to 50 seconds', 'Réussir 6 écoutes chronométrées canadiennes en 40 à 50 secondes'),
      b('Decode Québec vocabulary and tu/di phonetics accurately without false friends', 'Décoder lexique québécois et phonétique tu/di sans tomber dans les faux amis'),
      b('Track competing dates, snow-clearing rules, and cell/email updates in a final report', 'Croiser horaires, déneigement et consignes de contact dans un bulletin final'),
    ],
    15,
    [
      exam(
        b('Graded TEF / TEFAQ Assignment: Québec & Canadian Audio', 'Devoir noté type TEF / TEFAQ : écoute du français canadien'),
        b(
          '**TEF B1 Assignment Rules**: Play each recording **once** under the **40-second timer**. Watch out for *dîner* (lunch) vs *déjeuner* (breakfast), *achalandé* (crowded), *être tanné de* (fed up with), and *-tu* yes/no questions. Zero negative marking: answer every single question!',
          '**Règles du devoir TEF B1** : écoutez chaque extrait **une seule fois** avec le **chrono de 40 s**. Repérez *dîner* (midi) contre *déjeuner* (matin), *achalandé* (bondé), *être tanné de* (lassé) et *-tu* interrogatif. Zéro point négatif : validez une réponse partout !',
        ),
      ),
      hear(
        'Allô Marc, tu peux-tu arrêter au dépanneur en revenant du bureau ? Il nous manque du lait pour le déjeuner de demain matin, et l’épicerie sera sûrement beaucoup trop achalandée à dix-sept heures trente.',
        b('Why should Marc stop at the corner store (dépanneur) on his way home?', 'Pourquoi Marc doit-il passer au dépanneur en rentrant ?'),
        [
          b('To buy milk for breakfast because the supermarket will be too crowded at 5:30 p.m.', 'Pour acheter du lait pour le petit-déjeuner car l’épicerie sera trop pleine à 17 h 30'),
          b('To pick up a dinner meal because the corner store is closing permanently', 'Pour acheter le dîner du soir car le dépanneur ferme définitivement'),
          b('Because the supermarket ran out of bread and cheese this morning', 'Parce que l’épicerie n’a plus de pain depuis ce matin'),
          b('Because he works at the corner store every evening at 5:30 p.m.', 'Parce qu’il travaille au dépanneur chaque soir à 17 h 30'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('"Tu peux-tu" asks a polite favor; milk is needed for breakfast ("déjeuner de demain matin") and the grocery store is too busy ("achalandée") at 5:30 p.m.', '« Tu peux-tu… ? » demande un service : il faut du lait pour le déjeuner (matin) et l’épicerie est trop achalandée.'),
        },
      ),
      hear(
        'Bonjour Nadine, ici Benoît. Je suis tanné de chercher nos comptes rendus dans trente courriels différents ! À partir de cette fin de semaine, dépose chaque rapport dans le dossier partagé et envoie-moi un texto sur mon cellulaire si c’est urgent.',
        b('What new rule does Benoît ask Nadine to follow starting this weekend?', 'Quelle nouvelle règle Benoît demande-t-il à Nadine de suivre dès cette fin de semaine ?'),
        [
          b('Save reports in the shared folder and text his cell phone only for urgent matters', 'Déposer chaque rapport dans le dossier partagé et lui écrire par texto si c’est urgent'),
          b('Send thirty separate emails to the shared archive every Friday', 'Envoyer trente courriels distincts dans l’archive chaque vendredi'),
          b('Stop writing reports completely during weekends', 'Arrêter de rédiger des rapports pendant les fins de semaine'),
          b('Call his office landline instead of using the shared folder', 'Appeler son téléphone de bureau plutôt que d’utiliser le dossier partagé'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Benoît is fed up ("tanné") with scattered emails ("courriels"), so reports go into the shared folder and urgent alerts go by text to his cell ("cellulaire").', 'Benoît est tanné des courriels dispersés : les rapports vont dans le dossier partagé et les urgences sur son cellulaire.'),
        },
      ),
      hear(
        'Circulation dans l’Outaouais : en raison d’une panne de feu sur le pont entre Gatineau et Ottawa, le trajet en autobus prend trente minutes de plus ce matin. Les personnes attendues en entrevue sont invitées à privilégier le train léger dès maintenant.',
        b('What advice is given to commuters heading to a job interview between Gatineau and Ottawa?', 'Quel conseil est donné aux personnes se rendant à une entrevue entre Gatineau et Ottawa ?'),
        [
          b('Take the light rail train immediately instead of the bus', 'Prendre le train léger dès maintenant plutôt que l’autobus'),
          b('Wait thirty minutes at the bus stop near the bridge', 'Attendre trente minutes à l’arrêt près du pont'),
          b('Cancel morning interviews and call back this afternoon', 'Annuler les entrevues du matin et rappeler cet après-midi'),
          b('Walk across the bridge even if buses are delayed', 'Traverser le pont à pied malgré la panne de feux'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Traffic lights failed on the bridge, delaying buses by 30 minutes; anyone going to an interview ("entrevue") should switch to light rail ("train léger").', 'Les bus ont 30 minutes de retard sur le pont ; ceux qui ont une entrevue doivent prendre le train léger.'),
        },
      ),
      hear(
        'Franchement, j’adore le magasinage dans le Vieux-Québec en hiver, même quand il y a un peu de poudrerie. Par contre, j’ai toujours de la misère à trouver un stationnement abordable passé dix heures du matin.',
        b('What difficulty does this speaker mention about winter shopping in Old Québec?', 'Quelle difficulté le locuteur mentionne-t-il pour le magasinage dans le Vieux-Québec ?'),
        [
          b('Finding affordable parking after 10:00 a.m.', 'Trouver un stationnement abordable après 10 h du matin'),
          b('Walking outside whenever there is blowing snow', 'Marcher dehors dès qu’il y a un peu de poudrerie'),
          b('Stores closing too early before 10:00 a.m.', 'Les boutiques qui ferment trop tôt avant 10 h'),
          b('Lack of interesting shops in Old Québec', 'Le manque de boutiques intéressantes dans le quartier'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('He enjoys winter shopping even in blowing snow ("poudrerie"), but struggles ("j’ai de la misère à") to find affordable parking after 10 a.m.', 'Il apprécie le magasinage d’hiver malgré la poudrerie, mais a du mal à se garer à bon prix après 10 h.'),
        },
      ),
      hear(
        'Bonne nouvelle à la bibliothèque du Plateau : nous restons ouverts toute la fin de semaine de dix heures à dix-sept heures, sauf le lundi férié. Pour réserver une salle de travail tranquille, écrivez-nous par courriel au moins quarante-huit heures d’avance.',
        b('How should someone book a quiet study room at the Plateau library?', 'Comment faut-il réserver une salle de travail calme à la bibliothèque du Plateau ?'),
        [
          b('By sending an email at least 48 hours ahead', 'En écrivant par courriel au moins 48 heures à l’avance'),
          b('By calling on Monday public holiday after 5:00 p.m.', 'En appelant le lundi férié après 17 h'),
          b('By showing up unannounced at 10:00 a.m. Saturday', 'En arrivant sans réservation samedi à 10 h'),
          b('Only by speaking to staff at the corner store', 'Uniquement en parlant au personnel du dépanneur'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Open Sat-Sun 10 a.m. to 5 p.m.; quiet room booking requires email ("courriel") at least 48 hours in advance.', 'Ouvert toute la fin de semaine ; la réservation de salle se fait par courriel au moins 48 h d’avance.'),
        },
      ),
      gap(
        P.completeText,
        'Passez au ___ chercher du lait pour demain matin. Par ailleurs, je suis ___ des fichiers égarés dans les ___ , et j’évite les centres de ___ le samedi après-midi.',
        [['dépanneur'], ['tanné'], ['courriels'], ['magasinage']],
        {
          choices: [
            ['dépanneur', 'traversier', 'stationnement'],
            ['tanné', 'correct', 'ouvert'],
            ['courriels', 'soupers', 'déneigements'],
            ['magasinage', 'pourriels', 'balados'],
          ],
          explain: b('Convenience store (dépanneur), fed up (tanné), emails (courriels), shopping centres (magasinage).', 'Dépanneur, tanné, courriels, magasinage.'),
        },
      ),
      ord(
        P.order,
        'N’oublie pas de déplacer ton auto avant le déneigement de minuit.',
        {
          tr: b('Do not forget to move your car before midnight snow removal.', 'N’oublie pas de déplacer ton auto avant le déneigement de minuit.'),
          extra: ['jamais'],
          explain: b('Negative imperative "N’oublie pas de + infinitive" + object + time phrase.', 'Impératif négatif : N’oublie pas de + infinitif + objet + échéance.'),
        },
      ),
      conj(
        'prévoir',
        b('Present tense (planning delays or weather in Québec)', 'Présent (prévoir un délai ou la météo)'),
        [
          ['je', 'prévois'],
          ['tu', 'prévois'],
          ['il / elle', 'prévoit'],
          ['nous', 'prévoyons'],
          ['vous', 'prévoyez'],
          ['ils / elles', 'prévoient'],
        ],
        {
          given: [0, 3],
          explain: b('Like voir: -ois/-ois/-oit in singular, y before -ons/-ez (nous prévoyons), i before -ent (ils prévoient).', 'Comme voir : je prévois, nous prévoyons, ils prévoient.'),
        },
      ),
      dict(
        'Cette rue commerçante reste très achalandée durant toute la fin de semaine.',
        {
          voice: 'm',
          hint: b('Watch cedilla on commerçante and feminine agreement on achalandée.', 'Attention à la cédille de commerçante et au féminin achalandée.'),
        },
      ),
      hear(
        'Bulletin du matin à Montréal : à cause d’un bris d’aqueduc sur la rue Saint-Denis, plusieurs rues sont fermées jusqu’à seize heures, mais les commerces de magasinage restent accessibles à pied. Notez aussi que le déneigement de nuit est reporté à demain et que le service client répond uniquement par courriel ou sur cellulaire.',
        b('Capstone check: In this Montreal bulletin, what is still open and what happens to snow removal tonight?', 'Synthèse : selon ce bulletin montréalais, qu’est-ce qui reste accessible et qu’advient-il du déneigement ?'),
        [
          b('Shops remain open on foot, and overnight snow removal is postponed until tomorrow', 'Les commerces restent accessibles à pied et le déneigement de nuit est reporté à demain'),
          b('All shops are closed until 4:00 p.m., and snow removal begins at midnight tonight', 'Les commerces ferment jusqu’à 16 h et le déneigement commence ce soir à minuit'),
          b('Drivers may park freely along Rue Saint-Denis and call a landline', 'Les voitures circulent librement rue Saint-Denis et on répond au bureau'),
          b('Pedestrians cannot access the street, and no emails are answered today', 'Les piétons ne peuvent pas passer et aucun courriel n’est traité'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('Shops stay reachable on foot despite the water-main break, and tonight’s snow removal is postponed until tomorrow ("reporté à demain").', 'Les commerces restent accessibles à pied malgré le bris d’aqueduc, et le déneigement de nuit est reporté à demain.'),
        },
      ),
    ],
    [
      b('Cross-check Québec meal words (déjeuner/dîner/souper) with time clues whenever scheduling comes up.', 'Vérifiez l’horaire avec déjeuner (matin), dîner (midi) et souper (soir).'),
      b('Remember key pairs: dépanneur, magasinage, fin de semaine, courriel, cellulaire, achalandé, être tanné de.', 'Maîtrisez dépanneur, magasinage, fin de semaine, courriel, cellulaire, achalandé, être tanné de.'),
      b('Expect tu/di assibilation ([ts]/[dz]) and "-tu" yes/no questions across natural Canadian voices.', 'Repérez facilement l’assibilation (tu/di) et la particule « -tu » sans confusion.'),
      b('Answer every single question in TEF/TEFAQ CO: zero negative marking in 2026.', 'Validez toujours une réponse : aucun point négatif au TEF / TEFAQ 2026.'),
    ],
    [
      ['un bris d’aqueduc', b('a water-main break', 'fuite sur une grande conduite d’eau')],
      ['le train léger', b('light rail transit (O-Train / REM)', 'tramway moderne ou métro léger')],
      ['abordable', b('affordable', 'à un prix raisonnable')],
      ['en revenir en arrière', b('to go back to the old way', 'retourner à la situation précédente')],
      ['l’Outaouais', b('Ottawa-Gatineau Québec region', 'région québécoise face à Ottawa')],
    ],
  ),
];

export default lessons;

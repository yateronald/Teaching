import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Meet France’s January 2026 upgrade for the 10-year resident card (carte de résident): mandatory B1 across ALL four skills of the 1h30 TEF IRN (up from A2). Bridge the gap from basic survival facts to true B1 autonomy: express nuanced opinions, justify causes and consequences, handle tenant and workplace challenges, and sustain connected speech without any lagging paper.',
    'Réussissez le relèvement de janvier 2026 pour la carte de résident de 10 ans en France : le niveau B1 est désormais obligatoire dans les quatre compétences du TEF IRN d’1 h 30 (au lieu de A2). Passez de la phrase simple à l’autonomie B1 : exprimer un avis motivé, relier causes et conséquences, gérer un litige de logement ou de travail et tenir un échange suivi.',
  ),
  outcomes: [
    b('Pass the 2026 B1 threshold across CE, CO, EE, and EO without a single A2 skill pulling your dossier down', 'Valider le seuil B1 de 2026 en CE, CO, EE et EO sans aucune compétence restée en A2'),
    b('Spot speaker attitude, polite refusal, and conditional clauses in single-play B1 audio and notices', 'Repérer intention, refus poli et condition dans les écoutes uniques et écrits B1'),
    b('Lead detailed Section A inquiries and overcome friend objections warmly in 10-minute TEF IRN Oral', 'Mener une demande précise en Section A et lever des objections en Section B à l’oral'),
    b('Structure B1 opinion emails and narratives with cause, concession (certes / toutefois), and clean tense control', 'Rédiger récits et courriels motivés B1 avec cause, concession et maîtrise des temps'),
  ],
};

const DOC_ENTREPRISE_MEMO: Doc = {
  look: 'notice',
  title: b('Note interne - Entreprise Horizon Logistique (Toulouse)', 'Note interne - Entreprise Horizon Logistique (Toulouse)'),
  text: 'FORMATION PROFESSIONNELLE ET TÉLÉTRAVAIL\nÀ compter du 1er avril, les salariés ayant au moins un an d’ancienneté peuvent demander jusqu’à deux jours de télétravail par semaine, sous réserve de l’accord de leur responsable d’équipe.\nPar ailleurs, toute formation financée par le Compte Personnel de Formation (CPF) suivie sur le temps de travail doit être validée par les ressources humaines trois semaines à l’avance.',
};

const DOC_BAIL_EMAIL: Doc = {
  look: 'email',
  title: b('Courriel - Agence Immobilière Bellecour (Lyon)', 'Courriel - Agence Immobilière Bellecour (Lyon)'),
  text: 'Objet : Travaux d’isolation et renouvellement de votre bail\n\nBonjour Madame Diallo,\nSuite à votre courrier du 12 mai, nous vous confirmons que les travaux d’isolation des fenêtres auront lieu du 10 au 14 juin sans augmentation de votre loyer actuel.\nToutefois, si vous envisagez de quitter le logement avant la fin de l’été, pensez à envoyer votre préavis d’un mois par lettre recommandée avec accusé de réception, Lyon étant située en zone tendue.\nBien cordialement,\nService Gestion Locative',
};

const DOC_ASSO_BENEVOLAT: Doc = {
  look: 'ad',
  title: b('Affiche - Association Entraide Quartier (Nantes)', 'Affiche - Association Entraide Quartier (Nantes)'),
  text: 'DEVENEZ BÉNÉVOLE POUR L’ACCOMPAGNEMENT SCOLAIRE !\nAidez des collégiens à faire leurs devoirs deux heures par semaine.\nRéunion d’information jeudi soir - Maison des Associations, Nantes\nAucune expérience d’enseignement exigée : formation d’accueil offerte.',
};

const DOC_PRESS_SQUARE_PEDESTRIAN: Doc = {
  look: 'article',
  title: b('Journal local - Projet de place piétonne le samedi', 'Journal local - Projet de place piétonne le samedi'),
  text: 'La mairie de votre quartier envisage de fermer la place du marché aux voitures tous les samedis afin d’installer des terrasses et un marché artisanal. Certains commerçants soutiennent le projet, tandis que plusieurs automobilistes s’inquiètent du stationnement.\nVous écrivez à la mairie pour donner votre avis argumenté.',
};

const DOC_MUTUELLE_LETTER: Doc = {
  look: 'letter',
  title: b('Courrier - Mutuelle Santé Prévoyance France', 'Courrier - Mutuelle Santé Prévoyance France'),
  text: 'Madame, Monsieur,\nNous accusons réception de votre demande de remboursement pour vos soins dentaires du 18 février. Cependant, votre facture ne mentionne pas le code de l’acte pratiqué par votre praticien.\nAfin d’éviter un rejet automatique du dossier, merci de nous transmettre une facture détaillée dans un délai de trente jours via votre espace adhérent. Passé ce délai, vous devrez déposer une nouvelle réclamation écrite.',
};

const C = 'tef26-tr-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-02-l1-2026-b1-resident-reform', 'tef26-tr-02-l1-reforme-2026-carte-resident-b1'],
    b('2026 B1 Reform: From A2 Survival to B1 Autonomy', 'Réforme 2026 : passer du niveau A2 au palier B1'),
    b('Understand the January 2026 jump from A2 to B1 for France’s 10-year resident card and upgrade simple A2 sentences into connected B1 arguments.', 'Comprendre le passage obligatoire de A2 à B1 en janvier 2026 pour la carte de résident de 10 ans et structurer des phrases argumentées B1.'),
    [
      b('Know the exact January 2026 B1 requirement across all 4 TEF IRN skills for the 10-year card', 'Connaître l’exigence B1 dans les 4 épreuves du TEF IRN pour la carte de résident depuis 2026'),
      b('Distinguish flat A2 facts from connected B1 cause, concession, and opinion', 'Distinguer une liste simple A2 d’un avis structuré B1 avec cause et nuance'),
      b('Read workplace and French CPF/remote-work memos for conditions and exceptions', 'Repérer conditions et exceptions dans une note d’entreprise en France'),
    ],
    12,
    [
      exam(
        b('France 2026 Upgrade: 10-Year Carte de Résident Now Requires B1', 'Réforme 2026 : la carte de résident de 10 ans passe au niveau B1'),
        b(
          'Before 2026, level A2 was sufficient for France’s **10-year carte de résident**. Since **January 1, 2026**, applicants must achieve **B1 across ALL four skills** of the 1h30 **TEF IRN** (`CE` 20Q/30m, `CO` 20Q/20m, `EE` 2 tasks ~30m, `EO` 2 sections ~10m). Just like A2, **the weakest skill decides your certification**: getting B2 in Listening and Reading will NOT pass if Speaking or Writing stays at A2.',
          'Avant 2026, le niveau A2 suffisait pour demander la **carte de résident de 10 ans**. Depuis le **1er janvier 2026**, il faut valider le **niveau B1 dans les quatre compétences** du **TEF IRN** d’1 h 30 (`CE` 20 Q / 30 min, `CO` 20 Q / 20 min, `EE` 2 tâches ~30 min, `EO` 2 sections ~10 min). Là encore, **l’épreuve la plus faible fixe le résultat final**.',
        ),
      ),
      card(
        b('What changes between A2 and B1 across the four papers?', 'Ce qui change vraiment entre A2 et B1'),
        b(
          'At A2 you state simple facts (*Je travaille le matin*). At B1 you **connect ideas, explain why, weigh pros and cons, and handle surprises** naturally:',
          'En A2, vous donnez des faits isolés. En B1, vous **reliez vos idées, justifiez votre point de vue, nuancez avec « cependant » et gérez un imprévu** :',
        ),
        {
          table: {
            head: [b('Paper', 'Épreuve'), b('Old A2 Standard', 'Ancien niveau A2'), b('2026 B1 Standard', 'Nouveau seuil B1')],
            rows: [
              [b('CE / CO', 'CE / CO'), b('Short factual signs & times', 'Horaires et infos directes'), b('Opinions, conditions, implicit refusal', 'Conditions, opinions, refus nuancés')],
              [b('EE', 'EE'), b('Short linear narrative / note', 'Récit court ou message simple'), b('Justified narrative + 2-reason argument', 'Récit nuancé + avis argumenté')],
              [b('EO', 'EO'), b('Simple questions & short replies', 'Questions simples isolées'), b('Sustained exchange & handling objections', 'Échange suivi et réponse aux objections')],
            ],
          },
        },
      ),
      flash(
        b('B1 connectors that immediately raise your score', 'Connecteurs B1 qui font la différence'),
        [
          ['cependant / toutefois', b('however / nevertheless', 'introduit une limite ou une nuance précise')],
          ['en revanche', b('on the other hand / by contrast', 'oppose deux aspects équilibrés')],
          ['grâce à', b('thanks to (positive cause)', 'introduit une cause aux effets positifs')],
          ['à condition de + infinitif', b('provided that / on condition of', 'pose une règle préalable claire')],
          ['d’autant plus que', b('all the more so because', 'renforce un argument déjà donné')],
          ['à mon avis / selon moi', b('in my opinion / according to me', 'annonce clairement une position personnelle')],
        ],
      ),
      doc(
        DOC_ENTREPRISE_MEMO,
        b('Under what condition may an employee request two remote-work days starting April 1?', 'À quelle condition un salarié peut-il demander deux jours de télétravail à partir du 1er avril ?'),
        [
          b('At least one year of seniority AND approval from their team manager', 'Avoir au moins un an d’ancienneté ET l’accord du responsable d’équipe'),
          b('Any employee hired that month may take two remote days automatically', 'Tout salarié recruté le mois même y a droit automatiquement'),
          b('Remote work is allowed only during a CPF training week', 'Le télétravail n’est autorisé que pendant une formation CPF'),
          b('Human resources must approve remote requests three months in advance', 'Les ressources humaines doivent valider le télétravail trois mois avant'),
        ],
        {
          timer: 35,
          explain: b('Look for the two linked conditions: « au moins un an d’ancienneté » + « sous réserve de l’accord de leur responsable d’équipe » (three weeks’ notice applies to CPF training, not remote days).', 'Notez les deux conditions : un an d’ancienneté et accord du responsable (le délai de 3 semaines concerne le CPF).'),
        },
      ),
      hear(
        'Bonjour à tous, un point rapide sur votre Compte Personnel de Formation. Chaque salarié cumule cinq cents euros par an pour suivre une formation certifiante. Toutefois, si vous souhaitez la suivre pendant vos heures de travail, pensez à prévenir le service RH trois semaines avant le début.',
        b('What rule does the speaker highlight using « toutefois »?', 'Quelle contrainte l’intervenant souligne-t-il après « toutefois » ?'),
        [
          b('Notifying HR three weeks ahead if the training happens during work hours', 'Prévenir les ressources humaines trois semaines avant si la formation a lieu sur le temps de travail'),
          b('Paying 500 euros out of pocket before registering for any course', 'Payer cinq cents euros de sa poche avant toute inscription'),
          b('Taking training strictly on weekends with no company permission needed', 'Suivre uniquement des cours le week-end sans jamais informer l’entreprise'),
          b('Waiting five years before using the training account', 'Attendre cinq ans avant d’ouvrir le compte formation'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('In B1 Listening, « toutefois » nearly always introduces the key restriction or condition you will be tested on!', 'En B1, « toutefois » annonce presque toujours la condition ou l’exception testée dans la question.'),
        },
      ),
      mc(
        P.best,
        [
          b('À mon avis, le télétravail améliore la concentration ; toutefois, deux jours au bureau restent utiles pour la cohésion d’équipe.', 'À mon avis, le télétravail améliore la concentration ; toutefois, deux jours au bureau restent utiles pour la cohésion d’équipe.'),
          b('Le télétravail c’est bien, j’aime travailler chez moi le lundi et le mardi.', 'Le télétravail c’est bien, j’aime travailler chez moi le lundi et le mardi.'),
          b('Oui, beaucoup de gens travaillent sur ordinateur aujourd’hui en France.', 'Oui, beaucoup de gens travaillent sur ordinateur aujourd’hui en France.'),
          b('Je suis d’accord parce que le bureau est grand et propre.', 'Je suis d’accord parce que le bureau est grand et propre.'),
        ],
        {
          fr: 'Quelle réponse montre un véritable niveau B1 (opinion + justification + nuance) ?',
          explain: b('Gives a clear stance (« À mon avis »), explains why (« améliore la concentration »), and balances with « toutefois ».', 'Donne une position claire, une raison précise puis une nuance équilibrée avec « toutefois ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['sous réserve de', b('subject to / provided that', 'à la condition que quelque chose soit validé')],
          ['l’ancienneté (f.)', b('length of service / seniority', 'nombre d’années passées dans une entreprise')],
          ['cumuler des droits', b('to build up entitlements', 'rassembler peu à peu des heures ou euros de formation')],
          ['à compter du', b('effective from / starting on (date)', 'à partir de telle date officielle')],
          ['la cohésion d’équipe', b('team cohesion / unity', 'bonne entente et travail ensemble entre collègues')],
        ],
      ),
      gap(
        P.completeText,
        '___ le télétravail évite les longs trajets, il comporte ___ un risque d’isolement. Il faut donc trouver un équilibre ___ maintenir le lien entre collègues.',
        [['Certes'], ['cependant'], ['afin de']],
        {
          choices: [
            ['Certes', 'Grâce à', 'Enfin'],
            ['cependant', 'parce que', 'donc'],
            ['afin de', 'malgré', 'depuis'],
          ],
          explain: b('Concession « Certes… cependant » + purpose « afin de + infinitive ».', 'Schéma classique B1 : concession (« Certes… cependant ») suivie du but (« afin de »).'),
        },
      ),
      ord(
        P.order,
        'Toutefois, toute formation doit être validée trois semaines à l’avance.',
        {
          tr: b('However, every training course must be approved three weeks in advance.', 'Toutefois, toute formation doit être validée trois semaines à l’avance.'),
          extra: ['jamais'],
          explain: b('Connector (Toutefois,) + subject (toute formation) + passive modal (doit être validée) + deadline.', 'Connecteur + sujet + verbe modal passif + délai.'),
        },
      ),
      sort(
        b('Sort each sentence into Flat A2 Statement or Structured B1 Argument.', 'Classez chaque énoncé : Phrase simple A2 ou Argumentation structurée B1.'),
        [b('Flat A2 Statement', 'Phrase simple A2'), b('Structured B1 Argument', 'Argumentation B1')],
        [
          ['J’aime mon travail parce que mes collègues sont gentils.', 0],
          ['Grâce à cette formation, je pourrai évoluer professionnellement.', 1],
          ['Il y a deux jours de télétravail dans mon bureau.', 0],
          ['Bien que ce changement demande un effort, il restera bénéfique à long terme.', 1],
          ['À mon avis, l’horaire du matin est mieux pour tout le monde.', 0],
          ['En revanche, si personne ne se rencontre sur place, l’entraide diminue.', 1],
        ],
      ),
      say(
        'À mon avis, le télétravail est très utile ; toutefois, il est important de garder des réunions en personne.',
        b('In my opinion, remote work is very useful; however, it is important to keep in-person meetings.', 'À mon avis, le télétravail est très utile ; toutefois, il est important de garder des réunions en personne.'),
        { tip: b('Pause cleanly after « utile » so « toutefois » introduces the contrast clearly.', 'Marquez une courte pause après « utile » pour bien détacher « toutefois ». ') },
      ),
    ],
    [
      b('Since January 1, 2026, France’s 10-year carte de résident requires validated B1 in all 4 TEF IRN papers.', 'Depuis le 1er janvier 2026, la carte de résident de 10 ans exige le niveau B1 dans les 4 épreuves du TEF IRN.'),
      b('Upgrade every opinion from bare A2 likes/dislikes to Reason + Contrast (cependant / toutefois / en revanche).', 'Passez de l’avis A2 isolé au schéma Raison + Nuance grâce à cependant, toutefois ou en revanche.'),
      b('Always check conditions introduced by sous réserve de, à condition de, and toutefois in CE and CO.', 'Repérez systématiquement les conditions après sous réserve de, à condition de et toutefois.'),
    ],
    [
      ['la carte de résident', b('10-year permanent resident card in France', 'titre de séjour durable valable dix ans')],
      ['le télétravail', b('remote work / working from home', 'travail effectué à distance hors du bureau')],
      ['le préavis', b('advance notice period', 'délai officiel avant la fin d’un contrat ou bail')],
      ['la cohésion', b('unity / cohesion', 'solidarité et bonne coopération dans un groupe')],
      ['bénéfique', b('beneficial / helpful', 'qui produit un effet positif')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-02-l2-ce-co-inference-nuance', 'tef26-tr-02-l2-ce-co-nuances-et-pieges-b1'],
    b('B1 CE & CO Clinic: Purpose, Refusal & Condition Traps', 'Clinique CE et CO : but, refus poli et condition B1'),
    b('Decode B1 housing emails, polite refusals, consumer complaints, and hypothetical si + imparfait sentences without falling for distractors.', 'Décrypter courriels de bail, refus polis, réclamations et hypothèses en si + imparfait sans tomber dans les pièges B1.'),
    [
      b('Distinguish a polite conditional agreement from an outright rejection in B1 CO', 'Distinguer un accord sous condition d’un refus net dans les dialogues B1'),
      b('Spot partial-truth distractors in French tenancy and consumer notices', 'Éviter les distracteurs partiellement vrais dans les avis de logement et consommation'),
      b('Use the present conditional (je voudrais / il faudrait) for polite B1 proposals', 'Utiliser le conditionnel présent pour formuler demandes et propositions nuancées'),
    ],
    12,
    [
      trap(
        b('B1 Trap Clinic: Half-True Options & Polite Refusals', 'Pièges B1 : demi-vérités et refus déguisés'),
        b(
          'At B1, wrong options reuse **exact words from the text or recording** while changing the **condition or direction**:\n• **Trap 1 (Missing the condition)**: The agency agrees to work *without raising rent*, NOT *if you move out early*.\n• **Trap 2 (Soft refusal)**: *C’est dommage, j’aurais vraiment aimé venir, mais…* sounds warm, yet still means **No**!\n• **Trap 3 (Hypothetical si + imparfait)**: *Si les loyers baissaient…* describes an imaginary wish, not a fact.',
          'Au niveau B1, les pièges reprennent **les mots exacts du texte** en changeant la **condition ou le sens** :\n• **Piège 1 (Oublier la restriction)** : le loyer n’augmente pas, mais le préavis reste obligatoire.\n• **Piège 2 (Refus poli)** : *J’aurais vraiment aimé, mais malheureusement…* reste poli tout en disant **Non**.\n• **Piège 3 (Hypothèse en si + imparfait)** : *Si l’agence répondait…* exprime une hypothèse, pas un fait.',
        ),
      ),
      tip(
        b('Listen for attitude & pivot cues in single-play B1 CO', 'Repérer attitude et charnières dès l’écoute unique B1'),
        b(
          'Before the audio finishes, lock onto the speaker’s **turning-point phrase**:\n• **Hesitation / refusal**: *Franchement, cela me paraît compliqué…*, *Je crains que…*\n• **Conditional acceptance**: *Je veux bien, à condition que…*, *Dans ce cas, pourquoi pas.*\n• **Firm demand**: *Je tiens absolument à ce que…*, *Il serait normal que…*',
          'Pendant l’écoute unique, captez la **charnière d’intention** :\n• **Réticence / refus** : *Franchement, cela me paraît compliqué…*, *Je crains de ne pas pouvoir…*\n• **Accord conditionnel** : *D’accord, à condition de…*, *Dans ce cas, pourquoi pas.*\n• **Exigence ferme** : *Il serait normal de…*, *Je souhaite un remboursement.*',
        ),
      ),
      flash(
        b('French housing & consumer dispute vocabulary', 'Vocabulaire logement et réclamation en France'),
        [
          ['un bail (des baux)', b('a rental lease agreement', 'contrat écrit entre propriétaire et locataire')],
          ['le préavis d’un mois', b('one-month notice period (in tight housing zones)', 'délai légal d’un mois avant de quitter un logement')],
          ['une lettre recommandée', b('registered mail (official proof)', 'courrier suivi avec preuve de réception')],
          ['le dépôt de garantie', b('security deposit', 'somme versée à l’entrée dans le logement')],
          ['contester une facture', b('to dispute an invoice', 'signaler une erreur de prix par écrit')],
          ['être indemnisé(e)', b('to receive compensation / refund', 'recevoir un dédommagement financier')],
        ],
      ),
      doc(
        DOC_BAIL_EMAIL,
        b('What does the Lyon real-estate agency tell Madame Diallo about leaving the apartment early?', 'Que précise l’agence immobilière de Lyon à Madame Diallo si elle souhaite quitter son logement ?'),
        [
          b('She must send a one-month notice by registered mail because Lyon is a tight housing zone', 'Elle doit envoyer un préavis d’un mois par lettre recommandée car Lyon est en zone tendue'),
          b('She owes three months’ notice plus a rent increase during the window renovations', 'Elle doit respecter trois mois de préavis et payer un loyer augmenté après les travaux'),
          b('She can leave at any time without writing because of the June renovations', 'Elle peut partir sans courrier écrit en raison des travaux d’isolation de juin'),
          b('She must stay until the end of summer before sending any email', 'Elle n’a pas le droit de déménager avant la fin de l’été'),
        ],
        {
          timer: 40,
          explain: b('Notice: window work causes NO rent increase, and leaving early requires a 1-month registered letter (« lettre recommandée avec accusé de réception ») because Lyon is a « zone tendue ».', 'Les travaux n’augmentent pas le loyer, mais le départ exige un préavis d’un mois par lettre recommandée (zone tendue).'),
        },
      ),
      hear(
        'Bonjour madame, j’ai commandé un ordinateur portable il y a trois semaines et le colis n’est toujours pas arrivé. Votre service client m’a promis un geste commercial, mais je préfère simplement annuler la commande et être remboursé intégralement sur mon compte bancaire.',
        b('What outcome does the customer insist on getting?', 'Quelle solution le client exige-t-il finalement ?'),
        [
          b('Cancelling the order and receiving a full bank refund', 'Annuler la commande et obtenir un remboursement complet sur son compte'),
          b('Accepting a small store voucher while waiting another three weeks', 'Accepter un bon d’achat et attendre encore trois semaines'),
          b('Exchanging the laptop for a tablet at the nearest store', 'Échanger l’ordinateur contre une tablette en magasin'),
          b('Paying extra for express shipping next Monday', 'Payer un supplément pour une livraison express lundi'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Don’t be fooled by « geste commercial »: right after « mais », he states « je préfère simplement annuler la commande et être remboursé intégralement ».', 'Ne tombez pas dans le piège « geste commercial » : après « mais », il réclame annulation et remboursement intégral.'),
        },
      ),
      hear(
        'Pour être honnête, l’idée de passer à la semaine de quatre jours me séduit beaucoup sur le papier. En revanche, si nos journées passent à neuf heures trente sans pause suffisante, je crains qu’on finisse la semaine complètement épuisés.',
        b('How does the speaker feel about the four-day workweek proposal?', 'Quelle est l’attitude de la personne face à la semaine de quatre jours ?'),
        [
          b('Interested in principle, yet worried longer workdays without enough breaks will cause exhaustion', 'Séduite en théorie, mais inquiète de la fatigue si les journées s’allongent sans pause suffisante'),
          b('Totally opposed from the start because she prefers working Saturdays', 'Totalement opposée dès le départ car elle préfère travailler le samedi'),
          b('Already working four days and celebrating higher hourly pay', 'Déjà à quatre jours et ravie d’une hausse de salaire'),
          b('Convinced employees will have too much free time at the office', 'Convaincue que les salariés auront trop de temps libre au bureau'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Classic B1 nuance: positive opening (« me séduit beaucoup ») followed by « En revanche, si… je crains que… ».', 'Schéma B1 typique : enthousiasme initial suivi d’une réserve nette après « En revanche ».'),
        },
      ),
      mc(
        P.best,
        [
          b('She declines politely because she already has a prior commitment.', 'Elle décline poliment l’invitation parce qu’elle a déjà un autre engagement.'),
          b('She promises to arrive half an hour late with dessert.', 'Elle promet d’arriver avec trente minutes de retard et un dessert.'),
          b('She says she dislikes neighborhood meetings and hangs up.', 'Elle déclare détester les réunions de quartier avec colère.'),
          b('She asks to move the dinner to Tuesday next month.', 'Elle demande de déplacer le dîner à mardi prochain.'),
        ],
        {
          fr: '« C’est vraiment gentil d’avoir pensé à moi ! J’aurais adoré vous rejoindre, mais malheureusement je suis déjà prise vendredi soir. »',
          explain: b('« J’aurais adoré…, mais malheureusement… » is the classic polite French refusal.', '« J’aurais adoré…, mais malheureusement… » exprime un refus poli.'),
        },
      ),
      conj(
        'vouloir',
        b('Present conditional (polite B1 requests & complaints)', 'Conditionnel présent (demandes polies et réclamations B1)'),
        [
          ['je', 'voudrais'],
          ['tu', 'voudrais'],
          ['il / elle', 'voudrait'],
          ['nous', 'voudrions'],
          ['vous', 'voudriez'],
          ['ils / elles', 'voudraient'],
        ],
        {
          given: [0, 4],
          explain: b('Conditional stem voudr- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Radical du futur (voudr-) suivi des terminaisons de l’imparfait.'),
        },
      ),
      gap(
        P.completeText,
        'Si l’agence ___ le dossier avant lundi, nous ___ signer le bail sereinement. ___, aucun technicien n’a encore répondu.',
        [['validait'], ['pourrions'], ['Malheureusement']],
        {
          choices: [
            ['validait', 'validera', 'valide'],
            ['pourrions', 'pouvons', 'pouvions'],
            ['Malheureusement', 'Heureusement', 'D’abord'],
          ],
          explain: b('Hypothetical structure: si + imparfait (« validait ») + present conditional (« pourrions »), contrasted by « Malheureusement ».', 'Système hypothétique : si + imparfait (validait) + conditionnel présent (pourrions), suivi de Malheureusement.'),
        },
      ),
      dict(
        'Je voudrais envoyer ce courrier recommandé avec accusé de réception avant vendredi.',
        {
          voice: 'f2',
          hint: b('Watch double -m- in recommandé and -é on accusé and réception.', 'Attention aux deux m de recommandé et aux accents de accusé et réception.'),
        },
      ),
      ord(
        P.order,
        'En revanche, les travaux n’entraîneront aucune hausse de loyer.',
        {
          tr: b('On the other hand, the renovations will not cause any rent increase.', 'En revanche, les travaux n’entraîneront aucune hausse de loyer.'),
          extra: ['beaucoup'],
          explain: b('Contrast marker (En revanche,) + subject (les travaux) + negative future (n’entraîneront aucune hausse de loyer).', 'Connecteur d’opposition + sujet + futur négatif avec « aucune ».'),
        },
      ),
    ],
    [
      b('In B1 CE/CO, watch out for pivot words (toutefois, en revanche, mais malheureusement) that reverse the opening idea.', 'En CE/CO B1, surveillez toutefois, en revanche et mais malheureusement qui inversent la première idée.'),
      b('A warm phrasing like « J’aurais adoré, mais… » still means NO: look past politeness to the real decision.', 'Une formule chaleureuse comme « J’aurais adoré, mais… » reste un refus poli : repérez la décision réelle.'),
      b('Pair si + imparfait with the present conditional (si + validait -> nous pourrions) to express hypotheses cleanly.', 'Associez si + imparfait au conditionnel présent pour exprimer une condition ou hypothèse B1.'),
    ],
    [
      ['un geste commercial', b('goodwill gesture / discount from a seller', 'réduction ou compensation offerte par un commerce')],
      ['une zone tendue', b('high-demand housing area (1-month notice)', 'ville où les logements manquent et où le préavis dure un mois')],
      ['intégralement', b('in full / completely', 'en totalité, sans rien retenir')],
      ['épuisé(e)', b('exhausted / completely worn out', 'extrêmement fatigué')],
      ['sereinement', b('calmly / with peace of mind', 'dans le calme et sans inquiétude')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-02-l3-eo-b1-persuasion-inquiry', 'tef26-tr-02-l3-eo-b1-enquete-et-persuasion'],
    b('TEF IRN Oral Lab: B1 Inquiry & Handling Objections', 'Atelier oral B1 : appels précis et objections amicales'),
    b('Perform B1 oral tasks fluently: ask nuanced follow-up questions in Section A and use Acknowledge-Reframe-Resolve when a friend resists in Section B.', 'Réussir l’oral B1 : relancer avec précision en Section A et appliquer Reconnaître-Recadrer-Résoudre face aux objections d’un ami en Section B.'),
    [
      b('Ask layered and conditional questions in TEF IRN Section A rather than isolated A2 phrases', 'Poser des questions précises et conditionnelles en Section A plutôt que des demandes isolées'),
      b('Respond empathetically to two-part friend objections in Section B using tu', 'Répondre avec tact à deux objections liées d’un ami en Section B au tutoiement'),
      b('Connect ideas smoothly with en outre, toutefois, and à condition que', 'Relier ses arguments naturellement grâce à en outre, toutefois et à condition que'),
    ],
    13,
    [
      card(
        b('Upgrading your 10-minute TEF IRN Oral from A2 to B1', 'Passer de A2 à B1 pendant les 10 minutes d’oral'),
        b(
          'To score **B1** in the compact TEF IRN oral exam:\n• **Section A**: Don’t stop at bare nouns (*Le prix ?*). Use **conditional framing and follow-up chains** (*Pourriez-vous me préciser si le tarif inclut le matériel ? Et dans le cas où je serais absent un jeudi…*).\n• **Section B**: Never steamroll your friend’s excuse. Use the **3R loop**:\n  1. **Reconnaître**: *Je comprends que tu manques de temps…*\n  2. **Recadrer**: *Justement, il ne s’agit que de deux heures…*\n  3. **Résoudre**: *On pourrait partager le créneau tous les deux !*',
          'Pour décrocher le **B1** à l’oral du TEF IRN :\n• **Section A** : dépassez les questions sèches. Enchaînez avec **politesse et précision** (*Pourriez-vous me préciser si… ? Et au cas où…*).\n• **Section B** : ne forcez jamais la main. Appliquez la **boucle en 3 étapes** :\n  1. **Reconnaître** : *Je comprends tout à fait que…*\n  2. **Recadrer** : *Justement, ce n’est que…*\n  3. **Résoudre** : *On peut très bien alterner une semaine sur deux !*',
        ),
      ),
      flash(
        b('B1 oral connectors & persuasion phrases', 'Tournures B1 pour l’oral'),
        [
          ['Pourriez-vous me préciser si… ?', b('Could you clarify whether…?', 'demande polie et nuancée en Section A')],
          ['En outre / De plus', b('Furthermore / In addition', 'ajoute un deuxième argument ou question')],
          ['Je comprends ton hésitation, mais…', b('I understand your hesitation, but…', 'valide le ressenti de l’ami avant de répondre')],
          ['Justement, l’intérêt c’est que…', b('Precisely, the great thing is that…', 'retourne l’objection en point fort')],
          ['À condition de ne pas…', b('Provided we do not…', 'pose un compromis rassurant')],
          ['On ne risque rien à essayer une fois.', b('There’s no harm trying once.', 'lève la peur d’engagement à long terme')],
        ],
      ),
      doc(
        DOC_ASSO_BENEVOLAT,
        b('What detail is missing from the volunteer poster that would make a strong B1 Section A question?', 'Quel détail manque sur l’affiche de bénévolat pour poser une bonne question B1 en Section A ?'),
        [
          b('Which school subjects or evening time slots volunteers can choose, and whether a background check is required', 'Quelles matières ou plages horaires sont proposées et s’il faut fournir un document spécifique pour s’inscrire'),
          b('Whether teaching experience is mandatory for volunteers', 'Si une expérience préalable d’enseignement est obligatoire'),
          b('Which city hosts the information meeting', 'Dans quelle ville se tient la réunion d’information'),
          b('Whether introductory training costs money', 'Si la formation d’accueil est payante'),
        ],
        {
          timer: 35,
          explain: b('The flyer already says Nantes, Thursday evening, no prior teaching experience required, and free training: ask about exact hours, subjects, and registration paperwork!', 'L’affiche précise déjà Nantes, jeudi soir, aucune expérience exigée et formation offerte : demandez les créneaux exacts, matières et pièces à fournir !'),
        },
      ),
      hear(
        'Écoute, aider des collégiens c’est une super cause, vraiment. Mais entre mon travail et mes enfants, je n’ai pas de temps libre en semaine, et en plus j’ai peur d’avoir oublié les règles de mathématiques du collège.',
        b('What two obstacles does your friend raise in this B1 response?', 'Quels deux obstacles votre amie exprime-t-elle dans cet échange B1 ?'),
        [
          b('Lack of weekday free time due to work/children, and fear of forgetting middle-school math', 'Manque de temps en semaine entre travail et enfants, et peur d’avoir oublié les maths du collège'),
          b('She already tutors five nights a week and dislikes children', 'Elle donne déjà des cours cinq soirs par semaine et n’aime pas les enfants'),
          b('The center in Nantes is permanently closed for repairs', 'La Maison des Associations de Nantes est fermée pour travaux'),
          b('She wants to be paid a full teacher salary for volunteering', 'Elle exige un salaire complet d’enseignante pour être bénévole'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Address BOTH points in Section B: time constraint (« pas de temps libre en semaine ») + math confidence (« oublié les règles »).', 'Répondez toujours aux DEUX freins : manque de temps et manque de confiance en maths.'),
        },
      ),
      dlg(
        b('Section A Call: Asking about CPF-Eligible Professional Training', 'Appel Section A : formation continue financée par le CPF'),
        b('Call a training center advisor in Lyon using formal vous and conditional/chained questions.', 'Appelez une conseillère de formation à Lyon au vouvoiement avec des questions précises et enchaînées.'),
        [['Vous', 'm'], ['Conseillère', 'f2']],
        [
          [0, { options: ['Bonjour Madame, je vous appelle au sujet de votre formation en comptabilité. Pourriez-vous me préciser si elle est finançable par le CPF ?', 'Allô, tu fais des cours de maths ?', 'Donnez-moi le prix maintenant, j’ai pas le temps.'], explain: b('Polite opener + conditional request (« Pourriez-vous me préciser si… ») clearly focused on CPF eligibility.', 'Accueil poli et question conditionnelle ciblée sur le financement CPF.') }],
          [1, 'Bonjour Monsieur ! Oui, notre parcours de quarante heures est tout à fait éligible au Compte Personnel de Formation.', 'Hello Sir! Yes, our 40-hour program is fully eligible for the CPF.'],
          [0, { options: ['Très bien, c’est rassurant. En outre, dans le cas où je travaillerais en journée, proposez-vous des séances le soir ou à distance ?', 'C’est combien d’heures déjà ?', 'Alors c’est quarante heures, merci salut !'], explain: b('React smoothly (« Très bien, c’est rassurant »), add connector « En outre », and ask a hypothetical schedule question without repeating 40h.', 'Accusez réception, utilisez « En outre » et posez une question conditionnelle sur les horaires.') }],
          [1, 'Absolument, vous pouvez suivre les cours en visioconférence les mardis et jeudis de dix-huit heures trente à vingt heures trente.', 'Absolutely, you can attend online classes on Tuesdays and Thursdays from 6:30 to 8:30 p.m.'],
          [0, { options: ['Parfait, cela correspond très bien à mon emploi du temps. Merci beaucoup pour ces précisions, excellente journée !', 'Bon d’accord, c’est trop long deux heures.', 'Est-ce que je peux utiliser mon CPF ?'], explain: b('Connect answer to your personal schedule and close warmly with polite thanks.', 'Reliez l’information à votre emploi du temps et remerciez poliment.') }],
        ],
        true,
      ),
      dlg(
        b('Section B Debate: Persuading Léa to Join Homework Tutoring', 'Échange Section B : convaincre Léa de rejoindre l’association'),
        b('Respond warmly using tu and the Acknowledge-Reframe-Resolve loop to overcome Léa’s doubts.', 'Répondez chaleureusement au tutoiement avec la méthode Reconnaître-Recadrer-Résoudre.'),
        [['Vous', 'm'], ['Léa', 'f']],
        [
          [0, { options: ['Salut Léa ! Tu te souviens que tu cherchais une activité utile dans le quartier ? Il y a un atelier d’aide aux devoirs le jeudi soir, qu’est-ce que tu en penses ?', 'Bonjour Madame Léa, veuillez lire cette affiche s’il vous plaît.', 'Il faut signer tout de suite pour être bénévole deux ans.'], explain: b('Link the activity to Léa’s own interest using tu, then invite her view.', 'Reliez la proposition aux envies de Léa avec tu puis demandez son avis.') }],
          [1, 'L’idée est chouette, mais j’ai peur de manquer de temps chaque semaine et puis j’ai oublié plein de notions scolaires !', 'The idea is nice, but I am afraid of lacking time every week and I have forgotten lots of school material!'],
          [0, { options: ['Je comprends tout à fait, nos semaines sont chargées ! Mais justement, on est encadrés par une formation gratuite au départ, et on pourrait demander si on peut alterner une semaine sur deux.', 'Mais non, c’est niveau sixième, n’importe qui sait faire ça sans réfléchir !', 'Tant pis alors, je vais chercher quelqu’un de plus motivé.'], explain: b('Acknowledge busy weeks -> Reframe with free training -> Resolve with alternating every other week!', 'Reconnaissez son emploi du temps, recadrez avec la formation gratuite et proposez d’alterner une semaine sur deux.') }],
          [1, 'Ah, alterner une semaine sur deux avec une petite formation au début, là je suis partante ! On passe à la réunion de jeudi ?', 'Oh, alternating every other week with short starter training, count me in! Shall we drop by Thursday’s meeting?'],
        ],
        false,
      ),
      sort(
        b('Sort each response into Empathetic B1 Reframe or Blunt / Off-Tone Reply.', 'Classez chaque réaction : Recadrage B1 empathique ou Réponse brusque à éviter.'),
        [b('Empathetic B1 Reframe', 'Recadrage B1 empathique'), b('Blunt / Off-Tone Reply', 'Réponse brusque à éviter')],
        [
          ['Je comprends ta fatigue ; justement, cela ne dure que deux heures.', 0],
          ['Tu exagères, ce n’est vraiment pas difficile !', 1],
          ['On pourrait juste aller à la réunion d’info sans s’engager.', 0],
          ['Si tu ne viens pas, tu vas le regretter toute ta vie.', 1],
          ['À condition de choisir le français plutôt que les maths, tu seras à l’aise.', 0],
          ['De toute façon, tu as tort d’avoir peur.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je ___ ton hésitation pour le temps libre. ___, on pourrait assister uniquement à la réunion de jeudi, à ___ de rester libres ensuite.',
        [['comprends'], ['Toutefois'], ['condition']],
        {
          choices: [
            ['comprends', 'refuse', 'oublie'],
            ['Toutefois', 'Parce que', 'Avant'],
            ['condition', 'cause', 'place'],
          ],
          explain: b('« Je comprends… Toutefois… à condition de… » builds a balanced, respectful B1 persuasion turn.', 'Enchaînement B1 naturel : empathie (« Je comprends ») + nuance (« Toutefois ») + compromis (« à condition de »).'),
        },
      ),
      say(
        'Pourriez-vous me préciser si les séances ont lieu en présentiel ou en visioconférence ?',
        b('Could you clarify whether the sessions take place in person or by videoconference?', 'Pourriez-vous me préciser si les séances ont lieu en présentiel ou en visioconférence ?'),
        { tip: b('Keep a smooth flow across « Pourriez-vous me préciser si… » without pausing on « si ».', 'Enchaînez fluidement « Pourriez-vous me préciser si… » avec un ton courtois.') },
      ),
      say(
        'Je comprends ton inquiétude, mais justement, une formation gratuite est prévue dès le début !',
        b('I understand your worry, yet precisely, free training is provided right from the start!', 'Je comprends ton inquiétude, mais justement, une formation gratuite est prévue dès le début !'),
        { tip: b('Stress « Je comprends » gently and sound upbeat on « justement ».', 'Montrez de l’écoute sur « Je comprends » puis dynamisez « justement ». ') },
      ),
      ord(
        P.order,
        'On pourrait essayer une seule séance avant de décider.',
        {
          tr: b('We could try a single session before deciding.', 'On pourrait essayer une seule séance avant de décider.'),
          extra: ['jamais'],
          explain: b('Subject (On) + conditional modal (pourrait) + infinitive (essayer) + object + time clause (avant de décider).', 'Sujet + conditionnel + infinitif + complément + avant de décider.'),
        },
      ),
    ],
    [
      b('In B1 Section A, frame follow-ups with conditional verbs (Pourriez-vous me préciser si…, Dans le cas où…).', 'En Section A B1, utilisez le conditionnel (Pourriez-vous me préciser…, Au cas où…) pour enchaîner vos questions.'),
      b('In B1 Section B, handle objections using Acknowledge -> Reframe -> Resolve rather than arguing.', 'En Section B, répondez aux excuses avec Reconnaître -> Recadrer -> Résoudre au lieu de contredire sèchement.'),
      b('Low-commitment compromises (« essayer une seule fois », « alterner ») persuade skeptical friends naturally.', 'Proposer un essai sans engagement convainc bien mieux qu’un discours autoritaire.'),
    ],
    [
      ['le bénévolat', b('volunteering / unpaid community service', 'action volontaire et gratuite au service des autres')],
      ['en présentiel', b('in person / on site', 'en présence physique dans une salle, par opposition à distance')],
      ['en visioconférence', b('via video call / online', 'à distance par caméra sur ordinateur')],
      ['alterner', b('to take turns / alternate', 'se remplacer à tour de rôle')],
      ['être partant(e)', b('to be keen / count me in', 'accepter avec enthousiasme de participer')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-02-l4-ee-b1-structured-writing', 'tef26-tr-02-l4-atelier-ee-b1-argumentation'],
    b('TEF IRN Writing Workshop: B1 Narrative & Justification', 'Atelier EE B1 : récit nuancé et justification structurée'),
    b('Produce B1-grade writing in ~30 minutes: develop two clear reasons with examples, address an opposing concern via certes/toutefois, and write cleanly.', 'Réussir l’écrit B1 en ~30 minutes : développer deux arguments illustrés, nuancer une objection avec certes/toutefois et soigner les temps.'),
    [
      b('Structure a B1 reader email or opinion message into 4 clear paragraphs (position, 2 benefits, concession, conclusion)', 'Organiser un message argumenté B1 en 4 paragraphes nets (avis, avantages, concession, conclusion)'),
      b('Give realistic examples and counter-arguments instead of bare A2 statements', 'Illustrer chaque idée d’un exemple concret et anticiper une objection'),
      b('Write and self-edit a 145-195 word B1 municipal opinion email on a pedestrian market square', 'Rédiger et relire un avis motivé B1 de 145 à 195 mots sur la piétonnisation d’une place'),
    ],
    13,
    [
      tip(
        b('Winning B1 structure for TEF IRN Writing (~30 min)', 'Structure gagnante B1 pour l’Expression Écrite (~30 min)'),
        b(
          'To cross from **A2 into B1** on written expression:\n• Never submit a single block of text or a bare list of adjectives (*c’est bien, c’est joli*).\n• Organize opinion tasks into **4 crisp blocks**:\n  1. **Opening & Stance** (*À mon avis, ce projet serait bénéfique…*)\n  2. **Benefits + Concrete Example** (*D’abord… En outre…*)\n  3. **Concession + Solution** (*Certes, certains craignent… Toutefois, on peut…*)\n  4. **Conclusion & Polite Close** (*En conclusion, je soutiens…*)',
          'Pour franchir le palier **B1** à l’écrit :\n• Évitez le bloc compact ou les phrases vagues (*c’est bien, c’est sympa*).\n• Découpez votre texte argumentatif en **4 paragraphes nets** :\n  1. **Contexte et position** (*À mon avis, cette mesure est utile…*)\n  2. **Avantages illustrés** (*D’abord… En outre…*)\n  3. **Concession + solution** (*Certes, certains s’inquiètent… Toutefois…*)\n  4. **Conclusion et formule polie**.',
        ),
      ),
      card(
        b('Upgrading A2 lines into B1 justification & nuance', 'Transformer une phrase A2 en argument B1'),
        b(
          'Compare how adding **one concrete consequence** or **conditional modal** immediately elevates your writing:',
          'Voyez comment l’ajout d’une **conséquence concrète** et du **conditionnel** hisse la phrase au niveau B1 :',
        ),
        {
          table: {
            head: [b('Move', 'Étape'), b('A2 Version (too short)', 'Version A2 (trop courte)'), b('B1 Upgrade', 'Amélioration B1')],
            rows: [
              [b('Benefit', 'Avantage'), 'Il n’y a pas de voitures.', 'L’absence de voitures rendrait la place beaucoup plus sûre pour les familles.'],
              [b('Objection', 'Objection'), 'Mais le parking est difficile.', 'Certes, certains automobilistes craignent de manquer de places pour se garer.'],
              [b('Solution', 'Solution'), 'La mairie peut ouvrir un parking.', 'Toutefois, on pourrait ouvrir gratuitement le parking de la gare le samedi matin.'],
            ],
          },
        },
      ),
      doc(
        DOC_PRESS_SQUARE_PEDESTRIAN,
        b('Which sentence offers the strongest B1 concession + practical solution for this debate?', 'Quelle phrase propose la meilleure concession B1 suivie d’une solution concrète ?'),
        [
          b('Certes, les automobilistes manqueront de places au centre ; toutefois, ouvrir gratuitement le parking de la gare résoudrait ce souci.', 'Certes, les automobilistes manqueront de places au centre ; toutefois, ouvrir gratuitement le parking de la gare résoudrait ce souci.'),
          b('Les voitures sont méchantes et doivent disparaître de toute la ville dès demain matin.', 'Les voitures sont méchantes et doivent disparaître de toute la ville dès demain matin.'),
          b('Il y a des voitures sur la place et aussi des tomates au marché du samedi.', 'Il y a des voitures sur la place et aussi des tomates au marché du samedi.'),
          b('Je n’ai pas de voiture donc le stationnement ne m’intéresse pas du tout.', 'Je n’ai pas de voiture donc le stationnement ne m’intéresse pas du tout.'),
        ],
        {
          timer: 35,
          explain: b('Option 1 acknowledges the parking concern fairly (« Certes ») and offers a realistic civic fix (« Toutefois… »).', 'La première option reconnaît le souci du stationnement avec « Certes » et propose aussitôt une réponse concrète.'),
        },
      ),
      mc(
        P.best,
        [
          b('En outre, ce changement encouragerait les voisins à se rencontrer davantage et dynamiserait les commerces locaux.', 'En outre, ce changement encouragerait les voisins à se rencontrer davantage et dynamiserait les commerces locaux.'),
          b('En plus, il fait beau samedi donc tout le monde mange une glace.', 'En plus, il fait beau samedi donc tout le monde mange une glace.'),
          b('J’habite près de la place et mon appartement a deux fenêtres.', 'J’habite près de la place et mon appartement a deux fenêtres.'),
          b('La mairie doit payer tous les commerçants parce que c’est comme ça.', 'La mairie doit payer tous les commerçants parce que c’est comme ça.'),
        ],
        {
          fr: 'Quelle phrase développe un deuxième argument solide de niveau B1 pour soutenir le projet ?',
          explain: b('Uses formal additive connector « En outre », conditional verbs (« encouragerait », « dynamiserait »), and community/economic impact.', 'Enchaînement B1 soigné : connecteur « En outre », conditionnel et double bénéfice social et local.'),
        },
      ),
      conj(
        'devoir',
        b('Present conditional (giving measured B1 policy suggestions)', 'Conditionnel présent (formuler des recommandations B1 mesurées)'),
        [
          ['je', 'devrais'],
          ['tu', 'devrais'],
          ['il / elle', 'devrait'],
          ['nous', 'devrions'],
          ['vous', 'devriez'],
          ['ils / elles', 'devraient'],
        ],
        {
          given: [0, 2],
          explain: b('Use « La mairie devrait prévoir une navette » (ought to / should) instead of harsh commands like « Il faut absolument ».', '« La mairie devrait… » sonne bien plus nuancé et B1 que l’ordre sec « il faut ». '),
        },
      ),
      gap(
        P.completeText,
        '___ un meilleur accès piéton, les familles circuleraient en sécurité. ___, la mairie devrait maintenir un accès ___ pour les livraisons.',
        [['Grâce à'], ['Cependant'], ['réservé']],
        {
          choices: [
            ['Grâce à', 'À cause de', 'Malgré'],
            ['Cependant', 'Ensuite', 'D’abord'],
            ['réservé', 'interdit', 'fermé'],
          ],
          explain: b('Positive cause (« Grâce à »), balanced limit (« Cependant »), and targeted exception (« accès réservé »).', 'Cause positive « Grâce à », nuance « Cependant » et exception « réservé ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['En tant qu’habitant(e)', b('As a resident', 'pour situer votre lien légitime avec le quartier')],
          ['la piétonnisation', b('turning an area pedestrian-only', 'suppression des voitures au profit des piétons')],
          ['le cadre de vie', b('quality of daily surroundings', 'confort et agrément d’un quartier')],
          ['davantage', b('more / even more', 'en plus grande quantité ou fréquence')],
          ['durablement', b('lastingly / for the long term', 'sur la durée, de façon stable')],
        ],
      ),
      ord(
        P.order,
        'Ce projet équilibré améliorera durablement notre cadre de vie quotidien.',
        {
          tr: b('This balanced project will lastingly improve our daily living environment.', 'Ce projet équilibré améliorera durablement notre cadre de vie quotidien.'),
          extra: ['hier'],
          explain: b('Subject (Ce projet équilibré) + future verb (améliorera) + adverb (durablement) + object.', 'Sujet qualifié + futur simple + adverbe + complément.'),
        },
      ),
      dict(
        'En outre, une navette électrique faciliterait l’accès des personnes âgées au marché.',
        {
          voice: 'm',
          hint: b('Watch conditional ending -ait on faciliterait and plural « des personnes âgées ».', 'Attention au conditionnel faciliterait et à l’accord pluriel « personnes âgées ».'),
        },
      ),
      sort(
        b('Sort each line into Strong B1 Essay Sentence or Weak / Off-Tone Line.', 'Classez chaque phrase : Phrase d’essai B1 solide ou Phrase faible / hors ton.'),
        [b('Strong B1 Essay Sentence', 'Phrase B1 solide'), b('Weak / Off-Tone Line', 'Phrase faible / hors ton')],
        [
          ['À mon avis, cette initiative serait bénéfique à condition de prévoir un parking.', 0],
          ['Moi j’aime bien les marchés et ma sœur aussi.', 1],
          ['Certes, certains riverains redoutent le bruit ; toutefois, les horaires restent limités.', 0],
          ['Salut le maire, ferme la rue samedi merci ciao !', 1],
        ],
      ),
      write(
        b('Guided Writing: Municipal Opinion Email on Pedestrian Market Square (145-195 words)', 'Atelier écrit : courriel argumenté sur la place piétonne (145-195 mots)'),
        b(
          'Read the prompt:\n*"La mairie de votre quartier envisage de fermer la place du marché aux voitures tous les samedis afin d’installer des terrasses et un marché artisanal."*\n\nWrite a structured 145-195 word opinion email to the town hall across 4 paragraphs: position, 2 concrete benefits, concession + solution (Certes / Toutefois), and polite conclusion.',
          'Lisez le sujet :\n*« La mairie de votre quartier envisage de fermer la place du marché aux voitures tous les samedis afin d’installer des terrasses et un marché artisanal. »*\n\nRédigez un courriel structuré de 145 à 195 mots en 4 paragraphes : position claire, 2 avantages illustrés, concession + solution (Certes / Toutefois) et conclusion polie.',
        ),
        145,
        195,
        [
          b('States clear personal stance in Paragraph 1 with formal opening', 'Annonce clairement votre avis au 1er paragraphe avec formule d’appel polie'),
          b('Develops two concrete community benefits using D’abord and En outre', 'Développe deux avantages concrets avec D’abord et En outre'),
          b('Answers parking concern with Certes / Toutefois and hits 145-195 words', 'Répond à l’objection du stationnement avec Certes / Toutefois en 145-195 mots'),
        ],
        'Madame, Monsieur,\n\nEn tant qu’habitant du quartier depuis cinq ans, je souhaite partager mon avis sur le projet de piétonnisation de la place du marché chaque samedi. À mon avis, cette initiative serait très bénéfique pour la vie locale, à condition de prévoir quelques aménagements pratiques.\n\nD’abord, l’absence de voitures rendrait le centre beaucoup plus sûr et agréable pour les familles. Les enfants pourraient marcher tranquillement pendant que les commerçants profiteraient d’une meilleure visibilité. En outre, ce changement encouragerait les voisins à se rencontrer davantage et renforcerait l’économie des petits artisans du secteur.\n\nCertes, plusieurs automobilistes craignent de manquer de places pour se garer le week-end. Toutefois, ce problème peut être résolu simplement en ouvrant gratuitement le parking de la gare le samedi matin et en ajoutant une navette électrique toutes les quinze minutes.\n\nEn conclusion, je soutiens pleinement ce projet équilibré qui améliorera durablement notre cadre de vie quotidien sans exclure les habitants des rues voisines. Je vous prie d’agréer mes salutations respectueuses.\n\nKarim Mansour',
        {
          phrases: ['En tant qu’habitant', 'À mon avis,', 'D’abord,', 'En outre,', 'Certes,', 'Toutefois,', 'En conclusion,'],
          modelNote: b('Notice the clean 164-word 4-paragraph B1 email: position + condition (44w), two linked benefits (47w), parking concession + fix (41w), and formal closing (30w).', 'Observez ce courriel B1 de 164 mots en 4 paragraphes : avis nuancé, deux bénéfices liés, concession suivie d’une solution réaliste et formule finale soignée.'),
        },
      ),
    ],
    [
      b('A 4-paragraph opinion layout (Stance -> 2 Benefits -> Concession + Fix -> Closing) guarantees B1 coherence.', 'Un plan en 4 paragraphes (Position -> Avantages -> Concession + Solution -> Conclusion) garantit la cohérence B1.'),
      b('Use the present conditional (serait, rendrait, devrait) to sound thoughtful and persuasive rather than blunt.', 'Employez le conditionnel présent (serait, devrait, pourrait) pour proposer des mesures de façon nuancée.'),
      b('Pair Certes + objection with Toutefois + practical solution so every counter-argument strengthens your case.', 'Associez toujours « Certes + crainte » à « Toutefois + solution » pour montrer votre maîtrise B1.'),
    ],
    [
      ['un aménagement', b('a practical adjustment / layout feature', 'installation ou adaptation matérielle d’un lieu')],
      ['les riverains', b('local residents living along a street/square', 'habitants des rues voisines')],
      ['un artisan', b('a local craftsperson / maker', 'travailleur manuel créant ses propres produits')],
      ['manquer de', b('to run short of / lack', 'ne pas avoir assez de')],
      ['soutenir un projet', b('to back / support a project', 'donner son accord et son appui à une initiative')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-02-l5-graded-tef-irn-b1-exam', 'tef26-tr-02-l5-devoir-note-tef-irn-b1'],
    b('Graded TEF Assignment: TEF IRN B1 Resident Mock', 'Devoir noté type TEF : simulation TEF IRN B1 (carte de résident)'),
    b('Pass a graded 4-skill TEF IRN B1 mock covering health-insurance notices, single-play civic/work audio, 2026 reform scoring, dictation, and a Section A call.', 'Réussir un devoir noté TEF IRN B1 complet : courrier mutuelle, écoutes uniques radio/entreprise, règle 2026, dictée, conjugaison et appel Section A.'),
    [
      b('Interpret formal B1 French healthcare letters and single-play workplace/civic recordings under time pressure', 'Comprendre un courrier officiel de mutuelle et deux écoutes uniques B1 sous chrono'),
      b('Apply accurate B1 future, conditional, and cause/concession links cleanly', 'Utiliser sans faute futur, conditionnel et articulateurs de cause ou d’opposition B1'),
      b('Execute a fluent Section A inquiry with a housing mediator and deliver a clear B1 spoken position', 'Mener un appel précis en Section A puis formuler une justification orale B1 fluide'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEF IRN B1 (10-Year Carte de Résident)', 'Devoir noté type TEF : validation B1 carte de résident 2026'),
        b(
          '**2026 Resident Card Standard**: Complete **8 timed graded tasks** testing B1 reading, single-play listening, 2026 reform rules, connectors, future conjugation, and dictation, then complete the **capstone Section A audio call** with a municipal housing mediator and deliver a spoken B1 closing statement. Zero negative marking on MCQs: ensure every skill hits B1!',
          '**Standard Carte de Résident 2026** : réalisez les **8 exercices notés sous chrono** (lecture officielle, écoutes uniques, règles 2026, connecteurs, conjugaison au futur et dictée), puis réussissez l’**appel audio de synthèse en Section A** avec une médiatrice logement et la prise de parole finale. Zéro point négatif en QCM.',
        ),
      ),
      doc(
        DOC_MUTUELLE_LETTER,
        b('Timed CE Check: Why did the mutuelle pause reimbursement, and what happens after 30 days?', 'Sous chrono CE : pourquoi la mutuelle bloque-t-elle le remboursement et que se passe-t-il après 30 jours ?'),
        [
          b('The invoice lacks the dental procedure code; after 30 days, the member must submit a new written claim', 'La facture ne mentionne pas le code de l’acte dentaire ; passé 30 jours, il faudra déposer une nouvelle réclamation écrite'),
          b('Dental care is never covered by the mutuelle, even with a detailed invoice', 'Les soins dentaires ne sont jamais remboursés par la mutuelle'),
          b('The member must mail cash within fifteen days or lose health coverage forever', 'L’adhérent doit envoyer un chèque sous quinze jours sous peine de résiliation définitive'),
          b('The dentist automatically transmitted the code via email on February 18', 'Le dentiste a déjà transmis le code par courriel dès le 18 février'),
        ],
        {
          timer: 40,
          explain: b('Read the two key details: missing « code de l’acte » + « Passé ce délai [30 jours], vous devrez déposer une nouvelle réclamation écrite ».', 'Deux infos clés : code de l’acte manquant sur la facture et nouvelle réclamation exigée passé trente jours.'),
        },
      ),
      hear(
        'D’après une enquête publiée ce matin à Strasbourg, les cyclistes apprécient les nouvelles pistes protégées du centre-ville. Toutefois, près d’un usager sur trois déplore encore le manque d’arceaux sécurisés devant les gares et les commerces.',
        b('Timed CO Check: What complaint do nearly one in three cyclists raise in Strasbourg?', 'Sous chrono CO : quel problème près d’un cycliste sur trois signale-t-il à Strasbourg ?'),
        [
          b('A shortage of secure bike racks in front of stations and shops', 'Le manque de stationnements sécurisés devant les gares et les commerces'),
          b('Protected bike lanes in the city center have all been closed', 'Toutes les pistes protégées du centre-ville ont été fermées'),
          b('New city bicycles cost three times more than last year', 'La location de vélos coûte trois fois plus cher que l’an dernier'),
          b('Motorists refuse to share bus lanes on Sunday afternoons', 'Les automobilistes bloquent les voies de bus le dimanche après-midi'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Listen past the positive opening to « Toutefois… déplore encore le manque d’arceaux sécurisés ».', 'Après le constat positif, repérez le bémol introduit par « Toutefois » : manque d’arceaux sécurisés.'),
        },
      ),
      hear(
        'En tant que déléguée du personnel, je suis favorable à la création d’un congé de formation annuel de deux jours. Cependant, pour que le service continue de tourner normalement, il faudrait étaler les départs sur toute l’année plutôt que les regrouper en juin.',
        b('Timed CO Check: What condition does the staff representative propose?', 'Sous chrono CO : quelle organisation la déléguée du personnel propose-t-elle ?'),
        [
          b('Spreading the two-day training leaves across the whole year instead of clustering them in June', 'Répartir les départs en formation sur toute l’année au lieu de les concentrer en juin'),
          b('Cancelling the annual training leave so service never slows down', 'Supprimer totalement le congé de formation pour éviter toute absence'),
          b('Granting training days exclusively in June to all departments at once', 'Accorder les jours de formation uniquement en juin à tout le personnel ensemble'),
          b('Replacing training leave with two unpaid days in winter', 'Remplacer la formation par deux jours sans solde en hiver'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Key B1 pivot: « Cependant… il faudrait étaler les départs sur toute l’année ».', 'Pivot clé après « Cependant » : étaler les départs sur toute l’année plutôt qu’en juin.'),
        },
      ),
      mc(
        P.best,
        [
          b('Work intensively on Writing to lift it to B1, because since Jan 2026 the weakest skill blocks the 10-year card.', 'Travailler en priorité l’Expression Écrite pour atteindre B1, car depuis janvier 2026 la compétence la plus faible bloque le titre.'),
          b('Skip Writing practice because B2 Listening and Reading average out to B1.', 'Laisser l’EE à A2 car la moyenne générale dépasse déjà le niveau B1.'),
          b('Retake only the Listening section without re-sitting the other skills.', 'Repasser uniquement l’épreuve de Compréhension orale sans toucher aux autres.'),
          b('Apply with an A2 certificate since the 10-year resident card never requires B1.', 'Déposer un certificat A2 car la carte de résident ne demande jamais le B1.'),
        ],
        {
          fr: 'En préparation du TEF IRN 2026 pour la carte de résident, Samir obtient B2 en CO/CE, B1 en EO mais A2 en EE. Quel conseil est exact ?',
          timer: 30,
          explain: b('Every single skill must reach at least B1 in the 2026 TEF IRN reform to unlock the 10-year carte de résident.', 'Dans la réforme 2026, les 4 épreuves doivent toutes atteindre B1 au minimum lors de la session.'),
        },
      ),
      gap(
        P.completeText,
        '___ mon bail se termine bientôt, j’ai envoyé mon préavis à temps. ___, l’agence tarde à me rendre le dépôt de garantie, ___ m’oblige à les relancer par écrit.',
        [['Comme'], ['Cependant'], ['ce qui']],
        {
          choices: [
            ['Comme', 'Pendant', 'Avant'],
            ['Cependant', 'Ensuite', 'Puis'],
            ['ce qui', 'que', 'où'],
          ],
          explain: b('Initial cause (« Comme »), contrast (« Cependant »), and clause-referring relative pronoun (« ce qui » = which).', 'Cause en tête (« Comme »), opposition (« Cependant ») et pronom relatif neutre (« ce qui ») reprenant toute la proposition.'),
        },
      ),
      ord(
        P.order,
        'Cependant, nous devons éviter de regrouper tous les départs en juin.',
        {
          tr: b('However, we must avoid clustering all departures in June.', 'Cependant, nous devons éviter de regrouper tous les départs en juin.'),
          extra: ['jamais'],
          explain: b('Connector (Cependant,) + subject + modal (nous devons éviter de) + infinitive phrase.', 'Connecteur + sujet + devons éviter de + infinitif + complément.'),
        },
      ),
      conj(
        'faire',
        b('Simple future (explaining concrete steps you will take)', 'Futur simple (annoncer vos démarches concrètes)'),
        [
          ['je', 'ferai'],
          ['tu', 'feras'],
          ['il / elle', 'fera'],
          ['nous', 'ferons'],
          ['vous', 'ferez'],
          ['ils / elles', 'feront'],
        ],
        {
          given: [0, 4],
          explain: b('Irregular stem fer- across all persons: ferai, feras, fera, ferons, ferez, feront.', 'Radical irrégulier fer- à toutes les personnes : je ferai, vous ferez.'),
        },
      ),
      dict(
        'Cependant, si la facture reste incomplète, votre demande sera automatiquement rejetée.',
        {
          voice: 'f',
          hint: b('Watch future tense « sera » and feminine agreement « rejetée ».', 'Attention au futur « sera » et à l’accord féminin de « rejetée ».'),
        },
      ),
      dlg(
        b('Capstone TEF IRN B1 Section A Call: Housing Mediator Inquiry', 'Appel final TEF IRN B1 Section A : médiation locative'),
        b('Speak politely with Mme Garnier, a municipal housing mediator, to clarify how to recover an overdue security deposit.', 'Appelez Mme Garnier, médiatrice logement à la mairie, pour connaître les démarches de restitution d’un dépôt de garantie.'),
        [['Vous', 'm'], ['Mme Garnier', 'f']],
        [
          [0, { options: ['Bonjour Madame, je vous appelle au sujet d’un retard sur la restitution de mon dépôt de garantie. Pourriez-vous m’indiquer comment saisir votre service de médiation ?', 'Salut, mon proprio garde mon argent, fais quelque chose !', 'Envoyez l’huissier tout de suite chez mon agence.'], explain: b('Open politely using « vous », state the exact problem, and ask a structured B1 procedural question.', 'Ouverture polie au vouvoiement, exposition claire du litige et question précise sur la procédure.') }],
          [1, 'Bonjour Monsieur. Bien sûr : l’agence dispose d’un délai légal d’un mois si l’état des lieux est conforme, ou deux mois en cas de dégradations.', 'Hello Sir. Of course: the agency has one legal month if the exit inspection matches, or two months if damages exist.'],
          [0, { options: ['D’accord, merci pour cette précision. Dans mon cas, le logement était conforme et cela fait déjà neuf semaines. Dois-je d’abord envoyer une lettre recommandée avant de vous transmettre le dossier ?', 'C’est un mois ou deux mois ? Je n’ai pas compris.', 'Parfait, bonne journée alors !'], explain: b('Connect her rule to your own case (compliant + 9 weeks) and ask the exact next legal step!', 'Reliez la règle reçue à votre situation concrète et demandez l’étape suivante précise.') }],
          [1, 'Oui tout à fait : adressez d’abord une mise en demeure par lettre recommandée avec huit jours de délai, puis envoyez-nous les justificatifs si rien ne bouge.', 'Yes indeed: first send a formal notice by registered mail giving eight days, then forward us your documents if nothing changes.'],
          [0, { options: ['C’est très clair, je ferai cet envoi recommandé dès demain matin. Merci beaucoup pour vos conseils précieux, excellente journée Madame !', 'Ok salut !', 'Pourquoi faut-il envoyer une lettre ?'], explain: b('Summarize your immediate action using the future (« je ferai ») and thank her warmly.', 'Confirmez l’action future (« je ferai ») et concluez avec courtoisie.') }],
        ],
        true,
      ),
      say(
        'À mon avis, cette démarche est juste ; toutefois, il faudrait fixer un délai précis dès le début.',
        b('In my opinion, this approach is fair; however, a clear deadline ought to be set from the start.', 'À mon avis, cette démarche est juste ; toutefois, il faudrait fixer un délai précis dès le début.'),
        { tip: b('Deliver the stance and the conditional suggestion smoothly in one connected breath.', 'Liez l’avis et la recommandation au conditionnel sans coupure hésitante.') },
      ),
    ],
    [
      b('The 2026 B1 carte de résident rule demands balanced B1 scores across CE, CO, EE, and EO: never let one skill lag.', 'Le seuil B1 de 2026 pour la carte de résident exige un niveau équilibré dans les 4 compétences sans épreuve laissée en arrière.'),
      b('Listen past positive opening lines for pivot words like toutefois, cependant, and en revanche.', 'Restez vigilant après un début positif : toutefois, cependant et en revanche portent souvent la réponse testée.'),
      b('Use the future simple (je ferai) and conditional (il faudrait, pourriez-vous) to sound clear and autonomous at B1.', 'Alternez futur simple et conditionnel pour formuler démarches, hypothèses et recommandations B1.'),
      b('Support every opinion with a concrete example plus a concession and realistic fix.', 'Appuyez chaque opinion par un exemple concret suivi d’une concession et d’une solution pratique.'),
    ],
    [
      ['un état des lieux', b('property move-in/move-out condition report', 'document comparant l’état du logement à l’entrée et à la sortie')],
      ['une mise en demeure', b('formal legal demand letter', 'courrier officiel sommant quelqu’un de respecter ses obligations')],
      ['étaler', b('to spread out over time', 'répartir sur plusieurs mois au lieu de concentrer')],
      ['un arceau à vélo', b('a bike rack / U-shaped stand', 'support métallique fixe pour attacher un vélo')],
      ['déplorer', b('to deplore / regret publicly', 'constater avec regret un manque ou problème')],
    ],
  ),
];

export default lessons;

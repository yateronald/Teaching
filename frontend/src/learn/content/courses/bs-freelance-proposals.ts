import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Winning freelance work in French means scoping deliverables tightly before naming a price. Learn how to run a clean discovery call, structure a binding French quote (« devis ») with deposits and milestones, and handle extra client requests without absorbing unpaid scope creep.',
    'Réussir en tant qu’indépendant francophone exige de bien cadrer la mission avant de chiffrer. Apprenez à mener un échange de cadrage clair, rédiger un devis solide avec acompte et jalons, et gérer les demandes hors forfait avec tact sans travailler gratuitement.',
  ),
  outcomes: [
    b('Clarify goals, deliverables, and revision rounds during client scoping calls', 'Préciser objectifs, livrables et nombre d’allers-retours dès le cadrage'),
    b('Structure a clear French quote (« devis ») with deposit, balance, and validity', 'Rédiger un devis clair mentionnant acompte, solde, délais et validité'),
    b('Distinguish fixed-fee (« forfait ») from day-rate (« TJM ») engagements cleanly', 'Distinguer prestation au forfait et tarif journalier moyen (TJM)'),
    b('Handle scope creep gracefully using add-on quotes (« avenants »)', 'Recadrer les demandes hors forfait avec diplomatie grâce à un avenant chiffré'),
  ],
};

const C = 'bs-freelance-proposals';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['freelance-scoping-briefs', 'cadrage-du-besoin-et-livrables'],
    b('Scoping client needs & deliverables', 'Cadrer le besoin client et définir les livrables'),
    b('Ask the right scoping questions to lock down deliverables, validation, and deadlines.', 'Poser les bonnes questions de cadrage sur les livrables, les validations et le calendrier.'),
    [
      b('Pin down client goals and expected deliverables before pricing', 'Cerner l’objectif et les livrables exacts avant de chiffrer'),
      b('Define feedback owners and revision rounds up front', 'Fixer qui valide chaque étape et le nombre d’allers-retours'),
      b('Check what source materials the client provides', 'Vérifier les éléments fournis par le client dès le départ'),
    ],
    13,
    [
      card(
        b('Locking down the brief before quoting', 'Cadrer avant de chiffrer'),
        b(
          'Vague briefs lead to endless unpaid work. Before sending a price, clarify five anchors: **l’objectif prioritaire**, **les livrables précis** (format, volume), **le nombre d’allers-retours de correction** (often 2 rounds), **qui valide**, and **la date butoir**.',
          'Un brief flou mène vite aux malentendus. Avant de chiffrer, validez cinq points : **l’objectif prioritaire**, **les livrables précis** (format, volume), **le nombre d’allers-retours de correction** (souvent 2), **le décideur final** et **la date butoir**.',
        ),
        {
          table: {
            head: [b('Scoping focus', 'Point de cadrage'), b('French question', 'Question à poser'), b('Why it matters', 'Utilité')],
            rows: [
              [b('Deliverables', 'Livrables'), 'Quels formats attendez-vous en fin de mission ?', b('Exact output', 'Définir le rendu')],
              [b('Revisions', 'Retours'), 'Combien d’allers-retours prévoyons-nous ?', b('Cap changes', 'Limiter les retouches')],
              [b('Inputs', 'Contenus'), 'Fournissez-vous les textes et visuels ?', b('Avoid extra work', 'Éviter le hors-périmètre')],
              [b('Sign-off', 'Validation'), 'Qui validera chaque jalon ?', b('Prevent delays', 'Éviter les blocages')],
            ],
          },
          ex: [
            ['Pour établir un devis juste, j’aurais besoin de connaître le nombre exact de pages.', 'To prepare an accurate quote, I will need to know the exact number of pages.'],
            ['Nous pouvons inclure deux séries d’allers-retours sur chaque maquette.', 'We can include two rounds of revisions on each mockup.'],
          ],
        },
      ),
      tip(
        b('Know the core French scoping vocabulary', 'Les mots clés du cadrage freelance'),
        b(
          'Clients and agencies regularly use **le cahier des charges** (project brief / specification), **un jalon** (project milestone), and **la réunion de lancement** (kick-off meeting). Using them shows instant professionalism.',
          'Clients et agences parlent couramment de **cahier des charges** (document décrivant le besoin), de **jalon** (étape clé du planning) et de **réunion de lancement**. Maîtriser ces termes rassure immédiatement.',
        ),
      ),
      flash(
        b('Client scoping terms', 'Mots du cadrage'),
        [
          ['cadrer le besoin', b('to scope the client need', 'préciser la demande')],
          ['un cahier des charges', b('project specifications / brief', 'document de référence du projet')],
          ['un livrable', b('a deliverable', 'élément concret remis au client')],
          ['un aller-retour', b('a revision round', 'cycle de correction')],
          ['un jalon', b('a milestone', 'étape datée du projet')],
        ],
      ),
      mc(
        P.best,
        [
          'Pour établir un chiffrage juste, pourriez-vous me préciser les livrables attendus et le délai souhaité ?',
          'Dites un prix au hasard et on verra plus tard.',
          'Je fais tout gratuitement pendant un mois.',
          'Vous devez écrire mon contrat vous-même.',
        ],
        {
          fr: 'Un prospect demande un prix pour « refaire notre communication » sans détails :',
          explain: b('Always ask for deliverables and timeline before quoting.', 'Demandez toujours livrables et échéance avant de chiffrer.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Demande de devis — Nouveau site vitrine', 'Demande de devis — Nouveau site vitrine'),
          text: 'Bonjour,\n\nNous souhaitons refondre notre site internet pour la rentrée. Il faudra revoir le design et quelques textes. Pouvez-vous nous envoyer votre tarif d’ici demain ?\n\nMerci, Thomas',
        },
        b('What crucial detail is missing before you can quote accurately?', 'Quel élément essentiel manque avant de chiffrer avec précision ?'),
        [
          b('The number of pages and whether texts are provided', 'Le nombre de pages et si les textes sont fournis'),
          b('Thomas’s favorite color for his office', 'La couleur préférée du bureau de Thomas'),
          b('The train timetable to Lyon', 'Les horaires de train vers Lyon'),
          b('Thomas’s shoe size', 'La pointure de Thomas'),
        ],
        {
          explain: b('Page count and copywriting scope heavily affect time and price.', 'Le volume de pages et la rédaction des textes changent fortement le chiffrage.'),
        },
      ),
      gap(
        P.complete,
        'Avant de chiffrer le projet, nous devons ___ les livrables et limiter à deux ___ de retours.',
        [['préciser'], ['allers-retours']],
        {
          choices: [
            ['préciser', 'oublier', 'vendre'],
            ['allers-retours', 'factures', 'retards'],
          ],
          explain: b('préciser les livrables = specify deliverables; allers-retours = revision rounds.', 'On précise les livrables et on limite le nombre d’allers-retours.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le cadrage', b('project scoping', 'définition précise du besoin')],
          ['le cahier des charges', b('project brief / specs', 'document de référence')],
          ['un livrable', b('a deliverable', 'élément fini livré')],
          ['un aller-retour', b('a revision cycle', 'retour et correction')],
          ['une date butoir', b('a hard deadline', 'échéance finale')],
        ],
      ),
      ord(
        P.order,
        'Qui sera chargé de valider les maquettes à chaque étape ?',
        {
          tr: 'Who will be in charge of approving the mockups at each stage?',
          extra: ['jamais', 'sans'],
          explain: b('Confirming the decision-maker early prevents bottlenecks later.', 'Identifier le valideur dès le cadrage évite tout retard ensuite.'),
        },
      ),
      dlg(
        b('Scoping a branding project', 'Réunion de cadrage avec un client'),
        b('Freelance designer Claire scopes a logo and brochure mission with Marc.', 'La graphiste freelance Claire cadre une mission logo et plaquette avec Marc.'),
        [['Claire', 'f'], ['Marc', 'm']],
        [
          [0, 'Merci pour votre message, Marc. Pour bien cadrer le devis, les textes de la plaquette seront-ils prêts avant le lancement ?', 'Thanks for your message, Marc. To scope the quote cleanly, will the brochure texts be ready before kick-off?'],
          [1, 'Oui, notre équipe vous fournira les textes définitifs lundi prochain.', 'Yes, our team will provide final copy next Monday.'],
          [0, {
            options: [
              'Parfait ! Je prévois donc deux jalons et jusqu’à deux allers-retours de correction inclus.',
              'D’accord, vous pouvez changer d’avis cent fois gratuitement.',
              'Non, je vais inventer votre entreprise moi-même.',
            ],
            explain: b('State milestones and included revision rounds clearly.', 'Précisez les jalons et le nombre d’allers-retours inclus dans le devis.'),
          }],
        ],
      ),
    ],
    [
      b('Always pin down 5 items before quoting: goal, deliverables, inputs, approver, deadline.', 'Validez 5 points avant de chiffrer : objectif, livrables, contenus fournis, valideur, délai.'),
      b('Cap corrections explicitly with « deux allers-retours de correction inclus ».', 'Limitez les retouches dès le départ avec « deux allers-retours inclus ».'),
      b('Use « cahier des charges », « jalon », and « date butoir » naturally.', 'Employez « cahier des charges », « jalon » et « date butoir ».'),
    ],
    [
      ['le cadrage', b('project scoping', 'définition du périmètre')],
      ['un livrable', b('a deliverable', 'résultat concret remis')],
      ['un aller-retour', b('a revision round', 'cycle de correction')],
      ['un jalon', b('a milestone', 'étape clé')],
      ['une date butoir', b('a hard deadline', 'date limite impérative')],
    ],
  ),

  lesson(
    C,
    2,
    ['freelance-quotes-timelines', 'rediger-un-devis-et-les-echeances'],
    b('Writing a clear quote & payment schedule', 'Rédiger un devis clair et poser les conditions'),
    b('Present fixed prices or day rates, deposits, payment schedules, and sign-off clauses cleanly.', 'Présenter forfait ou TJM, acompte, échéancier et validation de devis avec netteté.'),
    [
      b('Contrast fixed-fee quotes (« au forfait ») with day-rate billing (« TJM »)', 'Distinguer facturation au forfait et tarif journalier moyen (TJM)'),
      b('Set deposit, balance, and validity periods professionally', 'Indiquer acompte, solde et durée de validité du devis'),
      b('Explain the French « Bon pour accord » sign-off convention', 'Connaître la mention « Bon pour accord » sur un devis'),
    ],
    13,
    [
      card(
        b('Inside a solid French quote', 'Les mentions clés d’un devis'),
        b(
          'A clear **devis** protects both freelancer and client. State whether pricing is **au forfait** (fixed project fee) or based on your **TJM** (*tarif journalier moyen*, day rate), specify **HT / TTC** (excl./incl. VAT), set **un acompte de 30 % à la signature** (deposit), **le solde à la livraison**, and **validité : 30 jours**.',
          'Un **devis** précis protège les deux parties. Indiquez un **forfait global** ou votre **TJM** (*tarif journalier moyen*), précisez **HT / TTC**, demandez **un acompte de 30 % à la signature**, puis **le solde à la livraison**, avec une **validité de 30 jours**.',
        ),
        {
          ex: [
            ['La mission démarre dès réception du devis signé et du versement de l’acompte.', 'Work begins upon receipt of the signed quote and deposit payment.'],
            ['Ce devis est valable trente jours à compter de sa date d’émission.', 'This quote is valid for thirty days from its date of issue.'],
          ],
        },
      ),
      culture(
        b('Why « Bon pour accord » matters in France', 'La valeur juridique du « Bon pour accord »'),
        b(
          'In France, once a client signs a **devis** with the mention **« Bon pour accord »**, date, and signature (electronic or handwritten), it carries the weight of a binding contract! Requesting **30 % d’acompte** up front is standard practice—not a sign of distrust.',
          'En France, un **devis** retourné daté et signé avec la mention **« Bon pour accord »** engage juridiquement les deux parties. Demander **30 % d’acompte** avant de démarrer est tout à fait courant et rassure les clients sérieux.',
        ),
      ),
      flash(
        b('Quoting & payment', 'Devis et paiement'),
        [
          ['un devis', b('a quote / estimate', 'proposition chiffrée détaillée')],
          ['un acompte', b('a deposit / down payment', 'somme versée au démarrage')],
          ['le solde', b('the remaining balance', 'reste dû à la livraison')],
          ['le TJM', b('average day rate', 'tarif journalier moyen')],
          ['Bon pour accord', b('Approved and agreed (sign-off)', 'mention d’acceptation du devis')],
        ],
      ),
      doc(
        {
          look: 'receipt',
          title: b('Devis n° D-2026-08 — Rédaction & Conseil UX', 'Devis n° D-2026-08 — Rédaction & Conseil UX'),
          text: 'Prestation au forfait : Audit + réécriture de 6 pages web\nDélai estimé : 10 jours ouvrés à compter du lancement\nTotal HT : 2 400 € (TVA 20 % : 480 € — Total TTC : 2 880 €)\nConditions : Acompte de 30 % à la signature (« Bon pour accord ») ; solde de 70 % à la livraison.\nValidité du devis : 30 jours.',
        },
        b('How much must the client pay to kick off the project?', 'Quelle somme le client doit-il verser au démarrage du projet ?'),
        [
          b('30% of the total upon signing the quote', 'Un acompte de 30 % à la signature du devis'),
          b('100% thirty days after delivery', 'La totalité 30 jours après la livraison'),
          b('Only the VAT amount upfront', 'Uniquement le montant de la TVA'),
          b('No deposit at all', 'Aucun acompte avant la fin'),
        ],
        {
          explain: b('The payment terms specify « Acompte de 30 % à la signature ».', 'Les conditions indiquent un acompte de 30 % à la signature.'),
        },
      ),
      mc(
        P.best,
        [
          'La prestation démarre dès réception du devis signé et d’un acompte de 30 %, le solde étant réglé à la livraison.',
          'Payez quand vous voulez l’année prochaine.',
          'Je n’ai pas de devis mais envoyez des espèces.',
          'Le tarif change chaque matin selon mon humeur.',
        ],
        {
          fr: 'Vous présentez vos conditions de règlement dans un courriel d’accompagnement :',
          explain: b('Clear deposit + balance terms protect cash flow and sound totally standard.', 'Acompte à la commande et solde à la livraison constituent la règle habituelle.'),
        },
      ),
      sort(
        b('Sort into Scope & deliverables or Pricing & payment.', 'Classez : périmètre et livrables ou tarif et paiement.'),
        [b('Scope & deliverables', 'Périmètre et livrables'), b('Pricing & payment', 'Tarif et paiement')],
        [
          ['deux allers-retours inclus', 0],
          ['acompte de 30 %', 1],
          ['remise des maquettes finales', 0],
          ['solde à la livraison', 1],
          ['audit de six pages', 0],
          ['tarif journalier moyen', 1],
        ],
      ),
      gap(
        P.complete,
        'Le démarrage aura lieu dès réception du devis ___ et du versement de l’___ de 30 %.',
        [['signé'], ['acompte']],
        {
          choices: [
            ['signé', 'perdu', 'annulé'],
            ['acompte', 'retard', 'aller'],
          ],
          explain: b('devis signé = signed quote; acompte = deposit.', 'Il faut le devis signé et le versement de l’acompte.'),
        },
      ),
      conj(
        'prévoir',
        b('present tense', 'présent'),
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
          explain: b('Note -y- before -ons/-ez (prévoyons, prévoyez) and -i- before silent -ent (prévoient).', 'Attention à l’alternance y / i : nous prévoyons, ils prévoient.'),
        },
      ),
    ],
    [
      b('Choose « au forfait » (fixed project price) or « au TJM » (day rate) and always state HT/TTC.', 'Précisez « au forfait » ou « au TJM » ainsi que les montants HT et TTC.'),
      b('A signed quote carrying « Bon pour accord » acts as a binding agreement in France.', 'Un devis signé avec « Bon pour accord » engage juridiquement le client.'),
      b('Request « un acompte de 30 % à la signature » and « le solde à la livraison ».', 'Demandez 30 % d’acompte à la signature puis le solde à la livraison.'),
    ],
    [
      ['un devis', b('a formal quote', 'proposition tarifaire')],
      ['un acompte', b('a deposit', 'premier versement')],
      ['le solde', b('the final balance', 'paiement final')],
      ['au forfait', b('fixed-price package', 'prix global convenu')],
      ['HT / TTC', b('excl. VAT / incl. VAT', 'hors taxes / toutes taxes comprises')],
    ],
  ),

  lesson(
    C,
    3,
    ['freelance-scope-creep', 'gerer-les-demandes-hors-forfait'],
    b('Handling scope creep gracefully', 'Gérer les demandes hors forfait avec tact'),
    b('Say yes constructively to extra client requests by issuing an add-on quote and adjusting dates.', 'Accueillir les demandes supplémentaires avec tact tout en proposant un avenant chiffré.'),
    [
      b('Acknowledge extra client ideas warmly without absorbing unpaid work', 'Accueillir une nouvelle idée client sans travailler gratuitement'),
      b('Refer neutrally back to the agreed initial scope (« le périmètre initial »)', 'Rappeler objectivement le périmètre initial sans ton sec'),
      b('Propose a clear add-on quote (« un avenant ») and revised delivery date', 'Proposer un avenant chiffré et ajuster le calendrier'),
    ],
    13,
    [
      card(
        b('Welcoming extras without working for free', 'Dire oui… avec un avenant'),
        b(
          'Clients often ask for « just one small extra » mid-project. Never snap *« Non, ce n’est pas prévu »*, and never swallow days of free work! Use a three-step pivot: **1. Enthusiasm** (*C’est une très bonne idée*), **2. Boundary** (*Toutefois, cet ajout sort du périmètre initial*), **3. Solution** (*Je vous prépare un avenant chiffré à X €*).',
          'En cours de mission, un client demande souvent « un petit ajout ». Évitez le refus sec et ne travaillez pas gratuitement ! Enchaînez trois temps : **1. Ouverture** (*Très bonne idée*), **2. Cadre** (*Toutefois, cet ajout sort du périmètre initial*), **3. Solution** (*Je vous adresse un devis complémentaire / un avenant*).',
        ),
        {
          ex: [
            ['Avec plaisir pour ajouter quatre bannières ! Comme cela sort du forfait initial, je vous envoie un avenant.', 'Happy to add four banners! Since that sits outside the initial package, I am sending an addendum quote.'],
            ['Cette option supplémentaire décalera la livraison finale de trois jours ouvrés.', 'This extra option will shift final delivery by three working days.'],
          ],
        },
      ),
      trap(
        b('Don’t confuse kindness with free overtime', 'Gentillesse ne veut pas dire gratuité'),
        b(
          'Many freelancers fear losing a client if they mention money mid-project. In reality, clear boundaries build respect: **« Hors forfait »** simply means **outside the agreed quote**—not a refusal to help.',
          'Beaucoup d’indépendants hésitent à facturer un surplus de peur de déplaire. En réalité, poser un cadre clair inspire le respect : dire qu’une tâche est **hors forfait** signifie qu’elle s’ajoute au devis initial, jamais que vous refusez d’aider.',
        ),
      ),
      flash(
        b('Scope creep phrases', 'Gérer le hors forfait'),
        [
          ['hors forfait', b('out of scope / outside the package', 'non compris dans le devis')],
          ['le périmètre initial', b('the initial scope', 'ce qui était convenu au départ')],
          ['un avenant', b('an addendum / add-on quote', 'complément officiel au devis')],
          ['un chiffrage complémentaire', b('an additional cost estimate', 'nouveau tarif pour l’ajout')],
          ['décaler la livraison', b('to push back delivery', 'reporter la date de remise')],
        ],
      ),
      mc(
        P.best,
        [
          'C’est tout à fait réalisable ; comme cet ajout sort du périmètre initial, je vous envoie un avenant chiffré ainsi que le nouveau délai.',
          'Non, c’est interdit de changer quoi que ce soit.',
          'D’accord, je le fais gratuitement ce week-end.',
          'Vous auriez dû lire le contrat avant d’écrire.',
        ],
        {
          fr: 'Un client demande d’ajouter une page non prévue au devis signé :',
          explain: b('Stay positive (réalisable), reference the initial scope, and send an add-on quote + revised date.', 'Restez constructif tout en rappelant le périmètre et en proposant un avenant.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le périmètre du projet', b('project scope', 'ensemble des tâches prévues')],
          ['hors forfait', b('out of scope', 'en dehors du prix convenu')],
          ['un avenant', b('a contract addendum / extra quote', 'ajout officiel au contrat')],
          ['chiffrer un ajout', b('to price an add-on', 'calculer le coût d’un surplus')],
          ['impacter le calendrier', b('to affect the schedule', 'modifier les dates')],
        ],
      ),
      gap(
        P.complete,
        'Cet ajout sort du ___ initial ; je vous propose donc un ___ chiffré à deux jours.',
        [['périmètre'], ['avenant']],
        {
          choices: [
            ['périmètre', 'bureau', 'solde'],
            ['avenant', 'acompte', 'aller'],
          ],
          explain: b('sortir du périmètre initial = sit outside initial scope; proposer un avenant = propose an addendum.', 'Quand une demande sort du périmètre initial, on propose un avenant.'),
        },
      ),
      ord(
        P.order,
        'Cette modification entraîne un décalage de quatre jours sur la livraison.',
        {
          tr: 'This change causes a four-day shift in the delivery date.',
          extra: ['jamais', 'gratuit'],
          explain: b('entraîner un décalage de… calmly explains schedule impact.', 'Entraîner un décalage de… explique factuellement l’impact sur les délais.'),
        },
      ),
      dlg(
        b('Negotiating a mid-project add-on', 'Négocier un ajout en cours de mission'),
        b('Client Marc asks freelance designer Claire for four extra social banners midway through the week.', 'Le client Marc demande en cours de semaine quatre bannières supplémentaires à Claire.'),
        [['Marc', 'm2'], ['Claire', 'f']],
        [
          [0, 'Bonjour Claire ! Les maquettes sont super. Est-ce qu’on pourrait ajouter quatre bannières pour nos réseaux sociaux ?', 'Hi Claire! The mockups look great. Could we add four banners for our social media?'],
          [1, {
            options: [
              'Avec plaisir ! Comme ces quatre bannières sortent du devis initial, je vous prépare un avenant chiffré pour demain.',
              'Jamais de la vie, ce n’est pas sur mon papier !',
              'Bon, d’accord, je vous les offre sans rien facturer.',
            ],
            explain: b('Welcome the request while framing it clearly as an addendum.', 'Accueillez la demande avec enthousiasme tout en annonçant un avenant chiffré.'),
          }],
          [0, 'Très bien, envoyez-moi l’avenant. Est-ce que cela change la date de livraison ?', 'Very well, send me the addendum. Does that change the delivery date?'],
          [1, {
            options: [
              'Oui, cela décalera la livraison des bannières de deux jours ouvrés, mais le site reste prévu pour vendredi.',
              'Oui, je livre tout avec deux mois de retard.',
              'Non, je vais travailler toute la nuit gratuitement.',
            ],
            explain: b('Separate the core deadline from the add-on timeline clearly.', 'Distinguez la date du forfait initial et le délai propre à l’avenant.'),
          }],
        ],
      ),
      write(
        b('Respond to an out-of-scope client request', 'Répondez à une demande hors forfait'),
        b('Write a polite email (50–90 words) replying to a client who asked for two extra pages mid-project: welcome the idea, note clearly it sits outside the initial quote, offer an add-on quote, and state the impact on delivery timing.', 'Écrivez un courriel courtois (50–90 mots) à un client qui demande deux pages supplémentaires en cours de mission : accueillez l’idée, précisez qu’elle sort du devis initial, proposez un avenant et indiquez l’effet sur les délais.'),
        50,
        90,
        [
          b('Welcome the client’s idea warmly', 'Accueillir positivement la demande du client'),
          b('Clarify politely that it lies outside the initial scope', 'Préciser avec tact que cela sort du périmètre initial'),
          b('Offer an add-on quote (« avenant ») and give the new timeline', 'Proposer un avenant chiffré et préciser l’impact sur le planning'),
        ],
        'Bonjour Marc,\n\nMerci pour votre retour ! Ajouter deux pages d’études de cas est une excellente idée pour renforcer le site. Comme cet ajout sort du périmètre convenu dans notre devis initial, je vous prépare dès aujourd’hui un avenant chiffré à 600 € HT. Si vous validez cette option, la livraison globale sera simplement décalée de trois jours ouvrés. Bien cordialement, Claire',
        { phrases: ['est une excellente idée', 'sort du périmètre…', 'un avenant chiffré', 'décalée de… jours ouvrés'] },
      ),
    ],
    [
      b('Use the three-step pivot for scope creep: enthusiasm → initial scope reminder → add-on quote.', 'Réagissez au hors forfait en 3 temps : ouverture → rappel du périmètre → avenant chiffré.'),
      b('Never feel guilty calling extra work « hors forfait »—clarity keeps client trust intact.', 'Dire qu’une tâche est « hors forfait » protège la relation sur la durée.'),
      b('Separate core delivery dates from the extra days needed for any add-on.', 'Distinguez toujours le délai initial et le décalage lié à l’ajout.'),
    ],
    [
      ['hors forfait', b('out of scope', 'hors du forfait convenu')],
      ['le périmètre initial', b('initial scope', 'cadre de départ')],
      ['un avenant', b('an addendum quote', 'complément de devis')],
      ['un chiffrage', b('a cost estimate', 'évaluation financière')],
      ['décaler la livraison', b('to shift delivery', 'reporter la remise')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French tech and startup teams walk a fine line between crisp product thinking and confusing Franglais buzzwords. Learn how to turn user research into sharp UX insights, negotiate roadmap trade-offs transparently, and align product, design, and engineering without empty jargon.',
    'Les équipes produit et start-up francophones oscillent souvent entre efficacité et jargon franglais confus. Apprenez à transformer les retours utilisateurs en constats UX exploitables, arbitrer la feuille de route avec transparence et aligner produit, design et technique en français clair.',
  ),
  outcomes: [
    b('Synthesise user testing and pain points into crisp French UX reports', 'Synthétiser tests utilisateurs et points de friction en français précis'),
    b('Prioritise a product roadmap and defend trade-offs diplomatically', 'Prioriser la feuille de route et justifier les arbitrages avec nuance'),
    b('Align designers and engineers on edge cases, scope, and lean releases', 'Aligner design et développement sur les cas limites et une version épurée'),
    b('Replace murky Franglais buzzwords with natural, credible tech French', 'Remplacer le jargon franglais creux par un français technique naturel'),
  ],
};

const C = 'bs-product-ux-startup';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['product-ux-user-feedback', 'retours-utilisateurs-et-parcours-ux'],
    b('Framing user feedback & UX friction', 'Synthétiser les retours utilisateurs'),
    b('Translate user interviews and funnel drop-offs into clear UX diagnoses.', 'Transformer entretiens utilisateurs et abandons en constats UX exploitables.'),
    [
      b('Describe friction points and user journeys without buzzwords', 'Décrire points de friction et parcours utilisateurs sans jargon creux'),
      b('Distinguish raw anecdotes from validated patterns', 'Distinguer une remarque isolée d’une tendance mesurée'),
      b('Propose focused interface fixes tied to user evidence', 'Formuler des pistes d’amélioration appuyées sur des tests réels'),
    ],
    13,
    [
      card(
        b('From raw feedback to UX insight', 'Passer du ressenti utilisateur au constat UX'),
        b(
          'Product teams gain clarity when observations stay specific: name **le parcours utilisateur** (user flow), locate **un point de friction** (friction point), quantify **le taux d’abandon** (drop-off rate), and connect back to **des retours terrain** or **tests d’utilisabilité**.',
          'Pour être écouté en comité produit, appuyez chaque constat sur des faits : situez **le parcours utilisateur**, identifiez **un point de friction**, chiffrez **le taux d’abandon** et reliez l’ensemble à **des retours terrain** ou à **des tests d’utilisabilité**.',
        ),
        {
          ex: [
            ['Les entretiens montrent que les nouveaux inscrits bloquent à la troisième étape du parcours.', 'Interviews show that new sign-ups get stuck at step three of the flow.'],
            ['Ce manque de lisibilité explique une baisse de conversion de douze points sur mobile.', 'This lack of clarity accounts for a twelve-point drop in conversion on mobile.'],
          ],
        },
      ),
      tip(
        b('Skip heavy Franglais in written product notes', 'Allégez le franglais dans vos comptes rendus'),
        b(
          'Orally, French startups often sprinkle words like *« pain point »*, *« flow »*, or *« user journey »*. Yet in written memos or leadership decks, natural French equivalents—**point de friction**, **parcours utilisateur**, **taux de rétention**, **ergonomie**—carry far stronger authority.',
          'À l’oral en start-up, on entend souvent *« pain point »*, *« flow »* ou *« user journey »*. À l’écrit et en présentation, les équivalents français — **point de friction**, **parcours utilisateur**, **taux de rétention**, **ergonomie** — gagnent aussitôt en clarté et en crédibilité.',
        ),
      ),
      flash(
        b('UX & discovery terms', 'Vocabulaire UX et produit'),
        [
          ['un point de friction', b('a friction / pain point', 'blocage dans l’interface')],
          ['le parcours utilisateur', b('the user journey / flow', 'enchaînement des écrans')],
          ['un taux d’abandon', b('a drop-off rate', 'part des utilisateurs qui quittent')],
          ['valider une hypothèse', b('to validate an assumption', 'vérifier une piste par les faits')],
          ['un retour terrain', b('field / customer feedback', 'observation venue des utilisateurs')],
        ],
      ),
      mc(
        P.best,
        [
          'Les tests montrent que 40 % des nouveaux inscrits abandonnent à l’étape de vérification, faute d’indications claires.',
          'Les utilisateurs trouvent notre application un peu nulle et triste.',
          'On a plein de pain points partout dans le flow du truc.',
          'Personne ne comprend rien, il faut tout jeter ce soir.',
        ],
        {
          fr: 'Vous présentez une synthèse de recherche UX à l’équipe produit :',
          explain: b('Specific stage + percentage + concrete cause gives teams an actionable diagnosis.', 'Étape précise, pourcentage et cause identifiée permettent d’agir efficacement.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Synthèse tests utilisateurs — Tunnel d’inscription', 'Synthèse tests utilisateurs — Tunnel d’inscription'),
          text: 'Échantillon : 18 utilisateurs interrogés sur mobile.\nConstat n° 1 : 7 personnes sur 18 n’ont pas vu le bouton « Passer cette étape » en bas d’écran.\nConstat n° 2 : le libellé « Identifiant fiscal » crée une confusion immédiate chez les indépendants.\nRecommandation : reformuler l’intitulé et remonter l’action secondaire au-dessus de la ligne de flottaison.',
        },
        b('What caused immediate confusion among freelance testers?', 'Qu’est-ce qui a provoqué une confusion immédiate chez les testeurs indépendants ?'),
        [
          b('The label « Identifiant fiscal »', 'Le libellé « Identifiant fiscal »'),
          b('The loading speed of images', 'La vitesse de chargement des images'),
          b('The colour of the company logo', 'La couleur du logo de l’entreprise'),
          b('Missing French translations on the footer', 'L’absence de traduction en pied de page'),
        ],
        {
          explain: b('Finding #2 states that the label « Identifiant fiscal » caused immediate confusion.', 'Le constat n° 2 indique que le libellé « Identifiant fiscal » crée une confusion immédiate.'),
        },
      ),
      gap(
        P.complete,
        'Les tests révèlent un ___ de friction majeur sur mobile, ce qui explique le fort ___ d’abandon.',
        [['point'], ['taux']],
        {
          choices: [
            ['point', 'billet', 'sens'],
            ['taux', 'prix', 'gain'],
          ],
          explain: b('un point de friction + un taux d’abandon are the standard UX collocations.', 'On associe point de friction et taux d’abandon.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un point de friction', b('a friction point', 'obstacle d’usage')],
          ['le parcours utilisateur', b('the user flow', 'cheminement sur le produit')],
          ['un test d’utilisabilité', b('a usability test', 'observation d’usage réel')],
          ['le taux d’abandon', b('the drop-off rate', 'proportion de départs')],
          ['itérer rapidement', b('to iterate fast', 'améliorer par cycles courts')],
        ],
      ),
      ord(
        P.order,
        'Il convient de simplifier cette étape avant de déployer la fonctionnalité.',
        {
          tr: 'We ought to simplify this step before rolling out the feature.',
          extra: ['pourtant', 'jamais'],
          explain: b('Il convient de + infinitive makes a polished B2 product recommendation.', 'Il convient de formule une recommandation claire et nuancée.'),
        },
      ),
      sort(
        b('Sort into Clear French UX prose or Heavy Franglais jargon.', 'Classez : français UX clair ou jargon franglais lourd.'),
        [b('Clear French UX prose', 'Français UX clair'), b('Heavy Franglais jargon', 'Jargon franglais lourd')],
        [
          ['un point de friction sur mobile', 0],
          ['un pain point critique à fixer ASAP', 1],
          ['le parcours d’accueil utilisateur', 0],
          ['le flow d’onboarding à checker', 1],
          ['valider une hypothèse par des tests', 0],
          ['challenger le backlog en mode agile', 1],
        ],
      ),
    ],
    [
      b('Anchor UX feedback in facts: user segment, exact step, drop-off rate, and root cause.', 'Appuyez vos retours UX sur le segment, l’étape précise, le taux d’abandon et la cause.'),
      b('Prefer crisp French equivalents (« point de friction », « parcours », « ergonomie ») in writing.', 'Privilégiez à l’écrit « point de friction », « parcours » et « ergonomie ».'),
      b('Recommend next steps gracefully with « Il convient de… » or « Nous recommandons de… ».', 'Formulez vos recommandations avec « Il convient de… ».'),
    ],
    [
      ['un point de friction', b('a friction point', 'obstacle dans l’expérience')],
      ['le parcours utilisateur', b('user flow / journey', 'enchaînement des étapes')],
      ['un taux d’abandon', b('drop-off rate', 'taux de sortie avant la fin')],
      ['un libellé', b('a UI label / wording', 'texte affiché sur un bouton ou champ')],
      ['la lisibilité', b('clarity / readability', 'clarté de lecture')],
    ],
  ),

  lesson(
    C,
    2,
    ['product-prioritising-roadmap', 'prioriser-la-feuille-de-route'],
    b('Prioritising the roadmap & saying no', 'Prioriser la feuille de route et arbitrer'),
    b('Weigh impact against effort, negotiate trade-offs, and decline low-value requests smoothly.', 'Comparer impact et effort, arbitrer et reporter certaines demandes avec diplomatie.'),
    [
      b('Frame product trade-offs calmly using « arbitrer » and « privilégier »', 'Expliquer les arbitrages avec « arbitrer » et « privilégier »'),
      b('Make balanced concessions with « bien que » + subjunctive', 'Nuancer un refus grâce à « bien que » suivi du subjonctif'),
      b('Defend technical debt work alongside customer-facing features', 'Défendre le traitement de la dette technique face aux nouvelles fonctions'),
    ],
    13,
    [
      card(
        b('Arbitrating the roadmap without friction', 'Arbitrer la feuille de route avec méthode'),
        b(
          'Every team wants its feature first. Defend priorities using **impact**, **effort**, and clear concessions: **Bien que cette demande soit pertinente, nous privilégions ce trimestre la refonte de la recherche, à plus forte valeur ajoutée.** Use **arbitrer entre**, **reporter au cycle suivant**, and **la dette technique**.',
          'Chaque équipe pousse ses priorités. Justifiez les choix par **l’impact**, **l’effort** et la concession : **Bien que cette demande soit pertinente, nous privilégions ce trimestre la refonte de la recherche, à plus forte valeur ajoutée.** Employez **arbitrer entre**, **reporter au trimestre suivant** et **la dette technique**.',
        ),
        {
          ex: [
            ['Nous devons arbitrer entre deux chantiers majeurs compte tenu de nos effectifs.', 'We must make a trade-off between two major initiatives given our headcount.'],
            ['Ignorer la dette technique maintenant ralentirait toutes nos livraisons cet automne.', 'Ignoring technical debt now would slow down all our deliveries this autumn.'],
          ],
        },
      ),
      culture(
        b('Why « arbitrer » sounds strong in French teams', 'Le poids du mot « arbitrer »'),
        b(
          'In French organisations, **arbitrer** signals thoughtful decision-making based on trade-offs—not stubborn refusal. Pairing an empathetic concession (**Je comprends l’urgence pour l’équipe ventes, néanmoins…**) with a clear fallback window keeps stakeholders on board.',
          'En entreprise francophone, **arbitrer** évoque une décision réfléchie fondée sur des faits plutôt qu’un refus arbitraire. Associez toujours reconnaissance du besoin (**Je comprends l’attente du pôle commercial, toutefois…**) et horizon clair de reprise.',
        ),
      ),
      flash(
        b('Roadmap & trade-offs', 'Feuille de route et arbitrages'),
        [
          ['la feuille de route', b('the product roadmap', 'plan d’évolution du produit')],
          ['arbitrer entre', b('to decide / weigh trade-offs between', 'trancher entre deux options')],
          ['la dette technique', b('technical debt', 'retards accumulés dans le code')],
          ['à forte valeur ajoutée', b('high value-added', 'très utile au client ou au métier')],
          ['reporter au trimestre suivant', b('to defer to next quarter', 'déplacer au cycle suivant')],
        ],
      ),
      mc(
        P.best,
        [
          'Bien que cette amélioration soit utile, nous privilégions d’abord la refonte du paiement afin de réduire les abandons.',
          'Votre idée est mauvaise, nous ne la ferons jamais.',
          'On verra bien sans planifier de feuille de route.',
          'Nous faisons tout en même temps même sans développeurs.',
        ],
        {
          fr: 'Vous refusez temporairement une demande commerciale lors d’un comité produit :',
          explain: b('Bien que + subjunctive (soit) acknowledges value before explaining the higher-impact priority.', 'Bien que + subjonctif reconnaît la pertinence avant de justifier la priorité retenue.'),
        },
      ),
      gap(
        P.complete,
        '___ que cette idée soit prometteuse, nous devons ___ en faveur des correctifs critiques.',
        [['Bien'], ['arbitrer']],
        {
          choices: [
            ['Bien', 'Puis', 'Sauf'],
            ['arbitrer', 'abandonner', 'ignorer'],
          ],
          explain: b('Bien que + subjunctive (soit) expresses concession; arbitrer en faveur de = decide in favor of.', 'Bien que (concession) et arbitrer en faveur de structurent l’argumentation.'),
        },
      ),
      ord(
        P.order,
        'Nous préférons reporter cette option au prochain trimestre pour garder un périmètre réaliste.',
        {
          tr: 'We prefer to defer this option to next quarter to keep a realistic scope.',
          extra: ['sans', 'jamais'],
          explain: b('reporter + au prochain trimestre softens deferral while protecting scope.', 'Reporter… pour garder un périmètre réaliste évite la surcharge d’équipe.'),
        },
      ),
      conj(
        'privilégier',
        b('present tense', 'présent'),
        [
          ['je', 'privilégie'],
          ['tu', 'privilégies'],
          ['il / elle', 'privilégie'],
          ['nous', 'privilégions'],
          ['vous', 'privilégiez'],
          ['ils / elles', 'privilégient'],
        ],
        {
          given: [0, 3],
          explain: b('Keep the -i- stem before -ons/-ez: nous privilégions, vous privilégiez.', 'Gardez le -i- du radical avant -ons/-ez : nous privilégions.'),
        },
      ),
      dlg(
        b('Q3 roadmap alignment', 'Arbitrage de la feuille de route T3'),
        b('Product Manager Camille and Tech Lead Julien decide between two competing priorities for Q3.', 'La cheffe de produit Camille et le responsable technique Julien arbitrent deux chantiers pour le T3.'),
        [['Camille', 'f'], ['Julien', 'm']],
        [
          [0, 'Les ventes insistent pour sortir les rapports personnalisés dès juillet. Qu’en penses-tu côté technique ?', 'Sales is pushing to ship custom reports in July. What do you think from the engineering side?'],
          [1, {
            options: [
              'Bien que la demande soit légitime, notre dette technique sur les exports nous obligerait à bricoler. Je préfère stabiliser le socle avant.',
              'C’est impossible, les ventes ne comprennent rien à l’informatique.',
              'Pas de souci, on va coder dix fois plus vite sans dormir.',
            ],
            explain: b('Acknowledge legitimacy, highlight technical risk calmly, and propose sequencing.', 'Reconnaissez la légitimité du besoin puis expliquez le risque technique sans conflit.'),
          }],
          [0, 'Compris. On stabilise donc les exports en juillet, et on planifie les rapports pour septembre ?', 'Got it. So we stabilise exports in July and schedule custom reports for September?'],
          [1, {
            options: [
              'Exactement. Cela nous évitera des pannes à répétition et livrera un module fiable.',
              'Non, oublions complètement ce que veulent les clients.',
              'Oui, sans jamais prévenir personne.',
            ],
            explain: b('Connect the technical investment straight to reliability for users.', 'Reliez l’arbitrage technique à la fiabilité offerte ensuite aux clients.'),
          }],
        ],
      ),
    ],
    [
      b('Pair concession (« Bien que… soit… ») with clear reasoning to decline priorities tactfully.', 'Utilisez « Bien que + subjonctif » pour nuancer un refus ou un report.'),
      b('Compare options openly on « valeur ajoutée » vs « effort technique ».', 'Appuyez chaque arbitrage sur la valeur ajoutée et l’effort technique.'),
      b('Defend « la dette technique » by linking it to future delivery speed and reliability.', 'Expliquez la dette technique par son impact concret sur la fiabilité future.'),
    ],
    [
      ['la feuille de route', b('product roadmap', 'planification produit')],
      ['arbitrer', b('to make a trade-off', 'trancher entre choix')],
      ['la dette technique', b('technical debt', 'fragilité accumulée du code')],
      ['privilégier', b('to prioritise / favour', 'donner la priorité à')],
      ['un chantier', b('a major workstream', 'gros projet structurant')],
    ],
  ),

  lesson(
    C,
    3,
    ['product-design-dev-alignment', 'alignement-produit-design-et-tech'],
    b('Aligning design, product & engineering', 'Aligner produit, design et développement'),
    b('Navigate edge cases, technical constraints, and lean releases clearly across disciplines.', 'Traiter les cas limites, contraintes techniques et versions épurées entre métiers.'),
    [
      b('Discuss mockups, edge cases, and technical constraints constructively', 'Échanger sur maquettes, cas limites et contraintes techniques sans tension'),
      b('Propose lean first iterations (« une version épurée ») to ship on time', 'Proposer une première version épurée pour tenir les délais'),
      b('Coordinate releases and hotfixes cleanly across product, design, and dev', 'Coordonner mises en production et correctifs avec clarté'),
    ],
    13,
    [
      card(
        b('Speaking design & engineering cleanly', 'Un langage commun entre design et dev'),
        b(
          'Great releases happen when product, UX, and engineering speak clearly about scope: **les maquettes validées**, **un cas limite** (edge case), **une contrainte technique**, **une version épurée** (lean MVP), and **la mise en production** (shipping to live).',
          'Les livraisons réussies reposent sur un vocabulaire concret entre métiers : **les maquettes validées**, **un cas limite**, **une contrainte technique**, **une version épurée** et **la mise en production**.',
        ),
        {
          ex: [
            ['Pouvons-nous sortir une version épurée lundi et traiter les animations dans un second temps ?', 'Can we ship a streamlined version on Monday and handle animations in phase two?'],
            ['Avez-vous prévu l’affichage d’erreur pour les cas limites sans connexion ?', 'Have you planned the error state for offline edge cases?'],
          ],
        },
      ),
      trap(
        b('Skip empty startup buzzwords', 'Évitez les formules creuses de start-up'),
        b(
          'Phrases like *« On veut un truc hyper disruptif et scalable en mode commando »* annoy designers and engineers alike because they hide real constraints. Ask concrete questions instead: **« Quel comportement attend-on si la liste est vide ? »** or **« Quel délai représente cette option ? »**',
          'Des formules creuses comme *« On veut un outil hyper disruptif en mode commando »* brouillent la collaboration. Posez des questions concrètes : **« Que se passe-t-il si la liste est vide ? »** ou **« Quel surcoût technique cela représente-t-il ? »**',
        ),
      ),
      flash(
        b('Design & dev alignment', 'Design et technique'),
        [
          ['une maquette', b('a mockup / wireframe', 'aperçu visuel d’écran')],
          ['un cas limite', b('an edge case', 'situation rare mais possible')],
          ['une contrainte technique', b('a technical constraint', 'limite liée au système')],
          ['une mise en production', b('a production release', 'mise en ligne réelle')],
          ['une version épurée', b('a streamlined / MVP version', 'version essentielle sans superflu')],
        ],
      ),
      doc(
        {
          look: 'sms',
          title: b('Fil #lancement-v2 — Jeudi 15 h 10', 'Fil #lancement-v2 — Jeudi 15 h 10'),
          text: 'Léo (Dev) : Salut Emma ! Sur la maquette du profil, il manque l’état vide quand un compte vient d’être créé.\nEmma (Design) : Bien vu ! Je te dépose l’écran corrigé dans Figma d’ici 16 h pour que vous puissiez le coder avant la mise en production de mardi.',
        },
        b('What will Emma deliver by 4 p.m.?', 'Que livrera Emma d’ici 16 h ?'),
        [
          b('The missing screen design for an empty account state', 'La maquette manquante pour l’état vide d’un nouveau compte'),
          b('The final marketing press release', 'Le communiqué de presse final'),
          b('A full database migration script', 'Un script complet de base de données'),
          b('The quarterly budget invoice', 'La facture budgétaire du trimestre'),
        ],
        {
          explain: b('Emma promises the updated screen for l’état vide by 16 h.', 'Emma dépose la maquette corrigée de l’état vide avant 16 h.'),
        },
      ),
      mc(
        P.best,
        [
          'Pour respecter la date de lancement, pouvons-nous déployer une version épurée lundi et ajouter les filtres avancés ensuite ?',
          'Les designers et les développeurs n’ont pas besoin de se parler.',
          'Rendez tout ultra disruptif et magique avant ce soir.',
          'Supprimons les tests utilisateurs pour gagner du temps.',
        ],
        {
          fr: 'Vous cherchez un compromis réaliste avant la mise en production :',
          explain: b('Proposing a phased, streamlined release respects quality while hitting the deadline.', 'Découper en version épurée puis ajouts ultérieurs protège qualité et calendrier.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une maquette', b('a design mockup', 'visuel d’interface')],
          ['un cas limite', b('an edge case', 'scénario particulier')],
          ['une mise en production', b('a live release', 'déploiement public')],
          ['un correctif', b('a bug fix / patch', 'correction technique')],
          ['un compromis pragmatique', b('a pragmatic trade-off', 'accord réaliste')],
        ],
      ),
      gap(
        P.complete,
        'Avant la mise en ___, vérifions ensemble tous les ___ limites sur petit écran.',
        [['production'], ['cas']],
        {
          choices: [
            ['production', 'vacance', 'facture'],
            ['cas', 'mots', 'prix'],
          ],
          explain: b('mise en production = shipping live; cas limites = edge cases.', 'Avant la mise en production, on vérifie les cas limites.'),
        },
      ),
      dlg(
        b('Resolving a late edge case', 'Régler un cas limite avant lancement'),
        b('Designer Sarah and developer Karim align on a tricky mobile layout three days before launch.', 'La designer Sarah et le développeur Karim règlent un détail d’affichage trois jours avant la sortie.'),
        [['Sarah', 'f2'], ['Karim', 'm2']],
        [
          [0, 'Karim, tu m’as signalé un souci sur l’animation du menu sur petit écran ?', 'Karim, did you flag an issue with the menu animation on small screens?'],
          [1, 'Oui : l’animation ralentit les anciens téléphones. L’adapter proprement demanderait trois jours complets.', 'Yes: the animation slows down older phones. Adapting it cleanly would take three full days.'],
          [0, {
            options: [
              'D’accord, soyons pragmatiques : gardons une ouverture simple pour la sortie de mardi, et je reprendrai l’animation pour la prochaine version.',
              'Non, la beauté passe avant le fonctionnement du bouton.',
              'Alors annulons toute l’application pendant deux mois.',
            ],
            explain: b('A pragmatic UX trade-off ships reliable functionality first and refines polish next.', 'Un compromis pragmatique livre un produit fiable à temps puis affine ensuite.'),
          }],
        ],
      ),
      write(
        b('Write a cross-team product alignment note', 'Rédigez une note d’alignement produit'),
        b('Write a clear B2 update (60–100 words) for product, design, and dev: summarise one UX friction point from recent tests, explain why one fix is prioritised over a secondary request, and propose a lean release plan.', 'Rédigez une note B2 claire (60–100 mots) pour produit, design et technique : résumez un point de friction observé en test, justifiez l’arbitrage par rapport à une autre demande et proposez une mise en production par étapes.'),
        60,
        100,
        [
          b('Summarise a concrete UX finding from user feedback', 'Résumer un constat UX précis issu des tests'),
          b('Justify prioritising it over a competing request', 'Justifier l’arbitrage face à une demande concurrente'),
          b('Propose a lean, phased design/dev release', 'Proposer une première version épurée en deux temps'),
        ],
        'Suite aux tests utilisateurs de cette semaine, près d’un tiers des inscrits abandonnent au choix du mot de passe faute d’indications lisibles. Bien que l’équipe marketing souhaite ajouter de nouveaux visuels sur l’accueil, nous privilégions la correction de ce point de friction dès ce sprint. Je vous propose de livrer lundi une version épurée avec messages d’aide clairs, puis d’ajuster les animations lors de la mise en production suivante.',
        { phrases: ['Suite aux tests utilisateurs…', 'point de friction', 'Bien que… nous privilégions…', 'version épurée', 'mise en production'] },
      ),
    ],
    [
      b('Check « les cas limites » and « l’état vide » early between design and engineering.', 'Vérifiez tôt « les cas limites » et « l’état vide » entre design et dev.'),
      b('Propose « une version épurée » when deadlines tighten rather than cutting quality or testing.', 'Privilégiez « une version épurée » plutôt que de sacrifier la qualité.'),
      b('Replace vague hype with concrete product impact, effort, and release steps.', 'Remplacez le jargon creux par l’impact, l’effort et les étapes concrètes.'),
    ],
    [
      ['une maquette', b('a design mockup', 'prototype visuel')],
      ['un cas limite', b('an edge case', 'situation extrême')],
      ['une mise en production', b('a live release', 'déploiement en ligne')],
      ['un correctif', b('a patch / bug fix', 'correction')],
      ['une version épurée', b('a lean / MVP version', 'version essentielle')],
    ],
  ),
];

export default lessons;

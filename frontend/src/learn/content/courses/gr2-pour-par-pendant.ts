import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'English “for” and “by” map to three distinct French prepositions: pour, par, and pendant. Learn to separate goals, recipients, actual durations, means, routes, and frequencies without hesitation.',
    'L’anglais « for » et « by » correspond à trois prépositions différentes en français : pour, par et pendant. Apprenez à distinguer but, destinataire, durée réelle, moyen, trajet et fréquence sans hésiter.',
  ),
  outcomes: [
    b('Use pour for goals, recipients, opinions, and planned future stays', 'Employer pour pour le but, le destinataire, l’opinion et la durée prévue'),
    b('Use pendant for actual elapsed duration across past, present, and future', 'Utiliser pendant pour exprimer la durée réelle dans le passé, le présent ou le futur'),
    b('Use par for means, routes, agents, causes, and frequency rates (par semaine)', 'Employer par pour le moyen, le passage, la cause et la fréquence (par semaine)'),
    b('Eliminate literal English “for” translations in travel and work conversations', 'Éviter le calque de l’anglais « for » dans les conversations de voyage et de travail'),
  ],
};

const C = 'gr2-pour-par-pendant';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['pour-goal-vs-pendant-duration', 'pour-but-et-pendant-duree'],
    b('Pour (goal & plan) vs pendant (duration)', 'Pour (but et projet) contre pendant (durée)'),
    b('Separate intent and planned stays (pour) from actual duration and “during” (pendant).', 'Distinguer l’intention et le séjour prévu (pour) de la durée vécue ou « durant » (pendant).'),
    [
      b('Use pour for purpose, recipients, and planned future length', 'Employer pour pour le but, le destinataire et la durée prévue'),
      b('Use pendant for how long an event actually lasts', 'Employer pendant pour la durée réelle d’un événement'),
      b('Avoid using pour for past finished durations', 'Éviter pour devant une durée déjà écoulée'),
    ],
    13,
    [
      card(
        b('Two sides of English “for”', 'Les deux visages du « for » anglais'),
        b(
          'English uses *for* in almost every time or purpose phrase, but French splits the job cleanly:\n\n• **pour** = **goal / reason** (*pour réussir*), **recipient** (*un cadeau pour toi*), or **planned stay in the future** (*Je pars à Lyon pour trois jours*).\n• **pendant** = **actual duration** of an event in any tense (*J’ai dormi pendant huit heures*), or **“during”** (*pendant le film*).',
          'Là où l’anglais utilise souvent *for*, le français distingue deux idées précises :\n\n• **pour** = **but / objectif** (*pour réussir*), **destinataire** (*un cadeau pour toi*) ou **durée prévue d’un séjour** (*Je pars à Lyon pour trois jours*).\n• **pendant** = **durée réelle** d’une action (*J’ai dormi pendant huit heures*) ou **« durant »** (*pendant le film*).',
        ),
        {
          table: {
            head: [b('Preposition', 'Préposition'), b('Job', 'Emploi'), b('Example', 'Exemple')],
            rows: [
              ['pour', b('Goal / infinitive', 'But / infinitif'), 'J’étudie **pour** parler français.'],
              ['pour', b('Recipient / intended stay', 'Destinataire / séjour prévu'), 'Elle va à Nice **pour** une semaine.'],
              ['pendant', b('Actual duration', 'Durée réelle'), 'Il a travaillé **pendant** deux heures.'],
              ['pendant', b('During an event', 'Durant un événement'), 'Ne téléphone pas **pendant** le cours.'],
            ],
          },
          ex: [
            ['Ce dossier est pour la directrice.', 'This file is for the director.'],
            ['Nous avons attendu le bus pendant vingt minutes.', 'We waited for the bus for twenty minutes.'],
            ['Samedi, je pars à Bruxelles pour le week-end.', 'On Saturday, I’m going to Brussels for the weekend.'],
          ],
        },
      ),
      trap(
        b('Planned trip vs elapsed hours', 'Séjour prévu contre heures écoulées'),
        b(
          'Say **Je pars pour trois jours** when looking ahead at your plan or ticket. When looking at how long an activity actually lasted in the past, ALWAYS use **pendant** (or no preposition): **J’ai étudié pendant deux heures**, NEVER *J’ai étudié pour deux heures*.',
          'Dites **Je pars pour trois jours** quand vous annoncez un projet ou une durée prévue. Quand vous mesurez le temps réel d’une action passée, employez **pendant** (ou rien) : **J’ai étudié pendant deux heures**, jamais *J’ai étudié pour deux heures*.',
        ),
      ),
      flash(
        b('Pour & pendant', 'Pour et pendant'),
        [
          ['pour trois jours', b('for three days (planned stay)', 'durée prévue d’un séjour')],
          ['pendant deux heures', b('for two hours (actual duration)', 'durée réelle d’une action')],
          ['pour réussir', b('in order to succeed (goal)', 'objectif avec infinitif')],
          ['pendant l’été', b('during the summer', 'au cours de l’été')],
          ['pour ma sœur', b('for my sister (recipient)', 'destinataire')],
        ],
      ),
      mc(
        P.word,
        ['pendant', 'pour', 'par', 'depuis'],
        {
          fr: 'Hier soir, nous avons discuté ___ trois heures au restaurant.',
          explain: b('Three hours of actual past talking takes pendant.', 'Une durée réelle écoulée au passé demande pendant.'),
        },
      ),
      mc(
        P.word,
        ['pour', 'pendant', 'par', 'depuis'],
        {
          fr: 'Elle part à Montréal ___ un stage de six mois.',
          explain: b('Going somewhere for a purpose/planned stay uses pour.', 'Partir avec un objectif ou une durée prévue utilise pour.'),
        },
      ),
      sort(
        b('Sort into pour or pendant.', 'Classez : pour ou pendant.'),
        [b('pour (goal / recipient / plan)', 'pour (but / destinataire / projet)'), b('pendant (duration / during)', 'pendant (durée / durant)')],
        [
          ['partir à Rome pour le week-end', 0],
          ['travailler pendant deux heures', 1],
          ['un message pour Paul', 0],
          ['lire pendant le trajet', 1],
          ['étudier pour l’examen', 0],
          ['dormir pendant tout le vol', 1],
        ],
      ),
      gap(
        P.complete,
        'Samedi, je pars à Bordeaux ___ cinq jours. L’an dernier, j’y ai travaillé ___ tout l’été.',
        [['pour'], ['pendant']],
        {
          choices: [
            ['pour', 'pendant', 'par'],
            ['pendant', 'pour', 'par'],
          ],
          explain: b('Planned upcoming stay = pour; actual past period = pendant.', 'Séjour à venir prévu = pour ; période écoulée = pendant.'),
        },
      ),
      ord(
        P.order,
        'Nous avons visité la ville pendant deux jours.',
        {
          tr: 'We visited the city for two days.',
          extra: ['pour', 'par'],
          explain: b('Completed past visit duration uses pendant.', 'La durée achevée d’une visite au passé utilise pendant.'),
        },
      ),
    ],
    [
      b('Use pour for purpose (pour + infinitive), recipients, and planned future stays.', 'Utilisez pour pour le but (pour + infinitif), le destinataire et un séjour prévu.'),
      b('Use pendant for actual duration (past, present, or future) and “during”.', 'Utilisez pendant pour la durée réelle et le sens de « durant ».'),
      b('Never use pour for completed past work or study hours.', 'N’utilisez jamais pour pour des heures passées à travailler ou étudier.'),
    ],
    [
      ['pour', b('for (purpose, recipient, planned stay)', 'but, destinataire, séjour prévu')],
      ['pendant', b('for / during (duration)', 'durée réelle, durant')],
    ],
  ),

  lesson(
    C,
    2,
    ['par-means-route-frequency', 'par-moyen-chemin-et-frequence'],
    b('Par: means, routes, causes & frequency', 'Par : moyen, trajet, cause et fréquence'),
    b('Master every core job of par—from par mail and passer par Lyon to deux fois par semaine.', 'Maîtriser les emplois clés de par : moyen, passage, cause, agent et fréquence (deux fois par semaine).'),
    [
      b('Use par for communication channels, routes, and passive agents', 'Employer par pour le moyen de communication, le passage et l’agent'),
      b('Express rates and frequency accurately with par (par jour, par personne)', 'Exprimer le rythme et la fréquence avec par (par jour, par personne)'),
      b('Distinguish commencer par / finir par from merci pour', 'Distinguer commencer par / finir par de merci pour'),
    ],
    13,
    [
      card(
        b('The four pillars of par', 'Les quatre piliers de par'),
        b(
          '**par** is your go-to preposition for **how** something happens or **how often**:\n\n1. **Means / channel**: **par** téléphone, **par** mail, **par** la poste.\n2. **Route / passage**: passer **par** Lyon, regarder **par** la fenêtre.\n3. **Frequency / rate**: deux fois **par** semaine, 15 € **par** personne.\n4. **Cause / agent**: **par** erreur, un livre écrit **par** Camus.',
          '**par** répond aux questions « comment ? », « par où ? » et « à quel rythme ? » :\n\n1. **Moyen / canal** : **par** téléphone, **par** mail, **par** la poste.\n2. **Passage / trajet** : passer **par** Lyon, regarder **par** la fenêtre.\n3. **Fréquence / tarif** : deux fois **par** semaine, 15 € **par** personne.\n4. **Cause / agent** : **par** erreur, un livre écrit **par** Camus.',
        ),
        {
          table: {
            head: [b('Category', 'Catégorie'), b('Pattern', 'Structure'), b('Example', 'Exemple')],
            rows: [
              [b('Means', 'Moyen'), 'par + nom sans article', 'Répondez **par** courriel.'],
              [b('Route', 'Trajet'), 'passer par + lieu', 'Le train passe **par** Dijon.'],
              [b('Frequency', 'Fréquence'), 'fois par + temps', 'Trois fois **par** mois'],
              [b('Cause / sequence', 'Cause / suite'), 'commencer / finir par', 'Il a commencé **par** un café.'],
            ],
          },
          ex: [
            ['Nous faisons du yoga deux fois par semaine.', 'We do yoga twice a week.'],
            ['L’entrée coûte dix euros par personne.', 'Admission costs ten euros per person.'],
            ['Pour aller au centre, passez par le pont neuf.', 'To get downtown, go via the new bridge.'],
          ],
        },
      ),
      tip(
        b('Verb pairs: commencer par, finir par, merci pour', 'Verbes clés : commencer par, finir par, merci pour'),
        b(
          'Always use **par** after **commencer** and **finir**: *On commence **par** lire le texte, puis on finit **par** écrire.* Say **par jour / par semaine / par an**, never *pour jour*. Keep **merci pour** (*Merci pour ton aide*) before a noun.',
          'Utilisez toujours **par** après **commencer** et **finir** : *On commence **par** lire le texte, puis on finit **par** écrire.* Dites **par jour / par semaine / par an**, jamais *pour jour*. Gardez **merci pour** devant un nom (*Merci pour ton aide*).',
        ),
      ),
      flash(
        b('Key par phrases', 'Expressions clés avec par'),
        [
          ['par semaine', b('per week (frequency)', 'fréquence hebdomadaire')],
          ['par courriel', b('by email (means)', 'moyen de communication')],
          ['passer par le parc', b('to go through the park', 'itinéraire de passage')],
          ['commencer par', b('to start with / by', 'première étape')],
          ['finir par accepter', b('to end up agreeing', 'issue finale')],
        ],
      ),
      mc(
        P.word,
        ['par', 'pour', 'pendant', 'en'],
        {
          fr: 'Je vais à la piscine deux fois ___ semaine.',
          explain: b('Frequency per unit of time always uses par: deux fois par semaine.', 'La fréquence par unité de temps prend toujours par : deux fois par semaine.'),
        },
      ),
      mc(
        P.word,
        ['par', 'pour', 'pendant', 'sur'],
        {
          fr: 'Vous pouvez envoyer les documents ___ la poste ou par mail.',
          explain: b('Delivery channels (post, email, phone) use par.', 'Les canaux d’envoi (poste, mail, téléphone) utilisent par.'),
        },
      ),
      gap(
        P.complete,
        'Nous commençons ___ un café, puis nous passons ___ la gare ___ acheter les billets.',
        [['par'], ['par'], ['pour']],
        {
          choices: [
            ['par', 'pour', 'pendant'],
            ['par', 'pour', 'pendant'],
            ['pour', 'par', 'pendant'],
          ],
          explain: b('commencer par (start with), passer par (go via), and pour + infinitive (goal).', 'commencer par (étape), passer par (lieu traversé) et pour + infinitif (but).'),
        },
      ),
      ord(
        P.order,
        'Elle appelle ses parents deux fois par mois.',
        {
          tr: 'She calls her parents twice a month.',
          extra: ['pour', 'pendant'],
          explain: b('Frequency rate uses par: deux fois par mois.', 'La fréquence s’exprime avec par : deux fois par mois.'),
        },
      ),
      pairs(
        P.match,
        [
          ['par avion', b('by plane / airmail', 'voie aérienne')],
          ['par hasard', b('by chance / accidentally', 'sans l’avoir prévu')],
          ['par personne', b('per person', 'pour chaque individu')],
          ['commencer par lire', b('to start by reading', 'débuter avec la lecture')],
          ['merci pour ton aide', b('thank you for your help', 'remerciement pour un service')],
        ],
      ),
    ],
    [
      b('Use par for means (par téléphone), routes (passer par), and passive agents.', 'Utilisez par pour les moyens (par téléphone), les trajets (passer par) et l’agent.'),
      b('Frequency and unit rates take par: trois fois par semaine, 20 € par jour.', 'La fréquence et les tarifs prennent par : trois fois par semaine, 20 € par jour.'),
      b('Pair commencer par and finir par; keep merci pour before nouns.', 'Associez commencer par et finir par ; gardez merci pour devant un nom.'),
    ],
    [
      ['par hasard', b('by chance', 'de façon fortuite')],
      ['par erreur', b('by mistake', 'involontairement')],
      ['commencer par', b('to start with / by', 'débuter par')],
      ['finir par', b('to end up doing', 'arriver finalement à')],
    ],
  ),

  lesson(
    C,
    3,
    ['pour-par-pendant-clinic', 'atelier-pour-par-pendant'],
    b('Clinic: pour, par & pendant in real life', 'Atelier : pour, par et pendant en situation'),
    b('Bring all three prepositions together to solve tricky “for / by” traps in conversation and writing.', 'Réunir les trois prépositions pour éviter les pièges classiques à l’oral comme à l’écrit.'),
    [
      b('Separate cause (par erreur) from purpose (pour réussir)', 'Distinguer la cause (par erreur) du but (pour réussir)'),
      b('Switch smoothly between pour, par, and pendant in a single story', 'Enchaîner avec précision pour, par et pendant dans un même récit'),
      b('Plan a trip and describe weekly habits naturally', 'Planifier un voyage et décrire ses habitudes hebdomadaires'),
    ],
    13,
    [
      card(
        b('Quick decision map: pour, par, pendant', 'Mémo de décision : pour, par, pendant'),
        b(
          'Whenever you hesitate, ask one quick question:\n\n• **Why? For whom? How long is the trip planned?** → **pour**\n• **How? Via where? How often?** → **par**\n• **How long did/does it actually last? During what?** → **pendant**',
          'En cas d’hésitation, posez une question simple :\n\n• **Pourquoi ? Pour qui ? Durée prévue du séjour ?** → **pour**\n• **Comment ? Par où ? À quelle fréquence ?** → **par**\n• **Combien de temps cela dure-t-il vraiment ? Durant quoi ?** → **pendant**',
        ),
        {
          table: {
            head: [b('Question', 'Question'), b('Preposition', 'Préposition'), b('Example', 'Exemple')],
            rows: [
              [b('Goal / plan / opinion', 'But / projet / avis'), '**pour**', '**Pour** moi, c’est clair.'],
              [b('Route / means / rate / cause', 'Trajet / moyen / rythme / cause'), '**par**', 'Supprimé **par** erreur.'],
              [b('Duration / during', 'Durée / durant'), '**pendant**', 'Calme **pendant** le film.'],
            ],
          },
          ex: [
            ['Par gentillesse, il a gardé notre chien pendant le week-end.', 'Out of kindness, he watched our dog over the weekend.'],
            ['Je pars à Lyon pour deux jours et je passe par Dijon.', 'I am going to Lyon for two days and passing through Dijon.'],
            ['Pour apprendre vite, écoute du français pendant vingt minutes par jour.', 'To learn fast, listen to French for twenty minutes a day.'],
          ],
        },
      ),
      trap(
        b('Cause (par) vs Goal (pour)', 'Cause (par) contre But (pour)'),
        b(
          'Feelings or accidents that explain **why something happened by itself** use **par** without an article: **par erreur** (by mistake), **par peur** (out of fear), **par politesse** (out of politeness). Goals you aim for use **pour**: **pour aider**, **pour le plaisir**.',
          'Les motifs ou accidents qui déclenchent un geste prennent **par** sans article : **par erreur**, **par peur**, **par politesse**. L’objectif visé volontairement prend **pour** : **pour aider**, **pour le plaisir**.',
        ),
      ),
      mc(
        P.word,
        ['par', 'pour', 'pendant', 'à'],
        {
          fr: 'Excuse-moi, j’ai effacé ton fichier ___ erreur !',
          explain: b('“By mistake” is always par erreur.', '« By mistake » se dit toujours par erreur.'),
        },
      ),
      mc(
        P.word,
        ['pendant', 'pour', 'par', 'de'],
        {
          fr: 'Merci de couper votre téléphone ___ la représentation.',
          explain: b('“During the performance” uses pendant.', '« Durant le spectacle » demande pendant.'),
        },
      ),
      sort(
        b('Sort into pour, par, or pendant.', 'Classez : pour, par ou pendant.'),
        [b('pour', 'pour'), b('par', 'par'), b('pendant', 'pendant')],
        [
          ['pour le plaisir', 0],
          ['par téléphone', 1],
          ['pendant la pause', 2],
          ['pour trois nuits', 0],
          ['par jour', 1],
          ['pendant deux ans', 2],
        ],
      ),
      gap(
        P.complete,
        'Nous partons à Annecy ___ quatre jours. Nous réservons l’hôtel ___ téléphone et nous marchons ___ deux heures chaque matin.',
        [['pour'], ['par'], ['pendant']],
        {
          choices: [
            ['pour', 'par', 'pendant'],
            ['par', 'pour', 'pendant'],
            ['pendant', 'pour', 'par'],
          ],
          explain: b('Planned trip (pour), booking channel (par), actual walking duration (pendant).', 'Séjour prévu (pour), moyen de réservation (par), durée de marche (pendant).'),
        },
      ),
      dlg(
        b('Planning a weekend getaway', 'Organiser un week-end'),
        b('Nadia and Théo finalize their weekend plan.', 'Nadia et Théo préparent leur escapade du week-end.'),
        [['Nadia', 'f'], ['Théo', 'm']],
        [
          [0, 'On part toujours à Saint-Malo pour trois jours vendredi matin ?', 'Are we still leaving for Saint-Malo for three days on Friday morning?'],
          [1, {
            options: [
              'Oui ! J’ai réservé la chambre par téléphone et j’ai pris des billets pour nous deux.',
              'Oui ! J’ai réservé la chambre pour téléphone et j’ai pris des billets pendant nous deux.',
              'Oui ! J’ai réservé la chambre pendant téléphone et j’ai pris des billets par nous deux.',
            ],
            explain: b('Means of booking = par téléphone; recipient = pour nous deux.', 'Moyen = par téléphone ; destinataire = pour nous deux.'),
          }],
          [0, 'Parfait ! Est-ce que le train passe par Rennes ?', 'Great! Does the train go through Rennes?'],
          [1, {
            options: [
              'Oui, on s’arrête à Rennes pendant dix minutes, puis on finit le trajet ensemble.',
              'Oui, on s’arrête à Rennes pour dix minutes déjà passées, puis on finit.',
              'Oui, on s’arrête à Rennes par dix minutes, puis on finit.',
            ],
            explain: b('Duration of a stop uses pendant dix minutes.', 'La durée d’un arrêt utilise pendant dix minutes.'),
          }],
        ],
      ),
      write(
        b('Describe your routine and next trip', 'Décrivez votre semaine et un prochain voyage'),
        b('Write 3 sentences (25–50 words) using pour, par, and pendant: mention a daily or weekly habit, a channel/frequency, and a short upcoming trip.', 'Écrivez 3 phrases (25 à 50 mots) avec pour, par et pendant : mentionnez une habitude, une fréquence ou un moyen, puis un court séjour prévu.'),
        25,
        50,
        [
          b('Use pendant for a duration or time block', 'Utiliser pendant pour une durée'),
          b('Use par for frequency (par jour/semaine) or means', 'Utiliser par pour la fréquence ou un moyen'),
          b('Use pour for a goal or planned stay', 'Utiliser pour pour un objectif ou un séjour prévu'),
        ],
        'En semaine, je travaille pendant huit heures par jour et je cours deux fois par semaine pour rester en forme. Vendredi, je pars à Marseille pour trois jours : je vais réserver par Internet et me reposer pendant tout le week-end.',
        { phrases: ['pendant', 'par jour', 'par semaine', 'pour trois jours'] },
      ),
    ],
    [
      b('pour = purpose, recipient, planned stay; pendant = actual duration / during.', 'pour = but, destinataire, séjour prévu ; pendant = durée réelle / durant.'),
      b('par = means, route, frequency (par semaine), and spontaneous causes (par erreur).', 'par = moyen, trajet, fréquence (par semaine) et causes involontaires (par erreur).'),
      b('Always check whether English “for” expresses duration (pendant), plan/goal (pour), or rate (par).', 'Vérifiez toujours si « for » exprime une durée (pendant), un but/projet (pour) ou un rythme (par).'),
    ],
    [
      ['pour moi', b('in my opinion', 'à mon avis')],
      ['par politesse', b('out of politeness', 'par courtoisie')],
      ['pendant la pause', b('during the break', 'durant l’interruption')],
    ],
  ),
];

export default lessons;

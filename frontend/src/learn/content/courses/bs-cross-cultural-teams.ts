import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Speaking the same language does not mean sharing the same workplace habits. Across France, Québec, West and Central Africa, Belgium and Switzerland, expectations around hierarchy, directness, humour and consensus vary sharply. This B2 course equips you to decode implicit codes, adapt your tone without losing authenticity and align multicultural Francophone teams.',
    'Partager la même langue ne signifie pas partager les mêmes codes professionnels. Entre la France, le Québec, l’Afrique francophone, la Belgique et la Suisse, le rapport à la hiérarchie, à la franchise, à l’humour et au consensus varie nettement. Ce cours B2 vous apprend à décoder l’implicite, ajuster votre registre et fédérer une équipe francophone multiculturelle.',
  ),
  outcomes: [
    b('Navigate tu vs vous, hierarchy and formality norms across Francophone regions', 'Maîtriser tutoiement, vouvoiement et rapport hiérarchique selon les pays francophones'),
    b('Decode implicit disagreement, consensus-seeking and face-saving cues', 'Décoder désaccords implicites, recherche de consensus et préservation de la face'),
    b('Adapt feedback and meeting leadership between Paris, Montréal, Dakar, Brussels and Geneva', 'Adapter retours et animation de réunion entre Paris, Montréal, Dakar, Bruxelles et Genève'),
    b('Write a clear, culturally agile team alignment email or working charter', 'Rédiger un courriel de cadrage clair et adapté à une équipe interculturelle'),
  ],
};

const C = 'bs-cross-cultural-teams';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['francophone-workplace-codes', 'codes-du-travail-francophones'],
    b('Workplace codes across the Francophonie', 'Codes professionnels dans la francophonie'),
    b('Compare greetings, tu/vous norms, small talk and decision styles across five Francophone cultures.', 'Comparer accueil, tutoiement, échanges informels et prise de décision dans cinq cultures francophones.'),
    [
      b('Adapt tu vs vous and titles appropriately by region', 'Ajuster tutoiement, vouvoiement et titres selon le contexte régional'),
      b('Recognise explicit vs consensus-driven communication styles', 'Distinguer communication directe et recherche de consensus'),
      b('Avoid false assumptions when collaborating across borders', 'Éviter les malentendus culturels dans les échanges transfrontaliers'),
    ],
    13,
    [
      card(
        b('One language, five workplace cultures', 'Une langue, cinq cultures d’entreprise'),
        b(
          'In **France**, intellectual debate is prized and hierarchy can remain formal (**vous** with senior leaders, titles in writing). In **Québec**, **tutoiement** spreads quickly to foster egalitarian warmth, while avoiding open confrontation. In **West and Central Africa**, relational respect (**saluer avant d’entrer dans le vif**) and deference to elders/seniority anchor trust. In **Belgium** and **Switzerland**, pragmatic compromise (**le compromis à la belge**, Swiss **collégialité**) favours calm, factual consensus.',
          'En **France**, le débat d’idées est valorisé et la hiérarchie reste souvent marquée (**vous** avec la direction). Au **Québec**, le **tutoiement** est rapide et chaleureux, mais la confrontation frontale est évitée. En **Afrique francophone**, le lien humain et le respect des aînés priment : on prend le temps de saluer avant d’aborder le dossier. En **Belgique** et en **Suisse**, on privilégie pragmatisme, sobriété et **collégialité**.',
        ),
        {
          table: {
            head: [b('Region', 'Espace'), b('Pronoun & tone', 'Adresse et ton'), b('Decision style', 'Décision')],
            rows: [
              [b('France', 'France'), b('Vous with hierarchy; analytical debate', 'Vouvoiement hiérarchique ; débat argumenté'), b('Top-down after spirited discussion', 'Décision souvent verticale après débat')],
              [b('Québec', 'Québec'), b('Quick tu; cordial and collaborative', 'Tutoiement rapide ; ton cordial'), b('Egalitarian buy-in and harmony', 'Adhésion collective et harmonie')],
              [b('West/Central Africa', 'Afrique francophone'), b('Respectful vous/titles; warm greeting first', 'Respect des titres ; salutations préalables'), b('Relational trust and consensus with elders', 'Confiance relationnelle et avis des anciens')],
              [b('Belgium / Switzerland', 'Belgique / Suisse'), b('Polite, understated, factual', 'Poli, mesuré, factuel'), b('Pragmatic compromise, low ego', 'Compromis pragmatique et collégialité')],
            ],
          },
          ex: [
            ['Au Québec, mon directeur m’a tutoyé dès l’entretien d’embauche.', 'In Québec, my director used tu with me right from the job interview.'],
            ['À Dakar, on commence toujours la réunion par prendre des nouvelles de chacun.', 'In Dakar, we always start the meeting by checking in on everyone.'],
          ],
        },
      ),
      culture(
        b('Why « Bonjour, ça va ? » is not wasted time', 'Pourquoi le lien social n’est jamais une perte de temps'),
        b(
          'Jumping straight to slide 1 in Abidjan, Douala or Casablanca can feel cold or brusque (**un manque de considération**). Conversely, spending ten minutes on small talk in Zurich when an agenda is tight may unsettle Swiss colleagues. Calibrating the **sas relationnel** (the opening relational bridge) is a core B2 leadership skill.',
          'Passer directement à la diapositive 1 à Abidjan, Douala ou Casablanca peut sembler sec (**un manque de considération**). À l’inverse, s’attarder dix minutes sur la pluie et le beau temps à Zurich avec un ordre du jour serré peut surprendre. Calibrer ce **sas relationnel** est une compétence clé.',
        ),
      ),
      flash(
        b('Cross-cultural vocabulary', 'Lexique interculturel'),
        [
          ['le non-dit', b('what goes unsaid, unspoken expectation', 'sous-entendu ou attente implicite')],
          ['entrer dans le vif du sujet', b('to get straight to the point', 'aborder directement le dossier')],
          ['la collégialité', b('collegiality, shared decision-making', 'gouvernance partagée entre pairs')],
          ['ménager la susceptibilité', b('to avoid bruising someone’s feelings', 'éviter de froisser son interlocuteur')],
          ['le tutoiement de proximité', b('informal tu used to build rapport', 'usage du « tu » pour créer un lien direct')],
        ],
      ),
      mc(
        b('A French manager joins a Montréal team and insists everyone use « vous » so authority stays respected. How might the local team perceive this?', 'Un manager français rejoint une équipe à Montréal et impose le « vous » pour marquer son autorité. Comment l’équipe locale risque-t-elle de réagir ?'),
        [
          b('As overly distant and unnecessarily hierarchical', 'Comme une distance froide et inutilement hiérarchique'),
          b('As a sign of deep Québec warmth and solidarity', 'Comme un signe de chaleur et de proximité québécoise'),
          b('As an invitation to ignore project deadlines', 'Comme une invitation à ignorer les échéances'),
          b('As a standard requirement in Montréal startups', 'Comme la norme habituelle dans les start-up montréalaises'),
        ],
        {
          explain: b('In Québec workplaces, tu usually signals equality and openness, not disrespect.', 'Au Québec, le tutoiement professionnel exprime l’égalité et la simplicité, non un manque de respect.'),
        },
      ),
      sort(
        b('Match each habit to the communication norm it reflects.', 'Classez chaque pratique selon la norme culturelle dominante.'),
        [b('Relational / consensus focus', 'Priorité au lien et au consensus'), b('Analytical / explicit debate', 'Priorité au débat explicite')],
        [
          ['Prendre cinq minutes pour demander des nouvelles de la famille avant la réunion', 0],
          ['Contester ouvertement une hypothèse dès le début de la présentation', 1],
          ['Chercher un compromis pragmatique qui satisfait chaque service', 0],
          ['Défendre sa position avec fermeté devant le comité de direction', 1],
          ['Éviter de contredire un collègue plus âgé en séance plénière', 0],
        ],
      ),
      gap(
        P.complete,
        'Avant d’___ dans le vif du sujet, prenons deux minutes pour saluer nos collègues de Dakar ; cela évitera tout ___ dès l’ouverture.',
        [['entrer'], ['malentendu']],
        {
          choices: [
            ['entrer', 'sortir', 'rester'],
            ['malentendu', 'accord', 'compte'],
          ],
          explain: b('Entrer dans le vif du sujet = get to the heart of the matter; éviter un malentendu = avoid a misunderstanding.', '« Entrer dans le vif du sujet » précède le traitement du dossier ; « éviter tout malentendu » prévient les frictions.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la collégialité', b('collegial decision-making (Switzerland)', 'prise de décision partagée')],
          ['le compromis pragmatique', b('practical middle ground (Belgium)', 'accord réaliste sans dogmatisme')],
          ['le débat contradictoire', b('spirited opposing debate (France)', 'confrontation franche d’idées')],
          ['la convivialité égalitaire', b('friendly egalitarian rapport (Québec)', 'proximité chaleureuse et simple')],
          ['la déférence relationnelle', b('respectful courtesy toward elders (Africa)', 'égards dus au rang et à l’âge')],
        ],
      ),
      dlg(
        b('Kick-off call: Paris, Montréal & Abidjan', 'Appel de lancement : Paris, Montréal et Abidjan'),
        b('Nadia (Paris) leads a first project call with Marc (Montréal) and Moussa (Abidjan).', 'Nadia (Paris) anime une première réunion avec Marc (Montréal) et Moussa (Abidjan).'),
        [['Marc / Moussa', 'm'], ['Nadia (vous)', 'f']],
        [
          [0, 'Bonjour Nadia ! Ici Marc à Montréal, il fait moins dix mais le café est chaud ! Et bonjour Moussa !', 'Hello Nadia! Marc here in Montréal, minus ten outside but coffee is hot! And hello Moussa!'],
          [1, {
            options: [
              'Bonjour Marc, bonjour Moussa ! Ravi de vous retrouver. Moussa, comment s’est passée votre semaine à Abidjan avant qu’on démarre ?',
              'Bonjour. On n’a pas le temps de parler météo, passez directement à la diapo 3.',
              'Salut les gars, taisez-vous deux secondes que je lise mes notes.',
            ],
            explain: b('Matching Marc’s warmth and checking in briefly with Moussa builds trust across all three sites.', 'Répondre à la chaleur de Marc et saluer Moussa avec attention soude immédiatement l’équipe.'),
          }],
          [0, 'Merci Nadia, tout va très bien ici à Abidjan ! Marc, tu veux bien qu’on commence par le calendrier ?', 'Thanks Nadia, all goes well here in Abidjan! Marc, shall we start with the timeline?'],
          [1, {
            options: [
              'Parfait. Je vous propose de valider ensemble l’ordre du jour, puis chacun réagira sur les délais.',
              'Non, Paris décide du calendrier, vous n’avez qu’à suivre.',
              'Vous êtes déjà en retard, donc il n’y a rien à valider.',
            ],
            explain: b('Inviting reactions together respects both consensus and explicit validation.', 'Proposer de valider ensemble l’ordre du jour respecte consensus et clarté.'),
          }],
        ],
      ),
    ],
    [
      b('Tu vs vous reflects cultural norms, not competence or respect.', 'Tutoiement et vouvoiement reflètent des codes culturels, pas le niveau de compétence.'),
      b('A brief relational check-in builds trust in Africa and Québec; concise structure reassures Swiss and French teams.', 'Un court sas relationnel crée la confiance ; une structure claire rassure.'),
      b('Recognise implicit expectations (« le non-dit ») before judging a colleague’s intent.', 'Identifiez les attentes implicites (« le non-dit ») avant d’interpréter une réaction.'),
    ],
    [
      ['le non-dit', b('unspoken implication', 'ce qui est sous-entendu')],
      ['entrer dans le vif du sujet', b('to get to the point', 'aborder le cœur du dossier')],
      ['la collégialité', b('collegiality', 'décision partagée')],
      ['ménager la susceptibilité', b('to spare feelings', 'éviter de froisser')],
    ],
  ),

  lesson(
    C,
    2,
    ['feedback-and-disagreement-styles', 'retour-et-desaccord-interculturels'],
    b('Feedback, hierarchy and polite disagreement', 'Retours, hiérarchie et désaccord constructif'),
    b('Decode indirect refusal, adjust corrective feedback and prevent cross-border friction.', 'Décrypter le refus implicite, ajuster un retour critique et prévenir les frictions.'),
    [
      b('Spot indirect « no » signals vs direct French critique', 'Repérer un « non » implicite face à une critique directe'),
      b('Deliver constructive feedback without offending consensus cultures', 'Formuler un retour critique sans heurter les cultures du consensus'),
      b('Read between the lines of cross-border emails and chats', 'Lire entre les lignes d’un fil de discussion interculturel'),
    ],
    13,
    [
      card(
        b('How cultures signal « no » and give feedback', 'Dire « non » et faire un retour selon les contextes'),
        b(
          'In France, **« Il y a un vrai souci sur la méthode »** often attacks the *idea*, not the person—yet Québec, Belgian or African colleagues may hear it as harsh personal criticism. Conversely, **« C’est intéressant, on va regarder comment intégrer cela »** in Montréal or **« On va voir ce qu’on peut faire »** in Dakar can politely mean **no**. Always pair clarity with psychological safety (**préserver la face**).',
          'En France, **« Il y a un vrai souci sur la méthode »** vise *l’idée*, pas la personne ; pourtant, au Québec, en Belgique ou en Afrique, ce ton peut être vécu comme une attaque sèche. À l’inverse, **« C’est intéressant, on va regarder ça »** ou **« On va voir ce qu’on peut faire »** peut masquer un refus poli. Alliez clarté factuelle et respect de l’interlocuteur (**préserver la face**).',
        ),
        {
          ex: [
            ['La proposition est stimulante ; toutefois, deux contraintes budgétaires nous freinent.', 'The proposal is stimulating; however, two budget constraints hold us back.'],
            ['Ce que j’apprécie dans ton dossier, c’est la rigueur ; voici le point à ajuster ensemble.', 'What I appreciate in your file is its rigour; here is the point to adjust together.'],
          ],
        },
      ),
      trap(
        b('Misreading French bluntness or Québec softening', 'Ne confondez pas franchise française et adoucissement'),
        b(
          'Do not interpret a Belgian or Québec colleague’s **« Ce serait peut-être plus simple de… »** as mere hesitation—it is often a firm counter-proposal wrapped in diplomacy. Likewise, do not read a Parisian’s **« Non, ça ne tient pas »** as hostility toward you personally: challenge the argument calmly with facts.',
          'Ne prenez pas un **« Ce serait peut-être plus simple de… »** belge ou québécois pour de l’hésitation : c’est souvent une contre-proposition ferme mais courtoise. Et ne voyez pas un **« Non, ça ne tient pas »** parisien comme une attaque personnelle.',
        ),
      ),
      mc(
        b('A French lead tells a Montréal developer: « Ce module est mal pensé, il faut tout refaire. » What is the cleanest B2 bridge?', 'Un chef de projet français dit à un développeur montréalais : « Ce module est mal pensé, il faut tout refaire. » Quelle reformulation préserve efficacité et relation ?'),
        [
          'La base du module est solide ; en revanche, deux parcours posent un blocage utilisateur qu’on doit reprendre ensemble.',
          'Ton code est nul, recommande depuis zéro sans discuter.',
          'C’est parfait, ne change rien même si ça plante chez le client.',
          'Les Québécois sont trop sensibles, tu dois t’habituer à Paris.',
        ],
        {
          explain: b('Starting with what works and targeting specific user blockers combines French precision with Québec collaboration.', 'Valoriser la base solide et cibler le blocage précis concilie rigueur et coopération.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Internal project thread: Lyon – Geneva – Lomé', 'Fil interne : Lyon – Genève – Lomé'),
          text: 'De : Claire (Lyon)\nÀ : Équipe produit\n\nMerci pour la maquette ! Honnêtement, l’écran d’accueil est trop chargé et le tunnel d’inscription ne marchera jamais tel quel. Modifiez tout ça pour jeudi.\n\n---\nRéponse de Thomas (Genève) :\nMerci Claire pour ce retour franc. Nous comprenons l’enjeu de simplicité. Avant de tout refondre, Kossi (Lomé) et moi proposons de tester deux variantes allégées sur trois critères précis d’ici vendredi, afin de garder ce qui a déjà convaincu nos utilisateurs locaux.',
        },
        b('How does Thomas (Geneva) defuse Claire’s blunt feedback while staying productive?', 'Comment Thomas (Genève) désamorce-t-il la sécheresse du retour de Claire tout en restant efficace ?'),
        [
          b('He acknowledges the core goal, rejects a full teardown politely, and proposes a targeted test with Kossi', 'Il valide l’objectif de simplicité, évite la refonte totale et propose un test ciblé avec Kossi'),
          b('He refuses any modification and accuses Claire of disrespect', 'Il refuse tout changement et accuse Claire d’impolitesse'),
          b('He asks Kossi to stop working on local users', 'Il demande à Kossi d’ignorer les utilisateurs locaux'),
          b('He deletes the homepage immediately without discussion', 'Il supprime la page d’accueil sans concertation'),
        ],
      ),
      sort(
        b('Sort into Explicit French critique or Diplomatic hedge.', 'Classez : critique directe ou formulation nuancée.'),
        [b('Explicit / blunt', 'Critique directe'), b('Diplomatic / hedged', 'Nuance diplomatique')],
        [
          ['Ce calendrier est irréaliste tel qu’il est présenté.', 0],
          ['Ce serait peut-être utile de revoir deux jalons ensemble.', 1],
          ['Cette hypothèse ne résiste pas aux chiffres.', 0],
          ['Nous apprécions l’élan, sous réserve de vérifier la charge.', 1],
          ['L’architecture actuelle bloque la mise en production.', 0],
        ],
      ),
      gap(
        P.complete,
        'Pour préserver la ___ de chacun lors d’un désaccord, critiquez l’___ plutôt que la personne et proposez une piste ___.',
        [['face'], ['argument'], ['concrète']],
        {
          choices: [
            ['face', 'tête', 'voix'],
            ['argument', 'collègue', 'bureau'],
            ['concrète', 'abstraite', 'secrète'],
          ],
          explain: b('Préserver la face = save face; critique the argument and offer a concrete path forward.', 'Préserver la face évite l’humiliation publique ; on discute l’argument sur des bases concrètes.'),
        },
      ),
      ord(
        P.order,
        'Votre analyse est solide, mais il nous faut ajuster deux points ensemble.',
        {
          tr: b('Your analysis is solid, but we need to adjust two points together.', 'Votre analyse est solide, mais il faut ajuster deux points ensemble.'),
          extra: ['jamais'],
          explain: b('Balance positive recognition with collaborative adjustment.', 'Associer reconnaissance et ajustement collectif évite la crispation.'),
        },
      ),
      dlg(
        b('Resolving an unspoken refusal', 'Lever un refus implicite'),
        b('Julie (Brussels) noticed Amadou (Dakar) seemed hesitant about a tight Saturday deployment.', 'Julie (Bruxelles) sent qu’Amadou (Dakar) hésite sur une mise en ligne samedi.'),
        [['Amadou', 'm'], ['Julie (vous)', 'f']],
        [
          [0, 'Oui, samedi, on va voir comment on peut s’organiser avec l’équipe locale…', 'Yes, Saturday, we will see how we can organise with the local team…'],
          [1, {
            options: [
              'Amadou, je sens une hésitation sur samedi : y a-t-il une contrainte de terrain ou familiale qu’on n’a pas prise en compte ?',
              'Super, donc tu as dit oui pour samedi à 8 h pile !',
              'Pourquoi tu ne dis jamais clairement non ?',
            ],
            explain: b('Gently checking for an unstated constraint invites honest dialogue without forcing an awkward confrontation.', 'Questionner doucement une contrainte non dite permet un échange sincère sans brusquer.'),
          }],
          [0, 'Merci de demander, Julie. Samedi matin, deux techniciens ont une cérémonie familiale ; en revanche, lundi dès 7 h nous sommes au complet.', 'Thank you for asking, Julie. Saturday morning two technicians have a family ceremony; however, Monday from 7 a.m. we are fully staffed.'],
          [1, {
            options: [
              'C’est parfait, décalons à lundi 7 h pour travailler sereinement avec toute l’équipe.',
              'La famille passe après le projet, faites un effort.',
              'Dans ce cas on annule tout le projet.',
            ],
            explain: b('Adjusting to Monday 7 a.m. honours local commitments while keeping the rollout strong.', 'Décaler à lundi 7 h respecte les réalités locales tout en sécurisant le lancement.'),
          }],
        ],
      ),
    ],
    [
      b('French debate targets ideas; diplomatic cultures protect harmony first.', 'Le débat français vise les idées ; les cultures du consensus protègent d’abord la relation.'),
      b('Listen for soft refusals (« on va voir », « c’est intéressant ») and check constraints tactfully.', 'Repérez les refus adoucis et vérifiez les contraintes réelles avec tact.'),
      b('Pair directness with recognition of effort to preserve trust (« préserver la face »).', 'Alliez clarté et reconnaissance du travail pour préserver la face.'),
    ],
    [
      ['préserver la face', b('to save face', 'éviter l’embarras public')],
      ['le biais culturel', b('cultural bias', 'interprétation liée à sa culture')],
      ['la contre-proposition', b('counter-proposal', 'solution alternative')],
      ['la crispation', b('tension, defensiveness', 'blocage relationnel')],
    ],
  ),

  lesson(
    C,
    3,
    ['aligning-multicultural-projects', 'aligner-un-projet-multiculturel'],
    b('Aligning rules, meetings and project charters', 'Règles communes, réunions et charte d’équipe'),
    b('Turn unspoken cultural assumptions into shared working agreements and write a clear team memo.', 'Transformer les implicites en règles communes et rédiger un cadrage d’équipe.'),
    [
      b('Make implicit norms explicit (deadlines, response times, silence)', 'Expliciter délais, réactivité et sens du silence en réunion'),
      b('Moderate multilingual or multi-accent Francophone meetings smoothly', 'Animer avec équité une réunion entre accents et styles variés'),
      b('Draft a clear cross-cultural working agreement email', 'Rédiger un courriel clair formalisant la charte de fonctionnement'),
    ],
    13,
    [
      card(
        b('Making the implicit explicit', 'Rendre l’implicite explicite'),
        b(
          'High-performing international teams avoid guessing games by setting shared rules (**une charte de fonctionnement**): What does **« au plus vite »** mean in hours? Does silence in a meeting mean **« oui »** (agreement) or **« je réfléchis / je n’ose pas interrompre »**? Which terms differ across regions (**courriel** vs **mail**, **fin de semaine** vs **week-end**, **nonante** vs **quatre-vingt-dix**, **cellulaire** vs **portable**)?',
          'Une équipe internationale performante fixe une **charte de fonctionnement** claire : combien d’heures signifie **« au plus vite »** ? Le silence en réunion vaut-il **« accord »** ou **« réserve polie »** ? On clarifie aussi le lexique commun (**courriel / mail**, **cellulaire / portable**, **fin de semaine / week-end**) pour éviter toute ambiguïté.',
        ),
        {
          ex: [
            ['Dans notre équipe, silence ne veut pas dire accord : je fais toujours un tour de table.', 'In our team, silence does not mean agreement: I always do a roundtable check.'],
            ['Merci de préciser une heure exacte et le fuseau horaire pour chaque échéance.', 'Please specify an exact time and time zone for every deadline.'],
          ],
        },
      ),
      tip(
        b('Tour de table & written recap', 'Tour de table et compte rendu écrit'),
        b(
          'Fast Parisian interruptions can silence thoughtful Swiss, Belgian or African colleagues. Use a structured **tour de table** (« Qu’en pense-t-on côté Genève ? ») and send a concise written recap (**relevé de décisions**) stating *who does what by when* (**qui fait quoi pour quand**).',
          'Les prises de parole rapides peuvent couper l’élan de collègues plus posés. Pratiquez le **tour de table** (« Quel est votre avis à Genève ? ») et envoyez un **relevé de décisions** précisant clairement *qui fait quoi pour quand*.',
        ),
      ),
      flash(
        b('Team alignment toolkit', 'Outils d’alignement d’équipe'),
        [
          ['le tour de table', b('round-the-table check-in', 'prise de parole de chaque participant')],
          ['le relevé de décisions', b('action-item summary / minutes', 'synthèse écrite des engagements')],
          ['le fuseau horaire', b('time zone', 'décalage horaire d’une région')],
          ['lever une ambiguïté', b('to clear up an ambiguity', 'dissiper un doute')],
          ['la charte de fonctionnement', b('team working charter', 'règles communes d’équipe')],
        ],
      ),
      mc(
        P.best,
        [
          'Pour éviter toute confusion entre nos trois bureaux, précisons désormais chaque échéance avec l’heure exacte et le fuseau horaire (CET ou EST).',
          'Chacun sait bien à quelle heure il doit travailler dans son propre pays.',
          'Merci de deviner si « demain matin » veut dire heure de Paris ou de Montréal.',
          'Les retards viennent forcément d’un manque de motivation des équipes distantes.',
        ],
        {
          fr: 'Comment prévenir les erreurs de planning entre Paris, Montréal et Dakar ?',
          explain: b('Explicitly naming hour + time zone removes cultural and logistical guesswork.', 'Indiquer l’heure exacte et le fuseau horaire supprime toute ambiguïté.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le courriel (QC / officiel)', b('email (le mail in France)', 'courrier électronique')],
          ['le cellulaire (QC) / GSM (BE)', b('mobile phone (le portable in France)', 'téléphone mobile')],
          ['nonante (BE / CH)', b('ninety (quatre-vingt-dix in France)', 'nombre 90')],
          ['faire un tour de table', b('invite each member to speak in turn', 'donner la parole à chacun')],
          ['qui fait quoi pour quand', b('who owns what by when', 'répartition claire des actions')],
        ],
      ),
      gap(
        P.complete,
        'Afin de ___ toute ambiguïté après nos réunions, nous diffusons un ___ de décisions précisant chaque ___ et son fuseau horaire.',
        [['lever'], ['relevé'], ['échéance']],
        {
          choices: [
            ['lever', 'créer', 'cacher'],
            ['relevé', 'discours', 'bruit'],
            ['échéance', 'pause', 'rumeur'],
          ],
          explain: b('Lever une ambiguïté = clear up ambiguity; relevé de décisions = action summary; échéance = deadline.', 'On lève une ambiguïté grâce à un relevé de décisions daté et précis.'),
        },
      ),
      ord(
        P.order,
        'Merci de confirmer votre accord par écrit avant mardi midi, heure de Montréal.',
        {
          tr: b('Please confirm your agreement in writing before Tuesday noon, Montréal time.', 'Merci de confirmer votre accord par écrit avant mardi midi, heure de Montréal.'),
          extra: ['hier'],
          explain: b('Specifying written confirmation + day + time + city avoids silent assumptions.', 'Demander une confirmation écrite avec heure et ville sécurise l’alignement.'),
        },
      ),
      write(
        b('Cross-cultural team charter email', 'Courriel de cadrage d’équipe interculturelle'),
        b('Write a team alignment email (75–115 words) to your colleagues in Paris, Montréal and Dakar: propose 3 shared working rules (time zones on deadlines, round-the-table check-ins so quieter voices are heard, and a written action summary after each call) in a warm yet structured B2 tone.', 'Rédigez un courriel de cadrage (75–115 mots) pour vos collègues de Paris, Montréal et Dakar : proposez 3 règles simples (fuseau horaire indiqué, tour de table systématique en réunion et relevé de décisions écrit) dans un ton B2 chaleureux et structuré.'),
        75,
        115,
        [
          b('Warm opening acknowledging all three cities', 'Ouverture chaleureuse saluant les trois équipes'),
          b('Three clear alignment rules (time zones, tour de table, written recap)', 'Trois règles précises (fuseaux, tour de table, relevé écrit)'),
          b('Collaborative invitation for feedback', 'Invitation ouverte aux ajustements'),
        ],
        'Bonjour à toute l’équipe entre Paris, Montréal et Dakar,\n\nPour fluidifier notre collaboration dès cette semaine, je vous propose trois repères simples. D’abord, précisons toujours l’heure et le fuseau horaire sur chaque échéance afin d’éviter tout quiproquo. Ensuite, j’animerai nos réunions avec un court tour de table pour que chacun puisse réagir librement, sans pression. Enfin, un relevé de décisions écrit résumera qui fait quoi pour quand après chaque appel.\n\nN’hésitez pas à partager vos idées pour enrichir cette charte commune !\n\nBien cordialement,\nCamille',
      ),
    ],
    [
      b('Write out expectations (« qui fait quoi pour quand », time zones) instead of relying on guesswork.', 'Formalisez les attentes (fuseaux horaires, délais, responsabilités) sans vous fier au sous-entendu.'),
      b('Use a structured tour de table so every region contributes equally.', 'Utilisez un tour de table pour donner voix à tous les styles de communication.'),
      b('Know key regional vocabulary variants (courriel, nonante, cellulaire) without insisting on one standard.', 'Connaissez les variantes régionales courantes avec souplesse et respect.'),
    ],
    [
      ['le tour de table', b('roundtable check', 'prise de parole de chacun')],
      ['le relevé de décisions', b('written action summary', 'compte rendu synthétique')],
      ['lever une ambiguïté', b('to clear up ambiguity', 'clarifier un doute')],
      ['le quiproquo', b('misunderstanding', 'confusion entre deux personnes')],
    ],
  ),
];

export default lessons;

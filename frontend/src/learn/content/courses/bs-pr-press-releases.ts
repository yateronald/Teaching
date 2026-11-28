import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In French-speaking media, vague corporate buzzwords sink a story while crisp structure and calibrated phrasing win headlines. At C1, public relations demands mastering the inverted-pyramid press release, sharp talking points, live interview bridging and calm crisis responses without falling into hollow spin. Train on authentic French press releases, media interviews and crisis statements.',
    'Dans les médias francophones, le jargon creux nuit à la crédibilité tandis qu’une structure nette et un propos maîtrisé emportent l’adhésion. Au niveau C1, les relations presse exigent de rédiger un communiqué en pyramide inversée, de préparer ses éléments de langage, de gérer les questions incisives en direct et d’éviter la langue de bois.',
  ),
  outcomes: [
    b('Structure a punchy French press release (titre, chapô, corps, citation, à propos)', 'Structurer un communiqué de presse percutant (titre, chapô, corps, citation, à propos)'),
    b('Prepare persuasive key messages and bridge smoothly in live interviews', 'Préparer ses éléments de langage et utiliser les techniques de pivot en direct'),
    b('Avoid off-the-record traps and hollow corporate spin (langue de bois)', 'Éviter les pièges du « off » et l’écueil de la langue de bois'),
    b('Draft a C1 press release or crisis holding statement under pressure', 'Rédiger un communiqué ou une mise au point de crise de niveau C1'),
  ],
};

const C = 'bs-pr-press-releases';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['press-release-architecture', 'architecture-du-communique-de-presse'],
    b('Anatomy of a French press release', 'Anatomie d’un communiqué de presse'),
    b('Master the inverted pyramid, sharp headlines, chapô leads and quotable executive citations.', 'Maîtriser pyramide inversée, accroche, chapô et citations crédibles.'),
    [
      b('Apply the 5W inverted pyramid so journalists grasp the angle in ten seconds', 'Appliquer la pyramide inversée (5W) dès les premières lignes'),
      b('Write factual headlines and a crisp chapô instead of promotional hype', 'Rédiger un titre factuel et un chapô dense sans emphase publicitaire'),
      b('Frame executive quotes and « À propos » boilerplate accurately', 'Formuler une citation crédible et un bloc « À propos » sobre'),
    ],
    13,
    [
      card(
        b('The inverted pyramid in French PR', 'La pyramide inversée en relations presse'),
        b(
          'A French newsroom scans a **communiqué de presse** in seconds. Lead with the **mention « COMMUNIQUÉ DE PRESSE »**, a **dateline** (*À Lyon, le 14 octobre 2026*), a **titre informatif** (never a slogan!), a **chapô** answering *Qui ? Quoi ? Où ? Quand ? Pourquoi ?*, then factual proof points (**corps**), a human **citation** from leadership, **« À propos de… »**, and **Contact presse**.',
          'Une rédaction parcourt un **communiqué de presse** en quelques secondes. Placez la mention **COMMUNIQUÉ DE PRESSE**, la **datation** (*À Lyon, le 14 octobre 2026*), un **titre informatif** (jamais publicitaire), un **chapô** répondant aux *5 questions clés*, le **corps factuel**, une **citation** incarnée, le bloc **À propos de…** et le **contact presse**.',
        ),
        {
          table: {
            head: [b('Section', 'Rubrique'), b('Role', 'Fonction'), b('Avoid', 'À éviter')],
            rows: [
              [b('Titre / accroche', 'Titre'), b('Factual news hook with verb or nominal precision', 'Fait majeur chiffré ou précis'), b('Slogans (« Une révolution incroyable ! »)', 'Superlatifs publicitaires')],
              [b('Le chapô', 'Le chapô'), b('2–3 lines summarising the core announcement', 'Synthèse de l’annonce en 2–3 lignes'), b('Burying the news in paragraph 4', 'Noyer l’information en bas de page')],
              [b('La citation', 'La citation'), b('Vision, stake or human commitment', 'Sens stratégique ou engagement humain'), b('Repeating raw figures already in paragraph 1', 'Répéter les chiffres du premier paragraphe')],
              [b('À propos / Contact', 'À propos / Contact'), b('Company profile + direct journalist phone/email', 'Identité brève + ligne directe presse'), b('Generic info@ mailbox with no name', 'Adresse générique sans nom')],
            ],
          },
          ex: [
            ['Verdis Énergie lève 18 millions d’euros pour déployer trente stations hydrogène en Rhône-Alpes.', 'Verdis Énergie raises €18M to deploy thirty hydrogen stations across Rhône-Alpes.'],
          ],
        },
      ),
      tip(
        b('Under embargo vs immediate release', 'Sous embargo ou pour diffusion immédiate'),
        b(
          'Mark **« POUR DIFFUSION IMMÉDIATE »** at the top when journalists may publish at once, or **« SOUS EMBARGO JUSQU’AU [date, heure] »** only when a trusted outlet agrees beforehand. Never write « urgent » in an email subject line without genuine breaking news.',
          'Indiquez **« POUR DIFFUSION IMMÉDIATE »** pour une publication libre, ou **« SOUS EMBARGO JUSQU’AU… »** uniquement si l’embargo a été convenu avec la rédaction. Bannissez les objets d’envoi alarmistes sans véritable actualité chaude.',
        ),
      ),
      flash(
        b('Newsroom & PR terminology', 'Lexique des relations presse'),
        [
          ['le chapô', b('opening summary paragraph below the headline', 'paragraphe d’accroche résumant l’essentiel')],
          ['la pyramide inversée', b('putting the key news first, details later', 'hiérarchie de l’info du plus important au secondaire')],
          ['la retombée presse', b('media coverage / press pickup', 'article ou sujet obtenu suite au communiqué')],
          ['le dossier de presse', b('comprehensive press kit', 'document complet remis aux journalistes')],
          ['sous embargo', b('embargoed until a specified release time', 'publication interdite avant l’heure fixée')],
        ],
      ),
      doc(
        {
          look: 'article',
          title: b('Draft press release excerpt', 'Extrait de communiqué de presse'),
          text: 'POUR DIFFUSION IMMÉDIATE — À Nantes, le 3 mars 2026\n\nMerLibre inaugure à Saint-Nazaire la première unité française de recyclage de voiles nautiques en série.\n\nL’entreprise nantaise MerLibre ouvre aujourd’hui un atelier de 2 400 m² capable de transformer 180 tonnes de voiles usagées par an en textiles techniques, créant 22 emplois industriels locaux dès le premier semestre.\n\n« Chaque année, des milliers de mètres carrés de toile haute performance finissaient enfouis : nous leur offrons une seconde vie industrielle », souligne Claire Bénard, présidente de MerLibre.',
        },
        b('Why does Claire Bénard’s quote work well for a journalist?', 'Pourquoi la citation de Claire Bénard est-elle pertinente pour un journaliste ?'),
        [
          b('It adds meaning and context (avoiding landfill waste) rather than repeating the 2,400 m² figure', 'Elle apporte du sens et un enjeu concret (éviter l’enfouissement) sans répéter les chiffres techniques'),
          b('It lists every product price and technical specification', 'Elle énumère tous les tarifs et fiches techniques'),
          b('It attacks competitors by name', 'Elle attaque nommément les concurrents'),
          b('It uses vague slogans without concrete stakes', 'Elle aligne des slogans sans lien avec le secteur'),
        ],
      ),
      sort(
        b('Sort into Newsroom-grade headline or Promotional hype to cut.', 'Classez : titre journalistique crédible ou emphase publicitaire à supprimer.'),
        [b('Newsroom-grade (factual)', 'Informatif et crédible'), b('Promotional hype (cut)', 'Publicitaire (à bannir)')],
        [
          ['Kéolis et Solaris signent un contrat de 40 bus électriques à Bordeaux', 0],
          ['Découvrez notre révolution technologique sans précédent sur le marché !', 1],
          ['L’observatoire publie les chiffres 2026 de l’emploi industriel en Wallonie', 0],
          ['Le meilleur outil du monde enfin accessible à tous nos chers clients !', 1],
          ['Trois hôpitaux romands déploient une plateforme de suivi post-opératoire', 0],
        ],
      ),
      gap(
        P.complete,
        'En relations presse, la ___ inversée impose de livrer l’essentiel dès le ___, avant d’apporter une ___ incarnée par la direction.',
        [['pyramide'], ['chapô'], ['citation']],
        {
          choices: [
            ['pyramide', 'colonne', 'courbe'],
            ['chapô', 'pied', 'titre'],
            ['citation', 'facture', 'rumeur'],
          ],
          explain: b('La pyramide inversée places the core facts in the chapô, followed by an executive citation.', 'La pyramide inversée concentre l’information clé dans le chapô avant la citation.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’accroche', b('attention-grabbing opening hook', 'première phrase qui capte l’attention')],
          ['la ligne éditoriale', b('media outlet’s editorial focus', 'orientation thématique d’un média')],
          ['le marronnier', b('predictable seasonal news topic', 'sujet récurrent lié au calendrier')],
          ['la reprise média', b('article/clip picking up the story', 'publication reprenant l’annonce')],
          ['le porte-parole', b('designated spokesperson', 'voix officielle de l’organisation')],
        ],
      ),
      mc(
        b('Which closing line is indispensable at the bottom of a French press release?', 'Quel élément final est indispensable au bas d’un communiqué de presse français ?'),
        [
          'Un bloc « À propos » concis suivi des coordonnées directes (nom, téléphone, courriel) du contact presse',
          'Une annexe juridique de douze pages en petits caractères',
          'Une invitation à acheter le produit avec un code promotionnel',
          'Une liste exhaustive de tous les salariés de l’entreprise',
        ],
        {
          explain: b('Journalists on tight deadlines need immediate contact details for interviews or verification.', 'Les journalistes en bouclage ont besoin d’un contact presse direct et joignable.'),
        },
      ),
    ],
    [
      b('Apply the inverted pyramid: Who, What, Where, When, Why right in the chapô.', 'Appliquez la pyramide inversée : l’essentiel dès le titre et le chapô.'),
      b('Ban promotional adjectives (« révolutionnaire », « unique ») in favour of verifiable figures.', 'Remplacez les superlatifs publicitaires par des faits chiffrés vérifiables.'),
      b('Use executive quotes to convey vision and stakes, not repeat bullet stats.', 'Réservez la citation à l’enjeu humain ou stratégique.'),
    ],
    [
      ['le chapô', b('lead paragraph', 'résumé d’ouverture')],
      ['la retombée presse', b('press coverage', 'publication obtenue')],
      ['sous embargo', b('under embargo', 'avant levée officielle')],
      ['le porte-parole', b('spokesperson', 'représentant média')],
    ],
  ),

  lesson(
    C,
    2,
    ['key-messages-and-bridging', 'elements-de-langage-et-pivots'],
    b('Key messages, bridging and live interviews', 'Éléments de langage, pivots et direct'),
    b('Deliver key messages naturally, handle tough media traps and pivot cleanly on air.', 'Formuler des messages clés naturels, déjouer les pièges et pivoter en direct.'),
    [
      b('Craft concise key messages free of wooden jargon (langue de bois)', 'Construire des éléments de langage vivants sans langue de bois'),
      b('Use bridging phrases (« Ce qu’il faut retenir, c’est que… ») without dodging', 'Maîtriser les formules de pivot sans donner l’impression de fuir'),
      b('Handle hostile presuppositions and off-the-record risks', 'Déjouer les questions tendancieuses et les pièges du « off »'),
    ],
    13,
    [
      card(
        b('Talking points without « langue de bois »', 'Éléments de langage sans langue de bois'),
        b(
          'Preparing **éléments de langage** means distilling 2–3 concrete **messages clés** backed by an example (**preuve par l’exemple**)—not memorising robotic jargon. When a journalist pushes a loaded premise, use the **A-B-C bridge**: **Accuser réception** (*C’est une question légitime*), **Bifurquer / pivoter** (*Ce qui est déterminant aujourd’hui, c’est…*), and **Concrétiser** with one crisp fact.',
          'Préparer ses **éléments de langage**, c’est retenir 2 ou 3 **messages clés** étayés par un exemple concret — jamais un jargon figé. Face à une question piège, utilisez la technique du **pivot** : **reconnaître le point** (*Votre interrogation est légitime*), **recentrer** (*L’enjeu central reste toutefois…*) et **illustrer par un fait**.',
        ),
        {
          ex: [
            ['Je comprends votre inquiétude sur les délais ; concrètement, trois sites sont déjà livrés ce mois-ci.', 'I understand your concern about timelines; concretely, three sites are already delivered this month.'],
            ['Je ne commenterai pas les rumeurs, mais voici les chiffres audités dont nous disposons.', 'I will not comment on rumours, but here are the audited figures we have.'],
          ],
        },
      ),
      trap(
        b('The trap of « Sans commentaire » and « En off »', 'Les pièges du « Sans commentaire » et du « off »'),
        b(
          'Saying **« Sans commentaire »** sounds like an admission of guilt on French TV or radio; prefer **« À ce stade de la procédure, je ne peux divulguer… ; en revanche, je peux vous confirmer que… »**. And remember: in an open studio or corridor, nothing is truly **« en off »** unless agreed explicitly beforehand.',
          'Répondre **« Sans commentaire »** sonne comme un aveu à l’antenne ; préférez **« À ce stade, je ne peux détailler ce point ; en revanche, je confirme que… »**. Par ailleurs, ne considérez jamais un échange comme **« en off »** sans accord explicite et préalable.',
        ),
      ),
      flash(
        b('Media training essentials', 'Réflexes de média-training'),
        [
          ['les éléments de langage', b('key talking points', 'messages préparés en amont')],
          ['la langue de bois', b('evasive corporate/political spin', 'discours creux qui élude les questions')],
          ['botter en touche', b('to dodge / evade a question', 'esquiver une question gênante')],
          ['la question tendancieuse', b('leading or loaded question', 'question orientée contenant un piège')],
          ['le droit de réponse', b('formal right of reply', 'rectification officielle dans un média')],
        ],
      ),
      mc(
        b('A reporter asks: « Pourquoi cachez-vous l’échec de votre filiale belge ? » Which reply rejects the false premise calmly and bridges cleanly?', 'Un journaliste demande : « Pourquoi cachez-vous l’échec de votre filiale belge ? » Quelle réponse récuse calmement le présupposé sans s’emporter ?'),
        [
          'Il n’y a aucune dissimulation : nos comptes belges sont publics. La réalité est une réorganisation ciblée qui a déjà préservé 85 % des postes.',
          'Votre question est scandaleuse et malhonnête, je quitte ce plateau !',
          'Sans commentaire, passez à la question suivante.',
          'Nous sommes dans une dynamique de synergie transversale agile à fort potentiel.',
        ],
        {
          explain: b('Correcting the premise calmly with public evidence + positive concrete fact beats anger or empty buzzwords.', 'Réfuter calmement le présupposé avec un fait vérifiable évite colère et langue de bois.'),
        },
      ),
      sort(
        b('Sort into Effective bridge or Empty spin (langue de bois).', 'Classez : pivot constructif ou langue de bois à éviter.'),
        [b('Effective factual bridge', 'Pivot factuel crédible'), b('Empty spin / dodge', 'Langue de bois / esquive')],
        [
          ['C’est une vraie question : voici nos trois mesures concrètes dès juin.', 0],
          ['Nous déployons une approche holistique à valeur ajoutée globale.', 1],
          ['Je ne peux chiffrer l’issue de l’appel d’offres, mais le calendrier reste maintenu.', 0],
          ['Sans commentaire sur ce dossier.', 1],
          ['Ce retard s’explique par un fournisseur défaillant ; un second partenaire est déjà actif.', 0],
        ],
      ),
      gap(
        P.complete,
        'Plutôt que de ___ en touche avec un « sans commentaire », reconnaissez la question puis ___ sur un fait vérifiable sans céder à la ___ de bois.',
        [['botter'], ['pivotez'], ['langue']],
        {
          choices: [
            ['botter', 'courir', 'frapper'],
            ['pivotez', 'dormez', 'riez'],
            ['langue', 'bouche', 'voix'],
          ],
          explain: b('Botter en touche = dodge; pivoter = bridge; langue de bois = hollow spin.', 'On évite de botter en touche : on pivote vers un fait concret sans langue de bois.'),
        },
      ),
      ord(
        P.order,
        'Ce qui compte pour nos usagers aujourd’hui, c’est la continuité du service.',
        {
          tr: b('What matters for our users today is continuity of service.', 'Ce qui compte pour nos usagers aujourd’hui, c’est la continuité du service.'),
          extra: ['jamais'],
          explain: b('Cleft bridging phrase « Ce qui compte…, c’est… » refocuses live interviews decisively.', 'La structure clivée « Ce qui compte…, c’est… » recentre efficacement le propos.'),
        },
      ),
      dlg(
        b('Live morning radio interview', 'Interview matinale en direct'),
        b('A radio host presses you on an industrial site delay.', 'Un animateur radio vous interroge sur le retard d’un chantier industriel.'),
        [['Journaliste', 'm'], ['Vous (porte-parole)', 'f']],
        [
          [0, 'Vous aviez promis une ouverture en avril, nous sommes en juin et les grilles restent closes. Vous avez sous-estimé le chantier ?', 'You promised an April opening, it is June and the gates remain shut. Did you underestimate the site?'],
          [1, {
            options: [
              'Vous avez raison de relever ce décalage de huit semaines : un audit de sécurité supplémentaire s’est imposé, et l’ouverture définitive est fixée au 1er juillet.',
              'Non, tout est ouvert dans nos têtes et le projet est un triomphe.',
              'Je n’ai rien à vous dire sur les grilles, changez de sujet.',
            ],
            explain: b('Owning the 8-week shift, naming the safety reason and giving a firm opening date builds credibility.', 'Reconnaître le décalage, en donner la cause légitime et fixer une date crédibilise la parole.'),
          }],
          [0, 'Le 1er juillet, c’est ferme ? Et sans licenciement sur place ?', 'July 1st, is that firm? And with no local layoffs?'],
          [1, {
            options: [
              'Date ferme, et l’ensemble des quarante recrutements annoncés reste intégralement maintenu.',
              'On verra bien selon la météo politique.',
              'En off, je vous avoue qu’on n’en sait rien.',
            ],
            explain: b('A crisp, unambiguous confirmation ends the exchange strongly on air.', 'Une confirmation nette et chiffrée clôt l’entretien sur une note maîtrisée.'),
          }],
        ],
      ),
    ],
    [
      b('Distil 2–3 key messages backed by concrete figures instead of memorising rigid scripts.', 'Préparez 2 ou 3 messages clés étayés par des faits concrets.'),
      b('Never say « Sans commentaire »; explain what you can confirm instead.', 'Bannissez « Sans commentaire » au profit d’une précision cadrée.'),
      b('Bridge naturally with « Ce qui importe aujourd’hui, c’est… » without dodging the core concern.', 'Pivotez avec élégance sans jamais éluder la préoccupation du public.'),
    ],
    [
      ['les éléments de langage', b('talking points', 'messages préparés')],
      ['la langue de bois', b('corporate spin', 'discours creux')],
      ['botter en touche', b('to dodge a question', 'esquiver une question')],
      ['le pivot', b('interview bridge', 'transition maîtrisée')],
    ],
  ),

  lesson(
    C,
    3,
    ['crisis-pr-and-drafting', 'communication-de-crise-et-redaction'],
    b('Crisis communication & drafting a C1 release', 'Communication de crise et rédaction C1'),
    b('Issue calm holding statements, counter inaccuracies proportionally and write a full press release.', 'Publier un communiqué d’attente, exercer un droit de réponse et rédiger un communiqué C1.'),
    [
      b('Draft a timely holding statement (communiqué d’attente) during breaking incidents', 'Rédiger un communiqué d’attente sobre dès l’apparition d’une crise'),
      b('Use the journalistic conditional and precise attribution cleanly', 'Employer le conditionnel journalistique et l’attribution avec rigueur'),
      b('Write a publication-ready C1 press release', 'Rédiger un communiqué de presse complet de niveau C1'),
    ],
    13,
    [
      card(
        b('Crisis PR: speed, empathy and accuracy', 'Communication de crise : réactivité, empathie et rigueur'),
        b(
          'In a crisis, silence creates a vacuum filled by speculation. Issue a **communiqué d’attente** within the hour: 1) Acknowledge the facts known so far without speculation; 2) Express immediate concern for affected people; 3) State what teams/authorities are doing right now; 4) Give the exact time of the next update (**prochain point presse**). Never minimise victims or speculate on unverified causes.',
          'En crise, le silence laisse place aux rumeurs. Publiez vite un **communiqué d’attente** : 1) Constater les faits avérés sans spéculer ; 2) Exprimer une solidarité sincère envers les personnes touchées ; 3) Indiquer les actions engagées ; 4) Annoncer l’heure du **prochain point**. Ne spéculez jamais avant enquête.',
        ),
        {
          ex: [
            ['La priorité absolue va à la sécurité de nos riverains et à l’accompagnement des familles concernées.', 'Absolute priority goes to local residents’ safety and supporting affected families.'],
            ['Une enquête interne et indépendante a été déclenchée dès 9 heures pour établir les causes exactes.', 'An internal and independent inquiry was launched at 9 a.m. to establish the exact causes.'],
          ],
        },
      ),
      culture(
        b('When to exercise a « droit de réponse »', 'Quand exercer un droit de réponse ?'),
        b(
          'Under French media law, a **droit de réponse** lets an organisation correct factual errors published about it, within strict length and tone limits. In practice, PR directors first call the journalist calmly with documentary proof (**mise au point amiable**) before sending a formal notice—saving formal legal steps for serious reputational harm.',
          'Le **droit de réponse** encadre la rectification d’une information inexacte dans un média. En pratique, les directions de communication privilégient d’abord une **mise au point amiable** avec preuves à l’appui avant toute démarche formelle, afin de préserver la relation rédactionnelle.',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Crisis holding statement', 'Communiqué d’attente'),
          text: 'COMMUNIQUÉ DE PRESSE — À Marseille, le 18 novembre à 11 h 30\n\nIncident technique sur le terminal portuaire Sud : aucune victime et périmètre sécurisé.\n\nCe matin à 9 h 15, un départ d’incendie s’est produit dans un entrepôt logistique du terminal Sud. Les secours internes et les marins-pompiers ont maîtrisé le sinistre à 10 h 20. Aucun blessé n’est à déplorer et les mesures environnementales initiales se révèlent conformes aux seuils réglementaires.\n\nUne cellule d’information dédiée aux riverains est ouverte au 04 91 00 00 00. Un nouveau bilan complet sera diffusé à 16 h.',
        },
        b('What makes this holding statement exemplary in crisis PR?', 'Qu’est-ce qui rend ce communiqué d’attente exemplaire en gestion de crise ?'),
        [
          b('It confirms human safety, gives exact times, stays factual and schedules the next update at 4 p.m.', 'Il confirme l’absence de victimes, horodate les faits, reste sobre et annonce le prochain bilan à 16 h'),
          b('It speculates on sabotage before any investigation', 'Il accuse un acte de malveillance sans preuve'),
          b('It promises operations are completely normal within five minutes', 'Il promet un retour à la normale en cinq minutes'),
          b('It hides the incident location and omits a phone line', 'Il masque le lieu exact et ne donne aucun numéro d’accueil'),
        ],
      ),
      mc(
        P.best,
        [
          'Selon les premiers relevés techniques, la fuite aurait été provoquée par une vanne défectueuse ; l’expertise indépendante confirmera ce point vendredi.',
          'C’est la faute évidente de notre sous-traitant qui est totalement incompétent.',
          'Il n’y a absolument eu aucune fuite, les photos sont des montages.',
          'Nous communiquerons uniquement lorsque l’affaire sera oubliée.',
        ],
        {
          fr: 'Comment évoquer une hypothèse technique non encore certifiée dans un communiqué ?',
          explain: b('Attributing the source (« Selon les premiers relevés ») + conditional (« aurait été ») avoids reckless assertion.', 'L’attribution (« Selon… ») associée au conditionnel protège de toute affirmation prématurée.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le communiqué d’attente', b('holding statement issued rapidly', 'texte bref initial en situation de crise')],
          ['la cellule de crise', b('crisis management unit', 'équipe dédiée pilotant l’urgence')],
          ['le bilan chiffré', b('verified figures assessment', 'état des lieux factuel et mesuré')],
          ['la mise au point', b('formal factual clarification', 'rectification sobre d’une erreur')],
          ['le conditionnel journalistique', b('unconfirmed attribution (« aurait été »)', 'marque de prudence sur un fait non vérifié')],
        ],
      ),
      gap(
        P.complete,
        'Dans l’attente des conclusions de l’___, la direction a ouvert une ___ d’écoute pour les riverains et fixé un nouveau ___ presse à 18 h.',
        [['expertise'], ['cellule'], ['point']],
        {
          choices: [
            ['expertise', 'rumeur', 'dispute'],
            ['cellule', 'porte', 'note'],
            ['point', 'silence', 'slogan'],
          ],
          explain: b('Expertise = technical inquiry; cellule d’écoute = helpline unit; point presse = media briefing.', 'L’expertise établit les causes, la cellule accompagne le public et le point presse informe à heure fixe.'),
        },
      ),
      ord(
        P.order,
        'Un nouveau point de situation sera communiqué aux rédactions dès dix-sept heures.',
        {
          tr: b('A further situation update will be sent to newsrooms at 5 p.m.', 'Un nouveau point de situation sera communiqué aux rédactions dès dix-sept heures.'),
          extra: ['jamais'],
          explain: b('Closing crisis notes with a scheduled update stops newsroom speculation.', 'Fixer l’heure du prochain bilan coupe court aux spéculations.'),
        },
      ),
      write(
        b('Draft a C1 press release', 'Rédiger un communiqué de presse C1'),
        b('Write a publication-ready C1 press release (90–135 words) announcing that your group (Élan Urbain) is launching a €12M fund to renovate 40 school cafeterias with local organic sourcing in 2026: include dateline, factual headline, concise chapô answering the 5Ws, one meaningful quote from CEO Marc Delacroix, and a brief « À propos / Contact presse » footer.', 'Rédigez un communiqué de presse C1 prêt à diffuser (90–135 mots) annonçant que le groupe Élan Urbain lance un fonds de 12 M€ pour rénover 40 cantines scolaires en circuits courts bio en 2026 : incluez datation, titre factuel, chapô précis, citation de Marc Delacroix (PDG) et pied de page « À propos / Contact presse ».'),
        90,
        135,
        [
          b('Dateline + factual non-promotional headline', 'Datation + titre informatif sans slogan'),
          b('Sharp chapô covering Who, What, €12M, 40 schools, 2026', 'Chapô répondant aux questions clés (12 M€, 40 cantines, 2026)'),
          b('Meaningful CEO quote + À propos / Contact presse footer', 'Citation porteuse de sens + bloc À propos et contact'),
        ],
        'POUR DIFFUSION IMMÉDIATE — À Lyon, le 12 février 2026\n\nÉlan Urbain déploie un fonds de 12 millions d’euros pour moderniser 40 cantines scolaires en 2026.\n\nLe groupe Élan Urbain lance ce jour un programme doté de 12 millions d’euros afin d’équiper quarante restaurants scolaires en cuisines basse consommation et d’y porter la part de produits biologiques locaux à 65 % dès la rentrée de septembre 2026.\n\n« Offrir une alimentation saine et locale aux élèves suppose d’investir d’abord dans les outils des équipes en cuisine », déclare Marc Delacroix, président d’Élan Urbain.\n\nÀ propos : Élan Urbain accompagne 140 collectivités dans leur transition écologique.\nContact presse : Julie Vasseur — presse@elanurbain.fr',
      ),
    ],
    [
      b('A holding statement wins trust by sharing verified facts, empathy and the exact time of the next update.', 'Un communiqué d’attente rassure par la transparence, l’empathie et un rendez-vous daté.'),
      b('Use the journalistic conditional only for unverified hypotheses, always with clear attribution.', 'Réservez le conditionnel journalistique aux éléments en cours de vérification.'),
      b('Keep every press release tight, factual and immediately usable by a busy newsroom.', 'Rédigez court, factuel et directement exploitable par une rédaction.'),
    ],
    [
      ['le communiqué d’attente', b('holding statement', 'première communication de crise')],
      ['la cellule de crise', b('crisis unit', 'équipe de pilotage d’urgence')],
      ['la mise au point', b('clarification', 'rectification officielle')],
      ['le point presse', b('media briefing', 'rendez-vous d’information')],
    ],
  ),
];

export default lessons;

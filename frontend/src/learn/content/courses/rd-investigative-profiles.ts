import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Long-form French investigative reporting and press portraits rely on cross-checked sources, sharp contrasts, and careful editorial distance. At B2 level, learn to track anonymous testimony, spot what opposing quotes reveal, and read right-of-reply clauses.',
    'Les grandes enquêtes et portraits de la presse française reposent sur le recoupement de sources, les contrastes de caractère et une distance éditoriale précise. Au niveau B2, apprenez à suivre témoignages anonymisés, paroles opposées et droits de réponse.',
  ),
  outcomes: [
    b('Identify journalistic sourcing standards: recoupement, témoignages concordants, and anonymat', 'Repérer les marques de rigueur journalistique : recoupement, témoignages concordants, anonymat'),
    b('Read press portraits built around appearance vs reality and revealing quotes', 'Analyser les portraits fondés sur le contraste entre image publique et réalité'),
    b('Detect editorial framing, implicit tension, and formal right-of-reply responses', 'Décoder le cadrage éditorial, l’implicite et les formulations du droit de réponse'),
    b('Synthesise multi-angle reporting accurately without overstating what sources prove', 'Synthétiser une enquête multi-angles sans exagérer la portée des preuves'),
  ],
};

const PROBE_DOC: Doc = {
  look: 'article',
  title: b('Investigation – Logistics hub under scrutiny', 'Enquête – Un entrepôt sous surveillance'),
  text: 'Pendant six mois, notre rédaction a recoupé factures internes, plannings modifiés et témoignages concordants de quatorze manutentionnaires travaillant pour le groupe NordLog.\n\nPlusieurs salariés s’expriment sous couvert d’anonymat par crainte de représailles : « Les cadences ont doublé avant les fêtes, mais les heures supplémentaires disparaissaient des relevés mensuels. » Deux responsables d’équipe démentent tout système organisé, évoquant « de simples erreurs de saisie informatique ».',
};

const PORTRAIT_DOC: Doc = {
  look: 'article',
  title: b('Portrait – The silent negotiator', 'Portrait – Le médiateur discret'),
  text: 'Dans les couloirs du ministère, on surnomme Marc Delmas « le glacier ». Voix posée, costume gris, agenda verrouillé : l’homme semble imperméable à toute émotion. Pourtant, à rebours de cette façade austère, ses anciens collaborateurs décrivent un négociateur attentif capable de débloquer une crise autour d’un simple café.\n\n« On confond souvent retenue et froideur, confie-t-il en ajustant ses lunettes. Dans mon métier, celui qui hausse le ton a déjà perdu. »',
};

const REPLY_DOC: Doc = {
  look: 'article',
  title: b('Framing & right of reply', 'Mise en perspective et droit de réponse'),
  text: 'L’affaire dépasse le seul cas de la commune de Valclair. Si le maire assure avoir « suivi à la lettre » les procédures d’attribution du marché public, le rapport de la chambre régionale des comptes souligne en filigrane une absence de mise en concurrence sur trois lots clés.\n\nSollicitée par nos soins, la municipalité maintient sa version tout en annonçant la création d’un comité de transparence « pour lever toute ambiguïté ». Une initiative que l’opposition juge tardive et purement cosmétique.',
};

const C = 'rd-investigative-profiles';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['multi-angle-reporting-and-sourcing', 'enquete-multi-sources-et-recoupement'],
    b('Multi-angle reporting & sourcing', 'Enquête multi-sources et recoupement'),
    b('Follow how investigative journalists document method, corroborate sources, and quote denials.', 'Suivre la méthode d’enquête, le recoupement des sources et les démentis dans la presse.'),
    [
      b('Recognise verification terms: recouper, témoignages concordants, sous couvert d’anonymat', 'Comprendre les marques de preuve : recouper, témoignages concordants, sous couvert d’anonymat'),
      b('Distinguish verified patterns from conflicting claims by managers', 'Distinguer faits recoupés et versions opposées des responsables'),
      b('Read verbs of attribution and denial such as s’exprimer, évoquer, and démentir', 'Repérer les verbes d’attribution et de démenti : évoquer, démentir'),
    ],
    13,
    [
      card(
        b('How French investigations signal credibility', 'Les marqueurs de sérieux d’une enquête'),
        b(
          'To show an investigation is solid without taking sides, French reporters specify **their material** (**recouper** = cross-check documents against interviews), **corroboration** (**témoignages concordants** = independent matching accounts), **source protection** (**sous couvert d’anonymat**), and **the counter-claim** (**démentir** = formally deny).',
          'Pour montrer la solidité d’une enquête tout en gardant de la distance, les journalistes précisent les pièces **recoupées** (croisées entre elles), les **témoignages concordants**, la protection des sources (**sous couvert d’anonymat**) et la position contestée (**démentir**).',
        ),
      ),
      doc(
        PROBE_DOC,
        b('Why do several workers ask not to be named in the article?', 'Pourquoi plusieurs salariés demandent-ils l’anonymat dans l’article ?'),
        [
          b('Out of fear of retaliation at work', 'Par crainte de représailles dans l’entreprise'),
          b('Because they were not actually employed at NordLog', 'Parce qu’ils ne travaillaient pas réellement chez NordLog'),
          b('Because the newspaper refused to verify their pay slips', 'Parce que le journal a refusé de vérifier leurs fiches'),
          b('To hide computer typing mistakes they made themselves', 'Pour cacher des erreurs de saisie qu’ils ont commises'),
        ],
        {
          explain: b('« Sous couvert d’anonymat par crainte de représailles » directly states fear of retaliation.', 'L’expression « par crainte de représailles » donne la raison précise de l’anonymat.'),
        },
      ),
      doc(
        PROBE_DOC,
        b('How do the two team managers explain the missing overtime hours?', 'Comment les deux responsables d’équipe expliquent-ils les heures manquantes ?'),
        [
          b('They deny any organised scheme and blame simple data-entry errors.', 'Ils démentent tout système organisé et parlent d’erreurs de saisie informatique.'),
          b('They admit management removed overtime before the holidays.', 'Ils reconnaissent avoir supprimé des heures avant les fêtes.'),
          b('They confirm all fourteen workers fabricated their schedules.', 'Ils affirment que les quatorze salariés ont falsifié les plannings.'),
          b('They decline to make any statement to the journalists.', 'Ils refusent totalement de répondre aux questions du journal.'),
        ],
        {
          explain: b('« Démentent tout système organisé, évoquant “de simples erreurs de saisie informatique”. »', 'Les responsables contestent l’intention en évoquant de simples erreurs de saisie.'),
        },
      ),
      flash(
        b('Investigative vocabulary', 'Lexique de l’enquête'),
        [
          ['recouper des informations', b('to cross-check facts / sources', 'vérifier en croisant plusieurs sources')],
          ['témoignages concordants', b('corroborating testimonies', 'récits indépendants qui se confirment')],
          ['sous couvert d’anonymat', b('on condition of anonymity', 'sans révéler son identité')],
          ['des représailles (f. pl.)', b('retaliation / reprisals', 'sanctions ou vengeance en retour')],
          ['démentir', b('to deny / refute formally', 'affirmer qu’une accusation est fausse')],
        ],
      ),
      pairs(
        P.match,
        [
          ['les cadences', b('work pace / targets', 'rythme imposé de production')],
          ['erreur de saisie', b('data-entry mistake', 'faute en entrant des données')],
          ['un relevé mensuel', b('monthly statement / timesheet', 'récapitulatif du mois')],
          ['évoquer', b('to cite / put forward as a reason', 'mentionner comme explication')],
        ],
      ),
      sort(
        b('Sort each statement from the NordLog investigation.', 'Classez chaque élément de l’enquête NordLog.'),
        [b('Journalists’ method / Evidence', 'Méthode / Éléments recueillis'), b('Managers’ counter-claim', 'Version des responsables')],
        [
          ['Six mois de recoupement de factures et plannings', 0],
          ['Quatorze témoignages concordants de manutentionnaires', 0],
          ['Heures disparues des relevés selon les salariés', 0],
          ['Démenti de tout système organisé', 1],
          ['Invocation de simples erreurs de saisie', 1],
        ],
      ),
      gap(
        P.complete,
        'Les journalistes ont ___ plusieurs sources, mais la direction ___ toute fraude volontaire.',
        [['recoupé'], ['dément']],
        {
          choices: [
            ['recoupé', 'subi', 'oublié'],
            ['dément', 'subit', 'confie'],
          ],
          explain: b('Recouper = cross-check sources; démentir = deny an allegation.', 'On recoupe les sources et la direction dément toute fraude.'),
        },
      ),
      ord(
        P.order,
        'Plusieurs témoins parlent sous couvert d’anonymat par crainte de représailles.',
        {
          tr: 'Several witnesses speak on condition of anonymity for fear of retaliation.',
          extra: ['saisie'],
          explain: b('Plusieurs témoins parlent + sous couvert d’anonymat + par crainte de représailles.', 'Plusieurs témoins parlent + sous couvert d’anonymat + par crainte de représailles.'),
        },
      ),
    ],
    [
      b('recouper + témoignages concordants show how journalists build proof across sources.', 'recouper et témoignages concordants montrent la solidité du travail d’enquête.'),
      b('Évoquer (« évoquant des erreurs ») marks a quoted explanation without endorsing it as true.', 'Évoquer rapporte l’argument avancé par une personne sans le valider.'),
      b('démentir = formally deny; sous couvert d’anonymat = anonymously.', 'démentir = nier officiellement ; sous couvert d’anonymat = sans nommer la source.'),
    ],
    [
      ['recouper', b('to cross-check', 'vérifier par recoupement')],
      ['concordant', b('corroborating / matching', 'qui concorde avec d’autres récits')],
      ['des représailles', b('retaliation', 'mesures de vengeance')],
      ['démentir', b('to deny', 'nier une accusation')],
    ],
  ),

  lesson(
    C,
    2,
    ['contrasting-quotes-and-character-portraits', 'portraits-contrastes-et-citations'],
    b('Contrasting quotes & portraits', 'Portraits contrastés et citations'),
    b('Decode how French press portraits contrast public reputation, body language, and private quotes.', 'Analyser comment les portraits de presse opposent réputation publique, attitude et citations clés.'),
    [
      b('Read portrait transitions such as pourtant and à rebours de cette façade', 'Repérer les pivots d’un portrait comme pourtant ou à rebours de'),
      b('Interpret revealing micro-details (gestures, nicknames, clothing)', 'Interpréter les petits détails physiques révélateurs d’un caractère'),
      b('Understand the concluding quote as the subject’s core philosophy', 'Comprendre la citation finale comme clé de lecture du personnage'),
    ],
    13,
    [
      card(
        b('Reading a French press portrait', 'Comment lire un portrait de presse'),
        b(
          'Great French portraits rarely list a CV chronologically. Instead, they sketch a **reputation or nickname** (*on le surnomme…*), paint three physical details, then flip the frame with **pourtant** or **à rebours de** (contrary to / against the grain of) before letting a sharp final quote speak for itself.',
          'Les grands portraits de presse évitent le CV chronologique. Ils posent d’abord un **surnom** (*on le surnomme…*) et quelques traits visuels, puis renversent le cliché avec **pourtant** ou **à rebours de** avant de laisser la parole à une citation finale décisive.',
        ),
      ),
      doc(
        PORTRAIT_DOC,
        b('Why is Marc Delmas nicknamed « le glacier » in the ministry corridors?', 'Pourquoi surnomme-t-on Marc Delmas « le glacier » au ministère ?'),
        [
          b('His calm voice, grey suit, tight schedule, and emotionless exterior', 'Pour sa voix posée, son costume gris, son agenda strict et son apparente impassibilité'),
          b('Because he oversees winter climate and mountain policy', 'Parce qu’il dirige la politique des glaciers et de la montagne'),
          b('Because he shouts loudly whenever negotiations stall', 'Parce qu’il hausse souvent le ton dès qu’une crise éclate'),
          b('Because he refuses to meet colleagues over coffee', 'Parce qu’il refuse de boire du café avec ses équipes'),
        ],
        {
          explain: b('« Voix posée, costume gris, agenda verrouillé : l’homme semble imperméable à toute émotion. »', 'Son calme apparent et sa tenue austère lui valent ce surnom.'),
        },
      ),
      doc(
        PORTRAIT_DOC,
        b('What does Delmas mean by his final quote: « celui qui hausse le ton a déjà perdu »?', 'Que veut dire Delmas par sa phrase finale : « celui qui hausse le ton a déjà perdu » ?'),
        [
          b('Calm self-control gives a negotiator real strength, whereas anger signals weakness.', 'Le sang-froid donne l’avantage dans une négociation, alors que la colère trahit une faiblesse.'),
          b('Quiet voices make it physically hard to hear across a conference table.', 'Une voix basse empêche physiquement les collègues d’entendre.'),
          b('He regrets never showing emotion during tough talks.', 'Il regrette de ne jamais montrer ses émotions en réunion.'),
          b('Only retired ministers can afford to lose their temper.', 'Seuls les anciens ministres peuvent se permettre de crier.'),
        ],
        {
          explain: b('He distinguishes « retenue » (restraint) from « froideur » (coldness) as a deliberate negotiation strategy.', 'Il oppose retenue maîtrisée et froideur : garder son calme reste une stratégie de force.'),
        },
      ),
      flash(
        b('Portrait & nuance terms', 'Vocabulaire du portrait'),
        [
          ['à rebours de', b('contrary to / against the grain of', 'à l’opposé de')],
          ['imperméable à', b('impervious to / unaffected by', 'qui ne laisse rien passer')],
          ['la retenue', b('self-restraint / composure', 'maîtrise calme de ses réactions')],
          ['hausser le ton', b('to raise one’s voice / get angry', 'parler plus fort sous la colère')],
          ['débloquer une crise', b('to break a deadlock', 'trouver une issue à un blocage')],
        ],
      ),
      pairs(
        P.match,
        [
          ['une façade austère', b('an austere exterior / front', 'apparence sévère et froide')],
          ['une voix posée', b('a steady, measured voice', 'voix calme et maîtrisée')],
          ['en ajustant ses lunettes', b('while adjusting his glasses', 'geste discret en parlant')],
          ['confier', b('to confide / tell a reporter', 'dire sur un ton personnel')],
        ],
      ),
      gap(
        P.complete,
        'À ___ de son image froide, il sait ___ une crise grâce à sa grande retenue.',
        [['rebours'], ['débloquer']],
        {
          choices: [
            ['rebours', 'couvert', 'filigrane'],
            ['débloquer', 'hausser', 'démentir'],
          ],
          explain: b('À rebours de = contrary to; débloquer une crise = break a deadlock.', 'À rebours de renverse l’image apparente ; débloquer une crise résout le blocage.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('people mistake calm self-control for emotional coldness', 'on prend souvent la maîtrise de soi pour de l’indifférence'),
          b('calm people have no feelings at all', 'les gens calmes ne ressentent aucune émotion'),
          b('cold weather causes bad negotiations', 'le froid nuit toujours aux négociations'),
          b('restraint is identical to shouting', 'la retenue revient à hausser le ton'),
        ],
        {
          fr: 'On confond souvent retenue et froideur.',
          explain: b('Confondre X et Y = confuse X with Y; retenue (restraint) ≠ froideur (coldness).', 'Confondre retenue et froideur signifie prendre le calme maîtrisé pour un manque de cœur.'),
        },
      ),
      ord(
        P.order,
        'Ses anciens collègues décrivent un négociateur attentif malgré sa façade austère.',
        {
          tr: 'His former colleagues describe an attentive negotiator despite his austere exterior.',
          extra: ['colère'],
          explain: b('Ses anciens collègues décrivent + un négociateur attentif + malgré sa façade austère.', 'Ses anciens collègues décrivent + un négociateur attentif + malgré sa façade austère.'),
        },
      ),
    ],
    [
      b('à rebours de + façade / image pivots a portrait from stereotype to reality.', 'à rebours de renverse l’image apparente vers la personnalité réelle.'),
      b('retenue (deliberate composure) vs froideur (coldness) captures French psychological nuance.', 'retenue (maîtrise) s’oppose à froideur (indifférence).'),
      b('Stage directions around quotes (en ajustant ses lunettes) hint at calm self-control.', 'Les gestes autour d’une citation (en ajustant ses lunettes) soulignent le tempérament.'),
    ],
    [
      ['à rebours de', b('contrary to', 'à l’opposé de')],
      ['la retenue', b('restraint / poise', 'maîtrise calme de soi')],
      ['hausser le ton', b('to raise one’s voice', 'monter la voix avec colère')],
      ['imperméable à', b('impervious to', 'insensible à')],
    ],
  ),

  lesson(
    C,
    3,
    ['editorial-framing-and-right-of-reply', 'cadrage-editorial-et-droit-de-reponse'],
    b('Editorial framing & right of reply', 'Cadrage éditorial et droit de réponse'),
    b('Spot subtle editorial distance, quotation-mark scepticism, and right-of-reply tactics.', 'Repérer la distance journalistique, l’usage critique des guillemets et les formules du droit de réponse.'),
    [
      b('Recognise editorial framing markers: dépasser le seul cas, en filigrane, sollicitée par nos soins', 'Repérer les outils de cadrage : en filigrane, sollicitée par nos soins'),
      b('Catch scepticism conveyed by short scare quotes (« suivi à la lettre », « purement cosmétique »)', 'Comprendre la distance critique créée par les guillemets courts'),
      b('Write a B2 synthesis contrasting two sides of a public-interest investigation', 'Rédiger une synthèse B2 confrontant faits rapportés et réponse officielle'),
    ],
    13,
    [
      trap(
        b('Quotation marks can signal editorial scepticism!', 'Attention aux guillemets de distance !'),
        b(
          'In French investigative features, short quoted phrases inside a sentence—like **assure avoir « suivi à la lettre »** or **créer un comité « pour lever toute ambiguïté »**—preserve strict neutrality while hinting that the claim is disputed by other evidence (**en filigrane** = implicitly / between the lines).',
          'Dans un article d’enquête, de courts guillemets intégrés — comme **assure avoir « suivi à la lettre »** — attribuent exactement les mots à l’acteur tout en marquant une distance journalistique face aux éléments qui les contredisent (**en filigrane**).',
        ),
      ),
      doc(
        REPLY_DOC,
        b('What does the regional audit report suggest between the lines (en filigrane)?', 'Que souligne en filigrane le rapport de la chambre régionale des comptes ?'),
        [
          b('Three key contracts were awarded without competitive bidding.', 'Trois lots importants ont été attribués sans mise en concurrence.'),
          b('The mayor followed every single public-bidding step perfectly.', 'Le maire a respecté la mise en concurrence sur tous les lots.'),
          b('The new transparency committee has already solved the problem.', 'Le comité de transparence a déjà réglé tout le dossier.'),
          b('Opposition councillors illegally signed the three contracts.', 'L’opposition a signé illégalement les trois marchés publics.'),
        ],
        {
          explain: b('The audit report points out « une absence de mise en concurrence sur trois lots clés ».', 'Le rapport relève précisément une absence de mise en concurrence sur trois lots clés.'),
        },
      ),
      doc(
        REPLY_DOC,
        b('How does the political opposition view the town hall’s new transparency committee?', 'Comment l’opposition juge-t-elle le nouveau comité de transparence ?'),
        [
          b('As coming too late and merely meant for appearances', 'Comme une mesure tardive et purement de façade'),
          b('As an essential step that removes all doubt immediately', 'Comme une initiative rapide qui règle toute ambiguïté'),
          b('As an illegal interference with the regional audit office', 'Comme une action illégale contre la chambre des comptes'),
          b('They declined to comment until the audit is published', 'Elle refuse de réagir avant la parution du rapport'),
        ],
        {
          explain: b('« Une initiative que l’opposition juge tardive et purement cosmétique » = late and merely cosmetic/superficial.', '« Tardive et purement cosmétique » signifie trop tardive et sans portée réelle.'),
        },
      ),
      sort(
        b('Sort each phrase by who expresses or represents it.', 'Classez chaque élément selon l’acteur qui le porte dans l’article.'),
        [b('Town Hall / Mayor', 'Mairie / Maire'), b('Audit Report / Opposition', 'Rapport / Opposition')],
        [
          ['Assurer avoir suivi les procédures à la lettre', 0],
          ['Annoncer un comité de transparence', 0],
          ['Souligner l’absence de mise en concurrence', 1],
          ['Juger l’initiative tardive et cosmétique', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['en filigrane', b('implicitly / between the lines', 'de manière implicite dans le texte')],
          ['mise en concurrence', b('competitive tendering / bidding', 'appel d’offres entre plusieurs candidats')],
          ['sollicitée par nos soins', b('approached by our newsroom for comment', 'contactée par la rédaction')],
          ['purement cosmétique', b('merely superficial / for show', 'superficiel, sans réel changement')],
        ],
      ),
      gap(
        P.complete,
        '___ par la rédaction, la mairie maintient sa version, mais le rapport relève en ___ plusieurs irrégularités.',
        [['Sollicitée'], ['filigrane']],
        {
          choices: [
            ['Sollicitée', 'Évoquée', 'Convenue'],
            ['filigrane', 'concurrence', 'représailles'],
          ],
          explain: b('Sollicitée par la rédaction = contacted for comment; en filigrane = implicitly.', 'Sollicitée signifie contactée pour répondre ; en filigrane indique ce qui apparaît entre les lignes.'),
        },
      ),
      culture(
        b('French « droit de réponse » in journalism', 'Le « droit de réponse » dans la presse française'),
        b(
          'Under France’s 1881 press law, anyone named in an investigation can claim a formal **droit de réponse**. Even before publication, journalists routinely add **« Contacté(e) / Sollicité(e) par nos soins… »** to show they gave every side a fair chance to reply—and let readers weigh any evasive wording.',
          'Depuis la loi de 1881 sur la presse, toute personne mise en cause dispose d’un **droit de réponse**. Avant même la publication, la formule **« Contacté / Sollicité par nos soins… »** montre que la rédaction a donné la parole aux personnes citées et laisse le lecteur juger leur réponse.',
        ),
      ),
      write(
        b('Write a balanced investigative summary (B2)', 'Rédigez une synthèse d’enquête B2'),
        b('Write 55–85 words summarising an investigation where workers or an audit report raise a concern, management/officials give a reply, and editorial nuance remains clear. Include at least two B2 framing phrases (recouper, sous couvert d’anonymat, démentir, en filigrane, sollicité).', 'Écrivez 55 à 85 mots pour résumer une enquête où des témoins ou un rapport soulèvent un problème et où la direction ou la mairie répond. Utilisez au moins deux marqueurs B2 (recouper, sous couvert d’anonymat, démentir, en filigrane, sollicité).'),
        55,
        85,
        [
          b('Cite corroborated evidence or an official report', 'Mentionner des éléments recoupés ou un rapport'),
          b('Include the official reply or denial accurately', 'Rapporter fidèlement la réponse ou le démenti'),
          b('Maintain neutral, analytical B2 journalistic tone', 'Garder un ton journalistique neutre et précis'),
        ],
        'Après avoir recoupé plusieurs documents internes et des témoignages concordants recueillis sous couvert d’anonymat, la rédaction révèle des irrégularités persistantes dans la gestion des plannings. Sollicitée par nos soins, la direction dément toute fraude et évoque des erreurs techniques, une justification que le rapport d’audit contredit en filigrane.',
      ),
    ],
    [
      b('en filigrane = between the lines; mise en concurrence = competitive bidding.', 'en filigrane = en sous-texte ; mise en concurrence = appel d’offres ouvert.'),
      b('Sollicitée par nos soins introduces the right of reply before publication.', 'Sollicitée par nos soins montre que la rédaction a demandé la version de l’intéressé.'),
      b('Short embedded quotes (« suivi à la lettre ») signal strict neutrality with implicit distance.', 'Les guillemets intégrés attribuent une formulation exacte tout en gardant une distance critique.'),
    ],
    [
      ['en filigrane', b('between the lines / implicitly', 'de manière sous-jacente')],
      ['solliciter', b('to approach / ask for comment', 'demander une réaction officielle')],
      ['mise en concurrence', b('competitive bidding', 'concurrence entre fournisseurs')],
      ['cosmétique', b('cosmetic / superficial', 'de pure apparence')],
    ],
  ),
];

export default lessons;

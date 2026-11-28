import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C2, international treaties, EU directives, institutional resolutions and multilateral summit communiqués obey a rigorous architecture where every preposition, modal verb and subjunctive nuance carries legal force. Master French normative drafting (« sans préjudice de », « nonobstant », « il incombe à »), multilateral negotiation reserves and summit prose to read and draft binding international instruments with authority.',
    'Au niveau C2, traités internationaux, règlements européens, résolutions institutionnelles et déclarations de sommets obéissent à une architecture stricte où chaque locution, modalité et subjonctif emporte une portée juridique précise. Maîtrisez le style normatif (« sans préjudice de », « nonobstant », « il incombe à »), la négociation multilatérale et la prose de sommet.',
  ),
  outcomes: [
    b('Decode and draft normative treaty clauses (préambule, dispositif, réserves)', 'Décrypter et rédiger des clauses normatives (préambule, dispositif, réserves)'),
    b('Deploy high-register legal connectors (nonobstant, sans préjudice de, sous réserve de)', 'Employer avec justesse les locutions juridiques (nonobstant, sans préjudice de, sous réserve de)'),
    b('Conduct multilateral committee negotiations using calibrated institutional protocol', 'Négocier en commission multilatérale selon les usages diplomatiques C2'),
    b('Draft a C2 resolution article or policy declaration free of ambiguity', 'Rédiger un article de résolution ou une déclaration officielle de niveau C2'),
  ],
};

const C = 'bs-treaties-governance';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['normative-drafting-and-treaty-clauses', 'style-normatif-et-clauses-de-traites'],
    b('Normative drafting & treaty architecture', 'Style normatif et architecture des traités'),
    b('Distinguish preambular recitals from operative clauses and wield legal connectives accurately.', 'Distinguer considérants et dispositif et manier avec précision les locutions juridiques.'),
    [
      b('Separate non-binding recitals (considérants) from binding operative articles (dispositif)', 'Dissocier préambule interprétatif et articles impératifs du dispositif'),
      b('Use legal prepositions accurately (sans préjudice de, nonobstant, sous réserve de)', 'Distinguer sans préjudice de, nonobstant et sous réserve de'),
      b('Express binding obligation using normative present tense and formal impersonal verbs', 'Exprimer l’obligation normative par le présent prescriptif et les tournures impersonnelles'),
    ],
    13,
    [
      card(
        b('Anatomy of an international legal text in French', 'Structure d’un texte normatif francophone'),
        b(
          'Treaties and resolutions separate two distinct tiers: 1) **Le préambule** (participles: *Considérant que…*, *Rappelant…*, *Conscients de…*), which sets political intent and interpretive context without creating direct obligations; 2) **Le dispositif** (numbered articles using the **présent normatif**, equivalent to English *shall*: *Les États parties veillent à…*, *Il incombe à l’Autorité de…*). Precision hinges on locutions: **sans préjudice de** (without affecting another rule), **nonobstant** (notwithstanding, overriding a conflicting rule), and **sous réserve de** (subject to a stated condition).',
          'Tout traité sépare deux strates : 1) **Le préambule** (participes : *Considérant que…*, *Réaffirmant…*), qui éclaire l’objet sans créer d’obligation directe ; 2) **Le dispositif** (articles numérotés au **présent normatif**, à valeur impérative : *Les Parties veillent à…*, *Il incombe à l’Autorité de…*). Chaque locution fixe la hiérarchie des normes : **sans préjudice de** (sans affecter un autre droit), **nonobstant** (en dépit d’une disposition contraire), **sous réserve de** (à condition que).',
        ),
        {
          table: {
            head: [b('French clause', 'Locution'), b('Legal effect', 'Portée juridique'), b('English equivalent', 'Équivalent')],
            rows: [
              ['sans préjudice de', b('leaves external rights/rules intact', 'maintient intacte une autre norme'), b('without prejudice to', 'sans porter atteinte à')],
              ['nonobstant', b('prevails over conflicting provisions', 'prime sur une règle contraire'), b('notwithstanding', 'en dépit de')],
              ['sous réserve de', b('valid only if condition is met', 'subordonné à une condition'), b('subject to', 'à la condition de')],
              ['il incombe à … de', b('assigns mandatory institutional duty', 'attribue une obligation précise'), b('it shall be incumbent upon … to', 'il appartient obligatoirement à')],
            ],
          },
          ex: [
            ['Le présent accord s’applique sans préjudice des engagements bilatéraux antérieurs.', 'This Agreement shall apply without prejudice to prior bilateral commitments.'],
            ['Nonobstant toute clause contraire, les données critiques demeurent hébergées sur le territoire des Parties.', 'Notwithstanding any provision to the contrary, critical data shall remain hosted within the Parties’ territory.'],
          ],
        },
      ),
      tip(
        b('The normative present replaces « devoir »', 'Le présent normatif vaut obligation stricte'),
        b(
          'In French treaty and statutory drafting, avoid repeating *« Les États doivent… »* or *« devront »*. Write **« Chaque État partie désigne une autorité compétente »** or **« L’instance statue dans un délai de soixante jours »**: the present indicative itself expresses binding legal obligation.',
          'Dans la légistique francophone, évitez de multiplier *« doivent »* ou le futur. Le présent de l’indicatif porte la force obligatoire : **« Chaque État partie désigne une autorité compétente »**, **« L’instance statue dans un délai de soixante jours »**.',
        ),
      ),
      flash(
        b('Treaty drafting precision C2', 'Légistique et droit international C2'),
        [
          ['le dispositif', b('operative, binding section of a treaty', 'partie normative contenant les articles impératifs')],
          ['les considérants', b('preambular recitals stating purpose', 'motifs introductifs précédant les articles')],
          ['sans préjudice de', b('without prejudice to existing rules', 'sans affecter l’application d’un autre texte')],
          ['nonobstant', b('notwithstanding, overriding contrary text', 'malgré toute disposition contraire')],
          ['il incombe à', b('the duty rests strictly upon', 'la responsabilité obligatoire revient à')],
        ],
      ),
      doc(
        {
          look: 'article',
          title: b('Draft multilateral convention excerpt', 'Extrait de projet de convention multilatérale'),
          text: 'PRÉAMBULE — Rappelant les principes énoncés par la Charte, et soucieuses de garantir la résilience des chaînes d’approvisionnement critiques,\n\nArticle 4 — Coopération et confidentialité\n1. Chaque Partie désigne un point de contact national chargé de notifier sans délai tout incident transfrontalier majeur.\n2. Sous réserve des impératifs de sécurité nationale, les Parties échangent les alertes techniques dans un délai maximal de vingt-quatre heures, sans préjudice des mécanismes régionaux existants.',
        },
        b('Under Article 4(2), when may a State Party withhold part of a technical alert?', 'En vertu de l’article 4 § 2, dans quel cas une Partie peut-elle limiter la transmission d’une alerte ?'),
        [
          b('Only to the extent required by national security imperatives (« Sous réserve des impératifs de sécurité nationale »)', 'Uniquement lorsque des impératifs de sécurité nationale l’exigent'),
          b('Whenever a regional mechanism exists, because the treaty cancels all regional rules', 'Dès qu’un mécanisme régional existe, car ce traité l’annule'),
          b('Whenever a Party prefers to wait beyond 48 hours for convenience', 'À sa guise si elle préfère dépasser le délai de vingt-quatre heures'),
          b('Only during preambular negotiations before signature', 'Uniquement avant l’adoption du préambule'),
        ],
      ),
      mc(
        P.best,
        [
          'Nonobstant les dispositions de l’alinéa précédent, l’arbitrage d’urgence s’applique dès la saisine du secrétariat.',
          'Malgré que l’autre paragraphe dit le contraire, on commence l’arbitrage tout de suite.',
          'L’arbitrage pourrait éventuellement démarrer sauf si quelqu’un préfère attendre.',
          'Sans préjudice, on annule complètement l’alinéa précédent pour toujours.',
        ],
        {
          fr: 'Quelle clause indique clairement qu’une règle d’urgence prime sur l’alinéa précédent ?',
          explain: b('Nonobstant overrides a prior conflicting clause with crisp C2 legal precision.', '« Nonobstant » exprime avec rigueur juridique la primauté sur une disposition antérieure.'),
        },
      ),
      sort(
        b('Sort into Preambular recital or Binding operative provision.', 'Classez : élément de préambule ou disposition impérative du dispositif.'),
        [b('Preambular (interpretive)', 'Préambule (interprétatif)'), b('Operative (binding)', 'Dispositif (obligatoire)')],
        [
          ['Conscientes des défis posés par l’intelligence artificielle,', 0],
          ['Chaque Partie met en place un registre public avant le 1er janvier.', 1],
          ['Réaffirmant leur attachement à la transparence budgétaire,', 0],
          ['Il incombe au Secrétariat de publier un rapport annuel vérifié.', 1],
          ['Convaincues qu’une gouvernance concertée renforce la stabilité,', 0],
        ],
      ),
      gap(
        P.complete,
        '___ toute stipulation antérieure contraire, il ___ à l’Autorité de trancher sous trente jours, ___ préjudice des recours juridictionnels nationaux.',
        [['Nonobstant'], ['incombe'], ['sans']],
        {
          choices: [
            ['Nonobstant', 'Conformément', 'Avant'],
            ['incombe', 'plaît', 'manque'],
            ['sans', 'avec', 'contre'],
          ],
          explain: b('Nonobstant = notwithstanding; il incombe à = duty rests upon; sans préjudice de = without prejudice to.', 'Ces trois pivots fixent hiérarchie des normes, responsabilité et maintien des recours.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’entrée en vigueur', b('entry into force', 'moment où le traité devient applicable')],
          ['la saisine d’une instance', b('referral of a matter to a body', 'acte saisissant formellement un organe')],
          ['en vertu de', b('pursuant to, under the authority of', 'sur le fondement juridique de')],
          ['à défaut d’accord', b('failing agreement, in default of agreement', 'en l’absence d’entente')],
          ['la disposition transitoire', b('transitional provision', 'règle temporaire d’adaptation')],
        ],
      ),
    ],
    [
      b('Reserve participles for the preamble and use the normative present for binding operative articles.', 'Réservez les participes au préambule et le présent normatif aux articles du dispositif.'),
      b('Master the hierarchy markers: nonobstant (overrides), sans préjudice de (preserves), sous réserve de (conditions).', 'Distinguez nonobstant (prime), sans préjudice de (préserve) et sous réserve de (conditionne).'),
      b('Write « il incombe à » and « il appartient à » for clear institutional attribution of duties.', 'Attribuez les obligations par des tournures impersonnelles nettes (« il incombe à »).'),
    ],
    [
      ['le dispositif', b('operative articles', 'partie impérative d’un traité')],
      ['nonobstant', b('notwithstanding', 'en dépit d’une règle contraire')],
      ['sans préjudice de', b('without prejudice to', 'sans affecter d’autres droits')],
      ['il incombe à', b('it is incumbent upon', 'il revient obligatoirement à')],
    ],
  ),

  lesson(
    C,
    2,
    ['institutional-protocol-and-summits', 'protocole-et-negociation-multilaterale'],
    b('Multilateral negotiation, reserves & summit prose', 'Négociation multilatérale, réserves et prose de sommet'),
    b('Express formal parliamentary reserves, wield high-register concessions and read summit communiqués between the lines.', 'Formuler une réserve d’examen, manier les concessions C2 et décrypter les déclarations de sommet.'),
    [
      b('Place procedural holds accurately (réserve d’examen parlementaire, ad referendum)', 'Exprimer une réserve procédurale (réserve d’examen, ad referendum) selon le protocole'),
      b('Use high-register concessive subjunctives (quand bien même, pour autant que, encore faut-il que)', 'Manier les concessions soutenues (quand bien même, pour autant que, encore faut-il que)'),
      b('Interpret subtle diplomatic hedging in multilateral plenary exchanges', 'Décrypter les nuances d’une négociation en séance plénière'),
    ],
    13,
    [
      card(
        b('Diplomatic precision in multilateral talks', 'Nuances de séance en négociation multilatérale'),
        b(
          'In EU or UN-style Francophone committees, delegations block or steer texts without raising their voice through codified formulas: **émettre une réserve d’examen parlementaire** (awaiting national parliamentary scrutiny), **marquer son accord ad referendum** (provisional approval subject to capital sign-off), **s’abstenir de façon constructive**, or **appeler de ses vœux un amendement ciblé**. Syntax signals nuance: **quand bien même** + conditional (*even if*), **pour autant que** + subjunctive (*provided that*), **à tout le moins** (*at the very least*).',
          'En commission multilatérale, une délégation oriente ou freine un texte sans éclats grâce à des formules codifiées : **émettre une réserve d’examen**, **donner un accord ad referendum** (sous validation de la capitale), **s’abstenir de manière constructive**. Côté syntaxe : **quand bien même** + conditionnel, **pour autant que** + subjonctif, **à tout le moins**.',
        ),
        {
          ex: [
            ['Notre délégation lève sa réserve d’examen sur l’article 7, tout en maintenant une réserve de substance sur l’annexe II.', 'Our delegation lifts its scrutiny reserve on Article 7, while maintaining a substantive reserve on Annex II.'],
            ['Quand bien même ce plafond serait retenu, encore faudrait-il en garantir la traçabilité.', 'Even if this ceiling were adopted, its traceability would still have to be guaranteed.'],
          ],
        },
      ),
      trap(
        b('Subjunctive vs indicative traps in C2 concessions', 'Subjonctif et conditionnel dans les locutions C2'),
        b(
          'Pay strict attention to mood at C2: **pour autant que** (meaning *provided that*) and **encore faut-il que** take the **subjunctive** (*pour autant que le fonds soit doté*), whereas **quand bien même** takes the **conditional** (*quand bien même les États y consentiraient*) and **dès lors que** takes the **indicative** (*since / once*).',
          'Veillez au mode exact : **pour autant que** (à condition que) et **encore faut-il que** exigent le **subjonctif** (*pour autant que la dotation soit votée*), tandis que **quand bien même** appelle le **conditionnel** et **dès lors que** l’**indicatif**.',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Presidency summary — Ministerial Summit', 'Relevé de la Présidence — Sommet ministériel'),
          text: 'À l’issue des travaux, vingt-quatre délégations ont marqué leur adhésion de principe au texte consolidé de la Présidence. Deux délégations ont maintenu une réserve d’examen parlementaire jusqu’au 30 novembre, tandis qu’une délégation a exprimé des réserves de fond sur la clause d’arbitrage obligatoire, tout en se déclarant disposée à examiner une rédaction de compromis fondée sur la médiation préalable.',
        },
        b('Is the consolidated text already adopted unanimously without further changes?', 'Le texte consolidé est-il déjà adopté à l’unanimité sans modification possible ?'),
        [
          b('No: two delegations still await parliamentary scrutiny and one seeks compromise wording on mandatory arbitration', 'Non : deux délégations maintiennent une réserve d’examen parlementaire et une troisième demande un compromis sur l’arbitrage'),
          b('Yes: all twenty-seven delegations ratified the text irrevocably', 'Oui : les vingt-sept délégations ont ratifié le texte de manière définitive'),
          b('No: all twenty-four supporting delegations walked out in protest', 'Non : les vingt-quatre délégations ont rompu la séance'),
          b('Only the Presidency rejected the arbitration clause', 'Seule la Présidence a rejeté la clause d’arbitrage'),
        ],
      ),
      mc(
        P.best,
        [
          'Nous pourrions envisager de lever notre réserve, pour autant que le mécanisme de compensation soit assorti d’un calendrier contraignant.',
          'Nous lèverons notre réserve quand bien même le mécanisme est sans calendrier et obligatoire.',
          'Nous sommes d’accord ad referendum, pour autant que le mécanisme est déjà nul.',
          'Nous rejetons tout et nous refusons de négocier un quelconque compromis.',
        ],
        {
          fr: 'Quelle formule exprime une ouverture conditionnelle de niveau C2 grammaticalement exacte ?',
          explain: b('« Pour autant que » + subjunctive (« soit assorti ») expresses a precise conditional opening.', '« Pour autant que » suivi du subjonctif (« soit assorti ») traduit avec rigueur la condition diplomatique.'),
        },
      ),
      sort(
        b('Sort into Procedural hold / conditional opening or Irrevocable commitment.', 'Classez : réserve procédurale / ouverture conditionnelle ou engagement définitif.'),
        [b('Procedural hold / conditional', 'Réserve / ouverture conditionnelle'), b('Irrevocable commitment', 'Engagement ferme et définitif')],
        [
          ['Accord marqué ad referendum sous réserve de validation ministérielle.', 0],
          ['Dépôt définitif de l’instrument de ratification auprès du dépositaire.', 1],
          ['Maintien d’une réserve d’examen parlementaire jusqu’à la session d’hiver.', 0],
          ['Entrée en vigueur immédiate et inconditionnelle de la disposition.', 1],
          ['Abstention constructive assortie d’une déclaration interprétative.', 0],
        ],
      ),
      gap(
        P.complete,
        'Quand bien ___ les États y consentiraient en séance, encore ___ -il que la mise en œuvre ___ assortie d’un audit indépendant.',
        [['même'], ['faudrait'], ['soit']],
        {
          choices: [
            ['même', 'plus', 'moins'],
            ['faudrait', 'faut', 'fallait'],
            ['soit', 'est', 'sera'],
          ],
          explain: b('Quand bien même + conditional; encore faudrait-il que + subjunctive (soit).', '« Quand bien même » appelle le conditionnel, puis « encore faudrait-il que » déclenche le subjonctif « soit ».'),
        },
      ),
      ord(
        P.order,
        'Notre délégation lève sa réserve d’examen tout en maintenant sa demande d’amendement.',
        {
          tr: b('Our delegation lifts its scrutiny reserve while maintaining its amendment request.', 'Notre délégation lève sa réserve d’examen tout en maintenant sa demande d’amendement.'),
          extra: ['jamais'],
          explain: b('« Tout en maintenant » pairs concession with a firm remaining point.', '« Tout en + gérondif » articule concession partielle et maintien d’exigence.'),
        },
      ),
      dlg(
        b('Multilateral drafting committee', 'Comité de rédaction multilatéral'),
        b('The Committee Chair seeks final convergence on Article 12 before tomorrow’s summit.', 'La Présidence cherche un compromis final sur l’article 12 avant le sommet de demain.'),
        [['Présidence', 'm'], ['Vous (Chef de délégation)', 'f']],
        [
          [0, 'Chers collègues, l’article 12 recueille un large appui. Votre délégation peut-elle lever sa réserve de substance ce soir ?', 'Dear colleagues, Article 12 enjoys broad support. Can your delegation lift its substantive reserve tonight?'],
          [1, {
            options: [
              'Nous y sommes disposés ad referendum, pour autant que l’alinéa 3 précise que l’évaluation demeure strictement proportionnée aux capacités des collectivités.',
              'Hors de question, cet alinéa est absurde et mal traduit.',
              'Oui, signons tout les yeux fermés sans consulter notre capitale.',
            ],
            explain: b('Ad referendum + precise textual condition keeps consensus alive while protecting national mandate.', 'Un accord ad referendum assorti d’un amendement ciblé préserve mandat et consensus.'),
          }],
          [0, 'Si j’insère « de manière proportionnée aux ressources disponibles », emportons-nous votre adhésion ?', 'If I insert « in proportion to available resources », do we have your agreement?'],
          [1, {
            options: [
              'Avec cette précision rédactionnelle, nous levons notre réserve de substance et rallions le consensus.',
              'Non, nous voulons maintenant réécrire tout le préambule depuis le début.',
              'Je ne sais pas lire votre phrase, répétez-la trois fois.',
            ],
            explain: b('Rallier le consensus once your core condition is met is hallmark summit statesmanship.', 'Rallier le consensus dès l’ajout obtenu reflète la maîtrise diplomatique C2.'),
          }],
        ],
      ),
    ],
    [
      b('Distinguish scrutiny reserves (examen parlementaire), provisional sign-off (ad referendum) and substantive reserves.', 'Distinguez réserve d’examen, accord ad referendum et réserve de fond.'),
      b('Control C2 mood selection: pour autant que / encore faut-il que + subjunctive; quand bien même + conditional.', 'Maîtrisez les modes : pour autant que + subjonctif ; quand bien même + conditionnel.'),
      b('Signal flexibility via targeted textual edits rather than blanket rejection.', 'Privilégiez des amendements rédactionnels précis plutôt qu’un blocage global.'),
    ],
    [
      ['la réserve d’examen', b('scrutiny reserve', 'délai de vérification nationale')],
      ['ad referendum', b('subject to capital approval', 'sous réserve de confirmation officielle')],
      ['quand bien même', b('even though / even if', 'même dans l’hypothèse où')],
      ['rallier le consensus', b('to join the consensus', 'se joindre à l’accord général')],
    ],
  ),

  lesson(
    C,
    3,
    ['arbitration-and-policy-resolutions-c2', 'arbitrage-et-redaction-diplomatique-c2'],
    b('Dispute clauses, subsidiarity & summit drafting (C2)', 'Différends, subsidiarité et rédaction officielle C2'),
    b('Master dispute-resolution clauses, proportionality principles and draft a C2 policy resolution.', 'Maîtriser clauses de règlement des différends, subsidiarité et rédiger une résolution C2.'),
    [
      b('Frame dispute resolution sequentially (voie amiable, conciliation, arbitrage)', 'Articuler les recours gradués (règlement amiable, conciliation, arbitrage)'),
      b('Apply institutional principles of subsidiarity and proportionality accurately', 'Employer les principes de subsidiarité et de proportionnalité avec justesse'),
      b('Draft a formal C2 treaty article or summit policy resolution', 'Rédiger un article conventionnel ou une résolution officielle de niveau C2'),
    ],
    13,
    [
      card(
        b('Dispute settlement & governance principles', 'Règlement des différends et principes directeurs'),
        b(
          'Well-crafted treaties anticipate friction calmly through tiered **règlement des différends**: first **voie diplomatique / consultations amiables** within a fixed window (*soixante jours*), then **conciliation** or **recours arbitral** (*clause compromissoire*), with clear **dénonciation** (withdrawal) notices. Governance clauses balance integration with **principe de subsidiarité** (acting centrally only where local action falls short) and **proportionnalité**.',
          'Les traités préviennent les blocages par un **règlement gradué des différends** : d’abord la **voie diplomatique** (*soixante jours*), puis la **conciliation** ou une **clause compromissoire** d’arbitrage, sans omettre les modalités de **dénonciation**. Les clauses de gouvernance s’appuient sur les principes de **subsidiarité** et de **proportionnalité**.',
        ),
        {
          ex: [
            ['Tout différend relatif à l’interprétation du présent accord fait d’abord l’objet de consultations amiables.', 'Any dispute concerning the interpretation of this Agreement shall first be the subject of amicable consultations.'],
            ['Conformément au principe de subsidiarité, l’Agence n’intervient qu’à titre supplétif.', 'In accordance with the principle of subsidiarity, the Agency shall intervene only in a subsidiary capacity.'],
          ],
        },
      ),
      culture(
        b('French precision and authentic translation equivalence', 'Authenticité des versions et équivalence des textes'),
        b(
          'Final treaty articles specify which language texts **font également foi** (*« Fait à Genève, en langues française et anglaise, les deux textes faisant également foi »*). Avoid mechanical word-for-word calques from English (*« faire sens »* or *« adresser un différend »*); prefer idiomatic institutional French (*« revêtir une portée »*, *« connaître d’un différend »*, *« vider un litige »*).',
          'Les dispositions finales précisent quelles versions **font également foi**. Évitez les calques de l’anglais (*« adresser un problème »*) et privilégiez le lexique authentique du droit francophone (*« connaître d’un différend »*, *« statuer en dernier ressort »*, *« produire son plein effet »*).',
        ),
      ),
      flash(
        b('Dispute & governance terms C2', 'Différends et gouvernance C2'),
        [
          ['la clause compromissoire', b('arbitration clause in an agreement', 'stipulation soumettant un futur litige à arbitrage')],
          ['faire également foi', b('to be equally authentic (treaty texts)', 'avoir la même valeur juridique')],
          ['à titre supplétif', b('in a fallback / subsidiary capacity', 'uniquement si l’échelon principal défaille')],
          ['connaître d’un différend', b('to have jurisdiction over a dispute', 'être compétent pour trancher un litige')],
          ['la dénonciation d’un traité', b('formal withdrawal / termination notice', 'retrait officiel notifié selon le délai prévu')],
        ],
      ),
      mc(
        P.best,
        [
          'À défaut de règlement par la voie diplomatique dans un délai de soixante jours, le différend est soumis à une commission paritaire de conciliation.',
          'Si personne n’est content après deux mois, le traité cesse immédiatement d’exister sans autre forme.',
          'Les pays doivent forcément se poursuivre devant des tribunaux privés dès le premier jour.',
          'Il n’y a aucune procédure prévue car les Parties ne seront jamais en désaccord.',
        ],
        {
          fr: 'Quelle clause organise un règlement gradué des différends selon les standards du droit international ?',
          explain: b('Timed diplomatic consultations followed by joint conciliation create a clear, graduated path.', 'L’enchaînement consultation datée puis conciliation paritaire assure une graduation exemplaire.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la commission paritaire', b('joint parity committee (equal seats)', 'organe composé à égalité des parties')],
          ['statuer en dernier ressort', b('to rule with final binding effect', 'rendre une décision sans appel')],
          ['les dispositions finales', b('final clauses (ratification, languages)', 'articles clôturant un traité')],
          ['le principe de subsidiarité', b('acting at the closest effective level', 'compétence réservée au niveau le plus pertinent')],
          ['le dépositaire', b('treaty depositary holding originals', 'État ou organisation conservant les originaux')],
        ],
      ),
      gap(
        P.complete,
        'En vertu du principe de ___, l’organe central n’intervient qu’à titre ___, les deux versions linguistiques faisant ___ foi.',
        [['subsidiarité'], ['supplétif'], ['également']],
        {
          choices: [
            ['subsidiarité', 'souveraineté', 'complaisance'],
            ['supplétif', 'exclusif', 'arbitraire'],
            ['également', 'rarement', 'nullement'],
          ],
          explain: b('Principe de subsidiarité = subsidiarity; à titre supplétif = fallback role; faire également foi = equally authentic.', 'Subsidiarité, intervention supplétive et égale authenticité des versions signent la rédaction C2.'),
        },
      ),
      ord(
        P.order,
        'Tout différend non résolu par voie amiable est déféré à un tribunal arbitral.',
        {
          tr: b('Any dispute not resolved amicably shall be referred to an arbitral tribunal.', 'Tout différend non résolu par voie amiable est déféré à un tribunal arbitral.'),
          extra: ['jamais'],
          explain: b('« Être déféré à » is the exact legal verb for referring a dispute to a tribunal.', '« Déférer à » est le verbe exact de saisine juridictionnelle ou arbitrale.'),
        },
      ),
      write(
        b('Draft a C2 treaty article & summit resolution', 'Rédiger un article de traité et une résolution C2'),
        b('Draft a formal C2 operative article and closing statement (95–145 words) for a Francophone Charter on Digital Public Infrastructure: open with one preambular recital (« Considérant que… »), draft Article 8 using the normative present on cross-border data resilience (including « sans préjudice de » and « il incombe à »), and draft Article 9 setting a two-stage dispute mechanism (60-day amicable consultations, then arbitration).', 'Rédigez un extrait normatif de niveau C2 (95–145 mots) pour une Charte francophone des infrastructures numériques : ouvrez par un considérant de préambule (« Considérant que… »), rédigez l’article 8 au présent normatif sur la résilience des données (avec « sans préjudice de » et « il incombe à »), puis l’article 9 prévoyant consultations amiables sous 60 jours puis arbitrage.'),
        95,
        145,
        [
          b('Preambular recital + normative present in Article 8', 'Considérant introductif et présent normatif à l’article 8'),
          b('Exact C2 connectors (« sans préjudice de », « il incombe à »)', 'Locutions C2 exactes (« sans préjudice de », « il incombe à »)'),
          b('Two-stage dispute mechanism (60 days + arbitration) in Article 9', 'Règlement gradué à l’article 9 (60 jours amiables puis arbitrage)'),
        ],
        'Considérant que la continuité des services publics numériques conditionne la confiance démocratique,\n\nArticle 8 — Résilience et souveraineté\n1. Sans préjudice des engagements régionaux en vigueur, chaque État partie garantit l’interopérabilité ouverte et l’hébergement sécurisé de ses registres critiques.\n2. Il incombe à l’Autorité conjointe d’établir, dans un délai de six mois, les normes techniques minimales d’audit.\n\nArticle 9 — Règlement des différends\n1. Tout différend relatif à l’application de la présente Charte fait d’abord l’objet de consultations amiables.\n2. À défaut d’accord dans un délai de soixante jours, le différend est déféré, à la requête de la Partie la plus diligente, à un tribunal arbitral statuant en dernier ressort.',
      ),
    ],
    [
      b('Tiered dispute settlement moves cleanly from amicable consultation to conciliation or arbitration.', 'Graduez les recours : consultations amiables datées, puis conciliation ou arbitrage.'),
      b('Avoid calques; use authentic Francophone legal idioms (« faire également foi », « connaître d’un différend »).', 'Évitez les anglicismes et privilégiez les locutions consacrées du droit francophone.'),
      b('Balance central coordination with « subsidiarité » and clear « dispositions finales ».', 'Équilibrez action commune et subsidiarité jusqu’aux dispositions finales.'),
    ],
    [
      ['la clause compromissoire', b('arbitration clause', 'recours convenu à l’arbitrage')],
      ['faire également foi', b('to be equally authentic', 'valeur juridique identique')],
      ['à titre supplétif', b('in a subsidiary role', 'intervention de secours')],
      ['déférer à', b('to refer to a tribunal', 'saisir une juridiction')],
    ],
  ),
];

export default lessons;

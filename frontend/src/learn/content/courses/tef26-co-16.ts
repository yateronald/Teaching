import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1 level, TEF Listening tests fast-moving studio roundtables (tables rondes) where three voices trade brisk interruptions, polite diplomatic rebuttals (C’est faire bon marché de…, lecture réductrice), dry studio irony, and subtle micro-qualifications (à ceci près que, tout au plus). Unlike two-sided B2 debates, C1 panels test shifting alliances, false binaries, and exact boundaries of partial consensus on a single listen.',
    'Au niveau C1, le TEF CO évalue des tables rondes rapides à trois voix où s’enchaînent interruptions courtoises, réfutations implicites (C’est faire bon marché de…, lecture réductrice), ironie feutrée et réserves subtiles (à ceci près que, tout au plus). Au-delà des débats binaires B2, ce cours entraîne à suivre alliances changeantes, faux dilemmes et frontières exactes du compromis en écoute unique.',
  ),
  outcomes: [
    b('Track shifting alignments and hidden coalitions across three-speaker C1 radio panels', 'Suivre prises de position et alliances mouvantes dans les tables rondes C1 à trois voix'),
    b('Decode diplomatic French rebuttals hidden behind polite praise (séduisant sur le papier, faire bon marché de)', 'Décoder les réfutations courtoises dissimulées sous un compliment initial'),
    b('Spot rapid interruptions rejecting false dichotomies and dry studio irony at natural speed', 'Repérer interruptions rapides refusant les faux dilemmes et ironie feutrée de plateau'),
    b('Pinpoint the exact micro-exception (à ceci près que, sous réserve expresse) separating opposing panelists', 'Isoler la réserve précise qui sépare encore deux intervenants proches d’un accord'),
  ],
};

const C = 'tef26-co-16';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-16-l1-tracking-three-voices-coalitions', 'tef26-co-16-l1-suivre-trois-voix-et-alliances'],
    b('Tracking three voices & hidden coalitions in panels', 'Suivre trois voix et alliances dans les tables rondes'),
    b('Map who aligns with whom and who adds a qualifying caveat across brisk three-speaker studio exchanges.', 'Repérer qui rejoint qui et qui introduit un bémol décisif lors d’échanges rapides à trois intervenants.'),
    [
      b('Understand how TEF C1 tests three-speaker roundtables under single-play tunnel timing', 'Comprendre les exigences des tables rondes C1 à trois voix en format tunnel'),
      b('Decode panel alignment verbs (abonder dans le sens de, apporter un bémol, se démarquer de, renvoyer dos à dos)', 'Décoder les verbes de positionnement (abonder dans le sens de, apporter un bémol, renvoyer dos à dos)'),
      b('Track exact disagreements without swapping positions among panelists', 'Suivre chaque intervenant sans attribuer la thèse de l’un à un autre'),
    ],
    12,
    [
      exam(
        b('Inside C1 three-speaker studio roundtables', 'Les tables rondes à trois voix au TEF CO C1'),
        b(
          'In C1 **TEF Listening items** (**40 Q / 40 min, single-play tunnel, zero penalty**), three panelists often speak in 45 seconds: **Guest 1** states a thesis, **Guest 2** backs part of it or splits the difference, and **Guest 3** challenges both (*renvoyer dos à dos*) or aligns conditionally with Guest 1. Always match **each name or role** to its **exact verb of alignment**!',
          'Dans les extraits C1 du **TEF CO** (**40 Q / 40 min, tunnel à écoute unique, zéro pénalité**), trois voix se succèdent en 45 secondes : un **premier invité** lance une thèse, une **deuxième** l’appuie ou nuance, un **troisième** les renvoie dos à dos ou rejoint le premier sous condition. Reliez toujours **chaque intervenant** à son **verbe de positionnement** !',
        ),
      ),
      card(
        b('Mental scoreboard for three-speaker panels', 'Grille mentale express pour trois intervenants'),
        b(
          'Use a quick 3-slot mental tracker (**A / B / C**) based on **alignment cues**:\n• **Aligns fully**: **J’abonde dans le sens de…**, **Je souscris entièrement à…**\n• **Partial reserve**: **J’apporterais toutefois un bémol**, **Je me démarque sur un point**\n• **Rejects both sides**: **Je renvoie ces deux thèses dos à dos**, **Prenons le contrepied de ce faux débat**.',
          'Tenez mentalement une grille en 3 colonnes (**A / B / C**) selon les **marqueurs d’alliance** :\n• **Ralliement net** : **J’abonde dans le sens de…**, **Je souscris pleinement à…**\n• **Réserve nuancée** : **J’apporterais un bémol**, **Je me démarque sur ce point**\n• **Renvoi dos à dos** : **Je renvoie ces deux lectures dos à dos**, **Prenons le contrepied**.',
        ),
        {
          ex: [
            ['J’abonde dans le sens de Nadia, avec un bémol toutefois sur le calendrier.', b('Agrees with Nadia on substance, reserving judgment only on timing.', 'Soutient Nadia sur le fond, mais nuance uniquement le délai.')],
            ['Je renvoie ces deux modèles dos à dos : aucun ne répond à la pénurie actuelle.', b('Rejects both Guest A’s and Guest B’s proposals equally.', 'Écarte à égalité les deux propositions précédentes.')],
          ],
        },
      ),
      flash(
        b('C1 roundtable alignment & divergence verbs', 'Lexique C1 des alliances en table ronde'),
        [
          ['abonder dans le sens de', b('to strongly agree with / echo someone’s view', 'appuyer pleinement la position de quelqu’un')],
          ['apporter un bémol', b('to add a slight reservation / temper', 'introduire une nuance modératrice')],
          ['renvoyer dos à dos', b('to reject both opposing sides equally', 'juger deux positions adverses aussi insuffisantes')],
          ['se démarquer de', b('to distance oneself from a stance', 'marquer nettement sa différence')],
          ['prendre le contrepied de', b('to argue the exact opposite of', 'adopter la position inverse')],
          ['faire consensus', b('to win broad shared agreement', 'réunir l’accord de l’ensemble du plateau')],
        ],
      ),
      hear(
        'Animateur : Marc réclame un péage urbain immédiat. Nadia, le suivez-vous ? Nadia : J’abonde dans son sens sur l’urgence climatique, mais j’apporte un bémol sur le calendrier : taxer sans parc-relais gratuit en périphérie reste injuste. Samir : Pour ma part, je vous renvoie dos à dos ; gratuité totale des bus d’abord, péage ensuite.',
        b('How do the three panelists position themselves on urban congestion pricing?', 'Comment les trois intervenants se positionnent-ils sur le péage urbain ?'),
        [
          b('Nadia shares Marc’s climate urgency with a transit caveat, while Samir rejects both views to back free buses first', 'Nadia rejoint Marc sur l’urgence sous réserve de parcs-relais, tandis que Samir privilégie d’abord la gratuité des bus'),
          b('Nadia and Samir reject climate urgency and oppose all public transit upgrades', 'Nadia et Samir nient l’urgence climatique et refusent tout transport public'),
          b('All three panelists unanimously back an immediate toll without suburban parking', 'Les trois intervenants réclament un péage immédiat sans parking périphérique'),
          b('Marc prefers free buses first, whereas Samir demands an instant downtown toll', 'Marc demande la gratuité des bus d’abord, tandis que Samir veut le péage immédiat'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Marc = immediate toll; Nadia = agrees on urgency ("j’abonde") + caveat on free suburban park-and-ride ("un bémol"); Samir = "je vous renvoie dos à dos" -> free buses first.', 'Marc veut le péage ; Nadia met un bémol sans parc-relais gratuit ; Samir les renvoie dos à dos pour la gratuité des bus d’abord.'),
        },
      ),
      hear(
        'Modératrice : Hélène propose l’entrée gratuite permanente dans tous les musées nationaux. Karim ? Karim : Je me démarque de cette gratuité totale qui aide surtout les touristes aisés ; en revanche, je soutiens un pass illimité gratuit pour les jeunes et étudiants. Hélène : Sur ce public prioritaire, nous parlons le même langage.',
        b('What exact common ground emerges between Hélène and Karim?', 'Quel point d’accord précis ressort finalement entre Hélène et Karim ?'),
        [
          b('Both back free unlimited museum access specifically for young people and students', 'Tous deux soutiennent la gratuité ciblée d’un pass illimité pour les jeunes et étudiants'),
          b('Both agree on universal permanent free entry for wealthy tourists as well', 'Tous deux défendent la gratuité universelle incluant les touristes aisés'),
          b('Karim opposes free museum access for young people while Hélène backs tourist fees', 'Karim refuse la gratuité aux jeunes tandis qu’Hélène réclame un tarif pour eux'),
          b('They fail to agree on any group receiving priority museum access', 'Ils restent en désaccord complet sur tout accès gratuit'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Karim distances himself from universal free access ("Je me démarque") as helping tourists, then supports a free youth pass; Hélène agrees ("nous parlons le même langage").', 'Karim écarte la gratuité universelle mais soutient le pass jeunes, sur lequel Hélène le rejoint.'),
        },
      ),
      sort(
        b('Sort each panelist phrase into Aligns / Echoes, Modulates / Qualifies, or Rejects / Distances.', 'Classez chaque réplique : Appuie, Nuance ou Se démarque.'),
        [b('Aligns / Echoes', 'Appuie ou rejoint'), b('Modulates / Qualifies', 'Nuance avec réserve'), b('Rejects / Distances', 'Se démarque ou rejette')],
        [
          ['J’abonde pleinement dans votre sens', 0],
          ['J’apporterais toutefois un bémol sérieux', 1],
          ['Je renvoie ces deux thèses dos à dos', 2],
          ['Je souscris sans réserve à cet objectif', 0],
          ['Je vous suis, à un détail près sur le budget', 1],
          ['Je me démarque nettement de cette approche', 2],
        ],
      ),
      pairs(
        b('Match each C1 panel idiom with its precise meaning.', 'Associez chaque tournure de table ronde C1 à son sens exact.'),
        [
          ['abonder dans le sens de', b('to endorse and reinforce another speaker’s view', 'soutenir et prolonger l’avis d’un interlocuteur')],
          ['apporter un bémol', b('to qualify / introduce a moderate caveat', 'atténuer un propos par une réserve précise')],
          ['renvoyer dos à dos', b('to criticize two rival camps equally', 'écarter deux thèses adverses jugées aussi fausses')],
          ['prendre le contrepied', b('to defend the exact opposite stance', 'soutenir systématiquement le contraire')],
          ['se démarquer de', b('to distance oneself clearly from', 'marquer son désaccord avec une ligne')],
        ],
      ),
      gap(
        P.completeText,
        'Sur le constat, Claire ___ dans le sens de Paul ; elle apporte néanmoins un ___ sur le coût et renvoie ___ deux autres projets dos à dos.',
        [['abonde'], ['bémol'], ['les']],
        {
          choices: [
            ['abonde', 'diverge', 'contredit'],
            ['bémol', 'consensus', 'devis'],
            ['les', 'leurs', 'ses'],
          ],
          explain: b('Echoes (abonde dans le sens), caveat (bémol), plural article inside renvoyer les deux projets dos à dos.', 'Abonder dans le sens, apporter un bémol, renvoyer les deux projets dos à dos.'),
        },
      ),
      ord(
        P.order,
        'Je me démarque de cette proposition tout en partageant votre constat initial.',
        {
          tr: b('I distance myself from this proposal while sharing your initial observation.', 'Je me démarque de cette proposition tout en partageant votre constat initial.'),
          extra: ['jamais'],
          explain: b('Divergence (Je me démarque de…) + simultaneous agreement (tout en partageant…).', 'Opposition sur la mesure tout en gardant l’accord sur le constat via tout en + participe présent.'),
        },
      ),
      conj(
        'contredire',
        b('Present tense (watch the classic C1 vous trap: contredisez!)', 'Présent (attention au piège C1 à vous : contredisez !)'),
        [
          ['je', 'contredis'],
          ['tu', 'contredis'],
          ['il / elle', 'contredit'],
          ['nous', 'contredisons'],
          ['vous', 'contredisez'],
          ['ils / elles', 'contredisent'],
        ],
        {
          given: [0, 3],
          explain: b('Unlike dire ("vous dites"), contredire takes regular -ez: vous contredisez (never contredites!).', 'Contrairement à dire (vous dites), contredire prend -isez à vous : vous contredisez.'),
        },
      ),
      dict(
        'Elle abonde dans son sens mais apporte un bémol sur le financement.',
        {
          voice: 'f',
          hint: b('Watch bémol (one l, acute accent) and double n/m? Single n in financement.', 'Attention à bémol et à financement.'),
        },
      ),
    ],
    [
      b('In three-speaker C1 roundtables, map Guest A, Guest B, and Guest C rapidly using verbs of alignment.', 'En table ronde à trois voix, classez A, B et C à l’aide de leurs verbes d’alliance ou de distance.'),
      b('Distinguish universal backing ("abonde dans le sens de") from conditional reserve ("apporte un bémol").', 'Ne confondez jamais accord enthousiaste et appui assorti d’un bémol sur la méthode ou le calendrier.'),
      b('When a speaker says "renvoyer dos à dos", they reject BOTH preceding positions rather than siding with either one.', '« Renvoyer dos à dos » rejette à égalité les deux thèses précédentes au profit d’une troisième voie.'),
      b('Watch "vous contredisez" (not contredites!) in C1 grammar and listening traps.', 'Notez la forme régulière « vous contredisez » (jamais contredites).'),
    ],
    [
      ['abonder dans le sens de', b('to strongly concur with', 'approuver et appuyer le point de vue de quelqu’un')],
      ['un bémol', b('a caveat / qualifying reservation', 'réserve ou limite venant nuancer un propos')],
      ['renvoyer dos à dos', b('to dismiss both opposing sides equally', 'juger deux camps adverses aussi critiquables')],
      ['se démarquer de', b('to distance oneself from', 'marquer clairement une différence de position')],
      ['un parc-relais', b('suburban park-and-ride transit hub', 'parking en périphérie relié aux transports collectifs')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-16-l2-diplomatic-rebuttals-refutations', 'tef26-co-16-l2-refutations-diplomatiques'],
    b('Diplomatic rebuttals & implicit refutations', 'Réfutations diplomatiques et critiques implicites'),
    b('Spot when an elegant compliment ("analyse séduisante", "idée généreuse") actually sets up a thorough dismantling.', 'Repérer quand un compliment courtois (« analyse séduisante », « idée généreuse ») prépare une réfutation implacable.'),
    [
      b('Recognize the C1 "Polite Cushion -> Sharp Rebuttal" structure used in French studio debates', 'Identifier le schéma C1 « coussin poli suivi d’une réfutation ferme »'),
      b('Decode classic French rebuttal idioms (faire bon marché de, lecture réductrice, confondre symptôme et remède)', 'Décoder les formules C1 de réfutation (faire bon marché de, lecture réductrice, occulter)'),
      b('Avoid picking options misled by initial courtesy in urban and educational debates', 'Éviter les options piégées par la politesse du début de réplique'),
    ],
    12,
    [
      trap(
        b('The "Polite Praise = Agreement" trap in C1 studio panels', 'Le piège de la courtoisie prise pour un accord'),
        b(
          'High-register French panelists never yell *"C’est absurde !"*. Instead they wrap disagreement in velvet: *« La proposition est séduisante sur le papier… »* or *« Voilà un argument généreux, mais c’est faire bon marché de la réalité économique ! »*. Distractors quote *séduisante* or *généreux* to claim agreement. Wait for **c’est faire bon marché de**, **lecture réductrice**, or **confondre symptôme et remède**!',
          'Dans un plateau C1, un invité dit rarement *« C’est faux ! »*. Il enveloppe la critique de politesse : *« L’idée est séduisante sur le papier… »* ou *« C’est un propos généreux, mais c’est faire bon marché des réalités budgétaires ! »*. Les choix pièges reprennent *séduisante* pour prétendre qu’il approuve. Guettez **faire bon marché de**, **lecture réductrice** et **occulter** !',
        ),
      ),
      tip(
        b('Five C1 diplomatic rebuttal weapons', 'Cinq armes de réfutation courtoise au niveau C1'),
        b(
          '• **C’est faire bon marché de…** = *That lightly ignores / dismisses…*\n• **Une lecture pour le moins réductrice** = *An overly simplistic, flawed analysis*\n• **Vous confondez le symptôme et la cause** = *You misdiagnose effect as root cause*\n• **Séduisant sur le papier, inapplicable dans les faits** = *Looks nice in theory, unworkable in practice*\n• **Encore faudrait-il ne pas occulter…** = *You are overlooking a critical factor*.',
          '• **C’est faire bon marché de…** = *Négliger avec légèreté un aspect décisif*\n• **Une lecture pour le moins réductrice** = *Une analyse simpliste qui rate le cœur du sujet*\n• **Confondre symptôme et cause** = *Prendre la conséquence pour l’origine du mal*\n• **Séduisant sur le papier, inapplicable** = *Beau en théorie, irréalisable en pratique*\n• **Occulter un facteur majeur** = *Passer sous silence une donnée essentielle*.',
        ),
      ),
      hear(
        'Invité : Votre plaidoyer pour un gel intégral des loyers durant dix ans est assurément généreux sur le plan social, j’en conviens. Mais c’est faire bon marché de l’entretien du bâti ancien : dès que la rentabilité disparaît, les petits propriétaires renoncent aux travaux d’isolation et retirent leurs biens du marché locatif, aggravant précisément la pénurie que vous vouliez combattre.',
        b('How does the speaker refute the ten-year total rent-freeze proposal?', 'Comment l’intervenant réfute-t-il le gel intégral des loyers pendant dix ans ?'),
        [
          b('It neglects building upkeep and drives small landlords to halt insulation work and withdraw rentals, worsening scarcity', 'Il néglige l’entretien et pousse les bailleurs à stopper l’isolation ou retirer leurs logements, aggravant la pénurie'),
          b('He endorses the ten-year rent freeze unconditionally as socially generous', 'Il approuve sans réserve le gel de dix ans pour sa générosité sociale'),
          b('He claims landlords renovate more apartments whenever rental returns drop to zero', 'Il affirme que les propriétaires rénovent davantage quand la rentabilité disparaît'),
          b('He complains tenants perform too many insulation repairs on old buildings', 'Il reproche aux locataires de multiplier les travaux d’isolation coûteux'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Assurément généreux" is the velvet opener; "c’est faire bon marché de l’entretien" launches the counter-argument about withdrawn supply worsening scarcity.', '« Assurément généreux » prépare la réfutation après « c’est faire bon marché de » : retrait des biens et aggravation de la pénurie.'),
        },
      ),
      hear(
        'Chercheuse en éducation : Réduire la baisse des résultats en mathématiques à une prétendue démission des enseignants me semble une lecture pour le moins réductrice. Ce raccourci commode occulte complètement le creusement des écarts socio-économiques entre établissements et le manque critique de remplacements lors des congés de longue durée.',
        b('Why does the researcher call blaming teachers "a reductive reading"?', 'Pourquoi la chercheuse juge-t-elle réductrice l’accusation visant les enseignants ?'),
        [
          b('It ignores widening socio-economic gaps across schools and severe shortages of substitute teachers', 'Elle passe sous silence les inégalités entre établissements et le manque de remplaçants'),
          b('It exaggerates how many substitute teachers already work in schools', 'Elle surestime le nombre de remplaçants déjà présents dans les écoles'),
          b('It proves math results improved once socio-economic gaps widened', 'Elle démontre que les résultats montent quand les inégalités se creusent'),
          b('She confirms teacher resignation is the sole reason behind declining math scores', 'Elle confirme que la démission des enseignants explique à elle seule la baisse'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Lecture pour le moins réductrice" + "occulte complètement" exposes two ignored structural drivers: inequality gaps + lack of teacher replacements.', '« Lecture pour le moins réductrice » et « occulte » pointent inégalités socio-économiques et pénurie de remplacements.'),
        },
      ),
      sort(
        b('Sort each phrase into Polite Opening Cushion or Substantive Rebuttal Attack.', 'Classez chaque segment : Coussin poli d’ouverture ou Réfutation de fond.'),
        [b('Polite Opening Cushion', 'Coussin poli d’ouverture'), b('Substantive Rebuttal Attack', 'Réfutation de fond')],
        [
          ['Voilà un plaidoyer assurément généreux', 0],
          ['C’est faire bon marché de l’entretien du bâti', 1],
          ['La formule paraît séduisante sur le papier', 0],
          ['Ce raccourci commode occulte les écarts sociaux', 1],
          ['Je salue l’intention affichée de votre mesure', 0],
          ['Vous confondez le symptôme et la cause profonde', 1],
        ],
      ),
      gap(
        P.completeText,
        'Cette analyse est séduisante sur le papier, mais elle reste pour le moins ___ : c’est faire bon ___ des coûts réels et ___ le manque de main-d’œuvre qualifiée.',
        [['réductrice'], ['marché'], ['occulter']],
        {
          choices: [
            ['réductrice', 'généreuse', 'consensuelle'],
            ['marché', 'devis', 'bémol'],
            ['occulter', 'abonder', 'confirmer'],
          ],
          explain: b('Overly simplistic (réductrice), c’est faire bon marché de (fixed idiom), ignore/hide (occulter).', 'Lecture réductrice, faire bon marché de et occulter un élément clé.'),
        },
      ),
      pairs(
        b('Match each C1 diplomatic rebuttal idiom with its plain direct meaning.', 'Associez chaque formule diplomatique C1 à sa signification directe.'),
        [
          ['faire bon marché de', b('to brush aside / ignore lightly', 'négliger avec légèreté un élément important')],
          ['une lecture réductrice', b('an oversimplified distortion', 'interprétation trop simpliste qui oublie l’essentiel')],
          ['occulter un paramètre', b('to conceal or leave out a key factor', 'passer sous silence une donnée décisive')],
          ['séduisant sur le papier', b('attractive in theory but flawed in reality', 'théoriquement plaisant mais irréaliste en pratique')],
          ['un raccourci commode', b('a lazy oversimplification', 'résumé facile qui fausse la causalité')],
        ],
      ),
      ord(
        P.order,
        'Cette lecture commode occulte entièrement les écarts entre établissements.',
        {
          tr: b('This convenient reading completely hides the gaps between schools.', 'Cette lecture commode occulte entièrement les écarts entre établissements.'),
          extra: ['jamais'],
          explain: b('Subject (Cette lecture commode) + verb (occulte entièrement) + object (les écarts…).', 'Critique directe : sujet + verbe occulter + complément.'),
        },
      ),
      say(
        'Votre solution paraît séduisante sur le papier, mais elle occulte le coût réel de mise en œuvre.',
        b('Your solution looks attractive on paper, yet it overlooks the real implementation cost.', 'Votre solution paraît séduisante sur le papier, mais elle occulte le coût réel de mise en œuvre.'),
      ),
      mc(
        P.choose,
        [
          b('Polite appreciation of good intentions paired with a sharp warning that the measure misses the root cause', 'Une reconnaissance polie de l’intention doublée d’un rejet ferme sur l’erreur de diagnostic'),
          b('Complete agreement that banning energy subsidies fixes household poverty instantly', 'Un accord total sur le fait que supprimer les aides règle aussitôt la précarité'),
          b('Surprise that no one thought of blaming consumers for thermal losses', 'L’étonnement que personne n’ait encore accusé les consommateurs'),
          b('Full endorsement of treating symptoms instead of root causes', 'Un soutien franc au traitement des seuls symptômes sans réforme'),
        ],
        {
          fr: 'Dans une table ronde sur l’énergie : « Je ne doute pas de votre bonne foi, madame, mais sanctionner les foyers chauffés au gaz sans financer d’abord l’isolation des logements, c’est malheureusement confondre le symptôme avec la cause. » Quel est le sens exact ?',
          explain: b('"Je ne doute pas de votre bonne foi" is courtesy; "confondre le symptôme avec la cause" directly rejects penalizing households before funding insulation.', 'Politesse initiale puis réfutation nette : punir les usagers sans financer l’isolation confond symptôme et cause.'),
        },
      ),
    ],
    [
      b('In C1 panels, courteous openings ("assurément généreux", "séduisant sur le papier") usually precede a direct refutation.', 'En C1, les compliments d’ouverture précèdent presque toujours une réfutation argumentée après « mais ».'),
      b('Learn "c’est faire bon marché de" by heart: it always means someone is unfairly ignoring an essential constraint.', 'Retenez « c’est faire bon marché de » : cela dénonce toujours l’oubli léger d’une contrainte majeure.'),
      b('Watch verbs like "occulter" and nouns like "raccourci commode" or "lecture réductrice" pointing to omitted causes.', 'Repérez « occulter », « raccourci commode » et « lecture réductrice » qui signalent un facteur ignoré.'),
      b('Check whether a measure creates a perverse rebound ("aggravant précisément la pénurie que vous vouliez combattre").', 'Vérifiez si l’intervenant dénonce un effet contre-productif qui aggrave le problème initial.'),
    ],
    [
      ['faire bon marché de', b('to lightly disregard / dismiss', 'tenir pour quantité négligeable avec légèreté')],
      ['occulter', b('to obscure / leave out deliberately', 'cacher ou passer sous silence un élément')],
      ['un raccourci commode', b('a convenient oversimplification', 'explication hâtive qui évite l’analyse')],
      ['le bâti ancien', b('older housing stock / heritage buildings', 'ensemble des immeubles construits autrefois')],
      ['aggraver la pénurie', b('to worsen the shortage', 'rendre le manque encore plus sévère')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-16-l3-interruptions-courtoises-ironie', 'tef26-co-16-l3-interruptions-et-ironie-courtoise'],
    b('Rapid interruptions, strawmen & polite studio irony', 'Interruptions rapides, faux dilemmes et ironie courtoise'),
    b('Keep track when panelists cut in to reject false binaries ("On aurait tort d’opposer…") or slip in dry studio irony.', 'Suivre interruptions rapides contre les faux dilemmes et traits d’ironie feutrée en plateau.'),
    [
      b('Spot C1 false-binary rejections (On aurait tort d’opposer A à B, faux dilemme)', 'Repérer le rejet des faux dilemmes (On aurait tort d’opposer A à B)'),
      b('Recognize dry C1 studio irony ("on appréciera la précision chirurgicale d’un chiffre fictif")', 'Décoder l’ironie feutrée de plateau sans prendre la raillerie au premier degré'),
      b('Navigate a live C1 studio debate dialogue rejecting caricatures and double standards', 'Déjouer caricatures et faux choix dans un dialogue de plateau C1'),
    ],
    13,
    [
      card(
        b('False binaries & dry studio irony in C1 roundtables', 'Faux dilemmes et ironie de plateau au niveau C1'),
        b(
          'Two rapid C1 studio moves catch candidates off guard:\n1. **Rejecting a false dichotomy**: When the host asks *"Favor A or Favor B?"*, a C1 expert cuts in: **« On aurait tort d’opposer A à B »**, **« C’est là un faux dilemme »** -> meaning **both are complementary, not mutually exclusive**!\n2. **Dry intellectual irony**: Unlike loud sarcasm, C1 irony sounds measured: *« On saluera l’audace de cette promesse vieille de vingt ans… »* or *« On appréciera l’optimisme touchant d’une charte sans la moindre sanction »*.',
          'Deux gestes rapides surprennent souvent en C1 :\n1. **Rejeter un faux dilemme** : face à *« Choisissez-vous A ou B ? »*, l’expert coupe : **« On aurait tort d’opposer A à B »**, **« Faux dilemme »** -> les deux sont **complémentaires** !\n2. **Ironie feutrée de plateau** : sans élever la voix, on entend *« On saluera l’audace d’une promesse répétée depuis vingt ans »* ou *« L’optimisme touchant d’une charte sans sanction »*.',
        ),
        {
          ex: [
            ['On aurait tort d’opposer recherche fondamentale et innovation industrielle : l’une nourrit l’autre.', b('Refutes treating basic research and industrial R&D as rivals.', 'Refuse d’opposer deux pôles en réalité complémentaires.')],
            ['On appréciera la confiance aveugle accordée à un engagement volontaire jamais vérifié.', b('Dry irony mocking blind faith in unverified voluntary pledges.', 'Ironie polie dénonçant la naïveté devant une promesse sans contrôle.')],
          ],
        },
      ),
      hear(
        'Invité un : Il faut choisir entre investir dans le solaire rapide ou maintenir le parc nucléaire existant. Invitée deux : Pardon de vous couper à l’instant, mais on aurait tort d’opposer ces deux leviers : sortir des énergies fossiles exige précisément de prolonger le parc pilotable sûr tout en accélérant massivement le déploiement du solaire et du stockage.',
        b('How does the second guest respond to the energy choice presented by the first speaker?', 'Comment la seconde invitée réagit-elle au choix énergétique posé par le premier intervenant ?'),
        [
          b('She rejects the binary choice and argues decarbonization needs both existing dispatchable nuclear and rapid solar growth', 'Elle rejette ce faux choix et juge nécessaires à la fois le parc pilotable existant et l’essor du solaire'),
          b('She urges shutting down nuclear reactors immediately in favor of solar alone', 'Elle réclame l’arrêt immédiat du parc nucléaire au profit du seul solaire'),
          b('She advises halting solar expansion to protect fossil fuels', 'Elle conseille de freiner le solaire pour prolonger les énergies fossiles'),
          b('She agrees that solar power and nuclear plants are completely incompatible', 'Elle confirme que solaire et nucléaire s’excluent totalement l’un l’autre'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Pardon de vous couper… on aurait tort d’opposer ces deux leviers" refuses the forced choice and calls for both together.', 'Elle refuse l’opposition artificielle et défend la complémentarité des deux filières.'),
        },
      ),
      hear(
        'Lobbyiste : Nos grandes plateformes signeront dès mardi une charte éthique volontaire garantissant le respect absolu des données privées. Chroniqueuse : On appréciera l’optimisme touchant de cette annonce ! Rappelons tout de même que trois chartes identiques ont été signées depuis cinq ans sans jamais empêcher la revente ciblée ni déclencher la moindre amende.',
        b('What does the columnist imply with her remark "We will appreciate the touching optimism"?', 'Que sous-entend la chroniqueuse par « On appréciera l’optimisme touchant » ?'),
        [
          b('Dry skepticism: past voluntary charters repeatedly failed to stop data resales or trigger fines', 'Un scepticisme mordant : les chartes volontaires passées n’ont jamais empêché reventes ni abus faute d’amendes'),
          b('Sincere admiration for platforms signing an enforceable binding charter', 'Une admiration sincère pour une charte désormais assortie de lourdes sanctions'),
          b('Relief that three previous charters eliminated targeted data resales completely', 'Un soulagement que trois chartes passées aient déjà réglé la question'),
          b('Disappointment that Tuesday was picked instead of Friday for signing', 'Un regret que la signature ait lieu mardi plutôt que vendredi'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('"On appréciera l’optimisme touchant" + three previous charters with zero fines and continued data resales = polished studio irony dismissing voluntary self-regulation.', 'Ironie courtoise s’appuyant sur trois échecs passés sans la moindre amende.'),
        },
      ),
      dlg(
        b('Fast studio panel: breaking a false binary on public universities', 'Plateau C1 : déconstruire un faux dilemme sur l’université'),
        b('Host Léa presses economist Henri into choosing either teaching or research. Track how Henri reframes it.', 'Léa pousse Henri à trancher entre enseignement et recherche. Suivez le recadrage d’Henri.'),
        [['Animatrice (Léa)', 'f'], ['Économiste (Henri)', 'm2']],
        [
          [0, 'Henri, face aux contraintes budgétaires, l’université doit-elle enfin choisir entre qualité de l’enseignement en licence et excellence des laboratoires de recherche ?', 'Henri, given budget limits, must universities finally choose between undergraduate teaching quality and top research labs?'],
          [1, {
            options: [
              'Léa, c’est précisément le faux dilemme qu’il faut rejeter : couper la recherche appauvrit à terme les cours mêmes dispensés aux étudiants.',
              'Oui, il convient de fermer tous les laboratoires de recherche dès la première année de licence.',
              'Tout à fait, les professeurs ne devraient plus du tout enseigner aux étudiants de licence.',
            ],
            explain: b('Rejecting the either/or trap ("faux dilemme") shows research and undergraduate teaching mutually reinforce each other.', 'Écarter le faux dilemme montre que recherche et enseignement s’alimentent mutuellement.'),
          }],
          [0, 'Pourtant le rapport ministériel insiste bien sur les économies rapides en regroupant les équipes.', 'Yet the ministry report does stress fast savings by merging teams.'],
          [1, {
            options: [
              'On saluera l’habileté comptable du rapport, qui oublie juste de chiffrer la fuite des jeunes chercheurs vers l’étranger.',
              'Exactement, le rapport a tout chiffré de manière parfaitement réaliste sans aucun oubli.',
              'C’est vrai, la fuite des chercheurs à l’étranger est une excellente économie immédiate.',
            ],
            explain: b('"On saluera l’habileté comptable… qui oublie juste de chiffrer" uses dry irony to expose an uncounted brain-drain cost.', 'Ironie feutrée pointant un coût caché majeur : l’exil des jeunes chercheurs.'),
          }],
        ],
        false,
      ),
      hear(
        'Producteur : Sans subventions publiques aux salles d’art et essai, le public réclame avant tout de grands divertissements rentables ! Critique : Ne caricaturez pas ce que je viens d’exposer : personne ne méprise le succès populaire, mais réduire l’offre culturelle aux seuls critères de rentabilité à court terme effacerait à terme la relève des auteurs indépendants.',
        b('What clarification does the film critic make when interrupting the producer?', 'Quelle mise au point la critique de cinéma fait-elle face au producteur ?'),
        [
          b('She does not despise popular hits, yet warns short-term profit alone would wipe out future independent voices', 'Elle ne méprise pas les succès populaires, mais alerte sur la disparition des auteurs indépendants sous la seule loi du profit'),
          b('She insists independent cinemas should ban all profitable films immediately', 'Elle réclame d’interdire tous les films rentables dans les salles indépendantes'),
          b('She admits short-term box-office receipts are the only valid measure of cinema', 'Elle reconnaît que la rentabilité immédiate reste l’unique critère valable'),
          b('She asks to end all public support for art-house theaters right away', 'Elle demande la suppression immédiate des aides publiques aux salles d’art et essai'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Ne caricaturez pas ce que je viens d’exposer" pushes back against false elitism while defending subsidies for long-term independent talent.', 'Elle rejette la caricature élitiste tout en défendant la diversité créative contre le seul critère de rentabilité immédiate.'),
        },
      ),
      dict(
        'On aurait tort d’opposer transition écologique et compétitivité industrielle.',
        {
          voice: 'm2',
          hint: b('Watch double p in opposer and final acute -é on compétitivité.', 'Deux p à opposer et accent final sur compétitivité.'),
        },
      ),
      gap(
        P.completeText,
        'On aurait ___ d’opposer ces deux priorités : il s’agit d’un faux ___ qui ___ le lien réel entre recherche et qualité des cours.',
        [['tort'], ['dilemme'], ['occulte']],
        {
          choices: [
            ['tort', 'raison', 'bémol'],
            ['dilemme', 'lapsus', 'biais'],
            ['occulte', 'abonde', 'diverge'],
          ],
          explain: b('On aurait tort de (idiom, no final d/s on tort!), false dilemma (faux dilemme), conceals (occulte).', 'Locution On aurait tort d’opposer, faux dilemme et verbe occulter.'),
        },
      ),
      sort(
        b('Sort each spoken move into Rejects False Binary, Uses Dry Studio Irony, or Clarifies Strawman.', 'Classez chaque procédé : Rejette un faux dilemme, Ironie feutrée ou Recadre une caricature.'),
        [b('Rejects False Binary', 'Rejette un faux dilemme'), b('Uses Dry Studio Irony', 'Ironie feutrée'), b('Clarifies Strawman', 'Recadre une caricature')],
        [
          ['On aurait tort d’opposer ces deux leviers', 0],
          ['On appréciera l’optimisme touchant de cette charte', 1],
          ['Ne caricaturez pas ce que je viens d’exposer', 2],
          ['C’est là un choix artificiel entre deux pôles liés', 0],
          ['On saluera cette promesse répétée depuis vingt ans', 1],
          ['Personne ici ne réclame ce que vous me prêtez', 2],
        ],
      ),
      ord(
        P.order,
        'On appréciera l’optimisme d’une charte dépourvue de toute sanction.',
        {
          tr: b('One will appreciate the optimism of a charter devoid of any penalty.', 'On appréciera l’optimisme d’une charte dépourvue de toute sanction.'),
          extra: ['jamais'],
          explain: b('Dry studio irony: On appréciera l’optimisme d’une charte dépourvue de…', 'Ironie élégante : On appréciera… dépourvue de toute sanction.'),
        },
      ),
      say(
        'On aurait tort d’opposer rigueur scientifique et clarté pédagogique.',
        b('One would be wrong to pit scientific rigor against teaching clarity.', 'On aurait tort d’opposer rigueur scientifique et clarté pédagogique.'),
      ),
      conj(
        'occulter',
        b('Present tense (ignoring or hiding a crucial element in debate)', 'Présent (passer sous silence un facteur clé en débat)'),
        [
          ['j’', 'occulte'],
          ['tu', 'occultes'],
          ['il / elle', 'occulte'],
          ['nous', 'occultons'],
          ['vous', 'occultez'],
          ['ils / elles', 'occultent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb starting with vowel o: elide j’occulte and keep double cc throughout.', 'Verbe régulier en -er : deux c constants et élision j’occulte.'),
        },
      ),
    ],
    [
      b('When a panelist says "On aurait tort d’opposer A à B", expect an answer uniting A and B rather than choosing one.', 'Quand un invité dit « On aurait tort d’opposer A à B », la réponse juste défend leur complémentarité.'),
      b('Polite ironies ("On appréciera l’optimisme…", "On saluera l’habileté…") always expose toothless pledges or uncounted costs.', 'Les formules feutrées (« On appréciera… », « On saluera… ») dénoncent toujours un angle mort ou une promesse creuse.'),
      b('During rapid interruptions ("Ne caricaturez pas…", "Personne ne méprise…"), drop the previous speaker’s exaggeration.', 'Lors d’un recadrage vif (« Ne caricaturez pas… »), écartez l’exagération de l’interlocuteur précédent.'),
      b('Remember "avoir tort" always ends in -t (never tord!).', 'Orthographe : « avoir tort » s’écrit toujours avec un t final.'),
    ],
    [
      ['un faux dilemme', b('a false dichotomy forcing an artificial choice', 'alternative trompeuse entre deux options complémentaires')],
      ['un parc pilotable', b('dispatchable power fleet (available on demand)', 'production électrique ajustable à la demande')],
      ['dépourvu de', b('devoid of / lacking completely', 'entièrement privé de')],
      ['la relève', b('the next generation / emerging talent', 'nouvelle génération prête à prendre la suite')],
      ['l’habileté comptable', b('accounting sleight of hand (ironic)', 'artifice budgétaire masquant les coûts réels')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-16-l4-subtle-qualifications-consensus', 'tef26-co-16-l4-nuances-et-consensus-partiel'],
    b('Subtle qualifications & moving toward consensus', 'Nuances fines et construction d’un consensus partiel'),
    b('Isolate the exact narrow boundary (à ceci près que, tout au plus, sous réserve expresse) separating near-allied panelists.', 'Isoler la réserve exacte qui distingue encore deux intervenants proches d’un terrain d’entente.'),
    [
      b('Decode C1 boundary markers (à ceci près que, à l’exception notable de, sous réserve expresse, tout au plus)', 'Décoder les bornes de nuance C1 (à ceci près que, à l’exception notable de, tout au plus)'),
      b('Track multi-speaker convergence in healthcare, copyright, and labor-policy panels', 'Suivre la convergence de vues dans des débats santé, droit d’auteur et social'),
      b('Distinguish broad structural consensus from a single sharp dispute over legal implementation', 'Distinguer large accord de fond et blocage précis sur la mécanique juridique'),
    ],
    13,
    [
      trap(
        b('The "Near-Agreement" trap: one narrow exception reverses the answer', 'Le piège du quasi-accord : une minuscule réserve change la réponse'),
        b(
          'In late-stage C1 roundtables, panelists often converge 90%: *« Nous validons tous la transparence des algorithmes… à ceci près que les éditeurs réclament une licence préalable là où les plateformes veulent un simple droit de retrait ! »*. Distractors claim *"All guests agree on the licensing system."* Catch **à ceci près que**, **tout au plus**, and **à l’exception notable de**: TEF tests that **exact 10% gap**!',
          'En fin de table ronde C1, les invités s’accordent souvent à 90 % : *« Tous valident la transparence… à ceci près que les éditeurs veulent une licence préalable quand les plateformes prônent le retrait ! »*. Un piège prétend que *"Tous valident la licence"*. Guettez **à ceci près que**, **tout au plus** et **à l’exception notable de** : le TEF vise cet écart précis !',
        ),
      ),
      flash(
        b('C1 precision & exception qualifiers', 'Marqueurs C1 de précision et d’exception'),
        [
          ['à ceci près que', b('save for the fact that / except that', 'sauf sur cette différence précise')],
          ['à l’exception notable de', b('with the notable exception of', 'hormis ce cas particulièrement marquant')],
          ['tout au plus', b('at most (minimizing scope or duration)', 'au maximum, sans aller plus loin')],
          ['sous réserve expresse', b('on the express condition that', 'à la condition formelle et explicite que')],
          ['loin de trancher', b('far from settling the issue', 'sans résoudre encore la question')],
          ['en guise de compromis', b('by way of compromise', 'à titre de solution intermédiaire')],
        ],
      ),
      hear(
        'Modérateur : Docteur Lemaire et madame Benali, la délégation de certaines ordonnances simples aux infirmières spécialisées fait-elle consensus ici ? Docteur : Oui sur les renouvellements chroniques, à l’exception notable des ajustements pédiatriques complexes. Madame Benali : Nous nous rejoignons donc, sous réserve expresse d’un protocole partagé avec le médecin traitant.',
        b('What exact boundary defines the agreement between the doctor and Madame Benali?', 'Quelle limite exacte encadre l’accord entre le médecin et madame Benali ?'),
        [
          b('Chronic prescription renewals under a shared physician protocol, excluding complex pediatric adjustments', 'Renouvellements chroniques avec protocole médical partagé, hormis les ajustements pédiatriques complexes'),
          b('Unlimited independent prescribing for all complex pediatric emergencies without protocols', 'Prescription autonome sans protocole y compris pour la pédiatrie complexe'),
          b('Total rejection of letting specialist nurses renew any routine prescriptions', 'Refus total d’autoriser le moindre renouvellement par les infirmières spécialisées'),
          b('Expanding nurse prescribing exclusively to complex pediatric cases', 'Extension réservée uniquement aux cas pédiatriques complexes'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('Consensus covers chronic renewals + shared protocol ("sous réserve expresse"), while excluding complex pediatrics ("à l’exception notable des ajustements pédiatriques").', 'Accord sur les renouvellements chroniques encadrés, mais exclusion claire de la pédiatrie complexe.'),
        },
      ),
      hear(
        'Éditrice : Face à l’entraînement des intelligences artificielles sur des livres protégés, tout le plateau réclame enfin la publication transparente des corpus utilisés. Juriste : Tout à fait, à ceci près que les ayants droit exigent une rémunération négociée en amont, alors que les ingénieurs proposent tout au plus un mécanisme facultatif de retrait après coup.',
        b('What precise point still divides rights-holders and engineers on this panel?', 'Quel point précis divise encore ayants droit et ingénieurs sur ce plateau ?'),
        [
          b('Upfront negotiated compensation vs at most an optional post-training opt-out mechanism', 'Rémunération négociée en amont contre simple option de retrait a posteriori'),
          b('Whether training data sources should be published transparently at all', 'Le principe même de publier de façon transparente les corpus utilisés'),
          b('Engineers demand higher upfront payments while publishers want zero compensation', 'Les ingénieurs exigent une rémunération préalable refusée par les éditeurs'),
          b('Both sides already signed a binding fee schedule excluding opt-outs', 'Les deux camps ont déjà signé un tarif unique excluant tout retrait'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('Both agree on transparency ("tout le plateau réclame"), then split right after "à ceci près que": upfront negotiated pay vs at most ("tout au plus") optional opt-out.', 'Consensus sur la transparence ; divergence exacte après « à ceci près que » sur paiement préalable contre retrait optionnel.'),
        },
      ),
      dlg(
        b('Policy roundtable: narrowing three proposals to one pilot', 'Table ronde : converger vers une clause d’évaluation'),
        b('Negotiator and union delegate trim disagreements down to one evaluation condition.', 'Rapporteure et syndicaliste réduisent les écarts autour d’une clause de bilan.'),
        [['Rapporteure', 'f2'], ['Syndicaliste', 'm']],
        [
          [0, 'Nos trois groupes valident désormais la semaine modulable sur l’année pour les ateliers saisonniers, à ceci près que l’amplitude hebdomadaire inquiète encore les délégués.', 'Our three groups now endorse annual flexible hours for seasonal workshops, except that weekly peak spans still worry delegates.'],
          [1, 'Tout juste : nous accepterons la modulation uniquement sous réserve expresse d’un plafond hebdomadaire strict et d’un bilan indépendant au bout de douze mois.', 'Exactly: we will accept flexible scheduling solely on the express condition of a strict weekly ceiling and an independent review after twelve months.'],
          [0, {
            options: [
              'Si nous inscrivons ce plafond hebdomadaire et la clause de révision annuelle dans l’accord, pouvons-nous conclure ?',
              'Donc vous rejetez définitivement toute modulation saisonnière même avec un plafond ?',
              'Parfait, supprimons le plafond hebdomadaire pour gagner du temps dès ce soir.',
            ],
            explain: b('Addressing both express conditions (weekly cap + 12-month review) locks the negotiated compromise.', 'Intégrer plafond hebdomadaire et clause de bilan annuel répond aux conditions expresses du syndicat.'),
          }],
        ],
        false,
      ),
      sort(
        b('Sort each qualifier into Strict Exclusion, Conditional Boundary, or Minimal Scope.', 'Classez chaque marqueur : Exclusion nette, Condition formelle ou Portée minimale.'),
        [b('Strict Exclusion', 'Exclusion nette'), b('Conditional Boundary', 'Condition formelle'), b('Minimal Scope', 'Portée minimale')],
        [
          ['à l’exception notable de', 0],
          ['sous réserve expresse de', 1],
          ['tout au plus', 2],
          ['hormis les cas complexes', 0],
          ['à la condition formelle que', 1],
          ['à la marge seulement', 2],
        ],
      ),
      gap(
        P.completeText,
        'Les invités s’accordent sur le diagnostic, à ___ près que le syndicat pose comme condition une révision ___ , acceptant tout au ___ un essai limité d’un an.',
        [['ceci'], ['annuelle'], ['plus']],
        {
          choices: [
            ['ceci', 'cela', 'peine'],
            ['annuelle', 'fictive', 'exclusive'],
            ['plus', 'moins', 'tôt'],
          ],
          explain: b('Fixed boundary cue à ceci près que, annual review (révision annuelle), at most (tout au plus).', 'Locutions C1 exactes : à ceci près que, révision annuelle, tout au plus.'),
        },
      ),
      ord(
        P.order,
        'Nous soutenons cette réforme sous réserve expresse d’un contrôle indépendant.',
        {
          tr: b('We support this reform on the express condition of independent oversight.', 'Nous soutenons cette réforme sous réserve expresse d’un contrôle indépendant.'),
          extra: ['jamais'],
          explain: b('Qualified endorsement: Nous soutenons… + sous réserve expresse d’un…', 'Soutien conditionnel formalisé par sous réserve expresse de.'),
        },
      ),
      dict(
        'Tous convergent sur l’objectif, à ceci près que les moyens divergent.',
        {
          voice: 'f',
          hint: b('Watch plural convergent and divergent, and singular ceci (no accent!).', 'Pluriel convergent / divergent, pronom ceci sans accent.'),
        },
      ),
      mc(
        P.choose,
        [
          b('It allows the platform only a narrow two-month grace period, stopping short of waiving data transparency rules', 'Elle accorde au plus un bref délai de deux mois sans jamais dispenser des règles de transparence'),
          b('It exempts the platform permanently from all transparency obligations', 'Elle dispense définitivement la plateforme de toute obligation de transparence'),
          b('It imposes immediate closure on day one without any transition window', 'Elle impose une fermeture immédiate sans aucun délai d’adaptation'),
          b('It extends the transition indefinitely beyond five years', 'Elle prolonge la transition sans limite au-delà de cinq ans'),
        ],
        {
          fr: 'Extrait d’un panel juridique : « Loin de blanchir les pratiques passées, ce texte accorde tout au plus un délai transitoire de deux mois aux éditeurs de logiciels, à l’exception notable des collectes biométriques qui cessent dès demain. » Quelle est la portée exacte ?',
          explain: b('"Tout au plus deux mois" minimizes the grace period, and "à l’exception notable des collectes biométriques" keeps an immediate ban on biometric tracking.', '« Tout au plus » limite le répit à deux mois, tandis que l’exception notable maintient l’arrêt immédiat pour la biométrie.'),
        },
      ),
    ],
    [
      b('When two C1 speakers agree on 90% of a goal, zero in immediately on "à ceci près que" to catch the decisive remaining split.', 'Quand deux invités s’accordent sur l’essentiel, guettez aussitôt « à ceci près que » qui isole le dernier désaccord.'),
      b('Memorize "tout au plus" (at most / barely) vs "tout à fait" (completely): one word shifts total scope!', 'Distinguez « tout au plus » (au maximum, restrictif) de « tout à fait » (pleinement).'),
      b('Note exact exclusions marked by "à l’exception notable de" so you never generalize an exception onto the whole group.', 'Repérez « à l’exception notable de » pour éviter de généraliser une règle à un groupe exclu.'),
      b('Check express preconditions ("sous réserve expresse", "clause d’évaluation") before calling any compromise finalized.', 'Identifiez les conditions formelles (« sous réserve expresse », « bilan annuel ») qui verrouillent un accord.'),
    ],
    [
      ['à ceci près que', b('save for the detail that / except that', 'sauf sur cette divergence précise')],
      ['tout au plus', b('at the very most / merely', 'au maximum, rien de plus')],
      ['sous réserve expresse', b('on the explicit condition that', 'à la condition formelle et écrite que')],
      ['les ayants droit', b('copyright / rights holders', 'titulaires légitimes de droits sur une œuvre')],
      ['en amont', b('upstream / upfront before launch', 'préalablement, avant le démarrage')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-16-l5-graded-tef-c1-panels', 'tef26-co-16-l5-devoir-note-tef-tables-rondes'],
    b('Graded TEF Assignment: C1 Panel Debates', 'Devoir noté type TEF : tables rondes C1'),
    b('Pass a 6-clip single-play timed C1 panel assignment covering night trains, youth apprenticeships, procurement irony, research funding, water sharing, and a 3-voice digital-identity capstone.', 'Réussir un devoir noté C1 à écoute unique sur trains de nuit, apprentissage, marchés publics, université, gestion de l’eau et identité numérique à trois voix.'),
    [
      b('Solve 6 single-play timed C1 roundtable items (45s to 50s) across varied voices', 'Réussir 6 écoutes chronométrées C1 (45 s à 50 s) sur des débats rapides'),
      b('Track three-speaker coalitions, diplomatic rebuttals, dry irony, and micro-qualifications cleanly', 'Maîtriser alliances à trois voix, réfutations courtoises, ironie et réserves fines'),
      b('Pass the C1 panel synthesis cloze, conjugation (nuancer), and capstone dictation', 'Réussir synthèse, conjugaison (nuancer) et dictée de conclusion C1'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Fast Panel Debates & Rebuttals', 'Devoir noté type TEF C1 : tables rondes rapides'),
        b(
          '**2026 TEF C1 Assignment Rules**: Each clip plays **once** under a **45s to 50s countdown** with **zero penalty**. Track **who agrees or diverges**, look underneath **velvet courtesy**, spot **dry studio irony**, and preserve **exact micro-exceptions**!',
          '**Règles du devoir TEF C1** : chaque extrait passe **une seule fois** sous **chrono de 45 s à 50 s** avec **zéro point négatif**. Suivez **chaque voix**, décodez la **courtoisie réfutatrice**, repérez l’**ironie feutrée** et gardez intactes les **exceptions précises** !',
        ),
      ),
      hear(
        'Animateur : Léa veut remplacer les trains de nuit par des autocars. Thomas ? Thomas : Je me démarque de ce renoncement au rail, même sans matériel neuf. Sonia : J’abonde dans le sens de Thomas : modernisons les couchettes plutôt que de tout reporter sur la route.',
        b('How are the panelists aligned in this transport roundtable?', 'Comment les intervenants se positionnent-ils dans cette table ronde sur les transports ?'),
        [
          b('Thomas and Sonia align to defend upgrading night trains against Léa’s shift to coaches', 'Thomas et Sonia se rejoignent pour moderniser les trains de nuit contre le basculement vers l’autocar prôné par Léa'),
          b('Léa and Sonia agree on replacing all night trains with long-distance coaches', 'Léa et Sonia s’accordent pour remplacer tous les trains de nuit par des autocars'),
          b('All three panelists agree that reliable rail cars are unnecessary', 'Tous trois jugent inutile de disposer de voitures ferroviaires fiables'),
          b('Thomas rejects Sonia’s view and backs Léa’s long-distance coach plan', 'Thomas rejette l’avis de Sonia et soutient le projet d’autocars de Léa'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Léa backs coaches; Thomas rejects abandoning rail ("Je me démarque"); Sonia echoes Thomas ("j’abonde dans le sens de Thomas") to upgrade sleepers.', 'Thomas s’oppose au report routier de Léa, et Sonia abonde dans le sens de Thomas pour moderniser les couchettes.'),
        },
      ),
      hear(
        'Intervenante : Réduire la durée de l’apprentissage en entreprise pour simplifier les formalités part assurément d’une intention louable. Mais c’est faire bon marché du temps indispensable à la transmission réelle des gestes techniques en atelier : en raccourcissant le parcours, on forme des débutants précaires sans consolider leur autonomie.',
        b('What criticism does the speaker formulate behind the polite opening?', 'Quelle critique l’intervenante formule-t-elle derrière son préambule poli ?'),
        [
          b('Shortening apprenticeships sacrifices vital hands-on skill transfer, leaving trainees less autonomous', 'Raccourcir l’apprentissage sacrifie le temps de transmission en atelier et fragilise l’autonomie des jeunes'),
          b('Shortening paperwork proves workshop training is no longer needed', 'Alléger les démarches rend la transmission des gestes techniques inutile'),
          b('She endorses cutting apprenticeship length to help beginners advance faster', 'Elle soutient la réduction de durée pour rendre les débutants autonomes plus vite'),
          b('Workshops already spend far too long teaching practical techniques', 'Les ateliers passent déjà beaucoup trop de temps sur la pratique technique'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Intention louable" softens the blow before "c’est faire bon marché du temps indispensable" warns against rushing workshop skill transfer.', 'L’éloge de l’intention précède « c’est faire bon marché du temps indispensable » sur la transmission technique.'),
        },
      ),
      hear(
        'Élu : Grâce à la règle attribuant nos chantiers scolaires uniquement au devis le moins cher, la ville réalise chaque année une économie éclatante ! Conseillère : On admirera certes la magie de cette économie de vitrine… surtout lorsqu’il faut payer trois fois plus cher deux ans après pour refaire des toitures mal isolées par le moins-disant !',
        b('What point is the councilor making through her ironic remark?', 'Que démontre la conseillère à travers sa remarque ironique ?'),
        [
          b('Picking the cheapest initial bid creates false savings because poor work forces costly repairs soon after', 'Choisir le devis le moins-disant crée une fausse économie suivie de réfections bien plus coûteuses'),
          b('She praises the mayor’s magical skill at cutting school roof costs sustainably', 'Elle admire l’efficacité durable des économies réalisées sur les toitures scolaires'),
          b('Cheapest bids guarantee triple insulation quality after two years', 'Les devis les moins chers garantissent une isolation trois fois meilleure à deux ans'),
          b('She demands keeping lowest-bid-only rules for all future school contracts', 'Elle réclame le maintien exclusif du critère du prix le plus bas'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('"On admirera certes la magie de cette économie de vitrine" sarcastically exposes false savings when shoddy roofs cost triple two years later.', 'Ironie cinglante (« magie de cette économie de vitrine ») dénonçant le coût caché des travaux au rabais.'),
        },
      ),
      hear(
        'Journaliste : Faut-il flécher l’essentiel des subventions publiques vers des filières immédiatement rentables ou protéger les humanités ? Rectrice : Ne nous enfermons pas dans cette opposition stérile : les technologies les plus pointues recrutent aujourd’hui des diplômés capables d’esprit critique et d’éthique, deux compétences nourries précisément par les sciences humaines.',
        b('How does the university rector dismantle the journalist’s framing?', 'Comment la rectrice déconstruit-elle la question du journaliste ?'),
        [
          b('She rejects the artificial clash, noting advanced tech increasingly needs critical-thinking and ethics from humanities', 'Elle rejette une opposition stérile, soulignant que la haute technologie recrute sens critique et éthique issus des humanités'),
          b('She agrees universities should abolish humanities to fund profitable tech tracks alone', 'Elle propose de supprimer les humanités au profit des seules filières immédiatement rentables'),
          b('She argues humanities graduates lack any value in technical industries', 'Elle juge les compétences des sciences humaines inutiles dans les secteurs de pointe'),
          b('She blames technology companies for refusing to hire critical thinkers', 'Elle reproche aux entreprises technologiques de refuser tout profil critique'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('"Ne nous enfermons pas dans cette opposition stérile" exposes the false binary and connects advanced tech directly to humanities skills.', 'Elle récuse le faux dilemme en montrant l’apport concret des humanités aux métiers technologiques.'),
        },
      ),
      hear(
        'Représentant agricole : Sur le partage de l’eau estivale, exploitants et associations se rejoignent enfin sur la priorité donnée à l’eau potable et à l’entretien des rivières, à ceci près que nous réclamons le droit de remplir les retenues uniquement en plein hiver lors des crues excédentaires, là où les écologistes redoutent tout prélèvement même hivernal.',
        b('What exact issue separates farmers and environmental groups despite their shared priorities?', 'Quel point précis oppose encore agriculteurs et écologistes malgré leur accord sur les priorités ?'),
        [
          b('Whether filling agricultural reservoirs from excess winter floodwaters should be permitted', 'La possibilité de remplir les retenues agricoles grâce aux crues hivernales excédentaires'),
          b('Whether drinking water should take top priority during summer droughts', 'La priorité accordée à l’eau potable pendant les sécheresses d’été'),
          b('Farmers demand pumping directly from rivers during summer peaks instead of winter', 'Les agriculteurs veulent pomper en été au lieu de stocker l’hiver'),
          b('Environmentalists push to fill massive reservoirs even faster every winter', 'Les écologistes réclament de remplir encore davantage de retenues chaque hiver'),
        ],
        {
          voice: 'm',
          timer: 50,
          explain: b('Shared ground covers drinking water + river health; "à ceci près que" pinpoints the split on winter floodwater reservoir filling.', 'Accord sur eau potable et rivières ; divergence exacte après « à ceci près que » sur le remplissage hivernal.'),
        },
      ),
      hear(
        'Modératrice : Où en est le portefeuille numérique ? Juriste : J’abonde dans le sens d’un outil souverain gratuit. Banquier : Sous réserve expresse d’un contrôle sans traçage publicitaire, nous suivons. Chercheuse : Tous deux oublient pourtant qu’un tel outil sans guichet humain creusera l’exclusion.',
        b('Capstone check: how do the three voices relate in this closing digital-identity debate?', 'Synthèse : comment les trois voix s’articulent-elles dans ce débat final ?'),
        [
          b('Lawyer and banker agree conditionally on decentralized non-tracked digital ID, while the researcher warns omitting human desks risks exclusion', 'Juriste et banquier valident l’outil sous garde-fou de confidentialité, mais la chercheuse exige de maintenir des guichets humains contre l’exclusion'),
          b('All three reject digital identity wallets completely even with privacy protections', 'Tous trois rejettent catégoriquement le portefeuille numérique malgré les garanties'),
          b('The banker demands ad tracking while the lawyer opposes free access for citizens', 'Le banquier réclame un traçage publicitaire et la juriste refuse la gratuité'),
          b('The researcher opposes maintaining staffed desks for digitally excluded citizens', 'La chercheuse s’oppose au maintien de guichets humains pour les personnes isolées'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('Lawyer supports free sovereign tool; Banker backs it under strict privacy/no-ad-tracking safeguard; Researcher warns both that skipping staffed human counters widens exclusion.', 'Ralliement conditionnel juriste-banquier sur la vie privée, complété par l’alerte d’exclusion numérique de la chercheuse.'),
        },
      ),
      gap(
        P.completeText,
        'En table ronde C1, évitez le faux ___ , décodez l’ironie d’une « ___ de vitrine », et notez l’écart après « à ___ près que » pour cerner le point bloquant.',
        [['dilemme'], ['économie'], ['ceci']],
        {
          choices: [
            ['dilemme', 'bémol', 'devis'],
            ['économie', 'charte', 'voiture'],
            ['ceci', 'cela', 'tout'],
          ],
          explain: b('False binary (faux dilemme), window-dressing savings (économie de vitrine), exact split cue (à ceci près que).', 'Faux dilemme, économie de vitrine et charnière exacte à ceci près que.'),
        },
      ),
      ord(
        P.order,
        'Ce texte fait consensus à ceci près que son financement reste flou.',
        {
          tr: b('This bill enjoys consensus except that its funding remains vague.', 'Ce texte fait consensus à ceci près que son financement reste flou.'),
          extra: ['jamais'],
          explain: b('Broad consensus (Ce texte fait consensus) + narrow boundary cue (à ceci près que son financement reste flou).', 'Accord large nuancé immédiatement par à ceci près que.'),
        },
      ),
      conj(
        'nuancer',
        b('Present tense (remember cedilla ç before o in nous nuançons!)', 'Présent (attention à la cédille ç devant o à nous nuançons !)'),
        [
          ['je', 'nuance'],
          ['tu', 'nuances'],
          ['il / elle', 'nuance'],
          ['nous', 'nuançons'],
          ['vous', 'nuancez'],
          ['ils / elles', 'nuancent'],
        ],
        {
          given: [0, 4],
          explain: b('Verbs in -cer take ç before a or o: nous nuançons preserves the soft s sound.', 'Les verbes en -cer prennent une cédille devant o : nous nuançons.'),
        },
      ),
      dict(
        'Ne nous enfermons pas dans une opposition stérile entre deux besoins complémentaires.',
        {
          voice: 'm',
          hint: b('Watch double p in opposition and plural -s on deux besoins complémentaires.', 'Attention à opposition (deux p) et à l’accord pluriel de deux besoins complémentaires.'),
        },
      ),
    ],
    [
      b('In three-voice roundtables, track whether Guest 3 widens the debate (bringing in human exclusion) or aligns with Guest 1 or 2.', 'À trois voix, vérifiez si le troisième intervenant rejoint un camp ou élargit le débat à un angle oublié.'),
      b('Spot "intention louable" or "magie comptable" as warning lights for polite rebuttals or dry studio irony.', 'Repérez « intention louable » et « magie d’une économie » comme signaux de réfutation courtoise ou d’ironie.'),
      b('Never mistake an uncountable false-binary trap ("opposer X à Y") for actual opposition when the panelist links both.', 'Ne tombez pas dans le faux dilemme : quand l’expert relie X et Y, rejetez les options qui les opposent.'),
      b('Guard 2026 TEF CO discipline: listen to the very end of the third speaker before confirming your final choice.', 'Discipline TEF CO 2026 : écoutez jusqu’à la dernière voix du plateau avant de verrouiller votre réponse.'),
    ],
    [
      ['une économie de vitrine', b('cosmetic / short-term illusory saving', 'économie apparente masquant un surcoût ultérieur')],
      ['le moins-disant', b('lowest-priced bidder (often cutting quality)', 'candidat retenant l’offre au prix le plus bas')],
      ['flécher des crédits', b('to earmark / direct public funds toward', 'orienter précisément des subventions vers un secteur')],
      ['une retenue hivernale', b('winter water-storage basin / reservoir', 'bassin de stockage rempli l’hiver')],
      ['un guichet humain', b('staffed in-person service desk', 'accueil assuré physiquement par des agents')],
    ],
  ),
];

export default lessons;

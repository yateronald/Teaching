import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Train C1 editorial precision for TEF Expression Écrite Section B on digital privacy, youth protection online, and platform regulation. You will separate free expression from algorithmic amplification, expose surveillance contradictions cleanly, and write authoritative 220-248 word reader letters.',
    'Affûtez votre plume de niveau C1 en section B du TEF sur la vie privée numérique, la protection des mineurs et la régulation des plateformes. Vous apprendrez à distinguer liberté d’expression et amplification algorithmique, à déjouer les paradoxes de la surveillance et à rédiger des lettres de 220 à 248 mots.',
  ),
  outcomes: [
    b('Distinguish protected user speech from opaque algorithmic promotion in C1 legal-civic French', 'Distinguer expression individuelle et promotion algorithmique dans un français C1 rigoureux'),
    b('Avoid both techno-panic clichés and self-contradictory identity-check proposals', 'Éviter les clichés alarmistes et les propositions contradictoires sur l’identité en ligne'),
    b('Compare targeted behavioral tracking against contextual advertising and privacy-safe design', 'Opposer pistage comportemental, publicité contextuelle et conception respectueuse des données'),
    b('Produce polished 205-260 word C1 reader letters with nuanced concession and institutional precision', 'Rédiger des lettres C1 de 205 à 260 mots mêlant concession nuancée et précision institutionnelle'),
  ],
};

const DOC_TRIBUNE_ALGORITHMES: Doc = {
  look: 'article',
  title: b('Tribune numérique : Responsabilité des plateformes', 'Tribune numérique : Responsabilité des plateformes'),
  text: '« Les grands réseaux sociaux devraient être légalement tenus responsables de chaque contenu trompeur publié par leurs utilisateurs. »\n- Cahier société et technologies',
};

const DOC_IDENTITE_BIOMETRIQUE: Doc = {
  look: 'article',
  title: b('Débat public : Anonymat en ligne', 'Débat public : Anonymat en ligne'),
  text: '« Pour assainir les échanges numériques, chacun devrait obligatoirement s’inscrire sur les réseaux sociaux avec sa pièce d’identité officielle. »\n- Courrier des lecteurs',
};

const DOC_LET_PLATEFORMES: Doc = {
  look: 'letter',
  title: b('Extrait C1 : Réguler la conception', 'Extrait C1 : Réguler la conception'),
  text: 'Si l’inquiétude des parents face aux contenus anxiogènes est pleinement légitime, une interdiction générale avant seize ans contournerait difficilement les réseaux parallèles. En revanche, imposer par la loi la désactivation des fils algorithmiques addictifs pour les mineurs agirait directement à la source.',
};

const DOC_SUJET_MINEURS: Doc = {
  look: 'article',
  title: b('Sujet d’atelier C1 : Jeunesse et réseaux', 'Sujet d’atelier C1 : Jeunesse et réseaux'),
  text: '« Il faudrait interdire totalement l’accès aux réseaux sociaux aux jeunes de moins de seize ans afin de préserver leur santé mentale. »\nRédigez une lettre argumentée au journal (205 à 260 mots).',
};

const DOC_EXAM_PUB_CIBLEE: Doc = {
  look: 'article',
  title: b('Sujet type TEF C1 : Données et publicité ciblée', 'Sujet type TEF C1 : Données et publicité ciblée'),
  text: '« Pour protéger la vie privée des citoyens, la collecte de données personnelles à des fins publicitaires devrait être purement et simplement interdite. »\nRédigez une lettre au lecteur (205 à 260 mots) défendant une position structurée et nuancée.',
};

const C = 'tef26-eeb-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-07-l1-digital-privacy-framing', 'tef26-eeb-07-l1-vie-privee-et-cadrage'],
    b('Balancing expression, youth safety & platform rules', 'Peser liberté d’expression, jeunesse et régulation'),
    b('Separate free speech from algorithmic amplification and frame C1 regulatory trade-offs clearly.', 'Distinguer liberté d’expression et amplification algorithmique pour poser des arbitrages C1 précis.'),
    [
      b('Meet C1 TEF Writing expectations: conceptual precision over surface opinion', 'Répondre aux critères C1 du TEF : précision conceptuelle au-delà de l’opinion simple'),
      b('Distinguish content censorship from regulating engagement algorithms', 'Distinguer censure du discours et encadrement des algorithmes de recommandation'),
      b('Use exact C1 institutional vocabulary on platforms, consent, and data protection', 'Employer un lexique institutionnel C1 sur plateformes, consentement et données'),
    ],
    12,
    [
      exam(
        b('What distinguishes C1 from B2 on digital regulation prompts', 'Ce qui distingue C1 et B2 sur la régulation numérique'),
        b(
          'At B2, candidates rightly explain pros and cons of social media. To reach **C1 / NCLC 9-10**, examiners expect **institutional and conceptual precision**: distinguish **user speech** from **algorithmic amplification**, **general surveillance** from **targeted accountability**, and **surface consent** from **informed choice**.',
          'Au niveau B2, un candidat expose avantages et risques des réseaux. Pour viser le **C1 / NCLC 9-10**, le jury attend une **précision conceptuelle et juridique** : distinguer **parole individuelle** et **amplification algorithmique**, **surveillance de masse** et **responsabilité ciblée**, **clic rapide** et **consentement éclairé**.',
        ),
      ),
      card(
        b('Three high-leverage C1 tensions in digital debates', 'Trois tensions clés des débats numériques au niveau C1'),
        b(
          'Frame platform debates around genuine democratic trade-offs rather than blaming technology as a whole:',
          'Structurez vos arguments autour de vrais arbitrages démocratiques plutôt que de condamner la technologie en bloc :',
        ),
        {
          ex: [
            ['Liberté d’expression vs amplification commerciale', b('Platforms are neutral hosts only until their algorithms actively boost outrage.', 'Les plateformes restent hébergeurs tant que leurs algorithmes ne poussent pas l’outrance.')],
            ['Protection des mineurs vs confidentialité universelle', b('Age checks must never force every adult citizen to upload government IDs.', 'Vérifier l’âge ne doit pas imposer à chaque adulte de livrer sa pièce d’identité.')],
            ['Gratuité apparente vs souveraineté des données', b('Free access funded by invasive profiling shifts hidden costs onto users.', 'La gratuité financée par le profilage transfère un coût invisible sur les usagers.')],
          ],
        },
      ),
      flash(
        b('C1 platform-regulation collocations', 'Collocations C1 : vie privée et plateformes'),
        [
          ['la captation de l’attention', b('attention capture / engagement harvesting', 'stratégie visant à retenir l’utilisateur le plus longtemps possible')],
          ['le profilage algorithmique', b('algorithmic profiling', 'analyse automatisée des comportements pour cibler un individu')],
          ['la responsabilité éditoriale', b('editorial liability', 'obligation juridique portant sur les contenus mis en avant')],
          ['le consentement éclairé', b('informed consent', 'accord donné librement après information claire et loyale')],
          ['la vérification d’âge', b('age verification', 'contrôle technique de l’âge requis d’un usager')],
          ['la souveraineté des données', b('data sovereignty / ownership control', 'maîtrise juridique et technique de ses informations personnelles')],
        ],
      ),
      doc(
        DOC_TRIBUNE_ALGORITHMES,
        b('Which thesis reflects C1 legal-civic nuance on platform liability?', 'Quelle thèse traduit la meilleure nuance juridique C1 sur la responsabilité des plateformes ?'),
        [
          b('While platforms cannot pre-screen billions of private posts without triggering censorship, they should answer legally whenever their recommendation algorithms amplify illegal harm.', 'S’il est irréaliste d’imposer un contrôle préalable sur chaque message sans dérive censoriale, les plateformes doivent répondre de l’amplification algorithmique de contenus illicites.'),
          b('Platforms should delete every single post containing any criticism before any user reads it.', 'Les plateformes doivent supprimer d’avance toute critique avant même sa publication.'),
          b('Social networks are only innocent pipes and carry zero responsibility for what trends.', 'Les réseaux sociaux sont des tuyaux neutres sans aucune responsabilité sur les tendances.'),
          b('Everyone writes things online nowadays, so laws can never apply to internet companies.', 'Tout le monde écrit en ligne aujourd’hui, aucune loi ne peut donc viser les entreprises.'),
        ],
        {
          timer: 45,
          explain: b('Option 1 cleanly separates pre-publication censorship ("contrôle préalable") from algorithmic promotion liability ("amplification algorithmique").', 'La première option sépare finement la censure préalable (à éviter) et la responsabilité liée aux choix de recommandation algorithmique.'),
        },
      ),
      sort(
        b('Classify these C1 arguments by regulatory pillar.', 'Classez ces arguments C1 selon leur pilier réglementaire.'),
        [b('Algorithmic accountability', 'Responsabilité des algorithmes'), b('Privacy safeguards', 'Protection des données'), b('Free-expression protection', 'Garantie d’expression')],
        [
          ['Rendre transparents les critères qui propulsent une vidéo virale.', 0],
          ['Limiter la collecte au strict minimum nécessaire au fonctionnement du service.', 1],
          ['Éviter le filtrage automatique qui supprime par erreur des débats politiques.', 2],
          ['Auditer régulièrement les biais des systèmes de recommandation.', 0],
          ['Garantir un recours humain rapide lorsqu’un compte est suspendu à tort.', 2],
          ['Interdire le recoupement caché des historiques de navigation entre sites tiers.', 1],
        ],
      ),
      mc(
        P.best,
        [
          b('Madame, Monsieur, votre débat sur la responsabilité des plateformes touche au cœur d’un équilibre démocratique délicat entre libre expression et régulation des algorithmes.', 'Madame, Monsieur, votre débat sur la responsabilité des plateformes touche au cœur d’un équilibre démocratique délicat entre libre expression et régulation des algorithmes.'),
          b('Madame, Monsieur, internet est devenu très dangereux et il faut punir tous les réseaux sociaux dès maintenant.', 'Madame, Monsieur, internet est devenu très dangereux et il faut punir tous les réseaux sociaux dès maintenant.'),
          b('Cher journal, les réseaux sociaux ont des bons côtés et des mauvais côtés dans la vie moderne.', 'Cher journal, les réseaux sociaux ont des bons côtés et des mauvais côtés dans la vie moderne.'),
          b('Bonjour, je pense que les lois numériques sont trop compliquées pour les citoyens ordinaires.', 'Bonjour, je pense que les lois numériques sont trop compliquées pour les citoyens ordinaires.'),
        ],
        {
          fr: 'Quelle phrase d’ouverture situe d’emblée la lettre au niveau C1 ?',
          explain: b('Names the core democratic tension ("équilibre démocratique délicat") concisely with formal editorial tone.', 'Pose aussitôt l’arbitrage central (« équilibre démocratique délicat ») avec concision et registre soutenu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les sites gardent nos informations en secret', 'les plateformes pratiquent une collecte opaque de données'],
          ['le système choisit quoi montrer aux gens', 'l’algorithme hiérarchise la visibilité des publications'],
          ['vérifier avant que le message soit publié', 'instaurer une censure préalable automatisée'],
          ['les utilisateurs ne comprennent pas les règles', 'les conditions générales manquent de lisibilité'],
          ['donner une amende importante à l’entreprise', 'infliger des sanctions financières dissuasives'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Sans instaurer de ___ préalable, le législateur peut exiger davantage de ___ sur les mécanismes d’___ algorithmique qui favorisent les contenus polarisants.',
        [['censure'], ['transparence'], ['amplification']],
        {
          choices: [
            ['censure', 'publicité', 'gratuité'],
            ['transparence', 'vitesse', 'silence'],
            ['amplification', 'anonymat', 'effacement'],
          ],
          explain: b('« Censure préalable » (prior censorship), « transparence » (transparency), and « amplification algorithmique » (algorithmic amplification).', 'Collocations juridiques exactes : censure préalable, transparence et amplification algorithmique.'),
        },
      ),
      ord(
        P.order,
        'La régulation doit encadrer les algorithmes sans instaurer de censure préalable .',
        {
          tr: b('Regulation must govern algorithms without instituting prior censorship.', 'La régulation doit encadrer les algorithmes sans instaurer de censure préalable.'),
          extra: ['jamais'],
          explain: b('Main clause (La régulation doit encadrer les algorithmes) + balanced limit (sans instaurer de censure préalable).', 'Sujet + verbe modal + complément, suivi du garde-fou « sans instaurer de… ».'),
        },
      ),
      conj(
        'restreindre',
        b('Present tense (limiting invasive data collection)', 'Présent (comme craindre : limiter un usage excessif)'),
        [
          ['je', 'restreins'],
          ['tu', 'restreins'],
          ['il / elle', 'restreint'],
          ['nous', 'restreignons'],
          ['vous', 'restreignez'],
          ['ils / elles', 'restreignent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular drops -d- (je restreins, il restreint); plural changes -nd- to -gn- (nous restreignons, ils restreignent).', 'Le d disparaît au singulier (il restreint) et devient -gn- au pluriel (nous restreignons, ils restreignent).'),
        },
      ),
      say(
        'Réguler l’amplification algorithmique ne revient nullement à censurer les opinions individuelles.',
        b('Regulating algorithmic amplification in no way amounts to censoring individual opinions.', 'Réguler l’amplification algorithmique ne revient nullement à censurer les opinions individuelles.'),
        { tip: b('Emphasize "nullement" cleanly to reinforce the distinction.', 'Appuyez légèrement sur « nullement » pour marquer la réfutation C1.') },
      ),
    ],
    [
      b('Anchor C1 digital letters in clear distinctions: speech vs amplification, transparency vs censorship.', 'Ancrez vos lettres C1 dans des distinctions nettes : expression contre amplification, transparence contre censure.'),
      b('Use institutional precision: consentement éclairé, profilage algorithmique, responsabilité éditoriale.', 'Employez le lexique institutionnel : consentement éclairé, profilage algorithmique, responsabilité éditoriale.'),
      b('Avoid treating the internet as a monolith; address specific design mechanisms.', 'Ne traitez jamais « internet » comme un bloc uniforme ; ciblez des mécanismes précis.'),
    ],
    [
      ['la captation de l’attention', b('attention harvesting', 'stratégie de rétention prolongée sur une plateforme')],
      ['le profilage algorithmique', b('algorithmic profiling', 'catégorisation automatisée des utilisateurs à partir de leurs traces')],
      ['une dérive censoriale', b('slippery slope toward censorship', 'glissement vers une restriction abusive de la parole')],
      ['l’amplification (f.)', b('algorithmic boosting / amplification', 'mise en avant artificielle d’un contenu par un algorithme')],
      ['le consentement éclairé', b('informed consent', 'accord libre fondé sur une information transparente')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-07-l2-c1-mechanics-platform-traps', 'tef26-eeb-07-l2-mecanismes-et-pieges-c1'],
    b('Platform accountability vs surveillance traps', 'Responsabilité algorithmique ou surveillance : pièges C1'),
    b('Expose unintended privacy contradictions in digital ID proposals and replace panic clichés with structural insight.', 'Déjouer les contradictions sécuritaires sur l’identité en ligne et remplacer les clichés par une analyse structurelle.'),
    [
      b('Spot self-contradictory proposals that sacrifice privacy to supposedly protect safety', 'Repérer les propositions qui sacrifient la vie privée au nom de la protection'),
      b('Distinguish anonymity, pseudonymity, and verified trust mechanisms', 'Distinguer anonymat complet, pseudonymat et preuve d’âge sans stockage de données'),
      b('Avoid techno-panic clichés in favor of verifiable design and governance rules', 'Remplacer les clichés alarmistes par des règles précises de conception et d’audit'),
    ],
    12,
    [
      trap(
        b('The privacy contradiction and techno-panic traps', 'Le piège de la contradiction sécuritaire et de la panique morale'),
        b(
          'At C1, never demand « suppressing all online anonymity to protect privacy »: requiring official IDs or facial scans for every login creates **centralized biometric databases** vulnerable to leaks and intimidates whistleblowers. Likewise, skip vague panics like « Les écrans détruisent toute humanité ».',
          'Au niveau C1, évitez de réclamer la fin de l’anonymat tout en prétendant défendre la vie privée : exiger une pièce d’identité ou un scan facial crée des **fichiers centralisés vulnérables aux piratages** et menace les lanceurs d’alerte. Écartez aussi les formules catastrophistes sur « les écrans qui détruisent l’humanité ».',
        ),
      ),
      tip(
        b('Cite privacy-preserving design solutions', 'Citer des alternatives respectueuses de la vie privée'),
        b(
          'Earn instant C1 credibility by naming **pseudonymat** (traceable to judges only under legal warrant), **tiers de confiance** (trusted third-party age tokens without storing IDs), and **paramétrage protecteur par défaut** (privacy-by-default settings).',
          'Gagnez aussitôt en crédibilité C1 en évoquant le **pseudonymat** (levé uniquement sur décision judiciaire), le **tiers de confiance** (preuve d’âge sans conservation de la pièce d’identité) et le **paramétrage protecteur par défaut**.',
        ),
      ),
      flash(
        b('C1 privacy & governance vocabulary', 'Lexique C1 : gouvernance et vie privée'),
        [
          ['le pistage publicitaire', b('advertising tracking', 'suivi continu de la navigation pour cibler des annonces')],
          ['un tiers de confiance', b('a trusted third party', 'organisme neutre vérifiant un statut sans exposer les données')],
          ['un lanceur d’alerte', b('a whistleblower', 'personne révélant un abus grave d’intérêt général')],
          ['l’effet de bulle', b('filter bubble effect', 'enfermement dans des contenus confirmant toujours le même avis')],
          ['la monétisation des données', b('data monetization', 'transformation d’informations personnelles en revenu commercial')],
          ['l’opacité des critères', b('opacity of ranking criteria', 'absence de transparence sur le fonctionnement d’un système')],
        ],
      ),
      doc(
        DOC_IDENTITE_BIOMETRIQUE,
        b('What hidden risk does mandatory official-ID registration for all social media users introduce?', 'Quel risque majeur l’inscription obligatoire avec pièce d’identité officielle fait-elle courir ?'),
        [
          b('It exposes whistleblowers and vulnerable citizens while turning private platforms into massive identity-theft targets.', 'Elle fragilise lanceurs d’alerte et personnes vulnérables tout en transformant les plateformes en cibles massives de piratage.'),
          b('It guarantees that fake news and automated bots vanish permanently from every website.', 'Elle garantit la disparition définitive des fausses nouvelles et des comptes automatisés.'),
          b('It protects user privacy automatically by storing passports on foreign ad servers.', 'Elle protège automatiquement la vie privée en confiant les passeports à des régies publicitaires.'),
          b('It improves freedom of expression by forcing dissidents to publish their home address.', 'Elle renforce la liberté d’expression en obligeant les opposants à s’identifier publiquement.'),
        ],
        {
          timer: 45,
          explain: b('Option 1 captures the exact C1 counter-argument: cybersecurity concentration risk + chilling effect on vulnerable voices.', 'L’argument C1 montre l’effet pervers : concentration de données sensibles piratables et autocensure des plus vulnérables.'),
        },
      ),
      mc(
        P.best,
        [
          b('Le pseudonymat protège la parole critique face aux pressions sociales, tandis que la justice conserve la possibilité d’identifier un auteur d’infraction sur réquisition légale.', 'Le pseudonymat protège la parole critique face aux pressions sociales, tandis que la justice conserve la possibilité d’identifier un auteur d’infraction sur réquisition légale.'),
          b('Sans carte d’identité à l’écran, personne ne peut jamais retrouver un cyberharceleur dans un pays démocratique.', 'Sans carte d’identité à l’écran, personne ne peut jamais retrouver un cyberharceleur dans un pays démocratique.'),
          b('Les téléphones intelligents empêchent les gens de se parler et détruiront bientôt la langue française.', 'Les téléphones intelligents empêchent les gens de se parler et détruiront bientôt la langue française.'),
          b('Pour défendre la vie privée, l’État devrait obliger chaque citoyen à filmer son visage avant d’ouvrir une page web.', 'Pour défendre la vie privée, l’État devrait obliger chaque citoyen à filmer son visage avant d’ouvrir une page web.'),
        ],
        {
          fr: 'Quel énoncé évite à la fois l’alarmisme et la contradiction sur la vie privée ?',
          explain: b('Distinguishes everyday public pseudonymity from judicial accountability ("sur réquisition légale"), dismantling the myth of total impunity.', 'Distingue pseudonymat public et traçabilité judiciaire sur réquisition, évitant à la fois panique et contradiction.'),
        },
      ),
      sort(
        b('Sort these technical/legal practices by their actual effect on digital rights.', 'Classez ces pratiques selon leur effet réel sur les droits numériques.'),
        [b('Strengthens privacy', 'Renforce la vie privée'), b('Creates surveillance or leak risk', 'Crée un risque de surveillance ou fuite'), b('Improves platform accountability', 'Responsabilise la plateforme')],
        [
          ['Vérification de majorité par jeton anonyme auprès d’un tiers de confiance.', 0],
          ['Stockage centralisé de copies de passeports par des réseaux privés.', 1],
          ['Audit externe obligatoire des algorithmes de recommandation.', 2],
          ['Refus des cookies non essentiels en un seul clic visible.', 0],
          ['Analyse biométrique obligatoire du visage à chaque connexion.', 1],
          ['Sanctions proportionnelles au chiffre d’affaires mondial en cas d’abus.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Exiger une pièce d’identité pourrait certes ___ certains auteurs de propos haineux ; ___ , une telle mesure exposerait des personnes ___ à des représailles ou à des fuites massives.',
        [['dissuader'], ['toutefois'], ['vulnérables']],
        {
          choices: [
            ['dissuader', 'récompenser', 'anonymiser'],
            ['toutefois', 'car', 'désormais'],
            ['vulnérables', 'inexistantes', 'algorithmiques'],
          ],
          explain: b('Concessive move: « pourrait certes dissuader » (might indeed deter) followed by pivot « toutefois » and « personnes vulnérables ».', 'Concession équilibrée : « pourrait certes dissuader », pivot « toutefois » et adjectif exact « vulnérables ».'),
        },
      ),
      ord(
        P.order,
        'Supprimer l’anonymat fragiliserait d’abord les lanceurs d’alerte et les dissidents .',
        {
          tr: b('Abolishing anonymity would first endanger whistleblowers and dissidents.', 'Supprimer l’anonymat fragiliserait d’abord les lanceurs d’alerte et les dissidents.'),
          extra: ['toujours'],
          explain: b('Infinitive subject (Supprimer l’anonymat) + conditional verb (fragiliserait) + focus adverb (d’abord) + direct object.', 'Infinitif sujet suivi du conditionnel « fragiliserait » pour exprimer le risque.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le pistage publicitaire', b('behavioral ad tracking', 'suivi des traces en ligne à des fins commerciales')],
          ['un lanceur d’alerte', b('a whistleblower', 'citoyen signalant une atteinte grave à l’intérêt public')],
          ['un tiers de confiance', b('a trusted intermediary', 'entité neutre attestant une condition sans livrer l’identité')],
          ['la modération humaine', b('human content moderation', 'examen contextualisé des signalements par des équipes formées')],
          ['l’opacité algorithmique', b('algorithmic opacity', 'impossibilité de vérifier les règles de tri d’un service')],
        ],
      ),
      conj(
        'contraindre',
        b('Present tense (compelling platforms to comply)', 'Présent (comme plaindre : imposer une règle légale)'),
        [
          ['je', 'contrains'],
          ['tu', 'contrains'],
          ['il / elle', 'contraint'],
          ['nous', 'contraignons'],
          ['vous', 'contraignez'],
          ['ils / elles', 'contraignent'],
        ],
        {
          given: [0, 4],
          explain: b('Matches restreindre and craindre: -ns, -ns, -nt in singular, -gn- in plural.', 'Suit le modèle de craindre : je contrains, il contraint, nous contraignons, ils contraignent.'),
        },
      ),
      mc(
        P.best,
        [
          b('Au-delà de la seule responsabilité des parents, l’architecture même de ces applications appelle un encadrement strict.', 'Au-delà de la seule responsabilité des parents, l’architecture même de ces applications appelle un encadrement strict.'),
          b('En outre, les parents sont mauvais et les téléphones devraient être interdits le mercredi.', 'En outre, les parents sont mauvais et les téléphones devraient être interdits le mercredi.'),
          b('Deuxièmement, j’aimerais maintenant passer à un autre point de mon texte argumentatif.', 'Deuxièmement, j’aimerais maintenant passer à un autre point de mon texte argumentatif.'),
          b('Cela prouve donc que la technologie reste impossible à contrôler pour les gouvernements.', 'Cela prouve donc que la technologie reste impossible à contrôler pour les gouvernements.'),
        ],
        {
          fr: 'Quelle transition relie le mieux le rôle des familles à l’obligation de conception sûre des plateformes ?',
          explain: b('« Au-delà de… » validates parental duty while pivoting naturally to software architecture (« l’architecture même… »).', '« Au-delà de… » intègre le thème précédent sans répétition mécanique pour ouvrir sur la conception logicielle.'),
        },
      ),
    ],
    [
      b('Never contradict your privacy stance by demanding centralized ID uploads or face scans.', 'Ne contredisez jamais votre défense de la vie privée en réclamant des fichiers biométriques centralisés.'),
      b('Cite concrete alternatives: pseudonymity + judicial warrant, trusted third-party age tokens, privacy by default.', 'Nommez des solutions crédibles : pseudonymat encadré, tiers de confiance, réglages protecteurs par défaut.'),
      b('Master -aindre / -eindre verbs (contraindre, restreindre) for crisp legal-regulatory precision.', 'Maîtrisez les verbes en -aindre / -eindre (contraindre, restreindre) dans vos propositions légales.'),
    ],
    [
      ['le pseudonymat', b('pseudonymity (non-official public handle)', 'usage d’un pseudonyme public distinct de l’identité civile')],
      ['une réquisition légale', b('a judicial warrant / legal order', 'demande officielle d’un juge lors d’une enquête')],
      ['un jeton anonyme', b('an anonymous verification token', 'preuve cryptographique validant un critère sans nommer la personne')],
      ['le paramétrage par défaut', b('default privacy settings', 'réglages initiaux appliqués dès la création d’un compte')],
      ['les représailles (f. pl.)', b('retaliation / reprisals', 'mesures de vengeance contre un auteur critique')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-07-l3-editorial-clinic-debates', 'tef26-eeb-07-l3-clinique-editoriale-numerique'],
    b('Editorial clinic: youth bans & algorithmic rules', 'Clinique éditoriale : mineurs et algorithmes'),
    b('Practice subtle C1 concessions, independent audit arguments, and concrete examples in an editorial dialogue.', 'Travailler concessions C1, audits indépendants et exemples précis dans un échange éditorial.'),
    [
      b('Upgrade basic Certes… mais… patterns to C1 concession clauses (Si…, Quand bien même…)', 'Remplacer « Certes… mais… » par des concessions C1 variées (Si…, Quand bien même…)'),
      b('Critique self-regulation and youth bans with realistic enforcement arguments', 'Critiquer l’autorégulation et les interdits simplistes par des arguments d’application concrets'),
      b('Build strong concrete examples around dark patterns and addictive feeds', 'Construire des exemples précis autour des interfaces trompeuses et fils infinis'),
    ],
    13,
    [
      card(
        b('C1 concession architecture beyond « Certes… mais… »', 'Architecture C1 de la concession au-delà de « Certes… mais… »'),
        b(
          'C1 examiners notice when every concession starts with *Certes*. Rotate three graceful C1 frames: **1. Si + indicatif…, il n’en demeure pas moins que…**; **2. Quand bien même + conditionnel…, cela ne saurait justifier…**; **3. Force est de reconnaître que…, sans pour autant…**.',
          'Au niveau C1, évitez de commencer chaque concession par *Certes*. Alternez trois tournures fluides : **1. Si + indicatif…, il n’en demeure pas moins que…** ; **2. Quand bien même + conditionnel…, cela ne saurait justifier…** ; **3. Force est de reconnaître que…, sans pour autant…**.',
        ),
      ),
      doc(
        DOC_LET_PLATEFORMES,
        b('Why does the concession in this C1 excerpt strengthen the author’s argument?', 'Pourquoi la concession de cet extrait C1 renforce-t-elle la thèse de l’auteur ?'),
        [
          b('It shows empathy for parental anxiety before demonstrating why banning teenagers fails to fix addictive platform mechanics.', 'Elle valide l’inquiétude légitime des parents avant de montrer pourquoi interdire les ados laisse intacte la mécanique addictive.'),
          b('It agrees completely that under-16s should be banned from all internet access immediately.', 'Elle approuve sans réserve l’interdiction totale d’internet avant seize ans.'),
          b('It blames parents exclusively for failing to supervise teenagers twenty-four hours a day.', 'Elle rejette toute la faute sur les parents incapables de surveiller leurs enfants.'),
          b('It argues that algorithms never affect anxiety or sleep among young users.', 'Elle affirme que les algorithmes n’ont aucun impact sur le sommeil des jeunes.'),
        ],
        {
          timer: 40,
          explain: b('Validating the goal ("inquiétude légitime") disarms opponents while pivoting toward root-cause design regulation ("agirait directement à la source").', 'Valider l’objectif (« inquiétude légitime ») désarme la critique puis recentre sur la cause technique (« à la source »).'),
        },
      ),
      dlg(
        b('Editorial dialogue: under-16 ban vs algorithmic feed rules', 'Comité éditorial : interdiction sous 16 ans ou règles algorithmiques'),
        b('You are debating a draft op-ed on youth social-media laws with digital law specialist Kévin Bélanger.', 'Vous discutez d’une tribune sur l’âge minimum en ligne avec Kévin Bélanger, juriste du numérique.'),
        [['Vous', 'f'], ['Maître Bélanger', 'm']],
        [
          [0, 'Maître Bélanger, l’idée d’interdire les réseaux sociaux avant seize ans séduit de nombreux parents.', 'Mr. Bélanger, banning social media under sixteen appeals to many parents.'],
          [1, 'On le comprend aisément, mais sans contrôle fiable de l’âge, une interdiction sèche pousse vite les adolescents vers des services non régulés.', 'That is easy to understand, yet without reliable age checks, a blunt ban quickly pushes teenagers toward unregulated platforms.'],
          [0, { options: ['À cet égard, imposer des comptes neutres sans fil infini par défaut serait-il plus opérant ?', 'Par conséquent, les mineurs doivent pouvoir tout regarder sans aucune règle.', 'Donc la loi ne sert jamais à rien dans le domaine numérique.'], explain: b('Pivot toward a concrete, enforceable design mandate ("comptes neutres sans fil infini par défaut").', 'Orientez l’échange vers une règle de conception applicable (« comptes neutres sans fil infini »).') }],
          [1, 'Précisément : couper la lecture automatique et le profilage ciblé réduit l’addiction sans transformer les plateformes en contrôleurs d’identité.', 'Precisely: disabling autoplay and targeted profiling cuts addiction without turning platforms into ID police.'],
          [0, { options: ['Encore faut-il soumettre ces réglages à des audits indépendants, faute de quoi l’autorégulation reste lettre morte.', 'Très bien, les entreprises tiendront sûrement leurs promesses volontaires.', 'Ainsi, les parents n’auront plus jamais besoin de parler d’écrans à la maison.'], explain: b('Close the exchange with C1 institutional realism: independent audits prevent empty self-regulation.', 'Complétez avec réalisme institutionnel C1 : sans audit indépendant, l’autorégulation reste inefficace.') }],
        ],
        false,
      ),
      dict(
        'La transparence des algorithmes ne porte pas atteinte à la liberté d’expression.',
        {
          voice: 'm',
          hint: b('Watch plural « des algorithmes » and fixed idiom « porter atteinte à ».', 'Attention au pluriel « des algorithmes » et à l’expression « porter atteinte à ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Ainsi, lorsqu’un adolescent regarde deux vidéos sur le mal-être, le fil de recommandation s’emballe en quelques minutes faute de plafond chronologique.', 'Ainsi, lorsqu’un adolescent regarde deux vidéos sur le mal-être, le fil de recommandation s’emballe en quelques minutes faute de plafond chronologique.'),
          b('Par exemple, beaucoup de jeunes passent trop d’heures sur leur écran chaque soir après l’école.', 'Par exemple, beaucoup de jeunes passent trop d’heures sur leur écran chaque soir après l’école.'),
          b('En effet, les plateformes numériques gagnent beaucoup d’argent grâce aux utilisateurs partout dans le monde.', 'En effet, les plateformes numériques gagnent beaucoup d’argent grâce aux utilisateurs partout dans le monde.'),
          b('Par exemple, mon cousin a un téléphone portable depuis qu’il a onze ans et il joue souvent.', 'Par exemple, mon cousin a un téléphone portable depuis qu’il a onze ans et il joue souvent.'),
        ],
        {
          fr: 'Quel exemple illustre le mieux au niveau C1 le danger spécifique de la recommandation algorithmique ?',
          explain: b('Demonstrates the feedback-loop mechanism concretely (two sensitive videos -> rapid recommendation spiral), unlike generic screen-time remarks.', 'Montre concrètement la spirale de recommandation après deux clics, bien au-delà du constat banal sur le temps d’écran.'),
        },
      ),
      gap(
        P.completeText,
        'Compter sur la seule ___ des géants numériques reste illusoire, ___ d’incitations financières compatibles : seuls des audits ___ garantissent le respect des règles.',
        [['autorégulation'], ['faute'], ['indépendants']],
        {
          choices: [
            ['autorégulation', 'déconnexion', 'censure'],
            ['faute', 'grâce', 'malgré'],
            ['indépendants', 'secrets', 'facultatifs'],
          ],
          explain: b('« Autorégulation » (self-regulation), « faute de » (for lack of, negative consequence unlike « grâce à »), and « audits indépendants ».', '« Autorégulation », « faute de » (absence pénalisante) et « audits indépendants ».'),
        },
      ),
      sort(
        b('Classify these C1 drafting components.', 'Classez ces extraits selon leur fonction rédactionnelle C1.'),
        [b('C1 nuanced concession', 'Concession nuancée C1'), b('Concrete design critique', 'Critique précise de conception'), b('Weak B1 overstatement', 'Exagération faible de niveau B1')],
        [
          ['Quand bien même les chartes éthiques se multiplieraient, elles ne remplacent pas la loi.', 0],
          ['Le bouton « tout accepter » occupe tout l’écran tandis que le refus exige quatre clics.', 1],
          ['Les téléphones ont totalement détruit toute discussion familiale sur terre.', 2],
          ['Force est de constater que la modération humaine peine face au volume des messages.', 0],
          ['La lecture automatique maintient artificiellement l’utilisateur tard dans la nuit.', 1],
          ['Aujourd’hui, plus personne ne lit un livre ni ne sort dehors.', 2],
        ],
      ),
      ord(
        P.order,
        'Encore faudrait-il contraindre les plateformes à ouvrir leurs paramètres de recommandation .',
        {
          tr: b('Still, platforms would have to be compelled to open up their recommendation settings.', 'Encore faudrait-il contraindre les plateformes à ouvrir leurs paramètres de recommandation.'),
          extra: ['jamais'],
          explain: b('C1 inverted conditional opener « Encore faudrait-il + infinitive » expresses a critical prerequisite.', 'L’inversion « Encore faudrait-il… » exprime avec élégance une condition préalable indispensable.'),
        },
      ),
      conj(
        'concevoir',
        b('Present tense (designing safe interfaces by default)', 'Présent (concevoir des interfaces protectrices)'),
        [
          ['je', 'conçois'],
          ['tu', 'conçois'],
          ['il / elle', 'conçoit'],
          ['nous', 'concevons'],
          ['vous', 'concevez'],
          ['ils / elles', 'conçoivent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the cedilla ç before o (conçois, conçoit, conçoivent) and simple c before e (concevons, concevez).', 'Attention à la cédille devant o (conçois, conçoivent) mais c simple devant e (concevons).'),
        },
      ),
      say(
        'Quand bien même l’autorégulation multiplierait les chartes, elle ne saurait remplacer un audit indépendant.',
        b('Even if self-regulation multiplied ethical charters, it could never replace an independent audit.', 'Quand bien même l’autorégulation multiplierait les chartes, elle ne saurait remplacer un audit indépendant.'),
        { tip: b('Deliver "Quand bien même" smoothly as one breath unit before the main clause.', 'Enchaînez « Quand bien même » avec fluidité avant de détacher la conclusion.') },
      ),
    ],
    [
      b('Vary C1 concessions: Si…, il n’en demeure pas moins; Quand bien même…; Force est de reconnaître.', 'Variez vos concessions C1 : Si…, il n’en demeure pas moins ; Quand bien même… ; Force est de reconnaître.'),
      b('Name specific interface mechanisms (lecture automatique, fils infinis, boutons asymétriques) as examples.', 'Illustrez par des mécanismes précis d’interface (lecture automatique, fils infinis, consentement asymétrique).'),
      b('Use « faute de + nom » to expose missing incentives cleanly instead of « parce qu’il n’y a pas ».', 'Préférez « faute de + nom » à la formule lourde « parce qu’il n’y a pas de ».'),
    ],
    [
      ['l’autorégulation (f.)', b('industry self-regulation', 'respect volontaire de règles par les entreprises sans contrainte externe')],
      ['rester lettre morte', b('to remain unenforceable / a dead letter', 'ne recevoir aucune application concrète')],
      ['porter atteinte à', b('to infringe upon / undermine', 'nuire à un droit ou principe protégé')],
      ['les interfaces trompeuses', b('deceptive design / dark patterns', 'présentation graphique manipulant le choix de l’usager')],
      ['faute de', b('for lack of / in the absence of', 'en raison de l’absence de')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-07-l4-guided-letter-youth-safety', 'tef26-eeb-07-l4-atelier-lettre-mineurs-reseaux'],
    b('Guided workshop: youth bans & platform design', 'Atelier guidé : mineurs et responsabilité des plateformes'),
    b('Synthesize C1 arguments against blanket youth bans into a sharp 220-248 word reader letter.', 'Structurer des arguments C1 contre l’interdiction sèche des mineurs et rédiger une lettre de 220 à 248 mots.'),
    [
      b('Cut bloated prompt summaries down to 18-25 crisp opening words', 'Réduire le rappel du sujet à 18-25 mots pour libérer de l’espace analytique'),
      b('Replace repetitive « il faut » phrases with precise C1 regulatory verbs', 'Remplacer les « il faut » répétitifs par des verbes régulateurs C1 précis'),
      b('Write and audit a complete 205-260 word reader letter on under-16 social media bans', 'Rédiger et vérifier une lettre C1 complète de 205 à 260 mots sur les moins de seize ans'),
    ],
    13,
    [
      tip(
        b('C1 editorial economy: 18-word recap, 175-word analysis', 'Économie C1 : 18 mots de rappel, 175 mots d’analyse'),
        b(
          'At B2, many writers spend 55 words repeating the prompt before stating their view. At **C1**, compress the prompt reference into **one tight subordinate clause** inside a formal opening sentence, freeing precious room inside 220-248 words for **three deep arguments and a sharp refutation**.',
          'Au niveau C1, ne gaspillez pas 55 mots à résumer le sujet. Condensez la référence à l’article dans **une seule subordonnée** dès l’ouverture afin de consacrer l’essentiel de vos 220 à 248 mots à **trois arguments denses et une réfutation nette**.',
        ),
      ),
      doc(
        DOC_SUJET_MINEURS,
        b('Which C1 plan offers the most mature rebuttal of a total under-16 social-media ban?', 'Quel plan C1 offre la réponse la plus mûre à une interdiction totale avant seize ans ?'),
        [
          b('1. Blanket bans push teens toward unmoderated channels; 2. Regulating addictive algorithms by default addresses the real source; 3. Privacy-safe age tiers plus digital literacy equip youth progressively.', '1. L’interdit sec déplace les jeunes vers des espaces non modérés ; 2. Encadrer par défaut les algorithmes agit à la source ; 3. Des paliers d’âge respectueux des données et l’éducation arment progressivement les élèves.'),
          b('1. Teenagers love phones; 2. Parents are busy; 3. Banning everything solves all anxiety.', '1. Les ados aiment les téléphones ; 2. Les parents travaillent ; 3. Tout interdire supprime toute anxiété.'),
          b('1. Screens are harmless; 2. No rules should exist; 3. Social media is always educational.', '1. Les écrans sont sans danger ; 2. Aucune règle n’est utile ; 3. Les réseaux instruisent toujours.'),
          b('1. Every minor must show a passport; 2. Adults must show passports too; 3. Everyone deletes their accounts.', '1. Chaque mineur montre un passeport ; 2. Chaque adulte aussi ; 3. Tout le monde supprime son compte.'),
        ],
        {
          timer: 45,
          explain: b('Plan 1 evaluates enforcement backfire, targets software design directly, and pairs graduated protection with education.', 'Le premier plan anticipe l’effet de contournement, vise la conception logicielle et associe paliers progressifs et éducation.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les ados iront sur d’autres applis cachées', 'les jeunes se reporteront vers des messageries clandestines'],
          ['il faut changer les applis à la base', 'il convient d’assainir l’architecture même des plateformes'],
          ['les jeunes doivent apprendre à vérifier les infos', 'l’école doit former au discernement numérique'],
          ['sans demander le passeport de tout le monde', 'sans imposer une identification généralisée'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Plutôt que de ___ l’interdiction juridique à une vraie réforme technique, agissons ___ sur les boucles de ___ algorithmique qui exploitent l’attention des mineurs.',
        [['substituer'], ['en amont'], ['recommandation']],
        {
          choices: [
            ['substituer', 'ajouter', 'soumettre'],
            ['en amont', 'en retard', 'au hasard'],
            ['recommandation', 'censure', 'facturation'],
          ],
          explain: b('« Substituer X à Y » (substitute X for Y), « agir en amont » (act upstream / at the root), and « boucles de recommandation ».', '« Substituer… à… », « agir en amont » (à la source) et « boucles de recommandation ».'),
        },
      ),
      ord(
        P.order,
        'Interdire l’accès sans réformer les algorithmes déplacerait simplement le problème ailleurs .',
        {
          tr: b('Banning access without reforming algorithms would simply shift the problem elsewhere.', 'Interdire l’accès sans réformer les algorithmes déplacerait simplement le problème ailleurs.'),
          extra: ['toujours'],
          explain: b('Double infinitive subject phrase + conditional consequence (« déplacerait simplement le problème ailleurs »).', 'Double infinitif sujet exprimant le risque de déplacement sans réforme technique.'),
        },
      ),
      mc(
        P.best,
        [
          b('It relies on vague B1 phrases (« tout le monde sait », « il faut absolument ») instead of explaining how platforms or schools act concretely.', 'Il aligne des généralités B1 (« tout le monde sait », « il faut absolument ») sans mécanisme concret ni exemple.'),
          b('It forgets to put a polite salutation at the very top of the page.', 'Il oublie la formule d’appel en haut de la lettre.'),
          b('It exceeds the 260-word limit by repeating three legal citations.', 'Il dépasse 260 mots en citant trois textes de loi.'),
          b('It argues unfairly that adults use smartphones more than teenagers.', 'Il affirme à tort que les adultes utilisent davantage le téléphone.'),
        ],
        {
          fr: 'Diagnostic C1 : « Tout le monde sait que les réseaux sociaux posent problème aux jeunes. Il faut absolument changer beaucoup de choses dès aujourd’hui pour que cela aille mieux. » Quelle faiblesse principale bloque ce passage sous le C1 ?',
          explain: b('Empty placeholders (« beaucoup de choses », « cela aille mieux ») signal B1 range; C1 replaces them with named mechanisms and actors.', 'Les formules vagues (« beaucoup de choses », « cela aille mieux ») plafonnent la note ; le C1 nomme acteurs et mécanismes.'),
        },
      ),
      sort(
        b('Audit these snippets before drafting your full C1 letter.', 'Auditez ces extraits avant de rédiger votre lettre C1 complète.'),
        [b('Sharp C1 design critique', 'Critique technique précise C1'), b('Valid concession on youth harm', 'Concession juste sur les risques'), b('Generic cliché to cut', 'Généralité faible à supprimer')],
        [
          ['La suppression du défilement infini freinerait nettement l’usage nocturne compulsif.', 0],
          ['Nul ne conteste l’exposition croissante des adolescents aux comparaisons anxiogènes.', 1],
          ['Les jeunes d’aujourd’hui préfèrent toujours rester enfermés dans leur chambre.', 2],
          ['Désactiver par défaut le profilage commercial protège les comptes mineurs sans fichage.', 0],
          ['On comprend aisément le désarroi des familles face à la pression sociale des pairs.', 1],
          ['L’internet moderne présente à la fois des avantages et des inconvénients majeurs.', 2],
        ],
      ),
      write(
        b('Full C1 Reader Letter (205-260 words)', 'Lettre C1 complète au journal (205-260 mots)'),
        b('Write a complete C1 formal reader letter (205-260 words) reacting to: « Il faudrait interdire totalement l’accès aux réseaux sociaux aux jeunes de moins de seize ans afin de préserver leur santé mentale. » Advance three distinct C1 arguments with concrete examples and a nuanced concession.', 'Rédigez une lettre formelle de niveau C1 (205-260 mots) en réaction à l’interdiction totale des réseaux sociaux avant seize ans : trois arguments précis avec exemples, une concession nuancée et une chute élégante.'),
        205,
        260,
        [
          b('Concise C1 opening citing the debate without padded recap', 'Ouverture C1 concise sans résumé inutile du sujet'),
          b('Three distinct arguments covering displacement, design duties, and progressive literacy', 'Trois arguments distincts : contournement, architecture logicielle et paliers éducatifs'),
          b('Subtle C1 concession + concrete interface examples', 'Concession C1 nuancée et exemples d’interface concrets'),
          b('Formal closing and verified 205-260 word count', 'Salutations formelles et longueur entre 205 et 260 mots'),
        ],
        'Madame, Monsieur,\n\nLa proposition d’interdire les réseaux sociaux avant seize ans répond à une inquiétude parentale légitime face à la santé mentale des adolescents. Toutefois, une prohibition générale risque de manquer sa cible sans contraindre l’architecture même des plateformes numériques.\n\nNul ne conteste que la captation permanente de l’attention perturbe le sommeil nocturne et l’estime de soi des plus jeunes. Lorsqu’un adolescent consulte deux contenus anxiogènes, les fils automatisés amplifient aussitôt cette spirale.\n\nPour autant, un interdit sec se contourne aisément par de fausses déclarations ou pousse les collégiens vers des messageries clandestines dépourvues de toute modération. En outre, imposer une vérification biométrique généralisée exposerait la vie privée de chaque citoyen à de graves fuites.\n\nIl conviendrait plutôt d’agir en amont sur les choix techniques des éditeurs. Exiger la désactivation par défaut du défilement infini, de la lecture automatique et du profilage publicitaire pour tous les mineurs réduirait directement la dépendance sans transformer les sites en contrôleurs d’identité.\n\nEnfin, une autonomie graduée reste nettement préférable au bannissement brutal. Associer des paliers progressifs adaptés à chaque tranche scolaire et des ateliers pratiques de discernement préparerait les élèves à naviguer avec recul avant leur majorité.\n\nPlutôt que d’opposer interdiction illusoire et laisser-faire, soumettons donc la conception des plateformes à des audits indépendants et contraignants.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nClaire Deschamps',
        {
          phrases: [
            'Toutefois, une prohibition générale',
            'Nul ne conteste que',
            'Pour autant, un interdit sec',
            'Il conviendrait plutôt d’agir en amont',
            'Enfin, une autonomie graduée',
            'Plutôt que d’opposer',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Notice the C1 flow: "Nul ne conteste que…" concedes youth harm cleanly, "Pour autant" pivots to circumvention + privacy risk, and paragraph 4 names specific interface defaults before concluding on independent audits.', 'Fluidité C1 : concession immédiate (« Nul ne conteste que »), réfutation double (contournement et fichage), cibles techniques précises et chute sur les audits indépendants.'),
        },
      ),
      conj(
        'nuire',
        b('Present tense (harming privacy / mental health)', 'Présent (porter atteinte / nuire à)'),
        [
          ['je', 'nuis'],
          ['tu', 'nuis'],
          ['il / elle', 'nuit'],
          ['nous', 'nuisons'],
          ['vous', 'nuisez'],
          ['ils / elles', 'nuisent'],
        ],
        {
          given: [0, 3],
          explain: b('Remember: nuire takes indirect object à (nuire à la vie privée), and its past participle nui is invariable!', 'Attention : on dit « nuire à quelqu’un / à quelque chose » et son participe passé « nui » reste invariable.'),
        },
      ),
      say(
        'Plutôt que d’opposer interdiction illusoire et laisser-faire, soumettons les plateformes à des audits indépendants.',
        b('Rather than opposing illusory bans and laissez-faire, let us subject platforms to independent audits.', 'Plutôt que d’opposer interdiction illusoire et laisser-faire, soumettons les plateformes à des audits indépendants.'),
        { tip: b('Keep a steady, persuasive cadence from "Plutôt que" to "indépendants".', 'Conservez une cadence posée et ferme jusqu’au mot final « indépendants ».') },
      ),
    ],
    [
      b('Open C1 reader letters in under 30 words without repeating the prompt verbatim.', 'Ouvrez la lettre C1 en moins de 30 mots sans recopier l’énoncé mot pour mot.'),
      b('Refute blanket bans via two mechanisms: displacement to unregulated apps + privacy-risking checks.', 'Réfutez les interdits secs par deux effets pervers : report clandestin et atteinte à la vie privée.'),
      b('Close by naming an enforceable oversight mechanism (independent audits, default design rules).', 'Concluez sur un dispositif vérifiable (audits indépendants, réglages protecteurs par défaut).'),
    ],
    [
      ['une prohibition', b('a blanket ban / prohibition', 'interdiction générale décrétée par la loi')],
      ['le défilement infini', b('infinite scroll', 'chargement continu sans fin conçu pour retenir l’usager')],
      ['l’autonomie graduée', b('graduated / age-staged autonomy', 'apprentissage progressif de la liberté par paliers')],
      ['le discernement numérique', b('digital critical judgment', 'capacité à évaluer sources, algorithmes et risques en ligne')],
      ['contraignant', b('legally binding', 'imposé avec force de loi et sanctions réelles')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-07-l5-devoir-note-tef', 'tef26-eeb-07-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Digital Privacy & Data Rules', 'Devoir noté type TEF : vie privée et données personnelles'),
    b('Complete your graded C1 TEF Section B assignment on banning targeted ad data collection.', 'Réussir le devoir noté C1 type TEF Section B sur l’interdiction de la collecte publicitaire des données.'),
    [
      b('Evaluate complex trade-offs between privacy rights, consent fatigue, and contextual ad funding', 'Arbitrer vie privée, fatigue du consentement et publicité contextuelle sous chrono'),
      b('Refute the « nothing to hide » fallacy with crisp C1 civic reasoning', 'Réfuter l’argument « je n’ai rien à cacher » avec rigueur civique C1'),
      b('Write a complete 205-260 word C1 letter on prohibiting behavioral data harvesting for ads', 'Rédiger une lettre C1 complète de 205 à 260 mots sur la collecte publicitaire des données'),
    ],
    15,
    [
      exam(
        b('Graded TEF C1 Assignment: Digital Privacy & Ad Data Rules', 'Devoir noté type TEF C1 : Vie privée et collecte publicitaire'),
        b(
          '**Exam Protocol**: Complete the timed C1 diagnostic items (zero penalty on MCQs), then draft your **205-260 word reader letter** on banning personal data collection for advertising. Examiners grade **C1 precision**, **organic transitions**, **realistic examples**, and **subtle refutation**.',
          '**Protocole d’examen** : répondez d’abord aux questions diagnostiques chronométrées, puis rédigez votre **lettre au lecteur de 205 à 260 mots** sur la collecte publicitaire des données. Le jury évalue **précision C1**, **transitions organiques**, **exemples concrets** et **réfutation nuancée**.',
        ),
      ),
      doc(
        DOC_EXAM_PUB_CIBLEE,
        b('Which C1 thesis strikes the sharpest balance on banning personal data collection for ads?', 'Quelle thèse C1 atteint le meilleur équilibre sur l’interdiction de la collecte publicitaire ?'),
        [
          b('While free digital press and services rely partly on advertising revenue, outlawing invasive behavioral tracking in favor of privacy-safe contextual ads reconciles funding and fundamental rights.', 'Si une partie de la presse et des services gratuits dépend de la publicité, proscrire le pistage comportemental au profit d’une publicité contextuelle protège à la fois la vie privée et le modèle économique.'),
          b('Every advertisement should be banned from the entire internet tomorrow morning regardless of cost.', 'Toute publicité doit disparaître d’internet dès demain matin quel qu’en soit le coût.'),
          b('Citizens who use free websites have no right to complain if companies sell all their private messages.', 'Les citoyens utilisant des sites gratuits n’ont aucun droit au respect de leurs messages privés.'),
          b('Personal data has existed for centuries and companies simply want to help shoppers save time.', 'Les données existent depuis toujours et les entreprises cherchent juste à faire gagner du temps.'),
        ],
        {
          timer: 45,
          explain: b('Distinguishes invasive behavioral tracking ("pistage comportemental") from contextual advertising ("publicité contextuelle"), saving free media without sacrificing privacy.', 'Distingue finement pistage individuel et publicité contextuelle, préservant la presse gratuite tout en protégeant la vie privée.'),
        },
      ),
      mc(
        P.best,
        [
          b('La publicité contextuelle s’appuie uniquement sur le thème de la page consultée, sans constituer de dossier psychologique permanent sur le lecteur.', 'La publicité contextuelle s’appuie uniquement sur le thème de la page consultée, sans constituer de dossier psychologique permanent sur le lecteur.'),
          b('La publicité contextuelle espionne le microphone du téléphone pour deviner les goûts du client.', 'La publicité contextuelle espionne le microphone du téléphone pour deviner les goûts du client.'),
          b('La publicité contextuelle coûte dix fois plus cher aux lecteurs que le pistage personnel.', 'La publicité contextuelle coûte dix fois plus cher aux lecteurs que le pistage personnel.'),
          b('La publicité contextuelle est identique à la revente secrète des données médicales et bancaires.', 'La publicité contextuelle est identique à la revente secrète des données médicales et bancaires.'),
        ],
        {
          fr: 'Quelle définition exacte distingue la publicité contextuelle du profilage comportemental ?',
          timer: 40,
          explain: b('Contextual ads match the current article topic (e.g., cooking recipe -> cookware ad), avoiding cross-site personal surveillance.', 'Elle dépend uniquement du contenu lu à l’instant T, sans bâtir de profil personnel permanent.'),
        },
      ),
      mc(
        P.best,
        [
          b('Face à des bannières trompeuses multipliant les clics pour refuser, le consentement devient purement formel et illusoire.', 'Face à des bannières trompeuses multipliant les clics pour refuser, le consentement devient purement formel et illusoire.'),
          b('Puisque les internautes cliquent souvent sur « accepter », ils approuvent avec enthousiasme la vente de leurs déplacements.', 'Puisque les internautes cliquent souvent sur « accepter », ils approuvent avec enthousiasme la vente de leurs déplacements.'),
          b('Les bannières de cookies sont faciles à lire et durent seulement deux secondes par semaine.', 'Les bannières de cookies sont faciles à lire et durent seulement deux secondes par semaine.'),
          b('Les jeunes citoyens ignorent les bannières parce qu’ils souhaitent recevoir davantage de messages ciblés.', 'Les jeunes citoyens ignorent les bannières parce qu’ils souhaitent recevoir davantage de messages ciblés.'),
        ],
        {
          fr: 'Quel énoncé analyse avec justesse C1 l’illusion du « consentement » actuel en ligne ?',
          timer: 40,
          explain: b('Critiques asymmetric cookie banners ("bannières trompeuses") that convert fatigue into fake consent ("purement formel et illusoire").', 'Dénonce l’asymétrie des bannières qui transforme l’épuisement de l’internaute en accord de façade.'),
        },
      ),
      gap(
        P.completeText,
        'Sous couvert de recueillir un ___ libre, nombre d’interfaces piègent l’usager épuisé ; il importe ___ de privilégier une publicité strictement ___ et respectueuse de l’intimité.',
        [['consentement'], ['toutefois'], ['contextuelle']],
        {
          choices: [
            ['consentement', 'algorithme', 'bénéfice'],
            ['toutefois', 'car', 'jamais'],
            ['contextuelle', 'invasive', 'clandestine'],
          ],
          explain: b('« Recueillir un consentement libre », contrast pivot « toutefois », and « publicité contextuelle » (matching feminine « une publicité »).', '« Consentement libre », pivot « toutefois » et adjectif féminin « publicité contextuelle ».'),
        },
      ),
      ord(
        P.order,
        'Le modèle gratuit repose souvent sur une captation invisible de nos données .',
        {
          tr: b('The free model often relies on an invisible capture of our data.', 'Le modèle gratuit repose souvent sur une captation invisible de nos données.'),
          extra: ['jamais'],
          explain: b('Subject (Le modèle gratuit) + verb (repose souvent sur) + noun phrase (une captation invisible de nos données).', '« Reposer sur » suivi du groupe nominal « captation invisible de nos données ».'),
        },
      ),
      conj(
        'soumettre',
        b('Present tense (subjecting platforms to strict privacy audits)', 'Présent (comme mettre : soumettre à un contrôle)'),
        [
          ['je', 'soumets'],
          ['tu', 'soumets'],
          ['il / elle', 'soumet'],
          ['nous', 'soumettons'],
          ['vous', 'soumettez'],
          ['ils / elles', 'soumettent'],
        ],
        {
          given: [0, 3],
          explain: b('Single t in singular (il soumet), double t in plural (nous soumettons, ils soumettent).', 'Un t au singulier (il soumet), deux t au pluriel (nous soumettons, ils soumettent).'),
        },
      ),
      dict(
        'L’économie numérique ne saurait sacrifier la vie privée sous prétexte de gratuité.',
        {
          voice: 'f',
          hint: b('Notice formal negative « ne saurait » (without « pas ») and « sous prétexte de ».', 'Attention au « ne saurait » littéraire (sans « pas ») et à « sous prétexte de ».'),
        },
      ),
      mc(
        P.best,
        [
          b('La vie privée ne protège pas seulement des secrets honteux : elle préserve chacun contre les discriminations tarifaires, assurantielles ou politiques fondées sur ses vulnérabilités.', 'La vie privée ne protège pas seulement des secrets honteux : elle préserve chacun contre les discriminations tarifaires, assurantielles ou politiques fondées sur ses vulnérabilités.'),
          b('Seules les personnes qui commettent des crimes ont besoin de cacher leurs recherches sur internet.', 'Seules les personnes qui commettent des crimes ont besoin de cacher leurs recherches sur internet.'),
          b('Si vous n’avez rien à cacher, la surveillance constante rend au contraire votre vie plus pratique.', 'Si vous n’avez rien à cacher, la surveillance constante rend au contraire votre vie plus pratique.'),
          b('Le droit à la vie privée ne concerne plus vraiment la jeunesse connectée d’aujourd’hui.', 'Le droit à la vie privée ne concerne plus vraiment la jeunesse connectée d’aujourd’hui.'),
        ],
        {
          fr: 'Quelle réfutation C1 répond le mieux au cliché « Je n’ai rien à cacher » ?',
          timer: 45,
          explain: b('Reframes privacy from hiding guilt to preventing asymmetric price discrimination, insurance exclusion, and political micro-targeting.', 'Déplace la vie privée du secret coupable vers la protection contre discriminations tarifaires, assurantielles ou politiques.'),
        },
      ),
      write(
        b('Capstone C1 Section B Letter (205-260 words)', 'Devoir noté : Lettre C1 complète (205-260 mots)'),
        b('Write a complete C1 formal reader letter (205-260 words) reacting to: « Pour protéger la vie privée des citoyens, la collecte de données personnelles à des fins publicitaires devrait être purement et simplement interdite. » Include three deep C1 arguments, concrete examples, a balanced concession on free press funding, and formal sign-off.', 'Rédigez une lettre C1 complète (205-260 mots) en réaction à l’interdiction pure et simple de la collecte publicitaire de données personnelles : trois arguments solides avec exemples, une concession nuancée sur la presse gratuite et formule finale.'),
        205,
        260,
        [
          b('Sharp C1 opening framing privacy vs digital funding', 'Ouverture C1 posant l’arbitrage vie privée / financement'),
          b('Three distinct arguments (consent illusion, discrimination risk, contextual alternative)', 'Trois arguments distincts : consentement trompeur, discriminations et alternative contextuelle'),
          b('Nuanced concession on funding free quality journalism', 'Concession équilibrée sur le financement des médias gratuits'),
          b('Verified 205-260 word count & clean C1 register', 'Longueur vérifiée entre 205 et 260 mots et registre C1 soigné'),
        ],
        'Madame, Monsieur,\n\nVotre récent dossier interroge l’opportunité d’interdire purement et simplement la collecte de données personnelles à des fins publicitaires. Si la survie économique de nombreux médias gratuits mérite une attention sérieuse, proscrire le pistage comportemental apparaît désormais indispensable.\n\nD’abord, le consentement actuel relève souvent de la fiction juridique. Noyé sous des fenêtres asymétriques où accepter exige un seul clic tandis que refuser impose un parcours complexe, chaque usager cède par lassitude plutôt que par choix éclairé et libre.\n\nEnsuite, cette accumulation opaque expose les citoyens à des dérives concrètes. Des données médicales ou de localisation recoupées permettent déjà à certains acteurs commerciaux de moduler des tarifs d’assurance ou d’exploiter des fragilités psychologiques passagères par des messages ciblés.\n\nOn objectera qu’une telle interdiction priverait la presse indépendante et les créateurs en ligne de recettes vitales. Pourtant, un autre modèle existe depuis longtemps : la publicité contextuelle. Afficher une annonce pour des équipements sportifs sur une page consacrée au cyclisme finance le journal sans espionner les lecteurs partout.\n\nIl devient donc urgent de rompre avec cette fausse gratuité payée par notre intimité. Interdire le profilage commercial tout en autorisant la publicité liée au seul contenu consulté réconcilierait enfin droits fondamentaux et viabilité numérique.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nAntoine Lefebvre',
        {
          phrases: [
            'Si la survie économique de',
            'relève souvent de la fiction juridique',
            'exposent chacun à des dérives concrètes',
            'On objectera qu’une telle interdiction',
            'Pourtant, un autre modèle existe',
            'Il devient donc urgent de rompre avec',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('C1 strengths: tight 29-word framing, asymmetric consent example, insurance/pricing harm example, smooth "On objectera que… Pourtant…" rebuttal introducing contextual advertising, and crisp synthesis.', 'Atouts C1 : ouverture serrée, exemple précis des fenêtres asymétriques, risque tarifaire concret, réfutation élégante par la publicité contextuelle et chute nette.'),
        },
      ),
    ],
    [
      b('Contrast behavioral profiling with contextual advertising to refute the « end of free media » objection.', 'Opposez profilage comportemental et publicité contextuelle pour réfuter l’argument de la fin des médias gratuits.'),
      b('Frame privacy as structural protection against pricing, insurance, and political manipulation.', 'Définissez la vie privée comme rempart contre les discriminations tarifaires, assurantielles et politiques.'),
      b('Use high-value C1 connectors cleanly without overusing mechanical lists.', 'Enchaînez vos paragraphes avec naturel sans empiler les connecteurs scolaires.'),
    ],
    [
      ['la fiction juridique', b('a legal fiction (valid on paper only)', 'apparence de droit sans réalité concrète')],
      ['moduler un tarif', b('to adjust / vary a price dynamically', 'faire varier un prix selon le profil perçu')],
      ['la viabilité numérique', b('economic sustainability online', 'capacité d’un modèle numérique à durer financièrement')],
      ['la lassitude (f.)', b('fatigue / weariness', 'fatigue morale poussant à céder sans réfléchir')],
      ['sous couvert de', b('under the guise of', 'en prenant comme prétexte flatteur')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At DALF C2, candidates weave multi-document dossiers into one authoritative, publication-ready stance without mechanical text-by-text summaries, then defend complex arguments against razor-sharp academic jury cross-examination. Refine cross-source synthesis, C2 rhetorical balance, and agile oral parry techniques.',
    'Au DALF C2, le candidat doit croiser un dossier complexe dans une prise de position autorisée et publiable sans juxtaposer de résumés scolaires, puis soutenir le débat face aux objections incisives du jury. Maîtrisez le croisement des sources, l’équilibre rhétorique C2 et la riposte orale agile.',
  ),
  outcomes: [
    b('Synthesise three contrasting dossier voices around shared conceptual axes without borrowing wording', 'Croiser trois voix d’un dossier autour d’axes conceptuels sans reprendre leurs formules'),
    b('Adopt an authoritative C2 editorial/tribune voice using symmetrical syntax and precise register', 'Adopter une plume éditoriale C2 grâce aux symétries syntaxiques et au registre soutenu'),
    b('Neutralise false dichotomies, historical caricatures, and extreme extrapolations in jury debate', 'Désamorcer faux dilemmes, caricatures et extrapolations extrêmes devant le jury'),
    b('Deliver an authoritative C2 synthesis block and agile concluding parry', 'Produire une synthèse C2 dense et une défense orale incisive'),
  ],
};

const DOSSIER_CULTURE: Doc = {
  look: 'article',
  title: b('Dossier DALF C2 – Le « passe culture » universel en question', 'Dossier C2 – Faut-il repenser la gratuité culturelle ?'),
  text: 'Source A (Économiste) : « Subventionner indistinctement tous les jeunes via un chèque culturel profite surtout aux foyers déjà familiers des musées et des librairies ; la dépense publique finance ainsi des pratiques qui existaient déjà. »\nSource B (Sociologue) : « Le geste symbolique compte autant que le bilan comptable : disposer d’un crédit personnel légitime l’accès autonome de jeunes qui n’osaient pas franchir seuls le seuil d’un théâtre. »\nSource C (Directrice de médiathèque) : « Sans médiation humaine à l’école ni accompagnement des enseignants, le crédit numérique s’oriente massivement vers les industries culturelles déjà dominantes. »',
};

const C = 'delf2-c2-dossier-defence';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['delf2-c2-croisement-des-sources', 'delf2-c2-croisement-des-sources-fr'],
    b('Weaving multi-source dossiers conceptually', 'Croiser un dossier complexe par axes'),
    b('Fuse three contrasting source documents into shared analytical themes instead of listing Source A, then Source B.', 'Articuler trois documents divergents autour d’axes communs plutôt que d’enchaîner Source A puis Source B.'),
    [
      b('Replace sequential summaries with thematic confrontation across sources', 'Substituer au résumé successif une confrontation thématique des sources'),
      b('Use high-precision synthesis verbs (corroborer, infirmer, déplacer l’enjeu)', 'Employer des verbes de synthèse exacts (corroborer, infirmer, déplacer l’enjeu)'),
      b('Transform concrete source examples into abstract conceptual categories without copying', 'Transposer les exemples concrets du dossier en catégories abstraites sans plagiat'),
    ],
    13,
    [
      exam(
        b('Why DALF C2 fails sequential « Doc 1 / Doc 2 / Doc 3 » summaries', 'Pourquoi le DALF C2 sanctionne l’énumération « Doc 1 / Doc 2 / Doc 3 »'),
        b(
          'In DALF C2 Production Écrite (~700 words from a 2,000-word dossier), writing *« Dans le premier texte, l’économiste dit que… Dans le second texte… »* reveals a **B2/C1 ceiling**. At **C2**, you **restructure the dossier by problems**: identify where sources **converge** (*corroborer*), where they **diverge** (*s’inscrire en faux contre*), and what **blind spot** a third source uncovers (*déplacer la focale*).',
          'À l’écrit du DALF C2 (~700 mots à partir d’un dossier de 2 000 mots), enchaîner *« Dans le premier texte… Dans le second… »* trahit un **plafond B2/C1**. Au **C2**, vous **recomposez le dossier par problématiques** : montrez où les analyses **convergent** (*corroborer*), où elles **s’opposent** (*battre en brèche*) et quel **angle mort** éclaire un troisième avis (*déplacer la focale*).',
        ),
      ),
      card(
        b('Three conceptual bridges across DOSSIER_CULTURE', 'Trois ponts conceptuels pour croiser le dossier'),
        b(
          'Notice how three disparate voices weave into **one unified analysis**:\n1. **Effet d’aubaine vs légitimation symbolique**: *Là où l’approche comptable redoute un simple effet d’aubaine profitant aux initiés, l’analyse sociologique y décèle au contraire un levier d’émancipation symbolique.*\n2. **Le pivot de la médiation**: *Toutefois, le constat de terrain vient nuancer cet optimisme en rappelant qu’à défaut de médiation scolaire, l’offre commerciale capte l’essentiel des usages.*',
          'Observez comment trois voix deviennent **une pensée unifiée** :\n1. **Effet d’aubaine ou émancipation symbolique** : *Là où l’économiste dénonce un effet d’aubaine capté par les publics initiés, la sociologue identifie un levier précieux d’émancipation symbolique.*\n2. **Le nœud de la médiation** : *Encore convient-il d’observer, avec les professionnels des médiathèques, qu’en l’absence d’accompagnement pédagogique, la logique marchande l’emporte sur la découverte.*',
        ),
      ),
      flash(
        b('DALF C2 cross-referencing lexicon', 'Lexique C2 du croisement des sources'),
        [
          ['un effet d’aubaine', b('a windfall effect (subsidising what would happen anyway)', 'avantage financier profitant à des pratiques déjà acquises')],
          ['déplacer la focale', b('to shift the analytical lens', 'changer d’angle d’observation')],
          ['s’inscrire en faux contre', b('to challenge / refute squarely', 's’opposer nettement à une thèse')],
          ['corroborer un diagnostic', b('to corroborate a diagnosis', 'confirmer par un autre éclairage')],
          ['la logique marchande', b('commercial / market-driven logic', 'dynamique guidée par le profit et les géants commerciaux')],
        ],
      ),
      doc(
        DOSSIER_CULTURE,
        b('How does Source C (the media-library director) relate conceptually to Sources A and B?', 'Comment la source C (directrice de médiathèque) s’articule-t-elle conceptuellement aux sources A et B ?'),
        [
          b('It bridges both views by identifying the missing condition—human mediation—without which universal vouchers favour dominant commercial industries.', 'Elle dépasse l’opposition entre efficacité budgétaire et geste symbolique en désignant la condition manquante : la médiation humaine à l’école.'),
          b('It completely agrees with Source A that all public cultural spending should be abolished.', 'Elle rejoint totalement la source A pour supprimer toute dépense culturelle publique.'),
          b('It argues teenagers prefer physical libraries over digital platforms in all cases.', 'Elle affirme que les adolescents préfèrent toujours les bibliothèques physiques au numérique.'),
          b('It rejects Source B by claiming theatre prices are the sole barrier to young audiences.', 'Elle réfute la source B en affirmant que seul le prix des places freine les jeunes.'),
        ],
        {
          explain: b('Source C shifts the debate from « money vs symbol » to « mediation vs passive digital subsidy »—a classic C2 synthesis axis.', 'La source C déplace le débat vers la médiation pédagogique, clé idéale d’une synthèse C2.'),
        },
      ),
      mc(
        P.best,
        [
          'Si le versement universel d’un crédit culturel peut lever une barrière psychologique chez les publics éloignés, son efficacité demeure subordonnée à un accompagnement éducatif, faute de quoi il ne fait qu’alimenter les industries déjà hégémoniques.',
          'Premièrement, l’économiste n’aime pas le chèque culture. Deuxièmement, la sociologue pense que c’est symbolique. Troisièmement, la médiathèque veut plus de professeurs.',
          'Comme le dit la source A, « la dépense publique finance des pratiques qui existaient déjà », ce qui montre que la source B a tort.',
          'Les jeunes dépensent mal leur argent quand on ne les surveille pas assez dans les librairies.',
        ],
        {
          fr: 'Quelle phrase réalise un véritable croisement C2 des trois sources sans paraphrase servile ?',
          explain: b('Integrates psychological emancipation (B), financial redundancy risk (A), and educational mediation (C) into one seamless complex sentence.', 'Elle synthétise émancipation (B), limite budgétaire (A) et médiation nécessaire (C) en une phrase fluide.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un public initié', b('an already culturally savvy audience', 'public déjà familier de l’offre culturelle')],
          ['hégémonique', b('hegemonic / market-dominating', 'qui exerce une domination écrasante')],
          ['subordonné à', b('contingent upon / conditional on', 'dépendant d’une condition préalable')],
          ['franchir le seuil de', b('to cross the threshold of (fig. & lit.)', 'oser entrer pour la première fois dans')],
        ],
      ),
      sort(
        b('Sort into True C2 thematic synthesis or Mechanical B2 text-listing.', 'Classez : véritable croisement thématique C2 ou juxtaposition mécanique B2.'),
        [b('C2 thematic synthesis', 'Synthèse thématique C2'), b('Mechanical B2 listing', 'Juxtaposition scolaire B2')],
        [
          ['Là où l’analyse économique pointe un effet d’aubaine, le regard sociologique valorise l’autonomie.', 0],
          ['Le document 1 dit que cela coûte cher ; ensuite, le document 2 parle des théâtres.', 1],
          ['Ces deux lectures convergent toutefois sur la fragilité d’une offre laissée sans médiation.', 0],
          ['Dans le troisième document, la directrice explique son point de vue sur le numérique.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Loin d’___ le diagnostic économique sur l’effet d’___, l’observation de terrain en révèle le ressort caché : l’absence d’un ___ scolaire capable d’orienter vers la création indépendante.',
        [['infirmer'], ['aubaine'], ['accompagnement']],
        {
          choices: [
            ['infirmer', 'applaudir', 'copier'],
            ['aubaine', 'hégémonie', 'seuil'],
            ['accompagnement', 'chèque', 'bilan'],
          ],
          explain: b('Loin d’infirmer (far from refuting), effet d’aubaine (windfall effect), accompagnement scolaire (school guidance).', 'Enchaînement C2 : Loin d’infirmer + effet d’aubaine + accompagnement scolaire.'),
        },
      ),
      ord(
        P.order,
        'Encore convient-il de replacer ce dispositif dans une politique d’éducation artistique globale.',
        {
          tr: b('Still, it is fitting to place this scheme within a broader arts-education policy.', 'Encore convient-il de replacer ce dispositif dans une politique d’éducation artistique globale.'),
          extra: ['toutefois'],
          explain: b('Encore convient-il + de replacer ce dispositif + dans une politique d’éducation artistique globale.', 'Transition C2 élégante avec inversion après « Encore ».'),
        },
      ),
    ],
    [
      b('Never walk through Document 1, Document 2, Document 3 linearly; weave them into shared conceptual tensions.', 'Ne suivez jamais l’ordre Document 1 / Document 2 / Document 3 ; regroupez les idées par tensions conceptuelles.'),
      b('Name underlying mechanisms (effet d’aubaine, légitimation symbolique, médiation) rather than echoing literal words.', 'Nommez les concepts sous-jacents plutôt que de paraphraser les phrases du dossier.'),
      b('Deploy exact cross-source verbs: corroborer, infirmer, déplacer la focale, s’inscrire en faux contre.', 'Appuyez la mise en regard sur des verbes précis : corroborer, infirmer, déplacer la focale.'),
    ],
    [
      ['un effet d’aubaine', b('windfall effect', 'subvention captée par ceux qui auraient agi sans elle')],
      ['déplacer la focale', b('to shift the focus', 'porter l’analyse sur un autre plan')],
      ['s’inscrire en faux contre', b('to refute / contest strongly', 'contredire fermement')],
      ['hégémonique', b('dominant / hegemonic', 'en position ultra-dominante')],
    ],
  ),

  lesson(
    C,
    2,
    ['delf2-c2-prose-synthese-c2', 'delf2-c2-prose-synthese-c2-fr'],
    b('Authoritative C2 editorial prose', 'La prose d’autorité au DALF C2'),
    b('Wield balanced C2 symmetries, sustained register, and authoritative editorial voice in a multi-source synthesis.', 'Maîtriser symétries syntaxiques C2, registre soutenu et voix éditoriale autorisée pour synthétiser un dossier.'),
    [
      b('Adopt the assigned institutional or editorial voice cleanly (tribune, report, editorial)', 'Endosser avec justesse le statut demandé par la consigne (tribune, rapport, éditorial)'),
      b('Build balanced rhetorical contrast using non pas que… mais parce que and autant… autant', 'Construire des phrases équilibrées avec non pas que… mais parce que et autant… autant'),
      b('Write a dense, publication-ready 140–185 word C2 synthesis tribune', 'Rédiger un extrait de tribune C2 dense et nuancé de 140 à 185 mots'),
    ],
    13,
    [
      tip(
        b('How rhetorical symmetry elevates DALF C2 prose', 'Comment la symétrie rhétorique signe un texte DALF C2'),
        b(
          'At C2, examiners listen for **rhythm and intellectual authority**—prose worthy of *Le Monde* or *Le Devoir*. Three clean devices create instant poise:\n• **Non pas que + subjonctif…, mais parce que…** (*not that X is false, rather because Y explains it*).\n• **Autant… autant…** (*just as much as X holds true, so too does Y*).\n• **Moins dans X que dans Y** (*resides less in X than in Y*).',
          'Au C2, le jury attend une **plume maîtrisée et rythmée**, digne d’une grande revue ou d’un quotidien exigeant. Trois structures donnent aussitôt cette tenue :\n• **Non pas que + subjonctif…, mais parce que…**\n• **Autant… autant…** (balancement symétrique)\n• **Réside moins dans X que dans Y** (chute analytique précise).',
        ),
      ),
      trap(
        b('Avoid pompous verbosity and forced archaisms!', 'Fuyez l’enflure verbale et les archaïsmes forcés !'),
        b(
          'C2 does **not** mean piling up obscure words or endless 70-word sentences that lose syntax midway. True C2 elegance pairs **exact nouns**, **crisp active verbs**, and **lucid balance**. Avoid empty padding like *« De tout temps, depuis l’aube de l’humanité, l’art éclaire nos âmes… »*—start straight inside the real policy debate!',
          'Le C2 ne consiste **pas** à empiler des mots rares ni des phrases interminables où la syntaxe se perd. L’élégance C2 unit **justesse lexicale**, **verbe précis** et **clarté de la pensée**. Évitez les entrées grandiloquentes (*« Depuis la nuit des temps, la culture élève l’humanité… »*) et entrez droit dans le vif du débat !',
        ),
      ),
      flash(
        b('C2 rhetorical & editorial devices', 'Procédés rhétoriques et stylistiques C2'),
        [
          ['Non pas que + subj…, mais parce que…', b('Not that…, rather because…', 'Écarte une fausse lecture pour préciser la vraie cause')],
          ['Autant…, autant…', b('Just as… so too…', 'Établit une symétrie équilibrée entre deux constats')],
          ['Il en va ainsi de…', b('So it is with… / The same holds for…', 'Relie élégamment un cas général à un exemple')],
          ['L’enjeu réside moins dans… que dans…', b('The crux lies less in… than in…', 'Affûte la thèse centrale avec netteté')],
          ['une manne financière', b('a financial windfall / funding pot', 'ressource financière abondante')],
        ],
      ),
      mc(
        P.best,
        [
          'Non pas que l’accès individuel à la culture soit vain, mais parce que l’autonomie ne se décrète pas d’en haut sans un travail patient d’initiation.',
          'Ce n’est pas parce que le chèque culture est mauvais, mais en fait les professeurs devraient tout choisir à la place des jeunes.',
          'Depuis la nuit des temps, la culture représente le plus grand trésor de notre belle civilisation humaine.',
          'Autant les jeunes adorent le cinéma, autant les personnes âgées préfèrent lire des romans policiers.',
        ],
        {
          fr: 'Quelle phrase emploie « Non pas que… mais parce que… » au niveau stylistique DALF C2 ?',
          explain: b('Uses subjunctive « soit vain » properly after Non pas que, rejects top-down decree, and anchors the conclusion on patient initiation.', 'Subjonctif exact après Non pas que (« soit vain »), lexique précis et balancement clair.'),
        },
      ),
      gap(
        P.completeText,
        '___ il paraît légitime d’offrir aux jeunes un pouvoir de choix culturel, ___ il serait illusoire d’espérer démocratiser les pratiques sans médiation : l’échec réside ___ dans le principe du dispositif que dans son isolement pédagogique.',
        [['Autant'], ['autant'], ['moins']],
        {
          choices: [
            ['Autant', 'Bien que', 'Puisque'],
            ['autant', 'mais', 'cependant'],
            ['moins', 'plus', 'jamais'],
          ],
          explain: b('Autant…, autant… balances two truths; moins dans X que dans Y sharpens the diagnosis.', 'Symétrie « Autant…, autant… » puis précision « moins dans… que dans… ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['ne pas se décréter d’en haut', b('cannot be decreed from above', 'ne s’impose pas par simple mesure administrative')],
          ['une démocratisation en trompe-l’œil', b('illusory democratisation', 'ouverture apparente qui masque les écarts')],
          ['à rebours de', b('contrary to / running counter to', 'à l’opposé de')],
          ['porter l’exigence', b('to uphold the standard / ambition', 'maintenir un haut niveau d’attente')],
        ],
      ),
      ord(
        P.order,
        'Non pas que la mesure soit inutile, mais elle demeure insuffisante.',
        {
          tr: b('Not that the measure is useless, yet it remains insufficient.', 'Non pas que la mesure soit inutile, mais elle demeure insuffisante.'),
          extra: ['donc'],
          explain: b('Non pas que + la mesure soit inutile (subjunctive!), + mais elle demeure insuffisante.', 'Notez le subjonctif « soit » exigé après « Non pas que ».'),
        },
      ),
      write(
        b('Write a dense C2 synthesis tribune excerpt (140–185 words)', 'Rédiger un extrait de tribune C2 (140–185 mots)'),
        b('Writing as a cultural columnist for a national review, synthesise DOSSIER_CULTURE (economist’s windfall fear, sociologist’s symbolic threshold, library director’s mediation warning) in 140–185 words: weave all three perspectives without mentioning « Source A/B/C », include one Non pas que… or Autant… autant… symmetry, and end with an authoritative policy thesis.', 'En qualité de chroniqueur culturel pour une revue nationale, synthétisez les trois éclairages de DOSSIER_CULTURE (effet d’aubaine, seuil symbolique, médiation scolaire) en 140 à 185 mots, sans jamais écrire « Source A/B/C ». Intégrez une symétrie C2 (Non pas que… ou Autant… autant…) et concluez sur une proposition autorisée.'),
        140,
        185,
        [
          b('All three perspectives woven seamlessly without naming « Source A/B/C »', 'Les trois éclairages croisés sans mention scolaire de « Source A/B/C »'),
          b('At least one C2 symmetry (Autant… autant / Non pas que… + subj.)', 'Au moins une symétrie syntaxique C2 correctement maîtrisée'),
          b('Authoritative editorial voice & policy thesis within 140–185 words', 'Voix éditoriale d’autorité et thèse finale entre 140 et 185 mots'),
        ],
        'À l’heure d’évaluer le crédit culturel universel accordé à la jeunesse, le débat public oppose trop vite rigueur budgétaire et ambition sociale. Autant la critique économique alerte à juste titre sur un effet d’aubaine capté par des foyers déjà initiés, autant l’analyse sociologique rappelle combien un droit personnel peut autoriser certains jeunes à franchir pour la première fois le seuil d’un théâtre ou d’une librairie indépendante.\n\nEncore convient-il de dissiper le mirage d’une démocratisation en trompe-l’œil. Comme l’observent les responsables des médiathèques, distribuer une dotation numérique sans accompagnement pédagogique ni dialogue avec les enseignants revient à abandonner les choix adolescents aux seules plateformes hégémoniques. Non pas que l’autonomie culturelle soit illusoire, mais parce qu’elle suppose un apprentissage patient du goût et de la curiosité.\n\nDès lors, l’enjeu réside moins dans la suppression brutale d’un outil prometteur que dans son arrimage étroit aux sorties scolaires et aux lieux de médiation locale.',
        {
          phrases: ['Autant… autant…', 'Encore convient-il de…', 'Non pas que… mais parce que…', 'l’enjeu réside moins dans… que dans…'],
        },
      ),
    ],
    [
      b('Drop empty textbook openings; start straight inside the analytical tension of the dossier.', 'Supprimez les introductions passe-partout et entrez d’emblée dans la tension intellectuelle du dossier.'),
      b('Master the subjunctive after Non pas que… and symmetrical balance with Autant…, autant…', 'Maîtrisez le subjonctif après Non pas que… et la balance symétrique Autant…, autant…'),
      b('Never refer mechanically to « Source A/B/C » inside editorial or report prose—integrate arguments by ideas.', 'Ne citez jamais mécaniquement « Source A/B/C » dans une tribune ou un rapport : croisez les idées.'),
    ],
    [
      ['en trompe-l’œil', b('illusory / deceptive appearance', 'apparence séduisante mais trompeuse')],
      ['l’arrimage', b('anchoring / close linking', 'rattachement solide à un cadre')],
      ['à juste titre', b('rightly / with good reason', 'de façon pleinement fondée')],
      ['dissiper', b('to dispel / clear away', 'faire disparaître une illusion')],
    ],
  ),

  lesson(
    C,
    3,
    ['delf2-c2-soutenance-et-riposte', 'delf2-c2-soutenance-et-riposte-fr'],
    b('Parrying sharp jury cross-examination', 'Soutenance C2 : parer les coups du jury'),
    b('Deflect caricatures, reframe false binaries, and counter institutional objections cleanly in a DALF C2 jury defence.', 'Déjouer caricatures, faux choix binaires et objections institutionnelles avec maîtrise lors de la soutenance DALF C2.'),
    [
      b('Neutralise loaded jury summaries (« Donc vous proposez du paternalisme ? ») cleanly', 'Désamorcer les reformulations tendancieuses du jury avec élégance'),
      b('Expose unstated ideological premises behind sharp counter-questions', 'Mettre au jour le présupposé implicite d’une objection incisive'),
      b('Complete an intense multi-turn C2 jury defence and write a crisp concluding parry', 'Mener une soutenance orale serrée et rédiger une riposte analytique finale'),
    ],
    13,
    [
      exam(
        b('Inside the DALF C2 15-minute jury cross-examination', 'La mécanique des 15 minutes de débat au DALF C2'),
        b(
          'During the final 15 minutes of the DALF C2 oral, the jury probes the **logical limits** of your stance using three classic traps:\n1. **Caricature**: *« Vous prônez donc un encadrement paternaliste des goûts des jeunes ? »*\n2. **False binary**: *« Il faut trancher : liberté individuelle ou dirigisme d’État ? »*\n3. **Cynical realism**: *« Tout cela est fort beau, mais quel ministère financera ces médiateurs ? »*\nNever apologise awkwardly or snap back—**reframe the concept** cleanly!',
          'Durant les 15 minutes finales de l’oral DALF C2, le jury teste la **solidité logique** de votre pensée par trois attaques types :\n1. **Caricature** : *« Vous réclamez donc un contrôle paternaliste sur les goûts de la jeunesse ? »*\n2. **Faux dilemme** : *« Choisissez : liberté individuelle ou dirigisme culturel ? »*\n3. **Réalisme budgétaire** : *« Fort bien, mais avec quels crédits financer cette médiation ? »*\nNe vous excusez pas et ne haussez jamais le ton : **recadrez le concept** avec précision !',
        ),
      ),
      card(
        b('Three surgical C2 parry moves', 'Trois parades chirurgicales de niveau C2'),
        b(
          '• **Reject a caricature**: *Je me garderais bien de confondre initiation culturelle et paternalisme : il ne s’agit pas d’imposer un canon figé, mais d’élargir l’horizon des possibles.*\n• **Break a false binary**: *Vous posez là une opposition qui me paraît artificielle : nul ne choisit librement ce qu’il n’a jamais eu l’occasion de rencontrer.*\n• **Answer fiscal realism**: *Il ne s’agit nullement d’alourdir la dépense, mais de redéployer une fraction du budget déjà engagé vers les partenariats scolaires.*',
          '• **Écarter la caricature** : *Je me garderais bien de confondre éveil et paternalisme : il ne s’agit pas de dicter un goût officiel, mais d’élargir le champ des possibles.*\n• **Briser le faux dilemme** : *L’alternative me semble trompeuse : on n’exerce véritablement sa liberté que devant un éventail réel de découvertes.*\n• **Répondre au réalisme budgétaire** : *Il s’agit moins de créer une dépense nouvelle que de réorienter une fraction des crédits existants.*',
        ),
      ),
      flash(
        b('C2 oral defence & rebuttal phrases', 'Formules de soutenance et riposte C2'),
        [
          ['Je me garderais bien de confondre…', b('I would be careful not to confuse…', 'Écarte une assimilation caricaturale')],
          ['élargir le champ des possibles', b('to widen the horizon of possibilities', 'formule élégante pour l’émancipation')],
          ['L’alternative me paraît artificielle', b('That dichotomy strikes me as artificial', 'rejette un faux choix binaire')],
          ['réorienter à enveloppe constante', b('to reallocate within the same budget', 'réponse budgétaire rigoureuse')],
          ['céder à une lecture réductrice', b('to yield to a reductive reading', 'pointer une simplification excessive')],
        ],
      ),
      mc(
        P.best,
        [
          'Je me garderais bien d’opposer liberté des jeunes et médiation scolaire : on ne choisit librement qu’à partir d’expériences auxquelles on a été au moins une fois exposé.',
          'Mais non ! Les jeunes choisissent très mal tout seuls, c’est évident.',
          'Si le jury pense que la liberté prime, alors je retire mon argument sur l’école.',
          'C’est une bonne question, malheureusement la philosophie est trop complexe pour y répondre ici.',
        ],
        {
          fr: 'Le jury lance : « Donc, au nom de la médiation, vous voulez restreindre la liberté culturelle des jeunes ? » Quelle riposte maîtrise pleinement le niveau C2 ?',
          explain: b('Reframes liberty cleanly: true freedom of choice presupposes prior exposure (« expériences auxquelles on a été exposé »).', 'Recadrage philosophique net : la vraie liberté suppose d’avoir déjà pu découvrir des horizons variés.'),
        },
      ),
      sort(
        b('Sort into Poised C2 jury parry or Weak / defensive reaction.', 'Classez : parade C2 maîtrisée ou réaction faible / défensive.'),
        [b('Poised C2 parry', 'Parade C2 maîtrisée'), b('Weak / defensive reaction', 'Réaction faible')],
        [
          ['Il s’agit moins de dépenser davantage que de redéployer l’enveloppe existante.', 0],
          ['Bon, si ce n’est pas finançable, oublions cette idée.', 1],
          ['Loin de brider les goûts, cette démarche en multiplie les points d’accès.', 0],
          ['Ce n’est pas du tout ce que j’ai voulu dire, vous m’avez mal compris !', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je me garderais bien de ___ à cette lecture binaire : réserver une part du crédit aux sorties collectives vise ___ à restreindre l’autonomie qu’à en ___ les conditions concrètes.',
        [['céder'], ['moins'], ['garantir']],
        {
          choices: [
            ['céder', 'réussir', 'oublier'],
            ['moins', 'plus', 'jamais'],
            ['garantir', 'détruire', 'ignorer'],
          ],
          explain: b('céder à une lecture binaire; viser moins à X qu’à Y; garantir les conditions.', 'Construction C2 élégante : céder à + viser moins à… qu’à…'),
        },
      ),
      dlg(
        b('DALF C2 Soutenance – Intense jury cross-examination', 'Soutenance DALF C2 – Épreuve de répartie devant le jury'),
        b('You defended reorienting part of the universal youth cultural pass toward school-guided discovery. Two examiners test your thesis sharply.', 'Vous défendez le couplage du passe culture à une médiation scolaire. Le jury vous pousse dans vos retranchements.'),
        [['Examinatrice', 'f2'], ['Vous', 'm']],
        [
          [0, 'Vous reprochez au dispositif d’alimenter les géants du streaming ou du manga, mais n’est-ce pas simplement du mépris élitiste envers la culture populaire des jeunes ?', 'You criticise the scheme for feeding streaming or manga giants, yet isn’t that simply elitist contempt toward young people’s popular culture?'],
          [1, {
            options: [
              'Je me garderais bien de hiérarchiser les œuvres entre culture savante et culture populaire : le problème n’est pas que des jeunes lisent des mangas, mais que les fonds publics subventionnent des pratiques déjà solvables et massivement visibles plutôt que de leur faire découvrir ce qu’ils n’auraient pas croisé seuls.',
              'Pas du tout, le théâtre classique est objectivement bien supérieur au manga !',
              'C’est possible que cela paraisse un peu élitiste, en effet, j’en suis désolé.',
            ],
            explain: b('Deft C2 pivot: refuse aesthetic snobbery (« hiérarchiser les œuvres ») and ground public funding on correcting market blind spots (« pratiques déjà solvables »).', 'Parade magistrale : écarter tout mépris esthétique pour fonder l’action publique sur ce que le marché ne montre pas seul.'),
          }],
          [0, 'Très bien, mais vos sorties accompagnées exigent du temps enseignant et des moyens dont l’école manque déjà cruellement.', 'Fair enough, yet guided outings require teacher time and resources that schools already sorely lack.'],
          [1, {
            options: [
              'L’objection est réaliste, et c’est précisément pourquoi il convient d’agir à enveloppe constante : redéployer ne serait-ce que quinze pour cent du crédit individuel vers des partenariats avec les théâtres et médiathèques finance ces médiateurs sans alourdir la charge de travail des professeurs.',
              'Dans ce cas, les enseignants n’ont qu’à faire des heures supplémentaires bénévoles.',
              'Oui, l’école manque de moyens, donc finalement laissons le dispositif tel quel.',
            ],
            explain: b('Turns the budget objection into an actionable mechanism (« à enveloppe constante », partnering theatres/libraries so teachers aren’t overloaded).', 'Réponse budgétaire rigoureuse : redéploiement partiel à enveloppe constante avec des partenaires culturels dédiés.'),
          }],
        ],
      ),
      write(
        b('Capstone: Write a C2 concluding rebuttal & synthesis (110–150 words)', 'Défi final : rédiger une conclusion-riposte C2 (110–150 mots)'),
        b('In the role of an expert rapporteur closing a parliamentary hearing on the youth cultural pass, write a crisp 110–150 word final synthesis that rejects both uncritical laissez-faire and elitist paternalism, reconciles freedom of choice with public mediation, and closes with a sharp policy recommendation at constant budget.', 'En qualité de rapporteur concluant une audition sur le passe culture, rédigez une synthèse finale de 110 à 150 mots qui écarte à la fois le laisser-faire marchand et le paternalisme élitiste, concilie liberté de choix et médiation publique, et conclut sur une mesure précise à enveloppe constante.'),
        110,
        150,
        [
          b('Rejects both false extremes (laissez-faire vs elitist paternalism)', 'Écarte les deux excès opposés (laisser-faire marchand et paternalisme élitiste)'),
          b('Sustained C2 rhetoric, precise nouns, and cohesive flow', 'Rhétorique C2 soutenue, noms justes et progression fluide'),
          b('Actionable constant-budget recommendation within 110–150 words', 'Recommandation concrète à enveloppe constante entre 110 et 150 mots'),
        ],
        'Au terme de ces échanges, il convient de récuser une fausse alternative qui enfermerait la politique culturelle entre laisser-faire marchand et paternalisme élitiste. Loin de hiérarchiser les goûts de la jeunesse, la puissance publique a pour vocation d’élargir l’éventail des rencontres qu’aucun algorithme commercial ne provoque spontanément.\n\nAussi la légitimité d’un crédit individuel demeure-t-elle entière, pourvu qu’il cesse de fonctionner en vase clos. Sans alourdir la dépense globale, le redéploiement d’une fraction limitée de cette dotation vers des projets co-construits entre établissements scolaires, scènes locales et médiathèques permettrait de conjuguer autonomie personnelle et médiation vivante. C’est à ce prix que l’ambition démocratique de l’accès à la culture tiendra durablement ses promesses.',
        {
          phrases: ['récuser une fausse alternative', 'Loin de hiérarchiser…', 'Aussi la légitimité… demeure-t-elle', 'C’est à ce prix que…'],
        },
      ),
    ],
    [
      b('Reject false binaries and aesthetic caricatures calmly by redefining the public policy criterion.', 'Désamorcez faux choix et caricatures avec sang-froid en redéfinissant le vrai critère d’intérêt général.'),
      b('Counter budget objections concretely via reallocation (« à enveloppe constante ») rather than vague wishes.', 'Répondez aux objections budgétaires par le redéploiement à enveloppe constante plutôt que par des vœux pieux.'),
      b('Use formal inversion after aussi and crisp closing cadences (« C’est à ce prix que… ») for authoritative closure.', 'Clôturez sur des cadences solides (« C’est à ce prix que… », inversion après aussi) pour affirmer la maîtrise C2.'),
    ],
    [
      ['récuser', b('to reject / challenge on principle', 'refuser d’admettre comme valable')],
      ['en vase clos', b('in a closed bubble / silo', 'sans lien avec l’extérieur')],
      ['à enveloppe constante', b('within the existing budget', 'sans augmentation de dépense')],
      ['solvable (pratique solvable)', b('commercially self-sustaining', 'déjà prise en charge par le marché')],
    ],
  ),
];

export default lessons;

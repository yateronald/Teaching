import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Housing affordability, rent caps, vacant office conversions, co-living, and purchasing power are defining civic debates across Canada and France. Built for B2 candidates, this course equips you with exact housing-economics lexis, trains nuanced supply-and-demand concessions, and guides two complete 205-260 word reader letters.',
    'La crise du logement, l’encadrement des loyers, la transformation des bureaux vacants, la colocation et le pouvoir d’achat figurent au cœur des débats au Canada et en France. Destiné aux candidats B2, ce cours apporte un lexique économique exact, entraîne à nuancer protection des locataires et offre de logements, et guide deux lettres complètes de 205 à 260 mots.',
  ),
  outcomes: [
    b('Use exact B2 housing and inflation collocations (encadrement des loyers, bailleur, taux d’effort, reconversion)', 'Employer les collocations B2 du logement et du pouvoir d’achat avec précision'),
    b('Balance tenant affordability with renovation incentives and housing supply in calm rebuttals', 'Équilibrer protection des locataires, rénovation thermique et offre immobilière dans vos réfutations'),
    b('Argue effectively on vacant office conversions, vacancy taxes, co-living, and gentle urban density', 'Argumenter sur la reconversion des bureaux vides, la fiscalité des biens vacants, la colocation et la densité douce'),
    b('Deliver complete 205-260 word B2 letters on rent freezes and urban housing density', 'Rédiger deux lettres B2 complètes (205-260 mots) sur le gel des loyers et la densité urbaine'),
  ],
};

const PROMPT_RENT_FREEZE: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Pouvoir d’achat et logement', 'Courrier des lecteurs - Pouvoir d’achat et logement'),
  text: 'Extrait d’un article récent : « Face à l’inflation qui pèse sur le pouvoir d’achat, l’État devrait imposer un gel total et strict de tous les loyers résidentiels pendant trois ans afin d’enrayer la crise du logement. »\nÉcrivez au journal pour défendre votre point de vue nuancé (200 mots minimum, trois arguments et une réfutation).',
};

const PROMPT_DENSITY_VACANT: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Urbanisme et coût de la vie', 'Courrier des lecteurs - Urbanisme et coût de la vie'),
  text: 'Extrait d’un article récent : « Pour enrayer la flambée des loyers et protéger le pouvoir d’achat, les municipalités devraient imposer de lourdes taxes sur les bureaux et appartements vacants et construire davantage d’immeubles collectifs denses dans tous les quartiers. »\nÉcrivez au journal pour exposer votre avis argumenté (200 mots minimum, trois arguments et une concession).',
};

const C = 'tef26-eeb-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-05-l1-housing-purchasing-power', 'tef26-eeb-05-l1-logement-pouvoir-achat'],
    b('Housing economics & cost-of-living lexis', 'Logement et pouvoir d’achat : lexique B2'),
    b('Master key French housing and inflation terms and launch a nuanced reader letter on rent freezes.', 'Maîtriser le lexique B2 du logement et de l’inflation pour lancer une lettre nuancée sur le gel des loyers.'),
    [
      b('Distinguish tenant, landlord, lease, rent freeze, and moderate rent caps accurately', 'Distinguer avec exactitude locataire, bailleur, gel des loyers et encadrement modéré'),
      b('Organise three separate economic angles on strict rent freezes (supply withdrawal, renovations, new seekers)', 'Structurer trois angles distincts : retrait d’offres, rénovations thermiques et nouveaux demandeurs'),
      b('Open a cost-of-living reader letter without emotional exaggeration', 'Ouvrir une lettre sur le coût de la vie sans emphase ni copie du sujet'),
    ],
    12,
    [
      exam(
        b('Why housing & cost-of-living prompts require economic balance at B2', 'Pourquoi les sujets sur le logement exigent l’équilibre B2'),
        b(
          'Topics like **rent freezes, vacancy taxes, inflation, and urban density** appear constantly across TEF Canada and France exams because they affect every resident. Examiners separate B1 from B2 by checking whether you can discuss **both affordability for tenants** *and* **unintended effects on housing supply and maintenance** using accurate economic verbs.',
          'Les thèmes du **gel des loyers, de l’inflation, des logements vacants et de la densité urbaine** reviennent sans cesse au TEF. Pour passer de B1 à B2, le correcteur vérifie si vous savez tenir ensemble **la protection des ménages** *et* **les effets sur l’offre et l’entretien des immeubles** avec un lexique économique juste.',
        ),
      ),
      card(
        b('Exact housing terms: avoid common B1 confusions', 'Lexique exact du logement : éviter les confusions B1'),
        b(
          'Precision earns instant lexical marks:\n• *le locataire* (tenant) vs *le bailleur / propriétaire* (landlord)\n• *un gel absolu des loyers* (strict rent freeze) vs *un encadrement modéré indexé sur l’inflation* (moderate inflation-indexed cap)\n• *la flambée des prix* (soaring prices), *le pouvoir d’achat* (purchasing power), *la rénovation thermique* (thermal/energy retrofit)\n• *les charges et taxes foncières* (building fees and property taxes).',
          'La justesse des termes valorise immédiatement votre copie :\n• *le locataire* face au *bailleur / propriétaire*\n• *un gel absolu des loyers* face à *un encadrement modéré indexé sur l’inflation*\n• *la flambée des prix*, *le pouvoir d’achat*, *la rénovation thermique / l’isolation*\n• *les charges et les taxes foncières*.',
        ),
      ),
      flash(
        b('Essential B2 housing & purchasing power lexicon', 'Vocabulaire B2 : logement et coût de la vie'),
        [
          ['le pouvoir d’achat', b('purchasing power', 'capacité réelle d’un ménage à payer ses dépenses')],
          ['un petit bailleur', b('a small individual landlord', 'particulier qui loue un ou deux logements')],
          ['le marché locatif', b('the rental housing market', 'ensemble des logements proposés en location')],
          ['la rénovation thermique', b('energy / thermal renovation', 'travaux d’isolation réduisant les factures de chauffage')],
          ['la flambée des loyers', b('soaring / surging rents', 'hausse très rapide et brutale du montant des loyers')],
          ['enrayer la crise', b('to curb / halt the crisis', 'stopper l’aggravation d’une situation difficile')],
        ],
      ),
      doc(
        PROMPT_RENT_FREEZE,
        b('Which opening launches a nuanced B2 response to PROMPT_RENT_FREEZE?', 'Quelle ouverture lance le mieux une réponse B2 nuancée à PROMPT_RENT_FREEZE ?'),
        [
          b('Madame, Monsieur, Votre récent article proposant de geler intégralement tous les loyers résidentiels pendant trois ans répond à une détresse financière bien réelle. Pourtant, un blocage absolu sans aucune souplesse risquerait à moyen terme d’aggraver la pénurie de logements disponibles.', 'Madame, Monsieur, Votre récent article proposant de geler intégralement tous les loyers résidentiels pendant trois ans répond à une détresse financière bien réelle. Pourtant, un blocage absolu sans aucune souplesse risquerait à moyen terme d’aggraver la pénurie de logements disponibles.'),
          b('Madame, Monsieur, Face à l’inflation qui pèse sur le pouvoir d’achat, l’État doit geler tous les loyers pendant trois ans pour aider les locataires.', 'Madame, Monsieur, Face à l’inflation qui pèse sur le pouvoir d’achat, l’État doit geler tous les loyers pendant trois ans pour aider les locataires.'),
          b('Bonjour ! Les loyers sont beaucoup trop chers dans notre ville et tous les propriétaires sont gourmands.', 'Bonjour ! Les loyers sont beaucoup trop chers dans notre ville et tous les propriétaires sont gourmands.'),
          b('Depuis toujours, l’argent est un problème grave pour les personnes qui cherchent une maison ou un appartement.', 'Depuis toujours, l’argent est un problème grave pour les personnes qui cherchent une maison ou un appartement.'),
        ],
        {
          explain: b('Empathises with real financial distress ("détresse financière bien réelle") before raising the medium-term supply risk calmly.', 'Reconnaît la détresse financière réelle des ménages avant d’exposer calmement le risque à moyen terme sur l’offre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une détresse financière', b('financial hardship / distress', 'difficulté grave à boucler les fins de mois')],
          ['figé pendant trois ans', b('frozen for three years', 'bloqué sans aucune évolution possible')],
          ['les ménages modestes', b('low-income households', 'familles ou personnes à revenus limités')],
          ['absorber le salaire', b('to eat up one’s paycheque', 'prendre une part excessive du revenu mensuel')],
        ],
      ),
      sort(
        b('Sort each argument against a strict 3-year freeze into Supply Risk, Building Maintenance, or Fairness to Seekers.', 'Classez chaque critique du gel absolu : baisse de l’offre, entretien des immeubles ou nouveaux demandeurs.'),
        [b('Supply withdrawal risk', 'Retrait de l’offre locative'), b('Maintenance & energy retrofits', 'Entretien et isolation'), b('New apartment seekers', 'Nouveaux demandeurs')],
        [
          ['Privés de réajustement face aux taxes foncières, certains petits bailleurs préféreront vendre leur logement.', 0],
          ['Confronté au prix élevé des matériaux, un propriétaire reportera l’isolation thermique de son immeuble.', 1],
          ['Bloquer les baux existants protège les occupants actuels mais ne crée aucun toit neuf pour les jeunes actifs.', 2],
          ['Des appartements anciens risquent de se dégrader faute de travaux financés par le loyer.', 1],
          ['Retirer des logements du marché traditionnel réduit encore le choix pour les familles arrivant en ville.', 0],
        ],
      ),
      gap(
        P.completeText,
        'Tout d’abord, priver les propriétaires de réajustement face à la hausse des ___ foncières et des assurances découragerait certains petits ___, déjà nombreux à retirer leur logement du marché ___.',
        [['taxes'], ['bailleurs'], ['locatif']],
        {
          choices: [
            ['taxes', 'vacances', 'fenêtres'],
            ['bailleurs', 'écoliers', 'voyageurs'],
            ['locatif', 'scolaire', 'alimentaire'],
          ],
          explain: b('taxes foncières = property taxes; petits bailleurs = small landlords; marché locatif = rental market.', 'Taxes foncières, petits bailleurs et marché locatif forment les collocations exactes.'),
        },
      ),
      ord(
        P.order,
        'Un blocage absolu risquerait d’aggraver la pénurie de logements disponibles.',
        {
          tr: b('An absolute freeze would risk worsening the shortage of available housing.', 'Un blocage absolu risquerait d’aggraver la pénurie de logements disponibles.'),
          extra: ['jamais'],
          explain: b('Un blocage absolu + risquerait d’aggraver + la pénurie de logements disponibles.', 'Thèse économique concise utilisant le conditionnel prudent « risquerait de ».'),
        },
      ),
      conj(
        'freiner',
        b('Present & conditional (slowing rent inflation or renovations)', 'Présent et conditionnel (freiner la crise ou les travaux)'),
        [
          ['ce gel', 'freine'],
          ['cette règle', 'freinerait'],
          ['nous', 'freinons'],
          ['vous', 'freinez'],
          ['les hausses', 'freinent'],
        ],
        {
          given: [2, 3],
          explain: b('Regular -er verb freiner helps express both blocking price spikes and unintentionally slowing construction.', 'Verbe régulier efficace pour décrire ce qui ralentit une hausse ou des rénovations.'),
        },
      ),
      mc(
        P.best,
        [
          'Enfin, le gel protège les locataires déjà en place mais ne crée aucun nouveau toit pour les jeunes actifs qui cherchent un appartement abordable.',
          'Enfin, tous les locataires ont déjà assez de chance d’avoir un appartement donc ils ne doivent pas se plaindre.',
          'En troisième lieu, les loyers coûtent très cher partout dans le monde entier depuis quelques années.',
          'Aussi, les propriétaires paient beaucoup d’impôts fonciers chaque année à la ville.',
        ],
        {
          fr: 'Quel troisième argument introduit l’enjeu des jeunes actifs sans répéter l’offre ou les travaux ?',
          explain: b('Separates incumbent tenants from newcomers seeking affordable units without duplicating landlord-cost arguments.', 'Distingue locataires déjà installés et jeunes actifs à la recherche d’un premier logement.'),
        },
      ),
    ],
    [
      b('Master key economic nouns: bailleur, locataire, pouvoir d’achat, taxes foncières, rénovation thermique.', 'Maîtrisez les mots justes : bailleur, locataire, pouvoir d’achat, taxes foncières, rénovation thermique.'),
      b('Use three non-overlapping angles on rent freezes: supply exit, postponed energy retrofits, and outsiders seeking flats.', 'Séparez trois axes : retrait de l’offre, report des isolations et absence de nouveaux logements.'),
      b('Avoid blaming either landlords or tenants emotionally; use careful conditional verbs ("risquerait", "freinerait").', 'Gardez un ton objectif sans accuser ni locataires ni propriétaires grâce au conditionnel.'),
    ],
    [
      ['un bailleur', b('a landlord / lessor', 'propriétaire qui met un bien en location')],
      ['la taxe foncière', b('property tax', 'impôt annuel payé par le propriétaire d’un bien')],
      ['un blocage absolu', b('an absolute freeze', 'interdiction totale de toute hausse sans exception')],
      ['reporter des travaux', b('to postpone renovations', 'remettre des réparations à plus tard')],
      ['l’envolée des prix', b('the surge in prices', 'augmentation rapide et forte des coûts')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-05-l2-supply-renovation-tradeoffs', 'tef26-eeb-05-l2-offre-renovation-nuances'],
    b('Inflation, rent caps & housing supply nuances', 'Encadrement des loyers et nuances B2'),
    b('Balance tenant purchasing-power protection with energy renovation incentives and co-living solutions.', 'Concilier protection du pouvoir d’achat, incitations à la rénovation et colocation encadrée.'),
    [
      b('Acknowledge how housing costs erode purchasing power before proposing inflation-indexed caps', 'Reconnaître l’impact des loyers sur le pouvoir d’achat avant de défendre un encadrement indexé'),
      b('Link moderate rent regulation to thermal renovation and social-housing construction', 'Relier encadrement modéré, travaux d’isolation et soutien au logement social'),
      b('Replace vague slogans ("logement gratuit pour tous") with viable B2 policy tools', 'Remplacer les slogans irréalistes par des mesures économiques B2 crédibles'),
    ],
    12,
    [
      tip(
        b('Turning "Rent freeze vs Free market" into a sharp B2 synthesis', 'Sortir du duel « gel total contre marché libre »'),
        b(
          'At B2, examiners look for **the third way** between two extremes:\n• Extreme A: *Laisser les loyers exploser librement* -> crushes modest households.\n• Extreme B: *Geler 100 % des loyers sans exception* -> freezes thermal renovations and shrinks supply.\n• **Winning B2 middle path**: **Un encadrement modéré indexé sur l’inflation**, **conditionné à des travaux d’isolation**, combiné à **la construction sociale** et à **la colocation encadrée**.',
          'Au niveau B2, le jury valorise **la voie d’équilibre** entre deux extrêmes :\n• Extrême A : *laisser les loyers grimper sans limite* -> étouffe le pouvoir d’achat.\n• Extrême B : *geler 100 % des loyers sans nuance* -> bloque l’isolation et réduit l’offre.\n• **Synthèse B2 gagnante** : **un encadrement modéré indexé sur l’inflation**, **conditionné aux travaux d’isolation**, complété par **la construction sociale** et **la colocation encadrée**.',
        ),
      ),
      trap(
        b('Do not confuse "colocation" and "location touristique"!', 'Ne confondez pas colocation, cohabitation et location touristique !'),
        b(
          'In Canadian and French housing debates, **la colocation encadrée** (shared long-term leases / co-living for students or young workers) and **la cohabitation intergénérationnelle** (a student living with a senior resident for modest rent + company) *expand* affordable permanent housing. Keep your vocabulary precise!',
          'Dans les débats actuels, **la colocation encadrée** (partage de bail à long terme entre jeunes actifs ou étudiants) et **la cohabitation intergénérationnelle** (étudiant logé chez une personne âgée contre un loyer modéré et une présence) *augmentent* l’offre durable.',
        ),
      ),
      flash(
        b('B2 housing policy & inflation toolkit', 'Outils B2 : inflation, encadrement et colocation'),
        [
          ['un encadrement modéré', b('a moderate rent cap', 'plafonnement progressif limitant les hausses abusives')],
          ['indexé sur l’inflation', b('indexed to inflation', 'ajusté selon l’évolution officielle du coût de la vie')],
          ['conditionné aux travaux', b('conditional on renovations', 'autorisé seulement si le propriétaire isole ou rénove')],
          ['la colocation encadrée', b('regulated co-living / shared leases', 'partage organisé d’un grand logement à coût réduit')],
          ['la cohabitation intergénérationnelle', b('intergenerational home-sharing', 'accueil d’un étudiant chez un aîné')],
        ],
      ),
      mc(
        P.best,
        [
          'Certes, l’inflation réduit gravement le pouvoir d’achat des ménages modestes ; il n’en demeure pas moins qu’un encadrement indexé et conditionné aux travaux protège les locataires sans paralyser l’offre.',
          'Certes, les locataires paient trop cher, mais il suffit que chacun achète sa propre maison à la campagne.',
          'Comme les loyers montent partout, l’État devrait devenir propriétaire de tous les appartements du pays.',
          'Malgré que l’inflation baisse le pouvoir d’achat, personne ne peut rien faire contre l’économie.',
        ],
        {
          fr: 'Quelle concession-réfutation atteint le meilleur équilibre B2 sur le gel des loyers ?',
          explain: b('Validates inflation pain first, then pivots to an indexed cap conditional on thermal upgrades.', 'Reconnaît l’érosion du pouvoir d’achat puis propose un encadrement indexé et conditionné aux travaux.'),
        },
      ),
      sort(
        b('Sort each solution into Protects Purchasing Power Immediately or Expands Long-Term Supply.', 'Classez chaque mesure : protège le pouvoir d’achat à court terme ou augmente l’offre durablement.'),
        [b('Protects purchasing power', 'Protège le pouvoir d’achat'), b('Expands long-term supply', 'Augmente l’offre durable')],
        [
          ['Plafonner les hausses annuelles selon un indice officiel d’inflation.', 0],
          ['Accorder une aide publique ciblée aux ménages consacrant plus de 40 % de leur revenu au loyer.', 0],
          ['Accélérer la construction de logements sociaux près des axes de transport.', 1],
          ['Encourager la colocation encadrée et la cohabitation intergénérationnelle dans les grands appartements.', 1],
          ['Conditionner toute révision de loyer à l’amélioration de la performance énergétique.', 0],
        ],
      ),
      gap(
        P.completeText,
        'Certes, l’inflation réduit gravement le ___ d’achat des ménages modestes, dont le loyer ___ parfois plus de quarante pour cent du salaire mensuel. Il n’en demeure pas moins qu’un ___ modéré protège les locataires sans paralyser l’offre.',
        [['pouvoir'], ['absorbe'], ['encadrement']],
        {
          choices: [
            ['pouvoir', 'devoir', 'vouloir'],
            ['absorbe', 'verse', 'épargne'],
            ['encadrement', 'abandon', 'effondrement'],
          ],
          explain: b('pouvoir d’achat = purchasing power; le loyer absorbe = rent eats up; encadrement modéré = moderate cap.', 'Pouvoir d’achat, verbe précis « absorbe » et « encadrement modéré ».'),
        },
      ),
      ord(
        P.order,
        'Un encadrement conditionné aux travaux d’isolation protège efficacement les locataires.',
        {
          tr: b('Rent caps conditional on insulation work effectively protect tenants.', 'Un encadrement conditionné aux travaux d’isolation protège efficacement les locataires.'),
          extra: ['malgré'],
          explain: b('Un encadrement conditionné aux travaux d’isolation + protège efficacement + les locataires.', 'Lie directement modération des loyers et transition énergétique des logements.'),
        },
      ),
      conj(
        'construire',
        b('Present & conditional (building affordable housing)', 'Présent et conditionnel (construire des logements)'),
        [
          ['la ville', 'construit'],
          ['nous', 'construisons'],
          ['vous', 'construisez'],
          ['un fonds public', 'construirait'],
          ['les coopératives', 'construisent'],
        ],
        {
          given: [1, 3],
          explain: b('Like réduire, construire adds -s- in the plural present (construisons, construisent) and uses construir- in conditional.', 'Comme réduire, construire prend un « s » au pluriel du présent (construisons, construisent).'),
        },
      ),
      pairs(
        P.match,
        [
          ['paralyser l’offre', b('to freeze / stall housing supply', 'bloquer la mise en location ou la construction')],
          ['une coopérative d’habitation', b('a housing co-op', 'logements gérés collectivement sans but lucratif')],
          ['le taux d’effort', b('housing cost-to-income ratio', 'part du budget consacrée au logement')],
          ['l’isolation thermique', b('thermal insulation', 'travaux gardant la chaleur en hiver')],
        ],
      ),
      mc(
        P.choose,
        [
          'Plutôt qu’un gel rigide uniforme, les pouvoirs publics devraient associer cet encadrement ciblé à un soutien massif à la construction sociale et à la colocation encadrée.',
          'Il vaut donc mieux interdire toute hausse de prix sur tous les produits alimentaires et les loyers pendant dix ans.',
          'En somme, il convient de laisser les loyers doubler librement afin de motiver les constructeurs.',
          'Finalement, chacun doit accepter de partager un studio à quatre personnes sans aucune aide.',
        ],
        {
          fr: 'Quelle conclusion associe le mieux justice sociale et réalisme économique ?',
          explain: b('Pairs targeted inflation-indexed caps with public investment in social housing and regulated co-living.', 'Associe encadrement ciblé, construction sociale et colocation encadrée dans une sortie équilibrée.'),
        },
      ),
    ],
    [
      b('Contrast absolute freezes with inflation-indexed caps tied to energy renovations.', 'Opposez le gel rigide à un encadrement modéré indexé et conditionné aux travaux d’isolation.'),
      b('Show real empathy for households spending over 40% of income on rent before presenting your counter-argument.', 'Reconnaissez d’abord l’effort financier réel des ménages modestes avant d’argumenter sur l’offre.'),
      b('Include constructive supply solutions such as housing co-ops, social housing, and intergenerational co-living.', 'Intégrez des pistes constructives : coopératives, logements sociaux et cohabitation intergénérationnelle.'),
    ],
    [
      ['un taux d’effort', b('cost-to-income ratio', 'pourcentage du revenu absorbé par le loyer')],
      ['les pouvoirs publics', b('public authorities', 'État, provinces, régions et municipalités')],
      ['une coopérative d’habitation', b('a housing cooperative', 'ensemble de logements collectifs à prix modéré')],
      ['un soutien massif', b('strong / large-scale backing', 'investissement important des autorités')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-05-l3-vacant-offices-density-debate', 'tef26-eeb-05-l3-bureaux-vacants-et-densite'],
    b('Vacant offices, vacancy taxes & density', 'Bureaux vacants, taxes et densité douce'),
    b('Build sharp B2 arguments on office-to-housing conversions, speculative vacancy taxes, and gentle urban density.', 'Argumenter sur la reconversion des bureaux vides, la taxation des logements vacants et la densité douce.'),
    [
      b('Explore three structural housing levers: office conversions, vacancy taxes, and transit-oriented density', 'Maîtriser trois leviers structurels : bureaux vacants, taxes sur la vacance et densité douce'),
      b('Answer neighbourhood resistance to taller buildings with mid-rise design, greenery, and schools', 'Répondre aux craintes des riverains grâce aux hauteurs moyennes, parcs et crèches planifiées'),
      b('Persuade a sceptical homeowner about gentle density in a live civic dialogue', 'Convaincre un riverain hésitant des atouts d’une densification maîtrisée'),
    ],
    13,
    [
      card(
        b('Three structural solutions that elevate B2 housing essays', 'Trois leviers structurels qui distinguent une copie B2'),
        b(
          'When facing prompts on **housing supply & cost of living**, go beyond *« il faut construire plus »*:\n1. **Office-to-housing conversions**: remote work left downtown office floors empty in Toronto, Montréal, and Paris -> convert them into apartments or intergenerational residences.\n2. **Vacancy taxes**: taxing deliberately empty speculative units brings homes back onto the market without paving farmland (*sans consommer de terres agricoles*).\n3. **Gentle density near transit**: mid-rise buildings near rail stations cut commuting and heating bills (*factures de transport et de chauffage*).',
          'Sur la crise du logement, dépassez le cliché *« il faut construire davantage »* grâce à trois leviers précis :\n1. **Reconversion des bureaux vacants** : le télétravail laisse des étages entiers vides en centre-ville -> les transformer en appartements ou résidences intergénérationnelles.\n2. **Taxe sur la vacance spéculative** : pénaliser les logements gardés vides remet de l’offre sur le marché *sans artificialiser les terres agricoles*.\n3. **Densité douce près des gares** : des immeubles de taille moyenne réduisent les *factures de transport et de chauffage* des ménages.',
        ),
      ),
      doc(
        PROMPT_DENSITY_VACANT,
        b('Which trio of arguments answers PROMPT_DENSITY_VACANT without repetition?', 'Quel trio d’arguments répond à PROMPT_DENSITY_VACANT sans aucune redite ?'),
        [
          b('1) Converting empty downtown offices puts new units near jobs and transit; 2) Vacancy taxes deter speculation without paving farmland; 3) Gentle transit-area density cuts residents’ transport and heating bills.', '1) Reconvertir les bureaux vides crée des logements près des services ; 2) Taxer la vacance freine la spéculation sans artificialiser les terres agricoles ; 3) La densité douce près des gares allège factures de transport et de chauffage.'),
          b('1) Building more towers gives more apartments; 2) Higher buildings house more people; 3) Adding floors adds bedrooms.', '1) Construire plus de tours donne plus d’appartements ; 2) Des immeubles hauts logent plus de monde ; 3) Ajouter des étages crée plus de chambres.'),
          b('1) Offices are empty on Sundays; 2) Businesses pay less rent; 3) Workers prefer remote work.', '1) Les bureaux sont vides le dimanche ; 2) Les entreprises paient moins cher ; 3) Les salariés préfèrent télétravailler.'),
          b('1) Houses are expensive; 2) Food is expensive; 3) Salaries should be doubled tomorrow.', '1) Les maisons coûtent cher ; 2) La nourriture coûte cher ; 3) Les salaires devraient doubler demain.'),
        ],
        {
          explain: b('Three non-overlapping dimensions: adaptive reuse of offices, anti-speculation & farmland preservation, and household budget relief on transit/energy.', 'Trois dimensions distinctes : réemploi des bureaux, lutte anti-spéculation / terres agricoles et économies de transport et chauffage.'),
        },
      ),
      mc(
        P.best,
        [
          'Certes, certains riverains redoutent que des immeubles plus hauts n’étouffent la lumière ou ne saturent les écoles ; toutefois, privilégier une hauteur moyenne accompagnée de parcs et de crèches répond concrètement à ces craintes.',
          'Les habitants qui refusent des tours de trente étages devant leur maison sont égoïstes et bloquent le progrès.',
          'C’est vrai que la densité détruit tous les quartiers calmes, donc il vaudrait mieux construire seulement des villas individuelles.',
          'En outre, les enfants peuvent facilement changer d’école s’il n’y a plus de place dans le quartier.',
        ],
        {
          fr: 'Quelle réfutation répond avec finesse aux inquiétudes des riverains face à la densification ?',
          explain: b('Validates sunlight, green-space, and school-capacity worries, then resolves them through mid-rise scale + planned amenities.', 'Reconnaît les craintes concrètes (lumière, écoles, espaces verts) avant d’y répondre par des hauteurs moyennes et équipements prévus.'),
        },
      ),
      dlg(
        b('Persuading a sceptical resident about gentle density & office conversions', 'Convaincre un riverain inquiet de la densification et des bureaux vides'),
        b('Your neighbour opposes a city plan to convert an empty office building and add 4-storey apartments near the metro station. Reassure him calmly.', 'Votre voisin s’oppose au projet municipal de reconvertir un immeuble de bureaux vide et d’ajouter des petits collectifs de 4 étages près du métro. Rassurez-le.'),
        [['Voisin inquiet', 'm'], ['Vous (voisine)', 'f']],
        [
          [0, 'Si on laisse construire des immeubles collectifs dans notre rue, on va perdre notre soleil, nos arbres et nos places à l’école primaire !', 'If we allow apartment buildings on our street, we will lose our sunlight, our trees, and our primary-school spots!'],
          [1, {
            options: [
              'Je comprends tout à fait votre attachement à la lumière et aux arbres. Mais le plan prévoit justement des immeubles de quatre étages seulement, un jardin partagé en cœur d’îlot et une nouvelle classe financée par les promoteurs.',
              'Vous exagérez complètement, la ville a juste besoin de béton et de grandes tours.',
              'D’accord, bloquons tout permis de construire pour garder la rue exactement pareille.',
            ],
            explain: b('Addresses every single concern directly (4-storey mid-rise, courtyard garden, funded school expansion).', 'Répond point par point avec des garanties précises : hauteur limitée à 4 étages, jardin et financement scolaire.'),
          }],
          [0, 'Et cette tour de bureaux vide au bout du boulevard, pourquoi payer pour la transformer au lieu de la laisser tranquille ?', 'And that empty office tower at the end of the boulevard, why pay to convert it instead of leaving it alone?'],
          [1, {
            options: [
              'Parce que ce bâtiment déjà raccordé au métro reste désert quatre jours sur cinq depuis le télétravail. Le reconvertir évite d’étaler la ville sur les terres agricoles tout en permettant à de jeunes travailleurs de se loger sans voiture.',
              'Parce que les bureaux vides sont laids à regarder le week-end.',
              'Les promoteurs feront sûrement du profit de toute façon.',
            ],
            explain: b('Connects transit-ready reuse, farmland preservation, and lower household car expenses.', 'Relie infrastructure existante, préservation des terres agricoles et économies de transport des ménages.'),
          }],
        ],
      ),
      gap(
        P.completeText,
        'En deuxième lieu, taxer fortement les logements conservés ___ vides à des fins ___ inciterait leurs propriétaires à les remettre en location, augmentant l’offre sans ___ de terres agricoles.',
        [['volontairement'], ['spéculatives'], ['consommer']],
        {
          choices: [
            ['volontairement', 'gratuitement', 'jamais'],
            ['spéculatives', 'scolaires', 'sportives'],
            ['consommer', 'protéger', 'cultiver'],
          ],
          explain: b('volontairement vides = deliberately empty; à des fins spéculatives = for speculative purposes; sans consommer = without using up.', 'Logements « volontairement vides à des fins spéculatives » et « sans consommer de terres agricoles ».'),
        },
      ),
      ord(
        P.order,
        'La reconversion des bureaux désertés offre un levier immédiat près des transports.',
        {
          tr: b('Converting deserted offices offers an immediate lever near public transit.', 'La reconversion des bureaux désertés offre un levier immédiat près des transports.'),
          extra: ['malgré'],
          explain: b('La reconversion des bureaux désertés + offre un levier immédiat + près des transports.', 'Phrase d’ouverture d’argument nette et idiomatique.'),
        },
      ),
      sort(
        b('Sort each detail into Adaptive Reuse & Gentle Density or Uncontrolled Urban Sprawl.', 'Classez chaque caractéristique : réemploi et densité douce ou étalement urbain subi.'),
        [b('Adaptive reuse & gentle density', 'Réemploi et densité douce'), b('Uncontrolled urban sprawl', 'Étalement urbain subi')],
        [
          ['Transformer des étages de bureaux vacants proches du métro en appartements.', 0],
          ['Lotir des champs agricoles à quarante kilomètres du centre sans ligne de train.', 1],
          ['Autoriser des immeubles de quatre étages avec jardins partagés près des gares.', 0],
          ['Contraindre les jeunes familles à acheter deux voitures pour rejoindre leur emploi.', 1],
          ['Partager un bâtiment rénové entre étudiants et résidents âgés en cohabitation.', 0],
        ],
      ),
      conj(
        'transformer',
        b('Present & conditional (converting unused commercial buildings)', 'Présent et conditionnel (transformer les bâtiments vides)'),
        [
          ['ce projet', 'transforme'],
          ['la mairie', 'transformerait'],
          ['nous', 'transformons'],
          ['vous', 'transformez'],
          ['ces travaux', 'transforment'],
        ],
        {
          given: [2, 3],
          explain: b('Clear regular verb transformer paired cleanly with conditional hypothesis (transformerait).', 'Verbe régulier clair pour formuler les projets de reconversion urbaine.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la reconversion de bureaux', b('office-to-housing conversion', 'transformation de locaux professionnels en logements')],
          ['la vacance spéculative', b('speculative vacancy', 'fait de garder un bien vide en attendant une plus-value')],
          ['des terres agricoles', b('farmland / agricultural land', 'sols cultivables menacés par l’étalement urbain')],
          ['la densité douce', b('gentle / mid-rise density', 'immeubles modestes bien intégrés au quartier')],
        ],
      ),
      mc(
        P.best,
        [
          'Ainsi, combiner la reconversion fiscale des bureaux vides et une densification équilibrée préserverait à la fois la qualité de vie et l’accessibilité économique.',
          'Il faut donc démolir toutes les maisons individuelles du centre dès l’an prochain pour bâtir des gratte-ciel géants.',
          'Finalement, la crise du logement est impossible à résoudre sans doubler les impôts de tous les locataires.',
          'Merci beaucoup à votre journal de défendre uniquement les promoteurs immobiliers.',
        ],
        {
          fr: 'Quelle conclusion synthétise le mieux le débat sur les bureaux vacants et la densité ?',
          explain: b('Balances quality of life (greenery/mid-rise scale) with economic affordability and tax incentives.', 'Concilie qualité de vie et accessibilité économique par une synthèse équilibrée.'),
        },
      ),
    ],
    [
      b('Use concrete structural solutions: converting empty offices, taxing speculative vacancy, and building transit-oriented mid-rise housing.', 'Mobilisez trois leviers concrets : reconversion de bureaux, taxe sur la vacance et densité douce près des gares.'),
      b('Address resident worries (sunlight, green space, schools) respectfully using mid-rise buildings and planned amenities.', 'Répondez avec tact aux craintes de perte de lumière ou de saturation des écoles par des hauteurs moyennes.'),
      b('Connect compact housing near transit directly to lower transport and heating costs for households.', 'Reliez la densité près des gares aux économies réelles sur les factures de chauffage et de transport.'),
    ],
    [
      ['un levier immédiat', b('an immediate policy lever', 'moyen d’action rapide déjà disponible')],
      ['étouffer la lumière', b('to block out daylight', 'priver les rues voisines de soleil')],
      ['saturer les écoles', b('to overcrowd local schools', 'dépasser la capacité d’accueil des classes')],
      ['l’accessibilité économique', b('economic affordability', 'prix compatible avec les salaires moyens')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-05-l4-guided-letter-rent-freeze', 'tef26-eeb-05-l4-lettre-gel-des-loyers'],
    b('Guided workshop: Rent freeze letter', 'Atelier guidé : lettre sur le gel des loyers'),
    b('Polish B2 grammar and write a complete 205-260 word reader letter weighing rent freezes, energy renovations, and housing supply.', 'Affiner la grammaire B2 et rédiger une lettre complète de 205 à 260 mots sur le gel des loyers et le pouvoir d’achat.'),
    [
      b('Eliminate grammar errors in relative pronouns (dont), conditionals, and economic agreements', 'Éliminer les fautes sur le pronom « dont », le conditionnel et les accords économiques'),
      b('Structure three distinct anti-freeze arguments, one purchasing-power concession, and an indexed-cap conclusion', 'Articuler trois arguments distincts, une concession sur l’inflation et une solution d’encadrement indexé'),
      b('Write and self-check a complete 205-260 word B2 letter on PROMPT_RENT_FREEZE', 'Rédiger et contrôler une lettre B2 complète de 205 à 260 mots sur le gel des loyers'),
    ],
    13,
    [
      tip(
        b('The B2 pronoun "dont" for housing & budget sentences', 'Le pronom B2 « dont » dans les sujets logement'),
        b(
          'Using **dont** naturally elevates B2 grammar immediately:\n• *les ménages modestes, **dont le loyer absorbe** parfois plus de 40 % du salaire* (whose rent absorbs...)\n• *les travaux d’isolation **dont l’immeuble a besoin*** (which the building needs, from *avoir besoin de*)\n• *la crise du logement **dont souffrent** les grandes villes* (from *souffrir de*).',
          'Employer **dont** avec naturel élève immédiatement votre note grammaticale B2 :\n• *les ménages modestes, **dont le loyer absorbe** parfois plus de 40 % du salaire*\n• *les travaux d’isolation **dont l’immeuble a besoin*** (verbe *avoir besoin de*)\n• *la pénurie **dont souffrent** les grandes métropoles* (verbe *souffrir de*).',
        ),
      ),
      doc(
        PROMPT_RENT_FREEZE,
        b('Confirm task requirements before drafting your letter on PROMPT_RENT_FREEZE.', 'Vérifiez toutes les attentes du sujet avant d’écrire votre lettre.'),
        [
          b('Formal reader letter critiquing a rigid 3-year total rent freeze across 3 distinct points (small landlords exiting, postponed thermal renovations, no new units for seekers), conceding purchasing-power pain, and proposing an inflation-indexed cap linked to renovations + social housing/co-living in 205-260 words.', 'Lettre formelle au journal critiquant un gel strict de trois ans via 3 axes (retrait des petits bailleurs, report des isolations, aucun logement neuf pour les nouveaux demandeurs), concédant l’érosion du pouvoir d’achat et proposant un encadrement indexé lié aux travaux + construction sociale et colocation en 205-260 mots.'),
          b('An essay about short-term tourist Airbnb rentals in 140 words.', 'Un texte de 140 mots consacré uniquement aux locations touristiques estivales.'),
          b('An informal text message telling a friend how to negotiate with their landlord.', 'Un message familier expliquant à un ami comment négocier son bail.'),
          b('A one-sided attack claiming inflation does not affect tenants.', 'Une lettre affirmant que l’inflation ne pèse pas sur les locataires.'),
        ],
        {
          explain: b('Covers rent freeze, purchasing power, energy retrofits, supply, and co-living without drifting off-topic.', 'Traite gel des loyers, pouvoir d’achat, isolation, offre et colocation sans hors-sujet.'),
        },
      ),
      mc(
        P.best,
        [
          'L’inflation réduit gravement le pouvoir d’achat des ménages modestes, dont le loyer absorbe parfois plus de quarante pour cent du salaire mensuel.',
          'L’inflation réduit gravement le pouvoir d’achat des ménages modestes, que leur loyer absorbe parfois plus de quarante pour cent du salaire mensuel.',
          'L’inflation réduit gravement le pouvoir d’achat des ménages modestes, où le loyer absorbe parfois plus de quarante pour cent du salaire mensuel.',
          'L’inflation réduis gravement le pouvoir d’achat des ménages modestes, qui le loyer absorbe parfois plus de quarante pour cent du salaire mensuel.',
        ],
        {
          fr: 'Quelle phrase emploie le pronom relatif juste sans erreur d’accord ?',
          explain: b('réduit (3rd sg. of réduire) + dont le loyer (whose rent, never *que leur or *qui le).', 'Accord exact (« réduit ») et pronom relatif « dont le loyer » (jamais *que leur).'),
        },
      ),
      sort(
        b('Match each extract to its section in the rent-freeze letter.', 'Rangez chaque extrait dans sa partie de la lettre sur le gel des loyers.'),
        [b('Opening & Stance', 'Ouverture et thèse'), b('Body (3 Arguments)', 'Corps (3 arguments)'), b('Concession & Solution', 'Concession et solution')],
        [
          ['Pourtant, un blocage absolu sans aucune souplesse risquerait à moyen terme d’aggraver la pénurie.', 0],
          ['À Lyon comme à Sherbrooke, un bailleur confronté à l’envolée du prix des matériaux reportera l’isolation.', 1],
          ['Le gel protège les locataires déjà en place mais ne crée aucun nouveau toit pour les jeunes actifs.', 1],
          ['Certes, l’inflation réduit gravement le pouvoir d’achat des ménages modestes.', 2],
          ['Les pouvoirs publics devraient donc associer un encadrement ciblé à la construction sociale et à la colocation encadrée.', 2],
        ],
      ),
      gap(
        P.completeText,
        'À Lyon comme à Sherbrooke, un bailleur confronté à l’___ du prix des matériaux reportera l’___ de son immeuble si son loyer reste ___ pendant trois années complètes.',
        [['envolée'], ['isolation'], ['figé']],
        {
          choices: [
            ['envolée', 'baisse', 'suppression'],
            ['isolation', 'fermeture', 'destruction'],
            ['figé', 'doublé', 'vendu'],
          ],
          explain: b('l’envolée des prix = price surge; l’isolation = insulation; figé (masc. sg. with son loyer) = frozen.', 'L’envolée du prix des matériaux, l’isolation de l’immeuble et loyer figé (masculin singulier).'),
        },
      ),
      ord(
        P.order,
        'Le gel protège les occupants actuels mais ne crée aucun nouveau toit.',
        {
          tr: b('The freeze protects current occupants but creates no new roof.', 'Le gel protège les occupants actuels mais ne crée aucun nouveau toit.'),
          extra: ['jamais'],
          explain: b('Le gel protège les occupants actuels + mais ne crée aucun nouveau toit.', 'Contraste court et percutant pour le troisième argument.'),
        },
      ),
      conj(
        'protéger',
        b('Present & subjunctive (protecting tenants fairly)', 'Présent et subjonctif (protéger les ménages)'),
        [
          ['cette mesure', 'protège'],
          ['nous', 'protégeons'],
          ['il faut qu’elle', 'protège'],
          ['ces aides', 'protègent'],
          ['que nous', 'protégions'],
        ],
        {
          given: [1, 4],
          explain: b('Present: protège / protégeons / protègent; notice subjunctive que nous protégions drops the extra e before i.', 'Présent : protège / protégeons / protègent ; subjonctif avec « nous » : que nous protégions (sans « e » devant « i »).'),
        },
      ),
      mc(
        P.word,
        [
          'conditionné aux travaux d’isolation',
          'refusé aux travaux d’isolation',
          'oublié devant les travaux d’isolation',
          'interdit malgré les travaux d’isolation',
        ],
        {
          fr: 'Complétez le compromis B2 : « …un encadrement modéré indexé sur l’inflation et ___ protège efficacement les locataires sans paralyser l’offre. »',
          explain: b('conditionné à = made conditional upon (allowing modest adjustments only when owners insulate).', '« conditionné aux travaux d’isolation » lie la modération des loyers à la qualité énergétique.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’érosion du pouvoir d’achat', b('erosion of purchasing power', 'perte progressive de capacité de dépense')],
          ['un encadrement indexé', b('an inflation-indexed cap', 'limite ajustée sur l’indice officiel des prix')],
          ['les matériaux de construction', b('building materials', 'isolants, bois et fournitures de rénovation')],
          ['un blocage absolu', b('a total blanket freeze', 'interdiction stricte sans marge d’adaptation')],
        ],
      ),
      write(
        b('Write your Section B reader letter (205-260 words)', 'Rédigez votre lettre complète de section B (205-260 mots)'),
        b('Write a complete formal B2 reader letter responding to PROMPT_RENT_FREEZE (should the State impose a strict three-year freeze on all residential rents to fight inflation?). Include: Madame, Monsieur, + hook & nuanced stance, 3 distinct arguments (small landlords withdrawing units, postponed thermal renovations with Lyon/Sherbrooke example, outsiders/young workers getting no new housing), 1 fair concession on inflation & >40% rent burden + indexed-cap/renovation rebuttal, social housing + regulated co-living conclusion, and formal closing.', 'Rédigez une lettre formelle complète de niveau B2 en réponse au sujet sur le gel des loyers : Madame, Monsieur, + accroche et position nuancée, trois arguments distincts (retrait des petits bailleurs, report de l’isolation thermique avec exemple à Lyon et Sherbrooke, absence de nouveaux logements pour les jeunes actifs), une concession loyale sur l’inflation et la part du loyer dans le salaire réfutée par l’encadrement indexé et conditionné aux travaux, proposition finale sur le logement social et la colocation encadrée, puis formule finale.'),
        205,
        260,
        [
          b('Formal opening & closing with crisp economic B2 vocabulary', 'Ouverture et politesse formelles en lexique économique B2 précis'),
          b('Three distinct pillars + concrete Lyon/Sherbrooke renovation example', 'Trois arguments distincts avec un exemple réaliste de rénovation'),
          b('Fair inflation concession + indexed cap & co-living proposal within 205-260 words', 'Concession sur l’inflation, encadrement indexé + colocation et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article proposant de geler intégralement tous les loyers résidentiels pendant trois ans répond à une détresse financière bien réelle. Pourtant, un blocage absolu sans aucune souplesse risquerait à moyen terme d’aggraver la pénurie de logements disponibles.\n\nTout d’abord, priver tous les propriétaires de réajustement face à la hausse des taxes foncières et des assurances découragerait certains petits bailleurs ordinaires, déjà nombreux à retirer leur logement du marché locatif.\n\nEnsuite, une telle règle freinerait les rénovations thermiques indispensables. À Lyon comme à Sherbrooke, un bailleur confronté à l’envolée du prix des matériaux reportera l’isolation de son immeuble si son loyer reste figé pendant trois années complètes.\n\nEnfin, le gel protège les locataires déjà en place mais ne crée aucun nouveau toit pour les jeunes actifs et les familles qui cherchent désespérément un appartement abordable.\n\nCertes, l’inflation réduit gravement le pouvoir d’achat des ménages modestes, dont le loyer absorbe parfois plus de quarante pour cent du salaire mensuel. Il n’en demeure pas moins qu’un encadrement modéré indexé sur l’inflation et conditionné aux travaux d’isolation protège efficacement les locataires sans paralyser l’offre.\n\nPlutôt qu’un gel rigide uniforme, les pouvoirs publics devraient donc associer cet encadrement ciblé à un soutien massif à la construction sociale et à la colocation encadrée.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nClaire Deschamps',
        {
          phrases: ['Votre récent article proposant de geler…', 'Tout d’abord, priver tous les propriétaires…', 'Certes, l’inflation réduit gravement…', 'Plutôt qu’un gel rigide uniforme…'],
          modelNote: b('222 whitespace words (236 apostrophe-split): 3 complementary economic angles, accurate dont-clause, and constructive indexed-cap + co-living fix.', '222 mots (236 avec apostrophes) : trois angles économiques distincts, emploi juste de « dont » et sortie sur l’encadrement indexé et la colocation.'),
        },
      ),
    ],
    [
      b('Use "dont" naturally to link households or buildings to their financial or renovation constraints.', 'Employez « dont » avec justesse pour relier les ménages ou immeubles à leurs besoins réels.'),
      b('Separate incumbent tenant protection from housing supply, thermal upgrades, and young newcomers.', 'Distinguez protection des locataires en place, rénovation énergétique et accueil des jeunes actifs.'),
      b('Close with balanced policy pairs: moderate inflation-indexed caps + social housing & regulated co-living.', 'Concluez par un duo réaliste : encadrement modéré indexé + construction sociale et colocation encadrée.'),
    ],
    [
      ['un jeune actif', b('a young working adult', 'personne en début de carrière professionnelle')],
      ['chercher désespérément', b('to search desperately', 'avoir beaucoup de mal à trouver malgré ses efforts')],
      ['à moyen terme', b('in the medium term', 'dans les deux à cinq années suivantes')],
      ['paralyser l’offre', b('to stall new supply', 'bloquer la mise sur le marché de logements')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-05-l5-devoir-note-bureaux-densite', 'tef26-eeb-05-l5-devoir-note-bureaux-densite-fr'],
    b('Graded TEF Assignment: Vacant Offices & Density', 'Devoir noté type TEF : bureaux vacants et densité'),
    b('Pass the timed B2 housing & cost-of-living check and write a 205-260 word reader letter on vacancy taxes and urban density.', 'Réussir l’épreuve notée B2 sur le logement et rédiger une lettre de 205 à 260 mots sur la vacance et la densité.'),
    [
      b('Verify prompt scope, B2 housing connectors, and balanced density concessions under timed pressure', 'Valider respect du sujet, connecteurs B2 et concessions sur la densité sous contrainte de temps'),
      b('Use ne expletive/subjunctive after redouter que and accurate plural housing agreements', 'Maîtriser « redouter que… ne » au subjonctif et les accords du logement B2'),
      b('Deliver a complete 205-260 word B2 reader letter on PROMPT_DENSITY_VACANT within 40 minutes', 'Produire une lettre B2 complète de 205 à 260 mots sur les locaux vacants et la densification en 40 minutes'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Housing & Purchasing Power', 'Devoir noté type TEF : épreuve B2 logement et pouvoir d’achat'),
        b(
          '**2026 TEF Exam Rules**: Target **40 minutes** for Section B, **205-260 words** (strict minimum 200), formal press register, **three non-overlapping concrete arguments**, **one fair resident concession + rebuttal**, and an actionable conclusion. Complete the 8 graded editorial questions first, then draft your full reader letter.',
          '**Règles d’épreuve TEF 2026** : consacrez **40 minutes** à la section B, visez **205 à 260 mots** (seuil strict 200), un ton de courrier des lecteurs soutenu, **trois arguments illustrés distincts**, **une concession loyale réfutée** et une synthèse concrète. Complétez les 8 vérifications notées puis rédigez votre lettre.',
        ),
      ),
      doc(
        PROMPT_DENSITY_VACANT,
        b('Task check: what two complementary municipal tools does PROMPT_DENSITY_VACANT ask you to weigh?', 'Vérification du sujet : quels deux leviers municipaux complémentaires PROMPT_DENSITY_VACANT aborde-t-il ?'),
        [
          b('Heavy taxes on vacant offices/apartments plus building denser collective housing across neighbourhoods to fight soaring rents and protect purchasing power.', 'Taxer fortement bureaux et logements vacants et construire davantage d’immeubles collectifs denses pour enrayer la flambée des loyers et protéger le pouvoir d’achat.'),
          b('Banning all remote work in downtown offices so towers stay full of workers.', 'Interdire totalement le télétravail pour remplir à nouveau les tours de bureaux.'),
          b('Eliminating all municipal property taxes for luxury villa owners.', 'Supprimer les taxes foncières des propriétaires de villas individuelles.'),
          b('Converting primary schools into shopping malls to raise municipal revenue.', 'Transformer les écoles primaires en centres commerciaux pour renflouer la mairie.'),
        ],
        {
          timer: 40,
          explain: b('Address both empty-property reuse/taxation and residential density in relation to affordability and quality of life.', 'Traitez conjointement fiscalité/réemploi des espaces vacants et densification face aux loyers et au cadre de vie.'),
        },
      ),
      mc(
        P.best,
        [
          'Votre récent dossier proposant de taxer les locaux vacants et de densifier les quartiers pour protéger le pouvoir d’achat soulève une piste d’action nécessaire. À mon sens, mobiliser les espaces inutilisés et autoriser une densité mesurée près des transports constituent des réponses urgentes.',
          'Madame, Monsieur, Pour enrayer la flambée des loyers, il faut taxer les bureaux vacants et construire davantage d’immeubles collectifs denses.',
          'Bonjour ! Les maisons coûtent beaucoup trop cher et tout le monde veut habiter en ville sans payer trop de loyer.',
          'Depuis l’Antiquité, les hommes construisent des villes avec des immeubles hauts et des quartiers riches.',
        ],
        {
          timer: 40,
          fr: 'Quelle ouverture lance le mieux votre lettre B2 sur les bureaux vacants et la densité ?',
          explain: b('Frames both tools concisely without copying the prompt and signals nuanced support ("densité mesurée près des transports").', 'Reformule les deux leviers sans copier l’énoncé et pose une thèse nuancée (« densité mesurée près des transports »).'),
        },
      ),
      gap(
        P.completeText,
        'Depuis l’essor du télétravail à Toronto comme à Montréal, des étages entiers restent ___ au centre-ville alors que la ___ en appartements ou en résidences ___ créerait rapidement des logements proches des services.',
        [['vides'], ['transformation'], ['intergénérationnelles']],
        {
          choices: [
            ['vides', 'pleins', 'fermés'],
            ['transformation', 'destruction', 'location'],
            ['intergénérationnelles', 'industrielles', 'touristiques'],
          ],
          explain: b('étages (masc. pl.) vides; la transformation en appartements; résidences (fem. pl.) intergénérationnelles.', 'Étages vides, transformation en appartements et résidences intergénérationnelles (féminin pluriel).'),
        },
      ),
      gap(
        P.completeText,
        'En troisième lieu, une ___ douce autour des gares permet aux jeunes travailleurs d’économiser sur les ___ de transport et de chauffage, ce qui ___ directement leur budget mensuel.',
        [['densité'], ['factures'], ['soulage']],
        {
          choices: [
            ['densité', 'pénurie', 'fermeture'],
            ['factures', 'taxes', 'fenêtres'],
            ['soulage', 'double', 'augmente'],
          ],
          explain: b('densité douce = gentle density; factures de transport et de chauffage = bills; soulage leur budget = eases their budget.', 'Densité douce, économies sur les factures et « ce qui soulage leur budget ».'),
        },
      ),
      ord(
        P.order,
        'Privilégier des bâtiments de taille moyenne accompagnés de parcs répond à ces craintes.',
        {
          tr: b('Favouring medium-sized buildings accompanied by parks responds to these fears.', 'Privilégier des bâtiments de taille moyenne accompagnés de parcs répond à ces craintes.'),
          extra: ['jamais'],
          explain: b('Privilégier des bâtiments de taille moyenne accompagnés de parcs + répond à ces craintes.', 'Réfutation calme de l’opposition à la densité.'),
        },
      ),
      conj(
        'accueillir',
        b('Present & conditional (welcoming more households sustainably)', 'Présent et conditionnel (accueillir plus de ménages)'),
        [
          ['ce quartier', 'accueille'],
          ['nous', 'accueillons'],
          ['vous', 'accueillez'],
          ['des immeubles moyens', 'accueilleraient'],
          ['ces résidences', 'accueillent'],
        ],
        {
          given: [1, 3],
          explain: b('Notice cueill- (u before e) in accueillir and -er style endings: accueille, accueillent!', 'Attention à l’orthographe « -ueill- » de accueillir : il accueille, elles accueillent.'),
        },
      ),
      mc(
        P.best,
        [
          'Certes, certains riverains redoutent que des immeubles plus hauts n’étouffent la lumière ou ne saturent les écoles ; toutefois, des bâtiments de taille moyenne avec crèches planifiées lèvent ces craintes.',
          'Certes, certains riverains redoutent que des immeubles plus hauts étouffent le quartier, donc il vaut mieux ne jamais rien construire.',
          'Malgré que les voisins ont peur de la hauteur, les tours de cinquante étages sont toujours plus jolies.',
          'Les riverains doivent simplement accepter la disparition de tous les parcs pour aider l’économie.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase manie la concession avec nuance et élégance grammaticale B2 ?',
          explain: b('Uses redouter que + subjunctive (with literary optional ne) and answers with mid-rise buildings plus planned childcare.', 'Emploie « redouter que... ne » au subjonctif avec élégance et répond par des bâtiments moyens et crèches prévues.'),
        },
      ),
      mc(
        P.best,
        [
          'Ainsi, combiner la reconversion fiscale des bureaux vides et une densification équilibrée préserverait à la fois la qualité de vie et l’accessibilité économique.',
          'Il faut donc raser tous les espaces verts de la ville pour bâtir uniquement des tours géantes sans crèches ni écoles.',
          'En conclusion, il convient de fermer tous les bureaux du centre sans jamais les reconvertir en logements.',
          'Finalement, chacun paiera son loyer comme il pourra selon la situation du marché.',
        ],
        {
          timer: 35,
          fr: 'Quelle phrase conclut avec le plus de justesse B2 une lettre sur les bureaux vacants et la densité ?',
          explain: b('Balanced B2 conditional synthesis uniting adaptive reuse, livability, and affordability.', 'Synthèse B2 au conditionnel reliant reconversion, qualité de vie et accessibilité économique.'),
        },
      ),
      write(
        b('Graded TEF Assignment: Full 205-260 word reader letter', 'Devoir noté : lettre B2 complète (205-260 mots)'),
        b('Write your complete formal B2 TEF Section B reader letter responding to PROMPT_DENSITY_VACANT (should municipalities heavily tax vacant offices and apartments and build denser collective housing across neighbourhoods to ease rents and protect purchasing power?). Include: Madame, Monsieur, + hook & nuanced stance, 3 distinct arguments (office-to-housing & intergenerational conversions with Toronto/Montréal example, taxing speculative vacancy to spare farmland, gentle transit density cutting transport/heating bills), 1 fair resident concession (sunlight, schools, green spaces) + mid-rise/park/childcare rebuttal, balanced conclusion, and formal closing.', 'Rédigez votre lettre formelle complète de section B (niveau B2) en réponse au sujet sur la vacance et la densité : Madame, Monsieur, + accroche et thèse nuancée, trois arguments distincts (reconversion de bureaux vacants et résidences intergénérationnelles avec exemple à Toronto et Montréal, taxation de la vacance spéculative pour préserver les terres agricoles, densité douce près des gares réduisant factures de transport et chauffage), une concession loyale sur les inquiétudes des riverains (lumière, écoles, parcs) réfutée par la taille moyenne et les équipements prévus, synthèse et politesse finale.'),
        205,
        260,
        [
          b('Formal B2 reader-letter register throughout; zero copy-paste of prompt text', 'Registre B2 formel constant sans recopier le sujet'),
          b('Three distinct housing & purchasing-power arguments + Toronto/Montréal concrete detail', 'Trois arguments distincts sur le logement et le budget avec un exemple concret'),
          b('Fair resident concession + mid-rise & park rebuttal within 205-260 words', 'Concession loyale aux riverains, réfutation par la densité équilibrée et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent dossier proposant de taxer les locaux vacants et de densifier les quartiers pour protéger le pouvoir d’achat soulève une piste d’action nécessaire. À mon sens, mobiliser les espaces inutilisés et autoriser une densité mesurée près des transports constituent des réponses urgentes.\n\nEn premier lieu, la reconversion des bureaux désertés offre un levier immédiat. Depuis l’essor du télétravail à Toronto comme à Montréal, des étages entiers restent vides au centre-ville alors que la transformation en appartements ou en résidences intergénérationnelles créerait rapidement des logements proches des services.\n\nEn deuxième lieu, taxer fortement les logements conservés volontairement vides à des fins spéculatives inciterait leurs propriétaires à les remettre en location, augmentant l’offre sans consommer de terres agricoles.\n\nEn troisième lieu, une densité douce autour des gares permet aux jeunes travailleurs d’économiser sur les factures de transport et de chauffage, ce qui soulage directement leur budget mensuel.\n\nCertes, certains riverains redoutent que des immeubles plus hauts n’étouffent la lumière, ne saturent les écoles ou ne suppriment les espaces verts de quartier. Toutefois, privilégier des bâtiments de taille moyenne accompagnés de parcs plantés et de crèches planifiées répond concrètement à ces craintes légitimes.\n\nAinsi, combiner la reconversion fiscale des bureaux vides et une densification équilibrée préserverait à la fois la qualité de vie et l’accessibilité économique.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nMathieu Gagné',
        {
          phrases: ['Votre récent dossier proposant de taxer…', 'En premier lieu, la reconversion…', 'Certes, certains riverains redoutent…', 'Ainsi, combiner la reconversion fiscale…'],
          modelNote: b('220 whitespace words (237 apostrophe-split): tackles vacant office conversions, speculative vacancy taxes, gentle transit density, and resident livability cleanly.', '220 mots (237 avec apostrophes) : traite reconversion des bureaux, vacance spéculative, densité douce près des gares et qualité de vie des riverains.'),
        },
      ),
    ],
    [
      b('Address both sides of urban affordability: reusing empty commercial spaces and building gentle transit-oriented density.', 'Articulez réemploi des bureaux vides, taxation de la vacance spéculative et densité douce près des gares.'),
      b('Show genuine respect for neighbours’ daylight, schools, and parks by proposing mid-rise design and planned amenities.', 'Répondez aux inquiétudes locales sur la lumière, les écoles et la verdure grâce aux hauteurs moyennes et crèches prévues.'),
      b('Verify tricky verb orthography like accueillir (accueille, accueillent) and redouter que + subjunctive before submitting.', 'Relisez l’orthographe des verbes délicats (accueille, accueillent) et le subjonctif après « redouter que » avant d’envoyer.'),
    ],
    [
      ['des locaux vacants', b('vacant premises / spaces', 'bureaux ou logements inutilisés')],
      ['une crèche planifiée', b('a planned daycare centre', 'lieu d’accueil prévu pour les jeunes enfants')],
      ['la qualité de vie', b('quality of life', 'agrément quotidien d’un quartier habité')],
      ['des bâtiments de taille moyenne', b('mid-rise buildings', 'immeubles modestes de trois à cinq étages')],
    ],
  ),
];

export default lessons;

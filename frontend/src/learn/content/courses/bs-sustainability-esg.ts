import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Corporate sustainability in French goes far beyond vague green slogans. Learn how francophone companies measure carbon footprints across their value chain, implement circular supply chains, and replace greenwashing with verifiable ESG metrics.',
    'La transition écologique en entreprise dépasse largement les slogans verts. Apprenez comment les organisations francophones mesurent leur bilan carbone, structurent une économie circulaire et remplacent l’écoblanchiment par des indicateurs RSE vérifiables.',
  ),
  outcomes: [
    b('Discuss carbon footprints, Scope 3 indirect emissions, and decarbonisation clearly', 'Parler de bilan carbone, d’émissions indirectes et de réduction à la source'),
    b('Explain circular supply chains, eco-design, and supplier traceability', 'Présenter économie circulaire, écoconception, réemploi et traçabilité'),
    b('Spot and prevent greenwashing (« écoblanchiment ») in corporate messaging', 'Repérer et éviter l’écoblanchiment dans la communication d’entreprise'),
    b('Frame credible, auditable ESG targets in French executive prose', 'Formuler des objectifs RSE chiffrés et vérifiables en français professionnel'),
  ],
};

const C = 'bs-sustainability-esg';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['esg-carbon-footprint-scopes', 'bilan-carbone-et-reduction-emissions'],
    b('Carbon footprints & decarbonisation', 'Bilan carbone et trajectoire bas-carbone'),
    b('Measure direct and indirect emissions across the value chain and prioritise real cuts.', 'Évaluer émissions directes et indirectes et privilégier la réduction à la source.'),
    [
      b('Use core French ESG terminology such as RSE and bilan carbone accurately', 'Maîtriser les sigles et notions clés : RSE, bilan carbone, empreinte carbone'),
      b('Distinguish direct emissions from supply-chain Scope 3 impacts', 'Distinguer émissions directes et émissions indirectes de la chaîne de valeur'),
      b('Contrast genuine emission cuts at the source with passive carbon offsetting', 'Opposer la réduction à la source à la simple compensation carbone'),
    ],
    13,
    [
      card(
        b('Measuring and cutting emissions', 'Mesurer et réduire l’empreinte carbone'),
        b(
          'In France, corporate ESG is called **la RSE** (*Responsabilité Sociétale des Entreprises*). Serious climate plans start with **un bilan carbone** covering both **émissions directes** and **émissions indirectes** (Scope 3: suppliers, transport, product use), before acting to **réduire à la source**.',
          'En français, on parle couramment de **RSE** (*Responsabilité Sociétale des Entreprises*). Une démarche sérieuse commence par **un bilan carbone** incluant **émissions directes** et **émissions indirectes** (achats, fret, usage), afin de **réduire à la source**.',
        ),
        {
          table: {
            head: [b('Term', 'Terme'), b('Meaning', 'Sens'), b('Key nuance', 'Nuance clé')],
            rows: [
              ['la RSE', b('CSR / corporate ESG', 'Responsabilité sociétale'), b('Covers social + climate', 'Social + environnement')],
              ['le bilan carbone', b('carbon footprint audit', 'mesure des gaz à effet de serre'), b('Baseline diagnostic', 'Diagnostic chiffré')],
              ['émissions indirectes', b('Scope 3 / value-chain emissions', 'impact amont et aval'), b('Often 70–90% of total', 'Souvent majoritaires')],
              ['réduire à la source', b('cut emissions at the source', 'baisser l’activité polluante'), b('Priority over offsetting', 'Prioritaire sur la compensation')],
            ],
          },
          ex: [
            ['Nos émissions indirectes liées au fret et aux achats représentent 80 % de notre bilan carbone.', 'Our indirect emissions from freight and purchasing account for 80% of our carbon footprint.'],
            ['La sobriété énergétique permet de réduire la consommation dès cet hiver.', 'Energy sufficiency makes it possible to cut consumption starting this winter.'],
          ],
        },
      ),
      tip(
        b('Reduction first, offsetting last', 'Réduire d’abord, compenser ensuite'),
        b(
          'French climate agencies stress that **la compensation carbone** (buying offset credits) cannot replace **la décarbonation réelle**. Say **« Nous réduisons d’abord nos émissions à la source, puis nous compensons la part résiduelle. »**',
          'Les organismes climatiques rappellent que **la compensation carbone** ne remplace pas **la décarbonation réelle**. Dites : **« Nous réduisons d’abord nos émissions à la source avant de compenser les émissions résiduelles. »**',
        ),
      ),
      flash(
        b('Climate & ESG core terms', 'Notions climat et RSE'),
        [
          ['la RSE', b('corporate social responsibility / ESG', 'responsabilité sociétale des entreprises')],
          ['le bilan carbone', b('carbon footprint audit', 'mesure globale des émissions')],
          ['l’empreinte carbone', b('carbon footprint', 'impact carbone d’un produit ou groupe')],
          ['la sobriété énergétique', b('energy sufficiency / curbing demand', 'réduction raisonnée des usages')],
          ['les émissions indirectes', b('indirect / Scope 3 emissions', 'émissions des fournisseurs et usages')],
        ],
      ),
      mc(
        P.best,
        [
          'La compensation carbone ne suffit pas : il faut d’abord réduire les émissions à la source sur l’ensemble de la chaîne logistique.',
          'Il suffit de planter trois arbres devant le siège pour être neutre.',
          'Le bilan carbone concerne uniquement les ampoules du couloir.',
          'Nos fournisseurs étrangers ne comptent pas dans notre empreinte.',
        ],
        {
          fr: 'Vous exposez la stratégie climat devant le comité de direction :',
          explain: b('True climate leadership targets value-chain cuts at the source rather than cosmetic offsets.', 'Une stratégie crédible privilégie la réduction à la source sur toute la chaîne.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Note de synthèse RSE — Trajectoire 2030', 'Note de synthèse RSE — Trajectoire 2030'),
          text: 'Diagnostic 2025 : 42 000 tonnes équivalent CO2.\nPart des émissions directes (bâtiments, flotte interne) : 16 %.\nPart des émissions indirectes (matières premières, transport routier, usage client) : 84 %.\nPriorité 2026–2030 : basculer 60 % du fret vers le rail et imposer des critères bas-carbone aux fournisseurs.',
        },
        b('Where do 84% of the company’s emissions come from?', 'D’où proviennent 84 % des émissions de l’entreprise ?'),
        [
          b('Indirect emissions across raw materials, road freight, and product use', 'Des émissions indirectes (matières premières, fret routier et usage client)'),
          b('Only the lighting inside headquarters', 'Uniquement de l’éclairage du siège social'),
          b('Internal employee bicycles', 'Des vélos des salariés'),
          b('Paper coffee cups in meeting rooms', 'Des gobelets des salles de réunion'),
        ],
        {
          explain: b('The diagnostic links 84% to indirect value-chain emissions.', 'Le diagnostic attribue 84 % aux émissions indirectes de la chaîne de valeur.'),
        },
      ),
      gap(
        P.complete,
        'Notre nouveau ___ carbone montre que les ___ indirectes représentent 80 % de l’impact total.',
        [['bilan'], ['émissions']],
        {
          choices: [
            ['bilan', 'devis', 'salaire'],
            ['émissions', 'factures', 'pauses'],
          ],
          explain: b('bilan carbone = carbon audit; émissions indirectes = indirect emissions.', 'Le bilan carbone mesure notamment les émissions indirectes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le bilan carbone', b('carbon footprint assessment', 'inventaire des émissions')],
          ['réduire à la source', b('cut at the source', 'diminuer dès l’origine')],
          ['la compensation carbone', b('carbon offsetting', 'financement de projets hors site')],
          ['la sobriété énergétique', b('energy sufficiency', 'maîtrise des consommations')],
          ['la chaîne d’approvisionnement', b('the supply chain', 'réseau des fournisseurs')],
        ],
      ),
      ord(
        P.order,
        'Il est indispensable de mesurer l’ensemble de nos émissions indirectes.',
        {
          tr: 'It is essential to measure all of our indirect emissions.',
          extra: ['jamais', 'sans'],
          explain: b('Il est indispensable de + infinitive frames strategic ESG priorities cleanly.', 'Il est indispensable de souligne l’importance stratégique du diagnostic.'),
        },
      ),
      sort(
        b('Sort into Genuine decarbonisation or Limited / cosmetic measure.', 'Classez : action structurante ou mesure cosmétique limitée.'),
        [b('Genuine decarbonisation', 'Décarbonation réelle'), b('Cosmetic / limited', 'Mesure limitée')],
        [
          ['basculer le fret vers le rail', 0],
          ['changer uniquement la couleur du logo en vert', 1],
          ['écoconcevoir des produits réparables', 0],
          ['planter quelques arbres sans baisser les rejets', 1],
          ['électrifier la flotte de livraison', 0],
          ['imprimer des affiches « journée verte »', 1],
        ],
      ),
    ],
    [
      b('« La RSE » covers social and environmental responsibility; « bilan carbone » measures total CO2e.', '« La RSE » englobe social et climat ; le « bilan carbone » chiffre les émissions.'),
      b('Scope 3 (« émissions indirectes ») usually dominates corporate carbon footprints.', 'Les émissions indirectes (achats, fret, usage) dominent souvent le bilan total.'),
      b('Prioritise « réduire à la source » and « sobriété énergétique » over passive offsetting.', 'Privilégiez toujours la réduction à la source et la sobriété à la compensation.'),
    ],
    [
      ['la RSE', b('corporate sustainability / ESG', 'responsabilité sociétale')],
      ['le bilan carbone', b('carbon footprint audit', 'mesure des gaz à effet de serre')],
      ['réduire à la source', b('reduce at the source', 'agir en amont')],
      ['la sobriété', b('sufficiency / moderation', 'usage mesuré des ressources')],
      ['le fret', b('freight / cargo transport', 'transport de marchandises')],
    ],
  ),

  lesson(
    C,
    2,
    ['esg-circular-supply-chains', 'economie-circulaire-et-achats-responsables'],
    b('Circular supply chains & eco-design', 'Économie circulaire et achats responsables'),
    b('Discuss eco-design, product repairability, reuse loops, and traceable responsible sourcing.', 'Parler d’écoconception, de réparabilité, de réemploi et de traçabilité des achats.'),
    [
      b('Contrast linear waste models with circular supply loops', 'Opposer modèle linéaire jetable et boucle d’économie circulaire'),
      b('Use eco-design, reuse, and traceability terms accurately', 'Employer écoconception, réemploi et traçabilité avec justesse'),
      b('Align with suppliers on sustainable materials and packaging', 'Négocier matériaux recyclés et traçabilité avec des fournisseurs'),
    ],
    13,
    [
      card(
        b('Designing out waste across suppliers', 'Sortir du modèle linéaire'),
        b(
          'The **économie circulaire** replaces *extract–make–discard* with **l’écoconception** (designing for durability from day one), **allonger la durée de vie** (repairability), **le réemploi** (reuse in closed loops), and **les achats responsables** backed by strict **traçabilité**.',
          'L’**économie circulaire** remplace le modèle linéaire par **l’écoconception** (penser la durabilité dès la création), **l’allongement de la durée de vie**, **le réemploi** et **les achats responsables** garantis par une vraie **traçabilité**.',
        ),
        {
          ex: [
            ['Grâce à l’écoconception, nos appareils sont démontables et réparables en dix minutes.', 'Thanks to eco-design, our devices can be disassembled and repaired in ten minutes.'],
            ['Nous privilégions des fournisseurs locaux capables de garantir la traçabilité des matières.', 'We favour local suppliers able to guarantee material traceability.'],
          ],
        },
      ),
      culture(
        b('France’s anti-waste framework (loi AGEC)', 'L’indice de réparabilité et la loi AGEC'),
        b(
          'France’s **loi AGEC** (anti-waste law for a circular economy) forbids destroying unsold non-food products and requires **un indice de réparabilité** on many electronics—driving businesses to treat **le réemploi** and spare-parts availability as core procurement goals.',
          'En France, la **loi AGEC** interdit de détruire les invendus non alimentaires et impose **un indice de réparabilité** sur de nombreux appareils. Les directions achats intègrent donc **le réemploi** et la disponibilité des pièces dès les appels d’offres.',
        ),
      ),
      flash(
        b('Circular economy terms', 'Économie circulaire'),
        [
          ['l’économie circulaire', b('circular economy', 'boucle de réutilisation et recyclage')],
          ['l’écoconception', b('eco-design', 'conception limitant l’impact dès l’origine')],
          ['le réemploi', b('reuse', 'nouvelle utilisation sans destruction')],
          ['la traçabilité', b('traceability', 'suivi clair de l’origine des matières')],
          ['les achats responsables', b('sustainable procurement', 'achats intégrant critères RSE')],
        ],
      ),
      mc(
        P.best,
        [
          'En privilégiant l’écoconception et des matériaux recyclés traçables, nous réduisons nos déchets tout en sécurisant nos coûts à moyen terme.',
          'Nous jetons les invendus pour protéger notre image de marque.',
          'Personne ne sait d’où viennent nos emballages et cela n’a aucune importance.',
          'Il vaut mieux fabriquer des objets impossibles à réparer.',
        ],
        {
          fr: 'Vous présentez votre politique d’achats responsables à un fournisseur :',
          explain: b('Eco-design + traceable recycled materials connect sustainability with long-term resilience.', 'Écoconception et matériaux traçables lient transition écologique et solidité économique.'),
        },
      ),
      gap(
        P.complete,
        'Grâce à l’___, l’emballage devient réutilisable, ce qui facilite le ___ en circuit court.',
        [['écoconception'], ['réemploi']],
        {
          choices: [
            ['écoconception', 'inflation', 'évasion'],
            ['réemploi', 'gaspillage', 'retard'],
          ],
          explain: b('écoconception enables reusable packaging and réemploi (reuse) locally.', 'L’écoconception rend l’emballage réutilisable pour favoriser le réemploi.'),
        },
      ),
      ord(
        P.order,
        'Nous exigeons désormais une traçabilité complète auprès de nos fournisseurs.',
        {
          tr: 'We now require full traceability from our suppliers.',
          extra: ['depuis', 'jamais'],
          explain: b('exiger quelque chose auprès de + partner expresses firm procurement standards.', 'Exiger une traçabilité auprès de ses fournisseurs exprime une norme claire.'),
        },
      ),
      conj(
        'réduire',
        b('present tense', 'présent'),
        [
          ['je', 'réduis'],
          ['tu', 'réduis'],
          ['il / elle', 'réduit'],
          ['nous', 'réduisons'],
          ['vous', 'réduisez'],
          ['ils / elles', 'réduisent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the -s- inserted before plural endings: nous réduisons, ils réduisent.', 'Attention au -s- devant les terminaisons plurielles : nous réduisons, ils réduisent.'),
        },
      ),
      dlg(
        b('Supplier packaging review', 'Point avec un fournisseur d’emballages'),
        b('Procurement Lead Claire negotiates circular packaging goals with supplier Marc.', 'Claire, responsable des achats, négocie des emballages circulaires avec le fournisseur Marc.'),
        [['Claire', 'f'], ['Marc', 'm']],
        [
          [0, 'Marc, pour renouveler notre contrat annuel, nous devons réduire le plastique vierge et documenter l’origine du carton.', 'Marc, to renew our annual contract, we need to cut virgin plastic and document cardboard origin.'],
          [1, 'Je comprends. Nous pouvons passer à 100 % de fibres recyclées dès septembre, avec certificats à l’appui.', 'I understand. We can switch to 100% recycled fibres starting in September, with certificates attached.'],
          [0, {
            options: [
              'Parfait ! Pouvez-vous également étudier une caisse réemployable en boucle fermée pour nos livraisons régionales ?',
              'Non, gardez le plastique jetable finalement, c’est plus simple.',
              'Très bien, oublions les certificats de traçabilité.',
            ],
            explain: b('Push circularity further with reusable closed-loop crates for regional routes.', 'Proposez le réemploi en boucle fermée sur les flux régionaux.'),
          }],
        ],
      ),
    ],
    [
      b('Distinguish « réemploi » (reusing as-is) from « recyclage » (reprocessing waste).', 'Distinguez « réemploi » (réutilisation directe) et « recyclage » (transformation).'),
      b('Link « écoconception » directly to durability, repairability, and spare-part access.', 'Reliez « écoconception » à la durabilité et à la réparabilité.'),
      b('Demand documented « traçabilité » across your supplier contracts.', 'Exigez une « traçabilité » documentée dans vos achats responsables.'),
    ],
    [
      ['l’écoconception', b('eco-design', 'conception durable')],
      ['le réemploi', b('reuse', 'réutilisation en l’état')],
      ['la traçabilité', b('traceability', 'suivi d’origine')],
      ['la réparabilité', b('repairability', 'facilité de réparation')],
      ['en boucle fermée', b('closed-loop', 'circuit de retour interne')],
    ],
  ),

  lesson(
    C,
    3,
    ['esg-greenwashing-reporting', 'eviter-ecoblanchiment-et-objectifs-rse'],
    b('Avoiding greenwashing & ESG reporting', 'Éviter l’écoblanchiment et fiabiliser la RSE'),
    b('Challenge vague green marketing claims and replace them with auditable, credible ESG targets.', 'Repérer les allégations trompeuses et formuler des indicateurs RSE vérifiables.'),
    [
      b('Identify greenwashing traps (« écoblanchiment ») in corporate claims', 'Détecter les risques d’écoblanchiment dans les messages externes'),
      b('Back environmental assertions with specific baselines and audits', 'Appuyer chaque promesse sur une base chiffrée et un audit indépendant'),
      b('Write clear, measured ESG executive updates without exaggeration', 'Rédiger des bilans RSE précis et transparents sans exagération'),
    ],
    13,
    [
      card(
        b('From slogans to auditable ESG proof', 'De la promesse floue à la preuve chiffrée'),
        b(
          'Calling a product *« 100 % écologique »* or *« neutre pour la planète »* is **de l’écoblanchiment** (greenwashing) unless backed by **des allégations vérifiables**, **un périmètre clair**, and **un audit indépendant**. Transparency builds far deeper credibility: report limits honestly alongside progress.',
          'Afficher *« 100 % écologique »* ou *« neutre pour la planète »* relève de **l’écoblanchiment** sans **allégations vérifiables**, **périmètre précisé** ni **audit indépendant**. La **transparence** sur vos avancées comme sur vos marges de progrès inspire bien plus confiance.',
        ),
        {
          ex: [
            ['Nous avons réduit de 22 % notre consommation d’eau par unité produite par rapport à 2022.', 'We reduced our water consumption per unit produced by 22% compared to 2022.'],
            ['L’ensemble des données RSE a été vérifié par un organisme tiers indépendant.', 'All ESG data was audited by an independent third-party body.'],
          ],
        },
      ),
      trap(
        b('Vague green labels carry legal risk', 'Les slogans verts vagues exposent à des sanctions'),
        b(
          'Both French law and European directives strictly prohibit unverified claims like *« vert »*, *« écoresponsable »*, or *« zéro impact »*. Always anchor every statement to **a scope, a baseline year, and a percentage**—and admit openly where work remains.',
          'Le droit français et les directives européennes encadrent strictement les mots *« vert »*, *« écoresponsable »* ou *« zéro impact »*. Précisez toujours **périmètre, année de référence et pourcentage** — et mentionnez sans détour les axes restant à améliorer.',
        ),
      ),
      flash(
        b('Reporting & integrity', 'Fiabilité et reporting'),
        [
          ['l’écoblanchiment', b('greenwashing', 'communication écologique trompeuse')],
          ['une allégation vérifiable', b('a verifiable claim', 'affirmation prouvée par des faits')],
          ['un audit indépendant', b('an independent audit', 'contrôle par un tiers externe')],
          ['à périmètre constant', b('on a like-for-like basis', 'base de comparaison identique')],
          ['rendre des comptes', b('to be accountable / report transparently', 'présenter des preuves publiques')],
        ],
      ),
      doc(
        {
          look: 'notice',
          title: b('Charte de communication RSE — Validation juridique', 'Charte de communication RSE — Validation juridique'),
          text: 'INTERDIT : « Gamme 100 % verte », « Emballage zéro impact », « Entreprise neutre en carbone » sans preuve complète du cycle de vie.\nAUTORISÉ : « Flacon composé à 85 % de plastique recyclé (hors bouchon), vérifié en 2026 », « Baisse de 18 % des émissions directes entre 2022 et 2025 ».',
        },
        b('Which marketing statement would pass legal compliance?', 'Quelle formule respecte la charte de conformité ?'),
        [
          b('« Bottle made of 85% recycled plastic (excluding cap), verified in 2026 »', '« Flacon composé à 85 % de plastique recyclé (hors bouchon), vérifié en 2026 »'),
          b('« Our 100% green product saves the planet »', '« Notre gamme 100 % verte sauve la planète »'),
          b('« Zero-impact shipping forever »', '« Livraison zéro impact garantie sans limite »'),
          b('« Carbon-neutral company since last week »', '« Entreprise neutre en carbone depuis la semaine dernière »'),
        ],
        {
          explain: b('Giving an exact percentage, exclusion scope (hors bouchon), and verification year avoids greenwashing.', 'Préciser pourcentage, exclusion et année de vérification garantit la conformité.'),
        },
      ),
      mc(
        P.best,
        [
          'Attention : affirmer « 100 % écologique » sans preuve chiffrée ni périmètre précis expose l’entreprise à un risque d’écoblanchiment.',
          'Plus le slogan est flou, plus les clients ont confiance.',
          'Écrivons « zéro pollution » en gros même si nos camions roulent au diesel.',
          'Un audit externe ralentit inutilement nos ventes.',
        ],
        {
          fr: 'Vous relisez une campagne publicitaire avant publication :',
          explain: b('Flagging legal and reputational greenwashing risks protects the brand.', 'Signaler les risques d’écoblanchiment protège la crédibilité et évite les sanctions.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’écoblanchiment', b('greenwashing', 'image verte sans preuve')],
          ['une preuve chiffrée', b('quantified evidence', 'donnée mesurée vérifiable')],
          ['un audit externe', b('an external audit', 'vérification indépendante')],
          ['à périmètre constant', b('like-for-like / constant scope', 'comparaison sur base égale')],
          ['rendre des comptes', b('to report accountably', 'assumer ses résultats')],
        ],
      ),
      gap(
        P.complete,
        'Pour éviter tout risque d’___, chaque promesse environnementale doit s’appuyer sur un ___ vérifiable.',
        [['écoblanchiment'], ['indicateur']],
        {
          choices: [
            ['écoblanchiment', 'abonnement', 'hébergement'],
            ['indicateur', 'slogan', 'hasard'],
          ],
          explain: b('Avoid écoblanchiment (greenwashing) by anchoring claims in a verifiable indicateur.', 'Pour éviter l’écoblanchiment, chaque promesse repose sur un indicateur vérifiable.'),
        },
      ),
      dlg(
        b('Revising an overblown ESG claim', 'Corriger une formule à risque d’écoblanchiment'),
        b('ESG Director Nadia and Marketing Lead Lucas review a draft launch banner.', 'La directrice RSE Nadia et le responsable marketing Lucas relisent une affiche avant impression.'),
        [['Nadia', 'f2'], ['Lucas', 'm2']],
        [
          [0, 'Lucas, votre slogan « Livraison 100 % écologique » pose problème : nos camionnettes consomment encore du carburant sur les longues distances.', 'Lucas, your slogan “100% eco-friendly delivery” is risky: our vans still use fuel on long routes.'],
          [1, {
            options: [
              'Tu as raison, cela pourrait passer pour de l’écoblanchiment. Remplaçons par : « 70 % de nos livraisons urbaines assurées à vélo-cargo d’ici fin 2026 ».',
              'Personne ne vérifie jamais les affiches publicitaires.',
              'Écrivons plutôt « Livraison magique pour la Terre ».',
            ],
            explain: b('Replace broad absolutes with an exact percentage, scope (urbaines), and target date.', 'Remplacez l’absolu flou par un pourcentage précis, un périmètre exact et une échéance.'),
          }],
          [0, 'Parfait : c’est précis, honnête, et nous pourrons l’appuyer sur le suivi logistique mensuel.', 'Perfect: it is exact, honest, and we can back it up with monthly logistics tracking.'],
        ],
      ),
      write(
        b('Draft a credible ESG executive paragraph', 'Rédigez une note RSE rigoureuse'),
        b('Write a B2 executive memo paragraph (60–100 words) presenting one measurable carbon or circular-supply target for 2027, stating how it will be tracked or audited, and warning against vague greenwashing claims in marketing.', 'Rédigez un paragraphe de note de direction B2 (60–100 mots) présentant un objectif carbone ou d’économie circulaire chiffré pour 2027, précisant le mode de suivi ou d’audit et mettant en garde contre l’écoblanchiment.'),
        60,
        100,
        [
          b('State a measurable carbon or circular-economy target with baseline or scope', 'Formuler un objectif chiffré avec périmètre ou année de référence'),
          b('Explain how progress will be audited or tracked transparently', 'Préciser les modalités de suivi ou d’audit indépendant'),
          b('Warn explicitly against vague greenwashing slogans', 'Mettre en garde contre l’écoblanchiment sans preuve'),
        ],
        'Dans le cadre de notre feuille de route RSE, nous visons d’ici 2027 une baisse de 30 % des émissions indirectes liées au transport par rapport à 2023, en basculant la majorité du fret régional vers le rail. Afin de garantir une transparence totale, ces indicateurs seront vérifiés chaque année à périmètre constant par un audit indépendant. Enfin, toute communication externe devra s’en tenir à ces données vérifiables pour écarter tout risque d’écoblanchiment.',
        { phrases: ['feuille de route RSE', 'baisse de… %', 'à périmètre constant', 'audit indépendant', 'risque d’écoblanchiment'] },
      ),
    ],
    [
      b('Eliminate absolutes like « 100 % vert » or « zéro impact »—state scope, baseline year, and data.', 'Bannissez « 100 % vert » ou « zéro impact » : précisez périmètre, année de base et chiffre.'),
      b('Back ESG progress with « un audit indépendant » and « à périmètre constant ».', 'Fiabilisez vos données grâce à un audit indépendant et à périmètre constant.'),
      b('Honesty about remaining work makes sustainability reporting far more credible.', 'Reconnaître les marges de progrès restantes renforce la confiance.'),
    ],
    [
      ['l’écoblanchiment', b('greenwashing', 'discours vert trompeur')],
      ['une allégation', b('a claim / assertion', 'affirmation publique')],
      ['un audit indépendant', b('an independent audit', 'contrôle externe')],
      ['à périmètre constant', b('on a constant scope', 'comparaison homogène')],
      ['la transparence', b('transparency', 'clarté complète')],
    ],
  ),
];

export default lessons;

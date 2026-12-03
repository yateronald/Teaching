import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master B2 TEF Expression Écrite Section B on healthcare access, population aging, and food ethics. You will learn to turn broad public-health prompts into three distinct policy arguments supported by concrete examples, balance fiscal taxes or home-care choices with fair concessions, and craft authentic 220-248 word reader letters.',
    'Maîtrisez la section B de l’expression écrite du TEF au niveau B2 sur l’accès aux soins, le vieillissement et l’éthique alimentaire. Vous apprendrez à transformer des sujets de santé publique en trois arguments distincts appuyés d’exemples concrets, à nuancer taxes nutritionnelles ou soutien aux aînés par des concessions justes, et à rédiger des lettres de 220 à 248 mots.',
  ),
  outcomes: [
    b('Frame balanced B2 positions on preventative healthcare, rural medical access, and elder support', 'Cadrer des prises de position B2 nuancées sur prévention, déserts médicaux et soutien aux aînés'),
    b('Distinguish fiscal incentives, nutrition education, and household equity with concrete examples', 'Distinguer mesures fiscales, éducation nutritionnelle et équité sociale avec des exemples précis'),
    b('Avoid moralizing clichés and invented statistics that cap TEF Writing below NCLC 7', 'Éviter les clichés moralisateurs et faux chiffres qui freinent la note sous le NCLC 7'),
    b('Deliver complete 205-260 word reader letters with formal framing and zero repetition', 'Produire des lettres complètes de 205 à 260 mots au registre formel sans redondance'),
  ],
};

const DOC_TRIBUNE_DESERTS: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs : Déserts médicaux', 'Courrier des lecteurs : Déserts médicaux'),
  text: '« Pour lutter contre les déserts médicaux, les jeunes médecins devraient être obligés d’exercer cinq ans en zone rurale après leur diplôme. »\n- Débat hebdomadaire sur l’accès aux soins',
};

const DOC_TAXE_SUCRE: Doc = {
  look: 'article',
  title: b('Forum santé : Fiscalité alimentaire', 'Forum santé : Fiscalité alimentaire'),
  text: '« Taxer fortement les boissons sucrées et les plats industriels suffit à améliorer la santé publique. »\n- Tribune citoyenne, rubrique alimentation',
};

const DOC_LET_AIDANTS: Doc = {
  look: 'letter',
  title: b('Extrait de lettre : Soutien aux aînés', 'Extrait de lettre : Soutien aux aînés'),
  text: 'Tout d’abord, financer l’adaptation du logement permet à de nombreux seniors de rester autonomes dans leur quartier. Ensuite, la création de maisons de santé pluridisciplinaires facilite le suivi médical près de chez eux. Enfin, accorder un congé indemnisé aux proches aidants évite l’épuisement familial sans alourdir immédiatement les hôpitaux.',
};

const DOC_SUJET_SUCRE: Doc = {
  look: 'article',
  title: b('Sujet d’atelier : Produits ultra-transformés', 'Sujet d’atelier : Produits ultra-transformés'),
  text: '« Pour réduire les maladies chroniques, l’État devrait doubler les taxes sur tous les produits sucrés et ultra-transformés. »\nRédigez une lettre au journal (205 à 260 mots) en présentant au moins trois arguments et une nuance.',
};

const DOC_EXAM_VIEILLISSEMENT: Doc = {
  look: 'article',
  title: b('Sujet type TEF : Vieillissement et logement', 'Sujet type TEF : Vieillissement et logement'),
  text: '« Pour répondre au vieillissement de la population, les pouvoirs publics devraient financer uniquement le maintien à domicile plutôt que de construire de nouvelles résidences pour aînés. »\nRédigez une lettre argumentée au journal (205 à 260 mots).',
};

const C = 'tef26-eeb-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-06-l1-healthcare-ethics-framing', 'tef26-eeb-06-l1-sante-publique-et-cadrage'],
    b('Framing public health & care access debates', 'Cadrer les débats sur les soins et la prévention'),
    b('Turn broad healthcare claims into three non-overlapping policy angles with balanced B2 nuance.', 'Transformer une affirmation générale sur la santé en trois axes politiques distincts et nuancés au niveau B2.'),
    [
      b('Apply the TEF Section B 200+ word rubric to healthcare and aging prompts', 'Appliquer la grille TEF Section B (200+ mots) aux thèmes de santé et vieillissement'),
      b('Separate three complementary policy lenses: prevention, access, and fairness', 'Distinguer trois angles complémentaires : prévention, accès et équité'),
      b('Open a formal reader letter without rigid or aggressive B1 slogans', 'Ouvrir une lettre au journal sans slogans rigides de niveau B1'),
    ],
    12,
    [
      exam(
        b('TEF Section B on Health & Aging Topics', 'Section B du TEF : santé publique et vieillissement'),
        b(
          'In TEF Writing Section B (**200+ words**, roughly **35 minutes** out of 60), healthcare and elder-care prompts invite absolute claims (« obliger les médecins », « tout financer à domicile »). Evaluators reward candidates who **avoid all-or-nothing answers**, present **three distinct policy arguments**, illustrate each with a **credible civic scene**, and include **one fair concession**.',
          'En section B du TEF (**200 mots minimum**, environ **35 minutes** sur 60), les sujets de santé et de vieillissement reposent souvent sur des propositions tranchées (« obliger », « interdire », « financer uniquement »). Le jury valorise les réponses qui **évitent le tout-ou-rien**, exposent **trois arguments distincts**, illustrent par un **exemple réaliste** et intègrent **une concession loyale**.',
        ),
      ),
      card(
        b('Three policy lenses for public-health prompts', 'Trois angles pour analyser un sujet de santé'),
        b(
          'When facing any healthcare or aging prompt, divide your plan across three separate dimensions so arguments never repeat:',
          'Face à un sujet de santé ou d’autonomie des aînés, répartissez vos trois arguments sur des axes distincts pour éviter toute redite :',
        ),
        {
          ex: [
            ['1. Prévention et coût à long terme', b('Investing early in screening or housing adaptation avoids costly emergencies.', 'Investir tôt dans le dépistage ou l’adaptation du logement évite des urgences coûteuses.')],
            ['2. Équité territoriale et sociale', b('Rural residents and modest households must not face hidden barriers.', 'Habitants ruraux et ménages modestes ne doivent pas subir d’inégalités d’accès.')],
            ['3. Incitation vs contrainte', b('Shared clinics, scholarships, or support often work better than rigid mandates.', 'Maisons de santé, bourses ou aides ciblées fonctionnent mieux qu’une contrainte rigide.')],
          ],
        },
      ),
      flash(
        b('Core B2 public-health collocations', 'Collocations B2 essentielles en santé publique'),
        [
          ['la médecine préventive', b('preventative medicine / healthcare', 'soins visant à éviter l’apparition des maladies')],
          ['un désert médical', b('a medical desert / doctor shortage area', 'zone manquant durablement de médecins')],
          ['le maintien à domicile', b('aging in place / home-based care', 'fait de rester vivre chez soi avec des aides')],
          ['une mesure incitative', b('an incentive measure', 'dispositif qui encourage sans contraindre')],
          ['les dépenses de santé', b('healthcare expenditure', 'coût collectif des soins médicaux')],
          ['à long terme', b('in the long run', 'sur une longue durée')],
        ],
      ),
      doc(
        DOC_TRIBUNE_DESERTS,
        b('Which opening position sets up the strongest balanced B2 reader letter?', 'Quelle prise de position ouvre la lettre B2 la plus solide et nuancée ?'),
        [
          b('While rural access is urgent, forcing young doctors there risks backfiring unless paired with shared clinics and local incentives.', 'Si l’accès aux soins en région rurale est urgent, contraindre les jeunes médecins risque de décourager les vocations ; mieux vaut combiner incitations et maisons de santé.'),
          b('I completely agree: young doctors owe society five years wherever the government sends them without discussion.', 'Je suis totalement d’accord : les jeunes médecins doivent cinq ans à l’État sans discussion possible.'),
          b('Doctors earn a lot of money, so they should never complain about living in small villages.', 'Les médecins gagnent beaucoup d’argent, ils ne devraient donc jamais se plaindre des petits villages.'),
          b('Rural healthcare is a big problem everywhere in the world and everyone wants to stay healthy.', 'La santé rurale est un grand problème partout dans le monde et tout le monde veut rester en bonne santé.'),
        ],
        {
          timer: 40,
          explain: b('Option 1 concedes the genuine urgency ("Si l’accès… est urgent") before rejecting rigid compulsion in favor of practical solutions.', 'La première réponse reconnaît l’urgence du problème puis privilégie des mesures incitatives concrètes plutôt qu’une contrainte contre-productive.'),
        },
      ),
      sort(
        b('Classify each preventative-health argument by its policy dimension.', 'Classez chaque argument de santé préventive selon son axe politique.'),
        [b('Prevention & savings', 'Prévention et économies'), b('Social & regional equity', 'Équité sociale et territoriale'), b('Incentive over coercion', 'Incitation plutôt que contrainte')],
        [
          ['Dépister tôt limite des hospitalisations lourdes et coûteuses.', 0],
          ['Les personnes sans voiture peinent à rejoindre un cabinet éloigné.', 1],
          ['Financer des maisons de santé pluridisciplinaires attire de jeunes praticiens.', 2],
          ['Une consultation de suivi annuelle évite bien des complications chroniques.', 0],
          ['Subventionner le stage en région rurale donne envie de s’y installer durablement.', 2],
          ['Rembourser les soins dentaires protège d’abord les ménages à faibles revenus.', 1],
        ],
      ),
      mc(
        P.best,
        [
          b('Madame, Monsieur, votre récent dossier sur les déserts médicaux soulève une inquiétude légitime, mais l’obligation envisagée appelle plusieurs réserves.', 'Madame, Monsieur, votre récent dossier sur les déserts médicaux soulève une inquiétude légitime, mais l’obligation envisagée appelle plusieurs réserves.'),
          b('Salut le journal, j’ai lu votre texte sur les docteurs à la campagne et je trouve cela nul.', 'Salut le journal, j’ai lu votre texte sur les docteurs à la campagne et je trouve cela nul.'),
          b('Aujourd’hui, nous allons parler d’un sujet très important dans la société actuelle : la santé.', 'Aujourd’hui, nous allons parler d’un sujet très important dans la société actuelle : la santé.'),
          b('Je suis médecin et je pense que les patients de la ville ont aussi beaucoup de problèmes.', 'Je suis médecin et je pense que les patients de la ville ont aussi beaucoup de problèmes.'),
        ],
        {
          fr: 'Quelle phrase d’introduction respecte le mieux les codes de la lettre au lecteur TEF ?',
          explain: b('Formal salutation + direct reference to the paper’s article + clear, measured disagreement ("appelle plusieurs réserves").', 'Appel formel, référence directe au dossier du journal et annonce nuancée du désaccord.'),
        },
      ),
      pairs(
        P.match,
        [
          ['obliger les docteurs à aller au village', 'imposer une installation en zone sous-dotée'],
          ['ça coûte très cher à l’hôpital', 'cela alourdit les dépenses hospitalières'],
          ['les vieux ont besoin d’aide chez eux', 'les personnes âgées nécessitent un maintien à domicile'],
          ['donner de l’argent pour aider', 'accorder des bourses d’installation ciblées'],
          ['beaucoup de gens n’ont pas de médecin', 'de nombreux habitants peinent à consulter un généraliste'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Madame, Monsieur, j’ai été vivement ___ par votre débat sur les déserts médicaux. S’il est urgent d’agir, une contrainte rigide risque ___ de décourager les vocations et ___ des solutions plus durables.',
        [['interpellé'], ['toutefois'], ['mérite']],
        {
          choices: [
            ['interpellé', 'écouté', 'guéri'],
            ['toutefois', 'car', 'auparavant'],
            ['mérite', 'interdit', 'ignore'],
          ],
          explain: b('« Interpellé par » (engaged by), « toutefois » (however, contrasting urgency with risk), and « mérite » (deserves). Note: « mérite des solutions » fits neatly.', '« Vivement interpellé par », « toutefois » pour marquer la réserve et « mérite » pour ouvrir la proposition.'),
        },
      ),
      ord(
        P.order,
        'La prévention demeure plus efficace que les soins d’urgence coûteux .',
        {
          tr: b('Prevention remains more effective than costly emergency care.', 'La prévention demeure plus efficace que les soins d’urgence coûteux.'),
          extra: ['jamais'],
          explain: b('Subject (La prévention) + verb (demeure) + comparative adjective (plus efficace que).', 'Ordre comparatif clair : sujet + demeure + plus efficace que + complément.'),
        },
      ),
      conj(
        'prévenir',
        b('Present tense (conjugated like venir: prevents / warns)', 'Présent (comme venir : éviter un risque)'),
        [
          ['je', 'préviens'],
          ['tu', 'préviens'],
          ['il / elle', 'prévient'],
          ['nous', 'prévenons'],
          ['vous', 'prévenez'],
          ['ils / elles', 'préviennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like venir: stem changes to prévien- in singular and prénn-/préviennent in 3rd plural.', 'Sur le modèle de venir : je préviens, il prévient, nous prévenons, ils préviennent.'),
        },
      ),
      say(
        'Investir dans la médecine préventive permet d’alléger durablement la pression sur les hôpitaux.',
        b('Investing in preventative medicine helps relieve pressure on hospitals over the long term.', 'Investir dans la médecine préventive permet d’alléger durablement la pression sur les hôpitaux.'),
        { tip: b('Link "dans la" smoothly and stress "durablement".', 'Articulez nettement « durablement » pour appuyer l’argument temporel.') },
      ),
    ],
    [
      b('Split health and aging essays into distinct policy axes: prevention, access/equity, and incentive vs mandate.', 'Répartissez vos idées sur des axes distincts : prévention, équité d’accès, incitation plutôt que contrainte.'),
      b('Open reader letters by citing the debate calmly and announcing a nuanced stance.', 'Ouvrez la lettre au journal en citant le débat et en posant une position claire mais nuancée.'),
      b('Avoid empty B1 fillers like « C’est un grand problème dans notre société actuelle ».', 'Supprimez les formules vides de type « C’est un grand problème dans notre société ».'),
    ],
    [
      ['un désert médical', b('an area short of doctors', 'territoire manquant de médecins généralistes ou spécialistes')],
      ['une mesure incitative', b('an incentive policy', 'mesure qui encourage sans punir')],
      ['le maintien à domicile', b('aging in place / home care', 'accompagnement permettant de vivre chez soi')],
      ['la médecine préventive', b('preventative healthcare', 'suivi et dépistage avant l’apparition des troubles')],
      ['alourdir les dépenses', b('to increase public costs', 'faire monter fortement les coûts')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-06-l2-food-ethics-aging-traps', 'tef26-eeb-06-l2-alimentation-seniors-et-pieges'],
    b('Food ethics, elder support & exam traps', 'Taxes alimentaires, aînés et pièges du niveau B2'),
    b('Spot moralizing clichés and fake stats while arguing cleanly on sugar taxes, ultra-processed food, and elder care.', 'Éviter les clichés moralisateurs et faux chiffres pour argumenter avec justesse sur taxes sucrées, alimentation et aînés.'),
    [
      b('Eliminate moralizing judgments and fabricated statistics from TEF B2 essays', 'Bannir jugements moralisateurs et statistiques inventées de vos lettres B2'),
      b('Balance food taxes against affordability and nutrition education', 'Peser taxes nutritionnelles, pouvoir d’achat et éducation alimentaire'),
      b('Compare home care, family caregivers, and adapted senior residences realistically', 'Comparer maintien à domicile, proches aidants et résidences adaptées'),
    ],
    12,
    [
      trap(
        b('Moralizing clichés and fabricated statistics', 'Le piège moralisateur et les faux pourcentages'),
        b(
          'Examiners immediately flag sentences like « 85 % des gens achètent du sucre par paresse » or « Les familles abandonnent leurs parents ». **Never invent numbers** and **never blame citizens morally**. Ground your argument in **structural factors**: shelf pricing, clear labelling, commute times, or caregiver exhaustion.',
          'Les correcteurs sanctionnent vite les phrases comme « 85 % des gens mangent mal par paresse » ou « Les familles abandonnent leurs parents ». **N’inventez jamais de pourcentages** et **évitez tout jugement moral**. Appuyez-vous sur des **facteurs concrets** : prix en rayon, étiquetage, manque de temps ou épuisement des aidants.',
        ),
      ),
      tip(
        b('Paired policies show B2 maturity', 'Combiner deux leviers montre la maîtrise B2'),
        b(
          'On food ethics and elder care, pairing a **regulatory tool** with a **supportive measure** beats blunt bans: e.g., **taxing ultra-processed snacks AND subsidizing fresh canteen meals**, or **funding home adaptations AND building smaller community residences**.',
          'En éthique alimentaire comme pour les aînés, associer un **levier encadré** et un **soutien concret** dépasse les interdits secs : taxer les sodas **tout en subventionnant** les produits frais, ou financer le domicile **tout en créant** des résidences à taille humaine.',
        ),
      ),
      flash(
        b('Food ethics & elder-support vocabulary', 'Lexique B2 : alimentation et accompagnement des aînés'),
        [
          ['ultra-transformé', b('ultra-processed (food)', 'aliment industriel riche en additifs, sucre ou sel')],
          ['l’étiquetage nutritionnel', b('nutritional labelling', 'information claire sur la composition des aliments')],
          ['un proche aidant', b('a family caregiver', 'membre de la famille qui accompagne un proche dépendant')],
          ['la perte d’autonomie', b('loss of independence', 'difficulté croissante à accomplir les gestes quotidiens')],
          ['l’isolement des aînés', b('social isolation of seniors', 'solitude prolongée des personnes âgées')],
          ['peser sur le budget', b('to strain household budgets', 'réduire fortement les ressources financières d’un foyer')],
        ],
      ),
      doc(
        DOC_TAXE_SUCRE,
        b('Which concrete example best shows why a flat food tax alone is insufficient?', 'Quel exemple concret montre le mieux pourquoi une taxe alimentaire isolée ne suffit pas ?'),
        [
          b('If healthy fruit and school lunches remain unaffordable, raising soda prices merely strains modest families without changing habits.', 'Si les fruits frais et les repas sains restent chers, augmenter le prix des boissons sucrées pèse surtout sur les ménages modestes sans changer les habitudes.'),
          b('According to an international survey, 94% of teenagers drink three liters of soda every single morning.', 'Selon une étude mondiale, 94 % des adolescents boivent trois litres de soda chaque matin.'),
          b('People who buy sweet snacks do not care about their children or their own future.', 'Les personnes qui achètent des biscuits sucrés ne se soucient ni de leurs enfants ni de leur avenir.'),
          b('Supermarkets only sell sugary drinks because store managers dislike fresh vegetables.', 'Les supermarchés vendent des sodas uniquement parce que leurs gérants détestent les légumes.'),
        ],
        {
          timer: 45,
          explain: b('Option 1 gives a realistic economic mechanism (relative prices for low-income households) without fake percentages or moral insults.', 'La bonne option expose un mécanisme concret (écart de prix pour les foyers modestes) sans chiffre inventé ni mépris.'),
        },
      ),
      mc(
        P.best,
        [
          b('De nombreux parents actifs manquent de temps pour cuisiner le soir, ce qui rend les plats préparés difficiles à éviter sans offre saine abordable.', 'De nombreux parents actifs manquent de temps pour cuisiner le soir, ce qui rend les plats préparés difficiles à éviter sans offre saine abordable.'),
          b('De nos jours, tout le monde est devenu paresseux et préfère manger n’importe quoi devant la télévision.', 'De nos jours, tout le monde est devenu paresseux et préfère manger n’importe quoi devant la télévision.'),
          b('78,4 % des médecins confirment que les biscuits industriels causent immédiatement toutes les maladies.', '78,4 % des médecins confirment que les biscuits industriels causent immédiatement toutes les maladies.'),
          b('Il faut interdire aux supermarchés de vendre du sucre dès lundi prochain sans exception.', 'Il faut interdire aux supermarchés de vendre du sucre dès lundi prochain sans exception.'),
        ],
        {
          fr: 'Quelle phrase adopte le ton analytique et réaliste attendu au niveau B2 ?',
          explain: b('It explains a genuine time-and-access constraint objectively, rather than blaming laziness, inventing a decimal statistic, or demanding an unrealistic ban.', 'Elle analyse une contrainte réelle de temps et de coût sans cliché, sans faux chiffre ni interdiction irréaliste.'),
        },
      ),
      sort(
        b('Sort these points on aging policy: Home Care, Adapted Residences, or Off-Topic Cliché.', 'Classez ces points sur le vieillissement : Maintien à domicile, Résidences adaptées ou Cliché hors sujet.'),
        [b('Home-care benefit', 'Atout du domicile'), b('Adapted residence need', 'Besoin de résidences'), b('Moralizing cliché to avoid', 'Cliché à éviter')],
        [
          ['Préserver les repères du quartier rassure les personnes âgées.', 0],
          ['Une dépendance sévère exige parfois des soins médicaux continus jour et nuit.', 1],
          ['Aujourd’hui les jeunes n’aiment plus du tout leurs grands-parents.', 2],
          ['Installer une douche de plain-pied retarde l’entrée en établissement.', 0],
          ['Les résidences à taille humaine rompent l’isolement grâce aux repas communs.', 1],
          ['Il suffit d’être positif pour ne jamais vieillir ni tomber malade.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Une surtaxe isolée ___ d’abord les foyers modestes. Il serait ___ plus cohérent d’affecter ces recettes fiscales à ___ les fruits locaux dans les cantines scolaires.',
        [['pénalise'], ['en revanche'], ['subventionner']],
        {
          choices: [
            ['pénalise', 'guérit', 'supprime'],
            ['en revanche', 'car', 'malgré'],
            ['subventionner', 'interdire', 'ignorer'],
          ],
          explain: b('« Pénalise » (penalizes), « en revanche » (by contrast / instead), and « à subventionner » (infinitive after à).', '« Pénalise les foyers », « en revanche » pour introduire l’alternative et « subventionner » après la préposition « à ».'),
        },
      ),
      ord(
        P.order,
        'Une taxe isolée ne suffit pas sans éducation nutritionnelle à l’école .',
        {
          tr: b('An isolated tax is not enough without nutrition education at school.', 'Une taxe isolée ne suffit pas sans éducation nutritionnelle à l’école.'),
          extra: ['toujours'],
          explain: b('Subject (Une taxe isolée) + negated verb (ne suffit pas) + prepositional phrase (sans éducation nutritionnelle à l’école).', 'Structure négative simple complétée par le groupe « sans + nom ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une taxe dissuasive', b('a deterrent tax', 'impôt destiné à décourager un achat nocif')],
          ['le pouvoir d’achat', b('purchasing power', 'capacité d’un ménage à payer ses dépenses')],
          ['le vieillissement démographique', b('population aging', 'augmentation de la part des personnes âgées')],
          ['un proche aidant', b('a family caregiver', 'proche accompagnant une personne en perte d’autonomie')],
          ['un établissement spécialisé', b('a specialized care facility', 'résidence médicalisée adaptée aux grands âges')],
        ],
      ),
      conj(
        'soutenir',
        b('Present tense (supporting caregivers and seniors)', 'Présent (sur le modèle de tenir : soutenir les aidants)'),
        [
          ['je', 'soutiens'],
          ['tu', 'soutiens'],
          ['il / elle', 'soutient'],
          ['nous', 'soutenons'],
          ['vous', 'soutenez'],
          ['ils / elles', 'soutiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the double n in ils/elles soutiennent, just like tenir -> ils tiennent.', 'Attention au doublement du n à la 3e personne du pluriel : ils soutiennent.'),
        },
      ),
      mc(
        P.best,
        [
          b('Certes, encadrer le marketing destiné aux enfants est légitime ; toutefois, rendre les aliments frais accessibles reste la condition première d’un changement durable.', 'Certes, encadrer le marketing destiné aux enfants est légitime ; toutefois, rendre les aliments frais accessibles reste la condition première d’un changement durable.'),
          b('Donc la publicité est mauvaise, et en plus les tomates coûtent cher en janvier.', 'Donc la publicité est mauvaise, et en plus les tomates coûtent cher en janvier.'),
          b('Certes les légumes sont chers, donc il vaut mieux supprimer toutes les lois sur l’alimentation.', 'Certes les légumes sont chers, donc il vaut mieux supprimer toutes les lois sur l’alimentation.'),
          b('Pour finir, la publicité alimentaire existe depuis longtemps à la télévision.', 'Pour finir, la publicité alimentaire existe depuis longtemps à la télévision.'),
        ],
        {
          fr: 'Quelle phrase relie le mieux une concession sur la régulation et l’argument prioritaire d’accessibilité ?',
          explain: b('« Certes… ; toutefois,… » grants legitimacy to marketing rules while prioritizing affordable fresh food.', '« Certes… ; toutefois… » accorde un point juste avant de ramener le lecteur vers la priorité concrète.'),
        },
      ),
    ],
    [
      b('Never invent statistics or judge citizens morally; analyze structural causes (price, time, information).', 'N’inventez aucun chiffre et évitez tout jugement moral ; analysez prix, manque de temps et information.'),
      b('Pair regulatory tools (taxes, labels) with positive access measures (subsidies, education).', 'Associez toujours encadrement (taxes, étiquettes) et mesures d’accès (subventions, éducation).'),
      b('Balance elder-care arguments between neighborhood familiarity at home and safety in specialized residences.', 'Équilibrez le débat sur les aînés entre repères du domicile et sécurité des résidences médicalisées.'),
    ],
    [
      ['ultra-transformé', b('ultra-processed', 'très modifié industriellement avec additifs')],
      ['un proche aidant', b('a family caregiver', 'membre de la famille aidant un proche dépendant')],
      ['la perte d’autonomie', b('loss of independence', 'besoin d’aide pour les actes du quotidien')],
      ['dissuasif', b('deterrent / discouraging', 'qui cherche à décourager un comportement')],
      ['le pouvoir d’achat', b('purchasing power', 'marge financière réelle d’un foyer')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-06-l3-editorial-debate-simulation', 'tef26-eeb-06-l3-debat-et-simulation-editoriale'],
    b('Editorial clinic: preventative care & elder support', 'Clinique éditoriale : prévention et soutien aux aînés'),
    b('Eliminate hidden argument overlap and strengthen concessions through an editorial dialogue and timed audits.', 'Supprimer les répétitions cachées entre arguments et affûter les concessions grâce à un échange rédactionnel.'),
    [
      b('Ensure all three body paragraphs advance genuinely distinct ideas', 'Vérifier que les trois paragraphes apportent chacun une idée nouvelle'),
      b('Test nuance and concession reflexes inside a live editorial debate', 'Tester les réflexes de nuance et de concession en dialogue rédactionnel'),
      b('Sharpen syntax on caregiver support and health prevention', 'Affiner la syntaxe sur le soutien aux aidants et la prévention'),
    ],
    13,
    [
      card(
        b('Spotting disguised repetition across 3 arguments', 'Repérer la fausse variété entre trois arguments'),
        b(
          'A frequent B2 flaw is writing **three paragraphs that repeat the same point**: e.g., Arg 1 « Le maintien à domicile est moins cher », Arg 2 « Les résidences coûtent trop cher aux familles », Arg 3 « L’État économiserait de l’argent ». Make each paragraph own **one distinct angle**: **1. Psychological well-being**, **2. Family caregiver relief**, **3. Medical safety limits**.',
          'Erreur fréquente au niveau B2 : écrire **trois paragraphes sur le même argument financier** (moins cher pour l’État, trop cher pour les familles, coûteux pour la commune). Donnez à chaque paragraphe un **axe unique** : **1. Bien-être psychologique**, **2. Soutien aux proches aidants**, **3. Limites médicales et sécurité**.',
        ),
      ),
      doc(
        DOC_LET_AIDANTS,
        b('What proves that the three arguments in this letter excerpt do NOT overlap?', 'Qu’est-ce qui prouve que les trois arguments de cet extrait ne se répètent pas ?'),
        [
          b('Paragraph 1 covers home independence, Paragraph 2 local clinical access, and Paragraph 3 caregiver leave and hospital relief.', 'Le premier porte sur l’autonomie du logement, le deuxième sur la proximité médicale et le troisième sur le répit des aidants.'),
          b('All three paragraphs focus exclusively on how expensive nursing homes are for cities.', 'Les trois paragraphes répètent uniquement le coût élevé des maisons de retraite.'),
          b('The excerpt contains only one argument followed by two personal stories about neighbors.', 'L’extrait ne contient qu’un seul argument suivi de deux anecdotes sur des voisins.'),
          b('Each paragraph argues that seniors should move far away from their neighborhoods.', 'Chaque paragraphe défend le départ des seniors loin de leur quartier habituel.'),
        ],
        {
          timer: 40,
          explain: b('Distinct angles: housing adaptation (autonomy), multidisciplinary clinics (primary care), and paid caregiver leave (family sustainability).', 'Trois leviers bien séparés : adaptation du bâti, maisons de santé locales et congé des proches aidants.'),
        },
      ),
      dlg(
        b('Editorial board debate: preventative clinics vs rural mandates', 'Conférence de rédaction : incitations ou obligation rurale'),
        b('You are reviewing an editorial draft on rural medical deserts with Dr. Laurent.', 'Vous discutez d’un projet de tribune sur les déserts médicaux avec le docteur Laurent.'),
        [['Vous', 'f'], ['Dr Laurent', 'm']],
        [
          [0, 'Docteur Laurent, plusieurs lecteurs réclament cinq ans d’exercice rural obligatoire après les études.', 'Doctor Laurent, several readers demand five mandatory rural years after graduation.'],
          [1, 'Je comprends leur colère, mais une contrainte brutale pousse souvent les jeunes médecins à repartir dès la fin des cinq ans.', 'I understand their anger, yet a blunt mandate often pushes young doctors to leave as soon as the five years end.'],
          [0, { options: ['À cet égard, des maisons de santé partagées offriraient-elles une réponse plus durable ?', 'Donc les médecins ont raison et les patients doivent attendre.', 'Par conséquent, il faut fermer les facultés de médecine en ville.'], explain: b('Pick the nuanced question bridging Dr. Laurent’s critique toward a constructive structural alternative.', 'Relancez vers une solution structurelle durable sans valider le renoncement ni l’extrême.') }],
          [1, 'Exactement : travailler en équipe avec infirmiers et kinésithérapeutes évite l’isolement professionnel en campagne.', 'Exactly: working alongside nurses and physiotherapists prevents professional isolation in rural areas.'],
          [0, { options: ['Toutefois, cet aménagement demande du temps ; des bourses liées à un contrat local combleraient-elles l’urgence ?', 'Bien, alors le débat est terminé pour aujourd’hui.', 'En effet, personne ne veut vivre à la campagne de toute façon.'], explain: b('Acknowledge the time lag ("Toutefois… demande du temps") and pair long-term clinics with an immediate incentive.', 'Nuancez le délai d’application en associant une incitation rapide pour les zones prioritaires.') }],
        ],
        false,
      ),
      dict(
        'La prévention scolaire coûte moins cher à la société que les traitements tardifs.',
        {
          voice: 'f',
          hint: b('Notice « moins cher » (invariable here as adverb) and plural « les traitements tardifs ».', 'Attention à « moins cher » (invariable) et au pluriel « les traitements tardifs ».'),
        },
      ),
      mc(
        P.best,
        [
          b('1. Préserver les repères affectifs du quartier, 2. Financer le répit des aidants familiaux, 3. Maintenir des résidences médicalisées pour les cas lourds.', '1. Préserver les repères affectifs du quartier, 2. Financer le répit des aidants familiaux, 3. Maintenir des résidences médicalisées pour les cas lourds.'),
          b('1. Les résidences coûtent trop cher, 2. Les loyers des maisons de retraite sont élevés, 3. Rester chez soi fait faire des économies.', '1. Les résidences coûtent trop cher, 2. Les loyers des maisons de retraite sont élevés, 3. Rester chez soi fait faire des économies.'),
          b('1. J’aime ma grand-mère, 2. Ma grand-mère cuisine bien, 3. Les hôpitaux sont parfois loin.', '1. J’aime ma grand-mère, 2. Ma grand-mère cuisine bien, 3. Les hôpitaux sont parfois loin.'),
          b('1. Tous les aînés veulent déménager, 2. Personne ne veut rester chez soi, 3. Le climat change chaque année.', '1. Tous les aînés veulent déménager, 2. Personne ne veut rester chez soi, 3. Le climat change chaque année.'),
        ],
        {
          fr: 'Quel plan en trois points évite complètement la répétition d’arguments ?',
          explain: b('Plan 1 assigns each paragraph a distinct lens (emotional continuity, caregiver relief, medical safety threshold), whereas Plan 2 repeats money three times.', 'Le premier plan sépare lien affectif, répit des aidants et seuil médical ; le deuxième répète trois fois l’argument du prix.'),
        },
      ),
      gap(
        P.completeText,
        'Afin d’éviter l’épuisement familial, il convient d’___ le logement dès les premiers signes de fragilité et d’offrir aux proches un véritable droit au ___, sans quoi l’___ s’aggrave.',
        [['aménager'], ['répit'], ['isolement']],
        {
          choices: [
            ['aménager', 'démolir', 'ignorer'],
            ['répit', 'dépit', 'profit'],
            ['isolement', 'enthousiasme', 'équipement'],
          ],
          explain: b('« Aménager le logement » (adapt the home), « droit au répit » (respite care right), and « l’isolement » (isolation).', '« Aménager le logement », « droit au répit » (terme exact pour les aidants) et « isolement ».'),
        },
      ),
      sort(
        b('Evaluate these draft sentences for a TEF Section B healthcare essay.', 'Évaluez ces phrases extraites d’un brouillon pour la section B du TEF.'),
        [b('Distinct, well-developed point', 'Argument distinct et solide'), b('Disguised repetition', 'Répétition déguisée'), b('Fair concession', 'Concession équilibrée')],
        [
          ['En outre, les ateliers nutritionnels scolaires donnent aux enfants des repères durables.', 0],
          ['Ensuite, les produits sucrés restent mauvais pour la santé publique (déjà dit au § 1).', 1],
          ['Certes, le contrôle strict des recettes inquiète certains artisans boulangers.', 2],
          ['Par ailleurs, le regroupement de praticiens en milieu rural rompt l’isolement médical.', 0],
          ['On comprend également l’attachement des familles à un choix libre de résidence.', 2],
          ['De plus, rester chez soi évite aussi de payer une maison de retraite (redite du § 1).', 1],
        ],
      ),
      ord(
        P.order,
        'Bien que ces aides coûtent cher , elles limitent les hospitalisations d’urgence .',
        {
          tr: b('Although these subsidies are expensive, they limit emergency hospitalizations.', 'Bien que ces aides coûtent cher, elles limitent les hospitalisations d’urgence.'),
          extra: ['toujours'],
          explain: b('Concessive clause with subjunctive (Bien que ces aides coûtent cher) + main clause showing long-term benefit.', 'Concession avec subjonctif (coûtent) suivie du résultat positif.'),
        },
      ),
      conj(
        'permettre',
        b('Present tense (conjugated like mettre: allows / enables)', 'Présent (comme mettre : rendre possible)'),
        [
          ['je', 'permets'],
          ['tu', 'permets'],
          ['il / elle', 'permet'],
          ['nous', 'permettons'],
          ['vous', 'permettez'],
          ['ils / elles', 'permettent'],
        ],
        {
          given: [0, 4],
          explain: b('One t in singular (il permet), double t in plural (nous permettons, ils permettent).', 'Un seul t au singulier (il permet) et deux t au pluriel (ils permettent).'),
        },
      ),
      say(
        'On comprend le coût immédiat de ces aménagements ; toutefois, ils préviennent des urgences bien plus lourdes.',
        b('One understands the upfront cost of these adaptations; however, they prevent far heavier emergencies.', 'On comprend le coût immédiat de ces aménagements ; toutefois, ils préviennent des urgences bien plus lourdes.'),
        { tip: b('Pause slightly at the semicolon before "toutefois".', 'Marquez une pause nette avant « toutefois » pour valoriser le pivot.') },
      ),
    ],
    [
      b('Check every paragraph heading before drafting: three different nouns (e.g., autonomy, caregivers, safety) mean zero overlap.', 'Avant de rédiger, vérifiez trois mots clés distincts (autonomie, aidants, sécurité) pour éviter toute redite.'),
      b('Use exact public-policy collocations: droit au répit, maison de santé pluridisciplinaire, maintien à domicile.', 'Employez les collocations justes : droit au répit, maison de santé pluridisciplinaire, maintien à domicile.'),
      b('After Bien que, always verify the subjunctive form (Bien que ces mesures coûtent / soient).', 'Après « Bien que », vérifiez toujours le mode subjonctif.'),
    ],
    [
      ['le droit au répit', b('respite care entitlement for caregivers', 'temps de repos accordé aux proches aidants')],
      ['pluridisciplinaire', b('multidisciplinary (e.g. clinic)', 'réunissant plusieurs professionnels de santé')],
      ['l’épuisement (m.)', b('burnout / exhaustion', 'fatigue physique et morale profonde')],
      ['la redite', b('unnecessary repetition', 'répétition d’une idée déjà formulée')],
      ['coûter cher', b('to be expensive (cher stays invariable)', 'avoir un coût élevé (ici invariable)')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-06-l4-guided-letter-food-ethics', 'tef26-eeb-06-l4-atelier-lettre-alimentation'],
    b('Guided workshop: food taxes & public health', 'Atelier guidé : taxe sur le sucre et santé publique'),
    b('Upgrade weak draft sentences, audit examples, and write a full 220-248 word reader letter on taxing ultra-processed foods.', 'Améliorer des brouillons, vérifier les exemples et rédiger une lettre complète de 220 à 248 mots sur la fiscalité alimentaire.'),
    [
      b('Plan a 225-245 word reader letter with proportional word budgets', 'Calibrer une lettre de 225 à 245 mots selon un budget par paragraphe'),
      b('Upgrade vague food-ethics phrasing into formal B2 editorial French', 'Hisser des phrases simples vers un style éditorial B2 précis'),
      b('Write and self-audit a complete Section B letter on sugar & ultra-processed food taxes', 'Rédiger et vérifier une lettre complète sur la taxation des produits sucrés'),
    ],
    13,
    [
      tip(
        b('The 225-245 word budget for Section B', 'Calibrer sa lettre entre 225 et 245 mots'),
        b(
          'Aim for **225-245 words** so you exceed the 200-word TEF minimum cleanly even under strict word-counters without rambling: **Greeting + stance** (~40 words), **Three arguments + concession** (~150 words), **Constructive close + sign-off** (~40 words).',
          'Visez **225 à 245 mots** pour dépasser nettement le seuil des 200 mots sans vous disperser : **Appel + position** (~40 mots), **Trois arguments + concession** (~150 mots), **Proposition finale + salutations** (~40 mots).',
        ),
      ),
      doc(
        DOC_SUJET_SUCRE,
        b('Which three-argument outline answers this food-tax prompt with the greatest B2 balance?', 'Quel plan en trois points répond à ce sujet avec le meilleur équilibre B2 ?'),
        [
          b('1. Regulating hidden sugars encourages reformulation; 2. Doubling taxes indiscriminately hurts modest budgets; 3. Subsidizing fresh meals and school education builds lasting habits.', '1. Encadrer les sucres cachés incite les industriels à modifier leurs recettes ; 2. Doubler les taxes pénalise les foyers modestes ; 3. Subventionner cantines et éducation crée des habitudes durables.'),
          b('1. Sugar is bad; 2. Soda tastes sweet; 3. Every factory must close immediately.', '1. Le sucre est mauvais ; 2. Les sodas sont trop sucrés ; 3. Toutes les usines doivent fermer demain.'),
          b('1. Taxing food brings money; 2. Money helps the State; 3. Taxes pay for new roads.', '1. Taxer rapporte de l’argent ; 2. Cet argent aide l’État ; 3. Les taxes paient de nouvelles routes.'),
          b('1. Children eat chocolate; 2. Parents should cook three hours daily; 3. Restaurants should ban desserts.', '1. Les enfants mangent du chocolat ; 2. Les parents devraient cuisiner trois heures par jour ; 3. Il faut interdire les desserts.'),
        ],
        {
          timer: 45,
          explain: b('Outline 1 combines industrial reformulation (positive pressure), social equity (critique of doubling flat taxes), and constructive alternatives (subsidies + education).', 'Le premier plan combine incitation industrielle, justice sociale et solutions éducatives concrètes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les gens pauvres paient trop cher', 'les ménages modestes subissent cette hausse'],
          ['les usines mettent trop de sucre', 'les industriels ajoutent des sucres cachés'],
          ['apprendre aux enfants à bien manger', 'renforcer l’éducation nutritionnelle dès l’école'],
          ['mettre un signe clair sur les paquets', 'imposer un étiquetage nutritionnel lisible'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Une fiscalité ciblée peut se révéler ___ , à condition de rendre les aliments frais ___ à tous et de mener une politique de santé ___ .',
        [['dissuasive'], ['accessibles'], ['équilibrée']],
        {
          choices: [
            ['dissuasive', 'invisible', 'obligatoire'],
            ['accessibles', 'interdits', 'tardifs'],
            ['équilibrée', 'immobile', 'paresseuse'],
          ],
          explain: b('Agreement check: « une fiscalité » (f. sg.) -> dissuasive; « les aliments frais » (m. pl.) -> accessibles; « une politique » (f. sg.) -> équilibrée.', 'Accord en genre et en nombre : une fiscalité dissuasive, des aliments accessibles, une politique équilibrée.'),
        },
      ),
      ord(
        P.order,
        'Plutôt que de punir les consommateurs , aidons les producteurs locaux .',
        {
          tr: b('Rather than punishing consumers, let us support local producers.', 'Plutôt que de punir les consommateurs, aidons les producteurs locaux.'),
          extra: ['jamais'],
          explain: b('« Plutôt que de + infinitive » sets up a constructive contrast before the imperative proposal « aidons… ».', '« Plutôt que de + infinitif » annonce la proposition constructive « aidons les producteurs locaux ».'),
        },
      ),
      mc(
        P.best,
        [
          b('It states a general claim about price without giving any concrete scene or specific example.', 'Il formule une idée générale sur les prix sans l’appuyer sur aucune scène ni exemple précis.'),
          b('It uses too many formal letter salutations inside the middle of the paragraph.', 'Il multiplie les formules de salutation en plein milieu du paragraphe.'),
          b('It conjugates « devoir » in the future tense instead of the conditional.', 'Il conjugue le verbe « devoir » au futur au lieu du conditionnel.'),
          b('It addresses the newspaper editor using informal « tu ».', 'Il tutoie directement la rédaction du journal.'),
        ],
        {
          fr: 'Critique : « Deuxièmement, doubler la taxe ferait monter les prix pour tout le monde. Ce serait injuste pour les gens qui travaillent dur chaque jour. » Que manque-t-il surtout à ce paragraphe ?',
          explain: b('Each B2 body paragraph needs Idea + Explanation + Concrete Example (e.g., comparing prices of fruit vs snacks in a neighborhood grocery or school lunch).', 'Un paragraphe B2 demande Idée + Explication + Exemple concret (par exemple en comparant le rayon frais et le goûter des enfants).'),
        },
      ),
      sort(
        b('Audit these phrases before writing your full letter.', 'Triez ces phrases avant de rédiger votre lettre complète.'),
        [b('Strong formal opener', 'Ouverture formelle solide'), b('Concrete food-ethics example', 'Exemple concret précis'), b('Weak cliché to cut', 'Cliché vague à retirer')],
        [
          ['Votre dossier sur la fiscalité alimentaire appelle une réponse mesurée.', 0],
          ['Dans mon quartier, un litre de jus industriel coûte souvent moins cher que deux pommes.', 1],
          ['Depuis toujours, l’alimentation est une chose capitale pour les humains.', 2],
          ['Ainsi, plusieurs fabricants ont déjà réduit le sucre de leurs recettes après la première taxe.', 1],
          ['Je souhaite réagir avec nuance à la proposition de doubler ces taxes.', 0],
          ['Tout le monde sait bien que le sucre est mauvais pour les dents.', 2],
        ],
      ),
      write(
        b('Full Section B reader letter (205-260 words)', 'Lettre complète au journal (205-260 mots)'),
        b('Write a complete formal reader letter (205-260 words) reacting to: « Pour réduire les maladies chroniques, l’État devrait doubler les taxes sur tous les produits sucrés et ultra-transformés. » Include three distinct arguments, concrete examples, one fair concession, and formal letter etiquette.', 'Rédigez une lettre formelle complète (205-260 mots) en réaction au sujet sur le doublement des taxes sur les produits sucrés et ultra-transformés : trois arguments distincts, exemples concrets, une concession nuancée et formules de lettre.'),
        205,
        260,
        [
          b('Formal opening and closing formulas', 'Appel (Madame, Monsieur) et salutations formelles'),
          b('Clear balanced stance in introduction', 'Position claire et nuancée dès l’introduction'),
          b('Three distinct arguments with realistic examples', 'Trois arguments distincts appuyés d’exemples concrets'),
          b('One balanced concession + constructive conclusion', 'Une concession loyale et une conclusion constructive'),
        ],
        'Madame, Monsieur,\n\nVotre récent article propose de doubler les taxes sur les produits sucrés et ultra-transformés afin de réduire les maladies chroniques. Si cet objectif de santé publique paraît légitime, une hausse uniforme me semble insuffisante et socialement discutable.\n\nCertes, une fiscalité incitative encourage parfois les fabricants à revoir leurs recettes. Par exemple, plusieurs marques de boissons ont déjà abaissé leur teneur en sucre pour éviter la tranche fiscale supérieure.\n\nToutefois, doubler ces taxes pèserait d’abord sur les ménages modestes. Dans les supermarchés de mon quartier, les parents aux horaires chargés achètent souvent des plats préparés faute de temps et de moyens. Renchérir ces produits sans alternative abordable réduirait simplement leur budget familial quotidien.\n\nDe plus, la contrainte fiscale ne remplace jamais l’éducation nutritionnelle. Tant que les cantines scolaires et les programmes locaux manqueront de moyens pour proposer des repas frais, équilibrés et variés ainsi que des ateliers de cuisine, les habitudes quotidiennes évolueront peu.\n\nEnfin, une transparence accrue reste préférable à la seule sanction. Un étiquetage nutritionnel clair sur la face avant des emballages permet à chaque acheteur de comparer facilement deux articles similaires dans le même rayon.\n\nC’est pourquoi je suggère d’affecter les taxes existantes au financement de paniers de fruits locaux et d’ateliers scolaires, plutôt que de multiplier des hausses aveugles.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLucie Marchand',
        {
          phrases: [
            'Madame, Monsieur,',
            'Si cet objectif paraît légitime,',
            'Certes, … Toutefois,',
            'Par exemple, dans mon quartier,',
            'De plus, … Enfin,',
            'C’est pourquoi je suggère de',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Notice how each paragraph holds a clear job: concession on industrial reformulation, social equity for modest households, school nutrition education, clear front-of-pack labelling, and positive redirection of tax revenue.', 'Chaque paragraphe tient un rôle net : concession sur les recettes industrielles, équité sociale, éducation en cantine, étiquetage lisible et réorientation concrète des recettes fiscales.'),
        },
      ),
      conj(
        'réduire',
        b('Present tense (reducing risks / reducing sugar content)', 'Présent (réduire les risques ou le taux de sucre)'),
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
          explain: b('Stem adds -s- in the plural: nous réduisons, vous réduisez, ils réduisent.', 'Le radical prend un s au pluriel : nous réduisons, ils réduisent.'),
        },
      ),
      say(
        'Plutôt que de multiplier les hausses aveugles, affectons ces recettes fiscales à des repas frais abordables.',
        b('Rather than multiplying blanket tax hikes, let us direct those tax revenues toward affordable fresh meals.', 'Plutôt que de multiplier les hausses aveugles, affectons ces recettes fiscales à des repas frais abordables.'),
        { tip: b('Keep a firm, calm editorial pace through "affectons ces recettes".', 'Gardez un débit posé et assuré sur la proposition finale.') },
      ),
    ],
    [
      b('Target 225-245 words so every word counter places your letter cleanly above 200.', 'Visez 225 à 245 mots pour dépasser largement le minimum de 200 mots.'),
      b('Back every economic or health argument with one everyday scene (supermarket aisle, school canteen).', 'Appuyez chaque idée sur une scène concrète (rayon de supermarché, cantine scolaire).'),
      b('End with a constructive synthesis rather than simply repeating « je suis contre ».', 'Concluez par une proposition constructive plutôt que par un simple refus.'),
    ],
    [
      ['la teneur en sucre', b('sugar content', 'quantité de sucre contenue dans un produit')],
      ['renchérir', b('to make more expensive', 'augmenter le prix d’un bien')],
      ['affecter une recette à', b('to allocate revenue to', 'consacrer une somme d’impôt à un usage précis')],
      ['un rayon', b('a supermarket aisle / section', 'allée ou étagère d’un magasin')],
      ['une hausse aveugle', b('an indiscriminate price/tax hike', 'augmentation appliquée sans distinction sociale')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-06-l5-devoir-note-tef', 'tef26-eeb-06-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Healthcare & Aging', 'Devoir noté type TEF : santé, aînés et rédaction'),
    b('Complete your graded B2 TEF Section B assignment on elder care and public health under realistic exam timing.', 'Réussir le devoir noté type TEF Section B sur le soutien aux aînés et la santé publique dans les conditions d’épreuve.'),
    [
      b('Diagnose thesis balance, caregiver vocabulary, and structural accuracy under 40-45s timers', 'Vérifier équilibre de la thèse, lexique des aidants et précision grammaticale sous chrono'),
      b('Produce a polished 205-260 word reader letter on home care vs specialized senior residences', 'Rédiger une lettre complète de 205 à 260 mots sur le maintien à domicile et les résidences pour aînés'),
      b('Verify register, zero repetition, and formal letter etiquette before submitting', 'Contrôler registre formel, absence de redite et formules finales avant l’envoi'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Section B Public Health & Aging', 'Devoir noté type TEF : Section B Santé publique et aînés'),
        b(
          '**Exam Protocol**: Answer the timed diagnostic items first (zero guessing penalty), then write your **205-260 word reader letter** on elder-care funding within **35 minutes**. Check for **3 distinct arguments**, **realistic examples**, **1 fair concession**, and **clean formal etiquette**.',
          '**Protocole d’examen** : répondez d’abord aux questions diagnostiques chronométrées, puis rédigez votre **lettre au lecteur de 205 à 260 mots** sur le soutien aux aînés en **35 minutes** maximum. Vérifiez : **3 arguments distincts**, **exemples concrets**, **1 concession loyale** et **politesse formelle**.',
        ),
      ),
      doc(
        DOC_EXAM_VIEILLISSEMENT,
        b('Which thesis statement best frames a balanced B2 response to this prompt?', 'Quelle phrase de thèse cadre le mieux une réponse B2 équilibrée à ce sujet ?'),
        [
          b('While expanding home care respects seniors’ wishes, cutting all funding for new residences would endanger residents who require continuous medical supervision.', 'Si renforcer le maintien à domicile répond au souhait de nombreux aînés, cesser de construire des résidences adaptées mettrait en difficulté ceux qui exigent des soins continus.'),
          b('All elderly citizens should stay at home forever because every specialized residence is cold and useless.', 'Tous les aînés doivent rester chez eux pour toujours car toutes les résidences sont inutiles.'),
          b('The government should ignore home care completely and build only huge hospitals outside cities.', 'L’État devrait supprimer les aides à domicile et construire uniquement de grands hôpitaux isolés.'),
          b('Aging is a normal part of life and everyone hopes to live happily with their family.', 'Vieillir fait partie de la vie et chacun espère vivre heureux entouré de sa famille.'),
        ],
        {
          timer: 45,
          explain: b('Rejecting "financer uniquement" requires validating home care ("Si renforcer…") while showing why specialized residences remain essential for acute dependency.', 'Le mot « uniquement » appelle une nuance : valoriser le domicile tout en défendant des résidences nécessaires pour la grande dépendance.'),
        },
      ),
      mc(
        P.best,
        [
          b('Sans congé indemnisé ni relais régulier, les proches aidants finissent par s’épuiser au détriment de leur propre santé et de leur emploi.', 'Sans congé indemnisé ni relais régulier, les proches aidants finissent par s’épuiser au détriment de leur propre santé et de leur emploi.'),
          b('Les familles modernes refusent par égoïsme d’accueillir leurs parents le week-end.', 'Les familles modernes refusent par égoïsme d’accueillir leurs parents le week-end.'),
          b('Dans 91 % des cas, un proche aidant perd son travail en moins de trois jours.', 'Dans 91 % des cas, un proche aidant perd son travail en moins de trois jours.'),
          b('Les proches aidants font beaucoup de choses utiles pour aider les personnes âgées.', 'Les proches aidants font beaucoup de choses utiles pour aider les personnes âgées.'),
        ],
        {
          fr: 'Quel argument sur les proches aidants atteint le niveau d’analyse B2 attendu ?',
          timer: 40,
          explain: b('Explains concrete dual impact (health + employment) without moral blame, fake stats, or vague B1 wording.', 'Analyse concrète du double impact (santé et emploi) sans jugement moral ni chiffre inventé.'),
        },
      ),
      mc(
        P.best,
        [
          b('L’ouverture d’une maison de santé pluridisciplinaire attire les jeunes praticiens grâce au partage des gardes et des locaux.', 'L’ouverture d’une maison de santé pluridisciplinaire attire les jeunes praticiens grâce au partage des gardes et des locaux.'),
          b('Construire un cabinet médical aide parfois les docteurs à voir plus de clients.', 'Construire un cabinet médical aide parfois les docteurs à voir plus de clients.'),
          b('Forcer les médecins reste la seule solution raisonnable dans un pays moderne.', 'Forcer les médecins reste la seule solution raisonnable dans un pays moderne.'),
          b('Les villages devraient chacun ouvrir leur propre faculté de médecine dès cette année.', 'Les villages devraient chacun ouvrir leur propre faculté de médecine dès cette année.'),
        ],
        {
          fr: 'Quelle formulation montre la meilleure maîtrise lexicale sur les soins de proximité ?',
          timer: 40,
          explain: b('Precise institutional collocations: « maison de santé pluridisciplinaire », « partage des gardes ».', 'Vocabulaire institutionnel exact : maison de santé pluridisciplinaire, partage des gardes.'),
        },
      ),
      gap(
        P.completeText,
        'Des campagnes ___ efficaces allègent la charge des urgences. ___ le vieillissement démographique s’accélère, des choix budgétaires réfléchis ___ durablement la qualité des soins.',
        [['préventives'], ['Bien que'], ['améliorent']],
        {
          choices: [
            ['préventives', 'tardives', 'interdites'],
            ['Bien que', 'Parce que', 'Malgré'],
            ['améliorent', 'aggravent', 'évitent'],
          ],
          explain: b('Feminine plural agreement « campagnes préventives », concession « Bien que » (+ clause), and plural verb « améliorent ».', 'Accord féminin pluriel « campagnes préventives », concession « Bien que » (suivie d’un verbe) et verbe au pluriel « améliorent ».'),
        },
      ),
      ord(
        P.order,
        'Il convient d’accompagner les proches aidants sans négliger les résidences adaptées .',
        {
          tr: b('It is appropriate to support family caregivers without neglecting adapted residences.', 'Il convient d’accompagner les proches aidants sans négliger les résidences adaptées.'),
          extra: ['jamais'],
          explain: b('Impersonal B2 opener « Il convient de + infinitive » + « sans + infinitive » for balanced policy framing.', 'Tournure impersonnelle B2 « Il convient de… » suivie de l’équilibre « sans négliger… ».'),
        },
      ),
      conj(
        'devoir',
        b('Present conditional (polite B2 policy recommendation: should)', 'Conditionnel présent (recommandation B2 : devrait / devraient)'),
        [
          ['je', 'devrais'],
          ['tu', 'devrais'],
          ['il / elle', 'devrait'],
          ['nous', 'devrions'],
          ['vous', 'devriez'],
          ['ils / elles', 'devraient'],
        ],
        {
          given: [0, 3],
          explain: b('Stem devr- + imperfect endings (-ais, -ais, -ait, -ions, -iez, -aient). Essential for Section B proposals!', 'Radical devr- + terminaisons de l’imparfait ; indispensable pour nuancer vos propositions en section B.'),
        },
      ),
      dict(
        'Le soutien aux aidants familiaux demeure indispensable pour préserver la dignité des aînés.',
        {
          voice: 'm',
          hint: b('Watch plural agreements on « aidants familiaux » and « des aînés ».', 'Attention aux pluriels « aidants familiaux » et « des aînés ».'),
        },
      ),
      mc(
        P.best,
        [
          b('« Enfin, il faudrait également interdire les voitures polluantes près des écoles primaires. » (introduces an unrelated transport topic)', '« Enfin, il faudrait également interdire les voitures polluantes près des écoles primaires. » (introduit un thème sans rapport)'),
          b('« C’est pourquoi une politique mixte associant domicile et résidences à taille humaine s’impose. »', '« C’est pourquoi une politique mixte associant domicile et résidences à taille humaine s’impose. »'),
          b('« Plutôt que d’opposer ces deux modèles, coordonnons aides techniques et accueil médicalisé. »', '« Plutôt que d’opposer ces deux modèles, coordonnons aides techniques et accueil médicalisé. »'),
          b('« Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées. »', '« Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées. »'),
        ],
        {
          fr: 'Contrôle final avant envoi : quelle phrase de conclusion ferait perdre des points de cohérence sur le sujet du vieillissement ?',
          timer: 45,
          explain: b('Never drop a brand-new unrelated topic (cars near schools) in the conclusion; always synthesize your existing arguments.', 'Une conclusion synthétise vos arguments sans introduire un nouveau thème hors sujet.'),
        },
      ),
      write(
        b('Capstone TEF Section B Letter (205-260 words)', 'Devoir noté : Lettre Section B complète (205-260 mots)'),
        b('Write a complete formal reader letter (205-260 words) reacting to: « Pour répondre au vieillissement de la population, les pouvoirs publics devraient financer uniquement le maintien à domicile plutôt que de construire de nouvelles résidences pour aînés. » Include greeting, clear balanced thesis, three distinct arguments with concrete examples, one concession, and formal closing.', 'Rédigez une lettre complète (205-260 mots) en réaction au sujet sur le financement exclusif du maintien à domicile face aux résidences pour aînés : appel, thèse claire et nuancée, trois arguments distincts avec exemples concrets, une concession et formule finale.'),
        205,
        260,
        [
          b('Formal reader-letter opening and closing', 'Appel formel et formule de politesse finale'),
          b('Three non-overlapping arguments on elder care', 'Trois arguments distincts sans redite sur le soutien aux aînés'),
          b('Concrete examples + fair concession', 'Exemples réalistes et concession loyale'),
          b('Word count verified between 205 and 260 words', 'Longueur vérifiée entre 205 et 260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article suggère de réserver les fonds publics au seul maintien à domicile pour accompagner le vieillissement de la population. Si ce choix répond au vœu légitime de nombreux aînés, abandonner la construction de résidences adaptées me paraît risqué.\n\nCertes, rester chez soi préserve des repères affectifs précieux. Aménager une salle de bains sécurisée ou financer un portage quotidien de repas aide par exemple ma voisine âgée à garder son autonomie dans son quartier habituel.\n\nToutefois, le domicile atteint vite ses limites face à la grande dépendance. Lorsqu’une personne souffre de troubles de mémoire sévères, une surveillance médicale continue devient vitale de jour comme de nuit, ce qu’une simple visite infirmière matinale ne garantit pas toujours.\n\nDe plus, tout reporter sur le domicile alourdit la charge des proches aidants. Sans places en résidence temporaire ni accueil de jour, beaucoup de familles s’épuisent rapidement et doivent réduire leur temps de travail pour veiller sur un parent vulnérable.\n\nEnfin, les nouvelles résidences à taille humaine rompent la solitude. Contrairement aux grands établissements anciens, ces structures offrent des studios privés lumineux, des repas partagés et des activités collectives rassurantes.\n\nAinsi, plutôt que d’opposer deux solutions complémentaires, il faudrait investir à la fois dans le logement adapté et dans des résidences accueillantes et accessibles.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nMarc Delacroix',
        {
          phrases: [
            'Madame, Monsieur,',
            'Si ce choix répond au vœu de',
            'Certes, … Toutefois,',
            'De plus, … Enfin,',
            'Ainsi, plutôt que d’opposer',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Count check: balanced 5-part progression covering emotional continuity at home (conceded + example), medical limits of acute care, caregiver burnout, modern human-scale residences fighting isolation, and dual-investment conclusion.', 'Progression nette en 5 temps : concession avec exemple sur l’autonomie, limite médicale, charge des aidants, rôle social des résidences modernes et synthèse équilibrée.'),
        },
      ),
    ],
    [
      b('Counter absolute keywords (« uniquement », « obligatoirement ») by defending complementary solutions.', 'Face aux mots absolus (« uniquement », « obligatoirement »), défendez la complémentarité des dispositifs.'),
      b('Support every policy point with a concrete scene (home meal delivery, caregiver leave, daytime nursing unit).', 'Illustrez chaque argument par du concret (portage de repas, congé aidant, accueil de jour).'),
      b('Reserve the last three minutes for a grammar sweep: subjunctive after Bien que, plural verbs, and accents.', 'Gardez trois minutes pour relire subjonctifs, accords pluriels et accents.'),
    ],
    [
      ['la grande dépendance', b('severe loss of autonomy', 'situation nécessitant une aide médicale constante')],
      ['un accueil de jour', b('adult day-care center', 'structure accueillant des aînés en journée pour soulager la famille')],
      ['le portage de repas', b('meal delivery service for seniors', 'livraison quotidienne de repas à domicile')],
      ['à taille humaine', b('human-scale / small and welcoming', 'de dimension modeste et chaleureuse')],
      ['complémentaire', b('complementary', 'qui s’associe utilement sans s’exclure')],
    ],
  ),
];

export default lessons;

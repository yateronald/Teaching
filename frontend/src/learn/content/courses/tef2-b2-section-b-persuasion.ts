import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'TEF Expression Écrite Section B requires a formal, persuasive reader letter of at least 200 words backed by three clear arguments and a balanced counter-rebuttal. Master sharp argumentative hooks, non-overlapping three-pillar outlines, calm concession-rebuttal pivots, and polished B2 letter framing.',
    'La section B de l’expression écrite du TEF exige une lettre formelle persuasive d’au moins 200 mots, étayée par trois arguments nets et une réfutation équilibrée. Maîtrisez l’accroche engagée, le plan en trois axes distincts, l’art de la concession-réfutation et le ton juste de la presse B2.',
  ),
  outcomes: [
    b('Open a reader letter formally while avoiding clichés and prompt copy-paste', 'Ouvrir une lettre au lecteur avec naturel sans recopier le sujet'),
    b('Build three distinct arguments (economic, social, practical) with concrete examples', 'Construire trois arguments complémentaires appuyés d’exemples réalistes'),
    b('Acknowledge strong counter-arguments fairly before dismantling them cleanly', 'Concéder loyalement une objection forte avant de la réfuter avec calme'),
    b('Deliver a complete 210–255 word TEF Section B reader letter under exam rules', 'Rédiger une lettre complète de section B (210–255 mots) conforme aux critères TEF'),
  ],
};

const PROMPT_RENTALS: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs – Sujet de section B', 'Courrier des lecteurs – Débat du jour'),
  text: 'Extrait d’un article récent : « Dans les centres-villes touristiques, la multiplication des locations meublées de courte durée rend le logement introuvable pour les habitants. Il faudrait donc les interdire totalement toute l’année. »\nÉcrivez au journal pour donner votre avis en développant au moins trois arguments et une réfutation (200 mots minimum).',
};

const C = 'tef2-b2-section-b-persuasion';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef2-b2-hook-three-pillars', 'tef2-b2-accroche-et-trois-axes'],
    b('Framing the letter & three sharp pillars', 'Accroche de lettre et trois axes distincts'),
    b('Organise a reader letter quickly using three non-overlapping angles and sharp everyday examples.', 'Structurer rapidement une lettre au lecteur en trois axes complémentaires illustrés avec précision.'),
    [
      b('Set up formal newspaper greeting, reaction hook, and clear stance in 35–45 words', 'Réussir l’appel au journal, l’accroche et la thèse en 35 à 45 mots'),
      b('Separate three distinct arguments so paragraphs never repeat one another', 'Distinguer trois angles d’attaque (social, économique, pratique) sans redite'),
      b('Replace vague B1 generalities with concrete urban or workplace scenes', 'Remplacer les généralités B1 par des scènes urbaines ou familiales crédibles'),
    ],
    13,
    [
      exam(
        b('Inside the TEF Section B rubric (200+ words)', 'Les critères clés de la section B du TEF (200+ mots)'),
        b(
          'In TEF Section B, writing **under 200 words** drops your task mark immediately—aim safely for **215–250 words**. You are always addressing **a newspaper editor or readership**: open with **Madame, Monsieur,** (or *Monsieur le rédacteur en chef,*), cite the article naturally without copying it, present **three distinct arguments**, include **one fair concession + rebuttal**, and sign off formally.',
          'En section B du TEF, rester **sous la barre des 200 mots** pénalise directement la note : visez **215 à 250 mots**. Vous écrivez toujours à **un journal** : commencez par **Madame, Monsieur,**, réagissez à l’article sans le recopier, développez **trois arguments distincts**, intégrez **une concession suivie d’une réfutation** et terminez par une formule de lettre.',
        ),
      ),
      card(
        b('The three-angle brainstorm trick (2 minutes)', 'La méthode des trois angles en deux minutes'),
        b(
          'Never repeat the same point in three paragraphs! Test your three arguments against three different lenses:\n1. **Habitants / lien social** (neighbourhood schools, permanent neighbours)\n2. **Économie locale / emploi** (year-round bakeries, local seasonal hosts)\n3. **Organisation / régulation réaliste** (capping nights per year instead of a blanket ban)\nEach lens produces one crisp **Argument → Concrete example** block of ~45 words.',
          'Évitez de répéter trois fois la même idée ! Passez le sujet au crible de trois angles différents :\n1. **Vie de quartier / habitants** (écoles, voisins stables)\n2. **Économie locale / emploi** (commerces ouverts toute l’année, hôtes ponctuels)\n3. **Faisabilité / régulation juste** (plafonner le nombre de nuitées plutôt que tout interdire)\nChaque angle fournit un paragraphe net **Idée + Exemple concret** d’environ 45 mots.',
        ),
      ),
      flash(
        b('Urban housing & policy vocabulary B2', 'Lexique urbain et argumentation B2'),
        [
          ['la pénurie de logements', b('housing shortage', 'manque grave d’appartements à louer')],
          ['les habitants permanents', b('year-round local residents', 'personnes qui vivent à l’année sur place')],
          ['une mesure radicale', b('a sweeping / drastic measure', 'décision extrême sans nuance')],
          ['plafonner les nuitées', b('to cap overnight stays', 'fixer un maximum de nuits autorisées par an')],
          ['vider un quartier de son âme', b('to strip a district of its community life', 'faire disparaître la vie locale habituelle')],
        ],
      ),
      doc(
        PROMPT_RENTALS,
        b('Which opening paragraph sets up a persuasive, nuanced B2 reader letter best?', 'Quel paragraphe d’ouverture lance le mieux une lettre B2 nuancée au journal ?'),
        [
          b('Madame, Monsieur, Votre récent article réclamant l’interdiction pure et simple des locations touristiques soulève un vrai problème, mais propose une solution à mon sens excessive : mieux vaut réguler strictement ces meublés que de les bannir.', 'Madame, Monsieur, Votre récent article réclamant l’interdiction pure et simple des locations touristiques soulève un vrai problème, mais propose une solution à mon sens excessive : mieux vaut réguler strictement ces meublés que de les bannir.'),
          b('Bonjour ! J’ai lu votre texte hier et je trouve que les touristes doivent dormir à l’hôtel parce que les loyers sont trop chers.', 'Bonjour ! J’ai lu votre texte hier et je trouve que les touristes doivent dormir à l’hôtel parce que les loyers sont trop chers.'),
          b('Dans le monde moderne, le tourisme est très important pour les pays, mais le logement aussi est important pour les familles.', 'Dans le monde moderne, le tourisme est très important pour les pays, mais le logement aussi est important pour les familles.'),
          b('Madame, Monsieur, Je suis tout à fait contre votre journal qui raconte des bêtises sur les propriétaires.', 'Madame, Monsieur, Je suis tout à fait contre votre journal qui raconte des bêtises sur les propriétaires.'),
        ],
        {
          explain: b('Formal greeting + references the article + validates the problem + states a nuanced alternative thesis.', 'Appel formel, reprise du débat sans agressivité et annonce claire d’une position nuancée.'),
        },
      ),
      sort(
        b('Sort each argument into Supports strict regulation/limits or Supports an outright ban.', 'Classez chaque argument : en faveur d’une régulation souple ou d’une interdiction totale.'),
        [b('Favours smart limits (nuanced)', 'Régulation souple / plafonnement'), b('Favours total ban', 'Interdiction totale')],
        [
          ['Permettre à un habitant de louer son propre logement pendant ses vacances d’été', 0],
          ['Rendre immédiatement tous les appartements du centre au bail classique à l’année', 1],
          ['Freiner la fermeture des classes dans les écoles primaires du quartier', 1],
          ['Préserver un complément de revenu pour des ménages modestes grâce à un plafond annuel', 0],
          ['Éviter le développement d’un marché parallèle impossible à contrôler', 0],
        ],
      ),
      gap(
        P.completeText,
        'En premier lieu, interdire sans distinction priverait des familles d’un ___ appréciable lorsqu’elles s’absentent l’été. Par ailleurs, une prohibition totale risquerait d’alimenter un marché ___, plus difficile à encadrer qu’un ___ à cent vingt nuits par an.',
        [['revenu'], ['parallèle'], ['plafond']],
        {
          choices: [
            ['revenu', 'loyer', 'tourisme'],
            ['parallèle', 'social', 'ouvert'],
            ['plafond', 'départ', 'quartier'],
          ],
          explain: b('revenu appréciable = helpful extra income; marché parallèle = black/informal market; plafond à 120 nuits = 120-night cap.', 'Collocations justes : revenu appréciable, marché parallèle, plafond annuel.'),
        },
      ),
      ord(
        P.order,
        'La multiplication des meublés touristiques aggrave la pénurie de logements abordables.',
        {
          tr: b('The proliferation of tourist rentals worsens the shortage of affordable housing.', 'La multiplication des meublés touristiques aggrave la pénurie de logements abordables.'),
          extra: ['toutefois'],
          explain: b('La multiplication des meublés touristiques + aggrave + la pénurie de logements abordables.', 'Sujet nominal précis + verbe fort + complément précis.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un bail à l’année', b('a year-round residential lease', 'contrat de location de longue durée')],
          ['un complément de revenu', b('supplementary income', 'argent s’ajoutant au salaire principal')],
          ['une mesure contre-productive', b('a counterproductive measure', 'décision qui crée l’effet inverse')],
          ['l’équilibre d’un quartier', b('neighbourhood balance', 'cohabitation durable des habitants et commerces')],
        ],
      ),
    ],
    [
      b('Plan three distinct angles (residents, local economy, practical enforcement) before drafting.', 'Préparez trois angles distincts (habitants, économie locale, faisabilité) avant d’écrire.'),
      b('Open every reader letter with a polite salutation, article reference, and nuanced thesis.', 'Ouvrez par un appel formel, une référence à l’article et une thèse nuancée.'),
      b('Always back each argument with one concrete realistic example rather than vague generalities.', 'Appuyez chaque argument sur une scène concrète plutôt que sur des généralités vagues.'),
    ],
    [
      ['la pénurie', b('shortage', 'manque grave de quelque chose')],
      ['plafonner', b('to cap / set a ceiling', 'fixer un maximum légal')],
      ['un marché parallèle', b('an underground / informal market', 'circuit non déclaré')],
      ['abordable', b('affordable', 'dont le prix reste accessible')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef2-b2-concession-et-refutation', 'tef2-b2-concession-et-refutation-fr'],
    b('Concession & counter-rebuttal mastery', 'Maîtriser concession et réfutation'),
    b('Anticipate your opponent’s strongest objection, validate its kernel of truth, and rebut it decisively.', 'Anticiper l’objection adverse la plus solide, en reconnaître la part de vérité et la réfuter avec rigueur.'),
    [
      b('Build two-part concessions using Certes… toutefois, Bien que + subj., and Il est indéniable que', 'Enchaîner concession et réfutation avec Certes… toutefois, Bien que + subj. et Il est indéniable que'),
      b('Spot logical fallacies that weaken a rebuttal or accidentally reverse your stance', 'Repérer les fautes logiques qui affaiblissent une réfutation'),
      b('Handle live TEF Oral Section B persuasion objections without losing poise', 'Répondre calmement aux objections de la section B orale du TEF'),
    ],
    13,
    [
      tip(
        b('The 3-step counter-rebuttal formula', 'La formule en trois temps de la réfutation'),
        b(
          'A flat denial (*« C’est faux ! »*) reads as immature. Use **Accept → Pivot → Outweigh**:\n1. **Accept**: *On pourrait objecter que les locations touristiques font monter les loyers.*\n2. **Pivot**: *Toutefois, cet argument concerne surtout les sociétés qui achètent des immeubles entiers,* \n3. **Outweigh**: *non les particuliers qui louent leur résidence principale trois semaines par an.*',
          'Un refus sec (*« C’est faux ! »*) paraît simpliste. Enchaînez **Reconnaître → Pivoter → Dépasser** :\n1. **Reconnaître** : *On pourrait objecter que ces meublés réduisent l’offre locative.*\n2. **Pivoter** : *Toutefois, ce constat vise avant tout les multipropriétaires commerciaux,*\n3. **Dépasser** : *et non les habitants qui cèdent leur logement trois semaines en été.*',
        ),
      ),
      trap(
        b('Don’t concede away your own thesis!', 'Ne détruisez pas votre propre thèse en concédant !'),
        b(
          'Watch out for **self-defeating concessions**: if you argue against a total ban, do *not* write *« Certes, les locations touristiques détruisent toutes les villes et ruinent la vie de tous les habitants »*. Keep the conceded point **specific and bounded** (*dans certains quartiers hyper-centraux*).',
          'Attention à la **concession suicide** : si vous plaidez contre une interdiction totale, n’écrivez jamais *« Certes, ces locations ruinent toute la ville »*. Bornez la concession à un **périmètre précis** (*dans certains îlots très touristiques*).',
        ),
      ),
      flash(
        b('Concession & rebuttal connectors B2', 'Connecteurs de concession et réfutation B2'),
        [
          ['On pourrait objecter que…', b('One might object that…', 'Anticipe le contre-argument du lecteur')],
          ['Il est indéniable que…', b('It cannot be denied that…', 'Reconnaît un fait incontestable')],
          ['Il n’en demeure pas moins que…', b('The fact nevertheless remains that…', 'Réaffirme avec force votre thèse')],
          ['Bien que + subjonctif', b('Although (+ subjunctive)', 'Introduit une concession subordonnée')],
          ['C’est oublier que…', b('That overlooks the fact that…', 'Démonte un angle mort de l’adversaire')],
        ],
      ),
      mc(
        P.best,
        [
          'Il est indéniable que la concentration de meublés professionnels pénalise les locataires dans certains quartiers ; il n’en demeure pas moins qu’un plafond strict suffit à freiner cette dérive sans punir les particuliers.',
          'Certes, il y a beaucoup de touristes partout dans la rue, donc finalement il vaut peut-être mieux interdire toutes les locations.',
          'Les gens qui veulent tout interdire ne comprennent rien à l’économie du tourisme moderne.',
          'Malgré que les loyers montent beaucoup dans le centre, les propriétaires aiment gagner de l’argent.',
        ],
        {
          fr: 'Quelle phrase réussit une vraie concession suivie d’une réfutation solide ?',
          explain: b('It accurately limits the valid criticism to commercial concentration and rebuts the blanket ban with a targeted cap.', 'Elle limite justement la critique aux abus commerciaux avant de justifier le plafonnement ciblé.'),
        },
      ),
      gap(
        P.completeText,
        '___ que la pression immobilière soit réelle dans le centre, ___ oublier que de nombreux hôtels affichent déjà complet l’été. Supprimer toute alternative d’hébergement nuirait ___ à l’activité des commerçants locaux.',
        [['Bien'], ['c’est'], ['donc']],
        {
          choices: [
            ['Bien', 'Malgré', 'Parce'],
            ['c’est', 'il est', 'il faut'],
            ['donc', 'jamais', 'pourtant'],
          ],
          explain: b('Bien que + subjunctive (soit); c’est oublier que = that overlooks; donc = logical consequence.', 'Bien que + subjonctif, « c’est oublier que » pour pointer un angle mort, puis « donc ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une dérive commerciale', b('commercial excess / drift', 'exploitation abusive à but purement lucratif')],
          ['distinguer deux réalités', b('to separate two distinct cases', 'ne pas tout mettre dans le même sac')],
          ['un bouc émissaire', b('a scapegoat', 'coupable désigné à tort pour tout expliquer')],
          ['cibler les abus', b('to target abuses specifically', 'sanctionner uniquement les pratiques excessives')],
        ],
      ),
      ord(
        P.order,
        'Bien que cette mesure paraisse simple, elle entraînerait des effets pervers.',
        {
          tr: b('Although this measure seems simple, it would produce unintended negative effects.', 'Bien que cette mesure paraisse simple, elle entraînerait des effets pervers.'),
          extra: ['malgré'],
          explain: b('Bien que cette mesure paraisse simple, + elle entraînerait des effets pervers.', 'Subjonctif présent après Bien que + conditionnel d’hypothèse.'),
        },
      ),
      dlg(
        b('TEF Oral Section B – Counter-rebuttal practice', 'TEF Oral section B – Convaincre et réfuter'),
        b('In TEF Oral Section B, you must persuade a sceptical friend (the examiner) that regulating tourist rentals works better than banning them completely.', 'En section B orale du TEF, vous persuadez un ami sceptique qu’un encadrement strict vaut mieux qu’une interdiction totale.'),
        [['Examinatrice (amie)', 'f'], ['Vous', 'm']],
        [
          [0, 'Franchement, moi je suis pour l’interdiction totale ! Sans ça, nos voisins disparaissent et personne ne trouve d’appartement.', 'Honestly, I favour a total ban! Without that, our neighbours disappear and nobody finds an apartment.'],
          [1, {
            options: [
              'Je comprends ton inquiétude sur les loyers, mais tout interdire pénaliserait aussi les familles qui louent leur appartement quinze jours pendant leurs vacances. Pourquoi ne pas plutôt limiter à quatre-vingt-dix nuits et interdire les achats spéculatifs ?',
              'Non, tu exagères complètement, il y a plein de logements vides partout.',
              'Tu as sans doute raison, finalement j’abandonne mon idée.',
            ],
            explain: b('Validate the real concern, distinguish speculators from occasional hosts, and offer a targeted compromise.', 'Validez la crainte légitime, distinguez spéculateurs et particuliers et proposez une règle ciblée.'),
          }],
          [0, 'Mais comment vérifier ces plafonds ? Les propriétaires vont tricher !', 'But how do you enforce those caps? Owners will cheat!'],
          [1, {
            options: [
              'Justement, l’enregistrement obligatoire sur une plateforme municipale bloque automatiquement l’annonce une fois le plafond atteint : c’est plus efficace qu’une interdiction totale qui pousse vers le caché.',
              'Ce n’est pas mon problème, la mairie n’a qu’à payer plus d’inspecteurs.',
              'Peut-être qu’ils tricheront un peu, mais ce n’est pas très grave.',
            ],
            explain: b('Rebut directly with a realistic mechanism (automatic platform cap) and turn the tables (blanket bans drive underground rentals).', 'Répondez par un mécanisme concret (blocage automatique) en montrant le risque d’une interdiction totale.'),
          }],
        ],
      ),
    ],
    [
      b('Follow Accept → Pivot → Outweigh so your rebuttal feels fair and authoritative.', 'Suivez l’ordre Reconnaître → Pivoter → Dépasser pour convaincre sans agressivité.'),
      b('Use Bien que + subjunctive and On pourrait objecter que… / Il n’en demeure pas moins que… naturally.', 'Alternez Bien que + subjonctif et Il n’en demeure pas moins que… avec aisance.'),
      b('Bound every concession strictly so you never undermine your own thesis.', 'Limitez toujours la portée de la concession afin de préserver la force de votre thèse.'),
    ],
    [
      ['il n’en demeure pas moins que', b('the fact remains that', 'malgré tout, il reste vrai que')],
      ['un effet pervers', b('an unintended backlash', 'conséquence négative contraire au but')],
      ['cibler les abus', b('to target abuses', 'agir uniquement contre les excès')],
      ['c’est oublier que', b('that overlooks the fact that', 'cela néglige un élément essentiel')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef2-b2-lettre-220-mots', 'tef2-b2-lettre-220-mots-fr'],
    b('Capstone: 220-word persuasive reader letter', 'Défi final : lettre persuasive de 220 mots'),
    b('Assemble a full, polished 210–255 word TEF Section B reader letter with three pillars, rebuttal, and formal close.', 'Assembler une lettre complète et convaincante de 210 à 255 mots avec trois arguments, réfutation et clôture soignée.'),
    [
      b('Balance introduction, three body pillars, counter-rebuttal, and concluding proposal', 'Équilibrer introduction, trois paragraphes argumentés, réfutation et proposition finale'),
      b('Maintain consistent formal press register from opening salutation to signature', 'Tenir un registre soutenu homogène de l’appel à la signature'),
      b('Produce and self-check a complete 210–255 word TEF Section B reader letter', 'Produire et vérifier une lettre complète de section B entre 210 et 255 mots'),
    ],
    13,
    [
      exam(
        b('Word-budget map for a winning 230-word TEF Section B letter', 'Répartition idéale d’une lettre de 230 mots en section B'),
        b(
          'Hit **215–250 words** cleanly without rushing or trailing off:\n• **Greeting + Hook + Stance**: ~35 words\n• **Argument 1 + concrete example**: ~45 words\n• **Argument 2 + concrete example**: ~45 words\n• **Argument 3**: ~35 words\n• **Concession + Counter-rebuttal**: ~40 words\n• **Concrete policy fix + Formal closing**: ~30 words',
          'Atteignez **215 à 250 mots** avec régularité grâce à ce découpage :\n• **Appel + Accroche + Thèse** : ~35 mots\n• **Argument 1 + exemple concret** : ~45 mots\n• **Argument 2 + exemple concret** : ~45 mots\n• **Argument 3** : ~35 mots\n• **Concession + Réfutation** : ~40 mots\n• **Proposition finale + Politesse** : ~30 mots',
        ),
      ),
      doc(
        PROMPT_RENTALS,
        b('Checking task completion: what must your reader letter accomplish?', 'Vérification du sujet : que doit impérativement accomplir votre lettre ?'),
        [
          b('Take a clear stance on banning short-term rentals, develop at least 3 arguments with examples, include a rebuttal, use letter form, and exceed 200 words.', 'Prendre une position claire sur l’interdiction des meublés, développer 3 arguments illustrés, intégrer une réfutation, respecter la forme épistolaire et dépasser 200 mots.'),
          b('Tell a personal story in the past tense about a holiday in Montreal.', 'Raconter au passé une mésaventure personnelle lors de vacances à Montréal.'),
          b('Explain neutrally what the journalist thinks without giving your opinion.', 'Résumer uniquement l’avis du journal sans donner de position personnelle.'),
          b('Write an informal message under 100 words using tu.', 'Rédiger un court billet familier de moins de 100 mots en tutoyant le lecteur.'),
        ],
        {
          explain: b('TEF Section B tests persuasive, structured argumentation (>200 words) formatted as a formal reader letter.', 'La section B évalue une prise de position argumentée et structurée (>200 mots) sous forme de lettre au journal.'),
        },
      ),
      flash(
        b('Letter framing & closing formulas', 'Formules d’encadrement de lettre formelle'),
        [
          ['Je souhaite réagir à votre récent dossier…', b('I wish to respond to your recent feature…', 'Entrée dynamique citant l’article')],
          ['En somme, plutôt que de…', b('In short, rather than…', 'Transition vers la solution finale')],
          ['Il serait plus judicieux de…', b('It would be wiser to…', 'Proposition constructive au conditionnel')],
          ['Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', b('Yours faithfully (formal newspaper closing)', 'Formule de politesse finale formelle')],
        ],
      ),
      mc(
        P.best,
        [
          'Plutôt que d’imposer une interdiction brutale, les municipalités gagneraient à instaurer un numéro d’enregistrement obligatoire plafonné à cent vingt nuits par an.',
          'En conclusion, j’espère que les politiciens vont réfléchir à ce sujet très grave rapidement.',
          'Voilà mes trois arguments contre votre journal, merci beaucoup de lire ma longue lettre.',
          'Finalement, chacun fait ce qu’il veut avec son propre appartement dans sa ville.',
        ],
        {
          fr: 'Quelle phrase de conclusion offre une solution concrète et crédible avant la formule finale ?',
          explain: b('Concrete actionable policy (numéro d’enregistrement, plafond à 120 nuits) shows genuine B2 maturity.', 'Une proposition concrète et mesurée achève la lettre avec beaucoup plus de force qu’un vœu vague.'),
        },
      ),
      sort(
        b('Match each element to its spot in the Section B letter.', 'Placez chaque élément dans la bonne partie de la lettre.'),
        [b('Opening', 'Ouverture'), b('Body & Rebuttal', 'Corps et réfutation'), b('Closing', 'Conclusion')],
        [
          ['Réagir vivement à votre article publié mardi dernier', 0],
          ['Toutefois, assimiler un particulier occasionnel à une société immobilière est injuste', 1],
          ['Dans mon propre immeuble, trois familles comptent sur ce revenu estival', 1],
          ['Instaurer une taxe ciblée sur les multipropriétaires plutôt qu’une interdiction', 2],
          ['Veuillez agréer, Madame, Monsieur, mes salutations distinguées', 2],
        ],
      ),
      gap(
        P.completeText,
        'En troisième lieu, une offre diversifiée d’hébergement évite la saturation hôtelière lors des grands événements. ___ que certains abus exigent des sanctions fermes, il serait donc plus ___ de cibler les logements dédiés toute l’année au tourisme que de ___ l’ensemble des habitants.',
        [['Bien'], ['judicieux'], ['pénaliser']],
        {
          choices: [
            ['Bien', 'Malgré', 'Puisque'],
            ['judicieux', 'interdit', 'facile'],
            ['pénaliser', 'aider', 'louer'],
          ],
          explain: b('Bien que + subjunctive (exigent); il serait plus judicieux de (wiser to); pénaliser (penalise).', 'On retrouve : Bien que + subjonctif, il serait plus judicieux de, et pénaliser.'),
        },
      ),
      ord(
        P.order,
        'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
        {
          tr: b('Please accept, Madam/Sir, the expression of my distinguished regards.', 'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.'),
          extra: ['merci'],
          explain: b('Veuillez agréer, + Madame, Monsieur, + l’expression de mes salutations distinguées.', 'Formule épistolaire standard et sans faute pour conclure une lettre au journal.'),
        },
      ),
      write(
        b('Capstone: Write the full 210–255 word TEF Section B reader letter', 'Défi final : lettre complète de section B (210–255 mots)'),
        b('Write a complete formal letter to the editor (210–255 words) responding to PROMPT_RENTALS (should short-term tourist rentals be banned entirely year-round?). Include: polite greeting & stance, three distinct arguments with concrete examples, one fair concession + counter-rebuttal, a realistic policy proposal, and formal closing.', 'Rédigez une lettre formelle complète au journal (210–255 mots) en réponse au sujet sur l’interdiction totale des meublés touristiques : appel et position claire, trois arguments distincts illustrés d’exemples concrets, une concession suivie d’une réfutation, une proposition réaliste et la formule finale.'),
        210,
        255,
        [
          b('Formal letter greeting, article hook, and clear nuanced stance', 'Appel formel, référence à l’article et position nuancée'),
          b('Three non-overlapping arguments supported by concrete examples', 'Trois arguments distincts étayés par des exemples concrets'),
          b('Fair concession + rebuttal + policy fix within 210–255 words', 'Concession loyale, réfutation, proposition concrète et 210–255 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article proposant d’interdire totalement les locations meublées de courte durée dans nos centres-villes pose une question légitime. Si la crise du logement appelle des réponses fermes, une prohibition absolue me paraît pourtant contre-productive.\n\nTout d’abord, il convient de distinguer les investisseurs commerciaux des habitants ordinaires. Dans mon immeuble, par exemple, deux jeunes familles louent leur appartement quinze jours en août pendant leurs vacances afin de boucler leur budget annuel, sans retirer aucun bien du marché locatif.\n\nEnsuite, ces hébergements soutiennent la diversité économique locale. Lors de festivals ou de congrès, les hôtels affichent vite complet ; accueillir des visiteurs chez l’habitant fait alors travailler les boulangeries, cafés et librairies de quartier.\n\nEnfin, une interdiction radicale encouragerait inévitablement un marché parallèle de sous-locations non déclarées, bien plus difficile à contrôler pour les inspecteurs municipaux.\n\nCertes, il est indéniable que l’achat d’immeubles entiers pour le seul tourisme chasse les résidents permanents et fragilise les écoles de quartier. Toutefois, ce glissement résulte d’un manque d’encadrement, non de l’hébergement occasionnel lui-même.\n\nPlutôt que de tout fermer, la ville gagnerait à imposer un enregistrement numérique bloquant automatiquement chaque logement au-delà de quatre-vingt-dix nuits par an. Réguler les excès protège mieux les habitants qu’une interdiction aveugle.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nNadia Benali',
        {
          phrases: ['Si la crise du logement appelle…', 'Tout d’abord, il convient de distinguer…', 'Certes, il est indéniable que…', 'Plutôt que de tout fermer…'],
        },
      ),
    ],
    [
      b('Verify your final letter hits 215–250 words so you stay safely above the 200-word requirement.', 'Vérifiez que votre texte dépasse nettement les 200 mots (idéal : 215–250 mots).'),
      b('Check every paragraph plays a clear role: opening, 3 pillars, concession-rebuttal, and proposal.', 'Contrôlez l’architecture : ouverture, 3 arguments, concession-réfutation et proposition finale.'),
      b('Keep formal salutations exact at both ends: Madame, Monsieur, … salutations distinguées.', 'Soignez l’encadrement épistolaire du début jusqu’à la formule de politesse finale.'),
    ],
    [
      ['boucler son budget', b('to make ends meet / balance a budget', 'équilibrer ses dépenses et revenus')],
      ['afficher complet', b('to be fully booked', 'n’avoir plus aucune place libre')],
      ['une interdiction aveugle', b('a blanket / indiscriminate ban', 'interdiction sans distinction des cas')],
      ['un glissement', b('a gradual shift / drift', 'évolution progressive préoccupante')],
    ],
  ),
];

export default lessons;

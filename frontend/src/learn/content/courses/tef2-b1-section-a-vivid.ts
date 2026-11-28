import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF Expression Écrite Section A, you continue an unfinished news brief (*fait divers*) naturally and vividly. At B1 level, stand out by controlling passé composé vs imparfait shifts, using crisp temporal transitions, weaving in sensory details and short dialogue, and closing with a sharp twist.',
    'En section A de l’expression écrite du TEF, vous devez poursuivre avec naturel et relief un début de fait divers. Au niveau B1, démarquez-vous par l’alternance exacte entre passé composé et imparfait, des transitions nettes, des détails sensoriels, une réplique brève et une chute réussie.',
  ),
  outcomes: [
    b('Separate scene-setting imparfait from sudden passé composé events and prior plus-que-parfait', 'Alterner avec justesse imparfait de décor, passé composé d’action et plus-que-parfait'),
    b('Replace flat « et puis » chains with vivid B1 temporal transitions', 'Remplacer les suites en « et puis » par des marqueurs temporels B1 variés'),
    b('Add sensory verbs and short direct dialogue to bring a press brief alive', 'Enrichir le récit par des détails sensoriels et une réplique brève au discours direct'),
    b('Write a complete 95–135 word TEF Section A continuation with a satisfying ending', 'Rédiger une suite de fait divers complète (95–135 mots) avec chute nette'),
  ],
};

const NEWS_LEAD: Doc = {
  look: 'article',
  title: b('Brève locale – Mystère à la gare de Lyon', 'Brève locale – Mystère à la gare'),
  text: 'Hier matin, vers 7 h 45, alors que les voyageurs se pressaient devant les panneaux d’affichage dans un brouhaha habituel, une vieille valise en cuir posée contre un pilier s’est mise à vibrer doucement. Intriguée, une employée s’est approchée et a entendu un léger grattement à l’intérieur…',
};

const C = 'tef2-b1-section-a-vivid';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef2-b1-tense-architecture', 'tef2-b1-temps-du-fait-divers'],
    b('Passé composé, imparfait & plus-que-parfait', 'Architecture des temps du fait divers'),
    b('Control background mood, sudden actions, and earlier backstory cleanly in every sentence of Section A.', 'Maîtriser décor à l’imparfait, action soudaine au passé composé et antériorité au plus-que-parfait.'),
    [
      b('Use imparfait for weather, crowds, atmosphere, and ongoing states', 'Réserver l’imparfait au décor, à la météo, à la foule et aux états'),
      b('Use passé composé for actions that move the incident forward', 'Employer le passé composé pour chaque événement qui fait avancer le récit'),
      b('Insert plus-que-parfait to explain what had happened beforehand', 'Glisser un plus-que-parfait pour éclairer ce qui s’était produit avant'),
    ],
    13,
    [
      exam(
        b('How TEF Section A evaluates storytelling', 'Comment le TEF évalue la section A écrite'),
        b(
          'In TEF Expression Écrite Section A (80 words minimum; aim for **100–130 words**), you receive the opening two lines of a **fait divers** ending in `…` and must continue the story in the same **journalistic past tone**. Examiners reward two things above all: **consistent past-tense control** (imparfait / passé composé / plus-que-parfait) and **vivid coherence** with the lead.',
          'En section A du TEF (80 mots minimum ; visez **100 à 130 mots**), vous recevez le début d’un **fait divers** terminé par `…` et devez écrire la suite dans le même **ton journalistique au passé**. Le jury évalue en priorité : la **maîtrise des temps du passé** (imparfait / passé composé / plus-que-parfait) et la **cohérence vivante** avec l’amorce.',
        ),
      ),
      card(
        b('Three past tenses working as a camera crew', 'Trois temps du passé comme une caméra'),
        b(
          'Think of each tense as a camera lens:\n• **Imparfait** = the wide background (*Il neigeait dehors, les clients buvaient leur café*).\n• **Passé composé** = the action cuts (*Soudain, la porte s’est ouverte et un chien est entré*).\n• **Plus-que-parfait** = the flashback clue (*Son collier portait l’adresse d’une boulangerie où il avait disparu la veille*).',
          'Voyez chaque temps comme un plan de caméra :\n• **Imparfait** = le décor large (*Il pleuvait dehors, les clients lisaient tranquillement*).\n• **Passé composé** = les actions nettes (*Soudain, la porte s’est ouverte et un chien a bondi*).\n• **Plus-que-parfait** = l’indice antérieur (*Il avait échappé à son maître quelques minutes plus tôt*).',
        ),
      ),
      flash(
        b('Key past-tense story verbs', 'Verbes clés du récit au passé'),
        [
          ['apercevoir (j’ai aperçu)', b('to catch sight of / spot', 'voir soudain quelque chose ou quelqu’un')],
          ['survenir (il est survenu)', b('to occur unexpectedly', 'arriver brusquement (auxiliaire être)')],
          ['s’empresser de', b('to hasten / rush to', 'se dépêcher de faire quelque chose')],
          ['s’avérer (il s’est avéré que)', b('to turn out that', 'se révéler vrai finalement')],
          ['avoir disparu', b('to have disappeared (plus-que-parfait)', 'action passée antérieure au récit')],
        ],
      ),
      conj(
        'apercevoir',
        b('passé composé', 'passé composé'),
        [
          ['j’', 'ai aperçu'],
          ['tu', 'as aperçu'],
          ['il / elle', 'a aperçu'],
          ['nous', 'avons aperçu'],
          ['vous', 'avez aperçu'],
          ['ils / elles', 'ont aperçu'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate apercevoir in the passé composé (participle: aperçu).', 'Conjuguez apercevoir au passé composé (participe passé : aperçu).'),
          explain: b('apercevoir takes avoir + aperçu (with ç before u). Do not confuse with s’apercevoir de, which takes être!', 'Apercevoir se conjugue avec avoir + aperçu (cédille devant u).'),
        },
      ),
      mc(
        P.best,
        [
          'Pendant que les agents cherchaient le propriétaire, un petit chat roux a sauté hors de la valise entrouverte.',
          'Pendant que les agents ont cherché le propriétaire, un petit chat roux sautait hors de la valise.',
          'Alors les agents cherchent le propriétaire et un petit chat roux sautera hors de la valise.',
          'Quand les agents cherchèrent le propriétaire, le chat avait sauté déjà pendant des heures.',
        ],
        {
          fr: 'Quelle phrase articule justement l’arrière-plan (imparfait) et l’événement soudain (passé composé) ?',
          explain: b('Ongoing search = imparfait (cherchaient); sudden leap = passé composé (a sauté).', 'L’action en cours prend l’imparfait (cherchaient) et l’irruption prend le passé composé (a sauté).'),
        },
      ),
      sort(
        b('Which tense fits each storytelling job in Section A?', 'Quel temps correspond à chaque rôle dans le récit ?'),
        [b('Imparfait (scene/mood)', 'Imparfait (décor/état)'), b('Passé composé (event)', 'Passé composé (événement)'), b('Plus-que-parfait (beforehand)', 'Plus-que-parfait (antériorité)')],
        [
          ['Une pluie fine tombait sur le quai désert.', 0],
          ['L’agent a ouvert prudemment la fermeture éclair.', 1],
          ['L’animal s’était caché dans le bagage avant le départ.', 2],
          ['Plusieurs passagers observaient la scène en silence.', 0],
          ['Un vétérinaire est arrivé vingt minutes plus tard.', 1],
          ['Personne n’avait remarqué son absence à la maison.', 2],
        ],
      ),
      gap(
        P.completeText,
        'La foule ___ stupéfaite lorsque le couvercle ___ ; le chaton ___ dans le sac pendant que sa maîtresse préparait ses affaires.',
        [['était'], ['s’est ouvert'], ['s’était glissé']],
        {
          choices: [
            ['était', 'a été', 'fut'],
            ['s’est ouvert', 'ouvrait', 'avait ouvert'],
            ['s’était glissé', 'se glisse', 'glissera'],
          ],
          explain: b('était (ongoing state) → s’est ouvert (sudden event) → s’était glissé (earlier action before departure).', 'État (était) → événement brusque (s’est ouvert) → action antérieure (s’était glissé).'),
        },
      ),
      ord(
        P.order,
        'Le chaton s’était glissé dans la valise avant le départ du train.',
        {
          tr: b('The kitten had slipped into the suitcase before the train’s departure.', 'Le chaton s’était glissé dans la valise avant le départ du train.'),
          extra: ['pendant'],
          explain: b('Le chaton s’était glissé + dans la valise + avant le départ du train.', 'Plus-que-parfait pronominal avec être : s’était glissé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le brouhaha', b('background hum / hubbub', 'bruit confus d’une foule')],
          ['un grattement', b('a scratching sound', 'léger bruit d’ongles ou de griffes')],
          ['entrouvert', b('ajar / slightly open', 'à moitié ouvert')],
          ['stupéfait', b('astonished / stunned', 'très surpris')],
        ],
      ),
    ],
    [
      b('Use imparfait for atmosphere/ongoing actions and passé composé for each concrete plot beat.', 'Réservez l’imparfait au décor et aux actions en cours, le passé composé aux événements clés.'),
      b('Add one plus-que-parfait clause (s’était caché, avait oublié) to give your story depth and logic.', 'Intégrez au moins un plus-que-parfait (s’était caché, avait oublié) pour expliquer la cause.'),
      b('Keep the story strictly in past tenses — never slip into present-tense narration mid-story!', 'Restez fidèle aux temps du passé sans basculer au présent au milieu du récit !'),
    ],
    [
      ['apercevoir', b('to spot / catch sight of', 'voir soudainement')],
      ['s’avérer', b('to turn out to be', 'se révéler après vérification')],
      ['le brouhaha', b('hubbub / background chatter', 'bruit continu d’une foule')],
      ['entrouvert', b('slightly open / ajar', 'ouvert à peine')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef2-b1-transitions-et-details', 'tef2-b1-transitions-et-details-fr'],
    b('Crisp transitions, sensory detail & dialogue', 'Transitions nettes, détails et dialogue'),
    b('Bring your news brief to life with varied time transitions, concrete sensory verbs, and one natural spoken line.', 'Donner du rythme au fait divers grâce aux connecteurs de temps, aux sensations précises et à une brève citation.'),
    [
      b('Replace repetitive « et puis » with sharp B1 time connectors', 'Remplacer les « et puis » répétitifs par des transitions B1 précises'),
      b('Describe sounds, lighting, facial expressions, and quick reactions concretely', 'Rendre sons, gestes et réactions concrets avec des verbes précis'),
      b('Punctuate a brief line of direct speech properly inside a French press item', 'Insérer et ponctuer correctement une courte réplique au discours direct'),
    ],
    13,
    [
      tip(
        b('How to pace a lively 110-word Section A continuation', 'Rythmer une suite vivante de 110 mots en section A'),
        b(
          'Structure your continuation in **three brisk beats**:\n1. **Immediate reaction** (*Sans hésiter / Aussitôt, l’employée a…*)\n2. **Turning point + one short spoken quote** (*À la surprise générale, … « … », s’est exclamée une passante.*)\n3. **Resolution & punchy ending** (*Quelques heures plus tard, tout est rentré dans l’ordre.*)\nOne well-placed quote with French **guillemets « … »** adds huge naturalness without eating up words.',
          'Découpez votre suite en **trois temps vifs** :\n1. **Réaction immédiate** (*Sans hésiter / Aussitôt, l’employée a…*)\n2. **Rebondissement + une brève citation** (*À la surprise générale, … « … », s’est exclamée une passante.*)\n3. **Dénouement net** (*Quelques heures plus tard, l’animal retrouvait sa famille.*)\nUne courte réplique entre **guillemets « … »** donne aussitôt de la vie au récit.',
        ),
      ),
      trap(
        b('Beware flat connectors and generic adjectives!', 'Évitez connecteurs plats et adjectifs banals !'),
        b(
          'Sticking *et puis… et après… et ensuite…* or repeating *grand / petit / content* caps a story at A2. Swap *content* for **soulagé / ravi**, *surpris* for **médusé / stupéfait**, and *dit-il* for **s’est-il exclamé / a-t-il confié**.',
          'Enchaîner *et puis… et après…* ou répéter *grand / petit / content* maintient le texte au niveau A2. Remplacez *content* par **soulagé / ravi**, *surpris* par **médusé**, et *a dit* par **s’est exclamé / a confié**.',
        ),
      ),
      flash(
        b('Transitions & dialogue verbs for B1 narratives', 'Transitions et verbes de parole B1'),
        [
          ['Sans perdre une seconde', b('Without losing a second', 'Immédiatement, sans hésiter')],
          ['À la stupeur générale', b('To everyone’s amazement', 'Sous les regards très surpris de tous')],
          ['s’exclamer / s’écrier', b('to exclaim / cry out', 'parler fort sous le coup de l’émotion')],
          ['pousser un soupir de soulagement', b('to breathe a sigh of relief', 'se détendre après une peur')],
          ['finalement / fort heureusement', b('finally / fortunately', 'par chance, au terme du récit')],
        ],
      ),
      doc(
        NEWS_LEAD,
        b('Which first sentence picks up smoothly from NEWS_LEAD (« …et a entendu un léger grattement à l’intérieur… »)?', 'Quelle première phrase reprend avec le plus de naturel la suite exacte de l’amorce ?'),
        [
          b('Sans hésiter, elle a appelé un agent de sécurité qui a prudemment desserré les sangles du bagage.', 'Sans hésiter, elle a appelé un agent de sécurité qui a prudemment desserré les sangles du bagage.'),
          b('Elle s’appelle Marie, elle travaille à la gare depuis cinq ans et elle aime beaucoup les animaux.', 'Elle s’appelle Marie, elle travaille à la gare depuis cinq ans et elle aime beaucoup les animaux.'),
          b('Et puis après le bruit, tout le monde est rentré chez soi pour dîner tranquillement.', 'Et puis après le bruit, tout le monde est rentré chez soi pour dîner tranquillement.'),
          b('Donc la gare de Lyon est une très grande gare avec beaucoup de trains chaque matin.', 'Donc la gare de Lyon est une très grande gare avec beaucoup de trains chaque matin.'),
        ],
        {
          explain: b('It picks up right at the scratching sound, moves the action forward immediately, and keeps the press tone.', 'Elle reprend exactement sur le bruit de grattement et lance l’action dans le ton du fait divers.'),
        },
      ),
      mc(
        P.best,
        [
          '« Mais c’est mon chaton Filou ! », s’est écriée une passagère en accourant vers le comptoir.',
          'Une passagère a dit : Mais c’est mon chaton Filou quand elle a couru vers le comptoir.',
          '« Mais c’est mon chaton Filou ! » elle a parlé très fort à tout le monde.',
          'Une passagère a exclamé que son chaton Filou était dans le sac !',
        ],
        {
          fr: 'Quelle réplique insère le discours direct de façon exacte et vivante ?',
          explain: b('French uses « … », followed by inverted reporting verb (s’est écriée une passagère) and a participle (en accourant).', 'Les guillemets français encadrent la phrase, suivis du verbe de parole inversé (s’est écriée une passagère).'),
        },
      ),
      gap(
        P.completeText,
        '___ perdre une seconde, le chef de quai a écarté les curieux. À la ___ générale, un minuscule museau rose a pointé hors du cuir, tandis que les voyageurs ___ un soupir de soulagement.',
        [['Sans'], ['stupeur'], ['poussaient']],
        {
          choices: [
            ['Sans', 'Avec', 'Malgré'],
            ['stupeur', 'joie', 'colère'],
            ['poussaient', 'jetaient', 'faisaient'],
          ],
          explain: b('Sans perdre une seconde; à la stupeur générale; pousser un soupir de soulagement (imparfait background reaction).', 'On dit : Sans perdre une seconde, à la stupeur générale, et pousser un soupir de soulagement.'),
        },
      ),
      pairs(
        P.match,
        [
          ['à l’aide de', b('with the help of / using', 'en se servant de')],
          ['en un clin d’œil', b('in the blink of an eye', 'très rapidement')],
          ['éclater de rire', b('to burst out laughing', 'se mettre à rire soudain')],
          ['une vive émotion', b('strong emotion / stir', 'émotion intense partagée')],
        ],
      ),
      ord(
        P.order,
        'Fort heureusement, le propriétaire du sac a été retrouvé en un clin d’œil.',
        {
          tr: b('Fortunately, the bag’s owner was found in the blink of an eye.', 'Fort heureusement, le propriétaire du sac a été retrouvé en un clin d’œil.'),
          extra: ['puis'],
          explain: b('Fort heureusement, + le propriétaire du sac + a été retrouvé + en un clin d’œil.', 'Adverbe d’ouverture + passif au passé composé + locution expressive.'),
        },
      ),
    ],
    [
      b('Use crisp transitions (Sans hésiter, À la stupeur générale, Quelques minutes plus tard) instead of « et puis ».', 'Remplacez « et puis » par des transitions vives (Sans hésiter, À la stupeur générale…).'),
      b('Drop one short direct quote inside « … », + inverted verb (s’est-il écrié) for instant energy.', 'Insérez une brève citation entre « … » suivie du verbe inversé (s’est-il écrié).'),
      b('Upgrade plain adjectives and verbs with sensory precision (museau rose, pousser un soupir, éclater de rire).', 'Enrichissez le récit par des détails sensoriels et des expressions imagées précises.'),
    ],
    [
      ['s’écrier', b('to cry out / exclaim', 'parler fort avec émotion')],
      ['à la stupeur générale', b('to everyone’s astonishment', 'devant l’étonnement général')],
      ['en un clin d’œil', b('in the blink of an eye', 'très vite')],
      ['pousser un soupir', b('to heave a sigh', 'souffler longuement')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef2-b1-news-brief-capstone', 'tef2-b1-suite-fait-divers-finale'],
    b('Continuing a news brief (Capstone)', 'Poursuivre un fait divers : défi final'),
    b('Read an authentic TEF Section A press lead, plan a coherent twist, and write a vivid 95–135 word continuation.', 'Analyser une amorce de fait divers TEF, imaginer un rebondissement crédible et rédiger une suite vivante de 95 à 135 mots.'),
    [
      b('Pick a credible, journalistic ending rather than an unrealistic fantasy twist', 'Choisir un dénouement crédible de presse locale plutôt qu’une fin invraisemblable'),
      b('Combine tense shifts, witness reactions, and a clean concluding line smoothly', 'Assembler temps du passé, réactions de témoins et chute journalistique'),
      b('Produce a complete 95–135 word TEF Section A news continuation', 'Rédiger une suite complète de section A entre 95 et 135 mots'),
    ],
    13,
    [
      exam(
        b('Keeping your continuation credible & journalistic', 'Garder une suite crédible et fidèle au fait divers'),
        b(
          'In TEF Section A, examiners deduct points if your story suddenly turns into science fiction or forgets an object mentioned in the prompt. If the lead mentions **a locked wooden box in an old Montreal metro locker** or **an open bakery van by the canal**, bring that exact detail back in your ending!',
          'En section A du TEF, le correcteur pénalise les récits qui basculent dans l’invraisemblable ou oublient un élément de l’amorce. Si le début mentionne **un coffret en bois** ou **une camionnette de boulanger**, réutilisez cet élément dans votre chute !',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Brève – Vieux-Port de Montréal', 'Brève – Découverte sur les quais du Vieux-Port'),
          text: 'Samedi en fin d’après-midi, alors qu’un vent glacial balayait la promenade du Vieux-Port, Marc-Antoine, promeneur régulier, a aperçu une petite boîte métallique coincée entre deux rochers, juste au bord de l’eau. Intrigué par une étiquette jaunie collée sur le couvercle, il s’est penché pour la ramasser…',
        },
        b('Which storyline fits a believable B1 local-news brief best?', 'Quel scénario convient le mieux à un vrai fait divers local B1 ?'),
        [
          b('The box held 40-year-old family photos and a school medal; thanks to the faded address, Marc-Antoine returned it to a grateful retiree.', 'La boîte renfermait d’anciennes photos de famille et une médaille ; grâce à l’adresse effacée, Marc-Antoine l’a rendue à une retraitée émue.'),
          b('Marc-Antoine opened the box, found a magic ring, and flew back home over the St. Lawrence River.', 'En ouvrant la boîte, Marc-Antoine a trouvé une bague magique et s’est envolé au-dessus du fleuve.'),
          b('Marc-Antoine threw the box back into the water because it was too cold outside.', 'Marc-Antoine a rejeté la boîte à l’eau parce qu’il faisait trop froid dehors.'),
          b('He forgot the box and went to buy bread at the supermarket across the street.', 'Il a oublié la boîte et est allé acheter du pain au supermarché d’en face.'),
        ],
        {
          explain: b('Realistic local press briefs love human-interest finds (old photos, reunited owners, local emotion).', 'Les faits divers locaux privilégient l’émotion humaine, une enquête simple et des retrouvailles crédibles.'),
        },
      ),
      flash(
        b('Press-brief closing & resolution vocabulary', 'Lexique du dénouement journalistique'),
        [
          ['renfermer (une boîte renfermait)', b('to hold / contain inside', 'contenir à l’intérieur')],
          ['envelopper dans', b('to wrap inside', 'protéger en entourant de papier ou tissu')],
          ['retrouver la trace de', b('to track down / trace someone', 'réussir à retrouver quelqu’un')],
          ['ému(e) aux larmes', b('moved to tears', 'très touché par l’émotion')],
          ['une scène insolite', b('an unusual / quirky scene', 'scène étonnante et peu ordinaire')],
        ],
      ),
      mc(
        P.best,
        [
          'Après quelques recherches sur les registres du quartier, le promeneur a finalement retrouvé la trace de la propriétaire, âgée de quatre-vingt-deux ans.',
          'Alors Marc-Antoine a cherché un peu partout et il a trouvé une vieille dame très contente.',
          'Par hasard, sa voisine passait juste là et lui a dit que c’était son trésor.',
          'Puis la police est venue et a gardé la boîte pour toujours sans rien dire.',
        ],
        {
          fr: 'Quelle phrase conclut l’enquête de manière fluide et journalistique ?',
          explain: b('Concrete detail (registres du quartier, âgée de quatre-vingt-deux ans) + exact collocation (retrouver la trace de) reads like real local press.', 'Détail crédible et expression juste (« retrouver la trace de ») donnent un vrai ton de presse locale.'),
        },
      ),
      sort(
        b('Sort into Effective closing line or Weak / abrupt ending.', 'Classez : chute réussie ou fin plate / trop brusque.'),
        [b('Effective closing line', 'Chute réussie'), b('Weak / abrupt ending', 'Fin plate / trop brusque')],
        [
          ['« Je pensais ne jamais revoir ces souvenirs d’enfance », a-t-elle confié, émue aux larmes.', 0],
          ['Voilà, c’est la fin de mon histoire sur la boîte métallique.', 1],
          ['Une belle trouvaille qui prouve qu’il suffit parfois de baisser les yeux pour redonner le sourire à tout un quartier.', 0],
          ['Et puis il est rentré chez lui dormir parce qu’il était tard.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La boîte ___ une vieille montre et deux lettres jaunies qu’un étudiant y ___ quarante ans plus tôt. L’heureuse propriétaire s’est ___ reconnaissante envers l’honnête promeneur.',
        [['renfermait'], ['avait glissées'], ['montrée']],
        {
          choices: [
            ['renfermait', 'fermait', 'donnait'],
            ['avait glissées', 'glissait', 'a glissé'],
            ['montrée', 'vue', 'prise'],
          ],
          explain: b('renfermait (imparfait description) → avait glissées (plus-que-parfait with feminine plural agreement before que!) → s’est montrée (past agreement with propriétaire f.).', 'Imparfait descriptif (renfermait), plus-que-parfait accordé au féminin pluriel (avait glissées), puis s’est montrée.'),
        },
      ),
      dlg(
        b('Checking how a witness tells the story', 'Vérifier la voix d’un témoin dans l’article'),
        b('A local reporter calls Marc-Antoine to grab one vivid quote for the bottom of the brief.', 'Une journaliste locale appelle Marc-Antoine pour recueillir une courte citation vivante.'),
        [['Journaliste', 'f'], ['Marc-Antoine', 'm2']],
        [
          [0, 'Bonjour Marc-Antoine, qu’avez-vous ressenti au moment d’ouvrir ce petit coffret gelé ?', 'Hello Marc-Antoine, what did you feel when opening that frozen little box?'],
          [1, {
            options: [
              'Au début, mes mains tremblaient de froid, mais en voyant ces vieilles photos en noir et blanc, j’ai compris tout de suite que quelqu’un les cherchait encore.',
              'Rien de spécial, il faisait juste trop froid et j’ai voulu rentrer vite.',
              'Je crois que c’était un trésor très cher que je pouvais vendre.',
            ],
            explain: b('Sensory detail (mains tremblaient de froid, photos en noir et blanc) + human empathy makes an ideal press quote.', 'Détail sensoriel (mains tremblant de froid) et émotion juste font une excellente citation.'),
          }],
          [0, 'Et comment madame Gagnon a-t-elle réagi quand vous avez sonné chez elle ?', 'And how did Mrs. Gagnon react when you rang her doorbell?'],
          [1, {
            options: [
              'Elle est restée sans voix pendant deux secondes, puis elle m’a remercié avec un grand sourire ému.',
              'Elle a fermé la porte parce qu’elle ne me connaissait pas.',
              'Elle m’a donné cinquante dollars et elle est partie.',
            ],
            explain: b('« Rester sans voix » + warm human reaction wraps up a B1 press story smoothly.', '« Rester sans voix » et une réaction chaleureuse offrent une fin idéale.'),
          }],
        ],
      ),
      write(
        b('Capstone: Continue the Vieux-Port news brief (95–135 words)', 'Défi final : écrire la suite du fait divers du Vieux-Port (95–135 mots)'),
        b('Continue the Montreal Vieux-Port press lead (Marc-Antoine picks up the old metal box with a yellowed label between two rocks on a freezing Saturday afternoon). Write 95–135 words using passé composé/imparfait shifts, one plus-que-parfait backstory detail, crisp transitions, sensory detail, one short quote, and a warm closing.', 'Poursuivez la brève du Vieux-Port de Montréal (Marc-Antoine ramasse une boîte métallique à l’étiquette jaunie par un samedi glacial). Rédigez 95 à 135 mots en mêlant imparfait, passé composé, un plus-que-parfait, transitions nettes, détails sensoriels, une brève citation et une chute soignée.'),
        95,
        135,
        [
          b('Seamless pickup from « il s’est penché pour la ramasser » in past tenses', 'Reprise fluide dans le fil exact de l’amorce au passé'),
          b('Clear imparfait / passé composé / plus-que-parfait contrast', 'Alternance juste imparfait / passé composé / plus-que-parfait'),
          b('One short quote (« … ») + sensory detail + 95–135 words', 'Une courte réplique (« … »), détails sensoriels et 95–135 mots'),
        ],
        'Malgré ses doigts engourdis par le vent, il a réussi à dégager le coffret rouillé de la glace. Lorsqu’il l’a ouvert prudemment, une odeur de vieux papier s’en est échappée. À l’intérieur reposaient trois photographies jaunies et une montre gravée qu’un jeune marin avait probablement égarées des années plus tôt.\n\nSans perdre une seconde, Marc-Antoine a déchiffré un nom de rue encore lisible sur l’étiquette. Après quelques recherches auprès de la mairie de quartier, il a retrouvé la fille de ce marin, âgée de soixante-dix ans. « Je croyais ces souvenirs perdus à jamais dans le fleuve », a-t-elle confié, émue aux larmes, devant cette scène insolite survenue au cœur de l’hiver.',
        {
          phrases: ['Malgré ses doigts engourdis…', 'Sans perdre une seconde…', 'avait probablement égarées', 'a-t-elle confié'],
        },
      ),
    ],
    [
      b('Continue directly from the prompt’s final words without repeating the whole introduction.', 'Reprenez directement là où s’arrête l’amorce sans tout réécrire.'),
      b('Anchor your ending in an object or clue introduced in the lead.', 'Rattachez toujours le dénouement à un détail concret déjà présent dans l’amorce.'),
      b('Blend past tenses, sensory impressions, and one brief quote to hit 100–130 crisp words.', 'Alliez temps du passé, détails sensoriels et une brève citation en 100 à 130 mots.'),
    ],
    [
      ['engourdi(e)', b('numb (with cold)', 'raidi par le froid')],
      ['égarer', b('to misplace / lose', 'perdre par inadvertance')],
      ['retrouver la trace de', b('to track down', 'retrouver quelqu’un grâce à des indices')],
      ['insolite', b('unusual / unexpected', 'étonnant, hors du commun')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French cultural criticism rarely gives a blunt thumbs-up or thumbs-down. At B2 level, learn to catch nuanced verdicts, artistic praise hedged with sharp reserves, literary style judgments, and curatorial subtext in film, book, and exhibition reviews.',
    'La critique culturelle francophone juge rarement de façon tranchée. Au niveau B2, apprenez à repérer les verdicts nuancés, les éloges tempérés par une réserve précise, les jugements stylistiques et le sous-texte des critiques de cinéma, livres et expositions.',
  ),
  outcomes: [
    b('Decode cinema review terms like mise en scène, plan-séquence, and rythme inégal', 'Décoder le vocabulaire critique du cinéma : mise en scène, plan-séquence, rythme inégal'),
    b('Spot mixed verdicts hidden inside polite concessions (en dépit de, reste en demi-teinte)', 'Saisir les verdicts mitigés cachés sous des formules polies comme en demi-teinte'),
    b('Read literary reviews assessing prose tone, structure, and originality', 'Lire des critiques littéraires évaluant style, construction et originalité'),
    b('Understand exhibition reviews on scenography, curatorial choices, and artistic dialogue', 'Comprendre les critiques d’exposition sur la scénographie et le parti pris curatorial'),
  ],
};

const FILM_REVIEW: Doc = {
  look: 'article',
  title: b('Cinema review – Le Dernier Quai', 'Critique cinéma – Le Dernier Quai'),
  text: 'Troisième long-métrage de Claire Vasseur, Le Dernier Quai séduit d’emblée par sa mise en scène épurée et la justesse de ses deux interprètes principaux. La scène d’ouverture, tournée en un seul plan-séquence sur le port de Brest, installe une tension sourde remarquable.\n\nPourtant, passé le premier tiers, le récit s’essouffle : plusieurs dialogues explicatifs alourdissent le rythme et atténuent le mystère initial. En dépit d’une dernière demi-heure convenue, le film demeure attachant pour qui apprécie les drames intimistes à fleur de peau.',
};

const BOOK_REVIEW: Doc = {
  look: 'article',
  title: b('Book review – Les Heures grises', 'Critique littéraire – Les Heures grises'),
  text: 'Avec Les Heures grises, l’auteur signe un roman polyphonique d’une grande maîtrise formelle. Sa plume incisive croque sans concession une petite bourgeoisie de province prise entre nostalgie et déclassement, évitant avec brio les poncifs du genre.\n\nOn pourra toutefois regretter que le personnage du fils reste esquissé en demi-teinte, comme relégué à l’arrière-plan d’une fresque pourtant ambitieuse. Un livre exigeant, parfois âpre, mais dont l’écho persiste longtemps après la dernière page.',
};

const EXPO_REVIEW: Doc = {
  look: 'article',
  title: b('Exhibition review – Lumière et Acier', 'Critique d’exposition – Lumière et Acier'),
  text: 'Plutôt qu’une rétrospective chronologique classique, le musée propose un parcours thématique audacieux qui met en résonance les toiles industrielles des années 1920 et des installations vidéo contemporaines. Ce parti pris curatorial donne à voir la persistance d’un même questionnement sur le travail.\n\nSi la scénographie sobre sert admirablement les grands formats, les cartels parfois trop succincts laissent le visiteur néophyte un peu démuni face aux œuvres abstraites de la dernière salle.',
};

const C = 'rd-cinema-arts-magazines';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['film-reviews-and-implicit-verdicts', 'critiques-de-cinema-et-verdicts'],
    b('Film reviews & nuanced verdicts', 'Critiques de cinéma et verdicts nuancés'),
    b('Read French film reviews, decode craft praise, and catch structural reservations.', 'Lire une critique de film, reconnaître les éloges techniques et repérer les réserves sur le rythme.'),
    [
      b('Understand film craft vocabulary: long-métrage, mise en scène, plan-séquence', 'Maîtriser le lexique du cinéma : long-métrage, mise en scène, plan-séquence'),
      b('Spot structural criticism such as le récit s’essouffle and fin convenue', 'Repérer les reproches mesurés comme le récit s’essouffle ou fin convenue'),
      b('Evaluate the critic’s overall verdict despite a mixed middle section', 'Cerner le verdict final du critique malgré les réserves exprimées'),
    ],
    13,
    [
      card(
        b('How French film critics balance praise and doubt', 'L’art de la nuance dans la critique cinéma'),
        b(
          'A French review almost never calls a film “amazing” or “terrible”. Instead, paragraph 1 praises visual craft (**mise en scène épurée**, **justesse des interprètes**), while paragraph 2 introduces a structural flaw (**s’essouffler**, **alourdir le rythme**, **convenu** = predictable/clichéd) before ending with a qualified recommendation (**en dépit de… demeure attachant**).',
          'Une critique française évite le tout blanc ou tout noir. Elle salue d’abord le métier (**mise en scène épurée**, **justesse des interprètes**), puis relève une faiblesse (**s’essouffler**, **alourdir le rythme**, **convenu** = attendu), avant de conclure sur une recommandation nuancée (**en dépit de… demeure attachant**).',
        ),
        {
          ex: [
            ['La mise en scène épurée sert parfaitement le sujet.', 'The pared-back directing serves the subject well.'],
            ['Passé le premier tiers, l’intrigue s’essouffle.', 'Past the first third, the plot loses steam.'],
            ['La fin paraît convenue, mais le film reste touchant.', 'The ending feels predictable, yet the film stays moving.'],
          ],
        },
      ),
      doc(
        FILM_REVIEW,
        b('What does the critic admire most about the opening of Le Dernier Quai?', 'Qu’admire surtout le critique au début du Dernier Quai ?'),
        [
          b('The pared-back directing, actors’ accuracy, and single-take port opening', 'La mise en scène épurée, la justesse des acteurs et le plan-séquence d’ouverture'),
          b('Explanatory dialogues that clarify every mystery early on', 'Les dialogues explicatifs qui lèvent tout mystère dès le début'),
          b('The fast-paced action finale set in the last thirty minutes', 'Le dénouement très rythmé de la dernière demi-heure'),
          b('The rich orchestral score recorded in Brest', 'La musique orchestrale enregistrée au port de Brest'),
        ],
        {
          explain: b('Paragraph 1 praises « mise en scène épurée », « justesse de ses deux interprètes », and the opening « plan-séquence ».', 'Le premier paragraphe loue la mise en scène épurée, le jeu juste et le plan-séquence initial.'),
        },
      ),
      doc(
        FILM_REVIEW,
        b('Which weakness does the critic identify from the second third onward?', 'Quelle faiblesse le critique relève-t-il après le premier tiers ?'),
        [
          b('Overly explanatory lines slow the pace and the ending feels predictable.', 'Des dialogues explicatifs alourdissent le rythme et la fin semble convenue.'),
          b('The lead actors lack chemistry throughout the whole film.', 'Les deux acteurs principaux manquent totalement de justesse.'),
          b('The Brest harbour scene looks artificial and overly decorative.', 'La scène du port de Brest paraît artificielle et surchargée.'),
          b('The film is far too short to develop its intimate mood.', 'Le film est beaucoup trop court pour installer une atmosphère.'),
        ],
        {
          explain: b('« Le récit s’essouffle : plusieurs dialogues explicatifs alourdissent le rythme… dernière demi-heure convenue. »', 'Le critique pointe des dialogues explicatifs pesants et une fin convenue.'),
        },
      ),
      flash(
        b('Cinema criticism lexicon', 'Lexique de la critique film'),
        [
          ['un long-métrage', b('a feature film', 'film de durée standard')],
          ['la mise en scène', b('directing / staging', 'direction visuelle et jeu d’ensemble')],
          ['un plan-séquence', b('long uninterrupted tracking shot', 'prise continue sans montage')],
          ['s’essouffler', b('to lose momentum / run out of steam', 'perdre de son élan')],
          ['convenu', b('conventional / predictable', 'attendu, sans surprise')],
        ],
      ),
      sort(
        b('Sort each critical expression into Praise or Reservation.', 'Classez chaque expression critique : éloge ou réserve ?'),
        [b('Praise (Éloge)', 'Éloge'), b('Reservation (Réserve)', 'Réserve')],
        [
          ['Mise en scène épurée', 0],
          ['Justesse des interprètes', 0],
          ['Tension sourde remarquable', 0],
          ['Le récit s’essouffle', 1],
          ['Dialogues explicatifs qui alourdissent', 1],
          ['Dernière demi-heure convenue', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['d’emblée', b('right from the start', 'dès le premier instant')],
          ['épuré', b('pared-back / minimalist', 'sobre, sans surcharge')],
          ['en dépit de', b('in spite of / despite', 'malgré')],
          ['à fleur de peau', b('raw / emotionally exposed', 'très sensible et fragile')],
        ],
      ),
      gap(
        P.complete,
        'En ___ de dialogues trop explicatifs qui ___ le rythme, le film reste touchant.',
        [['dépit'], ['alourdissent']],
        {
          choices: [
            ['dépit', 'justesse', 'ouverture'],
            ['alourdissent', 'séduisent', 'installent'],
          ],
          explain: b('En dépit de = despite; alourdir le rythme = weigh down the pacing.', 'En dépit de introduit la concession ; alourdissent décrit l’effet sur le rythme.'),
        },
      ),
      mc(
        P.best,
        [
          'C’est une critique globalement favorable malgré des défauts de rythme et une fin prévisible.',
          'Le critique conseille d’éviter ce film raté du début à la fin.',
          'Le critique considère le film comme un chef-d’œuvre sans la moindre faiblesse.',
          'L’article porte uniquement sur un documentaire consacré au port de Brest.',
        ],
        {
          fr: 'Quel est le verdict global de cette critique du Dernier Quai ?',
          explain: b('« Demeure attachant » after noting real flaws = a warm, qualified positive review (roughly 3.5/5).', '« Demeure attachant » malgré de vraies réserves exprime un avis nuancé plutôt favorable.'),
        },
      ),
    ],
    [
      b('épuré = minimalist/clean; convenu = predictable/formulaic; s’essouffler = lose momentum.', 'épuré = sobre ; convenu = attendu ; s’essouffler = perdre son élan.'),
      b('En dépit de + noun phrases a classic B2 concession before the critic’s final verdict.', 'En dépit de + nom introduit une concession juste avant le jugement final.'),
      b('« Pour qui apprécie… » narrows the recommendation to a specific audience taste.', '« Pour qui apprécie… » cible le public auquel le film conviendra.'),
    ],
    [
      ['la mise en scène', b('directing / staging', 'art de diriger un film ou une pièce')],
      ['un plan-séquence', b('single continuous shot', 'plan filmé sans coupure')],
      ['s’essouffler', b('to lose steam', 'perdre de son souffle')],
      ['convenu', b('predictable / formulaic', 'trop classique, sans surprise')],
    ],
  ),

  lesson(
    C,
    2,
    ['literary-reviews-and-style-judgments', 'critiques-litteraires-et-jugements'],
    b('Literary reviews & style judgments', 'Critiques littéraires et style'),
    b('Interpret how French book magazines judge prose quality, characters, and clichés.', 'Interpréter les jugements des revues littéraires sur le style, les personnages et les poncifs.'),
    [
      b('Recognise literary praise such as plume incisive, avec brio, and récit polyphonique', 'Reconnaître les formules d’éloge : plume incisive, avec brio, récit polyphonique'),
      b('Spot gentle critiques like esquissé en demi-teinte and on pourra regretter', 'Repérer les reproches polis : esquissé en demi-teinte, on pourra regretter'),
      b('Understand social and tonal adjectives such as âpre and sans concession', 'Comprendre les adjectifs de ton comme âpre et sans concession'),
    ],
    13,
    [
      card(
        b('Reading French literary criticism', 'Lire la critique littéraire française'),
        b(
          'Book reviews in *Le Monde des livres* or *Télérama* evaluate **la plume** (the writer’s style/pen), **l’originalité** (avoiding **poncifs** = tired clichés), and character depth. Polite dissatisfaction often hides behind **« On pourra toutefois regretter que + subjunctive »** and **« en demi-teinte »** (muted / underdrawn).',
          'Les revues littéraires jugent **la plume** (le style), l’évitement des **poncifs** (clichés usés) et l’épaisseur des personnages. Un reproche poli se glisse souvent derrière **« On pourra toutefois regretter que + subjonctif »** et **« en demi-teinte »** (un peu fade ou inachevé).',
        ),
      ),
      doc(
        BOOK_REVIEW,
        b('How does the critic describe the author’s writing style in Les Heures grises?', 'Comment le critique qualifie-t-il l’écriture de l’auteur dans Les Heures grises ?'),
        [
          b('Sharp and uncompromising, skillfully avoiding clichés', 'Incisive et sans concession, évitant avec brio les clichés'),
          b('Lighthearted and full of nostalgic stereotypes', 'Légère et remplie de clichés nostalgiques'),
          b('Careless and poorly structured across voices', 'Négligée et mal construite entre les voix'),
          b('Overly gentle toward small-town elites', 'Très indulgente envers la petite bourgeoisie'),
        ],
        {
          explain: b('The text praises « une grande maîtrise formelle », « plume incisive », « sans concession », and « évitant avec brio les poncifs ».', 'La critique salue une plume incisive, sans concession et éloignée des poncifs.'),
        },
      ),
      doc(
        BOOK_REVIEW,
        b('What reservation does the critic express about the son’s character?', 'Quelle réserve le critique émet-il sur le personnage du fils ?'),
        [
          b('He feels somewhat underdrawn and pushed into the background.', 'Il reste un peu effacé, esquissé en demi-teinte à l’arrière-plan.'),
          b('He dominates the novel and overshadows every other voice.', 'Il occupe toute la place au détriment des autres voix.'),
          b('His dialogue is written in too harsh and brutal a tone.', 'Ses répliques sont écrites sur un ton beaucoup trop brutal.'),
          b('He only appears on the very last page of the book.', 'N’apparaît qu’à la toute dernière page du roman.'),
        ],
        {
          explain: b('« On pourra toutefois regretter que le personnage du fils reste esquissé en demi-teinte, comme relégué à l’arrière-plan. »', 'Le critique regrette qu’il reste esquissé en demi-teinte, à l’arrière-plan.'),
        },
      ),
      flash(
        b('Literary review vocabulary', 'Vocabulaire critique des livres'),
        [
          ['la plume', b('writer’s prose / style', 'manière d’écrire d’un auteur')],
          ['polyphonique', b('multi-voiced (several narrators)', 'qui fait entendre plusieurs voix')],
          ['un poncif', b('a trite cliché / trope', 'cliché usé, idée rebattue')],
          ['en demi-teinte', b('muted / half-drawn / lukewarm', 'peu marqué, nuancé à l’excès')],
          ['âpre', b('harsh / austere / uncompromising', 'rude, sans douceur artificielle')],
        ],
      ),
      pairs(
        P.match,
        [
          ['croquer', b('to sketch vividly (a character/milieu)', 'dépeindre en quelques traits vifs')],
          ['avec brio', b('brilliantly / with flair', 'avec beaucoup de talent')],
          ['sans concession', b('unflinching / uncompromising', 'sans complaisance')],
          ['relégué à l’arrière-plan', b('pushed into the background', 'laissé au second plan')],
        ],
      ),
      gap(
        P.complete,
        'On pourra ___ que ce personnage reste ___ en demi-teinte dans une fresque pourtant réussie.',
        [['regretter'], ['esquissé']],
        {
          choices: [
            ['regretter', 'croquer', 'éviter'],
            ['esquissé', 'incisif', 'exigeant'],
          ],
          explain: b('« On pourra regretter que… » is the classic polite critique; « esquissé » = sketched.', '« On pourra regretter que… » introduit la réserve ; « esquissé » signifie dessiné à grands traits.'),
        },
      ),
      trap(
        b('False friend alert: « exigeant » & « âpre »', 'Attention aux mots « exigeant » et « âpre »'),
        b(
          'In French book reviews, calling a novel **exigeant** (demanding) or **âpre** (austere/gritty) is usually a **compliment**, signalling depth rather than easy entertainment! By contrast, **un poncif** or **convenue** is always negative.',
          'En critique littéraire, dire qu’un roman est **exigeant** ou **âpre** est souvent un **compliment** qui salue la profondeur de l’œuvre ! À l’inverse, **poncif** ou **convenu** restent nettement péjoratifs.',
        ),
      ),
      ord(
        P.order,
        'L’auteur évite avec brio les poncifs du roman provincial.',
        {
          tr: 'The author brilliantly avoids the clichés of the provincial novel.',
          extra: ['esquissé'],
          explain: b('L’auteur + évite avec brio + les poncifs du roman provincial.', 'L’auteur + évite avec brio + les poncifs du roman provincial.'),
        },
      ),
    ],
    [
      b('la plume = writing style; un poncif = tired cliché; croquer = vividly sketch.', 'la plume = style ; un poncif = cliché usé ; croquer = brosser un portrait vif.'),
      b('« On pourra toutefois regretter que + subjonctif » softens a clear criticism.', '« On pourra toutefois regretter que + subjonctif » polit une critique précise.'),
      b('exigeant and âpre often praise serious depth, whereas en demi-teinte marks underdevelopment.', 'exigeant et âpre saluent souvent la force, tandis qu’en demi-teinte signale un manque de relief.'),
    ],
    [
      ['un poncif', b('a tired cliché', 'lieu commun très usé')],
      ['la plume', b('writing style', 'style d’un écrivain')],
      ['en demi-teinte', b('half-toned / muted', 'manquant de force ou d’éclat')],
      ['âpre', b('harsh / astringent', 'rude et sans complaisance')],
    ],
  ),

  lesson(
    C,
    3,
    ['exhibition-reviews-and-curatorial-subtext', 'expositions-et-propos-curatorial'],
    b('Exhibition reviews & curatorial subtext', 'Expositions et propos curatorial'),
    b('Understand how art magazines assess exhibition layouts, curatorial choices, and visitor guidance.', 'Comprendre l’analyse de la scénographie, du parti pris curatorial et des cartels d’exposition.'),
    [
      b('Decode art-press nouns: rétrospective, parcours, scénographie, cartels', 'Maîtriser les noms de la presse d’art : rétrospective, parcours, scénographie, cartels'),
      b('Follow curatorial arguments built on mettre en résonance and parti pris', 'Saisir les choix d’exposition : mettre en résonance, parti pris'),
      b('Write a B2 cultural mini-review balancing artistic ambition and visitor experience', 'Rédiger une courte critique B2 équilibrant qualité artistique et réserve précise'),
    ],
    13,
    [
      card(
        b('Inside French exhibition reviews', 'Lire une critique d’exposition'),
        b(
          'Art critics distinguish the works themselves from how they are shown: **le parcours** (the exhibition route), **la scénographie** (lighting, spatial layout), **le parti pris** (curatorial stance/choice), and **les cartels** (wall labels beside each piece). **Donner à voir** means “to reveal / make visible”.',
          'La critique d’art distingue les œuvres de leur présentation : **le parcours** (cheminement), **la scénographie** (espace et lumière), **le parti pris** (choix engagé du commissaire) et **les cartels** (petits textes près des œuvres). **Donner à voir** signifie révéler au regard.',
        ),
      ),
      doc(
        EXPO_REVIEW,
        b('How does the museum organise this exhibition instead of a standard timeline?', 'Comment le musée organise-t-il l’exposition à la place d’un ordre chronologique classique ?'),
        [
          b('A thematic route pairing 1920s industrial paintings with contemporary video art', 'Un parcours thématique associant toiles des années 1920 et vidéos contemporaines'),
          b('A single room devoted solely to abstract sculptures', 'Une salle unique consacrée seulement aux sculptures abstraites'),
          b('A strict year-by-year retrospective ending in 1929', 'Une rétrospective chronologique stricte s’arrêtant en 1929'),
          b('An outdoor trail focused on factory architecture', 'Un parcours en plein air centré sur l’architecture industrielle'),
        ],
        {
          explain: b('« Plutôt qu’une rétrospective chronologique… un parcours thématique audacieux qui met en résonance les toiles… et des installations vidéo. »', 'Le musée choisit un parcours thématique faisant dialoguer deux époques.'),
        },
      ),
      doc(
        EXPO_REVIEW,
        b('Who might struggle in the final room, and why?', 'Qui risque d’être un peu perdu dans la dernière salle, et pourquoi ?'),
        [
          b('First-time visitors, because the wall labels are sometimes too brief.', 'Les visiteurs néophytes, car les cartels sont parfois trop succincts.'),
          b('Art historians, because the lighting harms the large paintings.', 'Les historiens de l’art, car l’éclairage abîme les grands formats.'),
          b('All visitors, because the exhibition rooms are overcrowded.', 'Tous les visiteurs, car les salles sont beaucoup trop étroites.'),
          b('Only children, because the videos have no French subtitles.', 'Uniquement les enfants, faute de sous-titres sur les vidéos.'),
        ],
        {
          explain: b('« les cartels parfois trop succincts laissent le visiteur néophyte un peu démuni face aux œuvres abstraites ».', 'Des cartels trop brefs laissent le néophyte démuni devant l’abstraction.'),
        },
      ),
      flash(
        b('Exhibition vocabulary', 'Lexique des expositions'),
        [
          ['la scénographie', b('exhibition design & staging', 'mise en espace d’une exposition')],
          ['le parti pris', b('deliberate curatorial stance', 'choix assumé et engagé')],
          ['un cartel', b('wall label beside an artwork', 'notice courte fixée près d’une œuvre')],
          ['mettre en résonance', b('to place in dialogue / echo', 'faire dialoguer deux œuvres')],
          ['démuni', b('at a loss / unequipped', 'désorienté faute de repères')],
        ],
      ),
      pairs(
        P.match,
        [
          ['donner à voir', b('to reveal / bring to light', 'rendre perceptible par le regard')],
          ['succinct', b('brief / overly concise', 'très court, parfois trop bref')],
          ['néophyte', b('newcomer / non-specialist', 'personne peu familière d’un domaine')],
          ['une rétrospective', b('career-spanning retrospective', 'exposition retraçant tout un parcours')],
        ],
      ),
      gap(
        P.complete,
        'Si la ___ sobre valorise les toiles, des ___ trop brefs déroutent parfois le public.',
        [['scénographie'], ['cartels']],
        {
          choices: [
            ['scénographie', 'rétrospective', 'tolérance'],
            ['cartels', 'poncifs', 'formats'],
          ],
          explain: b('Scénographie = spatial staging; cartels = wall labels beside artworks.', 'La scénographie concerne l’espace ; les cartels sont les textes explicatifs.'),
        },
      ),
      dlg(
        b('Leaving the Lumière et Acier exhibition', 'À la sortie de l’exposition'),
        b('Two friends compare impressions after seeing Lumière et Acier.', 'Deux amis échangent leurs impressions en sortant de l’exposition.'),
        [['Claire', 'f'], ['Julien', 'm']],
        [
          [0, 'Alors, qu’as-tu pensé de ce dialogue entre les années 1920 et les vidéos actuelles ?', 'So, what did you think of this pairing between the 1920s and modern videos?'],
          [1, {
            options: [
              'J’ai trouvé le parti pris passionnant, même si les cartels manquaient un peu d’explications à la fin.',
              'La scénographie chronologique m’a paru trop classique.',
              'Il n’y avait aucun tableau industriel dans le parcours.',
            ],
            explain: b('This matches the article: bold thematic pairing + slightly too brief wall labels in the final abstract room.', 'Cela reprend le jugement de la critique : parti pris fort mais cartels trop succincts à la fin.'),
          }],
          [0, 'C’est vrai, un petit livret d’accompagnement dans la dernière salle aurait aidé !', 'True, a short handout booklet in the last room would have helped!'],
          [1, 'Tout à fait, mais la scénographie d’ensemble reste magnifique.', 'Completely, though the overall staging remains gorgeous.'],
        ],
      ),
      write(
        b('Write a B2 cultural mini-review', 'Rédigez une mini-critique culturelle B2'),
        b('Write 55–85 words reviewing a film, novel, or exhibition (real or imagined). Praise one specific craft choice, concede one nuanced flaw using toutefois or en dépit de, and give a measured final verdict.', 'Écrivez 55 à 85 mots sur un film, un roman ou une exposition (réel ou fictif). Saluez un choix précis de forme, formulez une réserve nuancée avec toutefois ou en dépit de, et concluez par un verdict mesuré.'),
        55,
        85,
        [
          b('Use at least two craft/critical terms (mise en scène, plume, scénographie, parti pris…)', 'Utiliser au moins deux termes critiques précis'),
          b('Balance praise and a nuanced concession', 'Équilibrer éloge et concession nuancée'),
          b('Close with a qualified recommendation rather than extremes', 'Conclure sur un verdict mesuré et argumenté'),
        ],
        'Avec cette exposition audacieuse, la commissaire fait un parti pris réussi en mettant en résonance archives photographiques et créations sonores. La scénographie épurée donne à voir toute la force du sujet. On pourra toutefois regretter des cartels un peu succincts pour le public néophyte ; en dépit de cette réserve, le parcours demeure captivant.',
      ),
    ],
    [
      b('scénographie = spatial design; cartel = wall label; parti pris = deliberate curatorial stance.', 'scénographie = mise en espace ; cartel = notice murale ; parti pris = choix assumé.'),
      b('Si + praise, + flaw (« Si la scénographie sert…, les cartels laissent… ») creates formal B2 contrast.', 'Si + qualité, + limite exprime une opposition élégante sans même utiliser mais.'),
      b('mettre en résonance = bring works into dialogue; donner à voir = reveal visually.', 'mettre en résonance = faire dialoguer ; donner à voir = révéler au regard.'),
    ],
    [
      ['la scénographie', b('exhibition staging', 'aménagement artistique de l’espace')],
      ['le cartel', b('wall caption / label', 'texte explicatif près d’une œuvre')],
      ['le parti pris', b('deliberate stance / angle', 'choix créatif assumé')],
      ['néophyte', b('beginner / non-specialist', 'personne novice dans le domaine')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1 level, the words alone are no longer enough—meaning lives in the pitch curve. Learn to tell genuine warmth apart from lukewarm politeness, decode raised-eyebrow scepticism and shock, and catch French dry irony (antiphrase) before you take sarcasm at face value.',
    'Au niveau C1, les mots seuls ne suffisent plus : le sens réel se niche dans la courbe mélodique. Apprenez à distinguer l’enthousiasme sincère de la politesse réservée, à décoder le doute poli et la stupeur, et à repérer l’ironie froide par antiphrase.',
  ),
  outcomes: [
    b('Separate genuine enthusiasm from reluctant or lukewarm agreement via pitch range and tempo', 'Distinguer l’enthousiasme sincère d’un accord poli ou réservé grâce à l’amplitude vocale'),
    b('Recognise polite scepticism, incredulous echoes, and genuine shock from contour cues', 'Identifier le doute poli, la répétition incrédule et la stupeur à partir du contour mélodique'),
    b('Decode French deadpan irony and antiphrase where praise conveys sharp criticism', 'Décoder l’ironie froide et l’antiphrase quand un compliment exprime une critique'),
    b('Respond diplomatically to subtle emotional cues in C1 meetings, debates, and social exchanges', 'Réagir avec finesse aux sous-entendus vocaux dans les débats et échanges C1'),
  ],
};

const C = 'pr-emotion-irony-pitch';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['enthusiasm-vs-politeness-contours', 'enthousiasme-et-politesse-vocale'],
    b('Genuine enthusiasm vs polite reserve', 'Enthousiasme sincère et politesse réservée'),
    b('Read between the lines of “Oui, bien sûr” and “C’est intéressant” by analysing pitch span, tempo, and final vowel length.', 'Lire entre les lignes de « Oui, bien sûr » et « C’est intéressant » grâce à l’amplitude mélodique, au débit et à la tenue finale.'),
    [
      b('Contrast wide, dynamic pitch peaks of real excitement with flat, compressed polite contours', 'Opposer les sommets mélodiques amples de la joie aux contours plats de la réserve polie'),
      b('Spot hesitation cues such as pre-pause lengthening and plateau endings on C’est… intéressant', 'Repérer l’allongement hésitant et les fins en plateau sur « C’est… intéressant »'),
      b('Deliver warm, convincing agreement in French without sounding exaggerated', 'Exprimer un accord chaleureux et crédible sans exagération théâtrale'),
    ],
    13,
    [
      card(
        b('Same words, opposite emotional signals', 'Mêmes mots, signaux émotionnels opposés'),
        b(
          'In French social and professional life, direct refusal often softens into polite understatement. Listen to **how** *« C’est intéressant »* or *« Oui, pourquoi pas »* is pitched: **Genuine enthusiasm** uses a **wide pitch range**, an energetic **bright high peak** on the stressed final syllable (plus light initial emphasis), and brisk tempo (*« C’est **gé**-nial ! ↗↘ »*). **Polite reserve or hesitation** flattens the pitch into a **narrow mid-level plateau** (*« C’est… in-té-res-sant… → »*), slows the tempo slightly, and leaves a trailing pause.',
          'Dans les échanges sociaux et professionnels français, un refus direct s’adoucit souvent en litote polie. Écoutez **comment** se dit *« C’est intéressant »* : l’**enthousiasme sincère** déploie une **large amplitude vocale**, un sommet clair et vif sur la syllabe finale et un débit alerte (*« C’est **gé**-nial ! ↗↘ »*). La **réserve polie** aplatit la courbe sur un **plateau médian**, ralentit légèrement et laisse flotter un silence.',
        ),
        {
          table: {
            head: [b('Phrase', 'Énoncé'), b('Genuine warmth', 'Chaleur sincère'), b('Polite hesitation', 'Réserve polie')],
            rows: [
              ['« C’est intéressant. »', 'Crisp tempo, high-then-firm fall (↗↘)', 'Slowed start, flat mid plateau (→)'],
              ['« Oui, bien sûr. »', 'Bright upward lift + energetic drop', 'Low compressed tone, short breathy sigh'],
              ['« Pourquoi pas ! »', 'Light upward jump on pas (↗)', 'Flat falling murmur on pas (↘…)'],
            ],
          },
          ex: [
            ['« Mais oui, avec grand plaisir ! » (ample montée-descente vive)', b('Genuine eagerness: “Yes, with great pleasure!”', 'Amplitude large et attaque vive sur oui.')],
            ['« Écoute… oui, on verra ça… » (voix basse, plateau traînant)', b('Polite brush-off: “Listen… sure, we’ll see…”', 'Débit ralenti et chute molle qui traduisent la réticence.')],
          ],
        },
      ),
      culture(
        b('Decoding the French “C’est pas mal”', 'Décoder le « C’est pas mal » français'),
        b(
          'French understatement (*la litote*) loves **C’est pas mal**. Watch the melody: a **warm, rising-falling punch** on *pas **MAL*** with smiling tempo often means "That’s genuinely good!". A **flat, low, clipped** *C’est pas mal…* followed by *mais* signals polite disappointment. Tone always outranks literal vocabulary at C1.',
          'La litote française adore **C’est pas mal**. Observez la mélodie : une courbe **vive et appuyée** sur *pas **MAL*** signifie souvent « C’est vraiment très bien ! ». À l’inverse, un *C’est pas mal…* **plat, bas et suivi d’un mais** révèle une déception polie.',
        ),
      ),
      flash(
        b('Vocal signatures of warmth vs reserve', 'Signatures vocales : chaleur ou réserve'),
        [
          ['Large amplitude + rythme vif', b('Genuine enthusiasm and engagement', 'Enthousiasme réel et adhésion sincère')],
          ['Plateau médian + allongement final', b('Polite hesitation or unconvinced compliance', 'Hésitation polie ou accord de façade')],
          ['Attaque douce + soupir avant « oui »', b('Reluctant concession (“well, if I must…”)', 'Concession à contrecœur')],
          ['« C’est pas mal ! » (accent vif sur mal)', b('Sincere approval via French understatement', 'Approbation réelle sous forme de litote')],
          ['« C’est original… » (voix plate + pause)', b('Tactful way of saying “I dislike it / it’s weird”', 'Manière diplomatique de dire que l’on n’adhère pas')],
        ],
      ),
      mc(
        b('During a design review, a Parisian director slows down slightly, keeps her pitch completely flat, and says: « Oui… c’est une piste originale… ». What is she signalling?', 'Lors d’une présentation, une directrice ralentit, garde une voix parfaitement plate et dit : « Oui… c’est une piste originale… ». Que signifie ce signal ?'),
        [
          'Polite scepticism or lack of conviction despite using positive-sounding words',
          'Immediate enthusiasm to launch the design tomorrow',
          'Shock and outrage at an offensive proposal',
          'That she could not hear your presentation',
        ],
        {
          explain: b('Flat mid-level pitch + hesitation pause + vague praise (“originale”) is classic diplomatic reserve.', 'Une courbe plate, une pause et un adjectif vague (« originale ») traduisent une réserve diplomatique.'),
        },
      ),
      mc(
        b('Which pitch pattern conveys authentic excitement when accepting an invitation?', 'Quel profil mélodique exprime une joie sincère en acceptant une invitation ?'),
        [
          'Wide pitch movement, bright peak on the stressed syllable, and crisp tempo',
          'Monotone low pitch with a drawn-out pause before « oui »',
          'Whispered flat tone ending on an indefinite mid plateau',
          'Slow, syllable-by-syllable robotic flatness',
        ],
        {
          explain: b('Genuine enthusiasm expands pitch range and energy, contrasting sharply with narrow monotone politeness.', 'L’enthousiasme sincère élargit l’amplitude mélodique et dynamise le débit.'),
        },
      ),
      sort(
        b('Sort each cue into Genuine Enthusiasm or Polite Reserve.', 'Classez chaque indice : Enthousiasme sincère ou Réserve polie.'),
        [b('Genuine enthusiasm', 'Enthousiasme sincère'), b('Polite reserve', 'Réserve polie')],
        [
          ['« Avec grand plaisir ! » (amplitude large, débit vif)', 0],
          ['« C’est génial ! » (montée brillante sur -nial)', 0],
          ['« Carrément ! » (attaque nette et énergique)', 0],
          ['« C’est pas mal du tout ! » (voix chaleureuse)', 0],
          ['« C’est… intéressant… » (plateau plat, pause finale)', 1],
          ['« Ma foi, pourquoi pas… » (soupir, voix basse)', 1],
          ['« Oui, si tu veux… » (contour plat et traînant)', 1],
          ['« On verra bien… » (chute molle sans relief)', 1],
        ],
      ),
      gap(
        P.complete,
        'Quand un locuteur exprime une ___ polie, son registre mélodique se resserre en un ___ plat, accompagné d’un léger ___ avant de répondre.',
        [['réserve'], ['plateau'], ['ralentissement']],
        {
          choices: [
            ['réserve', 'colère', 'joie'],
            ['plateau', 'cri', 'sanglot'],
            ['ralentissement', 'éclat de rire', 'cri aigu'],
          ],
          explain: b('Diplomatic reserve compresses pitch into a flat plateau and slows response onset slightly.', 'La réserve diplomatique resserre la mélodie en plateau plat avec un léger ralentissement.'),
        },
      ),
      ord(
        P.order,
        'Au niveau C1, la courbe mélodique révèle souvent plus que les mots choisis.',
        {
          tr: b('At C1 level, the pitch curve often reveals more than the chosen words.', 'Au niveau C1, la courbe mélodique révèle souvent plus que les mots choisis.'),
          extra: ['jamais'],
          explain: b('Vocal melody carries pragmatic intent beneath polite wording.', 'La mélodie vocale porte l’intention pragmatique sous les mots polis.'),
        },
      ),
    ],
    [
      b('Genuine enthusiasm expands pitch range with a lively high target and crisp tempo.', 'L’enthousiasme sincère élargit la mélodie avec un sommet vif et un débit alerte.'),
      b('Polite reserve flattens pitch into a mid-level plateau with hesitant lengthening.', 'La réserve polie aplatit la voix en plateau médian avec un léger allongement hésitant.'),
      b('Expressions like « C’est pas mal » or « C’est intéressant » change meaning completely depending on intonation.', 'Des formules comme « C’est pas mal » ou « C’est intéressant » changent totalement de sens selon l’intonation.'),
    ],
    [
      ['l’amplitude mélodique', b('pitch range / excursion', 'écart entre notes graves et aiguës')],
      ['la litote', b('understatement (e.g. pas mal)', 'atténuation expressive (ex. pas mal)')],
      ['un plateau médian', b('flat mid-level pitch contour', 'courbe plate sans relief')],
      ['la réticence', b('reluctance / guarded hesitation', 'réserve ou hésitation')],
    ],
  ),

  lesson(
    C,
    2,
    ['polite-scepticism-shock-and-echo', 'doute-poli-stupeur-et-echo'],
    b('Polite scepticism, shock & echo disbelief', 'Doute poli, stupeur et question-écho'),
    b('Distinguish a neutral clarification question from eyebrow-raised scepticism or stunned indignation through pitch peaks and contours.', 'Distinguer une vraie demande d’information du doute poli, de l’écho incrédule et de la stupeur grâce aux sommets et contours.'),
    [
      b('Recognise circumflex rise-fall disbelief on Vraiment ?, Ah bon ?, and Tu crois ?', 'Repérer le contour circonflexe du doute sur « Vraiment ? », « Ah bon ? » et « Tu crois ? »'),
      b('Identify shock and indignation via sharp high jumps on Comment ça ? and Non mais je rêve !', 'Identifier la stupeur par le saut brutal vers l’aigu sur « Comment ça ? » et « Non mais je rêve ! »'),
      b('Separate genuine information-seeking echo questions from incredulous echoes', 'Distinguer la répétition pour clarifier de la question-écho incrédule'),
    ],
    13,
    [
      card(
        b('From raised eyebrow to sheer shock', 'Du sourcil levé à la stupeur totale'),
        b(
          'Compare three ways a French voice reacts to surprising news: **1) Honest curiosity**: smooth, quick rise (`↗`) on *« Ah bon ? »* or *« Vraiment ? »*, inviting the speaker to continue. **2) Polite scepticism**: slower tempo with a **circumflex rise-then-fall (`↗↘`)** or low flat fall on *« Vraiment… ? »* / *« Si tu le dis… »*, signalling "I’m doubtful, though I won’t argue". **3) Shock / indignation**: a **sudden jump to the top of the pitch range** followed by a sharp drop (`↑↘`) on *« **Com**ment ça ?! »*, *« C’est une **blague** ?! »*, or *« Non mais je **rêve** ! »*.',
          'Comparez trois réactions vocales face à une nouvelle inattendue : **1) Curiosité sincère** : montée nette et rapide (`↗`) sur *« Ah bon ? »*, invitant à poursuivre. **2) Doute poli** : débit ralenti et contour **circonflexe (`↗↘`)** ou chute retenue sur *« Vraiment… ? »* / *« Si tu le dis… »*. **3) Stupeur ou indignation** : **bond brutal dans l’aigu** puis chute tranchée (`↑↘`) sur *« **Com**ment ça ?! »*, *« C’est une **blague** ?! »*, *« Non mais je **rêve** ! »*.',
        ),
        {
          table: {
            head: [b('Phrase', 'Réaction'), b('Contour', 'Contour'), b('Pragmatic meaning', 'Nuance réelle')],
            rows: [
              ['« Ah bon ? » (fast ↗)', 'Quick high rise', 'Oh really? Tell me more!'],
              ['« Ah bon… » (slow ↘ / →)', 'Slow low drop or circumflex', 'Hmm… I find that hard to believe'],
              ['« Il a démissionné ? » (sharp ↑)', 'Steep high-pitched echo', 'Wait—he RESIGNED?! (shock)'],
              ['« Non mais je rêve ! » (↑↘)', 'High spike then rapid drop', 'Unbelievable / indignant shock'],
            ],
          },
          ex: [
            ['« Tu veux dire qu’on annule tout à la dernière minute ?! » (sommet très aigu)', b('Incredulous shock: “You mean we’re cancelling everything at the last minute?!”', 'Saut aigu sur dernière minute pour marquer la stupeur.')],
            ['« Tu penses vraiment que ça va marcher ? » (contour circonflexe lent)', b('Sceptical doubt: “Do you really think that’s going to work?”', 'Allongement sur vraiment + montée retenue.')],
          ],
        },
      ),
      tip(
        b('Echo questions: clarification vs disbelief', 'Question-écho : simple vérification ou incrédulité ?'),
        b(
          'Repeating part of what you just heard can mean two completely opposite things. A **moderate rise** with calm tempo checks facts (*« Demain à huit heures ? D’accord. »*). A **steep, high-pitched spike** on the echoed word plus widened eyes signals **shock or refusal** (*« À **huit** heures ?! Mais le bureau est fermé ! »*).',
          'Répéter les mots de l’autre a deux sens opposés. Une **montée modérée** à débit calme vérifie une donnée (*« À huit heures ? D’accord. »*). Un **pic très aigu** sur le mot répété exprime l’**incrédulité ou l’indignation** (*« À **huit** heures ?! Mais c’est fermé ! »*).',
        ),
      ),
      flash(
        b('Scepticism & shock markers', 'Marqueurs de doute et de stupeur'),
        [
          ['« Si tu le dis… » (voix basse tombante)', b('Polite scepticism (“if you say so…”)', 'Doute poli (« je n’y crois pas trop »)')],
          ['« Tu crois ? » (lent + contour ↗↘)', b('Doubtful questioning (“do you really think so?”)', 'Scepticisme poli')],
          ['« Comment ça ?! » (pic très aigu)', b('Shock / demand for explanation (“Wait, what?!”)', 'Stupeur et demande d’explication immédiate')],
          ['« Non mais sérieusement ?! » (↑ aigu)', b('Indignant disbelief (“Are you serious?!”)', 'Incrédulité indignée')],
          ['« Sans mentir ? » / « Sans rire ? »', b('Playful or surprised verification (“No kidding?”)', 'Étonnement vif (« vraiment ? »)')],
        ],
      ),
      mc(
        b('A colleague tells you a client signed a huge deal overnight. You answer with a slow, descending-flat « Ah bon… » followed by silence. How does your colleague read it?', 'Un collègue vous annonce un contrat miracle signé dans la nuit. Vous répondez par un « Ah bon… » lent et descendant. Comment le comprend-il ?'),
        [
          'You doubt the claim or suspect there is a catch',
          'You are thrilled and immediately want full details',
          'You are furious and offended',
          'You misheard the client’s name',
        ],
        {
          explain: b('Slow tempo and a low/falling contour on Ah bon… turn curiosity into quiet scepticism.', 'Un débit lent et une chute grave sur Ah bon… transforment la curiosité en doute poli.'),
        },
      ),
      mc(
        b('Which contour signals stunned disbelief in the echo question « Il part demain ? »?', 'Quel contour traduit la stupeur incrédule dans l’écho « Il part demain ? » ?'),
        [
          'A sharp, oversized pitch spike on demain with energetic emphasis',
          'A flat low whisper at the bottom of the voice',
          'A slow, monotonous drop from il to demain',
          'No pitch change at all across the four syllables',
        ],
        {
          explain: b('Incredulous echo questions overshoot normal question pitch with a dramatic high spike.', 'La question-écho incrédule dépasse la montée ordinaire par un pic aigu marqué.'),
        },
      ),
      sort(
        b('Sort each vocal reaction by emotional intent.', 'Classez chaque réaction selon l’intention vocale.'),
        [b('Polite scepticism', 'Doute poli'), b('Shock / Indignation', 'Stupeur / Indignation')],
        [
          ['« Si tu le dis… » (bas et lent)', 0],
          ['« Tu crois vraiment… ? » (circonflexe lent)', 0],
          ['« Ah bon… ? » (montée brève puis chute)', 0],
          ['« C’est une façon de voir… » (plateau neutre)', 0],
          ['« Comment ça, annulé ?! » (pic aigu brutal)', 1],
          ['« Non mais je rêve ! » (saut haut + chute nette)', 1],
          ['« Tu plaisantes, j’espère ?! » (aigu tendu)', 1],
          ['« Pardon ?! À minuit ?! » (écho très aigu)', 1],
        ],
      ),
      gap(
        P.complete,
        'Un « Ah bon ? » rapide et ___ exprime la curiosité ouverte, alors qu’un « Ah bon… » ___ et ___ traduit une réserve sceptique.',
        [['montant'], ['lent'], ['descendant']],
        {
          choices: [
            ['montant', 'chuchoté', 'monotone'],
            ['lent', 'précipité', 'crié'],
            ['descendant', 'très aigu', 'chantant'],
          ],
          explain: b('Brisk rising Ah bon ? shows open curiosity; slow descending Ah bon… signals scepticism.', 'Un Ah bon ? vif et montant montre l’intérêt ; lent et descendant, il marque le doute.'),
        },
      ),
      ord(
        P.order,
        'Une question-écho très aiguë traduit immédiatement la stupeur ou l’incrédulité.',
        {
          tr: b('A very high-pitched echo question immediately conveys shock or disbelief.', 'Une question-écho très aiguë traduit immédiatement la stupeur ou l’incrédulité.'),
          extra: ['rarement'],
          explain: b('Height of the pitch spike distinguishes stunned disbelief from calm clarification.', 'La hauteur du pic mélodique sépare la stupeur de la simple vérification.'),
        },
      ),
    ],
    [
      b('Ah bon ? / Vraiment ? rise briskly for open curiosity, but slow and drop/flatten for polite scepticism.', 'Ah bon ? et Vraiment ? montent vivement pour la curiosité, mais ralentissent et s’aplatissent pour le doute.'),
      b('Shock triggers a sharp jump into the high pitch range followed by a firm cut (Comment ça ?!).', 'La stupeur provoque un bond net vers l’aigu suivi d’une chute franche (Comment ça ?!).'),
      b('Echo questions shift from neutral checking (moderate rise) to disbelief (overshot high peak).', 'La question-écho passe de la vérification calme (montée modérée) à l’incrédulité (pic aigu marqué).'),
    ],
    [
      ['la stupeur', b('stunned shock / amazement', 'étonnement brutal et intense')],
      ['le doute poli', b('polite scepticism', 'scepticisme exprimé avec tact')],
      ['une question-écho', b('an echo question', 'répétition interrogative des mots de l’autre')],
      ['l’incrédulité', b('disbelief', 'refus spontané de croire')],
    ],
  ),

  lesson(
    C,
    3,
    ['dry-irony-and-antiphrasis', 'ironie-froide-et-antiphrase'],
    b('Dry irony & antiphrase in French', 'Ironie froide et antiphrase'),
    b('Spot when positive words like “Bravo !” or “Charmant !” are flipped upside down by deadpan flat pitch, heavy pauses, and ironic cues.', 'Repérer quand des mots positifs comme « Bravo ! » ou « Charmant ! » basculent dans la critique par une voix blanche, des pauses et des indices lexicaux.'),
    [
      b('Decode French antiphrase by combining pitch cues with situational contrast', 'Décoder l’antiphrase française en croisant courbe vocale et contexte'),
      b('Recognise deadpan low-flat delivery vs mock-solemn exaggerated delivery', 'Reconnaître l’ironie blanche (grave et plate) et l’ironie faussement solennelle'),
      b('Handle idiomatic ironic formulas (C’est du propre !, Tu parles !, Bonjour l’ambiance !)', 'Maîtriser les formules ironiques courantes (C’est du propre !, Tu parles !, Bonjour l’ambiance !)'),
    ],
    13,
    [
      card(
        b('Antiphrase: praising brightly to criticise sharply', 'L’antiphrase : féliciter pour mieux critiquer'),
        b(
          'French humour relies heavily on **l’antiphrase**—saying the exact opposite of what you mean. Unlike broad English sarcasm (which often stretches vowels melodramatically), French **dry irony (*ironie pince-sans-rire*)** frequently drops into a **low, flat, detached register** (*voix blanche*) or uses **mock solemnity** with a tiny pause before the key adjective: *« Bravo… quel **tal**ent. »*, *« Quelle **brillante** idée… »*, *« **Char**mant… »*. When paired with disaster or annoyance, words like *génial, bravo, magnifique, malin* invert 180 degrees!',
          'L’humour français affectionne l’**antiphrase** : dire l’exact contraire de ce que l’on pense. Contrairement au sarcasme très appuyé, l’**ironie pince-sans-rire** à la française utilise souvent une **voix blanche, basse et détachée**, ou une **solennité feinte** précédée d’une micro-pause : *« Bravo… quel **tal**ent. »*, *« Quelle **brillante** idée… »*, *« **Char**mant… »*. Face à un couac, *bravo, génial, malin* ou *magnifique* s’inversent à 180 degrés !',
        ),
        {
          table: {
            head: [b('Ironic line', 'Formule ironique'), b('Typical pitch cue', 'Indice vocal'), b('Actual meaning', 'Sens réel')],
            rows: [
              ['« C’est du propre ! »', 'Sharp drop or dry low punch', 'What a mess! / Shameful!'],
              ['« C’est malin ! »', 'Low detached tone, clipped end', 'That was foolish / careless!'],
              ['« Tu parles ! »', 'Flat dismissive fall (↘)', 'Yeah right! / Not a chance!'],
              ['« Bonjour l’ambiance ! »', 'Heavy sigh + ironic lift on -ance', 'What an awful atmosphere!'],
              ['« Ça promet ! »', 'Slow, flat descending wry tone', 'This is going to be a disaster!'],
            ],
          },
          ex: [
            ['Il pleut le jour du déménagement ? Génial, manquait plus que ça.', b('Rain on moving day? Great, that’s all we needed.', 'Débit sec, voix grave et plate sur Génial.')],
            ['Bravo, tu as encore effacé le fichier partagé…', b('Bravo, you deleted the shared file again…', 'Pause légère après Bravo et intonation blanche sans joie.')],
          ],
        },
      ),
      trap(
        b('Watch out for deadpan “sans rire” delivery!', 'Attention à l’ironie sans sourire ni caricature !'),
        b(
          'Because French dry irony avoids cartoonish pitch swings, C1 learners sometimes take a deadpan *« Ah oui, quelle excellente organisation… »* literally! Whenever the **praise sounds slightly too stiff** (*excellente, brillant, ravissant, sublime*) and the **pitch stays flat, low, or slightly nasal without warmth**, check the context: it is very likely biting irony.',
          'Comme l’ironie française reste souvent **pince-sans-rire**, sans caricature vocale, on risque parfois de prendre un *« Quelle brillante organisation… »* au premier degré ! Dès qu’un **éloge semble un peu emphatique** (*brillant, sublime, charmant*) sur une **voix plate, basse et dénuée de chaleur**, méfiez-vous : c’est presque toujours de l’antiphrase.',
        ),
      ),
      mc(
        b('After the projector crashes for the third time in a meeting, someone says slowly in a low, flat tone: « Eh bien… ça promet ! ». What do they mean?', 'Après trois pannes de projecteur en réunion, quelqu’un lance d’une voix basse et plate : « Eh bien… ça promet ! ». Que veut-il dire ?'),
        [
          'The rest of the meeting looks headed for trouble',
          'The technical team just promised a huge bonus',
          'He is confident the presentation will go smoothly',
          'He wants to schedule another meeting tomorrow',
        ],
        {
          explain: b('In a mishap context with flat descending pitch, « ça promet ! » ironically predicts further trouble.', 'Dans un contexte de panne avec voix plate et descendante, « ça promet ! » annonce ironiquement d’autres déboires.'),
        },
      ),
      pairs(
        P.match,
        [
          ['C’est du propre !', b('What a disgrace / fine mess!', 'C’est honteux / quel gâchis !')],
          ['C’est malin !', b('Well done—that was really foolish!', 'Quelle maladresse / bêtise !')],
          ['Tu parles !', b('Yeah right / I don’t buy it!', 'Bien sûr que non !')],
          ['Manquait plus que ça !', b('That’s the last straw!', 'Il ne manquait vraiment que ce souci !')],
          ['Bonjour l’ambiance !', b('What a tense / miserable mood!', 'Quelle atmosphère pesante !')],
        ],
      ),
      gap(
        P.complete,
        'En français, l’ironie ___ utilise souvent une voix ___ et grave, et inverse le sens d’un éloge par ___ : « ___ l’ambiance ! »',
        [['pince-sans-rire'], ['blanche'], ['antiphrase'], ['Bonjour']],
        {
          choices: [
            ['pince-sans-rire', 'criée', 'chantante'],
            ['blanche', 'aiguë', 'joyeuse'],
            ['antiphrase', 'liaison', 'allitération'],
            ['Bonjour', 'Au revoir', 'Merci'],
          ],
          explain: b('Deadpan irony (pince-sans-rire) uses a flat, unemotional voice (voix blanche) to reverse praise via antiphrase.', 'L’ironie pince-sans-rire recourt à une voix blanche pour inverser le sens par antiphrase.'),
        },
      ),
      ord(
        P.order,
        'Une voix blanche dénuée de chaleur trahit souvent une antiphrase mordante.',
        {
          tr: b('A flat voice devoid of warmth often betrays biting antiphrasis.', 'Une voix blanche dénuée de chaleur trahit souvent une antiphrase mordante.'),
          extra: ['joyeuse'],
          explain: b('Absence of vocal warmth during praise is a prime cue for dry French irony.', 'L’absence de chaleur vocale sous un compliment est l’indice premier de l’ironie froide.'),
        },
      ),
      dlg(
        b('Surviving a train delay with dry French irony', 'Affronter un retard de train avec ironie'),
        b('Claire and Julien discover their regional train is delayed 75 minutes in pouring rain.', 'Claire et Julien apprennent que leur train a 75 minutes de retard sous une pluie battante.'),
        [['Claire', 'f'], ['Julien', 'm']],
        [
          [0, 'Regarde le panneau : soixante-quinze minutes de retard, et il pleut des cordes…', b('Look at the board: 75 minutes late, and it’s pouring…', 'Regarde : 75 minutes de retard et il pleut des cordes…')],
          [1, {
            options: [
              'Génial… manquait plus que ça. Vraiment, quelle organisation exemplaire !',
              'Comment ça ?! Le train part à l’heure tous les jours sans exception !',
              'C’est pas mal, mais j’aimerais prendre l’avion plutôt.',
            ],
            explain: b('Deadpan « Génial… manquait plus que ça » + exaggerated praise « organisation exemplaire » delivers classic dry irony.', '« Génial… manquait plus que ça » suivi d’un éloge ironique exprime parfaitement l’ironie froide.'),
          }],
          [0, 'Et le café de la gare vient de fermer pour travaux…', b('And the station café just closed for renovations…', 'Et le buffet de la gare vient de fermer pour travaux…')],
          [1, {
            options: [
              'Charmant ! Au moins on ne risque pas de manquer le prochain train…',
              'Oui, bien sûr, j’ai hâte de prendre un café là-bas !',
              'Si tu le dis, il faut absolument acheter des billets.',
            ],
            explain: b('Dry « Charmant ! » reverses literal charm to comment wryly on bad luck.', 'Un « Charmant ! » sec et plat inverse le sens littéral face à la malchance.'),
          }],
          [0, 'Allez, viens, il reste un banc abrité là-bas. Bonjour l’expédition !', b('Come on, there’s a covered bench over there. Some expedition!', 'Viens, il y a un banc abrité. Bonjour l’expédition !')],
        ],
      ),
      write(
        b('Craft a C1 dialogue snippet contrasting sincere warmth, polite doubt, and dry irony', 'Rédiger un court échange C1 mêlant chaleur, doute poli et ironie'),
        b('Write a 40–70 word three-turn dialogue between two colleagues after a chaotic software rollout. Include one genuinely supportive line, one politely sceptical reaction, and one deadpan antiphrase, noting the intended tone in parentheses.', 'Rédigez un bref dialogue de 40 à 70 mots en trois répliques après un lancement raté. Incluez une réplique chaleureuse, une réaction de doute poli et une antiphrase ironique, en précisant le ton entre parenthèses.'),
        40,
        70,
        [
          b('Include one clear enthusiastic/supportive contour with wide range', 'Inclure une réplique sincère et chaleureuse avec amplitude vocale'),
          b('Include one polite scepticism marker (e.g. Ah bon…, Si tu le dis…) with tone cue', 'Inclure une marque de doute poli avec indication de ton'),
          b('Include one dry antiphrase (e.g. Bravo, Charmant, Ça promet) with flat/deadpan cue', 'Inclure une antiphrase ironique avec précision sur la voix blanche'),
        ],
        '— Tu crois vraiment que la mise à jour sera prête ce soir ? (ton lent, circonflexe) — Mais oui, l’équipe avance super bien ! (montée vive et chaleureuse) — Ah, le serveur vient encore de planter… Bravo, quelle fluidité remarquable ! (voix blanche, pause après Bravo)',
      ),
    ],
    [
      b('French antiphrase pairs positive vocabulary (bravo, génial, charmant) with situational failure to mean the opposite.', 'L’antiphrase associe des mots flatteurs à un fiasco pour exprimer l’exact opposé.'),
      b('Deadpan dry irony (pince-sans-rire) prefers a flat, low, unemotional voice (voix blanche) over theatrical exaggeration.', 'L’ironie pince-sans-rire privilégie la voix blanche, basse et posée plutôt que l’emphase théâtrale.'),
      b('Learn fixed ironic phrases: C’est du propre !, C’est malin !, Tu parles !, Bonjour l’ambiance !, Ça promet !.', 'Retenez les formules clés : C’est du propre !, C’est malin !, Tu parles !, Bonjour l’ambiance !, Ça promet !.'),
    ],
    [
      ['l’antiphrase', b('irony saying the opposite of what is meant', 'figure de style exprimant le contraire du sens littéral')],
      ['pince-sans-rire', b('deadpan / dryly humorous', 'ironique avec un sérieux imperturbable')],
      ['la voix blanche', b('flat, emotionless deadpan voice', 'voix plate dépourvue d’inflexion chaleureuse')],
      ['C’est du propre !', b('What a fine mess! (ironic)', 'Quel gâchis ! (ironique)')],
    ],
  ),
];

export default lessons;

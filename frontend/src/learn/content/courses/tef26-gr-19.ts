import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Reaching C1 (NCLC 9-10) on the TEF requires seamless register agility across three distinct worlds: crisp, natural courant/familier persuasion with a friend in Speaking Section B (tu), courteous courant/semi-soutenu clarity in Speaking Section A phone calls (vous), and polished soutenu prose in Writing Sections A and B. Learn to eliminate jarring register clashes, vague spoken fillers, and awkward bookishness.',
    'Atteindre le niveau C1 (NCLC 9-10) au TEF exige une maîtrise agile des trois registres : un ton courant ou familier maîtrisé avec un ami à l’oral (Section B, tutoiement), un registre courant poli au téléphone (Section A, vouvoiement) et une prose soutenue irréprochable à l’écrit (Sections A et B). Apprenez à bannir ruptures de ton, mots vagues et lourdeurs artificielles.',
  ),
  outcomes: [
    b('Map French vocabulary and grammar cleanly across familier, courant, and soutenu registers', 'Classer sans faute vocabulaire et syntaxe selon les registres familier, courant et soutenu'),
    b('Avoid jarring register clashes in TEF Writing Section B and stiff over-formality in Speaking Section B', 'Éviter les ruptures familières dans les lettres écrites et la raideur livresque dans le jeu de rôle amical'),
    b('Replace weak spoken fillers (ça, truc, du coup, bosser, faire) with C1 editorial collocations', 'Remplacer les tics oraux (ça, truc, du coup, bosser, faire) par des verbes et connecteurs C1'),
    b('Switch rapidly between courteous EO Section A, lively EO Section B, and formal EE Section B prose', 'Basculer avec aisance entre appel administratif (EO-A), persuasion amicale (EO-B) et écrit soutenu (EE-B)'),
  ],
};

const DOC_CLASH: Doc = {
  look: 'letter',
  title: b('Brouillon de lettre - Rénovation du quartier nord', 'Brouillon de lettre - Rénovation du quartier nord'),
  text: 'Madame la Maire,\n\nL’aménagement d’une halle couverte répond à une attente légitime des habitants qui souhaitent soutenir l’économie locale. Toutefois, les plans actuels présentent des lacunes préoccupantes : le chantier va coûter une blinde aux contribuables, et du coup personne ne comprend pourquoi le stationnement n’a pas été repensé en amont. Il convient dès lors de revoir le devis avant la rentrée.',
};

const DOC_MEMO: Doc = {
  look: 'email',
  title: b('Note interne à réécrire - Service des ressources humaines', 'Note interne à réécrire - Service des ressources humaines'),
  text: 'Bonjour à tous,\n\nPour le nouveau logiciel de paie, on a eu pas mal de galères techniques cette semaine. Du coup, les équipes ont dû bosser tard pour rattraper le truc avant vendredi. Merci de ne pas trop râler si vous voyez encore deux ou trois bugs d’ici lundi.',
};

const DOC_TRIBUNE: Doc = {
  look: 'article',
  title: b('Tribune - La ville à l’heure de la sobriété', 'Tribune - La ville à l’heure de la sobriété'),
  text: 'Redessiner les déplacements urbains ne saurait se limiter à interdire l’automobile du jour au lendemain. Encore convient-il d’offrir aux actifs des alternatives fiables dès les premières heures du matin. Faute de quoi, les ménages des communes périphériques se heurteraient à une contrainte insurmontable, compromettant ainsi l’acceptabilité sociale de la transition.',
};

const C = 'tef26-gr-19';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-19-l1-three-registers', 'tef26-gr-19-l1-trois-registres'],
    b('The three French registers & TEF exam map', 'Les trois registres du français et la carte du TEF'),
    b('Match lexical register cleanly to TEF Speaking Section A, Speaking Section B, and Writing Section B.', 'Adapter avec justesse le niveau de langue à chaque épreuve du TEF sans faute de registre.'),
    [
      b('Distinguish familier, courant, and soutenu vocabulary ladders for everyday TEF topics', 'Distinguer les trois échelons lexicaux (familier, courant, soutenu) sur les thèmes clés du TEF'),
      b('Spot unacceptable colloquialisms inside formal TEF Section B reader letters', 'Repérer les glissements familiers fautifs dans une lettre de section B'),
      b('Keep EO Section B persuasive speech vivid and natural without stiff legal prose', 'Conserver un oral de section B vivant et naturel sans raideur administrative'),
    ],
    12,
    [
      exam(
        b('How TEF C1 examiners grade register agility', 'Comment les correcteurs TEF C1 évaluent le registre'),
        b(
          'At **C1 (NCLC 9-10)**, register accuracy depends on **context**, not on always using the fanciest word:\n- **EE Sections A & B** (news story & reader letter): **courant soigné / soutenu** (no *truc*, *galère*, *bosser*, *du coup*).\n- **EO Section A** (phone call to a stranger/institution): **courant poli** (*vous*, polite indirect requests).\n- **EO Section B** (persuading a close friend): **courant vif / familier maîtrisé** (*tu*, idiomatic warmth like *ça vaut le coup*, *tu vas voir*, without vulgarity or bookish stiffness).',
          'Au **C1 (NCLC 9-10)**, la justesse du registre dépend de la **situation**, et non du mot le plus pompeux :\n- **EE Sections A et B** (fait divers et lettre formelle) : **courant soigné / soutenu** (bannissez *truc, galère, bosser, du coup*).\n- **EO Section A** (appel téléphonique officiel) : **courant poli** (*vous*, questions courtoises).\n- **EO Section B** (convaincre un ami proche) : **courant vif / familier maîtrisé** (*tu*, formules naturelles sans vulgarité ni ton de dissertation).',
        ),
      ),
      card(
        b('The three-tier register ladder on six core TEF themes', 'L’échelle des trois registres sur six thèmes du TEF'),
        b(
          'Compare how the same idea moves smoothly from informal speech to formal editorial prose.',
          'Observez comment une même idée passe de l’oral spontané à l’écrit soutenu.',
        ),
        {
          table: {
            head: [b('Familier (oral)', 'Familier'), b('Courant (standard)', 'Courant'), b('Soutenu (écrit C1)', 'Soutenu')],
            rows: [
              ['ça coûte une blinde', 'c’est très cher', 'le coût en est prohibitif'],
              ['bosser / galérer', 'travailler / avoir du mal', 'œuvrer / éprouver des difficultés'],
              ['se planter', 'échouer / se tromper', 'essuyer un échec / commettre une erreur'],
              ['un appart / une piaule', 'un appartement / un logement', 'un domicile / une résidence'],
              ['se prendre la tête', 's’inquiéter / compliquer', 'concevoir des craintes / tergiverser'],
              ['un truc bizarre', 'une chose étrange', 'un phénomène singulier'],
            ],
          },
        },
      ),
      flash(
        b('High-yield C1 register vocabulary', 'Lexique clé de la maîtrise des registres C1'),
        [
          ['prohibitif', b('prohibitively expensive', 'd’un prix excessif qui dissuade')],
          ['éprouver des difficultés', b('to experience difficulties', 'rencontrer des obstacles (soutenu)')],
          ['essuyer un revers', b('to suffer a setback', 'subir un échec (soutenu)')],
          ['à l’inverse', b('conversely / on the contrary', 'au contraire (structuré)')],
          ['prendre la mesure de', b('to grasp the full scale of', 'évaluer toute l’importance de')],
          ['se prendre la tête (fam.)', b('to stress / overthink (casual)', 's’inquiéter inutilement (familier)')],
        ],
      ),
      doc(
        DOC_CLASH,
        b('In DOC_CLASH, which part creates a jarring register clash in a letter to the Mayor?', 'Dans ce brouillon adressé à la Maire, quel passage crée une rupture de registre inacceptable ?'),
        [
          b('« va coûter une blinde aux contribuables, et du coup personne ne comprend »', '« va coûter une blinde aux contribuables, et du coup personne ne comprend »'),
          b('« répond à une attente légitime des habitants qui souhaitent soutenir l’économie locale »', '« répond à une attente légitime des habitants qui souhaitent soutenir l’économie locale »'),
          b('« les plans actuels présentent des lacunes préoccupantes »', '« les plans actuels présentent des lacunes préoccupantes »'),
          b('« Il convient dès lors de revoir le devis avant la rentrée. »', '« Il convient dès lors de revoir le devis avant la rentrée. »'),
        ],
        {
          explain: b('« Coûter une blinde » (slangy familiar) and « du coup » (spoken filler) clash violently with « Madame la Maire » and « Il convient dès lors ».', '« Coûter une blinde » et « du coup » détonnent brutalement dans une lettre administrative soutenue.'),
        },
      ),
      mc(
        P.best,
        [
          'Le montant de cette réfection s’avère prohibitif et suscite l’incompréhension des riverains.',
          'Ce truc de rénovation coûte un bras et ça énerve franchement tout le quartier.',
          'Les travaux sont super chers, du coup les voisins râlent beaucoup.',
          'Cette dépense financière pécuniaire s’avère méga élevée pour les gens.',
        ],
        {
          fr: 'Quelle phrase remplace élégamment « ça va coûter une blinde, et du coup personne ne comprend » dans une lettre de section B ?',
          explain: b('« S’avère prohibitif et suscite l’incompréhension » keeps crisp, natural soutenu consistency.', '« S’avère prohibitif et suscite l’incompréhension » offre un registre soutenu homogène et sobre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['se planter', b('essuyer un échec', 'échouer (soutenu)')],
          ['bosser sans relâche', b('œuvrer avec constance', 'travailler durablement (soutenu)')],
          ['un truc inquiétant', b('une anomalie préoccupante', 'fait étrange (soutenu)')],
          ['en avoir marre', b('être excédé par', 'ne plus supporter (soutenu)')],
          ['ça vaut le coup', b('cela mérite considération', 'présente un réel intérêt (soutenu)')],
        ],
        true,
      ),
      sort(
        b('Sort each sentence by register: Familier (friendly EO Sec B), Courant (EO Sec A / neutral), or Soutenu (EE Sec B / press).', 'Classez chaque phrase selon son registre : familier (EO-B amical), courant (EO-A / neutre), ou soutenu (EE-B / presse).'),
        [b('Familier (friendly oral)', 'Familier (oral amical)'), b('Courant (standard)', 'Courant (standard)'), b('Soutenu (formal prose)', 'Soutenu (écrit C1)')],
        [
          ['Franchement, on va pas se prendre la tête pour un simple samedi matin !', 0],
          ['Pourriez-vous me préciser si le dossier complet est bien enregistré ?', 1],
          ['On ne saurait tolérer une telle opacité dans l’attribution des crédits.', 2],
          ['C’est galère de se garer là-bas, mais en métro on y est en dix minutes.', 0],
          ['Les usagers attendent des horaires plus réguliers dès l’automne.', 1],
          ['Force est de constater que cette mesure demeure insuffisante.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Loin d’être une simple formalité, ce chantier comporte un coût ___ ; aussi le conseil cherche-t-il un ___ durable avant de ___ des fonds supplémentaires.',
        [['exorbitant'], ['compromis'], ['solliciter']],
        {
          choices: [
            ['exorbitant', 'super cher', 'dingue'],
            ['compromis', 'truc', 'machin'],
            ['solliciter', 'gratter', 'bosser'],
          ],
          explain: b('Formal editorial registers call for « coût exorbitant », « compromis durable », and « solliciter des fonds ».', 'Un écrit soutenu exige un lexique homogène : « coût exorbitant », « compromis », « solliciter des fonds ».'),
        },
      ),
      ord(
        P.order,
        'Il convient dès lors de reconsidérer ce projet dont le coût demeure prohibitif.',
        {
          tr: b('It is therefore appropriate to reconsider this project, whose cost remains prohibitive.', 'Il convient dès lors de reconsidérer ce projet dont le coût demeure prohibitif.'),
          extra: ['truc'],
          explain: b('Il convient dès lors de + reconsidérer ce projet + dont le coût demeure prohibitif.', 'Connecteur soutenu (« dès lors ») + relatif « dont » + adjectif précis (« prohibitif »).'),
        },
      ),
      say(
        'Écoute, à deux ça ne nous engage à rien, et au pire on aura passé une super soirée !',
        b('Listen, for just the two of us it doesn’t commit us to anything, and at worst we’ll have had a great evening!', 'Écoute, à deux ça ne nous engage à rien, et au pire on passera une excellente soirée !'),
        { tip: b('Keep EO Section B friendly and natural (« ça ne nous engage à rien », « au pire ») without stiff essay phrases.', 'Gardez un ton chaleureux et idiomatique adapté à un dialogue entre amis (Section B orale).') },
      ),
    ],
    [
      b('Match register to task: EE = courant soigné/soutenu; EO Sec A = courant poli (vous); EO Sec B = courant vif / familier maîtrisé (tu).', 'Adaptez le registre à l’épreuve : EE (soutenu), EO-A (courant poli), EO-B (courant vif avec tutoiement).'),
      b('Hunt down jarring spoken fillers in formal letters (truc, du coup, galère, une blinde, bosser).', 'Traquez les marques familières (truc, du coup, galère, bosser) dans vos écrits formels.'),
      b('Conversely, never recite stiff legalistic prose (« je m’inscris en faux ») to a friend during EO Section B.', 'Inversement, évitez la raideur livresque face à un ami en section B orale.'),
    ],
    [
      ['prohibitif', b('prohibitively high / deterrent', 'si élevé qu’il décourage')],
      ['tergiverser', b('to stall / prevaricate', 'hésiter longtemps sans décider')],
      ['exorbitant', b('exorbitant / excessive', 'excessif, hors de proportion')],
      ['une lacune', b('a gap / shortcoming', 'manque, insuffisance')],
      ['un revirement', b('a sudden U-turn / reversal', 'changement brusque d’attitude')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-19-l2-syntax-registers', 'tef26-gr-19-l2-syntaxe-registres'],
    b('Syntax across registers: negation, questions, relatives & connectors', 'La syntaxe selon le registre : négation, interrogation et connecteurs'),
    b('Upgrade informal grammar (dropped ne, du coup, que instead of dont) into crisp C1 syntax, while decoding casual speech accurately.', 'Transformer négations, interrogations et connecteurs selon le registre, tout en décodant l’oral familier avec précision.'),
    [
      b('Track how questions, negation, and emphasis shift across familier, courant, and soutenu syntax', 'Maîtriser les variantes syntaxiques de la négation, de l’interrogation et de l’insistance'),
      b('Eliminate non-standard oral connectors (du coup, genre, en fait) from formal TEF writing', 'Remplacer les connecteurs oraux (du coup, genre, en fait) par dès lors, dans la mesure où, à vrai dire'),
      b('Preserve mandatory formal relatives (dont, auquel, ce dont) instead of colloquial « que »', 'Employer avec rigueur les relatifs dont, auquel et ce dont à la place du « que » relâché'),
    ],
    12,
    [
      trap(
        b('Register shows in GRAMMAR first, not just fancy nouns', 'Le registre se trahit d’abord dans la SYNTAXE'),
        b(
          'Even with formal nouns, dropping **ne** (*« On peut pas nier »*), starting every sentence with **Du coup**, using **est-ce que** in a formal editorial, or writing the spoken error *« le projet que je te parle »* instead of **dont je te parle** instantly marks a C1 script down. Grammar and connectors carry the whole tone of a text.',
          'Même avec un beau vocabulaire, omettre **ne** (*« On peut pas accepter »*), multiplier **du coup**, écrire **est-ce que** dans une lettre soutenue ou utiliser *« le projet que je te parle »* au lieu de **dont je te parle** trahit aussitôt un écart de registre.',
        ),
      ),
      card(
        b('Four grammatical pillars across the three registers', 'Quatre piliers grammaticaux sur les trois registres'),
        b(
          'Shift seamlessly between casual speech, standard phone politeness, and formal essay prose.',
          'Passez d’un registre à l’autre sur les mêmes structures grammaticales.',
        ),
        {
          table: {
            head: [b('Feature', 'Structure'), b('Familier', 'Familier'), b('Courant', 'Courant'), b('Soutenu', 'Soutenu')],
            rows: [
              [b('Question', 'Question'), 'Ça coûte combien ?', 'Est-ce que ça coûte cher ?', 'Quel en est le montant ?'],
              [b('Negation', 'Négation'), 'J’en sais rien.', 'Je ne sais pas.', 'Je ne saurais vous le dire.'],
              [b('Consequence', 'Conséquence'), 'du coup / alors', 'donc / par conséquent', 'dès lors / aussi (+ inv.)'],
              [b('Cause', 'Cause'), 'parce que / vu que', 'puisque / étant donné que', 'dans la mesure où / attendu que'],
            ],
          },
        },
      ),
      flash(
        b('High-register syntactic connectors', 'Connecteurs et tournures syntaxiques C1'),
        [
          ['dès lors', b('consequently / from then on', 'par conséquent, dès ce moment')],
          ['dans la mesure où', b('insofar as / given that', 'étant donné que, puisque')],
          ['à vrai dire', b('to tell the truth (formal)', 'en réalité (soutenu)')],
          ['quand bien même (+ cond.)', b('even if / even though', 'même si (soutenu + conditionnel)')],
          ['je ne saurais dire', b('I could not say (formal)', 'je ne peux pas dire (sans « pas »)')],
          ['faute de quoi', b('failing which / otherwise', 'sinon, à défaut de cela (soutenu)')],
        ],
      ),
      hear(
        'Écoutez ce contraste entre deux témoignages recueillis à la sortie de la gare. D’abord un usager excédé : « Franchement, on sait jamais à quelle heure le train passe, du coup je rate ma correspondance trois fois par semaine, ça me saoule ! » Puis la porte-parole du réseau : « À vrai dire, nous ne saurions garantir une ponctualité parfaite tant que les travaux d’aiguillage se poursuivent ; dès lors, des horaires provisoires restent en vigueur. »',
        b('Which statement accurately compares the two speakers’ syntax and meaning?', 'Quelle analyse résume fidèlement la syntaxe et le propos des deux intervenants ?'),
        [
          b('Both cite schedule disruptions, yet the commuter uses familiar dropped-ne syntax (« on sait jamais », « du coup ») while the spokesperson uses formal negation without pas (« nous ne saurions ») and « dès lors ».', 'Les deux évoquent les perturbations, mais l’usager parle de façon familière (« on sait jamais », « du coup ») tandis que la porte-parole emploie « nous ne saurions » et « dès lors ».'),
          b('The spokesperson denies there are any delays or switch repairs on the rail line.', 'La porte-parole nie l’existence de travaux d’aiguillage sur la ligne.'),
          b('The commuter says trains are always punctual three times a week.', 'L’usager affirme que son train est ponctuel trois fois par semaine.'),
          b('The spokesperson uses familiar slang to calm commuters down.', 'La porte-parole emploie un ton très familier pour rassurer les voyageurs.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Notice « on sait jamais / du coup / ça me saoule » (familier) vs « À vrai dire / nous ne saurions / dès lors » (soutenu).', 'L’usager cumule élision de « ne » et « du coup » (familier) ; la porte-parole emploie « ne saurions » sans « pas » et « dès lors » (soutenu).'),
        },
      ),
      mc(
        P.best,
        [
          'Les crédits ont été gelés ; dès lors, le projet doit être reporté à l’automne.',
          'Les crédits ont été gelés, du coup le projet doit être reporté à l’automne.',
          'Les crédits ont été gelés, alors bon le projet doit être reporté à l’automne.',
          'Les crédits ont été gelés, comme ça le projet doit être reporté à l’automne.',
        ],
        {
          fr: 'Dans une lettre de section B, remplacez « du coup » par la formulation la plus adaptée :',
          explain: b('« Dès lors » (or « par conséquent ») replaces spoken « du coup » cleanly in formal French.', '« Dès lors » remplace élégamment le tic oral « du coup » dans une lettre formelle.'),
        },
      ),
      mc(
        P.best,
        [
          'La réforme fiscale dont tout le monde débat depuis mars sera votée demain.',
          'La réforme fiscale que tout le monde débat depuis mars sera votée demain.',
          'La réforme fiscale où tout le monde débat depuis mars sera votée demain.',
          'La réforme fiscale de quoi tout le monde débat depuis mars sera votée demain.',
        ],
        {
          fr: 'Choisissez la phrase grammaticalement irréprochable (on dit « débattre de quelque chose ») :',
          explain: b('« Débattre DE quelque chose » requires the relative pronoun « dont », never « que ».', 'Le verbe « débattre de » exige le pronom relatif « dont », jamais « que ».'),
        },
      ),
      gap(
        P.completeText,
        'Madame, nous ne ___ valider votre inscription sans pièce justificative ; ___ quoi le dossier restera suspendu, ___ la réglementation exige un contrôle complet.',
        [['saurions'], ['faute de'], ['dans la mesure où']],
        {
          choices: [
            ['saurions', 'pouvons pas', 'saurons pas'],
            ['faute de', 'du coup', 'genre de'],
            ['dans la mesure où', 'vu que', 'comme quoi'],
          ],
          explain: b('nous ne saurions (+ inf., no pas); faute de quoi (failing which); dans la mesure où (insofar as / formal because).', 'Négation soutenue sans « pas » (« nous ne saurions »), « faute de quoi » et « dans la mesure où ».'),
        },
      ),
      sort(
        b('Sort each syntactic feature: Spoken / Familiar vs Formal C1 Writing (EE Sec B).', 'Classez chaque trait syntaxique : oral familier ou écrit soutenu (EE Sec B).'),
        [b('Spoken / Familiar', 'Oral / Familier'), b('Formal C1 Writing', 'Écrit soutenu C1')],
        [
          ['C’est pas possible de faire ça.', 0],
          ['On ne saurait accepter une telle démarche.', 1],
          ['Le dossier que je t’ai parlé hier.', 0],
          ['Le dossier dont je vous ai entretenu hier.', 1],
          ['Du coup, on a laissé tomber.', 0],
          ['Dès lors, nous avons renoncé à cette option.', 1],
        ],
      ),
      ord(
        P.order,
        'Dans la mesure où les délais expirent demain, nous devons agir sans tarder.',
        {
          tr: b('Insofar as the deadlines expire tomorrow, we must act without delay.', 'Dans la mesure où les délais expirent demain, nous devons agir sans tarder.'),
          extra: ['du'],
          explain: b('Dans la mesure où + les délais expirent demain, + nous devons agir sans tarder.', 'Subordonnée de cause soutenue (« dans la mesure où ») en tête de phrase.'),
        },
      ),
      dict(
        'À vrai dire, je ne saurais affirmer si cette mesure produira l’effet escompté.',
        {
          voice: 'm2',
          hint: b('Watch the formal negation without « pas » (« je ne saurais ») and past participle « escompté » (masculine singular agreeing with « effet »).', 'Attention à la négation sans « pas » (« je ne saurais ») et à « l’effet escompté ».'),
        },
      ),
    ],
    [
      b('Syntax signals register immediately: restore full ne… pas (or formal ne alone with savoir/pouvoir/oser/cesser) in all writing.', 'La syntaxe marque le registre : rétablissez « ne » (ou « ne saurions » sans pas) dans tout texte écrit.'),
      b('Replace oral « du coup » and « vu que » with « dès lors / par conséquent » and « dans la mesure où / étant donné que ».', 'Remplacez « du coup » et « vu que » par « dès lors » et « dans la mesure où ».'),
      b('Keep relative pronouns exact (dont for verbs with de, auquel for verbs with à) instead of casual « que ».', 'Respectez les relatifs précis (dont, auquel) au lieu du « que » relâché.'),
    ],
    [
      ['dès lors', b('therefore / from then on', 'par conséquent, dès ce moment')],
      ['faute de quoi', b('failing which / otherwise', 'à défaut de cela, sinon')],
      ['dans la mesure où', b('insofar as / since', 'étant donné que')],
      ['quand bien même', b('even if (+ conditional)', 'même si (suivi du conditionnel)')],
      ['escompté', b('expected / hoped-for', 'attendu, espéré')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-19-l3-live-switching', 'tef26-gr-19-l3-bascule-orale'],
    b('Live switching: EO Section A (vous) vs EO Section B (tu)', 'Bascule en direct : EO Section A (vous) et Section B (tu)'),
    b('Master real-time register switching across a formal phone inquiry and an engaging persuasion role-play with a friend.', 'Maîtriser le passage immédiat de l’appel administratif formel au dialogue amical persuasif.'),
    [
      b('Conduct a courteous EO Section A phone call using vous and polished indirect questions', 'Mener un appel de section A (vous) avec questions indirectes courtoises'),
      b('Persuade a sceptical friend naturally in EO Section B (tu) without sounding stiff or vulgar', 'Convaincre un ami sceptique en section B (tu) avec naturel, humour et chaleur'),
      b('Adapt openings, concessions, and closings instantaneously between formal and familiar partners', 'Adapter formules d’ouverture, concessions et clôtures selon l’interlocuteur'),
    ],
    13,
    [
      exam(
        b('The 15-minute TEF Speaking switch: Section A -> Section B', 'La bascule des 15 minutes d’oral au TEF : Section A -> Section B'),
        b(
          'In the TEF Speaking exam, you have **5 minutes** for Section A (a phone call to a stranger/institution: polite **vous**, crisp indirect questions like *« Auriez-vous l’obligeance de… »*), followed immediately by **10 minutes** for Section B (persuading a close friend: warm **tu**, upbeat colloquial idioms like *« Franchement, tu vas voir »*, *« Au pire »*). Failing to switch registers loses points on pragmatic competence.',
          'À l’épreuve orale du TEF, vous enchaînez **5 minutes** de Section A (appel téléphonique formel au **vous** avec questions polies) puis **10 minutes** de Section B (persuasion amicale au **tu**, vivacité idiomatique sans vulgarité). Ne pas changer de ton entre les deux sections pénalise la compétence pragmatique.',
        ),
      ),
      dlg(
        b('EO Section A: Calling City Hall about a delayed cultural grant', 'EO Section A : appeler la mairie pour une subvention en retard'),
        b('You are calling a municipal clerk (vous) to clarify why your association’s grant payment has not arrived.', 'Vous appelez une employée municipale (vous) pour connaître l’état d’un dossier de subvention culturelle.'),
        [['Employée municipale', 'f'], ['Vous', 'm']],
        [
          [0, 'Mairie de Sherbrooke, service des subventions culturelles, bonjour. Que puis-je faire pour vous ?'],
          [1, {
            options: [
              'Bonjour Madame, je vous appelle au sujet du dossier 418 : auriez-vous l’amabilité de vérifier si le versement a déjà été validé ?',
              'Salut ! Dis-moi, notre subvention est bloquée ou quoi ? Ça commence à faire long !',
              'Madame, j’exige dès lors que vous m’octroyiez derechef l’allocation pécuniaire susmentionnée.',
            ],
            explain: b('Polite « vous » + « je vous appelle au sujet de » + conditional « auriez-vous l’amabilité de… » hits the exact Section A register.', 'Vouvoiement courtois, motif clair et question conditionnelle polie : le ton exact de la section A.'),
          }],
          [0, 'Je regarde cela tout de suite. Il manque visiblement une signature sur votre relevé bancaire joint hier.'],
          [1, {
            options: [
              'Je vous remercie de me le signaler. Pourriez-vous me préciser à quelle adresse courriel je dois transmettre le document corrigé aujourd’hui même ?',
              'Ah zut, c’est vraiment galère ces papiers ! Je te l’envoie par texto si tu veux ?',
              'Faute de quoi je devrai saisir votre hiérarchie sans délai supplémentaire.',
            ],
            explain: b('Warm gratitude + crisp indirect question (« Pourriez-vous me préciser… ») keeps cooperation smooth and professional.', 'Remerciement courtois et demande précise au vouvoiement, sans familiarité ni menace déplacée.'),
          }],
        ],
        true,
      ),
      dlg(
        b('EO Section B: Persuading a close friend to join a bike-repair co-op', 'EO Section B : convaincre une amie de rejoindre un atelier vélo'),
        b('Immediately after the phone call, persuade your friend Amélie (tu) to spend Saturday morning at a community bike-repair workshop.', 'Juste après votre appel, convainquez votre amie Amélie (tu) de vous accompagner samedi matin à un atelier vélo associatif.'),
        [['Amélie (amie)', 'f2'], ['Vous', 'm']],
        [
          [0, 'Franchement, passer mon samedi matin les mains dans le cambouis alors que j’y connais rien en mécanique, ça me tente moyen…'],
          [1, {
            options: [
              'Mais justement, t’inquiète pas ! Les bénévoles montrent tout étape par étape, et tu verras, réparer ton vélo toi-même c’est super satisfaisant.',
              'Chère amie, je m’inscris en faux contre ta réticence et t’invite dès lors à œuvrer avec nous.',
              'De toute façon tu dis toujours non, donc reste chez toi si ça te saoule.',
            ],
            explain: b('Warm « tu » reassurance (« t’inquiète pas », « tu verras », « super satisfaisant ») matches genuine friendship in EO Section B.', 'Tutoiement chaleureux, empathie et enthousiasme naturel : ni raidissement livresque ni brusquerie.'),
          }],
          [0, 'Ouais, mais si je casse un truc sur mon vélo, j’ai plus rien pour aller bosser lundi !'],
          [1, {
            options: [
              'Aucun risque : on touche à rien sans qu’un mécano vérifie derrière, et au pire le café du coin offre les croissants après ! Allez, laisse-toi tenter !',
              'Soyez assurée que notre organisme se porte garant de l’intégrité technique de votre bicyclette.',
              'À vrai dire, je ne saurais garantir si ton dérailleur survivra, faute de quoi tu marcheras.',
            ],
            explain: b('Reassure practically in natural spoken French (« on touche à rien sans… », « au pire… », « laisse-toi tenter »).', 'Réponse rassurante et vivante entre amis, parfaitement calibrée pour convaincre en section B.'),
          }],
        ],
      ),
      mc(
        P.best,
        [
          'Écoute, à ce tarif-là on ne risque vraiment rien : viens tester une séance avec moi et tu décideras ensuite !',
          'Écoute, à ce tarif-là il convient dès lors que tu souscrives derechef à cette initiative.',
          'Écoute, si tu refuses encore ce truc tu me déçois grave, c’est relou.',
          'Écoute, je ne saurais trop t’exhorter à participer nonobstant tes réserves.',
        ],
        {
          fr: 'Quelle réplique convient le mieux pour convaincre un ami (EO Section B, niveau C1) ?',
          explain: b('Natural, upbeat persuasion (« à ce tarif-là », « viens tester… et tu décideras ensuite ») avoids both slangy rudeness and archaic pompousness (« nonobstant », « derechef »).', 'Persuasion amicale fluide et élégante, sans argot excessif ni emphase ridicule.'),
        },
      ),
      mc(
        P.best,
        [
          'Bonjour Madame, je me permets de vous contacter afin de connaître les modalités d’inscription.',
          'Bonjour Madame, dis-moi vite comment on s’inscrit à votre truc, s’il te plaît.',
          'Salut la compagnie, je voudrais savoir si c’est possible de s’inscrire maintenant.',
          'Madame, j’ai l’honneur de solliciter votre haute bienveillance pour m’inscrire.',
        ],
        {
          fr: 'Quelle ouverture convient le mieux au début d’un appel téléphonique (EO Section A) ?',
          explain: b('« Je me permets de vous contacter afin de connaître… » is polite, clear, and standard without sounding archaic.', 'Formule de section A idéale : claire, courtoise et professionnelle sans obséquiosité excessive.'),
        },
      ),
      flash(
        b('Ready-to-use EO Section A vs Section B switches', 'Formules réflexes : Section A (vous) vs Section B (tu)'),
        [
          ['Auriez-vous l’amabilité de…', b('EO-A polite request (vous)', 'demande polie au téléphone (vous)')],
          ['Je vous appelle au sujet de…', b('EO-A clear opening (vous)', 'ouverture d’appel claire (vous)')],
          ['Sans vouloir vous importuner…', b('EO-A tactful follow-up (vous)', 'relance courtoise (vous)')],
          ['Franchement, tu vas voir…', b('EO-B enthusiastic pitch (tu)', 'élan amical persuasif (tu)')],
          ['À deux, ça va passer vite !', b('EO-B reassuring friend (tu)', 'réassurance chaleureuse entre amis (tu)')],
          ['Laisse-toi tenter !', b('EO-B natural closing nudge (tu)', 'invitation finale amicale (tu)')],
        ],
      ),
      pairs(
        P.match,
        [
          ['T’inquiète, ça va le faire !', b('Soyez assuré de la faisabilité du projet.', 'équivalent soutenu')],
          ['C’est galère pour se garer.', b('Le stationnement s’avère problématique.', 'équivalent soutenu')],
          ['On perd rien à essayer.', b('Cette démarche ne présente aucun risque majeur.', 'équivalent soutenu')],
          ['Ça coûte un bras !', b('Cela engendre des frais considérables.', 'équivalent soutenu')],
          ['J’y crois moyen…', b('Ce dispositif suscite de sérieuses réserves.', 'équivalent soutenu')],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Bonjour Monsieur, je ___ savoir si mon attestation est prête ; ___ m’indiquer s’il faut ___ d’un justificatif de domicile lors du retrait ?',
        [['voudrais'], ['pourriez-vous'], ['disposer']],
        {
          choices: [
            ['voudrais', 'veux trop', 'exige de'],
            ['pourriez-vous', 'tu peux', 'veuillez bien de'],
            ['disposer', 'ramener un truc', 'chopper'],
          ],
          explain: b('Polite EO-A conditional requests: « je voudrais savoir » + « pourriez-vous m’indiquer » + standard verb « disposer de ».', 'Registre courant poli pour un appel de section A : conditionnel de politesse et lexique précis.'),
        },
      ),
      say(
        'Bonjour Madame, auriez-vous l’obligeance de vérifier mon dossier ? Écoute, fais-moi confiance, ça va vraiment nous changer les idées !',
        b('Hello Madam, would you kindly check my file? Listen, trust me, it will really take our minds off things!', 'Bonjour Madame, auriez-vous l’obligeance de vérifier mon dossier ? Écoute, fais-moi confiance, ça va vraiment nous changer les idées !'),
        { tip: b('Pause slightly between sentence 1 (calm polite vous) and sentence 2 (warm upbeat tu) to practise the exact TEF transition!', 'Marquez une pause entre le vouvoiement calme de la phrase 1 et le tutoiement enthousiaste de la phrase 2.'), },
      ),
      ord(
        P.order,
        'Pourriez-vous me préciser à quel moment le versement sera effectué ?',
        {
          tr: b('Could you let me know when the payment will be made?', 'Pourriez-vous me préciser à quel moment le versement sera effectué ?'),
          extra: ['est-ce'],
          explain: b('Polite indirect question with inverted « Pourriez-vous » (no « est-ce que »!).', 'Question indirecte courtoise avec inversion (« Pourriez-vous me préciser… »), sans « est-ce ».'),
        },
      ),
    ],
    [
      b('Switch immediately after EO Section A (polite vous + indirect questions) into EO Section B (natural tu + upbeat idioms).', 'Basculez sans transition raide de l’appel poli (vous) à la persuasion amicale (tu).'),
      b('Avoid archaic pompousness (« nonobstant », « derechef ») in everyday friend role-plays.', 'Évitez l’emphase archaïque dans un dialogue amical en section B.'),
      b('Keep EO Section A free of dropped « ne », impatient interjections, or casual « truc / galère ».', 'Préservez un ton posé et courtois pendant toute la section A au téléphone.'),
    ],
    [
      ['un versement', b('a payment / disbursement', 'somme versée sur un compte')],
      ['avoir l’obligeance de', b('to be kind enough to', 'avoir l’amabilité de (courtois)')],
      ['le cambouis', b('grease / grime (mechanical)', 'graisse noire des engrenages')],
      ['se porter garant', b('to vouch for / guarantee', 'répondre de la fiabilité de')],
      ['sans vouloir vous importuner', b('without wishing to trouble you', 'sans vouloir vous déranger')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-19-l4-editorial-polishing', 'tef26-gr-19-l4-polissage-editorial'],
    b('Editorial polishing & self-editing clinic for C1 Writing', 'Polissage éditorial et auto-correction pour l’écrit C1'),
    b('Upgrade vague filler verbs (faire, mettre, avoir, être) and spoken pronouns (ça, on) into crisp editorial prose.', 'Remplacer verbes passe-partout (faire, mettre, avoir) et pronoms oraux (ça, on) par une prose C1 précise.'),
    [
      b('Spot vague verbs, oral hedges, and sloppy pronouns in a flawed institutional draft', 'Repérer verbes vagues, adverbes flous et pronoms relâchés dans un brouillon'),
      b('Substitute C1 collocations (allouer des crédits, instaurer, se heurter à, souscrire à)', 'Substituer des collocations C1 exactes (allouer, instaurer, se heurter à, souscrire à)'),
      b('Rewrite an informal spoken argument into a polished 95-130 word EE Section B paragraph', 'Réécrire un argument oral familier en paragraphe soutenu de section B (95-130 mots)'),
    ],
    13,
    [
      tip(
        b('The 3-pass C1 self-editing filter before clicking Submit', 'Le contrôle en 3 étapes avant de valider votre copie'),
        b(
          'Spend the last 4 minutes of TEF Writing hunting three high-impact weaknesses:\n1. **Oral pronouns**: replace **ça** with **cela / ce dispositif** and vague **on** with **nous / les usagers / la collectivité / on ne saurait**.\n2. **Vague filler verbs**: upgrade **faire / mettre / avoir / dire** into **instaurer / allouer / rencontrer / réfuter**.\n3. **Spoken hedges**: cut **un peu, pas mal, vraiment, genre, du coup**.',
          'Consacrez vos 4 dernières minutes d’expression écrite à traquer trois faiblesses :\n1. **Pronoms oraux** : remplacez **ça** par **cela / cette mesure**, et le **on** vague par **les citoyens / la collectivité / on ne saurait**.\n2. **Verbes passe-partout** : hissez **faire / mettre / avoir / dire** vers **instaurer / allouer / se heurter à / réfuter**.\n3. **Adverbes relâchés** : supprimez **un peu, pas mal, vraiment, genre, du coup**.',
        ),
      ),
      card(
        b('Upgrading weak B1-B2 phrasing into C1 editorial prose', 'Élever des tournures B1-B2 vers la prose éditoriale C1'),
        b(
          'Compare common draft phrases against high-band TEF Section B equivalents.',
          'Comparez des formulations courantes à leurs équivalents de haut niveau C1.',
        ),
        {
          table: {
            head: [b('Weak / oral draft', 'Brouillon faible / oral'), b('Polished C1 equivalent', 'Version C1 soignée')],
            rows: [
              ['avoir un gros problème', 'se heurter à un obstacle majeur'],
              ['mettre plus d’argent dans', 'allouer davantage de crédits à'],
              ['faire une nouvelle règle', 'instaurer / promulguer une mesure'],
              ['être d’accord avec une idée', 'souscrire à une analyse / une approche'],
              ['dire que ce n’est pas vrai', 'réfuter / contester fermement'],
              ['ça ne marche pas du tout', 'ce dispositif s’avère inopérant'],
            ],
          },
        },
      ),
      doc(
        DOC_MEMO,
        b('In DOC_MEMO, which set of replacements turns the informal message into professional French?', 'Dans cette note interne, quel ensemble de corrections rétablit un registre professionnel impeccable ?'),
        [
          b('Replace « on a eu pas mal de galères » -> « nous avons rencontré des difficultés techniques »; « Du coup » -> « Par conséquent »; « bosser / truc / râler » -> « œuvrer / la bascule / s’inquiéter ».', 'Remplacer « on a eu pas mal de galères » -> « nous avons rencontré des difficultés » ; « Du coup » -> « Par conséquent » ; « bosser / truc / râler » -> « œuvrer / l’outil / s’alarmer ».'),
          b('Keep « pas mal de galères » and « truc », and only replace « Bonjour à tous » with « Madame ». ', 'Conserver « pas mal de galères » et « truc », en changeant juste « Bonjour à tous » par « Madame ».'),
          b('Replace « vendredi » with « la fin de semaine prochaine » while keeping « râler » and « bosser ».', 'Changer seulement « vendredi » en gardant « râler » et « bosser ».'),
          b('Add « Genre » before « deux ou trois bugs » to sound warmer to staff.', 'Ajouter « Genre » devant « deux ou trois bugs » pour adoucir le ton.'),
        ],
        {
          explain: b('Eliminate « pas mal de galères », « du coup », « bosser », « truc », and « râler » to match institutional prose.', 'Il faut supprimer toutes les marques familières et imprécises (« galères, du coup, bosser, truc, râler »).'),
        },
      ),
      mc(
        P.best,
        [
          'Il convient désormais d’allouer davantage de crédits aux transports collectifs.',
          'Il faut maintenant mettre beaucoup plus de sous dans les transports collectifs.',
          'On doit faire de l’argent pour les bus et métros tout de suite.',
          'Il importe dès lors de poser des financements sur la table pour les transports.',
        ],
        {
          fr: 'Améliorez en registre C1 soutenu : « Il faut mettre plus d’argent dans les transports. »',
          explain: b('« Il convient de + allouer davantage de crédits à » is the idiomatic C1 institutional standard.', '« Il convient de » + « allouer des crédits à » correspond exactement au registre soutenu attendu en EE Section B.'),
        },
      ),
      mc(
        P.best,
        [
          'On ne saurait tolérer une telle dérive budgétaire.',
          'On ne peut vraiment pas accepter ce truc de budget.',
          'Ça se fait pas de gérer un budget comme ça.',
          'Il est interdit que quelqu’un tolère ce machin budgétaire.',
        ],
        {
          fr: 'Améliorez en registre C1 soutenu : « On ne peut vraiment pas accepter ce truc de budget. »',
          explain: b('Formal « on ne saurait + infinitive » + precise noun « une telle dérive budgétaire ».', '« On ne saurait tolérer » (négation sans « pas ») + nom précis (« dérive budgétaire »).'),
        },
      ),
      gap(
        P.completeText,
        'Si notre administration souhaite ___ aux attentes des citoyens sans se ___ à des résistances prévisibles, elle devra ___ des moyens humains durables aux guichets locaux.',
        [['répondre'], ['heurter'], ['allouer']],
        {
          choices: [
            ['répondre', 'dire oui', 'matcher'],
            ['heurter', 'cogner', 'planter'],
            ['allouer', 'donner un peu', 'jeter'],
          ],
          explain: b('répondre aux attentes; se heurter à des résistances; allouer des moyens.', 'Collocations soutenues exactes : « répondre aux attentes », « se heurter à des résistances », « allouer des moyens ».'),
        },
      ),
      sort(
        b('Sort each sentence: Ready for C1 EE Section B vs Needs revision (spoken / vague).', 'Classez chaque phrase : prête pour la copie C1 (EE-B) ou à réécrire (oral / vague).'),
        [b('Ready for C1 EE Sec B', 'Prête pour EE Sec B'), b('Needs revision (oral/vague)', 'À réécrire (oral/vague)')],
        [
          ['On ne saurait souscrire à une réforme aussi précipitée.', 0],
          ['Ça pose vraiment un gros souci pour pas mal de gens.', 1],
          ['Cette expérimentation se heurte à des contraintes logistiques évidentes.', 0],
          ['Du coup, ils ont dû faire un nouveau règlement en vitesse.', 1],
          ['Encore convient-il d’évaluer la portée réelle de cette mesure.', 0],
        ],
      ),
      ord(
        P.order,
        'On ne saurait souscrire à une réforme qui néglige les zones rurales.',
        {
          tr: b('One could hardly endorse a reform that neglects rural areas.', 'On ne saurait souscrire à une réforme qui néglige les zones rurales.'),
          extra: ['truc'],
          explain: b('On ne saurait + souscrire à + une réforme qui néglige les zones rurales.', 'Négation soutenue sans « pas » + verbe précis « souscrire à ».'),
        },
      ),
      hear(
        'Lors de l’émission matinale, la chroniqueuse lance : « Concrètement, les habitants en ont ras le bol d’attendre le bus sous la pluie ! » L’adjoint au maire répond aussitôt : « Madame, nous partageons pleinement l’impatience des usagers ; aussi venons-nous d’allouer des crédits supplémentaires pour accroître la fréquence de la ligne dès novembre. »',
        b('How does the deputy mayor adjust his register compared with the columnist?', 'Comment l’adjoint au maire adapte-t-il son registre face à la chroniqueuse ?'),
        [
          b('He validates the commuters’ frustration while reframing it into formal administrative French (« impatience des usagers », « aussi venons-nous d’allouer »).', 'Il reconnaît la colère des voyageurs tout en la reformulant en registre administratif soutenu (« impatience des usagers », « allouer des crédits »).'),
          b('He mocks the columnist’s wording and denies any wait times exist.', 'Il critique les mots de la chroniqueuse et nie l’existence d’attentes.'),
          b('He switches to street slang to match « ras le bol » word for word.', 'Il reprend des expressions très familières pour imiter « ras le bol ».'),
          b('He announces that bus funding will be cut starting in November.', 'Il annonce la réduction des crédits de la ligne dès novembre.'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Upgrading « en ont ras le bol » -> « l’impatience des usagers » + « aussi venons-nous d’allouer » models C1 register mastery.', 'Il transforme « en ont ras le bol » en « impatience des usagers » et répond avec l’inversion soutenue « aussi venons-nous de ».'),
        },
      ),
      write(
        b('Rewrite into C1 EE Section B prose: The 4-day workweek (95-130 words)', 'Réécriture C1 (EE Section B) : la semaine de quatre jours (95-130 mots)'),
        b('Upgrade this casual spoken pitch into a formal 95-130 word EE Section B editorial paragraph: « Franchement, la semaine de quatre jours c’est super, même si plein de patrons flippent que les gens bossent moins. En fait en Europe ça a marché et il y a moins d’absences. Du coup, faut juste donner un coup de pouce financier aux petites boîtes pour qu’elles s’organisent sans perdre leurs clients ! »', 'Transformez cet argumentaire oral familier en un paragraphe éditorial soutenu de section B (95 à 130 mots) : « Franchement, la semaine de quatre jours c’est super, même si plein de patrons flippent que les gens bossent moins. En fait en Europe ça a marché et il y a moins d’absences. Du coup, faut juste donner un coup de pouce financier aux petites boîtes pour qu’elles s’organisent sans perdre leurs clients ! »'),
        95,
        130,
        [
          b('Eliminates all familiar terms (super, flippent, bossent, boîtes, du coup, ça)', 'Supprime toutes les marques familières (super, flippent, bossent, boîtes, du coup, ça)'),
          b('Uses C1 verbs and connectors (instaurer, se heurter à, allouer des crédits, aussi convient-il, dès lors)', 'Emploie des verbes et connecteurs soutenus (instaurer, se heurter à, allouer, dès lors)'),
          b('Stays between 95 and 130 words with balanced nuance', 'Respecte la longueur de 95 à 130 mots avec nuance et concession'),
        ],
        'Instaurer la semaine de quatre jours dans le secteur tertiaire constitue désormais une piste sérieuse, loin des simples slogans électoraux. Certes, une telle réorganisation se heurte d’abord à la crainte de voir la productivité fléchir ou les coûts salariaux grimper. Toutefois, les expérimentations menées en Europe montrent que des horaires condensés réduisent nettement l’absentéisme tout en stimulant l’engagement des équipes. Aussi convient-il d’allouer des crédits d’accompagnement aux PME afin qu’elles adaptent leurs outils sans compromettre le service aux clients. Souscrire à cette réforme suppose d’évaluer l’efficacité au résultat obtenu plutôt qu’au temps de présence passive au bureau. Dès lors, moderniser le rythme de travail s’avère bénéfique pour l’ensemble de la collectivité.',
        {
          phrases: ['constitue désormais', 'se heurte d’abord à', 'Aussi convient-il d’allouer', 'Souscrire à cette réforme', 'Dès lors'],
          modelNote: b('Zero « ça », zero « du coup », zero « bosser ». Every spoken filler became a precise C1 collocation while preserving the concession + argument + solution flow.', 'Aucun « ça » ni « du coup » : chaque idée orale est portée au registre soutenu avec concession et proposition concrète.'),
        },
      ),
    ],
    [
      b('Run the 3-pass edit on every formal draft: replace « ça/on » vagueness, upgrade « faire/mettre/avoir », cut « du coup/un peu/genre ».', 'Relisez toute copie formelle en trois étapes : pronoms (ça/on), verbes vagues (faire/mettre/avoir) et tics oraux (du coup/un peu).'),
      b('Deploy precise editorial verbs: instaurer, allouer, se heurter à, souscrire à, réfuter.', 'Employez les verbes éditoriaux justes : instaurer, allouer, se heurter à, souscrire à, réfuter.'),
      b('Keep concessions formal (« Certes… Toutefois… Aussi convient-il… ») rather than casual « Mais bon ». ', 'Structurez vos concessions avec « Certes… Toutefois… Aussi convient-il… ».'),
    ],
    [
      ['allouer des crédits', b('to allocate funding', 'attribuer des fonds publics')],
      ['instaurer', b('to establish / introduce (a system)', 'mettre en place durablement')],
      ['se heurter à', b('to run up against (an obstacle)', 'rencontrer une résistance ou difficulté')],
      ['souscrire à', b('to endorse / agree with', 'donner son adhésion intellectuelle à')],
      ['s’avérer inopérant', b('to prove ineffective', 'se révéler sans effet')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-19-l5-devoir-note', 'tef26-gr-19-l5-devoir-note-fr'],
    b('Graded TEF Assignment: C1 Register Mastery & Dual Production', 'Devoir noté type TEF : maîtrise des registres C1'),
    b('Prove your register control across a formal press extract, timed audio shifts, EO-A/EO-B/EE-B items, and a dual-register capstone writing task.', 'Démontrez votre agilité C1 grâce à une tribune minutée, un contraste audio, des choix de situation et une double rédaction.'),
    [
      b('Maintain consistent soutenu prose across timed TEF Reading and gap-fill items', 'Maintenir un registre soutenu homogène en lecture et textes lacunaires minutés'),
      b('Pick optimal register replies separately for EO Section A (vous), EO Section B (tu), and EE Section B (soutenu)', 'Sélectionner la réplique exacte selon qu’il s’agisse d’EO-A, d’EO-B ou d’EE-B'),
      b('Produce a 100-140 word two-register capstone contrasting friendly tu speech with formal municipal prose', 'Rédiger une double production de 100 à 140 mots opposant oral amical et lettre municipale soutenue'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Register Precision Under Time', 'Devoir noté type TEF : précision de registre sous contrainte'),
        b(
          'Answer every timed item carefully (zero negative marking on TEF CE/CO). Pay close attention to **which TEF task** is specified before picking an option (**EO Section A vous**, **EO Section B tu**, or **EE Section B soutenu**), then complete the **100-140 word** dual-register capstone.',
          'Répondez à chaque question minutée sans laisser de vide (zéro point négatif en CE/CO). Vérifiez toujours **l’épreuve ciblée** (**EO-A vous**, **EO-B tu**, ou **EE-B soutenu**), puis réalisez la double rédaction finale de **100 à 140 mots**.',
        ),
      ),
      doc(
        DOC_TRIBUNE,
        b('In DOC_TRIBUNE, which continuation preserves the exact register and argument flow of the excerpt?', 'Dans cette tribune, quelle suite préserve exactement le registre et la logique du texte ?'),
        [
          b('Il importe donc de coordonner les horaires ferroviaires avant d’étendre le périmètre restreint.', 'Il importe donc de coordonner les horaires ferroviaires avant d’étendre le périmètre restreint.'),
          b('Du coup, les maires doivent vite trouver un truc pour que les banlieusards arrêtent de râler.', 'Du coup, les maires doivent vite trouver un truc pour que les banlieusards arrêtent de râler.'),
          b('C’est pourquoi je kiffe vraiment l’idée des transports gratuits pour tout le monde !', 'C’est pourquoi je kiffe vraiment l’idée des transports gratuits pour tout le monde !'),
          b('En fait, il faut juste pas trop se prendre la tête avec la voiture en centre-ville.', 'En fait, il faut juste pas trop se prendre la tête avec la voiture en centre-ville.'),
        ],
        {
          timer: 75,
          explain: b('« Il importe donc de coordonner… avant d’étendre le périmètre restreint » matches the balanced soutenu editorial tone seamlessly.', 'Seule la première suite maintient le registre soutenu (« il importe », « périmètre restreint ») sans familiarité ni rupture.'),
        },
      ),
      hear(
        'Message 1 : « Salut Thomas, c’est Nadia ! Désolée de te prévenir si tard, mais le resto de ce soir est complet, du coup j’ai réservé à côté à 20 h. Rappelle-moi si ça te va ! » Message 2 : « Monsieur, la direction du théâtre vous informe que la représentation de ce soir est reportée ; nous vous saurions gré de bien vouloir confirmer votre choix de nouvelle date sous quarante-huit heures. »',
        b('How do the two recorded messages differ in register and social framing?', 'Quelle analyse compare exactement le registre des deux messages entendus ?'),
        [
          b('Message 1 uses friendly familier/courant cues (« Salut », « resto », « du coup », tu), whereas Message 2 uses formal institutional soutenu (« nous vous saurions gré », vous).', 'Le message 1 adopte un registre familier/courant amical (« Salut, resto, du coup », tutoiement), tandis que le message 2 relève du soutenu officiel (« nous vous saurions gré », vouvoiement).'),
          b('Both messages are written in elevated legal French addressed to unknown clients.', 'Les deux messages emploient un registre juridique soutenu destiné à des clients inconnus.'),
          b('Message 2 uses informal slang to apologize for cancelling a theatre show.', 'Le message 2 utilise un ton familier pour s’excuser d’une annulation.'),
          b('Message 1 formally cancels a dinner reservation without offering any alternative.', 'Le message 1 annule formellement le dîner sans proposer d’alternative.'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Notice « Salut / resto / du coup / ça te va » (tu, friendly) vs « vous informe / nous vous saurions gré de bien vouloir » (vous, elevated).', 'Opposition nette entre connivence amicale et courtoisie administrative soutenue.'),
        },
      ),
      mc(
        P.best,
        [
          'Mais non, crois-moi : une fois sur place avec la musique et les copains, tu vas même plus voir le temps passer !',
          'Nonobstant ta fatigue légitime, je t’invite derechef à reconsidérer ton abstention vespérale.',
          'Franchement arrête de faire ton rabat-joie relou, t’es vraiment nul dès qu’il s’agit de sortir.',
          'Il convient dès lors de souligner que ta réticence prête le flanc à une critique sérieuse.',
        ],
        {
          fr: 'Contexte : Épreuve Orale Section B (convaincre un ami proche fatigué de venir à une fête associative). Quelle réplique est optimale au niveau C1 ?',
          timer: 35,
          explain: b('Warm, persuasive spoken French (« crois-moi », « tu vas même plus voir le temps passer ») beats both insulting slang and stiff administrative jargon.', 'Ton amical, enthousiaste et naturel adapté au jeu de rôle entre proches en section B.'),
        },
      ),
      mc(
        P.best,
        [
          'Bonjour Madame, je vous contacte au sujet d’une annonce parue ce matin : auriez-vous quelques minutes pour me renseigner ?',
          'Allô ? Oui bonjour, dis-moi vite si votre annonce est encore dispo s’il te plaît.',
          'Madame, j’ai l’honneur de porter à votre haute connaissance mon désir impérieux de vous questionner.',
          'Coucou, je vous appelle parce que j’ai vu un truc intéressant sur votre site.',
        ],
        {
          fr: 'Contexte : Épreuve Orale Section A (appel téléphonique à une association inconnue). Quelle ouverture est optimale ?',
          timer: 35,
          explain: b('Courteous, direct « vous » inquiry with conditional politeness (« auriez-vous… ») hits the exact EO Section A tone.', 'Ouverture posée, claire et courtoise au vouvoiement, sans familiarité ni obséquiosité.'),
        },
      ),
      mc(
        P.best,
        [
          'En l’absence de garantie chiffrée, une telle proposition s’avère difficilement acceptable.',
          'Sans garanties chiffrées, du coup ce truc-là est impossible à accepter.',
          'Comme il n’y a rien de sûr, ça passe vraiment pas auprès des citoyens.',
          'Vu que les chiffres manquent, on peut pas dire oui à un machin pareil.',
        ],
        {
          fr: 'Contexte : Épreuve Écrite Section B (lettre au rédacteur). Quelle conclusion respecte le registre soutenu ?',
          timer: 35,
          explain: b('« En l’absence de garantie chiffrée, une telle proposition s’avère difficilement acceptable » keeps clean C1 editorial balance.', 'Formulation soutenue, mesurée et précise pour conclure une lettre argumentée.'),
        },
      ),
      gap(
        P.completeText,
        'Cette initiative se ___ malheureusement au manque d’infrastructures ; dès lors, on ne ___ valider le calendrier actuel sans ___ des moyens complémentaires aux communes rurales.',
        [['heurte'], ['saurait'], ['allouer']],
        {
          choices: [
            ['heurte', 'plante', 'cogne'],
            ['saurait', 'peut pas', 'va pas'],
            ['allouer', 'donner du fric', 'refiler'],
          ],
          explain: b('se heurte au manque; on ne saurait (+ inf., no pas); allouer des moyens.', 'Trois collocations de registre soutenu : « se heurter à », « on ne saurait », « allouer des moyens ».'),
        },
      ),
      ord(
        P.order,
        'Dans la mesure où ces crédits demeurent limités, il importe de cibler les priorités.',
        {
          tr: b('Insofar as these funds remain limited, it is important to target priorities.', 'Dans la mesure où ces crédits demeurent limités, il importe de cibler les priorités.'),
          extra: ['du'],
          explain: b('Dans la mesure où + ces crédits demeurent limités, + il importe de cibler les priorités.', 'Architecture causale soutenue pour une lettre C1.'),
        },
      ),
      pairs(
        P.match,
        [
          ['bosser', b('œuvrer (soutenu)', 'travailler avec constance')],
          ['se planter', b('essuyer un échec (soutenu)', 'subir un revers')],
          ['fliper (fam.)', b('redouter (soutenu)', 'craindre vivement')],
          ['du coup', b('dès lors (soutenu)', 'par conséquent')],
          ['en avoir assez', b('être excédé (soutenu)', 'avoir perdu patience')],
        ],
        true,
      ),
      write(
        b('Capstone Dual-Register Task: Friendly EO-B vs Formal EE-B (100-140 words)', 'Tâche finale double registre : EO-B amical et EE-B soutenu (100-140 mots)'),
        b('On the exact same topic (making a downtown shopping street car-free on weekends), write TWO clearly labelled sections totalling 100-140 words: (1) ~45-60 words in warm, lively EO Section B speech (tu) persuading a sceptical friend; (2) ~55-80 words in formal soutenu EE Section B prose for a municipal reader letter (vous/Madame, Monsieur, concession + solution).', 'Sur un même sujet (piétonniser une rue commerçante le week-end), rédigez DEUX parties distinctes totalisant 100 à 140 mots : (1) environ 45 à 60 mots à l’oral amical (EO Section B, tutoiement chaleureux) pour convaincre un ami ; (2) environ 55 à 80 mots en prose soutenue (EE Section B, lettre municipale avec concession et proposition).'),
        100,
        140,
        [
          b('Part 1 sounds genuinely friendly, idiomatic, and convincing in tu without stiff bookishness', 'Partie 1 vivante, amicale et idiomatique au tutoiement sans raideur livresque'),
          b('Part 2 shifts cleanly into formal soutenu prose (Encore convient-il, faute de quoi, dès lors) with zero spoken fillers', 'Partie 2 rédigée en registre soutenu homogène (Encore convient-il, faute de quoi, dès lors)'),
          b('Combined text stays strictly between 100 and 140 words', 'Ensemble des deux parties compris entre 100 et 140 mots'),
        ],
        'Oral amical (EO Sec B) :\nFranchement, arrête de croire que la rue piétonne va tuer les petits commerces ! Tu verras, sans le vacarme des voitures, on aura enfin envie de flâner en terrasse et d’entrer dans les boutiques. Au pire, on garde des livraisons le matin, donc personne n’est coincé !\n\nÉcrit soutenu (EE Sec B) :\nMadame, Monsieur, loin de nuire à l’activité marchande, la piétonnisation partielle de l’artère centrale répond à une demande croissante de qualité de vie urbaine. Encore convient-il d’aménager des créneaux de livraison matinaux ainsi que des stationnements périphériques, faute de quoi les commerçants subiraient une baisse de fréquentation regrettable. Dès lors, une mise en œuvre progressive permettrait de concilier dynamisme commercial et tranquillité publique.',
        {
          phrases: ['Tu verras…', 'Au pire…', 'loin de nuire à', 'Encore convient-il d’aménager', 'faute de quoi', 'Dès lors'],
          modelNote: b('Compare the sharp tonal pivot: Part 1 uses natural « arrête de croire / Tu verras / Au pire / coincé »; Part 2 shifts cleanly to « loin de nuire / Encore convient-il / faute de quoi / Dès lors ».', 'Observez la bascule nette entre oral amical persuasif (partie 1) et prose soutenue structurée (partie 2).'),
        },
      ),
    ],
    [
      b('C1 register mastery means hitting the right register for each TEF section, never using one single stiff tone everywhere.', 'Maîtriser les registres au C1 consiste à adapter exactement le ton à chaque épreuve du TEF.'),
      b('Keep EO Section A courteous (vous), EO Section B upbeat and natural (tu), and EE Section B homogeneously soutenu.', 'Gardez l’EO-A courtoise (vous), l’EO-B vivante (tu) et l’EE-B uniformément soutenue.'),
      b('Audit every written draft for stray spoken markers (du coup, ça, truc, dropped ne) before finishing.', 'Éliminez toute trace orale (du coup, ça, truc, omission de ne) lors de votre relecture écrite.'),
    ],
    [
      ['le vacarme', b('din / loud noise', 'bruit fort et désagréable')],
      ['la piétonnisation', b('pedestrianization', 'aménagement réservé aux piétons')],
      ['un créneau', b('a time slot', 'plage horaire réservée')],
      ['nous vous saurions gré de', b('we would be grateful if you would', 'nous vous remercierions vivement de (soutenu)')],
      ['flâner', b('to stroll leisurely', 'se promener sans hâte')],
    ],
  ),
];

export default lessons;

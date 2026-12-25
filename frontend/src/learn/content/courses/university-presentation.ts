import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Three moments of university life where you defend your own ideas: the exposé in front of the class, the mémoire at the end of a master’s programme, and the soutenance before a jury. This C1 course follows two students preparing an exposé on lighting at night, then Tomasz and his mémoire on bilingual books in neighbourhood libraries. You learn to speak without reading, to place your work among that of other researchers, to be careful without being vague, and to answer a criticism. Lengths, juries and marks differ from one university to another: read the rules of your own programme.',
    'Trois moments de la vie universitaire où l’on défend ses idées : l’exposé devant le groupe, le mémoire de fin de master et la soutenance devant un jury. Ce cours de niveau C1 suit deux étudiants qui préparent un exposé sur l’éclairage nocturne, puis Tomasz et son mémoire sur les albums bilingues dans les bibliothèques de quartier. Vous apprenez à parler sans lire, à situer votre travail parmi ceux des autres chercheurs, à être prudent sans être vague et à répondre à une critique. Les durées, les jurys et les notes varient d’une université à l’autre : lisez le règlement de votre formation.',
  ),
  outcomes: [
    b('Give an exposé from a few words, not from a text', 'Faire un exposé à partir de quelques mots, et non d’un texte'),
    b('Present earlier research and show what is missing', 'Présenter les recherches existantes et montrer ce qui manque'),
    b('State results with the right degree of caution', 'Énoncer des résultats avec la prudence qui convient'),
    b('Answer the questions of a jury', 'Répondre aux questions d’un jury'),
  ],
};

const C = 'university-presentation';
export default [
  lesson(C, 1, ['give-an-expose-without-reading', 'faire-un-expose-sans-lire'],
    b('The exposé: speak, do not read', 'L’exposé : parler, ne pas lire'),
    b('Move from written to spoken French, share the floor and stay in control of the time.', 'Passer de l’écrit à l’oral, partager la parole et rester maître du temps.'),
    [b('Turn a written sentence into a spoken one', 'Transformer une phrase écrite en phrase orale'), b('Quote a source aloud', 'Citer une source à voix haute'), b('Cut without panic when time is short', 'Abréger sans panique quand le temps manque')],
    13,
    [
      card(b('The ear needs short sentences', 'L’oreille a besoin de phrases courtes'), b('A reader can go back; a listener cannot. For the same idea, speech uses **verbs**, **short sentences** and **questions**.', 'Un lecteur peut revenir en arrière, un auditeur non. Pour la même idée, l’oral emploie **des verbes**, **des phrases courtes** et **des questions**.'), {
        table: {
          head: [b('Written', 'À l’écrit'), b('Spoken', 'À l’oral')],
          rows: [
            ['L’extinction nocturne de l’éclairage public suscite des réactions contrastées.', 'Beaucoup de communes éteignent leurs lampadaires la nuit. Et là, les avis sont partagés.'],
            ['Il convient d’apporter une précision.', 'Attention, je précise une chose.'],
            ['Trois points seront successivement abordés.', 'Nous allons nous poser trois questions. La première : pourquoi éteindre ?'],
          ],
        },
      }),
      hear('Hier soir, j’ai compté les étoiles depuis mon balcon : sept. Dans le village de ma grand-mère, j’ai arrêté de compter à deux cents. Entre ces deux chiffres, il y a notre sujet : la lumière des villes. Anouk et moi, nous allons nous demander si l’on peut éclairer moins sans vivre moins bien.', b('Why does he begin with two numbers?', 'Pourquoi commence-t-il par deux chiffres ?'), [
        b('To make the problem visible', 'Pour rendre le problème visible'),
        b('To prove a scientific result', 'Pour prouver un résultat scientifique'),
        b('To show that cities are dangerous', 'Pour montrer que la ville est dangereuse'),
        b('To announce the number of parts', 'Pour annoncer le nombre de parties'),
      ], { voice: 'm', explain: b('Seven, then two hundred: the audience sees the subject before hearing its name. The question comes last, and it is what people remember.', 'Sept, puis deux cents : le public voit le sujet avant d’en entendre le nom. La question vient en dernier, et c’est elle que l’on retient.') }),
      sort(b('On the slide, or only spoken?', 'Sur la diapositive, ou seulement à l’oral ?'), [b('on the slide', 'sur la diapositive'), b('spoken only', 'à l’oral seulement')], [
        ['Un chiffre clé et sa source', 0],
        ['Une anecdote personnelle', 1],
        ['Le titre de la partie en cours', 0],
        ['Le passage d’une partie à l’autre', 1],
        ['Une carte ou un graphique', 0],
        ['Les réserves que vous inspire ce graphique', 1],
      ], { explain: b('If everything is on the slide, people read it and stop listening to you.', 'Si tout est sur la diapositive, le public la lit et cesse de vous écouter.') }),
      card(b('Giving your sources aloud', 'Donner ses sources à voix haute'), b('No footnotes when you speak. Say **who**, **when** or **how**, in half a sentence, before the information. These examples are invented.', 'Pas de note de bas de page à l’oral. Dites **qui**, **quand** ou **comment**, en une demi-phrase, avant l’information. Ces exemples sont inventés.'), {
        ex: [
          ['D’après une enquête menée auprès de quatre cents habitants, la peur diminue avec l’habitude.', 'According to a survey of four hundred residents, fear decreases with habit.'],
          ['Je reprends ici une distinction que nous avons vue en cours.', 'I am taking up a distinction that we saw in class.'],
          ['Les auteurs eux-mêmes restent prudents sur ce point.', 'The authors themselves remain cautious on this point.'],
        ],
      }),
      gap(b('Handing over to a partner.', 'Passer la parole.'), 'Je ___ maintenant la parole à Anouk, qui va ___ la question de la sécurité. Nous ___ ensuite à vos questions.', ['laisse', 'aborder', 'répondrons'], {
        choices: [['laisse', 'prends', 'coupe'], ['aborder', 'déborder', 'aboutir'], ['répondrons', 'demanderons', 'poserons']],
        explain: b('« Laisser, passer, donner, céder la parole **à** quelqu’un »: to hand over to someone. « Prendre la parole »: to start speaking. « Couper la parole »: to interrupt. « Répondre » also needs « **à** ».', '« Laisser, passer, donner, céder la parole **à** quelqu’un » : le laisser parler. « Prendre la parole » : commencer à parler. « Couper la parole » : interrompre. « Répondre » se construit aussi avec « **à** ».'),
      }),
      mc(P.best, [
        'Faute de temps, je ne garde qu’une idée de cette troisième partie.',
        'Je n’ai plus le temps, donc je vais lire la suite un peu plus vite.',
        'Je suis vraiment désolé, il me restait beaucoup de choses à dire.',
        'Je saute la troisième partie, elle n’était pas très utile de toute façon.',
      ], { fr: 'Il vous reste deux minutes et une partie entière. Que dites-vous ?', explain: b('One idea, well said, then the conclusion. If you speed up, you lose everyone; if you apologise, you lose time; and criticising your own work helps nobody.', 'Une idée, bien dite, puis la conclusion. Si vous accélérez, vous perdez tout le monde ; si vous vous excusez, vous perdez du temps ; et dévaloriser son travail n’aide personne.') }),
      hear('Le contenu est bon, vraiment. Mais vous avez lu, et quand on lit, on ne regarde personne. Gardez cinq mots par partie, pas davantage. Et votre dernière diapositive, celle des remerciements, ne sert à rien : laissez plutôt votre conclusion à l’écran pendant que l’on vous interroge.', b('What should stay on the screen at the end?', 'Que faut-il laisser à l’écran à la fin ?'), [
        b('The conclusion', 'La conclusion'),
        b('The thanks', 'Les remerciements'),
        b('The list of sources', 'La liste des sources'),
        b('Five key words', 'Cinq mots clés'),
      ], { voice: 'f', explain: b('« Plutôt » introduces what she prefers. The five words are for your notes, not for the audience.', '« Plutôt » introduit ce qu’elle préfère. Les cinq mots sont pour vos notes, pas pour le public.') }),
      ord(P.order, 'Arrêtons-nous un instant sur ce que montre cette courbe.', { tr: 'Let us stop for a moment on what this curve shows.' }),
      write(b('Your opening, as you would say it (80 to 120 words)', 'Votre ouverture, telle que vous la diriez (80 à 120 mots)'), b('Choose a subject that you know. Write the first minute of your exposé in spoken French: a scene or a number, the question, the plan. Then say it with only five words in front of you.', 'Choisissez un sujet que vous connaissez. Écrivez la première minute de votre exposé dans un français oral : une scène ou un chiffre, la question, le plan. Dites-la ensuite avec cinq mots seulement sous les yeux.'), 80, 120, [
        b('No sentence longer than two lines', 'Aucune phrase de plus de deux lignes'),
        b('A scene or a number before the subject', 'Une scène ou un chiffre avant le sujet'),
        b('A real question', 'Une vraie question'),
      ], 'Regardez vos chaussures. Combien d’entre vous savent où elles ont été fabriquées ? J’ai posé la question à trente étudiants, la semaine dernière. Deux ont su répondre. Deux sur trente.\n\nPourtant, l’information existe souvent. Elle est là, sous la semelle ou derrière la languette. Alors, d’où vient notre ignorance ? Est-ce qu’on nous cache l’information, ou est-ce que nous préférons ne pas la voir ? C’est la question que je vous propose ce matin. Nous irons d’abord dans une usine, puis dans un magasin. Et nous finirons chez vous, devant votre armoire.', { phrases: ['Regardez…', 'Pourtant, …', 'Alors, d’où vient… ?', 'C’est la question que je vous propose…'] }),
      say('Beaucoup de communes éteignent leurs lampadaires la nuit. Et là, les avis sont partagés.', 'Many towns switch off their street lights at night. And that is where opinions differ.', { tip: b('A silence of one second between the two sentences: it does the work of a connector.', 'Une seconde de silence entre les deux phrases : elle remplace un connecteur.') }),
    ],
    [
      b('Short sentences, verbs, questions: the ear cannot reread.', 'Phrases courtes, verbes, questions : l’oreille ne relit pas.'),
      b('Give the source before the information.', 'Donnez la source avant l’information.'),
      b('Short of time? One idea, then the conclusion.', 'Le temps manque ? Une idée, puis la conclusion.'),
    ],
    [['céder la parole', b('to hand over to someone', 'laisser parler quelqu’un')], ['une diapositive', b('a slide', 'une image projetée pendant un exposé')], ['faute de temps', b('for lack of time', 'parce que le temps manque')], ['une réserve', b('a reservation, a doubt', 'une limite que l’on met à son accord')], ['une courbe', b('a curve', 'une ligne sur un graphique')]],
  ),

  lesson(C, 2, ['write-the-introduction-of-a-memoire', 'rediger-l-introduction-d-un-memoire'],
    b('The mémoire: find your place', 'Le mémoire : trouver sa place'),
    b('Present what others have shown, point out what is missing and say what you will do.', 'Présenter ce que d’autres ont montré, signaler ce qui manque et dire ce que vous allez faire.'),
    [b('Choose the right verb to report a study', 'Choisir le verbe juste pour présenter une étude'), b('Qualify your statements', 'Nuancer ses affirmations'), b('Rephrase and name your source', 'Reformuler en nommant sa source')],
    13,
    [
      card(b('From the known to the missing', 'Du connu au manque'), b('The introduction of a mémoire tells a small story: people have worked, a corner has stayed in the dark, you bring a lamp. Here is Tomasz’s, on bilingual picture books.', 'L’introduction d’un mémoire raconte une petite histoire : d’autres ont travaillé, un coin est resté dans l’ombre, vous apportez une lampe. Voici celle de Tomasz, sur les albums bilingues.'), {
        table: {
          head: [b('Moment', 'Moment'), b('Opening', 'Début de phrase'), 'Tomasz'],
          rows: [
            [b('What is known', 'Le connu'), 'Les travaux sur… portent surtout sur…', b('Bilingual children at school', 'Les enfants bilingues à l’école')],
            [b('What is missing', 'Le manque'), 'Un lieu reste toutefois peu étudié : …', b('The library', 'La bibliothèque')],
            [b('The question', 'La question'), 'Que se passe-t-il quand… ?', b('When a parent reads in two languages', 'Quand un parent lit en deux langues')],
            [b('The method', 'La méthode'), 'Nous avons observé…', b('42 reading sessions', '42 séances de lecture')],
          ],
        },
      }),
      doc({ look: 'page', title: b('Extract from the introduction', 'Extrait de l’introduction'), text: 'Les travaux sur le bilinguisme des enfants portent surtout sur l’école. Plusieurs chercheurs y décrivent des élèves qui taisent la langue de la maison. D’autres travaux, plus récents, se sont tournés vers la famille.\n\nEntre ces deux mondes, un lieu reste toutefois peu étudié : la bibliothèque de quartier. On y entre sans obligation, souvent avec un parent, et aucune note n’y sanctionne les fautes. C’est cet espace intermédiaire que nous avons choisi d’observer.', source: b('Text written for this course', 'Texte écrit pour ce cours') },
        b('How does Tomasz justify the choice of the library?', 'Comment Tomasz justifie-t-il le choix de la bibliothèque ?'), [
          b('It lies between two fields already studied', 'Elle se situe entre deux terrains déjà étudiés'),
          b('It is easier to observe than a classroom', 'Elle est plus facile à observer qu’une classe'),
          b('It corrects the mistakes made at school', 'Elle corrige les fautes commises à l’école'),
          b('It has been the subject of recent studies', 'Elle a fait l’objet de travaux récents'),
        ], { explain: b('« Entre ces deux mondes… toutefois »: the gap is clearly defined. Saying « nobody has studied this » would be weaker, and risky.', '« Entre ces deux mondes… toutefois » : le manque est bien délimité. Écrire « personne n’a étudié cela » serait plus faible, et risqué.') }),
      pairs(b('Each verb takes a position. Which one?', 'Chaque verbe prend position. Laquelle ?'), [
        ['démontrer', b('to prove: you accept the result', 'prouver : vous admettez le résultat')],
        ['avancer', b('to put forward: you keep your distance', 'proposer : vous gardez vos distances')],
        ['nuancer', b('to qualify: it is less simple', 'corriger un peu : c’est moins simple')],
        ['réfuter', b('to refute: it is false, and here is why', 'rejeter avec des preuves')],
        ['passer sous silence', b('to leave unmentioned', 'ne pas mentionner')],
      ]),
      card(b('Careful is not vague', 'Prudent ne veut pas dire vague'), b('A careful sentence says **where**, **how many** and **with what certainty**. It is more precise, not weaker.', 'Une phrase prudente dit **où**, **combien** et **avec quelle certitude**. Elle est plus précise, pas plus faible.'), {
        table: {
          head: [b('Too strong', 'Trop fort'), b('Right', 'Juste')],
          rows: [
            ['Les albums bilingues améliorent la lecture.', 'Dans les trois bibliothèques étudiées, les albums bilingues semblent encourager la lecture partagée.'],
            ['Personne n’a étudié cette question.', 'À notre connaissance, cette question a été peu étudiée.'],
            ['Les parents ont honte de leur accent.', 'Sur douze parents rencontrés, sept disent éviter de lire à voix haute.'],
          ],
        },
      }),
      sort(b('Observed, or supposed?', 'Constaté, ou supposé ?'), [b('observed', 'constaté'), b('supposed', 'supposé')], [
        ['Sept parents sur douze lisent à voix basse.', 0],
        ['Ce silence pourrait traduire une gêne.', 1],
        ['Les séances ont duré vingt minutes en moyenne.', 0],
        ['Tout se passe comme si le lieu autorisait le mélange des langues.', 1],
        ['Deux enfants ont traduit l’histoire pour leur grand-mère.', 0],
        ['Le choix du livre tiendrait moins à la langue qu’aux images.', 1],
      ], { explain: b('Pouvoir in the conditional, « tout se passe comme si », the conditional alone: three ways of saying « it is my interpretation ».', '« Pourrait », « tout se passe comme si », le conditionnel seul : trois façons de dire « c’est mon interprétation ».') }),
      mc(b('In an article invented for this exercise, the researcher Nora Auzelle writes: « L’enfant ne choisit pas une langue : il choisit une personne. » Which reformulation is honest and accurate?', 'Dans un article inventé pour cet exercice, la chercheuse Nora Auzelle écrit : « L’enfant ne choisit pas une langue : il choisit une personne. » Quelle reformulation est honnête et exacte ?'), [
        'Selon Auzelle, le choix de la langue dépend d’abord de l’interlocuteur.',
        'L’enfant ne choisit pas vraiment une langue, il choisit plutôt une personne.',
        'On sait que le choix de la langue dépend de la personne à qui l’on parle.',
        'Selon Auzelle, l’enfant refuse de choisir et ne parle qu’à une seule personne.',
      ], { explain: b('Three traps: copying with two words changed, giving the idea without its author, naming the author but betraying the idea. The first two are plagiarism, even without intention.', 'Trois pièges : recopier en changeant deux mots, donner l’idée sans son auteure, nommer l’auteure mais trahir l’idée. Les deux premiers sont du plagiat, même sans intention.') }),
      gap(P.completeText, '___ les recherches sur l’école sont nombreuses, celles qui portent sur la bibliothèque restent rares. Le présent mémoire se propose ___ combler en partie ce manque, ___ s’appuyant sur quarante-deux séances de lecture.', ['Si', 'de', 'en'], {
        choices: [['Si', 'Pour que', 'Sans que'], ['de', 'à', 'pour'], ['en', 'par', 'à']],
        explain: b('« Si » sets two facts side by side: it means « alors que ». « Se proposer **de** faire » = to intend to.', '« Si » met deux faits en regard : il veut dire « alors que ». « Se proposer **de** faire » = avoir l’intention de.'),
      }),
      ord(P.order, 'Nous ne prétendons pas étendre ces résultats à l’ensemble des familles.', { tr: 'We do not claim to extend these results to all families.' }),
      trap(b('« Je » or « nous »?', '« Je » ou « nous » ?'), b('« Nous » is still common for a single author, with an agreement in the singular: « nous sommes conscient de cette limite » for a man, « consciente » for a woman. « Je » is also used in some subjects. Ask your supervisor, then **keep the same pronoun from beginning to end**.', '« Nous » reste courant pour un auteur seul, avec un accord au singulier : « nous sommes conscient de cette limite » pour un homme, « consciente » pour une femme. « Je » s’emploie aussi dans certaines disciplines. Demandez à votre directeur ou à votre directrice de mémoire, puis **gardez le même pronom du début à la fin**.')),
      write(b('The gap you want to fill (110 to 160 words)', 'La lacune que vous voulez combler (110 à 160 mots)'), b('Write a paragraph of introduction for a mémoire, real or imagined: what is known, what is missing, your question, your method. Invent no reference: write « plusieurs travaux » if you have not read them yet.', 'Rédigez un paragraphe d’introduction pour un mémoire, réel ou imaginé : le connu, le manque, votre question, votre méthode. N’inventez aucune référence : écrivez « plusieurs travaux » si vous ne les avez pas encore lus.'), 110, 160, [
        b('The gap is clearly defined', 'La lacune est clairement délimitée'),
        b('One question, in one sentence', 'Une question, en une seule phrase'),
        b('A method with a number and a place', 'Une méthode avec un chiffre et un lieu'),
        b('No statement stronger than your proof', 'Aucune affirmation plus forte que vos preuves'),
      ], 'Les recherches sur les marchés de plein air s’intéressent surtout aux commerçants : à leurs revenus, à leurs horaires, à la transmission des places d’une génération à l’autre. Quelques travaux récents se tournent vers les clients et décrivent leurs achats. Entre celui qui vend et celui qui achète, une troisième figure reste toutefois dans l’ombre : celle qui ne vient ni vendre ni acheter. Des retraités, des étudiants, des personnes seules traversent chaque semaine le marché, saluent, discutent et repartent les mains vides.\n\nQue viennent-ils y chercher ? Pour répondre à cette question, nous avons observé pendant quatre mois le marché d’une ville moyenne et mené dix-huit entretiens. Nous ferons l’hypothèse que, pour ces visiteurs, le marché fonctionne moins comme un commerce que comme un lieu de reconnaissance.', {
        phrases: ['Les recherches sur… s’intéressent surtout à…', '… reste toutefois dans l’ombre', 'Pour répondre à cette question, nous avons…', 'Nous ferons l’hypothèse que…'],
      }),
    ],
    [
      b('Known, missing, question, method.', 'Le connu, le manque, la question, la méthode.'),
      b('A careful sentence says where, how many and with what certainty.', 'Une phrase prudente dit où, combien et avec quelle certitude.'),
      b('Rephrasing does not remove the need to name the author.', 'Reformuler ne dispense pas de nommer l’auteur.'),
    ],
    [['sanctionner', b('to penalise', 'punir ou marquer d’une note')], ['à notre connaissance', b('to our knowledge', 'd’après ce que nous savons')], ['un terrain', b('a field (of research)', 'le lieu où l’on enquête')], ['taire', b('to keep silent about', 'ne pas dire volontairement')], ['un interlocuteur', b('the person one is speaking to', 'la personne à qui l’on parle')]],
  ),

  lesson(C, 3, ['defend-your-memoire', 'soutenir-son-memoire'],
    b('The soutenance: defend without attacking', 'La soutenance : défendre sans attaquer'),
    b('Present your work in a few minutes, hear what the jury is really asking and answer with calm.', 'Présenter son travail en quelques minutes, entendre ce que le jury demande vraiment et répondre avec calme.'),
    [b('Present without summarising', 'Présenter sans résumer'), b('Sort the remarks of a jury', 'Trier les remarques d’un jury'), b('Admit a limitation with dignity', 'Reconnaître une limite sans se diminuer')],
    13,
    [
      exam(b('How it goes', 'Comment cela se passe'), b('The jury has read your work. You present it, then the jury comments on it and asks you questions. You answer, and the jury deliberates. The length varies: for example, one master’s programme at the Université de Lorraine gives about **fifteen minutes** to the student, then some twenty minutes to each of the two members of the jury.', 'Le jury a lu votre travail. Vous le présentez, puis le jury le commente et vous interroge. Vous répondez, et le jury délibère. La durée varie : par exemple, un master de l’Université de Lorraine prévoit environ **quinze minutes** pour l’étudiant, puis une vingtaine de minutes pour chacun des deux membres du jury.'), {
        points: [
          b('Do not summarise the mémoire: explain **why** this subject and **how** you worked.', 'Ne résumez pas le mémoire : expliquez **pourquoi** ce sujet et **comment** vous avez travaillé.'),
          b('Name **one** result, **one** difficulty, **one** continuation.', 'Citez **un** résultat, **une** difficulté, **un** prolongement.'),
        ],
      }),
      card(b('Five sentences to carry you through fifteen minutes', 'Cinq phrases pour tenir quinze minutes'), b('Each one opens a part of your presentation.', 'Chacune ouvre une partie de votre présentation.'), {
        ex: [
          ['Ce travail est né d’une scène à laquelle j’ai assisté.', 'This work grew out of a scene that I witnessed. (origin)'],
          ['J’ai choisi d’observer plutôt que de distribuer un questionnaire.', 'I chose to observe rather than hand out a questionnaire. (method)'],
          ['Le résultat le plus inattendu concerne les grands-parents.', 'The most unexpected result concerns the grandparents. (result)'],
          ['La principale difficulté a été de me faire oublier.', 'The main difficulty was to make people forget I was there. (difficulty)'],
          ['Si je devais poursuivre, je changerais d’échelle.', 'If I were to continue, I would work on a different scale. (continuation)'],
        ],
      }),
      hear('Votre travail est sérieux, et il se lit avec plaisir. Je m’interroge toutefois sur votre terrain : trois bibliothèques, toutes dans la même ville, et toutes situées à deux pas d’une école. N’y a-t-il pas là un risque ? Autrement dit, qu’est-ce qui vous autorise à parler des familles en général ?', b('What is she questioning?', 'Que remet-elle en question ?'), [
        b('How far his conclusions reach', 'La portée de ses conclusions'),
        b('How well his text is written', 'La qualité de sa rédaction'),
        b('How useful his subject is', 'L’utilité de son sujet'),
        b('How honest his figures are', 'L’honnêteté de ses chiffres'),
      ], { voice: 'f2', explain: b('« Toutefois » closes the compliment, « autrement dit » gives the real question. Wait for it before you prepare your answer.', '« Toutefois » referme le compliment, « autrement dit » donne la vraie question. Attendez-la avant de préparer votre réponse.') }),
      mc(b('Which answer suits this question about the three libraries?', 'Quelle réponse convient à cette question sur les trois bibliothèques ?'), [
        'Je ne parle que des familles rencontrées. Pour élargir, il faudrait un terrain rural.',
        'Trois bibliothèques, c’est déjà énorme pour un mémoire, je vous assure.',
        'C’est une excellente question, et je vous remercie sincèrement de l’avoir posée.',
        'Vous avez raison, mes conclusions n’ont donc malheureusement aucune valeur.',
      ], { explain: b('He says exactly how far his result goes, then shows the next step. Neither pride nor collapse. A compliment to the jury is not an answer.', 'Il dit exactement quelle est la portée de son résultat, puis montre l’étape suivante. Ni orgueil, ni effondrement. Un compliment au jury n’est pas une réponse.') }),
      card(b('Four ways of answering', 'Quatre façons de répondre'), b('Decide first what kind of remark it is, then answer **briefly**.', 'Décidez d’abord de quel type de remarque il s’agit, puis répondez **brièvement**.'), {
        table: {
          head: [b('You…', 'Vous…'), b('You say…', 'Vous dites…')],
          rows: [
            [b('accept', 'acceptez'), 'Vous avez raison, je corrigerai ce point.'],
            [b('clarify', 'précisez'), 'Je me suis mal fait comprendre : par « bilingue », j’entends…'],
            [b('stand firm', 'maintenez votre choix'), 'J’ai hésité, moi aussi. J’ai pourtant gardé ce terme, parce que…'],
            [b('leave the question open', 'laissez la question ouverte'), 'Mes données ne permettent pas de répondre. Il faudrait…'],
          ],
        },
      }),
      pairs(b('What is the jury testing with each question?', 'Que vérifie le jury avec chaque question ?'), [
        ['Pourquoi trois bibliothèques, et non dix ?', b('the method', 'la méthode')],
        ['Que feriez-vous autrement aujourd’hui ?', b('critical distance', 'le recul critique')],
        ['Qu’apporte votre travail aux recherches précédentes ?', b('the contribution', 'l’apport')],
        ['Qu’entendez-vous exactement par « bilingue » ?', b('the definition of terms', 'la définition des notions')],
      ]),
      hear('J’ai deux remarques. La première est de pure forme : votre bibliographie mélange deux systèmes de présentation, il faudra la revoir. La seconde touche au fond. Vous opposez la langue de l’école et celle de la maison. Or vos propres entretiens montrent des enfants qui passent sans cesse de l’une à l’autre.', b('Which remark calls for an argued answer?', 'Quelle remarque demande une réponse argumentée ?'), [
        b('The opposition between two languages', 'L’opposition entre deux langues'),
        b('The presentation of the bibliography', 'La présentation de la bibliographie'),
        b('The way the interviews were conducted', 'La manière de mener les entretiens'),
        b('The use of two different programs', 'L’emploi de deux logiciels différents'),
      ], { voice: 'm2', explain: b('« De pure forme »: thank, note, correct. « Touche au fond »: explain. Many candidates spend three minutes defending a comma.', '« De pure forme » : on remercie, on note, on corrige. « Touche au fond » : on s’explique. Beaucoup de candidats passent trois minutes à défendre une virgule.') }),
      gap(b('Regrets and lessons: use the past conditional.', 'Regrets et leçons : employez le conditionnel passé.'), 'Si j’avais disposé d’une année de plus, j’___ (ajouter) une bibliothèque rurale, et je ___ (revenir) voir les mêmes familles. Avec le recul, j’___ (devoir) noter aussi les silences.', ['aurais ajouté', ['serais revenu', 'serais revenue'], 'aurais dû'], { strict: true, explain: b('Si + pluperfect (plus-que-parfait), then the past conditional. « J’aurais dû » admits a mistake with precision, without drama.', 'Si + plus-que-parfait, conditionnel passé. « J’aurais dû » reconnaît une erreur avec précision, sans drame.') }),
      dlg(b('The jury’s questions', 'Les questions du jury'), b('Tomasz has finished his presentation. The chair of the jury begins.', 'Tomasz a fini sa présentation. La présidente du jury prend la parole.'), [['Tomasz', 'm'], ['La présidente du jury', 'f']], [
        [1, 'Vous parlez de « lecture partagée ». Est-ce autre chose que lire ensemble ?', 'You speak of « shared reading ». Is it anything more than reading together?'],
        [0, { options: ['Oui : j’appelle ainsi les moments où l’enfant et l’adulte se corrigent l’un l’autre.', 'Non, c’est exactement la même chose, mais l’expression sonne mieux dans un mémoire.', 'Je crois avoir déjà donné cette définition à la page douze, dans le premier chapitre.'], explain: b('He gives the criterion that makes the term useful. Sending the jury back to a page sounds like a reproach.', 'Il donne le critère qui rend le terme utile. Renvoyer le jury à une page ressemble à un reproche.') }],
        [1, 'Dans ce cas, votre dernier exemple ne correspond pas. Personne n’y corrige personne.', 'In that case, your last example does not fit. Nobody corrects anybody in it.'],
        [0, { options: ['En effet. Je l’avais gardé pour sa beauté, et il affaiblit ma démonstration.', 'Si, si, ils se corrigent, mais il faut savoir lire un peu entre les lignes.', 'Mon directeur de mémoire l’avait pourtant relu, et il m’avait dit de le garder.'], explain: b('Admitting a real mistake at once gives weight to everything else you defend.', 'Reconnaître tout de suite une vraie erreur donne du poids à tout ce que l’on défend par ailleurs.') }],
        [1, 'Votre franchise vous honore. Et après ce mémoire ?', 'Your frankness does you credit. And after this mémoire?'],
        [0, { options: ['J’aimerais suivre quelques familles pendant deux ans, pour voir si ces habitudes durent.', 'Après ce mémoire, je compte surtout me reposer quelques semaines et ne plus ouvrir un livre.', 'Je ne sais pas encore, cela dépendra surtout de la note que vous allez me donner.'] }],
        [1, 'Je vous remercie. Nous allons nous retirer pour délibérer.', 'Thank you. We will now withdraw to deliberate.'],
      ]),
      write(b('The first two minutes (110 to 160 words)', 'Les deux premières minutes (110 à 160 mots)'), b('Write the beginning of a soutenance: thank the jury in one sentence, tell where the subject comes from, justify the method, announce the result that surprised you. Use « je » and sentences that can be said.', 'Écrivez le début d’une soutenance : remerciez le jury en une phrase, racontez l’origine du sujet, justifiez la méthode, annoncez le résultat qui vous a surpris. Employez « je » et des phrases que l’on peut dire.'), 110, 160, [
        b('Thanks in one sentence', 'Des remerciements en une phrase'),
        b('A scene at the origin of the subject', 'Une scène à l’origine du sujet'),
        b('A choice of method and its reason', 'Un choix de méthode et sa raison'),
        b('A result, not a table of contents', 'Un résultat, pas une table des matières'),
      ], 'Madame la Présidente, Monsieur, je vous remercie d’avoir accepté de lire ce travail.\n\nIl est né d’une scène à laquelle j’ai assisté un mercredi, dans une bibliothèque. Une petite fille lisait à son grand-père un album en français. Dès qu’elle butait sur un mot, il le lui donnait en polonais, et elle repartait. Aucun des deux ne semblait remarquer qu’ils venaient de changer de langue.\n\nJ’aurais pu distribuer un questionnaire. Mais on ne raconte pas ce que l’on n’a pas remarqué. J’ai donc choisi de m’asseoir et de regarder, pendant quarante-deux séances.\n\nJe m’attendais à voir des parents transmettre une langue à leurs enfants. J’ai surtout vu l’inverse : des enfants qui, page après page, aidaient leurs grands-parents à lire en français. C’est ce renversement que je voudrais discuter avec vous.', {
        phrases: ['Je vous remercie d’avoir accepté…', 'Il est né d’une scène…', 'J’aurais pu… Mais…', 'Je m’attendais à… J’ai surtout vu…'],
        modelNote: b('The jury already knows the plan. It does not know why you spent a year on this.', 'Le jury connaît déjà le plan. Il ne sait pas pourquoi vous y avez passé une année.'),
      }),
      say('C’est une limite de mon travail, et c’est aussi ce que j’aimerais explorer ensuite.', 'It is a limitation of my work, and it is also what I would like to explore next.'),
    ],
    [
      b('Tell why and how; the jury has already read the what.', 'Dites pourquoi et comment : le jury a déjà lu le reste.'),
      b('Remark on form: note it. Remark on substance: explain.', 'Remarque de forme : notez. Remarque de fond : expliquez.'),
      b('An admitted limitation makes the rest stronger.', 'Une limite reconnue renforce le reste.'),
    ],
    [['la portée', b('the scope, the reach', 'l’étendue d’un résultat')], ['délibérer', b('to deliberate', 'discuter avant de décider')], ['buter sur un mot', b('to stumble over a word', 'ne pas arriver à le lire ou à le dire')], ['un prolongement', b('a continuation, a follow-up', 'une suite possible')], ['l’apport', b('the contribution', 'ce qu’un travail ajoute')]],
  ),
];

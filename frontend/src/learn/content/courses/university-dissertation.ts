import type { CourseAbout, Doc } from '../../types';
import { b, card, dlg, doc, gap, hear, lesson, mc, ord, P, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The dissertation and the text commentary are two exercises that often surprise students from other school systems. Knowing your course is not enough, and neither is giving your opinion: you have to make a question move forward, and show how a text works. This C1 course takes one essay topic from the first reading to the introduction, then one short literary text from paraphrase to analysis. You write at each step. Every discipline has its own habits, on the number of parts for example: always follow the instructions of your own teachers.',
    'La dissertation et le commentaire de texte sont deux exercices qui surprennent souvent les étudiants venus d’un autre système scolaire. Connaître son cours ne suffit pas, donner son avis non plus : il faut faire avancer une question et montrer comment un texte fonctionne. Ce cours de niveau C1 conduit un sujet de la première lecture à l’introduction, puis un court texte littéraire de la paraphrase à l’analyse. Vous écrivez à chaque étape. Chaque discipline a ses usages, sur le nombre de parties par exemple : suivez les consignes de vos enseignants.',
  ),
  outcomes: [
    b('Draw a real problem out of an essay topic', 'Dégager d’un sujet un véritable problème'),
    b('Build a plan in which each part calls for the next', 'Construire un plan où chaque partie appelle la suivante'),
    b('Write an introduction and transitions that lead the reader', 'Rédiger une introduction et des transitions qui guident le lecteur'),
    b('Comment on a text without repeating it', 'Commenter un texte sans le répéter'),
  ],
};

const EXTRACT: Doc = {
  look: 'page',
  title: b('The classroom', 'La classe'),
  text: 'On avait laissé les cartes au mur. La France y était rose, les océans avaient pâli près de la fenêtre. Sur l’estrade, une seule chaise, tournée vers nous, semblait attendre qu’on se taise. J’ai cherché ma place. Elle n’existait plus : quelqu’un avait poussé les tables au fond de la salle, comme on écarte des gens.\n\nJ’ai pourtant levé la main, très haut, trente ans trop tard. Au tableau, la craie tenait encore.',
  source: b('Text written for this course', 'Texte écrit pour ce cours'),
};

const C = 'university-dissertation';
export default [
  lesson(C, 1, ['from-subject-to-problematique', 'du-sujet-a-la-problematique'],
    b('From the topic to the problem', 'Du sujet au problème'),
    b('Question each word, find what resists, and formulate a problématique.', 'Interroger chaque mot, trouver ce qui résiste et formuler une problématique.'),
    [b('Read the first words of an essay topic', 'Lire les premiers mots d’un sujet'), b('Find what a topic takes for granted', 'Repérer ce qu’un sujet suppose'), b('Turn a contradiction into a question', 'Transformer une contradiction en question')],
    13,
    [
      card(b('What resists', 'Ce qui résiste'), b('A problématique is not the topic with a question mark. It appears when a first answer, which seems obvious, meets **an obstacle**.', 'La problématique n’est pas le sujet suivi d’un point d’interrogation. Elle apparaît quand une première réponse, qui semble évidente, rencontre **un obstacle**.'), {
        table: {
          head: [b('Step', 'Étape'), '« Peut-on apprendre seul ? »'],
          rows: [
            [b('First answer', 'Première réponse'), 'Oui : des livres et de la volonté suffisent.'],
            [b('Obstacle', 'Obstacle'), 'Mais, seul, comment savoir que l’on se trompe ?'],
            [b('Problématique', 'Problématique'), 'Comment progresser sans autrui, si c’est autrui qui révèle nos erreurs ?'],
          ],
        },
      }),
      pairs(b('What does each opening ask you to examine?', 'Qu’est-ce que chaque début de sujet vous demande d’examiner ?'), [
        ['Peut-on… ?', b('a possibility, or a right', 'une possibilité, ou un droit')],
        ['Faut-il… ?', b('a necessity, or a duty', 'une nécessité, ou un devoir')],
        ['Suffit-il de… ?', b('a condition, and what is missing', 'une condition, et ce qui lui manque')],
        ['Dans quelle mesure… ?', b('a degree, and limits', 'un degré, et des limites')],
        ['En quoi… ?', b('the ways in which something is true', 'les aspects par lesquels une chose est vraie')],
      ]),
      mc(b('What does this topic take for granted?', 'Que suppose ce sujet sans le dire ?'), [
        b('That school is not fair enough today', 'Que l’école n’est pas assez juste aujourd’hui'),
        b('That all pupils have the same abilities', 'Que tous les élèves ont les mêmes capacités'),
        b('That justice can only be learnt at school', 'Que la justice ne s’apprend qu’à l’école'),
        b('That a fair school would cost too much', 'Qu’une école juste coûterait trop cher'),
      ], { fr: 'Comment rendre l’école plus juste ?', explain: b('« Plus juste » supposes a lack. You may accept this presupposition, but you must have seen it: a good first part often discusses it.', '« Plus juste » suppose un manque. Vous pouvez accepter ce présupposé, mais il faut l’avoir vu : une bonne première partie le discute souvent.') }),
      hear('Dans beaucoup de copies, l’étudiant remplace le sujet par un autre, plus confortable. On lui demande si l’on peut apprendre seul, il me parle des bienfaits d’Internet. Ce n’est pas faux, c’est à côté. Relisez donc le sujet à la fin de chaque partie, et demandez-vous si vous avez avancé.', b('What does this teacher criticise her students for?', 'Que reproche cette enseignante à ses étudiants ?'), [
        b('Answering a different question', 'De répondre à une autre question'),
        b('Copying from the Internet', 'De recopier des pages d’Internet'),
        b('Making mistakes about facts', 'De se tromper sur les faits'),
        b('Repeating the topic too often', 'De répéter trop souvent le sujet'),
      ], { voice: 'f2', explain: b('« C’est à côté » = it misses the point. « Ce n’est pas faux » shows that being right is not enough.', '« C’est à côté » = cela ne répond pas au sujet. « Ce n’est pas faux » montre qu’il ne suffit pas d’avoir raison.') }),
      card(b('Three ways of creating a tension', 'Trois façons de créer une tension'), b('If no obstacle appears, try one of these three approaches.', 'Si aucun obstacle n’apparaît, suivez l’une de ces trois pistes.'), {
        ex: [
          ['Si apprendre, c’est corriger ses erreurs, qui les corrige quand on est seul ?', 'If learning means correcting one’s mistakes, who corrects them when one is alone? (the definition turned against the topic)'],
          ['On croit apprendre seul, mais qui a écrit les livres que l’on ouvre ?', 'We think that we learn alone, but who wrote the books that we open? (the hidden condition)'],
          ['À partir de quand la solitude cesse-t-elle d’aider celui qui apprend ?', 'At what point does solitude stop helping the learner? (the limit)'],
        ],
      }),
      mc(b('Which problématique makes the topic « Peut-on apprendre seul ? » move forward?', 'Quelle problématique fait avancer le sujet « Peut-on apprendre seul ? » ?'), [
        'Peut-on être à la fois l’élève qui se trompe et le maître qui le corrige ?',
        'De nos jours, est-il réellement possible d’apprendre sans l’aide de personne ?',
        'Quels sont les avantages et les inconvénients de l’apprentissage en ligne ?',
        'Pourquoi l’école reste-t-elle le meilleur endroit pour apprendre à vivre ?',
      ], { explain: b('Being pupil and teacher at the same time: there is the obstacle. « Est-il réellement possible… » only repeats the topic. « Les avantages et les inconvénients » deals with another one. « Pourquoi l’école reste-t-elle… » already contains its answer.', 'Être à la fois élève et maître : voilà l’obstacle. « Est-il réellement possible… » ne fait que répéter le sujet. « Les avantages et les inconvénients » en traite un autre. « Pourquoi l’école reste-t-elle… » contient déjà sa réponse.') }),
      gap(b('Complete the indirect questions.', 'Complétez les interrogations indirectes.'), 'On se demandera ___ la solitude favorise l’apprentissage. Il s’agira de comprendre ce ___ distingue l’information du savoir, et ___ quelles conditions l’élève peut devenir son propre maître.', ['si', 'qui', 'à'], {
        choices: [['si', 'est-ce que', 'que'], ['qui', 'que', 'dont'], ['à', 'par', 'sur']],
        explain: b('In an indirect question, « est-ce que » becomes « si » when the answer is yes or no, and « qu’est-ce qui » becomes « ce qui ». There is no question mark, and no subject pronoun after the verb.', 'Dans l’interrogation indirecte, « est-ce que » devient « si » quand on attend un oui ou un non, et « qu’est-ce qui » devient « ce qui ». Ni point d’interrogation, ni pronom sujet après le verbe.'),
      }),
      ord(P.order, 'Reste à savoir qui nous dira que nous nous trompons.', { tr: 'It remains to be seen who will tell us that we are wrong.' }),
      write(b('From the topic to the problem (70 to 110 words)', 'Du sujet au problème (70 à 110 mots)'), b('Topic: « Faut-il conserver tous les objets du passé ? » In a single paragraph, link three steps: the first answer, the obstacle, the problématique.', 'Sujet : « Faut-il conserver tous les objets du passé ? » En un seul paragraphe, enchaînez trois temps : la première réponse, l’obstacle, la problématique.'), 70, 110, [
        b('« Conserver » or « tous » is questioned', '« Conserver » ou « tous » est interrogé'),
        b('The obstacle really contradicts the first answer', 'L’obstacle contredit vraiment la première réponse'),
        b('The problématique adds something to the topic', 'La problématique apporte quelque chose de plus que le sujet'),
      ], 'À première vue, il faudrait tout conserver : nous ignorons ce que les générations futures jugeront précieux, et un objet détruit l’est pour toujours. Mais le mot « tous » fait difficulté. Un musée qui garderait chaque assiette, chaque ticket et chaque chaise deviendrait un entrepôt où plus personne ne trouverait rien. Conserver sans choisir, ce serait donc une autre manière d’oublier. Dès lors, comment décider de ce qui mérite de durer, alors que nous sommes de mauvais juges de ce qui comptera demain ?', { phrases: ['À première vue, …', 'Mais le mot « … » fait difficulté.', 'Dès lors, comment… ?'] }),
    ],
    [
      b('A problématique comes from an obstacle met by the first answer.', 'Une problématique naît d’un obstacle rencontré par la première réponse.'),
      b('Look for what the topic takes for granted.', 'Cherchez ce que le sujet suppose sans le dire.'),
      b('Reread the topic at the end of each part.', 'Relisez le sujet à la fin de chaque partie.'),
    ],
    [['autrui', b('others, other people', 'les autres, en langue soutenue')], ['un présupposé', b('a presupposition', 'une idée admise sans être dite')], ['dès lors', b('from then on; therefore', 'à partir de là, par conséquent')], ['faire difficulté', b('to be problematic', 'poser un problème')], ['un entrepôt', b('a warehouse', 'un bâtiment où l’on stocke')]],
  ),

  lesson(C, 2, ['plan-introduction-and-transitions', 'plan-introduction-et-transitions'],
    b('A plan that moves, an introduction that leads', 'Un plan qui avance, une introduction qui guide'),
    b('Order your parts, write the four moments of the introduction, link with transitions.', 'Ordonner ses parties, rédiger les quatre moments de l’introduction, relier par des transitions.'),
    [b('Tell a plan from a catalogue', 'Distinguer un plan d’un catalogue'), b('Write a transition in three steps', 'Rédiger une transition en trois temps'), b('Write a complete introduction', 'Rédiger une introduction complète')],
    13,
    [
      card(b('Each part is born from a failure', 'Chaque partie naît d’un échec'), b('Part II exists because part I **does not explain everything**. Part III does not say « it depends »: it changes the way of seeing the question.', 'La deuxième partie existe parce que la première **n’explique pas tout**. La troisième ne dit pas « cela dépend » : elle change la manière de voir la question.'), {
        table: {
          head: [b('Part', 'Partie'), b('Idea', 'Idée'), b('What remains unexplained', 'Ce qui reste inexpliqué')],
          rows: [
            ['I', 'On apprend seul, par l’essai et la volonté.', 'L’erreur que l’on ne voit pas.'],
            ['II', 'Le regard d’autrui révèle nos erreurs.', 'Certains progressent pourtant sans maître.'],
            ['III', 'Ils ont appris à se regarder comme un autre les regarderait.', b('Nothing: it is time to conclude.', 'Rien : on peut conclure.')],
          ],
        },
      }),
      mc(b('Which plan moves the argument forward?', 'Quel plan fait progresser la réflexion ?'), [
        'On apprend seul ; mais l’erreur reste invisible ; le maître devient alors intérieur.',
        'Oui, on le peut ; non, on ne le peut pas ; tout dépend en fait des personnes.',
        'On apprend avec les livres ; avec les vidéos ; avec les applications et les jeux.',
        'On apprend dans l’enfance ; à l’âge adulte ; enfin, une fois à la retraite.',
      ], { explain: b('« Yes, no, it depends » cancels itself out. The two others are catalogues: a list of media, a series of ages, and no part answers the one before.', '« Oui, non, cela dépend » s’annule tout seul. Les deux autres sont des catalogues : une liste de supports, une suite d’âges, sans qu’aucune partie réponde à la précédente.') }),
      doc({ look: 'page', title: b('An introduction', 'Une introduction'), text: 'En 1879, Ferdinand Cheval, facteur dans la Drôme, commence à bâtir seul un palais de pierres. Il n’a jamais étudié l’architecture. Son exemple semble prouver que l’on peut apprendre sans maître. Mais apprendre, est-ce seulement réussir à faire ? C’est aussi comprendre pourquoi l’on réussit et reconnaître ses erreurs. Or, seul, on ne voit pas toujours que l’on se trompe. Comment progresser sans autrui, si c’est autrui qui révèle nos erreurs ?\n\nNous examinerons d’abord la force de l’apprentissage solitaire, puis ce qui lui échappe, avant de nous demander si l’on n’apprend pas toujours avec les autres, même en leur absence.' },
        b('What is the role of « Mais apprendre, est-ce seulement réussir à faire ? »', 'Quel est le rôle de « Mais apprendre, est-ce seulement réussir à faire ? »'), [
          b('It questions a key word of the topic', 'Elle interroge un mot clé du sujet'),
          b('It announces the first part', 'Elle annonce la première partie'),
          b('It gives the author’s final answer', 'Elle donne la réponse finale de l’auteur'),
          b('It adds a second example', 'Elle ajoute un deuxième exemple'),
        ], { explain: b('The order: an opening scene, the topic with the definition that troubles it, the problématique, the plan. The definition is not copied from a dictionary: it creates the problem.', 'L’ordre : une scène d’ouverture, le sujet et la définition qui le trouble, la problématique, le plan. La définition n’est pas recopiée d’un dictionnaire : elle crée le problème.') }),
      trap(b('« Since the dawn of time »', '« De tout temps »'), b('« De tout temps, les hommes ont voulu apprendre » could open any essay, so it opens none. Prefer **a fact, a scene, a precise sentence** that already contains the problem, and never invent a quotation.', '« De tout temps, les hommes ont voulu apprendre » pourrait ouvrir tous les devoirs : cette phrase n’en ouvre donc aucun. Préférez **un fait, une scène, une phrase précise** qui contient déjà le problème, et n’inventez jamais une citation.')),
      card(b('The transition: result, limit, question', 'La transition : bilan, limite, question'), b('Two or three sentences between two parts. This hinge shows the examiner why one leads to the other.', 'Deux ou trois phrases entre deux parties. Cette charnière montre au correcteur pourquoi l’une mène à l’autre.'), {
        ex: [
          ['L’autodidacte choisit donc son chemin et son rythme.', 'Self-taught people therefore choose their own path and pace. (result)'],
          ['Il ignore cependant les détours inutiles qu’il s’impose.', 'But they do not see the needless detours that they make. (limit)'],
          ['N’a-t-il pas besoin, dès lors, d’un regard extérieur ?', 'Do they not need an outside eye, then? (question)'],
        ],
      }),
      sort(b('Result, limit or question?', 'Bilan, limite ou question ?'), [b('result', 'bilan'), b('limit', 'limite'), b('question', 'question')], [
        ['La solitude favorise donc la concentration.', 0],
        ['Elle ne protège toutefois pas de l’illusion de comprendre.', 1],
        ['Comment être sûr, alors, que l’on a compris ?', 2],
        ['Ainsi, l’essai et l’erreur suffisent à un premier progrès.', 0],
        ['Encore faut-il que l’erreur soit visible.', 1],
        ['Vers qui se tourner quand elle ne l’est pas ?', 2],
      ]),
      gap(P.completeText, '___ l’autodidacte avance à son rythme, il avance aussi sans témoin. La volonté ne ___ donc pas à garantir le progrès. ___-il en conclure que tout savoir passe par un maître ?', ['Si', 'suffit', 'Faut'], {
        choices: [['Si', 'Pour que', 'Avant que'], ['suffit', 'permet', 'peut'], ['Faut', 'Vaut', 'Reste']],
        explain: b('Here « si » does not express a condition: it admits a fact in order to limit it. « Suffire **à** faire »: « permettre » would need « de », and « pouvoir » no preposition at all.', 'Ici, « si » n’exprime pas une condition : il admet un fait pour mieux le limiter. « Suffire **à** faire » : « permettre » demanderait « de », et « pouvoir » se passerait de préposition.'),
      }),
      ord(P.order, 'Encore faut-il que quelqu’un nous signale nos erreurs.', { tr: 'But someone still has to point out our mistakes to us.' }),
      dlg(b('In the teacher’s office', 'Dans le bureau de l’enseignant'), b('Salomé shows her plan on « Peut-on apprendre seul ? »', 'Salomé montre son plan sur « Peut-on apprendre seul ? »'), [['Salomé', 'f'], ['L’enseignant', 'm']], [
        [1, 'Votre première partie est solide. En revanche, la troisième dit : « Tout dépend des personnes. »', 'Your first part is solid. The third, however, says: “It all depends on the person.”'],
        [0, { options: ['Vous voulez dire que cela n’apporte rien de nouveau ?', 'C’est pourtant vrai : tout le monde est différent, on n’y peut rien.', 'Je peux la supprimer, si elle ne vous plaît pas.'], explain: b('She rephrases the criticism in order to understand it before defending herself.', 'Elle reformule la critique pour la comprendre avant de se défendre.') }],
        [1, 'Exactement. C’est vrai de tous les sujets. Qu’ont en commun ceux qui apprennent vraiment seuls ?', 'Exactly. It is true of every topic. What do people who really learn alone have in common?'],
        [0, { options: ['Ils se corrigent eux-mêmes, comme si quelqu’un les observait.', 'Ils ont en général plus de temps libre que ceux qui suivent des cours.', 'Ils aiment beaucoup apprendre, et ils sont très courageux.'] }],
        [1, 'Voilà votre troisième partie : le maître est devenu intérieur.', 'There is your third part: the teacher has become an inner voice.'],
        [0, { options: ['Alors, même seul, on n’apprend jamais tout à fait sans les autres.', 'Alors, finalement, la réponse est simplement oui : on apprend très bien tout seul.', 'Alors, il faudrait que je change complètement de sujet.'], explain: b('This sentence answers the question and transforms it: it could be the last sentence of the conclusion.', 'Cette phrase répond au sujet et le transforme : elle pourrait être la dernière de la conclusion.') }],
      ]),
      write(b('Your introduction (130 to 180 words)', 'Votre introduction (130 à 180 mots)'), b('Topic: « Faut-il conserver tous les objets du passé ? » Take up your problématique from lesson 1 and write the complete introduction: opening, topic and key word, problématique, plan.', 'Sujet : « Faut-il conserver tous les objets du passé ? » Reprenez votre problématique de la leçon 1 et rédigez l’introduction complète : ouverture, sujet et mot clé, problématique, plan.'), 130, 180, [
        b('An opening that belongs to this topic only', 'Une ouverture propre à ce sujet'),
        b('A key word defined in a useful way', 'Un mot clé défini de façon utile'),
        b('A problématique born from an obstacle', 'Une problématique née d’un obstacle'),
        b('A plan announced without giving the answers', 'Un plan annoncé sans livrer les réponses'),
      ], 'En vidant la maison de ses parents, chacun hésite devant un carton : garder ou jeter ? Les sociétés connaissent la même hésitation, à l’échelle des musées et des archives. Faut-il conserver tous les objets du passé ? Conserver, ce n’est pas seulement protéger un objet de l’usure ; c’est décider qu’il mérite une place, du temps et de l’argent. À première vue, tout garder serait la solution la plus prudente, puisque nous ignorons ce que nos descendants chercheront. Mais un passé conservé en entier ne deviendrait-il pas illisible, comme une bibliothèque sans catalogue ? On se demandera donc si l’on peut transmettre le passé sans choisir ce qui mérite de durer, et au nom de quoi un tel choix se justifie.\n\nAprès avoir examiné ce que l’on perd en détruisant, nous verrons ce que l’on perd en gardant tout, avant de chercher à quelles conditions un tri peut rester juste.', {
        phrases: ['Conserver, ce n’est pas seulement… ; c’est…', 'Mais… ne deviendrait-il pas… ?', 'On se demandera donc si…', 'Après avoir examiné…, nous verrons…, avant de…'],
        modelNote: b('The cardboard box of the first line contains the whole problem: to keep or to throw away.', 'Le carton de la première ligne contient déjà tout le problème : garder ou jeter.'),
      }),
    ],
    [
      b('If two parts can change places, it is a catalogue.', 'Si deux parties peuvent changer de place, c’est un catalogue.'),
      b('Transition: result, limit, question.', 'Transition : bilan, limite, question.'),
      b('The opening must already contain the problem.', 'L’ouverture doit déjà contenir le problème.'),
    ],
    [['un autodidacte', b('a self-taught person', 'une personne qui a appris sans professeur')], ['une charnière', b('a hinge', 'ce qui relie deux parties')], ['l’usure', b('wear and tear', 'l’effet du temps sur un objet')], ['encore faut-il que', b('but it is still necessary that', 'mais cela suppose que')], ['un tri', b('a sorting, a selection', 'l’action de séparer et de choisir')]],
  ),

  lesson(C, 3, ['text-commentary-without-paraphrase', 'commentaire-de-texte-sans-paraphrase'],
    b('The commentary: show, do not repeat', 'Le commentaire : montrer, ne pas répéter'),
    b('Read a short text closely, name what it does and prove it with quotations.', 'Lire de près un court texte, nommer ce qu’il fait et le prouver par des citations.'),
    [b('Tell paraphrase from analysis', 'Distinguer la paraphrase de l’analyse'), b('Insert a quotation into your sentence', 'Intégrer une citation à sa phrase'), b('Write a paragraph of commentary', 'Rédiger un paragraphe de commentaire')],
    13,
    [
      card(b('Two very different sentences', 'Deux phrases très différentes'), b('The paraphrase says again **what** the text says. The analysis explains **how** it says it, and **what effect** this has.', 'La paraphrase redit **ce que** dit le texte. L’analyse explique **comment** il le dit et **quel effet** cela produit.'), {
        table: {
          head: [b('The text', 'Le texte'), b('Paraphrase', 'Paraphrase'), b('Analysis', 'Analyse')],
          rows: [
            ['« comme on écarte des gens »', 'Les tables ont été écartées comme des gens.', 'La comparaison inverse les rôles : ce sont les anciens élèves que l’on a mis de côté.'],
            ['« une seule chaise »', 'Il ne reste qu’une chaise sur l’estrade.', 'L’adjectif « seule » donne à la chaise la solitude d’un personnage.'],
          ],
        },
      }),
      doc(EXTRACT, b('What does the chair suggest?', 'Que suggère la chaise ?'), [
        b('The teacher’s authority is still there', 'L’autorité du maître est encore présente'),
        b('The room is ready for a new class', 'La salle est prête pour une nouvelle classe'),
        b('The narrator is tired and wants to sit', 'Le narrateur est fatigué et veut s’asseoir'),
        b('The furniture is too old to be used', 'Le mobilier est trop vieux pour servir'),
      ], { explain: b('« Tournée vers nous », « semblait attendre qu’on se taise »: the chair is personified. An object does the teacher’s work.', '« Tournée vers nous », « semblait attendre qu’on se taise » : la chaise est personnifiée. Un objet fait le travail du maître.') }),
      doc({ ...EXTRACT, text: 'J’ai pourtant levé la main, très haut, trente ans trop tard. Au tableau, la craie tenait encore.' }, b('What does « trente ans trop tard » reveal?', 'Que révèle « trente ans trop tard » ?'), [
        b('A wish to speak that never faded', 'Une envie de parler qui ne s’est jamais éteinte'),
        b('An old quarrel with a former teacher', 'Une vieille dispute avec un ancien maître'),
        b('A plan to become a teacher at last', 'Le projet de devenir enfin enseignant'),
        b('A memory that is no longer reliable', 'Un souvenir qui n’est plus fiable'),
      ], { explain: b('The gesture belongs to childhood, the date to adulthood: one sentence holds both ages. « Pourtant » shows that the narrator knows it is useless.', 'Le geste appartient à l’enfance, la date à l’âge adulte : une seule phrase réunit les deux âges. « Pourtant » montre que le narrateur sait que ce geste est inutile.') }),
      sort(b('Paraphrase or analysis?', 'Paraphrase ou analyse ?'), [b('paraphrase', 'paraphrase'), b('analysis', 'analyse')], [
        ['Le narrateur cherche sa place et ne la trouve pas.', 0],
        ['La phrase brève « J’ai cherché ma place » laisse deviner le désarroi du narrateur.', 1],
        ['L’adverbe « très » rend au geste son élan d’enfant.', 1],
        ['Il y a encore des cartes sur les murs de la classe.', 0],
        ['Le pronom « on » laisse dans l’ombre les responsables de l’abandon.', 1],
        ['À la fin, la craie est toujours sur le tableau.', 0],
      ], { explain: b('Look for the word that names a tool of writing: phrase, adverbe, pronom. No tool, no analysis.', 'Cherchez le mot qui nomme un outil d’écriture : phrase, adverbe, pronom. Sans outil, pas d’analyse.') }),
      pairs(b('Verbs more exact than « dire »: match each one with its meaning.', 'Des verbes plus précis que « dire » : associez chacun à son sens.'), [
        ['suggérer', b('to let the reader understand without saying it', 'faire comprendre sans dire')],
        ['souligner', b('to make more visible', 'rendre plus visible')],
        ['atténuer', b('to make less strong', 'rendre moins fort')],
        ['opposer', b('to place two elements face to face', 'mettre deux éléments face à face')],
        ['mettre en scène', b('to show as in a theatre', 'montrer comme au théâtre')],
      ]),
      card(b('A quotation is not a decoration', 'Une citation n’est pas une décoration'), b('Keep it short, place it **inside your sentence**, then comment on one word of it. If your sentence works without the quotation, the quotation is useless.', 'Choisissez-la courte, placez-la **dans votre phrase**, puis commentez-en un mot. Si votre phrase tient sans la citation, la citation est inutile.'), {
        ex: [
          ['Les océans qui « avaient pâli » disent le passage du temps mieux qu’une date.', 'The oceans that “had faded” tell of the passing of time better than a date.'],
          ['En levant la main « très haut », le narrateur redevient l’élève qu’il était.', 'By raising a hand “very high”, the narrator becomes a pupil again.'],
          ['Le verbe « tenait » prête à la craie une forme de courage.', 'The verb “held on” lends the chalk a kind of courage.'],
        ],
      }),
      gap(P.completeText, 'L’adverbe « pourtant » ___ que le geste est vain, mais il ne le rend que plus émouvant. En ___ la phrase par « trop tard », le narrateur ___ aussitôt l’espoir qu’il vient de faire naître.', ['souligne', 'achevant', 'détruit'], {
        choices: [['souligne', 'ignore', 'demande'], ['achevant', 'achevé', 'achever'], ['détruit', 'nourrit', 'décrit']],
        explain: b('The gérondif (« en » + present participle) expresses the means here: it is by this ending that the effect is produced.', 'Le gérondif (« en » + participe présent) exprime ici le moyen : c’est par cette fin de phrase que l’effet est produit.'),
      }),
      ord(P.order, 'Loin de décrire une salle vide, le texte fait sentir une présence.', { tr: 'Far from describing an empty room, the text makes us feel a presence.' }),
      mc(b('Which sentence could open a paragraph of commentary?', 'Quelle phrase pourrait ouvrir un paragraphe de commentaire ?'), [
        'Dans cette salle abandonnée, les objets ont pris le rôle des vivants.',
        'Dans ce paragraphe, je vais maintenant parler des objets de la classe.',
        'La classe contient des cartes, une chaise, des tables et un tableau.',
        'Beaucoup d’écoles de village ont malheureusement fermé ces dernières années.',
      ], { explain: b('It states an idea to be proved. The others announce, list, or leave the text for a general topic.', 'Elle affirme une idée qui reste à prouver. Les autres annoncent, énumèrent ou quittent le texte pour un thème général.') }),
      write(b('A paragraph of commentary (110 to 160 words)', 'Un paragraphe de commentaire (110 à 160 mots)'), b('Reread « La classe ». Write one paragraph that proves this idea, or another of your own: « Les objets ont pris le rôle des vivants. » Use at least three short quotations.', 'Relisez « La classe ». Rédigez un paragraphe qui prouve cette idée, ou une autre de votre choix : « Les objets ont pris le rôle des vivants. » Utilisez au moins trois citations courtes.'), 110, 160, [
        b('An idea in the first sentence', 'Une idée dès la première phrase'),
        b('Three short quotations inside your sentences', 'Trois citations courtes, intégrées aux phrases'),
        b('A tool of writing named each time', 'Un outil d’écriture nommé à chaque fois'),
        b('A last sentence that goes further', 'Une dernière phrase qui élargit'),
      ], 'Dans cette salle abandonnée, les objets ont pris le rôle des vivants. La chaise « tournée vers nous » occupe la place du maître : le verbe « semblait attendre » la personnifie et lui rend une autorité que plus personne n’exerce. À l’inverse, les anciens élèves sont traités comme du mobilier. La comparaison « comme on écarte des gens » surprend, car on dirait plutôt que des gens sont écartés comme des meubles ; ce renversement laisse entendre que, le jour où l’école a fermé, ce sont des vies que l’on a déplacées. La fin du texte confirme cet échange des rôles. Le narrateur, lui, arrive « trop tard », tandis que la craie « tenait encore ». L’imparfait prolonge cette résistance au-delà du texte : ce qui devait s’effacer le premier est ce qui demeure.', {
        phrases: ['La comparaison « … » surprend, car…', 'Ce renversement laisse entendre que…', 'L’imparfait prolonge…'],
        modelNote: b('Quotations of a few words, and a tool named each time: verb, comparison, tense.', 'Des citations de quelques mots, et un outil nommé à chaque fois : le verbe, la comparaison, le temps.'),
      }),
      tip(b('Before you hand in your paper', 'Avant de rendre la copie'), b('Underline each sentence that begins with « l’auteur dit », « il parle de », « on voit que ». Ask of each one: « How? With which word? » If you have no answer, it is paraphrase.', 'Soulignez chaque phrase qui commence par « l’auteur dit », « il parle de », « on voit que ». Posez à chacune la question : « Comment ? Avec quel mot ? » Sans réponse, c’est de la paraphrase.')),
    ],
    [
      b('Paraphrase says what, analysis says how and with what effect.', 'La paraphrase dit quoi, l’analyse dit comment et avec quel effet.'),
      b('Short quotation, inside the sentence, followed by a comment on one word.', 'Une citation courte, dans la phrase, suivie du commentaire d’un mot.'),
      b('Every paragraph proves one idea.', 'Chaque paragraphe prouve une idée.'),
    ],
    [['une estrade', b('a platform (in a classroom)', 'un plancher surélevé, sous le bureau du professeur')], ['personnifier', b('to personify', 'donner des traits humains à une chose')], ['vain', b('futile, pointless', 'inutile, sans résultat')], ['un renversement', b('a reversal', 'le fait d’inverser un ordre')], ['laisser entendre', b('to imply', 'faire comprendre sans le dire')]],
  ),
];

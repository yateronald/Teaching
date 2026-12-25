import type { CourseAbout } from '../../types';
import { b, card, conj, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'For federal public servants and applicants who aim for level B in the Oral Language Assessment, the oral part of the Second Language Evaluation (SLE). Level B is about concrete things: describing your work, telling what happened, explaining a file, comparing two options. The course trains these four skills with recordings of colleagues, model answers and three practice interviews. The format was checked on the Public Service Commission of Canada website in December 2026. Check it again there before your test.',
    'Pour les fonctionnaires fédéraux et les candidats qui visent le niveau B à l’Évaluation linguistique à l’oral, la partie orale de l’Évaluation de langue seconde (ELS). Le niveau B porte sur du concret : décrire son travail, raconter ce qui s’est passé, expliquer un dossier, comparer deux options. Le cours vous fait travailler ces quatre savoir-faire avec des enregistrements de collègues, des modèles de réponses et trois simulations d’entrevue. Le format a été vérifié sur le site de la Commission de la fonction publique du Canada en décembre 2026. Vérifiez-le de nouveau avant votre test.',
  ),
  outcomes: [
    b('Describe your work with an example and a purpose', 'Décrire votre travail avec un exemple et un but'),
    b('Tell what happened, in the right order and with the right tenses', 'Raconter une situation passée dans l’ordre, avec les temps qui conviennent'),
    b('Explain a file to someone who does not know it', 'Expliquer un dossier à une personne qui ne le connaît pas'),
    b('Compare two options and change your plan when a problem appears', 'Comparer deux options et changer de plan si un problème survient'),
  ],
};

const C = 'sle-oral-b';
export default [
  lesson(C, 1, ['describe-your-work', 'decrire-son-travail'],
    b('Describe your work', 'Décrire son travail'),
    b('Know what level B asks for, then develop your first answers.', 'Savoir ce que demande le niveau B, puis développer ses premières réponses.'),
    [b('See what separates A, B and C', 'Voir ce qui sépare A, B et C'), b('Answer in three moves', 'Répondre en trois temps'), b('Explain a process in order', 'Expliquer une démarche dans l’ordre')],
    13,
    [
      exam(b('What level B means', 'Ce que signifie le niveau B'), b('A certified assessor talks with you on Microsoft Teams for **20 to 40 minutes**, instructions included. The questions are about your work, your studies or your volunteering, and they become harder step by step. The result is A, B, C, E (exempt) or X (below A). You cannot register by yourself: a federal department or agency invites you.', 'Une évaluatrice ou un évaluateur certifié s’entretient avec vous sur Microsoft Teams pendant **20 à 40 minutes**, consignes comprises. Les questions portent sur votre travail, vos études ou votre bénévolat, et elles deviennent peu à peu plus difficiles. Le résultat est A, B, C, E (exemption) ou X (sous le niveau A). On ne s’inscrit pas soi-même : c’est un ministère ou un organisme fédéral qui vous invite.'), {
        table: {
          head: [b('Level', 'Niveau'), b('What you can do', 'Ce que vous savez faire')],
          rows: [
            ['A', b('Answer simple questions about your routine', 'Répondre à des questions simples sur vos habitudes')],
            ['**B**', b('**Describe, explain the main points, compare options**, with some spontaneity', '**Décrire, expliquer l’essentiel, comparer des options**, avec une certaine spontanéité')],
            ['C', b('Explain a complex subject, defend an opinion, answer hypothetical questions', 'Expliquer un sujet complexe, défendre une opinion, répondre à des questions hypothétiques')],
          ],
        },
      }),
      card(b('An answer in three moves', 'Une réponse en trois temps'), b('« Parlez-moi de votre travail. » At level A, you name your job. At level B, you **develop** without waiting for the next question: **the role, a task, the purpose**.', '« Parlez-moi de votre travail. » Au niveau A, vous nommez votre métier. Au niveau B, vous **développez** sans attendre la question suivante : **le rôle, une tâche, le but**.'), {
        ex: [
          ['Je suis agente de programme dans un ministère fédéral.', b('I am a program officer in a federal department. (role)', 'le rôle')],
          ['Je vérifie les demandes de subvention que nous envoient des organismes communautaires.', b('I check the grant applications that community organizations send us. (task)', 'une tâche')],
          ['Cela permet à ma gestionnaire de prendre une décision plus rapidement.', b('This allows my manager to make a decision faster. (purpose)', 'le but')],
        ],
      }),
      gap(P.completeText, 'Je travaille ___ un ministère fédéral ___ 2019. Je m’occupe ___ demandes de subvention : je vérifie les documents, puis je réponds ___ questions des organismes.', ['dans', 'depuis', 'des', 'aux'], {
        choices: [['dans', 'sur', 'de'], ['depuis', 'pendant', 'il y a'], ['des', 'aux', 'les'], ['aux', 'des', 'les']],
        tr: 'I have worked in a federal department since 2019. I look after grant applications: I check the documents, then I answer the organizations’ questions.',
        explain: b('s’occuper **de**, répondre **à**: learn the verb with its preposition.', 's’occuper **de**, répondre **à** : apprenez le verbe avec sa préposition.'),
      }),
      hear('Je suis conseiller en communications dans un ministère. En théorie, j’écris des communiqués. En pratique, je passe la moitié de mes journées à courir après les approbations, parce que chaque texte doit être lu par quatre personnes avant d’être publié.', b('What takes up half of his time?', 'Qu’est-ce qui lui prend la moitié de son temps ?'), [
        b('Getting his texts approved', 'Faire approuver ses textes'),
        b('Writing press releases', 'Rédiger des communiqués'),
        b('Answering journalists’ questions', 'Répondre aux journalistes'),
        b('Translating his colleagues’ texts', 'Traduire les textes de ses collègues'),
      ], { voice: 'm', explain: b('« En théorie… En pratique… » announces a contrast: the real answer comes second.', '« En théorie… En pratique… » annonce un contraste : la vraie réponse vient en second.') }),
      sort(b('Does the answer stop, or does it develop?', 'La réponse s’arrête-t-elle ou se développe-t-elle ?'), [b('it stops', 'elle s’arrête'), b('it develops', 'elle se développe')], [
        ['Je fais des rapports.', 0],
        ['Je prépare un rapport mensuel qui aide l’équipe à suivre le budget.', 1],
        ['Mon équipe est petite.', 0],
        ['Nous sommes quatre, donc chacun doit connaître les dossiers des autres.', 1],
        ['J’ai beaucoup de réunions.', 0],
        ['Le lundi, une courte réunion nous permet de répartir le travail de la semaine.', 1],
      ], { explain: b('Qui, donc, permet de: just one of these small tools is enough to develop an idea.', 'Qui, donc, permet de : un seul de ces petits outils suffit pour développer une idée.') }),
      card(b('Explain a process in order', 'Expliquer une démarche dans l’ordre'), b('The assessor often asks **how** you do something. Do not just list verbs: **link** the steps.', 'On vous demandera souvent **comment** vous faites. Ne vous contentez pas d’aligner des verbes : **reliez** les étapes.'), {
        ex: [
          ['D’abord, je reçois la demande par courriel.', 'First, I receive the application by email.'],
          ['Avant de répondre, je consulte une collègue.', 'Before answering, I consult a colleague.'],
          ['Une fois que l’analyse est terminée, j’écris une courte note.', 'Once the analysis is finished, I write a short note.'],
          ['Dès que la décision est prise, j’avise le demandeur.', 'As soon as the decision is made, I notify the applicant.'],
        ],
      }),
      ord(P.order, 'Une fois que le dossier est complet, je le transmets à ma gestionnaire.', { tr: 'Once the file is complete, I pass it on to my manager.' }),
      dlg(b('The first questions', 'Les premières questions'), b('The assessor starts with your routine.', 'L’entrevue commence par vos habitudes de travail.'), [['Vous', 'm'], ['L’évaluatrice', 'f']], [
        [1, 'Bonjour. Pour commencer, parlez-moi de votre travail actuel.', 'Hello. To begin, tell me about your current job.'],
        [0, { options: ['Je suis analyste des politiques. En ce moment, je compare les règles de trois provinces pour préparer une note.', 'Je suis analyste des politiques. C’est un bon travail, mon bureau est grand et mes collègues sont gentils.', 'Avant, j’étais enseignant dans une école secondaire. J’ai quitté ce poste parce que je voulais du changement.'], explain: b('The role, then what you are doing now, and what for.', 'Le rôle, puis ce que vous faites en ce moment, et dans quel but.') }],
        [1, 'Et comment se passe une journée typique ?', 'And what is a typical day like?'],
        [0, { options: ['Le matin, je lis mes courriels et je m’occupe des urgences. L’après-midi, j’avance dans mes analyses.', 'C’est une journée typique, comme toutes les autres. Il n’y a pas grand-chose à dire de plus là-dessus.', 'Hier, je suis arrivé à huit heures et demie, parce que mon autobus était en retard à cause de la neige.'], explain: b('« Une journée typique »: the present tense, and what you do every day.', '« Une journée typique » : le présent, et ce que vous faites tous les jours.') }],
        [1, 'Qu’est-ce que vous trouvez le plus difficile ?', 'What do you find most difficult?'],
        [0, { options: ['Les échéances changent souvent. Alors, chaque vendredi, je refais mon plan avec mon chef d’équipe.', 'Rien. Je connais bien mon travail, tout est facile pour moi et je n’ai jamais de problème.', 'Mes collègues sont très compétents. Nous mangeons ensemble le midi et nous rions beaucoup.'], explain: b('A difficulty, then what you do about it: two ideas, one answer.', 'Une difficulté, puis ce que vous faites : deux idées, une réponse.') }],
        [1, 'Très bien. Passons maintenant à autre chose.', 'Very good. Let’s move on to something else.'],
      ]),
      mc(P.best, [
        'Je dois finir le rapport avant une date précise.',
        'Comment dit-on « deadline » en français, déjà ?',
        'Un instant, je cherche le mot sur mon téléphone.',
        'Je ne peux pas répondre, il me manque un mot.',
      ], { fr: 'Vous parlez de votre rapport. Le mot « échéance » ne vient pas. Que dites-vous ?', explain: b('Say it with simple words and carry on. A missing word or a short pause does not lower your result. Asking for the word interrupts your answer, and dictionaries, websites and translation tools are forbidden, on your phone too.', 'Dites-le avec des mots simples et continuez. Un mot oublié ou une courte pause ne fait pas baisser votre résultat. Demander le mot interrompt votre réponse, et les dictionnaires, les sites Web et les outils de traduction sont interdits, même sur votre téléphone.') }),
      say('Je vérifie les documents, puis je transmets le dossier à ma gestionnaire, qui prend la décision.', 'I check the documents, then I pass the file on to my manager, who makes the decision.'),
    ],
    [
      b('Level B: concrete facts, explained and linked.', 'Niveau B : des faits concrets, expliqués et reliés.'),
      b('The role, a task, the purpose.', 'Le rôle, une tâche, le but.'),
      b('A word is missing? Say it another way.', 'Un mot vous manque ? Dites-le autrement.'),
    ],
    [['une échéance', b('a deadline', 'une date limite')], ['une subvention', b('a grant', 'une aide financière')], ['aviser', b('to notify', 'informer')], ['transmettre', b('to pass on, to forward', 'faire parvenir')], ['répartir', b('to share out, to divide up', 'partager entre plusieurs personnes')]],
  ),

  lesson(C, 2, ['tell-what-happened', 'raconter-une-situation-passee'],
    b('Tell what happened', 'Raconter une situation passée'),
    b('Build a clear story about a problem you solved, with three past tenses.', 'Raconter clairement un problème que l’on a réglé, avec trois temps du passé.'),
    [b('Follow a four-step plan', 'Suivre un plan en quatre étapes'), b('Choose the right past tense', 'Choisir le bon temps du passé'), b('End with a result', 'Finir par un résultat')],
    13,
    [
      card(b('Situation, problem, action, result', 'Situation, problème, action, résultat'), b('« Racontez-moi une situation où… » With this plan, you can speak for a full minute without notes.', '« Racontez-moi une situation où… » Avec ce plan, vous pouvez parler une minute entière sans notes.'), {
        table: {
          head: [b('Step', 'Étape'), b('Useful opening', 'Début utile')],
          rows: [
            [b('Situation', 'Situation'), 'L’automne dernier, nous préparions…'],
            [b('Problem', 'Problème'), 'Deux jours avant la réunion, j’ai appris que…'],
            [b('Action', 'Action'), 'J’ai donc décidé de…'],
            [b('Result', 'Résultat'), 'Finalement, … Depuis, nous…'],
          ],
        },
      }),
      card(b('Three past tenses, three jobs', 'Trois temps du passé, trois rôles'), b('**Imparfait**: how things were. **Passé composé**: what happened. **Plus-que-parfait**: what had already happened before.', '**L’imparfait** : comment c’était. **Le passé composé** : ce qui s’est passé. **Le plus-que-parfait** : ce qui s’était passé avant.'), {
        ex: [
          ['Je préparais une formation pour vingt personnes.', b('I was preparing a training session for twenty people. (background)', 'le décor')],
          ['La veille, la formatrice a annulé.', b('The day before, the trainer cancelled. (event)', 'un événement')],
          ['Heureusement, j’avais gardé le numéro d’une autre formatrice.', b('Luckily, I had kept another trainer’s number. (earlier)', 'avant le récit')],
        ],
      }),
      gap(P.completeText, 'Un matin de janvier, pendant que nous ___ la salle pour une rencontre, le chauffage ___ en panne. Le technicien ___ la veille et il n’avait rien remarqué. Nous ___ tout de suite les participants et la rencontre a eu lieu en ligne.', ['préparions', 'est tombé', 'était passé', 'avons prévenu'], {
        choices: [['préparions', 'avons préparé', 'avions préparé'], ['est tombé', 'tombait', 'était tombé'], ['était passé', 'passait', 'passe'], ['avons prévenu', 'prévenions', 'avions prévenu']],
        tr: 'One January morning, while we were preparing the room for a meeting, the heating broke down. The technician had come the day before and had not noticed anything. We told the participants at once and the meeting took place online.',
        explain: b('The technician came before the breakdown: what happened before the events of the story goes in the **plus-que-parfait**.', 'Le technicien est venu avant la panne : ce qui précède les événements du récit se met au **plus-que-parfait**.'),
      }),
      conj('recevoir', b('plus-que-parfait', 'plus-que-parfait'), [['j’', 'avais reçu'], ['tu', 'avais reçu'], ['elle', 'avait reçu'], ['nous', 'avions reçu'], ['vous', 'aviez reçu'], ['ils', 'avaient reçu']], { given: [0], explain: b('Avoir in the imparfait + past participle.', 'Avoir à l’imparfait + participe passé.') }),
      hear('La semaine passée, j’ai envoyé un rapport à tout le ministère au lieu de l’envoyer à mon équipe. Je m’en suis rendu compte cinq minutes plus tard. J’ai tout de suite appelé mon directeur, puis j’ai écrit un court message d’excuses. Personne ne s’est fâché.', b('What did she do first when she saw her mistake?', 'Qu’a-t-elle fait en premier quand elle a vu son erreur ?'), [
        b('She phoned her director', 'Elle a téléphoné à son directeur'),
        b('She wrote a message to apologize', 'Elle a écrit un message d’excuses'),
        b('She sent the report again', 'Elle a envoyé le rapport de nouveau'),
        b('She asked her team for help', 'Elle a demandé l’aide de son équipe'),
      ], { voice: 'f2', explain: b('« Tout de suite…, puis… » gives the order of the actions.', '« Tout de suite…, puis… » donne l’ordre des actions.') }),
      sort(b('Which part of the story?', 'Quelle partie du récit ?'), [b('background', 'le décor'), b('event', 'un événement'), b('earlier', 'avant le récit')], [
        ['Il neigeait et les autobus étaient en retard.', 0],
        ['Soudain, l’écran est devenu noir.', 1],
        ['Nous avions déjà réservé la salle.', 2],
        ['L’équipe était fatiguée ce jour-là.', 0],
        ['Un collègue m’a prêté son ordinateur.', 1],
        ['Elle avait oublié de nous prévenir.', 2],
      ]),
      trap(b('Speaking « in general »', 'Parler « en général »'), b('If the question says « Racontez-moi une situation où… », give **one** real event, with a moment and a result. « D’habitude, je règle les problèmes rapidement » is not a story. The event can be very small: a room that is closed, a file sent to the wrong person.', 'Si la question dit « Racontez-moi une situation où… », donnez **un** événement réel, avec un moment et un résultat. « D’habitude, je règle les problèmes rapidement » n’est pas un récit. L’événement peut être tout petit : une salle fermée, un dossier envoyé à la mauvaise personne.')),
      dlg(b('Something unexpected', 'Un imprévu'), b('Tell one event, from beginning to end.', 'Racontez un seul événement, du début à la fin.'), [['Vous', 'f'], ['L’évaluateur', 'm']], [
        [1, 'Racontez-moi une situation où vous avez dû gérer un imprévu.', 'Tell me about a time when you had to deal with something unexpected.'],
        [0, 'Au printemps, nous organisions une journée d’accueil pour trente nouveaux employés.', 'In the spring, we were organizing a welcome day for thirty new employees.'],
        [1, 'Et que s’est-il passé ?', 'And what happened?'],
        [0, { options: ['La veille, le traiteur a annulé. J’ai appelé trois restaurants et j’en ai trouvé un qui pouvait nous dépanner.', 'En général, les traiteurs n’annulent pas. Quand il y a un problème, je trouve toujours une solution.', 'Le traiteur annulera peut-être la veille. Dans ce cas, j’appellerai trois restaurants du quartier.'], explain: b('Three events, three passés composés.', 'Trois événements, trois passés composés.') }],
        [1, 'Comment les participants ont-ils réagi ?', 'How did the participants react?'],
        [0, { options: ['Ils n’ont rien remarqué, et mon directeur m’a remerciée.', 'Ils ne remarquent rien, et mon directeur me remercie.', 'Ils réagiront bien, je pense, et le directeur sera content.'] }],
        [1, 'Et depuis, avez-vous changé quelque chose ?', 'And since then, have you changed anything?'],
        [0, { options: ['Oui. Depuis, je confirme toujours la commande trois jours avant.', 'Oui, j’ai changé de bureau en septembre et j’en suis très contente.', 'Non, parce que c’était au printemps et que nous sommes en automne.'], explain: b('The lesson learned makes a very good ending.', 'La leçon que vous en tirez fait une très bonne fin.') }],
      ]),
      write(b('Prepare your own story (80 to 120 words)', 'Préparez votre récit (80 à 120 mots)'), b('Describe in writing something that really happened at work, during your studies or while volunteering: the situation, the problem, what you did, the result. Then close the page and tell the story aloud in other words. Notes prepared in advance are forbidden (you may only jot down key words during the test), and it is easy to tell when someone is reciting.', 'Racontez par écrit un événement réel, vécu au travail, pendant vos études ou pendant votre bénévolat : la situation, le problème, ce que vous avez fait, le résultat. Fermez ensuite la page et refaites votre récit à voix haute, avec d’autres mots. Les notes préparées à l’avance sont interdites (vous pouvez seulement noter des mots-clés pendant le test), et un texte récité s’entend.'), 80, 120, [
        b('One event, with a moment', 'Un seul événement, avec un moment précis'),
        b('Imparfait for the background, passé composé for the events', 'L’imparfait pour le décor, le passé composé pour les événements'),
        b('At least one plus-que-parfait', 'Au moins un plus-que-parfait'),
        b('A result, or what you do differently now', 'Un résultat, ou ce que vous faites autrement depuis'),
      ], 'L’automne dernier, je travaillais au service à la clientèle et nous changions de logiciel. Le premier matin, le système est tombé en panne et plus de quarante personnes attendaient au téléphone. Comme j’avais suivi la formation, ma chef d’équipe m’a demandé de l’aide. J’ai d’abord préparé un message simple pour les clients, puis j’ai noté leurs demandes sur papier. À midi, le logiciel fonctionnait de nouveau et nous avons rappelé tout le monde. Depuis, nous gardons toujours des formulaires papier au bureau.', { phrases: ['L’automne dernier, nous…', 'Comme j’avais déjà…', 'J’ai d’abord…, puis…', 'Depuis, nous…'] }),
      say('Heureusement, j’avais gardé une copie du document, et nous avons pu commencer à l’heure.', 'Luckily, I had kept a copy of the document, and we were able to start on time.'),
    ],
    [
      b('Situation, problem, action, result.', 'Situation, problème, action, résultat.'),
      b('Imparfait, passé composé, plus-que-parfait: each has its job.', 'Imparfait, passé composé, plus-que-parfait : chacun a son rôle.'),
      b('One real event is better than a general habit.', 'Un événement réel vaut mieux qu’une habitude générale.'),
    ],
    [['un imprévu', b('something unexpected', 'un événement que l’on n’attendait pas')], ['la veille', b('the day before', 'le jour d’avant')], ['se rendre compte de', b('to realize', 'remarquer, comprendre')], ['tomber en panne', b('to break down', 'arrêter de fonctionner')], ['prévenir', b('to tell in advance, to warn', 'informer à temps')]],
  ),

  lesson(C, 3, ['explain-and-compare', 'expliquer-et-comparer'],
    b('Explain a file, compare options', 'Expliquer un dossier, comparer des options'),
    b('Make a file clear to a new colleague, choose between two solutions and react to a complication.', 'Rendre un dossier clair pour un nouveau collègue, choisir entre deux solutions et réagir à une complication.'),
    [b('Sum up a file in four points', 'Résumer un dossier en quatre points'), b('Compare with precision', 'Comparer avec précision'), b('Adapt your plan when a problem comes up', 'Adapter son plan quand un problème survient')],
    13,
    [
      card(b('Explain a file to a new colleague', 'Expliquer un dossier à un nouveau collègue'), b('Imagine that the person knows **nothing** about it. Four questions are enough.', 'Imaginez que la personne n’en sait **rien**. Quatre questions suffisent.'), {
        table: {
          head: [b('Question', 'Question'), b('Useful opening', 'Début utile')],
          rows: [
            [b('What is it about?', 'De quoi s’agit-il ?'), 'Il s’agit de…'],
            [b('Who is concerned?', 'Qui est concerné ?'), 'Cela touche surtout…'],
            [b('Where are we now?', 'Où en est-on ?'), 'Pour le moment, nous avons… Il reste à…'],
            [b('What comes next?', 'Et après ?'), 'La prochaine étape, c’est de…'],
          ],
        },
      }),
      hear('Je te résume le dossier du déménagement. Notre étage va être rénové, donc les équipes vont s’installer dans l’immeuble voisin pendant six mois. Les boîtes sont commandées et le plan des bureaux est approuvé. Il reste à choisir la date, parce que les techniciens en informatique ne sont pas libres en mars.', b('What still has to be decided?', 'Qu’est-ce qui n’est pas encore décidé ?'), [
        b('The date of the move', 'La date du déménagement'),
        b('The plan of the offices', 'Le plan des bureaux'),
        b('The number of boxes', 'Le nombre de boîtes'),
        b('The temporary building', 'L’immeuble temporaire'),
      ], { voice: 'm2', explain: b('« Il reste à… » = this is what is not done yet.', '« Il reste à… » = voilà ce qui n’est pas encore fait.') }),
      gap(P.completeText, 'Il ___ d’un projet de formation en ligne. Le contenu est prêt, mais il ___ à traduire deux modules. La prochaine ___, c’est de faire un essai avec un petit groupe.', ['s’agit', 'reste', 'étape'], {
        choices: [['s’agit', 'est', 'concerne'], ['reste', 'manque', 'faut'], ['étape', 'place', 'suite']],
        tr: 'It is an online training project. The content is ready, but two modules still have to be translated. The next step is to do a trial with a small group.',
      }),
      card(b('Compare two options', 'Comparer deux options'), b('Give an **advantage**, a **disadvantage**, then your **choice**. Without the choice, the answer is not finished.', 'Donnez un **avantage**, un **inconvénient**, puis votre **choix**. Sans le choix, la réponse n’est pas finie.'), {
        ex: [
          ['La première option coûte moins cher, mais elle prend plus de temps.', 'The first option costs less, but it takes more time.'],
          ['L’avantage, c’est que l’équipe connaît déjà cet outil.', 'The advantage is that the team already knows this tool.'],
          ['L’inconvénient, c’est qu’il faut former tout le monde.', 'The disadvantage is that everyone has to be trained.'],
          ['Tout compte fait, je choisirais la première.', 'All things considered, I would choose the first one.'],
        ],
      }),
      gap(P.completeText, 'Le train est ___ rapide que l’autobus, mais il coûte beaucoup ___ cher. Pour un groupe de huit personnes qui a le temps, l’autobus est donc la ___ solution.', ['plus', 'plus', 'meilleure'], {
        choices: [['plus', 'mieux', 'meilleur'], ['plus', 'mieux', 'aussi'], ['meilleure', 'mieux', 'plus bonne']],
        tr: 'The train is faster than the bus, but it costs much more. For a group of eight people who have time, the bus is therefore the better solution.',
        explain: b('**Meilleur** goes with a noun, **mieux** goes with a verb: une meilleure solution, cela fonctionne mieux.', '**Meilleur** va avec un nom, **mieux** va avec un verbe : une meilleure solution, cela fonctionne mieux.'),
      }),
      doc({ look: 'email', title: b('Internal email', 'Courriel interne'), text: 'Objet : Stationnement du personnel\n\nBonjour à toutes et à tous,\n\nÀ compter du 1er mai, la moitié du stationnement sera fermée pour des travaux. Deux solutions sont proposées : une navette gratuite depuis le centre sportif, ou un remboursement partiel du laissez-passer d’autobus.\n\nMerci d’indiquer votre choix avant le 15 avril.' },
        b('A colleague asks you: « C’est quoi, ce message ? » Which explanation is the best?', 'Un collègue vous demande : « C’est quoi, ce message ? » Quelle explication est la meilleure ?'), [
          'Il y aura moins de places dès le 1er mai. On choisit avant le 15 avril : navette ou autobus.',
          'Le stationnement ferme complètement le 1er mai. Tout le monde devra venir travailler en autobus.',
          'On aura une navette et un laissez-passer d’autobus gratuits. Il n’y a rien à faire.',
          'C’est un courriel qui parle du stationnement, des travaux et du centre sportif.',
        ], { explain: b('What changes, the choice, the date: the three facts that your colleague needs.', 'Ce qui change, le choix à faire, la date : les trois faits utiles à votre collègue.') }),
      mc(P.best, [
        'Excusez-moi, qu’entendez-vous par « répartition » ?',
        'Oui, tout à fait, je suis d’accord avec vous.',
        'Pouvez-vous poser la question en anglais ?',
        'Cette question est trop difficile pour moi.',
      ], { fr: 'On vous demande : « Comment se fait la répartition des dossiers ? » Vous ne connaissez pas le mot « répartition ». Que dites-vous ?', explain: b('Ask about the precise word, as you would in a real meeting. If you agree without understanding, you will not be answering the question.', 'Demandez le sens du mot précis, comme dans une vraie réunion. Si vous approuvez sans comprendre, vous répondez à côté de la question.') }),
      dlg(b('A choice, then a complication', 'Un choix, puis une complication'), b('The assessor adds a problem. Adapt your plan.', 'L’évaluatrice ajoute un problème. Adaptez votre plan.'), [['Vous', 'm2'], ['L’évaluatrice', 'f2']], [
        [1, 'Votre équipe accueille une nouvelle collègue. Vaut-il mieux prévoir une journée de formation ou un jumelage avec un employé ?', 'Your team is welcoming a new colleague. Is it better to plan a training day or to pair her with an employee?'],
        [0, { options: ['Le jumelage me semble plus efficace, parce qu’elle apprendra en travaillant sur de vrais dossiers.', 'Une formation dure une journée, alors qu’un jumelage se fait avec un employé pendant quelques semaines.', 'Les deux sont intéressants. Il y a des avantages et des inconvénients des deux côtés, bien sûr.'], explain: b('A choice and a reason.', 'Un choix et une raison.') }],
        [1, 'Oui, mais l’employé le plus expérimenté part en congé dans une semaine.', 'Yes, but the most experienced employee is going on leave in a week.'],
        [0, { options: ['Dans ce cas, je commencerais par la formation, et le jumelage attendrait son retour.', 'Le jumelage reste la meilleure solution, parce que c’est l’employé le plus expérimenté.', 'C’est vraiment dommage. Je ne sais pas ce que je pourrais vous répondre dans ce cas.'], explain: b('« Dans ce cas… » shows that you have heard the problem and that you adapt.', '« Dans ce cas… » montre que vous avez entendu le problème et que vous vous adaptez.') }],
        [1, 'Comment expliqueriez-vous ce changement à la nouvelle collègue ?', 'How would you explain this change to the new colleague?'],
        [0, { options: ['Je lui dirais que son collègue revient bientôt et qu’elle peut me poser ses questions en attendant.', 'Je lui enverrais un courriel, parce que le courriel est un moyen de communication très pratique.', 'Elle est nouvelle et ne connaît personne, donc ce n’est pas facile pour elle au début.'] }],
        [1, 'Merci. C’est très clair.', 'Thank you. That is very clear.'],
      ]),
      tip(b('When the questions become harder', 'Quand les questions deviennent plus difficiles'), b('To see whether you can go further, the assessor may ask for an opinion on a delicate subject, or « Que feriez-vous si… ? ». Level B does **not** require you to master this. Give a simple and honest answer: « Je pense que… », « Dans ce cas, je parlerais d’abord à… ».', 'Pour voir si vous pouvez aller plus loin, on vous demandera peut-être votre avis sur un sujet délicat, ou « Que feriez-vous si… ? ». Le niveau B **n’exige pas** que vous maîtrisiez cela. Donnez une réponse simple et honnête : « Je pense que… », « Dans ce cas, je parlerais d’abord à… ».')),
      pairs(b('Match each request with what you must do.', 'Associez chaque demande à ce que vous devez faire.'), [
        ['Décrivez-moi votre lieu de travail.', b('say what it is like', 'dire comment c’est')],
        ['Racontez-moi un projet récent.', b('tell past events', 'raconter des événements passés')],
        ['Expliquez-moi comment vous procédez.', b('give the steps in order', 'donner les étapes dans l’ordre')],
        ['Que choisiriez-vous, et pourquoi ?', b('compare, then decide', 'comparer, puis décider')],
      ]),
      say('La première option coûte moins cher, mais la deuxième nous ferait gagner du temps.', 'The first option costs less, but the second one would save us time.'),
    ],
    [
      b('A file: what, who, where we are, what next.', 'Un dossier : quoi, qui, où on en est, et après.'),
      b('Advantage, disadvantage, choice.', 'Avantage, inconvénient, choix.'),
      b('A complication? « Dans ce cas… » and adapt.', 'Une complication ? « Dans ce cas… » et on s’adapte.'),
    ],
    [['il s’agit de', b('it is about', 'le sujet est')], ['un jumelage', b('pairing, a buddy system', 'travail à deux pour apprendre')], ['un inconvénient', b('a disadvantage', 'un point négatif')], ['tout compte fait', b('all things considered', 'après réflexion')], ['une navette', b('a shuttle bus', 'véhicule qui va et vient entre deux lieux')]],
  ),
];

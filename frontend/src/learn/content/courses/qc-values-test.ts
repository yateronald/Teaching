import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'To settle permanently in Québec through an economic immigration programme, you must obtain an attestation showing that you have learned about democratic values and Québec values. This course gives you practice in the French you need for the official guide and the online evaluation: legal sentences, statements to judge, everyday situations. All the questions here are our own. The rules were checked on quebec.ca in December 2026. The Québec immigration plan is announced for 2 February 2027 and the rules may change: check the official site before you start. This is language preparation, not legal advice.',
    'Pour s’établir de façon permanente au Québec dans le cadre d’un programme d’immigration économique, il faut obtenir l’attestation d’apprentissage des valeurs démocratiques et des valeurs québécoises. Ce cours fait travailler le français utile pour le guide officiel et l’évaluation en ligne : phrases juridiques, énoncés à juger, situations de la vie courante. Nous avons écrit nous-mêmes toutes les questions. Les règles ont été vérifiées sur quebec.ca en décembre 2026. Le plan d’immigration du Québec est annoncé pour le 2 février 2027 et les règles peuvent changer : consultez le site officiel avant de commencer. C’est une préparation linguistique, pas un conseil juridique.',
  ),
  outcomes: [
    b('Understand how the online evaluation works', 'Comprendre le déroulement de l’évaluation en ligne'),
    b('Read a legal sentence: right, duty or prohibition', 'Lire une phrase juridique : droit, obligation ou interdiction'),
    b('Link an everyday situation to a value or a right', 'Relier une situation courante à une valeur ou à un droit'),
    b('Explain a value in your own words', 'Expliquer une valeur avec vos propres mots'),
  ],
};

const C = 'qc-values-test';
export default [
  lesson(C, 1, ['how-to-read-the-statements', 'comment-lire-les-enonces'],
    b('How to read the statements', 'Comment lire les énoncés'),
    b('Know the evaluation, then learn to see the small word that makes a statement true or false.', 'Connaître l’évaluation, puis apprendre à voir le petit mot qui rend un énoncé vrai ou faux.'),
    [b('Know the rules of the evaluation', 'Connaître les règles de l’évaluation'), b('Learn the key words of the guide', 'Apprendre les mots clés du guide'), b('Tell a right from a duty or a prohibition', 'Distinguer un droit, une obligation et une interdiction')],
    13,
    [
      exam(b('The online evaluation', 'L’évaluation en ligne'), b('It concerns people who apply for permanent selection in an economic programme, and the adults who come with them. After your application, the ministry writes to you and you have **60 days** to obtain the attestation. Without it, the application is rejected. The official guide, « Guide pratique », is free online. The questions of the evaluation are statements, true or false questions and situations. Read carefully: a question can ask for **several** answers.', 'Elle concerne les personnes qui demandent une sélection permanente dans un programme économique, et les adultes qui les accompagnent. Après votre demande, le ministère vous écrit et vous avez **60 jours** pour obtenir l’attestation. Sans elle, la demande est rejetée. Le « Guide pratique » officiel est gratuit en ligne. Les questions de l’évaluation sont des énoncés, des vrai ou faux et des mises en situation. Lisez bien : une question peut demander **plusieurs** réponses.'), {
        points: [
          b('**20 questions**, chosen at random', '**20 questions**, choisies au hasard'),
          b('**3 hours** maximum', '**3 heures** au maximum'),
          b('**15 right answers** to pass (75%)', '**15 bonnes réponses** pour réussir (75 %)'),
          b('At least **two weeks** between two attempts, and a **limited** number of attempts', 'Au moins **deux semaines** entre deux essais, et un nombre d’essais **limité**'),
          b('An attestation valid for **two years**', 'Une attestation valide **deux ans**'),
          b('**With a valid study or work permit**: the « Objectif Intégration » information session, in Québec, is open to you from the start and required after two failures', '**Avec un permis d’études ou de travail valide** : la session d’information « Objectif Intégration », au Québec, est possible dès le départ et obligatoire après deux échecs'),
          b('**Without a permit**: after two failures, that session or one last attempt', '**Sans permis** : après deux échecs, cette session ou un dernier essai'),
        ],
      }),
      card(b('The five keys of the guide', 'Les cinq clés du guide'), b('The guide groups the values under five « keys ». Learn the words of each one: you need them to read the guide.', 'Le guide regroupe les valeurs en cinq « clés ». Apprenez les mots de chacune : ils vous serviront à lire le guide.'), {
        table: {
          head: [b('Key', 'Clé'), b('Words to know', 'Mots à connaître')],
          rows: [
            [b('1. A French-speaking society', '1. Une société francophone'), 'langue officielle, langue commune'],
            [b('2. A democratic society', '2. Une société démocratique'), 'élection, députée, tribunal'],
            [b('3. Equality between women and men', '3. L’égalité entre les femmes et les hommes'), 'mêmes droits, salaire égal'],
            [b('4. Rights and responsibilities', '4. Les droits et les responsabilités'), 'dignité, vie privée, discrimination'],
            [b('5. A secular society', '5. Une société laïque'), 'neutralité, liberté de conscience'],
          ],
        },
      }),
      pairs(b('Match each expression with its meaning.', 'Associez chaque expression à son sens.'), [
        ['la primauté du droit', b('nobody is above the law, not even the State', 'personne n’est au-dessus de la loi, pas même l’État')],
        ['le suffrage universel', b('adult citizens elect their representatives', 'les citoyens adultes élisent leurs représentants')],
        ['la langue commune', b('the language shared in public life', 'la langue partagée dans la vie publique')],
        ['la laïcité', b('the State is separate from religions', 'l’État est séparé des religions')],
        ['le consentement', b('a clear and free « yes »', 'un « oui » clair et libre')],
      ]),
      card(b('Small words, big difference', 'De petits mots, une grande différence'), b('In legal French, « **toute** personne » means everybody, « **nul ne** peut » means nobody can. « **À condition de** » and « **sauf** » announce a limit. If a statement says **toujours**, **jamais** or **seulement**, slow down and check.', 'Dans la langue du droit, « **toute** personne » veut dire tout le monde, « **nul ne** peut » veut dire personne ne peut. « **À condition de** » et « **sauf** » annoncent une limite. Si un énoncé dit **toujours**, **jamais** ou **seulement**, ralentissez et vérifiez.'), {
        ex: [
          ['Toute personne a droit au respect de sa vie privée.', 'Everyone has the right to respect for their private life.'],
          ['Nul ne peut voter à la place d’une autre personne.', 'Nobody can vote in place of another person.'],
          ['On peut manifester, à condition de rester pacifique.', 'You can demonstrate, provided you remain peaceful.'],
        ],
      }),
      sort(b('A right, a duty or a prohibition?', 'Un droit, une obligation ou une interdiction ?'), [b('a right', 'un droit'), b('a duty', 'une obligation'), b('a prohibition', 'une interdiction')], [
        ['Chacun peut pratiquer la religion de son choix.', 0],
        ['L’employeur doit offrir un milieu de travail sûr.', 1],
        ['Nul ne peut forcer une personne à se marier.', 2],
        ['Une personne arrêtée peut appeler un avocat.', 0],
        ['Les parents sont tenus de protéger leurs enfants.', 1],
        ['Il est défendu de frapper son conjoint.', 2],
      ], { explain: b('« Être tenu de » = devoir (must). « Il est défendu de » = il est interdit de (it is forbidden to).', '« Être tenu de » = devoir. « Il est défendu de » = il est interdit de.') }),
      mc(b('Only one of these statements is true. Which one?', 'Un seul de ces énoncés est vrai. Lequel ?'), [
        'Un mari ne peut pas exiger que sa femme lui dise pour qui elle a voté.',
        'Une femme peut voter à la place de son mari quand il est malade.',
        'Une femme peut voter seulement si son mari est d’accord avec elle.',
        'Les membres d’une famille doivent toujours voter pour le même parti.',
      ], { explain: b('The vote is free and secret, even inside a family. Notice « à la place de », « seulement si », « toujours »: these words make the three other statements false.', 'Le vote est libre et secret, même dans une famille. Remarquez « à la place de », « seulement si », « toujours » : ces mots rendent faux les trois autres énoncés.') }),
      gap(P.completeText, 'Au Québec, toute personne ___ respecter la loi, ___ les ministres et les policiers. ___ n’est au-dessus de la loi.', ['doit', 'même', 'Personne'], {
        choices: [['doit', 'peut', 'veut'], ['même', 'sauf', 'sans'], ['Personne', 'Chacun', 'Quelqu’un']],
        tr: 'In Québec, everyone must obey the law, even ministers and police officers. Nobody is above the law.',
        explain: b('« Sauf » would create an exception: here, there is none. That is « la primauté du droit ».', '« Sauf » créerait une exception : ici, il n’y en a pas. C’est la primauté du droit.'),
      }),
      hear('Hier soir, je suis allée à la réunion du conseil municipal. Je ne suis pas encore citoyenne, alors je pensais que je devais me taire. Pas du tout ! J’ai posé une question sur le parc, et la mairesse m’a répondu devant tout le monde. Par contre, pour voter, je devrai attendre.', b('What can she already do?', 'Que peut-elle déjà faire ?'), [
        b('Speak at a public meeting', 'Parler dans une réunion publique'),
        b('Vote in the local elections', 'Voter aux élections municipales'),
        b('Stand for election as mayor', 'Être candidate à la mairie'),
        b('Vote on the park project', 'Voter sur le projet du parc'),
      ], { voice: 'f2', explain: b('« Pas du tout ! » cancels what she thought before. Without citizenship, you can take part in public life, but you cannot vote.', '« Pas du tout ! » annule ce qu’elle pensait avant. Sans la citoyenneté, on peut participer à la vie publique, mais on ne peut pas voter.') }),
      dlg(b('Getting ready with an adviser', 'Se préparer avec une conseillère'), b('Diego has read the guide. He talks to Maude, at a community centre.', 'Diego a lu le guide. Il parle avec Maude, dans un centre communautaire.'), [['Diego', 'm'], ['Maude', 'f']], [
        [1, 'Vous avez lu le guide. Qu’est-ce qui vous a posé problème ?', 'You have read the guide. What was difficult for you?'],
        [0, { options: ['Les phrases négatives. « Nul ne peut », par exemple : je n’étais pas sûr du sens.', 'Le guide est gratuit et il est en ligne. On peut aussi le lire sur son cellulaire.', 'Rien. J’ai regardé une courte vidéo, donc je n’ai pas besoin de lire le guide.'], explain: b('Name a precise difficulty: you will get a precise answer.', 'Nommez une difficulté précise : vous aurez une réponse précise.') }],
        [1, '« Nul ne peut » veut dire « personne ne peut ». C’est une interdiction.', '“Nul ne peut” means “nobody can”. It is a prohibition.'],
        [0, { options: ['Donc, « nul ne peut entrer chez moi », c’est la même chose que « personne ne peut entrer » ?', 'Donc, « nul ne peut entrer chez moi », cela veut dire que tout le monde peut entrer ?', 'Donc, « nul ne peut entrer chez moi », cela veut dire que ma maison est nulle ?'] }],
        [1, 'Exactement. Et devant une mise en situation, que faites-vous ?', 'Exactly. And with a real-life situation, what do you do?'],
        [0, { options: ['Je cherche le droit qui est en jeu, puis je me rappelle la règle.', 'Je réponds vite, selon ce que l’on fait dans ma famille.', 'Je choisis toujours la réponse la plus longue, parce que c’est souvent la bonne.'], explain: b('The right first, then the rule. You will practise this method in lesson 2.', 'D’abord le droit, puis la règle. Vous travaillerez cette méthode dans la leçon 2.') }],
        [1, 'Très bien. Et prenez votre temps : vous avez trois heures.', 'Very good. And take your time: you have three hours.'],
        [0, 'Merci. Je vais relire la quatrième clé ce soir.', 'Thank you. I’m going to read the fourth key again tonight.'],
      ]),
      ord(P.order, 'Nul ne peut obliger une personne à révéler son vote.', { tr: 'Nobody can force a person to reveal their vote.' }),
    ],
    [
      b('20 questions, 3 hours, 15 right answers.', '20 questions, 3 heures, 15 bonnes réponses.'),
      b('« Toute personne » = everybody. « Nul ne » = nobody.', '« Toute personne » = tout le monde. « Nul ne » = personne.'),
      b('« Toujours », « jamais », « seulement », « sauf »: check them first.', '« Toujours », « jamais », « seulement », « sauf » : vérifiez-les d’abord.'),
    ],
    [['un énoncé', b('a statement', 'une phrase à juger, vraie ou fausse')], ['nul ne peut', b('nobody can', 'personne ne peut')], ['être tenu de', b('to be required to', 'avoir l’obligation de')], ['exiger', b('to demand', 'demander avec force')], ['une mise en situation', b('a real-life case', 'un exemple de la vie courante')]],
  ),

  lesson(C, 2, ['french-democracy-and-equality', 'francais-democratie-et-egalite'],
    b('French, democracy, equality', 'Le français, la démocratie, l’égalité'),
    b('Link everyday scenes to the first three keys, then explain one value in your own words.', 'Relier des scènes de la vie courante aux trois premières clés, puis expliquer une valeur avec ses propres mots.'),
    [b('Use a three-question method', 'Utiliser une méthode en trois questions'), b('Know who does what in the State', 'Savoir qui fait quoi dans l’État'), b('Speak about equality at home and at work', 'Parler de l’égalité à la maison et au travail')],
    13,
    [
      card(b('Three questions for every situation', 'Trois questions pour chaque situation'), b('Don’t look for the « nice » answer. Look for the right that is at stake.', 'Ne cherchez pas la réponse « gentille ». Cherchez le droit qui est en jeu.'), {
        table: {
          head: [b('Question', 'Question'), b('Example', 'Exemple')],
          rows: [
            [b('What happens?', 'Que se passe-t-il ?'), 'Une soudeuse gagne moins que les hommes de son équipe, pour le même travail.'],
            [b('Which right is at stake?', 'Quel droit est en jeu ?'), 'L’égalité entre les femmes et les hommes.'],
            [b('What does the rule say?', 'Que dit la règle ?'), 'Un travail équivalent donne droit au même salaire.'],
          ],
        },
      }),
      doc({ look: 'email', title: b('Reply from a school office', 'Réponse du secrétariat d’une école'), text: 'Bonjour Madame Reyes,\n\nMerci pour votre message et bienvenue à Longueuil !\n\nVous demandez si votre fils peut étudier dans une autre langue que le français. En règle générale, les enfants des personnes immigrantes fréquentent l’école française jusqu’à la fin du secondaire. La loi prévoit toutefois quelques exceptions.\n\nNe vous inquiétez pas s’il ne parle pas encore français : nous avons une classe d’accueil pour les élèves qui apprennent le français.\n\nLe secrétariat' },
        b('In which language will her son most probably study?', 'Dans quelle langue son fils va-t-il très probablement étudier ?'), [
          b('In French, because it is the general rule', 'En français, car c’est la règle générale'),
          b('In the language chosen by his parents', 'Dans la langue choisie par ses parents'),
          b('In English, until he speaks French', 'En anglais, jusqu’à ce qu’il parle français'),
          b('In French, but only in primary school', 'En français, mais seulement au primaire'),
        ], { explain: b('« En règle générale » gives the rule. « Toutefois » announces that exceptions exist: in the evaluation, watch both.', '« En règle générale » donne la règle. « Toutefois » annonce des exceptions : à l’évaluation, surveillez les deux.') }),
      pairs(b('Who does what?', 'Qui fait quoi ?'), [
        ['l’Assemblée nationale', b('to debate and pass laws', 'étudier et voter les lois')],
        ['le gouvernement', b('to run the State and set priorities', 'diriger l’État et fixer les priorités')],
        ['les tribunaux', b('to interpret the law and judge', 'interpréter la loi et juger')],
        ['la municipalité', b('to look after parks and waste collection', 's’occuper des parcs et des déchets')],
      ]),
      gap(P.completeText, 'Aux élections québécoises, la population choisit ses ___. Le parti qui en fait élire le plus forme généralement le ___. Si je ne suis pas d’accord avec une loi, je peux le ___ publiquement.', ['députés', 'gouvernement', 'dire'], {
        choices: [['députés', 'juges', 'policiers'], ['gouvernement', 'tribunal', 'syndicat'], ['dire', 'taire', 'voter']],
        tr: 'In Québec elections, the population chooses its members of the National Assembly. The party with the most elected members generally forms the government. If I don’t agree with a law, I can say so publicly.',
        explain: b('Freedom of expression includes disagreement with the government.', 'La liberté d’expression comprend le désaccord avec le gouvernement.'),
      }),
      hear('Quand nous sommes arrivés, c’est moi qui signais tout : le bail, la banque, l’école. Un jour, ma femme m’a demandé : « Et moi, je n’existe pas ? » Elle avait raison. Maintenant, nous décidons ensemble, nous avons chacun notre compte, et c’est elle qui a choisi notre nouveau quartier.', b('Which idea does this story illustrate?', 'Quelle idée cette histoire illustre-t-elle ?'), [
        b('A couple shares its decisions', 'Un couple partage les décisions'),
        b('A husband signs the contracts', 'Un mari signe les contrats'),
        b('A wife manages all the money', 'Une épouse gère tout l’argent'),
        b('A couple needs one single account', 'Un couple a besoin d’un seul compte'),
      ], { voice: 'm', explain: b('« C’est moi qui signais tout » describes the past. « Maintenant, nous décidons ensemble » gives the value.', '« C’est moi qui signais tout » décrit le passé. « Maintenant, nous décidons ensemble » donne la valeur.') }),
      mc(b('A company is looking for a truck driver. Which refusal is against the law?', 'Une entreprise cherche une personne pour conduire un camion. Quel refus est contraire à la loi ?'), [
        b('Turning down a woman because « it is a man’s job »', 'Refuser une candidate parce que « c’est un métier d’homme »'),
        b('Turning down a woman who doesn’t have the right licence', 'Refuser une candidate qui n’a pas le bon permis de conduire'),
        b('Turning down a man who applies two weeks too late', 'Refuser un candidat qui postule deux semaines trop tard'),
        b('Turning down a man because the job is already taken', 'Refuser un candidat parce que le poste est déjà pris'),
      ], { explain: b('Three refusals are explained by the job: licence required, deadline, position already taken. Only one targets the person herself, because she is a woman: that is discrimination.', 'Trois refus s’expliquent par le poste : permis exigé, date limite, place déjà prise. Un seul vise la personne elle-même, parce qu’elle est une femme : c’est de la discrimination.') }),
      dlg(b('The new site manager', 'La nouvelle cheffe de chantier'), b('Yasmine talks to Benoît, a colleague, at the building site.', 'Yasmine parle avec Benoît, un collègue, sur le chantier.'), [['Yasmine', 'f2'], ['Benoît', 'm2']], [
        [1, 'As-tu vu ? Le nouveau chef de chantier, c’est une femme.', 'Did you see? The new site manager is a woman.'],
        [0, { options: ['Oui, et elle a quinze ans de métier. On va apprendre avec elle.', 'Oui, c’est bizarre. Il faut demander un autre chef tout de suite.', 'Oui, mais elle va sûrement gagner moins que l’ancien, c’est normal.'], explain: b('What counts is competence, not sex.', 'Ce qui compte, c’est la compétence, pas le sexe.') }],
        [1, 'Sur mes anciens chantiers, je n’ai jamais vu ça. Je ne sais pas comment lui parler.', 'I never saw that on my previous sites. I don’t know how to talk to her.'],
        [0, { options: ['Comme à n’importe quel chef : tu l’écoutes et tu poses tes questions.', 'Demande plutôt à un homme de l’équipe de lui parler à ta place, c’est plus simple.', 'Tu n’es pas obligé de suivre ses consignes, c’est ton droit ici.'] }],
        [1, 'C’est vrai. Et tu crois qu’elle est payée comme l’ancien ?', 'That’s true. And do you think she is paid the same as the previous one?'],
        [0, { options: ['Je l’espère : pour un travail équivalent, la loi prévoit un salaire égal.', 'Je ne crois pas : la loi prévoit un salaire différent pour les femmes.', 'Je ne sais pas : il faudrait plutôt poser la question à son mari, je pense.'] }],
        [1, 'Bon. Si elle connaît son métier, moi, ça me va.', 'Right. If she knows her job, that’s fine with me.'],
        [0, 'Tu vas voir, tout va bien se passer.', 'You’ll see, everything will be fine.'],
      ]),
      card(b('Explain a value in three sentences', 'Expliquer une valeur en trois phrases'), b('If you can explain a rule to a friend, you will recognise it in a question. **The rule, an example, what it changes for me.**', 'Si vous savez expliquer une règle à un ami, vous la reconnaîtrez dans une question. **La règle, un exemple, ce que cela change pour moi.**'), {
        ex: [
          ['Au Québec, le vote est secret.', 'In Québec, voting is secret. (the rule)'],
          ['Par exemple, ma sœur n’a pas à me dire son choix.', 'For example, my sister doesn’t have to tell me her choice. (an example)'],
          ['Pour moi, c’est une vraie liberté.', 'For me, it is a real freedom. (what it changes)'],
        ],
      }),
      write(b('Write to a friend (60 to 100 words)', 'Écrivez à une amie (60 à 100 mots)'), b('A friend is going to join you in Québec. Explain one value to her in simple words: equality, freedom of expression or the place of French. Give an everyday example.', 'Une amie va vous rejoindre au Québec. Expliquez-lui une valeur avec des mots simples : l’égalité, la liberté d’expression ou la place du français. Donnez un exemple de la vie courante.'), 60, 100, [
        b('The rule in one sentence', 'La règle en une phrase'),
        b('An example you have seen', 'Un exemple que vous avez vu'),
        b('What it changes for you', 'Ce que cela change pour vous'),
        b('Your own words, not those of the guide', 'Vos mots, pas ceux du guide'),
      ], 'Chère Leïla,\n\nTu me demandes comment on vit ici. Une chose m’a surprise : au travail, les femmes et les hommes ont les mêmes droits, et les gens y tiennent beaucoup. Dans mon équipe, par exemple, la directrice a deux enfants et son mari quitte le bureau à seize heures pour aller les chercher. Personne ne trouve cela étrange. Pour moi, cela change tout : je peux parler d’un nouveau poste sans que l’on me demande qui gardera mon fils. Et toi, qu’est-ce qui te surprendra le plus ?\n\nJe t’embrasse,\nNour', { phrases: ['Ce qui me surprend ici, c’est que…', 'Dans mon équipe, par exemple,…', 'Pour moi, cela change…'] }),
      say('Pour un travail équivalent, les femmes et les hommes ont droit au même salaire.', 'For equivalent work, women and men are entitled to the same pay.'),
    ],
    [
      b('What happens? Which right? Which rule?', 'Que se passe-t-il ? Quel droit ? Quelle règle ?'),
      b('Laws: the Assembly passes them, the government applies them, the courts interpret them.', 'Les lois : l’Assemblée les vote, le gouvernement les applique, les tribunaux les interprètent.'),
      b('A rule and its exceptions often appear in the same text.', 'Une règle et ses exceptions sont souvent dans le même texte.'),
    ],
    [['une députée, un député', b('a member of the Assembly', 'personne élue qui vote les lois')], ['équivalent', b('equivalent, of equal value', 'qui a la même valeur')], ['en règle générale', b('as a general rule', 'le plus souvent')], ['postuler', b('to apply for a job', 'demander un emploi')]],
  ),

  lesson(C, 3, ['rights-limits-and-laicite', 'droits-limites-et-laicite'],
    b('Rights, limits and laïcité', 'Les droits, leurs limites et la laïcité'),
    b('Judge delicate situations with keys 4 and 5, then answer practice questions.', 'Juger des situations délicates avec les clés 4 et 5, puis répondre à des questions d’entraînement.'),
    [b('Say what a right allows and where it stops', 'Dire ce qu’un droit permet et où il s’arrête'), b('Recognise discrimination', 'Reconnaître une discrimination'), b('Speak about laïcité correctly', 'Parler correctement de la laïcité')],
    13,
    [
      card(b('A right has a limit', 'Un droit a une limite'), b('Your freedom stops where another person’s dignity or safety is threatened. The guide gives several examples of this limit.', 'Votre liberté s’arrête là où la dignité ou la sécurité d’une autre personne est menacée. Le guide donne plusieurs exemples de cette limite.'), {
        ex: [
          ['J’ai le droit de critiquer le gouvernement.', 'I have the right to criticise the government.'],
          ['Je n’ai pas le droit d’inciter à la haine.', 'I don’t have the right to incite hatred.'],
          ['Personne ne peut publier une photo intime de moi sans mon accord.', 'Nobody can publish an intimate photo of me without my consent.'],
          ['La police ne peut pas fouiller ma maison sans mandat, sauf exception.', 'The police cannot search my house without a warrant, with some exceptions.'],
        ],
      }),
      hear('J’ai téléphoné pour un appartement à Laval. Le propriétaire était très aimable, jusqu’au moment où j’ai dit que j’avais deux enfants. Tout à coup, le logement n’était plus libre. Le lendemain, ma cousine a appelé sans parler d’enfants, et il lui a proposé une visite.', b('What can she think about this refusal?', 'Que peut-elle penser de ce refus ?'), [
        b('It looks like discrimination', 'Cela ressemble à de la discrimination'),
        b('The apartment was really taken', 'Le logement était vraiment loué'),
        b('The landlord is looking for families', 'Le propriétaire cherche des familles'),
        b('Her cousin got there first', 'Sa cousine a appelé avant elle'),
      ], { voice: 'f', explain: b('The only difference between the two calls is the children. A person in this situation can file a complaint with the **Commission des droits de la personne et des droits de la jeunesse**.', 'La seule différence entre les deux appels, ce sont les enfants. Dans ce cas, on peut déposer une plainte à la **Commission des droits de la personne et des droits de la jeunesse**.') }),
      mc(b('At work, your manager asks if you plan to have a baby soon. What does the right to private life allow?', 'Au travail, votre gestionnaire vous demande si vous comptez avoir un enfant bientôt. Que permet le droit à la vie privée ?'), [
        b('Not answering, because it is not about the job', 'Ne pas répondre, car cela ne concerne pas le travail'),
        b('Answering in writing, because it is an official question', 'Répondre par écrit, car la question est officielle'),
        b('Asking your spouse to answer for you', 'Demander à votre conjoint de répondre pour vous'),
        b('Answering only if you have a permanent position', 'Répondre seulement si vous avez un poste permanent'),
      ], { explain: b('Family, health and love life belong to private life. Questions about them that have nothing to do with the job can stay unanswered.', 'La famille, la santé et la vie amoureuse font partie de la vie privée. On peut ne pas répondre à ces questions quand elles n’ont pas de lien avec le travail.') }),
      gap(P.completeText, 'L’État québécois est ___ : il ne favorise aucune religion. Chacun est ___ de croire ou de ne pas croire. Les décisions de l’État sont ___ des pouvoirs religieux.', ['laïque', 'libre', 'indépendantes'], {
        choices: [['laïque', 'catholique', 'croyant'], ['libre', 'obligé', 'interdit'], ['indépendantes', 'proches', 'voisines']],
        tr: 'The Québec State is secular: it favours no religion. Everyone is free to believe or not to believe. The State’s decisions are independent of religious powers.',
        explain: b('It is the **State** that is secular. People keep their freedom of conscience and religion.', 'C’est **l’État** qui est laïque. Les personnes gardent leur liberté de conscience et de religion.'),
      }),
      doc({ look: 'notice', title: b('Notice in an emergency department', 'Avis à l’urgence d’un hôpital'), text: 'AVIS AUX PATIENTS\n\nLes patients sont vus selon la gravité de leur état, et non selon leur heure d’arrivée.\n\nLes soins sont les mêmes pour tous, peu importe votre origine, votre langue maternelle ou votre religion.\n\nPour vérifier votre identité, nous devons voir votre visage.\n\nMerci de votre compréhension.' },
        b('Who is seen first?', 'Qui passe en premier ?'), [
          b('The most seriously ill person', 'La personne la plus malade'),
          b('The person who came first', 'La personne arrivée la première'),
          b('The person who speaks French', 'La personne qui parle français'),
          b('The person who shares the doctor’s religion', 'La personne qui a la religion du médecin'),
        ], { explain: b('« Selon…, et non selon… » gives the real rule, then the false one. « Peu importe » = it makes no difference.', '« Selon…, et non selon… » donne la vraie règle, puis la fausse. « Peu importe » = cela ne change rien.') }),
      sort(b('Allowed or forbidden in Québec?', 'Permis ou interdit au Québec ?'), [b('allowed', 'permis'), b('forbidden', 'interdit')], [
        ['changer de religion ou ne pas en avoir', 0],
        ['punir un enfant à coups de ceinture', 1],
        ['critiquer une loi dans un journal', 0],
        ['diffuser une rumeur pour nuire à un voisin', 1],
        ['demander le divorce', 0],
        ['être marié à deux personnes en même temps', 1],
        ['manifester de façon pacifique', 0],
      ]),
      trap(b('Your habits are not the rule', 'Vos habitudes ne sont pas la règle'), b('Some situations touch the family, religion or marriage. The evaluation does not ask what people do where you come from, or what you would prefer. It asks what the law and the guide say. And since the law can change, always study the version of the guide that is **online now**, not an old copy.', 'Certaines situations touchent la famille, la religion ou le mariage. L’évaluation ne demande pas ce que l’on fait dans votre pays d’origine, ni ce que vous préférez. Elle demande ce que disent la loi et le guide. Et comme la loi peut changer, étudiez toujours la version du guide qui est **en ligne aujourd’hui**, pas une vieille copie.')),
      mc(b('Practice: which statement is true?', 'Entraînement : quel énoncé est vrai ?'), [
        'Une personne accusée est présumée innocente jusqu’à preuve du contraire.',
        'Une personne accusée doit prouver elle-même qu’elle n’a rien fait de mal.',
        'Une personne accusée est coupable dès que des policiers l’ont arrêtée.',
        'Une personne accusée n’a le droit de voir un avocat qu’après son procès.',
      ], { explain: b('« Présumée innocente » = considered innocent as long as a court has not decided otherwise.', '« Présumée innocente » = considérée comme innocente tant qu’un tribunal n’a pas décidé le contraire.') }),
      mc(b('Practice: you see an injured cyclist at the side of the road. You are not in danger. What must you do?', 'Entraînement : vous voyez une cycliste blessée au bord de la route. Vous n’êtes pas en danger. Que devez-vous faire ?'), [
        b('Call for help and stay with her', 'Appeler les secours et rester avec elle'),
        b('Drive on, because the police will pass', 'Continuer, car la police va passer'),
        b('Wait until her family gets there', 'Attendre que sa famille arrive'),
        b('Help only if she is someone you know', 'L’aider seulement si vous la connaissez'),
      ], { explain: b('A person whose life is in danger has the right to be helped. The limit: you don’t have to put yourself in danger.', 'Une personne dont la vie est en danger a le droit d’être secourue. La limite : vous n’avez pas à vous mettre vous-même en danger.') }),
      dlg(b('Reasoning aloud', 'Raisonner à voix haute'), b('An information session for newcomers. The group leader presents short cases to the group.', 'Une séance d’information pour nouveaux arrivants. L’animatrice présente de petits cas au groupe.'), [['Vous', 'm2'], ['L’animatrice', 'f']], [
        [1, 'Premier cas. Un père frappe son fils avec un bâton parce qu’il a de mauvaises notes. Qu’en pensez-vous ?', 'First case. A father hits his son with a stick because of bad marks. What do you think?'],
        [0, { options: ['C’est interdit. La loi protège l’enfant, même dans sa famille.', 'C’est permis. À la maison, ce sont les parents qui décident.', 'Cela dépend des notes. Il faudrait d’abord voir le bulletin.'], explain: b('The answer, then the right: the child’s safety and integrity.', 'La réponse, puis le droit : la sécurité et l’intégrité de l’enfant.') }],
        [1, 'Et la voisine qui entend tout ?', 'And the neighbour who hears everything?'],
        [0, { options: ['Elle doit le signaler. La sécurité de l’enfant passe avant tout.', 'Elle doit se taire. La vie privée passe avant tout le reste.', 'Elle doit attendre que l’enfant vienne lui demander de l’aide.'] }],
        [1, 'Dernier cas. Une dame critique une nouvelle loi dans un journal.', 'Last case. A woman criticises a new law in a newspaper.'],
        [0, { options: ['C’est son droit : chacun peut exprimer son désaccord.', 'C’est interdit : une fois votée, une loi ne se discute plus.', 'C’est permis, mais seulement si elle est journaliste.'], explain: b('This is freedom of expression. « Seulement si » would limit a right that belongs to everybody.', 'C’est la liberté d’expression. « Seulement si » limiterait un droit qui appartient à tout le monde.') }],
        [1, 'Très bien. Vous partez de la règle, c’est la bonne méthode.', 'Very good. You start from the rule, that is the right method.'],
      ]),
      say('Chacun est libre de croire ou de ne pas croire, et l’État reste neutre.', 'Everyone is free to believe or not to believe, and the State remains neutral.'),
    ],
    [
      b('A right, its limit, and the words that show the limit: sauf, à condition de.', 'Un droit, sa limite, et les mots qui la montrent : sauf, à condition de.'),
      b('Discrimination: a refusal linked to who the person is (sex, origin, family).', 'La discrimination : un refus lié à la personne elle-même (son sexe, son origine, sa famille).'),
      b('The State is neutral, people are free to believe.', 'L’État est neutre, les personnes sont libres de croire.'),
    ],
    [['un mandat', b('a warrant', 'la permission écrite d’un juge')], ['nuire à', b('to harm', 'faire du mal à')], ['peu importe', b('no matter', 'cela ne change rien')], ['signaler', b('to report', 'informer les autorités')], ['présumé', b('presumed', 'considéré comme tel avant une décision')]],
  ),
];

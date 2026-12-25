import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The Campus France interview is a short conversation about you: why this programme, what job afterwards, who pays, and what about that weak year? The Campus France office in Congo-Brazzaville publishes some questions to prepare, but learning answers by heart does not help. This course is mostly oral. You listen to advisers and candidates, you answer aloud, and you learn to stay calm when a question is unpleasant. The way the interview works was checked on several Campus France country websites in December 2026. It varies from one country to another: read the page of your own office before the day.',
    'L’entretien Campus France est une courte conversation sur vous : pourquoi cette formation, quel métier ensuite, qui paie, et cette année un peu faible ? L’espace Campus France du Congo-Brazzaville publie des questions à préparer, mais réciter ne sert à rien. Ce cours est surtout oral. Vous écoutez des conseillers et des candidats, vous répondez à voix haute, et vous apprenez à rester calme devant une question désagréable. Le déroulement a été vérifié sur plusieurs sites nationaux de Campus France en décembre 2026. Il varie d’un pays à l’autre : lisez la page de votre espace Campus France avant le jour prévu.',
  ),
  outcomes: [
    b('Present your background and plan in two minutes', 'Présenter son parcours et son projet en deux minutes'),
    b('Explain a choice of programme with proof', 'Expliquer le choix d’une formation avec des preuves'),
    b('Speak about a job and about money simply', 'Parler d’un métier et d’argent avec simplicité'),
    b('Stay in control when a question is difficult', 'Garder la maîtrise devant une question difficile'),
  ],
};

const C = 'campus-france-interview';
export default [
  lesson(C, 1, ['explain-your-choice-of-programme', 'expliquer-son-choix-de-formation'],
    b('Two minutes about you, then « why? »', 'Deux minutes pour vous, puis « pourquoi ? »'),
    b('Open the interview well and give reasons that are your own.', 'Bien commencer l’entretien et donner des raisons qui sont les vôtres.'),
    [b('Know what the adviser is looking for', 'Savoir ce que cherche le conseiller'), b('Present yourself without reading', 'Se présenter sans lire'), b('Answer first, develop afterwards', 'Répondre d’abord, développer ensuite')],
    13,
    [
      exam(b('What this interview is for', 'À quoi sert cet entretien'), b('You talk to a Campus France adviser, often for **20 to 30 minutes** depending on the country. Some candidates are exempt. A summary or an opinion is then sent to the universities, and in some countries to the consulate. The interview guarantees neither a place nor a visa.', 'Vous parlez avec un conseiller Campus France, souvent pendant **20 à 30 minutes** selon les pays. Certains candidats en sont dispensés. Une synthèse ou un avis est ensuite transmis aux établissements et, dans certains pays, au consulat. L’entretien ne garantit ni une place ni un visa.'), {
        points: [
          b('**Coherence**: do your studies, the programme and the job follow one another?', '**La cohérence** : vos études, la formation et le métier se suivent-ils ?'),
          b('**Knowledge**: have you read the programme? Do you know the town?', '**La connaissance** : avez-vous lu le programme ? Connaissez-vous la ville ?'),
          b('**French**: can you follow, answer and explain?', '**Le français** : pouvez-vous suivre, répondre, expliquer ?'),
          b('**Punctuality**: if you are late, the interview may be cancelled, after 15 minutes in some offices, at once in others.', '**La ponctualité** : un retard peut faire annuler l’entretien, au-delà de 15 minutes dans certains espaces, dès la première minute dans d’autres.'),
        ],
      }),
      doc({ look: 'email', title: b('Invitation to the interview', 'Convocation à l’entretien'), text: 'Bonjour,\n\nVotre entretien aura lieu le jeudi 14 janvier à 9 h 40, dans nos locaux. Présentez-vous vingt minutes avant, avec cette convocation imprimée, votre passeport et les originaux de vos diplômes.\n\nLe conseiller vous demandera d’abord de présenter votre parcours et votre projet en quelques minutes, sans lire de texte. Il prendra des notes au fur et à mesure.\n\nEn cas d’empêchement, prévenez-nous avant la date prévue. Une absence sans motif ne donne pas droit à un nouveau rendez-vous.' },
        b('What must the candidate be ready to do at the beginning?', 'Que doit pouvoir faire le candidat au début ?'), [
          b('Give a presentation without a text', 'Se présenter sans texte'),
          b('Read the motivation letter aloud', 'Lire sa lettre de motivation à voix haute'),
          b('Hand over copies of the diplomas', 'Remettre des copies de ses diplômes'),
          b('Write a summary of the plan', 'Rédiger un résumé de son projet'),
        ], { explain: b('« Sans lire de texte »: you speak from your ideas, not from notes. « Au fur et à mesure » = as you speak. If the adviser is writing, slow down a little: it is not a bad sign.', '« Sans lire de texte » : on parle à partir de ses idées, pas de ses notes. « Au fur et à mesure » = pendant que vous parlez. Si le conseiller écrit, ralentissez un peu : ce n’est pas mauvais signe.') }),
      card(b('Two minutes, four steps', 'Deux minutes, quatre étapes'), b('Prepare four **ideas**, not four sentences. The words will change each time, and that is a good thing.', 'Préparez quatre **idées**, pas quatre phrases. Les mots changeront à chaque fois, et c’est très bien.'), {
        table: {
          head: [b('Step', 'Étape'), b('Opening', 'Début de phrase')],
          rows: [
            [b('Today', 'Aujourd’hui'), 'Je termine une licence de…'],
            [b('The turning point', 'Le déclic'), 'C’est pendant… que j’ai compris…'],
            [b('The programme', 'La formation'), 'J’ai choisi ce master parce que…'],
            [b('The job', 'Le métier'), 'À terme, je me vois…'],
          ],
        },
      }),
      hear('Je m’appelle Thiago et je termine une licence de génie civil à Recife. L’an dernier, pendant un stage, j’ai travaillé sur le chantier d’une vieille école. On m’avait appris à construire du neuf, et là, j’ai découvert qu’on pouvait sauver l’ancien. Depuis, je veux me spécialiser dans la rénovation.', b('Where does his project come from?', 'D’où vient son projet ?'), [
        b('From a building site he worked on', 'D’un chantier où il a travaillé'),
        b('From a course in his degree', 'D’un cours suivi en licence'),
        b('From memories of his school days', 'De ses souvenirs d’écolier'),
        b('From advice given by an engineer', 'Du conseil d’un ingénieur'),
      ], { voice: 'm', explain: b('He was taught new buildings; the site showed him something else. That contrast is his turning point.', 'Ses cours portaient sur le neuf ; le chantier lui a montré autre chose. Ce contraste est son déclic.') }),
      ord(P.order, 'C’est pendant ce stage que j’ai trouvé ma voie.', { tr: 'It was during this internship that I found my path.' }),
      mc(P.best, [
        'Parce que le deuxième semestre se passe sur un chantier : c’est la pratique qui me manque.',
        'Parce que c’est une grande université, très connue et bien classée dans le monde entier.',
        'Parce que la ville est belle et que les étudiants y sont très bien accueillis.',
        'Parce que mon cousin y a étudié il y a trois ans et qu’il me l’a conseillée.',
      ], { fr: '« Pourquoi avez-vous choisi cette université ? »', explain: b('A detail of the programme + a personal need. The other answers may be true, but anyone could give them. Keep the cousin for a second sentence.', 'Un détail du programme + un besoin personnel. Les autres réponses sont peut-être vraies, mais tout le monde pourrait les donner. Gardez le cousin pour une deuxième phrase.') }),
      gap(b('Complete with que or qui.', 'Complétez avec que ou qui.'), 'Ce qui m’a convaincu, c’est ___ la deuxième année se passe en entreprise. C’est aussi le seul programme ___ propose un cours sur la pierre. Et c’est un métier ___ j’ai déjà vu de près.', ['que', 'qui', 'que'], { explain: b('« C’est que » + a whole sentence. « Qui » is the subject of the verb, « que » is its object.', '« C’est que » + une phrase entière. « Qui » est le sujet du verbe, « que » est son complément.') }),
      card(b('Answer, reason, example', 'Réponse, raison, exemple'), b('A guide from Campus France Côte d’Ivoire warns candidates against long speeches, « les discours fleuves ». Give your **answer in the first sentence**. If the adviser wants more, they will ask.', 'Un guide de Campus France Côte d’Ivoire met les candidats en garde contre « les discours fleuves ». Donnez votre **réponse dès la première phrase**. Si le conseiller en veut plus, il vous le demandera.'), {
        ex: [
          ['Ce master est mon premier choix.', 'This master’s programme is my first choice. (answer)'],
          ['C’est le seul qui alterne cours et chantier.', 'It is the only one that alternates classes and site work. (reason)'],
          ['Par exemple, au printemps, on passe six semaines sur le terrain.', 'For example, in spring, we spend six weeks on site. (example)'],
        ],
      }),
      dlg(b('« Why this programme? »', '« Pourquoi cette formation ? »'), b('Thiago has just finished his presentation.', 'Thiago vient de finir sa présentation.'), [['Thiago', 'm'], ['La conseillère', 'f']], [
        [1, 'Vous demandez cinq masters. Lequel est votre premier choix ?', 'You are applying for five master’s programmes. Which is your first choice?'],
        [0, { options: ['Celui de rénovation du bâti ancien, sans hésiter.', 'Les cinq me plaisent autant, ça m’est vraiment égal.', 'Le premier qui m’acceptera, bien entendu.'] }],
        [1, 'Et qu’est-ce qui le distingue des quatre autres ?', 'And what makes it different from the other four?'],
        [0, { options: ['Les étudiants y suivent un vrai chantier, du diagnostic jusqu’aux travaux.', 'Il est très sérieux, très réputé, et tout le monde en dit beaucoup de bien.', 'Il se trouve en France, comme les autres, et c’est là que je veux étudier.'], explain: b('« Distinguer » asks for a difference. Give one that you can prove.', '« Distinguer » demande une différence. Donnez-en une que vous pouvez prouver.') }],
        [1, 'Vous savez que cette ville est petite, et plutôt froide l’hiver ?', 'You know that this town is small, and rather cold in winter?'],
        [0, { options: ['Oui, je me suis renseigné. Une petite ville, c’est aussi un loyer moins élevé.', 'Ah bon ? On m’avait pourtant dit que l’hiver y était doux et la mer proche.', 'Non, mais si elle ne me plaît pas, je demanderai à changer d’université au printemps.'], explain: b('You have found out, and you see the good side. That is all she wanted to know.', 'Vous vous êtes renseigné et vous voyez le bon côté. C’est tout ce qu’elle voulait savoir.') }],
        [1, 'C’est un argument, en effet.', 'That is a good point, indeed.'],
      ]),
      say('J’ai choisi ce master parce que le deuxième semestre se passe sur un chantier.', 'I chose this master’s programme because the second term takes place on a building site.', { tip: b('Let your voice fall at the end of the sentence, without getting quieter: it sounds more confident.', 'Laissez la voix descendre à la fin de la phrase, sans parler moins fort : cela donne de l’assurance.') }),
    ],
    [
      b('Prepare ideas, never a text to recite.', 'Préparez des idées, jamais un texte à réciter.'),
      b('The answer comes first, then the reason, then the example.', 'La réponse d’abord, puis la raison, puis l’exemple.'),
      b('A good reason would not suit anyone else.', 'Une bonne raison ne conviendrait à personne d’autre.'),
    ],
    [['un déclic', b('a turning point, a sudden realisation', 'le moment où l’on comprend')], ['trouver sa voie', b('to find one’s path', 'savoir ce que l’on veut faire')], ['le bâti ancien', b('old buildings', 'les constructions du passé')], ['se renseigner', b('to find out, to enquire', 'chercher des informations')], ['au fur et à mesure', b('as you go along', 'petit à petit, en même temps')]],
  ),

  lesson(C, 2, ['career-plan-and-funding', 'projet-professionnel-et-financement'],
    b('The job, the money, plan B', 'Le métier, l’argent, le plan B'),
    b('Describe a real job, explain who pays and say what you will do if things go wrong.', 'Décrire un vrai métier, expliquer qui paie et dire ce que vous ferez en cas de difficulté.'),
    [b('Describe a job by what you do in it', 'Décrire un métier par ses tâches'), b('Speak about funding calmly', 'Parler du financement sans gêne'), b('Use the conditional for plan B', 'Employer le conditionnel pour le plan B')],
    13,
    [
      card(b('A job is something you do', 'Un métier, c’est ce que l’on fait'), b('« Travailler dans le commerce international » is a field, not a job. Prepare four answers: **the job, the place, one task, one difficulty**. Yes, a difficulty: it proves that you have really looked into it.', '« Travailler dans le commerce international », c’est un domaine, pas un métier. Préparez quatre réponses : **le métier, le lieu, une tâche, une difficulté**. Oui, une difficulté : elle prouve que vous vous êtes vraiment renseigné.'), {
        ex: [
          ['Je voudrais devenir responsable qualité.', 'I would like to become a quality manager. (the job)'],
          ['Je travaillerais dans une coopérative de thé.', 'I would work in a tea cooperative. (the place)'],
          ['Concrètement, je contrôlerais chaque récolte.', 'In practice, I would check each harvest. (one task)'],
          ['Ce qui est difficile, ce sont les journées très longues en saison.', 'The hard part is the very long days during the harvest season. (one difficulty)'],
        ],
      }),
      hear('Je voudrais devenir responsable qualité dans une coopérative de thé. Concrètement, je contrôlerais les récoltes et je formerais les producteurs. Au début, c’est mal payé, je le sais. Mais les coopératives de ma région exportent de plus en plus, et elles ne trouvent personne pour ce travail.', b('Which drawback does she mention?', 'Quel inconvénient cite-t-elle ?'), [
        b('The salary at the beginning', 'Le salaire des débuts'),
        b('The lack of jobs in her region', 'Le manque d’emplois dans sa région'),
        b('The training of producers', 'La formation des producteurs'),
        b('The travelling to sell abroad', 'Les voyages pour vendre à l’étranger'),
      ], { voice: 'f2', explain: b('« Je le sais » shows that the difficulty is known and accepted. Then « mais » brings the answer.', '« Je le sais » montre que la difficulté est connue et acceptée. Puis « mais » apporte la réponse.') }),
      mc(P.best, [
        'Responsable qualité dans une coopérative : je contrôlerais les récoltes et je formerais les producteurs.',
        'Quelque chose dans l’agroalimentaire, au niveau international, avec beaucoup de contacts et de responsabilités.',
        'Je verrai une fois mon diplôme obtenu, car il est encore trop tôt pour choisir un métier précis.',
        'Directrice d’une grande entreprise française, ou bien ministre de l’Agriculture dans mon pays.',
      ], { fr: '« Quel métier voulez-vous exercer ? »', explain: b('A job, a place, two tasks. You are not signing a contract: the plan may change, but today it must be clear.', 'Un métier, un lieu, deux tâches. Vous ne signez pas un contrat : le projet pourra changer, mais aujourd’hui il doit être clair.') }),
      card(b('Talking about money', 'Parler d’argent'), b('Three points: **who pays, for how long, with what proof**. The amount asked for the visa changes: look at France-Visas when you prepare, not at an old video. Know the exact amount: you may be asked for it.', 'Trois points : **qui paie, pendant combien de temps, avec quelle preuve**. La somme demandée pour le visa change : consultez France-Visas au moment de vous préparer, pas une vieille vidéo. Retenez le montant exact : on peut vous le demander.'), {
        ex: [
          ['Mon oncle prend en charge ma première année. Voici son attestation.', 'My uncle is paying for my first year. Here is his signed statement.'],
          ['J’ai mis de l’argent de côté pendant deux ans.', 'I saved money for two years.'],
          ['J’ai demandé une bourse, mais je n’ai pas encore la réponse.', 'I have applied for a scholarship, but I do not have the answer yet.'],
          ['Un emploi étudiant compléterait mon budget, mais je n’en dépendrais pas.', 'A student job would add to my budget, but I would not depend on it.'],
        ],
      }),
      pairs(b('What is the adviser checking with each question?', 'Que vérifie le conseiller avec chaque question ?'), [
        ['Qui prendra en charge vos dépenses ?', b('the funding', 'le financement')],
        ['Où comptez-vous habiter le premier mois ?', b('the housing', 'le logement')],
        ['Que ferez-vous si vous n’êtes pas admise ?', b('plan B', 'le plan B')],
        ['À quoi ressemblerait une de vos journées de travail ?', b('the job', 'le métier')],
      ]),
      hear('Votre bourse, c’est une très bonne nouvelle. Seulement, elle couvre dix mois, et une année en compte douze. Il y a aussi le dépôt de garantie du logement, à régler dès votre arrivée, avant même le premier versement de la bourse. Comment allez-vous faire ?', b('What is the adviser’s concern?', 'Qu’est-ce qui préoccupe le conseiller ?'), [
        b('Some costs are not covered', 'Une partie des frais n’est pas couverte'),
        b('The scholarship has been refused', 'La bourse a été refusée'),
        b('The candidate has found no housing', 'La candidate n’a pas trouvé de logement'),
        b('The course lasts only ten months', 'La formation ne dure que dix mois'),
      ], { voice: 'm2', explain: b('« Seulement » at the start of a sentence means « but ». The good news is followed by the problem.', '« Seulement » en début de phrase veut dire « mais ». La bonne nouvelle est suivie du problème.') }),
      gap(b('Plan B: put the verbs in the conditional.', 'Le plan B : mettez les verbes au conditionnel.'), 'Si je n’étais pas admise cette année, je ___ (travailler) dans une coopérative de ma région. Je ___ (suivre) des cours de français le soir et je ___ (déposer) une nouvelle demande l’an prochain.', ['travaillerais', 'suivrais', 'déposerais'], { explain: b('Si + imparfait, conditional. A plan B does not show doubt, it shows that you can organise yourself.', 'Si + imparfait, conditionnel présent. Un plan B ne montre pas que vous doutez, il montre que vous savez vous organiser.') }),
      dlg(b('Money and housing', 'L’argent et le logement'), b('Linh is answering the adviser’s questions.', 'Linh répond aux questions du conseiller.'), [['Linh', 'f2'], ['Le conseiller', 'm2']], [
        [1, 'Parlons de votre budget. Qui finance votre séjour ?', 'Let’s talk about your budget. Who is funding your stay?'],
        [0, { options: ['Ma bourse couvre dix mois, et mes économies paient le reste.', 'Ne vous inquiétez pas pour cela, ma famille va s’arranger.', 'Je trouverai un travail dès mon arrivée, ce n’est pas un problème.'], explain: b('Precise and verifiable. « S’arranger » leaves the question open.', 'Précis et vérifiable. « S’arranger » laisse la question sans réponse.') }],
        [1, 'Avez-vous de quoi le prouver ?', 'Do you have proof?'],
        [0, { options: ['Oui, voici l’attestation de bourse et mon relevé bancaire.', 'Oui, je vous donne ma parole, vous pouvez me faire confiance.', 'Oui, j’enverrai tous les documents quand je serai en France.'] }],
        [1, 'Et pour le logement ?', 'And what about housing?'],
        [0, { options: ['J’ai demandé une chambre en résidence. Sinon, une ancienne étudiante m’hébergera un mois.', 'J’irai à l’hôtel les premiers jours, puis je verrai bien sur place ce que je peux trouver.', 'L’université loge forcément ses étudiants étrangers, je n’ai donc pas à m’en occuper.'], explain: b('A first solution, then a second one: the adviser can move on.', 'Une première solution, puis une deuxième : le conseiller peut passer à autre chose.') }],
        [1, 'Très bien, vous avez pensé à tout.', 'Very good, you have thought of everything.'],
        [0, 'J’ai fait un tableau de mes dépenses, si vous voulez le voir.', 'I have made a table of my expenses, if you would like to see it.'],
      ]),
      write(b('Your funding in a few sentences (50 to 80 words)', 'Votre financement en quelques phrases (50 à 80 mots)'), b('Write what you would answer to the question: « Comment allez-vous financer vos études ? » Then say it aloud twice without looking.', 'Écrivez ce que vous répondriez à la question : « Comment allez-vous financer vos études ? » Dites-le ensuite deux fois à voix haute sans regarder.'), 50, 80, [
        b('Who pays, and for how long', 'Qui paie, et pendant combien de temps'),
        b('A document that proves it', 'Un document qui le prouve'),
        b('A solution for unexpected costs', 'Une solution pour les imprévus'),
      ], 'Mes parents prennent en charge mon loyer pendant toute la première année : j’ai leur attestation et leurs relevés bancaires. De mon côté, j’ai travaillé deux étés dans un hôtel et j’ai économisé de quoi payer la nourriture et les transports. J’ai aussi gardé une petite somme pour les imprévus. Si je trouve un emploi étudiant, il complétera ce budget, mais je n’en dépends pas.', { phrases: ['… prennent en charge…', 'De mon côté, …', 'Pour les imprévus, …'] }),
      say('Ma bourse couvre dix mois, et mes économies paient le reste.', 'My scholarship covers ten months, and my savings pay for the rest.'),
    ],
    [
      b('A job, a place, a task, a difficulty.', 'Un métier, un lieu, une tâche, une difficulté.'),
      b('For money: who, how long, what proof.', 'Pour l’argent : qui, combien de temps, quelle preuve.'),
      b('A plan B shows that you are organised.', 'Un plan B montre que vous êtes organisé.'),
    ],
    [['prendre en charge', b('to pay for, to cover', 'payer pour quelqu’un')], ['une attestation', b('a certificate, a signed statement', 'un document qui confirme un fait')], ['mettre de côté', b('to save, to put aside', 'économiser')], ['les imprévus', b('unexpected events or costs', 'ce que l’on n’avait pas prévu')], ['un dépôt de garantie', b('a security deposit', 'une somme versée au début du bail, rendue au départ s’il n’y a ni dette ni dégât')]],
  ),

  lesson(C, 3, ['difficult-questions-and-simulation', 'questions-difficiles-et-simulation'],
    b('Difficult questions, then the whole interview', 'Les questions difficiles, puis l’entretien complet'),
    b('Bad marks, a change of field, « why France? »: answer without panic, then do a mock interview.', 'Mauvaises notes, changement de voie, « pourquoi la France ? » : répondre sans panique, puis passer à la simulation.'),
    [b('Hear the worry behind the question', 'Entendre l’inquiétude derrière la question'), b('Gain time and correct yourself', 'Gagner du temps et se corriger'), b('Do a complete mock interview', 'Faire une simulation complète')],
    13,
    [
      card(b('Hear what is behind the question', 'Entendre ce qu’il y a derrière la question'), b('A difficult question is not an accusation. Admit the fact, explain it in one sentence, then show **what has changed**.', 'Une question difficile n’est pas une accusation. Reconnaissez le fait, expliquez-le en une phrase, puis montrez **ce qui a changé**.'), {
        table: {
          head: [b('Question', 'Question'), b('What the adviser is wondering', 'Ce que le conseiller se demande')],
          rows: [
            ['« Vos notes ont baissé en deuxième année. »', b('Will this student manage?', 'Est-ce qu’il va suivre ?')],
            ['« Vous changez complètement de voie. »', b('Is it a real choice?', 'Est-ce un vrai choix ?')],
            ['« Ce master existe aussi dans votre pays. »', b('Why leave, then?', 'Alors, pourquoi partir ?')],
          ],
        },
      }),
      hear('Je regarde vos résultats de deuxième année : sept sur vingt en statistiques, huit en méthodologie. Or le master que vous demandez repose justement sur ces deux matières. Vous comprenez ma question : qu’est-ce qui a changé depuis ?', b('What does she want to hear?', 'Que veut-elle entendre ?'), [
        b('What he has done to improve', 'Ce qu’il a fait pour progresser'),
        b('Why the exams were too hard', 'Pourquoi les examens étaient trop durs'),
        b('Which subjects he prefers', 'Quelles matières il préfère'),
        b('Which other master would suit him', 'Quel autre master lui conviendrait'),
      ], { voice: 'f', explain: b('« Or » introduces a fact that creates a problem. « Depuis » asks what has happened between those marks and today: that is what you must answer.', '« Or » introduit un fait qui pose problème. « Depuis » interroge sur ce qui s’est passé entre ces notes et aujourd’hui : c’est à cela qu’il faut répondre.') }),
      mc(P.best, [
        'C’est vrai, j’ai mal géré cette année-là. Depuis, j’ai repris les statistiques et j’ai eu quatorze.',
        'C’est vrai, mais presque tout le monde a eu de mauvaises notes avec ce professeur-là.',
        'Je ne pensais pas que vous alliez me parler de ces notes, elles sont déjà anciennes.',
        'Je suis très motivé, et je vous promets que je travaillerai énormément une fois en France.',
      ], { fr: '« Qu’est-ce qui a changé depuis ces mauvaises notes ? »', explain: b('The fact is admitted, and a recent result gives the proof. A promise is about the future: it proves nothing yet.', 'Le fait est reconnu, et un résultat récent apporte la preuve. Une promesse parle de l’avenir : elle ne prouve encore rien.') }),
      card(b('Stay in control of the conversation', 'Garder la maîtrise de l’échange'), b('These sentences are allowed, and even welcome. So is a three-second silence.', 'Ces phrases sont permises, et même bienvenues. Un silence de trois secondes aussi.'), {
        ex: [
          ['Laissez-moi réfléchir un instant.', 'Let me think for a moment.'],
          ['Si je comprends bien, vous me demandez pourquoi j’ai changé de voie ?', 'If I understand correctly, you are asking me why I changed direction?'],
          ['Pardon, je me suis mal exprimée. Je voulais dire que ce stage a duré trois mois.', 'Sorry, I expressed myself badly. I meant that this internship lasted three months.'],
          ['Je n’ai pas cette information, mais je peux la chercher.', 'I do not have this information, but I can look for it.'],
        ],
      }),
      sort(b('What is each sentence for?', 'À quoi sert chaque phrase ?'), [b('gaining time', 'gagner du temps'), b('correcting yourself', 'se corriger'), b('admitting a limit', 'reconnaître une limite')], [
        ['Pardon, ce n’est pas le bon mot, je reprends.', 1],
        ['C’est une vraie question, laissez-moi réfléchir.', 0],
        ['Sur ce point, mon dossier est faible, c’est vrai.', 2],
        ['Non, pas en mars, excusez-moi : en mai.', 1],
        ['Vous me demandez donc de comparer les deux villes ?', 0],
        ['Je ne connais pas encore la réponse, je vais vérifier.', 2],
      ]),
      ord(P.order, 'Pourriez-vous reformuler votre question, s’il vous plaît ?', { tr: 'Could you rephrase your question, please?' }),
      mc(P.best, [
        'Parce que la restauration des documents y fait partie de la formation, ce qui n’existe pas chez moi.',
        'Parce que la France est le pays de la culture et que j’ai toujours admiré son histoire et sa langue.',
        'Parce que les diplômes de mon pays ne valent rien et que les universités y sont très mal équipées.',
        'Parce que ma demande a déjà été refusée ailleurs et que la France restait la dernière possibilité.',
      ], { fr: 'Youssef veut devenir archiviste. « Pourquoi la France ? »', explain: b('A difference between two programmes: a fact, not a compliment. Criticising your own country convinces nobody.', 'Une différence entre deux formations : un fait, pas un compliment. Critiquer son propre pays ne convainc personne.') }),
      trap(b('Reciting', 'Réciter'), b('After two sentences, people can hear that you are reciting: the voice becomes flat and the eyes go up. If the adviser interrupts you, you are lost. Practise with friends who **interrupt you** and change the order of the questions.', 'Un texte récité s’entend au bout de deux phrases : la voix devient plate et le regard part vers le plafond. Si le conseiller vous interrompt, vous êtes perdu. Entraînez-vous avec des amis qui **vous coupent la parole** et changent l’ordre des questions.')),
      dlg(b('The mock interview', 'La simulation d’entretien'), b('Youssef, a history graduate, wants to become an archivist. Answer in your head before you choose.', 'Youssef, diplômé d’histoire, veut devenir archiviste. Répondez dans votre tête avant de choisir.'), [['Youssef', 'm2'], ['La conseillère', 'f']], [
        [1, 'Vous avez travaillé deux ans dans une banque. Pourquoi revenir à l’histoire ?', 'You worked in a bank for two years. Why come back to history?'],
        [0, { options: ['À la banque, je classais des dossiers anciens. J’ai compris que c’était ce travail-là que j’aimais.', 'La banque, c’était surtout pour l’argent : il fallait bien vivre, et tout le monde fait cela.', 'Parce que je me suis trompé de métier, je crois, et qu’aujourd’hui je ne sais pas trop quoi faire d’autre.'], explain: b('He links his two experiences instead of apologising for having worked in a bank.', 'Il relie ses deux expériences au lieu de s’excuser d’avoir travaillé dans une banque.') }],
        [1, 'Vous n’avez jamais étudié l’informatique. Le programme en comporte beaucoup.', 'You have never studied computing. There is a lot of it in the programme.'],
        [0, { options: ['C’est mon point faible. J’ai commencé un cours en ligne en septembre, je vous ai apporté l’attestation.', 'Ah, je n’avais pas vu cela dans le programme. Dans ce cas, je vais peut-être demander un autre master.', 'J’apprends très vite, tout le monde me le dit, donc ce ne sera sûrement pas un problème pour moi.'] }],
        [1, 'Et si aucune université ne vous acceptait ?', 'And what if no university accepted you?'],
        [0, { options: ['Je travaillerais aux archives de ma ville, où j’ai déjà un contact, et je recommencerais l’an prochain.', 'Ce serait une catastrophe pour moi et pour ma famille, je préfère vraiment ne pas y penser aujourd’hui.', 'Ce n’est pas possible, mon dossier est excellent et mes professeurs m’ont tous dit que je serais accepté.'] }],
        [1, 'Bien. Avez-vous une question, de votre côté ?', 'Good. Do you have any questions for me?'],
        [0, 'Oui : quand les universités donnent-elles leur réponse, en général ?', 'Yes: when do universities usually give their answer?'],
      ]),
      write(b('Your most difficult question (60 to 90 words)', 'Votre question la plus difficile (60 à 90 mots)'), b('Look at your file as a stranger would. Write the question you fear most, then your answer: the fact, the reason, what has changed.', 'Regardez votre dossier comme le ferait un inconnu. Écrivez la question que vous redoutez le plus, puis votre réponse : le fait, la raison, ce qui a changé.'), 60, 90, [
        b('The fact is admitted in the first sentence', 'Le fait est reconnu dès la première phrase'),
        b('One reason, not five', 'Une raison, pas cinq'),
        b('Recent proof', 'Une preuve récente'),
      ], '« Pourquoi avez-vous mis cinq ans à terminer votre licence ? »\n\nC’est vrai, j’ai mis deux ans de plus que prévu. Je travaillais à plein temps dans un restaurant et je révisais la nuit, ce qui ne suffisait pas. En dernière année, j’ai réduit mes horaires et j’ai validé toutes mes matières du premier coup, avec une mention. J’en ai tiré une leçon : cette fois, j’ai économisé avant de partir, pour pouvoir me consacrer à mes études.', { phrases: ['C’est vrai, …', 'À cette époque, je…', 'Depuis, …', 'J’en ai tiré une leçon : …'] }),
      say('C’est mon point faible, mais j’ai commencé un cours en septembre.', 'It is my weak point, but I started a course in September.', { tip: b('Say « mais » a little louder: that is where the answer begins.', 'Dites « mais » un peu plus fort : c’est là que la réponse commence.') }),
    ],
    [
      b('Admit the fact, explain it briefly, show what has changed.', 'Reconnaissez le fait, expliquez-le brièvement, montrez ce qui a changé.'),
      b('You may ask the adviser to rephrase the question.', 'Vous pouvez demander au conseiller de reformuler sa question.'),
      b('Practise with someone who interrupts you.', 'Entraînez-vous avec quelqu’un qui vous interrompt.'),
    ],
    [['redouter', b('to dread', 'avoir peur de')], ['changer de voie', b('to change direction', 'choisir d’autres études')], ['reformuler', b('to rephrase', 'dire avec d’autres mots')], ['tirer une leçon', b('to learn a lesson', 'apprendre d’une expérience')], ['du premier coup', b('at the first attempt', 'dès le premier essai')]],
  ),
];

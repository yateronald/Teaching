import type { CourseAbout, McqStep } from '../../types';
import { b, card, exam, gap, lesson, mc, ord, P, pairs, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Twelve of the 40 questions in the French civic exam are real-life situations, and the ministry never publishes them. You need 32 right answers and only 28 questions come from the published list, so you must also get several situation questions right. This course gives you a method, the French of the questions, and twenty original situations with a timer, on values and on rights and duties. They are training questions written for this course, not official ones. Exam format checked on the Interior Ministry’s website in December 2026; check it again before you register.',
    'Douze des 40 questions de l’examen civique sont des mises en situation, et le ministère ne les publie jamais. Il faut 32 bonnes réponses, et seulement 28 questions viennent de la liste publiée : il faut donc aussi réussir plusieurs situations. Ce cours vous donne une méthode, le français des questions et vingt situations originales avec un chronomètre, sur les valeurs et sur les droits et devoirs. Ce sont des questions d’entraînement écrites pour ce cours, pas des questions officielles. Format de l’examen vérifié en décembre 2026 sur le site du ministère de l’Intérieur ; consultez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Understand what a situation question really asks', 'Comprendre ce que demande vraiment une mise en situation'),
    b('Tell « peut », « doit » and « ne doit pas » apart at once', 'Distinguer tout de suite « peut », « doit » et « ne doit pas »'),
    b('Eliminate wrong answers in less than a minute', 'Éliminer les mauvaises réponses en moins d’une minute'),
    b('Explain why an answer is right', 'Expliquer pourquoi une réponse est juste'),
  ],
};

/** A timed situation, in French as in the exam; explained in the learner's language. */
const s = (fr: string, options: string[], en: string, exp: string): McqStep => mc(P.choose, options, { fr, explain: b(en, exp), timer: 75 });

const C = 'civic-situations';
export default [
  lesson(C, 1, ['the-method', 'la-methode'],
    b('The method', 'La méthode'),
    b('Read the question, find the verb, cross out the traps.', 'Lire la question, repérer le verbe, barrer les pièges.'),
    [b('Understand the words of the questions', 'Comprendre les mots des questions'), b('Follow four steps', 'Suivre quatre étapes'), b('Manage your time: 45 minutes', 'Gérer son temps : 45 minutes')],
    13,
    [
      exam(b('12 situations out of 40 questions', '12 situations sur 40 questions'), b('**6** on the values of the Republic, **6** on rights and duties. Time for the whole exam: **45 minutes**, so a little more than one minute per question. Pass mark: **32 out of 40**.', '**6** sur les valeurs de la République, **6** sur les droits et les devoirs. Durée de tout l’examen : **45 minutes**, donc un peu plus d’une minute par question. Pour réussir : **32 sur 40**.')),
      card(b('The verb decides', 'Le verbe décide'), b('Two questions can tell the same story and have opposite answers. Look at the verb first.', 'Deux questions peuvent raconter la même histoire et avoir des réponses opposées. Regardez d’abord le verbe.'), {
        table: {
          head: [b('In the question', 'Dans la question'), b('It means', 'Cela veut dire')],
          rows: [
            ['peut-on… ? a-t-on le droit de… ?', b('is it allowed?', 'est-ce autorisé ?')],
            ['doit-on… ? est-on obligé de… ?', b('is it compulsory?', 'est-ce obligatoire ?')],
            ['que risque-t-on… ?', b('what is the punishment or the danger?', 'quelle est la sanction ou le danger ?')],
            ['quelle est la meilleure attitude… ?', b('which reaction is calm and legal?', 'quelle réaction est calme et légale ?')],
            ['laquelle n’est pas… ?', b('careful: look for the false one', 'attention : cherchez l’intrus')],
          ],
        },
      }),
      sort(b('Allowed, compulsory or forbidden?', 'Autorisé, obligatoire ou interdit ?'), [b('allowed', 'autorisé'), b('compulsory', 'obligatoire'), b('forbidden', 'interdit')], [
        ['On peut changer de religion.', 0],
        ['On doit déclarer ses revenus.', 1],
        ['On n’a pas le droit de travailler sans être déclaré.', 2],
        ['Il est permis de manifester.', 0],
        ['Il faut assurer sa voiture.', 1],
        ['Nul ne peut avoir plusieurs époux.', 2],
      ]),
      card(b('Four steps', 'Quatre étapes'), b('With practice, they take thirty seconds.', 'Avec l’habitude, elles prennent trente secondes.'), {
        points: [
          b('**1. Who?** A public employee, a user, a pupil, an employer, a neighbour? The rule depends on the person.', '**1. Qui ?** Un agent public, un usager, un élève, un employeur, un voisin ? La règle dépend de la personne.'),
          b('**2. Where?** At home, in the street, at a state school, at the town hall?', '**2. Où ?** Chez soi, dans la rue, à l’école publique, à la mairie ?'),
          b('**3. Which verb?** Can, must, risk?', '**3. Quel verbe ?** Peut, doit, risque ?'),
          b('**4. Cross out** revenge, silence and « it depends on my religion ».', '**4. Barrez** la vengeance, le silence et « cela dépend de ma religion ».'),
        ],
      }),
      mc(b('Find the person first: which rule applies?', 'Trouvez d’abord la personne : quelle règle s’applique ?'), [
        b('She is a user, so she is free', 'C’est une usagère : elle est libre'),
        b('She works for the State, so she must be neutral', 'Elle travaille pour l’État : elle doit être neutre'),
        b('She is a pupil at a state school', 'C’est une élève de l’école publique'),
        b('The rule depends on her age', 'La règle dépend de son âge'),
      ], { explain: b('She comes for herself, as a member of the public. Neutrality is for the people who work for the public service.', 'Elle vient pour elle-même, comme usagère. La neutralité concerne les personnes qui travaillent pour le service public.'), fr: 'Madame Benali vient à la préfecture pour renouveler sa carte. Elle porte un foulard.' }),
      mc(b('Same place, same woman, another role: which rule applies?', 'Même lieu, même femme, mais un autre rôle : quelle règle s’applique ?'), [
        b('She works for the State, so she must be neutral', 'Elle travaille pour l’État : elle doit être neutre'),
        b('She is a user, so she is free', 'C’est une usagère : elle est libre'),
        b('Her manager decides for each employee', 'C’est son chef qui décide pour chaque agent'),
        b('It depends on the religion of the visitors', 'Cela dépend de la religion des visiteurs'),
      ], { explain: b('Now she represents the State at the counter: she must not show her religion at work.', 'Ici, elle représente l’État au guichet : elle ne doit pas montrer sa religion au travail.'), fr: 'Madame Benali est employée à la préfecture. Elle reçoit les usagers au guichet.' }),
      trap(b('The answer that sounds kind', 'La réponse qui a l’air gentille'), b('A wrong answer is not always violent. « Je ne dis rien pour ne pas déranger » or « Je laisse chacun suivre ses propres règles »: these answers sound polite, but they let the injustice continue. In France, the law is the same for everybody.', 'Une mauvaise réponse n’est pas toujours violente. « Je ne dis rien pour ne pas déranger » ou « Je laisse chacun suivre ses propres règles » : ces réponses semblent polies, mais elles laissent l’injustice continuer. En France, la loi est la même pour tous.')),
      pairs(b('Match each French phrase with its meaning.', 'Associez chaque expression à son sens.'), [
        ['à condition de', b('provided that', 'seulement si')],
        ['sauf si', b('unless', 'à moins que')],
        ['au nom de sa religion', b('in the name of one’s religion', 'en donnant sa religion comme raison')],
        ['en raison de son origine', b('because of where one comes from', 'à cause du pays ou de la famille d’où l’on vient')],
        ['porter plainte', b('to file a complaint', 'déclarer à la police que l’on est victime d’une infraction')],
      ]),
      ord(P.order, 'La loi est la même pour tous, quelle que soit la religion.', { tr: 'The law is the same for everybody, whatever their religion.' }),
      tip(b('On the day', 'Le jour de l’examen'), b('Answer the knowledge questions quickly and keep your time for the situations. If a question is difficult, go to the next one **without validating**: in France Éducation international centres, it comes back at the end. A validated answer cannot be changed, so choose before you click. Answer everything: a mistake does not take points away.', 'Répondez vite aux questions de connaissance et gardez du temps pour les situations. Si une question est difficile, passez à la suivante **sans valider** : dans les centres de France Éducation international, elle revient à la fin. Une réponse validée ne peut plus être changée : choisissez avant de cliquer. Répondez à tout : une erreur ne retire pas de point.')),
    ],
    [
      b('Who? Where? Which verb? Then cross out the traps.', 'Qui ? Où ? Quel verbe ? Puis barrez les pièges.'),
      b('The rule is not the same for a public employee and for a user.', 'La règle n’est pas la même pour un agent public et pour un usager.'),
      b('32 out of 40: the situations are necessary.', '32 sur 40 : les situations sont indispensables.'),
    ],
    [['une mise en situation', b('a real-life scenario', 'question qui raconte une scène de la vie')], ['autorisé', b('allowed', 'permis')], ['un intrus', b('the odd one out', 'élément qui ne va pas avec les autres')], ['déranger', b('to disturb', 'gêner')]],
  ),

  lesson(C, 2, ['ten-situations-on-values', 'dix-situations-sur-les-valeurs'],
    b('Ten situations on the values', 'Dix situations sur les valeurs'),
    b('Liberty, equality, fraternity, laïcité: 75 seconds for each.', 'Liberté, égalité, fraternité, laïcité : 75 secondes pour chacune.'),
    [b('Decide in 75 seconds', 'Décider en 75 secondes'), b('Name the value behind each story', 'Nommer la valeur derrière chaque histoire'), b('Learn from the explanations', 'Apprendre grâce aux explications')],
    13,
    [
      tip(b('Name the value first', 'Nommez d’abord la valeur'), b('In each story, a value of the Republic is at stake. Read the story once, then say the value to yourself: **liberté, égalité, fraternité** or **laïcité**. Only then read the four answers and keep the one that respects this value. You have 75 seconds, a little more than in the real exam.', 'Dans chaque histoire, une valeur de la République est en jeu. Lisez l’histoire une fois, puis dites-vous le nom de la valeur : **liberté, égalité, fraternité** ou **laïcité**. Lisez ensuite les quatre réponses et gardez celle qui respecte cette valeur. Vous avez 75 secondes, un peu plus qu’au véritable examen.')),
      s('Une directrice d’école publique propose d’installer une grande crèche de Noël avec des personnages religieux dans une classe. Quel principe faut-il rappeler ?', ['La neutralité de l’école publique', 'La liberté de décorer sa classe', 'La gratuité de l’école primaire', 'Le respect des traditions locales'], 'A state school does not show a preference for one religion. A decorated tree without religious signs is a different matter.', 'L’école publique ne montre pas de préférence pour une religion. Un sapin décoré, sans signe religieux, est une autre question.'),
      s('Farid et Julie travaillent au même poste, avec la même expérience. Julie découvre qu’elle gagne 200 euros de moins. Que peut-elle faire ?', ['Demander une explication à l’employeur', 'Accepter : les hommes sont mieux payés', 'Prendre 200 euros dans la caisse', 'Demander à Farid de gagner moins'], 'Equal pay for equal work is the law. If nothing changes, she can contact the Défenseur des droits or go to the prud’hommes.', 'À travail égal, salaire égal : c’est la loi. Si rien ne change, elle peut saisir le Défenseur des droits ou le conseil de prud’hommes.'),
      s('Dans votre immeuble, un voisin dit que les nouveaux habitants étrangers n’ont pas le droit d’utiliser le jardin commun. Que répondez-vous ?', ['Tous les habitants ont les mêmes droits.', 'C’est vrai, ils doivent attendre cinq ans.', 'Cela dépend de leur pays d’origine.', 'Ils peuvent venir, mais seulement le soir.'], 'The value here is equality.', 'La valeur en jeu est l’égalité.'),
      s('Un parent accompagne une sortie scolaire. Il veut faire prier les enfants avant le repas. Est-ce possible ?', ['Non, l’école publique est laïque.', 'Non, sauf si la directrice est d’accord.', 'Oui, si la prière est courte.', 'Oui, si les autres parents sont d’accord.'], 'At state school, nobody can lead children in prayer, not even on an outing.', 'À l’école publique, personne ne peut faire prier les élèves, même pendant une sortie.'),
      s('Une amie veut quitter sa religion. Sa famille la menace. Que lui dites-vous ?', ['Tu es libre de choisir, et la loi te protège.', 'Tu dois obéir à ta famille jusqu’à ton mariage.', 'Tu dois demander une autorisation à la mairie.', 'Tu dois garder la religion de tes parents.'], 'Freedom of conscience includes the freedom to stop believing. She can call 17 if she is in danger.', 'La liberté de conscience comprend la liberté de ne plus croire. En cas de danger, elle peut appeler le 17.'),
      s('Un club de lecture refuse Marc parce qu’il est en fauteuil roulant. Le responsable dit : « Ce serait trop compliqué. » Que peut-on dire ?', ['C’est une discrimination liée au handicap.', 'C’est une décision normale pour un petit club.', 'C’est à Marc de créer son propre club.', 'C’est au médecin de Marc de décider.'], 'Disability is one of the grounds of discrimination listed by the law. A solution must be looked for.', 'Le handicap fait partie des motifs de discrimination prévus par la loi. Il faut chercher une solution.'),
      s('Votre commune organise une collecte de vêtements après un incendie. Quelle valeur de la devise est mise en pratique ?', ['La fraternité', 'La liberté', 'L’égalité', 'La laïcité'], 'Helping people you do not know is fraternity.', 'Aider des personnes que l’on ne connaît pas, c’est la fraternité.'),
      s('Pendant un match, des spectateurs brûlent un drapeau français. Que peut-on dire de ce geste ?', ['Il peut être puni par la loi.', 'Il est autorisé dans un stade.', 'C’est une tradition sportive.', 'Il est autorisé si l’on perd le match.'], 'Insulting the flag at a public event is an offence.', 'Outrager le drapeau lors d’une manifestation publique est une infraction.'),
      s('Dans une piscine municipale, un homme refuse d’être aidé par une maîtresse-nageuse parce qu’elle est une femme. Que répond la mairie ?', ['Les agents ont les mêmes missions, femmes ou hommes.', 'Un homme va remplacer la maîtresse-nageuse.', 'Chaque usager choisit l’agent qu’il préfère.', 'La piscine aura des horaires réservés aux hommes.'], 'A user cannot refuse a public employee because she is a woman.', 'Un usager ne peut pas refuser un agent public parce que c’est une femme.'),
      s('Un journal publie un dessin qui se moque de votre religion. Vous êtes choqué. Que pouvez-vous faire ?', ['Écrire au journal pour dire votre désaccord', 'Menacer le dessinateur sur les réseaux sociaux', 'Empêcher les gens d’acheter le journal', 'Exiger que votre ville interdise ce journal'], 'Criticising or making fun of a religion is part of free speech. Insulting or threatening people is not.', 'Critiquer une religion ou s’en moquer fait partie de la liberté d’expression. Insulter ou menacer des personnes n’en fait pas partie.'),
      gap(b('Name the value.', 'Nommez la valeur.'), 'Même salaire pour le même travail : c’est l’___. Changer de religion : c’est la ___. Donner des vêtements : c’est la ___.', [['égalité'], ['liberté'], ['fraternité']], { choices: [['égalité', 'amitié', 'actualité'], ['liberté', 'santé', 'propreté'], ['fraternité', 'nouveauté', 'publicité']] }),
    ],
    [
      b('Each story hides one value: name it before you answer.', 'Chaque histoire cache une valeur : nommez-la avant de répondre.'),
      b('Ideas can be criticised; people cannot be threatened.', 'On peut critiquer des idées ; on ne peut pas menacer des personnes.'),
      b('Nobody chooses a public employee by sex, origin or religion.', 'Personne ne choisit un agent public selon son sexe, son origine ou sa religion.'),
    ],
    [['un fauteuil roulant', b('a wheelchair', 'siège avec des roues')], ['une collecte', b('a collection (of clothes, food…)', 'action de réunir des dons')], ['menacer', b('to threaten', 'dire que l’on va faire du mal')], ['se moquer de', b('to make fun of', 'rire de quelqu’un ou de quelque chose')]],
  ),

  lesson(C, 3, ['ten-situations-on-rights-and-duties', 'dix-situations-sur-les-droits-et-devoirs'],
    b('Ten situations on rights and duties', 'Dix situations sur les droits et devoirs'),
    b('At work, at home, in the street and online: 75 seconds for each.', 'Au travail, à la maison, dans la rue et en ligne : 75 secondes pour chacune.'),
    [b('Protect yourself and others', 'Se protéger et protéger les autres'), b('Choose the right service', 'Choisir le bon service'), b('Stay calm in a conflict', 'Garder son calme dans un conflit')],
    13,
    [
      tip(b('Three questions in order', 'Trois questions dans l’ordre'), b('Ask them in this order before you read the four answers.', 'Posez-les dans cet ordre avant de lire les quatre réponses.'), {
        points: [
          b('**Is somebody in danger?** Get to safety and raise the alarm.', '**Quelqu’un est en danger ?** Mettez-vous en sécurité et donnez l’alerte.'),
          b('**Is it only a disagreement?** Talk first, or write.', '**C’est un simple désaccord ?** Parlez d’abord, ou écrivez.'),
          b('**Is somebody breaking the law?** Keep evidence and contact the right service.', '**La loi n’est pas respectée ?** Gardez des preuves et contactez le bon service.'),
        ],
      }),
      s('Le meilleur ami de votre fils a souvent des traces de coups. Il dit qu’il a peur de rentrer chez lui. Que faites-vous ?', ['J’appelle le 119 pour signaler la situation.', 'J’attends la fin de l’année scolaire pour en parler.', 'Je vais frapper ses parents à mon tour.', 'Je lui conseille d’être plus sage à la maison.'], '119 is the number for children in danger: free, confidential, open day and night.', 'Le 119 est le numéro de l’enfance en danger : gratuit, confidentiel, ouvert jour et nuit.'),
      s('Dans la rue, un homme vous vend un téléphone neuf très peu cher, sans facture. Quelle est la meilleure attitude ?', ['Refuser, car le téléphone est peut-être volé', 'L’acheter vite, avant les autres passants', 'En acheter deux pour en revendre un plus cher', 'Demander un prix encore plus bas'], 'Buying an object when you know it is stolen is an offence too. A very low price and no receipt are warning signs.', 'Acheter un objet que l’on sait volé est aussi une infraction. Un prix très bas et l’absence de facture doivent vous alerter.'),
      s('Votre propriétaire entre dans votre appartement avec son double des clés, sans vous prévenir. En a-t-il le droit ?', ['Non, le locataire est chez lui.', 'Oui, parce que l’appartement est à lui.', 'Oui, une fois par an, pour vérifier.', 'Non, sauf si le loyer est en retard.'], 'Your home is protected, even if you rent it. He must ask for your agreement.', 'Votre domicile est protégé, même si vous êtes locataire. Le propriétaire doit avoir votre accord.'),
      s('Vous recevez un SMS : « Votre colis est bloqué. Payez 1,99 euro ici. » Vous n’attendez pas de colis. Que faites-vous ?', ['Je ne clique pas et je signale le message.', 'Je paie, car ce n’est vraiment pas cher.', 'J’envoie une photo de ma carte bancaire.', 'Je transmets le message à toute ma famille.'], 'It is a scam. In France, suspicious text messages can be forwarded to 33700.', 'C’est une arnaque. En France, on peut transférer les SMS suspects au 33700.'),
      s('Votre chef crie sur votre collègue tous les jours et l’humilie devant l’équipe. Elle pleure. Quel conseil lui donnez-vous ?', ['Noter les faits et demander de l’aide', 'Travailler plus vite pour lui plaire', 'Crier plus fort que lui devant l’équipe', 'Ne rien dire pour garder son poste'], 'Psychological harassment at work is a criminal offence (« un délit »). Staff representatives, the occupational doctor and the labour inspectorate can help.', 'Le harcèlement moral au travail est un délit. Les représentants du personnel, le médecin du travail et l’inspection du travail peuvent aider.'),
      s('Vous avez reçu une amende pour excès de vitesse, mais vous aviez vendu la voiture un mois avant. Que devez-vous faire ?', ['Contester l’amende avec une preuve', 'Jeter le courrier sans répondre', 'Payer, puis vendre une autre voiture', 'Attendre une deuxième lettre'], 'The notice explains how to contest and gives the time limit. Keep a copy of the sale document.', 'L’avis explique comment contester et dans quel délai. Gardez une copie du document de vente.'),
      s('Dans le métro, une personne agressive menace un passager avec un couteau. Quelle est la meilleure réaction ?', ['Se mettre à l’abri et appeler le 17', 'Essayer de prendre le couteau par surprise', 'Filmer la scène pour les réseaux sociaux', 'Changer de place et mettre de la musique'], 'Helping does not mean becoming a victim: raising the alarm is helping.', 'Porter secours ne veut pas dire devenir une victime : donner l’alerte, c’est aider.'),
      s('Votre voisin du dessus fait une fête bruyante. C’est la première fois. Que faites-vous en premier ?', ['Je vais lui parler calmement.', 'Je coupe son électricité.', 'Je fais plus de bruit que lui.', 'J’écris une insulte sur sa porte.'], 'Talk first. If the noise continues late at night, you can call the police.', 'On parle d’abord. Si le bruit continue tard dans la nuit, on peut appeler la police.'),
      s('Votre employeur garde votre passeport « pour votre sécurité » et refuse de vous le rendre. Que peut-on dire ?', ['Il n’en a pas le droit.', 'C’est normal pour un salarié étranger.', 'Il peut le garder pendant un an.', 'C’est prévu dans tous les contrats.'], 'An employer never has the right to keep your identity documents: you can go to the police. It can be a sign of exploitation.', 'Un employeur n’a jamais le droit de garder vos papiers : vous pouvez aller à la police. Cela peut être un signe d’exploitation.'),
      s('Une amie enceinte ne veut pas continuer sa grossesse. Son mari n’est pas d’accord. Qui décide ?', ['Elle seule', 'Son mari', 'Ses parents', 'Le maire'], 'The decision belongs to the woman. Doctors and sexual health centres inform her confidentially.', 'La décision appartient à la femme. Les médecins et les centres de santé sexuelle l’informent en toute confidentialité.'),
      sort(b('Whom do you contact?', 'Qui contacter ?'), ['17', '119', 'l’inspection du travail', 'le Défenseur des droits'], [
        ['une agression dans la rue', 0],
        ['un enfant en danger', 1],
        ['un patron qui ne donne pas de contrat', 2],
        ['un refus de logement à cause de l’origine', 3],
      ]),
    ],
    [
      b('Immediate danger: 17 or 112. Child in danger: 119.', 'Danger immédiat : 17 ou 112. Enfant en danger : 119.'),
      b('Conflict with a neighbour: talk first.', 'Conflit avec un voisin : parler d’abord.'),
      b('Keep evidence: photos, messages, dates, names of witnesses.', 'Gardez des preuves : photos, messages, dates, noms des témoins.'),
    ],
    [['une arnaque', b('a scam', 'tromperie pour prendre de l’argent')], ['contester', b('to contest, to dispute', 'dire que l’on n’est pas d’accord, avec des preuves')], ['un témoin', b('a witness', 'personne qui a vu ou entendu')], ['se mettre à l’abri', b('to take shelter', 'aller dans un lieu sûr')]],
  ),
];

import type { CourseAbout } from '../../types';
import { b, card, culture, dlg, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'You know your profession. What changes in France is the speed of the handover, the way of asking a patient for consent, the style of the written notes and the questions of the head nurse. This course is for nurses who trained in another country and have reached about B2: you follow handovers, call a doctor, answer a worried family and prepare an interview. It teaches French; it gives no clinical or legal advice. The information about foreign diplomas was checked in December 2026 on Service Public and in the Journal officiel; check it again before you apply.',
    'Vous connaissez votre métier. Ce qui change en France, c’est la vitesse de la relève, la manière de demander l’accord du patient, le style des notes écrites et les questions du cadre de santé. Ce cours s’adresse aux infirmières et infirmiers formés dans un autre pays, avec un niveau proche du B2. Vous suivez une relève, appelez un médecin, répondez à une famille inquiète et préparez un entretien. Il enseigne le français, sans conseil clinique ni juridique. Informations sur les diplômes vérifiées en décembre 2026 sur Service Public et au Journal officiel ; vérifiez-les de nouveau avant toute démarche.',
  ),
  outcomes: [
    b('Follow a handover and pick out what is urgent', 'Suivre une relève et repérer ce qui est urgent'),
    b('Call a doctor with a clear, ordered message', 'Appeler un médecin avec un message clair et ordonné'),
    b('Speak with patients and families with tact', 'Parler avec tact aux patients et aux familles'),
    b('Write neutral notes and do well in your interview', 'Rédiger des notes neutres et réussir votre entretien'),
  ],
};

const C = 'nurse-foreign-diploma';
export default [
  lesson(C, 1, ['the-handover-and-the-call', 'la-releve-et-l-appel'],
    b('The handover and the call', 'La relève et l’appel'),
    b('Understand colleagues who speak fast, say when you do not understand, and alert a doctor.', 'Comprendre des collègues qui parlent vite, dire quand on n’a pas compris, et alerter un médecin.'),
    [b('Follow a handover at real speed', 'Suivre une relève à vitesse réelle'), b('Structure a message with the Saed method', 'Structurer un message avec la méthode Saed'), b('Repeat an instruction to avoid mistakes', 'Répéter une consigne pour éviter les erreurs')],
    13,
    [
      card(b('A handover follows an order', 'Une relève suit un ordre'), b('Colleagues speak fast, but almost always in the same order: **who, why, what has happened, what to watch**. Listen above all to the end: it is your work for the next few hours.', 'Les collègues parlent vite, mais presque toujours dans le même ordre : **qui, pourquoi, ce qui s’est passé, ce qu’il faut surveiller**. Écoutez surtout la fin : c’est votre travail des prochaines heures.'), {
        ex: [
          ['Chambre huit, madame Fontaine, opérée du genou hier.', 'Room eight, Mrs Fontaine, knee operation yesterday. (who, why)'],
          ['La nuit a été calme, elle est bien soulagée.', 'The night was quiet; her pain is well controlled. (what happened)'],
          ['À surveiller : la température et le pansement.', 'To watch: the temperature and the dressing. (what to watch)'],
        ],
      }),
      pairs(b('The words you hear every day. Match.', 'Les mots de tous les jours. Associez.'), [
        ['être à jeun', b('to have had nothing to eat or drink', 'n’avoir ni mangé ni bu')],
        ['le bloc', b('the operating theatre', 'l’endroit où l’on opère les patients')],
        ['les constantes', b('vital signs', 'la tension, le pouls, la température…')],
        ['une perfusion', b('a drip', 'un liquide qui passe dans une veine')],
        ['le premier lever', b('getting out of bed for the first time', 'la première sortie du lit après une opération')],
        ['l’interne', b('the junior doctor', 'le médecin en formation')],
      ]),
      hear('Chambre douze, madame Leroy, soixante-dix-huit ans, opérée de la hanche hier. Elle a peu dormi, mais depuis cinq heures du matin, elle est soulagée. Le pansement est propre et sec. Premier lever ce matin avec le kiné. Par contre, elle n’a presque rien bu depuis hier soir, il faut vraiment la stimuler.', b('What must you watch this morning?', 'Que devez-vous surveiller ce matin ?'), [
        b('What she drinks', 'Ce qu’elle boit'),
        b('What she eats', 'Ce qu’elle mange'),
        b('Her dressing', 'Son pansement'),
        b('Her sleep', 'Son sommeil'),
      ], { voice: 'f', explain: b('« Par contre » introduces what you must watch. « Stimuler quelqu’un » = to encourage the person to drink, eat or move.', '« Par contre » annonce le point de vigilance. « Stimuler quelqu’un » = l’encourager à boire, à manger ou à bouger.') }),
      hear('Chambre quinze, monsieur Benali. Il est remonté du bloc à seize heures, les constantes sont stables. Vers dix-huit heures, je l’ai trouvé un peu confus : il m’a demandé deux fois où il était. L’interne est prévenue, elle doit passer. Si tu ne l’as pas vue à vingt heures, rappelle-la.', b('What may you have to do at 8 p.m.?', 'Que devrez-vous peut-être faire à vingt heures ?'), [
        b('Call the junior doctor again', 'Rappeler l’interne'),
        b('Take the patient to theatre', 'Conduire le patient au bloc'),
        b('Wake the patient up', 'Réveiller le patient'),
        b('Call his family', 'Appeler sa famille'),
      ], { voice: 'm', explain: b('« Elle doit passer »: it is planned, but not certain. The last sentence gives you a task with a time: write it down.', '« Elle doit passer » : c’est prévu, mais ce n’est pas certain. La dernière phrase vous donne une tâche et une heure : notez-la.') }),
      tip(b('Saying that you have not understood is professional', 'Dire que l’on n’a pas compris, c’est professionnel'), b('A precise question is always better than a mistake. A silence, on the other hand, can be dangerous. Abbreviations also change from one ward to another: ask for them in full.', 'Une question précise vaut toujours mieux qu’une erreur. Un silence, lui, peut être dangereux. Les abréviations changent aussi d’un service à l’autre : demandez le mot entier.'), {
        ex: [
          ['Excusez-moi, je n’ai pas saisi le dernier mot.', 'Excuse me, I did not catch the last word.'],
          ['Que veut dire cette abréviation, exactement ?', 'What does this abbreviation mean exactly?'],
          ['Tu peux me redire le numéro de la chambre, s’il te plaît ?', 'Can you tell me the room number again, please?'],
        ],
      }),
      card(b('Alerting a doctor: the Saed method', 'Alerter : la méthode Saed'), b('The Haute Autorité de santé suggests this order for speaking to another professional. Finish with a clear request: the other person must know what you expect.', 'La Haute Autorité de santé propose cet ordre pour parler à un autre professionnel. Terminez par une demande claire : votre interlocuteur doit savoir ce que vous attendez de lui.'), {
        table: {
          head: [b('Step', 'Étape'), b('What you say', 'Ce que vous dites')],
          rows: [
            ['Situation', 'Je suis Amina Diop, infirmière en chirurgie. Je vous appelle pour monsieur Benali, chambre 15. Il est confus, mais ses constantes sont stables.'],
            ['Antécédents', 'Il a été opéré cet après-midi. Il est suivi pour un diabète. Son état a changé vers 18 h.'],
            ['Évaluation', 'Je ne sais pas ce qui se passe, mais son état m’inquiète.'],
            ['Demande', 'Pouvez-vous venir le voir maintenant ? Que dois-je faire en attendant ?'],
          ],
        },
      }),
      sort(b('Which step of the message is it?', 'De quelle étape du message s’agit-il ?'), ['Situation', 'Antécédents', 'Évaluation', 'Demande'], [
        ['Je vous appelle au sujet de madame Roche, chambre 4.', 0],
        ['Elle a été hospitalisée lundi pour une pneumonie.', 1],
        ['Je pense que son état s’aggrave.', 2],
        ['J’aimerais que vous passiez la voir tout de suite.', 3],
        ['Elle est allergique à la pénicilline depuis l’enfance.', 1],
        ['Faut-il prévoir un examen en attendant ?', 3],
      ]),
      dlg(b('The call to the junior doctor', 'L’appel à l’interne'), b('8 p.m. Nobody has come. You call the junior doctor on duty.', '20 heures. Personne n’est passé. Vous appelez l’interne de garde.'), [['Vous', 'f'], ['L’interne', 'f2']], [
        [1, 'Interne de garde, bonsoir.', 'Junior doctor on duty, good evening.'],
        [0, 'Bonsoir. Amina Diop, infirmière en chirurgie. Je vous appelle pour monsieur Benali, confus depuis dix-huit heures.', 'Good evening. Amina Diop, surgical nurse. I am calling about Mr Benali, who has been confused since six o’clock.'],
        [1, 'Confus, c’est-à-dire ?', 'Confused, meaning what?'],
        [0, { options: ['Il ne sait plus où il est, et il m’a posé deux fois la même question en dix minutes.', 'Il est bizarre, je ne sais pas comment vous dire, il n’est pas comme d’habitude.', 'Il a un certain âge, docteur, alors c’est sans doute normal après une opération, non ?'], explain: b('Describe what you saw and heard. « Bizarre » forces the doctor to guess.', 'Décrivez ce que vous avez vu et entendu. « Bizarre » oblige le médecin à deviner.') }],
        [1, 'Bon. J’ai déjà deux urgences à voir. Qu’est-ce que vous attendez de moi ?', 'Right. I already have two emergencies to see. What do you expect from me?'],
        [0, { options: ['J’aimerais que vous l’examiniez ce soir. Que dois-je surveiller en attendant ?', 'Faites comme vous pouvez, docteur, je ne voudrais surtout pas vous déranger.', 'C’est à vous de le savoir, docteur. Moi, vous savez, je ne suis que l’infirmière du service.'] }],
        [1, 'J’arrive dans vingt minutes. Rappelez-moi tout de suite s’il s’endort ou s’il s’agite.', 'I will be there in twenty minutes. Call me back at once if he falls asleep or becomes agitated.'],
        [0, { options: ['Je répète : vous arrivez dans vingt minutes, et je vous rappelle s’il s’endort ou s’il s’agite.', 'D’accord, d’accord, très bien, je note. Merci beaucoup, docteur, et à tout à l’heure dans le service.', 'Très bien. Donc, je le réveille s’il s’endort, et je vous attends ici pour décider de la suite.'], explain: b('Repeating the instruction takes five seconds and avoids mistakes, above all in a second language.', 'Répéter la consigne prend cinq secondes et évite des erreurs, surtout dans une deuxième langue.') }],
      ]),
      ord(P.order, 'Si tu ne l’as pas vue à vingt heures, rappelle-la.', { tr: 'If you have not seen her by eight o’clock, call her back.' }),
      say('Je répète : je vous rappelle s’il s’endort ou s’il s’agite.', 'I repeat: I will call you back if he falls asleep or becomes agitated.'),
    ],
    [
      b('In a handover, the end of the message tells you what you have to do.', 'Dans une relève, la fin du message vous dit ce que vous avez à faire.'),
      b('Saed: situation, antécédents, évaluation, demande.', 'Saed : situation, antécédents, évaluation, demande.'),
      b('Repeat every oral instruction.', 'Répétez chaque consigne orale.'),
    ],
    [['la relève', b('the handover', 'passage des informations entre deux équipes')], ['soulagé', b('relieved, in less pain', 'qui a moins mal')], ['être de garde', b('to be on duty, on call', 'assurer le service la nuit ou le week-end')], ['s’aggraver', b('to get worse', 'devenir plus grave')], ['prévenir', b('to inform, to alert', 'avertir quelqu’un')]],
  ),

  lesson(C, 2, ['the-patient-and-the-family', 'le-patient-et-la-famille'],
    b('The patient and the family', 'Le patient et la famille'),
    b('Obtain the patient’s consent, hear the worry behind a sentence, respect confidentiality without being cold.', 'Recueillir l’accord du patient, entendre l’inquiétude derrière une phrase, respecter le secret professionnel sans être froid.'),
    [b('Offer a choice before care', 'Proposer un choix avant un soin'), b('Hear what is implied', 'Entendre l’implicite'), b('Answer a relative on the phone', 'Répondre à un proche au téléphone')],
    13,
    [
      card(b('Before you touch, you ask', 'Avant de toucher, on demande'), b('Announce the care, ask for agreement, offer a real choice. Saying « On va faire la toilette » to an adult is talking to them like a child.', 'Annoncez le soin, demandez l’accord, proposez un vrai choix. Dire « On va faire la toilette » à un adulte, c’est lui parler comme à un enfant.'), {
        ex: [
          ['Je voudrais refaire votre pansement. Est-ce que vous êtes d’accord ?', 'I would like to change your dressing. Do you agree?'],
          ['Préférez-vous que je revienne dans une demi-heure ?', 'Would you rather I came back in half an hour?'],
          ['Je ferme la porte pour que vous soyez tranquille.', 'I am closing the door so that you have some privacy.'],
          ['Si vous voulez que je m’arrête, dites-le-moi.', 'If you want me to stop, tell me.'],
        ],
      }),
      gap(b('Complete with the right form.', 'Complétez avec la bonne forme.'), 'Voulez-vous que je ___ un peu plus tard ? Je vais baisser la lumière pour que vous ___ dormir. Prévenez-moi dès que vous ___ mal.', ['revienne', 'puissiez', 'avez'], {
        choices: [['revienne', 'reviens', 'reviendrai'], ['puissiez', 'pouvez', 'pourrez'], ['avez', 'ayez', 'ayiez']],
        tr: 'Would you like me to come back a little later? I will dim the light so that you can sleep. Let me know as soon as you are in pain.',
        explain: b('« Vouloir que » and « pour que » take the subjunctive. « Dès que » takes the indicative.', '« Vouloir que » et « pour que » demandent le subjonctif. « Dès que » demande l’indicatif.'),
      }),
      dlg(b('A patient who refuses', 'Un patient qui refuse'), b('Monsieur Garnier has a leg dressing to be changed. It is 9 a.m.', 'Il faut refaire le pansement de jambe de monsieur Garnier. Il est 9 heures.'), [['Vous', 'f2'], ['Monsieur Garnier', 'm']], [
        [1, 'Encore vous ! Laissez-moi dormir, je n’ai besoin de rien.', 'You again! Let me sleep, I do not need anything.'],
        [0, { options: ['Vous avez l’air épuisé. Je peux revenir dans une demi-heure pour le pansement, si vous préférez.', 'C’est pour votre bien, monsieur, alors on se dépêche, et après, on n’en parle plus du tout.', 'Allez, papi, on fait un petit effort pour moi, et on tend la jambe bien gentiment, d’accord ?'], explain: b('You acknowledge his tiredness and leave him a choice. « Papi » and « on » treat him like a child.', 'Vous tenez compte de sa fatigue et vous lui laissez le choix. « Papi » et « on » sont infantilisants.') }],
        [1, 'Maintenant ou plus tard, c’est pareil. Ça me fait mal à chaque fois.', 'Now or later, it is all the same. It hurts every time.'],
        [0, { options: ['Merci de me le dire. À quel moment avez-vous le plus mal : quand on retire le pansement ou après ?', 'Mais non, ce soin ne fait pas mal, les autres patients de l’étage ne disent jamais rien, vous savez.', 'Je vous donnerai quelque chose de beaucoup plus fort avant le soin, ne vous inquiétez pas pour cela.'], explain: b('A precise question shows that you believe him. You cannot promise a treatment that has not been prescribed.', 'Une question précise montre que vous le croyez. Vous ne pouvez pas promettre un traitement qui n’est pas prescrit.') }],
        [1, 'Quand on le retire. Il colle.', 'When it is taken off. It sticks.'],
        [0, { options: ['Je vais en parler au médecin avant de commencer, et nous ferons des pauses. Cela vous convient-il ?', 'Alors je vais le retirer d’un seul coup, très vite, et vous ne sentirez presque rien, vous verrez.', 'C’est normal qu’il colle, monsieur. Tous les pansements collent un peu, il faut être courageux.'] }],
        [1, 'Bon. Dans une demi-heure, alors. Et doucement.', 'All right. In half an hour, then. And gently.'],
      ]),
      hear('Oh, moi, ça va, ne vous occupez pas de moi, vous avez bien assez de travail. C’est juste que ma voisine devait nourrir mon chat, et je n’ai aucune nouvelle depuis mardi. Enfin, je ne vais pas vous ennuyer avec ça. Dites, je sors quand, à votre avis ?', b('What is really worrying this patient?', 'Qu’est-ce qui inquiète vraiment cette patiente ?'), [
        b('Her cat, perhaps left alone', 'Son chat, peut-être resté seul'),
        b('The workload of the team', 'La charge de travail de l’équipe'),
        b('The results of her tests', 'Les résultats de ses examens'),
        b('The health of her neighbour', 'L’état de santé de sa voisine'),
      ], { voice: 'f2', explain: b('« C’est juste que… » introduces the real subject, and « enfin » tries to hide it again. The question about leaving comes from the same worry.', '« C’est juste que… » introduit le vrai sujet, et « enfin » essaie de le cacher. La question sur la sortie vient de la même inquiétude.') }),
      mc(b('What do you answer her?', 'Que lui répondez-vous ?'), [
        'Vous êtes inquiète pour votre chat. Voulez-vous que nous appelions votre voisine ?',
        'Ne vous en faites pas, les chats se débrouillent très bien tout seuls, vous savez.',
        'Vous sortirez quand le médecin le décidera, je ne peux rien vous dire de plus.',
        'Il aurait fallu y penser avant, madame, on ne laisse pas un animal tout seul.',
      ], { explain: b('Name the emotion, then offer a small concrete action. « Ne vous en faites pas » closes the subject too soon.', 'Nommez l’émotion, puis proposez une petite action concrète. « Ne vous en faites pas » ferme le sujet trop vite.') }),
      culture(b('Tu, vous and confidentiality', 'Tu, vous et secret professionnel'), b('Between colleagues, « tu » is common, often from the first week: wait until it is offered to you. With adult patients, always **vous** and **madame** or **monsieur**. Confidentiality applies to relatives too: it is the patient who decides who is told, apart from a few exceptions set by law. Do not confuse the **personne de confiance**, chosen in writing to support the patient, with the **personne à prévenir**, who is called in an emergency.', 'Entre collègues, le « tu » est courant, souvent dès la première semaine : attendez qu’on vous le propose. Avec les patients adultes, c’est toujours **vous**, et **madame** ou **monsieur**. Le secret professionnel vaut aussi face aux proches : c’est le patient qui décide qui est informé, sauf quelques exceptions prévues par la loi. Ne confondez pas la **personne de confiance**, choisie par écrit pour accompagner le patient, et la **personne à prévenir**, que l’on appelle en cas d’urgence.')),
      dlg(b('A nephew on the phone', 'Un neveu au téléphone'), b('You do not know this man, and Madame Leroy has given no instructions about him.', 'Vous ne connaissez pas cet homme, et madame Leroy n’a donné aucune consigne à son sujet.'), [['Vous', 'f'], ['Le neveu', 'm2']], [
        [1, 'Bonjour, je suis le neveu de madame Leroy. Elle a eu ses résultats ?', 'Hello, I am Mrs Leroy’s nephew. Has she had her results?'],
        [0, { options: ['Bonjour, monsieur. Je comprends votre inquiétude, mais je ne peux pas donner de résultats par téléphone.', 'Bonjour, monsieur. Oui, elle les a eus ce matin, mais ils ne sont pas aussi bons que nous l’espérions.', 'Bonjour. Vous n’êtes que le neveu, monsieur, donc ses résultats ne vous regardent pas, je suis désolée.'] }],
        [1, 'Mais je suis sa seule famille, et j’habite à huit cents kilomètres !', 'But I am her only family, and I live eight hundred kilometres away!'],
        [0, { options: ['Cela doit être difficile, à cette distance. Je vais lui dire tout de suite que vous avez appelé.', 'Huit cents kilomètres, ce n’est pas si loin que cela. Il y a sûrement un train ce soir, monsieur.', 'Je n’ai pas le temps de discuter, monsieur, nous avons trente patients et nous sommes deux.'], explain: b('The rule does not change, but the person has been heard.', 'La règle ne change pas, mais la personne a été entendue.') }],
        [1, 'Dites-moi au moins si elle va bien.', 'At least tell me if she is well.'],
        [0, { options: ['Le mieux est qu’elle vous le dise elle-même. Voulez-vous que je voie si elle peut vous parler ?', 'Oui, oui, elle va très bien, monsieur. Vous pouvez dormir tranquille cette nuit, je vous assure.', 'Franchement, monsieur, si j’étais à votre place, je prendrais le premier train demain matin.'], explain: b('« Elle va très bien » is already medical information. And advising him to take the first train suggests that it is serious.', '« Elle va très bien » est déjà une information médicale. Et conseiller de prendre le premier train laisse entendre que c’est grave.') }],
        [1, 'Oui, je veux bien. Merci de votre patience.', 'Yes, please. Thank you for your patience.'],
      ]),
      sort(b('To a caller whose relationship to the patient you cannot check: can you say it?', 'À une personne dont vous ne pouvez pas vérifier le lien avec la patiente : possible ou non ?'), [b('you can say it', 'vous pouvez le dire'), b('you must not say it', 'il ne faut pas le dire')], [
        ['Je vais lui transmettre votre message.', 0],
        ['Son traitement a été changé hier soir.', 1],
        ['Les visites commencent à quatorze heures.', 0],
        ['Elle n’a pas voulu manger ce matin.', 1],
        ['Vous pouvez demander un rendez-vous avec le médecin.', 0],
        ['L’opération a duré plus longtemps que prévu.', 1],
      ]),
      say('Le mieux est qu’elle vous le dise elle-même.', 'The best thing is for her to tell you herself.'),
    ],
    [
      b('Announce, ask, offer a choice.', 'Annoncer, demander, proposer un choix.'),
      b('« C’est juste que… »: the real worry often comes after.', '« C’est juste que… » : la vraie inquiétude arrive souvent après.'),
      b('With relatives, be warm, but give no medical information without the patient’s agreement.', 'Avec les proches, soyez chaleureux, mais ne donnez aucune information médicale sans l’accord du patient.'),
    ],
    [['un proche', b('a relative or close friend', 'personne de la famille ou de l’entourage')], ['le secret professionnel', b('patient confidentiality', 'interdiction de révéler ce que l’on sait d’un patient')], ['épuisé', b('exhausted', 'très fatigué')], ['cela vous convient ?', b('does that suit you?', 'êtes-vous d’accord avec cette solution ?')], ['s’en faire', b('to worry', 's’inquiéter')]],
  ),

  lesson(C, 3, ['written-notes-and-the-interview', 'notes-ecrites-et-entretien'],
    b('Written notes and the interview', 'Notes écrites et entretien'),
    b('Write facts, not judgements; then introduce yourself to a head nurse and be honest about your situation.', 'Écrire des faits, pas des jugements ; puis se présenter à un cadre de santé en étant honnête sur sa situation.'),
    [b('Write a focused nursing note', 'Rédiger une transmission ciblée'), b('Know the names of the official steps', 'Connaître le nom des démarches officielles'), b('Describe a situation at work', 'Raconter une situation professionnelle')],
    13,
    [
      card(b('A focused note: data, actions, result', 'Une transmission ciblée : données, actions, résultat'), b('On many wards, each note deals with one **cible** (a precise problem). Short sentences, often without a verb, always with the time.', 'Dans beaucoup de services, chaque transmission porte sur une **cible** (un problème précis). Des phrases courtes, souvent sans verbe, toujours avec l’heure.'), {
        table: {
          caption: b('Target: pain', 'Cible : douleur'),
          head: [b('Part', 'Partie'), b('Example', 'Exemple')],
          rows: [
            [b('Data', 'Données'), '8 h 15 : douleur au genou droit, évaluée à 7 sur 10. Visage crispé.'],
            [b('Actions', 'Actions'), 'Antalgique donné selon la prescription. Jambe surélevée.'],
            [b('Result', 'Résultat'), '9 h : douleur à 3 sur 10. Le patient se repose.'],
          ],
        },
      }),
      sort(b('Data, action or result?', 'Donnée, action ou résultat ?'), [b('data', 'donnée'), b('action', 'action'), b('result', 'résultat')], [
        ['Dit avoir froid, frissonne.', 0],
        ['Couverture ajoutée, médecin prévenu.', 1],
        ['Ne frissonne plus, dit se sentir mieux.', 2],
        ['Refuse son petit-déjeuner, se plaint de nausées.', 0],
        ['Diététicienne contactée.', 1],
        ['A finalement mangé la moitié du repas de midi.', 2],
      ], { explain: b('The result closes the note: without it, the next colleague does not know if the action was useful.', 'Le résultat ferme la note : sans lui, le collègue suivant ne sait pas si l’action a servi.') }),
      mc(b('Which sentence can go into the file?', 'Quelle phrase peut figurer dans le dossier ?'), [
        'A sonné huit fois entre 22 h et minuit. Dit avoir peur de rester seul dans le noir.',
        'Patient très exigeant, qui a sonné toute la soirée pour des choses sans intérêt.',
        'A encore fait des siennes cette nuit. Toute l’équipe en a assez, il faut agir vite.',
        'Semble capricieux. Sa femme est d’ailleurs exactement pareille, d’après la collègue.',
      ], { explain: b('Facts, figures and the patient’s own words. The patient can ask to read the file: write nothing that you would not say to them.', 'Des faits, des chiffres et les mots du patient. Il peut demander à lire son dossier : n’écrivez rien que vous ne lui diriez pas.') }),
      write(b('Write the note (60 to 90 words)', 'Rédigez la transmission (60 à 90 mots)'), b('Target: fall. 2.10 p.m.: Madame Achour is sitting on the floor near her bed. She says that she slipped. She is conscious, no wound visible, pain in the wrist 4 out of 10. Doctor called at once, examination at 2.20 p.m. Then back to bed with a colleague’s help. Bell within reach. Daughter informed, with the patient’s agreement. 3 p.m.: pain 2 out of 10, she is calm.', 'Cible : chute. 14 h 10 : madame Achour est assise par terre près de son lit. Elle dit qu’elle a glissé. Elle est consciente, aucune plaie visible, douleur au poignet à 4 sur 10. Médecin appelé aussitôt, examen à 14 h 20. Puis retour au lit avec l’aide d’une collègue. Sonnette à portée de main. Fille prévenue, avec l’accord de la patiente. 15 h : douleur à 2 sur 10, elle est calme.'), 60, 90, [
        b('Three parts: données, actions, résultat', 'Trois parties : données, actions, résultat'),
        b('The times', 'Les heures'),
        b('What she says is separate from what you saw', 'Ce qu’elle dit est distinct de ce que vous avez vu'),
        b('No judgement and no guess about the cause', 'Ni jugement ni hypothèse sur la cause'),
      ], 'Cible : chute\n\nDonnées : 14 h 10, patiente trouvée assise au sol, près du lit. Dit avoir glissé. Consciente. Aucune plaie visible. Douleur au poignet évaluée à 4 sur 10.\n\nActions : médecin appelé aussitôt, examen à 14 h 20. Patiente réinstallée au lit avec l’aide d’une collègue. Sonnette placée à portée de main. Fille prévenue, avec l’accord de la patiente.\n\nRésultat : à 15 h, douleur à 2 sur 10. Patiente calme.', { phrases: ['Patiente trouvée…', 'Dit avoir…', 'Douleur évaluée à…'], modelNote: b('« Dit avoir glissé » and not « a glissé »: you did not see the fall.', '« Dit avoir glissé » et non « a glissé » : vous n’avez pas vu la chute.') }),
      exam(b('Where do you stand with your diploma?', 'Où en êtes-vous avec votre diplôme ?'), b('You will be asked this question. Learn the names of the steps, then check your own case on **entreprendre.service-public.gouv.fr**, on the page about nurses: the situations differ.', 'On vous posera la question. Apprenez le nom des démarches, puis vérifiez votre cas sur **entreprendre.service-public.gouv.fr**, à la page consacrée aux infirmiers : les situations sont différentes.'), {
        points: [
          b('**Diploma from the European Union, the European Economic Area or Switzerland**: often recognised automatically, under conditions.', '**Diplôme de l’Union européenne, de l’Espace économique européen ou de Suisse** : souvent reconnu automatiquement, sous conditions.'),
          b('**Diploma from another country**: not recognised as such. An **autorisation d’exercice**, requested from the regional directorate (Dreets), is possible only in a few cases, for example if a country of the European Union has already recognised the diploma and you have worked there full time for three years. Diplomas from Quebec follow a special agreement: the request goes to the Ordre national des infirmiers.', '**Diplôme d’un autre pays** : il n’est pas reconnu tel quel. Une **autorisation d’exercice**, demandée à la direction régionale (la Dreets), n’est possible que dans quelques cas, par exemple si un pays de l’Union européenne a déjà reconnu le diplôme et que vous y avez exercé trois ans à temps complet. Les diplômes du Québec suivent un accord particulier : la demande se fait auprès de l’Ordre national des infirmiers.'),
          b('**Otherwise, a nursing school**. The usual route is a selection, then three years of study, sometimes with an exemption from part of the course. An order of 20 February 2026 also provides for an **adapted course** for nurses with a diploma from outside the European Economic Area: a file with a B2 certificate in French, two placements of 10 to 33 weeks in total, assessments, then the jury of the State diploma. Each institute decides who is admitted: ask whether this course is already open.', '**Sinon, un institut de formation**. La voie habituelle : une sélection, puis trois ans d’études, parfois avec une dispense partielle. Un arrêté du 20 février 2026 prévoit aussi un **parcours adapté** pour les infirmiers diplômés hors de l’Espace économique européen : un dossier avec une attestation de français de niveau B2, deux stages de 10 à 33 semaines au total, des évaluations, puis le jury du diplôme d’État. Chaque institut décide des admissions : demandez si ce parcours est déjà ouvert.'),
          b('**In all cases**, to practise on a permanent basis, you must be registered with the **Ordre national des infirmiers**.', '**Dans tous les cas**, pour exercer de façon permanente, il faut être inscrit à l’**Ordre national des infirmiers**.'),
        ],
      }),
      hear('Ici, vous serez en médecine, un service de trente lits. On travaille en douze heures, un week-end sur deux. Les deux premières semaines, vous serez en binôme avec une collègue. Ce que j’attends d’une nouvelle, ce n’est pas qu’elle aille vite. C’est qu’elle vienne me voir quand elle a un doute.', b('What does this head nurse expect above all?', 'Qu’attend surtout cette cadre de santé ?'), [
        b('That you ask when you are not sure', 'Que vous demandiez en cas de doute'),
        b('That you work fast from the first day', 'Que vous travailliez vite dès le début'),
        b('That you are free every weekend', 'Que vous soyez libre tous les week-ends'),
        b('That you train a new colleague', 'Que vous formiez une nouvelle collègue'),
      ], { voice: 'f', explain: b('« Ce n’est pas que…, c’est que… »: the second part carries the message. Your answers in the interview can come back to it.', '« Ce n’est pas que…, c’est que… » : la deuxième partie porte le message. Vos réponses pendant l’entretien peuvent y revenir.') }),
      dlg(b('The interview', 'L’entretien'), b('You meet the head nurse of a medical ward about a future nursing post. You trained in Colombia, and you do not have the right to practise in France yet.', 'Vous rencontrez le cadre de santé d’un service de médecine pour un futur poste d’infirmière. Vous avez été formée en Colombie et vous n’avez pas encore le droit d’exercer en France.'), [['Vous', 'f2'], ['Le cadre de santé', 'm']], [
        [1, 'Vous avez travaillé six ans à Bogota. Parlez-moi de votre expérience.', 'You worked in Bogotá for six years. Tell me about your experience.'],
        [0, { options: ['J’étais dans un service de chirurgie de vingt lits. J’assurais les soins, la relève et l’accueil des étudiants.', 'J’ai tout fait pendant ces six années, donc je peux travailler dans tous les services, sans problème.', 'C’était un très bel hôpital, très moderne, avec un grand jardin, un parking et même une cafétéria au dernier étage.'], explain: b('A place, a size, three tasks: the listener can picture you at work.', 'Un lieu, une taille, trois missions : on vous imagine au travail.') }],
        [1, 'Et si un médecin vous donne une consigne que vous ne comprenez pas ?', 'And if a doctor gives you an instruction that you do not understand?'],
        [0, { options: ['Je lui demande de répéter, puis je reformule. Je n’agis jamais sans être sûre.', 'Je fais comme si j’avais compris, et je demande discrètement à une collègue.', 'Cela n’arrivera pas, monsieur. Mon français est déjà excellent, vous voyez.'], explain: b('The question is about safety, not about your French.', 'La question porte sur la sécurité, pas sur votre français.') }],
        [1, 'Bien. Où en est votre dossier ?', 'Good. Where does your application stand?'],
        [0, { options: ['Un institut de formation l’étudie en ce moment. J’ai obtenu mon attestation de niveau B2 en octobre.', 'Je ne sais pas très bien. J’attends une réponse, mais je ne sais plus à qui j’ai écrit, en fait.', 'Tout est réglé, ou presque. Je peux commencer demain comme infirmière, si vous avez une place pour moi.'], explain: b('Be accurate. Working as a nurse before you are authorised and registered with the Ordre is illegal: never say that you can start before.', 'Soyez précise. Exercer comme infirmière avant d’en avoir le droit et d’être inscrite à l’Ordre est illégal : ne dites jamais que vous pouvez commencer avant.') }],
        [1, 'C’est clair. Avez-vous des questions ?', 'That is clear. Do you have any questions?'],
        [0, 'Oui. Comment accueillez-vous les nouveaux collègues ?', 'Yes. How do you welcome new colleagues?'],
      ]),
      write(b('Prepare a story (100 to 140 words)', 'Préparez un récit (100 à 140 mots)'), b('« Racontez-moi une situation où vous avez signalé un problème. » Write what you would say: the context, what you noticed, what you did, what you learned. Give no name of a patient. Then practise telling it without reading.', '« Racontez-moi une situation où vous avez signalé un problème. » Écrivez ce que vous diriez : le contexte, ce que vous avez remarqué, ce que vous avez fait, ce que vous avez appris. Ne donnez aucun nom de patient. Entraînez-vous ensuite à le raconter sans lire.'), 100, 140, [
        b('The context in two sentences', 'Le contexte en deux phrases'),
        b('« Je » for your own actions', '« Je » pour vos propres actions'),
        b('A result, even a modest one', 'Un résultat, même modeste'),
        b('What you have done differently since then', 'Ce que vous faites autrement depuis'),
      ], 'Je travaillais de nuit dans un service de chirurgie. Un soir, en préparant les soins, j’ai remarqué que deux patients de la même chambre portaient le même nom de famille. Leurs dossiers étaient rangés l’un sur l’autre.\n\nJ’ai d’abord vérifié l’identité de chaque patient. Ensuite, j’ai prévenu ma collègue et j’ai ajouté une alerte bien visible sur les deux dossiers. Le lendemain, à la relève, j’en ai parlé à la cadre, qui a installé l’un des deux patients dans une autre chambre.\n\nIl n’y a pas eu d’erreur, mais il aurait pu y en avoir une. Depuis, je demande toujours au patient de me dire lui-même son nom et sa date de naissance. Cela prend dix secondes, et j’explique pourquoi je le fais.', { phrases: ['Je travaillais… quand j’ai remarqué que…', 'J’ai d’abord…, ensuite…', 'Depuis, je…'] }),
      ord(P.order, 'Quand je ne suis pas sûre, je demande avant d’agir.', { tr: 'When I am not sure, I ask before I act.' }),
      trap(b('« Chez nous, c’était mieux »', '« Chez nous, c’était mieux »'), b('Your experience is an asset, but a comparison can hurt. Turn it into a question: « Dans mon service précédent, nous procédions autrement. Comment faites-vous ici ? » You show what you know and you learn how the team works.', 'Votre expérience est un atout, mais une comparaison peut blesser. Faites-en une question : « Dans mon service précédent, nous procédions autrement. Comment faites-vous ici ? » Vous montrez ce que vous savez et vous apprenez comment l’équipe travaille.')),
    ],
    [
      b('Data, actions, result, with the time and no judgement.', 'Données, actions, résultat, avec l’heure et sans jugement.'),
      b('Describe the status of your diploma accurately: each case is different.', 'Décrivez avec précision la situation de votre diplôme : chaque cas est différent.'),
      b('A story: context, what you noticed, what you did, what you learned.', 'Un récit : contexte, ce que vous avez remarqué, ce que vous avez fait, ce que vous avez appris.'),
    ],
    [['une cible', b('a target, a focus', 'problème précis dont on parle')], ['à portée de main', b('within reach', 'que l’on peut prendre facilement')], ['un cadre de santé', b('a head nurse', 'responsable de l’équipe de soins')], ['une attestation', b('a certificate, a statement', 'document qui prouve quelque chose')], ['un atout', b('an asset', 'un avantage')]],
  ),
];

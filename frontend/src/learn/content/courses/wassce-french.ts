import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'This course is for students in Ghana, Nigeria, Sierra Leone, Liberia and The Gambia who are preparing French for the WASSCE. You learn to write a letter to a friend and an official letter, to build a short essay in the right tense, to read aloud and to answer the examiner. The mistakes explained here are those that examiners really report. The papers were checked in December 2026 on the WAEC websites: check your own timetable and instructions again before the exam.',
    'Ce cours s’adresse aux élèves du Ghana, du Nigéria, de Sierra Leone, du Libéria et de Gambie qui préparent le français pour le WASSCE. Vous apprenez à écrire une lettre à un ami et une lettre officielle, à construire une courte rédaction au bon temps, à lire à voix haute et à répondre à l’examinateur. Les erreurs expliquées ici sont celles que les examinateurs signalent vraiment. Les épreuves ont été vérifiées en décembre 2026 sur les sites du WAEC : vérifiez encore votre calendrier et vos consignes avant l’examen.',
  ),
  outcomes: [
    b('Write a friendly letter and an official letter', 'Écrire une lettre amicale et une lettre officielle'),
    b('Choose the right tense for an essay topic', 'Choisir le bon temps pour un sujet de rédaction'),
    b('Read a French text aloud without English sounds', 'Lire un texte à voix haute sans les sons de l’anglais'),
    b('Turn a question into a clear answer', 'Transformer une question en réponse claire'),
  ],
};

const C = 'wassce-french';
export default [
  lesson(C, 1, ['wassce-french-letter-writing', 'ecrire-une-lettre-au-wassce'],
    b('The letter: friend or official', 'La lettre : amicale ou officielle'),
    b('Begin, develop and end a letter in natural French, with the right tone.', 'Commencer, développer et terminer une lettre dans un français naturel, avec le bon ton.'),
    [b('Know the three papers', 'Connaître les trois épreuves'), b('Choose tu or vous and keep it', 'Choisir tu ou vous et le garder'), b('Avoid sentences copied from English', 'Éviter les phrases copiées de l’anglais')],
    13,
    [
      exam(b('Three papers', 'Trois épreuves'), b('These are the lengths in the WAEC timetable for school candidates in 2026. In the essay paper, you choose **one question in each section**: an essay and a letter. The syllabus expects about 100 words for each text; if your question paper gives another number, follow the question paper.', 'Voici les durées du calendrier du WAEC pour les candidats scolaires en 2026. Dans l’épreuve écrite, vous choisissez **une question par section** : une rédaction et une lettre. Le programme prévoit environ 100 mots par texte ; si votre sujet indique un autre nombre, suivez le sujet.'), {
        points: [
          b('**Ghana**: the timetable also lists a second set of French papers with other lengths. Schools on the new curriculum have their own question papers: 33 schools in 2026, and WAEC hopes that all schools will follow by 2027. Ask your teacher which papers are yours.', '**Ghana** : le calendrier annonce aussi une deuxième série d’épreuves de français, avec d’autres durées. Les écoles qui suivent le nouveau programme ont leurs propres sujets : 33 écoles en 2026, et le WAEC espère que toutes suivront d’ici à 2027. Demandez à votre professeur quelles épreuves vous concernent.'),
          b('**Nigeria**: WAEC has announced a mixed exam for 2027. According to the press, the multiple-choice questions will be on a screen and the essays on paper. Ask your school how it will work for French.', '**Nigéria** : le WAEC a annoncé un examen mixte pour 2027. Selon la presse, les questions à choix multiple seront sur écran et les rédactions sur papier. Demandez à votre école comment cela se passera pour le français.'),
        ],
        table: {
          head: [b('Paper', 'Épreuve'), b('Content', 'Contenu'), b('Time', 'Durée')],
          rows: [
            ['French 1', b('Multiple-choice questions', 'Questions à choix multiple'), b('1 hour', '1 heure')],
            ['French 2', b('Essay and letter', 'Rédaction et lettre'), b('1 hour 15 minutes', '1 heure 15')],
            ['French 3', b('Oral', 'Oral'), b('40 minutes', '40 minutes')],
          ],
        },
      }),
      card(b('Two letters, two tones', 'Deux lettres, deux tons'), b('Before you write, ask yourself: **who is going to read this?** Write only the town and the date, not the day of the week.', 'Avant d’écrire, posez-vous la question : **qui va lire cette lettre ?** Écrivez seulement la ville et la date, sans le jour de la semaine.'), {
        table: {
          head: ['', b('To a friend', 'À un ami'), b('Official', 'Officielle')],
          rows: [
            [b('Top', 'En haut'), 'Kumasi, le 9 mai 2027', b('your name, the place and date, the person you write to, « Objet : … »', 'votre nom, le lieu et la date, le destinataire, « Objet : … »')],
            [b('Opening', 'Début'), 'Chère Awa,', 'Madame la Directrice,'],
            [b('Pronoun', 'Pronom'), 'tu, te, ton, ta, tes', 'vous, votre, vos'],
            [b('End', 'Fin'), 'À bientôt ! Je t’embrasse.', 'Veuillez agréer, Madame la Directrice, l’expression de mon profond respect.'],
          ],
        },
      }),
      sort(b('Letter to a friend or official letter?', 'Lettre à un ami ou lettre officielle ?'), [b('to a friend', 'à un ami'), b('official', 'officielle')], [
        ['Donne-moi vite de tes nouvelles.', 0],
        ['J’ai l’honneur de vous écrire au sujet de la bibliothèque.', 1],
        ['Je t’embrasse très fort.', 0],
        ['Nous vous remercions de votre attention.', 1],
        ['Devine ce qui m’est arrivé !', 0],
        ['Veuillez agréer, Monsieur, mes salutations distinguées.', 1],
      ]),
      hear('Salut, c’est Koffi ! Ma mère est d’accord : tu peux venir chez nous à Lomé pendant les vacances. Le voyage en bus n’est pas très long, mais n’oublie pas ta pièce d’identité pour la frontière. Écris-moi vite pour me dire quel jour tu arrives, parce que mon frère veut venir te chercher.', b('Why does Koffi want a quick reply?', 'Pourquoi Koffi demande-t-il une réponse rapide ?'), [
        b('To know the day of arrival', 'Pour connaître le jour d’arrivée'),
        b('To know the price of the bus', 'Pour connaître le prix du bus'),
        b('To ask his mother’s permission', 'Pour demander l’accord de sa mère'),
        b('To send an identity document', 'Pour envoyer une pièce d’identité'),
      ], { voice: 'm', explain: b('« … pour me dire quel jour tu arrives » gives the reason.', '« … pour me dire quel jour tu arrives » donne la raison.') }),
      gap(P.completeText, 'Chère Mariama, merci pour ___ lettre. J’ai une bonne nouvelle : mon oncle ___ chez lui, à Cotonou. ___ parents sont d’accord. Je vais aussi ___ ma cousine Reine. Et toi, quels sont ___ projets pour les vacances ?', ['ta', 'm’invite', 'Mes', 'rendre visite à', 'tes'], {
        choices: [['ta', 'ton', 'votre'], ['m’invite', 'invite moi', 'me inviter'], ['Mes', 'Mon', 'Ma'], ['rendre visite à', 'visiter à', 'rendre visite'], ['tes', 'vos', 'ton']],
        tr: 'Dear Mariama, thank you for your letter. I have good news: my uncle is inviting me to his home in Cotonou. My parents agree. I am also going to visit my cousin Reine. And you, what are your plans for the holidays?',
        explain: b('It is a letter to a friend, so keep tu, ta, tes from start to end. Here, the pronoun goes before the verb: il m’invite.', 'C’est une lettre à une amie : gardez tu, ta, tes du début à la fin. Ici, le pronom se place avant le verbe : il m’invite.'),
      }),
      trap(b('English hidden in your French', 'L’anglais caché dans votre français'), b('The examiners of the 2025 exam in Ghana noticed that some candidates think in English first. Mistakes of this kind cost marks.', 'Au Ghana, les examinateurs de 2025 ont remarqué que certains candidats pensent d’abord en anglais. Ce genre d’erreur fait perdre des points.'), {
        table: {
          head: [b('Copied from English', 'Copié de l’anglais'), b('Natural French', 'Français naturel')],
          rows: [
            ['Je vais visiter ma tante.', 'Je vais **rendre visite à** ma tante.'],
            ['Je parle environ mon école.', 'Je parle **de** mon école.'],
            ['Je veux rester, je suis fatigué.', 'Je veux **me reposer**, je suis fatigué.'],
            ['Le bus est très vite.', 'Le bus est très **rapide**.'],
          ],
        },
      }),
      mc(P.word, ['me reposer', 'me rester', 'un repos', 'me repose'], { fr: 'Après les examens, je serai fatigué. Je vais ___ une semaine.', explain: b('After « je vais », use an infinitive. « Rester » means to stay; « se reposer » means to rest.', 'Après « je vais », on met l’infinitif. « Rester », c’est ne pas partir ; « se reposer », c’est arrêter les efforts.') }),
      doc({ look: 'letter', title: b('A letter from Benin', 'Une lettre du Bénin'), text: 'Cotonou, le 3 avril 2027\n\nCher Kwame,\n\nComment vas-tu ? Ici, les pluies commencent et tout est vert.\n\nMon école organise une rencontre avec des élèves du Nigéria et du Ghana au mois de juillet. Nous allons faire du théâtre, du sport et une visite de Ganvié, le village sur l’eau. Chaque élève étranger dormira dans une famille, et ma mère est prête à t’accueillir.\n\nParles-en vite à tes parents, car il faut s’inscrire avant le 30 avril.\n\nÀ bientôt !\nBénédicte' },
        b('What must Kwame do first?', 'Que doit faire Kwame en premier ?'), [
          b('Talk to his parents', 'Parler à ses parents'),
          b('Look for a host family', 'Chercher une famille d’accueil'),
          b('Prepare a play', 'Préparer une pièce de théâtre'),
          b('Write to Bénédicte’s school', 'Écrire à l’école de Bénédicte'),
        ], { explain: b('« Parles-en vite à tes parents, car… » : the family is already found, but the deadline is close.', '« Parles-en vite à tes parents, car… » : la famille est déjà trouvée, mais la date limite est proche.') }),
      ord(P.order, 'Mes parents ont décidé de m’inscrire à un cours de français.', { tr: 'My parents have decided to register me for a French course.', explain: b('décider de + infinitive; the pronoun comes just before the infinitive: de m’inscrire.', 'décider de + infinitif ; le pronom est juste avant l’infinitif : de m’inscrire.') }),
      write(b('Letter to a friend (80 to 120 words)', 'Lettre à un ami (80 à 120 mots)'), b('Your friend Koffi, who lives in Lomé, has invited you for the holidays. Write to him: say yes, explain when and how you will travel, and ask two questions.', 'Votre ami Koffi, qui habite à Lomé, vous invite pour les vacances. Écrivez-lui : dites oui, expliquez quand et comment vous voyagerez, et posez deux questions.'), 80, 120, [
        b('Town and date, then « Cher Koffi, »', 'La ville et la date, puis « Cher Koffi, »'),
        b('Travel plans in the future', 'Le voyage au futur'),
        b('Two real questions', 'Deux vraies questions'),
        b('tu from start to end', 'tu du début à la fin'),
      ], 'Sekondi, le 12 mars 2027\n\nCher Koffi,\n\nMerci pour ton message. Je suis très content, car mes parents sont d’accord : je peux passer une semaine chez toi ! Je prendrai le bus à Accra le 5 avril, tôt le matin, et j’arriverai à Lomé dans l’après-midi. Est-ce que ton frère pourra venir me chercher à la gare routière ?\n\nJe voudrais aller à la plage et goûter la cuisine de ta mère. Qu’est-ce que je dois apporter ? Je parlerai français avec toi tous les jours : ce sera un bon exercice avant l’examen.\n\nÀ très bientôt,\nDaniel', { phrases: ['Merci pour ton message.', 'J’arriverai à…', 'Est-ce que ton frère pourra… ?', 'À très bientôt,'] }),
      write(b('Official letter (80 to 130 words)', 'Lettre officielle (80 à 130 mots)'), b('You are the leader of the French club. The school library closes too early. Write to the head teacher: explain the problem, ask for a solution and offer your help.', 'Vous êtes responsable du club de français. La bibliothèque de l’école ferme trop tôt. Écrivez au proviseur : expliquez le problème, demandez une solution et proposez votre aide.'), 80, 130, [
        b('Name, place and date, person, subject', 'Nom, lieu et date, destinataire, objet'),
        b('The problem and its effect', 'Le problème et son effet'),
        b('A precise and polite request', 'Une demande précise et polie'),
        b('A full closing sentence', 'Une formule finale complète'),
      ], 'Chinedu Eze\nClub de français\n\nEnugu, le 4 mai 2027\n\nÀ Monsieur le Proviseur\n\nObjet : ouverture de la bibliothèque le samedi\n\nMonsieur le Proviseur,\n\nJe vous écris au nom du club de français. La bibliothèque ferme à quinze heures, au moment où nos cours finissent. Par conséquent, les élèves ne peuvent pas emprunter de livres pour préparer l’examen.\n\nC’est pourquoi nous vous demandons d’ouvrir la bibliothèque le samedi matin, de neuf heures à midi. Deux élèves du club sont prêts à aider le bibliothécaire.\n\nNous vous remercions de votre attention.\n\nVeuillez agréer, Monsieur le Proviseur, l’expression de notre profond respect.\n\nChinedu Eze', { phrases: ['Je vous écris au nom de…', 'Par conséquent,…', 'C’est pourquoi nous vous demandons de…'] }),
    ],
    [
      b('Friend: tu, Cher, À bientôt. Official: vous, Objet, a full closing sentence.', 'Ami : tu, Cher, À bientôt. Officiel : vous, Objet, une formule finale complète.'),
      b('The pronoun goes before the verb: il m’invite, de m’inscrire. Exception: a positive order, écris-moi.', 'Le pronom se place avant le verbe : il m’invite, de m’inscrire. Exception : l’impératif affirmatif, écris-moi.'),
      b('We visit a town, but « on rend visite à » a person.', 'On visite une ville, mais on rend visite à une personne.'),
    ],
    [['rendre visite à', b('to visit (a person)', 'aller voir une personne')], ['la gare routière', b('the bus station', 'lieu de départ des bus et des cars')], ['le proviseur', b('the head teacher (secondary school)', 'directeur d’un lycée')], ['emprunter', b('to borrow', 'prendre, puis rendre')], ['s’inscrire', b('to register', 'donner son nom pour participer')]],
  ),

  lesson(C, 2, ['wassce-french-essay', 'reussir-la-redaction-au-wassce'],
    b('The essay: right topic, right tense', 'La rédaction : bon sujet, bon temps'),
    b('Read the topic slowly, choose the tense, then write short, exact sentences.', 'Lire le sujet lentement, choisir le temps, puis écrire des phrases courtes et précises.'),
    [b('Find the tense hidden in the topic', 'Trouver le temps caché dans le sujet'), b('Link your ideas', 'Relier ses idées'), b('Use exact words, not « très bien »', 'Utiliser des mots précis, pas « très bien »')],
    13,
    [
      card(b('The topic tells you the tense', 'Le sujet vous donne le temps'), b('Many candidates know the words but choose the wrong tense, or write about another topic. Underline the **verb** of the question first.', 'Beaucoup de candidats connaissent les mots, mais choisissent le mauvais temps ou changent de sujet. Soulignez d’abord le **verbe** de la question.'), {
        table: {
          head: [b('Topic', 'Sujet'), b('Tense', 'Temps')],
          rows: [
            ['Que **ferez**-vous après vos études ?', b('future', 'futur')],
            ['**Racontez** un voyage inoubliable.', b('passé composé and imparfait', 'passé composé et imparfait')],
            ['**Décrivez** le marché de votre quartier.', b('present', 'présent')],
            ['Ville ou village : que **préférez**-vous ?', b('present, with reasons', 'présent, avec des raisons')],
          ],
        },
      }),
      mc(b('Which first sentence answers the topic?', 'Quelle première phrase répond au sujet ?'), [
        'Un samedi, j’ai vu une vieille dame qui cherchait sa maison.',
        'Le samedi, j’aide souvent les vieilles dames de mon quartier.',
        'Samedi prochain, j’aiderai une vieille dame de mon quartier.',
        'Il faut toujours aider les vieilles dames de son quartier.',
      ], { fr: 'Sujet : « Racontez une journée où vous avez aidé quelqu’un. »', explain: b('« Racontez une journée » : one event in the past. A habit, a plan or a general idea would be off the topic.', '« Racontez une journée » : un seul événement, au passé. Une habitude, un projet ou une idée générale serait hors sujet.') }),
      card(b('A frame for 100 words', 'Un cadre pour 100 mots'), b('One sentence to open, two ideas with a detail each, one sentence to end. You make fewer mistakes with short sentences.', 'Une phrase pour ouvrir, deux idées avec un détail pour chacune, une phrase pour finir. Avec des phrases courtes, on fait moins d’erreurs.'), {
        ex: [
          ['D’abord, le bus est moins cher que le taxi.', 'First, the bus is cheaper than the taxi.'],
          ['De plus, on y rencontre des gens.', 'What is more, you meet people there.'],
          ['Par contre, il est souvent en retard.', 'On the other hand, it is often late.'],
          ['C’est la raison pour laquelle je pars tôt.', 'That is the reason why I leave early.'],
          ['Pour finir, je dirais que le bus me convient.', 'To finish, I would say that the bus suits me.'],
        ],
      }),
      gap(P.completeText, 'Samedi dernier, notre classe ___ la finale contre la classe voisine. Il ___ très chaud et tout le monde ___. À la dernière minute, Binta ___ le but de la victoire.', ['a joué', 'faisait', 'criait', 'a marqué'], {
        choices: [['a joué', 'jouera', 'joue'], ['faisait', 'fera', 'faire'], ['criait', 'criera', 'crier'], ['a marqué', 'marquera', 'marquer']],
        tr: 'Last Saturday, our class played the final against the class next door. It was very hot and everybody was shouting. At the last minute, Binta scored the winning goal.',
        explain: b('Events: passé composé. Weather and noise around them: imparfait.', 'Les événements : passé composé. Le temps et le bruit autour : imparfait.'),
      }),
      gap(b('Complete with the future.', 'Complétez avec le futur.'), 'Quand les pluies ___ (commencer), nous ___ (planter) le maïs avec mon grand-père.', ['commenceront', 'planterons'], { tr: 'When the rains start, we will plant the maize with my grandfather.', explain: b('To speak about the future, French uses the future twice: quand + futur, futur. English uses the present after « when ».', 'Pour parler de l’avenir, le français met deux futurs : quand + futur, futur. L’anglais, lui, met le présent après « when ».') }),
      flash(b('Exact words for home', 'Des mots précis pour parler de chez soi'), [
        ['l’harmattan', b('the dry, dusty wind from the Sahara', 'vent sec et plein de poussière')],
        ['la poussière', b('dust', 'terre très fine dans l’air')],
        ['la récolte', b('the harvest', 'moment où l’on ramasse ce qui a poussé')],
        ['un taxi-moto', b('a motorbike taxi', 'une moto qui transporte des clients')],
        ['bondé', b('crowded, packed', 'plein de monde')],
        ['abordable', b('affordable', 'pas trop cher')],
      ]),
      mc(b('Which sentence is the most precise?', 'Quelle phrase est la plus précise ?'), [
        'À midi, le marché est bondé et on avance très lentement.',
        'À midi, le marché est très bien et il y a beaucoup de choses.',
        'À midi, le marché est très grand, et c’est vraiment très bien.',
        'À midi, il y a des gens, des choses et aussi d’autres choses.',
      ], { explain: b('Examiners complain that many candidates repeat the same basic words. « Bondé » and « on avance lentement » make us see the market.', 'Les examinateurs reprochent à beaucoup de candidats de répéter les mêmes mots simples. « Bondé » et « on avance lentement » nous font voir le marché.') }),
      doc({ look: 'article', title: b('Portrait', 'Portrait'), text: 'Trois mots de français\n\nChaque mois, Isatu, commerçante à Freetown, prend le car pour Conakry, en Guinée. Elle y achète des tissus et les revend au marché de sa ville.\n\n« Au début, je connaissais seulement trois mots de français, raconte-t-elle. Les vendeuses riaient gentiment. Maintenant, je discute les prix et j’ai même des amies là-bas. »\n\nL’an prochain, Isatu voudrait ouvrir une petite boutique avec l’une d’elles.' },
        b('What can Isatu do now?', 'Que peut faire Isatu maintenant ?'), [
          b('Bargain with the sellers in French', 'Discuter les prix en français'),
          b('Sell her fabrics in Conakry', 'Vendre ses tissus à Conakry'),
          b('Teach French at the market', 'Enseigner le français au marché'),
          b('Welcome customers in her shop', 'Recevoir des clients dans sa boutique'),
        ], { explain: b('« Maintenant » introduces the change. The shop is only a plan for next year, and she sells in Freetown.', '« Maintenant » introduit le changement. La boutique est seulement un projet, et elle vend à Freetown.') }),
      ord(P.order, 'Ce marché est si grand que je m’y perds souvent.', { tr: 'This market is so big that I often get lost in it.', explain: b('si + adjective + que gives a consequence.', 'si + adjectif + que exprime une conséquence.') }),
      write(b('Essay (80 to 120 words)', 'Rédaction (80 à 120 mots)'), b('Which festival or celebration of your region do you prefer? Describe it and say why you like it.', 'Quelle fête de votre région préférez-vous ? Décrivez-la et dites pourquoi vous l’aimez.'), 80, 120, [
        b('One festival only, named in the first sentence', 'Une seule fête, nommée dès la première phrase'),
        b('The present, because you describe', 'Le présent, parce que vous décrivez'),
        b('Two reasons with a detail', 'Deux raisons avec un détail'),
        b('D’abord, ensuite, enfin', 'D’abord, ensuite, enfin'),
      ], 'La fête que je préfère est celle de la nouvelle igname. Elle a lieu chaque année, après les premières récoltes.\n\nD’abord, les anciens remercient la terre et goûtent les premières ignames. Ensuite, tout le village partage un grand repas. Les gens portent leurs plus beaux pagnes et les jeunes dansent jusqu’au soir.\n\nJ’aime cette fête pour deux raisons. D’une part, mes cousins reviennent de Lagos et la maison est pleine de rires. D’autre part, mon grand-père nous raconte l’histoire de la famille.\n\nEnfin, cette journée me rappelle d’où je viens.', { phrases: ['La fête que je préfère est…', 'Elle a lieu…', 'J’aime cette fête pour deux raisons.'] }),
      tip(b('The last five minutes', 'Les cinq dernières minutes'), b('Do not look for new ideas: hunt for mistakes. Read four times, one thing at a time.', 'Ne cherchez plus de nouvelles idées : cherchez les erreurs. Relisez quatre fois, une chose à la fois.'), {
        points: [
          b('**Accents**: très, à, élève, école, préféré.', '**Les accents** : très, à, élève, école, préféré.'),
          b('**Verb endings**: ils parl**ent**, nous parl**ons**.', '**La fin des verbes** : ils parl**ent**, nous parl**ons**.'),
          b('**Agreement**: mes études, une belle fête.', '**Les accords** : mes études, une belle fête.'),
          b('**English words** left in a sentence: cross them out and say it more simply.', '**Les mots anglais** oubliés dans une phrase : barrez-les et dites-le plus simplement.'),
        ],
      }),
    ],
    [
      b('The verb of the topic gives you the tense.', 'Le verbe du sujet vous donne le temps.'),
      b('One idea = one short sentence with a detail.', 'Une idée = une phrase courte avec un détail.'),
      b('To speak about the future: quand + futur, futur.', 'Pour parler de l’avenir : quand + futur, futur.'),
    ],
    [['hors sujet', b('off the topic', 'qui ne répond pas à la question')], ['la récolte', b('the harvest', 'moment où l’on ramasse ce qui a poussé')], ['bondé', b('packed with people', 'plein de monde')], ['un pagne', b('a wrapper, printed cloth', 'grand tissu que l’on porte autour du corps')], ['abordable', b('affordable', 'pas trop cher')]],
  ),

  lesson(C, 3, ['wassce-french-oral', 'preparer-l-oral-du-wassce'],
    b('The oral: listen, read, talk', 'L’oral : écouter, lire, parler'),
    b('Listen for reasons, read without English sounds and answer in full sentences.', 'Repérer les raisons à l’écoute, lire sans les sons de l’anglais et répondre par des phrases complètes.'),
    [b('Follow a short recording', 'Suivre un court enregistrement'), b('Pronounce the endings correctly', 'Bien prononcer les fins de mots'), b('Give a short talk of five sentences', 'Faire un petit exposé de cinq phrases')],
    13,
    [
      exam(b('Four moments in the oral', 'Les quatre moments de l’oral'), b('This is how WAEC examiners in Ghana described the oral in 2025. It can be different in another country, or in Ghana if your school follows the new curriculum: ask your teacher.', 'Voici comment les examinateurs du WAEC au Ghana ont décrit l’oral de 2025. Il peut être différent dans un autre pays, ou au Ghana si votre école suit le nouveau programme : demandez à votre professeur.'), {
        table: {
          head: [b('Moment', 'Moment'), b('What you do', 'Ce que vous faites')],
          rows: [
            [b('Listening', 'Écoute'), b('The examiner reads a text aloud; you answer 10 questions in writing', 'L’examinateur lit un texte à voix haute ; vous répondez par écrit à 10 questions')],
            [b('Reading', 'Lecture'), b('You read about 100 words aloud', 'Vous lisez environ 100 mots à voix haute')],
            [b('Conversation', 'Conversation'), b('You answer questions about your life (in Ghana, also about the set books)', 'Vous répondez à des questions sur votre vie (au Ghana, aussi sur les livres au programme)')],
            [b('Exposition', 'Exposé'), b('You speak alone: five sentences or more', 'Vous parlez seul : cinq phrases ou plus')],
          ],
        },
      }),
      hear('Mesdames et messieurs, votre attention, s’il vous plaît. Le car de huit heures pour Ouagadougou partira avec une heure de retard, à cause d’une panne de moteur. Vos bagages restent à bord : ne les descendez pas. Vous pouvez attendre dans la grande salle, près du guichet. Un petit déjeuner sera offert aux familles avec enfants.', b('Why is the coach late?', 'Pourquoi le car est-il en retard ?'), [
        b('The engine has broken down', 'Le moteur est en panne'),
        b('The luggage is not ready', 'Les bagages ne sont pas prêts'),
        b('Some families are missing', 'Il manque des familles'),
        b('The driver is having breakfast', 'Le chauffeur prend son petit déjeuner'),
      ], { voice: 'm2', explain: b('« à cause de » introduces the cause of a problem.', '« à cause de » introduit la cause d’un problème.') }),
      hear('Je m’appelle Fanta et j’habite en Gambie. Avant, je voulais devenir avocate, comme ma tante. Mais l’année dernière, j’ai aidé l’équipe du centre de santé de mon village pendant trois semaines, et j’ai vu travailler les infirmières. Depuis, j’ai changé d’avis : je veux soigner les gens. Mes parents étaient surpris, mais ils m’encouragent.', b('What changed Fanta’s mind?', 'Qu’est-ce qui a fait changer Fanta d’avis ?'), [
        b('She saw nurses at work', 'Elle a vu travailler des infirmières'),
        b('She was ill for three weeks', 'Elle a été malade trois semaines'),
        b('Her aunt gave her some advice', 'Sa tante lui a donné des conseils'),
        b('Her parents chose for her', 'Ses parents ont choisi pour elle'),
      ], { voice: 'f', explain: b('« Depuis » points back to the event just before: the weeks at the health centre.', '« Depuis » renvoie à l’événement d’avant : les semaines au centre de santé.') }),
      card(b('Do not read these letters the English way', 'Ces lettres ne se lisent pas à l’anglaise'), b('Listen and repeat. The examiners of 2025 named these sounds in their report.', 'Écoutez et répétez. Les examinateurs de 2025 citent ces sons dans leur rapport.'), {
        ex: [
          ['Les élèves parlent et rient.', b('The students talk and laugh. (plural verbs: -ent is silent)', 'verbes au pluriel : -ent ne s’entend pas')],
          ['Il y a trois voitures ce soir.', b('There are three cars this evening. (oi = « wa »)', 'oi se dit « wa »')],
          ['la montagne et la campagne', b('the mountain and the countryside (gn as in « canyon »)', 'gn : un seul son')],
          ['une maison, une décision', b('a house, a decision (s between two vowels = z)', 's entre deux voyelles = z')],
          ['la nation, une situation', b('the nation, a situation (-tion = « sion », but not after s: question)', '-tion se dit « sion », sauf après un s : question')],
          ['Vous avez des amis.', b('You have friends. (link with a z sound)', 'la liaison se fait avec le son z')],
        ],
      }),
      sort(b('Is the ending -ent silent or heard?', 'La fin -ent est-elle muette ou prononcée ?'), [b('silent', 'muette'), b('heard', 'prononcée')], [
        ['ils chantent', 0],
        ['souvent', 1],
        ['elles préparent', 0],
        ['un accident', 1],
        ['ils dorment', 0],
        ['le vent', 1],
      ], { explain: b('A verb with ils or elles: silent. A noun, an adverb or an adjective: heard. You hear « an », but the final t stays silent.', 'Un verbe avec ils ou elles : muette. Un nom, un adverbe ou un adjectif : prononcée. On entend « an », mais le t final reste muet.') }),
      dict('Les vendeuses arrivent tôt et installent les tables.', { voice: 'f', hint: b('Two plural verbs: you cannot hear their endings.', 'Deux verbes au pluriel : on n’entend pas leur fin.') }),
      card(b('From the question to the answer', 'De la question à la réponse'), b('Drop the question word, change **votre** or **vos** into **mon, ma** or **mes**, and change **vous** into **je**.', 'Supprimez le mot interrogatif, changez **votre** ou **vos** en **mon, ma** ou **mes**, et **vous** en **je**.'), {
        table: {
          head: [b('The examiner', 'L’examinateur'), b('You', 'Vous')],
          rows: [
            ['Combien de frères avez-vous ?', 'J’ai trois frères.'],
            ['À quelle heure commencent vos cours ?', 'Mes cours commencent à huit heures.'],
            ['Quel sport préférez-vous ?', 'Je préfère le handball.'],
            ['Comment allez-vous à l’école ?', 'Je vais à l’école à pied.'],
          ],
        },
      }),
      dlg(b('The conversation', 'La conversation'), b('Grace, from Monrovia, is with the examiner.', 'Grace, de Monrovia, est devant l’examinateur.'), [['Vous', 'f'], ['L’examinateur', 'm2']], [
        [1, 'Bonjour. Comment vous appelez-vous et d’où venez-vous ?', 'Hello. What is your name and where do you come from?'],
        [0, { options: ['Bonjour, monsieur. Je m’appelle Grace et je viens de Monrovia.', 'Bonjour, monsieur. Vous vous appelez Grace et vous venez de Monrovia.', 'Bonjour, monsieur. Comment je m’appelle est Grace, de Monrovia.'], explain: b('Vous becomes je, and the question word disappears.', 'Vous devient je, et le mot interrogatif disparaît.') }],
        [1, 'Que faites-vous pour aider votre famille ?', 'What do you do to help your family?'],
        [0, { options: ['Le matin, je prépare le petit déjeuner de mes frères.', 'Votre famille est grande et elle habite près du marché.', 'Je faites la cuisine et le ménage avec votre mère.'], explain: b('Answer with « je », and say « mes » for your own family.', 'Répondez avec « je », et dites « mes » pour votre propre famille.') }],
        [1, 'Quel métier voulez-vous faire plus tard, et pourquoi ?', 'What job do you want to do later, and why?'],
        [0, { options: ['Je voudrais être ingénieure, parce que j’aime réparer les appareils.', 'Quel métier est ingénieure, pourquoi j’aime réparer les appareils.', 'Mon père est ingénieur dans une grande entreprise de Monrovia.'], explain: b('Two questions = two answers: the job, then parce que.', 'Deux questions = deux réponses : le métier, puis parce que.') }],
        [1, 'Très bien. Merci, Grace, et bon courage !', 'Very good. Thank you, Grace, and good luck!'],
        [0, 'Merci, monsieur. Au revoir.', 'Thank you, sir. Goodbye.'],
      ]),
      pairs(b('Match each question with its answer.', 'Associez chaque question à sa réponse.'), [
        ['Depuis combien de temps apprenez-vous le français ?', 'Depuis quatre ans.'],
        ['Pourquoi aimez-vous cette matière ?', 'Parce que le professeur explique bien.'],
        ['Combien d’élèves y a-t-il dans votre classe ?', 'Il y en a quarante-cinq.'],
        ['Où passez-vous vos vacances ?', 'Chez ma grand-mère, à Tamale.'],
      ], true),
      card(b('Speaking alone: five sentences', 'Parler seul : cinq phrases'), b('Do not learn a text by heart. Learn this order: **present, describe, give an example, give your opinion, finish**.', 'N’apprenez pas un texte par cœur. Apprenez cet ordre : **présenter, décrire, donner un exemple, donner son avis, finir**.'), {
        ex: [
          ['Je vais vous parler du téléphone portable.', 'I am going to talk about the mobile phone.'],
          ['Presque tous mes amis en ont un.', 'Almost all my friends have one.'],
          ['Par exemple, ma mère vend ses légumes par téléphone.', 'For example, my mother sells her vegetables by phone.'],
          ['À mon avis, il faut l’éteindre en classe.', 'In my opinion, you should switch it off in class.'],
          ['Pour finir, je dirais que c’est un outil utile.', 'To finish, I would say that it is a useful tool.'],
        ],
      }),
      say('Je vais vous parler du sport à l’école. À mon avis, il est utile pour deux raisons.', 'I am going to talk about sport at school. In my opinion, it is useful for two reasons.', { tip: b('Stop for a moment at the full stop. Then add your own two reasons.', 'Marquez une pause au point. Ajoutez ensuite vos deux raisons.') }),
    ],
    [
      b('-ent is silent at the end of a verb with ils or elles: ils parlent. It is heard in souvent.', '-ent est muet à la fin d’un verbe avec ils ou elles : ils parlent. On l’entend dans souvent.'),
      b('Votre or vos in the question becomes mon, ma or mes in the answer.', 'Votre ou vos dans la question devient mon, ma ou mes dans la réponse.'),
      b('Exposition: present, describe, example, opinion, end.', 'Exposé : présenter, décrire, exemple, avis, fin.'),
    ],
    [['une panne', b('a breakdown', 'quand une machine ne marche plus')], ['changer d’avis', b('to change one’s mind', 'penser autrement qu’avant')], ['encourager', b('to encourage', 'donner du courage')], ['à voix haute', b('aloud', 'en parlant, pour être entendu')], ['éteindre', b('to switch off', 'arrêter un appareil')]],
  ),
];

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French podcasts (*les balados* / *podcasts*) blend relaxed studio banter with sharp lifestyle and tech insights. Hosts pivot quickly from statistics to personal stories with phrases like *d’ailleurs*, *ça me fait penser à*, and *bref, revenons à*. Train yourself to follow hooks, anecdotes, and summaries effortlessly.',
    'Les balados et podcasts francophones mêlent ton détendu, anecdotes vécues et décryptages société ou tech. Les animateurs passent d’un chiffre à une histoire personnelle avec *d’ailleurs*, *ça me fait penser à* ou *bref*. Entraînez-vous à suivre accroches, digressions et synthèses avec aisance.',
  ),
  outcomes: [
    b('Spot episode openings, topic hooks (se pencher sur), and transition pivots (d’ailleurs, bref)', 'Repérer accroches d’épisode, sujets (se pencher sur) et transitions (d’ailleurs, bref)'),
    b('Follow spontaneous everyday anecdotes and co-host reactions (sérieusement ?, réaliser)', 'Suivre anecdotes spontanées et réactions d’animateurs sur le vif'),
    b('Extract main takeaways behind conversational wrap-ups (en gros, ce qu’il faut retenir)', 'Dégager l’idée essentielle derrière les synthèses orales (en gros, ce qu’il faut retenir)'),
    b('Draft an engaging French podcast segment intro and takeaway summary', 'Rédiger une courte introduction et conclusion de balado fluide au niveau B1'),
  ],
};

const PODCAST_INTRO: Doc = {
  look: 'page',
  title: b('Podcast transcript – Screen time & attention', 'Transcription balado – Écrans et attention'),
  text: 'Animatrice : Salut à tous, bienvenue dans Vivre Connecté ! Aujourd’hui on se penche sur nos téléphones : pourquoi ouvre-t-on une appli sans même y penser ? D’ailleurs, hier soir, j’ai regardé mon temps d’écran hebdomadaire et j’ai pris peur… Bref, revenons à notre invité, qui étudie ces mécanismes depuis dix ans !',
};

const PODCAST_ANECDOTE: Doc = {
  look: 'page',
  title: b('Podcast transcript – Voice assistant mishap', 'Transcription balado – Incident d’assistant vocal'),
  text: 'Thomas : L’autre jour, il m’est arrivé un truc assez fou : je dictais un message à mon téléphone tout en cuisinant, et mon enceinte connectée a commandé trois kilos de citrons au lieu de noter ma liste !\nLéa : Sérieusement ? Trois kilos ?\nThomas : Oui ! Et c’est là que j’ai réalisé qu’il fallait couper le micro automatique dans la cuisine.\nLéa : Franchement, ça ne m’étonne qu’à moitié !',
};

const PODCAST_OUTRO: Doc = {
  look: 'page',
  title: b('Podcast transcript – Episode summary', 'Transcription balado – Bilan de l’épisode'),
  text: 'Animateur : En gros, si l’on devait résumer notre échange d’aujourd’hui : les applis de productivité donnent un bon élan au début, mais ce qu’il faut retenir, c’est qu’une simple liste sur papier reste souvent plus fiable. Si cet épisode vous a plu, n’hésitez pas à le partager autour de vous. On se retrouve mardi prochain !',
};

const C = 'ls-lifestyle-tech-podcasts';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['lifestyle-tech-podcasts-hooks-transitions', 'balados-accroches-transitions'],
    b('Podcast hooks, hosts & transitions', 'Accroches d’épisode et transitions'),
    b('Track how podcast hosts introduce themes, slip into side remarks, and steer back on topic.', 'Suivre comment les animateurs lancent un sujet, ouvrent une parenthèse et recentrent la discussion.'),
    [
      b('Catch opening topic cues such as se pencher sur and consacré à', 'Repérer les annonces de thème comme se pencher sur et consacré à'),
      b('Recognise digression and return markers: d’ailleurs, ça me fait penser à, bref', 'Identifier digressions et retours au sujet : d’ailleurs, ça me fait penser à, bref'),
      b('Stay oriented when a host shifts from personal remark to guest interview', 'Ne pas perdre le fil entre aparté personnel et retour à l’invité'),
    ],
    13,
    [
      card(
        b('Navigating conversational podcast transitions', 'Suivre le rythme d’un balado francophone'),
        b(
          'Podcast hosts talk like friends at a café, yet still guide listeners through clear signposts. Listen for **Aujourd’hui, on se penche sur…** (Today we’re examining…), **d’ailleurs** (by the way / speaking of which—leading into a personal aside), **ça me fait penser à…** (that reminds me of…), and **bref, revenons à…** (anyway, back to…), which signals the digression is over!',
          'Un balado garde un ton de conversation tout en posant des repères nets : **Aujourd’hui, on se penche sur…** (nous étudions), **d’ailleurs** (à ce propos, ouvrant un aparté), **ça me fait penser à…** et **bref, revenons à…**, qui referme la parenthèse.',
        ),
        {
          ex: [
            ['Aujourd’hui, on se penche sur le sommeil et la lumière bleue.', 'Today, we’re looking into sleep and blue light.'],
            ['Bref, revenons à l’étude publiée cette semaine.', 'Anyway, let’s get back to the study published this week.'],
          ],
        },
      ),
      flash(
        b('Podcast signpost expressions', 'Repères de transition en balado'),
        [
          ['se pencher sur', b('to look closely into / explore', 'examiner attentivement un sujet')],
          ['d’ailleurs', b('by the way / speaking of which', 'à ce propos, en passant')],
          ['ça me fait penser à', b('that reminds me of', 'cela évoque pour moi')],
          ['bref', b('anyway / in short (wrapping up)', 'en un mot, pour revenir au sujet')],
          ['un balado', b('a podcast (especially in Québec)', 'podcast audio en français')],
        ],
      ),
      doc(
        PODCAST_INTRO,
        b('What topic is the podcast exploring today, and why does the host say « Bref, revenons à notre invité »?', 'Quel sujet aborde le balado, et pourquoi l’animatrice dit-elle « Bref, revenons à notre invité » ?'),
        [
          b('Habitual phone-checking; she uses bref to end her personal aside about screen time and introduce the expert.', 'L’ouverture machinale du téléphone ; elle referme sa parenthèse personnelle avec bref pour lancer l’invité.'),
          b('Repairing broken phone screens; she uses bref to end the entire episode.', 'La réparation d’écrans cassés ; elle conclut l’épisode avec bref.'),
          b('Sleeping without alarms; she forgets the guest’s name after d’ailleurs.', 'Dormir sans réveil ; elle change complètement de thème avec d’ailleurs.'),
          b('Deleting all apps permanently; she disagrees with her guest.', 'Supprimer toutes les applis ; elle contredit l’expert dès l’intro.'),
        ],
        {
          explain: b('« on se penche sur nos téléphones » sets the theme; « d’ailleurs… j’ai pris peur » is a brief aside closed by « Bref, revenons à notre invité ».', 'L’intro pose le thème du temps d’écran, glisse un aparté avec d’ailleurs, puis recentre avec bref.'),
        },
      ),
      mc(
        P.best,
        [
          'Ajouter une remarque liée au sujet avant de poursuivre l’explication',
          'Annoncer la fin définitive de l’émission',
          'Contredire violemment l’invité du jour',
          'Lire les mentions légales de la radio',
        ],
        {
          fr: 'En plein épisode sur les trajets à vélo, l’animateur glisse : « D’ailleurs, j’ai moi-même testé le vélo électrique mardi ! » À quoi sert « d’ailleurs » ?',
          explain: b('d’ailleurs pivots naturally from a general theme into a relevant side note or personal example.', '« D’ailleurs » introduit un ajout spontané ou une expérience personnelle en lien direct.'),
        },
      ),
      sort(
        b('Sort each phrase: Opening / Theme hook or Aside / Return pivot?', 'Classez : ouverture de thème ou aparté / retour au sujet ?'),
        [b('Opening / Theme hook', 'Ouverture / thème'), b('Aside / Return pivot', 'Aparté / recentrage')],
        [
          ['Bienvenue dans un nouvel épisode !', 0],
          ['D’ailleurs, il m’est arrivé la même chose', 1],
          ['Aujourd’hui on se penche sur l’IA au quotidien', 0],
          ['Bref, revenons à nos moutons', 1],
          ['Ce numéro est consacré aux villes cyclables', 0],
          ['Ça me fait penser à un détail important', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['se pencher sur', b('to dive into / examine', 'étudier un thème de près')],
          ['consacré à', b('dedicated to / focused on', 'portant entièrement sur')],
          ['d’ailleurs', b('by the way / moreover', 'à ce propos justement')],
          ['bref', b('anyway / long story short', 'pour couper court et recentrer')],
          ['un aparté', b('a quick side remark', 'brève parenthèse dans le propos')],
        ],
      ),
      gap(
        P.complete,
        'Aujourd’hui, nous nous ___ sur le télétravail ; ___, j’ai moi-même testé un nouveau rythme ce mois-ci.',
        [['penchons'], ['d’ailleurs']],
        {
          choices: [
            ['penchons', 'dormons', 'mangeons'],
            ['d’ailleurs', 'jamais', 'pourquoi'],
          ],
          explain: b('nous nous penchons sur = we explore/examine; d’ailleurs = speaking of which.', '« Nous nous penchons sur » annonce le thème et « d’ailleurs » glisse l’expérience personnelle.'),
        },
      ),
      ord(
        P.order,
        'Aujourd’hui, on se penche sur nos habitudes numériques.',
        {
          tr: 'Today, we are looking closely at our digital habits.',
          extra: ['bref'],
          explain: b('Aujourd’hui + on se penche sur + topic.', 'Formule d’accroche typique : « Aujourd’hui, on se penche sur… ».'),
        },
      ),
    ],
    [
      b('se pencher sur signals the main topic of the episode.', 'se pencher sur annonce le cœur du sujet abordé.'),
      b('d’ailleurs and ça me fait penser à open conversational asides without breaking flow.', 'd’ailleurs et ça me fait penser à ouvrent une parenthèse naturelle.'),
      b('bref / revenons à signals that the aside is finished and the main interview resumes.', 'bref / revenons à referment la parenthèse pour revenir au fil principal.'),
    ],
    [
      ['un balado', b('a podcast', 'émission audio à écouter à la demande')],
      ['se pencher sur', b('to explore / examine', 'étudier attentivement')],
      ['d’ailleurs', b('by the way / moreover', 'à propos de cela')],
      ['bref', b('anyway / in short', 'en résumé, pour recentrer')],
      ['ça me fait penser à', b('that reminds me of', 'cela me rappelle')],
    ],
  ),

  lesson(
    C,
    2,
    ['lifestyle-tech-podcasts-anecdotes-reactions', 'balados-anecdotes-reactions'],
    b('Anecdotes, humor & co-host reactions', 'Anecdotes vécues et réactions en studio'),
    b('Follow funny everyday tech or lifestyle mishaps and catch natural co-host reactions.', 'Suivre les anecdotes vécues du quotidien et capter les réactions spontanées des animateurs.'),
    [
      b('Recognise storytelling hooks: l’autre jour, un truc dingue, c’est là que j’ai réalisé', 'Repérer les appuis du récit : l’autre jour, un truc dingue, c’est là que j’ai réalisé'),
      b('Catch spontaneous co-host responses like sérieusement ? and ça ne m’étonne qu’à moitié', 'Comprendre les réactions sur le vif : sérieusement ?, ça ne m’étonne qu’à moitié'),
      b('Track cause and punchline inside unscripted lifestyle anecdotes', 'Suivre le ressort comique ou pratique d’une anecdote non écrite'),
    ],
    13,
    [
      card(
        b('How hosts tell spontaneous stories on air', 'Suivre une anecdote racontée au micro'),
        b(
          'Podcast hosts love real-life mishaps to illustrate tech or lifestyle trends. Spot the storytelling arc: 1) **the hook** (**L’autre jour, il m’est arrivé un truc dingue** = something wild happened the other day), 2) **the twist** (**au lieu de…**, **et là…**), 3) **the realization** (**c’est là que j’ai réalisé / compris que…**), and 4) **banter** (**Sérieusement ?**, **Ça ne m’étonne qu’à moitié !** = I’m only half-surprised!).',
          'Les animateurs illustrent souvent un thème par une mésaventure vécue : 1) **l’accroche** (**L’autre jour, il m’est arrivé un truc dingue**), 2) **le dérapage** (**au lieu de…**), 3) **la prise de conscience** (**c’est là que j’ai réalisé que…**) et 4) **la réplique** (**Sérieusement ?**, **Ça ne m’étonne qu’à moitié !**).',
        ),
        {
          ex: [
            ['Il m’est arrivé un truc dingue dans le métro ce matin !', 'Something wild happened to me on the metro this morning!'],
            ['C’est là que j’ai réalisé qu’il fallait simplifier mes applis.', 'That’s when I realised I needed to simplify my apps.'],
          ],
        },
      ),
      flash(
        b('Storytelling & reaction phrases', 'Expressions des anecdotes et réactions'),
        [
          ['un truc dingue / fou', b('something crazy / wild', 'événement surprenant ou absurde')],
          ['l’autre jour', b('the other day', 'il y a quelques jours')],
          ['c’est là que j’ai réalisé', b('that’s when I realised', 'moment où l’on prend conscience')],
          ['sérieusement ?', b('seriously? / really?', 'vraiment ? sans blague ?')],
          ['ça ne m’étonne qu’à moitié', b('I’m only half-surprised', 'ce n’est guère surprenant')],
        ],
      ),
      doc(
        PODCAST_ANECDOTE,
        b('How did Thomas end up with three kilos of lemons, and what change did he make?', 'Comment Thomas s’est-il retrouvé avec trois kilos de citrons et quelle décision a-t-il prise ?'),
        [
          b('His smart speaker misheard his kitchen dictation, so he turned off its automatic mic.', 'Son enceinte a mal compris sa dictée en cuisinant ; il a donc coupé le micro automatique.'),
          b('He ordered lemons on purpose for a podcast cooking segment.', 'Il a volontairement commandé des citrons pour une recette en direct.'),
          b('Léa accidentally sent the lemon order from Thomas’s phone.', 'Léa a passé la commande depuis le téléphone de Thomas.'),
          b('He threw away his smartphone and switched to paper recipes only.', 'Il a jeté son téléphone pour ne garder que des livres.'),
        ],
        {
          explain: b('« mon enceinte connectée a commandé trois kilos de citrons au lieu de noter ma liste » -> « couper le micro automatique ».', 'L’enceinte a confondu note vocale et commande ; Thomas désactive le micro.'),
        },
      ),
      mc(
        P.meaning,
        [
          'Elle trouve l’incident prévisible parce que ce genre d’outil fait souvent des erreurs.',
          'Elle ne croit pas du tout à l’histoire racontée par son collègue.',
          'Elle n’a rien entendu à cause du bruit dans la cuisine.',
          'Elle souhaite acheter exactement les mêmes enceintes.',
        ],
        {
          fr: 'Dans le balado, Léa réagit : « Franchement, ça ne m’étonne qu’à moitié ! » Que sous-entend-elle ?',
          explain: b('« ne m’étonne qu’à moitié » = I’m barely surprised because voice tech often misbehaves.', 'L’expression signifie que le problème était presque prévisible.'),
        },
      ),
      dlg(
        b('Co-hosts reacting on air', 'Échange spontané au micro'),
        b('You co-host a tech-lifestyle show with Clara about digital detox.', 'Vous co-animez avec Clara une chronique sur la déconnexion numérique.'),
        [['Clara', 'f'], ['Vous', 'm2']],
        [
          [0, 'Alors, tu as tenu ta semaine sans notifications sur ton téléphone ?', 'So, did you stick to your week without phone notifications?'],
          [1, {
            options: [
              'Oui ! Mais l’autre jour, j’ai regardé mon poignet trois fois en cinq minutes… et j’ai réalisé que je n’avais plus de montre connectée !',
              'Oui, les guichets ferment jeudi après-midi.',
              'Non, deux baguettes bien cuites, s’il vous plaît.',
            ],
            explain: b('Share a concrete funny habit with « l’autre jour » + « j’ai réalisé que… ».', 'Racontez un réflexe amusant avec « l’autre jour » et « j’ai réalisé que… ».'),
          }],
          [0, 'Haha, sérieusement ? Le réflexe reste vraiment automatique !', 'Haha, seriously? The reflex stays so automatic!'],
          [1, {
            options: [
              'Complètement ! C’est là que j’ai compris à quel point ces alertes rythment nos journées.',
              'Non, le train entre en gare voie quatre.',
              'Oui, le mot de passe est tout en minuscules.',
            ],
            explain: b('Connect the funny slip to the broader takeaway with « C’est là que j’ai compris… ».', 'Reliez l’anecdote à une réflexion avec « C’est là que j’ai compris… ».'),
          }],
        ],
      ),
      pairs(
        P.match,
        [
          ['il m’est arrivé un truc', b('something happened to me', 'j’ai vécu une petite aventure')],
          ['au lieu de', b('instead of', 'à la place de')],
          ['couper le micro', b('to mute / disable the microphone', 'désactiver l’écoute du micro')],
          ['franchement', b('honestly / frankly', 'à vrai dire, sincèrement')],
          ['un réflexe automatique', b('an unconscious habit', 'geste fait sans réfléchir')],
        ],
      ),
      gap(
        P.complete,
        'L’autre jour, mon téléphone a mal compris ma demande, et c’est là que j’ai ___ qu’il fallait ___ la dictée vocale.',
        [['réalisé'], ['couper']],
        {
          choices: [
            ['réalisé', 'oublié', 'perdu'],
            ['couper', 'manger', 'vendre'],
          ],
          explain: b('c’est là que j’ai réalisé = that’s when I realised; couper = turn off / disable.', 'On réalise un problème puis on coupe (désactive) la fonction gênante.'),
        },
      ),
      trap(
        b('Usage note: réaliser que vs se rendre compte que', 'Précision : réaliser que et se rendre compte que'),
        b(
          'In everyday speech and French podcasts, **c’est là que j’ai réalisé que…** is super common, though formal style guides prefer **se rendre compte que** or **prendre conscience que** (since traditional French *réaliser* means “to build/achieve”). You’ll hear both constantly—know both!',
          'À l’oral et dans les balados, **c’est là que j’ai réalisé que…** est très fréquent. En contexte plus soigné ou écrit, préférez **se rendre compte que** ou **prendre conscience que** (car *réaliser* signifie d’abord « accomplir, concrétiser »).',
        ),
      ),
    ],
    [
      b('L’autre jour, il m’est arrivé un truc… flags a personal anecdote.', 'L’autre jour, il m’est arrivé un truc… annonce une anecdote vécue.'),
      b('C’est là que j’ai réalisé / compris que… delivers the lesson learned from the mishap.', 'C’est là que j’ai réalisé / compris que… livre la leçon tirée de l’histoire.'),
      b('ça ne m’étonne qu’à moitié expresses amused recognition rather than surprise.', 'ça ne m’étonne qu’à moitié exprime une surprise très relative, presque complice.'),
    ],
    [
      ['un truc dingue', b('something wild / crazy', 'fait très surprenant')],
      ['c’est là que j’ai réalisé', b('that’s when I realised', 'moment du déclic')],
      ['sérieusement ?', b('seriously?', 'vraiment ?')],
      ['ça ne m’étonne qu’à moitié', b('I’m only half-surprised', 'cela ne me surprend guère')],
      ['couper le micro', b('to mute / disable the mic', 'désactiver le microphone')],
    ],
  ),

  lesson(
    C,
    3,
    ['lifestyle-tech-podcasts-takeaways-outros', 'balados-bilans-conclusions'],
    b('Takeaways, wrap-ups & outros', 'Synthèses, bilans et fins d’épisode'),
    b('Distil a host’s core conclusion from casual wrap-ups like en gros and ce qu’il faut retenir.', 'Extraire la conclusion essentielle derrière en gros, ce qu’il faut retenir et les formules de fin.'),
    [
      b('Spot summary markers: en gros, en résumé, ce qu’il faut retenir', 'Repérer les marques de synthèse : en gros, en résumé, ce qu’il faut retenir'),
      b('Distinguish core advice from standard social calls-to-action (s’abonner, partager)', 'Séparer le message clé de l’appel final aux auditeurs (s’abonner, partager)'),
      b('Write a B1 podcast intro-to-takeaway mini-script with conversational flow', 'Rédiger un court script de balado B1 mêlant accroche, transition et bilan'),
    ],
    13,
    [
      card(
        b('Extracting the takeaway before the outro music', 'Repérer l’essentiel dans la conclusion'),
        b(
          'At the end of an episode, French podcasters signal the punchline clearly with **En gros** (basically / in short), **Si l’on devait résumer…** (if we had to sum up…), or **Ce qu’il faut retenir, c’est que…** (the takeaway is that…). Then come standard **outro cues**: **n’hésitez pas à vous abonner / laisser un avis** (don’t hesitate to subscribe / leave a review) and **on se retrouve…** (see you next…).',
          'En fin d’épisode, l’animateur condense l’idée forte avec **En gros**, **Si l’on devait résumer…** ou **Ce qu’il faut retenir, c’est que…**. Viennent ensuite les formules d’au revoir : **n’hésitez pas à vous abonner / partager** et **on se retrouve…**.',
        ),
        {
          ex: [
            ['En gros, moins d’outils donnent souvent de meilleurs résultats.', 'Basically, fewer tools often yield better results.'],
            ['N’hésitez pas à partager l’épisode s’il vous a plu !', 'Feel free to share the episode if you enjoyed it!'],
          ],
        },
      ),
      doc(
        PODCAST_OUTRO,
        b('What is the main takeaway of the episode about productivity apps?', 'Quelle est la conclusion principale de l’épisode sur les applis de productivité ?'),
        [
          b('Apps give an initial boost, but a simple paper list often proves more reliable.', 'Les applis donnent un élan au début, mais une simple liste sur papier reste souvent plus fiable.'),
          b('Listeners should pay for multiple productivity apps every Tuesday.', 'Il faut utiliser plusieurs applis payantes chaque mardi.'),
          b('Paper lists no longer work once you own a smartphone.', 'Le papier ne sert plus à rien dès qu’on a un téléphone.'),
          b('The podcast is ending permanently after this episode.', 'Le balado s’arrête définitivement après cet épisode.'),
        ],
        {
          explain: b('After « ce qu’il faut retenir », the host states « qu’une simple liste sur papier reste souvent plus fiable ».', 'Le bilan oppose l’effet de nouveauté des applis à la fiabilité durable du papier.'),
        },
      ),
      sort(
        b('Sort each line: Core episode takeaway or Outro / Call to action?', 'Classez : bilan de fond ou appel final aux auditeurs ?'),
        [b('Core takeaway', 'Bilan / Idée clé'), b('Outro / Call to action', 'Fin d’émission / Abonnement')],
        [
          ['Ce qu’il faut retenir, c’est de limiter les alertes.', 0],
          ['N’hésitez pas à vous abonner sur votre plateforme.', 1],
          ['En gros, la régularité compte plus que l’outil.', 0],
          ['On se retrouve la semaine prochaine !', 1],
          ['Si l’on devait résumer : simplifiez vos routines.', 0],
          ['Laissez-nous cinq étoiles si l’épisode vous a plu.', 1],
        ],
      ),
      mc(
        P.best,
        [
          'Elle va résumer simplement une idée complexe en quelques mots.',
          'Elle annonce une panne technique sur le micro du studio.',
          'Elle demande à l’invité d’écrire un long roman.',
          'Elle parle du poids d’un colis livré par erreur.',
        ],
        {
          fr: 'Après cinq minutes d’explications techniques, l’animatrice dit : « En gros, ça fonctionne comme un filtre intelligent. » Qu’annonce « en gros » ?',
          explain: b('en gros introduces a plain-language summary without technical jargon.', '« En gros » annonce une explication simplifiée, accessible à tous.'),
        },
      ),
      gap(
        P.complete,
        'Ce qu’il faut ___ de cet épisode, c’est que la simplicité gagne toujours ; ___ pas à laisser un commentaire !',
        [['retenir'], ['n’hésitez']],
        {
          choices: [
            ['retenir', 'oublier', 'fermer'],
            ['n’hésitez', 'mangez', 'partez'],
          ],
          explain: b('ce qu’il faut retenir = what to remember / take away; n’hésitez pas à = feel free to.', '« Ce qu’il faut retenir » introduit la leçon ; « n’hésitez pas à » invite à réagir.'),
        },
      ),
      ord(
        P.order,
        'Ce qu’il faut retenir, c’est la simplicité de l’outil.',
        {
          tr: 'What you should remember is the simplicity of the tool.',
          extra: ['abonner'],
          explain: b('Ce qu’il faut retenir + c’est + core idea.', 'Formule de synthèse : « Ce qu’il faut retenir, c’est… ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['en gros', b('basically / roughly speaking', 'en résumé simple')],
          ['ce qu’il faut retenir', b('the key takeaway', 'l’essentiel à garder en tête')],
          ['n’hésitez pas à', b('feel free to / don’t hesitate to', 'faites-le librement')],
          ['on se retrouve…', b('we’ll meet again / see you…', 'prochain rendez-vous à l’antenne')],
          ['laisser un avis', b('to leave a review / rating', 'donner une note ou un commentaire')],
        ],
      ),
      write(
        b('Write a B1 podcast intro & takeaway', 'Écrivez une courte chronique balado B1'),
        b('Write 45–70 words for a 30-second podcast clip on a tech or lifestyle habit: open with Aujourd’hui on se penche sur…, include a short personal note with d’ailleurs or l’autre jour, and finish with ce qu’il faut retenir and an outro line.', 'Écrivez 45 à 70 mots pour une courte chronique balado société ou tech : ouvrez avec Aujourd’hui on se penche sur…, glissez une brève remarque personnelle avec d’ailleurs ou l’autre jour, puis concluez avec ce qu’il faut retenir et une phrase d’au revoir.'),
        45,
        70,
        [
          b('Introduce the topic clearly with se pencher sur', 'Présenter le thème avec se pencher sur'),
          b('Add a natural aside or quick anecdote (d’ailleurs / l’autre jour)', 'Glisser un aparté ou une courte anecdote'),
          b('Deliver a crisp takeaway (ce qu’il faut retenir) and outro', 'Formuler le bilan (ce qu’il faut retenir) et la phrase de fin'),
        ],
        'Salut à tous ! Aujourd’hui, on se penche sur le bruit des bureaux ouverts. D’ailleurs, l’autre jour, j’ai essayé de travailler sans casque et j’ai tenu dix minutes ! En gros, ce qu’il faut retenir, c’est qu’aménager une vraie plage de calme améliore tout de suite la concentration. N’hésitez pas à partager vos astuces, on se retrouve jeudi prochain !',
      ),
    ],
    [
      b('en gros and ce qu’il faut retenir isolate the main lesson from long conversations.', 'en gros et ce qu’il faut retenir dégagent la leçon principale d’un épisode.'),
      b('n’hésitez pas à… and on se retrouve… signal standard outro calls-to-action.', 'n’hésitez pas à… et on se retrouve… annoncent la fin de l’épisode.'),
      b('Track topic -> aside -> return -> takeaway to follow any French podcast naturally.', 'Suivez le fil thème -> aparté -> retour -> bilan pour comprendre sans effort.'),
    ],
    [
      ['en gros', b('basically / in short', 'en résumé simple')],
      ['ce qu’il faut retenir', b('the main takeaway', 'l’idée essentielle à garder')],
      ['n’hésitez pas à', b('feel free to', 'faites-le sans hésiter')],
      ['on se retrouve', b('see you next time', 'rendez-vous au prochain épisode')],
      ['un avis', b('a listener review', 'commentaire sur l’émission')],
    ],
  ),
];

export default lessons;

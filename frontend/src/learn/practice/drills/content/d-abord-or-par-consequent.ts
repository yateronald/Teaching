// B2 vocabulary, a workshop: the words that link ideas, around the midday cannon of Nice.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'd-abord-or-par-consequent',
  memo: {
    title: b('Each linking word makes a promise', 'Chaque mot de liaison fait une promesse'),
    body: b(
      'When you read **néanmoins**, you expect an opposition. After **par conséquent**, a result. Choose the word that keeps its promise.\n\n**Or** is not the English « or ». It brings in a fact that changes the situation: il veut dormir ; **or**, à midi, un canon tonne.\n\n**D’ailleurs** adds a proof in passing. **Par ailleurs** opens a new point.\n\n**En effet** confirms or explains. **En fait** corrects a wrong idea.\n\n**En revanche** sets two things side by side: il déteste le bruit ; en revanche, il aime la foule.',
      'Quand on lit **néanmoins**, on attend une opposition. Après **par conséquent**, un résultat. Choisissez le mot qui tient sa promesse.\n\n**Or** apporte un fait nouveau qui change la situation : il veut dormir ; **or**, à midi, un canon tonne. Ne le confondez pas avec **ou**, qui propose un choix.\n\n**D’ailleurs** ajoute une preuve en passant. **Par ailleurs** ouvre un nouveau point.\n\n**En effet** confirme ou explique. **En fait** corrige une idée fausse.\n\n**En revanche** compare deux choses : il déteste le bruit ; en revanche, il aime la foule.',
    ),
    table: {
      head: [b('To…', 'Pour…'), b('Use', 'Utilisez')],
      rows: [
        [b('begin', 'commencer'), 'd’abord, tout d’abord'],
        [b('add an idea', 'ajouter une idée'), 'en outre, de plus, de surcroît, par ailleurs'],
        [b('oppose', 'opposer'), 'néanmoins, toutefois, cependant, pourtant'],
        [b('give a result', 'donner un résultat'), 'par conséquent, c’est pourquoi, ainsi'],
        [b('sum up', 'résumer'), 'bref, en somme, en un mot'],
      ],
    },
    examples: [
      { fr: 'Le train est à 8 h. **Or**, il est déjà 8 h 05.', note: b('The second fact changes everything.', 'Le deuxième fait change tout.') },
      { fr: 'Elle cuisine bien. **D’ailleurs**, ses voisins s’invitent souvent.', note: b('A proof of what has just been said.', 'Une preuve de ce qu’on vient de dire.') },
      { fr: '**Certes**, c’est cher, **mais** c’est solide.', note: b('You admit a point, then you answer it.', 'On reconnaît un point, puis on y répond.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('In Nice, by tradition, a cannon shot marks noon. The whole district is about to argue about it: sort the tools of the debate.', 'À Nice, la tradition veut qu’un coup de canon retentisse à midi. Tout un quartier va en débattre : rangez d’abord les outils de la discussion.'),
      buckets: [b('to add', 'ajouter'), b('to oppose', 'opposer'), b('to give a result', 'donner un résultat'), b('to sum up', 'résumer')],
      items: [
        { text: 'en outre', bucket: 0 },
        { text: 'de plus', bucket: 0 },
        { text: 'de surcroît', bucket: 0 },
        { text: 'néanmoins', bucket: 1 },
        { text: 'toutefois', bucket: 1 },
        { text: 'cependant', bucket: 1 },
        { text: 'par conséquent', bucket: 2 },
        { text: 'c’est pourquoi', bucket: 2 },
        { text: 'de ce fait', bucket: 2 },
        { text: 'bref', bucket: 3 },
        { text: 'en somme', bucket: 3 },
        { text: 'en un mot', bucket: 3 },
      ],
      explain: b('**Néanmoins**, **toutefois** and **cependant** all oppose, like mais, but they sound more careful. **De surcroît** is the most formal way to add.', '**Néanmoins**, **toutefois** et **cependant** opposent, comme mais, dans un style plus soigné. **De surcroît** est la façon la plus soutenue d’ajouter une idée.'),
      learn: b('Mind the place: **or** and **c’est pourquoi** open the clause. **Donc**, **toutefois** and **néanmoins** can also follow the verb: je reste **néanmoins** calme.', 'Question de place : **or** et **c’est pourquoi** se mettent en tête. **Donc**, **toutefois** et **néanmoins** peuvent aussi suivre le verbe : je reste **néanmoins** calme.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Casimir works at night, so he sleeps in the daytime. He writes to the town hall. Choose the right links.', 'Casimir travaille la nuit : il dort donc le jour. Il écrit à la mairie. Choisissez les bons mots de liaison.'),
      text: 'Madame, Monsieur,\n\nJe suis infirmier de nuit et je me couche à huit heures du matin. ___, chaque jour à midi, un coup de canon me réveille en sursaut.\n\nJ’ai ___ essayé les bouchons d’oreilles, puis un casque antibruit. Rien n’y fait. ___, ma fille de deux ans pleure à chaque détonation.\n\nJe n’ai rien contre les traditions : je participe ___ à toutes les fêtes du quartier. Je ne demande pas la fin du canon ; je souhaite, ___, que l’on en réduise le bruit.\n\nPlus de quarante voisins pensent comme moi. ___, je vous prie d’organiser une réunion.\n\nCasimir Olmi',
      gaps: [
        { a: 'Or', o: ['Or', 'C’est pourquoi', 'Autrement dit'], why: b('He sleeps in the morning, and here comes the fact that spoils everything: **or**.', 'Il dort le matin, et voici le fait qui gâche tout : **or**.') },
        { a: 'd’abord', o: ['d’abord', 'en dernier lieu', 'au contraire'], why: b('**D’abord** announces a first step, and **puis** brings the second one. After en dernier lieu, nothing more comes.', '**D’abord** annonce une première étape, et **puis** amène la deuxième. Après en dernier lieu, plus rien ne vient.') },
        { a: 'En outre', o: ['En outre', 'En somme', 'Néanmoins'], why: b('He adds a second problem: **en outre**, or de plus.', 'Il ajoute un deuxième problème : **en outre**, ou de plus.') },
        { a: 'd’ailleurs', o: ['d’ailleurs', 'toutefois', 'en somme'], why: b('The parties are the proof that he likes traditions: **d’ailleurs**.', 'Les fêtes sont la preuve qu’il aime les traditions : **d’ailleurs**.') },
        { a: 'en revanche', o: ['en revanche', 'de même', 'à savoir'], why: b('What he does not ask, then what he asks: **en revanche** compares the two.', 'Ce qu’il ne demande pas, puis ce qu’il demande : **en revanche** oppose les deux.') },
        { a: 'Par conséquent', o: ['Par conséquent', 'Au contraire', 'Pourtant'], why: b('Forty neighbours agree; the result is his request: **par conséquent**.', 'Quarante voisins sont d’accord ; sa demande en est le résultat : **par conséquent**.') },
      ],
      learn: b('**Or** is the middle step of a reasoning: il dort le jour ; **or**, le canon tonne à midi ; **donc**, il dort mal. Fact, new fact, result.', '**Or** est au milieu du raisonnement : il dort le jour ; **or**, le canon tonne à midi ; **donc**, il dort mal. Un fait, un fait nouveau, un résultat.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Two false twins, and the whole district mixes them up. En effet or en fait?', 'Deux faux jumeaux, et tout le quartier les confond. En effet ou en fait ?'),
      choices: [b('en effet', 'en effet'), b('en fait', 'en fait')],
      items: [
        { fr: 'Je le croyais italien ; ___, il est corse.', a: 1, why: b('A wrong idea is corrected: **en fait**.', 'On corrige une idée fausse : **en fait**.') },
        { fr: 'On m’avait dit que la porte serait fermée, et elle était ___ fermée.', a: 0, why: b('The door confirms what was said: **en effet**.', 'La porte confirme ce qui avait été dit : **en effet**.') },
        { fr: 'Il se dit médecin ; ___, il vend des tapis.', a: 1 },
        { fr: 'Je croyais avoir perdu mes clés ; ___, elles étaient dans ma poche.', a: 1 },
        { fr: 'Comme vous le dites, ce quartier est ___ très bruyant.', a: 0, why: b('The speaker agrees and confirms: **en effet**.', 'On est d’accord et on confirme : **en effet**.') },
        { fr: 'La radio avait annoncé de la pluie, et il a ___ plu toute la nuit.', a: 0 },
        { fr: 'Il a l’air sévère, mais ___, c’est un tendre.', a: 1, why: b('**Mais** prepares a correction: **en fait**.', '**Mais** prépare une correction : **en fait**.') },
        { fr: 'Comme prévu, le musée est ___ fermé le mardi.', a: 0 },
        { fr: 'Tout le monde la croit fâchée ; ___, elle est seulement fatiguée.', a: 1, why: b('People think one thing, the truth is another: **en fait**.', 'On croit une chose, la réalité est autre : **en fait**.') },
        { fr: 'Oui, vous avez bien lu : l’entrée est ___ gratuite.', a: 0 },
      ],
      learn: b('Test: if « en réalité » fits, write **en fait**. If « c’est vrai » or « car » fits, write **en effet**.', 'Un test : si « en réalité » convient, écrivez **en fait**. Si « c’est vrai » ou « car » convient, écrivez **en effet**.'),
    },
    {
      kind: 'rank', prompt: b('Octavie Hamel, a retired teacher, defends the cannon. Put her speech back in order: the first words show the way.', 'Octavie Hamel, institutrice à la retraite, défend le canon. Remettez son discours dans l’ordre : les premiers mots montrent le chemin.'),
      ends: [b('The first sentence', 'La première phrase'), b('The last sentence', 'La dernière phrase')],
      items: [
        { fr: 'On nous demande de faire taire le canon de midi.', tr: 'We are asked to silence the midday cannon.' },
        { fr: 'Certes, il fait du bruit.', tr: 'Admittedly, it is noisy.' },
        { fr: 'Néanmoins, ce bruit ne dure qu’une seconde.', tr: 'Nevertheless, this noise lasts only a second.' },
        { fr: 'En outre, il annonce le déjeuner depuis plus d’un siècle.', tr: 'Moreover, it has announced lunch for more than a century.' },
        { fr: 'Par conséquent, je propose de le garder.', tr: 'Consequently, I suggest that we keep it.' },
      ],
      why: b('**Certes** admits the problem, **néanmoins** answers it, **en outre** adds an argument, **par conséquent** concludes.', '**Certes** reconnaît le problème, **néanmoins** y répond, **en outre** ajoute un argument, **par conséquent** conclut.'),
      learn: b('**Certes… néanmoins**, or **certes… mais**: admit a point first, and people will listen to your answer.', '**Certes… néanmoins**, ou **certes… mais** : reconnaissez d’abord un point à l’autre, il écoutera mieux votre réponse.'),
    },
    {
      kind: 'talk', who: 'Octavie', prompt: b('The meeting begins, and Octavie attacks. Answer for Casimir: the right link makes the right argument.', 'La réunion commence, et Octavie attaque. Répondez à la place de Casimir : le bon mot de liaison fait le bon argument.'),
      scene: b('Casimir stays calm. He has facts, and a memory that will surprise her.', 'Casimir reste calme. Il a des faits, et un souvenir qui va la surprendre.'),
      turns: [
        { them: 'Voyons, Monsieur, ce canon ne dérange personne !' },
        { say: ['C’est inexact. En effet, quarante voisins ont signé ma lettre.', 'C’est inexact. Sinon, quarante voisins ont signé ma lettre.', 'C’est inexact. Toutefois, quarante voisins ont signé ma lettre.'], why: b('The forty names explain why she is wrong: **en effet**.', 'Les quarante signatures expliquent pourquoi elle se trompe : **en effet**.') },
        { them: 'Fermez donc vos volets, et dormez !' },
        { say: ['Je les ferme ; néanmoins, le mur tremble.', 'Je les ferme ; par conséquent, le mur tremble.', 'Je les ferme ; en somme, le mur tremble.'], why: b('The shutters are closed, but the problem remains: an opposition, **néanmoins**.', 'Les volets sont fermés, mais le problème reste : une opposition, **néanmoins**.') },
        { them: 'De toute façon, vous n’êtes pas d’ici.' },
        { say: ['Je suis né dans cette rue. D’ailleurs, vous m’avez appris à lire !', 'Je suis né dans cette rue. En revanche, vous m’avez appris à lire !', 'Je suis né dans cette rue. Néanmoins, vous m’avez appris à lire !'], why: b('A proof given in passing: **d’ailleurs**. There is no opposition here.', 'Une preuve donnée en passant : **d’ailleurs**. Il n’y a ici aucune opposition.') },
        { them: 'Casimir ? Le petit Casimir Olmi ? Ça alors ! Et que proposes-tu ?' },
        { say: ['Un bruit moins fort. Ainsi, tout le monde serait content.', 'Un bruit moins fort. Or, tout le monde serait content.', 'Un bruit moins fort. Sinon, tout le monde serait content.'], why: b('**Ainsi** gives the result of his idea.', '**Ainsi** donne le résultat de sa proposition.') },
      ],
      learn: b('**D’ailleurs** backs up what you have just said. **Par ailleurs** moves on to something else: in a letter, it often opens a new paragraph.', '**D’ailleurs** renforce ce qu’on vient de dire. **Par ailleurs** passe à autre chose : dans une lettre, il ouvre souvent un nouveau paragraphe.'),
    },
    {
      kind: 'rewrite', prompt: b('Write the sentence again with the linking word in brackets.', 'Réécrivez la phrase avec le mot de liaison entre parenthèses.'),
      rounds: [
        { from: '**Comme** il pleuvait, la réunion a été annulée. (par conséquent)', start: 'Il pleuvait ;', answers: ['par conséquent, la réunion a été annulée', 'la réunion a par conséquent été annulée', 'la réunion, par conséquent, a été annulée', 'la réunion a été par conséquent annulée', 'la réunion a été annulée par conséquent'], why: b('**Comme** gives the cause, **par conséquent** gives the result.', '**Comme** introduit la cause, **par conséquent** introduit le résultat.') },
        { from: '**Malgré** la pluie, ils sont sortis. (néanmoins)', start: 'Il pleuvait ;', answers: ['néanmoins, ils sont sortis', 'ils sont néanmoins sortis', 'ils sont sortis néanmoins'], why: b('**Malgré** is followed by a noun, **néanmoins** links two sentences.', '**Malgré** est suivi d’un nom, **néanmoins** relie deux phrases.') },
        { from: 'Elle ne viendra pas, **parce qu’**elle travaille. (en effet)', start: 'Elle ne viendra pas ;', answers: ['en effet, elle travaille', 'elle travaille en effet', 'elle travaille, en effet'], why: b('**En effet** gives the reason after a pause.', '**En effet** donne la raison après une pause.') },
      ],
      learn: b('**Parce que** joins two parts of one sentence. **En effet** needs a stronger stop before it: a full stop, a colon or a semicolon.', '**Parce que** relie deux parties d’une même phrase. **En effet** demande avant lui une vraie pause : un point, deux points ou un point-virgule.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('How did it end? Complete the report of the meeting. Two expressions are not needed.', 'Comment cela s’est-il terminé ? Complétez le compte rendu de la réunion. Deux expressions sont en trop.'),
      text: 'Compte rendu de la réunion du 12 mai\n\n___, M. Olmi a lu sa lettre, puis Mme Hamel a défendu la tradition. Le débat a duré deux heures ; ___, le dîner a commencé en retard.\n\nLes deux voisins semblaient ne jamais pouvoir s’entendre. ___, l’homme qui tire le canon, resté muet jusque-là, a pris la parole : il pouvait réduire la charge de moitié.\n\nIl a posé une seule condition, ___ un café offert chaque matin.\n\n___ Mme Hamel, elle a invité M. Olmi à déjeuner, à midi précis.\n\n___, tout le monde est reparti content.',
      bank: ['Faute de', 'à moins que'],
      gaps: [
        { a: 'Tout d’abord', why: b('**Tout d’abord** opens the report, and puis continues it.', '**Tout d’abord** ouvre le compte rendu, et puis le continue.') },
        { a: 'par conséquent', why: b('Two hours of talking, so a late dinner: a result, **par conséquent**.', 'Deux heures de débat, donc un dîner en retard : un résultat, **par conséquent**.') },
        { a: 'Or', why: b('A new fact changes the situation: **or**.', 'Un fait nouveau change la situation : **or**.') },
        { a: 'à savoir', why: b('**À savoir**: namely. It says exactly what has just been announced.', '**À savoir** donne le détail exact de ce qu’on vient d’annoncer.') },
        { a: 'Quant à', why: b('**Quant à** Mme Hamel: as for her. The report turns to another person.', '**Quant à** Mme Hamel : en ce qui la concerne. On passe à une autre personne.') },
        { a: 'Bref', why: b('One short sentence to sum up: **bref**.', 'Une phrase courte pour résumer : **bref**.') },
      ],
      learn: b('**Quant à** ends with a t, and à changes as usual: quant **au** bruit, quant **aux** voisins. Quand, with a d, is about time.', '**Quant à** s’écrit avec un t, et le à se transforme : quant **au** bruit, quant **aux** voisins. Quand, avec un d, parle du temps.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Pour ce poste, il faut savoir conduire. ___, Karim n’a jamais appris : sa candidature sera refusée.', options: ['Or', 'Donc', 'En outre', 'Ainsi'], point: b('Or: the fact that changes everything', 'Or : le fait qui change tout'), why: b('The job does not explain why Karim cannot drive: no result here, but a new fact that changes the situation, **or**.', 'Le poste n’explique pas pourquoi Karim ne conduit pas : ce n’est pas un résultat, mais un fait nouveau qui change la situation, **or**.') },
      { task: 'same', level: 'B2', fr: 'Ce professeur est exigeant ; **néanmoins**, ses élèves l’adorent.', options: ['pourtant', 'en outre', 'par conséquent', 'en somme'], point: b('Opposing two ideas', 'Opposer deux idées'), why: b('**Néanmoins**, pourtant, cependant, toutefois: four ways to oppose.', '**Néanmoins**, pourtant, cependant, toutefois : quatre façons d’opposer.') },
      { task: 'gap', level: 'B2', fr: 'La candidate parle trois langues. ___, elle a dix ans d’expérience : c’est un profil rare.', options: ['En outre', 'En revanche', 'Toutefois', 'Pourtant'], point: b('Adding an idea', 'Ajouter une idée'), why: b('Two good points add up: **en outre**.', 'Deux qualités s’additionnent : **en outre**.') },
      { task: 'same', level: 'B2', fr: 'Le vol a été annulé ; **de ce fait**, nous avons dormi à l’aéroport.', options: ['par conséquent', 'au contraire', 'par ailleurs', 'toutefois'], point: b('Giving a result', 'Donner un résultat'), why: b('**De ce fait**, par conséquent: because of that.', '**De ce fait**, par conséquent : à cause de cela.') },
      { task: 'situation', level: 'B2', fr: 'Vous avez longuement expliqué vos raisons. Vous résumez en une phrase :', options: ['Bref, je ne signerai pas ce contrat.', 'Or, je ne signerai pas ce contrat.', 'D’ailleurs, je ne signerai pas ce contrat.', 'En revanche, je ne signerai pas ce contrat.'], point: b('Summing up', 'Résumer'), why: b('**Bref** says it all in a few words. In conversation, it can also cut a story short.', '**Bref** dit l’essentiel en peu de mots. À l’oral, il sert aussi à couper court à une longue histoire.') },
      { task: 'error', level: 'B2', fr: '[[Quand à mon frère,]] [[il a préféré]] [[rester à la maison]] [[avec un bon livre]].', answer: 0, fix: 'Quant à mon frère,', point: b('Quant à, with a t', 'Quant à, avec un t'), why: b('As for my brother: **quant à** mon frère. Quand is about time.', 'En ce qui concerne mon frère : **quant à** mon frère. Quand parle du temps.') },
    ],
  },
};

export default drill;

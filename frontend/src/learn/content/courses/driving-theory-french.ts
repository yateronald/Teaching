import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'You can know how to drive and still fail the French theory test because of a small word: « sauf », « ne… que », « à condition de ». This course teaches the French of the questions of the code de la route: the verbs of obligation and permission, road words, negations, conditions, and questions with several right answers. It is a language course. It does not replace a driving school or an up-to-date book of rules. The organisation of the test was checked in December 2026 on service-public.gouv.fr: check it again before you book.',
    'On peut savoir conduire et rater l’examen du code à cause d’un petit mot : « sauf », « ne… que », « à condition de ». Ce cours enseigne le français des questions du code de la route : les verbes de l’obligation et de la permission, les mots de la route, les négations, les conditions et les questions à plusieurs bonnes réponses. C’est un cours de langue. Il ne remplace ni une auto-école ni un livre de code à jour. L’organisation de l’examen a été vérifiée en décembre 2026 sur service-public.gouv.fr : vérifiez-la de nouveau avant de réserver.',
  ),
  outcomes: [
    b('See at once if a question asks what you must do or what you may do', 'Voir tout de suite si la question parle d’une obligation ou d’une permission'),
    b('Understand negations and exceptions without translating', 'Comprendre les négations et les exceptions sans traduire'),
    b('Judge each proposal separately when several answers are right', 'Juger chaque proposition séparément quand plusieurs réponses sont bonnes'),
    b('Explain a mistake to a driving instructor', 'Expliquer une erreur à un moniteur d’auto-école'),
  ],
};

const C = 'driving-theory-french';
export default [
  lesson(C, 1, ['how-the-questions-are-written', 'comment-les-questions-sont-ecrites'],
    b('How the questions are written', 'Comment les questions sont écrites'),
    b('Understand the verb of the question and the words of the road.', 'Comprendre le verbe de la question et les mots de la route.'),
    [b('Know the test in a few figures', 'Connaître l’examen en quelques chiffres'), b('Tell « je peux » from « je dois »', 'Distinguer « je peux » et « je dois »'), b('Name the parts of the road', 'Nommer les parties de la route')],
    13,
    [
      exam(b('The test in a few lines', 'L’examen en quelques lignes'), b('Checked in December 2026 on service-public.gouv.fr, jeunes.gouv.fr and demarche.numerique.gouv.fr. The rules of the road themselves are learned with a driving school or an up-to-date book.', 'Vérifié en décembre 2026 sur service-public.gouv.fr, jeunes.gouv.fr et demarche.numerique.gouv.fr. Les règles de la route s’apprennent avec une auto-école ou un livre à jour.'), {
        points: [
          b('**40 questions** with several proposals. You need at least **35 right answers**.', '**40 questions** avec plusieurs propositions. Il faut au moins **35 bonnes réponses**.'),
          b('When more than one answer is expected, **the screen says so**.', 'Quand il faut plus d’une réponse, **l’écran l’indique**.'),
          b('It costs **30 €** each time. Bring your appointment letter and an identity document. The result is valid for **5 years**.', 'L’examen coûte **30 €** à chaque passage. Apportez votre convocation et une pièce d’identité. Le résultat est valable **5 ans**.'),
          b('Candidates who do not understand and read French, **and who said so when they registered**, can ask the State services of their department for a special session. A court-registered translator helps them, **at their own expense**.', 'Les candidats qui ne comprennent pas et ne lisent pas le français, **et qui l’ont déclaré à l’inscription**, peuvent demander une séance spéciale aux services de l’État de leur département. Un traducteur expert auprès du tribunal les aide, **à leurs frais**.'),
        ],
      }),
      card(b('Read the verb first', 'Lisez d’abord le verbe'), b('**Je peux** = I am allowed to, but I may also choose not to. **Je dois** = I have no choice. **Il est interdit de** = no. **Il est conseillé de** = it is a good idea, not a rule.', '**Je peux** = c’est permis, mais je peux aussi ne pas le faire. **Je dois** = je n’ai pas le choix. **Il est interdit de** = non. **Il est conseillé de** = c’est une bonne idée, pas une règle.'), {
        ex: [
          ['Dans cette situation, je peux dépasser.', 'In this situation, I may overtake.'],
          ['Au stop, je dois marquer l’arrêt.', 'At the stop sign, I must come to a stop.'],
          ['Il est interdit de faire demi-tour.', 'It is forbidden to make a U-turn.'],
          ['Il est conseillé de faire une pause.', 'It is advisable to take a break.'],
        ],
      }),
      sort(b('Obligation, permission or prohibition?', 'Obligation, permission ou interdiction ?'), [b('obligation', 'obligation'), b('permission', 'permission'), b('prohibition', 'interdiction')], [
        ['Je suis tenu de m’arrêter.', 0],
        ['J’ai le droit de tourner à gauche.', 1],
        ['Il est défendu de klaxonner.', 2],
        ['Il faut attacher sa ceinture.', 0],
        ['Le demi-tour est autorisé.', 1],
        ['Je n’ai pas le droit de stationner.', 2],
      ]),
      pairs(b('Match each road word with its meaning.', 'Associez chaque mot de la route à son sens.'), [
        ['la chaussée', b('the part where vehicles drive', 'la partie où roulent les véhicules')],
        ['une voie', b('a lane: room for one line of cars', 'une bande pour une seule file de voitures')],
        ['le trottoir', b('the pavement, for pedestrians', 'le bord de la rue, pour les piétons')],
        ['un carrefour', b('a place where roads meet', 'l’endroit où des routes se croisent')],
        ['un usager', b('any person who uses the road', 'toute personne qui utilise la route')],
      ]),
      hear('Vous arrivez à un carrefour sans panneau et sans feu. Une camionnette arrive à votre droite. À votre gauche, un cycliste attend. Vous voulez continuer tout droit. À qui devez-vous céder le passage ?', b('What is the right answer?', 'Quelle est la bonne réponse ?'), [
        b('To the van', 'À la camionnette'),
        b('To the cyclist', 'Au cycliste'),
        b('To both vehicles', 'Aux deux véhicules'),
        b('To nobody', 'À personne'),
      ], { voice: 'f', explain: b('« Céder le passage » = to let someone go first. With no sign and no light, the vehicle on your right goes first.', '« Céder le passage » = laisser passer. Sans panneau et sans feu, le véhicule qui vient de droite passe en premier.') }),
      mc(b('What does this sentence mean?', 'Que veut dire cette phrase ?'), [
        b('I may overtake if it is safe', 'Je peux dépasser si c’est sans danger'),
        b('I must overtake at once', 'Je dois dépasser tout de suite'),
        b('I must stay behind the car', 'Je dois rester derrière la voiture'),
        b('Another car may overtake me', 'Une autre voiture peut me dépasser'),
      ], { fr: 'Le marquage au sol me permet de dépasser.', explain: b('« Permettre de » gives a permission, never an obligation. The subject of « dépasser » is me.', '« Permettre de » donne une permission, jamais une obligation. C’est moi qui dépasse.') }),
      gap(P.completeText, 'Au stop, je ___ m’arrêter, même s’il n’y a personne. Ensuite, si la route est libre, je ___ passer. Il est interdit ___ s’arrêter au milieu du carrefour.', ['dois', 'peux', 'de'], {
        choices: [['dois', 'peux', 'veux'], ['peux', 'suis', 'fais'], ['de', 'à', 'pour']],
        tr: 'At the stop sign, I must stop, even if there is nobody. Then, if the road is clear, I may go. It is forbidden to stop in the middle of the junction.',
      }),
      card(b('One word, two meanings', 'Un mot, deux sens'), b('**Le feu** can be the traffic light. **Les feux** can also be the lights of your car. **La voie** is a lane, but « la voie est libre » means that nothing is in your way.', '**Le feu**, c’est le feu tricolore. **Les feux**, ce sont aussi les lumières de votre voiture. **La voie** est une bande de la route, mais « la voie est libre » veut dire que rien ne vous empêche de passer.'), {
        ex: [
          ['Le feu passe au rouge.', 'The light turns red.'],
          ['J’allume mes feux de croisement.', 'I switch on my dipped headlights.'],
          ['Je roule sur la voie de droite.', 'I drive in the right-hand lane.'],
        ],
      }),
      ord(P.order, 'À ce carrefour, je dois céder le passage aux piétons.', { tr: 'At this junction, I must give way to pedestrians.' }),
      say('À ce carrefour, je dois céder le passage au véhicule qui vient de droite.', 'At this junction, I must give way to the vehicle coming from the right.'),
    ],
    [
      b('Je peux = allowed. Je dois = no choice.', 'Je peux = permis. Je dois = pas le choix.'),
      b('être tenu de, il faut, obligatoire: three ways to say « je dois ».', 'être tenu de, il faut, obligatoire : trois façons de dire « je dois ».'),
      b('Céder le passage = to let someone go first.', 'Céder le passage = laisser passer.'),
    ],
    [['céder le passage', b('to give way', 'laisser passer')], ['dépasser', b('to overtake', 'passer devant un véhicule plus lent')], ['marquer l’arrêt', b('to come to a complete stop', 's’arrêter complètement')], ['être tenu de', b('to be required to', 'être obligé de')], ['un usager', b('a road user', 'personne qui utilise la route')]],
  ),

  lesson(C, 2, ['negations-and-conditions', 'negations-et-conditions'],
    b('Negations and conditions', 'Les négations et les conditions'),
    b('Catch the small words that make an answer wrong.', 'Repérer les petits mots qui rendent une réponse fausse.'),
    [b('Understand « ne… que » and « ne… plus »', 'Comprendre « ne… que » et « ne… plus »'), b('Read a double negative', 'Lire une double négation'), b('Follow an exception', 'Suivre une exception')],
    13,
    [
      card(b('Five negations to know', 'Cinq négations à connaître'), b('The most dangerous one is **ne… que**: it looks like a negation, but it means « only ».', 'La plus dangereuse est **ne… que** : elle ressemble à une négation, mais elle veut dire « seulement ».'), {
        ex: [
          ['Cette voie n’est ouverte qu’aux bus.', 'This lane is open to buses only.'],
          ['Je ne peux plus dépasser.', 'I may no longer overtake.'],
          ['Aucun véhicule ne peut entrer.', 'No vehicle may enter.'],
          ['Je ne dois ni m’arrêter ni stationner.', 'I must neither stop nor park.'],
          ['Je tourne sans gêner les piétons.', 'I turn without getting in the way of pedestrians.'],
        ],
      }),
      mc(b('You are driving your own car. Can you use this lane?', 'Vous conduisez votre voiture personnelle. Pouvez-vous prendre cette voie ?'), [
        b('No, it is only for buses and taxis', 'Non, elle est réservée aux bus et aux taxis'),
        b('Yes, buses and taxis are forbidden there', 'Oui, les bus et les taxis y sont interdits'),
        b('No, it is closed to every kind of vehicle', 'Non, elle est fermée à tous les véhicules'),
        b('Yes, unless a bus or a taxi is coming', 'Oui, sauf si un bus ou un taxi arrive'),
      ], { fr: 'La voie de droite n’est accessible qu’aux bus et aux taxis.', explain: b('« Ne… que » = only. To check, replace it with « seulement »: accessible seulement aux bus et aux taxis.', '« Ne… que » = seulement. Pour vérifier, remplacez par « seulement » : accessible seulement aux bus et aux taxis.') }),
      trap(b('Two negatives make a yes', 'Deux négations font un oui'), b('« Il **n’est pas interdit** de tourner » = you may turn. Do not mix this up with a single negation: « Il **n’est pas obligatoire** de s’arrêter » = you may stop, but you do not have to. Read slowly, then say the sentence in a simple form.', '« Il **n’est pas interdit** de tourner » = on peut tourner. Ne confondez pas avec une seule négation : « Il **n’est pas obligatoire** de s’arrêter » = on peut s’arrêter, mais on n’est pas obligé de le faire. Lisez lentement, puis dites la phrase plus simplement.'), {
        ex: [
          ['Il n’est pas interdit de tourner ici.', 'It is not forbidden to turn here.'],
          ['Rien ne m’empêche de continuer.', 'Nothing prevents me from going on.'],
        ],
      }),
      sort(b('In the end, is it allowed?', 'Finalement, est-ce permis ?'), [b('allowed', 'permis'), b('not allowed', 'pas permis')], [
        ['Rien n’interdit de tourner à droite.', 0],
        ['Il n’est plus possible de dépasser.', 1],
        ['Le stationnement n’est pas interdit.', 0],
        ['Aucun arrêt n’est toléré.', 1],
        ['Rien ne m’empêche de passer.', 0],
        ['On ne peut ni s’arrêter ni stationner.', 1],
      ]),
      card(b('« Oui, mais… »: the conditions', '« Oui, mais… » : les conditions'), b('Many answers are right **on one condition**. Find the word that opens the condition.', 'Beaucoup de réponses sont bonnes **à une condition**. Cherchez le mot qui ouvre la condition.'), {
        ex: [
          ['Je peux tourner, sauf si un piéton traverse.', 'I may turn, unless a pedestrian is crossing.'],
          ['Je peux dépasser, à condition d’avoir assez de place.', 'I may overtake, provided I have enough room.'],
          ['En cas de pluie, je réduis ma vitesse.', 'If it rains, I reduce my speed.'],
          ['Tant que le feu est rouge, je reste derrière la ligne.', 'As long as the light is red, I stay behind the line.'],
        ],
      }),
      gap(P.completeText, '___ le feu est rouge, j’attends. ___ il passe au vert, je peux repartir, ___ si le carrefour est bloqué.', ['Tant que', 'Quand', 'sauf'], {
        choices: [['Tant que', 'Avant de', 'À moins de'], ['Quand', 'Pendant', 'Malgré'], ['sauf', 'comme', 'donc']],
        tr: 'As long as the light is red, I wait. When it turns green, I may go, unless the junction is blocked.',
        explain: b('« Tant que » = during all that time. « Sauf si » opens an exception.', '« Tant que » = pendant tout ce temps. « Sauf si » ouvre une exception.'),
      }),
      hear('Dans cette rue, le stationnement est gratuit et autorisé des deux côtés, sauf le mardi matin, de sept heures à treize heures, à cause du marché. Les véhicules qui restent là pendant le marché sont emmenés à la fourrière.', b('It is Tuesday, 10 a.m. Can you leave your car here?', 'Nous sommes mardi, il est dix heures. Pouvez-vous laisser votre voiture ici ?'), [
        b('No, because of the market', 'Non, à cause du marché'),
        b('Yes, but on one side only', 'Oui, mais d’un seul côté'),
        b('Yes, if you pay for it', 'Oui, si vous payez'),
        b('No, it is never allowed', 'Non, ce n’est jamais permis'),
      ], { voice: 'm', explain: b('First the rule (allowed on both sides), then the exception with « sauf ». The question is often about the exception.', 'D’abord la règle (permis des deux côtés), puis l’exception avec « sauf ». La question porte souvent sur l’exception.') }),
      doc({ look: 'notice', title: b('A sign in town', 'Un panneau en ville'), text: 'STATIONNEMENT À DURÉE LIMITÉE\n\nDu lundi au samedi, de 9 h à 19 h\nDurée maximale : 1 h 30\nDisque obligatoire\n\nSauf dimanches et jours fériés' },
        b('It is Saturday, 2 p.m. You need one hour. What must you do?', 'Nous sommes samedi, il est 14 h. Vous avez besoin d’une heure. Que devez-vous faire ?'), [
          b('Display your parking disc', 'Mettre votre disque bien en vue'),
          b('Buy a ticket for one hour', 'Acheter un ticket pour une heure'),
          b('Nothing, there is no limit at weekends', 'Rien, il n’y a pas de limite le week-end'),
          b('Look for another place to park', 'Chercher une autre place'),
        ], { explain: b('Saturday is in « du lundi au samedi ». Only Sundays and public holidays are exceptions.', 'Le samedi est compris dans « du lundi au samedi ». Seuls les dimanches et les jours fériés sont des exceptions.') }),
      mc(b('What does this sentence mean?', 'Que veut dire cette phrase ?'), [
        b('I overtake only if I can see well', 'Je dépasse seulement si je vois bien'),
        b('I never overtake, even if I can see well', 'Je ne dépasse jamais, même si je vois bien'),
        b('I overtake even if I cannot see well', 'Je dépasse même si je ne vois pas bien'),
        b('I overtake less when I can see well', 'Je dépasse moins quand je vois bien'),
      ], { fr: 'Je ne dépasse pas, à moins d’avoir une bonne visibilité.', explain: b('« À moins de » = except if. It has nothing to do with « moins » (less).', '« À moins de » = sauf si. Cela n’a rien à voir avec la quantité.') }),
      ord(P.order, 'Je peux tourner à droite, sauf si un piéton traverse.', { tr: 'I may turn right, unless a pedestrian is crossing.' }),
      say('Je ne peux stationner que du côté droit de la rue.', 'I may only park on the right-hand side of the street.'),
    ],
    [
      b('ne… que = seulement. ne… plus = it was possible before, not now.', 'ne… que = seulement. ne… plus = avant oui, maintenant non.'),
      b('« Pas interdit » = allowed. « Pas obligatoire » = your choice.', '« Pas interdit » = permis. « Pas obligatoire » = vous choisissez.'),
      b('sauf si, à condition de, à moins de, tant que: read what follows twice.', 'sauf si, à condition de, à moins de, tant que : lisez la suite deux fois.'),
    ],
    [['sauf si', b('unless', 'mais pas dans ce cas')], ['à condition de', b('provided that', 'seulement si')], ['tant que', b('as long as', 'pendant tout le temps où')], ['gêner', b('to be in the way of', 'empêcher les autres de passer')], ['la fourrière', b('the car pound', 'lieu où l’on emmène les voitures mal garées')]],
  ),

  lesson(C, 3, ['several-right-answers', 'plusieurs-bonnes-reponses'],
    b('Several right answers', 'Plusieurs bonnes réponses'),
    b('Read quickly, judge each proposal, and talk about your mistakes.', 'Lire vite, juger chaque proposition et parler de ses erreurs.'),
    [b('Use a method in four steps', 'Utiliser une méthode en quatre temps'), b('Tell apart words that are easy to mix up', 'Distinguer des mots faciles à confondre'), b('Ask an instructor for an explanation', 'Demander une explication à un moniteur')],
    13,
    [
      card(b('Four steps, always the same', 'Quatre temps, toujours les mêmes'), b('Do not look for « the » right answer. Treat each proposal as a small question: true or false?', 'Ne cherchez pas « la » bonne réponse. Traitez chaque proposition comme une petite question : vrai ou faux ?'), {
        points: [
          b('**1. The place**: town, country road, motorway? Rain, night?', '**1. Le lieu** : en ville, sur route, sur autoroute ? Pluie, nuit ?'),
          b('**2. The verb**: je peux, je dois, je risque de?', '**2. Le verbe** : je peux, je dois, je risque de ?'),
          b('**3. The small word**: ne… que, sauf, toujours, jamais, uniquement.', '**3. Le petit mot** : ne… que, sauf, toujours, jamais, uniquement.'),
          b('**4. Each proposal alone**: yes, no, next.', '**4. Chaque proposition seule** : oui, non, suivante.'),
        ],
      }),
      sort(b('It is raining and you are on the motorway. Judge each proposal separately.', 'Il pleut et vous roulez sur l’autoroute. Jugez chaque proposition séparément.'), [b('right', 'juste'), b('wrong', 'faux')], [
        ['Je roule à 110 km/h au maximum.', 0],
        ['Je peux encore rouler à 130 km/h.', 1],
        ['Je laisse plus de distance devant moi.', 0],
        ['J’allume mes feux de croisement.', 0],
        ['J’allume mes feux de brouillard arrière.', 1],
        ['Je me rapproche du camion pour me protéger.', 1],
      ], { explain: b('In the rain, the limit on the motorway is 110 instead of 130. The rear fog lights are only for fog and snow.', 'Sous la pluie, la limite sur autoroute est de 110 au lieu de 130. Les feux de brouillard arrière servent seulement en cas de brouillard ou de neige.') }),
      card(b('Words that are easy to mix up', 'Des mots faciles à confondre'), b('A wrong answer often uses a word with a similar meaning.', 'Une mauvaise réponse utilise souvent un mot de sens proche.'), {
        ex: [
          ['Je dépasse un camion qui roule lentement.', 'I overtake a lorry that is driving slowly. (same direction)'],
          ['Je croise un camion qui arrive en face.', 'I pass a lorry coming towards me. (opposite direction)'],
          ['Je m’arrête un instant pour déposer un ami.', 'I stop for a moment to drop off a friend. (l’arrêt)'],
          ['Je stationne et je pars faire des courses.', 'I park and go shopping. (le stationnement)'],
        ],
      }),
      pairs(b('Match each verb with its meaning.', 'Associez chaque verbe à son sens.'), [
        ['ralentir', b('to go more slowly', 'rouler moins vite')],
        ['croiser', b('to pass someone coming towards you', 'passer à côté de quelqu’un qui arrive en face')],
        ['stationner', b('to leave the car in one place for a while', 'laisser la voiture au même endroit pendant un certain temps')],
        ['faire demi-tour', b('to turn round and go back', 'repartir dans l’autre sens')],
        ['serrer à droite', b('to keep close to the right', 'rouler tout près du bord droit')],
      ]),
      hear('Tu as répondu trop vite. La question ne demande pas si tu peux dépasser, elle demande si tu dois le faire. La route est libre et la ligne est discontinue, donc c’est permis, mais personne ne t’oblige. Relis toujours le verbe avant de regarder les réponses.', b('What mistake did the student make?', 'Quelle erreur l’élève a-t-il faite ?'), [
        b('He mixed up « peux » and « dois »', 'Il a confondu « peux » et « dois »'),
        b('He did not see the other car', 'Il n’a pas vu l’autre voiture'),
        b('He answered too late', 'Il a répondu trop tard'),
        b('He overtook without looking', 'Il a dépassé sans regarder'),
      ], { voice: 'f2', explain: b('« Ne demande pas si… elle demande si… »: the instructor contrasts the two verbs.', '« Ne demande pas si… elle demande si… » : la monitrice oppose les deux verbes.') }),
      mc(P.best, [
        'Je ralentis et je le laisse traverser.',
        'Je passe, car il n’a pas encore commencé.',
        'Je klaxonne pour qu’il reste sur le trottoir.',
        'J’accélère pour libérer la chaussée.',
      ], { fr: 'En ville, un piéton est au bord du passage piéton. Il regarde de votre côté et veut traverser.', explain: b('A pedestrian who clearly wants to cross goes first. The key words are « veut traverser ».', 'Un piéton qui montre clairement qu’il veut traverser passe en premier. Les mots clés sont « veut traverser ».') }),
      gap(P.completeText, 'Le conducteur de la voiture bleue ___ céder le passage, car il n’est pas ___. Je peux donc passer, à condition de rester ___.', ['doit', 'prioritaire', 'prudent'], {
        choices: [['doit', 'peut', 'veut'], ['prioritaire', 'obligatoire', 'interdit'], ['prudent', 'prudente', 'prudence']],
        tr: 'The driver of the blue car must give way, because he does not have priority. So I may go, provided I stay careful.',
        hint: b('The speaker is a man.', 'La personne qui parle est un homme.'),
      }),
      dlg(b('At the driving school', 'À l’auto-école'), b('Kofi talks to his instructor.', 'Kofi parle avec sa monitrice.'), [['Kofi', 'm'], ['La monitrice', 'f']], [
        [1, 'Alors, cette série de questions ?', 'So, how was that set of questions?'],
        [0, { options: ['Trente sur quarante. Je ne comprends pas mon erreur à la question douze.', 'Trente sur quarante. De toute façon, l’écran était beaucoup trop petit.', 'Je ne sais plus. Je crois que les questions étaient en français.'], explain: b('A score, then one precise point: the instructor knows where to start.', 'Un résultat, puis un point précis : la monitrice sait par où commencer.') }],
        [1, 'Lis-moi la question à voix haute.', 'Read the question out loud to me.'],
        [0, 'Dans cette rue, je ne peux stationner que du côté droit.', 'In this street, I may only park on the right-hand side.'],
        [1, 'Et qu’est-ce que tu as compris ?', 'And what did you understand?'],
        [0, { options: ['J’ai compris que c’était interdit. Mais « ne… que », c’est « seulement » ?', 'J’ai compris que le français était trop difficile pour moi, voilà tout.', 'J’ai tout compris, et je pense que l’ordinateur s’est trompé.'] }],
        [1, 'Exactement ! À droite, oui. À gauche, non.', 'Exactly! On the right, yes. On the left, no.'],
        [0, { options: ['D’accord. Comment est-ce que je peux m’entraîner sur ce point ?', 'D’accord. Donc je peux stationner des deux côtés de la rue ?', 'D’accord. Je passe l’examen demain et on verra bien.'] }],
        [1, 'Fais dix questions par jour et entoure les petits mots.', 'Do ten questions a day and circle the small words.'],
      ]),
      doc({ look: 'email', title: b('Appointment letter for the test', 'Convocation à l’examen'), text: 'Objet : votre examen du code\n\nMonsieur,\n\nVous êtes convoqué le jeudi 21 janvier. L’épreuve commence à 14 h 10. Présentez-vous quinze minutes avant, avec cette convocation et une pièce d’identité en cours de validité.\n\nLes téléphones doivent être éteints et rangés. Aucun candidat ne sera admis dans la salle après le début de l’épreuve.' },
        b('Kofi arrives at 2.20 p.m. with all his papers. What happens?', 'Kofi arrive à 14 h 20 avec tous ses papiers. Que se passe-t-il ?'), [
          b('He cannot take the test', 'Il ne peut pas passer l’examen'),
          b('He has ten minutes less', 'Il a dix minutes de moins'),
          b('He goes in and sits at the back', 'Il entre et s’assoit au fond'),
          b('He takes the test on his phone', 'Il passe l’examen sur son téléphone'),
        ], { explain: b('« Aucun candidat ne sera admis » = nobody will be let in.', '« Aucun candidat ne sera admis » = personne ne pourra entrer.') }),
      write(b('A message to the driving school (50 to 80 words)', 'Un message à l’auto-école (50 à 80 mots)'), b('You often get 30 out of 40 because of the French in the questions. Write to your driving school: explain your difficulty, give an example and ask for help.', 'Vous obtenez souvent 30 sur 40 à cause du français des questions. Écrivez à votre auto-école : expliquez votre difficulté, donnez un exemple et demandez de l’aide.'), 50, 80, [
        b('Your situation and your score', 'Votre situation et votre résultat'),
        b('What is hard, with an example', 'Ce qui est difficile, avec un exemple'),
        b('A precise request', 'Une demande précise'),
        b('When you are free', 'Vos disponibilités'),
      ], 'Bonjour,\n\nJe suis inscrit au code depuis octobre et j’obtiens environ trente bonnes réponses sur quarante. Je connais les panneaux, mais je me trompe quand la question contient une négation, par exemple « ne… que » ou « à moins de ».\n\nEst-ce qu’une personne de votre équipe pourrait regarder mes erreurs avec moi ? Je suis libre le mercredi après dix-sept heures.\n\nMerci d’avance pour votre aide.\n\nKofi Mensah', { phrases: ['Je suis inscrit(e) depuis…', 'Je me trompe quand…', 'Est-ce que quelqu’un pourrait… ?', 'Je suis libre…'] }),
      say('Je me suis trompée parce que je n’ai pas vu le mot « sauf ».', 'I made a mistake because I didn’t see the word « sauf ».', { tip: b('A man writes « trompé »: the sound is the same.', 'Un homme écrit « trompé » : le son est le même.') }),
    ],
    [
      b('Place, verb, small word, then each proposal: true or false.', 'Lieu, verbe, petit mot, puis chaque proposition : vrai ou faux.'),
      b('dépasser = same direction. croiser = opposite direction.', 'dépasser = même sens. croiser = sens contraire.'),
      b('After each mistake, write down the word that misled you.', 'Après chaque erreur, notez le mot qui vous a trompé.'),
    ],
    [['ralentir', b('to slow down', 'rouler moins vite')], ['croiser', b('to pass (oncoming)', 'passer à côté de quelqu’un qui arrive en face')], ['prioritaire', b('having the right of way', 'qui passe en premier')], ['se tromper', b('to make a mistake', 'faire une erreur')], ['une convocation', b('an official appointment letter', 'message qui dit quand et où venir')]],
  ),
];

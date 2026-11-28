import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Real life is full of trade-offs: a cheaper flat further away, a new job offer, or two conflicting weekend plans. Learn how to weigh pros and cons naturally in French, hesitate aloud without sounding lost, and justify your final call with confidence.',
    'La vie quotidienne est faite de compromis : un appartement moins cher mais plus loin, une nouvelle offre ou deux sorties en même temps. Apprenez à peser le pour et le contre avec naturel, hésiter à voix haute sans perdre le fil et justifier votre décision finale.',
  ),
  outcomes: [
    b('Compare trade-offs clearly using D’un côté / D’un autre côté', 'Comparer les options avec D’un côté / D’un autre côté'),
    b('Hesitate aloud and ask for advice naturally', 'Hésiter à voix haute et demander conseil avec naturel'),
    b('Use conditional devoir to advise or reflect aloud', 'Utiliser devoir au conditionnel pour réfléchir à haute voix'),
    b('Justify a final choice cleanly with Tout compte fait', 'Justifier une décision finale avec Tout compte fait'),
  ],
};

const C = 'cv-everyday-dilemmas';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-dilemmas-pros-cons', 'cv-dilemmes-pour-contre'],
    b('Weighing pros and cons aloud', 'Peser le pour et le contre à voix haute'),
    b('Structure everyday comparisons clearly so friends can follow both sides of your dilemma.', 'Structurer les avantages et les limites d’un choix pour exposer un dilemme clairement.'),
    [
      b('Balance options with D’un côté… de l’autre…', 'Équilibrer deux aspects avec D’un côté… de l’autre…'),
      b('Evaluate value using Ça vaut le coup / Ça revient cher', 'Évaluer l’intérêt avec Ça vaut le coup'),
      b('Highlight the deciding factor with Tout dépend de…', 'Pointer le critère clé avec Tout dépend de…'),
    ],
    13,
    [
      card(
        b('Balancing two sides naturally', 'Mettre les deux plateaux dans la balance'),
        b(
          'To think through a choice with a friend, contrast the pluses and minuses cleanly: **D’un côté, c’est plus calme ; de l’autre, c’est loin du centre.** Add weight with **Le gros avantage, c’est que…**, **Le bémol, c’est que…**, or **Ça vaut vraiment le coup ?**',
          'Pour réfléchir à voix haute avec un ami, opposez les aspects nettement : **D’un côté, c’est plus calme ; de l’autre, c’est loin du centre.** Nuancez avec **Le gros avantage, c’est que…**, **Le seul bémol, c’est que…**, ou **Est-ce que ça vaut vraiment le coup ?**',
        ),
        {
          table: {
            head: [b('Function', 'Rôle'), b('French expression', 'Expression française'), b('Meaning', 'Sens')],
            rows: [
              [b('Contrast', 'Contraste'), 'D’un côté… d’un autre côté…', b('On one hand… on the other…', 'Opposition équilibrée')],
              [b('Drawback', 'Réserve'), 'Le seul bémol, c’est que…', b('The only downside is that…', 'Petite ombre au tableau')],
              [b('Worth', 'Intérêt'), 'Ça vaut le coup', b('It is worth it', 'Le jeu en vaut la chandelle')],
              [b('Condition', 'Critère'), 'Tout dépend de ce qu’on privilégie', b('It all depends on priorities', 'Selon la priorité retenue')],
            ],
          },
          ex: [
            ['Le studio est lumineux, mais le seul bémol, c’est le bruit de l’avenue.', 'The studio is bright, but the only downside is the noise from the avenue.'],
            ['Payer plus cher pour gagner quarante minutes par jour, ça vaut le coup !', 'Paying more to save forty minutes a day—that’s worth it!'],
          ],
        },
      ),
      tip(
        b('« Un bémol » — the everyday word for downside', '« Un bémol » : la réserve toute en finesse'),
        b(
          'Originally a musical flat sign (♭), **un bémol** is hugely common in spoken French for a minor drawback: **Il y a juste un petit bémol : il n’y a pas d’ascenseur.**',
          'Issu du vocabulaire musical (♭), **un bémol** s’emploie tous les jours pour nommer un inconvénient mesuré : **Il y a juste un petit bémol : il n’y a pas d’ascenseur.**',
        ),
      ),
      flash(
        b('Pros, cons & trade-offs', 'Pour, contre et compromis'),
        [
          ['peser le pour et le contre', b('to weigh the pros and cons', 'comparer avantages et limites')],
          ['D’un côté… d’un autre côté…', b('On one hand… on the other hand…', 'structure le contraste')],
          ['le bémol', b('the catch / downside', 'petit inconvénient')],
          ['ça vaut le coup', b('it’s worth it', 'l’effort ou le prix se justifie')],
          ['l’inconvénient majeur', b('the main drawback', 'principal point faible')],
        ],
      ),
      mc(
        P.best,
        [
          'D’un côté le loyer est abordable, mais le seul bémol, c’est qu’il faut une heure de trajet.',
          'Premièrement le loyer est bas, deuxièmement il y a un inconvénient très mauvais.',
          'C’est bien mais c’est nul en même temps donc voilà.',
          'Le bémol est que le loyer vaut le coup.',
        ],
        {
          fr: 'Vous comparez deux aspects d’un nouvel appartement avec un ami :',
          explain: b('« D’un côté… mais le seul bémol, c’est que… » sounds balanced and conversational.', '« D’un côté… mais le seul bémol, c’est que… » pose un contraste naturel à l’oral.'),
        },
      ),
      sort(
        b('Sort into Positive upside or Downside / caveat.', 'Classez : point fort ou réserve / inconvénient.'),
        [b('Positive upside', 'Atout / avantage'), b('Downside / caveat', 'Bémol / limite')],
        [
          ['Le gros avantage, c’est qu’on est à deux pas du parc.', 0],
          ['Le seul bémol, c’est l’absence de balcon.', 1],
          ['À ce prix-là, ça vaut vraiment le coup.', 0],
          ['En revanche, les charges risquent de grimper.', 1],
          ['Ce qui joue en sa faveur, c’est la luminosité.', 0],
          ['Le hic, c’est qu’il faut refaire toute la cuisine.', 1],
        ],
      ),
      gap(
        P.completeText,
        'J’essaie de ___ le pour et le contre : d’un ___, le poste est passionnant ; d’un ___ côté, les horaires sont lourds.',
        [['peser'], ['côté'], ['autre']],
        {
          choices: [
            ['peser', 'mesurer', 'compter'],
            ['côté', 'point', 'sens'],
            ['autre', 'second', 'deuxième'],
          ],
          explain: b('peser le pour et le contre + d’un côté … d’un autre côté.', 'Expression figée peser le pour et le contre et balancement d’un côté… d’un autre côté.'),
        },
      ),
      ord(
        P.order,
        'Tout dépend de ce que tu veux privilégier cette année.',
        {
          tr: 'It all depends on what you want to prioritise this year.',
          extra: ['jamais'],
          explain: b('Tout dépend de ce que… smoothly reframes a dilemma around priorities.', 'Tout dépend de ce que… recentre le dilemme sur les priorités.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le hic', b('the snag / catch', 'le point qui bloque')],
          ['jouer en faveur de', b('to work in favour of', 'être un argument positif')],
          ['privilégier', b('to prioritise / favour', 'donner la priorité à')],
          ['faire une concession', b('to make a compromise', 'accepter un compromis')],
          ['à première vue', b('at first glance', 'au premier abord')],
        ],
      ),
    ],
    [
      b('Contrast naturally with D’un côté… d’un autre côté…', 'Opposer deux faces avec D’un côté… d’un autre côté…'),
      b('Name drawbacks smoothly using le bémol or le hic.', 'Nommer une limite avec tact : le bémol ou le hic.'),
      b('Keep criteria central with Tout dépend de ce qu’on privilégie.', 'Rappeler les priorités : Tout dépend de ce qu’on privilégie.'),
    ],
    [
      ['un bémol', b('a downside / caveat', 'petite réserve')],
      ['le hic', b('the catch', 'difficulté précise')],
      ['ça vaut le coup', b('it’s worth the effort/cost', 'cela en vaut la peine')],
      ['privilégier', b('to prioritise', 'choisir en priorité')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-dilemmas-hesitating', 'cv-dilemmes-hesitation'],
    b('Hesitating aloud & bouncing ideas', 'Hésiter à voix haute et demander conseil'),
    b('Sound fluent even when undecided by using natural hesitation markers and the conditional.', 'Rester fluide même dans l’indécision grâce aux marqueurs d’hésitation et au conditionnel.'),
    [
      b('Express indecision clearly with J’ai du mal à trancher', 'Exprimer son hésitation sans bégayer'),
      b('Conjugate devoir in the conditionnel présent for advice and reflection', 'Conjuguer devoir au conditionnel présent pour conseiller ou réfléchir'),
      b('Ask friends what they would do in your shoes', 'Demander l’avis d’un ami avec naturel'),
    ],
    13,
    [
      card(
        b('Hesitating without losing fluency', 'Hésiter avec aisance'),
        b(
          'In real conversation, speakers rarely decide in silence. Think aloud cleanly: **J’hésite encore entre… et…** · **Je tourne un peu en rond.** · **J’ai du mal à trancher.** · **Qu’est-ce que tu ferais à ma place ?** Use the **conditional** (*je devrais, on pourrait, ça me permettrait*) to test scenarios.',
          'Dans la vraie vie, on réfléchit souvent à deux. Verbalisez votre doute avec naturel : **J’hésite encore entre… et…** · **Je tourne un peu en rond.** · **J’ai du mal à trancher.** · **Qu’est-ce que tu ferais à ma place ?** Le **conditionnel** (*je devrais, ça me permettrait*) sert à tester chaque piste.',
        ),
        {
          ex: [
            ['Franchement, je suis partagé : mon cœur penche pour Lyon, mais la raison dit Paris.', 'Honestly I’m torn: my heart leans toward Lyon, though head says Paris.'],
            ['À ta place, je devrais peut-être visiter le quartier le soir avant de signer.', 'In your shoes, I suppose I’d visit the neighbourhood at night before signing.'],
          ],
        },
      ),
      trap(
        b('« Hésiter entre » vs « hésiter à »', '« Hésiter entre » ou « hésiter à » ?'),
        b(
          'Use **hésiter entre + two nouns** (*J’hésite entre le train et l’avion*), and **hésiter à + infinitive** (*J’hésite à accepter cette offre*). Never say *hésiter de faire*!',
          'On dit **hésiter entre + deux choix** (*J’hésite entre le train et l’avion*), et **hésiter à + infinitif** (*J’hésite à accepter cette offre*). Évitez toujours *hésiter de* !',
        ),
      ),
      flash(
        b('Indecision & sounding-board phrases', 'Hésitation et demande de conseil'),
        [
          ['être partagé(e)', b('to be torn / of two minds', 'pencher des deux côtés')],
          ['avoir du mal à trancher', b('to struggle to decide', 'peiner à choisir')],
          ['tourner en rond', b('to go round in circles', 'revenir aux mêmes doutes')],
          ['À ta place, je…', b('If I were you, I…', 'donne un conseil hypothétique')],
          ['laisser mûrir la réflexion', b('to sleep on it / let it simmer', 'prendre un peu de recul')],
        ],
      ),
      conj(
        'devoir',
        b('conditionnel présent', 'conditionnel présent'),
        [
          ['je', 'devrais'],
          ['tu', 'devrais'],
          ['il / elle', 'devrait'],
          ['nous', 'devrions'],
          ['vous', 'devriez'],
          ['ils / elles', 'devraient'],
        ],
        {
          given: [0, 4],
          explain: b('Stem devr- + imparfait endings gives je devrais, nous devrions, etc.', 'Le radical devr- suivi des terminaisons de l’imparfait forme je devrais, nous devrions…'),
        },
      ),
      mc(
        P.form,
        [
          'à changer',
          'de changer',
          'entre changer',
          'pour changer',
        ],
        {
          fr: 'Ce contrat semble risqué, j’hésite vraiment ___ de poste maintenant.',
          explain: b('Before an infinitive verb, French always uses hésiter à: j’hésite à changer.', 'Devant un infinitif, le verbe prend la préposition à : j’hésiter à changer.'),
        },
      ),
      gap(
        P.completeText,
        'Je suis vraiment ___ entre ces deux formations : j’ai du mal à ___. Qu’est-ce que tu ___ à ma place ?',
        [['partagé'], ['trancher'], ['ferais']],
        {
          choices: [
            ['partagé', 'décidé', 'fermé'],
            ['trancher', 'couper', 'prendre'],
            ['ferais', 'fais', 'feras'],
          ],
          explain: b('être partagé (torn), trancher (make the final call), conditional ferais after à ma place.', 'être partagé, trancher et le conditionnel ferais après à ma place.'),
        },
      ),
      ord(
        P.order,
        'À ta place, je laisserais mûrir cette idée avant demain.',
        {
          tr: 'If I were you, I would let this idea sink in before tomorrow.',
          extra: ['fais'],
          explain: b('À ta place introduces the conditional verb je laisserais.', 'À ta place appelle le verbe au conditionnel je laisserais.'),
        },
      ),
      dlg(
        b('Two tempting weekend options', 'Deux options tentantes pour le week-end'),
        b('Inès asks Julien to help her choose between a family visit and a hiking trip.', 'Inès demande à Julien de l’aider à choisir entre voir sa famille ou partir en randonnée.'),
        [['Inès', 'f'], ['Julien', 'm']],
        [
          [0, 'Je tourne en rond depuis hier : j’hésite entre partir randonner dans le Vercors avec Léa et descendre voir mes parents.', 'I’ve been going in circles since yesterday: I’m torn between hiking in the Vercors with Léa and going down to see my parents.'],
          [1, {
            options: [
              'C’est vrai que les deux donnent envie ! Où penche ton envie pour le moment ?',
              'Prends la randonnée et oublie tes parents.',
              'Tu dois décider toute seule sans me demander.',
            ],
            explain: b('A good sounding board validates the dilemma and asks which way feelings lean.', 'Un bon confident valide le dilemme et aide à clarifier l’envie.'),
          }],
          [0, 'La randonnée me ferait un bien fou, mais je n’ai pas vu mes parents depuis deux mois…', 'The hike would do me so much good, yet I haven’t seen my parents in two months…'],
          [1, {
            options: [
              'À ta place, j’irais chez mes parents si tu peux recaler la rando au mois prochain.',
              'Ne réfléchis pas, tire à pile ou face !',
              'Alors tu devrais rester chez toi et ne voir personne.',
            ],
            explain: b('« À ta place » + conditional + realistic check (« si tu peux recaler… ») gives grounded advice.', '« À ta place » + conditionnel + piste concrète aide vraiment à trancher.'),
          }],
        ],
      ),
    ],
    [
      b('Distinguish hésiter entre (+ options) from hésiter à (+ infinitive).', 'Distinguer hésiter entre (+ noms) et hésiter à (+ infinitif).'),
      b('Test advice and scenarios with devoir / faire in the conditional.', 'Tester les scénarios avec devoir ou faire au conditionnel.'),
      b('Use être partagé(e), avoir du mal à trancher, laisser mûrir.', 'Employer être partagé(e), avoir du mal à trancher, laisser mûrir.'),
    ],
    [
      ['être partagé(e)', b('to be of two minds', 'hésiter entre deux options')],
      ['trancher', b('to make a final call', 'prendre une décision nette')],
      ['tourner en rond', b('to go in circles', 'ruminer sans avancer')],
      ['laisser mûrir', b('to let simmer / sleep on it', 'laisser reposer une réflexion')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-dilemmas-deciding', 'cv-dilemmes-trancher'],
    b('Justifying a choice & committing', 'Justifier son choix et assumer'),
    b('Move from doubt to decision cleanly, explain your reasoning and own the outcome without regrets.', 'Passer du doute à la décision avec clarté, exposer ses raisons et assumer son choix.'),
    [
      b('Signal a final choice with Tout compte fait or À bien y réfléchir', 'Annoncer sa décision avec Tout compte fait ou À bien y réfléchir'),
      b('Explain priorities convincingly to friends', 'Justifier ses priorités de manière convaincante'),
      b('Accept imperfect trade-offs with Quoi qu’il en soit', 'Assumer un compromis avec Quoi qu’il en soit'),
    ],
    13,
    [
      card(
        b('From weighing options to owning your choice', 'De l’hésitation à la décision assumée'),
        b(
          'Once you decide, signal the turn cleanly: **Tout compte fait, j’opte pour…** · **À bien y réfléchir, c’est le plus raisonnable.** · **J’ai fini par trancher.** Acknowledge what you give up without drama: **Ce n’est pas parfait, mais ça reste le meilleur compromis.** · **Quoi qu’il en soit, je ne regretterai pas d’avoir essayé.**',
          'Une fois décidé, marquez le tournant clairement : **Tout compte fait, j’opte pour…** · **À bien y réfléchir, c’est le choix le plus raisonnable.** · **J’ai fini par trancher.** Assumez la contrepartie sans regret : **Ce n’est pas parfait, mais ça reste le meilleur compromis.** · **Quoi qu’il en soit, je n’aurai pas de regret.**',
        ),
        {
          ex: [
            ['Tout compte fait, j’ai choisi le poste à temps partiel pour garder du temps libre.', 'All things considered, I chose the part-time role to keep some free time.'],
            ['À bien y réfléchir, déménager près du travail me simplifiera vraiment la vie.', 'Thinking it through, moving closer to work will genuinely simplify my life.'],
          ],
        },
      ),
      culture(
        b('Friendly debate in French: arguing to clarify', 'Débattre amicalement pour y voir clair'),
        b(
          'French friends often challenge a choice—even gently playing devil’s advocate (**se faire l’avocat du diable**)—not to block you, but to test whether your reasons hold up. Answering calmly with **J’en suis conscient, mais…** shows confidence.',
          'Entre amis en France, on aime parfois contester gentiment une idée — **se faire l’avocat du diable** — moins pour bloquer que pour vérifier la solidité du choix. Répondre calmement **J’en suis conscient, mais…** montre qu’on assume sa décision.',
        ),
      ),
      mc(
        P.best,
        [
          'Tout compte fait, j’opte pour la ville voisine : c’est un peu plus loin, mais le loyer me laisse respirer.',
          'Bon, j’ai choisi sans raison précise, parce qu’il fallait bien.',
          'Je n’ai aucun bémol dans ma décision, elle est cent pour cent parfaite.',
          'Finalement j’ai encore changé d’avis deux fois aujourd’hui.',
        ],
        {
          fr: 'Vous annoncez votre choix d’appartement après avoir pesé les options :',
          explain: b('« Tout compte fait, j’opte pour… » + brief trade-off justification shows clear, mature reasoning.', '« Tout compte fait, j’opte pour… » suivi de la raison montre une décision mûrie.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Tout compte fait', b('All things considered', 'tout bien pesé')],
          ['À bien y réfléchir', b('On closer reflection', 'en y pensant sérieusement')],
          ['opter pour', b('to opt for / go with', 'choisir une option')],
          ['Quoi qu’il en soit', b('Be that as it may / either way', 'dans tous les cas')],
          ['assumer un choix', b('to own a decision', 'accepter les conséquences')],
        ],
      ),
      sort(
        b('Sort into Explaining doubts or Locking in the decision.', 'Classez : exprimer le doute ou acter la décision.'),
        [b('Expressing doubt', 'Exprimer le doute'), b('Locking in decision', 'Acter la décision')],
        [
          ['J’ai encore du mal à me décider.', 0],
          ['Tout compte fait, j’ai tranché pour l’option B.', 1],
          ['Je ne sais pas si le jeu en vaut la chandelle.', 0],
          ['À bien y réfléchir, c’est le meilleur compromis.', 1],
          ['Je tourne en rond depuis lundi.', 0],
          ['Quoi qu’il en soit, je me lance dès demain.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___, j’ai fini par ___ pour le train de nuit : c’est moins rapide, j’en suis ___, mais je gagne une journée complète sur place.',
        [['Tout compte fait'], ['opter'], ['conscient']],
        {
          choices: [
            ['Tout compte fait', 'Malheureusement', 'Au hasard'],
            ['opter', 'hésiter', 'douter'],
            ['conscient', 'content', 'surpris'],
          ],
          explain: b('Tout compte fait (all things considered), opter pour (opt for), en être conscient (be aware of the trade-off).', 'Tout compte fait, opter pour et j’en suis conscient pour assumer la limite.'),
        },
      ),
      dlg(
        b('Defending a decision gently', 'Défendre son choix avec calme'),
        b('Luc plays devil’s advocate about Zoé’s decision to turn down a promotion with heavy travel.', 'Luc joue l’avocat du diable sur le choix de Zoé de refuser un poste avec beaucoup de déplacements.'),
        [['Luc', 'm'], ['Zoé', 'f']],
        [
          [0, 'Tu es sûre de toi ? Ce poste représentait quand même une belle hausse de salaire !', 'Are you sure? That role still came with a hefty pay rise!'],
          [1, {
            options: [
              'J’en suis consciente, mais à bien y réfléchir, passer quatre soirs par semaine à l’hôtel ne me correspond pas.',
              'Tu ne comprends rien à ma vie, laisse tomber.',
              'Ah oui, tu as raison, je vais vite rappeler pour dire oui !',
            ],
            explain: b('Acknowledge the valid point (« J’en suis consciente »), then anchor in your own priority.', 'Reconnaître l’argument adverse avant de réaffirmer sa priorité.'),
          }],
          [0, 'C’est vrai qu’à long terme, le rythme compte autant que la paie.', 'True—in the long run, pace matters just as much as pay.'],
          [1, {
            options: [
              'Tout à fait. Quoi qu’il en soit, je préfère miser sur un équilibre qui me ressemble.',
              'Oui, donc j’ai forcément raison.',
              'En fait je doute encore un peu tous les jours.',
            ],
            explain: b('« Quoi qu’il en soit » closes the reflection cleanly and confidently.', '« Quoi qu’il en soit » conclut le raisonnement avec assurance.'),
          }],
        ],
      ),
      write(
        b('Explain and justify an everyday choice', 'Exposer et justifier un choix'),
        b('Write a message (60–95 words) to a close friend explaining a recent dilemma you faced (choosing a flat, a trip, a course or a job schedule): weigh both sides with « D’un côté… / Le bémol… », mention your hesitation, and justify your final choice with « Tout compte fait… ».', 'Écrivez un message (60–95 mots) à un proche au sujet d’un dilemme récent (logement, voyage, formation ou rythme de travail) : comparez les deux pistes avec « D’un côté… / Le bémol… », évoquez votre hésitation et justifiez votre décision finale avec « Tout compte fait… ».'),
        60,
        95,
        [
          b('Compare pros and a clear downside (bémol / hic)', 'Comparer atouts et bémol précis'),
          b('Mention brief hesitation aloud', 'Évoquer son hésitation initiale'),
          b('Justify final choice with Tout compte fait or À bien y réfléchir', 'Justifier la décision finale avec Tout compte fait ou À bien y réfléchir'),
        ],
        'Salut Paul ! J’ai longtemps hésité entre deux appartements cette semaine. D’un côté, le premier est en plein centre, tout près du métro ; de l’autre, il est sombre et donne sur un boulevard bruyant. Le deuxième est plus loin, mais il a un balcon calme. Tout compte fait, j’opte pour le deuxième : perdre vingt minutes en bus, j’en suis consciente, reste un petit bémol, mais dormir au silence vaut vraiment le coup !',
        { phrases: ['J’ai longtemps hésité…', 'D’un côté…', 'Tout compte fait…', 'vaut vraiment le coup'] },
      ),
    ],
    [
      b('Announce final decisions cleanly: Tout compte fait / À bien y réfléchir / J’opte pour.', 'Annoncer son choix nettement : Tout compte fait / À bien y réfléchir / J’opte pour.'),
      b('Acknowledge trade-offs calmly: J’en suis conscient(e), mais…', 'Assumer le compromis avec calme : J’en suis conscient(e), mais…'),
      b('Close without regret using Quoi qu’il en soit.', 'Conclure sans regret grâce à Quoi qu’il en soit.'),
    ],
    [
      ['tout compte fait', b('all things considered', 'après bilan global')],
      ['à bien y réfléchir', b('on second thought / thinking it over', 'après réflexion')],
      ['opter pour', b('to choose / opt for', 'retenir une piste')],
      ['quoi qu’il en soit', b('anyway / either way', 'quelle que soit la suite')],
    ],
  ),
];

export default lessons;

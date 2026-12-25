import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'To get a regular permit in Québec, engineers who did not study long enough in French must pass the exam of the Office québécois de la langue française. The same exam exists for the other professional orders, from accountants to dentists: only the case and the length of the text can change. Here, you follow a fictional case about a footbridge: read, discuss, write a recommendation, answer a worried school principal. Only French is assessed, not technical skills. The format was checked in the official guide (June 2026) and on quebec.ca in December 2026. Check it again before registering.',
    'Pour obtenir un permis d’exercice régulier au Québec, les ingénieures et ingénieurs qui n’ont pas étudié assez longtemps en français doivent réussir l’examen de l’Office québécois de la langue française. Le même examen existe pour les autres ordres professionnels, des comptables aux dentistes : seuls le cas et la longueur du texte peuvent changer. Ici, vous suivez un cas fictif sur une passerelle : lire, discuter, rédiger une recommandation, répondre à une directrice d’école inquiète. Seul le français est évalué, pas la technique. Le format a été vérifié dans le guide officiel (juin 2026) et sur quebec.ca en décembre 2026. Vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Turn figures and technical notes into clear sentences', 'Transformer des chiffres et des notes techniques en phrases claires'),
    b('Weigh several solutions in a group', 'Comparer plusieurs solutions en groupe'),
    b('Write a justified recommendation (about 150 or 200 words)', 'Rédiger une recommandation justifiée (environ 150 ou 200 mots)'),
    b('Explain a technical decision to someone who is not a specialist', 'Expliquer une décision technique à une personne non spécialiste'),
  ],
};

const C = 'oqlf-engineers';
export default [
  lesson(C, 1, ['read-a-case-and-explain-figures', 'lire-un-cas-et-expliquer-des-chiffres'],
    b('Read the case, explain the figures', 'Lire le cas, expliquer les chiffres'),
    b('Understand the mandate, pick out the figures that matter, and present them to the group without reading your sheet.', 'Comprendre le mandat, repérer les chiffres décisifs et les présenter au groupe sans lire sa fiche.'),
    [b('Know how the exam works', 'Connaître le déroulement de l’examen'), b('Find the constraint in a document', 'Trouver la contrainte dans un document'), b('Compare costs and times aloud', 'Comparer des coûts et des délais à l’oral')],
    13,
    [
      exam(b('An exam that looks like a work meeting', 'Un examen qui ressemble à une réunion de travail'), b('It concerns future members of an order who have not completed at least three years of full-time secondary or post-secondary studies in French. Some secondary school exams and diplomas also exempt you, and a temporary permit exists for some people trained outside Québec: ask your order. You need to pass **all four parts in one session**. Results come within 10 working days.', 'Il concerne les futurs membres d’un ordre qui n’ont pas fait au moins trois ans d’études secondaires ou postsecondaires à temps plein en français. Certains examens et diplômes du secondaire en dispensent aussi, et un permis temporaire existe pour certaines personnes formées hors du Québec : renseignez-vous auprès de votre ordre. Il faut réussir **les quatre parties en une seule séance**. Les résultats arrivent dans les 10 jours ouvrables.'), {
        points: [
          b('**Reading, 15 minutes**: a common context and a sheet that nobody else has', '**Lecture, 15 minutes** : un contexte commun et une fiche que personne d’autre n’a'),
          b('**Group discussion, 20 to 60 minutes**, filmed, with candidates from the same order', '**Discussion de groupe, 20 à 60 minutes**, filmée, avec des candidats du même ordre'),
          b('**Writing, 70 minutes**: about 150 or 200 words, depending on the profession', '**Rédaction, 70 minutes** : environ 150 ou 200 mots, selon la profession'),
          b('**Conversation, 10 minutes**: the evaluator plays a character from the case', '**Entretien, 10 minutes** : l’évaluateur joue un personnage du cas'),
        ],
      }),
      doc({ look: 'page', title: b('Fictional case: the context', 'Cas fictif : le contexte'), text: 'Une petite municipalité des Laurentides possède une passerelle piétonne en bois et en acier. Elle relie l’école primaire au centre du village et enjambe une rivière.\n\nDepuis l’automne, des citoyens se plaignent de vibrations. Une inspection a eu lieu la semaine dernière. Or, le festival d’hiver, qui attire chaque année beaucoup de visiteurs, commence dans trois semaines.\n\nLe conseil municipal a demandé à votre équipe d’étudier la situation et de lui recommander une solution réaliste. Vous vous réunissez aujourd’hui.' },
        b('What makes the situation urgent?', 'Qu’est-ce qui rend la situation urgente ?'), [
          b('An event that is coming soon', 'Un événement qui approche'),
          b('An accident on the footbridge', 'Un accident sur la passerelle'),
          b('The inspection that is still to be done', 'L’inspection qui reste à faire'),
          b('The rising level of the river', 'Le niveau de la rivière qui monte'),
        ], { explain: b('« Or » announces the fact that creates pressure: the festival, in three weeks. Write this deadline in the margin and test every solution against it.', '« Or » annonce le fait qui crée la pression : le festival, dans trois semaines. Notez cette échéance dans la marge et demandez-vous si chaque solution la respecte.') }),
      doc({ look: 'page', title: b('Your sheet: costs and times', 'Votre fiche : coûts et délais'), text: 'Budget disponible cette année | 40 000 $\n\nRéparation complète | 110 000 $\nDurée des travaux | 6 semaines\nDébut possible | après le dégel\n\nRéparation provisoire | 28 000 $\nDurée des travaux | 1 semaine\nDurée de vie estimée | environ 12 mois\n\nFermeture totale | 2 000 $ (barrières et affiches)' },
        b('Which repair can be finished before the festival, within the budget?', 'Quelle réparation peut être terminée avant le festival, dans les limites du budget ?'), [
          b('Only the temporary one', 'Seulement la provisoire'),
          b('Only the complete one', 'Seulement la complète'),
          b('Either of the two', 'L’une ou l’autre'),
          b('Neither of the two', 'Ni l’une ni l’autre'),
        ], { explain: b('One week and 28,000 dollars: the temporary repair respects the date and the budget. The complete one fails on both.', 'Une semaine et 28 000 dollars : la réparation provisoire respecte la date et le budget. La complète dépasse les deux.') }),
      card(b('Make the figures speak', 'Faites parler les chiffres'), b('A list of figures tells the group nothing. **Compare, round, conclude.** That is also how you avoid reading your sheet aloud, which the official grid gives as a sign of a lack of ease.', 'Une liste de chiffres n’aide pas le groupe. **Comparez, arrondissez, concluez.** Vous évitez ainsi de lire votre fiche à voix haute, ce que la grille officielle cite comme un signe de manque d’aisance.'), {
        ex: [
          ['La réparation complète coûte presque trois fois notre budget.', 'The complete repair costs almost three times our budget.'],
          ['La provisoire se fait en une semaine seulement.', 'The temporary one takes only a week.'],
          ['En revanche, elle ne tiendrait qu’un an environ.', 'On the other hand, it would last only about a year.'],
          ['Autrement dit, on gagne du temps, mais on paie deux fois.', 'In other words, we gain time, but we pay twice.'],
        ],
      }),
      pairs(b('Match each word with its meaning.', 'Associez chaque mot à son sens.'), [
        ['une échéance', b('a date that must be respected', 'une date à respecter')],
        ['un mandat', b('a task given to a professional', 'une tâche confiée à un professionnel')],
        ['une contrainte', b('a limit you have to take into account', 'une limite dont il faut tenir compte')],
        ['provisoire', b('planned for a short time', 'prévu pour une courte durée')],
        ['le dégel', b('the time when ice and snow melt', 'le moment où la glace fond')],
      ]),
      gap(P.completeText, 'La réparation complète coûterait bien plus cher ___ ce que la municipalité a prévu. ___ à la réparation provisoire, elle respecte notre budget. Il faut donc trouver un équilibre ___ le coût et la durabilité.', ['que', 'Quant', 'entre'], {
        choices: [['que', 'comme', 'de'], ['Quant', 'Malgré', 'Selon'], ['entre', 'parmi', 'avec']],
        tr: 'The complete repair would cost much more than the municipality has planned for. As for the temporary repair, it keeps to our budget. So a balance must be found between cost and durability.',
        explain: b('« Quant à » moves to a second subject: very useful when you present two options.', '« Quant à » fait passer à un deuxième sujet : très utile pour présenter deux options.'),
      }),
      hear('Moi, j’ai le rapport d’inspection. Deux appuis sont rouillés et plusieurs planches sont fendues. L’inspectrice écrit qu’il n’y a pas de danger immédiat. Par contre, elle recommande de ne pas laisser passer plus de dix personnes à la fois tant que les appuis n’auront pas été renforcés.', b('What does the inspector ask for?', 'Que demande l’inspectrice ?'), [
        b('To limit the number of people', 'De limiter le nombre de personnes'),
        b('To close the footbridge at once', 'De fermer tout de suite la passerelle'),
        b('To replace all the wooden boards', 'De remplacer toutes les planches'),
        b('To forbid children from crossing', 'D’interdire le passage aux enfants'),
      ], { voice: 'm', explain: b('« Tant que… ne… pas » = until. The limit applies until the supports have been strengthened.', '« Tant que… ne… pas » = jusqu’au moment où. La limite vaut jusqu’au renforcement des appuis.') }),
      hear('Ma fiche contient des messages de citoyens. Une mère écrit que, sans la passerelle, son fils devrait longer la route, où les camions roulent vite. Un commerçant rappelle que le festival représente une bonne partie de ses ventes de l’hiver. Personne ne réclame la fermeture : tout le monde veut surtout être rassuré.', b('What do the residents want?', 'Que veulent les citoyens ?'), [
        b('To keep using the footbridge safely', 'Continuer à traverser en toute sécurité'),
        b('To cancel this winter’s festival', 'Faire annuler le festival cet hiver'),
        b('To have the footbridge closed', 'Obtenir la fermeture de la passerelle'),
        b('To move the road away from the school', 'Éloigner la route de l’école'),
      ], { voice: 'f', explain: b('The answer is in the last sentence, which sums up the examples.', 'La réponse est dans la dernière phrase, qui résume les exemples.') }),
      say('Selon ma fiche, la réparation complète coûte presque trois fois notre budget.', 'According to my sheet, the complete repair costs almost three times our budget.'),
    ],
    [
      b('Find the mandate, the date and the limits before the details.', 'Trouvez le mandat, l’échéance et les limites avant les détails.'),
      b('Compare, round, conclude: figures become sentences.', 'Comparer, arrondir, conclure : les chiffres deviennent des phrases.'),
      b('Your sheet is unique: if you forget a fact, the group will miss it.', 'Votre fiche est unique : si vous oubliez un fait, il manquera au groupe.'),
    ],
    [['une passerelle', b('a footbridge', 'un petit pont pour les piétons')], ['un appui', b('a support', 'la partie qui porte la structure')], ['fendu', b('split, cracked', 'qui a une fente')], ['rouillé', b('rusty', 'abîmé par la rouille')], ['longer', b('to walk along', 'suivre le bord de')]],
  ),

  lesson(C, 2, ['weigh-solutions-in-a-group', 'comparer-les-solutions-en-groupe'],
    b('Weigh the solutions together', 'Comparer les solutions ensemble'),
    b('Make a hypothesis, point out a risk, find another word when one is missing, and reach an agreement.', 'Faire une hypothèse, signaler un risque, trouver un autre mot quand un mot manque, et arriver à un accord.'),
    [b('Discuss « what if » situations', 'Discuter de situations hypothétiques'), b('Get round a missing word', 'Contourner un mot qui manque'), b('Lead the group to a decision', 'Conduire le groupe à une décision')],
    13,
    [
      card(b('« What if we… ? »', '« Et si on… ? »'), b('To put forward an idea: « et si on » + **imparfait**. To discuss it: the **conditional**. You test an idea, you don’t impose it.', 'Pour lancer une idée : « et si on » + **imparfait**. Pour en discuter : le **conditionnel**. Vous testez une idée, vous ne l’imposez pas.'), {
        ex: [
          ['Et si on limitait le passage à dix personnes ?', 'What if we limited access to ten people?'],
          ['Cela permettrait de garder la passerelle ouverte.', 'That would make it possible to keep the footbridge open.'],
          ['Le risque, c’est que personne ne respecte la limite.', 'The risk is that nobody respects the limit.'],
          ['À moins qu’un surveillant soit présent.', 'Unless an attendant is there.'],
        ],
      }),
      gap(b('Make the hypotheses.', 'Formulez les hypothèses.'), 'Si nous ___ (fermer) la passerelle, les élèves ___ (devoir) longer la route. Et si la municipalité ___ (attendre) le dégel, elle ___ (perdre) les revenus du festival.', ['fermions', 'devraient', 'attendait', 'perdrait'], {
        tr: 'If we closed the footbridge, the pupils would have to walk along the road. And if the town waited for the thaw, it would lose the income from the festival.',
        explain: b('Si + imparfait, conditional in the other half. Never a conditional right after this « si ».', 'Si + imparfait, conditionnel dans l’autre partie. Jamais de conditionnel juste après ce « si ».'),
      }),
      sort(b('Advantage, risk or condition?', 'Avantage, risque ou condition ?'), [b('an advantage', 'un avantage'), b('a risk', 'un risque'), b('a condition', 'une condition')], [
        ['Cela réglerait le problème pour de bon.', 0],
        ['On pourrait dépasser le budget.', 1],
        ['À condition que les travaux commencent lundi.', 2],
        ['Les élèves garderaient un trajet sûr.', 0],
        ['Il se peut que la réparation ne tienne pas.', 1],
        ['C’est faisable, pourvu que la limite soit bien affichée.', 2],
      ]),
      card(b('When the word is missing', 'Quand le mot manque'), b('Under stress, a word may escape you. Don’t stop: **describe it**. In the official grid, using a paraphrase to pass on information is still compatible with a pass.', 'Avec le stress, un mot peut vous échapper. Ne vous arrêtez pas : **décrivez-le**. Dans la grille officielle, utiliser une périphrase pour transmettre une information reste compatible avec la réussite.'), {
        table: {
          head: [b('Missing word', 'Mot qui manque'), b('Way round it', 'Façon de le contourner')],
          rows: [
            ['une barrière', 'ce qui empêche les gens de passer'],
            ['un appui', 'la partie qui porte tout le poids'],
            ['renforcer', 'rendre plus solide'],
            ['une subvention', 'l’argent que le gouvernement donne pour un projet'],
          ],
        },
      }),
      mc(b('You want to say « planches fendues », but the words don’t come. Which solution is best?', 'Vous voulez dire « planches fendues », mais les mots ne viennent pas. Quelle est la meilleure solution ?'), [
        'Les pièces de bois sur lesquelles on marche sont ouvertes par endroits.',
        'Il y a des choses, là, en bas, qui ne vont pas, enfin, vous voyez bien.',
        'Je ne connais pas le mot, alors je passe à l’information suivante.',
        'Attendez, je cherche la ligne et je vous lis ce qui est écrit ici.',
      ], { explain: b('What it is, what it is used for, what is wrong: the group has the information. « Des choses » says nothing.', 'Ce que c’est, à quoi cela sert, ce qui ne va pas : le groupe a l’information. « Des choses » ne dit rien.') }),
      dlg(b('Three engineers, one decision', 'Trois ingénieurs, une décision'), b('You have the sheet on costs. Mathieu and Shirin have the other two.', 'Vous avez la fiche sur les coûts. Mathieu et Shirin ont les deux autres.'), [['Tariq', 'm2'], ['Mathieu', 'm'], ['Shirin', 'f']], [
        [1, 'Pour moi, c’est simple : on ferme tout jusqu’au printemps.', 'For me, it’s simple: we close everything until spring.'],
        [0, { options: ['Ce serait la solution la plus prudente. Mais par où passeraient les enfants ?', 'Tu te trompes complètement, Mathieu. C’est une très mauvaise idée, voyons.', 'D’accord, on ferme. Est-ce que quelqu’un veut écrire la conclusion tout de suite ?'], explain: b('Recognise the merit of the idea, then ask the question that tests it.', 'Reconnaissez l’intérêt de l’idée, puis posez la question qui la met à l’épreuve.') }],
        [2, 'Justement. D’après ma fiche, ils devraient longer la route, avec les camions.', 'Exactly. According to my sheet, they would have to walk along the road, with the trucks.'],
        [1, 'Ah, je n’avais pas cette information. Et une réparation complète ?', 'Ah, I didn’t have that information. And a complete repair?'],
        [0, { options: ['Elle coûterait près de trois fois notre budget, et il faudrait attendre le dégel.', 'Elle coûte ce qui est écrit sur ma fiche. Voulez-vous que je vous lise tout le tableau ?', 'Elle est complète, comme son nom l’indique, donc elle est meilleure.'] }],
        [2, 'Alors, il nous reste la solution provisoire. Est-ce qu’elle est assez sûre ?', 'So that leaves us with the temporary solution. Is it safe enough?'],
        [0, { options: ['Avec une limite de dix personnes, le rapport n’y voit pas de danger immédiat, non ?', 'Oui, sûrement. De toute façon, ce n’est pas nous qui passerons dessus.', 'Je ne sais pas. Le festival est une belle fête, il y a de la musique.'], explain: b('Link two sheets: yours and the inspection report. That is what the group activity is for.', 'Reliez deux fiches : la vôtre et le rapport d’inspection. C’est le but de l’activité de groupe.') }],
        [1, 'C’est exact. À condition que la limite soit respectée.', 'That’s right. Provided that the limit is respected.'],
        [0, 'Donc, réparation provisoire, limite affichée, et réparation complète l’an prochain. Sommes-nous d’accord ?', 'So, temporary repair, limit clearly displayed, and complete repair next year. Do we agree?'],
      ]),
      hear('Je me rallie à votre proposition, mais avec une réserve. Une réparation provisoire a tendance à devenir permanente : tout le monde l’oublie, jusqu’au prochain incident. Je voudrais donc que notre texte fixe une date précise pour la réparation complète. Sinon, dans deux ans, nous serons de nouveau autour de cette table.', b('What is her position?', 'Quelle est sa position ?'), [
        b('She agrees, if a date is set', 'Elle accepte, si une date est fixée'),
        b('She refuses the temporary repair', 'Elle refuse la réparation provisoire'),
        b('She wants to wait another two years', 'Elle veut attendre encore deux ans'),
        b('She thinks the text is too precise', 'Elle trouve le texte trop précis'),
      ], { voice: 'f', explain: b('« Se rallier à » = to accept in the end. « Une réserve » = a condition or a doubt that remains.', '« Se rallier à » = finir par accepter. « Une réserve » = une condition ou un doute qui reste.') }),
      ord(P.order, 'Il faudrait que la limite soit affichée des deux côtés de la rivière.', { tr: 'The limit should be displayed on both sides of the river.' }),
      say('Je me rallie à cette solution, à condition que la limite soit bien affichée.', 'I go along with this solution, provided that the limit is clearly displayed.'),
    ],
    [
      b('Si + imparfait, conditional: test an idea without imposing it.', 'Si + imparfait, conditionnel : tester une idée sans l’imposer.'),
      b('A missing word can be described: what it is, what it is for.', 'Un mot qui manque se décrit : ce que c’est, à quoi cela sert.'),
      b('The best contribution links two sheets.', 'La meilleure intervention relie deux fiches.'),
    ],
    [['se rallier à', b('to come round to', 'finir par accepter une idée')], ['une réserve', b('a reservation, a doubt', 'un point sur lequel on hésite')], ['pour de bon', b('for good', 'définitivement')], ['pourvu que', b('provided that', 'à condition que')], ['afficher', b('to display', 'mettre sur un panneau visible')]],
  ),

  lesson(C, 3, ['write-and-explain-a-decision', 'rediger-et-expliquer-une-decision'],
    b('Write and explain the decision', 'Rédiger et expliquer la décision'),
    b('A formal text for the town council, then plain words for a school principal. And how to prepare if you belong to another order.', 'Un texte formel pour la municipalité, puis des mots simples pour une directrice d’école. Et comment vous préparer si vous relevez d’un autre ordre.'),
    [b('Use the neutral style of a report', 'Utiliser le style neutre d’un rapport'), b('Justify a recommendation', 'Justifier une recommandation'), b('Adapt your words to the person', 'Adapter ses mots à la personne')],
    13,
    [
      card(b('The neutral style of a report', 'Le style neutre du rapport'), b('In your text, the facts come first and « je » disappears: use the **passive**, « il est recommandé de », and nouns instead of verbs.', 'Dans votre texte, les faits passent en premier et « je » disparaît : utilisez le **passif**, « il est recommandé de » et des noms au lieu de verbes.'), {
        table: {
          head: [b('In the discussion', 'Dans la discussion'), b('In the text', 'Dans le texte')],
          rows: [
            ['On a regardé trois solutions.', 'Trois solutions ont été étudiées.'],
            ['Je pense qu’il faut réparer vite.', 'Il est recommandé de réparer sans tarder.'],
            ['Si on ferme, ça va embêter les élèves.', 'La fermeture pénaliserait les élèves.'],
          ],
        },
      }),
      pairs(b('Match each verb with its noun.', 'Associez chaque verbe à son nom.'), [
        ['réparer', 'la réparation'],
        ['fermer', 'la fermeture'],
        ['remplacer', 'le remplacement'],
        ['essayer', 'l’essai'],
        ['afficher', 'l’affichage'],
      ], true),
      gap(b('Put the sentences in the passive (passé composé).', 'Mettez les phrases au passif (passé composé).'), 'La passerelle ___ (inspecter) la semaine dernière. Des vibrations ___ (signaler) par plusieurs citoyens.', ['a été inspectée', 'ont été signalées'], {
        tr: 'The footbridge was inspected last week. Vibrations were reported by several residents.',
        explain: b('« A été » or « ont été » + participle, which agrees with the subject: la passerelle, des vibrations.', '« A été » ou « ont été » + participe, qui s’accorde avec le sujet : la passerelle, des vibrations.'),
      }),
      mc(b('Proofreading: which sentence is correct?', 'Relecture : quelle phrase est correcte ?'), [
        'Bien que cette solution soit temporaire, elle répond aux besoins actuels.',
        'Bien que cette solution est temporaire, elle répond aux besoins actuels.',
        'Bien que cette solution soit temporaire, elle répond aux besoins actuelles.',
        'Bien que cette solution soit temporaire, elle réponds aux besoins actuels.',
      ], { explain: b('« Bien que » + subjunctive (soit). « Besoins » is masculine. « Elle répond », with no s.', '« Bien que » + subjonctif (soit). « Besoins » est masculin. « Elle répond », sans s.') }),
      write(b('Your recommendation (150 to 220 words)', 'Votre recommandation (150 à 220 mots)'), b('Write to the director general of the municipality. Describe the state of the footbridge, compare the solutions, recommend one and justify it. End with what must happen next.', 'Écrivez au directeur général de la municipalité. Décrivez l’état de la passerelle, comparez les solutions, recommandez-en une et justifiez-la. Terminez en indiquant les étapes suivantes.'), 150, 220, [
        b('The facts, in the passive', 'Les faits, au passif'),
        b('Why the other solutions are not chosen', 'Pourquoi les autres solutions sont écartées'),
        b('One recommendation, with two reasons', 'Une recommandation, avec deux raisons'),
        b('A follow-up with a date', 'Un suivi avec une date'),
      ], 'Objet : passerelle de l’école\n\nMonsieur le Directeur général,\n\nLa passerelle qui relie l’école au village a été inspectée la semaine dernière. Deux appuis sont rouillés et plusieurs planches sont fendues. Des vibrations ont aussi été signalées par des citoyens.\n\nTrois solutions ont été étudiées. La réparation complète serait la plus durable, mais elle dépasse le budget de cette année et ne peut pas commencer avant le dégel. Quant à la fermeture totale, elle obligerait les élèves à longer la route, ce qui créerait un autre danger.\n\nNous recommandons donc une réparation provisoire. Elle respecte le budget et peut être terminée avant le festival. D’ici là, le passage devrait être limité à dix personnes à la fois, comme le demande le rapport d’inspection. Cette limite devrait être affichée des deux côtés de la rivière.\n\nBien que cette solution réponde aux besoins actuels, elle reste temporaire. Il est donc essentiel que la réparation complète soit inscrite au budget de l’an prochain, avec une date de début.\n\nNous demeurons à votre disposition pour toute question.', {
        phrases: ['… a été inspectée…', 'Quant à…', 'Nous recommandons donc…', 'Bien que… soit…'],
        modelNote: b('Give a reason for each rejected solution. Without that, the reader wonders whether you thought of it.', 'Donnez une raison pour chaque solution écartée. Sans cela, le lecteur se demande si vous y avez pensé.'),
      }),
      hear('Bonjour, je dirige l’école primaire. J’ai lu votre recommandation. Dix personnes à la fois, je veux bien, mais j’ai cent quarante élèves qui sortent à la même heure. Et je viens d’apprendre que le terrain près de la route sera en travaux dès lundi. Que dois-je dire aux parents ?', b('Which new fact does she bring?', 'Quel fait nouveau apporte-t-elle ?'), [
        b('There will be construction beside the road', 'Il y aura des travaux près de la route'),
        b('The school is going to close', 'L’école va fermer ses portes'),
        b('The parents have signed a petition', 'Les parents ont signé une pétition'),
        b('The number of pupils will increase', 'Le nombre d’élèves va augmenter'),
      ], { voice: 'f2', explain: b('« Je viens d’apprendre que… » introduces the new fact. The number of pupils explains the problem, but it does not change.', '« Je viens d’apprendre que… » introduit le fait nouveau. Le nombre d’élèves explique le problème, mais il ne change pas.') }),
      dlg(b('Explaining without jargon', 'Expliquer sans jargon'), b('The evaluator plays the school principal.', 'L’évaluatrice joue la directrice de l’école.'), [['Vous', 'm'], ['La directrice', 'f2']], [
        [1, 'Soyons clairs : est-ce que la passerelle est dangereuse, oui ou non ?', 'Let’s be clear: is the footbridge dangerous, yes or no?'],
        [0, { options: ['D’après l’inspection, il n’y a pas de danger immédiat si la limite de dix personnes est respectée.', 'Les appuis présentent une corrosion qui altère leur capacité portante, d’où la charge maximale prescrite.', 'Mais non, voyons, il n’y a aucun danger. Vos élèves peuvent traverser comme ils veulent, quand ils veulent.'], explain: b('Answer the question first, and state the condition. No jargon, no empty promise.', 'Répondez d’abord à la question, en précisant la condition. Ni jargon ni promesse en l’air.') }],
        [1, 'Dix ! J’ai cent quarante élèves qui sortent en même temps.', 'Ten! I have a hundred and forty pupils who leave at the same time.'],
        [0, { options: ['On pourrait organiser la sortie par classe, avec un adulte de chaque côté.', 'La limite est de dix personnes, madame. Je ne peux pas la changer.', 'Cent quarante, c’est beaucoup. Votre école est plus grande que je croyais.'] }],
        [1, 'C’est possible, mais cela prendra du temps. Et ces travaux près de la route ?', 'It’s possible, but it will take time. And that construction near the road?'],
        [0, { options: ['Je n’étais pas au courant. J’en parle à la municipalité aujourd’hui et je vous rappelle.', 'C’est écrit dans notre texte, madame. Il faudrait peut-être le relire.', 'Ces travaux ne relèvent pas de mon mandat, donc je ne peux rien en dire.'], explain: b('« Je n’étais pas au courant » is a good answer if you say straight away what you are going to do.', '« Je n’étais pas au courant » est une bonne réponse si vous dites aussitôt ce que vous allez faire.') }],
        [1, 'Merci. Et pour les parents, qu’est-ce que je leur écris ?', 'Thank you. And what do I write to the parents?'],
        [0, 'Dites-leur que nous recommandons une réparation avant le festival et une surveillance d’ici là.', 'Tell them that we recommend a repair before the festival and supervision until then.'],
      ]),
      tip(b('You belong to another order?', 'Vous relevez d’un autre ordre ?'), b('The four parts are the same: only the case and, depending on the profession, the length of the text change. Prepare your own cases: a person, a problem, two opinions that differ, and someone to reassure. The Office also offers a fictional case, a video and specialised vocabularies on its website. The examples below are ours.', 'Les quatre parties sont les mêmes : seuls le cas et, selon la profession, la longueur du texte changent. Préparez vos propres cas : une personne, un problème, deux avis différents et quelqu’un à rassurer. L’Office offre aussi un cas fictif, une vidéo et des vocabulaires spécialisés sur son site. Nous avons imaginé les exemples ci-dessous.'), {
        table: {
          head: [b('Profession', 'Profession'), b('A case to imagine', 'Un cas à imaginer'), b('A person to reassure', 'Une personne à rassurer')],
          rows: [
            [b('Accountant', 'Comptable'), b('a family business with late payments', 'une entreprise familiale qui paie en retard'), b('the owner', 'la propriétaire')],
            [b('Dentist', 'Dentiste'), b('a young patient who keeps cancelling', 'un jeune patient qui annule sans cesse ses rendez-vous'), b('his mother', 'sa mère')],
            [b('Social worker', 'Travailleuse ou travailleur social'), b('a teenager who has stopped going to school', 'un adolescent qui ne va plus à l’école'), b('his father', 'son père')],
          ],
        },
      }),
      say('D’après l’inspection, il n’y a pas de danger immédiat si la limite est respectée.', 'According to the inspection, there is no immediate danger if the limit is respected.'),
    ],
    [
      b('Text: facts, solutions set aside, recommendation, follow-up.', 'Texte : faits, solutions écartées, recommandation, suivi.'),
      b('Same decision, two registers: neutral on paper, simple in conversation.', 'Une même décision, deux registres : neutre à l’écrit, simple à l’oral.'),
      b('« Je n’étais pas au courant » + an action: a professional answer.', '« Je n’étais pas au courant » + une action : une réponse professionnelle.'),
    ],
    [['sans tarder', b('without delay', 'le plus vite possible')], ['écarter une solution', b('to rule out a solution', 'ne pas la choisir')], ['pénaliser', b('to penalise, to put at a disadvantage', 'causer un désavantage')], ['relever de', b('to come under', 'dépendre de')], ['être au courant', b('to be aware', 'savoir, être informé')]],
  ),
];

import type { CourseAbout, McqStep } from '../../types';
import { b, card, culture, doc, exam, gap, lesson, mc, ord, P, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    '« Principes et valeurs de la République » is one of the two biggest themes of the French civic exam: 11 questions out of 40, and six of them are real-life situations. This course teaches the motto, the symbols and the principle of laïcité in clear French, then shows how these values apply at school, at the town hall and at work. The questions are asked in French, as in the exam. Facts checked against the Interior Ministry’s revision sheets in December 2026; check the official website again before you register.',
    '« Principes et valeurs de la République » est l’un des deux thèmes les plus importants de l’examen civique : 11 questions sur 40, dont six mises en situation. Ce cours présente la devise, les symboles et la laïcité dans un français clair, puis montre comment ces valeurs s’appliquent à l’école, à la mairie et au travail. Les questions sont posées en français, comme à l’examen. Informations vérifiées en décembre 2026 à partir des fiches de révision du ministère de l’Intérieur ; consultez de nouveau le site officiel avant de vous inscrire.',
  ),
  outcomes: [
    b('Recognise the symbols of the French Republic', 'Reconnaître les symboles de la République française'),
    b('Explain laïcité in simple words', 'Expliquer la laïcité avec des mots simples'),
    b('Say who must be neutral, and who is free to show a religion', 'Dire qui doit être neutre et qui peut montrer sa religion'),
    b('Apply liberty, equality and fraternity to everyday situations', 'Appliquer la liberté, l’égalité et la fraternité à des situations du quotidien'),
  ],
};

/** An exam question: asked and answered in French, explained in the learner's language. */
const q = (fr: string, options: string[], en: string, exp: string): McqStep => mc(P.choose, options, { fr, explain: b(en, exp) });

const C = 'civic-values';
export default [
  lesson(C, 1, ['the-motto-and-the-symbols', 'la-devise-et-les-symboles'],
    b('The motto and the symbols', 'La devise et les symboles'),
    b('Liberté, Égalité, Fraternité, the flag, the anthem, Marianne and 14 July.', 'Liberté, Égalité, Fraternité, le drapeau, l’hymne, Marianne et le 14 juillet.'),
    [b('Know the official symbols', 'Connaître les symboles officiels'), b('Understand the three words of the motto', 'Comprendre les trois mots de la devise'), b('Prepare for the three exam questions on this topic', 'Se préparer aux trois questions de l’examen sur ce sujet')],
    13,
    [
      exam(b('11 questions out of 40', '11 questions sur 40'), b('This theme has **3 questions** on the motto and symbols, **2** on laïcité and **6 situations**. The exam is in French: here, questions and answers stay in French, and explanations help you understand.', 'Ce thème compte **3 questions** sur la devise et les symboles, **2** sur la laïcité et **6 mises en situation**. L’examen est en français : ici aussi, les questions et les réponses sont en français.')),
      card(b('The symbols', 'Les symboles'), b('You see them on town halls, on coins, on stamps and on official letters.', 'On les voit sur les mairies, les pièces de monnaie, les timbres et les courriers officiels.'), {
        table: {
          head: [b('Symbol', 'Symbole'), b('What to remember', 'À retenir')],
          rows: [
            ['la devise', '« Liberté, Égalité, Fraternité »'],
            ['le drapeau', b('blue, white, red: le drapeau tricolore', 'bleu, blanc, rouge : le drapeau tricolore')],
            ['l’hymne national', b('La Marseillaise, written by Rouget de Lisle in 1792', 'La Marseillaise, écrite par Rouget de Lisle en 1792')],
            ['Marianne', b('a woman with a red cap, « le bonnet phrygien », a sign of freedom', 'une femme avec un bonnet phrygien, signe de liberté')],
            ['la fête nationale', b('14 July', 'le 14 juillet')],
          ],
        },
      }),
      q('Quelle est la devise de la République française ?', ['Liberté, Égalité, Fraternité', 'Travail, Famille, Patrie', 'Unie dans la diversité', 'Paix, Justice, Travail'], '« Unie dans la diversité » is the motto of the European Union. « Travail, Famille, Patrie » was the motto of the Vichy regime.', '« Unie dans la diversité » est la devise de l’Union européenne. « Travail, Famille, Patrie » était celle du régime de Vichy.'),
      card(b('Three words, three ideas', 'Trois mots, trois idées'), b('In the exam, one of these three words is often hidden behind a situation.', 'À l’examen, l’un de ces trois mots se cache souvent derrière une mise en situation.'), {
        points: [
          b('**Liberté**: doing what does not harm others.', '**Liberté** : faire ce qui ne nuit pas aux autres.'),
          b('**Égalité**: the same rights and the same law for everybody, women and men, whatever their origin or religion.', '**Égalité** : les mêmes droits et la même loi pour tous, femmes et hommes, quelles que soient l’origine ou la religion.'),
          b('**Fraternité**: helping each other. Social security and taxes put it into practice.', '**Fraternité** : s’aider les uns les autres. La sécurité sociale et les impôts la rendent concrète.'),
        ],
      }),
      sort(b('Which word of the motto?', 'Quel mot de la devise ?'), ['Liberté', 'Égalité', 'Fraternité'], [
        ['Je choisis mon métier.', 0],
        ['Une femme et un homme ont le même salaire pour le même travail.', 1],
        ['Une association distribue des repas.', 2],
        ['Je peux critiquer le gouvernement.', 0],
        ['La loi est la même pour un ministre et pour un ouvrier.', 1],
        ['Chacun participe aux dépenses de santé.', 2],
      ]),
      culture(b('14 July', 'Le 14 juillet'), b('On **14 July 1789**, the people of Paris took the Bastille, a royal prison. One year later, on 14 July 1790, the whole country celebrated its unity: la **fête de la Fédération**. Today there is a military parade in Paris, and there are dances and fireworks all over France.', 'Le **14 juillet 1789**, les Parisiens prennent la Bastille, une prison du roi. Un an plus tard, le 14 juillet 1790, tout le pays célèbre son unité : c’est la **fête de la Fédération**. Aujourd’hui, il y a un défilé militaire à Paris, des bals et des feux d’artifice dans toute la France.')),
      q('Que porte Marianne sur la tête ?', ['Un bonnet phrygien', 'Une couronne de reine', 'Un casque de soldat', 'Un chapeau de paille'], 'The Phrygian cap is a sign of freedom.', 'Le bonnet phrygien est un signe de liberté.'),
      q('Quel animal est un emblème célèbre de la France, mais pas un symbole officiel ?', ['Le coq', 'Le lion', 'L’aigle', 'Le cheval'], 'You see the rooster on the shirts of French sports teams.', 'On voit le coq sur les maillots des équipes de France.'),
      card(b('Four words from the Constitution', 'Quatre mots de la Constitution'), b('Article 1: « La France est une République **indivisible, laïque, démocratique et sociale**. »', 'Article 1er : « La France est une République **indivisible, laïque, démocratique et sociale**. »')),
      pairs(b('Match each word with its meaning.', 'Associez chaque mot à son sens.'), [
        ['indivisible', b('the same law everywhere', 'la même loi partout')],
        ['laïque', b('no official religion', 'pas de religion officielle')],
        ['démocratique', b('the people choose by voting', 'le peuple choisit en votant')],
        ['sociale', b('the weakest are protected', 'les plus fragiles sont protégés')],
      ]),
    ],
    [
      b('Motto: Liberté, Égalité, Fraternité. Anthem: La Marseillaise. National day: 14 July.', 'Devise : Liberté, Égalité, Fraternité. Hymne : La Marseillaise. Fête nationale : le 14 juillet.'),
      b('The rooster is famous, but it is not an official symbol.', 'Le coq est célèbre, mais ce n’est pas un symbole officiel.'),
      b('France is indivisible, laïque, démocratique et sociale.', 'La France est indivisible, laïque, démocratique et sociale.'),
    ],
    [['la devise', b('the motto', 'phrase qui résume des valeurs')], ['l’hymne', b('the anthem', 'chant officiel d’un pays')], ['un défilé', b('a parade', 'marche en groupe dans la rue')], ['nuire à', b('to harm', 'faire du mal à')]],
  ),

  lesson(C, 2, ['laicite', 'la-laicite'],
    b('Laïcité', 'La laïcité'),
    b('Freedom to believe or not, a neutral State: understand the law of 1905 and its rules today.', 'Liberté de croire ou de ne pas croire, neutralité de l’État : comprendre la loi de 1905 et ses règles actuelles.'),
    [b('Define laïcité', 'Définir la laïcité'), b('Know who must be neutral', 'Savoir qui doit être neutre'), b('Avoid the most common mistake', 'Éviter l’erreur la plus fréquente')],
    13,
    [
      card(b('What laïcité means', 'Ce que veut dire la laïcité'), b('**Laïcité** is a French word that is difficult to translate. It rests on three ideas.', 'La **laïcité** repose sur trois idées.'), {
        points: [
          b('**Freedom**: everybody can believe, not believe, or change religion.', '**La liberté** : chacun peut croire, ne pas croire ou changer de religion.'),
          b('**Separation**: the State does not run religions and does not pay for them.', '**La séparation** : l’État ne dirige pas les religions et ne les finance pas.'),
          b('**Neutrality**: the State and its employees treat everybody in the same way.', '**La neutralité** : l’État et ses agents traitent tout le monde de la même façon.'),
        ],
      }),
      q('En quelle année la loi de séparation des Églises et de l’État a-t-elle été votée ?', ['1905', '1789', '1945', '1958'], 'It is the law of 9 December 1905. Laïcité day is held every year on 9 December.', 'C’est la loi du 9 décembre 1905. La journée de la laïcité a lieu chaque année le 9 décembre.'),
      card(b('Who must be neutral?', 'Qui doit être neutre ?'), b('This is the most useful table of the course.', 'C’est le tableau le plus utile du cours.'), {
        table: {
          head: [b('Person', 'Personne'), b('Rule', 'Règle')],
          rows: [
            ['un agent public (mairie, hôpital, préfecture, école)', b('must be neutral: no religious sign at work', 'doit être neutre : pas de signe religieux au travail')],
            ['un usager (la personne qui vient au guichet)', b('is free to wear a sign', 'peut porter un signe religieux')],
            ['un élève de l’école, du collège ou du lycée public', b('no sign that shows a religion very visibly (law of 2004)', 'pas de signe religieux très visible (loi de 2004)')],
            ['un étudiant à l’université', b('is free to wear a sign', 'peut porter un signe religieux')],
          ],
        },
      }),
      sort(b('Allowed or not?', 'Autorisé ou interdit ?'), [b('allowed', 'autorisé'), b('not allowed', 'interdit')], [
        ['Une usagère porte un voile au guichet de la mairie.', 0],
        ['Un employé de la préfecture porte une grande croix au travail.', 1],
        ['Un élève de collège public porte une kippa en classe.', 1],
        ['Une étudiante porte un voile à l’université.', 0],
        ['Un homme prie dans une mosquée.', 0],
        ['Un professeur de lycée public parle en faveur de sa religion en classe.', 1],
      ], { explain: b('Ask yourself one question: is this person working for the State, or using a public service? One exception: pupils at state schools are users, but the law of 2004 forbids them very visible religious signs.', 'Posez-vous une question : cette personne travaille-t-elle pour l’État, ou utilise-t-elle un service public ? Une exception : les élèves de l’école publique sont des usagers, mais la loi de 2004 leur interdit les signes religieux très visibles.') }),
      trap(b('Laïcité is not against religions', 'La laïcité n’est pas contre les religions'), b('A frequent wrong answer: « la laïcité interdit les religions ». It is the opposite: it **protects** the freedom to practise a religion or to have none, as long as public order is respected.', 'Une mauvaise réponse fréquente : « la laïcité interdit les religions ». C’est le contraire : elle **protège** la liberté de pratiquer une religion ou de ne pas en avoir, dans le respect de l’ordre public.')),
      q('Que garantit la laïcité ?', ['La liberté de croire ou de ne pas croire', 'L’interdiction des religions', 'Une religion officielle', 'Le financement des lieux de culte par l’État'], 'Freedom of conscience is the heart of laïcité.', 'La liberté de conscience est au cœur de la laïcité.'),
      doc({ look: 'notice', title: b('Notice in a public hospital', 'Affiche dans un hôpital public'), text: 'CHARTE DE LA LAÏCITÉ DANS LES SERVICES PUBLICS\n\nTous les usagers sont égaux devant le service public.\nLes agents ne montrent pas leurs convictions religieuses.\nLes usagers ne peuvent pas refuser un agent, ni exiger une adaptation du service, au nom de leur religion.' },
        P.read, ['Il ne peut pas le refuser pour cette raison.', 'Il peut le refuser s’il écrit une lettre.', 'Il peut exiger un médecin de sa religion.', 'L’hôpital doit adapter le service pour lui.'],
        { fr: 'Au nom de sa religion, un patient refuse le médecin de service. Que dit l’affiche ?', explain: b('The last sentence answers: users cannot refuse a member of staff in the name of their religion.', 'La dernière phrase répond : un usager ne peut pas refuser un agent au nom de sa religion.') }),
      gap(P.completeText, 'La France est une République laïque. L’État ne reconnaît aucune ___ officielle. Les agents publics doivent rester ___. Chacun est ___ de croire ou de ne pas croire.', ['religion', 'neutres', 'libre'], {
        choices: [['religion', 'langue', 'fête'], ['neutres', 'absents', 'croyants'], ['libre', 'obligé', 'interdit']],
        tr: 'France is a secular Republic. The State recognises no official religion. Public employees must remain neutral. Everyone is free to believe or not to believe.',
      }),
      say('La laïcité, c’est la liberté de croire ou de ne pas croire.', 'Laïcité is the freedom to believe or not to believe.'),
    ],
    [
      b('Law of 9 December 1905: the State and religions are separate.', 'Loi du 9 décembre 1905 : l’État et les religions sont séparés.'),
      b('Public employees are neutral; users are free.', 'Les agents publics sont neutres ; les usagers sont libres.'),
      b('In state schools, very visible religious signs are forbidden (2004).', 'À l’école publique, les signes religieux très visibles sont interdits (2004).'),
    ],
    [['croire', b('to believe', 'avoir une religion, une conviction')], ['un agent public', b('a public employee', 'personne qui travaille pour l’État, une mairie…')], ['un usager', b('a user of a public service', 'personne qui utilise un service public')], ['un lieu de culte', b('a place of worship', 'église, mosquée, synagogue, temple…')]],
  ),

  lesson(C, 3, ['values-in-everyday-life', 'les-valeurs-au-quotidien'],
    b('The values in everyday life', 'Les valeurs au quotidien'),
    b('Six situations, as in the exam: decide what a citizen can, must or must not do.', 'Six situations, comme à l’examen : décider ce que l’on peut, ce que l’on doit ou ce que l’on ne doit pas faire.'),
    [b('Use a three-step method', 'Utiliser une méthode en trois étapes'), b('Recognise discrimination', 'Reconnaître une discrimination'), b('Know who can help', 'Savoir qui peut aider')],
    13,
    [
      tip(b('Three questions to ask yourself', 'Trois questions à se poser'), b('**1. Which value?** Liberty, equality, fraternity or laïcité. **2. Does it harm somebody?** Freedom stops there. **3. Which answer is calm and legal?** The right answer is never violent, and never « do nothing » when a person is in danger.', '**1. Quelle valeur ?** Liberté, égalité, fraternité ou laïcité. **2. Est-ce que cela nuit à quelqu’un ?** La liberté s’arrête là. **3. Quelle réponse est calme et légale ?** La bonne réponse n’est jamais violente, et ce n’est jamais « ne rien faire » quand une personne est en danger.')),
      q('Lors d’un entretien d’embauche, le recruteur demande à Inès si elle veut avoir des enfants. Que peut-on dire ?', ['Cette question est interdite.', 'Cette question est obligatoire.', 'Inès doit répondre oui.', 'La question est interdite seulement pour les hommes.'], 'An employer can only ask about skills. Family, religion and origin are private.', 'Un employeur peut seulement interroger sur les compétences. La famille, la religion et l’origine sont privées.'),
      q('Un voisin met de la musique très fort à 2 heures du matin. Il dit : « Je suis libre chez moi. » A-t-il raison ?', ['Non, sa liberté ne doit pas nuire aux autres.', 'Oui, chacun fait ce qu’il veut chez soi.', 'Oui, si la musique est française.', 'Non, la musique est interdite en France.'], 'Freedom means doing what does not harm others. You can be fined for making noise at night.', 'La liberté consiste à faire ce qui ne nuit pas aux autres. Le tapage nocturne peut être puni d’une amende.'),
      q('Un propriétaire refuse de louer son appartement à Moussa à cause de son nom. Comment appelle-t-on cela ?', ['Une discrimination', 'Une liberté du propriétaire', 'Une contravention de stationnement', 'Un droit de préférence'], 'Refusing a flat, a job or a service because of origin, sex, religion or disability is punished by law.', 'Refuser un logement, un emploi ou un service à cause de l’origine, du sexe, de la religion ou d’un handicap est puni par la loi.'),
      card(b('Who can help?', 'Qui peut aider ?'), b('The **Défenseur des droits** helps, free of charge, people who suffer discrimination or who have a conflict with a public service. You can also go to the police or the gendarmerie to file a complaint: **porter plainte**.', 'Le **Défenseur des droits** aide gratuitement les personnes victimes de discrimination ou en conflit avec un service public. On peut aussi aller à la police ou à la gendarmerie pour **porter plainte**.')),
      q('Léa veut travailler. Son mari n’est pas d’accord. Que dit la loi ?', ['Léa peut travailler sans l’accord de son mari.', 'Léa doit demander une autorisation à la mairie.', 'Le mari décide.', 'Léa doit attendre que ses enfants soient grands.'], 'Women and men have the same rights. A wife has not needed her husband’s permission to work since 1965.', 'Les femmes et les hommes ont les mêmes droits. Depuis 1965, une femme n’a plus besoin de l’accord de son mari pour travailler.'),
      q('À la piscine municipale, un groupe demande des horaires séparés pour les femmes et les hommes au nom de sa religion. Quel principe la mairie doit-elle respecter ?', ['La neutralité et l’égalité devant le service public', 'La priorité au groupe le plus nombreux', 'La liberté de chaque groupe de choisir ses horaires', 'Le respect de toutes les demandes des usagers'], 'A user cannot demand that a public service change its rules in the name of a religion.', 'Un usager ne peut pas exiger qu’un service public change ses règles au nom d’une religion.'),
      q('Karim n’a pas d’enfants. Il demande pourquoi ses impôts paient les écoles. Que peut-on lui répondre ?', ['Les impôts financent les services utiles à tous.', 'Il peut demander à ne pas payer cette partie.', 'Seuls les parents paient les écoles publiques.', 'Les impôts sont réservés aux hôpitaux.'], 'Schools, hospitals, roads, security: everybody contributes, even to services they do not use. Taxes are fraternity put into practice.', 'Les écoles, les hôpitaux, les routes, la sécurité : chacun participe, même pour les services qu’il n’utilise pas. Les impôts, c’est la fraternité en pratique.'),
      ord(P.order, 'La liberté consiste à faire ce qui ne nuit pas aux autres.', { tr: 'Freedom means doing what does not harm others.', alt: ['La liberté consiste à ne pas faire ce qui nuit aux autres.', 'La liberté ne consiste pas à faire ce qui nuit aux autres.'] }),
      tip(b('Keep the official list at hand', 'Gardez la liste officielle sous la main'), b('The ministry publishes all the knowledge questions, free of charge: on **formation-civique.interieur.gouv.fr** for residence cards, and on **immigration.interieur.gouv.fr** for naturalisation. The situations are never published: that is why you need the method, not only your memory.', 'Le ministère publie gratuitement toutes les questions de connaissance : sur **formation-civique.interieur.gouv.fr** pour les cartes de séjour et de résident, et sur **immigration.interieur.gouv.fr** pour la naturalisation. Les mises en situation ne sont jamais publiées : il vous faut donc une méthode, pas seulement de la mémoire.')),
    ],
    [
      b('Which value? Does it harm somebody? Which answer is calm and legal?', 'Quelle valeur ? Est-ce que cela nuit à quelqu’un ? Quelle réponse est calme et légale ?'),
      b('Origin, sex, religion, disability: refusing somebody for these reasons is discrimination.', 'Origine, sexe, religion, handicap : refuser quelqu’un pour ces raisons est une discrimination.'),
      b('The Défenseur des droits helps free of charge.', 'Le Défenseur des droits aide gratuitement.'),
    ],
    [['un entretien d’embauche', b('a job interview', 'rendez-vous pour obtenir un emploi')], ['une discrimination', b('discrimination', 'fait de traiter une personne moins bien à cause de son origine, de son sexe…')], ['porter plainte', b('to file a complaint with the police', 'déclarer à la police que l’on est victime d’une infraction')], ['le tapage nocturne', b('noise at night', 'bruit fort la nuit')]],
  ),
];

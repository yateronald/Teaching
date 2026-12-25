import type { CourseAbout, McqStep } from '../../types';
import { b, card, culture, dlg, doc, exam, gap, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    '« Vivre dans la société française » accounts for 4 of the 40 questions in the civic exam: settling in, health, work and school. It is also the most useful theme in everyday life. This course explains the lease, the carte Vitale, the family doctor, the work contract and the school system, with everyday documents, a conversation at the town hall and exam-style questions in French. Facts checked against the ministry’s revision sheets and the Service Public pages in December 2026.',
    '« Vivre dans la société française » compte 4 questions sur 40 à l’examen civique : s’installer, se soigner, travailler, scolariser ses enfants. C’est aussi le thème le plus utile au quotidien. Ce cours explique le bail, la carte Vitale, le médecin traitant, le contrat de travail et l’école, avec des documents de la vie courante, une conversation à la mairie et des questions en français, comme à l’examen. Informations vérifiées avec les fiches de révision du ministère et les pages de Service Public en décembre 2026.',
  ),
  outcomes: [
    b('Rent a flat and know who pays for what', 'Louer un logement et savoir qui paie quoi'),
    b('Use the health system: doctor, carte Vitale, mutuelle, emergencies', 'Utiliser le système de santé : médecin, carte Vitale, mutuelle, urgences'),
    b('Check a contract and know your rights at work', 'Vérifier un contrat et connaître ses droits au travail'),
    b('Follow your child’s schooling, from maternelle to the baccalauréat', 'Suivre la scolarité de son enfant, de la maternelle au baccalauréat'),
  ],
};

/** An exam question: asked and answered in French, explained in the learner's language. */
const q = (fr: string, options: string[], en: string, exp: string): McqStep => mc(P.choose, options, { fr, explain: b(en, exp) });

const C = 'civic-daily-life';
export default [
  lesson(C, 1, ['settling-in', 's-installer'],
    b('Settling in', 'S’installer'),
    b('Housing, town hall and important life events: birth, marriage, moving house.', 'Le logement, la mairie et les grands moments de la vie : naissance, mariage, déménagement.'),
    [b('Read a lease', 'Lire un bail'), b('Know what a tenant can do', 'Savoir ce que peut faire un locataire'), b('Know the time limits at the town hall', 'Connaître les délais à la mairie')],
    13,
    [
      exam(b('4 questions out of 40', '4 questions sur 40'), b('**1** on settling in, **1** on health, **1** on work, **1** on parents and school. One lesson for the first topic, one for health and work, one for school.', '**1** sur l’installation, **1** sur la santé, **1** sur le travail, **1** sur les parents et l’école. Une leçon pour le premier sujet, une pour la santé et le travail, une pour l’école.')),
      card(b('Renting a home', 'Louer un logement'), b('The **bail** is the written contract between the landlord and the tenant. Never pay without a contract.', 'Le **bail** est le contrat écrit entre le propriétaire et le locataire. Ne payez jamais sans contrat.'), {
        table: {
          head: [b('Word', 'Mot'), b('Meaning', 'Sens')],
          rows: [
            ['le loyer', b('the rent, every month', 'l’argent à payer chaque mois')],
            ['les charges', b('shared costs: water, lift, cleaning', 'les frais communs : eau, ascenseur, ménage')],
            ['le dépôt de garantie', b('money given at the start and returned at the end if there is no damage', 'argent versé au début, rendu à la fin s’il n’y a pas de dégâts')],
            ['l’état des lieux', b('the description of the flat when you arrive and when you leave', 'la description du logement à l’arrivée et au départ')],
            ['l’assurance habitation', b('home insurance, compulsory for the tenant', 'l’assurance du logement, obligatoire pour le locataire')],
          ],
        },
      }),
      sort(b('Who does it?', 'Qui le fait ?'), [b('the tenant', 'le locataire'), b('the landlord', 'le propriétaire')], [
        ['payer le loyer', 0],
        ['prendre une assurance habitation', 0],
        ['changer une vieille chaudière', 1],
        ['fournir un logement en bon état', 1],
        ['changer une ampoule', 0],
        ['réparer le toit', 1],
      ]),
      q('Que peut faire un locataire sans demander l’accord du propriétaire ?', ['Repeindre un mur', 'Casser un mur', 'Changer toutes les fenêtres', 'Vendre l’appartement'], 'A tenant can redecorate, for example repaint. Major work needs the landlord’s written agreement.', 'Le locataire peut refaire la décoration, par exemple la peinture. Pour les gros travaux, il faut l’accord écrit du propriétaire.'),
      doc({ look: 'letter', title: b('Lease (extract)', 'Bail (extrait)'), text: 'CONTRAT DE LOCATION\n\nLogement : 2 pièces, 42 m², 3e étage\nLoyer | 620 € par mois\nCharges | 60 € par mois\nDépôt de garantie | 620 €\n\nLe loyer est à payer avant le 5 de chaque mois.' },
        b('How much does the tenant pay each month in total?', 'Combien le locataire paie-t-il chaque mois au total ?'), ['680 €', '620 €', '1 240 €', '60 €'], { explain: b('Rent + charges = 620 + 60.', 'Loyer + charges = 620 + 60.') }),
      card(b('Important moments: go to the town hall', 'Les grands moments : allez à la mairie'), b('The **état civil** office records births, marriages and deaths.', 'Le service de l’**état civil** enregistre les naissances, les mariages et les décès.'), {
        points: [
          b('**A birth**: declare it within **5 days**, at the town hall of the place of birth.', '**Une naissance** : à déclarer dans les **5 jours**, à la mairie du lieu de naissance.'),
          b('**A marriage**: only the wedding at the town hall has legal value. A religious ceremony can come afterwards. Since 2013, two women or two men can marry.', '**Un mariage** : seul le mariage à la mairie a une valeur légale. Une cérémonie religieuse peut avoir lieu après. Depuis 2013, deux femmes ou deux hommes peuvent se marier.'),
          b('**A new address**: tell the prefecture (for your permit), the health insurance, your bank and your employer.', '**Une nouvelle adresse** : prévenez la préfecture (pour votre titre de séjour), l’Assurance maladie, la banque et l’employeur.'),
        ],
      }),
      q('Quel mariage est reconnu par la loi française ?', ['Le mariage célébré à la mairie', 'Le mariage religieux seulement', 'Le mariage annoncé dans le journal', 'Le mariage décidé par les parents'], 'Civil marriage, celebrated by the mayor or a deputy.', 'Le mariage civil, célébré par le maire ou un adjoint.'),
      dlg(b('A new baby', 'Une naissance'), b('At the town hall desk.', 'Au guichet de la mairie.'), [['Bilal', 'm'], ['L’agente', 'f']], [
        [1, 'Bonjour monsieur, je vous écoute.', 'Hello sir, how can I help?'],
        [0, { options: ['Bonjour, je viens déclarer la naissance de ma fille.', 'Bonjour, je viens chercher ma fille après l’école.', 'Bonjour, je cherche mon passeport depuis ce matin.'] }],
        [1, 'Félicitations ! Elle est née quel jour ?', 'Congratulations! What day was she born?'],
        [0, { options: ['Avant-hier, à l’hôpital de la ville.', 'Dans deux jours, si tout se passe bien.', 'Elle pèse trois kilos deux cents.'] }],
        [1, 'Parfait, vous êtes dans les délais. Vous avez le certificat de l’hôpital ?', 'Perfect, you are within the time limit. Do you have the hospital certificate?'],
        [0, 'Oui, le voici, avec nos pièces d’identité.', 'Yes, here it is, with our identity documents.'],
      ]),
      gap(P.complete, 'On déclare une naissance à la ___ dans les ___ jours.', ['mairie', ['5', 'cinq']]),
    ],
    [
      b('Lease, rent, charges, deposit, inventory, insurance.', 'Bail, loyer, charges, dépôt de garantie, état des lieux, assurance.'),
      b('A birth is declared within 5 days.', 'Une naissance se déclare dans les 5 jours.'),
      b('Only marriage at the town hall has legal value.', 'Seul le mariage à la mairie a une valeur légale.'),
    ],
    [['le locataire', b('the tenant', 'personne qui loue un logement')], ['le propriétaire', b('the owner, the landlord', 'personne à qui appartient le logement')], ['une chaudière', b('a boiler', 'appareil qui chauffe l’eau et la maison')], ['un délai', b('a time limit', 'temps donné pour faire quelque chose')]],
  ),

  lesson(C, 2, ['health-and-work', 'sante-et-travail'],
    b('Health and work', 'La santé et le travail'),
    b('From the family doctor to the work contract: know your rights and your steps.', 'Du médecin traitant au contrat de travail : connaître ses droits et ses démarches.'),
    [b('Understand who pays for care', 'Comprendre qui paie les soins'), b('Choose between doctor, pharmacy and emergencies', 'Choisir entre médecin, pharmacie et urgences'), b('Know six rules at work', 'Connaître six règles du travail')],
    13,
    [
      card(b('Who pays for my care?', 'Qui paie mes soins ?'), b('Your costs are paid back in two parts, by two organisations.', 'Le remboursement se fait en deux parties, par deux organismes.'), {
        table: {
          head: [b('Word', 'Mot'), b('Role', 'Rôle')],
          rows: [
            ['l’Assurance maladie', b('pays back a large part of the costs. Joining is compulsory', 'rembourse une grande partie des frais. L’inscription est obligatoire')],
            ['la carte Vitale', b('green card that proves your rights. It is not a bank card', 'carte verte qui prouve vos droits. Ce n’est pas une carte bancaire')],
            ['la mutuelle', b('extra insurance that adds to this reimbursement', 'assurance qui complète le remboursement')],
            ['le tiers payant', b('you don’t advance the part paid by the Assurance maladie', 'vous n’avancez pas la part payée par l’Assurance maladie')],
            ['le médecin traitant', b('the doctor you choose and see first', 'le médecin que vous choisissez et voyez en premier')],
          ],
        },
      }),
      q('À quoi sert la carte Vitale ?', ['À être remboursé de ses soins', 'À payer ses courses en magasin', 'À prendre le train moins cher', 'À voter aux élections'], 'You show it to the doctor and at the pharmacy.', 'On la présente au médecin et à la pharmacie.'),
      sort(b('Where do you go first?', 'Où aller en premier ?'), [b('the pharmacy', 'la pharmacie'), b('the family doctor', 'le médecin traitant'), b('call 15', 'appeler le 15')], [
        ['un petit rhume', 0], ['mal au dos depuis deux semaines', 1], ['une forte douleur à la poitrine', 2], ['renouveler un traitement', 1], ['une personne qui ne respire plus', 2], ['un conseil pour une petite brûlure', 0],
      ]),
      culture(b('Confidentiality and consent', 'Secret médical et consentement'), b('A doctor cannot repeat what you say, not even to your husband, your wife or your employer: this is **le secret médical**. No treatment is given without your agreement, except in an emergency when you cannot express yourself.', 'Un médecin ne peut pas répéter ce que vous lui dites, même à votre mari, à votre femme ou à votre employeur : c’est **le secret médical**. Aucun soin n’est donné sans votre accord, sauf en urgence, si vous ne pouvez pas vous exprimer.')),
      card(b('Six rules at work', 'Six règles au travail'), b('They are in the **Code du travail**, and they protect everybody, French or foreign.', 'Elles sont dans le **Code du travail** et protègent tout le monde, français ou étranger.'), {
        points: [
          b('**35 hours** a week is the legal working time. Overtime is paid or given back as time off.', '**35 heures** par semaine : c’est la durée légale. Les heures supplémentaires sont payées ou récupérées.'),
          b('The **SMIC** is the minimum hourly wage. There are few exceptions, for example apprentices and some employees under 18.', 'Le **SMIC** est le salaire horaire minimum. Il y a peu d’exceptions : les apprentis et certains salariés de moins de 18 ans, par exemple.'),
          b('You can work from **16**, but you need your parents’ permission until you are 18.', 'On peut travailler dès **16 ans**, mais il faut l’autorisation de ses parents avant 18 ans.'),
          b('**5 weeks** of paid holiday for a full year.', '**5 semaines** de congés payés pour une année complète.'),
          b('Every employee can join a **trade union** and go on strike.', 'Chaque salarié peut adhérer à un **syndicat** et faire grève.'),
          b('**Undeclared work is forbidden**. The employer risks a heavy penalty, and the employee builds up no rights to unemployment benefit or a pension.', '**Le travail non déclaré est interdit**. L’employeur risque une lourde peine, et le salarié ne cotise ni pour le chômage ni pour la retraite.'),
        ],
      }),
      q('Quelle est la première démarche pour chercher un emploi ?', ['S’inscrire à France Travail', 'S’inscrire à la mairie', 'Aller à la préfecture', 'Écrire à l’Assurance maladie'], 'France Travail is the public employment service. It used to be called Pôle emploi.', 'France Travail est le service public de l’emploi. Avant, il s’appelait Pôle emploi.'),
      doc({ look: 'page', title: b('Work contract (extract)', 'Contrat de travail (extrait)'), text: 'CONTRAT À DURÉE DÉTERMINÉE (CDD)\n\nPoste : aide-cuisinier\nDu 1er avril au 30 septembre\nDurée du travail | 35 heures par semaine\nSalaire | SMIC horaire\nPériode d’essai | 2 semaines' },
        b('What kind of contract is it?', 'De quel type de contrat s’agit-il ?'), [
          b('A contract with an end date', 'Un contrat avec une date de fin'),
          b('A permanent contract', 'Un contrat sans date de fin'),
          b('A contract for a flat', 'Un contrat pour un logement'),
          b('An unpaid contract', 'Un contrat sans salaire'),
        ], { explain: b('CDD = end date. CDI = no end date.', 'CDD = une date de fin. CDI = pas de date de fin.') }),
      q('Un employeur veut licencier une salariée parce qu’elle est enceinte. Est-ce possible ?', ['Non, c’est interdit.', 'Non, sauf dans les petites entreprises.', 'Oui, avec un mois de salaire.', 'Oui, si elle est étrangère.'], 'Pregnancy can never be a reason for dismissal. The conseil de prud’hommes judges conflicts between employees and employers.', 'La grossesse n’est jamais un motif de licenciement. Le conseil de prud’hommes juge les conflits entre salariés et employeurs.'),
      ord(P.order, 'Je voudrais prendre rendez-vous avec mon médecin traitant.', { tr: 'I would like to make an appointment with my family doctor.' }),
      say('Est-ce que je peux avoir une copie de mon contrat, s’il vous plaît ?', 'Can I have a copy of my contract, please?'),
    ],
    [
      b('Assurance maladie pays back a part, the mutuelle adds to it.', 'L’Assurance maladie rembourse une partie, la mutuelle complète.'),
      b('Minor problem: pharmacy. Problem that lasts: family doctor. Danger: call 15.', 'Petit problème : pharmacie. Problème qui dure : médecin traitant. Danger : appelez le 15.'),
      b('35 hours, SMIC, paid holidays, contract and payslip.', '35 heures, SMIC, congés payés, contrat et bulletin de paie.'),
    ],
    [['rembourser', b('to pay back', 'rendre l’argent')], ['licencier', b('to dismiss, to make redundant', 'mettre fin au contrat d’un salarié')], ['une ordonnance', b('a prescription', 'papier du médecin pour la pharmacie')], ['un syndicat', b('a trade union', 'association qui défend les salariés')]],
  ),

  lesson(C, 3, ['children-and-school', 'les-enfants-et-l-ecole'],
    b('Children and school', 'Les enfants et l’école'),
    b('From nursery to the baccalauréat, and the rights and duties of parents.', 'De la crèche au baccalauréat, et les droits et devoirs des parents.'),
    [b('Know the stages of school', 'Connaître les étapes de l’école'), b('Understand parental authority', 'Comprendre l’autorité parentale'), b('Write a note to the teacher', 'Écrire un mot à l’enseignant')],
    13,
    [
      card(b('The path of a pupil', 'Le parcours d’un élève'), b('Education is **compulsory from 3 to 16**, for all children who live in France, whatever their nationality. State school is free.', 'L’instruction est **obligatoire de 3 à 16 ans**, pour tous les enfants qui vivent en France, quelle que soit leur nationalité. L’école publique est gratuite.'), {
        table: {
          head: [b('Age', 'Âge'), b('School', 'École'), b('Diploma', 'Diplôme')],
          rows: [
            [b('0 to 3', '0 à 3 ans'), b('la crèche, not compulsory', 'la crèche, pas obligatoire'), ''],
            [b('3 to 6', '3 à 6 ans'), 'l’école maternelle', ''],
            [b('6 to 11', '6 à 11 ans'), 'l’école élémentaire', ''],
            [b('11 to 15', '11 à 15 ans'), 'le collège', 'le brevet'],
            [b('15 to 18', '15 à 18 ans'), 'le lycée', 'le baccalauréat, le CAP'],
          ],
        },
      }),
      q('À quel âge commence l’instruction obligatoire en France ?', ['3 ans', '6 ans', '5 ans', '2 ans'], 'It was 6 until 2019. It is now 3.', 'C’était 6 ans jusqu’en 2019. C’est maintenant 3 ans.'),
      pairs(b('Match each word with its meaning.', 'Associez chaque mot à son sens.'), [
        ['la cantine', b('lunch at school', 'le repas de midi à l’école')],
        ['la rentrée', b('the first day of the school year', 'le premier jour de l’année scolaire')],
        ['le brevet', b('exam at the end of collège', 'examen à la fin du collège')],
        ['le baccalauréat', b('exam at the end of lycée', 'examen à la fin du lycée')],
      ]),
      q('Où inscrit-on son enfant à l’école maternelle publique ?', ['À la mairie', 'À la préfecture', 'Au commissariat', 'À France Travail'], 'The town runs the public nursery and primary schools. For the collège, the education authority tells you which school your child will attend.', 'La commune gère les écoles maternelles et élémentaires publiques. Pour le collège, c’est l’Éducation nationale qui indique l’établissement.'),
      card(b('Children who don’t speak French yet', 'Les enfants qui ne parlent pas encore français'), b('They go to school like the others, and they get **extra French lessons**, often in a special class called **UPE2A**. Children with a disability also have the right to go to school with the others, with help if they need it.', 'Ils vont à l’école comme les autres et reçoivent **un soutien en français**, souvent dans une classe appelée **UPE2A**. Les enfants en situation de handicap ont aussi le droit d’aller à l’école avec les autres, avec une aide si besoin.')),
      card(b('Parental authority', 'L’autorité parentale'), b('**L’autorité parentale** is all the rights and duties of parents: protect, feed, educate, look after health. **Both parents** share it, even after a divorce, unless a judge decides otherwise. Hitting a child, even “to teach them a lesson”, is forbidden by law.', '**L’autorité parentale** réunit les droits et les devoirs des parents : protéger, nourrir, éduquer, soigner. **Les deux parents** la partagent, même après un divorce, sauf décision contraire du juge. Frapper un enfant, même « pour l’éduquer », est interdit par la loi.')),
      q('Après un divorce, qui prend les décisions importantes pour l’enfant, en général ?', ['Les deux parents ensemble', 'Seulement la mère', 'Seulement le père', 'Le directeur de l’école'], 'The couple ends, but both people remain parents.', 'Le couple s’arrête, mais les deux personnes restent parents.'),
      sort(b('Is the absence accepted by the school?', 'L’école accepte-t-elle cette absence ?'), [b('yes', 'oui'), b('no', 'non')], [
        ['L’enfant est malade.', 0],
        ['La famille part en vacances une semaine plus tôt.', 1],
        ['Il y a un mariage dans la famille proche.', 0],
        ['L’enfant est fatigué d’avoir joué tard.', 1],
      ], { explain: b('Always tell the school on the first morning. Repeated absences without a valid reason can lead to a penalty for the parents.', 'Prévenez toujours l’école dès le premier matin. Des absences répétées sans motif valable peuvent entraîner une sanction pour les parents.') }),
      trap(b('Refusing a lesson for religious reasons', 'Refuser un cours au nom de la religion'), b('At a state school, a pupil follows **all** the lessons: history, science, sport, swimming, music. Parents cannot ask for an exception because of their beliefs. The exam can give you a situation of this kind.', 'À l’école publique, un élève suit **tous** les cours : histoire, sciences, sport, natation, musique. Les parents ne peuvent pas demander d’exception à cause de leurs croyances. L’examen peut vous proposer une situation de ce genre.')),
      write(b('A note to the teacher (30 to 60 words)', 'Un mot à l’enseignante (30 à 60 mots)'), b('Your daughter Lina is ill and cannot go to school today. Write to her teacher: explain the reason, say when she will come back and ask for the homework.', 'Votre fille Lina est malade et ne peut pas aller à l’école aujourd’hui. Écrivez à son enseignante : expliquez la raison, dites quand elle reviendra et demandez les devoirs.'), 30, 60, [
        b('Greeting', 'Salutation'),
        b('The reason for the absence', 'La raison de l’absence'),
        b('The day she comes back', 'Le jour du retour'),
        b('A question about homework', 'Une question sur les devoirs'),
      ], 'Bonjour Madame,\n\nMa fille Lina est malade : elle a de la fièvre depuis hier soir. Elle ne peut pas venir à l’école aujourd’hui. Elle reviendra jeudi matin, si tout va bien.\n\nPouvez-vous me dire quels sont les devoirs, s’il vous plaît ?\n\nMerci beaucoup,\nNadia Haddad', { phrases: ['Ma fille est malade…', 'Elle reviendra…', 'Pouvez-vous me dire… ?'] }),
    ],
    [
      b('Education is compulsory from 3 to 16, and state school is free.', 'L’instruction est obligatoire de 3 à 16 ans et l’école publique est gratuite.'),
      b('Maternelle, élémentaire, collège, lycée.', 'Maternelle, élémentaire, collège, lycée.'),
      b('Both parents share parental authority, even after a divorce.', 'Les deux parents partagent l’autorité parentale, même après un divorce.'),
    ],
    [['l’instruction', b('education, schooling', 'l’enseignement donné aux enfants')], ['scolariser', b('to send to school', 'mettre à l’école')], ['les devoirs', b('homework (also: duties)', 'travail à faire à la maison')], ['une absence', b('an absence', 'le fait de ne pas être présent')]],
  ),
];

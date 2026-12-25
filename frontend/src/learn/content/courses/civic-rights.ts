import type { CourseAbout, McqStep } from '../../types';
import { b, card, dlg, doc, exam, gap, lesson, mc, P, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    '« Droits et devoirs » is worth 11 questions out of 40 in the French civic exam: 5 on your rights and duties, 6 real-life situations. This course teaches the freedoms everybody has in France, the duties that go with them, the difference between a minor offence and a serious crime, and the reactions the exam expects. Questions are asked in French, as in the exam. This is exam preparation, not legal advice. Facts checked against the Interior Ministry’s revision sheets in December 2026; check the official website again before you register.',
    '« Droits et devoirs » compte 11 questions sur 40 à l’examen civique : 5 sur les droits et les devoirs, 6 mises en situation. Ce cours présente les libertés de chacun en France, les devoirs qui vont avec, la différence entre une contravention et un crime, et les réflexes attendus à l’examen. Les questions sont posées en français, comme à l’examen. C’est une préparation à l’examen, pas un conseil juridique. Informations vérifiées en décembre 2026 à partir des fiches de révision du ministère de l’Intérieur ; consultez de nouveau le site officiel avant de vous inscrire.',
  ),
  outcomes: [
    b('Name the main freedoms and their limits', 'Nommer les grandes libertés et leurs limites'),
    b('Know what the law forbids and what it requires', 'Savoir ce que la loi interdit et ce qu’elle demande'),
    b('Tell a contravention from a délit and a crime', 'Distinguer une contravention, un délit et un crime'),
    b('Choose the right reaction in real-life situations', 'Choisir la bonne réaction dans des situations concrètes'),
  ],
};

/** An exam question: asked and answered in French, explained in the learner's language. */
const q = (fr: string, options: string[], en: string, exp: string): McqStep => mc(P.choose, options, { fr, explain: b(en, exp) });

const C = 'civic-rights';
export default [
  lesson(C, 1, ['your-rights-and-freedoms', 'vos-droits-et-vos-libertes'],
    b('Your rights and freedoms', 'Vos droits et vos libertés'),
    b('From 1789 to today: what everybody can do in France, and where freedom stops.', 'De 1789 à aujourd’hui : ce que chacun peut faire en France, et où s’arrête la liberté.'),
    [b('Know the founding texts', 'Connaître les textes fondateurs'), b('Name six freedoms', 'Nommer six libertés'), b('Understand the limits of free speech', 'Comprendre les limites de la liberté d’expression')],
    13,
    [
      exam(b('11 questions out of 40', '11 questions sur 40'), b('**2** on fundamental rights, **3** on duties, and **6 situations**. With « Principes et valeurs », this theme makes up more than half of your score.', '**2** sur les droits fondamentaux, **3** sur les devoirs et **6 mises en situation**. Avec « Principes et valeurs », ce thème représente plus de la moitié de votre note.')),
      card(b('Two texts to know', 'Deux textes à connaître'), b('The **Déclaration des droits de l’homme et du citoyen** of 1789 says: « Les hommes naissent et demeurent libres et égaux en droits » (all people are born and remain free and equal in rights). The **Constitution** of 1958 organises the Republic today.', 'La **Déclaration des droits de l’homme et du citoyen** de 1789 dit : « Les hommes naissent et demeurent libres et égaux en droits. » La **Constitution** de 1958 organise la République d’aujourd’hui.')),
      q('Quel texte affirme que tous les hommes naissent libres et égaux en droits ?', ['La Déclaration de 1789', 'La loi de 1905', 'Le traité de Rome', 'Le Code de la route'], 'It is article 1 of the « Déclaration des droits de l’homme et du citoyen ».', 'C’est l’article 1er de la Déclaration des droits de l’homme et du citoyen.'),
      card(b('Six freedoms', 'Six libertés'), b('They protect everybody who lives in France, French or not.', 'Elles protègent toutes les personnes qui vivent en France, françaises ou non.'), {
        table: {
          head: [b('Freedom', 'Liberté'), b('In real life', 'Dans la vie')],
          rows: [
            ['la liberté d’expression', b('say what you think', 'dire ce que l’on pense')],
            ['la liberté de conscience', b('believe, not believe, change religion', 'croire, ne pas croire, changer de religion')],
            ['la liberté de circulation', b('travel and choose where to live', 'se déplacer et choisir où habiter')],
            ['la liberté d’association', b('create or join a group', 'créer ou rejoindre une association')],
            ['la liberté de la presse', b('newspapers can criticise', 'les journaux peuvent critiquer')],
            ['le droit de grève', b('stop work to support a demand', 'arrêter le travail pour défendre une revendication')],
          ],
        },
      }),
      pairs(b('Match each action with its freedom.', 'Associez chaque action à sa liberté.'), [
        ['Je crée un club de cuisine.', 'la liberté d’association'],
        ['J’écris un article contre une loi.', 'la liberté d’expression'],
        ['Je déménage de Lille à Nice.', 'la liberté de circulation'],
        ['Je change de religion.', 'la liberté de conscience'],
      ], true),
      trap(b('Free speech has limits', 'La liberté d’expression a des limites'), b('You can criticise an idea, a party or a religion. You **cannot** insult a person, threaten, call for violence, or write racist or antisemitic messages. The rule is the same **on social networks**.', 'On peut critiquer une idée, un parti ou une religion. On **ne peut pas** insulter une personne, menacer, appeler à la violence, ni écrire des messages racistes ou antisémites. La règle est la même **sur les réseaux sociaux**.')),
      sort(b('Allowed or forbidden?', 'Autorisé ou interdit ?'), [b('allowed', 'autorisé'), b('forbidden', 'interdit')], [
        ['critiquer le gouvernement', 0],
        ['écrire un message raciste sur Internet', 1],
        ['menacer un professeur', 1],
        ['participer à une manifestation déclarée', 0],
        ['dire que l’on ne croit en aucun dieu', 0],
        ['appeler à la violence', 1],
      ]),
      card(b('My body, my family', 'Mon corps, ma famille'), b('Women and men decide freely. **Marriage** needs the consent of both people. Each of them can ask for a **divorce**. **Contraception** and **abortion** (l’IVG) are legal: since 2024, the freedom to have an abortion has been written in the Constitution. The **death penalty** was abolished in 1981.', 'Les femmes et les hommes décident librement. Le **mariage** demande l’accord des deux personnes. Chacune peut demander le **divorce**. La **contraception** et l’**avortement** (l’IVG) sont légaux : depuis 2024, la liberté d’avorter est inscrite dans la Constitution. La **peine de mort** a été abolie en 1981.')),
      q('Qui peut demander le divorce ?', ['Chacun des deux époux', 'Seulement le mari', 'Seulement la femme', 'Les parents des époux'], 'Equality applies inside the couple too.', 'L’égalité s’applique aussi dans le couple.'),
      gap(P.complete, 'La liberté consiste à pouvoir faire tout ce qui ne ___ pas à autrui.', [['nuit']], { hint: b('to harm = nuire à', 'verbe « nuire »'), tr: 'Freedom consists in being able to do everything that does not harm others.' }),
    ],
    [
      b('Declaration of 1789, Constitution of 1958.', 'Déclaration de 1789, Constitution de 1958.'),
      b('Criticise ideas: yes. Insult, threaten, incite hatred: no, not even online.', 'Critiquer des idées : oui. Insulter, menacer, appeler à la haine : non, même en ligne.'),
      b('Both spouses have the same rights.', 'Les deux époux ont les mêmes droits.'),
    ],
    [['demeurer', b('to remain', 'rester')], ['une revendication', b('a demand', 'ce que l’on demande avec force')], ['autrui', b('other people', 'les autres')], ['le consentement', b('consent', 'accord donné librement')]],
  ),

  lesson(C, 2, ['your-duties-and-the-law', 'vos-devoirs-et-la-loi'],
    b('Your duties and the law', 'Vos devoirs et la loi'),
    b('What the law asks of everybody, and what happens when it is not respected.', 'Ce que la loi demande à tous, et ce qui arrive quand elle n’est pas respectée.'),
    [b('Know the main duties', 'Connaître les principaux devoirs'), b('Classify three kinds of offence', 'Classer trois sortes d’infractions'), b('Know what to do in an emergency', 'Connaître les réflexes d’urgence')],
    13,
    [
      card(b('Five duties', 'Cinq devoirs'), b('A right often comes with a duty.', 'Un droit va souvent avec un devoir.'), {
        points: [
          b('**Respect the law**, even if you don’t agree with it, even if you didn’t know it.', '**Respecter la loi**, même si l’on n’est pas d’accord, même si on ne la connaissait pas.'),
          b('**Declare your income** every year and pay your taxes.', '**Déclarer ses revenus** chaque année et payer ses impôts.'),
          b('**Educate your children** from 3 to 16.', '**Instruire ses enfants** de 3 à 16 ans.'),
          b('**Help a person in danger**.', '**Porter secours** à une personne en danger.'),
          b('**Respect others and shared spaces**: don’t make too much noise, don’t drop litter, don’t smoke where it is forbidden.', '**Respecter les autres et les espaces partagés** : ne pas faire trop de bruit, ne pas jeter ses déchets par terre, ne pas fumer là où c’est interdit.'),
        ],
      }),
      q('A-t-on le droit de ne pas respecter une loi parce que l’on n’est pas d’accord avec elle ?', ['Non, la loi s’applique à tous.', 'Oui, si on l’explique à la mairie.', 'Oui, si la loi est très ancienne.', 'Non, sauf si l’on est étranger.'], 'You can vote, protest or join a party to change a law, but you must respect it.', 'On peut voter, manifester ou rejoindre un parti pour changer une loi, mais on doit la respecter.'),
      card(b('Three levels of offence', 'Trois niveaux d’infraction'), b('From the least serious to the most serious.', 'De la moins grave à la plus grave.'), {
        table: {
          head: [b('Offence', 'Infraction'), b('Examples', 'Exemples')],
          rows: [
            ['la contravention', b('driving a little too fast, noise at night', 'petit excès de vitesse, tapage nocturne')],
            ['le délit', b('theft, harassment, driving without a licence', 'vol, harcèlement, conduite sans permis')],
            ['le crime', b('murder, rape', 'meurtre, viol')],
          ],
        },
      }),
      sort(b('Which level?', 'Quel niveau ?'), ['contravention', 'délit', 'crime'], [
        ['le stationnement interdit', 0], ['un vol dans un magasin', 1], ['un meurtre', 2], ['la conduite sans permis', 1], ['le tapage nocturne', 0], ['un viol', 2],
      ], { explain: b('In everyday French, « crime » can mean any serious act. In law, it is only the most serious level.', 'Dans la langue de tous les jours, « crime » peut désigner un acte grave. En droit, c’est seulement le niveau le plus grave.') }),
      q('Est-ce légal d’être marié à plusieurs personnes en même temps ?', ['Non, c’est toujours interdit.', 'Oui, avec l’accord de la première épouse.', 'Oui, si le mariage a eu lieu à l’étranger.', 'Non, sauf avec l’accord du maire.'], 'Polygamy is forbidden in France.', 'La polygamie est interdite en France.'),
      trap(b('Violence at home is punished by law', 'La violence dans la famille est punie'), b('Hitting your husband, your wife or your **children** is forbidden by law. Forced marriage and female genital cutting are forbidden too, even if they happen abroad. No tradition is above the law.', 'Frapper son mari, sa femme ou ses **enfants** est interdit par la loi. Le mariage forcé et l’excision sont aussi interdits, même à l’étranger. Aucune tradition n’est au-dessus de la loi.')),
      card(b('Emergency numbers', 'Les numéros d’urgence'), b('Free calls, day and night. Learn them now: they are useful for life, not only for the exam.', 'Appels gratuits, jour et nuit. Apprenez-les maintenant : ils servent dans la vie, pas seulement à l’examen.'), {
        table: {
          head: [b('Number', 'Numéro'), b('For', 'Pour')],
          rows: [
            ['15', b('SAMU: medical emergency', 'le SAMU : urgence médicale')],
            ['17', b('police or gendarmerie', 'la police ou la gendarmerie')],
            ['18', b('firefighters', 'les pompiers')],
            ['112', b('any emergency, everywhere in Europe', 'toutes les urgences, partout en Europe')],
            ['114', b('by text message, for deaf people or if you cannot speak', 'par SMS, pour les personnes sourdes ou qui ne peuvent pas parler')],
            ['3919', b('women who are victims of violence', 'femmes victimes de violences')],
          ],
        },
      }),
      dlg(b('A call to 15', 'Un appel au 15'), b('A man has fallen in the street. Fatima calls.', 'Un homme est tombé dans la rue. Fatima appelle.'), [['Fatima', 'f'], ['Le SAMU', 'm']], [
        [1, 'SAMU, bonjour. Quelle est l’urgence ?', 'SAMU, hello. What is the emergency?'],
        [0, { options: ['Un homme est tombé, il ne répond pas.', 'Je voudrais un rendez-vous demain matin.', 'Je cherche une pharmacie ouverte ce soir.'] }],
        [1, 'Où êtes-vous exactement ?', 'Where exactly are you?'],
        [0, { options: ['Devant le 12, rue Pasteur, à Grenoble.', 'Je suis debout, à côté de cet homme.', 'Je suis ici avec lui depuis dix minutes.'] }],
        [1, 'Est-ce qu’il respire ?', 'Is he breathing?'],
        [0, 'Oui, il respire, mais il a les yeux fermés.', 'Yes, he is breathing, but his eyes are closed.'],
        [1, 'Une ambulance arrive. Ne raccrochez pas.', 'An ambulance is coming. Don’t hang up.'],
      ], true),
      gap(P.complete, 'Pour appeler les pompiers, je fais le ___. Pour la police, je fais le ___.', [['18', 'dix-huit', '112', 'cent douze'], ['17', 'dix-sept', '112', 'cent douze']]),
      say('Un homme est tombé dans la rue, il ne répond pas. Je suis devant le 12, rue Pasteur.', 'A man has fallen in the street, he is not responding. I am in front of 12 rue Pasteur.'),
    ],
    [
      b('Contravention, délit, crime: from the least to the most serious.', 'Contravention, délit, crime : du moins grave au plus grave.'),
      b('Helping a person in danger is compulsory.', 'Aider une personne en danger est obligatoire.'),
      b('15 SAMU, 17 police, 18 firefighters, 112 everywhere in Europe.', '15 SAMU, 17 police, 18 pompiers, 112 partout en Europe.'),
    ],
    [['une infraction', b('an offence', 'acte interdit par la loi')], ['une amende', b('a fine', 'argent à payer après une infraction')], ['porter secours', b('to give help in an emergency', 'aider une personne en danger')], ['raccrocher', b('to hang up', 'terminer un appel')]],
  ),

  lesson(C, 3, ['rights-and-duties-in-situations', 'droits-et-devoirs-en-situation'],
    b('Rights and duties in situations', 'Droits et devoirs en situation'),
    b('Choose the right reaction at work, in the street, online and at home.', 'Choisir la bonne réaction au travail, dans la rue, en ligne et à la maison.'),
    [b('Read a situation quickly', 'Lire vite une situation'), b('Eliminate three kinds of wrong answer', 'Éliminer trois types de mauvaises réponses'), b('Practise seven situations', 'S’entraîner sur sept situations')],
    13,
    [
      tip(b('Three wrong answers to cross out', 'Trois mauvaises réponses à barrer'), b('In a situation, three kinds of answer are nearly always wrong: **revenge** (I hit him, I insult her), **silence** (I do nothing, it’s not my problem) and **going too far** (I close the street, I arrest him myself). Look for the calm answer: talk, ask for help, use the law.', 'Dans une mise en situation, trois types de réponse sont presque toujours faux : **la vengeance** (je le frappe, je l’insulte), **le silence** (je ne fais rien, ce n’est pas mon problème) et **l’excès** (je bloque la rue, je l’arrête moi-même). Cherchez la réponse calme : parler, demander de l’aide, utiliser la loi.')),
      q('Dans le bus, une femme âgée fait un malaise. Que faites-vous ?', ['Je préviens le conducteur et j’appelle le 15.', 'Je descends au prochain arrêt.', 'Je la filme avec mon téléphone.', 'J’attends que quelqu’un d’autre l’aide.'], 'Helping a person in danger is compulsory. You help by calling, without putting yourself in danger.', 'Porter secours est obligatoire. On aide en appelant, sans se mettre en danger.'),
      q('Votre employeur vous paie en espèces, sans contrat ni bulletin de paie. Que risquez-vous ?', ['De ne pas être protégé en cas de maladie', 'De payer un loyer plus cher', 'De perdre votre permis de conduire', 'Rien, c’est seulement plus simple'], 'If a job is not declared, you may get nothing when you are ill or unemployed, and you may lose pension rights. The labour inspectorate can help you.', 'Quand un travail n’est pas déclaré, on risque de ne rien toucher en cas de maladie ou de chômage et de perdre des droits à la retraite. L’inspection du travail peut vous aider.'),
      q('Sur un réseau social, un inconnu publie des insultes racistes contre votre voisin. Quelle est la meilleure réaction ?', ['Signaler le message et prévenir votre voisin', 'Répondre à l’inconnu avec d’autres insultes', 'Partager le message avec tous vos amis', 'Ne rien faire : Internet n’a pas de règles'], 'The law is the same online. Your neighbour can file a complaint: keep a screenshot as proof.', 'La loi est la même en ligne. Votre voisin peut porter plainte : gardez une capture d’écran comme preuve.'),
      q('Vous avez un vieux canapé à jeter. Que devez-vous faire ?', ['Demander à la mairie de le faire enlever', 'Le poser sur le trottoir pendant la nuit', 'Le laisser dans une forêt, loin de la ville', 'Le brûler dans la cour de l’immeuble'], 'Leaving waste in the street is an offence. Many towns have a collection service for large objects.', 'Abandonner des déchets dans la rue est une infraction. Beaucoup de villes ont un service pour les encombrants.'),
      doc({ look: 'letter', title: b('Letter from the court', 'Courrier du tribunal'), text: 'Monsieur Diop,\n\nVous avez été tiré au sort pour être juré à la cour d’assises. Le procès aura lieu du 3 au 7 mars.\n\nVotre présence est obligatoire. En cas d’absence sans raison grave, vous risquez une amende.\n\nVotre employeur doit vous permettre de participer.' },
        P.read, ['Aller au tribunal à ces dates', 'Envoyer son frère à sa place', 'Jeter le courrier sans répondre', 'Laisser son chef décider'],
        { fr: 'Monsieur Diop préférerait travailler cette semaine-là. Que doit-il faire ?', explain: b('« Votre présence est obligatoire »: being a juror is a duty, and the employer must allow it.', '« Votre présence est obligatoire » : être juré est un devoir, et l’employeur doit le permettre.') }),
      q('Vous entendez souvent des cris et des coups chez vos voisins. Ce soir, une femme appelle à l’aide. Que faites-vous ?', ['J’appelle le 17 tout de suite.', 'Je monte le son de ma télévision.', 'Je pense que c’est une affaire privée.', 'J’en parle au gardien la semaine prochaine.'], 'Violence is never a private matter. In immediate danger, call 17.', 'La violence n’est jamais une affaire privée. En cas de danger immédiat, appelez le 17.'),
      q('La police contrôle votre identité dans la rue. Quelle attitude faut-il avoir ?', ['Rester calme et présenter un document', 'Partir en courant', 'Refuser de parler et se fâcher', 'Donner le nom d’un ami'], 'If you think the check was unfair, you can contact the Défenseur des droits afterwards.', 'Si vous pensez que ce contrôle était injustifié, vous pouvez ensuite contacter le Défenseur des droits.'),
      gap(b('Complete with the right verb.', 'Complétez avec le bon verbe.'), 'Je ___ plainte au commissariat. Je ___ le message raciste. J’___ le 15 pour un malaise.', [['porte'], ['signale'], ['appelle']], {
        choices: [['porte', 'fais', 'mets'], ['signale', 'partage', 'aime'], ['appelle', 'attends', 'écris']],
      }),
      say('Je voudrais porter plainte, s’il vous plaît.', 'I would like to file a complaint, please.'),
    ],
    [
      b('Cross out revenge, silence and excess.', 'Barrez la vengeance, le silence et l’excès.'),
      b('Talk, ask for help, use the law.', 'Parler, demander de l’aide, utiliser la loi.'),
      b('Work must be declared: always ask for a contract and payslips.', 'Le travail doit être déclaré : demandez toujours un contrat et des bulletins de paie.'),
    ],
    [['faire un malaise', b('to faint, to feel suddenly ill', 'se sentir très mal d’un coup')], ['un bulletin de paie', b('a payslip', 'document qui détaille le salaire')], ['un juré', b('a juror', 'citoyen tiré au sort pour juger une affaire avec des juges')], ['signaler', b('to report', 'prévenir les responsables')]],
  ),
];

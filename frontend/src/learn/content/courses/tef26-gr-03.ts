import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Separate completed past events from background description and habits so your TEF Section A news stories (fait divers) read naturally and your listening comprehension catches every narrative shift. Covers avoir vs être auxiliaries, irregular past participles, imparfait formation, interruption frames (quand), and bounded durations (pendant).',
    'Distinguez les événements ponctuels du décor et des habitudes pour réussir la section A du TEF (fait divers) et comprendre chaque glissement temporel à l’écoute. Ce cours couvre les auxiliaires avoir et être, les participes irréguliers, l’imparfait, l’interruption avec quand et la durée bornée avec pendant.',
  ),
  outcomes: [
    b('Build the passé composé accurately with avoir, être, and pronominal verbs', 'Former le passé composé avec avoir, être et les verbes pronominaux'),
    b('Use the imparfait for weather, age, feelings, states, and repeated habits', 'Employer l’imparfait pour le décor, la météo, les états et les habitudes'),
    b('Combine imparfait + passé composé cleanly in interruption scenes', 'Combiner imparfait et passé composé dans les scènes d’interruption'),
    b('Avoid the pendant + imparfait trap in TEF Section A narratives', 'Éviter le piège pendant + imparfait dans les récits de section A'),
  ],
};

const C = 'tef26-gr-03';

const lessons: Lesson[] = [
  lesson(
    C, 1,
    ['tef26-gr-03-l1-passe-compose-mechanics', 'tef26-gr-03-l1-mecanique-passe-compose'],
    b('Passé composé: auxiliaries and participles', 'Passé composé : auxiliaires et participes'),
    b('Build completed past actions accurately with avoir, être, and irregular past participles.', 'Construire sans erreur les actions passées achevées avec avoir, être et les participes passés irréguliers.'),
    [
      b('Choose between avoir and être (movement + pronominals)', 'Choisir entre avoir et être (mouvement et pronominaux)'),
      b('Master essential irregular past participles (pris, fait, dit, vu)', 'Maîtriser les participes irréguliers clés (pris, fait, dit, vu)'),
      b('Apply gender/number agreement with être in short reports', 'Accorder le participe avec être dans de courts récits'),
    ],
    12,
    [
      exam(
        b('Why past tenses anchor TEF Section A', 'Pourquoi les temps du passé structurent la section A'),
        b('In TEF **Expression écrite Section A** (80+ words continuing a *fait divers* news lead), examiners immediately check whether you separate **completed events** (*passé composé*) from **background context** (*imparfait*). In **Compréhension orale** (40 Q, 40 min, single play) and **Compréhension écrite** (40 Q, 60 min), missing an auxiliary or participle agreement reverses who acted.', 'En **Expression écrite section A** (80 mots et plus pour poursuivre un fait divers), le correcteur vérifie d’abord si vous distinguez les **faits achevés** (*passé composé*) du **décor** (*imparfait*). En **CO** et **CE**, confondre auxiliaire et participe peut fausser la compréhension des faits.'),
      ),
      card(
        b('Passé composé mechanics: avoir vs être', 'Mécanique du passé composé : avoir ou être'),
        b('Form = **auxiliary (present) + past participle**. Most verbs take **avoir** (*j’ai parlé, il a fini, nous avons pris*). About 16 **movement/state-change verbs** (*aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir*) plus **all pronominal verbs** (*se lever, se perdre*) take **être**, and their participle **agrees in gender and number with the subject** (*elle est partie, ils sont arrivés*).', 'Forme = **auxiliaire (présent) + participe passé**. La majorité des verbes prennent **avoir** (*j’ai parlé, il a fini, nous avons pris*). Les verbes de **déplacement ou changement d’état** (*aller, venir, arriver, partir, entrer, sortir, rester, tomber…*) et **tous les verbes pronominaux** (*se lever, se perdre*) prennent **être**, avec **accord du participe avec le sujet** (*elle est partie, ils sont arrivés*).'),
        {
          table: {
            head: [b('Auxiliary', 'Auxiliaire'), b('Key verbs', 'Verbes clés'), b('Example', 'Exemple')],
            rows: [
              ['avoir', b('most actions & irregulars', 'majorité des verbes'), 'Ils ont pris le train de 8 h.'],
              ['être', b('aller, venir, partir, arriver, rester…', 'aller, venir, partir, arriver, rester…'), 'Elle est partie très tôt.'],
              ['être (pronominal)', b('se réveiller, se perdre, s’arrêter', 'se réveiller, se perdre, s’arrêter'), 'Le chien s’est perdu mardi.'],
            ],
          },
        },
      ),
      flash(
        b('High-frequency past forms', 'Formes passées indispensables'),
        [
          ['j’ai pris', b('I took / caught', 'participe irrégulier de prendre')],
          ['il a fait', b('he did / made', 'participe irrégulier de faire')],
          ['nous avons vu', b('we saw', 'participe irrégulier de voir')],
          ['elle est partie', b('she left (agreement -e)', 'auxiliaire être + accord féminin')],
          ['ils sont arrivés', b('they arrived (agreement -s)', 'auxiliaire être + accord pluriel')],
          ['je me suis réveillé', b('I woke up (pronominal)', 'verbe pronominal toujours avec être')],
        ],
      ),
      hear(
        'Hier soir vers vingt-deux heures, une panne d’électricité a touché tout le centre-ville pendant quarante minutes. Les métros ont repris leur service à vingt-deux heures quarante.',
        b('How long did the power outage last?', 'Combien de temps la panne d’électricité a-t-elle duré ?'),
        [
          b('Forty minutes', 'Quarante minutes'),
          b('Twenty-two minutes', 'Vingt-deux minutes'),
          b('Four hours until midnight', 'Quatre heures jusqu’à minuit'),
          b('Until ten o’clock this morning', 'Jusqu’à dix heures ce matin'),
        ],
        { voice: 'm', timer: 35 },
      ),
      doc(
        {
          look: 'article',
          title: b('Local News Brief - Montréal', 'Brève locale - Montréal'),
          text: 'FAIT DIVERS DU QUARTIER\nUn jeune chien s’est perdu mardi matin près du parc Lafontaine. Une passante l’a trouvé devant la boulangerie et l’a ramené à sa propriétaire deux heures plus tard.',
        },
        b('Who found the lost dog?', 'Qui a retrouvé le chien perdu ?'),
        [
          b('A passer-by in front of the bakery', 'Une passante devant la boulangerie'),
          b('The owner inside Lafontaine Park', 'La propriétaire dans le parc Lafontaine'),
          b('A baker two days later', 'Un boulanger deux jours plus tard'),
          b('A police officer on Tuesday night', 'Un policier mardi soir'),
        ],
        { timer: 45 },
      ),
      mc(P.form, ['ont pris', 'sont pris', 'ont prendu', 'a pris'], {
        fr: 'Mes collègues ___ le train de 8 h pour arriver à l’heure à la réunion.',
      }),
      mc(P.form, ['est partie', 'a parti', 'est partit', 'a partie'], {
        fr: 'Claire ___ très tôt ce matin pour éviter les embouteillages.',
        explain: b('Partir uses être, and Claire is feminine singular -> est partie.', 'Partir se conjugue avec être ; Claire étant féminin singulier -> est partie.'),
      }),
      sort(
        b('Sort each verb by its auxiliary in the passé composé.', 'Classez chaque phrase selon l’auxiliaire utilisé.'),
        [b('Auxiliary avoir', 'Auxiliaire avoir'), b('Auxiliary être', 'Auxiliaire être')],
        [
          ['J’ai travaillé tard.', 0],
          ['Elle est venue lundi.', 1],
          ['Nous avons fini le rapport.', 0],
          ['Ils sont sortis à midi.', 1],
          ['Tu as écrit un message.', 0],
          ['Elle s’est levée tôt.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Hier, Marc ___ un billet en ligne, puis sa sœur ___ à la gare et ils ___ le TGV ensemble.',
        [['a acheté'], ['est arrivée'], ['ont pris']],
        {
          choices: [
            ['a acheté', 'est acheté', 'achetait'],
            ['est arrivée', 'a arrivé', 'est arrivé'],
            ['ont pris', 'sont pris', 'ont prendu'],
          ],
          explain: b('acheter -> a acheté; arriver (fem. sing.) -> est arrivée; prendre -> ont pris.', 'acheter -> a acheté ; arriver (fém. sing.) -> est arrivée ; prendre -> ont pris.'),
        },
      ),
      ord(P.order, 'Elles sont rentrées chez elles vers minuit.', {
        extra: ['ont', 'rentrer'],
        tr: 'They got back home around midnight.',
      }),
      conj(
        'prendre',
        b('passé composé', 'passé composé'),
        [['j’', 'ai pris'], ['tu', 'as pris'], ['il / elle', 'a pris'], ['nous', 'avons pris'], ['vous', 'avez pris'], ['ils / elles', 'ont pris']],
        { given: [0], explain: b('Prendre keeps pris across all persons with avoir.', 'Prendre garde le participe pris à toutes les personnes avec avoir.') },
      ),
    ],
    [
      b('Most verbs take avoir; 16 movement/state verbs + all pronominals take être.', 'La majorité prend avoir ; les verbes de mouvement/état et tous les pronominaux prennent être.'),
      b('With être, agree the past participle with the subject: -e, -s, -es.', 'Avec être, accordez le participe passé avec le sujet : -e, -s, -es.'),
      b('Key irregular participles: pris, fait, dit, vu, lu, écrit, pu, dû, su.', 'Participes irréguliers clés : pris, fait, dit, vu, lu, écrit, pu, dû, su.'),
    ],
    [
      ['une panne d’électricité', b('a power outage', 'coupure de courant')],
      ['une passante', b('a female passer-by', 'personne qui marche dans la rue')],
      ['ramener', b('to bring back', 'rapporter quelqu’un ou un animal chez soi')],
      ['les embouteillages (m.)', b('traffic jams', 'circulation bloquée')],
      ['se perdre', b('to get lost', 'ne plus retrouver son chemin')],
    ],
  ),

  lesson(
    C, 2,
    ['tef26-gr-03-l2-imparfait-scene-setting', 'tef26-gr-03-l2-imparfait-et-decor'],
    b('Imparfait: scene-setting and habits', 'Imparfait : décor, états et habitudes'),
    b('Form the imparfait reliably and paint weather, feelings, descriptions, and repeated past habits.', 'Former l’imparfait sans hésiter pour décrire météo, sentiments, décor et habitudes passées.'),
    [
      b('Build the imparfait stem from nous present + endings', 'Construire le radical de l’imparfait à partir de nous au présent'),
      b('Handle the single irregular stem (être -> ét-) and -g-/-c- spelling', 'Maîtriser l’exception être (ét-) et l’orthographe -geais / -çais'),
      b('Recognise the four scene-setting functions in TEF stories', 'Repérer les quatre emplois descriptifs dans les récits du TEF'),
    ],
    12,
    [
      card(
        b('How to form the imparfait cleanly', 'Comment former l’imparfait sans faute'),
        b('Take the **nous** form of the present tense, drop **-ons**, and add **-ais, -ais, -ait, -ions, -iez, -aient**: *nous parlons -> je parl**ais***, *nous finissons -> il finiss**ait***, *nous prenons -> ils pren**aient***. Only **one verb is irregular**: **être -> ét-** (*j’étais, nous étions*). Keep **e** after **g** (*je mangeais*) and **ç** before **a** (*il commençait*).', 'Prenez la forme **nous** du présent, retirez **-ons** et ajoutez **-ais, -ais, -ait, -ions, -iez, -aient** : *nous parlons -> je parl**ais***, *nous finissons -> il finiss**ait***, *nous prenons -> ils pren**aient***. Un seul radical irrégulier : **être -> ét-** (*j’étais, nous étions*). Gardez **e** après **g** (*je mangeais*) et **ç** devant **a** (*il commençait*).'),
        {
          ex: [
            ['Quand j’étais étudiant, je prenais le bus chaque matin.', 'When I was a student, I used to take the bus every morning.'],
            ['Il pleuvait et la rue était complètement vide.', 'It was raining and the street was completely empty.'],
          ],
        },
      ),
      tip(
        b('The 4 imparfait jobs in TEF Section A', 'Les 4 rôles de l’imparfait en section A'),
        b('Reach for the **imparfait** whenever you describe: **1. Scene & weather** (*il faisait froid, il y avait du monde*), **2. Physical/mental state or age** (*j’étais fatigué, elle avait vingt ans*), **3. Repeated habits** (*chaque été, tous les lundis*), or **4. Actions already in progress** (*je lisais quand…*).', 'Utilisez l’**imparfait** pour décrire : **1. Le décor et la météo** (*il faisait froid, il y avait du monde*), **2. L’état physique, moral ou l’âge** (*j’étais fatigué, elle avait vingt ans*), **3. Les habitudes répétées** (*chaque été, tous les lundis*), ou **4. Une action déjà en cours** (*je lisais quand…*).'),
      ),
      flash(
        b('Imparfait scene-setting triggers', 'Déclencheurs typiques de l’imparfait'),
        [
          ['il faisait froid', b('it was cold (weather)', 'météo en arrière-plan')],
          ['il y avait', b('there was / there were', 'décor ou présence dans le passé')],
          ['j’étais', b('I was (state / location)', 'état ou situation')],
          ['nous habitions', b('we used to live', 'situation durable dans le passé')],
          ['chaque matin', b('every morning (habit)', 'habitude répétée')],
          ['autrefois', b('in the past / formerly', 'époque révolue')],
        ],
      ),
      hear(
        'Quand j’habitais à Québec, il neigeait souvent dès le mois de novembre. Je prenais le traversier chaque matin pour aller au bureau, et j’adorais la vue sur le fleuve.',
        b('What did the speaker do every morning in Québec?', 'Que faisait la locutrice chaque matin à Québec ?'),
        [
          b('She took the ferry to go to the office', 'Elle prenait le traversier pour aller au bureau'),
          b('She drove across the bridge in the snow', 'Elle traversait le pont en voiture'),
          b('She worked from home starting in November', 'Elle travaillait de chez elle dès novembre'),
          b('She walked along the river every evening', 'Elle marchait près du fleuve chaque soir'),
        ],
        { voice: 'f2', timer: 35 },
      ),
      mc(P.form, ['étions … prenions', 'sommes … avons pris', 'étions … avons pris', 'sommes … prenions'], {
        fr: 'Quand nous ___ jeunes, nous ___ toujours le vélo pour aller à l’école.',
        explain: b('Age + repeated habit (toujours) -> both verbs in the imparfait.', 'Âge + habitude répétée (toujours) -> les deux verbes à l’imparfait.'),
      }),
      mc(P.form, ['faisait … était', 'a fait … a été', 'fait … est', 'faisaient … étaient'], {
        fr: 'Hier matin, il ___ très froid et la place ___ complètement déserte.',
        explain: b('Weather and background state set the scene -> imparfait.', 'Météo et description d’ambiance -> imparfait.'),
      }),
      pairs(
        P.match,
        [
          ['il faisait beau', b('the weather was nice', 'météo agréable')],
          ['nous avions peur', b('we were scared', 'sentiment durable')],
          ['tu travaillais là-bas', b('you used to work there', 'situation passée habituelle')],
          ['ils attendaient dehors', b('they were waiting outside', 'action en cours dans le décor')],
          ['vous habitiez à Nice', b('you lived / used to live in Nice', 'lieu de vie passé')],
        ],
      ),
      gap(
        P.completeText,
        'Autrefois, ma grand-mère ___ à la campagne. Elle ___ un grand jardin et elle ___ des confitures chaque été.',
        [['vivait'], ['avait'], ['faisait']],
        {
          choices: [
            ['vivait', 'a vécu', 'vivais'],
            ['avait', 'a eu', 'avaient'],
            ['faisait', 'a fait', 'fesait'],
          ],
          explain: b('Autrefois + chaque été signal repeated past habits -> imparfait throughout.', 'Autrefois et chaque été indiquent des habitudes passées -> imparfait partout.'),
        },
      ),
      ord(P.order, 'Quand j’étais enfant, nous allions souvent au lac.', {
        extra: ['sommes', 'allés'],
        tr: 'When I was a child, we often went to the lake.',
      }),
      conj(
        'être',
        b('imparfait', 'imparfait'),
        [['j’', 'étais'], ['tu', 'étais'], ['il / elle', 'était'], ['nous', 'étions'], ['vous', 'étiez'], ['ils / elles', 'étaient']],
        { given: [0], explain: b('The only irregular stem in the imparfait: ét- + regular endings.', 'L’unique radical irrégulier à l’imparfait : ét- + terminaisons normales.') },
      ),
      dict('Il pleuvait fort et personne n’attendait devant l’entrée.', {
        voice: 'm2',
        hint: b('Watch the third-person singular -ait endings on both imparfait verbs.', 'Vérifiez la terminaison -ait aux deux verbes à l’imparfait.'),
      }),
    ],
    [
      b('Imparfait stem = nous present minus -ons + -ais, -ais, -ait, -ions, -iez, -aient.', 'Radical = nous du présent sans -ons + -ais, -ais, -ait, -ions, -iez, -aient.'),
      b('Only être has an irregular stem: ét- (j’étais, nous étions).', 'Un seul radical irrégulier : être -> ét- (j’étais, nous étions).'),
      b('Use imparfait for weather, descriptions, age, feelings, and repeated habits.', 'L’imparfait exprime météo, décor, âge, sentiments et habitudes.'),
    ],
    [
      ['le traversier', b('ferry boat', 'bateau de transport régulier (Québec)')],
      ['le fleuve', b('large river', 'grand cours d’eau qui va à la mer')],
      ['désert / déserte', b('deserted, empty', 'sans personne')],
      ['autrefois', b('formerly, back then', 'dans le passé lointain')],
      ['dès', b('as early as', 'à partir de')],
    ],
  ),

  lesson(
    C, 3,
    ['tef26-gr-03-l3-interruption-and-contrast', 'tef26-gr-03-l3-interruption-et-contraste'],
    b('Imparfait vs passé composé in action', 'Imparfait contre passé composé en récit'),
    b('Combine background scenes with sudden interrupting events in TEF news reports and witness dialogues.', 'Combiner décor en cours et événement soudain dans les reportages et dialogues du TEF.'),
    [
      b('Distinguish ongoing background from sudden interruption with quand / lorsque', 'Distinguer l’action en cours de l’interruption avec quand / lorsque'),
      b('Explain missed appointments and incidents naturally in dialogue', 'Expliquer un imprévu ou un retard dans un dialogue naturel'),
      b('Separate descriptive states from storyline advances in listening', 'Séparer le décor des actions principales à l’écoute'),
    ],
    13,
    [
      trap(
        b('The interruption rule: background (imparfait) + sudden event (passé composé)', 'La règle de l’interruption : décor (imparfait) + fait soudain (passé composé)'),
        b('When one ongoing action is interrupted by a new event, the **background action already happening** stays in the **imparfait**, and the **new interrupting event** takes the **passé composé**: *Je **dormais** quand le téléphone **a sonné**.* Never put the sudden interruption in the imparfait!', 'Lorsqu’une action en cours est coupée par un événement nouveau, l’**action déjà commencée** reste à l’**imparfait** et l’**événement soudain** passe au **passé composé** : *Je **dormais** quand le téléphone **a sonné**.* Ne mettez jamais l’événement soudain à l’imparfait !'),
      ),
      doc(
        {
          look: 'article',
          title: b('Market Incident - Lyon', 'Incident au marché - Lyon'),
          text: 'INCIDENT AU MARCHÉ SAINT-ANTOINE\nSamedi matin, la rue était pleine de monde et le soleil brillait. Vers 10 h 15, un camion de livraison a heurté un lampadaire près du pont. Heureusement, aucun passant n’a été blessé.',
        },
        b('What interrupted the calm Saturday morning at the market?', 'Qu’est-ce qui a interrompu la matinée calme au marché ?'),
        [
          b('A delivery truck hit a streetlight at 10:15 a.m.', 'Un camion a heurté un lampadaire vers 10 h 15'),
          b('Heavy rain forced shoppers to leave early', 'Une forte pluie a fait fuir les clients'),
          b('Several pedestrians fell near the bridge', 'Plusieurs passants sont tombés près du pont'),
          b('The bridge closed at 10:00 a.m.', 'Le pont a fermé dès 10 h'),
        ],
        { timer: 45 },
      ),
      hear(
        'J’attendais le tramway avec une collègue quand un cycliste a glissé sur la chaussée mouillée et est tombé juste devant nous. Deux passants l’ont tout de suite aidé à se relever.',
        b('What was the speaker doing when the cyclist fell?', 'Que faisait la témoin quand le cycliste est tombé ?'),
        [
          b('She was waiting for the tram with a colleague', 'Elle attendait le tramway avec une collègue'),
          b('She was riding her bike behind him', 'Elle roulait à vélo derrière lui'),
          b('She was crossing the wet street alone', 'Elle traversait la rue mouillée seule'),
          b('She was calling emergency services', 'Elle appelait déjà les secours'),
        ],
        { voice: 'f', timer: 40 },
      ),
      hear(
        'Je travaillais tranquillement dans mon bureau lorsque l’alarme incendie a retenti au troisième étage. Tous les employés ont suivi les consignes et sont sortis dans la cour en moins de deux minutes.',
        b('How did the employees respond to the fire alarm?', 'Comment les employés ont-ils réagi à l’alarme ?'),
        [
          b('They went out into the courtyard in under two minutes', 'Ils sont sortis dans la cour en moins de deux minutes'),
          b('They stayed on the third floor until noon', 'Ils sont restés au troisième étage jusqu’à midi'),
          b('They turned off the alarm themselves', 'Ils ont éteint l’alarme eux-mêmes'),
          b('They waited for the manager inside', 'Ils ont attendu le directeur à l’intérieur'),
        ],
        { voice: 'm', timer: 40 },
      ),
      dlg(
        b('Explaining a late arrival at the clinic', 'Expliquer un retard à la clinique'),
        b('Nadia explains to the receptionist why she arrived twenty minutes late.', 'Nadia explique à la réceptionniste la cause de son retard de vingt minutes.'),
        [['Nadia', 'f'], ['Réceptionniste', 'f2']],
        [
          [1, 'Bonjour madame, vous aviez rendez-vous à dix heures, c’est bien cela ?', 'Hello madam, your appointment was at ten o’clock, is that right?'],
          [0, {
            options: [
              'Oui, excusez-moi : j’attendais le bus à l’arrêt quand la circulation s’est bloquée à cause d’un accident.',
              'Oui, excusez-moi : j’ai attendu le bus quand la circulation se bloquait toujours.',
              'Oui, excusez-moi : j’attends le bus quand l’accident arrivait.',
              'Oui, excusez-moi : j’ai pris le bus parce qu’il bloquait tous les jours.',
            ],
            explain: b('Background waiting = imparfait (j’attendais); sudden traffic jam = passé composé (s’est bloquée).', 'Attente en cours = imparfait (j’attendais) ; blocage soudain = passé composé (s’est bloquée).'),
          }],
          [1, 'Je comprends. Et il pleuvait beaucoup ce matin, ça n’aide pas.', 'I understand. And it was raining hard this morning, that does not help.'],
          [0, {
            options: [
              'Exactement, en plus le feu de signalisation ne fonctionnait plus, alors j’ai dû finir à pied.',
              'Exactement, le feu n’a pas fonctionné pendant deux ans et je devais marcher.',
              'Exactement, le feu fonctionnait soudainement, alors je finissais à pied.',
              'Exactement, je finis toujours à pied quand il a plu.',
            ],
            explain: b('Broken traffic light (state) = ne fonctionnait plus; decision/result = j’ai dû finir.', 'Feu en panne (état) = ne fonctionnait plus ; action décidée = j’ai dû finir.'),
          }],
          [1, 'Pas de souci, le médecin peut quand même vous recevoir dans dix minutes.', 'No problem, the doctor can still see you in ten minutes.'],
          [0, 'Merci infiniment pour votre compréhension !', 'Thank you so much for your understanding!'],
        ],
      ),
      sort(
        b('Sort each sentence by its narrative role.', 'Classez chaque phrase selon sa fonction dans le récit.'),
        [b('Background / Scene (Imparfait)', 'Décor / Action en cours (Imparfait)'), b('Main event / Interruption (Passé composé)', 'Fait précis / Interruption (Passé composé)')],
        [
          ['Il neigeait fort ce soir-là.', 0],
          ['Soudain, la porte s’est ouverte.', 1],
          ['Nous regardions un film au salon.', 0],
          ['Le téléphone a sonné trois fois.', 1],
          ['La salle était très silencieuse.', 0],
          ['Le directeur est entré dans la pièce.', 1],
        ],
      ),
      mc(P.form, ['marchais … ai croisé', 'ai marché … croisais', 'marchais … croise', 'marche … ai croisé'], {
        fr: 'Je ___ dans le parc quand j’___ mon ancien professeur de français.',
      }),
      gap(
        P.completeText,
        'Pendant que nous ___ sur la terrasse, un orage ___ et tout le monde ___ vite à l’intérieur.',
        [['dînions'], ['a éclaté'], ['est rentré']],
        {
          choices: [
            ['dînions', 'avons dîné', 'dînaient'],
            ['a éclaté', 'éclatait', 'est éclaté'],
            ['est rentré', 'rentrait', 'a rentré'],
          ],
          explain: b('Ongoing dinner = imparfait (dînions); storm breaking out & going inside = passé composé.', 'Dîner en cours = imparfait (dînions) ; éclatement et retour = passé composé.'),
        },
      ),
      ord(P.order, 'Je lisais tranquillement quand tu as frappé à la porte.', {
        extra: ['lu', 'frappais'],
        tr: 'I was reading quietly when you knocked on the door.',
      }),
      say(
        'Il faisait nuit quand je suis arrivé devant la gare.',
        'It was dark when I arrived in front of the station.',
        { tip: b('Keep faisait smooth and mark the arrival clearly on suis arrivé.', 'Enchaînez faisait puis marquez clairement suis arrivé.') },
      ),
      dict('Nous préparions le dîner lorsque les invités sont arrivés.', {
        voice: 'f',
        hint: b('Check -ions on préparions and -s agreement on arrivés.', 'Vérifiez -ions sur préparions et l’accord -s sur arrivés.'),
      }),
    ],
    [
      b('Ongoing action or scene = imparfait; sudden interrupting event = passé composé.', 'Action en cours ou décor = imparfait ; événement soudain = passé composé.'),
      b('Key interruption connectors: quand, lorsque, tout à coup, soudain.', 'Mots clés de l’interruption : quand, lorsque, tout à coup, soudain.'),
      b('Cause/state behind an incident (it was broken, it was raining) stays in the imparfait.', 'La cause ou l’état initial (il pleuvait, c’était bloqué) reste à l’imparfait.'),
    ],
    [
      ['heurter', b('to hit, strike', 'toucher violemment en roulant')],
      ['le lampadaire', b('streetlight', 'poteau d’éclairage public')],
      ['glisser', b('to slip, slide', 'perdre l’équilibre sur une surface')],
      ['retentir', b('to ring out, sound', 'produire un bruit fort (alarme)')],
      ['la chaussée', b('roadway, pavement', 'surface de la route')],
    ],
  ),

  lesson(
    C, 4,
    ['tef26-gr-03-l4-fait-divers-clinic', 'tef26-gr-03-l4-clinique-fait-divers'],
    b('Section A clinic: chronology & duration', 'Clinique section A : chronologie et durée'),
    b('Master bounded durations (pendant + passé composé) and sequence markers to write and edit crisp TEF news reports.', 'Maîtriser les durées limitées (pendant + passé composé) et les marqueurs chronologiques pour des faits divers impeccables.'),
    [
      b('Use passé composé (never imparfait) for finished durations with pendant', 'Employer le passé composé (jamais l’imparfait) pour une durée bornée avec pendant'),
      b('Sequence TEF Section A events with d’abord, puis, soudain, finalement', 'Enchaîner un récit avec d’abord, puis, soudain, finalement'),
      b('Catch cause-and-event errors when editing incident emails', 'Corriger les confusions cause/événement dans des rapports d’incident'),
    ],
    13,
    [
      trap(
        b('Bounded duration trap: pendant + passé composé', 'Le piège de la durée bornée : pendant + passé composé'),
        b('Learners often hear *three years* or *two hours* and mistakenly pick the imparfait. If the event has a **clear start and finish** (marked by **pendant deux heures, de 2019 à 2022, toute la matinée**), French uses the **passé composé**: *J’**ai habité** à Lyon pendant trois ans* (finished block), NOT *J’habitais*.', 'On croit souvent qu’une longue durée exige l’imparfait. C’est faux : si la période a un **début et une fin précis** (**pendant deux heures, de 2019 à 2022, toute la matinée**), le français emploie le **passé composé** : *J’**ai habité** à Lyon pendant trois ans* (bloc achevé), et non *J’habitais*.'),
      ),
      tip(
        b('3-step Section A fait divers formula', 'La méthode en 3 temps du fait divers (section A)'),
        b('To continue any TEF Section A story cleanly: **1. Set the scene** (*Ce matin-là, il faisait beau et le marché était animé*). **2. Advance the events** (*D’abord… puis… Tout à coup…*). **3. State the outcome** (*Finalement, les secours sont arrivés et heureusement personne n’a été blessé*).', 'Pour poursuivre un fait divers en section A : **1. Posez le décor** (*Ce matin-là, il faisait beau et la place était calme*). **2. Enchaînez les faits** (*D’abord… puis… Tout à coup…*). **3. Donnez l’issue** (*Finalement, les secours sont arrivés et heureusement personne n’a été blessé*).'),
      ),
      flash(
        b('Storyline sequence markers', 'Connecteurs du récit passé'),
        [
          ['d’abord', b('first / at first', 'première étape')],
          ['puis / ensuite', b('then / next', 'étape suivante')],
          ['tout à coup / soudain', b('suddenly', 'déclenche souvent le passé composé')],
          ['pendant deux heures', b('for two hours (bounded)', 'durée fermée -> passé composé')],
          ['finalement', b('finally / in the end', 'conclusion du récit')],
          ['heureusement', b('fortunately', 'évaluation positive finale')],
        ],
      ),
      mc(P.form, ['a vécu', 'vivait', 'vit', 'va vivre'], {
        fr: 'Ma sœur ___ à Montréal pendant quatre ans, puis elle a déménagé à Ottawa.',
        explain: b('Finished 4-year block followed by a move -> passé composé (a vécu).', 'Période achevée de quatre ans -> passé composé (a vécu).'),
      }),
      mc(P.form, ['y avait … ai fermé', 'y a eu … fermais', 'avait … ferme', 'y a … ai fermé'], {
        fr: 'Comme il ___ beaucoup de bruit dans la rue, j’___ la fenêtre.',
        explain: b('Background noise (cause/state) = il y avait; specific reaction = j’ai fermé.', 'Bruit ambiant = il y avait ; geste ponctuel = j’ai fermé.'),
      }),
      doc(
        {
          look: 'email',
          title: b('Building Incident Report', 'Signalement d’incident - Immeuble'),
          text: 'Bonjour Monsieur,\nHier soir vers 21 h, l’ascenseur faisait un bruit étrange quand je suis entré, puis il s’est arrêté entre le 2e et le 3e étage pendant vingt minutes. Le technicien est intervenu à 21 h 30 et a réparé la porte.\nMerci d’avance,\nJulie Morin',
        },
        b('What happened at 9:30 p.m.?', 'Que s’est-il passé à 21 h 30 ?'),
        [
          b('The technician arrived and fixed the door', 'Le technicien est intervenu et a réparé la porte'),
          b('The elevator stopped for the first time', 'L’ascenseur s’est bloqué pour la première fois'),
          b('Julie called the fire department from home', 'Julie a appelé les pompiers de chez elle'),
          b('The noise started before anyone entered', 'Le bruit a commencé sans raison'),
        ],
        { timer: 45 },
      ),
      gap(
        P.completeText,
        'Lundi matin, la rue ___ très calme. Soudain, une alarme ___ et deux voisins ___ les pompiers.',
        [['était'], ['s’est déclenchée'], ['ont appelé']],
        {
          choices: [
            ['était', 'a été', 'est'],
            ['s’est déclenchée', 'se déclenchait', 'a déclenché'],
            ['ont appelé', 'appelaient', 'sont appelés'],
          ],
          explain: b('Calm street = était; sudden alarm = s’est déclenchée (fem. agreement); calling = ont appelé.', 'Rue calme = était ; alarme soudaine = s’est déclenchée ; appel = ont appelé.'),
        },
      ),
      ord(P.order, 'Heureusement, personne n’a été blessé dans l’accident.', {
        extra: ['était', 'rien'],
        tr: 'Fortunately, nobody was injured in the accident.',
      }),
      conj(
        'finir',
        b('passé composé', 'passé composé'),
        [['j’', 'ai fini'], ['tu', 'as fini'], ['il / elle', 'a fini'], ['nous', 'avons fini'], ['vous', 'avez fini'], ['ils / elles', 'ont fini']],
        { given: [0], explain: b('Regular -ir verbs form their past participle simply in -i.', 'Les verbes réguliers en -ir forment leur participe en -i.') },
      ),
      say(
        'D’abord il a vérifié l’adresse, puis il a appelé le client.',
        'First he checked the address, then he called the client.',
        { tip: b('Pause lightly after d’abord and puis to give the narrative clear rhythm.', 'Marquez une courte pause après d’abord et puis pour rythmer le récit.') },
      ),
      dict('J’ai attendu le bus pendant vingt minutes sous la pluie.', {
        voice: 'm',
        hint: b('Pendant + 20 minutes takes passé composé (j’ai attendu).', 'Pendant + 20 minutes appelle le passé composé (j’ai attendu).'),
      }),
    ],
    [
      b('Bounded time blocks (pendant X heures/ans) take the passé composé, not the imparfait.', 'Les durées limitées (pendant X heures/ans) demandent le passé composé.'),
      b('Use comme + imparfait for background causes (Comme il pleuvait, j’ai pris un taxi).', 'Employez comme + imparfait pour expliquer le contexte d’une action.'),
      b('Structure Section A narratives with scene (imparfait) -> sequence (d’abord, puis, soudain + PC) -> result.', 'Structurez la section A : décor (imparfait) -> faits (d’abord, puis, soudain + PC) -> issue.'),
    ],
    [
      ['intervenir', b('to step in, intervene', 'agir pour régler un problème')],
      ['se déclencher', b('to go off (alarm)', 'se mettre en marche soudainement')],
      ['être blessé', b('to be injured', 'avoir une blessure')],
      ['le signalement', b('incident report', 'message pour prévenir d’un problème')],
      ['étrange', b('strange, unusual', 'bizarre, inhabituel')],
    ],
  ),

  lesson(
    C, 5,
    ['tef26-gr-03-l5-graded-assignment', 'tef26-gr-03-l5-devoir-note'],
    b('Graded TEF Assignment: Past Narrative Control', 'Devoir noté type TEF : maîtrise du récit passé'),
    b('Test your command of passé composé vs imparfait across timed TEF articles, emails, listening clips, and dictation.', 'Évaluez votre maîtrise du passé composé et de l’imparfait sur des articles, courriels, écoutes et dictée type TEF.'),
    [
      b('Decode past-tense contrasts quickly in timed CE and CO extracts', 'Décoder vite l’opposition passé composé / imparfait en CE et CO'),
      b('Select accurate past tenses across causes, habits, and events', 'Choisir le temps exact selon la cause, l’habitude ou l’événement'),
      b('Transcribe a full past interruption sentence with zero errors', 'Transcrire sans erreur une phrase complète d’interruption au passé'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Passé Composé vs Imparfait', 'Devoir noté type TEF : passé composé contre imparfait'),
        b('These **10 timed items** mirror A2-B1 **Compréhension écrite** (40 Q, 60 min, free nav) and **Compréhension orale** (40 Q, 40 min, single play, 0 penalty). Cleanly separating *imparfait* background from *passé composé* milestones is mandatory for **NCLC 7** and **TEF IRN 2026 B1-B2** narrative tasks.', 'Ces **10 tâches chronométrées** reflètent la **CE** et la **CO** du TEF (**0 pénalité**, écoute unique en CO). Séparer avec justesse l’*imparfait* de décor et le *passé composé* des faits est indispensable pour le **NCLC 7** et le **TEF IRN 2026 B1-B2**.'),
      ),
      doc(
        {
          look: 'article',
          title: b('Unusual Rescue - Marseille', 'Sauvetage insolite - Marseille'),
          text: 'SAUVETAGE INSOLITE AU PORT\nMardi à 7 h, la mer était calme lorsque deux pêcheurs ont aperçu un petit phoque blessé près du quai. Ils ont aussitôt prévenu les secours maritimes, qui ont pris l’animal en charge.',
        },
        b('What were the conditions when the fishermen spotted the seal?', 'Quelle était la situation quand les pêcheurs ont vu le phoque ?'),
        [
          b('The sea was calm at 7:00 a.m.', 'La mer était calme à 7 h du matin'),
          b('A violent storm had just started', 'Une violente tempête venait d’éclater'),
          b('Emergency boats were already waiting at the pier', 'Les secours attendaient déjà sur le quai'),
          b('The seal swam away before anyone saw it', 'Le phoque s’est enfui avant qu’on le voie'),
        ],
        { timer: 45 },
      ),
      doc(
        {
          look: 'email',
          title: b('Customer Complaint - Express Parcel', 'Réclamation client - Colis express'),
          text: 'Bonjour,\nVendredi dernier, j’ai commandé un livre en livraison express. Le livreur n’a pas sonné à mon interphone et il a laissé le paquet devant la porte d’entrée alors qu’il pleuvait fort. Le carton est arrivé trempé.\nCordialement,\nAntoine Mercier',
        },
        b('Why did the parcel box end up soaked?', 'Pourquoi le carton du colis est-il abîmé par l’eau ?'),
        [
          b('The driver left it outside the door while it was raining heavily', 'Le livreur l’a posé devant la porte alors qu’il pleuvait fort'),
          b('The customer forgot to answer the intercom on Thursday', 'Le client n’a pas répondu à l’interphone jeudi'),
          b('The parcel arrived in normal weather but broke inside', 'Le colis est arrivé par beau temps mais s’est ouvert'),
          b('The bookshop used damaged packaging', 'La librairie a utilisé un carton déjà mouillé'),
        ],
        { timer: 45 },
      ),
      hear(
        'Nous visitions le vieux quartier à pied quand une pluie glacée a commencé à tomber. Nous sommes vite entrés dans un petit café où l’ambiance était vraiment chaleureuse.',
        b('Why did the speakers enter the small café?', 'Pourquoi les voyageurs sont-ils entrés dans le petit café ?'),
        [
          b('Because freezing rain started while they were walking', 'Parce qu’une pluie glacée a commencé pendant leur promenade'),
          b('Because they had booked a table at noon', 'Parce qu’ils avaient réservé une table à midi'),
          b('Because the museum across the street was closed', 'Parce que le musée d’en face était fermé'),
          b('Because they were meeting friends after dinner', 'Parce qu’ils retrouvaient des amis après le dîner'),
        ],
        { voice: 'f2', timer: 40 },
      ),
      hear(
        'En raison d’un incident technique à huit heures dix, la circulation sur la ligne orange a été interrompue pendant vingt-cinq minutes. Le trafic a repris normalement à huit heures trente-cinq.',
        b('How long was service interrupted on the orange line?', 'Pendant combien de temps la ligne orange a-t-elle été interrompue ?'),
        [
          b('Twenty-five minutes', 'Vingt-cinq minutes'),
          b('Ten minutes', 'Dix minutes'),
          b('Thirty-five minutes', 'Trente-cinq minutes'),
          b('All morning until noon', 'Toute la matinée jusqu’à midi'),
        ],
        { voice: 'm2', timer: 40 },
      ),
      mc(P.form, ['était … achetait', 'a été … a acheté', 'était … a acheté', 'est … achetait'], {
        fr: 'Quand mon père ___ jeune, il ___ toujours du pain frais avant de partir travailler.',
      }),
      mc(P.form, ['sommes restés … avons dîné', 'restions … dînions', 'sommes restés … dînions', 'avons resté … avons dîné'], {
        fr: 'Hier, nous ___ au musée pendant trois heures, puis nous ___ au restaurant.',
      }),
      gap(
        P.completeText,
        'Ce matin-là, il ___ très beau. Tout à coup, le vent ___ et les organisateurs ___ la course en plein air.',
        [['faisait'], ['s’est levé'], ['ont annulé']],
        {
          choices: [
            ['faisait', 'a fait', 'fait'],
            ['s’est levé', 'se levait', 'a levé'],
            ['ont annulé', 'annulaient', 'sont annulés'],
          ],
          explain: b('Weather background = faisait; sudden wind & cancellation = passé composé.', 'Météo = faisait ; vent soudain et annulation = passé composé.'),
        },
      ),
      ord(P.order, 'Elle prenait son café quand le facteur est arrivé.', {
        extra: ['a', 'pris'],
        tr: 'She was having her coffee when the mail carrier arrived.',
      }),
      conj(
        'voir',
        b('passé composé', 'passé composé'),
        [['j’', 'ai vu'], ['tu', 'as vu'], ['il / elle', 'a vu'], ['nous', 'avons vu'], ['vous', 'avez vu'], ['ils / elles', 'ont vu']],
        { given: [0], explain: b('Voir forms its past participle simply as vu.', 'Le participe passé de voir est tout simplement vu.') },
      ),
      dict('Il faisait nuit quand nous sommes arrivés à l’hôtel.', {
        voice: 'm2',
        strict: true,
        prompt: b('Capstone dictation: listen once, then transcribe with exact spelling and agreement.', 'Dictée finale : écoutez une fois et écrivez la phrase exacte avec les accords.'),
      }),
    ],
    [
      b('Imparfait sets weather, states, habits, and actions already in progress.', 'L’imparfait pose la météo, les états, les habitudes et l’action en cours.'),
      b('Passé composé drives sudden interruptions, completed sequences, and pendant + finite duration.', 'Le passé composé exprime l’interruption, la suite d’actions et la durée limitée.'),
      b('Always verify subject agreement on être verbs and pronominals.', 'Vérifiez toujours l’accord avec le sujet pour les verbes avec être et les pronominaux.'),
    ],
    [
      ['apercevoir', b('to catch sight of, spot', 'voir soudainement')],
      ['aussitôt', b('immediately', 'tout de suite après')],
      ['trempé', b('soaked', 'complètement mouillé')],
      ['interrompu', b('interrupted, suspended', 'arrêté temporairement')],
      ['annuler', b('to cancel', 'décider que quelque chose n’aura pas lieu')],
    ],
  ),
];

export default lessons;

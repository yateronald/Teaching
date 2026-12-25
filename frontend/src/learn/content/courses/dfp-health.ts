import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'A patient says « j’ai la tête qui tourne »; the file says « vertiges ». In health care, you move between these two languages all day long. This course trains several tasks of the Diplôme de français professionnel Santé (B1 and B2): update a file, write to a colleague, explain an examination, speak to the public. It is for doctors, nurses, pharmacists, physiotherapists and students. It teaches language, not medical decisions. Format checked in December 2026 on the website of Le français des affaires (CCI Paris Île-de-France); check it again before you register.',
    'Un patient dit « j’ai la tête qui tourne » ; le dossier dit « vertiges ». Dans la santé, on passe toute la journée d’une langue à l’autre. Ce cours vous entraîne à plusieurs tâches du Diplôme de français professionnel Santé (B1 et B2) : actualiser un dossier, écrire à un confrère, expliquer un examen, parler au public. Il s’adresse aux médecins, infirmiers, pharmaciens, kinésithérapeutes et étudiants. Il enseigne la langue, pas les décisions médicales. Format vérifié en décembre 2026 sur le site du Français des affaires (CCI Paris Île-de-France) ; vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Turn a patient’s words into notes for the file', 'Transformer les mots d’un patient en notes pour le dossier'),
    b('Write a referral letter and a prevention note', 'Rédiger une lettre d’adressage et une note de prévention'),
    b('Explain an examination without jargon and reassure', 'Expliquer un examen sans jargon et rassurer'),
    b('Give health information to people who are not specialists', 'Informer un public de non-spécialistes sur un sujet de santé'),
  ],
};

const C = 'dfp-health';
export default [
  lesson(C, 1, ['from-the-patient-to-the-file', 'du-patient-au-dossier'],
    b('From the patient to the file', 'Du patient au dossier'),
    b('Read a leaflet, listen to a patient and a colleague, complete a file and a transfer form.', 'Lire une notice, écouter un patient et une collègue, compléter un dossier et une fiche de liaison.'),
    [b('Know the two versions of the diploma', 'Connaître les deux versions du diplôme'), b('Move from everyday words to medical notes', 'Passer des mots courants aux notes médicales'), b('Keep only what the next team needs', 'Ne garder que ce qui sera utile à la relève')],
    13,
    [
      exam(b('The health diploma in short', 'Le diplôme Santé en bref'), b('There is one exam for B1 and one joint exam for B2 and C1. You need at least **50%** in each of the two series and **60%** on average. The diploma is valid for life.', 'Il existe un examen pour le niveau B1 et un examen commun aux niveaux B2 et C1. Il faut au moins **50 %** à chacune des deux séries et **60 %** de moyenne. Le diplôme est valable à vie.'), {
        table: {
          head: ['', 'B1', b('B2 and C1', 'B2 et C1')],
          rows: [
            [b('On the computer', 'Sur ordinateur'), b('6 tasks, 1 h 20', '6 tâches, 1 h 20'), b('3 texts to write, 2 h', '3 textes à rédiger, 2 h')],
            [b('Speaking', 'À l’oral'), b('2 tasks of 5 minutes', '2 tâches de 5 minutes'), b('2 tasks of 5 minutes', '2 tâches de 5 minutes')],
            [b('Preparation', 'Préparation'), '20 minutes', '20 minutes'],
            [b('Average of 80% or more', 'Moyenne de 80 % ou plus'), b('B1 with distinction', 'B1 avec mention'), b('level C1', 'niveau C1')],
          ],
        },
      }),
      card(b('Two ways to say the same thing', 'Deux façons de dire la même chose'), b('The patient tells a story with verbs. The file names a sign with a **noun**, without « je » and without a full sentence.', 'Le patient raconte avec des verbes. Le dossier nomme un signe avec un **nom**, sans « je » et sans phrase complète.'), {
        table: {
          head: [b('The patient says', 'Le patient dit'), b('The file says', 'Le dossier dit')],
          rows: [
            ['« J’ai la tête qui tourne. »', 'Vertiges'],
            ['« Je suis essoufflé quand je monte l’escalier. »', 'Essoufflement à l’effort'],
            ['« J’ai mal au ventre après les repas. »', 'Douleurs abdominales après les repas'],
            ['« Je n’ai plus envie de manger. »', 'Perte d’appétit'],
          ],
        },
      }),
      pairs(b('Match the patient’s sentence with the note in the file.', 'Associez la phrase du patient à la note du dossier.'), [
        ['J’ai envie de vomir.', 'nausées'],
        ['Je me réveille dix fois par nuit.', 'troubles du sommeil'],
        ['Mes chevilles sont gonflées.', 'œdème des chevilles'],
        ['J’ai des plaques rouges sur les bras.', 'éruption cutanée'],
        ['Je suis fatigué même après des vacances.', 'fatigue persistante'],
      ], true),
      hear('Depuis ma dernière visite, j’ai arrêté de fumer, ça fait deux mois exactement. Par contre, je dors mal et j’ai pris quatre kilos. Ah, et le pneumologue a changé mon inhalateur, mais j’ai oublié l’ordonnance à la maison.', b('What do you write under « Tabac »?', 'Qu’écrivez-vous à la rubrique « Tabac » ?'), [
        'Arrêt depuis deux mois',
        'Reprise depuis deux mois',
        'Diminution depuis quatre mois',
        'Aucun antécédent de tabagisme',
      ], { voice: 'm', explain: b('« Ça fait deux mois » = « depuis deux mois ». You also have to update weight, sleep and treatment: a consultation often changes several headings.', '« Ça fait deux mois » = « depuis deux mois ». Il faut aussi actualiser le poids, le sommeil et le traitement : une consultation modifie souvent plusieurs rubriques.') }),
      doc({ look: 'label', title: b('Leaflet of an invented product', 'Notice d’un produit inventé'), text: 'Sirop Belval\n\nIndication : toux sèche de l’adulte.\n\nContre-indications : asthme, grossesse, allaitement.\n\nEffets indésirables possibles : somnolence, bouche sèche.\n\nMise en garde : ne conduisez pas si vous ressentez une somnolence.\n\nConservation : à l’abri de la lumière.' },
        b('According to the leaflet, who must not take this syrup?', 'D’après la notice, qui ne doit pas prendre ce sirop ?'), [
          b('A pregnant woman with a dry cough', 'Une femme enceinte qui a une toux sèche'),
          b('An adult whose mouth is often dry', 'Un adulte qui a souvent la bouche sèche'),
          b('A man who drives every day', 'Un homme qui conduit tous les jours'),
          b('A woman of sixty with a dry cough', 'Une femme de soixante ans qui a une toux sèche'),
        ], { explain: b('« Contre-indication » = the product is not for this person. « Mise en garde » = it is possible, with care. Dry mouth is a possible effect, not a prohibition.', '« Contre-indication » = le produit n’est pas pour cette personne. « Mise en garde » = c’est possible, avec prudence. La bouche sèche est un effet possible, pas une interdiction.') }),
      hear('Pour le pansement de madame Achour, installez-la confortablement, lavez-vous les mains et mettez des gants. Retirez l’ancien pansement et vos gants, désinfectez-vous les mains, puis mettez des gants propres. Ensuite, nettoyez la plaie et séchez en tamponnant, sans frotter. Pour finir, notez la date et l’aspect de la plaie dans le dossier.', b('In the protocol, what comes just before « nettoyer la plaie »?', 'Dans le protocole, qu’est-ce qui vient juste avant « nettoyer la plaie » ?'), [
        'Mettre des gants propres',
        'Sécher en tamponnant',
        'Noter la date du soin',
        'Installer la patiente',
      ], { voice: 'f', explain: b('Listen for the words that show the order: « puis », « ensuite », « pour finir ». In a protocol, the order matters as much as the actions.', 'Repérez les mots qui marquent l’ordre : « puis », « ensuite », « pour finir ». Dans un protocole, l’ordre compte autant que les gestes.') }),
      doc({ look: 'notice', title: b('Transfer form', 'Fiche de liaison'), text: 'Patient : Georges Lambert, 81 ans\n\nMotif du séjour : chute à domicile, fracture du poignet droit\n\nAutonomie : marche avec une canne ; aide pour la toilette et l’habillage\n\nAlimentation : régime sans sel ; mange seul si les aliments sont coupés\n\nCommunication : entend mal, appareil à l’oreille gauche\n\nPersonne à prévenir : sa fille, après 17 h' },
        b('What must the new team do at mealtimes?', 'Que doit faire la nouvelle équipe au moment des repas ?'), [
          b('Cut up the food on his plate', 'Couper les aliments dans son assiette'),
          b('Feed him with a spoon', 'Lui donner à manger à la cuillère'),
          b('Blend all of his dishes before serving', 'Mixer tous ses plats avant de servir'),
          b('Ask his daughter to help him', 'Demander à sa fille de venir l’aider'),
        ], { explain: b('« Mange seul si… »: he keeps his independence, on one condition. A good form says what the person can still do.', '« Mange seul si… » : il garde son autonomie, à une condition. Une bonne fiche dit aussi ce que la personne sait encore faire.') }),
      sort(b('Under which heading does each note belong?', 'Dans quelle rubrique placer chaque note ?'), [b('mobility', 'mobilité'), b('food', 'alimentation'), b('communication', 'communication')], [
        ['se déplace avec un déambulateur', 0],
        ['ne mange pas de porc', 1],
        ['lit sur les lèvres', 2],
        ['a besoin d’aide pour se lever du lit', 0],
        ['texture mixée à tous les repas', 1],
        ['comprend le français, le parle peu', 2],
      ]),
      gap(b('Complete the transfer form.', 'Complétez la fiche de liaison.'), 'Motif du ___ : rééducation après une opération du genou. ___ connues : pénicilline. ___ : marche avec deux béquilles. ___ à domicile prévu dans trois semaines.', ['transfert', 'Allergies', 'Autonomie', 'Retour'], {
        choices: [['transfert', 'trajet', 'voyage'], ['Allergies', 'Habitudes', 'Douleurs'], ['Autonomie', 'Alimentation', 'Antécédents'], ['Retour', 'Tour', 'Renvoi']],
        tr: 'Reason for transfer: rehabilitation after a knee operation. Known allergies: penicillin. Independence: walks with two crutches. Return home planned in three weeks.',
        explain: b('« Le trajet » is the journey itself. « Le transfert » is the move to another department or establishment.', '« Le trajet », c’est la route que l’on fait. « Le transfert », c’est le changement de service ou d’établissement.'),
      }),
    ],
    [
      b('The patient uses verbs, the file uses nouns.', 'Le patient emploie des verbes, le dossier des noms.'),
      b('A contraindication forbids, a warning asks for care.', 'Une contre-indication interdit, une mise en garde demande de la prudence.'),
      b('In a transfer form, also say what the person can do alone.', 'Dans une fiche de liaison, dites aussi ce que la personne fait seule.'),
    ],
    [['une notice', b('a leaflet (in a medicine box)', 'texte d’information dans une boîte de médicaments')], ['un essoufflement', b('shortness of breath', 'difficulté à respirer')], ['une plaie', b('a wound', 'blessure ouverte')], ['une fiche de liaison', b('a transfer form', 'document qui suit le patient')], ['actualiser un dossier', b('to update a file', 'ajouter les nouvelles informations')]],
  ),

  lesson(C, 2, ['write-to-colleagues-and-authorities', 'ecrire-aux-confreres-et-aux-autorites'],
    b('Write to colleagues and authorities', 'Écrire aux confrères et aux autorités'),
    b('A referral letter at B1; the report of a talk and a prevention note at B2.', 'Une lettre d’adressage au niveau B1 ; le compte rendu d’un exposé et une note de prévention au niveau B2.'),
    [b('Build a referral letter in five sentences', 'Construire une lettre d’adressage en cinq phrases'), b('Rephrase what a specialist says', 'Reformuler les propos d’une spécialiste'), b('Separate facts, risks and proposals', 'Séparer les faits, les risques et les propositions')],
    13,
    [
      card(b('A referral letter in five sentences', 'Une lettre d’adressage en cinq phrases'), b('The specialist reads quickly. Give the reason for the letter in the **first** sentence.', 'Le spécialiste lit vite. Donnez le motif de la lettre dès la **première** phrase.'), {
        ex: [
          ['Je vous adresse madame Costa, quarante-sept ans, pour un avis dermatologique.', 'I am referring Ms Costa, aged forty-seven, for a dermatological opinion. (reason)'],
          ['Elle présente depuis trois mois une éruption sur les mains.', 'For three months she has had a rash on her hands. (signs)'],
          ['Elle n’a pas d’allergie connue et ne prend aucun traitement.', 'She has no known allergy and takes no medication. (background)'],
          ['Une crème hydratante n’a apporté aucune amélioration.', 'A moisturising cream has brought no improvement. (what was tried)'],
          ['Je vous remercie de bien vouloir me faire part de vos conclusions.', 'Thank you for letting me know your conclusions. (request)'],
        ],
      }),
      gap(b('Complete the letter.', 'Complétez la lettre.'), 'Cher confrère, je vous ___ monsieur Petrov, 62 ans, pour un avis cardiologique. Il ___ depuis un mois d’essoufflement à l’effort. Il est ___ pour une hypertension. Je vous remercie de bien vouloir le recevoir et ___ à votre disposition.', ['adresse', 'se plaint', 'suivi', 'reste'], {
        choices: [['adresse', 'demande', 'conseille'], ['se plaint', 'plaint', 'signale'], ['suivi', 'suivant', 'poursuivi'], ['reste', 'rends', 'repose']],
        tr: 'Dear colleague, I am referring Mr Petrov, aged 62, for a cardiological opinion. For a month he has been complaining of shortness of breath on exertion. He is being treated for high blood pressure. Thank you for agreeing to see him; I remain at your disposal.',
        explain: b('« Se plaindre de » reports what the patient says. « Être suivi pour » = to have regular medical care for.', '« Se plaindre de » rapporte ce que dit le patient. « Être suivi pour » = avoir des consultations régulières pour.'),
      }),
      ord(P.order, 'Je vous remercie de bien vouloir me communiquer vos conclusions.', { tr: 'Thank you for kindly sending me your conclusions.', alt: ['Je vous remercie de vouloir bien me communiquer vos conclusions.'] }),
      write(b('B1: refer a patient (80 to 120 words)', 'B1 : adresser un patient (80 à 120 mots)'), b('You are a physiotherapist or a doctor. Write to a specialist about Lucie Morel, 34, a cook. For six weeks: pain in the right wrist, worse at the end of the day, tingling at night. No fall. She has rested for a week: no change. She is worried about her job. The official guide gives no number of words for this task: this length is our suggestion.', 'Vous êtes kinésithérapeute ou médecin. Écrivez à un ou une spécialiste au sujet de Lucie Morel, 34 ans, cuisinière. Depuis six semaines : douleur au poignet droit, plus forte en fin de journée, fourmillements la nuit. Pas de chute. Une semaine de repos : aucun changement. Elle s’inquiète pour son travail. Le guide officiel n’indique pas de nombre de mots pour cette tâche : la longueur demandée ici est une simple indication de notre part.'), 80, 120, [
        b('The reason for the letter in the first sentence', 'Le motif de la lettre dès la première phrase'),
        b('The signs, with their duration', 'Les signes, avec leur durée'),
        b('What was tried and the result', 'Ce qui a été essayé et le résultat'),
        b('A clear request, no diagnosis imposed', 'Une demande claire, sans imposer de diagnostic'),
      ], 'Chère consœur,\n\nJe vous adresse madame Lucie Morel, 34 ans, cuisinière, pour un avis sur une douleur du poignet droit.\n\nCette douleur est apparue il y a six semaines, sans chute préalable. Elle est plus forte en fin de journée et s’accompagne de fourmillements pendant la nuit. Une semaine de repos n’a apporté aucune amélioration.\n\nMadame Morel utilise beaucoup ses mains au travail et craint de devoir s’arrêter. Elle aura donc besoin d’explications sur la suite.\n\nJe vous remercie de bien vouloir me communiquer vos conclusions et reste à votre disposition.\n\nBien cordialement,\nDocteur Alice Benhamou', { phrases: ['Je vous adresse… pour un avis…', 'Cette douleur est apparue il y a…', 'Je vous remercie de bien vouloir…'], modelNote: b('« Consœur » is the feminine of « confrère ». These words are used between members of the same profession; otherwise write « Madame » or « Docteur ».', '« Consœur » est le féminin de « confrère ». Ces mots s’emploient entre membres d’une même profession ; sinon, écrivez « Madame » ou « Docteur ».') }),
      hear('On parle beaucoup du bruit des concerts. Pourtant, chez les jeunes que je reçois, ce sont surtout les écouteurs, plusieurs heures par jour, qui m’inquiètent. Une oreille abîmée ne se répare pas. Baisser le son et faire des pauses reste donc la meilleure protection. Et si un sifflement persiste, il faut consulter sans attendre.', b('What is her main message?', 'Quel est son message principal ?'), [
        b('Protect your hearing in everyday life', 'Protéger son audition au quotidien'),
        b('Stop taking young people to concerts', 'Cesser d’emmener les jeunes au concert'),
        b('Replace headphones every year', 'Changer d’écouteurs tous les ans'),
        b('Have damaged ears repaired quickly', 'Faire réparer vite une oreille abîmée'),
      ], { voice: 'f2', explain: b('« Pourtant » announces her real subject: not the concerts, but the headphones used every day.', '« Pourtant » annonce son vrai sujet : pas les concerts, mais les écouteurs utilisés tous les jours.') }),
      mc(b('You write the report of this talk. Which sentence is the best?', 'Vous rédigez le compte rendu de cet exposé. Quelle phrase convient le mieux ?'), [
        'L’intervenante met en garde contre l’usage prolongé des écouteurs, aux effets parfois irréversibles.',
        'Je reçois beaucoup de jeunes et leurs écouteurs, plusieurs heures par jour, m’inquiètent vraiment.',
        'L’intervenante interdit aux jeunes d’aller au concert, car une oreille abîmée ne se répare jamais.',
        'À mon avis, l’intervenante exagère un peu, parce que tout le monde utilise des écouteurs aujourd’hui.',
      ], { explain: b('« Ne se répare pas » becomes « irréversible »: you rephrase. « Mettre en garde contre » = to warn about.', '« Ne se répare pas » devient « irréversible » : vous reformulez. « Mettre en garde contre » = avertir d’un danger.') }),
      card(b('A note for an authority', 'Une note pour une autorité'), b('At B2, you read several documents and write **one** note for people who must decide. They are not all doctors. The exam also asks for a letter from a specialist to a general practitioner, with results and recommendations; it is not practised here.', 'Au niveau B2, vous lisez plusieurs documents et vous rédigez **une** note pour des personnes qui doivent décider. Toutes ne sont pas médecins. L’examen demande aussi une lettre de spécialiste à un médecin généraliste, avec des résultats et des recommandations ; elle n’est pas travaillée ici.'), {
        points: [
          b('**The facts**: what is happening, where, since when. Two or three figures at most.', '**Les faits** : ce qui se passe, où, depuis quand. Deux ou trois chiffres au maximum.'),
          b('**The risk**: who is exposed, and what may happen.', '**Le risque** : qui est exposé, et ce qui peut arriver.'),
          b('**The proposals**: action verbs, from the quickest measure to the slowest to put in place.', '**Les propositions** : des verbes d’action, de la mesure la plus rapide à la plus longue à mettre en place.'),
        ],
      }),
      sort(b('Fact, risk or proposal?', 'Fait, risque ou proposition ?'), [b('fact', 'fait'), b('risk', 'risque'), b('proposal', 'proposition')], [
        ['Trois canicules ont touché la ville cet été.', 0],
        ['Les personnes isolées pourraient ne pas être secourues à temps.', 1],
        ['Il conviendrait d’ouvrir une salle fraîche dans chaque quartier.', 2],
        ['La bibliothèque est climatisée, mais elle ferme à dix-sept heures.', 0],
        ['Nous recommandons d’appeler ces personnes chaque jour.', 2],
        ['Une déshydratation peut survenir en quelques heures.', 1],
      ], { explain: b('Look at the verb: past or present for facts, « pouvoir » for the risk, « il conviendrait de » or « recommander de » for a proposal.', 'Regardez le verbe : passé ou présent pour les faits, « pouvoir » pour le risque, « il conviendrait de » ou « recommander de » pour une proposition.') }),
      write(b('B2: a prevention note (130 to 180 words)', 'B2 : une note de prévention (130 à 180 mots)'), b('Write a note to the health department of a town about the risks of a heatwave for isolated older people. Your file says: three heatwaves this summer; one resident in four is over 65; 210 people are on the town’s list of isolated residents, but only 40 were called; the library is air-conditioned but closes at 5 p.m. Here too, the length is our suggestion.', 'Rédigez une note pour le service santé d’une ville sur les risques de la canicule pour les personnes âgées isolées. Votre dossier indique : trois canicules cet été ; un habitant sur quatre a plus de 65 ans ; 210 personnes sont inscrites sur la liste des habitants isolés, mais 40 seulement ont été appelées ; la bibliothèque est climatisée, mais elle ferme à 17 heures. Ici aussi, la longueur est une simple indication de notre part.'), 130, 180, [
        b('A subject line and a sentence that says why you are writing', 'Un objet et une phrase qui dit pourquoi vous écrivez'),
        b('Only the useful figures', 'Seulement les chiffres utiles'),
        b('The risk explained in simple words', 'Le risque expliqué avec des mots simples'),
        b('Two or three realistic proposals', 'Deux ou trois propositions réalistes'),
      ], 'Objet : protéger les personnes âgées isolées en période de canicule\n\nCette note présente le bilan de cet été et propose trois mesures à prendre avant l’été prochain.\n\nTrois canicules ont touché la ville cette année. Or un habitant sur quatre a plus de 65 ans. La liste des habitants isolés compte 210 personnes, mais 40 seulement ont été appelées.\n\nLe risque est réel : avec l’âge, on ressent moins la soif et le corps se refroidit plus difficilement. Une personne seule peut donc se trouver en danger sans s’en rendre compte, et sans que personne le remarque.\n\nNous recommandons, premièrement, de former des bénévoles afin que chaque personne inscrite soit appelée tous les jours pendant une canicule. Deuxièmement, il conviendrait d’ouvrir la bibliothèque, qui est climatisée, jusqu’à 20 heures. Enfin, les pharmaciens et les aides à domicile pourraient faire connaître la liste, afin que personne ne soit oublié.\n\nCes mesures demandent surtout de l’organisation et peuvent être mises en place en quelques mois.', { phrases: ['Cette note présente…', 'Le risque est réel : …', 'Il conviendrait de…'] }),
    ],
    [
      b('Referral letter: reason, signs, background, what was tried, request.', 'Lettre d’adressage : motif, signes, antécédents, ce qui a été essayé, demande.'),
      b('In a report, rephrase and name the speaker.', 'Dans un compte rendu, reformulez et nommez la source.'),
      b('In a note: facts, risk, proposals, in this order.', 'Dans une note : les faits, le risque, les propositions, dans cet ordre.'),
    ],
    [['adresser un patient à', b('to refer a patient to', 'envoyer chez un spécialiste')], ['se plaindre de', b('to complain of', 'dire que l’on souffre de')], ['des fourmillements', b('tingling, pins and needles', 'petites piqûres sous la peau')], ['mettre en garde contre', b('to warn about', 'avertir d’un danger')], ['il conviendrait de', b('it would be advisable to', 'il serait bon de')]],
  ),

  lesson(C, 3, ['explain-reassure-inform', 'expliquer-rassurer-informer'],
    b('Explain, reassure, inform', 'Expliquer, rassurer, informer'),
    b('The oral tasks: talk about a treatment, present an examination, speak to a group.', 'Les tâches de l’oral : parler d’un traitement, présenter un examen, s’adresser à un groupe.'),
    [b('Replace jargon with simple words', 'Remplacer le jargon par des mots simples'), b('Answer worry with facts', 'Répondre à l’inquiétude par des faits'), b('Hold the attention of a group', 'Garder l’attention d’un groupe')],
    13,
    [
      card(b('Say, show, check', 'Dire, illustrer, vérifier'), b('A patient who says « oui, oui » has not always understood. Finish by asking the person to say it back, and explain that you are checking your own explanation.', 'Un patient qui dit « oui, oui » n’a pas toujours compris. Terminez en demandant à la personne de reformuler, et dites que c’est pour vérifier vos propres explications.'), {
        ex: [
          ['Ce médicament aide votre cœur à travailler moins.', 'This medicine helps your heart to work less. (say it simply)'],
          ['C’est un peu comme un tuyau plus large : l’eau passe plus facilement.', 'It is a bit like a wider pipe: the water flows more easily. (an image)'],
          ['Je voudrais vérifier que mes explications sont claires : pouvez-vous me dire comment vous allez prendre ce médicament ?', 'I would like to check that my explanations are clear: can you tell me how you are going to take this medicine? (check)'],
        ],
      }),
      pairs(b('Match the medical expression with its everyday explanation.', 'Associez l’expression médicale à son explication courante.'), [
        ['par voie orale', 'à avaler'],
        ['une anesthésie locale', 'on endort seulement la zone'],
        ['un traitement de fond', 'à prendre régulièrement, même sans symptôme'],
        ['un antalgique', 'un médicament contre la douleur'],
        ['une complication', 'un problème qui s’ajoute à la maladie'],
      ], true),
      dlg(b('B1: a new treatment', 'B1 : un nouveau traitement'), b('The doctor has prescribed a treatment. The patient has questions. You answer with what the prescription and the leaflet allow you to say.', 'Le médecin a prescrit un traitement. La patiente a des questions. Vous répondez avec ce que l’ordonnance et la notice vous permettent de dire.'), [['Vous', 'm'], ['Madame Haddad', 'f2']], [
        [1, 'Je dois vraiment prendre ce traitement tous les jours ? Je n’ai mal nulle part.', 'Do I really have to take this treatment every day? I have no pain anywhere.'],
        [0, { options: ['Je comprends. Il agit même quand vous ne sentez rien : il faut donc le prendre tous les jours.', 'Oui, madame, c’est écrit sur l’ordonnance : il faut le prendre, il n’y a vraiment rien à discuter.', 'C’est un traitement de fond à visée préventive, qui exige une observance stricte et un suivi régulier.'], explain: b('Show that you understand, then give the reason in simple words. « Observance » (taking a treatment as prescribed) is a word for colleagues.', 'Montrez que vous comprenez, puis donnez la raison avec des mots simples. « Observance » (le fait de suivre un traitement comme prévu) est un mot entre collègues.') }],
        [1, 'Et si je me sens bien dans un mois, je pourrai arrêter ?', 'And if I feel well in a month, will I be able to stop?'],
        [0, { options: ['N’arrêtez pas seule. Parlez-en d’abord à votre médecin, même si tout va bien.', 'Oui, bien sûr. Si vous vous sentez bien, c’est que vous êtes guérie, tout simplement.', 'Vous verrez bien. Beaucoup de gens arrêtent, et ils ne le disent à personne.'] }],
        [1, 'Et si j’oublie une fois ? Cela m’arrive souvent.', 'And if I forget once? It often happens to me.'],
        [0, { options: ['Regardez la notice ou appelez votre pharmacien. On peut aussi trouver une astuce pour y penser.', 'Il ne faut jamais oublier, madame. À votre âge, vous devriez tout de même savoir cela, il me semble.', 'Ce n’est pas grave du tout. Prenez-en simplement un peu plus le lendemain matin, et voilà.'], explain: b('You send her to the right source and you offer help, without blame and without inventing a rule.', 'Vous l’orientez vers la bonne source et vous proposez une aide, sans reproche et sans inventer de règle.') }],
        [1, 'Une astuce, oui, je veux bien. Une boîte avec les jours, peut-être ?', 'A tip, yes please. A box with the days on it, perhaps?'],
        [0, 'Très bonne idée. Pouvez-vous me redire à quel moment vous prendrez votre médicament ?', 'Very good idea. Can you tell me again when you will take your medicine?'],
      ]),
      card(b('B2: reassure without promising', 'B2 : rassurer sans promettre'), b('First the emotion, then the facts, then what the person **can control**. « Ne vous inquiétez pas » alone closes the conversation.', 'D’abord l’émotion, puis les faits, puis ce que la personne **peut maîtriser**. « Ne vous inquiétez pas », tout seul, ferme la conversation.'), {
        ex: [
          ['Je vois que cet examen vous inquiète, et c’est bien naturel.', 'I can see that this examination worries you, and that is quite natural. (emotion)'],
          ['L’appareil fait beaucoup de bruit, mais l’examen n’est pas douloureux.', 'The machine is very noisy, but the examination is not painful. (fact)'],
          ['Vous aurez une sonnette dans la main et vous pourrez nous appeler.', 'You will have a bell in your hand and you will be able to call us. (control)'],
        ],
      }),
      dlg(b('B2: before an MRI scan', 'B2 : avant une IRM'), b('Monsieur Silva has to have an MRI scan of his knee. He is afraid of closed spaces.', 'Monsieur Silva doit passer une IRM du genou. Il a peur des espaces fermés.'), [['Vous', 'f'], ['Monsieur Silva', 'm2']], [
        [1, 'On m’a dit que c’était un tunnel. Je ne vais pas le supporter, je vous préviens.', 'I was told it was a tunnel. I will not be able to bear it, I warn you.'],
        [0, { options: ['Merci de me le dire maintenant. Qu’est-ce qui vous fait le plus peur : le bruit, ou être enfermé ?', 'Mais non, monsieur, tout le monde passe cet examen sans aucun problème, même les enfants, je vous assure.', 'C’est un aimant puissant qui produit des images en coupe de votre articulation, sans rayonnement ionisant.'], explain: b('A question about the fear helps more than a general « mais non ».', 'Une question sur la peur aide plus qu’un « mais non » général.') }],
        [1, 'Être enfermé. Et si je panique, qu’est-ce qui se passe ?', 'Being shut in. And if I panic, what happens?'],
        [0, { options: ['Vous appuyez sur la sonnette et nous venons. Pendant l’examen, nous pouvons aussi vous parler.', 'Vous n’allez pas paniquer, je vous le promets, cela n’arrive jamais dans notre service.', 'Dans ce cas, il faudra tout recommencer depuis le début, alors essayez plutôt de rester bien calme.'] }],
        [1, 'D’accord. Et vous aurez les résultats tout de suite ?', 'All right. And will you have the results straight away?'],
        [0, { options: ['Le médecin doit d’abord étudier les images. Je vais vous expliquer comment vous recevrez le compte rendu.', 'Oui, et je suis sûre que ce sera une bonne nouvelle, monsieur : vous avez l’air vraiment en forme.', 'Je n’en sais rien, monsieur, cela ne dépend pas de moi. Demandez plutôt à l’accueil, on vous répondra peut-être.'], explain: b('Say what you know: the next step. Never announce a result that you do not have.', 'Dites ce que vous savez : l’étape suivante. N’annoncez jamais un résultat que vous n’avez pas.') }],
        [1, 'Bon. Si vous restez à côté, je veux bien essayer.', 'All right. If you stay close by, I am willing to try.'],
      ]),
      say('Je vois que cet examen vous inquiète, et c’est bien naturel.', 'I can see that this examination worries you, and that is quite natural.'),
      hear('Levez la main si vous avez regardé votre téléphone dans votre lit, hier soir. Merci, vous êtes nombreux. Et moi, je l’ai fait aussi ! Ce soir, je ne vais pas vous faire la morale. Je voudrais vous proposer trois petits changements pour mieux dormir, et vous en choisirez un seul.', b('Why does the speaker ask people to raise their hands?', 'Pourquoi l’intervenant demande-t-il de lever la main ?'), [
        b('To make the audience feel involved', 'Pour que le public se sente concerné'),
        b('To find out who is ill in the room', 'Pour savoir qui est malade dans la salle'),
        b('To criticise those who sleep badly', 'Pour critiquer ceux qui dorment mal'),
        b('To choose a volunteer for a test', 'Pour choisir un volontaire pour un test'),
      ], { voice: 'm', explain: b('« Et moi, je l’ai fait aussi » puts him on the same side as the public. « Faire la morale » = to lecture people about their behaviour.', '« Et moi, je l’ai fait aussi » le met du même côté que le public. « Faire la morale » = dire aux gens comment ils doivent se conduire.') }),
      gap(b('Prevention: advice without giving orders.', 'Prévention : conseiller sans donner d’ordres.'), 'Pour mieux dormir, il ___ souvent de peu de chose. ___ de laisser votre téléphone hors de la chambre. ___ vous n’y arrivez pas tous les soirs, commencez par deux soirs par semaine. L’essentiel, c’est que vous ___ régulier.', ['suffit', 'Essayez', 'Si', 'soyez'], {
        choices: [['suffit', 'faut', 'manque'], ['Essayez', 'Évitez', 'Oubliez'], ['Si', 'Quand même', 'Pour que'], ['soyez', 'êtes', 'serez']],
        tr: 'It often takes very little to sleep better. Try to leave your phone outside the bedroom. If you cannot do it every evening, start with two evenings a week. What matters is being regular.',
        explain: b('« L’essentiel, c’est que » is followed by the subjunctive: « que vous soyez ». « Il suffit de » = nothing more is needed.', '« L’essentiel, c’est que » est suivi du subjonctif : « que vous soyez ». « Il suffit de » = il ne faut rien de plus.'),
      }),
      mc(b('You end your talk to parents about tooth decay. Which ending is the best?', 'Vous terminez votre exposé sur les caries devant des parents. Quelle fin est la meilleure ?'), [
        'Ce soir, choisissez avec votre enfant le moment du brossage : c’est le premier pas.',
        'La carie est une déminéralisation de l’émail d’origine bactérienne et multifactorielle.',
        'Si vos enfants ont des caries, vous savez maintenant à qui la faute, malheureusement.',
        'Voilà, j’ai terminé, il y aurait encore beaucoup à dire, mais nous n’avons plus le temps.',
      ], { explain: b('End with one simple action, possible today. No jargon, no blame.', 'Terminez par une action simple, possible dès aujourd’hui. Pas de jargon, pas de reproche.') }),
      trap(b('Three sentences to avoid', 'Trois phrases à éviter'), b('« Ce n’est rien » denies what the person feels. « Tout ira bien » promises a result. « Je vous l’ai déjà dit » blames. Say instead: « Je comprends », « Voici ce que nous allons faire », « Je vais vous l’expliquer autrement ».', '« Ce n’est rien » nie ce que la personne ressent. « Tout ira bien » promet un résultat. « Je vous l’ai déjà dit » accuse. Dites plutôt : « Je comprends », « Voici ce que nous allons faire », « Je vais vous l’expliquer autrement ».')),
    ],
    [
      b('Simple words, an image, then check: « Pouvez-vous me redire… ? »', 'Des mots simples, une image, puis vérifiez : « Pouvez-vous me redire… ? »'),
      b('To reassure: the emotion, the facts, what the person can control.', 'Pour rassurer : l’émotion, les faits, ce que la personne peut maîtriser.'),
      b('To a group: involve, explain, end with one action.', 'Devant un groupe : impliquer, expliquer, finir par une action.'),
    ],
    [['une ordonnance', b('a prescription', 'document du médecin pour la pharmacie')], ['guéri', b('cured, recovered', 'qui n’est plus malade')], ['une astuce', b('a tip, a trick', 'petite idée pratique')], ['supporter', b('to bear, to tolerate', 'accepter quelque chose de difficile')], ['faire la morale', b('to lecture someone', 'donner des leçons de conduite')]],
  ),
];

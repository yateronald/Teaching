// 2. Le CV: the same night. One page about oneself, and the letter that goes with it.
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, p, paper, plate, said, scene, sp, strip, write } from './make';

export const C02 = chapter('cv',
  plate('Le même soir, 22 h 30. Toute la ville dort, sauf une fenêtre sous les toits.', 'The same evening, half past ten. The whole town is asleep, except one window under the roofs.'),

  scene('appel', {
    art: 'appel', fr: 'Une page blanche', en: 'A blank page',
    story: [
      ['À Montréal, il est seize heures trente.', 'In Montréal, it is half past four.'],
      ['Meera, la cousine de Priya, regarde son écran.', 'Meera, Priya’s cousin, is looking at her screen.'],
    ],
    lines: [
      l('meera', 'Tu écris quoi, depuis une heure ?', 'What have you been writing for the last hour?', 'talk'),
      l('priya', '« J’ai aidé les clients. »', '“I helped the customers.”', 'worry'),
      l('meera', 'Aidé ? Tu gérais quarante commandes par jour !', 'Helped? You were handling forty orders a day!', 'oh'),
      l('priya', 'Ça fait un peu prétentieux, non ?', 'It sounds a bit pretentious, doesn’t it?', 'worry'),
      l('meera', 'C’est un CV, Priya. Pas une confession.', 'It’s a CV, Priya. Not a confession.', 'smirk', 'C’est un cé-vé, Priya. Pas une confession.'),
    ],
  }),

  paper('page', {
    look: 'cv', head: 'Two hours later: the CV of Priya', hint: 'Touch a line: what it does there, and what one leaves out.',
    parts: [
      { cls: 'top', items: [
        { fr: 'Priya Nair', en: 'First name, then family name.', means: 'No photograph, no age, no “married, two children”. In France they are not required, even if many still add a photo; in Québec, they surprise people.' },
        { fr: 'Assistante commerciale trilingue', en: 'Trilingual sales assistant.', means: 'The title of the job one wants, as the advert gives it.' },
        { fr: 'Lyon 3e · 06 39 98 12 40 · priya.nair@exemple.fr' },
      ] },
      { h: 'Expérience', items: [
        { fr: '2020–2023  Responsable des commandes, Kochi', en: 'In charge of orders, in Kochi.', means: 'The latest job comes first. Dates, position, firm (hidden here), town: always in the same order.' },
        { fr: 'Gestion de quarante commandes par jour', en: 'Management of forty orders a day.', means: 'A noun, not *j’ai géré*: the CV has no “I”. And a figure, because a figure is remembered.' },
        { fr: 'Suivi de clients dans six pays', en: 'Follow-up of customers in six countries.', means: '*Suivre un client*: to stay with a customer from the order to the last lamp.' },
      ] },
      { h: 'Formation', items: [
        { fr: '2018  Licence de commerce, Kochi (bac+3)', en: 'Bachelor’s degree in commerce.', means: '*Bac+3* tells the French reader how many years it took. *Une licence* is a degree, not a licence.' },
      ] },
      { h: 'Langues', items: [
        { fr: 'Malayalam : langue maternelle', en: 'Malayalam: mother tongue.', means: 'Then: *courant*, *bon niveau*, *notions*. And say the truth, somebody will check.' },
        { fr: 'Anglais : courant  ·  Français : B2 (deux ans de cours à Lyon)' },
      ] },
      { h: 'Et aussi', items: [
        { fr: 'Réparation de vieilles radios, badminton', en: 'Repairing old radios, badminton.', means: '*Lecture, cinéma, voyages*: nobody reads that line. A true detail is worth ten of them.' },
      ] },
    ],
  }),

  lesson('verbes', 'Des verbes au travail',
    strip('verbes'),
    p('*J’ai aidé, j’ai fait, j’étais là*: weak verbs. These have rolled up their sleeves.'),
    said(
      f('J’ai **géré** un stock de deux mille pièces.', 'I managed a stock of two thousand items.', { d: 'To run something every day: a stock, a budget, a team.' }),
      m('J’ai **formé** trois collègues.', 'I trained three colleagues.', { d: '*Former* somebody is to teach them the job.' }),
      f2('J’ai **mis en place** un nouveau planning.', 'I set up a new schedule.', { d: 'It did not exist before you.' }),
      m2('J’ai **assuré** l’accueil pendant un an.', 'I was in charge of reception for a year.', { d: '*Assurer* a service: to be the one it rests on.' }),
      f('J’ai **augmenté** les ventes de dix pour cent.', 'I increased sales by ten per cent.', { d: 'A verb and a figure: the best couple of a CV.' }),
    ),
  ),

  ex('verbes', {
    kind: 'choose', title: 'Trop modeste', how: 'These sentences are too shy. Which verb says what the person really did?',
    items: [
      { q: 'J’ai montré le travail à deux stagiaires. → J’ai … deux stagiaires.', fr: true, options: [{ text: 'géré', why: 'One manages a stock or a team, not somebody who is learning.' }, { text: 'formé', ok: true, why: '*Former quelqu’un*: to train somebody.' }, { text: 'assuré', why: 'One *assure* a service, not a person.' }] },
      { q: 'Je m’occupais du budget. → J’ai … le budget.', fr: true, options: [{ text: 'géré', ok: true, why: '*Gérer un budget*: to manage a budget.' }, { text: 'formé', why: 'One trains people. A budget learns nothing.' }, { text: 'recruté', why: '*Recruter*: to take people on.' }] },
      { q: 'Avant moi, il n’y avait pas de fichier clients. → J’ai … un fichier clients.', fr: true, options: [{ text: 'suivi', why: 'One can only follow what exists already.' }, { text: 'répondu', why: 'One answers a letter, a customer: *répondre à*.' }, { text: 'mis en place', ok: true, why: 'It did not exist: she set it up.' }] },
      { q: 'J’étais seul à l’accueil. → J’ai … l’accueil.', fr: true, options: [{ text: 'assuré', ok: true, why: '*Assurer l’accueil*: reception rested on him.' }, { text: 'négocié', why: 'One negotiates a price, a contract.' }, { text: 'formé', why: 'One trains people, not a counter.' }] },
      { q: 'J’ai discuté les prix avec eux. → J’ai … les prix.', fr: true, options: [{ text: 'organisé', why: 'One organises an event, a team, one’s time.' }, { text: 'négocié', ok: true, why: '*Négocier un prix*: each side gives a little.' }, { text: 'assuré', why: 'That would be for a service one is in charge of.' }] },
    ],
  }),

  lesson('dates', 'Le temps d’un CV',
    strip('dates'),
    said(
      m('J’ai travaillé dans un garage **de** 2018 **à** 2020.', 'I worked in a garage from 2018 to 2020.', { read: 'J’ai travaillé dans un garage de deux mille dix-huit à deux mille vingt.', d: 'A beginning and an end.' }),
      f('J’ai géré les commandes **pendant** trois ans.', 'I handled the orders for three years.', { d: 'It lasted; it is over.' }),
      f('Je vis à Lyon **depuis** deux ans.', 'I’ve been living in Lyon for two years.', { d: 'It goes on, so the verb is in the present.' }),
      m2('J’ai eu mon diplôme **il y a** six mois.', 'I got my diploma six months ago.', { d: 'One moment, counted backwards.' }),
      f2('Le poste est libre **à partir du** 3 mars.', 'The position is free from the 3rd of March.', { read: 'Le poste est libre à partir du trois mars.', d: 'A beginning, and no end.' }),
    ),
    p('Not *pour trois ans* for what one has done: *pour* looks ahead. *J’ai signé pour trois ans.*'),
  ),

  fresque('nuit', 'nuit', { fr: 'Les métiers de la nuit', en: 'She thought she was the only one awake. Eight people are at work tonight: touch their lights.' }, {
    hint: 'On the other side of the river',
    left: [
      sp(100, 100, f2('Je suis infirmière de nuit depuis dix ans.', 'I’ve been a night nurse for ten years.', { d: 'No article before a job: *je suis infirmière*, never *je suis une infirmière*.' })),
      sp(220, 100, m('Je suis agent d’entretien. J’aime le silence.', 'I’m a cleaner. I like the silence.', { d: '*Agent d’entretien* is the name on the contract. In speech: *Je fais des ménages*.' })),
      sp(108, 203, m2('Mon frère est boulanger. C’est un excellent boulanger.', 'My brother is a baker. He’s an excellent baker.', { d: '*Il est boulanger*, but *c’est **un** excellent boulanger*: an adjective brings the article back.' })),
      sp(220, 203, f('J’étais serveuse ; je suis devenue responsable de salle.', 'I was a waitress; I became the head waitress.', { d: '*Devenir* + the job, still with no article.' })),
    ],
    right: [
      sp(73, 158, f('Moi, je suis assistante commerciale. Enfin, bientôt.', 'I’m a sales assistant. Well, soon.', { d: 'You know that window. She has got as far as the languages.' })),
      sp(60, 246, f2('Je conduis un taxi. Je suis à mon compte.', 'I drive a taxi. I’m self-employed.', { d: '*Être à son compte*: to work for oneself. On paper: *indépendante*.' })),
      sp(200, 105, f('Je travaille comme traductrice, à la maison.', 'I work as a translator, at home.', { d: 'After *comme* too, no article.' })),
      sp(212, 206, m2('Je suis gardien. Il ne se passe rien, et c’est parfait.', 'I’m a night watchman. Nothing happens, and that’s perfect.', { d: '*Travailler **de** nuit*: to work nights. *De jour*, *en équipe*.' })),
    ],
  }),

  ex('dates', {
    kind: 'fill', title: 'Deux ans, trois ans', how: 'The dates have fallen off two CVs. Put the small words back.',
    items: [
      { text: ['Je cherche un emploi [depuis] deux mois.', 'J’ai travaillé dans une librairie [pendant] un an.', 'Je suis disponible [à partir du] 1er avril.'], en: ['I’ve been looking for a job for two months.', 'I worked in a bookshop for a year.', 'I am available from the 1st of April.'], extra: ['en face de'] },
      { text: ['J’ai eu mon permis [il y a] cinq ans.', 'J’ai étudié le commerce [de] 2015 à 2018, et en mai, je pars à Québec [pour] six mois.'], en: ['I got my driving licence five years ago.', 'I studied commerce from 2015 to 2018, and in May I’m going to Québec for six months.'], extra: ['chez'] },
    ],
  }),

  ex('metiers', {
    kind: 'cross', title: 'Le boulanger et l’article', how: 'An article, or no article? Cross out what is wrong.',
    items: [
      'Ma sœur est [infirmière|une infirmière|Alone after *être*, a job has no article.] à Grenoble.',
      'C’est [une très bonne infirmière|très bonne infirmière|After *c’est*, one needs *un* or *une*.].',
      '[Il est|C’est|No article after it, so it is *il est*.] comptable dans une petite entreprise.',
      '[C’est|Il est|There is an article after it: *c’est un*.] un comptable qui aime les chiffres, et les gens.',
      'Je travaille comme [chauffeur|un chauffeur|*Comme* + a job: no article.] depuis avril.',
      'Il est devenu [chef d’équipe|le chef d’équipe|*Devenir* + a job: no article, like *être*.] à trente ans.',
    ],
  }),

  paper('lettre', {
    look: 'lettre', head: 'Half past midnight: the letter', hint: 'Touch a sentence. A letter has three rooms: you, me, us.',
    parts: [
      { cls: 'object', items: [{ fr: 'Objet : candidature au poste d’assistante commerciale', en: 'Subject: application for the position of sales assistant.', means: 'Always an *objet*, on paper and in an email. The reader sorts letters by it.' }] },
      { items: [{ fr: 'Madame,', en: 'Dear Ms Verrier,', means: 'Nothing else: no *Chère* to somebody you do not know. No name? *Madame, Monsieur,*' }] },
      { items: [{ fr: 'Votre entreprise fabrique des lampes que l’on répare au lieu de les jeter. C’est rare, et c’est ce qui m’a arrêtée devant votre vitrine.', en: 'You: your firm makes lamps that one mends instead of throwing them away. It is rare, and it is what made me stop.', means: '**Vous.** One true thing about them. It proves that the letter was not sent to fifty people.' }] },
      { items: [{ fr: 'Pendant trois ans, j’ai géré les commandes de clients dans six pays, en anglais et en malayalam. Depuis deux ans, j’apprends le français des bureaux et celui des marchés.', en: 'Me: for three years, I handled the orders of customers in six countries…', means: '**Moi.** Two facts of the CV, no more, and the ones they asked for.' }] },
      { items: [{ fr: 'Je serais heureuse de vous dire de vive voix ce que je peux faire pour vos clients.', en: 'Us: I should be glad to tell you in person what I can do for your customers.', means: '**Nous.** One asks for a meeting. *De vive voix*: aloud, face to face.' }] },
      { items: [{ fr: 'Je vous prie d’agréer, Madame, mes salutations distinguées.', en: 'Yours sincerely.', means: 'On paper, this old formula is still alive. In an email, *Cordialement* is enough.' }] },
      { cls: 'sign', items: [{ fr: 'Priya Nair' }] },
    ],
  }),

  ex('lettre', {
    kind: 'steps', title: 'Vous, moi, nous', how: 'Théo’s letter has been cut into strips. Put it back in order.',
    lines: [
      { text: 'Madame, Monsieur,', why: 'He has no name: he greets both.' },
      { text: 'Votre atelier est le seul de la région qui souffle encore le verre.', why: '**Vous**: first, something true about them.' },
      { text: 'Actuellement en BTS, j’ai déjà passé deux étés dans une verrerie.', why: '**Moi**: then a fact about himself.' },
      { text: 'Je pourrais ainsi vous être utile dès la rentrée.', why: '**Nous**: what they could do together. *Ainsi* leans on the line before.' },
      { text: 'Je reste à votre disposition pour un entretien.', why: 'Then one opens the door to a meeting.' },
      { text: 'Cordialement,', why: 'The farewell, and only the name after it.' },
    ],
  }),

  scene('loge', {
    art: 'loge', fr: 'La ligne du bas', en: 'The last line',
    story: [
      ['Le jeudi, Priya dépose son CV à l’accueil.', 'On Thursday, Priya hands in her CV at reception.'],
      ['Madame Mbarga le lit debout, jusqu’au bout.', 'Ms Mbarga reads it standing, right to the end.'],
    ],
    lines: [
      l('odette', 'Vous réparez des radios ?', 'You mend radios?', 'oh'),
      l('priya', 'Mon grand-père avait un petit atelier.', 'My grandfather had a little workshop.', 'smile'),
      l('odette', 'Gardez cette ligne. C’est celle qu’on lira.', 'Keep that line. It’s the one people will read.', 'smirk'),
      l('priya', 'Et il y a un trou, en 2023. Ça se voit ?', 'And there’s a gap, in 2023. Does it show?', 'worry', 'Et il y a un trou, en deux mille vingt-trois. Ça se voit ?'),
      l('odette', 'Tout se voit. Préparez une phrase, une seule.', 'Everything shows. Get one sentence ready, just one.', 'calm'),
    ],
  }),

  ex('noms', {
    kind: 'match', title: 'Du verbe au nom', how: 'A CV speaks in nouns. Tie each verb to its noun.', start: 'Begin on the left, with the verb.',
    pairs: [
      { left: 'gérer', right: 'la gestion', why: '*Gestion de quarante commandes par jour.*' },
      { left: 'suivre', right: 'le suivi', why: '*Suivi des clients.* *La suite* is what comes next.' },
      { left: 'vendre', right: 'la vente', why: '*Vente de lampes en magasin.*' },
      { left: 'accueillir', right: 'l’accueil', why: '*Accueil des visiteurs.* Mind the *-ueil*.' },
      { left: 'former', right: 'la formation', why: '*Formation de trois collègues.* It is also the word for one’s studies.' },
      { left: 'mettre en place', right: 'la mise en place', why: '*Mise en place d’un nouveau planning.*' },
    ],
  }),

  ex('formules', {
    kind: 'sort', title: 'Une lettre de 1950', how: 'Would one still write that today, or does it smell of ink and candles?',
    trays: ['Aujourd’hui', 'En 1950'], fr: true,
    cards: [
      { front: 'J’ai l’honneur de solliciter de votre haute bienveillance…', back: 'J’ai **l’honneur** de solliciter de votre **haute bienveillance**…', tray: 1, why: 'Only a few public offices still write it. Say what you want: *Je vous adresse ma candidature*.' },
      { front: 'Votre annonce a retenu toute mon attention.', back: 'Votre annonce **a retenu** toute mon attention.', tray: 0, why: 'A little worn, but alive. You will read it every day.' },
      { front: 'Je suis disponible pour un échange, à votre convenance.', back: 'Je suis disponible pour **un échange**, à votre convenance.', tray: 0, why: '*À votre convenance*: whenever suits you. Polite and quite modern.' },
      { front: 'Dans l’attente d’une réponse que j’ose espérer favorable…', back: 'Dans l’attente d’une réponse que **j’ose espérer** favorable…', tray: 1, why: 'Nobody *dares hope* any more. *Dans l’attente de votre réponse* is enough.' },
      { front: 'Vous trouverez mon CV en pièce jointe.', back: 'Vous trouverez mon CV **en pièce jointe**.', tray: 0, why: '*Une pièce jointe*: an attachment. In 1950, there was nothing to click on.' },
      { front: 'Veuillez croire, Monsieur, à mon entier dévouement.', back: 'Veuillez croire, Monsieur, à mon **entier dévouement**.', tray: 1, why: 'You are offering your work, not your whole life.' },
    ],
  }),

  write('ecrire', 'Votre CV en quatre lignes', 'If somebody read only four lines about you, which ones? Nouns, dates, one figure, and one true detail.', {
    key: 'cv-quatre',
    lines: [{ ask: 'Le titre', ph: 'Cuisinière, vingt ans de métier' }, { ask: 'Expérience', ph: '2019–2024 Gestion d’une équipe de…' }, { ask: 'Formation', ph: 'BTS, licence, équivalent bac+3…' }, { ask: 'Et aussi', ph: 'Une chose vraie, et rien qu’à vous' }],
    model: [
      ['Électricien, douze ans d’expérience', 'Electrician, twelve years’ experience'],
      ['Depuis 2003 : suivi de chantiers et formation de deux apprentis', 'Since 2003: site supervision and training of two apprentices'],
      ['CAP d’électricien ; permis B', 'Vocational certificate in electrical work; driving licence'],
      ['Entraîneur de l’équipe de football des moins de dix ans', 'Coach of the under-tens football team'],
    ],
    tip: 'That one is by Karim, from the year he came in. The boys of his team are now taller than he is.',
  }),

  game('epingler', 'Tout à sa place', 'Six strips of paper have fallen off a CV. Read each one, and touch the part of the page where it goes.', 6, {
    rounds: [
      { ...f2('Gestion d’une équipe de cinq personnes', 'Management of a team of five'), q: '', ok: 1, why: 'What one has done, and for how many: *Expérience*.' },
      { ...m('Espagnol : courant', 'Spanish: fluent'), q: '', ok: 3, why: 'A language and its level: *Langues*.' },
      { ...f('Licence de droit, université de Lille', 'Bachelor’s degree in law, University of Lille'), q: '', ok: 2, why: '*Une licence* is three years of university: *Formation*.' },
      { ...m2('Chant dans une chorale, course à pied', 'Singing in a choir, running'), q: '', ok: 4, why: 'What one does for pleasure: *Et aussi*. Many CVs write *Centres d’intérêt*.' },
      { ...f2('Assistante de direction bilingue', 'Bilingual personal assistant'), q: '', ok: 0, why: 'The job one wants goes at the top, under the name: *Titre*.' },
      { ...m('Accueil et suivi des clients', 'Reception and follow-up of customers'), q: '', ok: 1, why: 'Two nouns made from verbs: *Expérience* again.' },
    ],
  }),
  end,
);

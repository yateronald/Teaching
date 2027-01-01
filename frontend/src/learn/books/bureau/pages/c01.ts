// 1. L'annonce: a job advert, its contracts, what it promises and what it does not say.
import { advert, art, between, chapter, corridors, doc, end, ex, f, f2, game, goods, grid, l, lesson, m, m2, p, plate, scene, sigles, strip, sub, two, write } from './make';

export const C01 = chapter('annonce',
  plate('Un mardi de février, 17 h 50. Il pleut sur Lyon, et une seule vitrine est allumée.', 'A Tuesday in February, ten to six. It is raining in Lyon, and only one shop window is lit.'),

  scene('pluie', {
    art: 'pluie', fr: 'Sous la pluie', en: 'In the rain',
    story: [
      ['Priya s’arrête devant la vitrine.', 'Priya stops in front of the window.'],
      ['Une annonce : « On recrute ».', 'An advert: “We are hiring”.'],
      ['La porte s’ouvre.', 'The door opens.'],
    ],
    lines: [
      l('odette', 'Vous comptez la lire toute la soirée ?', 'Are you planning to read it all evening?', 'talk'),
      l('priya', 'Pardon ! Le poste est encore libre ?', 'Sorry! Is the position still open?', 'oh'),
      l('odette', 'Depuis trois semaines. La pluie l’a lue avant vous.', 'It has been for three weeks. The rain read the advert before you did.', 'calm'),
      l('priya', 'Je cherche du travail depuis deux mois.', 'I’ve been looking for work for two months.', 'worry'),
      l('odette', 'Alors prenez-la en photo, et rentrez vous sécher.', 'Then take a photo of it, and go home and get dry.', 'smile'),
    ],
  }),

  advert('lire', {
    title: { ...f('Assistante commerciale (F/H)', 'Sales assistant.', { read: 'Assistante commerciale, femme ou homme.' }), means: '*F/H*: *femme ou homme*. The law wants every advert open to both.' },
    head: 'Under the lamp: the advert of *Lampes Verrier*', place: 'Lampes Verrier, Lyon', hint: 'Touch a line of the advert. The lamp goes to it, and you read what it says, and what it means.',
    parts: [
      { h: 'Le poste', items: [
        { fr: 'CDI à temps plein', en: 'Permanent contract, full time.', means: 'A contract with no end date: the one everybody wants.' },
        { fr: 'Vous traitez les commandes.', en: 'You process the orders.', means: 'The verbs tell you what the days are made of. Read them before anything else.' },
        { fr: 'Vous faites le lien avec l’atelier.', en: 'You are the link with the workshop.', means: 'Between those who sell and those who make. You will climb a lot of stairs.' },
      ] },
      { h: 'Votre profil', items: [
        { fr: 'Bac+2 exigé', en: 'Two years of study after the *baccalauréat*, required.', means: '*Exigé* is the strongest word of an advert. A foreign diploma of the same level counts: say so.' },
        { fr: 'Anglais courant indispensable', en: 'Fluent English, essential.', means: 'They will check it, probably in the middle of the interview.' },
        { fr: 'Une première expérience serait un plus.', en: 'A first experience would be a plus.', means: 'A conditional, so a wish. Without it, apply all the same.' },
        { fr: 'Vous savez gérer les priorités.', en: 'You know how to manage priorities.', means: 'Everything will be urgent, on the same day.' },
      ] },
      { h: 'Ce que nous proposons', items: [
        { fr: '35 heures, du lundi au vendredi', en: '35 hours, from Monday to Friday.', means: 'The legal week in France. Many people work more, and get days off for it.' },
        { fr: 'Salaire selon expérience', en: 'Salary according to experience.', means: 'No figure. You may ask for the range, *la fourchette*, before the interview.' },
        { fr: 'Poste à pourvoir immédiatement', en: 'Position to be filled immediately.', means: 'They are in a hurry. It is a good moment to write.' },
      ] },
    ],
    foot: { fr: 'CV et lettre à l’attention de Mme Hélène Verrier', en: 'CV and letter for the attention of Ms Hélène Verrier.', means: 'A name! Use it: *Madame Verrier*, and never *À qui de droit*.' },
  }),

  lesson('lignes', 'Lire entre les lignes',
    p('An advert has two languages. The first one says how much they want a thing.'),
    between(
      [m('Le permis de conduire est exigé.', 'A driving licence is required.'), 'No licence, no job. The same with *obligatoire* and *requis*.'],
      [f('La maîtrise du français est indispensable.', 'A command of French is essential.'), 'They will check. *Maîtrise* does not mean “without a mistake”.'],
      [m2('Une expérience dans l’industrie est souhaitée.', 'Experience in industry is desired.'), 'Hoped for: apply without it.'],
      [f2('La connaissance de l’allemand serait un plus.', 'A knowledge of German would be a plus.'), 'A bonus. Nobody is refused for that.'],
    ),
  ),

  lesson('sourire', 'Avec le sourire',
    p('The other language is politeness. Under the lamp, what an old hand reads.'),
    strip('entre'),
    between(
      [f('Vous savez travailler sous pression.', 'You can work under pressure.'), 'There will be pressure.'],
      [m('Les horaires sont flexibles.', 'The hours are flexible.'), 'Flexible for whom? Ask: for you, or for them?'],
      [m2('Vous rejoignez une équipe à taille humaine.', 'You are joining a human-sized team.'), 'There are not many of you, and each does a bit of everything.'],
      [f2('Le poste est évolutif.', 'The position can grow.'), 'Perhaps. Ask what became of the last person who had it.'],
    ),
  ),

  ex('exige', {
    kind: 'sort', title: 'Obligatoire, ou presque ?', how: 'Is it required, or only hoped for? Put each line of an advert in its tray.',
    trays: ['Exigé', 'Souhaité'], fr: true,
    cards: [
      { front: 'Permis de conduire obligatoire', back: 'Permis de conduire **obligatoire**', tray: 0, why: '*Obligatoire*: compulsory. The job is probably done on the road.' },
      { front: 'Une expérience en usine serait un plus.', back: 'Une expérience en usine **serait un plus**.', tray: 1, why: '*Serait*, a conditional: it would be nice. Apply without it.' },
      { front: 'Maîtrise de l’anglais indispensable', back: 'Maîtrise de l’anglais **indispensable**', tray: 0, why: '*Indispensable*: they cannot do without it.' },
      { front: 'Notions d’espagnol appréciées', back: 'Notions d’espagnol **appréciées**', tray: 1, why: '*Des notions*: the basics. *Appréciées*: they will be pleased, no more.' },
      { front: 'Disponibilité le samedi impérative', back: 'Disponibilité le samedi **impérative**', tray: 0, why: '*Impératif*: no discussion. You will work on Saturdays.' },
      { front: 'Idéalement, vous avez déjà travaillé à l’étranger.', back: '**Idéalement**, vous avez déjà travaillé à l’étranger.', tray: 1, why: '*Idéalement* is a wish. An ideal person seldom answers adverts.' },
      { front: 'Diplôme de comptabilité requis', back: 'Diplôme de comptabilité **requis**', tray: 0, why: '*Requis* is the twin of *exigé*, a little more official.' },
      { front: 'Débutants acceptés', back: 'Débutants **acceptés**', tray: 1, why: '*Débutants acceptés*: beginners are welcome. Nothing at all is asked here.' },
    ],
  }),

  lesson('contrats', 'Cinq contrats, cinq couloirs',
    corridors({
      rows: [
        { id: 'cdi', name: f('un CDI', 'a permanent contract', { read: 'un cé-dé-i' }), d: '*Contrat à durée indéterminée*: no end date. For a flat or a loan, it opens every door.' },
        { id: 'cdd', name: m('un CDD', 'a fixed-term contract', { read: 'un cé-dé-dé' }), d: '*Contrat à durée déterminée*: an end, and a reason. Somebody to replace, a busy season.' },
        { id: 'interim', name: f2('une mission d’intérim', 'temporary work'), d: 'An agency employs you, and sends you to one firm, then to another.' },
        { id: 'stage', name: f('un stage', 'an internship'), d: 'A part of your studies, with an agreement signed by the school: *une convention de stage*.' },
        { id: 'alternance', name: m2('une alternance', 'a work-study contract'), d: 'Some days at school, some in the firm, with a real contract and a wage. It is what Théo does.' },
      ],
    }),
    sub('Le début, et la fin'),
    two(
      f('La **période d’essai** dure deux mois.', 'The trial period: two months.', { d: 'Each side can still change its mind.' }),
      m('J’ai un mois de **préavis**.', 'I have to give a month’s notice.', { d: 'Between “I’m leaving” and the last day.' }),
      f2('Elle **démissionne** ; lui est **licencié**.', 'She resigns; he is dismissed.', { d: 'Her choice; the choice of the firm.' }),
    ),
  ),

  ex('contrat', {
    kind: 'choose', title: 'Quel couloir ?', how: 'Read what happens to them, and find the name of it.',
    items: [
      { q: 'Nadia replaces somebody until June.', fr: true, options: [
        { text: 'un CDI', why: 'A *CDI* has no end date. This one stops when the person comes back.' }, { text: 'un CDD', ok: true, why: 'An end, and a reason: somebody to replace. It is *un CDD*.' }, { text: 'un stage', why: 'No studies here: she does somebody’s real job.' }] },
      { q: 'Paul: three days, sent by an agency.', fr: true, options: [
        { text: 'une mission d’intérim', ok: true, why: 'The agency employs him, a firm needs him: *une mission d’intérim*.' }, { text: 'un CDI', why: 'Three days, and it is over. A *CDI* has no end.' }, { text: 'un stage', why: 'There is no school here, only a warehouse in a hurry.' }] },
      { q: 'Two days a week, Lou is at school; the other three, at the workshop, which pays a wage.', fr: true, options: [
        { text: 'un CDD', why: 'It has an end, it is true, but the school makes it something else.' }, { text: 'un stage', why: 'Close! But there is a real contract and a wage, all year long.' }, { text: 'une alternance', ok: true, why: 'School, firm, school, firm: *une alternance*.' }] },
      { q: 'Two months in an architect’s office, for a diploma; the university has signed.', fr: true, options: [
        { text: 'un stage', ok: true, why: 'The paper is *la convention de stage*.' }, { text: 'une mission d’intérim', why: 'There is no agency here, but a university.' }, { text: 'un CDI', why: 'It lasts two months. A *CDI* has no end date.' }] },
      { q: '« On se revoit dans deux mois, et on confirme. »', fr: true, options: [
        { text: 'le préavis', why: '*Le préavis* comes at the other end: the time between “I’m leaving” and the last day.' }, { text: 'la période d’essai', ok: true, why: 'Each side tries the other: *la période d’essai*.' }, { text: 'un CDI', why: 'Perhaps, but this is only how it begins.' }] },
      { q: '« Bienvenue. Et pour longtemps, j’espère ! »', fr: true, options: [
        { text: 'un CDD', why: 'A *CDD* has its last day written in it. Nobody would say “for a long time”.' }, { text: 'un CDI', ok: true, why: 'For a long time, with no date: *un CDI*.' }, { text: 'un stage', why: 'A *stage* is short: a part of one’s studies.' }] },
    ],
  }),

  lesson('enveloppe', 'Le salaire et le reste',
    goods({
      rows: [
        { id: 'paie', ...f('la fiche de paie', 'the payslip', { d: '*Brut* at the top, *net* at the bottom. In an interview, one speaks in *brut*.' }) },
        { id: 'conges', ...m('les congés payés', 'paid holidays', { d: 'Five weeks a year in France.' }) },
        { id: 'rtt', ...f2('un jour de RTT', 'a day off in lieu', { read: 'un jour d’erre-té-té', d: 'For those who work more than 35 hours a week.' }) },
        { id: 'mutuelle', ...f('la mutuelle', 'extra health cover', { d: 'It completes the public one. The firm pays half, at least.' }) },
        { id: 'resto', ...m2('un titre-restaurant', 'a lunch voucher', { d: 'Partly paid by the firm. In speech: *un ticket resto*.' }) },
        { id: 'transport', ...m('l’abonnement de transport', 'the travel pass', { d: 'The firm pays back half of it, at least.' }) },
        { id: 'maison', ...f('le télétravail', 'working from home', { d: '*Deux jours par semaine*: it is agreed with the firm.' }) },
        { id: 'treize', ...f2('le treizième mois', 'the thirteenth month', { d: 'One more month’s pay, often in December. Not everywhere.' }) },
      ],
    }),
  ),

  lesson('fourchette', 'Parler d’argent',
    art('fourchette'),
    two(
      f('Quelle est la **fourchette** de salaire ?', 'What is the salary range?', { d: '*Une fourchette*: a fork, and a range.' }),
      f2('Entre 27 000 et 30 000 euros **brut** par an.', 'From 27,000 to 30,000 a year, gross.', { read: 'Entre vingt-sept mille et trente mille euros brut par an.', d: 'By the year, and *brut*. (Invented figures, like the firm.)' }),
      f('Et ça fait combien en **net**, par mois ?', 'And how much is that net, by the month?', { d: 'Your share, before the income tax.' }),
    ),
    art('net'),
  ),

  ex('offre', {
    kind: 'fill', title: 'Ce que nous proposons', how: 'The rain has washed some words away. Put them back in the advert.',
    items: [
      { text: ['Nous vous proposons un [contrat] à durée indéterminée, avec une [période d’essai] de deux mois.', 'Vous avez droit à cinq semaines de [congés payés] par an et à un [treizième mois], versé en décembre.'], en: ['We offer you a permanent contract.', 'With a trial period of two months.', 'You are entitled to five weeks of paid holidays a year.', 'And to a thirteenth month’s pay, paid in December.'] },
      { text: ['Le midi, vous payez avec vos [titres-restaurant].', 'Le [télétravail] est possible deux jours par semaine.', 'La [mutuelle] est prise en charge à 60 %.'], en: ['At lunchtime, you pay with your lunch vouchers.', 'You can work from home two days a week.', 'The firm pays 60% of the extra health cover.'], extra: ['couloir'] },
    ],
  }),

  lesson('mots', 'Poste, métier, boulot',
    two(
      f('Le **poste** est encore libre.', 'The position is still open.', { d: 'One place, in one firm.' }),
      m('Souffleur de verre, c’est un beau **métier**.', 'Glassblowing is a fine trade.', { d: 'What one has learnt to do, and does all one’s life.' }),
      f2('J’ai vu une offre d’**emploi**.', 'I’ve seen a job advert.', { d: 'The official word.' }),
      m2('J’ai trouvé un **boulot** !', 'I’ve found a job!', { d: 'The same thing, among friends.' }),
    ),
    sub('And to get it'),
    two(
      f('Je **postule à** cette offre.', 'I’m applying for this job.', { d: '*À* an offer; *à* or *pour* a position.' }),
      m('J’ai **posé ma candidature** hier.', 'I applied yesterday.', { d: '*Une application* is for a telephone.' }),
      f2('Nous **embauchons** deux personnes.', 'We’re taking on two people.', { d: 'The side of the firm, with *recruter*.' }),
    ),
  ),

  ex('mots', {
    kind: 'cross', title: 'Le mot en trop', how: 'Cross out the word that does not belong.',
    items: [
      'J’ai vu votre [annonce|publicité|*Une publicité* sells soap. A job is in *une annonce*, or *une offre d’emploi*.] sur la vitrine.',
      'Il a appris son [métier|poste|One learns *un métier*. *Un poste* is a place in a firm: one is given it.] avec son père.',
      'Le [poste|métier|*À pourvoir*, to be filled: only a place can be filled, *un poste*.] est à pourvoir en mars.',
      'Elle a envoyé sa [candidature|application|*Une application* is on your telephone. One sends *une candidature*.] lundi.',
      'On m’a proposé un [CDD|CDI|Six months: there is an end date, so it is *un CDD*.] de six mois.',
      'Je voudrais [postuler|appliquer|In France, *appliquer* is for a cream or a rule. In Québec, you will hear *appliquer* for a job, in speech.] à cette offre.',
      'Ils ont [embauché|postulé|The firm *embauche*; the person who wants the job *postule*.] trois personnes.',
    ],
  }),

  lesson('sigles', 'Des lettres sur les portes',
    p('French offices speak in initials. Most are said letter by letter; a few have become words.'),
    sigles(
      ['CV', f('Envoyez votre CV aux RH.', 'Send your CV to HR.', { read: 'Envoyez votre cé-vé aux erre-ache.', d: '*Les RH*: *les ressources humaines*.' })],
      ['PME', f2('Nous sommes une PME de soixante personnes.', 'We’re a small firm of sixty people.', { read: 'Nous sommes une pé-emme-e de soixante personnes.', d: '*Petite ou moyenne entreprise*: fewer than 250 people.' })],
      ['BTS', m2('Je prépare un BTS en deux ans.', 'I’m doing a two-year vocational diploma.', { read: 'Je prépare un bé-té-esse en deux ans.', d: 'A bac+2, and a very practical one.' })],
      ['SMIC', m('Au début, j’étais payé au SMIC.', 'At first, I was on the minimum wage.', { read: 'Au début, j’étais payé au smic.', d: 'One word: [smik]. The legal minimum.' })],
      ['RTT', f('Je pose un RTT vendredi.', 'I’m taking a day off in lieu on Friday.', { read: 'Je pose un erre-té-té vendredi.', d: 'One *poses* a day off, like a stone.' })],
      ['RIB', f2('Il me faudrait votre RIB pour la paie.', 'I need your bank details for your pay.', { read: 'Il me faudrait votre rib pour la paie.', d: 'One word: [rib]. The paper with your bank details.' })],
    ),
  ),

  lesson('montreal', 'La même annonce à Montréal',
    p('Priya’s cousin Meera works in Montréal. She sends her this, seen on a door in the snow.'),
    doc('montreal', [
      { fr: 'Adjointe ou adjoint aux ventes', en: 'Sales assistant' },
      { fr: 'Poste permanent, temps plein, 37,5 heures', en: 'Permanent position, full time, 37.5 hours' },
      { fr: 'Quart de jour, quart de soir à l’occasion', en: 'Day shift, evening shift now and then' },
      { fr: 'Assurances collectives', en: 'Group insurance' },
      { fr: 'Postulez par courriel. Entrevues dès lundi.', en: 'Apply by email. Interviews from Monday.' },
    ]),
    grid(['En France', 'Au Québec', ''], '1fr 1.15fr 1.05fr', [
      [['un CDI', ''], ['un poste permanent', ''], 'a permanent job'],
      [['un entretien', ''], ['une entrevue', ''], 'an interview'],
      [['un mail', ''], ['un courriel', ''], 'an email'],
      [['la mutuelle', ''], ['les assurances collectives', ''], 'health cover'],
      [['une équipe', ''], ['un quart de travail', ''], 'a shift'],
      [['le week-end', ''], ['la fin de semaine', ''], 'the weekend'],
    ]),
    sub('Les premiers mots'),
    two(
      f2('Bonjour ! Tu viens pour l’entrevue ?', 'Hello! Are you here for the interview?', { d: '*Tu*, often from the first minute: it is friendly, not rude.' }),
      m('Je travaille de soir, mais jamais la fin de semaine.', 'I work evenings, but never at weekends.', { d: 'In France: *Je travaille le soir, mais jamais le week-end.*' }),
    ),
  ),

  ex('quebec', {
    kind: 'match', title: 'Lyon, Montréal', how: 'Tie each word of France to the one used in Québec.', start: 'Begin on the left, with the word used in France.',
    pairs: [
      { left: 'un CDI', right: 'un poste permanent', why: '*Permanent*, in Québec, is the word of the adverts.' },
      { left: 'un entretien', right: 'une entrevue', why: '*Passer une entrevue*: to have an interview.' },
      { left: 'un mail', right: 'un courriel', why: '*Courriel* is also the official word in France, but few people say it.' },
      { left: 'la mutuelle', right: 'les assurances collectives', why: 'The cover that one gets through the firm.' },
      { left: 'l’équipe du soir', right: 'le quart de soir', why: '*Un quart de travail*: a shift.' },
      { left: 'le week-end', right: 'la fin de semaine', why: 'Careful: in France, *la fin de la semaine* is rather Thursday and Friday.' },
    ],
  }),

  scene('accueil', {
    art: 'accueil', fr: 'La dame de la pluie', en: 'The lady of the rain',
    story: [
      ['Le lendemain, à neuf heures, Priya pousse la porte.', 'The next day, at nine, Priya pushes the door open.'],
      ['Elle n’a pas dormi : elle a relu l’annonce dix fois.', 'She has not slept: she has read the advert ten times over.'],
    ],
    lines: [
      l('priya', 'Bonjour, madame. Je viens pour l’annonce.', 'Good morning. I’ve come about the advert.', 'talk'),
      l('odette', 'Ah, la dame de la pluie. Bonjour !', 'Ah, the lady of the rain. Good morning!', 'smile'),
      l('priya', 'Le poste est-il toujours à pourvoir ?', 'Is the position still open?', 'talk'),
      l('odette', 'Toujours. Envoyez votre CV à madame Verrier, et mettez-moi en copie.', 'It is. Send your CV to Ms Verrier, and copy me in.', 'talk', 'Toujours. Envoyez votre cé-vé à madame Verrier, et mettez-moi en copie.'),
      l('priya', 'C’est noté. Et cette lampe, elle est cassée ?', 'Got it. And that lamp, is it broken?', 'calm'),
      l('karim', 'Elle n’est pas cassée. Elle réfléchit.', 'It isn’t broken. It’s thinking.', 'stern'),
    ],
  }),

  ex('questions', {
    kind: 'order', title: 'Avant de postuler', how: 'Put each question in order.',
    items: [
      { words: ['Le poste', 'est-il', 'toujours', 'à pourvoir ?'], en: 'Is the position still open?', why: 'In writing: *est-il*. In speech, one also says *Le poste est toujours à pourvoir ?*' },
      { words: ['Quelle est', 'la fourchette', 'de salaire ?'], en: 'What is the salary range?', why: '*Une fourchette* is a fork: the salary is between its teeth.' },
      { words: ['À qui', 'dois-je adresser', 'ma candidature ?'], en: 'Who should I send my application to?', why: '*Adresser **à***: the *à* goes first, with *qui*.' },
      { words: ['Est-ce que', 'le télétravail', 'est possible ?'], en: 'Is working from home possible?', why: '*Est-ce que*, and then the sentence in its usual order.' },
      { words: ['Quand', 'prendrez-vous', 'votre décision ?'], en: 'When will you make your decision?', why: 'One *takes* a decision: *prendre une décision*.' },
    ],
  }),

  write('ecrire', 'L’annonce de vos rêves', 'Which job would you stop for, in the rain? Write its advert, with the words of this chapter.', {
    key: 'annonce-reve',
    lines: [{ ask: 'On recrute', ph: 'Responsable des plantes vertes' }, { ask: 'Vous', ph: 'Vous arrosez, vous parlez aux plantes…' }, { ask: 'Votre profil', ph: 'Patience exigée…' }, { ask: 'Nous proposons', ph: 'Un CDI, un jardin…' }],
    model: [
      ['Responsable des plantes vertes, à mi-temps.', 'Head of green plants, half time.'],
      ['Vous arrosez, vous parlez aux plantes, et vous ne les noyez pas.', 'You water, you talk to the plants, and you do not drown them.'],
      ['Patience exigée. Une main verte serait un plus.', 'Patience required. Green fingers would be a plus.'],
      ['Nous proposons un CDI, une mutuelle et une fenêtre au sud.', 'We offer a permanent contract, health cover and a window facing south.'],
    ],
    tip: 'That one is by Odette. She has had a cutting in a glass since Monday.',
  }),

  game('ascenseur', 'L’ascenseur', 'It only moves for people who finish their sentences. Touch the missing word.', 7, {
    rounds: [
      { who: 'odette', ...f2('Le poste est à pourvoir tout de suite.', 'The position is to be filled at once.'), q: 'Le poste est à ___ tout de suite.', options: ['savoir', 'pourvoir', 'recevoir'], ok: 1, why: '*Pourvoir un poste*: to fill a position.' },
      { who: 'karim', ...m('Le permis est exigé : sans lui, pas de camion.', 'The licence is required: without it, no lorry.'), q: 'Le permis est ___ : sans lui, pas de camion.', options: ['souhaité', 'apprécié', 'exigé'], ok: 2, why: 'Without it, nothing: it is *exigé*.' },
      { who: 'solene', ...f2('Un contrat sans date de fin, c’est un CDI.', 'A contract with no end date is a “CDI”.', { read: 'Un contrat sans date de fin, c’est un cé-dé-i.' }), q: 'Un contrat sans date de fin, c’est un ___.', options: ['CDI', 'CDD', 'stage'], ok: 0, why: '*Indéterminée*: nobody knows when it ends.' },
      { who: 'theo', ...m2('Je suis en alternance : trois jours ici, deux jours à l’école.', 'I’m on a work-study contract: three days here, two days at school.'), q: 'Je suis en ___ : trois jours ici, deux jours à l’école.', options: ['retraite', 'alternance', 'congé'], ok: 1, why: 'Here, there, here, there: *en alternance*.' },
      { who: 'helene', ...f2('Une première expérience serait un plus.', 'A first experience would be a plus.'), q: 'Une première expérience serait un ___.', options: ['plus', 'prix', 'poste'], ok: 0, why: '*Un plus*, with its *s* heard: a bonus.' },
      { who: 'priya', ...f('Je voudrais répondre à votre annonce.', 'I would like to answer your advert.'), q: 'Je voudrais ___ à votre annonce.', options: ['demander', 'chercher', 'répondre'], ok: 2, why: '*Répondre **à*** an advert.' },
      { who: 'karim', ...m('En décembre, on touche le treizième mois.', 'In December, we get the thirteenth month’s pay.'), q: 'En décembre, on touche le treizième ___.', options: ['étage', 'mois', 'jour'], ok: 1, why: 'One *touches* one’s pay. There is no thirteenth floor.' },
    ],
  }),
  end,
);

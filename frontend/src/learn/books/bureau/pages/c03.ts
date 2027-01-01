// 3. L'entretien: the wait, the room, ten questions, a gap in a life, and a bus that claps its hands.
import { chapter, end, ex, f, f2, fresque, game, keep, l, lesson, m, m2, mute, p, plate, said, scene, sp, strip, write } from './make';

export const C03 = chapter('entretien',
  plate('Mars, 9 h 50. Trois chaises, trois candidats, et une seule place.', 'March, ten to ten. Three chairs, three candidates, and only one position.'),

  scene('attente', {
    art: 'attente', fr: 'Dix minutes d’avance', en: 'Ten minutes early',
    story: [
      ['Les deux autres sont déjà passés. Le premier est ressorti au bout de quatre minutes.', 'The other two have already been in. The first one came out after four minutes.'],
    ],
    lines: [
      l('odette', 'Vous avez dix minutes d’avance. C’est bien.', 'You’re ten minutes early. That’s good.', 'smile'),
      l('priya', 'J’ai relu l’annonce, votre site et mon CV.', 'I’ve reread the advert, your website and my CV.', 'worry', 'J’ai relu l’annonce, votre site et mon cé-vé.'),
      l('odette', 'Et vous avez respiré ?', 'And have you breathed?', 'smirk'),
      l('priya', 'Pas depuis ce matin.', 'Not since this morning.', 'oh'),
      l('odette', 'Commencez par ça. Elle vous attend.', 'Start with that. She’s expecting you.', 'calm'),
    ],
  }),

  lesson('minute', 'La première minute',
    strip('minute'),
    said(
      f('Bonjour, j’ai rendez-vous avec madame Verrier à dix heures.', 'Good morning, I have an appointment with Ms Verrier at ten.', { d: 'At reception: hello, your meeting, the name, the hour.' }),
      f2('Je vous en prie, asseyez-vous.', 'Please, do sit down.', { d: 'One waits for it. *Je vous en prie* opens doors, and chairs.' }),
      f2('Vous avez trouvé facilement ?', 'Did you find us easily?', { d: 'She does not care about the bus. Answer in one sentence, with a smile.' }),
      f('Merci de me recevoir.', 'Thank you for seeing me.', { d: 'Once, at the beginning. It is enough.' }),
    ),
    keep('*Bonjour madame*, and not *Bonjour Hélène*: she will say if it changes.'),
  ),

  ex('minute', {
    kind: 'choose', title: 'On vous attend', how: 'You have just come in. What do you say?',
    items: [
      { q: '« Vous avez trouvé facilement ? »', fr: true, options: [{ text: 'Le bus C13 était en retard, puis…', why: 'She was only being polite. Nobody wants the whole journey.' }, { text: 'Très facilement, merci.', ok: true, why: 'Short, light, and one can begin.' }, { text: 'Pourquoi ?', why: 'It is not a trap yet.' }] },
      { q: '« Je vous sers un verre d’eau ? »', fr: true, options: [{ text: 'Volontiers, merci.', ok: true, why: '*Volontiers*: gladly. And a glass of water gives you time to think.' }, { text: 'Je veux bien un café crème.', why: 'She offered water. It is an office, not a terrace.' }, { text: 'C’est égal.', why: '*Ça m’est égal* sounds as if nothing mattered to you.' }] },
      { q: '« Je vous en prie. »', fr: true, options: [{ text: 'You sit down.', ok: true, why: 'With a hand towards the chair, it means “please, sit down”.' }, { text: 'You pray.', why: '*Prier* is also “to pray”, but not here.' }, { text: 'You leave.', why: 'Already? She is showing you the chair.' }] },
      { q: '« On commence ? »', fr: true, options: [{ text: 'Si vous voulez.', why: 'It sounds as if you did not want to.' }, { text: 'Avec plaisir.', ok: true, why: 'Two words, and you are on the same side.' }, { text: 'Déjà ?', why: 'You have been waiting for this for two months!' }] },
      { q: 'Her telephone rings. She says: « Excusez-moi. »', fr: true, options: [{ text: 'C’est qui ?', why: 'It is none of our business.' }, { text: 'Je vous en prie.', ok: true, why: 'The same words again: here, “please, go ahead”.' }, { text: 'De rien.', why: '*De rien* answers *merci*.' }] },
    ],
  }),

  scene('entretien', {
    art: 'entretien', half: 0, fr: 'Le bureau blanc', en: 'The white office',
    story: [
      ['Le bureau est blanc. Le silence aussi.', 'The office is white. So is the silence.'],
    ],
    lines: [
      l('helene', 'Parlez-moi de vous.', 'Tell me about yourself.', 'stern'),
      l('priya', 'Pendant trois ans, j’ai suivi des clients dans six pays.', 'For three years, I looked after customers in six countries.', 'talk'),
      l('helene', 'Et pourquoi Lampes Verrier ?', 'And why Lampes Verrier?', 'calm'),
      l('priya', 'Parce que vous réparez au lieu de jeter.', 'Because you mend things instead of throwing them away.', 'talk'),
      l('helene', 'C’est écrit sur notre site.', 'It’s written on our website.', 'stern'),
      l('priya', 'Moi, je l’ai vu dans votre vitrine. Sous la pluie.', 'I saw it in your window. In the rain.', 'smile'),
    ],
  }),
  scene('entretien-2', {
    art: 'entretien', half: 1, fr: '', en: 'The interview, the other side of the table', story: [],
    lines: [
      l('helene', 'En 2023, je ne vois rien.', 'In 2023, I see nothing.', 'stern', 'En deux mille vingt-trois, je ne vois rien.'),
      l('priya', 'Ma grand-mère était malade. Je me suis occupée d’elle pendant un an.', 'My grandmother was ill. I looked after her for a year.', 'calm'),
      l('helene', 'Merci de le dire aussi simplement.', 'Thank you for saying it so simply.', 'calm'),
      l('helene', 'Vous avez lu l’annonce combien de fois ?', 'How many times did you read the advert?', 'smirk'),
      l('priya', 'Dix.', 'Ten.', 'worry'),
      l('helene', 'Et vous avez une question pour moi ?', 'And do you have a question for me?', 'talk'),
      l('priya', 'Oui. Pourquoi personne ne répare la lampe de l’entrée ?', 'Yes. Why does nobody mend the lamp in the hall?', 'talk'),
    ],
  }),

  lesson('vous', 'Cinq questions sur vous',
    strip('cartes'),
    p('After « Parlez-moi de vous », four more. Under each, what she really wants to know.'),
    said(
      f2('**Pourquoi** ce poste ?', 'Why this position?', { d: 'Have you read the advert, or sent the same letter to fifty firms?' }),
      f2('Quelles sont vos **qualités** ?', 'What are your strengths?', { d: 'Give one, then a fact that proves it.' }),
      f2('Et vos **défauts** ?', 'And your weaknesses?', { d: 'A true one, and what you do about it.' }),
      f2('Où vous voyez-vous **dans cinq ans** ?', 'Where do you see yourself in five years?', { d: 'Will you stay? Not « à votre place », even as a joke.' }),
    ),
  ),

  ex('reponses', {
    kind: 'match', title: 'Une question, un fait', how: 'A good answer is short, and there is a fact in it. Tie them together.', start: 'Begin on the left, with the question.', wide: true,
    pairs: [
      { left: 'Parlez-moi de vous.', right: 'Trois ans de commandes, six pays.', why: 'Work first: what one has done, not where one was born.' },
      { left: 'Pourquoi ce poste ?', right: 'Parce que vous réparez les lampes.', why: 'A reason that is true for this firm, and for no other.' },
      { left: 'Une qualité ?', right: 'Je termine ce que je commence.', why: 'She has not said *sérieuse*: she has shown it.' },
      { left: 'Un défaut ?', right: 'Je parle vite quand j’ai le trac.', why: '*Avoir le trac*: to be nervous. A true one, and nobody has died of it.' },
      { left: 'Et dans cinq ans ?', right: 'Ici, avec plus de responsabilités.', why: 'Two things at once: she stays, and she grows.' },
    ],
  }),

  lesson('dures', 'Cinq autres, moins drôles',
    strip('dures'),
    said(
      f2('Pourquoi avez-vous **quitté** votre dernier poste ?', 'Why did you leave your last job?', { d: 'Speak of what you were looking for, never of the boss you were running away from.' }),
      f2('Que s’est-il **passé** en 2023 ?', 'What happened in 2023?', { read: 'Que s’est-il passé en deux mille vingt-trois ?', d: 'One sentence, calm and true. Nobody may ask you about your family or your health.' }),
      mute('Parlez-moi d’une **erreur**.', 'Tell me about a mistake.', { d: 'A real one, and above all what you do differently now.' }),
      f2('Quelles sont vos **prétentions** salariales ?', 'What salary do you expect?', { d: 'Not “pretensions”: the pay you want. By the year, *brut*, and as a range.' }),
      mute('Quand seriez-vous **disponible** ?', 'When could you start?', { d: 'Count your notice: *Dans un mois, le temps de mon préavis.*' }),
    ),
  ),

  ex('portes', {
    kind: 'cross', title: 'La porte ouverte', how: 'The same truth can open a door or close it. Cross out the words that close it.',
    items: [
      'J’ai quitté mon poste pour changer de [pays|chef|It may be true. But she is thinking that one day the *chef* will be her.].',
      'Cette pause ? [Une raison familiale|C’était compliqué|*Compliqué* makes people curious. A short, exact reason closes the subject.].',
      'Cette erreur [m’a beaucoup appris|n’est pas de moi|Everybody else’s fault: it is the one answer that nobody believes.].',
      'Je vise [28 000 euros brut|le maximum|A figure, and one that you have looked up. *Viser*: to aim at.].',
      'Je suis disponible [dès le 3 avril|quand je veux|A date, or a length of time. *Dès*: as early as.].',
      'Mes collègues ? On s’entend [bien|bien, sauf un|She will now want to know everything about that one.].',
    ],
  }),

  fresque('pensees', 'pensees', { fr: 'Ce qu’elles ne disent pas', en: 'Two women talk about orders. Meanwhile, each of them thinks something else. Touch a light: you hear it.' }, {
    hint: 'And on the other side of the table',
    left: [
      sp(207, 145, f('J’ai le trac, mais ça ne se voit pas.', 'I’m nervous, but it doesn’t show.', { d: '*Le trac*: the fear of actors before the curtain, and of everybody else before an interview.' })),
      sp(232, 220, f('J’ai les mains moites.', 'My hands are clammy.', { d: '*Avoir* + *les* + a part of the body: *J’ai les mains froides, les jambes lourdes.*' })),
      sp(262, 185, f('J’ai un trou de mémoire. Comment on dit, déjà ?', 'My mind has gone blank. What’s the word again?', { d: '*Déjà*, at the end of a question: “again?”, one knew it a minute ago. *Un trou de mémoire* is a hole.' })),
      sp(66, 214, f('Pourvu qu’elle ne parle pas de 2023…', 'I just hope she won’t mention 2023…', { read: 'Pourvu qu’elle ne parle pas de deux mille vingt-trois…', d: '*Pourvu que* + the subjunctive: a wish, with one’s fingers crossed.' })),
    ],
    right: [
      sp(126, 150, f2('Elle ne récite pas. Elle raconte.', 'She isn’t reciting. She’s telling me something.', { d: 'An answer learnt by heart is heard at once.' })),
      sp(48, 216, f2('Ça, je le note.', 'That, I’m writing down.', { d: 'She writes: *bon signe*. What one notes is what one wants to remember.' })),
      sp(214, 176, f2('Elle a remarqué la lampe. Les autres, non.', 'She noticed the lamp. The others didn’t.', { d: '*Remarquer*: to notice. *Faire une remarque* is to say so.' })),
      sp(152, 72, f2('Elle a du cran, cette petite.', 'She’s got guts, that girl.', { d: '*Avoir du cran*: to have courage. *Cette petite* says that Hélène is thirty years older.' })),
    ],
  }),

  lesson('defaut', 'Un vrai défaut',
    strip('defauts'),
    p('A fault, then *mais* or *alors*, then what you do about it. That is the whole trick.'),
    said(
      m2('**J’ai tendance à** parler trop vite, alors je respire avant.', 'I tend to talk too fast, so I take a breath first.', { d: '*Avoir tendance à* + infinitive: it happens, but not always.' }),
      m('**J’ai du mal à** dire non, mais j’apprends.', 'I find it hard to say no, but I’m learning.', { d: '*Avoir du mal à*: nothing to do with pain.' }),
      mute('**Je ne suis pas à l’aise** devant cent personnes, donc je m’entraîne.', 'I’m not comfortable in front of a hundred people, so I practise.', { d: '*Être à l’aise*: to feel comfortable.' }),
      mute('« Mon défaut ? Je suis **perfectionniste**. »', '“My weakness? I’m a perfectionist.”', { d: 'She has heard it four times since this morning.' }),
    ),
  ),

  ex('moi', {
    kind: 'fill', title: 'On peut compter sur moi', how: 'Show it first, then find the word for it.',
    items: [
      { text: ['Je vérifie chaque adresse deux fois : je suis [rigoureux].', 'Ce que je promets, je le fais : je suis [fiable].', 'Je n’attends pas qu’on me dise quoi faire : je suis [autonome].'], en: ['I check every address twice: I’m thorough.', 'What I promise, I do: I’m reliable.', 'I don’t wait to be told what to do: I can work on my own.'], extra: ['bavard'] },
      { text: ['J’ai [tendance] à tout noter, même les blagues.', 'J’ai du [mal] à déléguer, alors je me fixe une date.', 'Je ne suis pas à l’[aise] au téléphone : je prépare mes appels.'], en: ['I tend to write everything down, even the jokes.', 'I find it hard to delegate, so I set myself a date.', 'I’m not comfortable on the phone: I prepare my calls.'], extra: ['peur'] },
    ],
  }),

  lesson('recit', 'Raconter une réussite',
    strip('recit'),
    p('Three pictures: how it was, what you did, what it changed. The *imparfait* paints the room; the *passé composé* is what happens in it.'),
    said(
      f('**On notait** les commandes dans quatre cahiers différents.', 'Orders used to be written down in four different notebooks.', { d: 'Before: *imparfait*. Nobody knows when it began.' }),
      f('**J’ai mis en place** un tableau unique.', 'I set up one single chart.', { d: 'What you did: *passé composé*. And *je*, not *on*.' }),
      f('En trois mois, les erreurs **ont baissé** de moitié.', 'In three months, mistakes were cut by half.', { d: 'What it changed, with a figure. *De moitié*: by half.' }),
    ),
  ),

  ex('recit', {
    kind: 'type', title: 'Avant, après', how: 'Karim tells how he saved the furnace. Write the verb in the past: the room, or what happens in it?',
    items: [
      { q: 'Quand je suis arrivé, le four ___ en panne chaque semaine.', verb: 'tomber, how it was', answers: ['tombait'], why: '*Chaque semaine*: a habit of the past, so the *imparfait*.' },
      { q: 'Personne ne ___ pourquoi.', verb: 'savoir, how it was', answers: ['savait'], why: 'How things were: *imparfait*. It is still the room before the story.' },
      { q: 'Un dimanche, j’___ la porte du four.', verb: 'démonter, what he did', answers: ['ai démonté'], why: '*Un dimanche*: once. The story begins, so the *passé composé*.' },
      { q: 'J’___ une cuillère dans le tuyau.', verb: 'trouver, what happened', answers: ['ai trouvé'], why: 'One thing that happened, once: *j’ai trouvé*.' },
      { q: 'Le lendemain, le four ___ du premier coup.', verb: 'redémarrer, what happened', answers: ['a redémarré'], why: '*Le lendemain*: the next event of the story. *Du premier coup*: on the first try.' },
    ],
  }),

  lesson('vos', 'À votre tour',
    strip('tour'),
    p('« Vous avez des questions ? » Yes: two, on paper.'),
    said(
      f('À quoi ressemble **une journée type** ?', 'What does a typical day look like?', { d: 'The best of all. You learn more than in the whole advert.' }),
      m('Avec qui est-ce que je **travaillerais** ?', 'Who would I be working with?', { d: 'The conditional: you do not have the job yet, but you can see yourself in it.' }),
      f('Quelle est **la prochaine étape** ?', 'What is the next step?', { d: 'Another interview, a test, a decision?' }),
      m2('Quand pensez-vous **donner une réponse** ?', 'When do you expect to give an answer?', { d: 'So you know from which day on you may worry.' }),
    ),
  ),

  ex('questions', {
    kind: 'order', title: 'Vous avez des questions ?', how: 'Yes, you have. Put them in order.',
    items: [
      { words: ['À quoi', 'ressemble', 'une journée type ?'], en: 'What does a typical day look like?', why: '*Ressembler **à***: the *à* moves to the front, with *quoi*.' },
      { words: ['Avec qui', 'est-ce que', 'je travaillerais ?'], en: 'Who would I be working with?', why: 'In French, *avec* does not stay alone at the end: *avec qui* goes first.' },
      { words: ['Qu’est-ce que', 'vous attendez', 'de cette personne ?'], en: 'What do you expect from this person?', why: '*Attendre quelque chose **de** quelqu’un*: to expect.' },
      { words: ['Comment', 'se passent', 'les premières semaines ?'], en: 'How do the first weeks go?', why: '*Se passer*: to go, to happen.' },
    ],
  }),

  scene('bus', {
    art: 'bus', fr: 'Vendredi, dans le bus C3', en: 'Friday, on the number C3 bus',
    story: [
      ['Vendredi, à dix-sept heures, le téléphone sonne enfin.', 'On Friday, at five, the telephone rings at last.'],
    ],
    lines: [
      l('helene', 'Madame Nair ? Hélène Verrier. Je vous dérange ?', 'Ms Nair? Hélène Verrier. Am I disturbing you?', 'calm'),
      l('priya', 'Pas du tout. Je suis dans le bus.', 'Not at all. I’m on the bus.', 'oh'),
      l('helene', 'Le poste est à vous, si vous le voulez toujours.', 'The job is yours, if you still want it.', 'smirk'),
      l('priya', 'Oui ! Pardon. Oui, avec grand plaisir.', 'Yes! Sorry. Yes, I’d be delighted.', 'smile'),
      l('helene', 'Qu’est-ce que c’est que ce bruit ?', 'What on earth is that noise?', 'oh'),
      l('priya', 'C’est le bus, madame. Il applaudit.', 'It’s the bus. It’s clapping.', 'smile'),
    ],
  }),

  write('ecrire', 'Votre minute', '« Parlez-moi de vous. » You have one minute, and four sentences. Write them, then say them aloud, standing.', {
    key: 'entretien-minute',
    lines: [{ ask: 'Avant', ph: 'Pendant trois ans, j’ai…' }, { ask: 'Un exemple', ph: 'On notait les commandes… j’ai mis en place…' }, { ask: 'Maintenant', ph: 'Aujourd’hui, je cherche…' }, { ask: 'Et vous ?', ph: 'Votre maison m’intéresse parce que…' }],
    model: [
      ['Pendant six ans, j’ai été serveuse dans une brasserie de Dijon.', 'For six years, I was a waitress in a brasserie in Dijon.'],
      ['Le samedi, nous servions deux cents couverts : j’ai organisé la salle en quatre zones, et l’attente a baissé de moitié.', 'On Saturdays, we served two hundred people: I organised the room in four areas, and the waiting time was cut by half.'],
      ['Aujourd’hui, je cherche un poste de responsable.', 'Today, I am looking for a position as a manager.'],
      ['Votre restaurant m’intéresse parce qu’on y change la carte à chaque saison.', 'Your restaurant interests me because the menu changes with every season.'],
    ],
    tip: 'That one is by Solène, before she became an accountant. She still counts in tables of four.',
  }),

  game('visage', 'Le sourire d’Hélène', 'Six questions. A good answer warms her face, and melts the frost on the window.', 6, {
    rounds: [
      { ask: f2('Parlez-moi de vous.', 'Tell me about yourself.'), ...mute('Trois ans de commandes, six pays, et l’envie de travailler ici.', ''), q: '', options: ['Je suis née un mardi, à Kochi.', 'Trois ans de commandes, six pays, et l’envie de travailler ici.', 'Vous avez mon CV, non ?'], ok: 1, why: 'The past, a figure, the job: she knows where she is.' },
      { ask: mute('Vous connaissez notre maison ?', 'Do you know our firm?'), ...mute('Un peu : vous réparez vos lampes à vie.', ''), q: '', options: ['Un peu : vous réparez vos lampes à vie.', 'Oui, c’est écrit sur la porte.', 'Non, mais j’apprends vite.'], ok: 0, why: 'One true thing about them, found before coming. *À vie*: for life.' },
      { ask: mute('Un défaut ?', 'A weakness?'), ...mute('Je parle vite quand j’ai le trac. Alors je respire.', ''), q: '', options: ['Aucun, je crois.', 'Je suis trop perfectionniste.', 'Je parle vite quand j’ai le trac. Alors je respire.'], ok: 2, why: 'A true fault, and what is done about it.' },
      { ask: mute('Une erreur que vous regrettez ?', 'A mistake that you regret?'), ...mute('J’ai promis un délai sans demander à l’atelier. Je ne le fais plus.', ''), q: '', options: ['J’ai promis un délai sans demander à l’atelier. Je ne le fais plus.', 'C’était la faute du transporteur.', 'Je ne vois pas.'], ok: 0, why: 'The mistake is hers, and so is the lesson.' },
      { ask: mute('Vos prétentions salariales ?', 'What salary do you expect?'), ...mute('Entre 27 000 et 29 000 euros brut par an.', ''), q: '', options: ['Le plus possible !', 'Entre 27 000 et 29 000 euros brut par an.', 'Comme les autres.'], ok: 1, why: 'A range, by the year, and *brut*.' },
      { ask: mute('Vous avez des questions ?', 'Do you have any questions?'), ...mute('Oui : à quoi ressemble une journée type ?', ''), q: '', options: ['Non, tout est clair.', 'Les vacances, c’est quand ?', 'Oui : à quoi ressemble une journée type ?'], ok: 2, why: 'Always one question, and first about the work.' },
    ],
  }),
  end,
);

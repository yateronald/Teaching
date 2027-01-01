// 6. Ne quittez pas: it is 36 degrees, the telephone rings, and suddenly everybody is very thirsty.
import { chapter, comic, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C06 = chapter('telephone',
  plate('Juin, 14 h 20. Trente-six degrés. Le téléphone sonne depuis une minute.', 'June, twenty past two. Thirty-six degrees. The telephone has been ringing for a minute.'),

  scene('seule', {
    art: 'seule', fr: 'Tout le monde a soif', en: 'Everybody is thirsty',
    story: [
      ['Il y avait quatre personnes dans le bureau.', 'There were four people in the office.'],
      ['Le téléphone a sonné. Il en reste une.', 'The telephone rang. There is one left.'],
    ],
    lines: [
      l('theo', 'Ça sonne.', 'It’s ringing.', 'smirk'),
      l('priya', 'J’entends bien que ça sonne.', 'I can hear that it’s ringing.', 'stern'),
      l('theo', 'Moi, je vais chercher de l’eau.', 'I’m going to get some water.', 'smile'),
      l('lin', 'J’ai soif aussi. D’un coup.', 'I’m thirsty too. All of a sudden.', 'smirk'),
      l('priya', 'Lampes Verrier, bonjour ?', 'Lampes Verrier, good afternoon?', 'worry'),
    ],
  }),

  lesson('decrocher', 'Décrocher',
    strip('fil'),
    said(
      f('Lampes Verrier, bonjour. Priya Nair **à l’appareil**.', 'Lampes Verrier, good morning. Priya Nair speaking.', { d: 'The firm, hello, your name. *L’appareil* is the telephone.' }),
      f('C’est **de la part de** qui ?', 'Who’s calling, please?', { d: 'And not *Qui êtes-vous ?*, which is for the police.' }),
      f2('**Ne quittez pas**, je vous le passe.', 'Hold on, I’ll put you through.', { d: '*Je vous **le** passe*: him; *je vous **la** passe*: her.' }),
      f2('Il est **en ligne**. Vous patientez ?', 'His line is busy. Will you hold?', { d: '*Patienter*: to wait, but more politely.' }),
      mute('Elle n’est pas à son poste. Je peux **prendre un message** ?', 'She’s not at her desk. Can I take a message?', { d: '*Son poste*: here, her place and her extension.' }),
    ),
  ),

  ex('decrocher', {
    kind: 'choose', title: 'Au bout du fil', how: 'Somebody is at the other end. What do you say?',
    items: [
      { q: '« Je voudrais parler à Karim Belkacem. »', fr: true, options: [{ text: 'C’est de la part de qui ?', ok: true, why: 'The question of every reception in France.' }, { text: 'Pourquoi ?', why: 'It is none of our business, and it can be heard.' }, { text: 'Il est là.', why: 'Good for him. And then?' }] },
      { q: 'You put a customer through to Solène.', fr: true, options: [{ text: 'Restez là.', why: 'Where could he go? It sounds like an order.' }, { text: 'Je vous la passe.', ok: true, why: '*La*, because it is Solène. *Passer quelqu’un*: to put through.' }, { text: 'Je lui passe.', why: '*Je **vous la** passe*.' }] },
      { q: 'You have not heard the name.', fr: true, options: [{ text: 'Quoi ?', why: 'Among friends, on a bad day.' }, { text: 'Encore !', why: 'It means “not again!”' }, { text: 'Pardon, vous pouvez répéter ?', ok: true, why: 'Nobody is offended. One can ask twice.' }] },
      { q: '« Allô, le garage Morel ? »', fr: true, options: [{ text: 'Vous avez fait un mauvais numéro.', ok: true, why: '*Faire un mauvais numéro*, or *se tromper de numéro*.' }, { text: 'Presque.', why: 'Kind, but it does not mend his car.' }, { text: 'Non, merci.', why: 'He was not offering anything.' }] },
    ],
  }),

  comic('appel', {
    fr: 'Quarante, pas quatorze', en: 'Mr Vasseur has two hotels, and little time.',
    frames: [
      { art: 'tel1', lines: [m2('Il m’en faut quarante.', 'I need forty of them.')] },
      { art: 'tel2', lines: [f('Quatorze ?', 'Fourteen?')] },
      { art: 'tel3', lines: [m2('Quarante. Quatre, zéro.', 'Forty. Four, zero.')] },
      { art: 'tel4', lines: [f('Je note. Pour quelle date ?', 'I’m writing it down. For what date?')] },
      { art: 'tel5', lines: [m2('Le 8 décembre, à Lyon. Pas à Lille !', 'The 8th of December, in Lyon. Not in Lille!', { read: 'Le huit décembre, à Lyon. Pas à Lille !' })] },
      { art: 'tel6', lines: [f('Je récapitule…', 'Let me go over that again…')] },
    ],
  }),

  ex('appel', {
    kind: 'steps', title: 'L’appel, du début à la fin', how: 'Put the call back in order. Everything Priya says is here.',
    lines: [
      { text: 'Lampes Verrier, bonjour.', why: 'The firm first: the caller knows he has the right number.' },
      { text: 'C’est de la part de qui ?', why: 'Who is it? One writes the name at once.' },
      { text: 'Que puis-je faire pour vous, monsieur Vasseur ?', why: 'His name again: he has been heard.' },
      { text: 'Je récapitule : quarante lampes, le 8 décembre.', why: '*Récapituler*: everything once more, in one sentence. It saves whole weeks.' },
      { text: 'Je vous confirme tout cela par écrit.', why: '*Confirmer par écrit*: a call is forgotten, an email stays.' },
      { text: 'Bonne journée, au revoir !', why: 'And one lets the customer hang up first.' },
    ],
  }),

  fresque('appels', 'appels', { fr: 'Huit appels', en: 'One afternoon, eight voices. Not everybody speaks French in the same way. Touch a light, and listen.' }, {
    hint: 'And the others, in the same hour',
    left: [
      sp(80, 26, f2('Je te rappelle en fin de semaine, sur ton cellulaire.', 'I’ll call you back at the weekend, on your mobile.', { d: 'Meera, in Montréal. *La fin de semaine* is the weekend, and *un cellulaire*, a *portable*.' })),
      sp(224, 26, m('Je suis au nonante-deux, à Bruxelles.', 'I’m at number ninety-two, in Brussels.', { d: 'In Belgium, *septante* and *nonante* for 70 and 90. It is clearer than *quatre-vingt-dix*!' })),
      sp(60, 164, f('Mon numéro finit par huitante-deux.', 'My number ends in eighty-two.', { d: 'From Switzerland. *Septante* and *nonante* there too, and, in some cantons, *huitante* for 80.' })),
      sp(206, 166, m2('Je n’ai pas toute la journée.', 'I haven’t got all day.', { d: 'Mr Vasseur. He has called three times since this morning.' })),
    ],
    right: [
      sp(90, 26, f2('Allô, bonjour ! Et la journée, ça va ? Et le travail ?', 'Hello, good afternoon! How’s your day going? And work?', { d: 'From Abidjan. One asks for news first, and then comes business. It is not time lost.' })),
      sp(241, 60, f2('La lampe de ma mère ne s’allume plus.', 'My mother’s lamp doesn’t come on any more.', { d: '*Ne… plus*: it did, and it no longer does. She will be passed on to Karim.' })),
      sp(110, 206, m('Je suis devant. Mais c’est où, « devant » ?', 'I’m in front. But where is “in front”?', { d: '*Devant quoi ?* The most frequent call of a delivery day.' })),
      sp(256, 190, f2('Nos bureaux sont ouverts de neuf heures à dix-sept heures.', 'Our offices are open from nine to five.', { d: 'The answering machine, *le répondeur*. It is never thirsty.' })),
    ],
  }),

  lesson('epeler', 'N comme Nicolas',
    strip('lettres'),
    said(
      f('Nair. **N comme** Nicolas, A, I, R.', 'Nair. N for Nicolas, A, I, R.', { d: 'A first name for each letter that can be misheard. Any one will do.' }),
      f('Priya, **point**, Nair, **arobase**, lampes, **tiret**, Verrier, point, F, R.', 'priya.nair@lampes-verrier.fr', { d: '*Arobase* is @. *Tiret* is -, and *tiret du bas* is _.' }),
      m('**Deux** L, **deux** T, et un E à la fin.', 'Double L, double T, and an E at the end.', { d: 'One says *deux L*, not *double L*, although both are understood.' }),
      m('Zéro quatre, soixante-douze, zéro zéro…', '04 72 00…', { d: 'In France, a number is read two by two, in ten figures. Write 60, and wait: it may become 72.' }),
    ),
  ),

  ex('epeler', {
    kind: 'match', title: 'Arobase', how: 'The keyboard, read aloud. Tie the sign to its name.', start: 'Begin on the left, with the sign.',
    pairs: [
      { left: '@', right: 'arobase', why: 'Feminine or masculine, nobody is sure. In Québec, one also says *a commercial*.' },
      { left: '-', right: 'tiret', why: '*Un tiret*: a hyphen, when one spells.' },
      { left: '_', right: 'tiret du bas', why: 'The one below. *Underscore* is heard too, with a French accent.' },
      { left: '.', right: 'point', why: '*Point F R, point com.*' },
      { left: '/', right: 'barre oblique', why: '*Slash* is heard everywhere, all the same.' },
      { left: 'ç', right: 'c cédille', why: 'Nobody has it in an address, luckily.' },
    ],
  }),

  paper('notes', {
    look: 'notes', head: 'The notepad beside the telephone. Priya writes as fast as people speak.', hint: 'Touch a line: what is written there, in whole words.',
    parts: [
      { h: 'Jeudi 17 juin', items: [
        { fr: '14 h 25 : M. Vasseur, rappeler avt 17 h', en: 'Mr Vasseur, call back before 5 p.m.', means: '*avt*: *avant*. *M.* is *Monsieur*, with a full stop; *Mme* is *Madame*, without one.' },
        { fr: '40 lampes, ~14~, livr. 8/12 à Lyon', en: '40 lamps, delivery on 8 December in Lyon.', means: '*livr.*: *livraison*. The day first, and then the month: 8/12 is the 8th of December.' },
        { fr: 'RDV mar. 10 h ac Karim', en: 'Appointment on Tuesday at ten with Karim.', means: '*RDV*: *rendez-vous*. *mar.*: *mardi*, and *ac*: *avec*.' },
        { fr: 'Pb camion → voir Bruno', en: 'Problem with the lorry, see Bruno.', means: '*Pb*: *problème*. The arrow says: it is his now.' },
        { fr: 'Mme Roche : lampe de sa mère ♥', en: 'Ms Roche: her mother’s lamp.', means: 'The heart is not an abbreviation. Karim will repair it on Saturday, and there will be no invoice.' },
        { fr: 'Acheter de l’eau pr tt le monde', en: 'Buy water for everybody.', means: '*pr*: *pour*, *tt*: *tout*. For oneself only: never in an email to a customer.' },
      ] },
    ],
  }),

  ex('notes', {
    kind: 'type', title: 'En toutes lettres', how: 'Odette cannot read Priya’s notes. Write the word in full.',
    items: [
      { q: 'Il faut le rappeler ___ 17 heures.', verb: 'avt', answers: ['avant'], why: '*avt*: *avant*.' },
      { q: 'J’ai un ___ mardi.', verb: 'RDV', answers: ['rendez-vous', 'rendez vous'], why: '*Un rendez-vous*, with a hyphen, and it never changes.' },
      { q: 'Il y a un ___ avec le camion.', verb: 'pb', answers: ['problème', 'probleme'], why: '*Un problème*: masculine, like *un système* and *un programme*.' },
      { q: 'La ___ est prévue le 8.', verb: 'livr.', answers: ['livraison'], why: '*Livrer*, *une livraison*, *un livreur*.' },
      { q: 'Merci ___ !', verb: 'bcp', answers: ['beaucoup'], why: '*bcp*: *beaucoup*. In messages between friends, everywhere.' },
      { q: 'C’est pour ___ le monde.', verb: 'tt', answers: ['tout'], why: '*Tout le monde*: everybody, and the verb stays in the singular.' },
    ],
  }),

  lesson('message', 'Prendre un message',
    strip('relais'),
    p('A message is a promise, so it lives in the future: *il vous rappellera*.'),
    said(
      f('Je **lui transmettrai** votre message.', 'I’ll pass your message on to him.', { d: '*Transmettre à quelqu’un*. *Lui* is for him, and for her.' }),
      f2('Elle vous **rappellera** dans l’après-midi.', 'She’ll call you back this afternoon.', { d: 'Two *l* in the future: *rappeler*, *il rappellera*.' }),
      f('Je vous entends mal, **ça coupe**.', 'I can’t hear you well, you’re breaking up.', { d: '*Couper*: to cut. *On a été coupés*: we were cut off.' }),
      mute('Vous pouvez parler **un peu plus lentement** ?', 'Could you speak a little more slowly?', { d: 'The best sentence in this book. One is never ashamed of it.' }),
    ),
  ),

  ex('message', {
    kind: 'cross', title: 'Promesses', how: 'One of the two words does not belong. Cross it out.',
    items: [
      'Il vous [rappellera|rappelera|Two *l*: the sound is open, as in *il appelle*.] demain.',
      'Je [lui|le|*Transmettre à quelqu’un*: to her, *lui*.] transmettrai le message.',
      'Je vous [la|lui|You put *her* through: *je vous la passe*.] passe tout de suite.',
      'Il n’est pas à son [poste|métier|*Son poste*: his desk, and his extension.] ce matin.',
      'Pardon, on a été [coupés|cassés|*Casser* is for plates. A line is cut: *couper*.].',
      'Vous voulez [patienter|quitter|*Ne quittez pas* means: stay on the line. So, *patienter*.] un instant ?',
    ],
  }),

  scene('fige', {
    art: 'fige', fr: 'Hélène ne bouge plus', en: 'Hélène has stopped moving',
    story: [
      ['Seize heures. La réunion se passe à l’écran, et l’écran a chaud, lui aussi.', 'Four o’clock. The meeting is taking place on the screen, and the screen is hot too.'],
    ],
    lines: [
      l('priya', 'Hélène ? On vous a perdue.', 'Hélène? We’ve lost you.', 'worry'),
      l('karim', 'Elle est figée depuis deux minutes.', 'She’s been frozen for two minutes.', 'smirk'),
      l('vasseur', 'Moi, je trouve qu’elle m’écoute très bien.', 'I think she’s listening to me very well.', 'stern'),
      l('theo', 'Solène, ton micro est coupé !', 'Solène, you’re on mute!', 'smile'),
      l('solene', 'Non. Il est très bien comme ça.', 'No. It’s fine as it is.', 'smirk'),
    ],
  }),

  tableau('visio', 'visio', { fr: 'Six fenêtres', en: 'A meeting on a screen has its own sentences. Touch a light: you will say them all before the summer.' }, [
    sp(126, 24, f2('On vous entend, mais l’image est figée.', 'We can hear you, but the picture has frozen.', { d: '*Figé*: frozen, for an image or a sauce.' })),
    sp(273, 26, m2('Pardon, ma caméra est éteinte.', 'Sorry, my camera is off.', { d: '*Éteindre*, *éteint*; and the contrary, *allumer*, *allumé*. As for a lamp.' })),
    sp(126, 112, m('Je vous partage mon écran.', 'I’ll share my screen.', { d: 'Close your private messages first.' })),
    sp(220, 112, mute('Votre micro est coupé.', 'You’re on mute.', { d: 'Also: *Tu es en muet*. She knows.' })),
    sp(126, 200, f2('Il y a de l’écho, non ?', 'There’s an echo, isn’t there?', { d: 'Somebody has two devices open. Nobody ever admits it.' })),
    sp(273, 222, f('Je vous laisse, j’ai une autre réunion.', 'I have to go, I’ve got another meeting.', { d: '*Je vous laisse*: the polite way of leaving, on a screen as on the telephone.' })),
  ]),

  ex('visio', {
    kind: 'fill', title: 'Vous m’entendez ?', how: 'The picture jumps, and the words too. Put them back.',
    items: [
      { text: ['Ton micro est [coupé], on ne t’entend pas.', 'Et ta caméra est [éteinte] !'], en: ['You’re on mute, we can’t hear you.', 'And your camera is off!'], extra: ['vide'] },
      { text: ['L’image est [figée] depuis une minute.', 'Attends, je [partage] mon écran.'], en: ['The picture has been frozen for a minute.', 'Wait, I’ll share my screen.'], extra: ['froide'] },
      { text: ['Désolée, j’ai été [coupée]. Vous en étiez où ?', 'Bon, je vous [laisse], bonne fin de journée !'], en: ['Sorry, I was cut off. Where were you?', 'Well, I must go, have a good end of the day!'], extra: ['pars'] },
    ],
  }),

  write('ecrire', 'Après le bip', 'You reach an answering machine. After the tone, you have twenty seconds: who, why, when. Write it, then say it aloud.', {
    key: 'telephone-repondeur',
    lines: [{ ask: 'Qui ?', ph: 'Bonjour, c’est…, de…' }, { ask: 'Pourquoi ?', ph: 'Je vous appelle au sujet de…' }, { ask: 'Et ensuite ?', ph: 'Vous pouvez me rappeler au…' }, { ask: 'Fin', ph: 'Merci, et bonne…' }],
    model: [
      ['Bonjour madame Roche, c’est Karim, de l’atelier Verrier.', 'Good morning Ms Roche, this is Karim, from the Verrier workshop.'],
      ['Je vous appelle au sujet de la lampe de votre mère : elle marche.', 'I’m calling about your mother’s lamp: it works.'],
      ['Vous pouvez passer la prendre samedi matin, ou me rappeler au 04 72…', 'You can come and pick it up on Saturday morning, or call me back on 04 72…'],
      ['Ah, et c’est cadeau. Bonne journée !', 'Oh, and it’s a present. Have a good day!'],
    ],
    tip: 'She called back at once, and nobody at the other end could say a word. It was not the line.',
  }),

  game('standard', 'Le standard', 'Odette is having lunch, and the switchboard is yours. Listen to each call, and plug the cable into the right place.', 8, {
    rounds: [
      { ...f2('Je vous appelle au sujet d’une facture.', 'I’m calling about an invoice.'), q: '', ok: 'solene', why: '*Une facture*: accounts, so Solène.' },
      { ...m('Ma lampe clignote. C’est normal ?', 'My lamp is flickering. Is that normal?'), q: '', ok: 'karim', why: '*Clignoter*: to flicker. No, and Karim will tell you why.' },
      { ...m('Je suis devant avec le camion, et le portail est fermé.', 'I’m in front with the lorry, and the gate is shut.'), q: '', ok: 'bruno', why: '*Le portail*: the gate. Lorries are Bruno’s business.' },
      { ...f('Les photos de votre site sont floues.', 'The photos on your website are blurred.'), q: '', ok: 'lin', why: '*Flou*: blurred. The website is Lin.' },
      { ...mute('J’ai été débité deux fois.', 'I’ve been charged twice.'), q: '', ok: 'solene', why: '*Débiter*: to take money from an account. She will find it within the hour.' },
      { ...mute('Bonjour, la *Gazette du verre*. Je peux parler à la direction ?', 'Good morning, this is the Glass Gazette. May I speak to the management?'), q: '', ok: 'helene', why: '*La direction*: those who run the firm.' },
      { ...mute('Vous pourriez refaire mon abat-jour ?', 'Could you remake my lampshade?'), q: '', ok: 'karim', why: '*Un abat-jour*: a lampshade. The workshop.' },
      { ...mute('J’ai oublié un parapluie vert chez vous.', 'I’ve left a green umbrella at your place.'), q: '', ok: 'odette', why: 'It has been waiting at reception since May. She knew it.' },
    ],
  }),
  end,
);

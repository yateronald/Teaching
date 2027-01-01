// 5. Cordialement: forty minutes for three lines, a thermometer that freezes at the top, and « Répondre à tous ».
import { between, chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C05 = chapter('courriels',
  plate('Mai, 9 h 30. Un mail de trois lignes. Priya est dessus depuis quarante minutes.', 'May, half past nine. An email of three lines. Priya has been working on it for forty minutes.'),

  scene('trois', {
    art: 'trois', fr: 'Trois lignes', en: 'Three lines',
    story: [
      ['Elle a tapé « Cher Monsieur », puis « Bonjour », puis « Cher Monsieur ».', 'She has typed “Dear Sir”, then “Hello”, then “Dear Sir”.'],
      ['Elle a tout effacé.', 'She has deleted everything.'],
    ],
    lines: [
      l('lin', 'Tu écris un roman ?', 'Are you writing a novel?', 'smirk'),
      l('priya', 'Un mail à monsieur Vasseur. Trois lignes.', 'An email to Mr Vasseur. Three lines.', 'worry'),
      l('solene', 'Il lit la première et la dernière. Soigne ces deux-là.', 'He reads the first one and the last one. Take care of those two.', 'stern'),
      l('priya', 'Et au milieu ?', 'And in the middle?', 'oh'),
      l('solene', 'Au milieu, tu mets le prix.', 'In the middle, you put the price.', 'smirk'),
    ],
  }),

  lesson('debut', 'De « Bonjour » à « Cordialement »',
    strip('vol'),
    said(
      mute('Madame, Monsieur,', 'Dear Sir or Madam,', { d: 'You do not know who will open it. Never *Cher Monsieur ou Madame*.' }),
      m('Bonjour Monsieur Vasseur,', 'Dear Mr Vasseur,', { d: 'Between firms, nearly all emails begin like this.' }),
      f('Cordialement,', 'Kind regards,', { d: 'Neutral. *Bien cordialement* is a little warmer.' }),
      f2('Bonne journée, et à jeudi !', 'Have a good day, and see you on Thursday!', { d: 'Between colleagues, it is enough. *Bisous* is for one’s aunt.' }),
    ),
    p('*Un mail* in France, *un courriel* in Québec, where the word was born.'),
  ),

  ex('debut', {
    kind: 'choose', title: 'La première et la dernière', how: 'Only two lines are missing. Choose the one that fits.',
    items: [
      { q: 'To a firm where you know nobody', options: [{ text: 'Cher tous,', why: '*Chers tous*, with an *s*, is for one’s own team.' }, { text: 'Madame, Monsieur,', ok: true, why: 'Whoever opens it, it is for them.' }, { text: 'Allô,', why: 'It is for the telephone. In Québec, it is also a “hi” among friends.' }], fr: true },
      { q: 'To Karim, whom you have just seen', options: [{ text: 'Re-bonjour Karim,', ok: true, why: 'One does not say *bonjour* twice a day: *re-bonjour*, or nothing at all.' }, { text: 'Cher Monsieur,', why: 'He would look behind him.' }, { text: 'Bonne nuit,', why: 'It is for people who go to bed.' }], fr: true },
      { q: 'At the end, to a customer', options: [{ text: 'Bisous,', why: 'Kisses. No.' }, { text: 'Bien cordialement,', ok: true, why: 'Polite, and a degree warmer than *cordialement*.' }, { text: 'Fin.', why: 'It is not a film.' }], fr: true },
      { q: 'At the end, to the whole team', options: [{ text: 'Bonne journée à tous,', ok: true, why: 'Light, and nobody is left out.' }, { text: 'Je vous prie d’agréer…', why: 'For a lawyer, or for a letter on paper.' }, { text: 'Merci de rien,', why: '*De rien* answers *merci*. The two do not go together.' }], fr: true },
    ],
  }),

  paper('mail', {
    look: 'mail', head: 'At 9.52, she presses the button. Touch what surprises you.', hint: 'Three lines, a price, and forty minutes of work.',
    parts: [
      { cls: 'bar', items: [{ fr: 'Nouveau message' }] },
      { cls: 'heads', items: [
        { fr: 'À : Marc Vasseur' },
        { fr: 'Objet : Votre devis pour quarante lampes', en: 'Subject: your quote for forty lamps.', means: 'A subject says what the email is about, not *Bonjour* or *Question*. He will look for it in six months.' },
        { fr: 'Pièce jointe : devis-0518.pdf', en: 'Attachment: quote.', means: '*Une pièce jointe*, often written *PJ*. Attach it first, and write afterwards: that way, it does not stay on the desk.' },
      ] },
      { cls: 'text', items: [
        { fr: 'Bonjour Monsieur Vasseur,', en: 'Dear Mr Vasseur,', means: 'A comma, a new line, and then a capital letter.' },
        { fr: 'Je vous remercie de votre appel.', en: 'Thank you for your call.', means: '*Remercier quelqu’un **de*** or ***pour*** quelque chose: both are right.' },
        { fr: 'Vous trouverez ci-joint notre devis, au prix de 89 euros la lampe.', en: 'Please find attached our quote, at 89 euros a lamp.', means: 'A future tense that is only politeness. *Ci-joint* does not change here.' },
        { fr: 'Je reste à votre disposition pour toute question.', en: 'Please feel free to contact me with any questions.', means: 'Everybody writes it, nobody reads it, and one would notice if it were missing.' },
      ] },
      { cls: 'sign', items: [
        { fr: 'Bien cordialement,' },
        { fr: 'Priya Nair, assistante commerciale' },
      ] },
    ],
  }),

  ex('mail', {
    kind: 'spot', title: 'Théo écrit à un client', how: 'He has not sent it yet. Find the five words that must change.',
    text: [
      '[Salut=>Bonjour|*Salut* is for friends. Mr Vasseur has never been anybody’s friend before noon.] Monsieur Vasseur,',
      'Je vous [remercis=>remercie|The verb *remercier*: *je remercie*, with an *e*. Only *merci* has no *e*.] de votre message.',
      'Je vous envoie le [devi=>devis|*Un devis* always has its *s*, even when there is only one.] en pièce (jointe|*Une pièce*: feminine, so *jointe*.).',
      'Si vous avez une (question|One question at least: the singular is right.), [appelle=>appelez|He says *vous* everywhere else: it must hold until the last line.]-moi.',
      '[Bisous=>Cordialement|Solène has read this one over his shoulder. She is still laughing.],',
      'Théo',
    ],
    mistakes: 5, miss: 'No, that one is right.',
  }),

  fresque('plateau', 'plateau', { fr: 'Huit écrans', en: 'A morning in May, and nobody is speaking. Touch a light: you read over a shoulder.' }, {
    hint: 'And on the side of the lift',
    left: [
      sp(59, 166, m2('Coucou Lin, t’as deux minutes ?', 'Hi Lin, have you got two minutes?', { d: '*Coucou*, and *t’as* for *tu as*: he writes as he speaks. To Lin, it is fine.' })),
      sp(128, 164, f2('Un parapluie vert attend son propriétaire à l’accueil.', 'A green umbrella is waiting for its owner at reception.', { d: 'Odette writes *à tous*. She already knows whose it is.' })),
      sp(207, 171, f('Pourriez-vous me confirmer l’adresse de livraison ?', 'Could you confirm the delivery address?', { d: 'Remember this one. In December, somebody will wish she had asked twice.' })),
      sp(249, 162, m('Bien reçu. Karim', 'Got it. Karim', { d: 'Two words and a name: he answers everything like this. It means “received and understood”.' })),
    ],
    right: [
      sp(34, 188, f2('Sauf erreur de ma part, il manque le bon de commande.', 'Unless I’m mistaken, the purchase order is missing.', { d: '*Il manque* + the thing: there is one missing. And she is never mistaken.' })),
      sp(86, 162, f('Je mets Priya en copie.', 'I’m copying Priya in.', { d: '*Mettre quelqu’un en copie.* Use it with care: it also means “I have a witness”.' })),
      sp(176, 164, f2('On en parle demain, de vive voix.', 'Let’s talk about it tomorrow, face to face.', { d: '*De vive voix*: aloud, not in writing. The shortest way out of thirty emails.' })),
      sp(247, 172, m('Je reviens vers vous dès que le camion sera parti.', 'I’ll get back to you as soon as the lorry has left.', { d: '*Revenir vers quelqu’un*: office French, but one hears it ten times a day.' })),
    ],
  }),

  tableau('thermo', 'thermo', { fr: 'Le même fichier', en: 'Six people want the same file. The higher you go, the more polite it is; and the higher you go, the colder.' }, [
    sp(87, 212, m2('Envoie-moi le fichier.', 'Send me the file.', { d: 'To a friend, with a smile in the voice. Without the smile, it is an order.' })),
    sp(127, 179, f('Tu peux m’envoyer le fichier ?', 'Can you send me the file?', { d: 'The question of every day, between colleagues.' })),
    sp(168, 148, mute('Tu pourrais m’envoyer le fichier, s’il te plaît ?', 'Could you send me the file, please?', { d: 'The conditional, and a *s’il te plaît*: nobody has ever refused.' })),
    sp(208, 117, f2('Pourriez-vous m’envoyer le fichier ?', 'Could you send me the file?', { d: 'With *vous*, this one is always right. Keep it.' })),
    sp(247, 85, f2('Auriez-vous l’amabilité de m’envoyer le fichier ?', 'Would you be so kind as to send me the file?', { d: 'Very polite. Among colleagues, somebody is losing patience.' })),
    sp(279, 53, m2('Je vous saurais gré de m’envoyer le fichier.', 'I would be grateful if you would send me the file.', { d: '*Savoir gré*, not *être gré*. Up here, it snows: it is for a complaint, or an administration.' })),
  ]),

  ex('thermo', {
    kind: 'sort', title: 'Chaud ou froid ?', how: 'A good email has the right temperature. Who is each sentence for?', trays: ['For Théo', 'For Mr Vasseur'], fr: true,
    cards: [
      { front: 'Tu peux regarder ça ?', back: 'Can you have a look at this?', tray: 0, why: '*Tu*, *ça*, a question: a colleague.' },
      { front: 'Je vous prie de bien vouloir patienter.', back: 'Would you please be patient.', tray: 1, why: '*Bien vouloir*: would you please. *Vouloir bien* would be an order.' },
      { front: 'Dis-moi si ça te va.', back: 'Tell me if that suits you.', tray: 0, why: 'With a customer: *Dites-moi si cela vous convient.*' },
      { front: 'N’hésitez pas à me contacter.', back: 'Do not hesitate to contact me.', tray: 1, why: 'The most frequent sentence at the end of an email to a customer.' },
      { front: 'Merci d’avance, à toute !', back: 'Thanks in advance, see you in a bit!', tray: 0, why: '*À toute*, for *à tout à l’heure*: only among friends.' },
      { front: 'Je me tiens à votre disposition.', back: 'I am at your disposal.', tray: 1, why: 'The sister of *Je reste à votre disposition*.' },
    ],
  }),

  lesson('joindre', 'Joindre, demander, relancer',
    strip('joint'),
    said(
      f('Vous trouverez **ci-joint** le catalogue.', 'Please find the catalogue attached.', { d: 'Between friends: *Je te mets le catalogue en pièce jointe.*' }),
      m('Merci de votre réponse **d’ici** vendredi.', 'Thank you for replying by Friday.', { d: '*D’ici vendredi*: by Friday, and not from Friday.' }),
      f('Je **me permets de vous relancer** au sujet du devis.', 'I’m just following up on the quote.', { d: '*Relancer*: to write again, because nobody has answered.' }),
      mute('Auriez-vous **des nouvelles** de la livraison ?', 'Do you have any news about the delivery?', { d: 'The same thing, in slippers.' }),
      mute('Je **reviens vers vous** dès que possible.', 'I’ll get back to you as soon as possible.', { d: 'It gains two days. Not more.' }),
    ),
  ),

  ex('joindre', {
    kind: 'fill', title: 'Trois mails à trous', how: 'The paper clips have fallen out, and so have the words.',
    items: [
      { text: ['Vous trouverez [ci-joint] la photo de la lampe.', 'Je reste à votre [disposition].'], en: ['Please find attached the photo of the lamp.', 'Please feel free to contact me.'], extra: ['réponse'] },
      { text: ['Je me [permets] de vous relancer au [sujet] de la facture.', 'Merci de votre réponse [d’ici] jeudi.'], en: ['I’m just following up about the invoice.', 'Thank you for replying by Thursday.'], extra: ['depuis'] },
      { text: ['Je mets Solène en [copie].', 'Elle [reviendra] vers vous demain.'], en: ['I’m copying Solène in.', 'She will get back to you tomorrow.'], extra: ['pièce'] },
    ],
  }),

  lesson('codes', 'Ce qu’on écrit, ce qu’on pense',
    strip('ombres'),
    p('Everybody smiles in an email. Look at the shadow behind.'),
    between(
      [f2('Sauf erreur de ma part, vous n’avez pas répondu.', 'Unless I’m mistaken, you haven’t replied.'), 'I have checked twice. There is no mistake.'],
      [m('Comme je vous l’écrivais lundi…', 'As I wrote to you on Monday…'), 'You have not read it.'],
      [f('Je me permets d’insister.', 'I must insist.'), 'This is the third time, and I am counting.'],
      [mute('Merci par avance.', 'Thank you in advance.'), 'It was a question. It is not one any more.'],
    ),
  ),

  ex('codes', {
    kind: 'match', title: 'Lire entre les lignes', how: 'What is written, and what the reader understands. Tie them together.', start: 'Begin on the left, with what is written.', wide: true,
    pairs: [
      { left: 'Comme convenu,', right: 'On était d’accord.', why: '*Convenir de quelque chose*: to agree on it.' },
      { left: 'Pour mémoire,', right: 'Vous avez déjà oublié.', why: 'As a reminder. It is polite, just.' },
      { left: 'Sauf erreur de ma part,', right: 'L’erreur est chez vous.', why: 'Unless I am mistaken. And one is not.' },
      { left: 'J’en prends bonne note.', right: 'C’est lu, et c’est écrit.', why: '*Prendre note*: to write it down. It promises nothing more.' },
      { left: 'Je compte sur vous.', right: 'Dites oui.', why: '*Compter sur quelqu’un*: to rely on somebody.' },
    ],
  }),

  scene('tous', {
    art: 'tous', fr: '« Répondre à tous »', en: '“Reply all”',
    story: [
      ['À onze heures cinquante-huit, soixante téléphones sonnent en même temps.', 'At two minutes to twelve, sixty telephones ring at the same time.'],
    ],
    lines: [
      l('theo', 'J’ai cliqué sur « Répondre à tous ».', 'I clicked on “Reply all”.', 'oh'),
      l('priya', 'Et tu avais écrit quoi ?', 'And what had you written?', 'worry'),
      l('theo', '« Hélène est de mauvaise humeur, attends midi. »', '“Hélène is in a bad mood, wait until noon.”', 'worry'),
      l('solene', 'Soixante personnes. Soixante et une, avec elle.', 'Sixty people. Sixty-one, with her.', 'stern'),
      l('helene', 'Théo ? Il est midi.', 'Théo? It’s noon.', 'stern'),
    ],
  }),

  ex('tous', {
    kind: 'order', title: 'Rattraper le coup', how: 'It has gone. There is still one email that can save Théo: put it in order.',
    items: [
      { words: ['Veuillez m’excuser', 'pour mon', 'message.'], en: 'Please forgive me for my message.', why: '*Veuillez* + infinitive: please. One does not write *je m’excuse*: one asks to be excused.' },
      { words: ['Il est parti', 'à tout le monde', 'par erreur.'], en: 'It went to everybody by mistake.', why: '*Par erreur*: by mistake. The message is guilty, not Théo.' },
      { words: ['Merci', 'de ne pas tenir compte', 'de son contenu.'], en: 'Please disregard its content.', why: '*Tenir compte de*: to take into account. *Ne pas* stays together before an infinitive.' },
      { words: ['Les croissants', 'de demain', 'sont pour moi.'], en: 'Tomorrow’s croissants are on me.', why: '*C’est pour moi*: I am paying. The only apology that has never failed in a French office.' },
    ],
  }),

  lesson('refus', 'Dire non par écrit',
    strip('refus5'),
    p('Four steps: thank, say no, give one reason, and leave another door open.'),
    said(
      f('Je vous remercie de votre proposition.', 'Thank you for your offer.', { d: 'Always first. The no is easier to swallow.' }),
      f('**Malheureusement**, je ne serai pas disponible jeudi.', 'Unfortunately, I won’t be available on Thursday.', { d: 'One *malheureusement* is enough. Two, and one does not believe it.' }),
      mute('Nous ne sommes **pas en mesure de** livrer avant juin.', 'We are not able to deliver before June.', { d: '*Être en mesure de*: to be able to, in a suit.' }),
      f('**En revanche**, je peux vous proposer mardi.', 'On the other hand, I can offer you Tuesday.', { d: '*En revanche*: the word that opens the other door.' }),
    ),
  ),

  write('ecrire', 'Votre mail', 'Mr Vasseur wants forty lamps by Friday. The workshop cannot do it before the third of June. Write to him.', {
    key: 'courriels-refus',
    lines: [{ ask: 'Objet', ph: 'Votre commande de…' }, { ask: 'Merci', ph: 'Bonjour Monsieur Vasseur, je vous remercie…' }, { ask: 'Le non', ph: 'Malheureusement, nous ne sommes pas…' }, { ask: 'Et sinon ?', ph: 'En revanche, je peux vous…' }],
    model: [
      ['Objet : Votre commande de quarante lampes', 'Subject: your order for forty lamps'],
      ['Bonjour Monsieur Vasseur, je vous remercie de votre commande.', 'Dear Mr Vasseur, thank you for your order.'],
      ['Malheureusement, nous ne sommes pas en mesure de livrer avant le 3 juin : chaque lampe est soufflée à la main.', 'Unfortunately, we are not able to deliver before the 3rd of June: every lamp is blown by hand.'],
      ['En revanche, je peux vous en envoyer dix dès vendredi.', 'On the other hand, I can send you ten as early as Friday.'],
      ['Bien cordialement, Priya Nair', 'Kind regards, Priya Nair'],
    ],
    tip: 'He answered in four minutes: « Dix, alors. V. » From him, it is a poem.',
  }),

  game('boite', 'Huit messages', 'It is nine o’clock. Read, and send each message to its place.', 8, {
    rounds: [
      { from: 'Marc Vasseur', to: 'à vous', ...mute('Pourriez-vous me rappeler avant midi ?', 'Could you call me back before noon?'), q: '', ok: 0, why: 'A question, a customer, and an hour: now.' },
      { from: 'Fournitures & Cie', to: 'à vous', ...mute('Veuillez trouver ci-joint notre facture du mois.', 'Please find attached our invoice for the month.'), q: '', ok: 1, why: '*Une facture*: somebody has to pay it, and it is Solène.' },
      { from: 'Odette Mbarga', to: 'à tous', ...mute('La cour sera fermée vendredi matin.', 'The yard will be closed on Friday morning.'), q: '', ok: 2, why: '*À tous*, and no question: something to know, nothing to answer.' },
      { from: 'Grand Concours', to: 'à vous ?', ...mute('Félicitations ! Vous avez gagné. Cliquez vite ici.', 'Congratulations! You have won. Quick, click here.'), q: '', ok: 3, why: 'You have not played. *Un pourriel*, they say in Québec: *poubelle* and *courriel*.' },
      { from: 'Hélène Verrier', to: 'à vous', ...mute('Pouvez-vous me confirmer votre présence lundi ?', 'Can you confirm that you will be there on Monday?'), q: '', ok: 0, why: '*Confirmer sa présence*: to say that one will come. She is waiting for a yes.' },
      { from: 'L’imprimeur', to: 'à vous', ...mute('Sauf erreur, votre bon de commande n’est pas signé.', 'Unless we are mistaken, your purchase order is not signed.'), q: '', ok: 1, why: '*Un bon de commande*: it is always Solène.' },
      { from: 'Lin', to: 'à tous', ...mute('La réunion de jeudi est décalée à 15 h.', 'Thursday’s meeting has been moved to 3 p.m.'), q: '', ok: 2, why: '*Décaler*: to move, earlier or later. Nothing to answer, but an hour to write down.' },
      { from: 'Votre « banque »', to: 'à vous ?', ...mute('Compte bloqué ! Envoyez-nous votre mot de passe.', 'Account blocked! Send us your password.'), q: '', ok: 3, why: 'No bank ever asks for *un mot de passe* in an email.' },
    ],
  }),
  end,
);

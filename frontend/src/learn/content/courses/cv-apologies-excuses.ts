import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Running ten minutes late because of the metro, mixing up a meeting day, or forgetting to attach a file happens to everyone. This A2 course teaches you how to apologise naturally in French, clear up misunderstandings calmly, and propose an easy fix without awkwardness.',
    'Arriver avec dix minutes de retard à cause du métro, confondre un horaire ou oublier une pièce jointe arrive à tout le monde. Ce cours A2 vous apprend à vous excuser avec justesse, expliquer un malentendu calmement et proposer une solution simple.',
  ),
  outcomes: [
    b('Apologise naturally for running late using the right register', 'S’excuser naturellement pour un retard avec le bon niveau de langue'),
    b('Clear up confusion calmly without sounding defensive', 'Dissiper un malentendu calmement sans accuser ni se braquer'),
    b('Conjugate attendre in the present tense and thank people for waiting', 'Conjuguer attendre au présent et remercier pour la patience'),
    b('Propose an easy practical fix and accept apologies warmly', 'Proposer une solution concrète et accepter des excuses avec bienveillance'),
  ],
};

const C = 'cv-apologies-excuses';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['apologising-for-running-late', 's-excuser-pour-un-retard'],
    b('Apologising for running late', 'S’excuser pour un retard'),
    b('Warn someone ahead of time when delayed, apologise naturally on arrival, and conjugate attendre.', 'Prévenir en cas de retard, s’excuser naturellement à l’arrivée et conjuguer attendre.'),
    [
      b('Distinguish être en retard from avoir dix minutes de retard', 'Distinguer être en retard et avoir dix minutes de retard'),
      b('Choose natural apologies: Pardon, Désolé(e), Excusez-moi', 'Choisir entre Pardon, Désolé(e) et Excusez-moi'),
      b('Conjugate attendre in the present tense', 'Conjuguer attendre au présent'),
    ],
    13,
    [
      card(
        b('Warning ahead & saying sorry', 'Prévenir et s’excuser'),
        b(
          'If you are going to be late, send a quick message before the meeting time: **« Désolé(e), j’aurai dix minutes de retard ! »** (I will be 10 minutes late). When you arrive, say warmly: **« Je suis vraiment désolé(e) pour le retard ! »** and **« Merci d’avoir attendu ! »** Common brief reasons: **j’ai raté mon bus** (I missed my bus) or **il y avait beaucoup de circulation** (heavy traffic).',
          'Si vous allez arriver après l’heure, prévenez avant : **« Désolé(e), j’aurai dix minutes de retard ! »** En arrivant, dites simplement : **« Je suis vraiment désolé(e) pour le retard ! »** et **« Merci d’avoir attendu ! »** Raisons courtes : **j’ai raté mon bus** ou **il y avait des embouteillages**.',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Context', 'Contexte')],
            rows: [
              ['Pardon / Excuse-moi !', b('Sorry! (quick / casual)', 'petit contretemps entre proches')],
              ['Je suis vraiment désolé(e).', b('I am truly sorry.', 'excuse sincère (ami ou pro)')],
              ['Veuillez m’excuser pour le retard.', b('Please excuse my lateness.', 'plus formel (client, entretien)')],
              ['J’aurai dix minutes de retard.', b('I will be ten minutes late.', 'prévenir à l’avance')],
              ['Merci de votre patience.', b('Thank you for your patience.', 'remercier en arrivant')],
            ],
          },
          ex: [
            ['Excuse-moi, j’ai raté le métro, j’arrive dans cinq minutes !', 'Sorry, I missed the metro, I will be there in five minutes!'],
            ['Toutes mes excuses pour ce retard, merci d’avoir patienté.', 'My sincere apologies for the delay, thank you for waiting.'],
          ],
        },
      ),
      tip(
        b('Être en retard vs avoir X minutes de retard', 'Être en retard ou avoir 10 minutes de retard ?'),
        b(
          'Say **Je suis en retard** (*I am late* — with **être**, no number), and **J’ai dix minutes de retard** (*I am ten minutes late* — with **avoir**, when giving the exact time!). Never say *« Je suis dix minutes en retard »*.',
          'Dites **Je suis en retard** (avec **être**, sans chiffre) et **J’ai dix minutes de retard** (avec **avoir**, quand vous précisez la durée !). Évitez le calque *« Je suis dix minutes en retard »*.',
        ),
      ),
      flash(
        b('Lateness & delays', 'Retards et excuses'),
        [
          ['être en retard', b('to be late', 'arriver après l’heure')],
          ['avoir du retard', b('to be running late', 'être retardé (souvent avec un chiffre)')],
          ['rater le bus / train', b('to miss the bus / train', 'arriver trop tard pour monter')],
          ['les embouteillages', b('traffic jams', 'beaucoup de voitures bloquées')],
          ['patienter', b('to wait patiently', 'attendre calmement')],
        ],
      ),
      conj(
        'attendre',
        b('present tense', 'présent'),
        [
          ['j’', 'attends'],
          ['tu', 'attends'],
          ['il / elle', 'attend'],
          ['nous', 'attendons'],
          ['vous', 'attendez'],
          ['ils / elles', 'attendent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -re verb just like entendre: silent d at 3rd person singular (il attend), and silent -ent (ils attendent).', 'Verbe régulier en -re comme entendre : d muet à il attend, et -ent muet à ils attendent.'),
        },
      ),
      mc(
        P.best,
        [
          'Désolé, j’ai raté le tramway, j’aurai dix minutes de retard !',
          'Désolé, je suis dix minutes de retard dans le tramway !',
          'Pardon, j’attends mes excuses dans dix minutes.',
          'Je m’excuse à votre patience, au revoir.',
        ],
        {
          fr: 'Vous textez votre ami cinq minutes avant votre rendez-vous :',
          explain: b('Use avoir + minutes + de retard: j’aurai dix minutes de retard.', 'On emploie avoir + durée + de retard : j’aurai dix minutes de retard.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour madame, je suis vraiment ___ pour le retard : j’ai ___ mon train. Merci d’avoir attendu !',
        [['désolé'], ['raté']],
        {
          choices: [
            ['désolé', 'retard', 'patient'],
            ['raté', 'attendu', 'excusé'],
          ],
          explain: b('je suis vraiment désolé = I am really sorry; j’ai raté mon train = I missed my train.', 'je suis vraiment désolé = formule d’excuse ; j’ai raté = j’ai manqué le train.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je suis en retard.', b('I am late.', 'sans préciser de minutes')],
          ['J’ai cinq minutes de retard.', b('I am five minutes late.', 'avec durée précise')],
          ['J’ai raté le métro.', b('I missed the metro.', 'raison courante de retard')],
          ['Merci d’avoir patienté.', b('Thank you for waiting.', 'remercier à l’arrivée')],
        ],
      ),
      ord(
        P.order,
        'Je suis vraiment désolé, j’ai raté mon bus.',
        {
          tr: b('I am really sorry, I missed my bus.', 'Je suis vraiment désolé, j’ai raté mon bus.'),
          extra: ['retard'],
          explain: b('Je suis vraiment désolé, + j’ai raté + mon bus.', 'Je suis vraiment désolé, + j’ai raté + mon bus.'),
        },
      ),
      dlg(
        b('Arriving late to a café meetup', 'Arriver en retard au café'),
        b('Your friend is already sitting at a table when you arrive eight minutes late.', 'Votre amie est déjà installée à une table quand vous arrivez huit minutes après l’heure.'),
        [['Vous', 'm'], ['Léa', 'f']],
        [
          [0, {
            options: [
              'Salut Léa ! Je suis vraiment désolé pour le retard, il y avait un problème sur la ligne !',
              'Salut Léa ! Tu es en retard depuis huit minutes !',
              'Bonjour ! Je suis huit minutes en retard sur le bus.',
            ],
            explain: b('Apologise warmly on arrival and give a brief reason without drama.', 'Excusez-vous chaleureusement à l’arrivée avec une courte raison.'),
          }],
          [1, 'Ce n’est pas grave du tout ! Je viens juste d’arriver moi aussi !', b('It is no problem at all! I just arrived myself too!', 'Ce n’est pas grave du tout ! Je viens juste d’arriver moi aussi !')],
          [0, {
            options: [
              'Ouf, merci d’avoir attendu ! Pour me faire pardonner, je t’offre le café !',
              'Oui, je veux m’excuser ton café.',
              'D’accord, j’attends demain pour mon retard.',
            ],
            explain: b('Offering a coffee (« je t’offre le café ») is a friendly, natural touch.', 'Proposer d’offrir le café est une attention amicale très courante.'),
          }],
          [1, 'Oh, c’est gentil, merci ! Installe-toi !', b('Oh, that is kind, thank you! Have a seat!', 'Oh, c’est gentil, merci ! Installe-toi !')],
        ],
      ),
    ],
    [
      b('Je suis en retard (no number) vs J’ai dix minutes de retard (with duration).', 'Je suis en retard (sans chiffre) vs J’ai dix minutes de retard (avec durée).'),
      b('Warn early when delayed: « Désolé(e), j’aurai dix minutes de retard. »', 'Prévenez dès que possible : « Désolé(e), j’aurai dix minutes de retard. »'),
      b('Thank the other person on arrival: « Merci d’avoir attendu ! »', 'Remerciez en arrivant : « Merci d’avoir attendu ! »'),
    ],
    [
      ['être en retard', b('to be late', 'arriver après l’heure prévue')],
      ['désolé(e)', b('sorry', 'qui regrette une erreur ou un retard')],
      ['rater', b('to miss (a train/bus)', 'ne pas réussir à prendre')],
      ['les embouteillages', b('traffic jams', 'files de voitures bloquées')],
      ['patienter', b('to wait', 'attendre calmement')],
    ],
  ),

  lesson(
    C,
    2,
    ['clearing-up-a-misunderstanding', 'dissiper-un-malentendu'],
    b('Clearing up a misunderstanding', 'Dissiper un malentendu'),
    b('Explain what you meant calmly, spot where confusion happened, and soften tense moments.', 'Expliquer calmement ce qu’on voulait dire, identifier la confusion et apaiser la discussion.'),
    [
      b('Use calm clarification phrases: Il y a dû avoir un malentendu, On s’est mal compris', 'Utiliser des formules calmes : Il y a dû avoir un malentendu, On s’est mal compris'),
      b('Avoid the « Je m’excuse » trap and say Excusez-moi / Je suis désolé(e)', 'Éviter le piège de « Je m’excuse » et préférer Excusez-moi / Je suis désolé(e)'),
      b('Sort apology lines from graceful acceptance lines', 'Distinguuer formules d’excuse et réponses bienveillantes'),
    ],
    13,
    [
      card(
        b('Explaining a mix-up gently', 'Clarifier sans créer de tension'),
        b(
          'When dates, instructions, or tones get mixed up, avoid blaming the other person. Instead of *« Tu as mal compris ! »*, say **« On s’est mal compris ! »** (*We misunderstood each other*) or **« Il y a eu un petit malentendu. »** Clarify with: **« Ce que je voulais dire, c’est que… »** or **« Je pensais qu’on avait dit mardi. »**',
          'Quand il y a confusion sur une date, une consigne ou un message, évitez d’accuser l’autre. Préférez **« On s’est mal compris ! »** ou **« Il y a eu un petit malentendu. »** aux phrases accusatrices. Précisez ensuite : **« Ce que je voulais dire, c’est que… »** ou **« Je pensais qu’on avait dit mardi. »**',
        ),
        {
          ex: [
            ['Excuse-moi, je crois qu’on s’est mal compris sur l’heure du rendez-vous.', 'Sorry, I think we misunderstood each other about the meeting time.'],
            ['Ce n’est pas ce que je voulais dire : je trouve ton idée excellente !', 'That is not what I meant: I think your idea is great!'],
          ],
        },
      ),
      trap(
        b('« Je m’excuse » vs « Excusez-moi » / « Je suis désolé(e) »', '« Je m’excuse » ou « Excusez-moi » ?'),
        b(
          'In everyday speech you will hear *Je m’excuse*, yet careful speakers dislike it because literally it means *I excuse myself*! Prefer **Excusez-moi**, **Pardon**, **Je suis désolé(e)**, or **Je vous prie de m’excuser** (formal).',
          'À l’oral familier on entend parfois *Je m’excuse*, mais en bon français on l’évite car cela veut littéralement dire « je me pardonne moi-même » ! Préférez **Excusez-moi**, **Pardon**, **Je suis désolé(e)** ou **Je vous prie de m’excuser**.',
        ),
      ),
      flash(
        b('Clearing things up', 'Clarifier un quiproquo'),
        [
          ['un malentendu', b('a misunderstanding', 'erreur d’interprétation entre deux personnes')],
          ['On s’est mal compris.', b('We misunderstood each other.', 'formule neutre sans reproche')],
          ['Je pensais que…', b('I thought that…', 'expliquer son point de vue au passé')],
          ['Ce n’est pas ce que je voulais dire.', b('That is not what I meant.', 'corriger une mauvaise interprétation')],
          ['autant pour moi / au temps pour moi', b('my bad / my mistake', 'reconnaître une petite erreur')],
        ],
      ),
      mc(
        P.best,
        [
          'Je crois qu’il y a eu un petit malentendu : je pensais qu’on se voyait devant la gare.',
          'C’est entièrement de ta faute, tu écoutes mal !',
          'Je m’excuse moi-même devant la gare.',
          'Je voulais dire rien du tout, tant pis.',
        ],
        {
          fr: 'Vous attendiez votre collègue à l’entrée du métro pendant qu’il vous attendait au café :',
          explain: b('Il y a eu un petit malentendu + Je pensais que… explains your side calmly without blaming anyone.', 'Il y a eu un petit malentendu + Je pensais que… clarifie sans accuser.'),
        },
      ),
      sort(
        b('Sort into Explaining / apologising or Accepting kindly.', 'Classez : expliquer / s’excuser ou accepter gentiment.'),
        [b('Apologising / explaining', 'S’excuser / clarifier'), b('Accepting warmly', 'Accepter avec tact')],
        [
          ['Je suis désolé, j’ai dû mal noter la date.', 0],
          ['Ce n’est pas ce que je voulais dire.', 0],
          ['On s’est mal compris par message.', 0],
          ['Ce n’est rien, ça arrive à tout le monde !', 1],
          ['Ne t’inquiète pas, pas de souci !', 1],
          ['Merci de m’avoir prévenu, tout est clair !', 1],
        ],
      ),
      gap(
        P.complete,
        'Excuse-moi, je crois qu’on s’est mal ___ ! Je ___ que le cours commençait à quatorze heures.',
        [['compris'], ['pensais']],
        {
          choices: [
            ['compris', 'attendu', 'excusé'],
            ['pensais', 'disais', 'voulais'],
          ],
          explain: b('on s’est mal compris = we misunderstood each other; je pensais que = I thought that.', 'on s’est mal compris = malentendu ; je pensais que = explication.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un malentendu', b('a misunderstanding', 'incompréhension mutuelle')],
          ['Ce n’est pas grave.', b('It is no big deal.', 'rassurer la personne')],
          ['Autant pour moi !', b('My bad!', 'reconnaître son erreur')],
          ['Ce que je voulais dire…', b('What I meant to say…', 'préciser sa pensée')],
        ],
      ),
      dlg(
        b('Wrong day on the calendar', 'Erreur de jour sur l’agenda'),
        b('You and your tutor mixed up Wednesday and Thursday for your lesson.', 'Votre tuteur et vous avez confondu mercredi et jeudi pour le cours.'),
        [['Tuteur', 'm2'], ['Vous', 'f']],
        [
          [0, 'Bonjour Clara ! Je vous attends sur la visio, vous pouvez vous connecter ?', b('Hello Clara! I am waiting for you on the video call, can you join?', 'Bonjour Clara ! Je vous attends sur la visio, vous pouvez vous connecter ?')],
          [1, {
            options: [
              'Oh, excusez-moi ! Il y a eu un malentendu : je pensais que notre cours était jeudi !',
              'Oh, vous avez mal compris votre agenda !',
              'Bonjour ! Je suis dans le malentendu aujourd’hui.',
            ],
            explain: b('Use excusez-moi + il y a eu un malentendu + je pensais que… calmly.', 'Excusez-moi + il y a eu un malentendu + je pensais que… reste calme et poli.'),
          }],
          [0, 'Ah, pas de souci ! Je vérifie… Oui, c’est ma faute, j’avais mis mercredi dans mon message.', b('Oh, no worries! Let me check… Yes, it is my fault, I put Wednesday in my message.', 'Ah, pas de souci ! Je vérifie… Oui, j’avais mis mercredi dans mon message.')],
          [1, {
            options: [
              'Ce n’est rien, ça arrive ! Je peux me connecter dans cinq minutes si vous voulez !',
              'Oui, vous avez fait une grosse erreur.',
              'Au temps pour vous, je ne me connecte jamais.',
            ],
            explain: b('Ce n’est rien, ça arrive ! warmly reassures the other person.', 'Ce n’est rien, ça arrive ! apaise tout de suite la situation.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Ce n’est pas ce que je voulais dire.',
        {
          tr: b('That is not what I meant to say.', 'Ce n’est pas ce que je voulais dire.'),
          extra: ['malentendu'],
          explain: b('Ce n’est pas + ce que + je voulais dire.', 'Ce n’est pas + ce que + je voulais dire.'),
        },
      ),
    ],
    [
      b('Use neutral phrasing: Il y a eu un malentendu / On s’est mal compris.', 'Restez neutre : Il y a eu un malentendu / On s’est mal compris.'),
      b('Prefer Excusez-moi / Je suis désolé(e) over Je m’excuse.', 'Préférez Excusez-moi / Je suis désolé(e) à Je m’excuse.'),
      b('Reassure warmly: Ce n’est pas grave / Ne t’inquiète pas / Ça arrive !', 'Rassurez gentiment : Ce n’est pas grave / Ne t’inquiète pas / Ça arrive !'),
    ],
    [
      ['un malentendu', b('a misunderstanding', 'erreur de compréhension')],
      ['se comprendre', b('to understand each other', 'saisir le sens mutuellement')],
      ['vouloir dire', b('to mean', 'avoir l’intention d’exprimer')],
      ['Ne t’inquiète pas', b('Do not worry', 'reste tranquille')],
      ['Ça arrive !', b('It happens!', 'c’est normal par moments')],
    ],
  ),

  lesson(
    C,
    3,
    ['proposing-an-easy-fix-and-accepting', 'proposer-une-solution-et-accepter'],
    b('Proposing an easy fix & moving on', 'Proposer une solution et passer à autre chose'),
    b('Follow an apology with a concrete fix (resending a file, switching days) and move forward positively.', 'Compléter une excuse par une solution simple (renvoyer un fichier, changer d’heure) et conclure positivement.'),
    [
      b('Pair a brief apology with an immediate practical fix', 'Associer une courte excuse à une solution concrète immédiate'),
      b('Correct common slips cleanly: forgotten attachment, wrong item, or double booking', 'Réparer un oubli courant : pièce jointe oubliée, erreur d’objet ou créneau'),
      b('Write a smooth apology + fix message', 'Rédiger un message d’excuse suivi d’une proposition claire'),
    ],
    13,
    [
      card(
        b('Apology + concrete solution', 'Excuse + solution immédiate'),
        b(
          'The best French apologies are short and immediately practical: **« Pardon, j’ai oublié la pièce jointe ! La voici tout de suite. »** or **« Je suis désolé pour la confusion : on peut décaler à demain si ça vous arrange ? »** Follow up with **« Qu’est-ce qui t’arrange le mieux ? »** (What works best for you?)',
          'En français, les meilleures excuses sont courtes et tout de suite concrètes : **« Pardon, j’ai oublié la pièce jointe ! La voici tout de suite. »** ou **« Je suis désolé pour la confusion : on peut décaler à demain si ça vous arrange ? »** Terminez par **« Qu’est-ce qui t’arrange le mieux ? »**',
        ),
        {
          ex: [
            ['Oups, j’ai oublié de joindre le PDF ! Je te le renvoie tout de suite.', 'Oops, I forgot to attach the PDF! I am resending it to you right away.'],
            ['Pour réparer mon erreur, je peux passer déposer le colis ce soir.', 'To make up for my mistake, I can drop off the parcel tonight.'],
          ],
        },
      ),
      culture(
        b('Keep apologies concise, not dramatic', 'Des excuses sobres et efficaces'),
        b(
          'In France—both socially and at work—over-apologising three times in a row can make people uncomfortable. One sincere **« Je suis vraiment désolé(e) »**, one brief reason if helpful, and an immediate fix (**« Je m’en occupe tout de suite »**) is considered mature and respectful.',
          'En France — entre amis comme au bureau — trop s’excuser met souvent l’autre mal à l’aise. Une seule excuse sincère (**« Je suis vraiment désolé(e) »**), une brève explication et une action immédiate (**« Je m’en occupe tout de suite »**) suffisent largement.',
        ),
      ),
      flash(
        b('Fixing small mistakes', 'Réparer un oubli'),
        [
          ['la pièce jointe', b('the email attachment', 'fichier ajouté à un e-mail')],
          ['tout de suite', b('right away / immediately', 'sans attendre')],
          ['si ça vous arrange', b('if that suits you', 'si cela vous convient')],
          ['Je m’en occupe.', b('I will take care of it.', 'je gère le problème')],
          ['Pour me faire pardonner…', b('To make it up to you…', 'pour compenser une petite faute')],
        ],
      ),
      mc(
        P.best,
        [
          'Pardon, j’ai oublié la pièce jointe dans mon dernier message ! La voici tout de suite.',
          'Pourquoi vous n’avez pas ouvert mon e-mail vide ?',
          'Je suis désolé trois fois pour l’e-mail de pièce.',
          'Ce n’est pas ma pièce jointe, tant pis.',
        ],
        {
          fr: 'Vous réalisez que vous avez envoyé un e-mail sans le document PDF :',
          explain: b('Brief apology + immediate resend (La voici tout de suite) is ideal.', 'Courte excuse + renvoi immédiat (La voici tout de suite) est la meilleure réponse.'),
        },
      ),
      gap(
        P.complete,
        'Désolé pour la confusion sur la date ! Je m’en ___ tout de suite : on peut ___ le rendez-vous à vendredi ?',
        [['occupe'], ['décaler']],
        {
          choices: [
            ['occupe', 'oublie', 'inquiète'],
            ['décaler', 'rater', 'joindre'],
          ],
          explain: b('Je m’en occupe = I will handle it; décaler = reschedule.', 'Je m’en occupe = je gère cela ; décaler = changer la date.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la pièce jointe', b('the attachment', 'document joint à un mail')],
          ['Je m’en occupe.', b('I am on it / I will handle it.', 'prendre les choses en main')],
          ['si ça vous arrange', b('if it works for you', 'selon vos disponibilités')],
          ['pas de souci', b('no worries', 'tout va bien')],
        ],
      ),
      dlg(
        b('Wrong book brought back', 'Rendre le mauvais livre par erreur'),
        b('You accidentally took your friend’s notebook instead of yours.', 'Vous avez pris par erreur le cahier de votre amie au lieu du vôtre.'),
        [['Vous', 'f'], ['Nora', 'f2']],
        [
          [0, 'Salut Nora ! Oh là là, pardon, j’ai pris ton cahier bleu par erreur après le cours !', b('Hi Nora! Oh dear, sorry, I took your blue notebook by mistake after class!', 'Salut Nora ! Pardon, j’ai pris ton cahier bleu par erreur après le cours !')],
          [1, 'Ah, c’est pour ça que j’avais le tien dans mon sac !', b('Oh, that is why I had yours in my bag!', 'Ah, c’est pour ça que j’avais le tien dans mon sac !')],
          [0, {
            options: [
              'Désolée ! Est-ce que je peux passer te le déposer chez toi ce soir ? Qu’est-ce qui t’arrange ?',
              'Tant pis pour toi, garde mon cahier pour toujours !',
              'Je m’excuse dix fois, je suis affreuse !',
            ],
            explain: b('Proposing an easy fix (drop it off tonight) and asking what suits her resolves it smoothly.', 'Proposer de le déposer ce soir et demander ce qui l’arrange règle tout simplement.'),
          }],
          [1, {
            options: [
              'Ne t’inquiète pas ! On peut simplement échanger demain matin avant le cours !',
              'Non, viens maintenant avec un malentendu.',
              'Oui, j’attends ton cahier depuis deux ans.',
            ],
            explain: b('Ne t’inquiète pas ! + proposing tomorrow morning keeps everything easy.', 'Ne t’inquiète pas ! + échange demain matin est simple et amical.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Pardon, je vous renvoie le bon fichier tout de suite.',
        {
          tr: b('Sorry, I am resending you the right file right away.', 'Pardon, je vous renvoie le bon fichier tout de suite.'),
          extra: ['tard'],
          explain: b('Pardon, + je vous renvoie + le bon fichier + tout de suite.', 'Pardon, + je vous renvoie + le bon fichier + tout de suite.'),
        },
      ),
      write(
        b('Apologise & propose an easy fix', 'S’excuser et proposer une solution simple'),
        b('You sent the wrong time (or forgot a file) to a classmate or colleague. Write a calm 30–60 word message apologising briefly, clearing up the mix-up, and proposing an easy solution.', 'Vous avez donné la mauvaise heure (ou oublié un document) à un camarade ou collègue. Écrivez un message calme de 30 à 60 mots pour vous excuser brièvement, clarifier l’erreur et proposer une solution facile.'),
        30,
        60,
        [
          b('Brief, natural apology (Désolé / Pardon)', 'Excuse courte et naturelle'),
          b('Clear explanation of the mix-up or slip', 'Explication simple de l’erreur'),
          b('Concrete easy fix proposed', 'Solution concrète proposée'),
        ],
        'Salut Tom ! Désolée pour le malentendu : j’ai écrit dix-huit heures au lieu de dix-neuf heures dans mon dernier message ! Si cela t’arrange, on peut garder dix-neuf heures au café du coin, ou décaler à demain midi. Dis-moi ce que tu préfères !',
        { phrases: ['Désolée pour le malentendu', 'Si cela t’arrange', 'ce que tu préfères'] },
      ),
    ],
    [
      b('Keep apologies short and pair them with an immediate fix: « Je m’en occupe tout de suite. »', 'Faites court et proposez tout de suite une solution : « Je m’en occupe tout de suite. »'),
      b('Check flexibility kindly: « Si ça vous arrange / Qu’est-ce qui t’arrange ? »', 'Vérifiez avec tact : « Si ça vous arrange / Qu’est-ce qui t’arrange ? »'),
      b('Accept minor slip-ups smoothly: « Pas de souci, on échange demain ! »', 'Acceptez avec légèreté : « Pas de souci, on échange demain ! »'),
    ],
    [
      ['la pièce jointe', b('the attachment', 'fichier joint à un courriel')],
      ['s’en occuper', b('to take care of it', 'gérer quelque chose')],
      ['tout de suite', b('right away', 'immédiatement')],
      ['par erreur', b('by mistake', 'sans le faire exprès')],
      ['arranger', b('to suit / work well for', 'convenir à quelqu’un')],
    ],
  ),
];

export default lessons;

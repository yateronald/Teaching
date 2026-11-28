import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At A2, French speakers constantly reach for donner and tenir to express feelings, promises, priorities and practical plans: caring deeply (tenir à), taking facts into account (tenir compte de), setting a meetup (donner rendez-vous), sparking desire (donner envie) and keeping your word (tenir parole). Master fifteen everyday formulas with accurate prepositions and natural dialogue.',
    'Au niveau A2, donner et tenir servent à exprimer attachement, promesses, priorités et projets : tenir à quelqu’un, tenir compte d’un détail, donner rendez-vous, donner envie et tenir parole. Maîtrisez quinze expressions utiles avec leurs prépositions exactes en dialogue naturel.',
  ),
  outcomes: [
    b('Use donner rendez-vous, donner envie de, donner sur and donner un coup de main', 'Employer donner rendez-vous, donner envie de, donner sur et donner un coup de main'),
    b('Use tenir à, tenir compte de, tenir parole and tenir au courant accurately', 'Maîtriser tenir à, tenir compte de, tenir parole et tenir au courant'),
    b('Avoid preposition traps like dropping à or de after tenir', 'Éviter les erreurs de prépositions après tenir (à, de, compte de)'),
    b('Write an A2 message planning a visit and keeping a promise', 'Rédiger un message A2 pour fixer un rendez-vous et rassurer un ami'),
  ],
};

const C = 'ex2-donner-tenir';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['donner-social-and-directions', 'donner-social-et-lieux'],
    b('Plans, views & helping out with donner', 'Rendez-vous, vue et entraide avec donner'),
    b('Arrange meetups, express temptation, describe apartment views and offer a hand with donner.', 'Fixer un rendez-vous, donner envie, décrire une vue et aider avec donner.'),
    [
      b('Use donner rendez-vous à and donner un coup de main à with indirect pronouns', 'Employer donner rendez-vous à et donner un coup de main avec lui / leur'),
      b('Describe what a room or window faces using donner sur', 'Décrire l’orientation d’une pièce avec donner sur'),
      b('Express appealing ideas using donner envie de + noun or infinitive', 'Exprimer un attrait avec donner envie de + nom ou infinitif'),
    ],
    13,
    [
      card(
        b('Five high-frequency A2 phrases with donner', 'Cinq expressions indispensables avec donner'),
        b(
          '**Donner** goes far beyond *to give*: **donner rendez-vous (à quelqu’un)** (to arrange to meet someone), **donner envie de** (to make someone want / feel like), **donner sur** (to look out onto / face — for windows, rooms, terraces), **donner un coup de main (à)** (to lend someone a hand), and **donner raison / tort à** (to say someone is right / wrong).',
          '**Donner** dépasse le sens concret d’offrir : **donner rendez-vous à quelqu’un** (fixer une rencontre), **donner envie de** (susciter le désir de), **donner sur** (avoir vue vers, pour une fenêtre ou un balcon), **donner un coup de main à** (aider brièvement) et **donner raison / tort à quelqu’un**.',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['donner rendez-vous à', b('to arrange to meet someone', 'fixer un lieu et une heure de rencontre')],
              ['donner envie de', b('to make someone feel like', 'susciter l’envie de')],
              ['donner sur', b('to overlook / face onto', 'être tourné vers (fenêtre, rue, jardin)')],
              ['donner un coup de main', b('to lend a hand / help out', 'apporter une aide rapide')],
              ['donner raison à', b('to agree / side with someone', 'dire que quelqu’un a raison')],
            ],
          },
          ex: [
            ['Je lui ai donné rendez-vous devant le café à 17 h.', 'I arranged to meet him in front of the café at 5 p.m.'],
            ['Cette odeur de pain chaud donne vraiment envie de goûter !', 'That smell of warm bread really makes you want to have a snack!'],
            ['Notre cuisine donne sur une petite cour calme.', 'Our kitchen looks out onto a quiet little courtyard.'],
          ],
        },
      ),
      tip(
        b('Donner envie + de + infinitive (or noun)', 'Donner envie de + infinitif ou nom'),
        b(
          'Notice how **donner envie** works like *plaire*: the thing is the subject, and the person is an indirect object (**me, te, lui, nous, vous, leur**). Say **Tes photos de voyage me donnent envie de partir en Bretagne !** (Your travel photos make me want to go to Brittany!).',
          'Avec **donner envie**, ce qui attire est le sujet et la personne est pronom indirect (**me, te, lui, nous, vous, leur**) : **Ton gâteau me donne envie d’en reprendre une part !**',
        ),
      ),
      flash(
        b('Useful donner expressions', 'Expressions avec donner'),
        [
          ['donner rendez-vous à', b('to set a meetup with', 'convenir d’une rencontre')],
          ['donner envie de', b('to make someone want to', 'éveiller le désir de')],
          ['donner sur', b('to face / overlook', 'avoir vue sur')],
          ['donner un coup de main', b('to lend a hand', 'aider quelqu’un')],
          ['donner raison à', b('to agree someone is right', 'valider le point de vue de quelqu’un')],
        ],
      ),
      mc(
        P.best,
        [
          'donne sur',
          'donne à',
          'tient sur',
          'met sur',
        ],
        {
          fr: 'J’adore cet appartement parce que le salon ___ un parc magnifique.',
          explain: b('Windows and rooms overlooking a street, garden or park use donner sur.', 'Pour indiquer vers quoi une pièce ou fenêtre est tournée, on utilise donner sur.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je te donne rendez-vous à midi.', b('Let’s meet at noon.', 'On se retrouve à midi.')],
          ['Ce film me donne envie de rire.', b('This movie makes me want to laugh.', 'Ce film éveille l’envie de rire.')],
          ['Le balcon donne sur la mer.', b('The balcony overlooks the sea.', 'On voit la mer depuis le balcon.')],
          ['Tu me donnes un coup de main ?', b('Can you give me a hand?', 'Tu peux m’aider un peu ?')],
          ['Tout le monde lui donne raison.', b('Everyone agrees she is right.', 'Tous estiment qu’elle a raison.')],
        ],
      ),
      gap(
        P.complete,
        'J’ai donné ___ à Paul samedi matin pour déménager : je vais lui donner un coup de ___, et son nouvel appartement ___ sur une place calme !',
        [['rendez-vous'], ['main'], ['donne']],
        {
          choices: [
            ['rendez-vous', 'envie', 'raison'],
            ['main', 'pied', 'bras'],
            ['donne', 'tient', 'met'],
          ],
          explain: b('Donner rendez-vous = schedule a meetup; coup de main = helping hand; donne sur = overlooks.', 'Donner rendez-vous, donner un coup de main et donner sur une place calme.'),
        },
      ),
      ord(
        P.order,
        'Tes photos du Québec me donnent vraiment envie de voyager là-bas.',
        {
          tr: b('Your photos of Québec really make me want to travel there.', 'Tes photos du Québec me donnent vraiment envie de voyager là-bas.'),
          extra: ['tiennent'],
          explain: b('Plural subject (Tes photos) -> donnent; indirect pronoun me; envie de + infinitive.', 'Sujet pluriel (donnent), pronom me et préposition de avant l’infinitif.'),
        },
      ),
      dlg(
        b('Checking out a friend’s new flat', 'Visiter le nouvel appartement d’une amie'),
        b('You arrive at Clara’s flat to help unpack boxes.', 'Vous arrivez chez Clara pour l’aider à déballer ses cartons.'),
        [['Clara', 'f'], ['Vous', 'm']],
        [
          [0, 'Merci d’être venu ! Heureusement que tu as accepté que je te donne rendez-vous si tôt…', 'Thanks for coming! Good thing you agreed when I arranged to meet so early…'],
          [1, {
            options: [
              'Avec plaisir ! Je suis là pour te donner un coup de main. Oh, ta chambre donne sur un jardin !',
              'Oui, je donne sur tes cartons avec envie.',
              'De rien, je donne raison à ton balcon.',
            ],
            explain: b('Donner un coup de main (help out) + donner sur un jardin (overlooks a garden) fits naturally.', '« Donner un coup de main » et « donne sur un jardin » répondent avec chaleur.'),
          }],
          [0, 'Oui, c’est super calme ! Et j’ai préparé une tarte aux pommes pour te remercier.', 'Yes, it is super quiet! And I made an apple tart to thank you.'],
          [1, {
            options: [
              'Mmm, l’odeur me donne déjà envie de goûter ! On finit ce carton d’abord.',
              'L’odeur donne rendez-vous à la cuisine.',
              'Je donne tort à ta tarte aux pommes.',
            ],
            explain: b('Me donne envie de goûter expresses appetite warmly.', '« Me donne déjà envie de goûter » exprime la gourmandise avec naturel.'),
          }],
        ],
      ),
    ],
    [
      b('Donner rendez-vous à = arrange to meet; donner un coup de main à = lend a hand.', 'Donner rendez-vous à et donner un coup de main à prennent un objet indirect.'),
      b('Donner sur describes what a room, balcony or window faces onto.', 'Donner sur indique la vue d’une pièce, d’une fenêtre ou d’un balcon.'),
      b('Something « me / te / lui donne envie de… » makes someone feel like doing something.', 'Quelque chose « me / te / lui donne envie de… » suscite le désir.'),
    ],
    [
      ['donner rendez-vous à', b('to arrange to meet', 'fixer une rencontre')],
      ['donner envie de', b('to make feel like', 'donner le goût de')],
      ['donner sur', b('to overlook / face', 'être orienté vers')],
      ['donner un coup de main', b('to lend a hand', 'aider')],
    ],
  ),

  lesson(
    C,
    2,
    ['tenir-care-and-promises', 'tenir-attachement-et-promesses'],
    b('Caring, promises & taking account with tenir', 'Tenir à, tenir compte de et tenir parole'),
    b('Express attachment, factor things in, keep promises, hang in there and keep someone posted with tenir.', 'Exprimer son attachement, tenir compte d’un détail, tenir parole et tenir au courant avec tenir.'),
    [
      b('Conjugate tenir accurately in the present tense', 'Conjuguer tenir au présent sans faute'),
      b('Use tenir à, tenir compte de, tenir parole, tenir bon and tenir au courant', 'Maîtriser tenir à, tenir compte de, tenir parole, tenir bon et tenir au courant'),
      b('Pick the exact pronoun (y / en) or preposition with tenir à and tenir compte de', 'Choisir la préposition et le pronom justes avec tenir à et tenir compte de'),
    ],
    13,
    [
      card(
        b('Five essential A2 phrases with tenir', 'Cinq formules clés avec tenir'),
        b(
          '**Tenir** means *to hold*, and powers five key interpersonal idioms: **tenir à (quelqu’un / quelque chose)** (to value deeply / insist on), **tenir compte de** (to take into account / consider), **tenir parole / tenir sa promesse** (to keep one’s word / promise), **tenir bon / tenir le coup** (to hold on / hang in there), and **tenir quelqu’un au courant** (to keep someone updated).',
          '**Tenir** (au sens propre « garder en main ») forme cinq expressions essentielles : **tenir à quelqu’un / quelque chose** (y être très attaché ou y insister), **tenir compte de** (prendre en considération), **tenir parole / sa promesse** (respecter ce qu’on a dit), **tenir bon / le coup** (résister dans l’effort) et **tenir quelqu’un au courant** (informer de la suite).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['tenir à (+ nom / inf.)', b('to care about / insist on', 'être attaché à, vouloir absolument')],
              ['tenir compte de', b('to take into account', 'prendre en considération')],
              ['tenir parole', b('to keep one’s word', 'respecter son engagement')],
              ['tenir bon / le coup', b('to hang in there / hold out', 'résister malgré la fatigue')],
              ['tenir au courant', b('to keep posted / informed', 'donner des nouvelles de l’avancée')],
            ],
          },
          ex: [
            ['Je tiens beaucoup à ce projet — et je tiens à toi !', 'I care a lot about this project—and I care about you!'],
            ['Nous avons tenu compte de votre remarque.', 'We took your remark into account.'],
            ['Merci de me tenir au courant dès que tu arrives.', 'Please keep me posted as soon as you arrive.'],
          ],
        },
      ),
      trap(
        b('Never drop de in tenir compte de — and match tenir à with y!', 'N’oubliez pas de dans tenir compte de !'),
        b(
          'Two A2 slips to avoid: 1) Always keep **de** inside **tenir compte de** (*Il faut tenir compte du budget*, never *tenir compte le budget*); 2) With **tenir à** + thing/idea, replace the thing with **y**: **J’y tiens beaucoup !** (I really care about it!).',
          'Deux erreurs fréquentes : 1) Gardez toujours **de** dans **tenir compte de** (*Il tient compte de vos horaires*, jamais *tenir compte vos horaires*) ; 2) Pour reprendre une chose après **tenir à**, employez **y** : **Ce voyage ? J’y tiens énormément !**',
        ),
      ),
      conj(
        'tenir',
        b('présent', 'présent'),
        [
          ['je', 'tiens'],
          ['tu', 'tiens'],
          ['il / elle', 'tient'],
          ['nous', 'tenons'],
          ['vous', 'tenez'],
          ['ils / elles', 'tiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like venir: stem tien- in singular (tiens, tiens, tient) and 3rd plural (tiennent); ten- for nous/vous.', 'Même modèle que venir : radical tien- au singulier et à ils/elles tiennent ; ten- à nous/vous.'),
        },
      ),
      flash(
        b('Everyday tenir', 'Expressions avec tenir'),
        [
          ['tenir à', b('to care about / insist on', 'être attaché à, juger important')],
          ['tenir compte de', b('to take into account', 'intégrer un élément dans sa réflexion')],
          ['tenir parole', b('to keep one’s word', 'faire ce qu’on a promis')],
          ['tenir bon', b('to hang in there', 'ne pas abandonner')],
          ['tenir au courant', b('to keep someone posted', 'informer régulièrement')],
        ],
      ),
      mc(
        P.best,
        [
          'de nos préférences',
          'nos préférences',
          'à nos préférences',
          'sur nos préférences',
        ],
        {
          fr: 'Ce restaurant est super : le serveur a tenu compte ___ pour le menu !',
          explain: b('Tenir compte always takes de: tenir compte de nos préférences.', 'La locution complète est toujours tenir compte de quelque chose.'),
        },
      ),
      sort(
        b('Sort into Expression with donner or Expression with tenir.', 'Classez : expression avec donner ou avec tenir.'),
        [b('With donner', 'Avec donner'), b('With tenir', 'Avec tenir')],
        [
          ['___ rendez-vous devant la gare', 0],
          ['___ compte de votre avis', 1],
          ['___ un coup de main à un voisin', 0],
          ['___ parole malgré les difficultés', 1],
          ['___ envie de partir en vacances', 0],
          ['___ quelqu’un au courant par SMS', 1],
        ],
      ),
      gap(
        P.complete,
        'Je ___ beaucoup à cette fête d’anniversaire ! N’oublie pas de tenir ___ de l’heure du dernier métro et tiens-moi au ___ !',
        [['tiens'], ['compte'], ['courant']],
        {
          choices: [
            ['tiens', 'tient', 'tenons'],
            ['compte', 'parole', 'envie'],
            ['courant', 'main', 'bord'],
          ],
          explain: b('Je tiens à = I care about; tenir compte de = take into account; tenir au courant = keep posted.', 'Je tiens beaucoup à, tenir compte de l’heure, et tenir au courant.'),
        },
      ),
      dlg(
        b('Rehearsing before an important exam', 'Réviser avant un examen important'),
        b('You check in with your classmate Sami during exam week.', 'Vous prenez des nouvelles de votre camarade Sami pendant les révisions.'),
        [['Sami', 'm'], ['Vous', 'f']],
        [
          [0, 'Je suis fatigué… Il reste encore deux chapitres à revoir pour demain !', 'I am tired… There are still two chapters left to review for tomorrow!'],
          [1, {
            options: [
              'Allez, tiens bon ! Tu as tenu compte des conseils du professeur, tu vas réussir.',
              'Allez, tiens à toi de mes chapitres !',
              'Tiens sur les conseils du professeur !',
            ],
            explain: b('Tiens bon encourages him to hang in there; tenu compte des conseils recalls his smart preparation.', '« Tiens bon » encourage à résister et « tenu compte de » rappelle sa bonne préparation.'),
          }],
          [0, 'Merci, ça m’encourage. Tu m’as dit qu’on prenait un café après l’épreuve ?', 'Thanks, that encourages me. Did you say we were grabbing a coffee after the test?'],
          [1, {
            options: [
              'Bien sûr, je tiens toujours parole ! Tiens-moi au courant dès que tu sors de la salle.',
              'Oui, je tiens rendez-vous dans ta salle.',
              'Bien sûr, je tiens le café en main.',
            ],
            explain: b('Je tiens parole (I keep my word) + Tiens-moi au courant (let me know) closes naturally.', '« Je tiens toujours parole » et « Tiens-moi au courant » concluent avec chaleur.'),
          }],
        ],
      ),
    ],
    [
      b('Tenir à = care deeply / insist; tenir compte de = take into account (never drop de!).', 'Tenir à = être attaché à ; tenir compte de = prendre en considération (toujours avec de).'),
      b('Use tenir parole (keep one’s word), tenir bon (hang in there) and tenir au courant (keep posted).', 'Employez tenir parole, tenir bon et tenir au courant au quotidien.'),
      b('Present tense: je tiens, tu tiens, il tient, nous tenons, vous tenez, ils tiennent.', 'Présent : tiens, tiens, tient, tenons, tenez, tiennent.'),
    ],
    [
      ['tenir à', b('to care about / insist on', 'être attaché à')],
      ['tenir compte de', b('to take into account', 'intégrer un facteur')],
      ['tenir parole', b('to keep one’s word', 'tenir sa promesse')],
      ['tenir bon', b('to hang in there', 'tenir le coup')],
      ['tenir au courant', b('to keep updated', 'informer de la suite')],
    ],
  ),

  lesson(
    C,
    3,
    ['donner-tenir-everyday-nuances', 'donner-tenir-en-situation'],
    b('Everyday life with donner & tenir in context', 'Donner et tenir dans la conversation courante'),
    b('Keep in touch, pass on greetings, react with Tiens ! and judge ideas with Ça tient la route.', 'Donner de ses nouvelles, passer le bonjour, réagir avec Tiens ! et évaluer une idée.'),
    [
      b('Use donner de ses nouvelles, donner le bonjour à and ça tient la route', 'Employer donner de ses nouvelles, donner le bonjour à et ça tient la route'),
      b('React naturally to surprises or hand items over with Tiens ! / Tenez !', 'Réagir à une surprise ou tendre un objet avec Tiens ! / Tenez !'),
      b('Write a warm A2 email combining donner and tenir idioms', 'Écrire un courriel A2 naturel mêlant expressions avec donner et tenir'),
    ],
    13,
    [
      card(
        b('Five conversational gems with donner and tenir', 'Cinq pépites conversationnelles'),
        b(
          'Sound effortlessly natural at A2 with five everyday phrases: **donner de ses nouvelles** (to send updates / stay in touch), **donner le bonjour à quelqu’un** (to say hello to someone on your behalf), **Tiens ! / Tenez !** (Hey, look! / Here you go!), **ça tient la route** (that makes sense / holds water — lit. holds the road), and **tenir lieu de** or **se tenir prêt** (stay ready). Here we focus on **se tenir prêt / prête** (to stay ready)!',
          'Enrichissez vos conversations avec cinq tournures très vivantes : **donner de ses nouvelles** (écrire ou appeler pour raconter sa vie), **donner le bonjour à quelqu’un** (transmettre ses amitiés), **Tiens ! / Tenez !** (surprise ou geste en tendant un objet), **ça tient la route** (c’est cohérent et solide) et **se tenir prêt(e)** (rester préparé).',
        ),
        {
          ex: [
            ['Donne-moi de tes nouvelles quand tu seras arrivé à Montréal !', 'Keep me updated / send me news once you arrive in Montréal!'],
            ['Ton projet de café-librairie tient vraiment la route !', 'Your bookshop-café project really holds water!'],
            ['Tiens, il pleut encore ! Tenez, voici votre parapluie.', 'Hey, it’s raining again! Here you go, here is your umbrella.'],
          ],
        },
      ),
      culture(
        b('Why French speakers say « Tiens ! » everywhere', 'Les deux sens très fréquents de « Tiens ! »'),
        b(
          '**Tiens !** (or **Tenez !** with *vous*) works in two completely different daily moments: 1) **Handing something over** (*« Tenez, votre monnaie ! »* = Here is your change); 2) **Mild surprise** when noticing something (*« Tiens, Paul est déjà là ! »* = Oh look, Paul is already here!).',
          '**Tiens !** (ou **Tenez !** avec *vous*) s’entend partout dans deux situations : 1) En **tendant un objet** (*« Tenez, votre café ! »*) ; 2) Pour exprimer une **petite surprise** (*« Tiens, il neige déjà ! »*).',
        ),
      ),
      mc(
        P.best,
        [
          'tient vraiment la route',
          'donne sur la route',
          'tient sa parole',
          'donne un coup de main',
        ],
        {
          fr: 'Ton budget est réaliste et tes idées sont claires : ton projet ___ !',
          explain: b('Ça tient la route means an idea or plan makes solid practical sense.', 'Pour dire qu’un projet ou une explication est solide et logique, on dit ça tient la route.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Donne de tes nouvelles !', b('Keep in touch / send news!', 'Écris-moi pour me raconter !')],
          ['Donne le bonjour à Léa !', b('Say hi to Léa for me!', 'Salue Léa de ma part !')],
          ['Tiens, voilà le bus !', b('Hey, look, here comes the bus!', 'Oh, le bus arrive !')],
          ['Tenez, votre ticket.', b('Here you go, your ticket.', 'Voici votre billet.')],
          ['Ça tient la route.', b('That holds water / makes sense.', 'C’est logique et solide.')],
        ],
      ),
      gap(
        P.complete,
        '___, tu pars déjà à Lyon ? Donne-moi vite de tes ___ et donne le ___ à ta sœur de ma part !',
        [['Tiens'], ['nouvelles'], ['bonjour']],
        {
          choices: [
            ['Tiens', 'Donne', 'Prends'],
            ['nouvelles', 'promesses', 'routes'],
            ['bonjour', 'compte', 'envie'],
          ],
          explain: b('Tiens = oh / wait; donner de tes nouvelles = send news; donner le bonjour = say hello.', 'Tiens (surprise), donner de tes nouvelles et donner le bonjour à quelqu’un.'),
        },
      ),
      ord(
        P.order,
        'N’oublie pas de donner de tes nouvelles et de tenir parole !',
        {
          tr: b('Do not forget to stay in touch and keep your word!', 'N’oublie pas de donner de tes nouvelles et de tenir parole !'),
          extra: ['mettre'],
          explain: b('Double de + infinitive after n’oublie pas de links both idioms smoothly.', '« N’oublie pas de… et de… » relie les deux expressions à l’infinitif.'),
        },
      ),
      dlg(
        b('Catching up at the train station', 'Retrouvailles rapides à la gare'),
        b('You bump into your cousin Nadia at Lyon station before she boards her train.', 'Vous croisez votre cousine Nadia à la gare avant son départ.'),
        [['Nadia', 'f'], ['Vous', 'm']],
        [
          [0, 'Tiens, quelle surprise ! Que fais-tu à la gare à sept heures du matin ?', 'Hey, what a surprise! What are you doing at the station at 7 a.m.?'],
          [1, {
            options: [
              'Je vais à Paris ! Et toi, ton nouveau travail à Lyon, ça se passe bien ? Tu donnes peu de tes nouvelles !',
              'Je tiens compte du train sur le quai.',
              'Oui, je donne le bonjour à la gare.',
            ],
            explain: b('Tu donnes peu de tes nouvelles gently teases someone for not writing recently.', '« Tu donnes peu de tes nouvelles » reproche gentiment son silence récent.'),
          }],
          [0, 'C’est vrai, pardon ! J’ai beaucoup travaillé sur un projet qui tient enfin la route. On se voit dimanche ?', 'True, sorry! I worked hard on a project that finally holds together. Shall we meet Sunday?'],
          [1, {
            options: [
              'Avec joie ! Je tiens à te voir dimanche : tiens-moi au courant et donne le bonjour à ton frère !',
              'Oui, je donne sur le dimanche avec toi.',
              'D’accord, prends compte de ton frère !',
            ],
            explain: b('Je tiens à te voir + tiens-moi au courant + donne le bonjour combines three idioms smoothly.', 'Tenir à, tenir au courant et donner le bonjour concluent la rencontre avec naturel.'),
          }],
        ],
      ),
      write(
        b('Write an A2 catch-up email', 'Écrire un courriel de nouvelles A2'),
        b('Write a friendly email (40–70 words) to an old friend using at least four expressions with donner and tenir: ask for their news (donner de tes nouvelles), say how much you care about seeing them (tenir à), suggest a meetup (donner rendez-vous) taking their schedule into account (tenir compte de), and send greetings to a family member (donner le bonjour à).', 'Écrivez un courriel amical (40–70 mots) à un proche avec au moins quatre expressions avec donner et tenir : demandez de ses nouvelles, dites que vous tenez à le voir, proposez un rendez-vous en tenant compte de son emploi du temps et passez le bonjour à sa famille.'),
        40,
        70,
        [
          b('Ask for updates or keep them posted (donner de ses nouvelles / tenir au courant)', 'Demander des nouvelles ou tenir au courant'),
          b('Express caring and consideration (tenir à / tenir compte de)', 'Employer tenir à et tenir compte de'),
          b('Suggest a meetup and send greetings (donner rendez-vous / donner le bonjour à)', 'Proposer un rendez-vous et passer le bonjour'),
        ],
        'Salut Lucas,\n\nÇa fait longtemps que tu n’as pas donné de tes nouvelles ! Je tiens vraiment à te voir la semaine prochaine. Je te propose de te donner rendez-vous jeudi ou vendredi soir, en tenant compte de tes horaires de travail. Tiens-moi au courant dès que tu peux, et donne le bonjour à ta sœur de ma part !\n\nÀ très vite,\nÉmilie',
      ),
    ],
    [
      b('Tiens ! / Tenez ! signals mild surprise or accompanies handing something to someone.', 'Tiens ! / Tenez ! exprime une petite surprise ou accompagne un geste.'),
      b('Donner de ses nouvelles = stay in touch; donner le bonjour à = pass on greetings.', 'Donner de ses nouvelles = écrire/appeler ; donner le bonjour à = saluer de la part de quelqu’un.'),
      b('Ça tient la route means an argument or project makes solid sense.', 'Ça tient la route signifie qu’un projet ou raisonnement est crédible.'),
    ],
    [
      ['donner de ses nouvelles', b('to keep in touch / send news', 'donner des informations sur soi')],
      ['donner le bonjour à', b('to say hello to … for me', 'transmettre ses salutations')],
      ['ça tient la route', b('it holds water / makes sense', 'c’est logique et solide')],
      ['Tiens ! / Tenez !', b('Here you go! / Look!', 'Voici ! / Oh !')],
    ],
  ),
];

export default lessons;

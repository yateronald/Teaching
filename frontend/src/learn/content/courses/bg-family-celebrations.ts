import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Sharing a long Sunday lunch or celebrating a wedding in a French-speaking home comes with warm traditions: offering the right wishes, bringing a thoughtful gift, toasting around the table, and thanking your hosts sincerely. This A2 course helps you shine at every family celebration.',
    'Partager un grand déjeuner de famille ou fêter un mariage s’accompagne de belles traditions : présenter ses vœux, apporter un présent, porter un toast et remercier chaleureusement ses hôtes. Ce cours A2 vous prépare pour toutes les grandes occasions.',
  ),
  outcomes: [
    b('Offer natural warm wishes for birthdays, weddings, births, and holidays', 'Présenter ses vœux pour un anniversaire, un mariage, une naissance ou les fêtes'),
    b('Ask what to bring and choose culturally thoughtful gifts in France', 'Demander quoi apporter et choisir un cadeau adapté en France'),
    b('Conjugate offrir in the present tense and thank guests for gifts', 'Conjuguer offrir au présent et remercier joliment pour un cadeau'),
    b('Make a short toast, praise a home-cooked meal, and write a follow-up note', 'Porter un toast, complimenter un repas et écrire un mot de remerciement'),
  ],
};

const C = 'bg-family-celebrations';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['warm-wishes-birthdays-weddings', 'voeux-anniversaires-et-mariages'],
    b('Warm wishes for special occasions', 'Vœux pour les grandes occasions'),
    b('Congratulate loved ones for birthdays, weddings, engagements, births, and the New Year.', 'Féliciter vos proches pour un anniversaire, un mariage, une naissance ou le Nouvel An.'),
    [
      b('Match each life milestone with the right French wish', 'Associer chaque événement à la formule de vœux adaptée'),
      b('Write a warm message in a greeting card', 'Rédiger un mot chaleureux sur une carte de vœux'),
      b('Avoid awkward literal translations like « bon mariage »', 'Éviter les calques maladroits comme « bon mariage »'),
    ],
    13,
    [
      card(
        b('Right wishes for every milestone', 'Les bons vœux pour chaque occasion'),
        b(
          'In French, wishes vary by event. Say **Joyeux anniversaire !** (or **Bon anniversaire !**) for birthdays, **Félicitations !** and **Tous mes vœux de bonheur !** for a wedding, **Bienvenue au bébé !** for a birth, and **Bonne année et bonne santé !** in January.',
          'En français, les vœux changent selon l’événement. On dit **Joyeux anniversaire !** (ou **Bon anniversaire !**) pour un anniversaire, **Félicitations !** et **Tous mes vœux de bonheur !** pour un mariage, **Bienvenue au bébé !** pour une naissance, et **Bonne année et bonne santé !** en janvier.',
        ),
        {
          table: {
            head: [b('Occasion', 'Occasion'), b('Natural French wish', 'Vœux naturels')],
            rows: [
              [b('Birthday', 'Anniversaire'), 'Joyeux anniversaire ! Plein de bonheur !'],
              [b('Wedding', 'Mariage'), 'Félicitations ! Tous mes vœux de bonheur !'],
              [b('Birth', 'Naissance'), 'Félicitations aux heureux parents !'],
              [b('New home', 'Nouvelle maison'), 'Félicitations pour votre nouveau chez-vous !'],
              [b('Success / exam', 'Réussite / diplôme'), 'Bravo ! Je suis vraiment fier / fière de toi !'],
            ],
          },
          ex: [
            ['Tous nos vœux de bonheur pour votre mariage, Léa et Thomas !', 'All our wishes for happiness on your wedding, Léa and Thomas!'],
            ['Joyeux anniversaire Mamie ! On te souhaite une merveilleuse journée !', 'Happy birthday Grandma! We wish you a wonderful day!'],
          ],
        },
      ),
      culture(
        b('Two tips on French wishes', 'Deux habitudes françaises sur les vœux'),
        b(
          'First, in France people never wish someone a happy birthday **before the day itself** (it is considered bad luck!). Second, **Bonne année !** is happily said all through the month of **January**, not only on January 1st.',
          'D’abord, en France on ne souhaite jamais un anniversaire **à l’avance** (cela porte malheur !). Ensuite, on se souhaite **Bonne année !** pendant tout le mois de **janvier**, et pas seulement le 1er janvier.',
        ),
      ),
      flash(
        b('Celebration wishes', 'Vœux de fête'),
        [
          ['Joyeux anniversaire !', b('Happy birthday!', 'pour fêter la naissance chaque année')],
          ['Félicitations !', b('Congratulations!', 'pour un mariage, un diplôme, une naissance')],
          ['Tous mes vœux de bonheur !', b('All my wishes for happiness!', 'formule classique de mariage')],
          ['Je te souhaite plein de…', b('I wish you lots of…', 'formule chaleureuse pour souhaiter')],
          ['Bonne fête !', b('Happy name day / Mother’s or Father’s Day', 'fête des mères, des pères ou saint du prénom')],
        ],
      ),
      mc(
        P.best,
        [
          'Félicitations à tous les deux ! Tous mes vœux de bonheur !',
          'Joyeux mariage anniversaire !',
          'Bonne fête de la santé à vous deux !',
          'Bienvenue à votre carte de félicitations !',
        ],
        {
          fr: 'Vous signez la carte de mariage de votre cousin et de sa femme :',
          explain: b('Félicitations ! and Tous mes vœux de bonheur ! are the natural French wedding wishes.', 'Félicitations ! et Tous mes vœux de bonheur ! sont les formules naturelles pour un mariage.'),
        },
      ),
      gap(
        P.complete,
        '___ anniversaire ! Je te ___ une merveilleuse année pleine de joie et de beaux projets !',
        [['Joyeux'], ['souhaite']],
        {
          choices: [
            ['Joyeux', 'Félicitations', 'Bienvenue'],
            ['souhaite', 'félicite', 'remercie'],
          ],
          explain: b('Joyeux anniversaire ! + Je te souhaite… (I wish you…).', 'Joyeux anniversaire ! + Je te souhaite… (verbe souhaiter).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Tous mes vœux de bonheur !', b('Wedding wish', 'vœux de mariage')],
          ['Joyeux anniversaire !', b('Birthday wish', 'vœux d’anniversaire')],
          ['Félicitations aux parents !', b('New baby wish', 'vœux de naissance')],
          ['Bravo pour ton diplôme !', b('Graduation wish', 'félicitations pour une réussite')],
        ],
      ),
      ord(
        P.order,
        'Je vous souhaite tous mes vœux de bonheur.',
        {
          tr: b('I wish you all the very best for your happiness.', 'Je vous souhaite tous mes vœux de bonheur.'),
          extra: ['anniversaire'],
          explain: b('Je vous souhaite + tous mes vœux de bonheur.', 'Je vous souhaite + tous mes vœux de bonheur.'),
        },
      ),
      dlg(
        b('Signing a family card', 'Signer une carte de famille'),
        b('You and your sister are writing in your parents’ wedding anniversary card.', 'Votre sœur et vous rédigez une carte pour les trente ans de mariage de vos parents.'),
        [['Camille', 'f'], ['Vous', 'm']],
        [
          [0, 'On écrit quoi sur la carte pour les trente ans de mariage de maman et papa ?', b('What should we write on the card for Mom and Dad’s 30th wedding anniversary?', 'On écrit quoi sur la carte pour les 30 ans de mariage de maman et papa ?')],
          [1, {
            options: [
              'On peut écrire : « Joyeux anniversaire de mariage ! On vous aime fort ! »',
              'On peut écrire : « Bienvenue au mariage ! À bientôt ! »',
              'On peut écrire : « Bonne année à votre anniversaire ! »',
            ],
            explain: b('Joyeux anniversaire de mariage ! is the exact phrase for a wedding anniversary.', 'Joyeux anniversaire de mariage ! est la formule exacte.'),
          }],
          [0, 'C’est simple et très touchant ! On ajoute aussi un petit mot pour la soirée ?', b('That is simple and very touching! Should we add a little note for tonight too?', 'C’est simple et touchant ! On ajoute un petit mot pour la soirée ?')],
          [1, {
            options: [
              'Oui : « Merci pour ce beau dîner de famille, profitez bien de votre week-end ! »',
              'Oui : « Félicitations aux futurs diplômés du dîner ! »',
              'Non, on signe sans souhaiter rien du tout.',
            ],
            explain: b('Thanking them for the dinner and wishing them a great weekend feels warm and natural.', 'Les remercier pour le dîner et leur souhaiter un beau week-end est chaleureux.'),
          }],
        ],
      ),
      mc(
        b('When is it polite to wish someone Bonne année in France?', 'Quand souhaite-t-on « Bonne année » en France ?'),
        [
          b('Throughout the month of January', 'Pendant tout le mois de janvier'),
          b('Two weeks before your friend’s birthday', 'Deux semaines avant un anniversaire'),
          b('Only on January 1st before noon', 'Uniquement le 1er janvier avant midi'),
          b('At a summer wedding ceremony', 'Lors d’un mariage en été'),
        ],
        {
          explain: b('In France, people traditionally exchange New Year wishes all through January.', 'En France, on présente ses vœux de bonne année pendant tout le mois de janvier.'),
        },
      ),
    ],
    [
      b('Use Joyeux anniversaire ! (birthdays), Félicitations ! and Tous mes vœux de bonheur ! (weddings).', 'Utilisez Joyeux anniversaire ! (anniversaire), Félicitations ! et Tous mes vœux de bonheur ! (mariage).'),
      b('Never wish a birthday in advance in France.', 'En France, on ne souhaite pas un anniversaire à l’avance.'),
      b('Use Je te / vous souhaite… to personalise any card.', 'Employez Je te / vous souhaite… pour personnaliser vos vœux.'),
    ],
    [
      ['les vœux', b('wishes / greetings', 'souhaits adressés à quelqu’un')],
      ['féliciter', b('to congratulate', 'complimenter pour un heureux événement')],
      ['souhaiter', b('to wish', 'désirer quelque chose de bon pour quelqu’un')],
      ['le bonheur', b('happiness', 'grande joie durable')],
      ['un anniversaire de mariage', b('a wedding anniversary', 'date anniversaire du mariage')],
    ],
  ),

  lesson(
    C,
    2,
    ['bringing-gifts-and-hosting-etiquette', 'apporter-un-cadeau-et-savoir-vivre'],
    b('Gifts & hosting etiquette', 'Cadeaux et savoir-vivre à l’invitation'),
    b('Ask what to bring to a family dinner, choose a thoughtful host gift, and conjugate offrir.', 'Demander ce qu’on peut apporter, choisir un cadeau d’hôte attentionné et conjuguer offrir.'),
    [
      b('Ask politely what you can bring using Qu’est-ce que je peux apporter ?', 'Demander ce que vous pouvez apporter avec Qu’est-ce que je peux apporter ?'),
      b('Conjugate offrir in the present tense', 'Conjuguer offrir au présent de l’indicatif'),
      b('Follow key French gifting customs when visiting a home', 'Connaître quelques codes culturels pour offrir chez des proches'),
    ],
    13,
    [
      card(
        b('Never arrive empty-handed', 'Ne pas arriver les mains vides'),
        b(
          'When invited to a French dinner, people rarely arrive **les mains vides** (empty-handed). Text ahead: **« Qu’est-ce que je peux apporter ? »** Common host gifts (**un cadeau pour les hôtes**) include **un bouquet de fleurs**, **des chocolats**, **un dessert** from a bakery, or **une bonne bouteille** (wine or sparkling juice).',
          'Quand on est invité à dîner en France, on arrive rarement **les mains vides**. Envoyez un message avant : **« Qu’est-ce que je peux apporter ? »** Les attentions courantes sont **un bouquet de fleurs**, **des chocolats**, **un dessert** de boulangerie ou **une bonne bouteille**.',
        ),
        {
          ex: [
            ['Est-ce que je peux apporter le dessert ou quelque chose à boire ?', 'Can I bring dessert or something to drink?'],
            ['C’est pour vous remercier de votre invitation : voici de petits chocolats.', 'This is to thank you for your invitation: here are some chocolates.'],
          ],
        },
      ),
      trap(
        b('Amener vs apporter & flower customs', 'Amener ou apporter, et le choix des fleurs'),
        b(
          'Use **apporter** for objects you carry (*j’apporte un gâteau, une bouteille*), and **amener** for people (*j’amène mon frère*). And a classic French flower tip: offer an **odd number** of stems (7, 9, 11) and avoid **chrysanthemums** (associated with cemeteries)!',
          'On utilise **apporter** pour un objet (*j’apporte un gâteau*), et **amener** pour une personne (*j’amène mon frère*). Côté fleurs : choisissez un **nombre impair** de tiges (7, 9, 11) et évitez les **chrysanthèmes**, liés aux cimetières !',
        ),
      ),
      flash(
        b('Gifting & hosting', 'Cadeaux et accueil'),
        [
          ['les mains vides', b('empty-handed', 'sans rien apporter')],
          ['apporter quelque chose', b('to bring something (an item)', 'venir avec un objet ou un plat')],
          ['offrir un cadeau', b('to give / offer a gift', 'donner un présent avec plaisir')],
          ['un bouquet de fleurs', b('a bouquet of flowers', 'des fleurs assemblées')],
          ['un petit mot', b('a short note / card', 'une carte avec quelques phrases')],
        ],
      ),
      conj(
        'offrir',
        b('present tense', 'présent'),
        [
          ['j’', 'offre'],
          ['tu', 'offres'],
          ['il / elle', 'offre'],
          ['nous', 'offrons'],
          ['vous', 'offrez'],
          ['ils / elles', 'offrent'],
        ],
        {
          given: [0, 3],
          explain: b('Even though offrir ends in -ir, it uses the exact same present endings as -er verbs: -e, -es, -e, -ons, -ez, -ent!', 'Même s’il se termine en -ir, offrir suit les terminaisons des verbes en -er au présent : -e, -es, -e, -ons, -ez, -ent !'),
        },
      ),
      mc(
        P.best,
        [
          'J’apporte une tarte aux pommes et j’amène mon neveu avec moi.',
          'J’amène une tarte aux pommes et j’apporte mon neveu avec moi.',
          'J’offre mon neveu dans les mains vides.',
          'Je prends un bouquet de deux fleurs pour votre mariage.',
        ],
        {
          fr: 'Vous prévenez votre tante que vous venez avec un gâteau et votre neveu :',
          explain: b('Apporter is for things (une tarte); amener is for people (mon neveu).', 'Apporter s’emploie pour une chose (une tarte) ; amener pour une personne (mon neveu).'),
        },
      ),
      sort(
        b('Sort into Apporter (things) or Amener (people).', 'Classez selon le verbe juste : apporter (choses) ou amener (personnes).'),
        [b('Apporter (objects/food)', 'Apporter (objets/plats)'), b('Amener (people)', 'Amener (personnes)')],
        [
          ['une boîte de chocolats', 0],
          ['un dessert fait maison', 0],
          ['une bouteille de jus de pomme', 0],
          ['ma petite sœur', 1],
          ['un ami de l’université', 1],
          ['les grands-parents', 1],
        ],
      ),
      gap(
        P.complete,
        'Pour l’anniversaire de grand-père, nous lui ___ un joli livre et j’___ un gâteau au chocolat.',
        [['offrons'], ['apporte']],
        {
          choices: [
            ['offrons', 'amenons', 'recevons'],
            ['apporte', 'amène', 'souhaite'],
          ],
          explain: b('nous offrons = we give a gift; j’apporte = I bring (a cake).', 'nous offrons = nous donnons un cadeau ; j’apporte = je viens avec un objet ou plat.'),
        },
      ),
      dlg(
        b('Arriving at Aunt Sophie’s house', 'En arrivant chez tante Sophie'),
        b('You arrive for Sunday lunch with a bouquet and chocolates.', 'Vous arrivez pour le déjeuner du dimanche avec un bouquet et des chocolats.'),
        [['Vous', 'f'], ['Sophie', 'f2']],
        [
          [0, 'Bonjour Sophie ! Merci beaucoup de nous inviter ! Tiens, nous t’offrons ces fleurs pour la maison.', b('Hello Sophie! Thank you so much for inviting us! Here, we brought you these flowers for the house.', 'Bonjour Sophie ! Merci beaucoup de nous inviter ! Tiens, on t’offre ces fleurs pour la maison.')],
          [1, 'Oh, elles sont magnifiques ! Il ne fallait pas, mais ça me fait vraiment plaisir !', b('Oh, they are gorgeous! You should not have, but it really makes me happy!', 'Oh, elles sont magnifiques ! Il ne fallait pas, mais ça me fait vraiment plaisir !')],
          [0, {
            options: [
              'C’est avec plaisir ! Où est-ce que je peux poser la tarte que j’ai apportée ?',
              'De rien ! Où est-ce que je peux amener mon gâteau ?',
              'Oui, il fallait bien payer votre dîner !',
            ],
            explain: b('C’est avec plaisir ! + poser la tarte que j’ai apportée is warm and grammatically spot-on.', 'C’est avec plaisir ! + la tarte que j’ai apportée est naturel et correct.'),
          }],
          [1, 'Pose-la sur le comptoir de la cuisine, je vais chercher un vase pour le bouquet !', b('Put it on the kitchen counter, I will go get a vase for the bouquet!', 'Pose-la sur le comptoir de la cuisine, je vais chercher un vase pour le bouquet !')],
        ],
      ),
      ord(
        P.order,
        'Qu’est-ce que je peux apporter pour le dîner ?',
        {
          tr: b('What can I bring for dinner?', 'Qu’est-ce que je peux apporter pour le dîner ?'),
          extra: ['amener'],
          explain: b('Qu’est-ce que + je peux apporter + pour le dîner ?', 'Qu’est-ce que + je peux apporter + pour le dîner ?'),
        },
      ),
    ],
    [
      b('Ask ahead: « Qu’est-ce que je peux apporter ? » so you do not arrive les mains vides.', 'Demandez avant : « Qu’est-ce que je peux apporter ? » pour ne pas arriver les mains vides.'),
      b('apporter = objects/food; amener = people.', 'apporter = objets ou plats ; amener = personnes.'),
      b('offrir takes -er endings in the present: j’offre, nous offrons, ils offrent.', 'offrir prend les terminaisons de -er au présent : j’offre, nous offrons, ils offrent.'),
    ],
    [
      ['apporter', b('to bring (an item)', 'venir avec un objet ou un plat')],
      ['amener', b('to bring (a person)', 'venir avec quelqu’un')],
      ['offrir', b('to give (a gift)', 'donner en cadeau')],
      ['les mains vides', b('empty-handed', 'sans aucun présent')],
      ['ça me fait plaisir', b('that makes me happy', 'cela me réjouit')],
    ],
  ),

  lesson(
    C,
    3,
    ['toasting-and-thanking-your-hosts', 'porter-un-toast-et-remercier-ses-hotes'],
    b('Toasting & thanking your hosts', 'Porter un toast et remercier ses hôtes'),
    b('Make a warm toast at the table, praise the meal, and thank your hosts warmly.', 'Lever son verre à table, complimenter le repas et remercier chaleureusement ses hôtes.'),
    [
      b('Raise a glass naturally in French: Santé ! À votre santé ! Tchin !', 'Porter un toast naturellement : Santé ! À votre santé ! Tchin !'),
      b('Compliment a homemade meal and hospitality sincerely', 'Complimenter un repas maison et l’accueil reçu'),
      b('Write a warm thank-you text the day after a celebration', 'Écrire un message de remerciement le lendemain d’une fête'),
    ],
    13,
    [
      card(
        b('Toasts, compliments & gratitude', 'Toasts, compliments et remerciements'),
        b(
          'Before drinking together, raise your glass and look people in the eye (a key rule in France!): **Santé !**, **À la vôtre !**, or **À notre famille !** During dinner, praise the cook: **C’est un délice !** or **Merci pour ce merveilleux repas.** Before leaving, say: **Merci mille fois pour votre accueil !**',
          'Avant de trinquer tous ensemble, levez votre verre en regardant chacun dans les yeux (une règle importante en France !) : **Santé !**, **À la vôtre !**, ou **À notre famille !** À table, complimentez : **C’est un délice !** ou **Merci pour ce merveilleux repas.** En partant, dites : **Merci mille fois pour votre accueil !**',
        ),
        {
          ex: [
            ['Je lève mon verre à l’anniversaire de Julie : santé à tous !', 'I raise my glass to Julie’s birthday: cheers everyone!'],
            ['Votre gratin est absolument délicieux, bravo !', 'Your gratin is absolutely delicious, well done!'],
          ],
        },
      ),
      tip(
        b('Look in the eyes & never cross glasses', 'Regarder dans les yeux et ne pas croiser'),
        b(
          'When clinking glasses (**trinquer**), always look the other person in the eyes and avoid crossing arms over someone else’s clink—two playful French superstitions say breaking them brings bad luck!',
          'Au moment de **trinquer**, regardez toujours la personne dans les yeux et évitez de croiser les verres au-dessus des autres : la tradition française dit que cela porte malheur !',
        ),
      ),
      flash(
        b('Table & gratitude phrases', 'Formules de table et merci'),
        [
          ['trinquer', b('to clink glasses / toast', 'choquer doucement les verres')],
          ['À la vôtre ! / Santé !', b('Cheers! / To your health!', 'formule pour porter un toast')],
          ['C’est un délice !', b('It is delicious!', 'compliment enthousiaste sur un plat')],
          ['l’accueil', b('the welcome / hospitality', 'la façon de recevoir chez soi')],
          ['passer un excellent moment', b('to have a wonderful time', 'vivre un très bon moment ensemble')],
        ],
      ),
      mc(
        P.best,
        [
          'Merci mille fois pour votre accueil, nous avons passé une soirée inoubliable !',
          'Merci pour vos cadeaux de table, au revoir la maison !',
          'Santé à votre porte de sortie !',
          'Je trinque votre recette dans les yeux.',
        ],
        {
          fr: 'À la fin d’un dîner de famille, vous remerciez vos hôtes avant de partir :',
          explain: b('Merci mille fois pour votre accueil, nous avons passé… is warm, natural, and polite.', 'Merci mille fois pour votre accueil est la formule chaleureuse par excellence.'),
        },
      ),
      gap(
        P.complete,
        'Je lève mon verre à votre ___ ! Et bravo pour ce dîner, c’est vraiment un ___ !',
        [['santé'], ['délice']],
        {
          choices: [
            ['santé', 'accueil', 'bouquet'],
            ['délice', 'toast', 'cadeau'],
          ],
          explain: b('à votre santé = to your health; un délice = a treat / delicious.', 'à votre santé = formule de toast ; un délice = un plat très bon.'),
        },
      ),
      pairs(
        P.match,
        [
          ['trinquer', b('to clink glasses', 'choquer les verres ensemble')],
          ['C’est un délice !', b('It is delicious!', 'compliment sur le repas')],
          ['Merci pour l’accueil !', b('Thanks for hosting!', 'remerciement pour l’hospitalité')],
          ['À la tienne !', b('Cheers! (to one friend)', 'toast familier à une personne')],
        ],
      ),
      dlg(
        b('Raising a glass at Sunday lunch', 'Porter un toast au déjeuner de famille'),
        b('Everyone is seated with full glasses before the starter is served.', 'Tout le monde est à table avec son verre rempli avant l’entrée.'),
        [['Oncle Marc', 'm'], ['Vous', 'f']],
        [
          [0, 'Tout le monde a un verre ? On peut trinquer avant de commencer !', b('Does everyone have a glass? We can toast before starting!', 'Tout le monde a un verre ? On peut trinquer avant de commencer !')],
          [1, {
            options: [
              'Oui ! À la santé de mamie, et merci encore pour cette belle réunion de famille !',
              'Oui ! À votre porte d’entrée, c’est un verre !',
              'Non, je ne regarde jamais les assiettes en trinquant.',
            ],
            explain: b('Toasting À la santé de… and thanking everyone sets a warm tone.', 'Trinquer à la santé de quelqu’un et remercier crée une ambiance chaleureuse.'),
          }],
          [0, 'Santé à tous ! Maintenant, goûtez cette entrée maison !', b('Cheers everyone! Now try this homemade starter!', 'Santé à tous ! Maintenant, goûtez cette entrée maison !')],
          [1, {
            options: [
              'Mmm, c’est un délice ! Vous avez vraiment bien cuisiné !',
              'Mmm, c’est une facture très épicée !',
              'Merci, j’apporte mes mains vides demain.',
            ],
            explain: b('C’est un délice ! warmly praises homemade cooking.', 'C’est un délice ! complimente sincèrement la cuisine maison.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Merci beaucoup pour ce repas et votre accueil chaleureux.',
        {
          tr: b('Thank you very much for this meal and your warm welcome.', 'Merci beaucoup pour ce repas et votre accueil chaleureux.'),
          extra: ['trinquer'],
          explain: b('Merci beaucoup pour + ce repas et votre accueil chaleureux.', 'Merci beaucoup pour + ce repas et votre accueil chaleureux.'),
        },
      ),
      write(
        b('Send a thank-you note the next day', 'Envoyer un message de remerciement le lendemain'),
        b('Write a warm text (35–65 words) to your aunt and uncle the morning after a family celebration. Thank them for hosting, mention a dish or moment you loved, and add one wish for the weeks ahead.', 'Écrivez un message chaleureux (35–65 mots) à votre tante et votre oncle le lendemain d’une fête de famille. Remerciez-les pour leur accueil, citez un plat ou un moment apprécié, et ajoutez un petit souhait pour la suite.'),
        35,
        65,
        [
          b('Warm thanks for their hospitality', 'Remerciements pour leur accueil'),
          b('Specific praise for the meal or moment', 'Compliment précis sur le repas ou la soirée'),
          b('Friendly closing wish', 'Souhait amical pour la suite'),
        ],
        'Bonjour tante Claire et oncle Marc ! Merci mille fois pour votre accueil chaleureux hier soir. Nous avons passé un moment formidable en famille, et votre gâteau aux poires était un vrai délice ! Je vous souhaite une très belle semaine et j’espère vous revoir bientôt !',
        { phrases: ['accueil chaleureux', 'passé un moment', 'un vrai délice'] },
      ),
    ],
    [
      b('Toast with Santé ! or À la vôtre ! while making eye contact.', 'Trinquez avec Santé ! ou À la vôtre ! en regardant chacun dans les yeux.'),
      b('Praise cooking naturally: C’est un délice ! / Merci pour ce merveilleux repas.', 'Complimentez le repas : C’est un délice ! / Merci pour ce merveilleux repas.'),
      b('Send a short thank-you note the next morning to thank your hosts.', 'Envoyez un petit message le lendemain pour remercier vos hôtes.'),
    ],
    [
      ['trinquer', b('to clink glasses', 'porter un toast')],
      ['Santé !', b('Cheers!', 'formule pour trinquer')],
      ['un délice', b('a treat / delicious', 'quelque chose de très bon')],
      ['l’accueil', b('hospitality / welcome', 'manière de recevoir')],
      ['chaleureux', b('warm / welcoming', 'plein d’affection et de gentillesse')],
    ],
  ),
];

export default lessons;

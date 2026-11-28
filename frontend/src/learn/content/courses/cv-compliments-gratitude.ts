import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Complimenting a friend’s cooking, admiring a cosy apartment, thanking hosts warmly, or responding gracefully when someone praises you can feel tricky in a new language. This A2 course teaches you warm, natural French for compliments, hosting, and sincere gratitude.',
    'Complimenter le plat d’un ami, admirer un bel appartement, remercier ses hôtes avec chaleur ou répondre à un compliment sans malaise s’apprend aussi ! Ce cours A2 vous donne un français naturel et chaleureux pour complimenter, recevoir et remercier avec aisance.',
  ),
  outcomes: [
    b('Compliment a homemade meal, home, or style naturally without sounding forced', 'Complimenter un repas, un logement ou une tenue naturellement'),
    b('Accept compliments smoothly instead of rejecting or over-deflecting them', 'Accueillir un compliment avec simplicité et sourire'),
    b('Conjugate remercier in the present tense and express sincere gratitude', 'Conjuguer remercier au présent et varier vos remerciements'),
    b('Welcome guests at your door and send them off warmly', 'Accueillir des invités chez soi et prendre congé chaleureusement'),
  ],
};

const C = 'cv-compliments-gratitude';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['complimenting-a-meal-or-home', 'complimenter-un-repas-ou-un-interieur'],
    b('Complimenting a meal or home', 'Complimenter un repas ou un intérieur'),
    b('Give genuine, natural compliments on food, cooking, home decor, or hospitality.', 'Faire des compliments sincères et naturels sur un repas, la décoration ou l’ambiance.'),
    [
      b('Use natural French compliment patterns: C’est vraiment…, J’adore…, Tu as beaucoup de goût !', 'Employer des tournures naturelles : C’est vraiment…, J’adore…, Tu as beaucoup de goût !'),
      b('Praise specific details about a dish or apartment', 'Complimenter un détail précis d’un plat ou d’un appartement'),
      b('Ask politely for a recipe when you love a dish', 'Demander gentiment une recette quand un plat vous plaît'),
    ],
    13,
    [
      card(
        b('Natural compliments in French', 'Des compliments sincères et simples'),
        b(
          'French speakers appreciate compliments that are **sincere and specific** rather than exaggerated. On a home: **« C’est très chaleureux chez toi ! »**, **« J’adore la lumière ici ! »**, **« Vous avez beaucoup de goût ! »** On food: **« Ce plat est délicieux ! »**, **« C’est toi qui as fait ça ? Bravo ! »**, **« Tu me donneras la recette ? »**',
          'En français, les meilleurs compliments sont **sincères et précis**, sans exagération. Sur un logement : **« C’est très chaleureux chez toi ! »**, **« J’adore la lumière ici ! »**, **« Vous avez beaucoup de goût ! »** Sur un repas : **« Ce plat est délicieux ! »**, **« C’est toi qui as fait ça ? Bravo ! »**, **« Tu me donneras la recette ? »**',
        ),
        {
          table: {
            head: [b('What you praise', 'Ce que vous complimentez'), b('Natural phrase', 'Phrase naturelle')],
            rows: [
              [b('Cosy home', 'Appartement agréable'), 'C’est super agréable et chaleureux chez toi !'],
              [b('Good taste', 'Décoration / style'), 'J’adore ta déco, tu as vraiment bon goût !'],
              [b('A delicious dish', 'Un bon plat'), 'Mmm, c’est un régal ! Qu’est-ce que c’est bon !'],
              [b('Homemade dessert', 'Un dessert maison'), 'Chapeau ! Il est encore meilleur que celui d’une pâtisserie !'],
            ],
          },
          ex: [
            ['Waouh, votre salon est très lumineux, on s’y sent tout de suite bien !', 'Wow, your living room is very bright, you feel right at home immediately!'],
            ['Cette tarte au citron est un vrai régal ! Tu me donneras la recette ?', 'This lemon tart is a real treat! Will you give me the recipe?'],
          ],
        },
      ),
      tip(
        b('« Qu’est-ce que c’est bon ! » & « C’est un régal ! »', 'Deux expressions gourmandes'),
        b(
          'To sound genuinely French at the table, use **Qu’est-ce que c’est bon !** (*How good this is!*) or **C’est un régal !** (*It is a real treat!*). And saying **« C’est fait maison ? »** (*Is it homemade?*) always delights a proud cook.',
          'À table, utilisez **Qu’est-ce que c’est bon !** ou **C’est un régal !** pour montrer votre enthousiasme. Demander **« C’est fait maison ? »** fait toujours plaisir à la personne qui a cuisiné.',
        ),
      ),
      flash(
        b('Compliments & praise', 'Compliments utiles'),
        [
          ['C’est chaleureux !', b('It is cosy / warm!', 'atmosphère accueillante')],
          ['avoir bon goût', b('to have good taste', 'choisir de belles choses')],
          ['C’est un régal !', b('It is delicious / a treat!', 'plat vraiment excellent')],
          ['fait maison', b('homemade', 'préparé soi-même')],
          ['Tu me donneras la recette ?', b('Will you give me the recipe?', 'grand compliment à un cuisinier')],
        ],
      ),
      mc(
        P.best,
        [
          'C’est super lumineux chez toi ! J’adore la couleur du salon !',
          'Votre appartement est un très grand bon goût de soleil.',
          'Chez toi est très délicieux comme un régal.',
          'J’adore la recette de tes meubles.',
        ],
        {
          fr: 'Vous entrez pour la première fois dans le nouvel appartement d’une amie :',
          explain: b('C’est super lumineux chez toi ! + J’adore… is warm, specific, and natural.', 'C’est super lumineux chez toi ! + J’adore… est chaleureux, précis et naturel.'),
        },
      ),
      gap(
        P.complete,
        'Qu’est-ce que c’est ___ ! C’est vraiment fait ___ ? Tu me donneras la recette ?',
        [['bon'], ['maison']],
        {
          choices: [
            ['bon', 'goût', 'lumineux'],
            ['maison', 'régal', 'chaleureux'],
          ],
          explain: b('Qu’est-ce que c’est bon ! = How delicious!; fait maison = homemade.', 'Qu’est-ce que c’est bon ! pour féliciter ; fait maison = cuisiné chez soi.'),
        },
      ),
      pairs(
        P.match,
        [
          ['C’est un régal !', b('It is a real treat!', 'plat savoureux')],
          ['Tu as bon goût !', b('You have good taste!', 'compliment de style/déco')],
          ['C’est lumineux !', b('It is bright!', 'pièce pleine de lumière')],
          ['C’est fait maison ?', b('Is it homemade?', 'cuisiné soi-même')],
        ],
      ),
      ord(
        P.order,
        'C’est vraiment très chaleureux chez vous !',
        {
          tr: b('Your home is really very warm and cosy!', 'C’est vraiment très chaleureux chez vous !'),
          extra: ['recette'],
          explain: b('C’est + vraiment très chaleureux + chez vous !', 'C’est + vraiment très chaleureux + chez vous !'),
        },
      ),
      dlg(
        b('Praising a friend’s cooking', 'Complimenter la cuisine d’un ami'),
        b('Your friend Hugo served homemade lasagna and a cosy candlelit dinner.', 'Votre ami Hugo a préparé des lasagnes maison pour le dîner.'),
        [['Vous', 'f'], ['Hugo', 'm']],
        [
          [0, {
            options: [
              'Mmm, Hugo, ces lasagnes sont un vrai régal ! C’est toi qui as fait la sauce ?',
              'Hugo, ces lasagnes ont beaucoup de déco chaleureuse.',
              'Merci Hugo, j’adore la lumière dans tes lasagnes.',
            ],
            explain: b('Praising the dish as un vrai régal and asking if he made the sauce feels heartfelt.', 'Dire que c’est un vrai régal et demander s’il a fait la sauce fait toujours plaisir.'),
          }],
          [1, 'Oui, elle a mijoté deux heures ! Je suis content que ça te plaise !', b('Yes, it simmered for two hours! I am glad you like it!', 'Oui, elle a mijoté deux heures ! Content que ça te plaise !')],
          [0, {
            options: [
              'On sent la différence, c’est délicieux ! Tu me donneras la recette un jour ?',
              'Oui, c’est très mauvais pour deux heures.',
              'Je préfère la pâtisserie du métro.',
            ],
            explain: b('Asking for the recipe (Tu me donneras la recette ?) is the highest food compliment.', 'Demander la recette est le meilleur compliment pour un plat.'),
          }],
          [1, 'Avec plaisir, je te l’enverrai demain par message !', b('With pleasure, I will send it to you tomorrow by text!', 'Avec plaisir, je te l’enverrai demain par message !')],
        ],
      ),
      mc(
        b('Which phrase politely asks for a recipe after praising a dish?', 'Quelle phrase demande gentiment la recette d’un bon plat ?'),
        [
          'Tu me donneras la recette ?',
          'Tu me paieras la recette ?',
          'Je prends ton reçu de cuisine ?',
          'Où est ton restaurant maison ?',
        ],
        {
          explain: b('Tu me donneras la recette ? (future tense used gently as a request) is classic French.', 'Tu me donneras la recette ? est la tournure naturelle en français.'),
        },
      ),
    ],
    [
      b('Make compliments specific: C’est chaleureux chez toi ! J’adore la lumière !', 'Soyez précis : C’est chaleureux chez toi ! J’adore la lumière !'),
      b('At the table, use Qu’est-ce que c’est bon ! and C’est un régal !', 'À table, utilisez Qu’est-ce que c’est bon ! et C’est un régal !'),
      b('Ask « C’est fait maison ? » or « Tu me donneras la recette ? » to delight any cook.', 'Demandez « C’est fait maison ? » ou « Tu me donneras la recette ? » pour faire plaisir.'),
    ],
    [
      ['un régal', b('a treat / delicious food', 'quelque chose d’excellent à manger')],
      ['chaleureux', b('warm / cosy', 'agréable et accueillant')],
      ['lumineux', b('bright / full of light', 'qui reçoit beaucoup de lumière')],
      ['fait maison', b('homemade', 'préparé par la personne')],
      ['avoir bon goût', b('to have good taste', 'bien choisir')],
    ],
  ),

  lesson(
    C,
    2,
    ['accepting-compliments-without-awkwardness', 'accepter-un-compliment-avec-aisance'],
    b('Accepting compliments & returning thanks', 'Accepter un compliment et remercier avec tact'),
    b('Respond gracefully when complimented, avoid stiff silence, and conjugate remercier.', 'Répondre avec aisance à un compliment, éviter la gêne et conjuguer remercier.'),
    [
      b('Respond naturally when praised: Merci, c’est gentil ! Ça me fait plaisir !', 'Répondre naturellement à un compliment : Merci, c’est gentil ! Ça me fait plaisir !'),
      b('Conjugate remercier in the present tense', 'Conjuguer remercier au présent'),
      b('Sort phrases for giving vs accepting compliments gracefully', 'Distinguer faire un compliment et le recevoir avec élégance'),
    ],
    13,
    [
      card(
        b('Receiving praise without awkwardness', 'Accueillir un compliment avec le sourire'),
        b(
          'In French, brushing off a compliment too hard (*« Non, c’est nul ! »*) can feel awkward for the person praising you. Keep it light and warm: **« Merci, c’est vraiment gentil ! »**, **« Ça me fait très plaisir ! »**, or modestly **« Oh, c’est une recette toute simple ! »** When returning thanks, say **« C’est moi qui te remercie ! »** (*No, thank you!*)',
          'En français, rejeter un compliment trop sèchement (*« Non, c’est raté ! »*) gêne souvent la personne qui vous félicite. Répondez simplement avec le sourire : **« Merci, c’est vraiment gentil ! »**, **« Ça me fait très plaisir ! »**, ou avec modestie : **« Oh, c’est une recette toute simple ! »** Pour renvoyer la gratitude : **« C’est moi qui te remercie ! »**',
        ),
        {
          ex: [
            ['Ta veste est superbe ! — Merci beaucoup, c’est très gentil !', 'Your jacket is gorgeous! — Thank you very much, that is very kind!'],
            ['Merci pour ton aide aujourd’hui ! — Avec plaisir, c’est moi qui te remercie pour le café !', 'Thanks for your help today! — With pleasure, thank you for the coffee!'],
          ],
        },
      ),
      culture(
        b('French modesty meets warmth', 'Modestie et chaleur à la française'),
        b(
          'French speakers often pair a smile and **Merci, c’est gentil !** with a tiny modest touch—like saying where an item came from (*« Je l’ai trouvée en brocante ! »*) or admitting a dish was easy (*« C’est super rapide à faire ! »*). Never argue against someone’s compliment!',
          'Les francophones associent souvent **Merci, c’est gentil !** à un détail modeste : *« Je l’ai trouvée en brocante ! »* ou *« C’est très simple à préparer ! »*. Acceptez toujours le compliment avec bienveillance.',
        ),
      ),
      flash(
        b('Graceful responses', 'Réponses élégantes'),
        [
          ['Merci, c’est gentil !', b('Thank you, that is kind!', 'réponse simple et chaleureuse')],
          ['Ça me fait plaisir !', b('That makes me happy!', 'exprimer sa joie')],
          ['Tu es trop gentil(le) !', b('You are too kind!', 'réponse amicale')],
          ['C’est moi qui vous remercie.', b('It is I who thank you.', 'renvoyer le remerciement')],
          ['C’est tout simple à faire.', b('It is very easy to make.', 'modestie souriante sur un plat')],
        ],
      ),
      conj(
        'remercier',
        b('present tense', 'présent'),
        [
          ['je', 'remercie'],
          ['tu', 'remercies'],
          ['il / elle', 'remercie'],
          ['nous', 'remercions'],
          ['vous', 'remerciez'],
          ['ils / elles', 'remercient'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the double i in nous remercions / vous remerciez is NOT doubled here because the stem ends in i (merci-) + -ons/-ez → remercions, remerciez.', 'Attention : radical remerci- + -ons / -ez → nous remercions, vous remerciez (un seul i).'),
        },
      ),
      mc(
        P.best,
        [
          'Oh merci, ça me fait vraiment plaisir ! Je l’ai trouvée dans un petit marché.',
          'Non, elle est vraiment moche, regarde mieux.',
          'Je sais que j’ai le meilleur goût du monde.',
          'C’est toi qui es gentil de payer ma veste.',
        ],
        {
          fr: 'Un ami vous dit : « J’adore ta chemise, la couleur te va super bien ! »',
          explain: b('Accepting warmly (Merci, ça me fait vraiment plaisir !) plus a light detail sounds relaxed and natural.', 'Accepter chaleureusement + une petite anecdote est naturel et élégant.'),
        },
      ),
      sort(
        b('Sort into Giving a compliment or Responding to one.', 'Classez : faire un compliment ou y répondre.'),
        [b('Giving a compliment', 'Faire un compliment'), b('Responding warmly', 'Répondre avec tact')],
        [
          ['Ton gâteau est vraiment réussi !', 0],
          ['J’adore la décoration de ton bureau.', 0],
          ['Tu as beaucoup de goût !', 0],
          ['Merci, c’est vraiment gentil !', 1],
          ['Ça me fait très plaisir que ça te plaise !', 1],
          ['C’est moi qui te remercie d’être venu !', 1],
        ],
      ),
      gap(
        P.complete,
        'Merci pour ton message, ça me ___ vraiment plaisir ! Non, c’est ___ qui te remercie pour la soirée !',
        [['fait'], ['moi']],
        {
          choices: [
            ['fait', 'est', 'donne'],
            ['moi', 'toi', 'nous'],
          ],
          explain: b('ça me fait plaisir = it makes me happy; c’est moi qui te remercie = thank YOU.', 'ça me fait plaisir = cela me réjouit ; c’est moi qui te remercie = formule de gratitude.'),
        },
      ),
      dlg(
        b('Returning a warm thank-you', 'Renvoyer un merci chaleureux'),
        b('A colleague praises your presentation and thanks you for helping.', 'Une collègue vous complimente pour votre présentation et vous remercie.'),
        [['Camille', 'f2'], ['Vous', 'm']],
        [
          [0, 'Bravo pour ta présentation tout à l’heure ! C’était super clair et bien structuré !', b('Well done on your presentation earlier! It was super clear and well structured!', 'Bravo pour ta présentation ! C’était super clair et bien structuré !')],
          [1, {
            options: [
              'Merci beaucoup Camille, ça me fait vraiment plaisir ! Et merci à toi pour tes conseils hier !',
              'Non, elle était horrible, j’ai tout raté.',
              'Oui, je remercie moi-même mon travail.',
            ],
            explain: b('Accepting the praise and thanking Camille for her help builds great rapport.', 'Accepter le compliment puis remercier Camille pour son aide crée une belle complicité.'),
          }],
          [0, 'Oh, je n’ai rien fait du tout ! Bon week-end à toi !', b('Oh, I did not do anything at all! Have a great weekend!', 'Oh, je n’ai rien fait ! Bon week-end à toi !')],
          [1, {
            options: [
              'C’est moi qui te remercie ! Passe un excellent week-end !',
              'Oui, tu n’as rien fait, salut !',
              'Merci, c’est fait maison ce week-end !',
            ],
            explain: b('C’est moi qui te remercie ! returns gratitude warmly.', 'C’est moi qui te remercie ! renvoie la gentillesse avec tact.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Merci beaucoup, ça me fait vraiment plaisir !',
        {
          tr: b('Thank you very much, that really makes me happy!', 'Merci beaucoup, ça me fait vraiment plaisir !'),
          extra: ['suis'],
          explain: b('Merci beaucoup, + ça me fait vraiment plaisir !', 'Merci beaucoup, + ça me fait vraiment plaisir !'),
        },
      ),
    ],
    [
      b('Accept praise simply: « Merci, c’est gentil ! Ça me fait plaisir ! »', 'Acceptez simplement : « Merci, c’est gentil ! Ça me fait plaisir ! »'),
      b('Return gratitude smoothly: « C’est moi qui te / vous remercie ! »', 'Renvoyez la gratitude : « C’est moi qui te / vous remercie ! »'),
      b('remercier: je remercie, nous remercions, ils remercient.', 'remercier : je remercie, nous remercions, ils remercient.'),
    ],
    [
      ['remercier', b('to thank', 'dire merci à quelqu’un')],
      ['ça me fait plaisir', b('that makes me happy', 'cela me réjouit')],
      ['c’est gentil', b('that is kind', 'marque d’attention aimable')],
      ['tout simple', b('very simple', 'facile et sans prétention')],
      ['C’est moi qui…', b('It is I who…', 'mettre l’accent sur soi poliment')],
    ],
  ),

  lesson(
    C,
    3,
    ['welcoming-guests-at-your-door', 'accueillir-des-invites-chaleureusement'],
    b('Welcoming guests at your door', 'Accueillir des invités chaleureusement'),
    b('Invite friends inside, take their coat, offer a drink, and see them off warmly.', 'Faire entrer vos amis, prendre leur manteau, proposer à boire et leur dire au revoir chaleureusement.'),
    [
      b('Greet arrivals warmly: Entre ! Mets-toi à l’aise ! Je prends ton manteau ?', 'Accueillir à la porte : Entre ! Mets-toi à l’aise ! Je prends ton manteau ?'),
      b('Use Fais comme chez toi naturally without awkward calques', 'Utiliser Fais comme chez toi naturellement'),
      b('See guests out warmly: Merci d’être venu(e) ! Rentre bien !', 'Dire au revoir aux invités : Merci d’être venu(e) ! Rentre bien !'),
    ],
    13,
    [
      card(
        b('Hosting at home from hello to goodbye', 'Accueillir chez soi du début à la fin'),
        b(
          'Open the door with a big smile: **« Coucou ! Entre ! Je suis content(e) de te voir ! »** Help them settle: **« Je peux prendre ton manteau ? »**, **« Mets-toi à l’aise ! »**, **« Fais comme chez toi ! »** (Make yourself at home!), and **« Tu veux boire quelque chose ? »** At the end of the evening, say: **« Merci beaucoup d’être venu(e) ! Rentre bien et envoie-moi un message quand tu arrives ! »**',
          'Ouvrez la porte avec le sourire : **« Coucou ! Entre ! Je suis content(e) de te voir ! »** Mettez vos invités à l’aise : **« Je peux prendre ton manteau ? »**, **« Mets-toi à l’aise ! »**, **« Fais comme chez toi ! »**, et **« Tu veux boire quelque chose ? »** En partant : **« Merci beaucoup d’être venu(e) ! Rentre bien et dis-moi quand tu es bien rentré(e) ! »**',
        ),
        {
          ex: [
            ['Entrez, entrez ! Posez vos manteaux ici et installez-vous dans le salon.', 'Come on in! Put your coats here and make yourselves comfortable in the living room.'],
            ['Merci encore pour cette belle soirée ! Rentre bien !', 'Thanks again for this lovely evening! Get home safe!'],
          ],
        },
      ),
      trap(
        b('« Mets-toi à l’aise » vs « Prends mon chez-moi » & « Rentre bien ! »', 'Expressions de savoir-vivre à la maison'),
        b(
          'To say *Make yourself at home*, always use **Fais comme chez toi !** (or **Faites comme chez vous !**) and **Mets-toi à l’aise !** And when saying goodbye at night, French friends always say **Rentre bien !** (*Get home safely!*), never literally *« Conduis prudemment à la maison »* unless there is snow.',
          'Pour dire *Make yourself at home*, dites **Fais comme chez toi !** (ou **Faites comme chez vous !**) et **Mets-toi à l’aise !** En fin de soirée, on dit presque toujours **Rentre bien !** pour souhaiter un bon retour.',
        ),
      ),
      flash(
        b('Hosting phrases', 'Accueillir ses invités'),
        [
          ['Entre ! / Entrez !', b('Come in!', 'inviter à passer la porte')],
          ['Fais comme chez toi !', b('Make yourself at home!', 'formule chaleureuse d’accueil')],
          ['Mets-toi à l’aise !', b('Make yourself comfortable!', 'détends-toi ici')],
          ['Tu veux boire quelque chose ?', b('Would you like something to drink?', 'proposer une boisson')],
          ['Rentre bien !', b('Get home safely!', 'en disant au revoir le soir')],
        ],
      ),
      mc(
        P.best,
        [
          'Entre ! Je prends ton manteau ? Fais comme chez toi !',
          'Sortez votre manteau et mangez la maison !',
          'Rentre bien chez toi dans mon salon !',
          'Je te remercie de ton manteau, au revoir.',
        ],
        {
          fr: 'Vous ouvrez la porte à votre ami qui arrive chez vous pour dîner :',
          explain: b('Invite them inside, offer to take their coat, and say Fais comme chez toi !', 'Invitez à entrer, proposez de prendre le manteau et dites Fais comme chez toi !'),
        },
      ),
      gap(
        P.complete,
        'Installe-toi dans le salon et ___ comme chez toi ! Tu veux ___ quelque chose pendant que je finis le dîner ?',
        [['fais'], ['boire']],
        {
          choices: [
            ['fais', 'mets', 'prends'],
            ['boire', 'rentrer', 'venir'],
          ],
          explain: b('Fais comme chez toi = Make yourself at home; Tu veux boire quelque chose ? = Would you like something to drink?', 'Fais comme chez toi = mets-toi à l’aise ; Tu veux boire quelque chose ? = proposer un verre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je prends ton manteau ?', b('Shall I take your coat?', 'accueillir à l’entrée')],
          ['Mets-toi à l’aise !', b('Make yourself comfortable!', 'inviter à se détendre')],
          ['Merci d’être venu !', b('Thanks for coming!', 'remercier son invité')],
          ['Rentre bien !', b('Have a safe trip home!', 'saluer au départ')],
        ],
      ),
      dlg(
        b('Welcoming friends for tea', 'Accueillir des amis pour le goûter'),
        b('Two friends ring your doorbell on Sunday afternoon.', 'Deux amis sonnent à votre porte dimanche après-midi.'),
        [['Vous', 'f'], ['Julien', 'm']],
        [
          [0, 'Coucou Julien ! Entre vite, il fait froid dehors ! Je peux prendre ton manteau ?', b('Hey Julien! Come in quickly, it is cold outside! Can I take your coat?', 'Coucou Julien ! Entre vite, il fait froid ! Je peux prendre ton manteau ?')],
          [1, 'Merci ! Tiens, j’ai apporté des financiers aux amandes pour le thé !', b('Thanks! Here, I brought some almond financiers for tea!', 'Merci ! Tiens, j’ai apporté des financiers aux amandes pour le thé !')],
          [0, {
            options: [
              'Oh, merci beaucoup, c’est adorable ! Installe-toi et fais comme chez toi ! Tu veux un thé vert ou un café ?',
              'De rien, donne-moi ton manteau pour le thé !',
              'Rentre bien chez toi dans le canapé !',
            ],
            explain: b('Thank him warmly for the pastries, invite him to sit, and offer a drink.', 'Remerciez-le pour les gâteaux, invitez-le à s’installer et proposez une boisson.'),
          }],
          [1, 'Un thé vert, ce serait parfait ! C’est vraiment très cosy chez toi !', b('A green tea would be great! Your place is really very cosy!', 'Un thé vert, ce serait parfait ! C’est vraiment cosy chez toi !')],
        ],
      ),
      ord(
        P.order,
        'Merci beaucoup d’être venu, rentre bien !',
        {
          tr: b('Thank you very much for coming, get home safely!', 'Merci beaucoup d’être venu, rentre bien !'),
          extra: ['manteau'],
          explain: b('Merci beaucoup d’être venu, + rentre bien !', 'Merci beaucoup d’être venu, + rentre bien !'),
        },
      ),
      write(
        b('Write a warm message after hosting or visiting', 'Écrire un message après une belle soirée'),
        b('Write a warm 30–60 word message to a friend who just visited you (or who just hosted you). Thank them sincerely, add one specific compliment about the evening or meal, and end with a warm wish.', 'Écrivez un message chaleureux (30–60 mots) à un ami qui vient de passer chez vous (ou qui vient de vous recevoir). Remerciez-le sincèrement, ajoutez un compliment précis sur la soirée ou le repas, et terminez par un souhait amical.'),
        30,
        60,
        [
          b('Warm thanks for coming or hosting', 'Remerciement sincère pour la venue ou l’accueil'),
          b('Specific compliment on the meal, gift, or conversation', 'Compliment précis sur le plat, le cadeau ou le moment'),
          b('Warm closing wish (Rentre bien / À très vite)', 'Fin chaleureuse (Rentre bien / À très vite)'),
        ],
        'Coucou Marie ! Merci encore d’être venue dîner ce soir, ça m’a fait vraiment plaisir de te voir ! Tes chocolats sont un vrai régal et j’ai adoré notre discussion au salon. J’espère que tu es bien rentrée ! On se refait ça très vite !',
        { phrases: ['Merci encore', 'ça m’a fait vraiment plaisir', 'un vrai régal'] },
      ),
    ],
    [
      b('Welcome guests warmly: Entre ! Je prends ton manteau ? Fais comme chez toi !', 'Accueillez chaleureusement : Entre ! Je prends ton manteau ? Fais comme chez toi !'),
      b('Offer something to drink right away: « Tu veux boire quelque chose ? »', 'Proposez vite à boire : « Tu veux boire quelque chose ? »'),
      b('See guests out warmly: « Merci d’être venu(e) ! Rentre bien ! »', 'Dites au revoir avec chaleur : « Merci d’être venu(e) ! Rentre bien ! »'),
    ],
    [
      ['Fais comme chez toi', b('Make yourself at home', 'sois aussi à l’aise qu’à la maison')],
      ['se mettre à l’aise', b('to make oneself comfortable', 'se détendre')],
      ['le manteau', b('the coat', 'vêtement d’extérieur')],
      ['Rentre bien !', b('Get home safely!', 'bon retour chez toi')],
      ['content(e) de te voir', b('happy to see you', 'ravi de ces retrouvailles')],
    ],
  ),
];

export default lessons;

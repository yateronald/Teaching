import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, flash, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'You are starting in a restaurant kitchen: as a dishwasher, as a kitchen helper or as a cook. You know the job, or you are learning it, but the orders come fast, in French, in the noise. This course starts from the very beginning and uses very short sentences. You learn the people, the tools and the places, the instructions of the chef, the words of hygiene, and what is shouted during the service. You listen a lot, because that is what you will do all day. It is about the professional kitchen, not about recipes at home.',
    'Vous commencez dans la cuisine d’un restaurant : à la plonge, comme commis ou comme cuisinier. Vous connaissez le métier, ou vous l’apprenez, mais les ordres arrivent vite, en français, dans le bruit. Ce cours part du début et utilise des phrases très courtes. Vous apprenez les personnes, le matériel et les lieux, les consignes du chef, les mots de l’hygiène et ce que l’on crie pendant le service. Vous écoutez beaucoup, parce que c’est ce que vous ferez toute la journée. Il parle de la cuisine professionnelle, pas des recettes à la maison.',
  ),
  outcomes: [
    b('Name the people, the tools and the places of a kitchen', 'Nommer les personnes, le matériel et les lieux d’une cuisine'),
    b('Follow a short instruction with a number and a time', 'Suivre une consigne courte avec un nombre et une heure'),
    b('Use the basic words of hygiene and dates', 'Utiliser les mots simples de l’hygiène et des dates'),
    b('Answer, warn and ask for help during the service', 'Répondre, prévenir et demander de l’aide pendant le service'),
  ],
};

const C = 'kitchen-french';
export default [
  lesson(C, 1, ['the-team-and-the-equipment', 'l-equipe-et-le-materiel'],
    b('The team and the equipment', 'L’équipe et le matériel'),
    b('Know who is who, find a tool and understand where it is.', 'Savoir qui fait quoi, trouver un objet et comprendre où il est.'),
    [b('Name the people in the kitchen', 'Nommer les personnes en cuisine'), b('Name eight useful things', 'Nommer huit choses utiles'), b('Say where a thing is', 'Dire où est une chose')],
    13,
    [
      card(b('Your first day', 'Le premier jour'), b('In a kitchen, people often say **tu**. But to the chef, you answer **« Oui, chef ! »**. For a woman, you can say « Oui, cheffe ! ».', 'En cuisine, on se dit souvent **tu**. Mais au chef, on répond **« Oui, chef ! »**. Pour une femme, on peut dire « Oui, cheffe ! ».'), {
        ex: [
          ['Bonjour, je suis nouvelle. Je m’appelle Rosa.', 'Hello, I am new. My name is Rosa.'],
          ['Oui, chef !', 'Yes, chef!'],
          ['Je travaille à la plonge.', 'I work as a dishwasher.'],
        ],
      }),
      pairs(b('Match each person with their job.', 'Associez chaque personne à son travail.'), [
        ['la cheffe', b('gives the orders', 'donne les ordres')],
        ['le second', b('replaces the chef', 'remplace le chef')],
        ['la commise', b('helps the cooks', 'aide les cuisiniers')],
        ['le plongeur', b('washes the dishes', 'lave la vaisselle')],
        ['la serveuse', b('brings the plates to the tables', 'apporte les assiettes aux tables')],
      ]),
      flash(b('Eight useful things', 'Huit choses utiles'), [
        ['un bac', b('a container, a tray for food', 'boîte pour les aliments')],
        ['une plaque', b('a baking tray', 'pour cuire au four')],
        ['une louche', b('a ladle', 'pour servir la soupe')],
        ['une passoire', b('a colander', 'pour enlever l’eau des pâtes')],
        ['un torchon', b('a kitchen towel', 'pour essuyer')],
        ['le plan de travail', b('the worktop', 'la table où l’on prépare')],
        ['la plonge', b('the washing-up area', 'le lieu où on lave la vaisselle')],
        ['la chambre froide', b('the cold room', 'grande pièce très froide')],
      ]),
      hear('Samir, prends deux bacs propres, s’il te plaît. Ils sont à côté de la plonge. Prends aussi la louche. Elle est dans le tiroir, sous le plan de travail. Et apporte un torchon sec !', b('Where is the ladle?', 'Où est la louche ?'), [
        b('In the drawer', 'Dans le tiroir'),
        b('Next to the washing-up area', 'À côté de la plonge'),
        b('On the worktop', 'Sur le plan de travail'),
        b('In the cold room', 'Dans la chambre froide'),
      ], { voice: 'm2', explain: b('« Elle » = la louche. The containers are next to the washing-up area.', '« Elle » = la louche. Les bacs, eux, sont à côté de la plonge.') }),
      card(b('Where is it?', 'C’est où ?'), b('Five small words are enough: **dans, sur, sous, à côté de, au fond de**.', 'Cinq petits mots suffisent : **dans, sur, sous, à côté de, au fond de**.'), {
        ex: [
          ['Le beurre est dans la chambre froide.', 'The butter is in the cold room.'],
          ['Les assiettes sont sur l’étagère.', 'The plates are on the shelf.'],
          ['La poubelle est sous la table.', 'The bin is under the table.'],
          ['Les légumes sont au fond de la pièce.', 'The vegetables are at the back of the room.'],
        ],
      }),
      gap(P.completeText, 'Le lait est ___ la chambre froide. Les verres sont ___ l’étagère, en haut. Le seau est ___ la table, par terre.', ['dans', 'sur', 'sous'], {
        choices: [['dans', 'sous', 'de'], ['sur', 'sous', 'au'], ['sous', 'dans', 'à côté']],
        tr: 'The milk is in the cold room. The glasses are on the shelf, at the top. The bucket is under the table, on the floor.',
      }),
      dlg(b('The new helper', 'La nouvelle'), b('Rosa meets the chef.', 'Rosa rencontre le chef.'), [['Rosa', 'f'], ['Le chef', 'm2']], [
        [1, 'Bonjour ! C’est toi, la nouvelle ?', 'Hello! Are you the new one?'],
        [0, { options: ['Oui, chef. Bonjour, je m’appelle Rosa.', 'Oui, chef. Bonjour, tu t’appelles Rosa.', 'Oui, chef. Bonjour, il s’appelle Rosa.'] }],
        [1, 'Bienvenue, Rosa. Tu connais le travail ?', 'Welcome, Rosa. Do you know the job?'],
        [0, 'Oui, chef. J’ai travaillé un an à la plonge.', 'Yes, chef. I worked as a dishwasher for a year.'],
        [1, 'Très bien. Mets une veste et attache tes cheveux.', 'Very good. Put on a jacket and tie your hair back.'],
        [0, { options: ['D’accord, chef. Où sont les vestes ?', 'D’accord, chef. Où sont les légumes ?', 'D’accord, chef. Où est la soupe ?'] }],
        [1, 'Dans le placard, à gauche de la porte.', 'In the cupboard, to the left of the door.'],
        [0, { options: ['À gauche de la porte. Merci, chef.', 'À droite de la porte. Merci, chef.', 'Derrière la porte. Merci, chef.'], explain: b('Repeat the place: the chef knows that you heard.', 'Répétez le lieu : le chef sait que vous avez entendu.') }],
      ]),
      mc(P.choose, [
        b('I go and get the butter, and I come back', 'Je prends le beurre et je reviens'),
        b('I put the butter in the cold room', 'Je mets le beurre dans la chambre froide'),
        b('I look for a bedroom in the restaurant', 'Je cherche une chambre dans le restaurant'),
        b('I cut the butter in the kitchen', 'Je coupe le beurre dans la cuisine'),
      ], { fr: 'Le chef dit : « Va chercher le beurre dans la chambre froide. »', explain: b('« Va chercher » = go, take it and bring it here.', '« Va chercher » = va là-bas, prends-le et apporte-le ici.') }),
      ord(P.order, 'Où est-ce que je range les assiettes propres ?', { tr: 'Where do I put the clean plates?' }),
      say('Oui, chef. Où est-ce que je range les bacs ?', 'Yes, chef. Where do I put the containers?'),
    ],
    [
      b('« Oui, chef ! » = I heard and I am doing it.', '« Oui, chef ! » = j’ai entendu et je le fais.'),
      b('dans, sur, sous, à côté de, au fond de: listen for the place.', 'dans, sur, sous, à côté de, au fond de : écoutez le lieu.'),
      b('« Va chercher » = go and bring it back.', '« Va chercher » = va le prendre et reviens.'),
    ],
    [['un bac', b('a food container', 'boîte pour les aliments')], ['la plonge', b('the washing-up area', 'le lieu où on lave la vaisselle')], ['un tiroir', b('a drawer', 'il est dans un meuble, on le tire')], ['ranger', b('to put away', 'mettre à sa place')], ['propre', b('clean', 'pas sale')]],
  ),

  lesson(C, 2, ['instructions-and-hygiene', 'les-consignes-et-l-hygiene'],
    b('Instructions and hygiene', 'Les consignes et l’hygiène'),
    b('Do the right task, with the right quantity, and keep the kitchen safe.', 'Faire la bonne tâche, avec la bonne quantité, et respecter l’hygiène.'),
    [b('Understand an instruction with « tu »', 'Comprendre une consigne avec « tu »'), b('Hear a number and a time', 'Entendre un nombre et une heure'), b('Read a label with dates', 'Lire une étiquette avec des dates')],
    13,
    [
      card(b('Said or written', 'À l’oral et à l’écrit'), b('The chef speaks: **Lave la salade !** On the wall, the list says: **Laver la salade**. It is the same task.', 'Le chef parle : **Lave la salade !** Sur le mur, la liste dit : **Laver la salade**. C’est la même tâche.'), {
        table: {
          head: [b('The chef says', 'Le chef dit'), b('The list says', 'La liste dit')],
          rows: [
            ['Lave les tomates.', 'Laver les tomates'],
            ['Coupe le pain.', 'Couper le pain'],
            ['Mets la viande au froid.', 'Mettre la viande au froid'],
            ['Fais la vaisselle.', 'Faire la vaisselle'],
          ],
        },
        ex: [['Lave trois salades, s’il te plaît.', 'Wash three lettuces, please.'], ['Mets la viande au froid.', 'Put the meat in the fridge.']],
      }),
      hear('Samir, épluche cinq kilos de pommes de terre, puis coupe-les en gros morceaux. Après, lave trois salades. Il faut finir avant onze heures et demie. C’est compris ?', b('When must it be finished?', 'Quand est-ce qu’il faut finir ?'), [
        b('Before 11.30', 'Avant 11 h 30'),
        b('Before 10.30', 'Avant 10 h 30'),
        b('Before 12.30', 'Avant 12 h 30'),
        b('Before 11.05', 'Avant 11 h 05'),
      ], { voice: 'f2', explain: b('« Et demie » = 30 minutes. Five kilos, three lettuces, half past eleven.', '« Et demie » = 30 minutes. Cinq kilos, trois salades, onze heures et demie.') }),
      gap(P.completeText, '___ les mains avant de commencer. ___ la viande au froid tout de suite. Ne ___ pas la plaque, elle est chaude !', ['Lave-toi', 'Mets', 'touche'], {
        choices: [['Lave-toi', 'Laves-toi', 'Laver-toi'], ['Mets', 'Met', 'Mettre'], ['touche', 'touches', 'toucher']],
        tr: 'Wash your hands before you start. Put the meat in the fridge at once. Do not touch the tray, it is hot!',
        explain: b('For an instruction with tu, -er verbs have no s: lave, coupe, touche. But mets and fais keep it.', 'Pour une consigne avec tu, les verbes en -er n’ont pas de s : lave, coupe, touche. Mais mets et fais le gardent.'),
      }),
      card(b('Hot, cold, clean', 'Chaud, froid, propre'), b('In French kitchens, hot dishes are kept at **63 degrees or more**. Dishes prepared in advance stay cold, between **0 and 3 degrees**. Raw and cooked food do not touch. Temperatures checked in December 2026 (order of 21 December 2009). Always follow the plan of your kitchen.', 'Dans les cuisines françaises, les plats chauds restent à **63 degrés ou plus**. Les plats préparés à l’avance restent au froid, entre **0 et 3 degrés**. Le cru et le cuit ne se touchent pas. Températures vérifiées en décembre 2026 (arrêté du 21 décembre 2009). Suivez toujours le plan de votre cuisine.'), {
        ex: [
          ['Je me lave les mains.', 'I wash my hands.'],
          ['Je change de couteau après la viande.', 'I change knives after the meat.'],
          ['Je mets la date sur le bac.', 'I put the date on the container.'],
        ],
      }),
      sort(b('Do or don’t?', 'À faire, ou à ne pas faire ?'), [b('do', 'à faire'), b('don’t', 'à ne pas faire')], [
        ['se laver les mains', 0],
        ['garder ses bagues', 1],
        ['attacher ses cheveux', 0],
        ['goûter avec le doigt', 1],
        ['mettre la date sur le bac', 0],
        ['poser un carton sur le plan de travail', 1],
      ]),
      trap(b('Cru or cuit?', 'Cru ou cuit ?'), b('Two small words that sound close. **Cru** = not cooked. **Cuit** = cooked in the oven, in a pan or in water. For a feminine word: **crue, cuite**. Listen to the end of « cuite »: you hear the t.', 'Deux petits mots qui se ressemblent. **Cru** = pas cuit. **Cuit** = passé au four, à la poêle ou à l’eau. Pour un mot féminin : **crue, cuite**. Écoutez la fin de « cuite » : on entend le t.'), {
        ex: [
          ['Le poisson est cru.', 'The fish is raw.'],
          ['Le poisson est cuit.', 'The fish is cooked.'],
          ['La viande est crue.', 'The meat is raw.'],
          ['La viande est cuite.', 'The meat is cooked.'],
        ],
      }),
      doc({ look: 'label', title: b('On a container', 'Sur un bac'), text: 'SAUCE TOMATE\n\nFait le | lundi 8 mars\nÀ consommer jusqu’au | jeudi 11 mars\nGarder entre 0 et 3 °C\nFait par | Rosa' },
        b('Today is Friday 12 March. What do you do with the sauce?', 'Aujourd’hui, c’est vendredi 12 mars. Que faites-vous avec la sauce ?'), [
          b('I throw it away', 'Je la jette'),
          b('I heat it up', 'Je la réchauffe'),
          b('I change the date', 'Je change la date'),
          b('I put it back in the fridge', 'Je la remets au froid'),
        ], { explain: b('« À consommer jusqu’au 11 mars »: you can eat it on the 11th, but not on the 12th. Tell the chef too.', '« À consommer jusqu’au 11 mars » : on peut la manger le 11, mais pas le 12. Dites-le aussi au chef.') }),
      dlg(b('The carrots', 'Les carottes'), b('In this kitchen, each board has a colour.', 'Dans cette cuisine, chaque planche a une couleur.'), [['Samir', 'm'], ['La cheffe', 'f2']], [
        [1, 'Samir, coupe les carottes, s’il te plaît.', 'Samir, cut the carrots, please.'],
        [0, { options: ['Oui, cheffe. Comment je les coupe ?', 'Oui, cheffe. Où est la viande ?', 'Oui, cheffe. J’aime les carottes.'] }],
        [1, 'En petits dés. Prends la planche verte.', 'In small cubes. Take the green board.'],
        [0, { options: ['En petits dés, d’accord. Combien de kilos ?', 'En gros morceaux, d’accord. Combien de kilos ?', 'En rondelles, d’accord. Combien de kilos ?'], explain: b('« En petits dés » = in small cubes. Repeat, then ask for the quantity.', '« En petits dés » = en petits cubes. Répétez, puis demandez la quantité.') }],
        [1, 'Trois kilos. La rouge, c’est pour la viande.', 'Three kilos. The red one is for meat.'],
        [0, { options: ['Compris, cheffe : la verte pour les légumes.', 'Compris, cheffe : la rouge pour les légumes.', 'Compris, cheffe : une planche pour tout.'] }],
        [1, 'C’est ça. Après, tu laves la planche et le couteau.', 'That’s right. Afterwards, you wash the board and the knife.'],
        [0, 'Oui, cheffe. Tout de suite.', 'Yes, chef. Right away.'],
      ]),
      ord(P.order, 'N’oublie pas de mettre la date sur le bac.', { tr: 'Don’t forget to put the date on the container.' }),
      dict('Je me lave les mains avant de commencer.', { voice: 'f' }),
      say('C’est compris, cheffe : trois kilos, en petits dés.', 'Understood, chef: three kilos, in small cubes.'),
    ],
    [
      b('Lave ! (said) = Laver (written).', 'Lave ! (à l’oral) = Laver (à l’écrit).'),
      b('Repeat the task and the number: « trois kilos, en petits dés ».', 'Répétez la tâche et le nombre : « trois kilos, en petits dés ».'),
      b('cru = not cooked, cuit = cooked. Look at the date on the label.', 'cru = pas cuit, cuit = passé au four, à la poêle ou à l’eau. Regardez la date sur l’étiquette.'),
    ],
    [['éplucher', b('to peel', 'enlever la peau')], ['une étiquette', b('a label', 'petit papier avec le nom et la date')], ['jeter', b('to throw away', 'mettre à la poubelle')], ['cru', b('raw', 'pas cuit')], ['une planche', b('a cutting board', 'on coupe dessus')]],
  ),

  lesson(C, 3, ['the-rush-of-service', 'le-coup-de-feu'],
    b('The service rush', 'Le coup de feu'),
    b('Follow the orders, answer fast, warn the others and ask for help.', 'Suivre les commandes, répondre vite, prévenir les autres et demander de l’aide.'),
    [b('Understand an order called aloud', 'Comprendre une commande annoncée'), b('Warn the others', 'Prévenir les autres'), b('Say that there is a problem', 'Dire qu’il y a un problème')],
    13,
    [
      card(b('The chef calls the order', 'Le chef annonce'), b('The busiest hour is called **le coup de feu**. When a ticket arrives, the chef calls it. Here, **« Ça marche ! »** means: a new order, start! In everyday life, it means « OK ». You answer loudly: **« Oui, chef ! »**', 'L’heure la plus chargée s’appelle **le coup de feu**. Quand un ticket arrive, le chef l’annonce. Ici, **« Ça marche ! »** veut dire : nouvelle commande, on commence ! Dans la vie de tous les jours, cela veut dire « d’accord ». Vous répondez fort : **« Oui, chef ! »**'), {
        ex: [
          ['Ça marche, table quatre !', 'New order, table four!'],
          ['Deux poulets et une soupe !', 'Two chickens and a soup!'],
          ['Envoyez la table quatre !', 'Send out table four!'],
        ],
      }),
      pairs(b('Match what people shout with its meaning.', 'Associez ce que l’on crie à son sens.'), [
        ['Chaud devant !', b('let me pass, this is hot', 'laissez passer, c’est chaud')],
        ['Derrière !', b('I am behind you', 'je suis dans ton dos')],
        ['Ça marche, table deux !', b('here is a new order', 'voilà une nouvelle commande')],
        ['Envoyez !', b('the plates can go', 'les assiettes peuvent partir')],
        ['Dans deux minutes !', b('it is almost ready', 'c’est presque prêt')],
      ]),
      hear('Ça marche, table six ! Une soupe, deux steaks et un poisson. Les steaks : un saignant, un bien cuit. Le poisson, sans sauce. C’est bon pour tout le monde ?', b('How must the fish be served?', 'Comment faut-il servir le poisson ?'), [
        b('Without sauce', 'Sans sauce'),
        b('Well done', 'Bien cuit'),
        b('Rare', 'Saignant'),
        b('With a soup', 'Avec une soupe'),
      ], { voice: 'm2', explain: b('« Saignant » and « bien cuit » are for the two steaks.', '« Saignant » et « bien cuit », c’est pour les deux steaks.') }),
      doc({ look: 'receipt', title: b('A ticket', 'Un ticket'), text: 'TABLE 12\n20 h 15\n\n2 | soupe du jour\n1 | salade SANS FROMAGE\n\n2 | poulet, riz\n1 | poisson SANS SEL' },
        b('What must you not put on the fish?', 'Qu’est-ce qu’il ne faut pas mettre sur le poisson ?'), [
          b('Salt', 'Du sel'), b('Cheese', 'Du fromage'), b('Rice', 'Du riz'), b('Sauce', 'De la sauce'),
        ], { explain: b('« Sans » = without. No cheese in the salad, no salt on the fish.', '« Sans » = pas de. Pas de fromage dans la salade, pas de sel sur le poisson.') }),
      card(b('Short sentences for a fast hour', 'Des phrases courtes pour aller vite'), b('Nobody has time for a long explanation. One fact is enough.', 'Personne n’a le temps d’écouter une longue explication. Une information suffit.'), {
        ex: [
          ['C’est prêt dans deux minutes.', 'It will be ready in two minutes.'],
          ['Il manque une assiette.', 'One plate is missing.'],
          ['Il n’y a plus de riz.', 'There is no rice left.'],
          ['J’ai besoin d’aide à la plonge.', 'I need help with the washing-up.'],
        ],
      }),
      gap(P.completeText, 'Chef, il n’y a ___ de riz. J’ai ___ de dix minutes. Est-ce que quelqu’un ___ m’aider ?', ['plus', 'besoin', 'peut'], {
        choices: [['plus', 'aussi', 'très'], ['besoin', 'envie', 'faim'], ['peut', 'peux', 'peuvent']],
        tr: 'Chef, there is no rice left. I need ten minutes. Can someone help me?',
      }),
      hear('Attention, table neuf : la dame est allergique aux noix. Pas de noix dans la salade et pas de pain aux noix. Prépare son assiette à part, avec un couteau propre, s’il te plaît. C’est très sérieux.', b('What is the problem?', 'Quel est le problème ?'), [
        b('A guest cannot eat walnuts', 'Une cliente ne peut pas manger de noix'),
        b('A guest wants more walnuts', 'Une cliente veut encore des noix'),
        b('There is no salad left', 'Il n’y a plus de salade'),
        b('The plate is not clean', 'L’assiette n’est pas propre'),
      ], { voice: 'f', explain: b('« À part » = separately, far from the others. « Noix » on its own means walnuts: for all nuts, menus say « fruits à coque ». With an allergy, always ask if you are not sure.', '« À part » = séparément, loin des autres. « Noix », sans autre mot, est le nom d’un seul fruit : pour les noix, les noisettes et les amandes, la carte dit « fruits à coque ». Pour une allergie, demandez toujours si vous n’êtes pas sûr.') }),
      tip(b('A problem? Say it at once', 'Un problème ? Dites-le tout de suite'), b('A cut, a burn, water on the floor: do not hide it. You are right to say it: it protects everybody. For a burn, keep the skin under cool running water, not icy, for at least ten minutes. If it is serious or if you are not sure, call 15.', 'Une coupure, une brûlure, de l’eau par terre : ne le cachez pas. Vous avez raison de le dire : cela protège tout le monde. Pour une brûlure, laissez la peau sous l’eau fraîche, mais pas glacée, pendant au moins dix minutes. Si c’est grave ou si vous n’êtes pas sûr, appelez le 15.'), {
        ex: [
          ['Je me suis coupé le doigt.', 'I have cut my finger.'],
          ['Je me suis brûlé la main.', 'I have burnt my hand.'],
          ['Attention, le sol est mouillé !', 'Careful, the floor is wet!'],
        ],
      }),
      dlg(b('Half past eight', 'Vingt heures trente'), b('The restaurant is full.', 'Le restaurant est plein.'), [['Rosa', 'f'], ['Le chef', 'm2']], [
        [1, 'Rosa, le poisson de la table huit, c’est prêt ?', 'Rosa, the fish for table eight, is it ready?'],
        [0, { options: ['Dans trois minutes, chef !', 'Il y a trois minutes, chef !', 'À trois heures, chef !'], explain: b('« Dans trois minutes » = three minutes from now. « Il y a trois minutes » = three minutes ago.', '« Dans trois minutes » : bientôt. « Il y a trois minutes » : avant, dans le passé.') }],
        [1, 'D’accord. Et la soupe ?', 'All right. And the soup?'],
        [0, { options: ['Elle est prête. Mais il n’y a plus de pain, chef.', 'Il est prêt. Mais il n’y a plus de pain, chef.', 'Elle est en retard, mais le pain est très bon, chef.'] }],
        [1, 'Samir, apporte du pain ! Ça va, Rosa ?', 'Samir, bring some bread! Are you all right, Rosa?'],
        [0, 'Non, chef. Je me suis brûlé la main.', 'No, chef. I have burnt my hand.'],
        [1, 'Mets ta main sous l’eau, tout de suite, pendant vingt minutes. Samir prend ta place.', 'Put your hand under running water, right now, for twenty minutes. Samir will take your place.'],
        [0, { options: ['D’accord, chef. J’y vais.', 'D’accord, chef. Je finis d’abord.', 'D’accord, chef. Je bois de l’eau.'] }],
      ]),
      sort(b('What are you doing?', 'Que faites-vous ?'), [b('I warn', 'je préviens'), b('I ask for help', 'je demande de l’aide'), b('I say yes', 'je dis oui')], [
        ['Chaud devant !', 0],
        ['Tu peux m’aider, s’il te plaît ?', 1],
        ['Oui, chef, tout de suite !', 2],
        ['Attention, le sol est mouillé !', 0],
        ['J’ai besoin de quelqu’un à la plonge.', 1],
        ['C’est compris, table quatre.', 2],
      ]),
      say('Chaud devant ! Je passe derrière toi.', 'Hot, coming through! I’m passing behind you.'),
    ],
    [
      b('« Ça marche ! » = a new order. « Envoyez ! » = the plates go.', '« Ça marche ! » = nouvelle commande. « Envoyez ! » = les assiettes partent.'),
      b('« Il n’y a plus de… », « il manque… », « dans deux minutes »: one fact is enough.', '« Il n’y a plus de… », « il manque… », « dans deux minutes » : une information suffit.'),
      b('An allergy, a cut, a burn: say it at once.', 'Une allergie, une coupure, une brûlure : dites-le tout de suite.'),
    ],
    [['le coup de feu', b('the service rush', 'l’heure où il y a beaucoup de clients')], ['une commande', b('an order', 'ce que le client demande')], ['à part', b('separately', 'pas avec les autres')], ['mouillé', b('wet', 'avec de l’eau dessus')], ['se brûler', b('to burn oneself', 'se faire mal avec quelque chose de très chaud')]],
  ),
];

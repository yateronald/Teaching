import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Homes, doors, walls, roofs and windows pack everyday French with vivid imagery—whether welcoming friends (se sentir chez soi), closing off options (fermer la porte à), walking out (prendre la porte), staying cooped up (entre quatre murs) or throwing money away (jeter l’argent par les fenêtres). Master fifteen A2 expressions around home and architecture.',
    'Maisons, portes, murs, fenêtres et toits peuplent le français courant : se sentir chez soi, fermer la porte à, prendre la porte, rester entre quatre murs ou jeter l’argent par les fenêtres. Maîtrisez quinze expressions A2 vivantes pour l’accueil, les choix et la vie quotidienne.',
  ),
  outcomes: [
    b('Express comfort, secrecy and fresh starts with chez soi, fait maison, maison nette and quatre murs', 'Parler d’accueil et de vie chez soi avec se sentir chez soi, fait maison et entre quatre murs'),
    b('Use door idioms accurately: frapper à la bonne porte, ouvrir/fermer la porte à, prendre la porte', 'Maîtriser les nuances des portes : frapper à la bonne porte, ouvrir/fermer la porte à, prendre la porte'),
    b('Avoid confusing prendre la porte (walk out) with montrer la porte (kick someone out)', 'Ne pas confondre prendre la porte (partir) et montrer la porte (chasser quelqu’un)'),
    b('Write an A2 story or note weaving home, door and roof idioms naturally', 'Rédiger un récit ou message A2 intégrant naturellement ces images de maison'),
  ],
};

const C = 'ex2-home-doors-walls';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['welcome-home-and-four-walls', 'chez-soi-et-quatre-murs'],
    b('Home comfort, four walls & listening ears', 'Chez soi, quatre murs et oreilles indiscrètes'),
    b('Make guests feel at home, talk about homemade dishes, fresh starts and staying cooped up.', 'Mettre à l’aise avec se sentir chez soi, parler du fait maison, de maison nette et des quatre murs.'),
    [
      b('Welcome guests warmly with se sentir chez soi / Fais comme chez toi !', 'Accueillir avec chaleur grâce à se sentir chez soi et Fais comme chez toi'),
      b('Use fait maison, faire maison nette, entre quatre murs and les murs ont des oreilles', 'Employer fait maison, faire maison nette, entre quatre murs et les murs ont des oreilles'),
      b('Adjust reflexive pronouns inside se sentir chez soi (moi, toi, soi, nous, vous)', 'Accorder le pronom réfléchi et chez soi selon la personne'),
    ],
    13,
    [
      card(
        b('Five everyday idioms about home & walls', 'Cinq expressions autour de la maison et des murs'),
        b(
          'Home words express warmth, privacy and renewal: **se sentir chez soi** (to feel at home — notice *chez moi, chez toi, chez soi*), **fait maison** (homemade, never *fait à la maison* on menus!), **faire maison nette** (to make a clean sweep / start completely fresh), **rester entre quatre murs** (to stay cooped up indoors), and **les murs ont des oreilles** (walls have ears — careful who can hear!).',
          'L’univers de la maison traduit l’hospitalité, l’intimité et le renouveau : **se sentir chez soi** (*chez moi, chez toi, chez nous*), **fait maison** (cuisiné sur place), **faire maison nette** (repartir sur des bases saines en nettoyant ou réorganisant tout), **rester entre quatre murs** (rester enfermé chez soi) et **les murs ont des oreilles** (attention aux oreilles indiscrètes !).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['se sentir chez soi', b('to feel at home', 'être parfaitement à l’aise')],
              ['fait maison', b('homemade / made in-house', 'préparé artisanalement sur place')],
              ['faire maison nette', b('to make a clean sweep', 'repartir à neuf après tri ou ménage')],
              ['rester entre quatre murs', b('to stay cooped up indoors', 'rester enfermé à l’intérieur')],
              ['les murs ont des oreilles', b('walls have ears', 'quelqu’un risque d’entendre')],
            ],
          },
          ex: [
            ['Entre et assieds-toi : fais comme chez toi !', 'Come in and sit down: make yourself at home!'],
            ['Tout est fait maison dans ce petit bistrot.', 'Everything is homemade in this little bistro.'],
            ['Chut ! Parle moins fort, les murs ont des oreilles ici.', 'Shh! Speak quieter, walls have ears here.'],
          ],
        },
      ),
      culture(
        b('« Fait maison » on French restaurant menus', 'Le label « fait maison » au restaurant'),
        b(
          'In France, restaurants proudly print **fait maison** (or show a tiny saucepan-and-roof logo) to certify dishes were cooked from raw ingredients on site, not reheated from industrial packs. Also, when welcoming a guest, say **« Faites comme chez vous ! »** (*vous*) or **« Fais comme chez toi ! »** (*tu*).',
          'En France, la mention **fait maison** sur une carte garantit un plat cuisiné sur place à partir de produits bruts. Et pour mettre un invité à l’aise à son arrivée, on dit spontanément **« Fais comme chez toi ! »** ou **« Faites comme chez vous ! »**.',
        ),
      ),
      flash(
        b('Home & wall expressions', 'Maison et murs'),
        [
          ['se sentir chez soi', b('to feel at home', 'se sentir très à l’aise')],
          ['fait maison', b('homemade', 'préparé sur place')],
          ['faire maison nette', b('to make a clean sweep', 'tout ranger ou recommencer à neuf')],
          ['entre quatre murs', b('cooped up indoors', 'enfermé chez soi')],
          ['les murs ont des oreilles', b('walls have ears', 'prudence, on peut nous entendre')],
        ],
      ),
      mc(
        P.best,
        [
          'les murs ont des oreilles',
          'les murs sont faits maison',
          'les murs font maison nette',
          'on est entre quatre portes',
        ],
        {
          fr: 'Au bureau, évite de raconter ce secret dans le couloir : ___ !',
          explain: b('When someone might overhear a private conversation, warn them with les murs ont des oreilles.', 'Pour avertir qu’une personne risque d’écouter, on dit les murs ont des oreilles.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je me sens chez moi ici.', b('I feel right at home here.', 'Je suis très à l’aise ici.')],
          ['Ce gâteau est fait maison.', b('This cake is homemade.', 'Il a été préparé sur place.')],
          ['Nous faisons maison nette.', b('We are making a clean sweep.', 'Nous repartons de zéro en rangeant tout.')],
          ['Tu restes entre quatre murs.', b('You stay cooped up indoors.', 'Tu ne sors pas de chez toi.')],
          ['Les murs ont des oreilles.', b('Walls have ears.', 'Quelqu’un pourrait entendre.')],
        ],
      ),
      gap(
        P.complete,
        'Arrête de rester entre quatre ___ tout le week-end ! Viens dîner : tout est fait ___ et tu te sentiras ___ toi.',
        [['murs'], ['maison'], ['chez']],
        {
          choices: [
            ['murs', 'portes', 'toits'],
            ['maison', 'table', 'salon'],
            ['chez', 'dans', 'sur'],
          ],
          explain: b('Entre quatre murs = indoors; fait maison = homemade; chez toi = at home (matching tu).', 'Entre quatre murs, fait maison et chez toi (accordé avec tu).'),
        },
      ),
      ord(
        P.order,
        'Entrez donc et faites comme chez vous dans le salon !',
        {
          tr: b('Please come in and make yourselves at home in the living room!', 'Entrez donc et faites comme chez vous dans le salon !'),
          extra: ['murs'],
          explain: b('Imperative vous (Entrez, faites) pairs with chez vous.', 'L’impératif à la forme vous s’accorde avec chez vous.'),
        },
      ),
      dlg(
        b('Visiting a friend after a long winter indoors', 'Rendre visite après un long hiver'),
        b('You visit your neighbour Karim, who has barely left his flat all week.', 'Vous passez chez votre voisin Karim, resté enfermé toute la semaine.'),
        [['Vous', 'f'], ['Karim', 'm']],
        [
          [0, 'Salut Karim ! Je t’apporte une tarte aux poires ! Tu es resté enfermé toute la semaine ?', 'Hi Karim! I brought you a pear tart! Have you stayed shut in all week?'],
          [1, {
            options: [
              'Oui, j’étais entre quatre murs avec mes révisions… Oh, ta tarte est faite maison ? Merci !',
              'Oui, j’étais fait maison entre quatre fenêtres.',
              'Non, les murs ont des tartes !',
            ],
            explain: b('Entre quatre murs (stuck indoors) + faite maison (feminine agreement with tarte) works cleanly.', '« Entre quatre murs » et « faite maison » (accordé avec tarte) sont parfaits.'),
          }],
          [0, 'Oui, faite maison ! Et j’ai fait le grand ménage chez moi ce matin pour repartir à neuf.', 'Yes, homemade! And I did a big clean at my place this morning to start fresh.'],
          [1, {
            options: [
              'Bravo, tu as fait maison nette ! Assieds-toi et fais comme chez toi, je prépare du thé.',
              'Bravo, les murs ont des oreilles pour le thé !',
              'Oui, reste entre quatre toits !',
            ],
            explain: b('Tu as fait maison nette + fais comme chez toi welcomes the visitor warmly.', '« Tu as fait maison nette » et « fais comme chez toi » poursuivent l’échange avec naturel.'),
          }],
        ],
      ),
    ],
    [
      b('Adjust « chez » to match the subject: je me sens chez moi, tu te sens chez toi, ils se sentent chez eux.', 'Accordez le pronom : je me sens chez moi, tu te sens chez toi, vous vous sentez chez vous.'),
      b('Fait maison = homemade (agrees in gender/number if adjective: une tarte faite maison).', 'Fait maison signifie cuisiné sur place (une tarte faite maison).'),
      b('Entre quatre murs = cooped up indoors; les murs ont des oreilles = careful, someone might hear.', 'Entre quatre murs = enfermé ; les murs ont des oreilles = attention aux indiscrétions.'),
    ],
    [
      ['se sentir chez soi', b('to feel at home', 'se sentir parfaitement à l’aise')],
      ['fait maison', b('homemade', 'préparé sur place')],
      ['faire maison nette', b('to make a clean sweep', 'tout nettoyer et repartir à neuf')],
      ['entre quatre murs', b('cooped up indoors', 'enfermé chez soi')],
      ['les murs ont des oreilles', b('walls have ears', 'quelqu’un peut écouter')],
    ],
  ),

  lesson(
    C,
    2,
    ['doors-opportunity-and-exits', 'portes-ouvertures-et-departs'],
    b('Opening, closing & walking out of doors', 'Ouvrir, fermer et prendre la porte'),
    b('Ask the right person, open opportunities, rule options out and talk about abrupt exits with door idioms.', 'Trouver le bon interlocuteur, ouvrir ou fermer des pistes et parler d’un départ brusque.'),
    [
      b('Use frapper à la bonne porte, ouvrir la porte à and fermer la porte à', 'Employer frapper à la bonne porte, ouvrir la porte à et fermer la porte à'),
      b('Contrast prendre la porte (walk out) with montrer / mettre à la porte (show someone out)', 'Distinguer prendre la porte (partir) et montrer / mettre à la porte (renvoyer)'),
      b('Choose the exact verb with porte for professional and social situations', 'Choisir le bon verbe avec porte selon la situation'),
    ],
    13,
    [
      card(
        b('Five vivid idioms with « la porte »', 'Cinq expressions imagées avec « la porte »'),
        b(
          'In French, a door stands for access, opportunity or rejection: **frapper à la bonne porte** (to go to the right person / office for help), **ouvrir la porte à** (to open the door to / make something possible), **fermer la porte à** (to rule out / refuse an option completely), **prendre la porte** (to storm out or leave abruptly), and **montrer la porte à quelqu’un** (to tell someone to leave).',
          'En français, la porte symbolise l’accès, l’ouverture ou le refus : **frapper à la bonne porte** (s’adresser à la bonne personne), **ouvrir la porte à** (rendre possible), **fermer la porte à** (refuser catégoriquement une option), **prendre la porte** (sortir brusquement) et **montrer la porte à quelqu’un** (inviter quelqu’un à partir).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['frapper à la bonne porte', b('to come to the right place / person', 's’adresser au bon interlocuteur')],
              ['ouvrir la porte à', b('to open the door to (a possibility)', 'rendre possible, faciliter')],
              ['fermer la porte à', b('to shut the door on / rule out', 'exclure totalement une option')],
              ['prendre la porte', b('to walk out / leave abruptly', 'partir brusquement par colère ou lassitude')],
              ['montrer la porte à', b('to show someone the door', 'demander à quelqu’un de sortir')],
            ],
          },
          ex: [
            ['Vous voulez un stage en cuisine ? Vous frappez à la bonne porte !', 'Looking for a kitchen internship? You came to the right place!'],
            ['Ce diplôme ouvre la porte à de nombreux métiers.', 'This degree opens the door to many careers.'],
            ['Après cette dispute, il a pris la porte sans dire au revoir.', 'After that argument, he walked out without saying goodbye.'],
          ],
        },
      ),
      trap(
        b('Prendre la porte vs mettre quelqu’un à la porte', 'Qui agit ? Prendre la porte ou mettre à la porte ?'),
        b(
          'Do not mix up the actor: **prendre la porte** means *you decide to leave* (walk out in a huff, or quit); **montrer la porte à quelqu’un** / **mettre quelqu’un à la porte** means *someone else forces or tells you to leave* (kick out or fire).',
          'Ne confondez pas le sujet : **prendre la porte**, c’est *partir soi-même brusquement* ; **montrer la porte à quelqu’un** ou **mettre quelqu’un à la porte**, c’est *renvoyer quelqu’un* ou l’obliger à sortir !',
        ),
      ),
      flash(
        b('Door idioms', 'Les expressions avec « porte »'),
        [
          ['frapper à la bonne porte', b('to come to the right person', 's’adresser à la personne compétente')],
          ['ouvrir la porte à', b('to open the door to', 'donner accès à une chance')],
          ['fermer la porte à', b('to shut the door on', 'écarter définitivement')],
          ['prendre la porte', b('to walk out / storm out', 'partir brusquement')],
          ['montrer la porte à', b('to show someone the door', 'demander de sortir')],
        ],
      ),
      mc(
        P.best,
        [
          'frappes à la bonne porte',
          'prends la bonne porte',
          'fermes la bonne porte',
          'montres la porte',
        ],
        {
          fr: 'Tu cherches un bon professeur de guitare ? Tu ___ : mon voisin enseigne depuis dix ans !',
          explain: b('Coming to the right source or person is frapper à la bonne porte.', 'Pour dire qu’on s’adresse au bon endroit, on dit frapper à la bonne porte.'),
        },
      ),
      sort(
        b('Sort into Welcoming / opportunity or Rejection / angry exit.', 'Classez : ouverture / aide ou rejet / départ tendu.'),
        [b('Welcoming / opportunity', 'Ouverture / bonne adresse'), b('Rejection / angry exit', 'Refus / départ tendu')],
        [
          ['Ce stage ouvre la porte à un premier emploi.', 0],
          ['Le directeur ne veut même pas discuter : il ferme la porte à toute négociation.', 1],
          ['Pour ce dossier, vous frappez à la bonne porte !', 0],
          ['Énervé par la remarque, Paul a pris la porte aussitôt.', 1],
          ['Le gérant lui a montré la porte après l’incident.', 1],
        ],
      ),
      gap(
        P.complete,
        'Ce projet ___ la porte à de nouveaux partenariats : n’y ___ pas la porte tout de suite ! Si on écoute chacun, personne ne ___ la porte en colère.',
        [['ouvre'], ['ferme'], ['prendra']],
        {
          choices: [
            ['ouvre', 'prend', 'montre'],
            ['ferme', 'frappe', 'reste'],
            ['prendra', 'frappera', 'donnera'],
          ],
          explain: b('Ouvre la porte à = opens up; fermer la porte = rule out; prendre la porte = walk out angrily.', 'Ouvrir la porte à de nouveaux partenariats, ne pas fermer la porte, éviter que quelqu’un prenne la porte.'),
        },
      ),
      ord(
        P.order,
        'Vous frappez à la bonne porte pour trouver un appartement ici.',
        {
          tr: b('You have come to the right place to find an apartment here.', 'Vous frappez à la bonne porte pour trouver un appartement ici.'),
          extra: ['murs'],
          explain: b('Frapper à la bonne porte + pour + infinitive explains why this person can help.', 'Frapper à la bonne porte suivi de « pour + infinitif » répond à une demande d’aide.'),
        },
      ),
      dlg(
        b('At a career advice office', 'À l’espace conseil emploi'),
        b('You ask an adviser, Nadia, whether learning French helps with international work.', 'Vous demandez conseil à Nadia sur votre projet professionnel.'),
        [['Vous', 'm'], ['Nadia', 'f']],
        [
          [0, 'Bonjour Nadia, je voudrais travailler au Canada ou en Suisse. Est-ce que je suis au bon endroit pour des conseils ?', 'Hello Nadia, I would like to work in Canada or Switzerland. Am I in the right place for advice?'],
          [1, {
            options: [
              'Oui, vous frappez à la bonne porte ! Parler français ouvre la porte à beaucoup de postes là-bas.',
              'Oui, vous prenez la porte de la Suisse !',
              'Non, vous montrez la porte au Canada !',
            ],
            explain: b('Frapper à la bonne porte (right place) + ouvrir la porte à (create opportunities) fits naturally.', '« Vous frappez à la bonne porte » et « ouvre la porte à » valorisent votre projet.'),
          }],
          [0, 'Et si je n’ai pas encore le niveau B2 cette année, c’est impossible ?', 'And if I do not reach B2 yet this year, is it impossible?'],
          [1, {
            options: [
              'Non, ne fermez pas la porte à une formation courte dès cet automne !',
              'Oui, prenez la porte tout de suite !',
              'Bien sûr, restez entre quatre portes !',
            ],
            explain: b('Ne fermez pas la porte à urges keeping an option open.', '« Ne fermez pas la porte à… » encourage à garder cette piste ouverte.'),
          }],
        ],
      ),
    ],
    [
      b('Frapper à la bonne porte = ask the right person; ouvrir/fermer la porte à = make possible / rule out.', 'Frapper à la bonne porte = trouver le bon interlocuteur ; ouvrir/fermer la porte à = permettre ou exclure.'),
      b('Prendre la porte = walk out yourself; montrer / mettre à la porte = kick someone out.', 'Prendre la porte = partir soi-même ; montrer la porte = faire sortir quelqu’un.'),
      b('Always use à (not de) after ouvrir la porte, fermer la porte and frapper.', 'Gardez la préposition à : ouvrir la porte à, fermer la porte à, frapper à la bonne porte.'),
    ],
    [
      ['frapper à la bonne porte', b('to go to the right person', 's’adresser au bon endroit')],
      ['ouvrir la porte à', b('to open the door to', 'rendre possible')],
      ['fermer la porte à', b('to close the door on', 'exclure une option')],
      ['prendre la porte', b('to walk out abruptly', 'partir brusquement')],
      ['montrer la porte à', b('to show the door to', 'chasser quelqu’un')],
    ],
  ),

  lesson(
    C,
    3,
    ['windows-roofs-and-rooms-idioms', 'fenetres-toits-et-pierre-en-images'],
    b('Windows, roofs & keys: housewarming to secrets', 'Fenêtres, toits et clés : de la crémaillère aux secrets'),
    b('Talk about wasting money, shutting down, broadcasting news and housewarming parties.', 'Parler de gaspillage, de fermeture, de rumeurs publiques et de crémaillère.'),
    [
      b('Use jeter l’argent par les fenêtres, mettre la clé sous la porte and crier sur tous les toits', 'Employer jeter l’argent par les fenêtres, mettre la clé sous la porte et crier sur tous les toits'),
      b('Celebrate moving in with pendre la crémaillère and distinguish être à la porte', 'Inviter à pendre la crémaillère et comprendre être à la porte'),
      b('Write an A2 story or note using home, door and roof idioms', 'Rédiger un court texte A2 combinant expressions de la maison, des portes et des toits'),
    ],
    13,
    [
      card(
        b('Keys, windows, roofs & housewarmings', 'Clés, fenêtres, toits et crémaillère'),
        b(
          'Finish your home idiom set with five classic French expressions: **jeter l’argent par les fenêtres** (to throw money out the window / waste money), **mettre la clé sous la porte** (to shut down / go out of business), **crier quelque chose sur tous les toits** (to shout something from the rooftops / tell everyone), **se retrouver à la porte** (to be locked out or evicted/fired), and **pendre la crémaillère** (to throw a housewarming party!).',
          'Terminez ce tour de la maison avec cinq expressions très vivantes : **jeter l’argent par les fenêtres** (gaspiller son argent), **mettre la clé sous la porte** (fermer définitivement une boutique ou entreprise), **crier quelque chose sur tous les toits** (répandre une nouvelle partout), **être / se retrouver à la porte** (dehors sans clé, ou renvoyé) et **pendre la crémaillère** (fêter son emménagement).',
        ),
        {
          ex: [
            ['Acheter trois cafés par jour, c’est jeter l’argent par les fenêtres !', 'Buying three coffees a day is throwing money out the window!'],
            ['Après trente ans, la vieille librairie a mis la clé sous la porte.', 'After thirty years, the old bookshop closed down for good.'],
            ['Samedi soir, nous pendons la crémaillère dans notre nouvel appartement !', 'Saturday night we are throwing a housewarming party in our new apartment!'],
          ],
        },
      ),
      tip(
        b('Why « pendre la crémaillère »?', 'Pourquoi dit-on « pendre la crémaillère » ?'),
        b(
          'Long ago, a *crémaillère* was the notched iron hook inside a fireplace used to hang the cooking pot—and hanging it up was the very last step before inviting friends over to eat! Today, **pendre la crémaillère** simply means hosting a **housewarming party**.',
          'Autrefois, la *crémaillère* était la tige de fer accrochée dans la cheminée pour suspendre la marmite : on l’installait en dernier avant d’inviter ses amis à dîner ! Aujourd’hui, **pendre la crémaillère** signifie fêter son nouveau logement.',
        ),
      ),
      mc(
        P.best,
        [
          'sur tous les toits',
          'par les fenêtres',
          'sous la porte',
          'entre quatre murs',
        ],
        {
          fr: 'C’est un secret pour l’instant : s’il te plaît, ne va pas le crier ___ !',
          explain: b('Broadcasting a secret everywhere is crier sur tous les toits.', 'Pour dire qu’on répète une nouvelle à tout le monde, on dit crier sur tous les toits.'),
        },
      ),
      pairs(
        P.match,
        [
          ['jeter l’argent par les fenêtres', b('to waste money recklessly', 'gaspiller son argent')],
          ['mettre la clé sous la porte', b('to close down / go bust', 'fermer définitivement')],
          ['crier sur tous les toits', b('to tell everyone publicly', 'répandre partout')],
          ['pendre la crémaillère', b('to throw a housewarming party', 'fêter son emménagement')],
          ['être à la porte', b('to be locked out / shown out', 'être dehors sans pouvoir entrer')],
        ],
      ),
      gap(
        P.complete,
        'J’ai oublié mes clés : je suis à la ___ ! En plus, la boutique d’en face a mis la ___ sous la porte. Heureusement, demain nous pendons la ___ chez Paul !',
        [['porte'], ['clé'], ['crémaillère']],
        {
          choices: [
            ['porte', 'fenêtre', 'toit'],
            ['clé', 'tarte', 'veste'],
            ['crémaillère', 'peinture', 'valise'],
          ],
          explain: b('À la porte = locked out; mettre la clé sous la porte = closed down; pendre la crémaillère = housewarming.', 'Être à la porte, mettre la clé sous la porte et pendre la crémaillère.'),
        },
      ),
      ord(
        P.order,
        'Nous pendons la crémaillère samedi soir dans notre nouveau logement !',
        {
          tr: b('We are having a housewarming party Saturday night in our new place!', 'Nous pendons la crémaillère samedi soir dans notre nouveau logement !'),
          extra: ['fenêtres'],
          explain: b('Pendre agrees with nous -> pendons la crémaillère.', 'Avec nous : nous pendons la crémaillère.'),
        },
      ),
      dlg(
        b('Inviting a friend to your new apartment', 'Inviter une amie dans son nouvel appartement'),
        b('You invite Emma over after finally moving into a sunny flat.', 'Vous invitez Emma après votre déménagement dans un logement lumineux.'),
        [['Vous', 'm'], ['Emma', 'f']],
        [
          [0, 'Salut Emma ! Tu viens samedi soir ? On pend la crémaillère avec quelques voisins !', 'Hi Emma! Are you coming Saturday night? We are having a housewarming with a few neighbours!'],
          [1, {
            options: [
              'Avec grand plaisir ! Mais ne le crie pas sur tous les toits si ton salon est encore petit !',
              'Oui, je mets la clé sous ta fenêtre !',
              'Non, tu jettes les voisins par la porte !',
            ],
            explain: b('Ne le crie pas sur tous les toits teases playfully about keeping the guest list small.', '« Ne le crie pas sur tous les toits » plaisante gentiment sur la taille du salon.'),
          }],
          [0, 'T’inquiète pas, il y aura juste six personnes, et tout sera fait maison !', 'Do not worry, just six people, and everything will be homemade!'],
          [1, {
            options: [
              'Super, j’arrive à l’heure et je suis sûre qu’on va se sentir chez nous !',
              'Super, on restera à la porte sous les toits !',
              'Dommage, tu jettes la cuisine par les fenêtres.',
            ],
            explain: b('On va se sentir chez nous warmly echoes the welcoming tone.', '« On va se sentir chez nous » répond parfaitement à l’invitation chaleureuse.'),
          }],
        ],
      ),
      write(
        b('Write an A2 housewarming invitation', 'Écrire une invitation de crémaillère A2'),
        b('Write an enthusiastic invitation note (40–70 words) to friends using at least three expressions from this course: invite them to your housewarming (pendre la crémaillère), promise homemade snacks (fait maison) so they feel at home (se sentir chez soi), and warn them playfully not to shout it from the rooftops (crier sur tous les toits) or stop by the wrong door (frapper à la bonne porte).', 'Écrivez une invitation chaleureuse (40–70 mots) à des amis avec au moins trois expressions du cours : invitez-les à pendre la crémaillère, promettez des plats faits maison pour qu’ils se sentent chez eux, et ajoutez une petite touche drôle (crier sur tous les toits ou frapper à la bonne porte).'),
        40,
        70,
        [
          b('Invite friends with pendre la crémaillère', 'Inviter pour pendre la crémaillère'),
          b('Promise fait maison or se sentir chez soi', 'Promettre du fait maison ou qu’ils se sentiront chez eux'),
          b('Use a third home/door/roof idiom accurately', 'Utiliser une troisième expression de porte ou de toit avec justesse'),
        ],
        'Coucou tout le monde !\n\nSamedi à 19 h, nous pendons enfin la crémaillère dans notre nouvel appartement ! Venez dîner : tout sera fait maison et vous allez vous sentir chez vous. Attention, c’est au troisième étage à gauche pour frapper à la bonne porte ! Et ne le criez pas sur tous les toits !',
      ),
    ],
    [
      b('Jeter l’argent par les fenêtres = waste money; mettre la clé sous la porte = shut down permanently.', 'Jeter l’argent par les fenêtres = gaspiller ; mettre la clé sous la porte = fermer boutique.'),
      b('Crier sur tous les toits = tell everyone publicly; pendre la crémaillère = host a housewarming.', 'Crier sur tous les toits = diffuser partout ; pendre la crémaillère = fêter son emménagement.'),
      b('Être à la porte means locked out or fired/evicted.', 'Être à la porte veut dire rester dehors ou être renvoyé.'),
    ],
    [
      ['jeter l’argent par les fenêtres', b('to throw money away', 'gaspiller sans compter')],
      ['mettre la clé sous la porte', b('to close down / go bust', 'cesser son activité')],
      ['crier sur tous les toits', b('to shout from the rooftops', 'dire à tout le monde')],
      ['pendre la crémaillère', b('to throw a housewarming', 'fêter son nouveau logement')],
    ],
  ),
];

export default lessons;

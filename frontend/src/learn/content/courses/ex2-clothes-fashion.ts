import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French fashion lives inside everyday idioms! From clothes that fit like a glove (aller comme un gant) and dressing to the nines (être tiré à quatre épingles) to switching sides (retourner sa veste), tightening budgets (se serrer la ceinture) and handling someone with kid gloves (prendre des gants), master fifteen colourful A2 expressions.',
    'La mode irrigue le français quotidien ! D’un manteau qui va comme un gant à quelqu’un tiré à quatre épingles, en passant par retourner sa veste, se serrer la ceinture ou prendre des gants, maîtrisez quinze expressions imagées A2 autour du vêtement et de l’allure.',
  ),
  outcomes: [
    b('Compliment fit and style with aller comme un gant, être tiré à quatre épingles and sur son trente-et-un', 'Complimenter une tenue avec aller comme un gant, être tiré à quatre épingles et sur son trente-et-un'),
    b('Understand figurative idioms for behaviour like retourner sa veste and prendre des gants', 'Comprendre les images comportementales : retourner sa veste, prendre des gants, se serrer la ceinture'),
    b('Decode playful double meanings like avoir un bouton, ne pas faire dans la dentelle and cousu de fil blanc', 'Décoder les expressions imagées courantes : ne pas faire dans la dentelle, cousu de fil blanc'),
    b('Write a lively A2 message describing an outfit, a party and someone’s style', 'Rédiger un message A2 vivant décrivant tenue, élégance et style'),
  ],
};

const C = 'ex2-clothes-fashion';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['fit-style-and-dressing-up', 'allure-coupe-et-elegance'],
    b('Fit, elegance & dressing to the nines', 'Coupe parfaite, style et élégance'),
    b('Compliment how clothes fit and describe someone dressed up smartly with five stylish idioms.', 'Complimenter une coupe parfaite et décrire une tenue très soignée avec cinq expressions imagées.'),
    [
      b('Use aller comme un gant and ça te va à ravir to compliment a fit', 'Employer aller comme un gant et ça te va à ravir pour complimenter une tenue'),
      b('Distinguish être tiré(e) à quatre épingles from être sur son trente-et-un', 'Distinguer être tiré(e) à quatre épingles et être sur son trente-et-un'),
      b('Express bold personal flair with avoir un style fou', 'Parler d’allure marquante avec avoir du style / un style fou'),
    ],
    13,
    [
      card(
        b('Five glowing idioms for fit and elegance', 'Cinq expressions pour saluer allure et tenue'),
        b(
          'In French, great style inspires colourful images: **aller comme un gant** (to fit like a glove—exact size and cut), **être tiré(e) à quatre épingles** (lit. pulled by four pins = impeccably neat and sharp), **être sur son trente-et-un** (dressed to the nines for a big occasion), **avoir un style fou / un chic fou** (to have incredible, unforgettable style), and **ça te va à ravir** (it looks utterly lovely on you).',
          'En français, l’élégance s’exprime en images : **aller comme un gant** (coupe parfaite), **être tiré(e) à quatre épingles** (tenue irréprochable, sans un pli), **être sur son trente-et-un** (habillé sur son plus beau jour pour une fête), **avoir un style fou** (allure très originale ou brillante) et **ça te va à ravir** (cela te met parfaitement en valeur).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['aller comme un gant', b('to fit like a glove', 'tomber exactement à la bonne taille')],
              ['être tiré(e) à quatre épingles', b('impeccably dressed / sharp', 'vêtu avec un soin extrême')],
              ['être sur son trente-et-un', b('dressed to the nines (for a party)', 'avoir mis sa plus belle tenue de fête')],
              ['avoir un style fou', b('to have amazing / wild style', 'avoir une allure remarquable')],
              ['aller à ravir', b('to suit wonderfully', 'aller magnifiquement à quelqu’un')],
            ],
          },
          ex: [
            ['Essaie cette veste ! Elle te va comme un gant !', 'Try on this jacket! It fits you like a glove!'],
            ['Tout le monde était sur son trente-et-un pour le mariage.', 'Everyone was dressed to the nines for the wedding.'],
            ['Le directeur arrive toujours tiré à quatre épingles.', 'The director always arrives impeccably dressed.'],
          ],
        },
      ),
      culture(
        b('Why « sur son trente-et-un »?', 'D’où vient « être sur son trente-et-un » ?'),
        b(
          'Historians trace **être sur son trente-et-un** either to the 31st day of the month (when soldiers received special rations and dressed up) or to *trentain*, a luxury cloth woven with 3,000 threads. Today, you say it whenever someone dresses up specially for a dinner, gala or New Year’s Eve!',
          'L’expression **être sur son trente-et-un** viendrait du *trentain* (un drap de laine très fin) ou du 31 du mois, jour de revue et de tenue de sortie. Aujourd’hui, on l’emploie pour toute grande occasion : mariage, réveillon ou dîner chic !',
        ),
      ),
      flash(
        b('Style & fit idioms', 'Expressions de mode et d’allure'),
        [
          ['aller comme un gant', b('to fit like a glove', 'être à la taille parfaite')],
          ['être tiré(e) à quatre épingles', b('impeccably neat and smart', 'soigné jusque dans les moindres détails')],
          ['être sur son trente-et-un', b('dressed to the nines', 'habillé pour une grande fête')],
          ['avoir un style fou', b('to have amazing style', 'avoir une allure incroyable')],
          ['aller à ravir', b('to look stunning on', 'convenir à merveille')],
        ],
      ),
      mc(
        P.best,
        [
          'comme un gant',
          'comme un chapeau',
          'comme une écharpe',
          'comme une chaussure',
        ],
        {
          fr: 'Ce pantalon est exactement à ta taille : il te va ___ !',
          explain: b('Perfect fit is always aller comme un gant (never another garment).', 'Pour dire qu’un vêtement est à la taille idéale, on dit toujours aller comme un gant.'),
        },
      ),
      pairs(
        P.match,
        [
          ['aller comme un gant', b('to fit like a glove', 'tomber parfaitement')],
          ['être tiré à quatre épingles', b('to look crisp and spotless', 'être impeccablement soigné')],
          ['être sur son trente-et-un', b('to be dressed up for an occasion', 'porter sa plus belle tenue')],
          ['avoir un style fou', b('to have remarkable flair', 'avoir énormément d’allure')],
          ['aller à ravir', b('to suit wonderfully', 'mettre en valeur')],
        ],
      ),
      gap(
        P.complete,
        'Pour le gala de ce soir, tout le monde est sur son ___-et-un ! Ta robe rouge te ___ à ravir et cette veste lui va comme un ___.',
        [['trente'], ['va'], ['gant']],
        {
          choices: [
            ['trente', 'quarante', 'vingt'],
            ['va', 'met', 'prend'],
            ['gant', 'bouton', 'fil'],
          ],
          explain: b('Sur son trente-et-un = dressed up; te va à ravir = looks lovely on you; comme un gant = fits like a glove.', 'Être sur son trente-et-un, aller à ravir et aller comme un gant.'),
        },
      ),
      ord(
        P.order,
        'Mon frère est toujours tiré à quatre épingles pour ses entretiens.',
        {
          tr: b('My brother is always impeccably dressed for his interviews.', 'Mon frère est toujours tiré à quatre épingles pour ses entretiens.'),
          extra: ['gants'],
          explain: b('Masculine singular subject (Mon frère) -> tiré à quatre épingles.', 'Sujet masculin singulier : tiré à quatre épingles.'),
        },
      ),
      dlg(
        b('Shopping for a wedding outfit', 'Choisir une tenue de mariage'),
        b('You are in a boutique with your friend Zoé trying on outfits for a wedding.', 'Vous faites les boutiques avec votre amie Zoé pour un mariage.'),
        [['Zoé', 'f2'], ['Vous', 'f']],
        [
          [0, 'Alors, tu penses quoi de ce costume bleu marine ?', 'So, what do you think of this navy suit?'],
          [1, {
            options: [
              'Oh là là, il te va comme un gant ! Tu as un style fou dedans !',
              'Il est tiré à quatre pantalons !',
              'Il te va sur son trente-et-un !',
            ],
            explain: b('Aller comme un gant (perfect fit) + avoir un style fou (great style) fits naturally.', '« Il te va comme un gant » et « un style fou » saluent coupe et allure.'),
          }],
          [0, 'Vraiment ? Merci ! Et toi, tu mets ta robe verte pour le dîner ?', 'Really? Thanks! And you, are you wearing your green dress for dinner?'],
          [1, {
            options: [
              'Oui ! Samedi soir, on sera toutes les deux sur notre trente-et-un !',
              'Oui, je serai à quatre gants !',
              'Non, elle va à ravir la veste.',
            ],
            explain: b('Sur notre trente-et-un adapts the possessive to match « toutes les deux ».', 'On accorde le possessif « sur notre trente-et-un » avec « nous ».'),
          }],
        ],
      ),
    ],
    [
      b('Aller comme un gant = fit like a glove (size/cut); aller à ravir = look lovely on someone.', 'Aller comme un gant (coupe exacte) et aller à ravir (très beau sur quelqu’un).'),
      b('Tiré(e) à quatre épingles = spotless neatness; sur son trente-et-un = dressed up for an event.', 'Tiré à quatre épingles = irréprochable ; sur son trente-et-un = tenue de fête.'),
      b('Agree the possessive in sur mon / ton / son / notre trente-et-un.', 'Accordez le possessif : sur mon, ton, son, notre trente-et-un.'),
    ],
    [
      ['aller comme un gant', b('to fit like a glove', 'tomber à la perfection')],
      ['être tiré à quatre épingles', b('dressed impeccably', 'très soigné')],
      ['être sur son trente-et-un', b('dressed to the nines', 'en tenue de fête')],
      ['avoir un style fou', b('to have awesome style', 'avoir beaucoup d’allure')],
    ],
  ),

  lesson(
    C,
    2,
    ['clothes-metaphors-for-behaviour', 'vetements-et-comportements'],
    b('Gloves, belts & coats: idioms about character', 'Gants, ceinture et veste : images de comportement'),
    b('Decode retourner sa veste, prendre des gants, se serrer la ceinture, être dans ses petits souliers and avoir la tête près du bonnet.', 'Comprendre retourner sa veste, prendre des gants, se serrer la ceinture, être dans ses petits souliers et avoir la tête près du bonnet.'),
    [
      b('Describe opportunism, tact and tight budgets with clothing metaphors', 'Exprimer opportunisme, tact et restriction avec des métaphores vestimentaires'),
      b('Read embarrassment and quick tempers in everyday conversation', 'Décrire gêne et caractère vif avec des expressions imagées'),
      b('Use the correct figurative meaning instead of a literal translation', 'Distinguer sens littéral et sens figuré de chaque image'),
    ],
    13,
    [
      card(
        b('What clothes reveal about attitude & moments', 'Des vêtements pour parler de caractère et situations'),
        b(
          'French uses garments to paint behaviour vividly: **retourner sa veste** (to flip-flop / change sides opportunistically), **prendre des gants (avec quelqu’un)** (to handle a delicate topic gently with kid gloves), **se serrer la ceinture** (to tighten one’s belt financially), **être dans ses petits souliers** (to feel awkward, embarrassed or intimidated), and **avoir la tête près du bonnet** (to be quick-tempered / touchy).',
          'Le vestiaire sert aussi à décrire attitudes et humeurs : **retourner sa veste** (changer brusquement de camp par intérêt), **prendre des gants** (parler avec beaucoup de ménagement et de tact), **se serrer la ceinture** (réduire ses dépenses), **être dans ses petits souliers** (se sentir très gêné ou intimidé) et **avoir la tête près du bonnet** (s’emporter vite).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['retourner sa veste', b('to switch sides / flip-flop', 'changer d’avis ou de camp par intérêt')],
              ['prendre des gants', b('to handle delicately / with kid gloves', 'user de tact pour annoncer une critique')],
              ['se serrer la ceinture', b('to tighten one’s belt / save money', 'se priver, réduire son budget')],
              ['être dans ses petits souliers', b('to feel uncomfortable / intimidated', 'être très mal à l’aise')],
              ['avoir la tête près du bonnet', b('to be short-tempered', 'se fâcher facilement')],
            ],
          },
          ex: [
            ['Après l’élection, il a vite retourné sa veste !', 'After the election, he quickly switched sides!'],
            ['Prends des gants pour lui dire qu’il y a une erreur.', 'Handle it gently when telling him there is a mistake.'],
            ['Ce mois-ci, on se serre la ceinture avant les vacances.', 'This month we are tightening our belts before the holidays.'],
          ],
        },
      ),
      trap(
        b('« Prendre des gants » vs « aller comme un gant »', 'Ne confondez pas les deux expressions avec « gant » !'),
        b(
          'Careful with *gant* (glove)! **Aller comme un gant** is about *clothes fitting well* (singular *gant*), whereas **prendre des gants** (always plural *des gants*) means *being extra gentle and diplomatic* when giving bad news or criticism.',
          'Attention au singulier et au pluriel : **aller comme un gant** (au singulier) parle de la taille parfaite d’un vêtement, alors que **prendre des gants** (toujours au pluriel) signifie *agir avec beaucoup de délicatesse et de tact*.',
        ),
      ),
      flash(
        b('Behavioural clothing idioms', 'Expressions sur les attitudes'),
        [
          ['retourner sa veste', b('to switch sides / turncoat', 'changer de camp par intérêt')],
          ['prendre des gants', b('to treat gently / use kid gloves', 'parler avec beaucoup de tact')],
          ['se serrer la ceinture', b('to tighten one’s belt', 'faire des économies')],
          ['être dans ses petits souliers', b('to feel ill at ease / shy', 'être très intimidé ou gêné')],
          ['avoir la tête près du bonnet', b('to have a quick temper', 's’énerver vite')],
        ],
      ),
      mc(
        P.best,
        [
          'se serrer la ceinture',
          'retourner sa veste',
          'être sur son trente-et-un',
          'avoir la tête près du bonnet',
        ],
        {
          fr: 'Les factures ont augmenté ce mois-ci : il va falloir ___ jusqu’à la fin du mois.',
          explain: b('Cutting back spending when money is tight is se serrer la ceinture.', 'Pour dire qu’on réduit ses dépenses, on emploie se serrer la ceinture.'),
        },
      ),
      sort(
        b('Sort into Positive / careful attitude or Difficult feeling / criticism.', 'Classez : tact / prudence ou gêne / défaut critiqué.'),
        [b('Tact / careful budgeting', 'Tact / prudence'), b('Awkwardness / flaw', 'Gêne / critique')],
        [
          ['Prendre des gants pour annoncer une mauvaise nouvelle', 0],
          ['Retourner sa veste dès que le vent tourne', 1],
          ['Se serrer la ceinture pour économiser', 0],
          ['Être dans ses petits souliers devant le jury', 1],
          ['Avoir la tête près du bonnet au moindre retard', 1],
        ],
      ),
      gap(
        P.complete,
        'Paul a la tête près du ___ : il s’énerve vite ! Quand tu lui parles du projet, ___ des gants pour qu’il ne soit pas dans ses petits ___.',
        [['bonnet'], ['prends'], ['souliers']],
        {
          choices: [
            ['bonnet', 'gant', 'col'],
            ['prends', 'mets', 'retourne'],
            ['souliers', 'pantalons', 'boutons'],
          ],
          explain: b('Tête près du bonnet = quick temper; prendre des gants = use tact; petits souliers = feel awkward.', 'Avoir la tête près du bonnet, prendre des gants et être dans ses petits souliers.'),
        },
      ),
      ord(
        P.order,
        'Avant d’acheter notre appartement, nous devons nous serrer la ceinture.',
        {
          tr: b('Before buying our apartment, we have to tighten our belts.', 'Avant d’acheter notre appartement, nous devons nous serrer la ceinture.'),
          extra: ['retourner'],
          explain: b('Pronominal verb se serrer agrees with nous -> nous serrer la ceinture.', 'Le verbe pronominal s’accorde avec nous : nous devons nous serrer la ceinture.'),
        },
      ),
      dlg(
        b('Breaking delicate news to a friend', 'Annoncer une remarque avec tact'),
        b('Your colleague Marc gets upset easily when his presentation slides have typos.', 'Votre collègue Marc est susceptible quand on critique ses présentations.'),
        [['Léa', 'f'], ['Vous', 'm']],
        [
          [0, 'Il y a deux grosses fautes dans les diapositives de Marc, mais il a la tête près du bonnet…', 'There are two big typos in Marc’s slides, but he has a short fuse…'],
          [1, {
            options: [
              'Oui, je vais prendre des gants pour lui en parler gentiment en aparté, afin qu’il ne soit pas dans ses petits souliers.',
              'Je vais lui dire devant tout le monde sans aucun gant !',
              'Dis-lui de retourner sa veste avant la réunion.',
            ],
            explain: b('Prendre des gants + en aparté avoids putting Marc dans ses petits souliers publicly.', 'Prendre des gants en privé évite de le mettre mal à l’aise.'),
          }],
          [0, 'Bonne idée ! Hier encore il défendait l’ancienne version, puis il a changé d’avis dès que le chef a parlé.', 'Good idea! Yesterday he still defended the old version, then switched as soon as the boss spoke.'],
          [1, {
            options: [
              'C’est vrai qu’il a un peu retourné sa veste sur ce coup-là, mais restons positifs.',
              'Oui, il s’est serré la ceinture sur sa veste.',
              'D’accord, il a mis quatre épingles.',
            ],
            explain: b('Retourner sa veste describes changing stance abruptly to please authority.', '« Retourner sa veste » illustre un revirement opportuniste.'),
          }],
        ],
      ),
    ],
    [
      b('Prendre des gants = handle with tact; être dans ses petits souliers = feel awkward or intimidated.', 'Prendre des gants = agir avec tact ; être dans ses petits souliers = être gêné.'),
      b('Retourner sa veste = switch sides opportunistically; se serrer la ceinture = cut expenses.', 'Retourner sa veste = changer de camp ; se serrer la ceinture = faire des économies.'),
      b('Avoir la tête près du bonnet = have a short temper.', 'Avoir la tête près du bonnet = se fâcher très vite.'),
    ],
    [
      ['retourner sa veste', b('to switch sides', 'changer de camp par intérêt')],
      ['prendre des gants', b('to handle gently / with tact', 'ménager son interlocuteur')],
      ['se serrer la ceinture', b('to tighten one’s belt', 'réduire ses dépenses')],
      ['être dans ses petits souliers', b('to feel ill at ease', 'être intimidé ou gêné')],
    ],
  ),

  lesson(
    C,
    3,
    ['appearance-tones-and-daily-style', 'allure-et-style-au-quotidien'],
    b('Threads, buttons, lace & daily appearance idioms', 'Boutons, fil blanc, dentelle et style quotidien'),
    b('Decode cousu de fil blanc, ne pas faire dans la dentelle, changer de ton, avoir un bouton and à la mode.', 'Maîtriser cousu de fil blanc, ne pas faire dans la dentelle, changer de ton, avoir un bouton et à la mode.'),
    [
      b('Understand figurative sewing idioms (cousu de fil blanc, ne pas faire dans la dentelle)', 'Comprendre les images de couture : cousu de fil blanc et ne pas faire dans la dentelle'),
      b('Contrast literal avoir un bouton (pimple / missing button) with style expressions', 'Distinguer les sens courants de bouton et parler de mode avec justesse'),
      b('Write a playful A2 message commenting on an outfit, event and attitude', 'Écrire un message A2 vivant sur une tenue, une soirée et une attitude'),
    ],
    13,
    [
      card(
        b('Sewing, buttons & appearance in everyday talk', 'Couture, boutons et allure dans la langue vivante'),
        b(
          'Finish your style toolkit with five expressive phrases: **c’est cousu de fil blanc** (lit. sewn with white thread = blatantly obvious, a clumsy excuse or trick), **ne pas faire dans la dentelle** (lit. not make lace = to be blunt, forceful and unsubtle), **changer de ton / changer d’allure** (to change one’s tone or look), **avoir un bouton** (everyday double sense: a button on a coat *or* a pimple on your face!), and **être à la mode / démodé(e)** (to be in fashion / out of fashion).',
          'Complétez votre répertoire avec cinq expressions très fréquentes : **c’est cousu de fil blanc** (une ruse ou excuse beaucoup trop visible), **ne pas faire dans la dentelle** (manquer de finesse, agir de manière très directe ou brutale), **changer de ton** (parler autrement), **avoir un bouton** (bouton de chemise ou petit bouton sur la peau !) et **être à la mode / démodé(e)**.',
        ),
        {
          ex: [
            ['Son excuse de panne de réveil ? C’est cousu de fil blanc !', 'His excuse about a broken alarm? You can see right through it!'],
            ['L’entraîneur ne fait pas dans la dentelle après une défaite.', 'The coach does not mince words after a defeat.'],
            ['Mince, j’ai un bouton sur le nez juste avant la photo !', 'Oh no, I have a pimple on my nose right before the photo!'],
          ],
        },
      ),
      tip(
        b('Watch « avoir un bouton »!', 'Les deux sens de « bouton » !'),
        b(
          'When a French friend sighs **« J’ai un bouton ! »** while looking in the mirror, they mean a *pimple / spot*, not a shirt button! For clothes, people say **« Il manque un bouton à ma chemise »** or **« Boutonne ton manteau »**.',
          'Quand un ami soupire devant le miroir **« Oh non, j’ai un bouton ! »**, il parle d’un petit bouton sur la peau, pas d’un bouton de veste ! Pour un vêtement, on dit plutôt **« J’ai perdu un bouton »** ou **« Il manque un bouton à ma chemise »**.',
        ),
      ),
      mc(
        P.best,
        [
          'c’est cousu de fil blanc',
          'c’est tiré à quatre épingles',
          'c’est à la mode',
          'c’est comme un gant',
        ],
        {
          fr: 'Léo dit qu’il a mal au ventre chaque lundi où il y a un contrôle de maths : ___ !',
          explain: b('C’est cousu de fil blanc means an excuse or scheme is clumsily obvious.', 'Pour qualifier une excuse ou ruse trop évidente, on dit c’est cousu de fil blanc.'),
        },
      ),
      pairs(
        P.match,
        [
          ['C’est cousu de fil blanc.', b('You can see right through it.', 'L’astuce est trop visible.')],
          ['Il ne fait pas dans la dentelle.', b('He does not mince words / uses blunt force.', 'Il manque de subtilité.')],
          ['Elle a changé de ton.', b('She changed her tone.', 'Elle parle différemment maintenant.')],
          ['C’est très à la mode.', b('It is very fashionable.', 'Tout le monde porte ça.')],
          ['J’ai un bouton sur le front.', b('I have a pimple on my forehead.', 'J’ai une petite imperfection sur la peau.')],
        ],
      ),
      gap(
        P.complete,
        'Ce critique de cinéma ne fait pas dans la ___ : sa critique est dure ! Et son faux compliment à la fin ? C’est ___ de fil ___.',
        [['dentelle'], ['cousu'], ['blanc']],
        {
          choices: [
            ['dentelle', 'ceinture', 'veste'],
            ['cousu', 'tiré', 'changé'],
            ['blanc', 'rouge', 'noir'],
          ],
          explain: b('Ne pas faire dans la dentelle = be blunt; cousu de fil blanc = blatantly obvious.', 'Ne pas faire dans la dentelle et cousu de fil blanc utilisent l’univers de la couture.'),
        },
      ),
      ord(
        P.order,
        'Cette coupe de manteau revient très à la mode cet hiver.',
        {
          tr: b('This coat cut is coming right back into fashion this winter.', 'Cette coupe de manteau revient très à la mode cet hiver.'),
          extra: ['dentelle'],
          explain: b('À la mode = fashionable, opposite of démodé.', '« Revenir à la mode » signifie redevenir tendance.'),
        },
      ),
      dlg(
        b('Getting ready backstage before a show', 'Dans les coulisses avant une soirée'),
        b('You are chatting with your friend Maël ten minutes before a big concert night.', 'Vous discutez avec votre ami Maël dix minutes avant un concert.'),
        [['Maël', 'm'], ['Vous', 'f']],
        [
          [0, 'Regarde cette veste vintage que j’ai trouvée ! C’est démodé ou ça revient à la mode ?', 'Look at this vintage jacket I found! Is it outdated or coming back in style?'],
          [1, {
            options: [
              'Pas du tout démodé, tu as un style fou et elle te va comme un gant !',
              'C’est cousu de fil blanc dans tes petits souliers !',
              'Oui, il faut se serrer la dentelle.',
            ],
            explain: b('Un style fou + te va comme un gant gives an upbeat A2 compliment.', '« Tu as un style fou » et « elle te va comme un gant » répondent avec enthousiasme.'),
          }],
          [0, 'Merci ! Par contre, le vigile à l’entrée ne fait pas dans la dentelle si on n’a pas son billet imprimé…', 'Thanks! On the other hand, the guard at the door does not go easy if you do not have a printed ticket…'],
          [1, {
            options: [
              'Heureusement j’ai les billets dans mon sac ! Par contre mince, j’ai un bouton sur le menton ce soir !',
              'Moi j’ai retourné la ceinture du vigile !',
              'Pas grave, le vigile est sur son trente-et-un.',
            ],
            explain: b('J’ai un bouton (pimple) naturally picks up the everyday mirror remark.', '« J’ai un bouton sur le menton » illustre le sens familier courant.'),
          }],
        ],
      ),
      write(
        b('Write an A2 message after a stylish evening', 'Écrire un message A2 après une soirée habillée'),
        b('Write a short, lively message (35–65 words) to a friend about last night’s dinner party using at least three idioms from this course: describe how dressed up everyone was (tiré à quatre épingles or sur son trente-et-un), praise an outfit (aller comme un gant or avoir un style fou), and use one figurative expression (prendre des gants, se serrer la ceinture or cousu de fil blanc).', 'Écrivez un message vivant (35–65 mots) à un ami sur un dîner d’hier soir avec au moins trois expressions du cours : décrivez l’élégance des invités, complimentez une tenue et glissez une image (prendre des gants, se serrer la ceinture ou cousu de fil blanc).'),
        35,
        65,
        [
          b('Describe dressed-up guests (sur son trente-et-un / tiré à quatre épingles)', 'Décrire les invités (sur son trente-et-un / tiré à quatre épingles)'),
          b('Compliment fit or style (aller comme un gant / avoir un style fou)', 'Complimenter une coupe ou un style'),
          b('Include one behavioural/figurative idiom accurately', 'Insérer une expression comportementale ou imagée avec justesse'),
        ],
        'Salut Clara ! La fête d’hier était géniale : tout le monde était sur son trente-et-un ! Mon cousin portait un costume qui lui allait comme un gant, il avait un style fou ! Par contre, l’addition du restaurant était salée : je vais me serrer la ceinture toute la semaine !',
      ),
    ],
    [
      b('Cousu de fil blanc = blatantly obvious; ne pas faire dans la dentelle = be blunt / unsubtle.', 'Cousu de fil blanc = trop évident ; ne pas faire dans la dentelle = manquer de finesse.'),
      b('Avoir un bouton often means having a pimple, whereas shirt buttons get lost or buttoned.', '« J’ai un bouton » désigne souvent un petit bouton sur la peau.'),
      b('Combine literal fashion words (à la mode, démodé) with figurative idioms naturally.', 'Mêlez vocabulaire de mode (à la mode, démodé) et images vestimentaires.'),
    ],
    [
      ['cousu de fil blanc', b('blatantly obvious', 'astuce trop visible')],
      ['ne pas faire dans la dentelle', b('to not mince words / be blunt', 'agir sans ménagement')],
      ['avoir un bouton', b('to have a pimple (or button)', 'imperfection sur la peau / bouton')],
      ['à la mode', b('in fashion', 'tendance')],
    ],
  ),
];

export default lessons;

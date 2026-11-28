import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French cafés and home kitchens rely on short, practical texts: handwritten lunch chalkboards, ingredient lists, and oven instructions. Learn to decode lunch formulas, weights, cooking verbs, and thermostat numbers so you can order and cook with confidence.',
    'Les bistrots et les cuisines françaises utilisent des textes courts et très concrets : ardoises du midi, listes d’ingrédients et consignes de cuisson. Apprenez à décoder formules du jour, mesures, verbes culinaires et thermostats pour commander et cuisiner sereinement.',
  ),
  outcomes: [
    b('Decode bistro chalkboards, lunch formulas, and house-made labels', 'Déchiffrer une ardoise de bistrot, ses formules et la mention fait maison'),
    b('Read French recipe ingredients, weights, and spoon abbreviations', 'Lire les ingrédients, poids, volumes et abréviations de cuisine en français'),
    b('Follow beginner prep verbs, cooking times, and thermostat temperatures', 'Suivre les verbes d’action, temps de cuisson et températures au four'),
    b('Distinguish set-menu options from supplements and seasonal items', 'Distinguer plats inclus dans la formule, suppléments et produits de saison'),
  ],
};

const ARDOISE: Doc = {
  look: 'menu',
  title: b('Bistro chalkboard – Chez Marcel', 'L’ardoise du jour – Chez Marcel'),
  text: 'BISTROT CHEZ MARCEL – Ardoise du midi\n\nFormule Midi (hors boissons)\nEntrée + Plat ou Plat + Dessert | 16 €\nEntrée + Plat + Dessert | 20 €\n\nEntrées du jour\nVelouté de carottes au cumin | 6 €\nŒufs mayonnaise maison | 5,50 €\n\nPlats\nPoulet rôti aux herbes, purée maison | 13 €\nTarte aux légumes de saison (végétarien) | 12 €\nPavé de saumon (supplément + 3 € en formule) | 16 €\n\nDesserts\nMousse au chocolat noir | 6 €\nSalade de fruits frais | 5,50 €',
};

const INGREDIENTS: Doc = {
  look: 'page',
  title: b('Easy crêpes – Ingredients', 'Crêpes faciles – Ingrédients'),
  text: 'Pour 4 personnes (environ 10 crêpes)\n\n250 g de farine\n4 œufs\n1/2 L de lait demi-écrémé\n2 c. à s. de sucre\n50 g de beurre fondu\n1 pincée de sel\n\nOption : 1 sachet de sucre vanillé\nRepos de la pâte : 30 min au frais',
};

const RECIPE: Doc = {
  look: 'page',
  title: b('Thin apple tart – Steps', 'Tarte fine aux pommes – Étapes'),
  text: 'Préparation : 15 min | Cuisson : 25 min\n\n1. Préchauffez le four à 180 °C (th. 6).\n2. Étalez la pâte feuilletée sur une plaque avec du papier cuisson.\n3. Épluchez 4 pommes et coupez-les en fines tranches.\n4. Posez les tranches sur la pâte, ajoutez 2 c. à s. de sucre et 20 g de beurre.\n5. Enfournez 25 min jusqu’à ce que la tarte soit dorée.\n6. Servez tiède, nature ou avec une boule de glace vanille.',
};

const C = 'rd-recipes-food-blogs';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['bistro-chalkboards-and-formulas', 'ardoises-de-bistrot-et-formules'],
    b('Bistro chalkboards & lunch formulas', 'Ardoises de bistrot et formules du midi'),
    b('Read a French lunch board, spot set-menu prices, and check what costs extra.', 'Lire une ardoise du midi, repérer le prix des formules et identifier les suppléments.'),
    [
      b('Understand Entrée + Plat and Plat + Dessert lunch deals', 'Comprendre les formules Entrée + Plat et Plat + Dessert'),
      b('Spot exclusions like hors boissons and supplément', 'Repérer les précisions comme hors boissons et supplément'),
      b('Recognise common bistro terms such as fait maison and velouté', 'Reconnaître des termes courants comme fait maison et velouté'),
    ],
    13,
    [
      card(
        b('How a French bistro board works', 'Comment fonctionne une ardoise de bistrot'),
        b(
          'At lunchtime, cafés write the daily specials on a **chalkboard** (*une ardoise*). A **formule midi** bundles two or three courses at a lower price. Watch for **hors boissons** (drinks not included) and **supplément** (extra charge for a premium dish).',
          'Le midi, les bistrots écrivent les plats du jour sur une **ardoise**. Une **formule midi** regroupe deux ou trois plats à prix réduit. Repérez **hors boissons** (boissons non comprises) et **supplément** (montant ajouté pour un plat plus coûteux).',
        ),
        {
          ex: [
            ['La formule entrée et plat coûte seize euros.', 'The starter and main set costs sixteen euros.'],
            ['Les légumes de saison changent chaque mois.', 'Seasonal vegetables change every month.'],
            ['Le velouté et la purée sont faits maison.', 'The creamy soup and mash are homemade.'],
          ],
        },
      ),
      flash(
        b('Chalkboard essentials', 'Mots clés de l’ardoise'),
        [
          ['l’ardoise (f.)', b('chalkboard / daily menu board', 'tableau des plats du jour')],
          ['la formule midi', b('lunch set menu', 'menu à prix fixe le midi')],
          ['hors boissons', b('drinks not included', 'boissons en plus')],
          ['un supplément', b('an extra charge', 'somme ajoutée au prix de base')],
          ['fait maison', b('homemade (cooked on site)', 'préparé sur place dans la cuisine')],
          ['de saison', b('in season', 'récolté au bon moment de l’année')],
        ],
      ),
      doc(
        ARDOISE,
        b('You order the vegetable tart and chocolate mousse. Which price applies?', 'Vous prenez la tarte aux légumes et la mousse au chocolat. Quel tarif s’applique ?'),
        [
          '16 € (Formule Plat + Dessert)',
          '18 € (12 € + 6 €)',
          '20 € (Formule complète)',
          '19 € (avec supplément)',
        ],
        {
          explain: b('One main + one dessert matches the Plat + Dessert formula at 16 € instead of 18 € à la carte.', 'Un plat et un dessert correspondent à la formule Plat + Dessert à 16 € au lieu de 18 € à la carte.'),
        },
      ),
      doc(
        ARDOISE,
        b('What does « hors boissons » tell the customer?', 'Qu’indique la mention « hors boissons » au client ?'),
        [
          b('Coffee, wine, or water are billed separately.', 'Le café, le vin ou l’eau sont facturés à part.'),
          b('One glass of water or coffee is included.', 'Un verre d’eau ou un café est inclus.'),
          b('The bistro does not sell any drinks at lunch.', 'Le bistrot ne vend aucune boisson le midi.'),
          b('Only hot drinks are excluded from the board.', 'Seules les boissons chaudes sont exclues.'),
        ],
        {
          explain: b('Hors boissons means drinks are outside the set price.', '« Hors boissons » signifie que les boissons ne sont pas comprises dans la formule.'),
        },
      ),
      pairs(
        P.match,
        [
          ['velouté de carottes', b('creamy carrot soup', 'soupe lisse aux carottes')],
          ['poulet rôti', b('roast chicken', 'poulet cuit au four')],
          ['salade de fruits frais', b('fresh fruit salad', 'fruits coupés frais')],
          ['œufs mayonnaise', b('eggs with mayonnaise', 'entrée classique de bistrot')],
        ],
      ),
      sort(
        b('Sort each item from the chalkboard into its course.', 'Classez chaque plat de l’ardoise dans la bonne catégorie.'),
        [b('Starter (Entrée)', 'Entrée'), b('Main (Plat)', 'Plat'), b('Dessert', 'Dessert')],
        [
          ['Velouté de carottes', 0],
          ['Œufs mayonnaise maison', 0],
          ['Poulet rôti aux herbes', 1],
          ['Tarte aux légumes de saison', 1],
          ['Mousse au chocolat noir', 2],
          ['Salade de fruits frais', 2],
        ],
      ),
      gap(
        P.complete,
        'Je prends la ___ à 16 € avec le saumon, donc il y a un ___ de 3 €.',
        [['formule'], ['supplément']],
        {
          choices: [
            ['formule', 'carte', 'boisson'],
            ['supplément', 'dessert', 'velouté'],
          ],
          explain: b('Salmon carries a + 3 € supplément on top of the lunch formule.', 'Le saumon entraîne un supplément de 3 € en plus de la formule.'),
        },
      ),
      ord(
        P.order,
        'La purée est faite maison avec des légumes de saison.',
        {
          tr: 'The mash is homemade with seasonal vegetables.',
          extra: ['hors'],
          explain: b('Subject (La purée) + est faite maison + avec des légumes de saison.', 'Sujet (La purée) + est faite maison + avec des légumes de saison.'),
        },
      ),
      write(
        b('Order from the chalkboard', 'Commandez à partir de l’ardoise'),
        b('Write a short message (20–40 words) to a friend telling them what you choose from Chez Marcel’s chalkboard, which formula you pick, and the total price.', 'Écrivez un court message (20 à 40 mots) à un ami pour lui dire ce que vous choisissez sur l’ardoise de Chez Marcel, quelle formule vous prenez et le prix total.'),
        20,
        40,
        [
          b('Name at least two dishes from the board', 'Citer au moins deux plats de l’ardoise'),
          b('Mention the chosen formula', 'Indiquer la formule choisie'),
          b('State the correct total price in euros', 'Donner le prix total exact en euros'),
        ],
        'Salut ! Pour le déjeuner chez Marcel, je prends la formule Entrée + Plat à 16 € : le velouté de carottes et le poulet rôti aux herbes. Avec un café en plus, c’est parfait !',
      ),
    ],
    [
      b('Formule midi groups 2 or 3 courses (E+P, P+D, or E+P+D) at a fixed price.', 'La formule midi regroupe 2 ou 3 plats à prix fixe.'),
      b('hors boissons = drinks extra; supplément = extra charge for one specific dish.', 'hors boissons = boissons en plus ; supplément = coût ajouté pour un plat.'),
      b('fait maison certifies the dish is prepared on site from raw ingredients.', 'fait maison garantit un plat préparé sur place.'),
    ],
    [
      ['l’ardoise', b('daily chalkboard menu', 'tableau du jour au bistrot')],
      ['hors boissons', b('drinks not included', 'boissons facturées à part')],
      ['le supplément', b('extra charge', 'montant ajouté au menu')],
      ['le velouté', b('smooth creamy soup', 'soupe mixée très douce')],
    ],
  ),

  lesson(
    C,
    2,
    ['ingredients-weights-and-measures', 'ingredients-poids-et-mesures'],
    b('Ingredients, weights & measures', 'Ingrédients, poids et mesures'),
    b('Read French ingredient lists, abbreviations like c. à s., and metric quantities.', 'Lire une liste d’ingrédients en français, les abréviations comme c. à s. et les quantités.'),
    [
      b('Decode g, cl, L, c. à s., c. à c., and pincée', 'Décoder g, cl, L, c. à s., c. à c. et pincée'),
      b('Distinguish tablespoon and teaspoon abbreviations', 'Distinguer cuillère à soupe et cuillère à café'),
      b('Check resting times and optional ingredients', 'Repérer le temps de repos et les ingrédients en option'),
    ],
    13,
    [
      card(
        b('French kitchen measures', 'Les mesures de cuisine en français'),
        b(
          'French recipes always use metric weights (**g**, **kg**) and liquid volumes (**ml**, **cl**, **L**). Watch out for spoon abbreviations: **c. à s.** = *cuillère à soupe* (tablespoon) and **c. à c.** = *cuillère à café* (teaspoon). **Au frais** means in the fridge!',
          'Les recettes françaises utilisent le système métrique (**g**, **kg**) et les volumes (**ml**, **cl**, **L**). Attention aux abréviations : **c. à s.** = *cuillère à soupe* et **c. à c.** = *cuillère à café*. **Au frais** veut dire au réfrigérateur !',
        ),
        {
          table: {
            head: [b('Abbreviation', 'Abréviation'), b('Full French', 'Forme complète'), b('Meaning', 'Sens')],
            rows: [
              ['g / kg', 'gramme / kilogramme', b('grams / kilos', 'poids solide')],
              ['cl / L', 'centilitre / litre', b('1 cl = 10 ml; 1 L = 1000 ml', 'volume liquide')],
              ['c. à s.', 'cuillère à soupe', b('tablespoon (15 ml)', 'grande cuillère')],
              ['c. à c.', 'cuillère à café', b('teaspoon (5 ml)', 'petite cuillère')],
              ['1 pincée', 'une pincée', b('a pinch', 'quantité prise entre deux doigts')],
            ],
          },
        },
      ),
      trap(
        b('Tablespoon vs teaspoon & resting time', 'Soupe ou café, et temps de repos'),
        b(
          'Mixing up **c. à s.** (*soupe*) and **c. à c.** (*café*) triples or divides the amount of sugar or salt! Also read the bottom of ingredient boxes for **repos** (resting time) before you start cooking.',
          'Confondre **c. à s.** (*soupe*) et **c. à c.** (*café*) triple ou divise la dose de sucre ou de sel ! Lisez aussi le bas des encadrés pour repérer le temps de **repos** avant de cuire.',
        ),
      ),
      doc(
        INGREDIENTS,
        b('How much milk do you need for this crêpe recipe?', 'Combien de lait faut-il pour cette recette de crêpes ?'),
        [
          '500 ml (un demi-litre)',
          '250 ml (un quart de litre)',
          '2 litres',
          '50 ml',
        ],
        {
          explain: b('1/2 L means half a litre, which equals 500 ml (50 cl).', '1/2 L signifie un demi-litre, soit 500 ml (50 cl).'),
        },
      ),
      doc(
        INGREDIENTS,
        b('What should you do with the batter before cooking the crêpes?', 'Que faut-il faire avec la pâte avant de cuire les crêpes ?'),
        [
          b('Let it rest in the fridge for 30 minutes.', 'La laisser reposer 30 minutes au réfrigérateur.'),
          b('Bake it in the oven for 30 minutes.', 'La cuire au four pendant 30 minutes.'),
          b('Add a second sachet of vanilla sugar.', 'Ajouter un deuxième sachet de sucre vanillé.'),
          b('Leave it on a hot stove for 10 minutes.', 'La laisser sur feu vif pendant 10 minutes.'),
        ],
        {
          explain: b('« Repos de la pâte : 30 min au frais » means resting in the fridge.', '« Repos de la pâte : 30 min au frais » indique un temps de repos au réfrigérateur.'),
        },
      ),
      flash(
        b('Ingredients & quantities', 'Ingrédients et quantités'),
        [
          ['la farine', b('flour', 'poudre de blé')],
          ['le beurre fondu', b('melted butter', 'beurre liquéfié à la chaleur')],
          ['le lait demi-écrémé', b('semi-skimmed milk', 'lait à teneur moyenne en crème')],
          ['une pincée de sel', b('a pinch of salt', 'petite dose entre deux doigts')],
          ['un sachet', b('a small packet', 'petit paquet dosé')],
        ],
      ),
      pairs(
        P.match,
        [
          ['2 c. à s. de sucre', b('2 tablespoons of sugar', 'deux grandes cuillères de sucre')],
          ['1 c. à c. de sel', b('1 teaspoon of salt', 'une petite cuillère de sel')],
          ['au frais', b('in the fridge', 'au réfrigérateur')],
          ['pour 4 personnes', b('serves 4', 'quantité pour quatre convives')],
        ],
      ),
      gap(
        P.complete,
        'Pour la pâte, on mélange 250 g de ___ avec quatre œufs et une ___ de sel.',
        [['farine'], ['pincée']],
        {
          choices: [
            ['farine', 'beurre', 'lait'],
            ['pincée', 'litre', 'personne'],
          ],
          explain: b('250 g of flour (farine) and a pinch (pincée) of salt match the crêpe list.', '250 g de farine et une pincée de sel correspondent à la recette.'),
        },
      ),
      mc(
        P.best,
        [
          'une cuillère à soupe',
          'une cuillère à café',
          'un sachet complet',
          'un demi-litre',
        ],
        {
          fr: 'Dans une recette, l’abréviation « c. à s. » veut dire ___.',
          explain: b('c. à s. stands for cuillère à soupe (tablespoon).', 'c. à s. est l’abréviation de cuillère à soupe.'),
        },
      ),
      ord(
        P.order,
        'Il faut cinquante grammes de beurre fondu et un demi-litre de lait.',
        {
          tr: 'You need fifty grams of melted butter and half a litre of milk.',
          extra: ['frais'],
          explain: b('Il faut + quantity + de + ingredient + et + second quantity.', 'Il faut + quantité + de + ingrédient + et + deuxième quantité.'),
        },
      ),
    ],
    [
      b('c. à s. = tablespoon (cuillère à soupe); c. à c. = teaspoon (cuillère à café).', 'c. à s. = cuillère à soupe ; c. à c. = cuillère à café.'),
      b('1/2 L = 500 ml = 50 cl; au frais = in the fridge.', '1/2 L = 500 ml = 50 cl ; au frais = au réfrigérateur.'),
      b('Check « pour X personnes » and « repos » before starting.', 'Vérifiez « pour X personnes » et le temps de « repos » avant de commencer.'),
    ],
    [
      ['la farine', b('flour', 'poudre blanche pour pâtisserie')],
      ['une pincée', b('a pinch', 'très petite quantité entre deux doigts')],
      ['fondu', b('melted', 'devenu liquide par la chaleur')],
      ['au frais', b('chilled / in the fridge', 'au réfrigérateur')],
    ],
  ),

  lesson(
    C,
    3,
    ['prep-steps-and-oven-temps', 'etapes-et-temperatures-du-four'],
    b('Prep steps & oven temperatures', 'Étapes et températures du four'),
    b('Follow numbered French recipe steps, kitchen verbs, and oven thermostat settings.', 'Suivre les étapes numérotées d’une recette, les verbes d’action et le thermostat du four.'),
    [
      b('Recognise common recipe imperatives such as préchauffez, étalez, and enfournez', 'Reconnaître des impératifs courants : préchauffez, étalez, enfournez'),
      b('Convert French thermostat numbers (th. 6 = 180 °C)', 'Comprendre les numéros de thermostat français (th. 6 = 180 °C)'),
      b('Identify serving notes and visual cues like dorée or tiède', 'Repérer les repères visuels et de service comme dorée ou tiède'),
    ],
    13,
    [
      card(
        b('Recipe verbs & French oven thermostats', 'Verbes de préparation et thermostats'),
        b(
          'French recipes write instructions in the **vous** imperative (*Préchauffez*, *Coupez*) or the infinitive (*Préchauffer*, *Couper*). Older and classic blogs still print **thermostat (th.)**: multiply the thermostat number by **30** to get °C (**th. 6 = 180 °C**, **th. 7 = 210 °C**).',
          'Les recettes utilisent l’impératif avec **vous** (*Préchauffez*, *Coupez*) ou l’infinitif (*Préchauffer*, *Couper*). On voit souvent le **thermostat (th.)** : multipliez le chiffre par **30** pour obtenir les °C (**th. 6 = 180 °C**, **th. 7 = 210 °C**).',
        ),
        {
          ex: [
            ['Préchauffez le four à thermostat six.', 'Preheat the oven to gas mark 6 (180 °C).'],
            ['Épluchez les pommes et coupez-les en tranches.', 'Peel the apples and slice them.'],
            ['Enfournez vingt-cinq minutes jusqu’à coloration dorée.', 'Bake for twenty-five minutes until golden.'],
          ],
        },
      ),
      doc(
        RECIPE,
        b('How long does the whole recipe take from start to finish?', 'Combien de temps dure la recette au total, préparation et cuisson comprises ?'),
        [
          '40 minutes',
          '25 minutes',
          '15 minutes',
          '60 minutes',
        ],
        {
          explain: b('15 min preparation + 25 min baking = 40 minutes total.', '15 min de préparation + 25 min de cuisson = 40 minutes au total.'),
        },
      ),
      doc(
        RECIPE,
        b('What visual cue tells you the tart is ready to take out?', 'Quel indice visuel indique que la tarte est prête ?'),
        [
          b('It has turned golden brown.', 'Elle est bien dorée.'),
          b('The apples have dissolved into sauce.', 'Les pommes sont réduites en purée.'),
          b('The baking paper turns dark brown.', 'Le papier cuisson devient brun foncé.'),
          b('The butter starts smoking.', 'Le beurre commence à fumer.'),
        ],
        {
          explain: b('« Jusqu’à ce que la tarte soit dorée » means until it turns golden.', '« Jusqu’à ce que la tarte soit dorée » donne le repère visuel de fin de cuisson.'),
        },
      ),
      sort(
        b('Sort each step: before putting in the oven, or cooking & serving?', 'Classez chaque action : avant le four, ou cuisson et service ?'),
        [b('Prep before oven', 'Préparation avant le four'), b('Baking & serving', 'Cuisson et service')],
        [
          ['Éplucher les pommes', 0],
          ['Étaler la pâte feuilletée', 0],
          ['Couper en fines tranches', 0],
          ['Enfourner à 180 °C', 1],
          ['Attendre que la tarte soit dorée', 1],
          ['Servir tiède avec de la glace', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['préchauffer le four', b('to preheat the oven', 'chauffer le four à l’avance')],
          ['éplucher', b('to peel', 'enlever la peau')],
          ['enfourner', b('to put in the oven', 'mettre dans le four')],
          ['tiède', b('lukewarm / warm', 'ni brûlant ni froid')],
        ],
      ),
      gap(
        P.complete,
        'D’abord, ___ le four à 180 °C, puis ___ la pâte sur la plaque.',
        [['préchauffez'], ['étalez']],
        {
          choices: [
            ['préchauffez', 'servez', 'mangez'],
            ['étalez', 'boivez', 'fermez'],
          ],
          explain: b('Step 1 preheats the oven (préchauffez); step 2 rolls out the pastry (étalez).', 'On préchauffe d’abord le four, puis on étale la pâte sur la plaque.'),
        },
      ),
      ord(
        P.order,
        'Coupez les pommes en fines tranches avant d’enfourner.',
        {
          tr: 'Cut the apples into thin slices before putting in the oven.',
          extra: ['tiède'],
          explain: b('Imperative (Coupez) + les pommes + en fines tranches + avant d’enfourner.', 'Impératif (Coupez) + les pommes + en fines tranches + avant d’enfourner.'),
        },
      ),
      tip(
        b('Quick food blog abbreviations', 'Petits repères des blogs culinaires'),
        b(
          'On French food blogs, **pâte feuilletée** = puff pastry, **pâte brisée** = shortcrust pastry, **papier cuisson** = baking parchment, and **nature** = plain (with no topping or ice cream).',
          'Sur les blogs de cuisine, **pâte feuilletée** désigne la pâte légère en feuillets, **pâte brisée** la pâte classique, **papier cuisson** le papier sulfurisé, et **nature** veut dire sans accompagnement.',
        ),
      ),
      write(
        b('Write 3 short recipe steps', 'Rédigez 3 petites étapes de recette'),
        b('Write 25–45 words explaining how to bake a quick fruit tart: include oven temperature (in °C or th.), two prep verbs, and baking time.', 'Écrivez 25 à 45 mots pour expliquer comment cuire une tarte aux fruits rapide : indiquez la température du four (en °C ou th.), deux verbes de préparation et la durée de cuisson.'),
        25,
        45,
        [
          b('Include an oven temperature (°C or th.)', 'Indiquer la température du four (°C ou th.)'),
          b('Use at least two prep or baking verbs', 'Utiliser au moins deux verbes de préparation ou cuisson'),
          b('State the baking time', 'Préciser le temps de cuisson'),
        ],
        'Préchauffez le four à 180 °C (th. 6). Étalez la pâte sur du papier cuisson, puis coupez trois poires en tranches fines. Ajoutez un peu de sucre et enfournez 25 minutes. Servez tiède !',
      ),
    ],
    [
      b('French thermostat × 30 = temperature in °C (th. 6 = 180 °C).', 'Thermostat × 30 = température en °C (th. 6 = 180 °C).'),
      b('Key verbs: préchauffer, éplucher, couper, étaler, enfourner, servir.', 'Verbes clés : préchauffer, éplucher, couper, étaler, enfourner, servir.'),
      b('nature = plain; tiède = warm; doré = golden brown.', 'nature = sans ajout ; tiède = un peu chaud ; doré = couleur de cuisson idéale.'),
    ],
    [
      ['préchauffer', b('to preheat', 'chauffer avant de cuire')],
      ['éplucher', b('to peel', 'retirer la peau d’un fruit ou légume')],
      ['enfourner', b('to put in the oven', 'glisser le plat au four')],
      ['la pâte feuilletée', b('puff pastry', 'pâte légère en couches')],
      ['tiède', b('warm / lukewarm', 'légèrement chaud')],
    ],
  ),
];

export default lessons;

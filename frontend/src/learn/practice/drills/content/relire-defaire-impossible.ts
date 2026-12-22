// B1 vocabulary, a workshop: how French builds words, with prefixes and suffixes.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'relire-defaire-impossible',
  memo: {
    title: b('Build ten words from one', 'Un mot en cache dix autres'),
    body: b(
      '**The beginning changes the meaning**: faire, **re**faire (again), **dé**faire (undo).\n\n**The ending often changes the kind of word**: laver is a verb, lav**able** an adjective, un lav**eur** a noun.\n\n**In- changes its shape**: im- before b, m, p; il- before l; ir- before r. Hence impossible, illisible, irréel. A few rare words resist, such as inlassable.\n\n**Careful**: not every word in re- or in -ette is built this way. Regarder does not mean to keep again.',
      '**Le début change le sens** : faire, **re**faire (de nouveau), **dé**faire (le contraire).\n\n**La fin change souvent la nature du mot** : laver est un verbe, lav**able** un adjectif, un lav**eur** un nom.\n\n**In- change de forme** : im- devant b, m, p ; il- devant l ; ir- devant r. D’où impossible, illisible, irréel. Quelques mots rares résistent, comme inlassable.\n\n**Attention** : les mots en re- ou en -ette ne sont pas tous construits ainsi. Regarder ne veut pas dire garder de nouveau.',
    ),
    table: {
      head: [b('Piece', 'Élément'), b('Meaning', 'Sens'), b('Examples', 'Exemples')],
      rows: [
        ['re-, ré-, r-', b('again, or back', 'de nouveau, ou en arrière'), 'relire, réessayer, rouvrir, revenir'],
        ['dé-, dés-', b('the contrary action', 'l’action contraire'), 'défaire, débrancher, désobéir'],
        ['in-, im-, il-, ir-', b('not', 'pas'), 'inutile, impossible, illégal, irréel'],
        ['-able, -ible', b('that can be done', 'qu’on peut faire'), 'lavable, réparable, lisible'],
        ['-eur, -euse, -trice', b('a person or a machine', 'une personne ou une machine'), 'un livreur, une actrice, un aspirateur'],
        ['-ette', b('small', 'petit'), 'une maisonnette, une fillette'],
      ],
    },
    examples: [
      { fr: 'Elle a **défait** sa valise.', note: b('Faire sa valise is to pack, défaire sa valise is to unpack.', 'On fait sa valise avant le voyage, on la défait après.') },
      { fr: 'Ce tissu est **lavable**.', note: b('Laver + -able: it can be washed.', 'Laver + -able : on peut le laver.') },
      { fr: 'Son explication est **illogique**.', note: b('Not logical. Before l: il-.', 'Pas logique. Devant l : il-.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 8, prompt: b('Look at the word in bold. Do its first letters mean « again », « undo » or « not »?', 'Regardez le mot en gras. Ses premières lettres veulent-elles dire « de nouveau », « le contraire » ou « pas » ?'),
      choices: [b('yes', 'oui'), b('no', 'non')],
      items: [
        { fr: 'Je dois **refaire** ce gâteau.', a: 0 },
        { fr: 'Tu **regardes** la pluie tomber.', a: 1, why: b('**Garder** exists, but regarder does not mean to keep again.', '**Garder** existe, mais regarder ne veut pas dire garder de nouveau.') },
        { fr: 'N’oublie pas de **débrancher** le fer à repasser.', a: 0, why: b('**Débrancher**: the contrary of brancher, to plug in.', '**Débrancher** : le contraire de brancher.') },
        { fr: 'Elle **dessine** un vieux pont.', a: 1 },
        { fr: 'C’est une nouvelle **importante**.', a: 1, why: b('**Important** does not mean « not portant ».', '**Important** ne veut pas dire « pas portant ».') },
        { fr: 'Ce café est **imbuvable** !', a: 0, why: b('**Im-buv-able**: that nobody can drink.', '**Im-buv-able** : qu’on ne peut pas boire.') },
        { fr: 'Il **refuse** ton invitation.', a: 1 },
        { fr: 'Quelle visite **inattendue** !', a: 0, why: b('**Inattendu**: that nobody expected (attendre).', '**Inattendu** : qu’on n’attendait pas.') },
        { fr: 'On **rejoue** demain, si tu veux.', a: 0 },
        { fr: 'Le **repas** est prêt.', a: 1, why: b('**Un repas** is a meal: nothing to do with a second « pas ».', '**Un repas** n’est pas un deuxième « pas ».') },
        { fr: 'Le vent a **décoiffé** Gaspard.', a: 0, why: b('**Décoiffer**: to mess up someone’s hair.', '**Décoiffer** : le contraire de coiffer.') },
      ],
      learn: b('Test: take the first letters away. If the rest is a word with the meaning you expect, you have found a prefix: **défaire**, **faire**.', 'Le test : enlevez les premières lettres. S’il reste un mot qui a le sens attendu, c’est un préfixe : **défaire**, **faire**.'),
    },
    {
      kind: 'categorize', prompt: b('Say the opposite. Which beginning does each word take?', 'Dites le contraire. Quel début prend chaque mot ?'),
      buckets: ['in-', 'im-', 'il-', 'ir-'],
      items: [
        { text: 'utile', bucket: 0 }, { text: 'connu', bucket: 0 }, { text: 'complet', bucket: 0 },
        { text: 'possible', bucket: 1 }, { text: 'patient', bucket: 1 }, { text: 'mobile', bucket: 1 },
        { text: 'lisible', bucket: 2 }, { text: 'légal', bucket: 2 }, { text: 'logique', bucket: 2 },
        { text: 'responsable', bucket: 3 }, { text: 'régulier', bucket: 3 }, { text: 'réel', bucket: 3 },
      ],
      explain: b('The first letter decides: **im-** before p, b, m, **il-** before l, **ir-** before r, **in-** before the others. With m, l and r, the consonant is double: i**mm**obile, i**ll**égal, i**rr**éel.', 'La première lettre décide : **im-** devant p, b, m, **il-** devant l, **ir-** devant r, **in-** devant les autres lettres. Avec m, l et r, la consonne est double : i**mm**obile, i**ll**égal, i**rr**éel.'),
      learn: b('Some opposites use another beginning: content, **mécontent**; heureux, **malheureux**; honnête, **malhonnête**; agréable, **désagréable**.', 'D’autres contraires ont un autre début : content, **mécontent** ; heureux, **malheureux** ; honnête, **malhonnête** ; agréable, **désagréable**.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('One word for a whole sentence: match them.', 'Un mot pour toute une phrase : associez-les.'),
      pairs: [
        ['On ne peut pas le casser.', 'incassable'],
        ['On peut le boire.', 'buvable'],
        ['On ne peut pas le trouver.', 'introuvable'],
        ['On peut le jeter après usage.', 'jetable'],
        ['On ne peut pas le croire.', 'incroyable'],
        ['On peut y habiter.', 'habitable'],
        ['On ne peut pas l’oublier.', 'inoubliable'],
      ],
      learn: b('**Potable** means safe to drink: de l’eau **potable**. **Buvable** is mostly about the taste: ce vin est à peine **buvable**.', '**Potable** : sans danger pour la santé, de l’eau **potable**. **Buvable** parle surtout du goût : ce vin est à peine **buvable**.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Roxane is putting up a bed in her cabin near Trois-Rivières. Complete her messages with Gaspard.', 'Roxane monte un lit dans son chalet, près de Trois-Rivières. Complétez ses messages avec Gaspard.'),
      text: 'Salut Gaspard ! J’ai enfin monté le lit, dans le salon.\n\nDans le salon ?\n\nEh oui, et il ne passe pas par la porte de la chambre…\n\nAïe. Alors il faut le ___, puis le ___ dans la chambre.\n\nJ’ai lu et ___ la notice, mais elle a pris la pluie : une page sur deux est ___.\n\nNe te ___ pas ! J’arrive avec mes outils.\n\nMerci ! Autre chose : j’ai fermé la remise, et la clé s’est cassée dans la serrure. Impossible de ___ la porte.\n\nDécidément ! Cette serrure a cinquante ans, elle est sûrement ___. On en mettra une neuve.',
      gaps: [
        { a: 'démonter', o: ['démonter', 'surmonter', 'remonter'], why: b('The bed is already up: first you take it apart, **démonter**.', 'Le lit est déjà monté : il faut d’abord séparer ses morceaux, le **démonter**.') },
        { a: 'remonter', o: ['remonter', 'démonter', 'surmonter'], why: b('Then you put it up again: **remonter**. Surmonter is for a problem.', 'Ensuite, on le monte de nouveau : **remonter**. On surmonte un problème.') },
        { a: 'relu', o: ['relu', 'élu', 'relié'], why: b('**J’ai lu et relu**: I read it again and again. Élu means elected, relié means connected.', '**J’ai lu et relu** : je l’ai lue plusieurs fois. Élu veut dire choisi par un vote, relié veut dire attaché.') },
        { a: 'illisible', o: ['illisible', 'inlisible', 'illettrée'], why: b('Nobody can read it: **illisible**, il- before l. Illettré is said of a person who cannot read.', 'On ne peut pas la lire : **illisible**, il- devant l. Illettré se dit d’une personne qui ne sait pas lire.') },
        { a: 'décourage', o: ['décourage', 'encourage', 'déménage'], why: b('**Se décourager**: to lose courage. Encourager is the contrary.', '**Se décourager** : perdre courage. Encourager est le contraire.') },
        { a: 'rouvrir', o: ['rouvrir', 'recouvrir', 'découvrir'], why: b('To open again: **rouvrir**. Recouvrir is to cover.', 'Ouvrir de nouveau : **rouvrir**. Recouvrir, c’est mettre quelque chose dessus.') },
        { a: 'irréparable', o: ['irréparable', 'inréparable', 'réparatrice'], why: b('It cannot be mended: **irréparable**, ir- before r.', 'On ne peut pas la réparer : **irréparable**, ir- devant r.') },
      ],
      learn: b('Before a vowel, re- becomes **r-** or **ré-**: **rouvrir**, **rappeler**, but **réessayer**. A trap: on **rouvre** un magasin, but **la réouverture**.', 'Devant une voyelle, re- devient **r-** ou **ré-** : **rouvrir**, **rappeler**, mais **réessayer**. Un piège : on **rouvre** un magasin, mais **la réouverture**.'),
    },
    {
      kind: 'odd', prompt: b('Look at the beginning, the ending and the meaning. Three words work in the same way: which one is different?', 'Regardez le début, la fin et le sens. Trois mots fonctionnent de la même façon : lequel est différent ?'),
      rounds: [
        { words: ['une assiette', 'une fillette', 'une maisonnette', 'une clochette'], why: b('A small girl, a small house, a small bell. **Une assiette** is a plate, whatever its size.', 'Une petite fille, une petite maison, une petite cloche. **Une assiette** peut être grande ou petite.') },
        { words: ['un aspirateur', 'un livreur', 'un danseur', 'un traducteur'], why: b('The other three are people. **Un aspirateur** is a machine: it cleans the floor.', 'Les trois autres sont des personnes. **Un aspirateur** est une machine qui nettoie le sol.') },
        { words: ['regretter', 'recompter', 'rejouer', 'recopier'], why: b('To count, play, copy again. **Regretter** is to be sorry: « gretter » does not exist.', 'Compter, jouer, copier de nouveau. **Regretter** n’a pas ce sens : « gretter » n’existe pas.') },
        { words: ['intelligent', 'injuste', 'inconnu', 'inutile'], why: b('Not fair, not known, not useful. **Intelligent** has no « not » in it.', 'Pas juste, pas connu, pas utile. Dans **intelligent**, il n’y a pas de « pas ».') },
      ],
      learn: b('**-ette** often means small: **une maisonnette**. A surprise: **une camionnette** is a van, big enough for a whole living room.', '**-ette** veut souvent dire petit : **une maisonnette**. Une surprise : dans **une camionnette**, on peut transporter tout un salon.'),
    },
    {
      kind: 'table', prompt: b('From the verb to the person who does it. Write the missing words.', 'Du verbe à la personne qui le fait. Écrivez les mots qui manquent.'),
      cols: [b('Verb', 'Verbe'), b('He is…', 'Lui, c’est…'), b('She is…', 'Elle, c’est…')],
      rows: [
        ['danser', 'un danseur', 'une danseuse'],
        ['vendre', { a: ['un vendeur', 'vendeur'] }, { a: ['une vendeuse', 'vendeuse'] }],
        ['livrer', { a: ['un livreur', 'livreur'] }, 'une livreuse'],
        ['coiffer', { a: ['un coiffeur', 'coiffeur'] }, { a: ['une coiffeuse', 'coiffeuse'] }],
        ['traduire', 'un traducteur', { a: ['une traductrice', 'traductrice'] }],
        ['conduire', { a: ['un conducteur', 'conducteur'] }, { a: ['une conductrice', 'conductrice'] }],
        ['créer', 'un créateur', { a: ['une créatrice', 'créatrice'] }],
      ],
      why: b('**-eur** usually gives **-euse** (vendeur, vendeuse). Most words in **-teur** give **-trice** (traducteur, traductrice), but not all: un chanteur, une **chanteuse**.', '**-eur** donne en général **-euse** (vendeur, vendeuse). La plupart des mots en **-teur** donnent **-trice** (traducteur, traductrice), mais pas tous : un chanteur, une **chanteuse**.'),
      learn: b('The same endings name machines: **un ventilateur**, **un congélateur**, **une perceuse**, **une tondeuse**. The word tells you what the thing does.', 'Les mêmes fins servent pour les machines : **un ventilateur**, **un congélateur**, **une perceuse**, **une tondeuse**. Le mot dit à quoi elles servent.'),
    },
    {
      kind: 'rewrite', prompt: b('One word can replace the words in bold. Its first letters are given.', 'Un seul mot peut remplacer les mots en gras. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Je dois **lire encore une fois** ce contrat. (re…)', start: 'Je dois', answers: ['relire ce contrat'], why: b('**Re-** + lire: to read again.', '**Re-** + lire : lire de nouveau.') },
        { from: 'Cette armoire **ne peut pas être transportée**. (intr…)', start: 'Cette armoire est', answers: ['intransportable'], why: b('**In-** (not) + transport + **-able** (that can be).', '**In-** (pas) + transport + **-able** (qu’on peut).') },
        { from: 'Le chat **n’obéit pas à** Roxane. (dés…)', start: 'Le chat', answers: ['désobéit à Roxane'], why: b('**Dés-** before a vowel: **désobéir à** quelqu’un.', '**Dés-** devant une voyelle : **désobéir à** quelqu’un.') },
        { from: '**Ouvrez de nouveau** la fenêtre. (rouv…)', answers: ['Rouvrez la fenêtre'], why: b('**Rouvrir** is the traditional form. You also hear « réouvrir », because of la réouverture, but some reference books criticise it.', '**Rouvrir** est la forme traditionnelle. On entend aussi « réouvrir », à cause de la réouverture, mais des ouvrages de référence le critiquent.') },
      ],
      learn: b('Two words to praise a colleague: **indispensable** (we cannot do without them) and **irremplaçable** (nobody can take their place).', 'Deux mots pour dire du bien d’un collègue : **indispensable** (on a besoin de lui) et **irremplaçable** (personne ne peut prendre sa place).'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('A year later, Roxane sells the cabin. Complete her advert. Two words are not needed.', 'Un an plus tard, Roxane vend le chalet. Complétez son annonce. Deux mots sont en trop.'),
      text: 'À VENDRE, au bord de la rivière, à vingt minutes de Trois-Rivières\n\nJolie ___ en bois : un salon, une chambre, un poêle. Parfaite pour deux.\n\nPersonne n’y vit : elle est ___ depuis l’été dernier. Le toit est à ___, mais tout le reste est solide. L’eau et l’électricité marchent : elle est donc ___ dès aujourd’hui.\n\nVue ___ sur l’eau : personne ne pourra jamais construire devant.\n\nLe lit est compris dans le prix. Il est ___ : nous avons perdu les outils, et il ne passe pas par la porte.\n\nPrix ___ : vous ne trouverez pas moins cher dans la région !',
      bank: ['fillette', 'relire'],
      gaps: [
        { a: 'maisonnette', why: b('**Une maisonnette**: a small house. Une fillette is a small girl.', '**Une maisonnette** : une petite maison. Une fillette est une petite fille.') },
        { a: 'inhabitée', why: b('**Inhabitée**: nobody lives there.', '**Inhabitée** : personne n’y habite.') },
        { a: 'refaire', why: b('**À refaire**: that must be done again, because it is in a bad state.', '**À refaire** : en mauvais état, il faut le faire de nouveau.') },
        { a: 'habitable', why: b('**Habitable**: you can live there.', '**Habitable** : on peut y vivre.') },
        { a: 'imprenable', why: b('**Une vue imprenable**: a view that nobody can take from you.', '**Une vue imprenable** : une belle vue que personne ne pourra cacher.') },
        { a: 'indémontable', why: b('**In-dé-mont-able**: that cannot be taken apart. Four pieces in one word!', '**In-dé-mont-able** : qu’on ne peut pas démonter. Quatre éléments dans un seul mot !') },
        { a: 'imbattable', why: b('**Un prix imbattable**: so low that nobody can beat it.', '**Un prix imbattable** : si bas que personne ne fera mieux.') },
      ],
      learn: b('A trap for English speakers: **inhabité** means that nobody lives there. The opposite is **habité**. Une île **inhabitée** is a desert island.', 'Un piège quand on parle anglais : inhabited veut dire habité, mais **inhabité** veut dire que personne n’y habite. Une île **inhabitée** est déserte.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Un orage arrive. Pour protéger l’ordinateur, je l’ai ___.', options: ['débranché', 'rebranché', 'branché', 'embauché'], point: b('The prefixes dé- and re-', 'Les préfixes dé- et re-'), why: b('To protect it, you unplug it: **débrancher**.', 'Pour le protéger, on enlève la prise : **débrancher**.') },
      { task: 'same', level: 'B1', fr: 'Après les travaux, le musée **ouvrira de nouveau** en mai.', options: ['rouvrira', 'entrouvrira', 'découvrira', 'couvrira'], point: b('The prefixes dé- and re-', 'Les préfixes dé- et re-'), why: b('**Rouvrir**: to open again. Entrouvrir is to open a little.', '**Rouvrir** : ouvrir de nouveau. Entrouvrir, c’est ouvrir un peu.') },
      { task: 'gap', level: 'B1', fr: 'Un jour elle rit, le lendemain elle crie, et on ne sait jamais pourquoi : elle est ___.', options: ['imprévisible', 'prévisible', 'imprévue', 'prévoyante'], point: b('In-, im-, il-, ir-', 'In-, im-, il-, ir-'), why: b('Nobody can tell what she will do: **imprévisible**. Imprévu is said of an event.', 'On ne peut pas savoir ce qu’elle va faire : **imprévisible**. Imprévu se dit d’un événement.') },
      { task: 'situation', level: 'B1', fr: 'Vous achetez un pull en laine. Vous avez peur de l’abîmer. Vous demandez à la vendeuse :', options: ['Il est lavable en machine ?', 'Il est délavé en machine ?', 'Il est laveur en machine ?', 'Il est lavage en machine ?'], point: b('The suffix -able', 'Le suffixe -able'), why: b('**Lavable**: that can be washed. Délavé means faded.', '**Lavable** : qu’on peut laver. Délavé veut dire qui a perdu sa couleur.') },
      { task: 'error', level: 'B1', fr: '[[Il est déjà tard,]] [[et il me paraît]] [[inprobable]] [[que le livreur passe ce soir]].', answer: 2, fix: 'improbable', point: b('In-, im-, il-, ir-', 'In-, im-, il-, ir-'), why: b('Before p, in- becomes **im-**: improbable.', 'Devant p, in- devient **im-** : improbable.') },
    ],
  },
};

export default drill;

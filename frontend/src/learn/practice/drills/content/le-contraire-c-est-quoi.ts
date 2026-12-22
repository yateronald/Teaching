// A2 vocabulary, a workshop: opposites, with twins who agree on nothing.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-contraire-c-est-quoi',
  memo: {
    title: b('One word, several opposites', 'Un mot, plusieurs contraires'),
    body: b(
      'Look at the **noun**: it chooses the opposite. Un sac **léger** is not heavy (lourd), but un café **léger** is not strong (fort).\n\nTwo ways to give the opposite: another word (**plein / vide**), or ne… pas (**il n’est pas plein**).\n\nVerbs have opposites too: **allumer / éteindre** la lampe, **gagner / perdre** un match, **réussir / rater** un examen.\n\nRemember the feminine: sec, **sèche** · léger, **légère** · gratuit, **gratuite** · étroit, **étroite**.',
      'Regardez le **nom** : c’est lui qui choisit le contraire. Un sac **léger** n’est pas lourd, mais un café **léger** n’est pas fort.\n\nIl y a deux façons de dire le contraire : un autre mot (**plein / vide**), ou ne… pas (**il n’est pas plein**).\n\nLes verbes aussi ont des contraires : **allumer / éteindre** la lampe, **gagner / perdre** un match, **réussir / rater** un examen.\n\nN’oubliez pas le féminin : sec, **sèche** · léger, **légère** · gratuit, **gratuite** · étroit, **étroite**.',
    ),
    table: {
      head: [b('The word', 'Le mot'), b('With', 'Avec'), b('Its opposite', 'Son contraire')],
      rows: [
        ['léger', 'un sac', 'lourd'],
        ['léger', 'un café', 'fort'],
        ['clair', 'une couleur', 'foncé'],
        ['clair', 'une pièce', 'sombre'],
        ['libre', 'une place', 'occupé'],
        ['frais', 'du pain', 'rassis, dur'],
      ],
    },
    examples: [
      { fr: 'La rue est **étroite**, le camion ne passe pas.', note: b('Étroit is the opposite of large: narrow, wide.', 'Étroit est le contraire de large.') },
      { fr: 'Il est toujours **en avance**, et elle toujours **en retard**.', note: b('Early and late, for a person.', 'Avant l’heure, après l’heure.') },
      { fr: 'Je te **prête** mon vélo. Tu m’**empruntes** mon vélo.', note: b('To lend, to borrow: the same bike, two directions.', 'Le vélo est à moi : je le prête, et vous l’empruntez.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Alma and Dario are twins, but they are different in everything. Match each word with its opposite.', 'Alma et Dario sont jumeaux, mais tout est différent chez eux. Associez chaque mot à son contraire.'),
      pairs: [
        ['plein', 'vide'],
        ['propre', 'sale'],
        ['lourd', 'léger'],
        ['large', 'étroit'],
        ['neuf', 'usé'],
        ['mouillé', 'sec'],
        ['allumé', 'éteint'],
      ],
      learn: b('**Large** is a trap: une rue **large** is wide. For the size of a thing, say **grand**: un grand sac.', '**Large** parle de la distance d’un côté à l’autre : une rue **large**. Pour la taille, on dit **grand** : un grand sac.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Same meaning, or opposite?', 'Même sens ou contraire ?'), choices: [b('Same', 'Même sens'), b('Opposite', 'Contraire')],
      items: [
        { fr: 'gagner / perdre', a: 1 },
        { fr: 'commencer / débuter', a: 0, why: b('**Débuter** is a more formal word for commencer.', '**Débuter** est un mot plus soigné pour commencer.') },
        { fr: 'se souvenir / oublier', a: 1, why: b('**Se souvenir**: to remember. Oublier: to forget.', '**Se souvenir** : garder dans sa mémoire. Oublier : ne plus savoir.') },
        { fr: 'permis / interdit', a: 1, why: b('**Permis**: allowed. **Interdit**: forbidden.', '**Permis** : on peut le faire. **Interdit** : on n’a pas le droit.') },
        { fr: 'drôle / amusant', a: 0 },
        { fr: 'prêter / emprunter', a: 1, why: b('**Prêter**: to lend. **Emprunter**: to borrow.', '**Prêter** : donner pour un temps. **Emprunter** : prendre pour un temps.') },
        { fr: 'terminer / finir', a: 0 },
        { fr: 'réussir / échouer', a: 1, why: b('**Échouer**: to fail. In everyday French: rater.', '**Échouer** : ne pas réussir. On dit aussi rater.') },
        { fr: 'une erreur / une faute', a: 0, why: b('In a dictation, **une faute** and **une erreur** are the same thing.', 'Dans une dictée, **une faute** et **une erreur** sont la même chose.') },
        { fr: 'gratuit / payant', a: 1 },
        { fr: 'content / heureux', a: 0 },
        { fr: 'bruyant / silencieux', a: 1, why: b('**Bruyant**: noisy. The noun is le bruit.', '**Bruyant** : qui fait du bruit.') },
      ],
      learn: b('**Emprunter à**, **prêter à**: the same small word. Alma emprunte un livre **à** Dario. Dario prête un livre **à** Alma.', '**Emprunter à**, **prêter à** : le petit mot est le même. Alma emprunte un livre **à** Dario. Dario prête un livre **à** Alma.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Meet the twins of Namur. Choose the opposite that goes with the noun.', 'Voici les jumeaux de Namur. Choisissez le contraire qui va avec le nom.'),
      text: 'Alma et Dario sont nés le même jour, mais ils sont très différents.\n\nAlma voyage avec un petit sac ___. La valise de Dario, elle, est toujours trop lourde.\n\nLe frigo d’Alma est plein de légumes. Le frigo de Dario est ___ : il mange au restaurant.\n\nAlma est toujours en avance. Dario est toujours ___.\n\nLe matin, elle boit un café léger. Lui, il aime le café très ___.\n\nElle habite dans une rue calme. Il habite au-dessus d’un bar : sa rue est ___, même la nuit.\n\nChez elle, les murs sont bleu clair. Chez lui, ils sont bleu ___.\n\nMais ils ont un point commun : ils rient des mêmes blagues.',
      gaps: [
        { a: 'léger', o: ['léger', 'faible', 'facile'], why: b('For a weight, the opposite of lourd is **léger**.', 'Pour un poids, le contraire de lourd est **léger**.') },
        { a: 'vide', o: ['vide', 'libre', 'léger'], why: b('Plein, **vide**: nothing inside. **Libre** is for a seat or a person.', 'Plein, **vide** : il n’y a rien dedans. **Libre** se dit d’une place ou d’une personne.') },
        { a: 'en retard', o: ['en retard', 'en arrière', 'en panne'], why: b('En avance, **en retard**: after the time. En arrière is backwards.', 'En avance, **en retard** : après l’heure. En arrière est le contraire de en avant.') },
        { a: 'fort', o: ['fort', 'lourd', 'dur'], why: b('For coffee or tea, the opposite of léger is **fort**.', 'Pour le café ou le thé, le contraire de léger est **fort**.') },
        { a: 'bruyante', o: ['bruyante', 'brillante', 'tranquille'], why: b('Calme, **bruyante**: there is a lot of noise. Brillante is shiny.', 'Calme, **bruyante** : il y a beaucoup de bruit. Brillante veut dire pleine de lumière.') },
        { a: 'foncé', o: ['foncé', 'obscur', 'lourd'], why: b('For a colour, the opposite of clair is **foncé**. Obscur is for a place without light.', 'Pour une couleur, le contraire de clair est **foncé**. Obscur se dit d’un lieu sans lumière.') },
      ],
      learn: b('Always learn an adjective with a noun: un sac **léger** / **lourd**, un café **léger** / **fort**. The noun chooses.', 'Apprenez toujours un adjectif avec un nom : un sac **léger** / **lourd**, un café **léger** / **fort**. C’est le nom qui choisit.'),
    },
    {
      kind: 'categorize', prompt: b('Alma says one thing, Dario says the opposite. Which word does he need?', 'Alma dit une chose, Dario dit le contraire. De quel mot a-t-il besoin ?'),
      buckets: ['lourd', 'fort', 'foncé'],
      items: [
        { text: 'un carton léger', bucket: 0 }, { text: 'une valise légère', bucket: 0 }, { text: 'un colis léger', bucket: 0 },
        { text: 'un thé léger', bucket: 1 }, { text: 'un vent faible', bucket: 1 }, { text: 'une voix faible', bucket: 1 },
        { text: 'un vert clair', bucket: 2 }, { text: 'des yeux clairs', bucket: 2 }, { text: 'des cheveux clairs', bucket: 2 },
      ],
      explain: b('For a weight, say **lourd**. For a drink, the wind or a voice, say **fort**. For a colour, say **foncé**.', 'Pour un poids, on dit **lourd**. Pour une boisson, le vent ou une voix, on dit **fort**. Pour une couleur, on dit **foncé**.'),
      learn: b('**Clair** has several opposites: a colour is **foncée**, but a room without light is **sombre**. Un pantalon foncé, un couloir sombre.', '**Clair** a plusieurs contraires : une couleur est **foncée**, mais une pièce sans lumière est **sombre**. Un pantalon foncé, un couloir sombre.'),
    },
    {
      kind: 'table', prompt: b('Dario does the opposite of Alma. Write his verb.', 'Dario fait le contraire d’Alma. Écrivez son verbe.'),
      cols: [b('Alma…', 'Alma…'), b('Dario…', 'Dario…'), ''],
      rows: [
        ['ferme la porte', { a: ['ouvre'] }, 'la porte'],
        ['allume la télé', { a: ['éteint', 'ferme'] }, 'la télé'],
        ['gagne le match', { a: ['perd'] }, 'le match'],
        ['perd ses clés', { a: ['trouve', 'retrouve', 'garde'] }, 'ses clés'],
        ['achète un vélo', { a: ['vend'] }, 'un vélo'],
        ['monte l’escalier', { a: ['descend'] }, 'l’escalier'],
        ['réussit son examen', { a: ['rate', 'échoue à', 'loupe', 'manque'] }, 'son examen'],
      ],
      why: b('Think of the infinitives: ouvrir, **éteindre**, perdre, trouver, vendre, descendre, rater.', 'Pensez aux infinitifs : ouvrir, **éteindre**, perdre, trouver, vendre, descendre, rater.'),
      learn: b('**Perdre** has several opposites: **gagner** un match, **trouver** ses clés, **prendre** du poids. Again, the noun decides.', '**Perdre** a plusieurs contraires : on **gagne** un match, on **trouve** ses clés, on **prend** du poids. Là encore, le nom décide.'),
    },
    {
      kind: 'talk', who: 'Dario', prompt: b('Dario phones his sister. Answer for Alma.', 'Dario téléphone à sa sœur. Répondez à la place d’Alma.'),
      scene: b('Alma likes order and silence. All her life, she has waited for her brother.', 'Alma aime l’ordre et le silence. Elle a passé sa vie à attendre son frère.'),
      turns: [
        { them: 'Alma ! Ma salle de bain est en travaux. Je peux habiter chez toi une semaine ?' },
        { say: ['D’accord, mais laisse tout bien propre.', 'D’accord, mais laisse tout bien sale.', 'D’accord, mais laisse tout bien mouillé.'], why: b('Alma likes order: she wants a **propre** bathroom, a clean one.', 'Alma aime l’ordre : elle veut une salle de bain **propre**.') },
        { them: 'Promis ! Tu as une serviette pour moi ?' },
        { say: ['Oui, je te prête la bleue.', 'Oui, je t’emprunte la bleue.', 'Oui, tu me prêtes la bleue.'], why: b('The towel belongs to Alma: she **prête** it, and Dario emprunte it.', 'La serviette est à Alma : elle la **prête**, et Dario l’emprunte.') },
        { them: 'Merci. Samedi, j’invite dix amis chez toi, d’accord ?' },
        { say: ['Non ! Mes voisins détestent les soirées bruyantes.', 'Non ! Mes voisins détestent les soirées tranquilles.', 'Non ! Mes voisins détestent les soirées silencieuses.'], why: b('Ten friends make a lot of noise: une soirée **bruyante**.', 'Dix amis font beaucoup de bruit : la soirée est **bruyante**.') },
        { them: 'Bon… Et quand je sors de chez toi, je fais quoi ?' },
        { say: ['Tu éteins la lumière et tu fermes la porte.', 'Tu allumes la lumière et tu fermes la porte.', 'Tu éteins la lumière et tu ouvres la porte.'], why: b('**Éteindre** la lumière, **fermer** la porte: two different verbs.', 'On **éteint** la lumière et on **ferme** la porte : deux verbes différents.') },
        { them: 'Facile ! J’arrive demain à 18 heures, à l’heure !' },
        { say: ['À l’heure ? Toi ? Tu es toujours en retard !', 'À l’heure ? Toi ? Tu es toujours en avance !', 'À l’heure ? Toi ? Tu es toujours en avant !'], why: b('She has always waited for him: he is **en retard**.', 'Elle l’a toujours attendu : il est **en retard**.') },
      ],
      learn: b('In France, people say **éteindre la lumière**. In Canada, you will often hear **fermer la lumière**. The opposite: **allumer**, or ouvrir.', 'En France, on dit **éteindre la lumière**. Au Canada, on entend souvent **fermer la lumière**. Le contraire : **allumer**, ou ouvrir.'),
    },
    {
      kind: 'odd', prompt: b('Three words have nearly the same meaning. Which one says the opposite?', 'Trois mots ont presque le même sens. Lequel dit le contraire ?'),
      rounds: [
        { words: ['petit', 'grand', 'énorme', 'immense'], why: b('The other three are big: **énorme** and **immense** mean very big.', 'Les trois autres parlent d’une grande taille : **énorme** et **immense** veulent dire très grand.') },
        { words: ['gratuit', 'cher', 'coûteux', 'hors de prix'], why: b('The other three cost a lot of money. **Gratuit**: you pay nothing.', 'Les trois autres coûtent beaucoup d’argent. **Gratuit** : on ne paie rien.') },
        { words: ['lentement', 'vite', 'rapidement', 'à toute vitesse'], why: b('The other three mean fast. **Lentement**: slowly.', 'Les trois autres veulent dire en peu de temps. **Lentement** : sans se presser.') },
        { words: ['méchant', 'gentil', 'aimable', 'sympathique'], why: b('The other three are nice. **Méchant**: who wants to hurt people.', 'Les trois autres sont des qualités. **Méchant** : qui veut faire du mal.') },
      ],
      learn: b('**Hors de prix**: much too expensive. Its opposite, **bon marché**, never changes: des chaussures **bon marché**.', '**Hors de prix** : beaucoup trop cher. Le contraire, **bon marché**, ne change jamais : des chaussures **bon marché**.'),
    },
    {
      kind: 'rewrite', prompt: b('Say the same thing with the opposite word. Its first letters are given.', 'Dites la même chose avec le mot contraire. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Ce sac n’est **pas lourd**. (lé…)', start: 'Ce sac est', answers: ['léger'], why: b('For a weight: lourd, **léger**.', 'Pour un poids : lourd, **léger**.') },
        { from: 'La rue de Dario n’est **pas large**. (ét…)', start: 'La rue de Dario est', answers: ['étroite'], why: b('Une rue is feminine: **étroite**.', 'Le mot rue est féminin : **étroite**.') },
        { from: 'L’entrée du musée n’est **pas payante**. (gra…)', start: 'L’entrée du musée est', answers: ['gratuite'], why: b('Une entrée is feminine: **gratuite**.', 'Le mot entrée est féminin : **gratuite**.') },
        { from: 'Les chaussures d’Alma ne sont **pas sèches**. (mou…)', start: 'Les chaussures d’Alma sont', answers: ['mouillées'], why: b('Sec, sèche, and the opposite: mouillé, **mouillées** in the feminine plural.', 'Sec, sèche, et le contraire : mouillé, **mouillées** au féminin pluriel.') },
        { from: 'Dario **n’a pas réussi** son permis de conduire. (ra…)', start: 'Dario a', answers: ['raté son permis de conduire', 'raté son permis'], why: b('**Rater** un examen: everyday French. More formal: échouer à un examen.', '**Rater** un examen est courant. Plus soigné : échouer à un examen.') },
      ],
      learn: b('French speakers often praise with a negative: **Ce n’est pas mauvais !** often means that it is good.', 'En français, on fait souvent un compliment avec une négation : **Ce n’est pas mauvais !** veut souvent dire que c’est bon.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Cette chaise est libre ? Non, désolé, elle est ___.', options: ['occupée', 'pleine', 'fermée', 'ouverte'], point: b('The opposite depends on the noun', 'Le contraire dépend du nom'), why: b('For a seat: libre, **occupée**. Pleine is for a glass or a bottle.', 'Pour une place : libre, **occupée**. Pleine se dit d’une bouteille ou d’une salle.') },
      { task: 'gap', level: 'A2', fr: 'Ce pain était frais lundi. Aujourd’hui, il est ___ : je vais le mettre dans la soupe.', options: ['dur', 'lourd', 'fort', 'foncé'], point: b('The opposite depends on the noun', 'Le contraire dépend du nom'), why: b('After a few days, fresh bread becomes **dur**: hard. You can also say **rassis**: stale.', 'Après quelques jours, le pain frais devient **dur**. On dit aussi du pain **rassis**.') },
      { task: 'same', level: 'A2', fr: 'Elle a trouvé un manteau **bon marché**.', options: ['pas cher', 'très cher', 'très chaud', 'pas chaud'], point: b('Prices', 'Les prix'), why: b('**Bon marché**: you do not pay much. The opposite is cher.', '**Bon marché** : on ne paie pas beaucoup. Le contraire est cher.') },
      { task: 'gap', level: 'A2', fr: 'Attention, on vient de laver le sol : il est encore ___.', options: ['mouillé', 'sec', 'vide', 'usé'], point: b('Opposites of every day', 'Les contraires du quotidien'), why: b('There is still water on it: **mouillé**. The opposite is sec.', 'Il y a encore de l’eau dessus : il est **mouillé**. Le contraire est sec.') },
      { task: 'situation', level: 'A2', fr: 'Vous n’avez pas réussi votre examen. Vous annoncez la mauvaise nouvelle à une amie :', options: ['J’ai raté mon examen.', 'J’ai passé mon examen.', 'J’ai préparé mon examen.', 'J’ai terminé mon examen.'], point: b('Exams: réussir, rater', 'Les examens : réussir, rater'), why: b('**Rater** is the opposite of réussir. Passer un examen only means to take it.', '**Rater** est le contraire de réussir. Passer un examen, c’est seulement y participer.') },
    ],
  },
};

export default drill;

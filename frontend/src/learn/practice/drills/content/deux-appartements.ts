// A2 grammar, a story: comparatives and superlatives, to choose between two flats in Nantes.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'deux-appartements',
  memo: {
    title: b('Comparing two things, or all of them', 'Comparer deux choses, ou toutes'),
    body: b(
      '**With an adjective or an adverb**: plus, moins, aussi… que. Il est **plus** grand **que** l’autre. Il marche **aussi** vite **que** moi.\n\n**With a noun**: plus de, moins de, autant de… que. Il a **autant de** fenêtres.\n\n**With a verb**: plus, moins, autant… que. Il coûte **autant**.\n\n**The best, the most**: le, la, les + plus or moins, then **de**. C’est **la plus** belle rue **de** la ville.\n\nTwo words change: bon becomes **meilleur**, bien becomes **mieux**. Do not say plus bon or plus bien.',
      '**Avec un adjectif ou un adverbe** : plus, moins, aussi… que. Il est **plus** grand **que** l’autre. Il marche **aussi** vite **que** moi.\n\n**Avec un nom** : plus de, moins de, autant de… que. Il a **autant de** fenêtres.\n\n**Avec un verbe** : plus, moins, autant… que. Il coûte **autant**.\n\n**Pour dire le premier de tous** : le, la, les + plus ou moins, puis **de**. C’est **la plus** belle rue **de** la ville.\n\nDeux mots changent : bon devient **meilleur**, bien devient **mieux**. On ne dit ni plus bon, ni plus bien.',
    ),
    table: {
      head: ['', '+', '=', '−'],
      rows: [
        [b('Adjective', 'Adjectif'), 'plus grand que', 'aussi grand que', 'moins grand que'],
        [b('Noun', 'Nom'), 'plus de place que', 'autant de place que', 'moins de place que'],
        [b('Verb', 'Verbe'), 'il coûte plus que', 'il coûte autant que', 'il coûte moins que'],
        ['bon', 'meilleur que', 'aussi bon que', 'moins bon que'],
        ['bien', 'mieux que', 'aussi bien que', 'moins bien que'],
      ],
    },
    examples: [
      { fr: 'Le salon est **aussi clair que** la cuisine.', note: b('Clair is an adjective: aussi.', 'Clair est un adjectif : aussi.') },
      { fr: 'Cette boulangerie est **meilleure que** l’autre.', note: b('Meilleur agrees, like bon: meilleure.', 'Meilleur s’accorde, comme bon : meilleure.') },
      { fr: 'C’est la pièce **la plus** froide **de** l’appartement.', note: b('After the noun, the article comes back: **la** pièce **la** plus froide.', 'Après le nom, on répète l’article : **la** pièce **la** plus froide.') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('Camille and Tidiane look for a flat in Nantes. They have five adverts. « Le centre est plus grand que le studio, mais plus petit que Chantenay. Doulon est moins grand que la maison, mais plus grand que Chantenay. » Rank the adverts by size.', 'Camille et Tidiane cherchent un logement à Nantes. Ils ont cinq annonces. « Le centre est plus grand que le studio, mais plus petit que Chantenay. Doulon est moins grand que la maison, mais plus grand que Chantenay. » Classez les annonces par taille.'),
      ends: [b('The smallest', 'Le plus petit'), b('The biggest', 'Le plus grand')],
      items: [
        { fr: 'le studio', tr: 'the studio' },
        { fr: 'l’appartement du centre', tr: 'the flat in the city centre' },
        { fr: 'l’appartement de Chantenay', tr: 'the flat in Chantenay' },
        { fr: 'l’appartement de Doulon', tr: 'the flat in Doulon' },
        { fr: 'la maison', tr: 'the house' },
      ],
      why: b('Studio, then the centre, then Chantenay. Chantenay is smaller than Doulon, and Doulon is smaller than the house.', 'Le studio, puis le centre, puis Chantenay. Chantenay est plus petit que Doulon, et Doulon est plus petit que la maison.'),
      learn: b('To ask for a lower price, say **moins cher**: vous avez quelque chose de **moins cher** ? You will also read **meilleur marché**, less common in speech.', 'Pour demander un prix plus bas, dites **moins cher** : vous avez quelque chose de **moins cher** ? On lit aussi **meilleur marché**, plus rare à l’oral.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Doulon and the house are too expensive, the studio is too small. Two flats are left. Read the notes, then complete.', 'Doulon et la maison sont trop chers, le studio est trop petit. Il reste deux appartements. Lisez les notes, puis complétez.'),
      text: 'Le centre : 42 m², 2 pièces, 4 fenêtres, 780 euros par mois. Travail de Camille : 8 minutes.\n\nChantenay : 58 m², 3 pièces, 4 fenêtres, 780 euros par mois. Travail de Camille : 30 minutes.\n\nL’appartement du centre est ___ petit que l’appartement de Chantenay. Il a ___ pièces, mais il a ___ fenêtres.\n\nLe loyer ? Le centre est ___ cher que Chantenay.\n\nLe travail de Camille est plus près du centre ___ de Chantenay.\n\nMais avec 58 m², Chantenay est le ___ grand des deux.',
      gaps: [
        { a: 'plus', o: ['plus', 'moins', 'aussi'], why: b('42 m² and 58 m²: the centre is smaller, **plus petit**.', '42 m² et 58 m² : le centre est **plus petit**.') },
        { a: 'moins de', o: ['moins de', 'moins', 'plus de'], why: b('2 rooms and 3 rooms. With a noun: moins **de** pièces.', '2 pièces et 3 pièces. Avec un nom : moins **de** pièces.') },
        { a: 'autant de', o: ['autant de', 'aussi', 'autant'], why: b('4 windows and 4 windows. With a noun: autant **de** fenêtres.', '4 fenêtres et 4 fenêtres. Avec un nom : autant **de** fenêtres.') },
        { a: 'aussi', o: ['aussi', 'autant', 'plus'], why: b('The same rent. With an adjective: **aussi** cher.', 'Le même loyer. Avec un adjectif : **aussi** cher.') },
        { a: 'que', o: ['que', 'comme', 'mais'], why: b('Plus près… **que**: the second part of the comparison starts with que.', 'Plus près… **que** : la deuxième partie de la comparaison commence par que.') },
        { a: 'plus', o: ['plus', 'moins', 'mieux'], why: b('58 m² is more than 42: **le plus** grand.', '58 m², c’est plus que 42 : **le plus** grand.') },
      ],
      learn: b('After **que**, use moi, toi, lui, elle, nous, vous, eux: il est plus grand que **moi**, elle gagne autant que **lui**.', 'Après **que**, on emploie moi, toi, lui, elle, nous, vous, eux : il est plus grand que **moi**, elle gagne autant que **lui**.'),
    },
    {
      kind: 'categorize', prompt: b('« C’est pareil ! » Which word goes with each one?', '« C’est pareil ! » Quel mot va avec chacun ?'),
      buckets: ['aussi…', 'autant de…', '… autant'],
      items: [
        { text: 'grand', bucket: 0 }, { text: 'cher', bucket: 0 }, { text: 'vite', bucket: 0 }, { text: 'souvent', bucket: 0 },
        { text: 'bruit', bucket: 1 }, { text: 'lumière', bucket: 1 }, { text: 'voisins', bucket: 1 }, { text: 'fenêtres', bucket: 1 },
        { text: 'il paie', bucket: 2 }, { text: 'il dort', bucket: 2 }, { text: 'il marche', bucket: 2 },
      ],
      explain: b('**Aussi** + adjective or adverb, **autant de** + noun, verb + **autant**.', '**Aussi** + adjectif ou adverbe, **autant de** + nom, verbe + **autant**.'),
      learn: b('**Aussi** has two lives: elle est **aussi** grande que moi (as tall as me), and moi **aussi** (me too).', '**Aussi** a deux emplois : elle est **aussi** grande que moi (la même taille), et moi **aussi** (la même chose pour moi).'),
    },
    {
      kind: 'talk', who: 'Mme Cassard', prompt: b('Camille and Tidiane visit the flat in the centre. Answer the estate agent.', 'Camille et Tidiane visitent l’appartement du centre. Répondez à l’agente immobilière.'),
      scene: b('Mme Cassard wants to rent this flat today. A bus goes by under the window.', 'Mme Cassard veut louer cet appartement aujourd’hui. Un bus passe sous la fenêtre.'),
      turns: [
        { them: 'Alors, cet appartement vous plaît ?' },
        { say: ['Oui, mais il est moins grand que l’autre.', 'Oui, mais il est moins grand de l’autre.', 'Oui, mais il est moins de grand que l’autre.'], why: b('With an adjective: moins grand **que**.', 'Avec un adjectif : moins grand **que**.') },
        { them: 'C’est vrai, mais il est très clair.' },
        { say: ['Oui, mais dans cette rue, il y a plus de bruit.', 'Oui, mais dans cette rue, il y a plus bruit.', 'Oui, mais dans cette rue, il y a plus du bruit.'], why: b('With a noun: plus **de** bruit.', 'Avec un nom : plus **de** bruit.') },
        { them: 'Oh, un petit bus de temps en temps… Et quel quartier !' },
        { say: ['Oui, c’est le meilleur quartier pour sortir.', 'Oui, c’est le mieux quartier pour sortir.', 'Oui, c’est le plus bon quartier pour sortir.'], why: b('Un bon quartier, so le **meilleur** quartier.', 'Un bon quartier, donc le **meilleur** quartier.') },
        { them: 'Et vous êtes à huit minutes de votre travail. On se lève plus tard !' },
        { say: ['Peut-être, mais à Chantenay, on dort mieux.', 'Peut-être, mais à Chantenay, on dort meilleur.', 'Peut-être, mais à Chantenay, on dort plus bien.'], why: b('Dormir bien, so dormir **mieux**.', 'Dormir bien, donc dormir **mieux**.') },
        { them: 'Alors, quel appartement choisissez-vous ?' },
        { say: ['Le plus calme des deux, madame.', 'Plus calme des deux, madame.', 'Le plus calme que les deux, madame.'], why: b('One of the two: **le** plus calme **des** deux.', 'Un des deux : **le** plus calme **des** deux.') },
      ],
      learn: b('The s of **plus** is silent in plus grand. But in « J’en veux plus » (I want more), you hear it: without the s, it means no more.', 'Le s de **plus** est muet dans plus grand. Mais dans « J’en veux plus » (davantage), on l’entend : sans le s, la phrase veut dire le contraire.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Meilleur or mieux?', 'Meilleur ou mieux ?'), choices: ['meilleur', 'mieux'],
      items: [
        { fr: 'Voici le ___ restaurant de la rue.', a: 0, why: b('With a noun: le meilleur **restaurant**.', 'Avec un nom : le meilleur **restaurant**.') },
        { fr: 'Tu cuisines ___ que moi.', a: 1 },
        { fr: 'On voit ___ la Loire du troisième étage.', a: 1, why: b('With a verb: on **voit** mieux.', 'Avec un verbe : on **voit** mieux.') },
        { fr: 'J’ai trouvé un ___ prix sur Internet.', a: 0 },
        { fr: 'Tidiane était malade, mais il va ___.', a: 1, why: b('Aller bien, aller **mieux**.', 'Aller bien, aller **mieux**.') },
        { fr: 'Son ___ ami habite à Doulon.', a: 0 },
        { fr: 'Elle a un ___ salaire qu’avant.', a: 0, why: b('With a noun: un meilleur **salaire**.', 'Avec un nom : un meilleur **salaire**.') },
        { fr: 'Il vaut ___ visiter avant de signer.', a: 1, why: b('**Il vaut mieux** + infinitive: it is wiser to.', '**Il vaut mieux** + infinitif : c’est plus prudent.') },
        { fr: 'Avec mes lunettes, je lis ___.', a: 1 },
        { fr: 'C’est un ___ quartier pour les enfants.', a: 0 },
        { fr: 'De toute la famille, c’est elle qui chante le ___.', a: 1, why: b('With a verb: elle **chante** le mieux.', 'Avec un verbe : elle **chante** le mieux.') },
      ],
      learn: b('Test: take the comparison away. Un **bon** prix, so un **meilleur** prix. Je dors **bien**, so je dors **mieux**.', 'Test : enlevez la comparaison. Un **bon** prix, donc un **meilleur** prix. Je dors **bien**, donc je dors **mieux**.'),
    },
    {
      kind: 'order', prompt: b('In Chantenay, Tidiane opens the window and calls Camille. Build his sentence. One word is not needed.', 'À Chantenay, Tidiane ouvre la fenêtre et appelle Camille. Construisez sa phrase. Un mot est en trop.'),
      words: ['C’est', 'la', 'plus', 'belle', 'vue', 'du', 'quartier'], extra: ['dans'], tr: 'It is the most beautiful view in the area.',
      explain: b('Belle stands before the noun: **la plus belle** vue. Then **de** + le quartier: du quartier.', 'Belle se place devant le nom : **la plus belle** vue. Puis **de** + le quartier : du quartier.'),
      learn: b('English says the best **in** the world, French says **de**: le meilleur **du** monde, la plus grande ville **du** pays.', 'Après le plus, le moins, le meilleur, on dit **de**, et non dans : le meilleur **du** monde, la plus grande ville **du** pays.'),
    },
    {
      kind: 'rewrite', prompt: b('Say the same thing from the other side.', 'Dites la même chose, mais dans l’autre sens.'),
      rounds: [
        { from: 'La chambre est plus petite que le salon.', start: 'Le salon est', answers: ['plus grand que la chambre', 'moins petit que la chambre'], why: b('The opposite adjective, and le salon is masculine: plus **grand**.', 'L’adjectif contraire, et le salon est masculin : plus **grand**.') },
        { from: 'À Chantenay, il y a moins de bruit qu’au centre.', start: 'Au centre, il y a', answers: ['plus de bruit qu’à Chantenay', 'davantage de bruit qu’à Chantenay'], why: b('With a noun: **plus de** bruit.', 'Avec un nom : **plus de** bruit.') },
        { from: 'Tidiane cuisine mieux que Camille.', start: 'Camille cuisine', answers: ['moins bien que Tidiane', 'moins bien que lui', 'plus mal que Tidiane', 'plus mal que lui'], why: b('Mieux is plus + bien. The other side is **moins bien**.', 'Mieux, c’est plus + bien. Dans l’autre sens : **moins bien**.') },
        { from: 'Tous les autres appartements de la rue sont moins chers.', start: 'C’est l’appartement', answers: ['le plus cher de la rue', 'le plus cher de toute la rue', 'qui est le plus cher de la rue'], why: b('The first of all: **le plus** cher **de** la rue.', 'Le premier de tous : **le plus** cher **de** la rue.') },
      ],
      learn: b('For better, do not say plus bon: say **meilleur**. For worse, **plus mauvais** is right, and you can also say **pire**.', 'Avec bon, on dit **meilleur**, et non plus bon. Avec mauvais, on a le choix : **plus mauvais** ou **pire**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Two weeks later, Camille writes to a friend. Complete the email and discover the surprise.', 'Deux semaines plus tard, Camille écrit à une amie. Complétez le mail et découvrez la surprise.'),
      text: 'Objet : Nous avons choisi !\n\nChère Charlotte,\n\nNous habitons à Chantenay ! C’est ___ loin de mon travail que le centre : trente minutes au lieu de huit. Mais nous avons ___ place, et la ___ vue de la rue.\n\nNous dormons beaucoup ___ qu’avant. Et la boulangerie d’en bas fait les ___ croissants de Nantes.\n\nUne seule surprise : notre voisin du dessous, c’est mon directeur ! Il part au bureau à la même heure que moi, et il m’emmène en voiture.\n\nC’est le trajet ___ rapide de ma vie : dix minutes. Mais aussi le plus long : il chante !\n\nCamille',
      gaps: [
        { a: 'plus', o: ['plus', 'moins', 'aussi'], why: b('Thirty minutes instead of eight: **plus** loin.', 'Trente minutes au lieu de huit : **plus** loin.') },
        { a: 'plus de', o: ['plus de', 'plus', 'plus de la'], why: b('With a noun: plus **de** place.', 'Avec un nom : plus **de** place.') },
        { a: 'meilleure', o: ['meilleure', 'mieux', 'plus bonne'], why: b('Une bonne vue, so la **meilleure** vue. It agrees with vue.', 'Une bonne vue, donc la **meilleure** vue. Il s’accorde avec vue.') },
        { a: 'mieux', o: ['mieux', 'meilleur', 'bien'], why: b('Dormir bien, dormir **mieux**. With que, you need a comparison.', 'Dormir bien, dormir **mieux**. Avec que, il faut une comparaison.') },
        { a: 'meilleurs', o: ['meilleurs', 'mieux', 'plus bons'], why: b('De bons croissants, so les **meilleurs** croissants.', 'De bons croissants, donc les **meilleurs** croissants.') },
        { a: 'le plus', o: ['le plus', 'plus', 'le mieux'], why: b('After the noun, the article comes back: le trajet **le plus** rapide.', 'Après le nom, on répète l’article : le trajet **le plus** rapide.') },
      ],
      learn: b('Two places for the superlative: **la plus belle** vue (short adjectives before the noun), le trajet **le plus rapide** (after the noun, two articles).', 'Le superlatif a deux places : **la plus belle** vue (adjectif court, avant le nom), le trajet **le plus rapide** (après le nom, avec deux articles).'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Ma sœur est ___ grande que moi : nous mesurons toutes les deux 1 m 70.', options: ['aussi', 'plus', 'autant', 'moins'], point: b('The same: aussi, autant', 'L’égalité : aussi, autant'), why: b('The same height, with an adjective: **aussi** grande.', 'La même taille, avec un adjectif : **aussi** grande.') },
      { task: 'gap', level: 'A2', fr: 'C’est ___ vélo du magasin, mais il coûte cher.', options: ['le meilleur', 'le mieux', 'le plus bon', 'le plus bien'], point: b('Meilleur or mieux', 'Meilleur ou mieux'), why: b('Un bon vélo, so **le meilleur** vélo.', 'Un bon vélo, donc **le meilleur** vélo.') },
      { task: 'gap', level: 'A2', fr: 'Il y a ___ voitures le dimanche que le lundi.', options: ['moins de', 'moins', 'moins des', 'le moins de'], point: b('Comparing with a noun', 'La comparaison avec un nom'), why: b('With a noun: moins **de** voitures.', 'Avec un nom : moins **de** voitures.') },
      { task: 'same', level: 'A2', fr: 'À cette heure, le bus est **moins rapide que** le vélo.', options: ['plus lent que', 'plus rapide que', 'aussi rapide que', 'moins lent que'], point: b('Plus, moins and the opposite', 'Plus, moins et le contraire'), why: b('Lent is the opposite of rapide: **plus lent que**.', 'Lent est le contraire de rapide : **plus lent que**.') },
      { task: 'error', level: 'A2', fr: '[[Depuis lundi,]] [[Tania va]] [[beaucoup meilleur]] : [[elle a repris le travail]].', answer: 2, fix: 'beaucoup mieux', point: b('Meilleur or mieux', 'Meilleur ou mieux'), why: b('With a verb: aller bien, aller **mieux**.', 'Avec un verbe : aller bien, aller **mieux**.') },
    ],
  },
};

export default drill;

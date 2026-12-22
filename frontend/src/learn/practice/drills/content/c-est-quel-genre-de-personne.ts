// A2 vocabulary, a workshop: what people look like and what they are like.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'c-est-quel-genre-de-personne',
  memo: {
    title: b('Describing someone', 'Décrire quelqu’un'),
    body: b(
      '**Être** + adjective: il est grand, elle est bavarde.\n\n**Avoir** + an age or a part of the body: il a trente ans, il a **les** yeux verts, elle a **les** cheveux frisés.\n\n**Avoir l’air** + adjective is what you see: elle a l’air timide.\n\nWords to know: **mince** (slim), **frisé** (curly), **chauve** (bald), **timide** (shy), **bavard** (who talks a lot), **têtu** (stubborn).\n\nThe adjective agrees with the person: look at the table.',
      '**Être** + adjectif : il est grand, elle est bavarde.\n\n**Avoir** + l’âge ou une partie du corps : il a trente ans, il a **les** yeux verts, elle a **les** cheveux frisés.\n\n**Avoir l’air** + adjectif : ce qu’on voit. Elle a l’air timide.\n\nÀ connaître : **mince** (le contraire de gros), **chauve** (sans cheveux), **timide** (qui n’ose pas parler), **bavard** (qui parle beaucoup), **têtu** (qui ne change pas d’avis).\n\nL’adjectif s’accorde avec la personne : regardez le tableau.',
    ),
    table: {
      head: ['', b('He is', 'Il est'), b('She is', 'Elle est')],
      rows: [
        ['+ e', 'bavard, têtu', 'bavarde, têtue'],
        ['-eux, -euse', 'généreux', 'généreuse'],
        ['-eur, -euse', 'travailleur', 'travailleuse'],
        ['-if, -ive', 'sportif', 'sportive'],
        [b('double letter + e', 'lettre double + e'), 'gentil', 'gentille'],
        [b('no change', 'pas de changement'), 'timide, mince', 'timide, mince'],
      ],
    },
    examples: [
      { fr: 'Elle **a les** cheveux longs et elle **est** très drôle.', note: b('Avoir for the hair, être for the character.', 'Avoir pour les cheveux, être pour le caractère.') },
      { fr: '**C’est quel genre de personne ?**', note: b('What is he or she like?', 'On demande une description, surtout du caractère.') },
      { fr: 'Yanis est **une personne** sérieus**e**.', note: b('Une personne is a feminine word, for a man too.', 'Une personne est un mot féminin, pour un homme aussi.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Hair, body or character? Sort the words.', 'Les cheveux, le corps ou le caractère ? Classez les mots.'),
      buckets: [b('the hair', 'les cheveux'), b('the body', 'le corps'), b('the character', 'le caractère')],
      items: [
        { text: 'frisé', bucket: 0 }, { text: 'mince', bucket: 1 }, { text: 'têtu', bucket: 2 },
        { text: 'roux', bucket: 0 }, { text: 'musclé', bucket: 1 }, { text: 'bavard', bucket: 2 },
        { text: 'châtain', bucket: 0 }, { text: 'gros', bucket: 1 }, { text: 'timide', bucket: 2 },
      ],
      explain: b('**Châtain** is a colour between blond and dark brown. Be careful with **gros** (fat): the word can hurt.', '**Châtain** est une couleur entre blond et brun. Attention avec **gros** : ce mot peut blesser.'),
      learn: b('Red hair is **roux**: un homme **roux**, une femme **rousse**. Des cheveux rouges are dyed bright red.', 'Pour les cheveux, on dit **roux** : un homme **roux**, une femme **rousse**. Des cheveux rouges sont teints en rouge vif.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Être or avoir?', 'Être ou avoir ?'), choices: ['être', 'avoir'],
      items: [
        { fr: 'Elle ___ les cheveux longs.', a: 1 },
        { fr: 'Mon frère ___ très bavard.', a: 0 },
        { fr: 'Ma voisine ___ trente ans.', a: 1, why: b('An age: **avoir**.', 'Pour l’âge : **avoir**.') },
        { fr: 'Il ___ une moustache.', a: 1, why: b('**Une moustache** is above the mouth. Under the mouth, it is une barbe.', '**Une moustache** est au-dessus de la bouche. En dessous, c’est une barbe.') },
        { fr: 'Mon grand-père ___ chauve.', a: 0, why: b('**Chauve** is an adjective: bald.', '**Chauve** est un adjectif : sans cheveux.') },
        { fr: 'Leur bébé ___ blond.', a: 0 },
        { fr: 'Ma cousine ___ les yeux marron.', a: 1, why: b('A part of the body: **avoir les** yeux…', 'Une partie du corps : **avoir les** yeux…') },
        { fr: 'Elle ___ toujours de bonne humeur.', a: 0, why: b('**Être de bonne humeur**: to be in a good mood.', '**Être de bonne humeur** : être content, sourire.') },
        { fr: 'Le nouveau professeur ___ un grand sourire.', a: 1 },
        { fr: 'Ses deux filles ___ rousses.', a: 0 },
      ],
      learn: b('The colour **marron** never takes an s: des yeux **marron**. It is the name of a chestnut, used as a colour.', 'La couleur **marron** ne prend pas de s : des yeux **marron**. C’est le nom d’un fruit, utilisé comme une couleur.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Wassim lives in Tunis. Saturday, he must meet his girlfriend’s grandmother at the airport. He has never seen her! Complete the email.', 'Wassim habite à Tunis. Samedi, il va chercher à l’aéroport la grand-mère de son amie. Il ne l’a jamais vue ! Complétez le mail.'),
      text: 'Objet : ma grand-mère arrive samedi !\n\nMon cher Wassim,\n\nMerci d’aller chercher ma grand-mère. Elle est facile à reconnaître : elle est petite et ___, elle a les cheveux blancs et ___, et elle porte des lunettes rouges.\n\nAu début, elle ___ l’air timide : elle ne dit pas un mot. Mais après cinq minutes, elle devient très ___ : elle parle à tout le monde, même aux chiens !\n\nElle est ___ : elle a toujours un cadeau dans son sac. Un conseil : ne lui dis pas non. Elle est ___ : elle ne change jamais d’avis.\n\nBon courage !\nBlanche',
      gaps: [
        { a: 'mince', o: ['mince', 'étroite', 'basse'], why: b('A person is **mince**. Étroit and bas describe things: une rue étroite, une table basse.', 'Une personne est **mince**. Étroit et bas décrivent des choses : une rue étroite, une table basse.') },
        { a: 'frisés', o: ['frisés', 'pliés', 'tournés'], why: b('Hair with small curls: des cheveux **frisés**. You fold (plier) a shirt.', 'Des cheveux avec des boucles : des cheveux **frisés**. On plie une chemise.') },
        { a: 'a', o: ['a', 'est', 'fait'], why: b('**Avoir l’air** timide: to look shy.', 'On dit **avoir l’air** : elle a l’air timide.') },
        { a: 'bavarde', o: ['bavarde', 'discrète', 'sérieuse'], why: b('She talks to everybody: **bavarde**. Discrète is the opposite.', 'Elle parle à tout le monde : **bavarde**. Discrète est le contraire.') },
        { a: 'généreuse', o: ['généreuse', 'généreux', 'égoïste'], why: b('She likes to give: **généreuse**, in the feminine.', 'Elle aime donner : **généreuse**, au féminin.') },
        { a: 'têtue', o: ['têtue', 'polie', 'patiente'], why: b('She never changes her mind: **têtue**.', 'Elle ne change jamais d’avis : **têtue**.') },
      ],
      learn: b('**Mince** is neutral or kind. **Maigre** means too thin: do not use it as a compliment.', '**Mince** est neutre ou gentil. **Maigre** veut dire trop mince : ce n’est pas un compliment.'),
    },
    {
      kind: 'talk', who: 'L’hôtesse', prompt: b('At the airport, Wassim cannot see any lady with white hair. Answer for him.', 'À l’aéroport, Wassim ne voit pas de dame aux cheveux blancs. Répondez à sa place.'),
      scene: b('The plane from Paris landed an hour ago.', 'L’avion de Paris est arrivé il y a une heure.'),
      turns: [
        { them: 'Bonjour, monsieur. Vous cherchez quelqu’un ?' },
        { say: ['Oui, une dame de soixante-quinze ans.', 'Oui, une dame avec soixante-quinze ans.', 'Oui, une dame à soixante-quinze ans.'], why: b('After a noun, the age comes with **de**: une dame **de** 75 ans. With a verb: elle **a** 75 ans.', 'Après un nom, l’âge s’introduit avec **de** : une dame **de** 75 ans. Avec un verbe : elle **a** 75 ans.') },
        { them: 'Elle est comment ?' },
        { say: ['Elle est petite et elle a les cheveux blancs.', 'Elle est petite et elle est les cheveux blancs.', 'Elle va très bien, merci. Et vous ?'], why: b('« Elle est comment ? » asks for a description. For the hair, use **avoir**.', '« Elle est comment ? » demande une description. Pour les cheveux, on utilise **avoir**.') },
        { them: 'Au café, une dame parle avec tous les clients depuis une demi-heure.' },
        { say: ['C’est sûrement elle : elle est très bavarde !', 'C’est sûrement elle : elle est très timide !', 'C’est sûrement elle : elle est très égoïste !'], why: b('She talks to everybody: **bavarde**.', 'Elle parle avec tout le monde : **bavarde**.') },
        { them: 'Mais cette dame n’a pas les cheveux blancs. Elle est rousse !' },
        { say: ['Alors, elle a changé de couleur !', 'Alors, elle a changé de caractère !', 'Alors, elle a changé de taille !'], why: b('**Rousse** is a hair colour. **La taille** is how tall you are.', '**Rousse** est une couleur de cheveux. **La taille**, c’est être grand ou petit.') },
        { them: 'Je lui ai demandé de venir ici, mais elle ne veut pas quitter sa table.' },
        { say: ['Je sais, elle est un peu têtue.', 'Je sais, elle est un peu polie.', 'Je sais, elle est un peu mince.'], why: b('She does what she wants: **têtue**.', 'Elle fait ce qu’elle veut : **têtue**.') },
      ],
      learn: b('**Il est comment ?** asks what someone is like. **Comment va-t-il ?** asks if he is well.', '**Il est comment ?** : on veut une description. **Comment va-t-il ?** : on veut savoir s’il va bien.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Wassim describes his six cousins. What do they do?', 'Wassim décrit ses six cousins. Que font-ils ?'),
      pairs: [
        ['Il est patient.', 'Il attend sans s’énerver.'],
        ['Il est sensible.', 'Il pleure devant un film triste.'],
        ['Il est curieux.', 'Il veut tout savoir.'],
        ['Il est paresseux.', 'Il ne fait rien de la journée.'],
        ['Il est honnête.', 'Il dit la vérité.'],
        ['Il est maladroit.', 'Il fait tomber les verres.'],
      ],
      learn: b('A trap: **sensible** means sensitive. For a sensible person, say **raisonnable**.', 'Une personne **sensible** pleure facilement. Une personne qui réfléchit avant d’agir est **raisonnable**.'),
    },
    {
      kind: 'table', prompt: b('Write the missing words. His cousins have sisters, and they are just like them!', 'Écrivez les mots qui manquent. Ses cousins ont des sœurs, et elles leur ressemblent !'),
      cols: [b('He is', 'Il est'), b('She is', 'Elle est')],
      rows: [
        ['curieux', { a: ['curieuse'] }],
        ['menteur', { a: ['menteuse'] }],
        ['actif', { a: ['active'] }],
        [{ a: ['poli'] }, 'polie'],
        ['roux', { a: ['rousse'] }],
        [{ a: ['paresseux'] }, 'paresseuse'],
        ['gentil', { a: ['gentille'] }],
        ['calme', { a: ['calme'] }],
      ],
      why: b('Look at the end of the word: **-eux** gives **-euse**, **-eur** often gives **-euse**, **-if** gives **-ive**. A word in **-e** does not change.', 'Regardez la fin du mot : **-eux** donne **-euse**, **-eur** donne souvent **-euse**, **-if** donne **-ive**. Un mot en **-e** ne change pas.'),
      learn: b('**-eux** gives **-euse**: sérieux, sérieuse. One common exception: un **vieux** monsieur, une **vieille** dame.', '**-eux** donne **-euse** : sérieux, sérieuse. Une exception fréquente : un **vieux** monsieur, une **vieille** dame.'),
    },
    {
      kind: 'order', prompt: b('Blanche asks what Wassim’s uncle is like. Build his answer. One word is not needed.', 'Blanche demande à Wassim comment est son oncle. Construisez sa réponse. Un mot est en trop.'),
      words: ['Mon', 'oncle', 'est', 'une', 'personne', 'très', 'généreuse'], extra: ['généreux'], alt: [['Mon', 'oncle', 'est', 'une', 'très', 'généreuse', 'personne']], tr: 'My uncle is a very generous person.',
      explain: b('The adjective agrees with **personne**, a feminine word, and not with oncle: une personne **généreuse**.', 'L’adjectif s’accorde avec **personne**, un mot féminin, et non avec oncle : une personne **généreuse**.'),
      learn: b('**Une personne, une victime, une star**: these words stay feminine, even when you speak of a man.', '**Une personne, une victime, une star** : ces mots restent féminins, même quand on parle d’un homme.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Now it is the grandmother’s turn: she describes Wassim to Blanche. Put each word in its place. Two are not needed.', 'À son tour, la grand-mère décrit Wassim à Blanche. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Tunis, le 4 mai\n\nMa chère Blanche,\n\nJ’ai enfin rencontré ton Wassim ! Il est grand, il a une petite ___ et de beaux yeux ___.\n\nIl est très ___ : il dit toujours bonjour, merci et s’il vous plaît. Il est ___ aussi : il m’a attendue une heure et il n’était pas en colère. Et il est ___ : avec lui, j’ai ri toute la journée.\n\nIl a un seul défaut : il est un peu ___. Il dit que mon café est excellent, et ce n’est pas vrai !\n\nJe t’embrasse,\nTa grand-mère Yvonne',
      bank: ['bavarde', 'chauve'],
      gaps: [
        { a: 'barbe', why: b('You need something that a man has on his face: **une barbe**, a beard.', 'Il faut une chose qu’un homme a sur le visage : **une barbe**, sur les joues et le menton.') },
        { a: 'noirs', why: b('Des yeux is plural: **noirs**.', 'Des yeux, au pluriel : **noirs**.') },
        { a: 'poli', why: b('He says hello, please and thank you: **poli**.', 'Il dit bonjour, merci et s’il vous plaît : **poli**.') },
        { a: 'patient', why: b('He can wait without getting angry: **patient**.', 'Il sait attendre sans se mettre en colère : **patient**.') },
        { a: 'drôle', why: b('He makes her laugh: **drôle**.', 'Il la fait rire : **drôle**.') },
        { a: 'menteur', why: b('He says things that are not true: **menteur**. This time, it is out of kindness!', 'Il dit des choses qui ne sont pas vraies : **menteur**. Ici, c’est par gentillesse !') },
      ],
      learn: b('**Un homme drôle** makes you laugh. **Un drôle d’homme** is a strange man. The place of the word changes everything.', '**Un homme drôle** fait rire. **Un drôle d’homme** est un homme bizarre. La place du mot change tout.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Notre voisin est ___ : il n’a plus un seul cheveu sur la tête.', options: ['chauve', 'roux', 'frisé', 'blond'], point: b('Describing hair', 'Décrire les cheveux'), why: b('No hair at all: **chauve**.', 'Il n’a plus de cheveux : il est **chauve**.') },
      { task: 'same', level: 'A2', fr: 'Ma collègue **est très bavarde**.', options: ['parle beaucoup', 'travaille beaucoup', 'voyage beaucoup', 'dort beaucoup'], point: b('Words for character', 'Les mots du caractère'), why: b('**Bavard**: who talks a lot.', '**Bavard** : qui aime beaucoup parler.') },
      { task: 'gap', level: 'A2', fr: 'Elle ne partage jamais son repas et elle ne pense qu’à elle : elle est ___.', options: ['égoïste', 'généreuse', 'sensible', 'maladroite'], point: b('Good points and bad points', 'Les qualités et les défauts'), why: b('**Égoïste**: who thinks only of himself or herself. The opposite is généreux.', '**Égoïste** : qui pense seulement à soi. Le contraire est généreux.') },
      { task: 'situation', level: 'A2', fr: 'Une amie a une nouvelle directrice. Vous voulez connaître le caractère de cette personne. Vous demandez :', options: ['Elle est comment ?', 'Elle va bien ?', 'Elle habite où ?', 'Elle a quel âge ?'], point: b('Asking for a description', 'Demander une description'), why: b('**Elle est comment ?** asks what she is like.', '**Elle est comment ?** : on veut savoir quel genre de personne c’est.') },
      { task: 'error', level: 'A2', fr: '[[Monsieur Yamani]] [[est une personne]] [[très sérieux]] [[dans son travail]].', answer: 2, fix: 'très sérieuse', point: b('Agreement with une personne', 'L’accord avec une personne'), why: b('**Une personne** is feminine, even for a man: très **sérieuse**.', '**Une personne** est un mot féminin, même pour un homme : très **sérieuse**.') },
    ],
  },
};

export default drill;

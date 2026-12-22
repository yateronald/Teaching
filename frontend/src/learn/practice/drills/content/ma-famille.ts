// A1 vocabulary, a story: Noor meets the whole family of Mathis in Montréal.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ma-famille',
  memo: {
    title: b('Who is who in the family?', 'Qui est qui dans la famille ?'),
    body: b(
      '**Grand-** goes up one generation: le grand-père. **Petit-** goes down: le petit-fils (the grandson).\n\n**Beau-** and **belle-** are for the family that comes with a couple: ma belle-sœur is my sister-in-law. **Mon beau-père** is my partner’s father, or my mother’s new partner.\n\nIn a couple or not? **Célibataire** (single), **marié avec**, **divorcé**, **veuf, veuve** (the husband or the wife has died).\n\nNo brother and no sister? You are **fils unique** or **fille unique**. For age, use **avoir** and **ans**: il a quatre ans.',
      '**Grand-** monte d’une génération : le grand-père. **Petit-** descend : le petit-fils.\n\n**Beau-** et **belle-** désignent la famille qui arrive avec un couple : ma belle-sœur est la femme de mon frère. **Mon beau-père** est le père de mon mari ou de ma femme, ou le nouveau compagnon de ma mère.\n\nEn couple ou non ? **Célibataire** (sans compagnon), **marié avec**, **divorcé**, **veuf, veuve** (son mari ou sa femme est mort).\n\nPas de frère, pas de sœur ? On est **fils unique** ou **fille unique**. Pour l’âge, on dit **avoir** et **ans** : il a quatre ans.',
    ),
    table: {
      head: [b('Him, her', 'Lui, elle'), b('Who is it?', 'Qui est-ce ?')],
      rows: [
        ['mon oncle, ma tante', b('the brother, the sister of my father or my mother', 'le frère, la sœur de mon père ou de ma mère')],
        ['mon cousin, ma cousine', b('the son, the daughter of my uncle and aunt', 'le fils, la fille de mon oncle et de ma tante')],
        ['mon neveu, ma nièce', b('the son, the daughter of my brother or sister', 'le fils, la fille de mon frère ou de ma sœur')],
        ['mon petit-fils, ma petite-fille', b('the son, the daughter of my child', 'le fils, la fille de mon enfant')],
        ['mon beau-frère, ma belle-sœur', b('the husband of my sister, the wife of my brother', 'le mari de ma sœur, la femme de mon frère')],
      ],
    },
    examples: [
      { fr: 'Ma sœur est **mariée avec** un pompier.', note: b('Marié avec, or marié à. Never marié de.', 'Marié avec, ou marié à. Jamais marié de.') },
      { fr: 'Mon **grand frère** est petit.', note: b('**Un grand frère** is older than you, even when he is short!', '**Un grand frère** est plus âgé que vous, même s’il n’est pas grand !') },
      { fr: 'Ma **grand-mère** a deux **petits-enfants**.', note: b('Grand-mère has no e after grand. Les petits-enfants: the grandchildren.', 'Pas de e après grand dans grand-mère. Les petits-enfants sont les enfants de ses enfants.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Noor lives in Montréal. On Sunday she meets the family of Mathis, her boyfriend. First, she learns the words. Match them.', 'Noor vit à Montréal. Dimanche, elle rencontre la famille de Mathis, son copain. D’abord, elle apprend les mots. Associez-les à leur sens.'),
      pairs: [
        ['la tante', b('the aunt', 'la sœur de ma mère')],
        ['le neveu', b('the nephew', 'le fils de ma sœur')],
        ['la cousine', b('the cousin (a girl or a woman)', 'la fille de mon oncle')],
        ['le beau-frère', b('the brother-in-law', 'le mari de ma sœur')],
        ['la petite-fille', b('the granddaughter', 'la fille de mon fils')],
        ['le grand-père', b('the grandfather', 'le père de mon père')],
      ],
      learn: b('**Mes parents** are my mother and father. But **des parents** can also be relatives: **J’ai des parents à Québec.**', '**Mes parents**, ce sont mon père et ma mère. Mais **des parents**, c’est aussi la famille en général : **J’ai des parents à Québec.**'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Mathis explains his family to Noor. Choose the right words.', 'Mathis présente sa famille à Noor. Choisissez les bons mots.'),
      text: 'Dimanche, on mange chez ma grand-mère Philomène ! Son mari est mort : elle est ___.\n\nMa mère s’appelle Martine. Elle n’habite plus avec mon père : ils sont ___. Maintenant, elle vit avec Normand. C’est mon ___.\n\nMa sœur Maude est mariée ___ Patrice. Ils ont un petit garçon, Noé. Moi, je suis son ___ !\n\nMon oncle Pascal et ma tante Nathalie ont une fille, Mélanie : c’est ma ___. Elle n’a pas de frère et pas de sœur : elle est fille ___.\n\nC’est tout ? Attends, j’écris les noms sur ma main !',
      gaps: [
        { a: 'veuve', o: ['veuve', 'mariée', 'divorcée'], why: b('Her husband has died: she is **veuve**. For a man: veuf.', 'Son mari est mort : elle est **veuve**. Pour un homme, on dit veuf.') },
        { a: 'divorcés', o: ['divorcés', 'mariés', 'fiancés'], why: b('They are no longer together: **divorcés**.', 'Ils ne sont plus ensemble : **divorcés**.') },
        { a: 'beau-père', o: ['beau-père', 'beau-frère', 'grand-père'], why: b('Your mother’s new partner is your **beau-père**.', 'Le nouveau compagnon de votre mère, c’est votre **beau-père**.') },
        { a: 'avec', o: ['avec', 'de', 'chez'], why: b('Marié **avec** someone. Marié à is also correct, marié de is not.', 'On est marié **avec** quelqu’un. Marié à est juste aussi, marié de est faux.') },
        { a: 'oncle', o: ['oncle', 'neveu', 'cousin'], why: b('Noé is the son of his sister: Mathis is his **oncle**, and Noé is his neveu.', 'Noé est le fils de sa sœur : Mathis est son **oncle**, et Noé est son neveu.') },
        { a: 'cousine', o: ['cousine', 'nièce', 'sœur'], why: b('The daughter of your uncle and aunt: **une cousine**.', 'La fille de votre oncle et de votre tante : **une cousine**.') },
        { a: 'unique', o: ['unique', 'seule', 'célibataire'], why: b('No brother, no sister: **fille unique**. Célibataire means not in a couple.', 'Pas de frère, pas de sœur : **fille unique**. Célibataire veut dire sans compagnon.') },
      ],
      learn: b('**Beau** and **belle** are not about beauty here: **mon beau-père**, **ma belle-sœur**. They are the family that a couple brings you.', 'Ici, **beau** et **belle** ne parlent pas de beauté : **mon beau-père**, **ma belle-sœur**, c’est la famille qu’on gagne avec un couple.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('In the metro, Noor practises. Who is it?', 'Dans le métro, Noor s’entraîne. C’est qui ?'), choices: ['mon oncle', 'mon cousin', 'mon neveu'],
      items: [
        { fr: 'le frère de ma mère', a: 0 },
        { fr: 'le fils de ma sœur', a: 2, why: b('The child of my sister is **mon neveu**, or ma nièce.', 'L’enfant de ma sœur est **mon neveu** ou ma nièce.') },
        { fr: 'le fils de ma tante', a: 1 },
        { fr: 'le mari de ma tante', a: 0, why: b('My aunt’s husband is also **mon oncle**.', 'Le mari de ma tante est aussi **mon oncle**.') },
        { fr: 'le frère de ma cousine', a: 1, why: b('My uncle and aunt are his parents: **mon cousin**.', 'Ses parents sont mon oncle et ma tante : **mon cousin**.') },
        { fr: 'le fils de mon frère', a: 2 },
        { fr: 'le père de ma cousine', a: 0, why: b('My cousin is his daughter: he is **mon oncle**.', 'Ma cousine est sa fille : c’est **mon oncle**.') },
        { fr: 'le frère de ma nièce', a: 2, why: b('Ma nièce is the daughter of my brother or sister, so her brother is **mon neveu**.', 'Ma nièce est la fille de mon frère ou de ma sœur. Son frère est donc **mon neveu**.') },
        { fr: 'le fils de mon oncle', a: 1 },
        { fr: 'le frère de mon père', a: 0 },
      ],
      learn: b('Start from yourself. Brother of my parents: **mon oncle**. His son: **mon cousin**. Son of my own brother: **mon neveu**.', 'Partez de vous. Le frère de mes parents : **mon oncle**. Son fils : **mon cousin**. Le fils de mon frère à moi : **mon neveu**.'),
    },
    {
      kind: 'talk', who: 'Martine', prompt: b('Sunday, noon. Martine opens the door. Answer for Noor.', 'Dimanche, midi. Martine ouvre la porte. Répondez à la place de Noor.'),
      scene: b('Martine is the mother of Mathis. Noor has dark hair, one brother, and a very good memory.', 'Martine est la mère de Mathis. Noor est brune, elle a un frère et une très bonne mémoire.'),
      turns: [
        { them: 'Bonjour ! C’est toi, la blonde de Mathis ?' },
        { say: ['Oui, je suis sa copine. Je m’appelle Noor.', 'Non, je suis brune. Je m’appelle Noor.', 'Oui, je suis sa cousine. Je m’appelle Noor.'], why: b('In Québec, **ma blonde** is my girlfriend, whatever the colour of her hair.', 'Au Québec, **ma blonde** veut dire ma copine, même si elle est brune.') },
        { them: 'Bienvenue ! Voici Normand, mon conjoint.' },
        { say: ['Bonjour ! Vous êtes le beau-père de Mathis.', 'Bonjour ! Vous êtes le beau-frère de Mathis.', 'Bonjour ! Vous êtes le grand-père de Mathis.'], why: b('**Mon conjoint** is my partner, married or not. Normand is with his mother: he is his **beau-père**.', '**Mon conjoint** est la personne qui partage ma vie, avec ou sans mariage. Normand est avec sa mère : c’est son **beau-père**.') },
        { them: 'Oui, c’est ça ! Et toi, tu as des frères et sœurs ?' },
        { say: ['Oui, un grand frère. Il a trente ans.', 'Oui, un grand-père. Il a trente ans.', 'Oui, un haut frère. Il a trente ans.'], why: b('**Un grand frère** is an older brother. Haut is for things: a high wall, a high mountain.', '**Un grand frère** est plus âgé que vous. Haut se dit d’une chose : un mur, une montagne.') },
        { them: 'Tu connais ma fille, Maude ?' },
        { say: ['Pas encore. C’est la sœur de Mathis ?', 'Pas encore. C’est la femme de Mathis ?', 'Pas encore. C’est la nièce de Mathis ?'], why: b('Martine is the mother of Mathis. Her daughter is his **sœur**.', 'Martine est la mère de Mathis. Sa fille est donc la **sœur** de Mathis.') },
        { them: 'Oui. À table ! Ma mère veut nous dire quelque chose…' },
        { say: ['Votre mère, c’est la grand-mère de Mathis ?', 'Votre mère, c’est la belle-mère de Mathis ?', 'Votre mère, c’est la petite-fille de Mathis ?'], why: b('The mother of his mother: **sa grand-mère**.', 'La mère de sa mère : **sa grand-mère**.') },
      ],
      learn: b('In Québec, people say **mon chum** and **ma blonde**. In France, **mon copain** and **ma copine**.', 'Au Québec, on dit **mon chum** et **ma blonde**. En France, on dit **mon copain** et **ma copine**.'),
    },
    {
      kind: 'table', prompt: b('Before the big news, Noé plays with Noor. He says a word, she gives the word for a woman. Write it.', 'Avant la grande nouvelle, Noé joue avec Noor. Il dit un mot, elle donne le mot pour une femme. Écrivez-le.'),
      cols: [b('Noé says', 'Noé dit'), b('Noor says', 'Noor dit')],
      rows: [
        ['le grand-père', 'la grand-mère'],
        ['le frère', { a: ['la sœur', 'sœur', 'la soeur', 'soeur'] }],
        ['l’oncle', { a: ['la tante', 'tante'] }],
        ['le neveu', { a: ['la nièce', 'nièce'] }],
        ['le fils', { a: ['la fille', 'fille'] }],
        ['le mari', { a: ['la femme', 'femme', 'l’épouse', 'épouse'] }],
        ['le beau-père', { a: ['la belle-mère', 'belle-mère', 'la belle mère', 'belle mère'] }],
        ['le petit-fils', { a: ['la petite-fille', 'petite-fille', 'la petite fille', 'petite fille'] }],
      ],
      why: b('Some pairs do not look alike: **oncle, tante**; **mari, femme**. With beau- and petit-, both parts change: **beau-père, belle-mère**; **petit-fils, petite-fille**. But grand- stays the same: **grand-mère**.', 'Certains mots ne se ressemblent pas : **oncle, tante** ; **mari, femme**. Avec beau- et petit-, les deux parties changent : **beau-père, belle-mère** ; **petit-fils, petite-fille**. Mais grand- ne change pas : **grand-mère**.'),
      learn: b('**Le fils**: say « fiss ». The l is silent and you hear the s. **La fille** rhymes with **famille**.', '**Le fils** se prononce « fiss » : on entend le s, mais pas le l. **La fille** rime avec **famille**.'),
    },
    {
      kind: 'rank', prompt: b('Philomène shows her photos. Put them in order.', 'Philomène montre ses photos. Mettez-les dans l’ordre.'),
      ends: [b('The oldest photo', 'La photo la plus ancienne'), b('The latest photo', 'La photo la plus récente')],
      items: [
        { fr: 'Philomène est un bébé.', tr: 'Philomène is a baby.' },
        { fr: 'Philomène est une petite fille.', tr: 'Philomène is a little girl.' },
        { fr: 'Philomène est une adolescente.', tr: 'Philomène is a teenager.' },
        { fr: 'Philomène est une jeune maman.', tr: 'Philomène is a young mother.' },
        { fr: 'Philomène est grand-mère.', tr: 'Philomène is a grandmother.' },
        { fr: 'Philomène est arrière-grand-mère.', tr: 'Philomène is a great-grandmother.' },
      ],
      why: b('Mind the hyphen: **une petite fille** is a little girl, **une petite-fille** is a granddaughter.', 'Attention au trait d’union : **une petite fille** est une enfant, **une petite-fille** est la fille de votre enfant.'),
      learn: b('**Arrière-** adds one more generation: **mon arrière-grand-mère** is the mother of my grandmother or of my grandfather.', '**Arrière-** ajoute une génération : **mon arrière-grand-mère** est la mère de ma grand-mère ou de mon grand-père.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Surprise! Philomène reads her letter to the family. Put each word in its place. Two are not needed.', 'Surprise ! Philomène lit sa lettre à la famille. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Ma chère famille,\n\nJ’ai 78 ans et je me ___ le 13 juin ! Oui, vous avez bien entendu.\n\nVous connaissez tous Nestor. Nous sommes ___ depuis vingt ans : il habite au premier étage, et moi au deuxième. Sa femme est morte, il est ___, comme moi. Nous ne voulons plus manger seuls le soir. Hier, il m’a donné une bague : c’est mon ___ !\n\nMaude, la fille de ma fille, choisit la musique : ma ___ a très bon goût. Noé porte les ___ sur un petit coussin. Après la cérémonie, grand ___ chez Martine.\n\nJe vous embrasse,\nPhilomène\n\nP.-S. : Martine, tu es d’accord pour le repas ?',
      bank: ['nièce', 'divorcé'],
      gaps: [
        { a: 'marie', why: b('**Se marier**: to get married. Je me **marie**.', '**Se marier** : devenir mari et femme. Je me **marie**.') },
        { a: 'voisins', why: b('They live in the same building: they are **voisins** (neighbours).', 'Ils habitent dans le même immeuble : ils sont **voisins**.') },
        { a: 'veuf', why: b('His wife has died: he is **veuf**.', 'Sa femme est morte : il est **veuf**.') },
        { a: 'fiancé', why: b('A ring, and a wedding soon: Nestor is her **fiancé**.', 'Une bague, et bientôt le mariage : Nestor est son **fiancé**.') },
        { a: 'petite-fille', why: b('The daughter of her daughter is her **petite-fille**. Une nièce is the daughter of a brother or sister.', 'La fille de sa fille est sa **petite-fille**. Une nièce est la fille d’un frère ou d’une sœur.') },
        { a: 'alliances', why: b('**Une alliance** is a wedding ring. The two rings are on the cushion.', '**Une alliance** est la bague du mariage. Il y en a deux sur le coussin.') },
        { a: 'repas', why: b('After the ceremony, everyone eats: un grand **repas**.', 'Après la cérémonie, on mange ensemble : un grand **repas**.') },
      ],
      learn: b('Two ways to say it: elle **se marie avec** Nestor, or elle **épouse** Nestor. No avec after épouser.', 'Deux façons de le dire : elle **se marie avec** Nestor, ou elle **épouse** Nestor. Pas de avec après épouser.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Noor tells her French teacher about it. Find and correct her seven mistakes.', 'Noor raconte tout à sa professeure de français. Trouvez et corrigez ses sept erreurs.'),
      text: 'Bonjour Madame,\n\nDimanche, j’ai mangé avec toute la famille de Mathis. Sa sœur Maude est [[marié]] avec Patrice. Leur fils Noé a quatre [[années]]. Mathis est l’oncle de Noé, donc Noé est son [[cousin]].\n\nJ’aime beaucoup Normand. Il vit avec la mère de Mathis : c’est le [[beau-frère]] de Mathis.\n\nLa grand-mère est [[veuf]], mais elle se marie en juin avec son [[voisine]], Nestor !\n\nMa famille est plus petite. Je n’ai pas d’oncle, pas de tante et pas de cousins : mes parents sont [[enfants seuls]].\n\nÀ jeudi,\nNoor',
      errors: [
        { o: ['mariée', 'mariés', 'mariage'], why: b('Maude is a woman: elle est **mariée**. Le mariage is the wedding.', 'Maude est une femme : elle est **mariée**. Le mariage, c’est la fête.') },
        { o: ['ans', 'âges', 'anniversaires'], why: b('To give an age: avoir + **ans**. Il a quatre ans.', 'Pour donner un âge : avoir + **ans**. Il a quatre ans.') },
        { o: ['neveu', 'nièce', 'oncle'], why: b('Mathis is his uncle, so Noé is his **neveu**. Une nièce is a girl.', 'Mathis est son oncle, donc Noé est son **neveu**. Une nièce est une fille.') },
        { o: ['beau-père', 'beau-fils', 'grand-père'], why: b('The mother’s partner is the **beau-père**. Le beau-frère is a sister’s husband.', 'Le compagnon de la mère est le **beau-père**. Le beau-frère est le mari de la sœur.') },
        { o: ['veuve', 'neuve', 'vieux'], why: b('For a woman, veuf becomes **veuve**. Neuve means brand new!', 'Pour une femme, veuf devient **veuve**. Neuve se dit d’une chose qui sort du magasin !') },
        { o: ['voisin', 'voisins', 'cousine'], why: b('Nestor is one man: son **voisin**.', 'Nestor est un homme : son **voisin**.') },
        { o: ['enfants uniques', 'enfants célibataires', 'enfants solitaires'], why: b('No brother, no sister: **enfant unique**. Un enfant seul is a child who is alone at that moment.', 'Sans frère ni sœur : **enfant unique**. Un enfant seul n’a personne avec lui à ce moment-là.') },
      ],
      learn: b('**Un an** is what you count: **trente ans**, **dans deux ans**. **Une année** goes with cette, bonne or toute: **cette année**, **Bonne année !**', '**Un an**, ça se compte : **trente ans**, **dans deux ans**. **Une année** va avec cette, bonne ou toute : **cette année**, **Bonne année !**'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Ma fille a un bébé depuis hier : je suis ___ !', options: ['grand-mère', 'belle-mère', 'petite-fille', 'cousine'], point: b('Generations: grand-, petit-', 'Les générations : grand-, petit-'), why: b('The baby of your daughter makes you a **grand-mère**.', 'Votre fille a un enfant : vous devenez **grand-mère**.') },
      { task: 'gap', level: 'A1', fr: 'Nino n’est pas marié et il n’a pas de copine : il est ___.', options: ['célibataire', 'unique', 'fiancé', 'jumeau'], point: b('Single, married, divorced', 'Célibataire, marié, divorcé'), why: b('Not in a couple: **célibataire**. The word is the same for a man and a woman.', 'Il n’est pas en couple : il est **célibataire**. Le mot est le même pour un homme et une femme.') },
      { task: 'same', level: 'A1', fr: 'Je vous présente **le mari de ma sœur**.', options: ['mon beau-frère', 'mon beau-père', 'mon neveu', 'mon cousin'], point: b('The family of the couple: beau-, belle-', 'La famille du couple : beau-, belle-'), why: b('Your sister’s husband is your **beau-frère**.', 'Le mari de votre sœur est votre **beau-frère**.') },
      { task: 'situation', level: 'A1', fr: 'Une collègue vous dit : « Je me marie samedi ! » Vous répondez :', options: ['Félicitations !', 'Bon anniversaire !', 'Bon appétit !', 'Bonne année !'], point: b('What to say for a wedding', 'Que dire pour un mariage'), why: b('For good news, a wedding or a birth: **Félicitations !**', 'Pour une bonne nouvelle, un mariage ou une naissance : **Félicitations !**') },
      { task: 'error', level: 'A1', fr: '[[Ma cousine]] Nina est [[divorcé]]. Elle vit avec [[ses deux filles]] et [[son fils]].', answer: 1, fix: 'divorcée', point: b('Words for a woman, words for a man', 'Les mots au féminin et au masculin'), why: b('Nina is a woman: elle est **divorcée**.', 'Nina est une femme : elle est **divorcée**.') },
    ],
  },
};

export default drill;

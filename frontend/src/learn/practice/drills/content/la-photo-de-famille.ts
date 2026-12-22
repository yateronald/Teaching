// A1 grammar, a story: possessives (mon, ma, mes, son, notre, leur) and demonstratives (ce, cet, cette, ces).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-photo-de-famille',
  memo: {
    title: b('Whose is it? Which one?', 'À qui est-ce ? Lequel ?'),
    body: b(
      '**Mon, ma, mes…** say whose it is. The word agrees with **the thing**, not with the owner: **son** frère is his brother or her brother.\n\nBefore a vowel sound, ma, ta, sa become **mon, ton, son**: **mon** amie, **ton** écharpe, **son** histoire.\n\n**Notre, votre, leur** go with one thing, **nos, vos, leurs** with several: leur maison, leurs enfants.\n\n**Ce, cet, cette, ces** point at something: **ce** garçon, **cette** fille, **ces** gens. Before a masculine word that starts with a vowel sound: **cet** homme.',
      '**Mon, ma, mes…** disent à qui appartient la chose. Le mot s’accorde avec **la chose**, pas avec la personne : **son** frère, c’est le frère de Paul ou le frère de Marie.\n\nDevant un son de voyelle, ma, ta, sa deviennent **mon, ton, son** : **mon** amie, **ton** écharpe, **son** histoire.\n\n**Notre, votre, leur** : une seule chose. **Nos, vos, leurs** : plusieurs choses. Leur maison, leurs enfants.\n\n**Ce, cet, cette, ces** montrent quelque chose : **ce** garçon, **cette** fille, **ces** gens. Devant un nom masculin qui commence par un son de voyelle : **cet** homme.',
    ),
    table: {
      head: ['', b('masculine', 'masculin'), b('feminine', 'féminin'), b('plural', 'pluriel')],
      rows: [
        ['je', 'mon', 'ma', 'mes'],
        ['tu', 'ton', 'ta', 'tes'],
        ['il, elle', 'son', 'sa', 'ses'],
        ['nous', 'notre', 'notre', 'nos'],
        ['vous', 'votre', 'votre', 'vos'],
        ['ils, elles', 'leur', 'leur', 'leurs'],
        [b('to point', 'pour montrer'), 'ce, cet', 'cette', 'ces'],
      ],
    },
    examples: [
      { fr: 'Marie cherche **son** sac et **sa** clé.', note: b('The words sac and clé decide, not Marie.', 'Ce sont les mots sac et clé qui décident, pas Marie.') },
      { fr: 'Paul et Marie aiment **leur** ville et **leurs** voisins.', note: b('One town, several neighbours.', 'Une seule ville, plusieurs voisins.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'email', prompt: b('In Québec City, grand-maman Adrienne is 90. After the party, Béatrice sends the family photo to her brother Adam. Complete her email.', 'À Québec, grand-maman Adrienne a 90 ans. Après la fête, Béatrice envoie la photo de famille à son frère Adam. Complétez son mail.'),
      text: 'Salut Adam,\n\nVoici la photo de la fête ! Au milieu, c’est grand-maman avec ___ gâteau. À côté d’elle, en robe rouge, il y a ___ amie Zita.\n\nÀ gauche, papa essaie ___ nouvelles lunettes.\n\nMoi, je suis derrière, avec ___ mari et ___ fille. Et toi, tu fermes les yeux, comme toujours !\n\nMais j’ai une question. Regarde à droite : qui est ___ homme avec le chapeau vert ? C’est un de ___ amis ?\n\nBises,\nBéatrice',
      gaps: [
        { a: 'son', o: ['son', 'sa', 'ses'], why: b('Un gâteau: masculine, so **son**, even if grand-maman is a woman.', 'Un gâteau : masculin, donc **son**, même si grand-maman est une femme.') },
        { a: 'son', o: ['son', 'sa', 'ses'], why: b('Amie starts with a vowel: **son** amie, not sa.', 'Amie commence par une voyelle : **son** amie, pas sa.') },
        { a: 'ses', o: ['ses', 'son', 'sa'], why: b('Lunettes is plural: **ses** lunettes.', 'Lunettes est au pluriel : **ses** lunettes.') },
        { a: 'mon', o: ['mon', 'ma', 'mes'], why: b('Je, and un mari: **mon** mari.', 'Je, et un mari : **mon** mari.') },
        { a: 'ma', o: ['ma', 'mon', 'mes'], why: b('Je, and une fille: **ma** fille.', 'Je, et une fille : **ma** fille.') },
        { a: 'cet', o: ['cet', 'ce', 'cette'], why: b('Homme is masculine and starts with a vowel sound: **cet** homme.', 'Homme est masculin et commence par un son de voyelle : **cet** homme.') },
        { a: 'tes', o: ['tes', 'ton', 'ta'], why: b('Béatrice says tu to Adam, and amis is plural: **tes** amis.', 'Béatrice dit tu à Adam, et amis est au pluriel : **tes** amis.') },
      ],
      learn: b('**Son, sa, ses** never tell you if the owner is a man or a woman: **son chien** is his dog or her dog.', '**Son, sa, ses** ne disent pas si la personne est un homme ou une femme : **son chien**, c’est le chien de Paul ou le chien de Marie.'),
    },
    {
      kind: 'categorize', prompt: b('Look at the photo again. Ce, cet, cette or ces?', 'Regardez encore la photo. Ce, cet, cette ou ces ?'),
      buckets: ['ce', 'cet', 'cette', 'ces'],
      items: [
        { text: 'gâteau', bucket: 0 }, { text: 'chapeau vert', bucket: 0 }, { text: 'garçon', bucket: 0 },
        { text: 'homme', bucket: 1 }, { text: 'oncle', bucket: 1 }, { text: 'anniversaire', bucket: 1 },
        { text: 'robe rouge', bucket: 2 }, { text: 'écharpe bleue', bucket: 2 }, { text: 'fenêtre', bucket: 2 },
        { text: 'bougies', bucket: 3 }, { text: 'gens', bucket: 3 },
      ],
      explain: b('**Cet** only stands before a masculine word that starts with a vowel sound: cet homme, cet oncle.', '**Cet** s’emploie seulement devant un nom masculin qui commence par un son de voyelle : cet homme, cet oncle.'),
      learn: b('**Cet** and **cette** sound the same. To write the right one, try un or une: **un** oncle, **cet** oncle. **Une** amie, **cette** amie.', '**Cet** et **cette** se prononcent pareil. Pour bien écrire, essayez avec un ou une : **un** oncle, **cet** oncle. **Une** amie, **cette** amie.'),
    },
    {
      kind: 'talk', who: 'Adam', prompt: b('Adam calls his sister. Who is the man with the green hat? Answer for Béatrice.', 'Adam appelle sa sœur. Qui est l’homme au chapeau vert ? Répondez à la place de Béatrice.'),
      scene: b('They both have the photo in front of them.', 'Ils ont tous les deux la photo devant eux.'),
      turns: [
        { them: 'Je ne connais pas cet homme ! C’est un collègue à toi ?' },
        { say: ['Non, mes collègues ne sont pas sur la photo.', 'Non, ma collègues ne sont pas sur la photo.', 'Non, mon collègues ne sont pas sur la photo.'], why: b('Collègues is plural here: **mes** collègues.', 'Collègues est ici au pluriel : **mes** collègues.') },
        { them: 'Alors, c’est le nouveau mari de tante Brigitte ?' },
        { say: ['Mais non, son mari est petit et il déteste les chapeaux.', 'Mais non, sa mari est petit et il déteste les chapeaux.', 'Mais non, ses mari est petit et il déteste les chapeaux.'], why: b('Un mari: masculine, so **son** mari, even if Brigitte is a woman.', 'Un mari : masculin, donc **son** mari, même si Brigitte est une femme.') },
        { them: 'Un cousin de papa et maman ?' },
        { say: ['Non, leurs cousins habitent tous à Lyon.', 'Non, leur cousins habitent tous à Lyon.', 'Non, ses cousins habitent tous à Lyon.'], why: b('Two owners (papa et maman), several cousins: **leurs** cousins.', 'Deux personnes (papa et maman), plusieurs cousins : **leurs** cousins.') },
        { them: 'Regarde bien : il a une part de gâteau à la main !' },
        { say: ['Oui. Et il porte ton écharpe bleue, Adam.', 'Oui. Et il porte ta écharpe bleue, Adam.', 'Oui. Et il porte tes écharpe bleue, Adam.'], why: b('Écharpe is feminine, but it starts with a vowel: **ton** écharpe.', 'Écharpe est féminin, mais commence par une voyelle : **ton** écharpe.') },
        { them: 'Mon écharpe ? Mais enfin, qui est ce monsieur ?' },
        { say: ['Je ne sais pas. Je vais écrire à notre tante.', 'Je ne sais pas. Je vais écrire à nos tante.', 'Je ne sais pas. Je vais écrire à nôtre tante.'], why: b('Béatrice and Adam have one aunt here: **notre** tante, without an accent.', 'Béatrice et Adam parlent d’une seule tante : **notre** tante, sans accent.') },
      ],
      learn: b('In Québec, many children say **grand-maman** and **grand-papa**. In France, they often say **mamie** and **papi**.', 'Au Québec, beaucoup d’enfants disent **grand-maman** et **grand-papa**. En France, ils disent souvent **mamie** et **papi**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Béatrice asks everybody about the man. Son, sa or ses?', 'Béatrice pose des questions sur cet homme. Son, sa ou ses ?'), choices: ['son', 'sa', 'ses'],
      items: [
        { fr: 'Quel est ___ nom ?', a: 0 },
        { fr: 'Où est ___ voiture ?', a: 1 },
        { fr: 'Tu as ___ adresse ?', a: 0, why: b('Adresse is feminine, but it starts with a vowel: **son** adresse.', 'Adresse est féminin, mais commence par une voyelle : **son** adresse.') },
        { fr: 'Qui sont ___ amis ?', a: 2 },
        { fr: 'Est-ce que tu connais ___ femme ?', a: 1, why: b('Une femme: **sa** femme.', 'Une femme : **sa** femme.') },
        { fr: 'De quelle couleur sont ___ yeux ?', a: 2, why: b('Yeux is the plural of œil: **ses** yeux.', 'Yeux est le pluriel du mot œil : **ses** yeux.') },
        { fr: 'Raconte-moi ___ histoire !', a: 0, why: b('The h of histoire is silent: **son** histoire.', 'Le h du mot histoire est muet : **son** histoire.') },
        { fr: 'Est-ce qu’il habite avec ___ sœur ?', a: 1 },
        { fr: 'Où est ___ manteau ?', a: 0 },
        { fr: 'Regarde ___ chaussures, elles sont pleines de neige !', a: 2 },
        { fr: 'Quelle est ___ profession ?', a: 1, why: b('Almost all nouns in -tion and -sion are feminine: **sa** profession.', 'Les noms en -tion et -sion sont presque tous féminins : **sa** profession.') },
        { fr: 'Est-ce que ___ enfants sont là ?', a: 2 },
      ],
      learn: b('Ma or mon, sa or son? Listen to the next word, not to the noun: **son** amie, but **sa** meilleure amie. **Mon** école, but **ma** petite école.', 'Ma ou mon, sa ou son devant un féminin ? Regardez le mot qui suit : **son** amie, mais **sa** meilleure amie. **Mon** école, mais **ma** petite école.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Everybody wants the photos of the party. Who has what? Match them.', 'Tout le monde veut les photos de la fête. Qui a quoi ? Associez.'),
      pairs: [
        ['Zita a une photo.', 'C’est sa photo.'],
        ['Zita a trois photos.', 'Ce sont ses photos.'],
        ['Mes parents ont une photo.', 'C’est leur photo.'],
        ['Mes parents ont trois photos.', 'Ce sont leurs photos.'],
        ['Nous avons une photo.', 'C’est notre photo.'],
        ['Nous avons trois photos.', 'Ce sont nos photos.'],
        ['Vous avez trois photos.', 'Ce sont vos photos.'],
      ],
      learn: b('**Leur** or **leurs**? Count the things, not the people: mes parents aiment **leur** ville (one) et **leurs** voisins (several).', '**Leur** ou **leurs** ? Comptez les choses, pas les personnes : mes parents aiment **leur** ville (une) et **leurs** voisins (plusieurs).'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Aunt Brigitte answers, but she writes too fast. Find and correct her seven mistakes.', 'Tante Brigitte répond, mais elle écrit trop vite. Trouvez et corrigez ses sept erreurs.'),
      text: 'Ma chère Béatrice,\n\nMerci pour [[cet]] belle photo ! Tu es très jolie avec [[ton]] robe jaune, et j’adore le sourire de ta grand-mère. Et regarde [[sa]] yeux : quelle joie !\n\n[[Mon]] enfants demandent une copie de la photo.\n\n[[Ce]] homme au chapeau vert ? Je ne connais pas [[sa]] nom. Mais regarde bien la fenêtre, derrière lui. Dans la rue, il y a un autobus vide, sous la neige. C’est peut-être le chauffeur ?\n\nDemande aux voisins, les Bolduc : [[leurs]] fils conduit aussi un autobus.\n\nJe t’embrasse,\nBrigitte',
      errors: [
        { o: ['cette', 'ce', 'ces'], why: b('Photo is feminine: **cette** belle photo.', 'Photo est féminin : **cette** belle photo.') },
        { o: ['ta', 'tes', 'te'], why: b('Brigitte says tu, and une robe: **ta** robe.', 'Brigitte dit tu, et une robe : **ta** robe.') },
        { o: ['ses', 'son', 'leurs'], why: b('One person, several things: **ses** yeux.', 'Une personne, plusieurs choses : **ses** yeux.') },
        { o: ['Mes', 'Ma', 'Notre'], why: b('Enfants is plural: **mes** enfants.', 'Enfants est au pluriel : **mes** enfants.') },
        { o: ['Cet', 'Cette', 'Ces'], why: b('Before a masculine word with a vowel sound: **cet** homme.', 'Devant un nom masculin avec un son de voyelle : **cet** homme.') },
        { o: ['son', 'ses', 'leur'], why: b('Un nom: masculine, so **son** nom.', 'Un nom : masculin, donc **son** nom.') },
        { o: ['leur', 'ses', 'sa'], why: b('The verb is singular (il conduit), so there is one son: **leur** fils.', 'Le verbe est au singulier (il conduit) : il y a un seul fils, **leur** fils.') },
      ],
      learn: b('For the body, French often says le, la, les, not mon, ma, mes: j’ai mal à **la** tête, elle ferme **les** yeux.', 'Pour le corps, on dit souvent le, la, les, et pas mon, ma, mes : j’ai mal à **la** tête, elle ferme **les** yeux.'),
    },
    {
      kind: 'rewrite', prompt: b('The family talks, and the person changes. Finish the sentence.', 'La famille discute, et la personne change. Terminez la phrase.'),
      rounds: [
        { from: 'Je cherche mon sac et mes clés.', start: 'Papa cherche', answers: ['son sac et ses clés'], why: b('Papa is il: **son** sac, **ses** clés.', 'Papa, c’est il : **son** sac, **ses** clés.') },
        { from: 'Vous venez avec votre fille ?', start: 'Tu viens avec', answers: ['ta fille'], why: b('Vous becomes tu: **ta** fille.', 'Vous devient tu : **ta** fille.') },
        { from: 'Nous montrons nos photos à notre grand-mère.', start: 'Les enfants montrent', answers: ['leurs photos à leur grand-mère'], why: b('Les enfants = ils: **leurs** photos (several), **leur** grand-mère (one).', 'Les enfants = ils : **leurs** photos (plusieurs), **leur** grand-mère (une seule).') },
        { from: 'Cette **femme** est très drôle. (**homme**)', answers: ['Cet homme est très drôle'], why: b('Une femme, **cette** femme. Un homme, **cet** homme.', 'Une femme, **cette** femme. Un homme, **cet** homme.') },
      ],
      learn: b('**Ce** can mean this or that. To be exact, add **-ci** (near) or **-là** (over there): ce chapeau**-ci**, ce chapeau**-là**.', '**Ce chapeau** peut être près ou loin. Pour être précis, ajoutez **-ci** (ici) ou **-là** (là-bas) : ce chapeau**-ci**, ce chapeau**-là**.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('On Monday morning, Adrienne receives a letter. Now we know everything! Complete it.', 'Lundi matin, Adrienne reçoit une lettre. Maintenant, on sait tout ! Complétez-la.'),
      text: 'Chère Madame,\n\nMerci pour ___ belle soirée ! Samedi, il fait moins vingt, ___ autobus est en panne dans votre rue, et vous m’ouvrez ___ porte. Quel cadeau !\n\n___ enfants et vos petits-enfants sont charmants, et le gâteau est délicieux.\n\nJ’ai encore l’écharpe de votre petit-fils. Elle est très chaude, et je dis merci à ___ garçon généreux.\n\nMa femme et moi, nous vous invitons dimanche. ___ maison est petite, mais elle est pleine de musique.\n\nZénon Bédard, le chauffeur de l’autobus',
      gaps: [
        { a: 'cette', o: ['cette', 'cet', 'ce'], why: b('Une soirée: **cette** belle soirée.', 'Une soirée : **cette** belle soirée.') },
        { a: 'mon', o: ['mon', 'ma', 'mes'], why: b('He speaks of the bus he drives, un autobus: **mon** autobus.', 'Il parle de l’autobus qu’il conduit, un autobus : **mon** autobus.') },
        { a: 'votre', o: ['votre', 'vos', 'ta'], why: b('He says vous, and une porte: **votre** porte.', 'Il dit vous, et une porte : **votre** porte.') },
        { a: 'Vos', o: ['Vos', 'Votre', 'Tes'], why: b('He says vous, and enfants is plural: **vos** enfants.', 'Il dit vous, et enfants est au pluriel : **vos** enfants.') },
        { a: 'ce', o: ['ce', 'cet', 'cette'], why: b('Garçon is masculine and starts with a consonant: **ce** garçon.', 'Garçon est masculin et commence par une consonne : **ce** garçon.') },
        { a: 'Notre', o: ['Notre', 'Nos', 'Leur'], why: b('Ma femme et moi = nous, and one house: **notre** maison.', 'Ma femme et moi = nous, et une seule maison : **notre** maison.') },
      ],
      learn: b('Say vous to somebody, and the possessive follows: **votre** porte, **vos** enfants, even for one person. Never mix vous and **ton**.', 'Vous dites vous à quelqu’un ? Gardez **votre** et **vos**, même pour une seule personne : **votre** porte, **vos** enfants. Pas de **ton** ni de **tes**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Mes enfants sont contents : ___ école est fermée aujourd’hui.', options: ['leur', 'leurs', 'ses', 'sa'], point: b('Leur, leurs', 'Leur, leurs'), why: b('Mes enfants = ils, and one school: **leur** école.', 'Mes enfants = ils, et une seule école : **leur** école.') },
      { task: 'gap', level: 'A1', fr: 'Tu connais ___ acteur ? Il est très bon !', options: ['cet', 'ce', 'cette', 'ces'], point: b('Ce, cet, cette, ces', 'Ce, cet, cette, ces'), why: b('Acteur is masculine and starts with a vowel: **cet** acteur.', 'Acteur est masculin et commence par une voyelle : **cet** acteur.') },
      { task: 'same', level: 'A1', fr: 'Regarde, c’est **la voiture de mes parents** !', options: ['leur voiture', 'sa voiture', 'ma voiture', 'notre voiture'], point: b('Leur, leurs', 'Leur, leurs'), why: b('Mes parents = ils, and one car: **leur** voiture.', 'Mes parents = ils, et une seule voiture : **leur** voiture.') },
      { task: 'situation', level: 'A1', fr: 'À l’aéroport, votre valise n’est pas là. Vous dites à l’employé :', options: ['Je ne trouve pas ma valise.', 'Je ne trouve pas mon valise.', 'Je ne trouve pas mes valise.', 'Je ne trouve pas ta valise.'], point: b('Mon, ma, mes', 'Mon, ma, mes'), why: b('Your own suitcase, une valise: **ma** valise.', 'C’est à vous, et on dit une valise : **ma** valise.') },
      { task: 'error', level: 'A1', fr: '[[Ma collègue]] [[part en vacances]] [[avec sa mari]] [[et ses deux filles]].', answer: 2, fix: 'avec son mari', point: b('Son, sa, ses', 'Son, sa, ses'), why: b('Un mari: masculine, so **son** mari.', 'Un mari : masculin, donc **son** mari.') },
    ],
  },
};

export default drill;

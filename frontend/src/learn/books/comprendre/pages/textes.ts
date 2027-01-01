// 10. Hard texts: a word that judges, a long sentence, an essay, a page of a novel.
import type { BetweenData, NuanceData, TagData, VerdictData, WhoData } from '../types';
import { board, chapter, ex, exam, f, f2, long, m, mute, no, plate, play, point, text, view, yes } from './make';

export const TEXTES = chapter('textes',
  plate('Tout le monde sait lire les lignes. Restent les blancs.', 'Everybody can read the lines. That leaves the white between them.'),
  board('À livre ouvert', 'Questions 29 to 39: the words are often simple. What they mean together is less so.',
    ['A word that judges', 'nuance'], ['One long sentence', 'phrase'], ['Three texts of ideas', 'doc-idees'], ['Between the lines', 'interligne'], ['Three writers', 'doc-livres'], ['How a novel moves', 'x-romans']),

  view('nuance', 'nuance', {
    title: 'Le mot qui juge', lead: 'The fact does not change. The word does, and the writer’s opinion shows.',
    sets: [
      { name: 'A speech', line: 'Pendant une heure, le ministre a ___.', words: [
        { w: 'parlé', en: 'spoke', tone: 0, note: '*Parler*: a fact. We do not know what the writer thinks.' },
        { w: 'brillé', en: 'shone', tone: 1, note: '*Briller*: the writer is full of admiration.' },
        { w: 'bavardé', en: 'chattered', tone: -1, note: '*Bavarder* is pleasant between friends. For a minister, it is a reproach.' },
        { w: 'sévi', en: 'struck again', tone: -1, note: '*Sévir* is said of a storm, or of an epidemic. Here, of a bore.' },
      ] },
      { name: 'A crowd', line: 'Devant le musée, il y avait ___.', words: [
        { w: 'du monde', en: 'quite a few people', tone: 0, note: '*Du monde*: many people, and nothing more.' },
        { w: 'une belle foule', en: 'a fine crowd', tone: 1, note: '*Belle* is not about beauty: the writer is glad that so many came.' },
        { w: 'une cohue', en: 'a crush', tone: -1, note: '*Une cohue*: too many people, badly organised.' },
        { w: 'trois curieux', en: 'two or three onlookers', tone: -1, note: '*Trois curieux*: not a true figure, but a way of saying that nobody came.' },
      ] },
      { name: 'A decision', line: 'La mairie a ___ abattu les arbres.', words: [
        { w: 'finalement', en: 'in the end', tone: 0, note: '*Finalement*: after some hesitation. No opinion.' },
        { w: 'enfin', en: 'at last', tone: 1, note: '*Enfin*: the writer had been waiting for it.' },
        { w: 'hélas', en: 'alas', tone: -1, note: '*Hélas*: the writer is sorry about it, and says so.' },
        { w: 'même', en: 'even', tone: -1, note: '*Même*: they have gone as far as that. It is too much.' },
      ] },
    ],
    foot: 'What does the author think? The answer is often in one word: the one that was not needed to tell the fact.',
  } satisfies NuanceData),
  play('x-encres', 'encres', 'verdict', 'Trois encres', 'One sentence of a critic. Which ink is it written in?', 10, {
    art: 'encrier', labels: [['Il admire', 'praise'], ['Il se moque', 'mockery'], ['Il doute', 'doubt']],
    rounds: [
      { s: mute('Un premier roman d’une justesse rare.', 'A first novel, and one that rings remarkably true.'), at: 0, why: '*Rare*: seldom met, so all the more precious.' },
      { s: mute('On attend encore que quelqu’un l’ait lu jusqu’au bout.', 'We are still waiting for somebody to have read it to the end.'), at: 1, why: 'A polite way of saying that it is unreadable.' },
      { s: mute('Reste à savoir si la promesse sera tenue.', 'It remains to be seen whether the promise will be kept.'), at: 2, why: '*Reste à savoir*: the question is open.' },
      { s: mute('Le discours eut au moins le mérite de finir.', 'The speech had at least the merit of ending.'), at: 1, why: '*Au moins le mérite de*… and the only merit named is that it stopped.' },
      { s: mute('Rarement le silence aura été aussi bien filmé.', 'Seldom has silence been so well filmed.'), at: 0, why: 'A negative beginning, and high praise: hardly anybody has done better.' },
      { s: mute('Permettez-moi d’en attendre la preuve.', 'Allow me to wait for the proof.'), at: 2, why: 'He believes nothing yet.' },
      { s: mute('L’auteur a tout prévu, sauf le lecteur.', 'The author has thought of everything, except the reader.'), at: 1, why: 'The compliment falls down on its last word.' },
      { s: mute('Le remède est peut-être pire que le mal.', 'The cure is perhaps worse than the disease.'), at: 2, why: '*Peut-être*: he is worried, he is not sure.' },
      { s: mute('Il y a là, quoi qu’on en dise, du courage.', 'Whatever people say, there is courage in it.'), at: 0, why: '*Quoi qu’on en dise*: he defends it against the others.' },
      { s: mute('L’idée est séduisante ; encore faudrait-il qu’elle marche.', 'The idea is attractive; it would still have to work.'), at: 2, why: '*Encore faudrait-il que*: and nothing is less certain.' },
    ],
  } satisfies VerdictData),

  view('phrase', 'voix', {
    title: 'Une très longue phrase', lead: 'Do not read it faster: take it apart. Light up its bones, then the rest.', paper: '', head: '', page: true,
    who: [{ name: 'Le squelette', more: 'subject, verb: the news' }, { name: 'Le passé', more: 'after *que* and *dont*' }, { name: 'Le décor', more: 'when, between commas' }, { name: 'La confidence', more: 'the voice of the one who tells' }],
    parts: [
      ['La maison,', 0], ['que l’on avait fermée à la mort de l’oncle et dont plus personne, au village, ne possédait la clé,', 1], ['paraissait,', 0],
      ['certains soirs d’hiver, lorsque le vent tombait et que la neige effaçait les chemins,', 2], ['attendre,', 0], ['avec une patience que je lui enviais,', 3], ['qu’on voulût bien lui pardonner.', 0],
    ],
    foot: 'Only this is left: *the house seemed to be waiting to be forgiven*. The question will be about that, seldom about the key.',
  } satisfies WhoData),
  ex('squelette', {
    kind: 'pick', title: 'Rien que les os', how: 'Take out what stands between the commas. What does the sentence say?',
    cards: [
      { front: 'Les voisins, qu’une querelle avait séparés, partagèrent ce jour-là la même échelle.', options: ['Une échelle a séparé les voisins.', 'Les voisins se sont servis d’une seule échelle.', 'Les voisins se sont querellés ce jour-là.'], ok: 1, why: '*Les voisins partagèrent la même échelle.* The quarrel is older: *avait séparés*.' },
      { front: 'Que la ville, après tant de promesses, n’ait planté que trois arbres n’étonne personne.', options: ['Trois arbres ont étonné la ville.', 'Les promesses ont été tenues.', 'On s’y attendait un peu.'], ok: 2, why: 'The subject is long (*que la ville n’ait planté que trois arbres*) and the verb comes last: *n’étonne personne*.' },
      { front: 'Loin de régler le problème, la route, si attendue, l’a déplacé de deux kilomètres.', options: ['Le problème existe toujours.', 'La route a été déplacée.', 'Les commerçants ont déménagé.'], ok: 0, why: '*L’* is the problem: it has only moved. *Loin de*: far from, and not at all.' },
      { front: 'Ce n’est qu’en rentrant, sa valise encore à la main, qu’elle comprit le silence de Paul.', options: ['Paul a compris son silence.', 'Elle est rentrée sans sa valise.', 'Elle a compris à son retour.'], ok: 2, why: '*Ce n’est qu’en rentrant que*: only when she came back, not before.' },
      { front: 'À qui voulait son secret, la centenaire disait n’avoir pas eu le temps d’en avoir un.', options: ['Elle gardait son secret pour elle.', 'Elle disait n’avoir aucun secret.', 'Elle refusait de répondre.'], ok: 1, why: '*D’en avoir un*: a secret. She never had the time to have one.' },
    ],
  }),

  ...long('idees', 'Trois textes d’idées', 'Ask yourself first: is the author for, against, or somewhere else?',
    text([30, 'C1', 'Une chronique'], { look: 'presse', paper: 'La Page des autres', head: 'Tourner à droite', text: ['Nous ne nous perdons plus, et nous en sommes fiers. Le téléphone annonce le virage, corrige l’erreur, calcule l’heure d’arrivée à la minute. Qui regretterait les cartes mal repliées et les disputes au bord des routes ?', 'Pas moi, d’ordinaire. Mais samedi, faute de réseau, j’ai dû demander mon chemin. La dame hésita, sortit de chez elle, fit trente mètres à mes côtés. J’appris qu’une scierie avait brûlé là, que le pont datait de son mariage, et que le raccourci ne valait rien.', 'Je suis arrivé en retard. La machine m’aurait conduit au même endroit ; elle ne m’aurait conduit nulle part.'] },
      { q: ['Que veut dire l’auteur à la fin du texte ?', 'What does the author mean at the end of the text?'], gist: 'Without a network, a man asks an old lady the way. He arrives late, but he has been given the story of a place.', proof: 'elle ne m’aurait conduit nulle part', words: [['faute de', 'for lack of'], ['une scierie', 'a sawmill'], ['un raccourci', 'a short cut']] },
      no('miroir', 'Le téléphone se serait trompé de route.', 'It would have taken him “to the same place”.'),
      no('voisin', 'Le téléphone l’aurait mis en retard.', 'It is the walk with the lady that made him late, and he does not complain.'),
      no('miette', 'Le téléphone n’avait plus de réseau.', 'True, but a detail: it only explains why he had to ask.'),
      yes('Le téléphone ne lui aurait rien appris.', '*Nulle part*: he would have crossed the place without meeting it. The lady gave him the sawmill, the bridge, the wedding.')),
    text([31, 'C1', 'Un essai'], { look: 'page', from: 'Petit traité des portes', text: ['« Après vous, je vous en prie. » Devant la porte, deux inconnus s’immobilisent. On dit la politesse hypocrite : aucun des deux ne pense que l’autre mérite vraiment de passer le premier. C’est mal la comprendre. Elle ne prétend pas dire ce que nous ressentons ; elle nous dispense, au contraire, de le montrer.', 'Grâce à elle, on peut partager un ascenseur avec un homme que l’on déteste, et même lui demander son étage. La sincérité, que l’on célèbre tant, n’a jamais rendu ce service à personne.', 'Reste que l’un des deux doit finir par entrer. Il arrive que la politesse dure plus longtemps que la porte.'] },
      { q: ['Comment l’auteur défend-il la politesse ?', 'How does the author defend politeness?'], gist: 'Politeness does not lie about our feelings: it lets us keep them to ourselves, and live together all the same.', proof: 'on peut partager un ascenseur avec un homme que l’on déteste', words: [['dispenser de', 'to free from'], ['ressentir', 'to feel'], ['rendre service', 'to be of help']] },
      yes('Elle permet de cohabiter sans s’aimer.', 'The lift shared with a man one hates: that is her service.'),
      no('miroir', 'Elle dit ce que l’on ressent vraiment.', 'On the contrary: *elle nous dispense de le montrer*.'),
      no('echo', 'Elle récompense les plus méritants.', '*Mériter* is in the text, in the mouth of those who find her hypocritical.'),
      no('intrus', 'Elle se perd chez les plus jeunes.', 'One hears it often. This text does not say it.')),
    text([32, 'C1', 'Une chronique'], { look: 'presse', paper: 'Carnets du samedi', head: 'Farine, clous, timbres', text: ['Mon père écrivait les listes de courses comme d’autres les traités de paix : en lettres droites, sans rature, datées. J’en ai retrouvé une dans un manteau. « Farine, clous, timbres. Rien d’autre. »', 'On m’explique que l’écriture à la main est condamnée, que des élèves savent à peine tenir un stylo, et qu’ils n’en réfléchissent pas plus mal. C’est possible. Je ne défends pas une méthode.', 'Je dis seulement que ce « rien d’autre », tapé sur un écran, ne serait qu’une information. Ici, je l’entends.'] },
      { q: ['Pourquoi l’auteur tient-il à cette liste ?', 'Why is the author attached to this list?'], gist: 'In an old coat, a shopping list in his father’s handwriting. On a screen it would only be information.', proof: 'Ici, je l’entends', words: [['une rature', 'a crossing-out'], ['condamné', 'doomed'], ['tenir à', 'to be attached to']] },
      no('miette', 'Son père y formait bien ses lettres.', 'He did: straight letters. That is the detail, not the reason.'),
      no('miroir', 'Elle prouve qu’une méthode est bonne.', '“I am not defending a method.”'),
      yes('Elle lui rend la voix de son père.', '*Ici, je l’entends*: in the handwriting he hears him speak.'),
      no('echo', 'Elle lui rappelle ce qu’il faut acheter.', 'It is a shopping list, but nobody needs the nails any more.'))),

  view('interligne', 'interligne', {
    title: 'Entre les lignes', lead: 'A novel seldom says: he is sad. It shows what he does. Guess, then touch the white.',
    rows: [
      { s: m('Depuis trois jours, il passait par l’escalier de service.', 'For three days he had been using the back stairs.'), under: 'Il évite quelqu’un.', en: 'He is avoiding somebody.' },
      { s: f('Elle trouva la maison très propre, et s’en inquiéta.', 'She found the house very clean, and it worried her.'), under: 'D’habitude, il ne range rien.', en: 'He never tidies up: something is wrong.' },
      { s: f2('« Comme c’est gentil d’être en avance ! » dit-elle en peignoir.', '“How kind of you to be early!” she said in her dressing gown.'), under: 'Personne n’était prêt.', en: 'Nobody was ready.' },
      { s: exam('On lui offrit une montre, un discours, et la porte.', 'He was given a watch, a speech, and the door.'), under: 'On le met à la retraite, sans tendresse.', en: 'He is being retired, without much warmth.' },
      { s: m('Le dimanche, mon père réparait des choses qui marchaient.', 'On Sundays, my father mended things that worked.'), under: 'Il ne savait pas se reposer.', en: 'He did not know how to rest.' },
    ],
    foot: 'The right answer names what is not written. It must rest on something that is: a dressing gown, a watch, a clean house.',
  } satisfies BetweenData),
  ex('devine', {
    kind: 'match', title: 'Qu’en conclure ?', how: 'Tie each sentence to what it lets one guess.', start: 'Start on the left.', wide: true,
    pairs: [
      { left: 'Elle n’a défait qu’une valise.', right: 'Elle ne restera pas.', why: 'One unpacks everything when one means to stay.' },
      { left: 'Il connaît le menu par cœur.', right: 'Il est un habitué.', why: '*Un habitué*: a regular customer.' },
      { left: 'Le rideau d’en face a bougé.', right: 'Quelqu’un observe.', why: 'A curtain does not move on its own.' },
      { left: 'Il a ri avant les autres.', right: 'Il savait la fin.', why: 'He had heard the story before.' },
      { left: 'Elle récrit « Bonjour » six fois.', right: 'Elle hésite.', why: 'She does not know how to begin her letter.' },
    ],
  }, 'livres'),

  ...long('livres', 'Trois livres', 'The last questions of the paper weigh the most. Take your time over them.',
    text([35, 'C1', 'Une critique'], { look: 'presse', paper: 'Lire et relire', head: 'Vingt-quatre heures bien remplies', text: ['Se lever à cinq heures, courir, méditer, lire trente pages, et tout cela avant que le voisin ait trouvé ses pantoufles : voilà le programme que nous vend Adrien Fauve dans son dernier essai. L’ouvrage est bien construit et, reconnaissons-le, on le referme plein d’ardeur. Cela dure jusqu’au dîner.', 'L’auteur a réponse à tout, sauf à une question qu’il ne pose jamais : gagner du temps, d’accord, mais pour en faire quoi ? Chaque heure gagnée sert à mieux gagner la suivante.', 'On songe à cet homme qui économisa toute sa vie pour s’acheter un coffre-fort.'] },
      { q: ['Que reproche surtout le critique à ce livre ?', 'What does the critic mostly hold against this book?'], gist: 'A book teaches how to save time. It is well made, the critic says, but it never asks what the time is for.', proof: 'gagner du temps, d’accord, mais pour en faire quoi ?', words: [['un ouvrage', 'a book'], ['l’ardeur', 'eagerness'], ['un coffre-fort', 'a safe']] },
      no('miroir', 'D’être construit à la hâte.', '*L’ouvrage est bien construit*: the critic grants it.'),
      yes('D’oublier à quoi sert le temps.', 'The man with his safe says it again: he saves, and has nothing to put in it.'),
      no('miette', 'De lasser dès le premier soir.', 'A joke in passing (*jusqu’au dîner*). *Surtout* asks for the heart of the matter.'),
      no('intrus', 'De faire courir ses lecteurs.', 'Running is in the programme; nobody reproaches it.')),
    text([36, 'C2', 'Une page de roman'], { look: 'page', from: 'La Maison du quai', text: ['Elle avait demandé qu’on lui laissât la cuisine pour la fin. Les déménageurs vidèrent donc les chambres, le salon, le grenier, où l’on découvrit onze paires de skis et pas une seule photographie. Vers quatre heures, il ne resta que la table et deux chaises.', '— On peut les prendre ? demanda le plus jeune.', 'Ma grand-mère posa sur la table deux tasses, en remplit une, puis, après un silence, l’autre. Elle s’assit en face. Nous étions cinq dans la pièce et personne ne songea à réclamer du café.', '— Encore un quart d’heure, dit-elle. Il boit lentement.'] },
      { q: ['Pourquoi la grand-mère remplit-elle l’autre tasse ?', 'Why does the grandmother fill the other cup?'], gist: 'The removal men empty a house. In the kitchen, the grandmother pours a last coffee for herself and for a man who is no longer there.', proof: 'Il boit lentement', words: [['un déménageur', 'a removal man'], ['le grenier', 'the attic'], ['réclamer', 'to ask for']] },
      no('voisin', 'Elle remercie le jeune déménageur.', 'He asks for the chairs, not for coffee; and *personne ne songea à réclamer du café*.'),
      no('calendrier', 'Elle attend un invité en retard.', 'She speaks of him in the present, *il boit*: for her he is already sitting there.'),
      no('intrus', 'Elle en offre une à son petit-fils.', 'The one who tells the story is only watching.'),
      yes('Elle dit adieu à un absent.', '*Il* has no name, and all fall silent: this last coffee is for the one she lived with.')),
    text([37, 'C2', 'Un essai'], { look: 'page', from: 'Huit bras, combien d’idées ?', text: ['On a longtemps cherché l’intelligence en remontant vers nous : le chien, le dauphin, le singe. La pieuvre dérange ce beau voyage. Elle ouvre des bocaux, reconnaît ses soigneurs, asperge ceux qui l’ennuient ; or notre dernier ancêtre commun était sans doute une sorte de ver, et la plupart de ses neurones, à elle, logent dans ses bras.', 'On voudrait donc lui faire passer des tests. Lesquels ? Nous les avons tous conçus pour des êtres qui voient, craignent et désirent à peu près comme nous. Qu’elle y échoue, et l’on conclura qu’elle est bête ; qu’elle y réussisse, et l’on dira qu’elle nous ressemble.', 'Dans les deux cas, nous aurons surtout mesuré notre reflet.'] },
      { q: ['Quelle est la thèse de l’auteur ?', 'What is the author’s argument?'], gist: 'The octopus is clever in a way that is not ours; our tests are made to find ourselves.', proof: 'nous aurons surtout mesuré notre reflet', words: [['une pieuvre', 'an octopus'], ['un bocal', 'a jar'], ['un reflet', 'a reflection']] },
      yes('Nos tests ne parlent que de nous.', '*Notre reflet*: whether she fails or succeeds, we are measuring likeness, not intelligence.'),
      no('echo', 'La pieuvre raisonne comme le singe.', 'The ape is one step on the way “up towards us”. The octopus is on another road.'),
      no('miroir', 'L’homme est le sommet de l’esprit.', 'That is precisely the *beau voyage* that the octopus disturbs.'),
      no('miette', 'Les neurones sont mieux dans les bras.', 'Most of hers are there, a fact on the way. No comparison is made.'))),

  ex('romans', { kind: 'sort', title: 'Le décor et l’action', how: 'In a novel, the imparfait paints and the passé simple moves. Scenery, or action?', trays: ['Le décor', 'L’action'], cards: [
    { front: 'Il neigeait depuis la veille.', back: 'It had been snowing since the day before.', tray: 0, why: '*Neigeait*: the scene is set.' },
    { front: 'On frappa.', back: 'There was a knock at the door.', tray: 1, why: '*Frappa*: one thing happens, once.' },
    { front: 'La lampe fumait un peu.', back: 'The lamp was smoking a little.', tray: 0, why: '*Fumait*: it goes on while the rest happens.' },
    { front: 'Il fit trois pas, puis se tut.', back: 'He took three steps, then fell silent.', tray: 1, why: '*Fit*, from *faire*; *se tut*, from *se taire*.' },
    { front: 'La route longeait le fleuve.', back: 'The road ran along the river.', tray: 0, why: '*Longeait*: a landscape.' },
    { front: 'Ils eurent peur.', back: 'They took fright.', tray: 1, why: '*Eurent*, from *avoir*: the fear comes suddenly.' },
    { front: 'Personne n’osait parler.', back: 'Nobody dared to speak.', tray: 0, why: '*Osait*: a state that lasts.' },
    { front: 'Elle sut qu’il mentait.', back: 'She knew then that he was lying.', tray: 1, why: '*Sut*, from *savoir*: the moment when she understands.' },
  ] }, 'livres'),
  ex('poids', {
    kind: 'fill', title: 'Des mots qui pèsent', how: 'Put the small words back in the two columns. One is left over each time.',
    items: [
      { text: ['[Certes], le musée est gratuit.', '[Encore faut-il] savoir qu’il existe :', '[faute de] moyens, la ville n’a rien imprimé.'], en: ['The museum is free, it is true.', 'One still has to know that it exists:', 'for lack of money, the town has printed nothing.'], extra: ['quitte à'] },
      { text: ['Elle refusa le prix, [quitte à] passer pour ingrate.', 'Le geste parut étrange, [voire] insultant.', '[À peine] sortie, elle le regretta.'], en: ['She refused the prize, even if she had to be thought ungrateful.', 'The gesture seemed strange, even insulting.', 'She was hardly out of the door when she regretted it.'], extra: ['en dépit de'] },
    ],
  }, 'livres'),

  view('emporter', 'tag', {
    art: 'salle', items: [
      ['For, against, elsewhere?', 'Look for the word that judges.'],
      ['The long sentence', 'Take out what stands between commas.'],
      ['*Certes*…', 'The author grants a point. His own opinion comes next.'],
      ['A novel', 'What people do says what they feel.'],
      ['The last line', 'Essays keep their best for the end. Read it twice.'],
    ],
    line: f('J’ai lu entre les lignes. C’était ma liste de courses.', 'I read between the lines. It was my shopping list.'),
  } satisfies TagData),
  point,
);

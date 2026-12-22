// B2 vocabulary, a mistake hunt: words that look alike, in a neighbourhood paper in Laval.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'eminent-ou-imminent',
  memo: {
    title: b('Almost the same letters, not the same meaning', 'Presque les mêmes lettres, pas le même sens'),
    body: b(
      'These pairs trap native speakers too. Three ways out:\n\n**1. Find the family.** Une **allocution** is spoken (like élocution). Une **allocation** is given (allouer: to grant).\n\n**2. Look at the first letters.** **É-** often goes out or up, **i-** often goes in: une éruption comes out of a volcano, une irruption goes into a room.\n\n**3. Look at the neighbours.** Se perdre en **conjectures**, la **conjoncture** économique, entrer par **effraction**: many of these words live in set phrases.\n\nSpell-checkers do not help: both words exist.',
      'Ces paires piègent aussi les francophones. Trois moyens de s’en sortir :\n\n**1. Cherchez la famille.** Une **allocution** se prononce (comme élocution). Une **allocation** se verse (du verbe allouer).\n\n**2. Regardez les premières lettres.** **É-** va souvent vers l’extérieur ou vers le haut, **i-** vers l’intérieur : une éruption sort d’un volcan, une irruption se fait dans une pièce.\n\n**3. Regardez les voisins.** Se perdre en **conjectures**, la **conjoncture** économique, entrer par **effraction** : beaucoup de ces mots vivent dans des expressions figées.\n\nLe correcteur d’orthographe ne vous aidera pas : les deux mots existent.',
    ),
    table: {
      head: [b('This one…', 'L’un…'), b('…is not that one', '…n’est pas l’autre')],
      rows: [
        [b('**éminent**: greatly respected', '**éminent** : très reconnu'), b('**imminent**: about to happen', '**imminent** : sur le point d’arriver')],
        [b('**un percepteur**: collects taxes', '**un percepteur** : reçoit les impôts'), b('**un précepteur**: teaches at home', '**un précepteur** : enseigne à domicile')],
        [b('**une conjecture**: a guess', '**une conjecture** : une supposition'), b('**la conjoncture**: the general situation', '**la conjoncture** : la situation générale')],
        [b('**recouvrer**: to get back', '**recouvrer** : retrouver'), b('**recouvrir**: to cover', '**recouvrir** : couvrir')],
        [b('**une allocution**: a short speech', '**une allocution** : un bref discours'), b('**une allocation**: money paid as help', '**une allocation** : une aide en argent')],
      ],
    },
    examples: [
      { fr: 'Il a **recouvré** la santé.', note: b('He has it back. Past participle of recouvrer.', 'Il l’a retrouvée. Participe passé de recouvrer.') },
      { fr: 'La neige a **recouvert** le jardin.', note: b('It covers it. Past participle of recouvrir.', 'Elle le couvre. Participe passé de recouvrir.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Ophélie runs a small neighbourhood paper in Laval, Québec. This is the test she gives to her writers. Join each word to its meaning.', 'Ophélie dirige un petit journal de quartier à Laval, au Québec. Voici le test qu’elle fait passer à ses rédacteurs. Reliez chaque mot à son sens.'),
      pairs: [
        ['éminent', b('greatly respected', 'reconnu pour ses grandes qualités')],
        ['imminent', b('about to happen', 'qui va se produire très bientôt')],
        ['un percepteur', b('a person who collects taxes', 'une personne qui reçoit les impôts')],
        ['un précepteur', b('a private teacher', 'un professeur à domicile')],
        ['une conjecture', b('a guess', 'une supposition')],
        ['la conjoncture', b('the general situation', 'la situation à un moment donné')],
      ],
      learn: b('**Percepteur** comes from **percevoir**, to receive money. **Précepteur** is close to **un précepte**, a rule that one teaches.', '**Percepteur** vient de **percevoir**, recevoir de l’argent. **Précepteur** est proche de **précepte**, une règle que l’on enseigne.'),
    },
    {
      kind: 'hunt', look: 'article', prompt: b('Cyprien did not take the test. Here is his first article, dictated to his phone. Find and correct the eight wrong words.', 'Cyprien n’a pas passé le test. Voici son premier article, dicté à son téléphone. Trouvez et corrigez les huit mots qui ne vont pas.'),
      text: 'Un grand savant parmi nous\n\nLe professeur Hector Oberlin, [[imminent]] spécialiste des serpents, sera samedi à la bibliothèque de Laval. Son arrivée est [[éminente]] : son avion se pose dans une heure.\n\nÀ 14 heures, il prononcera une courte [[allocation]], puis il montrera des serpents [[vénéneux]], bien enfermés dans une vitrine.\n\nFait [[originel]] : enfant, il n’allait pas à l’école. C’est un [[percepteur]] qui lui a appris à lire, dans la ferme de ses parents.\n\nEn raison de la [[conjecture]] économique, l’entrée coûtera cinq dollars. Venez tôt : on attend une forte [[influence]] !\n\nCyprien Houle',
      errors: [
        { o: ['éminent', 'immanent', 'évident'], why: b('A respected specialist is **éminent**.', 'Un spécialiste reconnu est **éminent**.') },
        { o: ['imminente', 'immanente', 'permanente'], why: b('The plane lands in an hour: his arrival is **imminente**.', 'L’avion se pose dans une heure : l’arrivée est **imminente**.') },
        { o: ['allocution', 'locution', 'élocution'], why: b('**Prononcer une allocution**: to give a short speech. L’élocution is the way a person speaks.', 'On prononce une **allocution**. L’élocution est la façon de parler.') },
        { o: ['venimeux', 'envenimés', 'vénérables'], why: b('A snake bites: it is **venimeux**. Vénéneux is for what you must not eat.', 'Un serpent mord : il est **venimeux**. Vénéneux se dit d’une plante ou d’un champignon.') },
        { o: ['original', 'originaire', 'd’origine'], why: b('**Original**: unusual, unlike the others. Originel means from the very beginning.', '**Original** : inhabituel, qui ne ressemble pas aux autres. Originel veut dire : des origines.') },
        { o: ['précepteur', 'récepteur', 'percuteur'], why: b('**Un précepteur** teaches a child at home.', '**Un précepteur** enseigne à un enfant, à domicile.') },
        { o: ['conjoncture', 'conjonction', 'jointure'], why: b('**La conjoncture économique**: the state of the economy.', '**La conjoncture économique** : l’état de l’économie.') },
        { o: ['affluence', 'confluence', 'opulence'], why: b('**L’affluence**: a crowd arriving. L’influence is the power to change people.', '**L’affluence** : l’arrivée d’une foule. L’influence est le pouvoir d’agir sur les autres.') },
      ],
      learn: b('A trick: **i**mminent is for **i**mmediate. **É**minent is for **é**levé, high above the others.', 'Une astuce : **i**mminent, comme **i**mmédiat. **É**minent, comme **é**levé, au-dessus des autres.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Ophélie makes Cyprien work on one pair. Recouvrer or recouvrir?', 'Ophélie fait travailler Cyprien sur une seule paire. Recouvrer ou recouvrir ?'),
      choices: [b('recouvrer', 'recouvrer'), b('recouvrir', 'recouvrir')],
      items: [
        { fr: 'Après l’opération, il espère ___ la vue.', a: 0, why: b('**Recouvrer** la vue, la santé, la parole: to get it back.', '**Recouvrer** la vue, la santé, la parole : la retrouver.') },
        { fr: 'Cette nuit, la neige va ___ toute la ville.', a: 1 },
        { fr: 'Il faut ___ ce vieux canapé d’un joli tissu.', a: 1, why: b('**Recouvrir de**: to put something all over it.', '**Recouvrir de** : mettre quelque chose sur toute la surface.') },
        { fr: 'Elle prend du repos pour ___ ses forces.', a: 0 },
        { fr: 'Après dix ans de prison, il va ___ la liberté.', a: 0, why: b('**Recouvrer la liberté**: to be free again.', '**Recouvrer la liberté** : redevenir libre.') },
        { fr: 'Le percepteur est chargé de ___ les impôts.', a: 0, why: b('**Recouvrer** une somme: to collect money that is owed.', '**Recouvrer** une somme : obtenir l’argent qui est dû.') },
        { fr: 'Les élèves doivent ___ leurs livres de papier.', a: 1 },
        { fr: 'Pour finir, on va ___ le gâteau de chocolat.', a: 1 },
        { fr: 'Le banquier cherche à ___ une somme impayée.', a: 0 },
        { fr: 'Les artisans vont ___ le toit de tuiles neuves.', a: 1 },
      ],
      learn: b('In the present, both verbs give « il **recouvre** ». The participle tells them apart: la santé **recouvrée**, le toit **recouvert**.', 'Au présent, les deux verbes donnent « il **recouvre** ». Le participe les distingue : la santé **recouvrée**, le toit **recouvert**.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('The night before the talk, something happens at the library. Cyprien writes the news. This time, choose the words for him.', 'La nuit précédant la conférence, il se passe quelque chose à la bibliothèque. Cyprien rédige la nouvelle. Cette fois, choisissez les mots pour lui.'),
      text: 'Drôle de nuit à la bibliothèque\n\nVers deux heures du matin, un homme est entré par ___ : une fenêtre du rez-de-chaussée a été brisée. Dans le noir, il n’a pas ___ ce que contenait la vitrine.\n\nQuand le gardien a fait ___ dans la salle, l’homme hurlait, un serpent à la main. Se croyant mordu, il pensait déjà ___.\n\nOr, le serpent était en plastique : le professeur Oberlin ne voyage jamais avec ses vrais animaux.\n\nLa police se perd en ___ : que cherchait donc ce visiteur ? Menteur ___, il jure que le serpent a bougé.',
      gaps: [
        { a: 'effraction', o: ['effraction', 'infraction', 'fraction'], why: b('**Entrer par effraction**: by breaking a door or a window. Une infraction breaks a law.', '**Entrer par effraction** : en cassant une porte ou une fenêtre. Commettre une infraction, c’est ne pas respecter la loi.') },
        { a: 'discerné', o: ['discerné', 'décerné', 'concerné'], why: b('**Discerner**: to make out, here in the dark. Décerner is to award a prize.', '**Discerner** : arriver à voir, ici malgré le noir. On décerne un prix.') },
        { a: 'irruption', o: ['irruption', 'éruption', 'interruption'], why: b('**Faire irruption**: to burst in. A volcano has an éruption.', '**Faire irruption** : entrer brusquement. Un volcan entre en éruption.') },
        { a: 'agoniser', o: ['agoniser', 'agonir', 'agrandir'], why: b('**Agoniser**: to be dying. Agonir quelqu’un d’injures is to shower them with insults.', '**Agoniser** : être près de mourir. Agonir quelqu’un d’injures, c’est l’insulter longuement.') },
        { a: 'conjectures', o: ['conjectures', 'conjonctures', 'conjonctions'], why: b('**Se perdre en conjectures**: to make guesses and find no answer.', '**Se perdre en conjectures** : faire des suppositions sans trouver la réponse.') },
        { a: 'notoire', o: ['notoire', 'noté', 'notarié'], why: b('**Un menteur notoire**: everybody knows that he lies. Notable is for what deserves to be noted, such as progress.', '**Un menteur notoire** : tout le monde sait qu’il ment. Notable se dit de ce qui mérite l’attention : un progrès notable.') },
      ],
      learn: b('**É**- goes out, **i**- goes in: une **é**ruption, une **i**rruption, and also **é**migrer (to leave a country), **i**mmigrer (to enter one).', '**É**- sort, **i**- entre : une **é**ruption, une **i**rruption, mais aussi **é**migrer (quitter un pays) et **i**mmigrer (entrer dans un pays).'),
    },
    {
      kind: 'categorize', prompt: b('Ophélie adds two more pairs to the test. Which adjective goes with each one?', 'Ophélie ajoute deux paires au test. Quel adjectif va avec chaque nom ?'),
      buckets: [b('venimeux', 'venimeux'), b('vénéneux', 'vénéneux'), b('compréhensif', 'compréhensif'), b('compréhensible', 'compréhensible')],
      items: [
        { text: 'une vipère', bucket: 0 },
        { text: 'un scorpion', bucket: 0 },
        { text: 'une araignée', bucket: 0 },
        { text: 'un champignon', bucket: 1 },
        { text: 'une baie toxique', bucket: 1 },
        { text: 'une plante toxique', bucket: 1 },
        { text: 'un patron indulgent', bucket: 2 },
        { text: 'une amie à l’écoute', bucket: 2 },
        { text: 'des voisins patients', bucket: 2 },
        { text: 'une consigne claire', bucket: 3 },
        { text: 'une explication simple', bucket: 3 },
        { text: 'un texte sans mots rares', bucket: 3 },
      ],
      explain: b('**Venimeux**: an animal that injects venom. **Vénéneux**: what poisons you when you eat it. **Compréhensif**: a person who understands others. **Compréhensible**: a thing that is easy to understand.', '**Venimeux** : un animal qui injecte du venin. **Vénéneux** : ce qui empoisonne quand on le mange. **Compréhensif** : une personne qui comprend les autres. **Compréhensible** : une chose facile à comprendre.'),
      learn: b('A mean remark is **venimeuse**, like a bite: « une critique venimeuse ». Think of the snake, not of the mushroom.', 'Une remarque méchante est **venimeuse**, comme une morsure : « une critique venimeuse ». Pensez au serpent, pas au champignon.'),
    },
    {
      kind: 'talk', who: 'Hector Oberlin', prompt: b('Back home, the professor reads the first article and calls the paper. Answer for Ophélie.', 'De retour chez lui, le professeur lit le premier article et appelle le journal. Répondez à la place d’Ophélie.'),
      scene: b('He is more amused than angry. Ophélie wants to keep a good relationship with him.', 'Il est plus amusé que fâché. Ophélie veut garder de bonnes relations avec lui.'),
      turns: [
        { them: 'Des serpents vénéneux ? On ne les mange pas, vous savez !' },
        { say: ['Veuillez nous excuser : notre rédacteur a confondu deux mots.', 'Veuillez nous excuser : notre rédacteur a confié deux mots.', 'Veuillez nous excuser : notre rédacteur a confisqué deux mots.'], why: b('**Confondre**: to mix up. Confier is to entrust, confisquer to take away.', '**Confondre** : prendre une chose pour une autre. On confie un secret, on confisque un objet interdit.') },
        { them: 'Ce n’est pas grave. Corrigerez-vous tout l’article ?' },
        { say: ['Oui, nous le republierons dans son intégralité.', 'Oui, nous le republierons dans son intégration.', 'Oui, nous le republierons dans son honnêteté.'], why: b('**Dans son intégralité**: from beginning to end. Do not confuse it with l’intégrité, honesty.', '**Dans son intégralité** : du début à la fin. À ne pas confondre avec l’intégrité, qui est l’honnêteté.') },
        { them: 'Mon prochain livre attaque un de ses amis. Votre Cyprien saura-t-il rester neutre ?' },
        { say: ['Soyez tranquille : il ne sera pas partial.', 'Soyez tranquille : il ne sera pas partiel.', 'Soyez tranquille : il ne sera pas participatif.'], why: b('**Partial**: who takes sides. Partiel: incomplete.', '**Partial** : qui prend parti pour quelqu’un. Partiel : incomplet.') },
        { them: 'Très bien. Et vous relirez son texte, cette fois ?' },
        { say: ['Comptez sur moi : je le relirai avec attention.', 'Comptez sur moi : je le relirai avec intention.', 'Comptez sur moi : je le relirai avec attente.'], why: b('**Avec attention**: carefully. Une intention is what you plan to do.', '**Avec attention** : avec soin. Une intention est ce que l’on veut faire.') },
      ],
      learn: b('**Partial** takes sides, **partiel** is only a part. So a good judge is **impartial**, and a mid-term university exam in France is **un partiel**.', '**Partial** prend parti, **partiel** n’est qu’une partie. Un bon juge est **impartial**. En France, un examen universitaire en cours d’année s’appelle **un partiel**.'),
    },
    {
      kind: 'rewrite', prompt: b('Cyprien’s notebook. The word in bold is the wrong twin: write the end of the sentence with the right one.', 'Le carnet de Cyprien. Le mot en gras est le mauvais jumeau : écrivez la fin de la phrase avec le bon.'),
      rounds: [
        { from: 'Le jury lui a **discerné** le premier prix.', start: 'Le jury lui a', answers: ['décerné le premier prix'], why: b('**Décerner** un prix: to award it. Discerner is to see clearly.', '**Décerner** un prix : l’attribuer. Discerner, c’est voir clairement.') },
        { from: 'Elle avait perdu la parole, elle l’a **recouverte**.', start: 'Elle avait perdu la parole, elle l’a', answers: ['recouvrée'], why: b('**Recouvrer** la parole: elle l’a **recouvrée**, with -ée, since l’ stands for la parole.', '**Recouvrer** la parole : elle l’a **recouvrée**, avec -ée, car l’ remplace la parole.') },
        { from: 'Ce produit est à **consumer** avant mardi.', start: 'Ce produit est à', answers: ['consommer avant mardi'], why: b('**Consommer**: to eat, drink or use. Consumer: to destroy by fire.', '**Consommer** : manger, boire ou utiliser. Le feu, lui, consume le bois.') },
        { from: 'Il ne cesse de me **rabattre** les oreilles de ses histoires de serpents.', start: 'Il ne cesse de me', answers: ['rebattre les oreilles de ses histoires de serpents', 'rebattre les oreilles avec ses histoires de serpents'], why: b('**Rebattre**, with an e: to beat again. Rabattre, with an a, is to fold down.', '**Rebattre**, avec un e : battre encore et encore. Rabattre, avec un a, c’est ramener vers le bas.') },
      ],
      learn: b('**Rebattre les oreilles** à quelqu’un: to go on and on about something. Many French speakers say « rabattre », but careful French keeps **rebattre**.', '**Rebattre les oreilles** à quelqu’un : lui répéter sans fin la même chose. Beaucoup de francophones disent « rabattre », mais le français soigné garde **rebattre**.'),
    },
    {
      kind: 'hunt', look: 'notice', prompt: b('Cyprien publishes an apology… and does it again. Correct the seven new mistakes before the readers see them.', 'Cyprien publie des excuses… et recommence. Corrigez les sept nouvelles erreurs avant que les lecteurs les voient.'),
      text: 'Rectificatif\n\nChers lecteurs,\n\nMon dernier article contenait des erreurs, et je n’ai jamais eu l’[[attention]] de vous tromper. Le professeur Oberlin, un homme très [[compréhensible]], m’a déjà pardonné. Nous avons même [[invoqué]] nos souvenirs d’enfance au téléphone.\n\nAutres corrections : page 3, la [[collusion]] entre deux autobus n’a fait aucun blessé. Page 5, la cérémonie du 11 novembre rappelle l’[[amnistie]] de 1918.\n\nEnfin, pour [[perpétrer]] la tradition, le journal vous invite à son café de Noël. Ophélie m’y offrira un dictionnaire : je promets d’en faire bon [[usure]].\n\nCyprien Houle',
      errors: [
        { o: ['intention', 'attente', 'invention'], why: b('**Avoir l’intention de** + verb: to mean to do something.', '**Avoir l’intention de** + verbe : vouloir faire quelque chose.') },
        { o: ['compréhensif', 'compris', 'compressible'], why: b('A person who understands others is **compréhensif**.', 'Une personne qui comprend les autres est **compréhensive**.') },
        { o: ['évoqué', 'convoqué', 'révoqué'], why: b('**Évoquer** un souvenir: to recall it. Invoquer is to call on a god, or to give as an excuse.', '**Évoquer** un souvenir : en parler. On invoque un dieu, ou une excuse.') },
        { o: ['collision', 'collation', 'collection'], why: b('**Une collision**: a crash. Une collusion is a secret agreement.', '**Une collision** : un choc. Une collusion est une entente secrète.') },
        { o: ['armistice', 'armature', 'amitié'], why: b('**L’armistice** stopped the fighting in 1918. Une amnistie cancels punishments.', '**L’armistice** a arrêté les combats en 1918. Une amnistie efface des condamnations.') },
        { o: ['perpétuer', 'perturber', 'percuter'], why: b('**Perpétuer** une tradition: to keep it alive. Perpétrer is for a crime.', '**Perpétuer** une tradition : la faire durer. Perpétrer se dit d’un crime.') },
        { o: ['usage', 'usine', 'usager'], why: b('**Faire bon usage de**: to make good use of. L’usure is wear and tear.', '**Faire bon usage de** quelque chose : bien s’en servir. L’usure est l’état d’une chose qui a trop servi.') },
      ],
      learn: b('**Une amnistie** has the same root as **amnésie**: the law forgets. **Un armistice** has the same root as **arme**: the weapons stop.', '**Une amnistie** a la même racine qu’**amnésie** : la loi oublie. **Un armistice** a la même racine qu’**arme** : les armes se taisent.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'La tempête est ___ : rentrez vite chez vous et fermez les volets.', options: ['imminente', 'éminente', 'permanente', 'immanente'], point: b('Éminent or imminent', 'Éminent ou imminent'), why: b('It will be here in a moment: **imminente**.', 'Elle va arriver d’un moment à l’autre : **imminente**.') },
      { task: 'gap', level: 'B2', fr: 'Avant le repas de noces, le père de la mariée a prononcé une brève ___.', options: ['allocution', 'allocation', 'élocution', 'location'], point: b('Allocation or allocution', 'Allocation ou allocution'), why: b('**Une allocution** is a short speech. Une allocation is money paid as help.', '**Une allocution** est un court discours. Une allocation est une aide en argent.') },
      { task: 'same', level: 'B2', fr: 'Grâce à ce traitement, le chanteur a **recouvré** la voix.', options: ['retrouvé', 'perdu', 'caché', 'changé'], point: b('Recouvrer or recouvrir', 'Recouvrer ou recouvrir'), why: b('**Recouvrer**: to get back something you had lost.', '**Recouvrer** : retrouver ce qu’on avait perdu.') },
      { task: 'gap', level: 'B2', fr: 'Excès de vitesse, feu rouge grillé : ces ___ coûtent cher aux conducteurs.', options: ['infractions', 'effractions', 'affections', 'fractions'], point: b('Effraction or infraction', 'Effraction ou infraction'), why: b('**Une infraction**: an act against the law. Une effraction: breaking a lock or a window to get in.', 'Commettre **une infraction**, c’est ne pas respecter la loi. Une effraction consiste à casser une serrure ou une vitre pour entrer.') },
      { task: 'same', level: 'B2', fr: 'Vu la **conjoncture**, l’entreprise n’embauche plus.', options: ['situation économique', 'supposition des experts', 'saison touristique', 'décision du tribunal'], point: b('Conjecture or conjoncture', 'Conjecture ou conjoncture'), why: b('**La conjoncture**: the general situation, mostly economic. Une conjecture is a guess.', '**La conjoncture** : la situation générale, surtout économique. Une conjecture est une supposition.') },
      { task: 'error', level: 'B2', fr: '[[Le jeune prince]] [[détestait le latin]] [[et son percepteur,]] [[qui le punissait souvent]].', answer: 2, fix: 'et son précepteur,', point: b('Percepteur or précepteur', 'Percepteur ou précepteur'), why: b('He teaches Latin at home: **un précepteur**. Le percepteur collects taxes.', 'Il enseigne le latin à domicile : c’est **un précepteur**. Le percepteur reçoit les impôts.') },
    ],
  },
};

export default drill;

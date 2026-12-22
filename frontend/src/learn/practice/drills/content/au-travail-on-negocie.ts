// B2 vocabulary, a story: Océane negotiates her working days in Laval, then has to negotiate as the boss.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'au-travail-on-negocie',
  memo: {
    title: b('The words of a good negotiation', 'Les mots d’une bonne négociation'),
    body: b(
      'Each noun has its **partner verb**: demander **une augmentation**, trouver **un compromis**, respecter **une échéance**, faire **des concessions**, régler **un conflit**.\n\n**Délai or retard?** Un délai is the time you are given. Un retard is the time you have lost.\n\n**Démission or licenciement?** You give your démission by choice. The employer decides on a licenciement. In both cases there is often **un préavis**: the time you still work before you leave.\n\n**Tone**: « Je comprends, mais… » opens a door. « Il n’en est pas question » closes it.',
      'Chaque nom a son **verbe partenaire** : demander **une augmentation**, trouver **un compromis**, respecter **une échéance**, faire **des concessions**, régler **un conflit**.\n\n**Délai ou retard ?** Un délai est le temps qu’on vous donne. Un retard est le temps que vous avez perdu.\n\n**Démission ou licenciement ?** Le salarié donne sa démission par choix. L’employeur décide d’un licenciement. Dans les deux cas, il y a souvent **un préavis** : le temps de travail qui reste avant le départ.\n\n**Le ton** : « Je comprends, mais… » ouvre une porte. « Il n’en est pas question » la ferme.',
    ),
    table: {
      head: [b('You talk about', 'On parle de'), b('Words you need', 'Mots utiles')],
      rows: [
        [b('Time', 'Temps'), 'le télétravail, les horaires flexibles, un délai, une échéance'],
        [b('Money', 'Argent'), 'une augmentation, une prime, la rémunération'],
        [b('Disagreement', 'Désaccord'), 'un conflit, une concession, un compromis, trancher'],
        [b('Leaving', 'Départ'), 'la démission, le licenciement, le préavis'],
      ],
    },
    examples: [
      { fr: 'Le client nous accorde un **délai** de dix jours.', note: b('We have ten days to finish. Nobody is late.', 'Nous avons dix jours pour finir. Personne n’est en retard.') },
      { fr: 'J’ai **négocié** deux jours de télétravail.', note: b('Négocier is followed directly by the noun.', 'Négocier est suivi directement du nom.') },
      { fr: 'Elle a donné sa démission, mais elle fait encore son **préavis**.', note: b('She has resigned, but she is still at work.', 'Elle a choisi de partir, mais elle travaille encore.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'email', prompt: b('Océane designs board games in Laval, Québec. On 31 January she gets this email from her boss. Complete it.', 'Océane crée des jeux de société à Laval, au Québec. Le 31 janvier, elle reçoit ce mail de son patron. Complétez-le.'),
      text: 'Objet : retour au bureau\n\nBonjour à toutes et à tous,\n\nÀ partir du 3 mars, le ___ sera limité à un jour par semaine : nous travaillerons tous au bureau les quatre autres jours. Cette règle ___ tous les services, sans exception.\n\nPourquoi ce changement ? Notre prochain jeu devait être prêt le 10 janvier, et il ne l’est toujours pas : nous avons trois semaines de ___. Heureusement, l’imprimeur nous accorde un ___ supplémentaire de quinze jours.\n\nJe sais que cette décision ne fera pas l’___. Ma porte reste ___ à ceux qui souhaitent en discuter.\n\nHenri Comtois, directeur',
      gaps: [
        { a: 'télétravail', o: ['télétravail', 'temps partiel', 'travail distant'], why: b('Working from home: **le télétravail**, or le travail **à distance**. Here people work all five days, so it is not un temps partiel.', 'Travailler chez soi, c’est **le télétravail**, ou le travail **à distance**. Ici, on travaille cinq jours : ce n’est donc pas un temps partiel.') },
        { a: 'concerne', o: ['concerne', 'convient', 'consiste'], why: b('**Concerner** quelqu’un: to apply to someone. Convenir and consister need a preposition: convenir **à**, consister **en** or **à**.', '**Concerner** se construit sans préposition. On dit convenir **à** quelqu’un et consister **en** quelque chose.') },
        { a: 'retard', o: ['retard', 'délai', 'préavis'], why: b('The game should already be finished: time lost is **un retard**.', 'Le jeu devrait déjà être fini : le temps perdu, c’est **un retard**.') },
        { a: 'délai', o: ['délai', 'retard', 'horaire'], why: b('The printer gives them more time: **accorder un délai**.', 'L’imprimeur leur donne du temps en plus : **accorder un délai**.') },
        { a: 'unanimité', o: ['unanimité', 'accord', 'entente'], why: b('**Faire l’unanimité**: to be approved by everybody.', '**Faire l’unanimité** : plaire à tout le monde, sans exception.') },
        { a: 'ouverte', o: ['ouverte', 'libre', 'disponible'], why: b('**Ma porte est ouverte**: you can come and talk to me. A person is disponible, a door is ouverte.', '**Ma porte est ouverte** : vous pouvez venir me parler. Une personne est disponible, une porte est ouverte.') },
      ],
      learn: b('**Un délai** is time you are given: dix jours de délai. **Un retard** is time you have lost: dix jours de retard. English « delay » is **un retard**.', '**Un délai**, c’est du temps qu’on vous donne. **Un retard**, c’est du temps perdu. Dix jours de délai, c’est une bonne nouvelle ; dix jours de retard, une mauvaise.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Before she knocks, Océane asks her colleagues how the boss usually answers. Is the door open or closed?', 'Avant de frapper à la porte, Océane demande à ses collègues comment le patron répond d’habitude. La porte est-elle ouverte ou fermée ?'),
      choices: [b('open', 'ouverte'), b('closed', 'fermée')],
      items: [
        { fr: 'Je vais voir ce que je peux faire.', a: 0 },
        { fr: 'C’est envisageable.', a: 0, why: b('**Envisageable**: possible, worth thinking about.', '**Envisageable** : possible, on peut y réfléchir.') },
        { fr: 'Il n’en est pas question.', a: 1, why: b('One of the firmest refusals, like **c’est hors de question**.', 'Un des refus les plus fermes, comme **c’est hors de question**.') },
        { fr: 'Je ne dis pas non.', a: 0, why: b('Two negatives make a cautious yes.', 'Deux négations : c’est un oui prudent.') },
        { fr: 'Ma décision est sans appel.', a: 1, why: b('The word comes from the law courts: nobody can change the decision.', 'Le mot vient de la justice : personne ne peut changer la décision.') },
        { fr: 'Inutile d’insister.', a: 1, why: b('Asking again would change nothing.', 'Demander encore ne changerait rien.') },
        { fr: 'Faites-moi une contre-proposition.', a: 0, why: b('You are invited to offer something else.', 'On vous invite à proposer autre chose.') },
        { fr: 'Le sujet est clos.', a: 1, why: b('**Clos**, from the verb clore: closed, finished.', '**Clos**, du verbe clore : fermé, terminé.') },
        { fr: 'On peut trouver un terrain d’entente.', a: 0, why: b('**Un terrain d’entente**: common ground.', '**Un terrain d’entente** : un point sur lequel tout le monde est d’accord.') },
        { fr: 'Je ne reviendrai pas là-dessus.', a: 1, why: b('**Revenir sur** une décision: to change it. He will not.', '**Revenir sur** une décision, c’est la changer. Il ne le fera pas.') },
      ],
      learn: b('**Revenir sur** une décision does not mean to talk about it again, but to change it: « Je ne reviendrai pas sur ma décision » is a firm no.', '**Revenir sur** une décision, c’est la changer. « Je ne reviendrai pas sur ma décision » est donc un non définitif.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Océane prepares what she will say. Join each verb to its partner.', 'Océane prépare ce qu’elle va dire. Reliez chaque verbe à son partenaire.'),
      pairs: [
        ['parvenir', 'à un accord'],
        ['rendre', 'compte de ses résultats'],
        ['faire', 'des concessions'],
        ['respecter', 'une échéance'],
        ['poser', 'une semaine de congé'],
        ['toucher', 'une prime'],
        ['mettre', 'fin à un conflit'],
      ],
      learn: b('**Toucher** une prime, un salaire: to receive it. **Poser** un congé: to ask for days off. Two everyday verbs with a special meaning at work.', '**Toucher** une prime, c’est la recevoir. **Poser** un congé, c’est le demander. Deux verbes très simples, avec un sens spécial au travail.'),
    },
    {
      kind: 'talk', who: 'Henri Comtois', prompt: b('Océane walks into the boss’s office. Answer for her.', 'Océane entre dans le bureau du patron. Répondez à sa place.'),
      scene: b('She wants two days at home instead of one, and a better salary. She stays calm and precise.', 'Elle veut deux jours chez elle au lieu d’un, et un meilleur salaire. Elle reste calme et précise.'),
      turns: [
        { them: 'Entrez, Océane. Vous vouliez me parler de la nouvelle règle ?' },
        { say: ['Oui. Je comprends vos raisons, mais je souhaiterais un aménagement.', 'Oui. Je comprends vos raisons, mais je souhaiterais un déménagement.', 'Oui. Je comprends vos raisons, mais je souhaiterais un emménagement.'], why: b('**Un aménagement**: a small change that adapts a rule. The other two are about moving house: out, then in.', '**Un aménagement** adapte une règle à une situation. On fait un déménagement quand on quitte un logement, un emménagement quand on arrive dans un autre.') },
        { them: 'C’est-à-dire ?' },
        { say: ['Deux jours chez moi, au calme, m’aideraient à tenir les délais.', 'Deux jours chez moi, au calme, m’aideraient à tenir les retards.', 'Deux jours chez moi, au calme, m’aideraient à garder les délais.'], why: b('**Tenir les délais**: to finish in time. The verb is tenir, not garder.', '**Tenir les délais** : finir dans le temps prévu. Le verbe est tenir, et non garder.') },
        { them: 'Et si cela ne fonctionne pas ?' },
        { say: ['Faisons un essai de trois mois, puis nous ferons le bilan.', 'Faisons un procès de trois mois, puis nous ferons le bilan.', 'Faisons un essai de trois mois, puis nous ferons la balance.'], why: b('A trial at work is **un essai**; un procès takes place in court. **Faire le bilan**: to look at the results.', 'Au travail, on fait **un essai** ; un procès se passe au tribunal. **Faire le bilan**, c’est examiner les résultats.') },
        { them: 'Cela me paraît raisonnable. Autre chose ?' },
        { say: ['Oui : mon salaire est le même depuis trois ans. J’aimerais une augmentation.', 'Oui : mon salaire est le même depuis trois ans. J’aimerais un agrandissement.', 'Oui : mon salaire est le même depuis trois ans. J’aimerais une montée.'], why: b('A salary gets **une augmentation**. Un agrandissement is for a house or a photo.', 'Pour un salaire, on parle d’**une augmentation**. Un agrandissement concerne une maison ou une photo.') },
        { them: 'Le budget est serré. Je peux vous offrir une prime, mais rien de plus.' },
        { say: ['Coupons la poire en deux : une prime maintenant, une augmentation en juin.', 'Coupons la pomme en deux : une prime maintenant, une augmentation en juin.', 'Coupons l’orange en deux : une prime maintenant, une augmentation en juin.'], why: b('**Couper la poire en deux**: to meet halfway. The fruit is always a pear.', '**Couper la poire en deux** : chacun fait la moitié du chemin. Le fruit est toujours une poire.') },
      ],
      learn: b('**Couper la poire en deux**: to meet halfway. A useful phrase when both sides are stuck: « Et si on coupait la poire en deux ? »', '**Couper la poire en deux** : partager l’effort entre les deux camps. La phrase qui débloque une discussion : « Et si on coupait la poire en deux ? »'),
    },
    {
      kind: 'rank', prompt: b('Surprise: a week later, it is Henri who is leaving! Put the steps in order.', 'Surprise : une semaine plus tard, c’est Henri qui s’en va ! Mettez les étapes dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Un concurrent lui propose un poste.', tr: 'A competitor offers him a job.' },
        { fr: 'Il remet sa démission.', tr: 'He hands in his resignation.' },
        { fr: 'Il fait ses deux semaines de préavis.', tr: 'He works his two weeks’ notice.' },
        { fr: 'Le dernier soir, il offre un 5 à 7 à l’équipe.', tr: 'On his last evening, he treats the team to drinks.' },
        { fr: 'Il prend ses nouvelles fonctions.', tr: 'He takes up his new job.' },
      ],
      why: b('**Le préavis** starts when he resigns and ends on his last day. **Prendre ses fonctions**: to start in a new position.', '**Le préavis** commence avec la démission et finit le jour du départ. **Prendre ses fonctions** : commencer dans un nouveau poste.'),
      learn: b('In Québec, **un 5 à 7** is a drink with colleagues after work. In France, un cinq à sept is a lovers’ meeting: say **un pot** instead.', 'Au Québec, **un 5 à 7** est un verre entre collègues après le travail. En France, l’expression évoque un rendez-vous amoureux : on dit plutôt **un pot**.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Who will replace Henri? Océane opens this letter. Put each word in its place. Two are not needed.', 'Qui va remplacer Henri ? Océane ouvre cette lettre. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Madame,\n\nÀ la suite du ___ de M. Comtois, nous avons le plaisir de vous proposer le ___ de directrice.\n\nVotre ___ passera de 62 000 à 85 000 dollars par an. Vous toucherez en plus une ___ de 4 000 dollars si les objectifs sont atteints.\n\nVous aurez droit à cinq semaines de ___ payés. Vos ___ seront flexibles.\n\nMerci de nous répondre avant le 28 février. Passé ce ___, notre offre ne sera plus valable.',
      bank: ['démission', 'échéance'],
      gaps: [
        { a: 'départ', why: b('**À la suite du départ**: after he left. Démission is feminine: à la suite **de la** démission.', '**À la suite du départ** : après son départ. Démission est féminin : on dirait à la suite **de la** démission.') },
        { a: 'poste', why: b('**Le poste** (masculine) is the job. La poste is the post office.', '**Le poste**, au masculin, c’est l’emploi. La poste, au féminin, s’occupe du courrier.') },
        { a: 'salaire', why: b('It is paid every year, and it goes up: **le salaire**.', 'Il est versé toute l’année, et il augmente : **le salaire**.') },
        { a: 'prime', why: b('**Une prime**: extra money, here if she reaches her targets.', '**Une prime** : de l’argent en plus, ici si elle atteint ses objectifs.') },
        { a: 'congés', why: b('**Des congés payés**: paid holiday.', '**Des congés payés** : des jours de repos avec son salaire.') },
        { a: 'horaires', why: b('**Des horaires flexibles**: she chooses when she starts and finishes.', '**Des horaires flexibles** : elle choisit l’heure où elle commence et celle où elle finit.') },
        { a: 'délai', why: b('**Passé ce délai**: after that date. Échéance is feminine: cette échéance.', '**Passé ce délai** : après cette date. Échéance est féminin : cette échéance.') },
      ],
      learn: b('**Avoir droit à** + noun: to be entitled to (avoir droit à des congés). **Avoir le droit de** + verb: to be allowed to (avoir le droit de partir).', '**Avoir droit à** + nom : pouvoir recevoir (avoir droit à des congés). **Avoir le droit de** + verbe : être autorisé à (avoir le droit de partir).'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Océane said yes. Her first email comes from Cédric, whose French is full of English. Some of these forms are heard in Québec, but an exam expects the standard ones. Correct his seven mistakes.', 'Océane a dit oui. Son premier mail vient de Cédric, dont le français est calqué sur l’anglais. Certaines de ces tournures s’entendent au Québec, mais un examen attend la forme standard. Corrigez ses sept erreurs.'),
      text: 'Objet : une demande un peu spéciale\n\nBonjour Océane,\n\nBravo pour ton nouveau poste ! J’ai loué une maison aux Îles-de-la-Madeleine et je voudrais y travailler cinq jours sur cinq. J’espère que tu vas [[supporter]] mon projet.\n\nJe suis déjà très [[confortable]] avec nos outils en ligne et je m’engage à [[rencontrer]] toutes les échéances. Si je prends un jour de [[délai]], je le rattraperai le samedi.\n\nLa réunion d’équipe [[prendra place]] mardi, comme d’habitude : je serai là, en visioconférence.\n\nJ’adore cette entreprise et je n’ai aucune envie [[d’appliquer à]] un autre emploi. Si quelque chose n’est pas clair, n’hésite pas à me [[demander]] des questions !\n\nCédric Ouellet',
      errors: [
        { o: ['soutenir', 'assister', 'subvenir'], why: b('To support an idea is **soutenir** or appuyer. Supporter mostly means to put up with.', 'On **soutient** ou on appuie un projet. Supporter veut surtout dire accepter une chose pénible.') },
        { o: ['à l’aise', 'à l’abri', 'commode'], why: b('A chair is confortable. A person is **à l’aise** avec un outil. « Être confortable avec » is heard in Québec, but the standard form is être à l’aise.', 'Un fauteuil est confortable. Une personne est **à l’aise** avec un outil. « Être confortable avec » s’entend au Québec, mais la forme standard est être à l’aise.') },
        { o: ['respecter', 'retrouver', 'accomplir'], why: b('To meet a deadline: **respecter une échéance**. « Rencontrer une échéance » is heard in Québec, copied from English. In standard French, you meet a person or a problem.', 'On **respecte** une échéance. « Rencontrer une échéance » s’entend au Québec, sur le modèle de l’anglais. En français standard, on rencontre une personne ou un problème.') },
        { o: ['retard', 'tard', 'retour'], why: b('He would be late by one day: **un jour de retard**.', 'Il finirait un jour trop tard : **un jour de retard**.') },
        { o: ['aura lieu', 'tiendra lieu', 'prendra lieu'], why: b('To take place: **avoir lieu**. Tenir lieu de means to be used as.', 'Une réunion **a lieu** à une date. Tenir lieu de veut dire remplacer.') },
        { o: ['de postuler à', 'de m’appliquer à', 'de proposer à'], why: b('To apply for a job: **postuler à** un emploi. S’appliquer means to work with care.', 'On **postule à** un emploi. S’appliquer, c’est travailler avec soin.') },
        { o: ['poser', 'dire', 'faire'], why: b('The verb is **poser** une question. Demander goes with what you want to get: demander un conseil, un service.', 'On **pose** une question. On demande ce qu’on veut obtenir : un conseil, un service.') },
      ],
      learn: b('English has one « meet », French has several: **rencontrer** une personne, **respecter** une échéance, **atteindre** un objectif, **répondre à** un besoin.', 'Chaque nom choisit son verbe : on **rencontre** une personne, on **respecte** une échéance, on **atteint** un objectif, on **répond à** un besoin.'),
    },
    {
      kind: 'rewrite', prompt: b('Now the boss is Océane. Make her answer to Cédric more professional: replace the words in bold with the exact word. Its first letters are given.', 'Maintenant, la patronne, c’est Océane. Rendez sa réponse à Cédric plus professionnelle : remplacez les mots en gras par le mot précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Ta demande est **possible**, sous certaines conditions. (env…)', start: 'Ta demande est', answers: ['envisageable, sous certaines conditions'], why: b('**Envisageable**: she can consider it, but she promises nothing.', '**Envisageable** : elle peut y réfléchir, mais elle ne promet rien.') },
        { from: 'Je te **donne** un délai de dix jours. (acc…)', start: 'Je t’', answers: ['accorde un délai de dix jours'], why: b('**Accorder** un délai, un congé, une prime: to grant it.', '**Accorder** un délai, un congé, une prime : dire oui à une demande.') },
        { from: 'Nous devons **arriver à** un compromis. (parv…)', start: 'Nous devons', answers: ['parvenir à un compromis'], why: b('**Parvenir à**: to reach after some effort. It keeps the preposition à.', '**Parvenir à** : arriver à un résultat après un effort. La préposition à reste.') },
        { from: 'Nous allons **mettre fin à** ce désaccord. (rég…)', start: 'Nous allons', answers: ['régler ce désaccord'], why: b('**Régler** un désaccord, un conflit, un problème, with no preposition.', '**Régler** un désaccord, un conflit, un problème, sans préposition.') },
      ],
      learn: b('**Régler** has three jobs at work: régler un conflit (to settle it), régler une facture (to pay it), régler un appareil (to adjust it).', '**Régler** a trois sens utiles au travail : régler un conflit (y mettre fin), régler une facture (la payer), régler un appareil (l’ajuster).'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Océane et Cédric ont trouvé un ___ : il passera l’été aux Îles et l’hiver à Laval.', options: ['compromis', 'conflit', 'préavis', 'délai'], point: b('Agreement and disagreement', 'L’accord et le désaccord'), why: b('Each one gets a part of what they wanted: **un compromis**.', 'Chacun obtient une partie de ce qu’il voulait : **un compromis**.') },
      { task: 'gap', level: 'B2', fr: 'Elle a remis sa ___ hier : elle quittera la banque à la fin du mois, par choix.', options: ['démission', 'résignation', 'permission', 'commission'], point: b('Leaving a job', 'Quitter un emploi'), why: b('To resign is démissionner: **remettre sa démission**. La résignation means accepting something sad without a fight.', 'Quitter son emploi par choix, c’est **remettre sa démission**. La résignation, c’est accepter un malheur sans lutter.') },
      { task: 'same', level: 'B2', fr: 'Après une heure de débat, la directrice a **tranché** : le bureau restera fermé le vendredi.', options: ['pris une décision', 'quitté la salle', 'perdu patience', 'demandé un délai'], point: b('Making a decision', 'Prendre une décision'), why: b('**Trancher**: to cut, and so to decide once and for all.', '**Trancher**, c’est couper ; au sens figuré, c’est décider une fois pour toutes.') },
      { task: 'same', level: 'B2', fr: 'Depuis cette réunion, les deux associés **sont en froid**.', options: ['ne s’entendent plus', 'sont malades', 'travaillent dehors', 'ne se connaissent pas'], point: b('Agreement and disagreement', 'L’accord et le désaccord'), why: b('**Être en froid** avec quelqu’un: relations have become cold.', '**Être en froid** avec quelqu’un : les relations se sont refroidies.') },
      { task: 'situation', level: 'B2', fr: 'Vous voulez une augmentation. Vous écrivez à votre directrice :', options: ['Au vu de mes résultats, je souhaiterais faire le point avec vous sur ma rémunération.', 'Au vu de mes résultats, je souhaiterais faire le point avec vous sur ma monnaie.', 'Vu mes résultats, il serait temps de me payer mieux, vous ne croyez pas ?', 'Au vu de mes résultats, j’exige une augmentation, sinon je m’en vais dès lundi.'], point: b('Asking with tact', 'Demander avec tact'), why: b('**Je souhaiterais** and **faire le point** open the discussion. La monnaie is small change.', '**Je souhaiterais** et **faire le point** ouvrent la discussion. La monnaie, ce sont les pièces.') },
      { task: 'gap', level: 'B2', fr: 'Le contrat prend fin le 30 juin. À l’approche de cette ___, les deux entreprises ont repris les discussions.', options: ['échéance', 'durée', 'audience', 'urgence'], point: b('Time limits', 'Les délais et les dates limites'), why: b('**Une échéance**: the date when something ends or must be done.', '**Une échéance** : la date où une chose prend fin ou doit être faite.') },
    ],
  },
};

export default drill;

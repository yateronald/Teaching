// C1 vocabulary, a workshop: shades of meaning, register, precise verbs.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-mot-juste',
  memo: {
    title: b('Four questions to find the exact word', 'Quatre questions pour trouver le mot juste'),
    body: b(
      '**How strong?** Agacé, en colère, hors de lui: three degrees of the same feeling.\n\n**Praise or criticism?** Économe is praise, avare is not.\n\n**Who are you talking to?** Paumer is familiar, perdre is neutral, égarer is formal.\n\n**Which partner?** Some words go together: susciter un débat, commettre une erreur, relever un défi.',
      '**Quelle intensité ?** Agacé, en colère, hors de lui : trois degrés du même sentiment.\n\n**Éloge ou critique ?** Économe est un compliment, avare n’en est pas un.\n\n**À qui parlez-vous ?** Paumer est familier, perdre est courant, égarer est soutenu.\n\n**Quel partenaire ?** Certains mots vont ensemble : susciter un débat, commettre une erreur, relever un défi.',
    ),
    table: {
      head: [b('Familiar', 'Familier'), b('Neutral', 'Courant'), b('Formal', 'Soutenu')],
      rows: [
        ['bosser', 'travailler', 'œuvrer'],
        ['paumer', 'perdre', 'égarer'],
        ['un truc', 'une chose', 'un élément'],
        ['en avoir marre', 'en avoir assez', 'être las de'],
      ],
    },
    examples: [
      { fr: 'Il viendra **sans doute**.', note: b('A trap: it means probably, not without doubt.', 'Un piège : cela veut dire probablement, et non avec certitude.') },
      { fr: 'Je vous **saurais** gré de me répondre.', note: b('Savoir gré, not être gré: a formal way to say thank you in advance.', 'Savoir gré, et non être gré : une façon soutenue de remercier d’avance.') },
      { fr: 'Ces résultats **suscitent** des questions.', note: b('More precise than font or posent.', 'Plus précis que faire ou poser.') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('How sure is the speaker? Put the sentences in order.', 'Quel est le degré de certitude ? Mettez les phrases dans l’ordre.'),
      ends: [b('He will not come', 'Il ne viendra pas'), b('He will come', 'Il viendra')],
      items: [
        { fr: 'Il est exclu qu’il vienne.', tr: 'There is no question of his coming.' },
        { fr: 'Je doute qu’il vienne.', tr: 'I doubt that he will come.' },
        { fr: 'Il se peut qu’il vienne.', tr: 'He may come.' },
        { fr: 'Il viendra sans doute.', tr: 'He will probably come.' },
        { fr: 'Il viendra à coup sûr.', tr: 'He will come for certain.' },
      ],
      why: b('**Sans doute** means probably. To express certainty: **sans aucun doute**, **à coup sûr**.', '**Sans doute** veut dire probablement. Pour la certitude : **sans aucun doute**, **à coup sûr**.'),
      learn: b('**Il se peut que**, **je doute que** and **il est exclu que** take the subjunctive. **Sans doute** and **à coup sûr** do not change the verb: il viendra.', '**Il se peut que**, **je doute que** et **il est exclu que** demandent le subjonctif. **Sans doute** et **à coup sûr** ne changent pas le verbe : il viendra.'),
    },
    {
      kind: 'rank', prompt: b('Now the mood: from calm to fury.', 'Passons à l’humeur : du calme à la fureur.'),
      ends: [b('Calm', 'Le calme'), b('Fury', 'La fureur')],
      items: [
        { fr: 'Elle est sereine.', tr: 'She is serene.' },
        { fr: 'Elle est agacée.', tr: 'She is irritated.' },
        { fr: 'Elle est en colère.', tr: 'She is angry.' },
        { fr: 'Elle est hors d’elle.', tr: 'She is beside herself with rage.' },
      ],
      why: b('**Agacé** is light, **hors de soi** is the strongest: you have lost control.', '**Agacé** est léger, **hors de soi** est le plus fort : on ne se contrôle plus.'),
      learn: b('**Hors de soi** changes with the person: je suis hors de **moi**, elle est hors d’**elle**, ils sont hors d’**eux**.', '**Hors de soi** change avec la personne : je suis hors de **moi**, elle est hors d’**elle**, ils sont hors d’**eux**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Which register?', 'Quel registre ?'), choices: [b('familiar', 'familier'), b('neutral', 'courant'), b('formal', 'soutenu')],
      items: [
        { fr: 'Il a paumé ses clés.', a: 0, why: b('Neutral: il a **perdu** ses clés.', 'En langue courante : il a **perdu** ses clés.') },
        { fr: 'Nul ne l’ignore.', a: 2, why: b('Neutral: **tout le monde le sait**.', 'En langue courante : **tout le monde le sait**.') },
        { fr: 'Nous avons passé une bonne soirée.', a: 1 },
        { fr: 'J’en ai marre.', a: 0, why: b('Neutral: j’en ai **assez**.', 'En langue courante : j’en ai **assez**.') },
        { fr: 'Il convient d’en débattre.', a: 2, why: b('Neutral: **il faut** en parler.', 'En langue courante : **il faut** en parler.') },
        { fr: 'Elle a peur de l’avion.', a: 1 },
        { fr: 'C’est vachement bien !', a: 0, why: b('Neutral: c’est **très** bien.', 'En langue courante : c’est **très** bien.') },
        { fr: 'Je n’ai guère le temps.', a: 2, why: b('Neutral: je n’ai **pas beaucoup** de temps.', 'En langue courante : je n’ai **pas beaucoup** de temps.') },
        { fr: 'J’ai beaucoup de travail.', a: 1 },
        { fr: 'Arrête de râler !', a: 0, why: b('Neutral: arrête de te **plaindre**.', 'En langue courante : arrête de te **plaindre**.') },
      ],
      learn: b('A register is never right or wrong, it suits a situation: **j’en ai marre** with friends, **cela me pèse** in an email to your manager.', 'Un registre n’est ni bon ni mauvais, il convient à une situation : **j’en ai marre** entre amis, **cela me pèse** dans un mail à sa responsable.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('A journalist looks for precise verbs. Choose for them.', 'Un journaliste cherche des verbes précis. Choisissez pour lui.'),
      text: 'La fermeture de la ligne de nuit ___ une vive polémique. Les usagers ___ le manque de concertation. La mairie, elle, ___ des économies indispensables.\n\nEn trois jours, une pétition a ___ dix mille signatures. Les deux camps devront ___ un compromis avant l’été, faute de quoi le conflit risque de ___.',
      gaps: [
        { a: 'suscite', o: ['suscite', 'commet', 'accomplit'], why: b('**Susciter une polémique**: to cause a controversy.', '**Susciter une polémique** : la faire naître.') },
        { a: 'déplorent', o: ['déplorent', 'implorent', 'déploient'], why: b('**Déplorer**: to regret strongly. Implorer is to beg, déployer is to spread out.', '**Déplorer** : regretter vivement. Implorer, c’est supplier. Déployer, c’est étendre.') },
        { a: 'invoque', o: ['invoque', 'convoque', 'révoque'], why: b('**Invoquer une raison**: to give it as a justification.', '**Invoquer une raison** : la donner pour se justifier.') },
        { a: 'recueilli', o: ['recueilli', 'accueilli', 'cueilli'], why: b('**Recueillir** des signatures. You **accueille** guests and you **cueille** flowers.', 'On **recueille** des signatures, on **accueille** des invités, on **cueille** des fleurs.') },
        { a: 'négocier', o: ['négocier', 'marchander', 'troquer'], why: b('**Négocier un compromis**. Marchander is to haggle over a price.', '**Négocier un compromis**. On marchande un prix, on troque un objet.') },
        { a: 's’envenimer', o: ['s’envenimer', 's’infecter', 's’empoisonner'], why: b('**S’envenimer**: said of a conflict that gets worse.', '**S’envenimer** se dit d’un conflit qui s’aggrave.') },
      ],
      learn: b('Precise verbs have fixed partners: **susciter** une polémique, **recueillir** des signatures, **négocier** un compromis. Write down the pair, not the verb alone.', 'Les verbes précis ont leurs partenaires : **susciter** une polémique, **recueillir** des signatures, **négocier** un compromis. Notez le duo, pas le verbe seul.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('What do these expressions really mean?', 'Que veulent vraiment dire ces expressions ?'),
      pairs: [
        ['couper l’herbe sous le pied', 'devancer quelqu’un'],
        ['noyer le poisson', 'éviter la question'],
        ['jeter l’éponge', 'abandonner'],
        ['mettre les bouchées doubles', 'accélérer le travail'],
        ['avoir le bras long', 'avoir de l’influence'],
        ['tirer son épingle du jeu', 's’en sortir habilement'],
      ],
      learn: b('**Noyer le poisson** comes from fishing: the angler tires the fish out before landing it. In a debate, you tire people out with words.', '**Noyer le poisson** vient de la pêche à la ligne : on fatigue le poisson avant de le sortir de l’eau. Dans un débat, on fatigue l’autre avec des mots.'),
    },
    {
      kind: 'odd', prompt: b('Three words criticise. Which one does not?', 'Trois mots critiquent. Lequel ne critique pas ?'),
      rounds: [
        { words: ['économe', 'avare', 'radin', 'pingre'], why: b('**Économe**: careful with money, a quality. The others are mean with it.', '**Économe** : qui dépense avec soin, une qualité. Les autres n’aiment pas partager.') },
        { words: ['persévérant', 'têtu', 'borné', 'buté'], why: b('**Persévérant**: who does not give up. The others refuse to listen.', '**Persévérant** : qui n’abandonne pas. Les autres refusent d’écouter.') },
        { words: ['mince', 'maigre', 'décharné', 'squelettique'], why: b('**Mince** is neutral or kind. The others mean too thin.', '**Mince** est neutre ou positif. Les autres veulent dire trop mince.') },
      ],
      learn: b('One trait, two judgements: **économe** or **radin**, **persévérant** or **têtu**. The word you choose shows what you think of the person.', 'Un même trait, deux jugements : **économe** ou **radin**, **persévérant** ou **têtu**. Le mot choisi montre ce que vous pensez de la personne.'),
    },
    {
      kind: 'talk', who: 'Votre directrice', prompt: b('Say what you think, without offending.', 'Dites ce que vous pensez, sans blesser.'),
      scene: b('You have doubts about the dates and the money, but you will support the project fully.', 'Vous avez des doutes sur les dates et l’argent, mais vous soutiendrez le projet pleinement.'),
      turns: [
        { them: 'Alors, que pensez-vous de mon projet ?' },
        { say: ['L’idée est séduisante. Je m’interroge seulement sur le calendrier.', 'L’idée est bien jolie, mais le calendrier est du grand n’importe quoi.', 'L’idée est séduisante. Je me demande seulement sur le calendrier.'], why: b('**S’interroger sur**: a tactful way to express a doubt. Se demander is followed by si, quand, comment.', '**S’interroger sur** exprime un doute avec tact. Se demander est suivi de si, quand, comment.') },
        { them: 'Vous trouvez le délai trop court ?' },
        { say: ['Il me paraît pour le moins serré.', 'Il me paraît au moins serré.', 'Il me paraît à moins serré.'], why: b('**Pour le moins**: to say the least. Au moins means at least.', '**Pour le moins** : c’est le moins qu’on puisse dire. Au moins indique un minimum.') },
        { them: 'Et le budget ?' },
        { say: ['Il gagnerait à être revu à la hausse.', 'Il gagnerait d’être revu à la hausse.', 'Il faudrait cracher plus de fric.'], why: b('**Gagner à** + infinitive: it would be better if. The third answer is far too familiar.', '**Gagner à** + infinitif : ce serait mieux. La troisième réponse est beaucoup trop familière.') },
        { them: 'Je vois. Puis-je compter sur vous malgré tout ?' },
        { say: ['Vous pouvez compter sur moi sans réserve.', 'Vous pouvez compter sur moi sous réserve.', 'Vous pouvez compter sur moi à contrecœur.'], why: b('**Sans réserve**: fully. Sous réserve: on one condition. À contrecœur: without wanting to.', '**Sans réserve** : pleinement. Sous réserve : à une condition. À contrecœur : sans en avoir envie.') },
      ],
      learn: b('To disagree with tact: first what you like, then your doubt, as a question or in the conditional. **Ne faudrait-il pas** revoir les dates ?', 'Pour critiquer avec tact : d’abord ce qui vous plaît, puis votre doute, en question ou au conditionnel. **Ne faudrait-il pas** revoir les dates ?'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Words that look alike: put each one in its place. Two are not needed.', 'Des mots qui se ressemblent : mettez chacun à sa place. Deux sont en trop.'),
      text: 'Le départ du ministre est ___ : l’annonce est prévue ce soir.\n\nCet ___ chercheur a reçu un prix international.\n\nInterrogé sur le budget, il a habilement ___ la question.\n\nLa police a enfin ___ le mystère du tableau volé.\n\nCes mesures visent à ___ les effets de la crise.\n\nEn révélant ce secret, il a ___ la loi.',
      bank: ['empreint', 'atterrer'],
      gaps: [
        { a: 'imminent', why: b('**Imminent**: about to happen.', '**Imminent** : qui va se produire très bientôt.') },
        { a: 'éminent', why: b('**Éminent**: greatly respected in one’s field.', '**Éminent** : très reconnu dans son domaine.') },
        { a: 'éludé', why: b('**Éluder** une question: to dodge it.', '**Éluder** une question : l’éviter avec adresse.') },
        { a: 'élucidé', why: b('**Élucider** un mystère: to solve it.', '**Élucider** un mystère : l’éclaircir.') },
        { a: 'atténuer', why: b('**Atténuer**: to make less strong.', '**Atténuer** : rendre moins fort.') },
        { a: 'enfreint', why: b('**Enfreindre** la loi: to break it.', '**Enfreindre** la loi : ne pas la respecter.') },
      ],
      learn: b('Latin helps: **éminent** stands out from the others (e-, out), **imminent** hangs over you (in-, over), about to happen.', 'Le latin aide : une personne **éminente** s’élève au-dessus des autres (e-, hors de), un danger **imminent** est suspendu au-dessus de vous (in-, sur).'),
    },
    {
      kind: 'rewrite', prompt: b('Replace the words in bold with one precise verb. Its first letters are given.', 'Remplacez les mots en gras par un verbe précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Il **a fait** une grave erreur. (com…)', start: 'Il a', answers: ['commis une grave erreur'], why: b('**Commettre** une erreur, une faute, un crime.', '**Commettre** une erreur, une faute, un crime.') },
        { from: 'Cette loi **met fin à** un privilège. (ab…)', start: 'Cette loi', answers: ['abolit un privilège'], why: b('**Abolir**: to end a law or a custom.', '**Abolir** : supprimer une loi ou un usage.') },
        { from: 'Ce rapport **parle de** trois sujets. (ab…)', start: 'Ce rapport', answers: ['aborde trois sujets'], why: b('**Aborder** un sujet: to start to deal with it.', '**Aborder** un sujet : commencer à en parler.') },
        { from: 'Il **a rendu** la situation **plus grave**. (agg…)', start: 'Il a', answers: ['aggravé la situation'], why: b('**Aggraver**: to make worse, with two g.', '**Aggraver** : rendre plus grave, avec deux g.') },
      ],
      learn: b('When you reread a text, look for **faire**, **mettre**, **dire** and **il y a**: each one often hides a more precise verb.', 'En relisant un texte, cherchez **faire**, **mettre**, **dire** et **il y a** : chacun cache souvent un verbe plus précis.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'C1', fr: 'Les faits sont désormais ___ : trois témoins les ont confirmés.', options: ['avérés', 'plausibles', 'présumés', 'éventuels'], point: b('Degrees of certainty', 'Les degrés de certitude'), why: b('**Avéré**: proved to be true. The other three leave a doubt.', '**Avéré** : reconnu comme vrai. Les trois autres laissent un doute.') },
      { task: 'same', level: 'C1', fr: 'Son discours était **truffé** d’erreurs.', options: ['rempli', 'dépourvu', 'accusé', 'responsable'], point: b('Shades of meaning', 'Les nuances de sens'), why: b('**Truffé de**: full of, often things you regret.', '**Truffé de** : plein de, souvent en mal.') },
      { task: 'same', level: 'C1', fr: 'Le porte-parole a **éludé** la question.', options: ['évité', 'résolu', 'posé', 'approfondi'], point: b('Words that look alike', 'Les mots qui se ressemblent'), why: b('**Éluder**: to avoid with skill. Élucider is to explain.', '**Éluder** : éviter avec adresse. Élucider, c’est éclaircir.') },
      { task: 'situation', level: 'C1', fr: 'Dans un courrier officiel, vous demandez un document. Vous écrivez :', options: ['Je vous saurais gré de bien vouloir me transmettre ce document.', 'Je vous serais gré de bien vouloir me transmettre ce document.', 'Ça m’arrangerait que vous m’envoyiez ce document.', 'Envoyez-moi ce document dès que vous l’avez.'], point: b('Register', 'Le registre'), why: b('**Savoir gré**: je vous **saurais** gré. Je vous serais gré is a common mistake.', '**Savoir gré** : je vous **saurais** gré. Je vous serais gré est une faute fréquente.') },
      { task: 'gap', level: 'C1', fr: 'Faute de preuves, l’affaire a été classée sans ___.', options: ['suite', 'fin', 'cause', 'retour'], point: b('Words that go together', 'Les mots qui vont ensemble'), why: b('**Classer sans suite**: to close a case and take it no further.', '**Classer sans suite** : fermer un dossier sans aller plus loin.') },
      { task: 'same', level: 'C1', fr: 'Cet argument **ne tient pas debout**.', options: ['est incohérent', 'est décisif', 'est trop long', 'est bien connu'], point: b('Idioms', 'Les expressions imagées'), why: b('**Ne pas tenir debout**: to make no sense.', '**Ne pas tenir debout** : manquer de logique.') },
    ],
  },
};

export default drill;

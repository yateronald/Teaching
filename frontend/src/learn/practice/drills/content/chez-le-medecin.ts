// A2 vocabulary, a story: Hugo is ill, from the phone call to the pharmacy.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'chez-le-medecin',
  memo: {
    title: b('Saying what is wrong', 'Dire ce qui ne va pas'),
    body: b(
      '**Avoir mal à** + the part of the body: j’ai mal **au** dos, **à la** gorge, **à l’**oreille, **aux** dents.\n\n**Avoir** also goes with de la fièvre, un rhume, la grippe. **Être** goes with an adjective: je suis enrhumé, fatigué, allergique.\n\nTwo traps: **une ordonnance** is what the doctor writes, une recette is for cooking. And you **take** an appointment: prendre rendez-vous.',
      '**Avoir mal à** + la partie du corps : j’ai mal **au** dos, **à la** gorge, **à l’**oreille, **aux** dents.\n\n**Avoir** s’emploie aussi avec de la fièvre, un rhume, la grippe. **Être** s’emploie avec un adjectif : je suis enrhumé, fatigué, allergique.\n\nDeux pièges : **une ordonnance** vient du médecin, une recette sert à cuisiner. Et on **prend** rendez-vous.',
    ),
    table: {
      head: ['', b('Words', 'Mots'), b('Example', 'Exemple')],
      rows: [
        [b('Symptoms', 'Les symptômes'), 'la toux, la fièvre, le rhume', 'Je tousse la nuit.'],
        [b('Medicine', 'Les médicaments'), 'le comprimé, le sirop, la pommade', 'Un comprimé matin et soir.'],
        [b('At the doctor’s', 'Au cabinet'), 'le rendez-vous, l’ordonnance', 'Voici votre ordonnance.'],
      ],
    },
    examples: [
      { fr: 'J’ai mal **à la** gorge depuis lundi.', note: b('Depuis + present: it still hurts.', 'Depuis + présent : la douleur continue.') },
      { fr: 'Prenez ce sirop **pendant** cinq jours.', note: b('For five days.', 'La durée du traitement.') },
      { fr: '**Bon rétablissement** !', note: b('Get well soon! Said to a person who is ill.', 'On le dit à une personne malade.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Before you see the doctor: name the parts of the body.', 'Avant de voir le médecin : nommez les parties du corps.'),
      pairs: [
        ['la gorge', b('the throat', 'on y a mal quand on avale')],
        ['le dos', b('the back', 'derrière, des épaules à la taille')],
        ['le genou', b('the knee', 'au milieu de la jambe')],
        ['la cheville', b('the ankle', 'entre la jambe et le pied')],
        ['l’épaule', b('the shoulder', 'en haut du bras')],
        ['le ventre', b('the belly', 'on y a mal quand on a trop mangé')],
      ],
      learn: b('To say where it hurts: **avoir mal à** + the part of the body. J’ai mal **au** genou, **à la** gorge, **aux** yeux.', 'Pour dire où vous avez mal : **avoir mal à** + la partie du corps. J’ai mal **au** genou, **à la** gorge, **aux** yeux.'),
    },
    {
      kind: 'talk', who: 'Le secrétariat', prompt: b('Hugo calls the doctor’s office. Answer for him.', 'Hugo appelle le cabinet. Répondez à sa place.'),
      scene: b('He has been coughing for three days. He knows Dr Roche well.', 'Il tousse depuis trois jours. Il connaît bien le docteur Roche.'),
      turns: [
        { them: 'Cabinet du docteur Roche, bonjour.' },
        { say: ['Bonjour, je voudrais prendre rendez-vous, s’il vous plaît.', 'Bonjour, je voudrais faire un rendez-vous, s’il vous plaît.', 'Bonjour, je voudrais avoir une réunion, s’il vous plaît.'], why: b('You **take** an appointment: **prendre** rendez-vous. Une réunion is a meeting at work.', 'On dit **prendre** rendez-vous. Une réunion, c’est au travail.') },
        { them: 'C’est pour quoi ?' },
        { say: ['Je tousse depuis trois jours et j’ai de la fièvre.', 'Je tousse depuis trois jours et j’ai de la chaleur.', 'Je tousse depuis trois jours et je suis de la fièvre.'], why: b('**Avoir de la fièvre**: to have a temperature.', 'On dit **avoir de la fièvre**.') },
        { them: 'Le docteur est libre à seize heures. C’est votre première visite ?' },
        { say: ['Non, je suis déjà son patient.', 'Non, je suis déjà son client.', 'Non, je suis déjà sa patience.'], why: b('A doctor has **patients**. A shop has clients.', 'Un médecin a des **patients**. Un magasin a des clients.') },
        { them: 'Très bien. Alors, à seize heures.' },
        { say: ['Merci, à tout à l’heure !', 'Merci, à l’année prochaine !', 'Merci, bon rétablissement !'], why: b('You will meet later on the same day: **à tout à l’heure**. Bon rétablissement is for the person who is ill.', 'Vous vous voyez le même jour : **à tout à l’heure**. Bon rétablissement se dit à la personne malade.') },
      ],
      learn: b('Three meetings, three words: **un rendez-vous** with a doctor or a friend, **une réunion** at work, **une rencontre**, often by chance.', 'Trois mots à ne pas confondre : **un rendez-vous** chez le médecin ou avec un ami, **une réunion** au travail, **une rencontre**, souvent par hasard.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Hugo explains his problem to the doctor. Choose the right words.', 'Hugo explique son problème au docteur. Choisissez les bons mots.'),
      text: '« Bonjour, docteur. Je me sens ___ depuis lundi. J’ai mal ___ gorge et je ___ toute la nuit.\n\nHier soir, j’avais 39 de ___. Je suis très ___, parce que je ne dors pas. Et je n’ai pas ___ : je ne mange presque rien. »',
      gaps: [
        { a: 'mal', o: ['mal', 'mauvais', 'douleur'], why: b('**Se sentir mal**: to feel unwell.', 'On dit **se sentir mal**.') },
        { a: 'à la', o: ['à la', 'de la', 'dans'], why: b('Avoir mal **à la** gorge.', 'Avoir mal **à la** gorge.') },
        { a: 'tousse', o: ['tousse', 'touche', 'tombe'], why: b('**Tousser**: to cough. Toucher is to touch, tomber is to fall.', '**Tousser** vient de la toux. Toucher et tomber ont un autre sens.') },
        { a: 'fièvre', o: ['fièvre', 'chaleur', 'chaud'], why: b('39 de **fièvre**: the temperature of a person who is ill.', '39 de **fièvre** : la température d’une personne malade.') },
        { a: 'fatigué', o: ['fatigué', 'fatigant', 'fatigue'], why: b('He is tired: **fatigué**. Fatigant is what makes you tired.', 'Il a besoin de dormir : **fatigué**. Une chose fatigante fatigue.') },
        { a: 'faim', o: ['faim', 'affamé', 'manger'], why: b('**Avoir faim**: je n’ai pas faim.', 'On dit **avoir faim** : je n’ai pas faim.') },
      ],
      learn: b('**Fatigué** is how you feel, **fatigant** is what makes you tired. Same pair: **stressé** and **stressant**, **intéressé** and **intéressant**.', '**Fatigué** : ce que je ressens. **Fatigant** : ce qui me fatigue. Même duo : **stressé** et **stressant**, **intéressé** et **intéressant**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Who is speaking?', 'Qui parle ?'), choices: [b('the doctor', 'le médecin'), b('the patient', 'le patient')],
      items: [
        { fr: 'Où avez-vous mal ?', a: 0 },
        { fr: 'Je n’arrive pas à dormir.', a: 1, why: b('**Ne pas arriver à**: not to manage to.', '**Ne pas arriver à** : ne pas réussir à.') },
        { fr: 'Ouvrez la bouche, s’il vous plaît.', a: 0 },
        { fr: 'Est-ce que c’est grave ?', a: 1 },
        { fr: 'Je vais prendre votre tension.', a: 0, why: b('**La tension** is blood pressure.', '**Prendre la tension** est un geste du médecin.') },
        { fr: 'Je me suis tordu la cheville.', a: 1, why: b('**Se tordre la cheville**: to twist your ankle.', '**Se tordre la cheville** : se faire mal en marchant.') },
        { fr: 'Respirez bien fort.', a: 0 },
        { fr: 'Je suis allergique à ce médicament.', a: 1 },
        { fr: 'Je vous fais une ordonnance.', a: 0, why: b('**Une ordonnance** is a prescription.', '**Une ordonnance** est la liste des médicaments.') },
        { fr: 'J’ai le nez bouché.', a: 1, why: b('**Le nez bouché**: a blocked nose.', '**Le nez bouché** : on respire mal.') },
      ],
      learn: b('Where English says I am, French often says **j’ai**: **j’ai** faim, **j’ai** soif, **j’ai** froid, **j’ai** sommeil, **j’ai** peur.', 'Pour beaucoup de sensations, on emploie **avoir** : **j’ai** faim, **j’ai** soif, **j’ai** froid, **j’ai** sommeil, **j’ai** peur.'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('Read the prescription and put each word in its place. Two are not needed.', 'Lisez l’ordonnance et mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Cabinet du docteur Roche\n\nUn ___ contre la toux : une cuillère matin et soir.\n\nDes ___ contre la fièvre : un toutes les six heures, avec un grand ___ d’eau.\n\nUne ___ pour la poitrine : le soir, sur la peau.\n\nUn ___ de trois jours.\n\nRevenez si vous n’allez pas ___ lundi.',
      bank: ['recette', 'meilleur'],
      gaps: [
        { a: 'sirop', why: b('You take it with a spoon: **un sirop**.', 'On le prend avec une cuillère : **un sirop**.') },
        { a: 'comprimés', why: b('You swallow them with water: **des comprimés** (tablets).', 'On les avale avec de l’eau : **des comprimés**.') },
        { a: 'verre', why: b('**Un verre** d’eau: a glass of water.', '**Un verre** d’eau, pour avaler le comprimé.') },
        { a: 'pommade', why: b('You put it on the skin: **une pommade** (ointment).', 'On la met sur la peau : **une pommade**.') },
        { a: 'arrêt de travail', why: b('**Un arrêt de travail**: a sick note, to rest at home.', '**Un arrêt de travail** permet de se reposer chez soi.') },
        { a: 'mieux', why: b('With a verb: aller **mieux**. Meilleur goes with a noun: un meilleur sirop.', 'Avec un verbe : aller **mieux**. Meilleur s’emploie avec un nom : un meilleur sirop.') },
      ],
      learn: b('Do not mix them up: **une ordonnance** is a prescription, **une recette** is for cooking. **Un médecin** is a person, **un médicament** is what you take.', 'Ne les confondez pas : **une ordonnance** vient du médecin, **une recette** sert à cuisiner. **Un médecin** soigne, **un médicament** se prend.'),
    },
    {
      kind: 'rank', prompt: b('« Vous avez mal ? » Put the answers in order.', '« Vous avez mal ? » Mettez les réponses dans l’ordre.'),
      ends: [b('It hurts least', 'La douleur la plus faible'), b('It hurts most', 'La douleur la plus forte')],
      items: [
        { fr: 'Je n’ai presque plus mal.', tr: 'It hardly hurts any more.' },
        { fr: 'J’ai un peu mal.', tr: 'It hurts a little.' },
        { fr: 'J’ai très mal.', tr: 'It hurts a lot.' },
        { fr: 'C’est insupportable !', tr: 'It is unbearable!' },
      ],
      why: b('**Presque plus**, **un peu**, **très**: these small words tell the doctor how bad it is.', '**Presque plus**, **un peu**, **très** : ces petits mots disent au médecin si c’est grave.'),
      learn: b('**Ne… plus** means not any more. **Je n’ai plus mal** is good news: the pain is gone.', '**Ne… plus** : c’était vrai avant, c’est fini maintenant. **Je n’ai plus mal** est une bonne nouvelle !'),
    },
    {
      kind: 'odd', prompt: b('Three words go together. Which one does not?', 'Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['le sirop', 'le genou', 'le coude', 'la cheville'], why: b('The other three are parts of the body.', 'Les trois autres sont des parties du corps.') },
        { words: ['l’ordonnance', 'la toux', 'la fièvre', 'le rhume'], why: b('The other three are signs of illness.', 'Les trois autres montrent qu’on est malade.') },
        { words: ['guérir', 'se couper', 'se brûler', 'tomber'], why: b('**Guérir** means to get well. The other three are accidents.', '**Guérir**, c’est aller mieux. Les trois autres sont des accidents.') },
      ],
      learn: b('Many accidents use **se**: **se** couper, **se** brûler, **se** casser le bras. In the past: je **me suis** coupé, je **me suis** brûlé.', 'Beaucoup d’accidents se disent avec **se** : **se** couper, **se** brûler, **se** casser le bras. Au passé : je **me suis** coupé, je **me suis** brûlé.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Pour acheter ce médicament, il faut une ___ du médecin.', options: ['ordonnance', 'recette', 'commande', 'facture'], point: b('Medicine words', 'Les mots des médicaments'), why: b('**Une ordonnance** comes from the doctor. Une recette is for cooking.', '**Une ordonnance** vient du médecin. Une recette sert à cuisiner.') },
      { task: 'gap', level: 'A2', fr: 'Prenez un ___ avec un verre d’eau, après le repas.', options: ['comprimé', 'symptôme', 'pansement', 'rhume'], point: b('Medicine words', 'Les mots des médicaments'), why: b('You swallow **un comprimé**. Un pansement goes on a cut.', 'On avale **un comprimé**. Un pansement se met sur une blessure.') },
      { task: 'gap', level: 'A2', fr: 'Elle a ___ froid hier soir : ce matin, elle est enrhumée.', options: ['pris', 'fait', 'mis', 'donné'], point: b('Set phrases: prendre froid, prendre rendez-vous', 'Les expressions avec prendre'), why: b('**Prendre froid**: to catch a cold.', 'On dit **prendre froid**.') },
      { task: 'same', level: 'A2', fr: 'Le directeur est **souffrant** aujourd’hui.', options: ['malade', 'triste', 'en colère', 'occupé'], point: b('Saying that someone is ill', 'Dire que quelqu’un est malade'), why: b('**Souffrant** is a polite word for malade.', '**Souffrant** est un mot poli pour dire malade.') },
      { task: 'situation', level: 'A2', fr: 'Une collègue est malade. Vous terminez votre message par :', options: ['Bon rétablissement !', 'Bon appétit !', 'Bonne chance !', 'Félicitations !'], point: b('What to say to someone', 'Les formules du quotidien'), why: b('**Bon rétablissement**: get well soon.', '**Bon rétablissement** : on souhaite à la personne d’aller mieux.') },
    ],
  },
};

export default drill;

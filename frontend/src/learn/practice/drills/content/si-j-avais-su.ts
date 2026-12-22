// B2 grammar, a story: the past conditional and si + plus-que-parfait (regret, reproach, unreal past).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'si-j-avais-su',
  memo: {
    title: b('The past that did not happen', 'Le passé qui n’a pas eu lieu'),
    body: b(
      '**Another past**: si + **plus-que-parfait**, then the **past conditional** (aurais or serais + participle). Si tu m’**avais appelé**, je **serais venu**: you did not call, I did not come.\n\nIf the result concerns today, use the **present conditional**: Si j’avais accepté ce poste, je **vivrais** à Beyrouth.\n\nOn its own, the past conditional expresses **regret** (j’**aurais dû** écrire) or **reproach** (tu **aurais pu** m’écrire).\n\nIn a condition, never put a conditional right after si. The condition may also hide in **sans**, **à ta place** or **sinon**.',
      '**Un autre passé** : si + **plus-que-parfait**, puis le **conditionnel passé** (aurais ou serais + participe). Si tu m’**avais appelé**, je **serais venu** : tu n’as pas appelé, je ne suis pas venu.\n\nSi la conséquence concerne aujourd’hui, employez le **conditionnel présent** : Si j’avais accepté ce poste, je **vivrais** à Beyrouth.\n\nSeul, le conditionnel passé exprime un **regret** (j’**aurais dû** écrire) ou un **reproche** (tu **aurais pu** m’écrire).\n\nDans une condition, jamais de conditionnel juste après si. La condition peut aussi se cacher dans **sans**, **à ta place** ou **sinon**.',
    ),
    table: {
      head: [b('You want to…', 'Vous voulez…'), b('Example', 'Exemple')],
      rows: [
        [b('imagine another past', 'imaginer un autre passé'), 'Si j’**avais su**, je **serais resté**.'],
        [b('link the past with today', 'relier le passé à aujourd’hui'), 'Si j’**avais étudié**, je **serais** médecin.'],
        [b('regret', 'regretter'), 'J’**aurais dû** écouter. J’**aurais voulu** rester.'],
        [b('reproach', 'reprocher'), 'Tu **aurais dû** écouter. Tu **aurais pu** appeler !'],
        [b('compare: it is still possible', 'à comparer : c’est encore possible'), 'Si je **savais**, je te le **dirais**.'],
      ],
    },
    examples: [
      { fr: '**Sans toi**, je me **serais perdu**.', note: b('Sans toi = si tu n’avais pas été là. In fact, I did not get lost.', 'Sans toi = si tu n’avais pas été là. En réalité, je ne me suis pas perdu.') },
      { fr: 'J’avais un plan, **sinon** je me **serais perdu**.', note: b('Sinon = si je n’avais pas eu de plan.', 'Sinon = si je n’avais pas eu de plan.') },
      { fr: 'Tu n’**aurais** pas **dû** le dire.', note: b('But you did say it.', 'Mais tu l’as dit.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'letter', prompt: b('Strasbourg, twelve years ago. Gabriel writes a letter that he will never post. Complete it.', 'Strasbourg, il y a douze ans. Gabriel écrit une lettre qu’il ne postera jamais. Complétez-la.'),
      text: 'Strasbourg, le 3 juin\n\nChère Hana,\n\nHier soir, tu as trouvé ton vase bleu en morceaux, et tu as accusé le chat du voisin. J’___ te parler tout de suite, mais je n’ai pas osé.\n\nVoilà la vérité : c’est moi. Si je n’___ pas dansé avec le balai, le vase serait encore sur son étagère. Je n’___ pas dû jouer les artistes dans un salon de dix mètres carrés.\n\nSi tu m’avais posé la question, je ne t’___ pas menti. Mais tu n’as rien demandé, et voilà : je n’___ rien dit.\n\nDemain, je pars travailler à Beyrouth. J’___ te dire au revoir autrement.\n\nGabriel',
      gaps: [
        { a: 'aurais voulu', o: ['aurais voulu', 'aurait voulu', 'aurais vouloir'], why: b('A regret, he did not speak: **aurais** (conditional, with an s) + participle.', 'Un regret, il n’a pas parlé : **aurais** (conditionnel, avec un s) + participe.') },
        { a: 'avais', o: ['avais', 'aurais', 'ai'], why: b('**Si** + plus-que-parfait. No conditional right after si.', '**Si** + plus-que-parfait. Pas de conditionnel juste après si.') },
        { a: 'aurais', o: ['aurais', 'avais', 'aurait'], why: b('A regret: je n’**aurais** pas dû. In fact, he did dance.', 'Un regret : je n’**aurais** pas dû. En réalité, il a dansé.') },
        { a: 'aurais', o: ['aurais', 'avais', 'aurait'], why: b('The result of an unreal condition: past conditional, je ne t’**aurais** pas menti.', 'La conséquence d’une condition irréelle : conditionnel passé, je ne t’**aurais** pas menti.') },
        { a: 'ai', o: ['ai', 'aurais', 'aurait'], why: b('Careful: this is what really happened. Simple fact, passé composé.', 'Attention : ici, c’est ce qui s’est vraiment passé. Un simple fait, au passé composé.') },
        { a: 'aurais aimé', o: ['aurais aimé', 'avais aimé', 'aurait aimé'], why: b('Another regret: he will not say goodbye the way he wanted.', 'Encore un regret : il ne lui dira pas au revoir comme il le voulait.') },
      ],
      learn: b('Three phrases for a regret, all followed by the infinitive: **j’aurais dû** partir, **j’aurais voulu** rester, **j’aurais aimé** te voir.', 'Trois formules pour un regret, toutes suivies de l’infinitif : **j’aurais dû** partir, **j’aurais voulu** rester, **j’aurais aimé** te voir.'),
    },
    {
      kind: 'flash', seconds: 10, prompt: b('Did the action in bold really take place?', 'L’action en gras a-t-elle vraiment eu lieu ?'), choices: [b('Yes', 'Oui'), b('No', 'Non')],
      items: [
        { fr: 'Je n’aurais pas dû **mentir**.', a: 0, why: b('I am sorry about it: I lied.', 'Je le regrette : j’ai menti.') },
        { fr: 'Tu aurais pu **me prévenir** !', a: 1, why: b('A reproach: you said nothing.', 'Un reproche : tu n’as rien dit.') },
        { fr: 'Sans toi, je **serais tombé**.', a: 1, why: b('You were there, so I did not fall.', 'Tu étais là, donc je ne suis pas tombé.') },
        { fr: 'Si tu n’**étais** pas **venue**, je me serais ennuyé.', a: 0, why: b('You came, and I was not bored.', 'Tu es venue, et je ne me suis pas ennuyé.') },
        { fr: 'S’il **avait plu**, la fête aurait eu lieu chez nous.', a: 1, why: b('It did not rain, and the party was somewhere else.', 'Il n’a pas plu, et la fête a eu lieu ailleurs.') },
        { fr: 'Tu n’aurais pas dû **ouvrir** cette boîte.', a: 0, why: b('A reproach: you opened it.', 'Un reproche : tu l’as ouverte.') },
        { fr: 'J’aurais aimé **te revoir**.', a: 1, why: b('A regret: we did not meet again.', 'Un regret : nous ne nous sommes pas revus.') },
        { fr: 'Vous n’auriez jamais dû **vendre** la maison.', a: 0, why: b('You sold it, and it was a mistake.', 'Vous l’avez vendue, et c’était une erreur.') },
        { fr: 'Avec un peu de chance, elle **aurait réussi**.', a: 1, why: b('Luck was missing: she failed.', 'La chance a manqué : elle a échoué.') },
        { fr: 'Si je n’**avais** pas **raté** ce train, je ne t’aurais jamais rencontré.', a: 0, why: b('I missed it, and we met.', 'Je l’ai raté, et nous nous sommes rencontrés.') },
        { fr: 'J’aurais dû **prendre** un parapluie.', a: 1, why: b('I did not take one, and I am wet.', 'Je n’en ai pas pris, et je suis trempé.') },
        { fr: 'Heureusement que tu **as appelé** : j’aurais tout oublié.', a: 0, why: b('As appelé is a simple fact: you called.', 'As appelé est un simple fait : tu as appelé.') },
      ],
      learn: b('Read it backwards. **Je n’aurais pas dû partir**: I left. **J’aurais dû partir**: I stayed.', 'Lisez à l’envers. **Je n’aurais pas dû partir** : je suis parti. **J’aurais dû partir** : je suis resté.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Twelve years go by, and Gabriel goes over it all again. Match each fact with the past he imagines.', 'Douze ans passent, et Gabriel refait l’histoire dans sa tête. Associez chaque fait au passé qu’il imagine.'),
      pairs: [
        ['Il n’a pas posté sa lettre.', 'S’il l’avait postée, Hana aurait tout su.'],
        ['Il a dansé près de l’étagère.', 'S’il avait dansé ailleurs, le vase n’aurait pas bougé.'],
        ['Le vase est tombé sur le carrelage.', 'Sur un tapis, il aurait peut-être résisté.'],
        ['Elle n’a pas posé de questions.', 'Si elle en avait posé, il aurait avoué.'],
        ['Il a quitté Strasbourg.', 'S’il y était resté, ils se seraient revus.'],
        ['Ils ont perdu leurs numéros.', 'S’ils les avaient gardés, ils se seraient appelés.'],
      ],
      learn: b('To imagine another past, reverse the fact: il **n’a pas** écrit gives s’il **avait** écrit; il **est** parti gives s’il **n’était pas** parti.', 'Pour imaginer un autre passé, inversez le fait : il **n’a pas** écrit donne s’il **avait** écrit ; il **est** parti donne s’il **n’était pas** parti.'),
    },
    {
      kind: 'table', prompt: b('Write the verb in the past conditional.', 'Écrivez le verbe au conditionnel passé.'),
      cols: [b('Verb', 'Verbe'), b('Sentence', 'Phrase'), b('Past conditional', 'Conditionnel passé')],
      rows: [
        ['venir', 'Sans la grève, elle …', { a: ['serait venue'] }],
        ['refuser', 'À leur place, nous …', { a: ['aurions refusé'] }],
        ['partir', 'Avec une voiture, ils … plus tôt.', { a: ['seraient partis'] }],
        ['devoir', 'Tu … m’écouter.', { a: ['aurais dû'] }],
        ['pouvoir', 'Vous … appeler !', { a: ['auriez pu'] }],
        ['se perdre', 'Sans ce plan, elle …', { a: ['se serait perdue'] }],
      ],
      why: b('**Avoir** or **être** in the present conditional + participle. With être, the participle agrees with the subject.', '**Avoir** ou **être** au conditionnel présent + participe. Avec être, le participe s’accorde avec le sujet.'),
      learn: b('**Dû** wears its hat only in the masculine singular: j’aurais **dû**, but la somme **due**, les loyers **dus**.', '**Dû** ne porte son chapeau qu’au masculin singulier : j’aurais **dû**, mais la somme **due**, les loyers **dus**.'),
    },
    {
      kind: 'talk', who: 'Hana', prompt: b('Back in Strasbourg, Gabriel walks through a pottery market. Behind a stall: Hana! Answer for him.', 'De retour à Strasbourg, Gabriel traverse un marché de potiers. Derrière un stand : Hana ! Répondez à sa place.'),
      scene: b('It is now or never.', 'C’est maintenant ou jamais.'),
      turns: [
        { them: 'Gabriel ? Ça alors ! Douze ans sans nouvelles !' },
        { say: ['Je sais. J’aurais dû t’écrire.', 'Je sais. J’avais dû t’écrire.', 'Je sais. Je serais dû t’écrire.'], why: b('A regret: **j’aurais dû** + infinitive. Devoir takes avoir.', 'Un regret : **j’aurais dû** + infinitif. Devoir se conjugue avec avoir.') },
        { them: 'Tu te souviens de mon vase bleu ? Celui que le chat avait cassé ?' },
        { say: ['Justement… Si j’avais eu du courage, je t’aurais dit la vérité.', 'Justement… Si j’aurais eu du courage, je t’aurais dit la vérité.', 'Justement… Si j’avais eu du courage, je t’avais dit la vérité.'], why: b('**Si** + plus-que-parfait, then the past conditional. One tense on each side.', '**Si** + plus-que-parfait, puis le conditionnel passé. Un temps de chaque côté.') },
        { them: 'Quelle vérité ? Ne me dis pas que c’était toi !' },
        { say: ['Si. J’aurais voulu te l’avouer, mais j’avais trop honte.', 'Si. J’avais voulu te l’avouer, mais j’aurais trop honte.', 'Si. J’aurais vouloir te l’avouer, mais j’avais trop honte.'], why: b('The wish that did not come true: **j’aurais** + the participle, **voulu**. The real reason: **j’avais** honte.', 'Le souhait non réalisé : **j’aurais** + le participe, **voulu**. La raison réelle : **j’avais** honte.') },
        { them: 'Pauvre chat ! Je ne l’ai plus jamais laissé entrer !' },
        { say: ['Si j’avais parlé, il aurait gardé sa place près du radiateur.', 'Si j’ai parlé, il aurait gardé sa place près du radiateur.', 'Si j’avais parlé, il avait gardé sa place près du radiateur.'], why: b('He did not speak: si + **plus-que-parfait**, and the result in the **past conditional**.', 'Il n’a pas parlé : si + **plus-que-parfait**, et la conséquence au **conditionnel passé**.') },
        { them: 'Et figure-toi que j’ai gardé tous les morceaux.' },
        { say: ['Vraiment ? À ta place, je les aurais jetés.', 'Vraiment ? À ta place, je les avais jetés.', 'Vraiment ? À ta place, je les ai jetés.'], why: b('**À ta place** = si j’avais été toi: past conditional.', '**À ta place** = si j’avais été toi : conditionnel passé.') },
      ],
      learn: b('**À ta place, j’aurais refusé** comments on the past. **À ta place, je refuserais** gives advice for now.', '**À ta place, j’aurais refusé** commente le passé. **À ta place, je refuserais** donne un conseil pour maintenant.'),
    },
    {
      kind: 'rank', prompt: b('Hana has a choice of answers. Put them in order, from the kindest to the harshest.', 'Hana peut répondre de plusieurs façons. Classez ses réponses, de la plus douce à la plus dure.'),
      ends: [b('The kindest', 'La plus douce'), b('The harshest', 'La plus dure')],
      items: [
        { fr: 'Ce n’est rien, n’en parlons plus.', tr: 'It is nothing, let us forget about it.' },
        { fr: 'J’aurais préféré le savoir plus tôt.', tr: 'I would have preferred to know sooner.' },
        { fr: 'Tu aurais dû me le dire tout de suite !', tr: 'You should have told me at once!' },
        { fr: 'Je ne te le pardonnerai jamais.', tr: 'I will never forgive you for it.' },
      ],
      why: b('The first closes the matter, the second regrets, the third accuses, the last one ends a friendship.', 'La première tourne la page, la deuxième regrette, la troisième accuse, la dernière met fin à une amitié.'),
      learn: b('To soften a reproach, speak about yourself: **J’aurais aimé** être prévenue hurts less than **Tu aurais dû** me prévenir.', 'Pour adoucir un reproche, parlez de vous : **J’aurais aimé** être prévenue blesse moins que **Tu aurais dû** me prévenir.'),
    },
    {
      kind: 'rewrite', prompt: b('Imagine the opposite, with the beginning you are given.', 'Imaginez le contraire, avec le début proposé.'),
      rounds: [
        { from: 'Il n’a pas parlé, alors elle a accusé le chat.', start: 'S’il avait parlé, elle', answers: ['n’aurait pas accusé le chat', 'n’aurait jamais accusé le chat'], why: b('The result did happen, so it becomes negative: elle **n’aurait pas** accusé.', 'La conséquence a eu lieu, elle devient donc négative : elle **n’aurait pas** accusé.') },
        { from: 'Tu ne m’as pas prévenue !', start: 'Tu aurais dû', answers: ['me prévenir'], why: b('A reproach: **tu aurais dû** + infinitive.', 'Un reproche : **tu aurais dû** + infinitif.') },
        { from: 'Il était tard, alors je ne suis pas restée.', start: 'S’il avait été moins tard, je', answers: ['serais restée', 'serais resté'], why: b('Rester takes **être**: je **serais restée**.', 'Rester se conjugue avec **être** : je **serais restée**.') },
        { from: 'Il s’est excusé, alors ils sont amis aujourd’hui.', start: 'S’il ne s’était pas excusé, ils', answers: ['ne seraient pas amis aujourd’hui', 'ne seraient pas amis', 'ne seraient plus amis aujourd’hui', 'ne seraient plus amis'], why: b('**Aujourd’hui**: the result is in the present, so the present conditional, ils ne **seraient** pas.', '**Aujourd’hui** : la conséquence est au présent, donc au conditionnel présent, ils ne **seraient** pas.') },
      ],
      learn: b('One sentence can cross two times: Si j’**avais appris** le piano, je **jouerais** ce soir. The condition is past, the result is today.', 'Une phrase peut réunir deux époques : Si j’**avais appris** le piano, je **jouerais** ce soir. Condition passée, conséquence actuelle.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('Hana smiles and hands Gabriel a newspaper cutting. Complete it: the last line is for him.', 'Hana sourit et tend à Gabriel un article de journal. Complétez-le : la dernière ligne est pour lui.'),
      text: 'Hana Rahal, celle qui répare\n\nTout a commencé par un vase en morceaux. « Si ce vase ___ entier, je serais encore comptable », raconte la céramiste.\n\nElle ___ tout jeter à la poubelle. Elle a préféré s’inscrire à un cours du soir pour apprendre le kintsugi, une technique japonaise : on répare la pièce avec de la laque et de la poudre d’or, sans cacher les cassures.\n\nSans ce cours, son atelier n’___ jamais ouvert ses portes. Et si sa professeure ne l’avait pas encouragée, elle n’___ exposer.\n\nAujourd’hui, ses vases voyagent jusqu’au Canada. Des regrets ? « J’___ commencer dix ans plus tôt ! »\n\nEt si elle ___ un jour la personne qui a cassé son premier vase, que lui dirait-elle ? Hana réfléchit longtemps. « Je lui dirais merci. »',
      gaps: [
        { a: 'était resté', o: ['était resté', 'serait resté', 'est resté'], why: b('**Si** + plus-que-parfait. The result is about today: je serais encore comptable.', '**Si** + plus-que-parfait. La conséquence concerne aujourd’hui : je serais encore comptable.') },
        { a: 'aurait pu', o: ['aurait pu', 'aurais pu', 'aurait pouvoir'], why: b('It was possible, and she did not do it: **aurait pu** + infinitive.', 'C’était possible, et elle ne l’a pas fait : **aurait pu** + infinitif.') },
        { a: 'aurait', o: ['aurait', 'avait', 'aura'], why: b('**Sans ce cours** = si elle n’avait pas suivi ce cours: past conditional.', '**Sans ce cours** = si elle n’avait pas suivi ce cours : conditionnel passé.') },
        { a: 'aurait jamais osé', o: ['aurait jamais osé', 'avait jamais osé', 'aurait jamais oser'], why: b('The result of si… ne l’avait pas encouragée: conditional of avoir + **participle**.', 'La conséquence de si… ne l’avait pas encouragée : conditionnel d’avoir + **participe**.') },
        { a: 'aurais aimé', o: ['aurais aimé', 'avais aimé', 'aurait aimé'], why: b('Her only regret: **j’aurais aimé** + infinitive.', 'Son seul regret : **j’aurais aimé** + infinitif.') },
        { a: 'rencontrait', o: ['rencontrait', 'rencontrerait', 'rencontrera'], why: b('This can still happen: si + **imparfait**, then the present conditional, que lui **dirait**-elle.', 'Cela peut encore arriver : si + **imparfait**, puis le conditionnel présent, que lui **dirait**-elle.') },
      ],
      learn: b('Still possible: Si je la **voyais**, je lui **dirais** merci. Too late: Si je l’**avais vue**, je lui **aurais dit** merci.', 'Encore possible : Si je la **voyais**, je lui **dirais** merci. Trop tard : Si je l’**avais vue**, je lui **aurais dit** merci.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Si vous aviez lu le contrat, vous ne l’___ pas signé.', options: ['auriez', 'aviez', 'aurez', 'avez'], point: b('Si + plus-que-parfait', 'Si + plus-que-parfait'), why: b('Si + plus-que-parfait, then the past conditional: vous ne l’**auriez** pas signé.', 'Si + plus-que-parfait, puis le conditionnel passé : vous ne l’**auriez** pas signé.') },
      { task: 'gap', level: 'B2', fr: 'Si j’avais écouté ses conseils, je ___ propriétaire aujourd’hui.', options: ['serais', 'serai', 'étais', 'suis'], point: b('Past condition, result today', 'Condition passée, conséquence actuelle'), why: b('**Aujourd’hui**: the result is in the present, so the present conditional.', '**Aujourd’hui** : la conséquence est actuelle, donc au conditionnel présent.') },
      { task: 'same', level: 'B2', fr: '**Sans ton aide**, nous aurions raté l’avion.', options: ['Si tu ne nous avais pas aidés', 'Si tu ne nous aurais pas aidés', 'Si tu nous avais aidés', 'Puisque tu nous as aidés'], point: b('Sans = si… ne… pas', 'Sans = si… ne… pas'), why: b('**Sans** hides a negative condition: si + plus-que-parfait, with ne… pas.', '**Sans** cache une condition négative : si + plus-que-parfait, avec ne… pas.') },
      { task: 'situation', level: 'B2', fr: 'Une collègue a oublié de vous prévenir d’une réunion importante. Vous lui faites un reproche :', options: ['Tu aurais pu me prévenir !', 'Tu avais pu me prévenir !', 'Tu pourras me prévenir !', 'Tu aurais me prévenir !'], point: b('Reproach', 'Le reproche'), why: b('It was possible, and she did not do it: **tu aurais pu** + infinitive.', 'C’était possible, et elle ne l’a pas fait : **tu aurais pu** + infinitif.') },
      { task: 'error', level: 'B2', fr: '[[Elle n’aurait jamais]] [[accepté ce poste]] [[si elle aurait su]] [[ce qui l’attendait]].', answer: 2, fix: 'si elle avait su', point: b('No conditional after si', 'Pas de conditionnel après si'), why: b('The conditional is for the result, not for the condition: si elle **avait** su.', 'Le conditionnel est pour la conséquence, pas pour la condition : si elle **avait** su.') },
      { task: 'gap', level: 'B2', fr: 'J’ai pris un taxi, sinon je ___ en retard à l’entretien.', options: ['serais arrivé', 'étais arrivé', 'serai arrivé', 'suis arrivé'], point: b('Sinon', 'Sinon'), why: b('**Sinon** = si je n’avais pas pris de taxi: past conditional.', '**Sinon** = si je n’avais pas pris de taxi : conditionnel passé.') },
    ],
  },
};

export default drill;

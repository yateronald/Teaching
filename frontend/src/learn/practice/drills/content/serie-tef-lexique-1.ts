// An exam series in the way of the TEF, « Lexique et structure », its vocabulary part:
// ten words in sentences, then five words in short texts. The questions are our own.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'serie-tef-lexique-1',
  memo: {
    title: b('This test in short', 'L’épreuve en bref'),
    body: b(
      'The TEF has a test called **Lexique et structure**: 40 questions in 30 minutes, on vocabulary and grammar. That is **45 seconds** a question.\n\nThis series trains the vocabulary part: ten words to choose in a sentence, then five words to understand in a short text.\n\nNot every version of the TEF includes this test: check with your test centre which ones you must take.',
      'Le TEF comporte une épreuve de **lexique et structure** : 40 questions en 30 minutes, sur le vocabulaire et la grammaire. Cela fait **45 secondes** par question.\n\nCette série entraîne la partie vocabulaire : dix mots à choisir dans une phrase, puis cinq mots à comprendre dans un texte court.\n\nToutes les versions du TEF ne contiennent pas cette épreuve : vérifiez auprès de votre centre celles que vous devez passer.',
    ),
    table: {
      head: [b('What you are asked', 'Ce qu’on vous demande'), b('How to answer', 'Comment répondre')],
      rows: [
        [b('Complete a sentence', 'Compléter une phrase'), b('Look at the words next to the gap: they often choose for you.', 'Regardez les mots voisins du trou : ils décident souvent pour vous.')],
        [b('Give the meaning of a word', 'Donner le sens d’un mot'), b('Read the sentence before and the one after.', 'Lisez la phrase d’avant et celle d’après.')],
      ],
    },
    examples: [
      { fr: '**relever** un défi, **prendre** une décision', note: b('Many answers depend on words that go together.', 'Beaucoup de réponses dépendent de mots qui vont ensemble.') },
    ],
  },
  steps: [],
  exam: {
    model: 'tef', seconds: 675,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Il neige : mets tes ___ pour garder tes mains au chaud.', options: ['gants', 'chaussettes', 'lunettes', 'bottes'], point: b('Clothes', 'Les vêtements'), why: b('**Des gants** protect your hands.', '**Des gants** protègent les mains.') },
      { task: 'gap', level: 'A2', fr: 'Je n’ai plus d’argent sur moi. Où est le ___ de billets le plus proche ?', options: ['distributeur', 'vendeur', 'facteur', 'serveur'], point: b('Money and the bank', 'L’argent et la banque'), why: b('**Un distributeur de billets**: a cash machine.', '**Un distributeur de billets** : une machine où l’on retire de l’argent.') },
      { task: 'gap', level: 'A2', fr: 'Le train est en ___ : il devait arriver il y a vingt minutes.', options: ['retard', 'avance', 'horaire', 'arrière'], point: b('Transport', 'Les transports'), why: b('It should already be here: **en retard**.', 'Il devrait déjà être là : **en retard**.') },
      { task: 'gap', level: 'B1', fr: 'Pour ouvrir un compte, la banque demande un justificatif de ___.', options: ['domicile', 'maison', 'ville', 'quartier'], point: b('Paperwork', 'Les démarches administratives'), why: b('**Un justificatif de domicile**: proof of address.', '**Un justificatif de domicile** prouve votre adresse.') },
      { task: 'gap', level: 'B1', fr: 'Nous avons ___ une décision importante.', options: ['pris', 'fait', 'mis', 'tenu'], point: b('Verbs that go with a noun', 'Les verbes qui vont avec un nom'), why: b('**Prendre une décision**.', 'On **prend** une décision.') },
      { task: 'gap', level: 'B1', fr: 'Ce cinéma propose une ___ de 20 % aux étudiants.', options: ['réduction', 'descente', 'perte', 'remontée'], point: b('Prices', 'Les prix'), why: b('**Une réduction**: a lower price for some people.', '**Une réduction** : un prix plus bas pour certaines personnes.') },
      { task: 'gap', level: 'B2', fr: 'Le ministère a ___ une campagne contre le tabac.', options: ['lancé', 'jeté', 'levé', 'tiré'], point: b('Verbs that go with a noun', 'Les verbes qui vont avec un nom'), why: b('**Lancer une campagne**, un projet, un produit.', 'On **lance** une campagne, un projet, un produit.') },
      { task: 'gap', level: 'B2', fr: 'Malgré les difficultés, l’équipe a su ___ le défi.', options: ['relever', 'enlever', 'soulever', 'élever'], point: b('Verbs of the same family', 'Les verbes de la même famille'), why: b('**Relever un défi**: to take up a challenge.', '**Relever un défi** : l’accepter et le réussir.') },
      { task: 'gap', level: 'B2', fr: 'Ses notes sont en nette ___ : il est passé de 8 à 15.', options: ['progression', 'procession', 'profession', 'prescription'], point: b('Words that look alike', 'Les mots qui se ressemblent'), why: b('**La progression**: the fact of getting better.', '**La progression** : le fait de s’améliorer.') },
      { task: 'gap', level: 'C1', fr: 'Cette rumeur est dénuée de tout ___.', options: ['fondement', 'fond', 'fondateur', 'fonds'], point: b('Words that look alike', 'Les mots qui se ressemblent'), why: b('**Dénué de fondement**: which rests on nothing.', '**Dénué de fondement** : qui ne repose sur rien.') },
      { task: 'same', level: 'B1', fr: 'Le café du village a fermé en mars. Depuis, les habitants **se retrouvent** à la bibliothèque, qui a acheté une machine à café.', options: ['se réunissent', 'se perdent', 'se souviennent', 'se reposent'], point: b('Meaning in a text', 'Le sens dans un texte'), why: b('They now meet at the library: **se retrouver** means to get together.', 'Ils se voient maintenant à la bibliothèque : **se retrouver**, c’est se réunir.') },
      { task: 'same', level: 'B1', fr: 'L’entreprise s’installe à Lille en janvier. Les salariés ont deux mois pour **faire part de** leur choix : la suivre ou partir.', options: ['annoncer', 'oublier', 'regretter', 'imposer'], point: b('Meaning in a text', 'Le sens dans un texte'), why: b('**Faire part de**: to let people know.', '**Faire part de** quelque chose : le faire savoir.') },
      { task: 'same', level: 'B2', fr: 'La ville veut planter mille arbres. Le projet plaît, mais son coût **suscite** des questions au conseil municipal.', options: ['provoque', 'résout', 'interdit', 'évite'], point: b('Meaning in a text', 'Le sens dans un texte'), why: b('**Susciter**: to give rise to. The word mais announces a problem.', '**Susciter** : faire naître. Le mot mais annonce un problème.') },
      { task: 'same', level: 'B2', fr: 'Les ventes de vélos ont doublé en cinq ans. Les ateliers, débordés, **peinent à** répondre à la demande.', options: ['ont du mal à', 'sont fiers de', 'ont hâte de', 'refusent de'], point: b('Meaning in a text', 'Le sens dans un texte'), why: b('They are overwhelmed (débordés): **peiner à** means to find it hard to.', 'Ils sont débordés : **peiner à**, c’est avoir des difficultés à.') },
      { task: 'same', level: 'C1', fr: 'Le musée a rouvert après trois ans de travaux. La critique, d’abord **réticente**, salue aujourd’hui un pari réussi.', options: ['réservée', 'enthousiaste', 'absente', 'savante'], point: b('Meaning in a text', 'Le sens dans un texte'), why: b('D’abord… aujourd’hui: the opinion changed. **Réticent** means not convinced.', 'D’abord… aujourd’hui : l’avis a changé. **Réticent** veut dire peu convaincu.') },
    ],
  },
};

export default drill;

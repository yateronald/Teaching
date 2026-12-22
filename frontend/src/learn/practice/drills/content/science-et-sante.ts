// B2 vocabulary, a workshop: health and research, around a vaccine trial in Kinshasa.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'science-et-sante',
  memo: {
    title: b('From the laboratory to the pharmacy', 'Du laboratoire à la pharmacie'),
    body: b(
      '**Four verbs, in this order**: prévenir (to stop it from happening), dépister (to look for it before any sign), soigner (to treat), guérir (to cure, or to get well).\n\n**Research has its own words**: une équipe **mène** une étude, l’étude **porte sur** un sujet, un essai compare souvent un groupe traité et un **groupe témoin**, on **publie** les résultats.\n\n**Small words matter**: vacciné **contre** la grippe, allergique **à** la pénicilline, atteint **de** diabète, guéri **d’**un cancer, vendu **sur** ordonnance.\n\nA medicine is **efficace** when it works. It may have **des effets secondaires**.',
      '**Quatre verbes, dans cet ordre** : prévenir (éviter la maladie), dépister (la chercher avant les premiers signes), soigner (la traiter), guérir (la faire disparaître, ou ne plus être malade).\n\n**La recherche a ses mots** : une équipe **mène** une étude, l’étude **porte sur** un sujet, un essai compare souvent un groupe traité et un **groupe témoin**, on **publie** les résultats.\n\n**Les petits mots comptent** : vacciné **contre** la grippe, allergique **à** la pénicilline, atteint **de** diabète, guéri **d’**un cancer, vendu **sur** ordonnance.\n\nUn médicament **efficace** agit bien. Il peut avoir **des effets secondaires**.',
    ),
    table: {
      head: [b('You want to…', 'Vous voulez…'), b('Words you need', 'Mots utiles')],
      rows: [
        [b('avoid an illness', 'éviter une maladie'), 'la prévention, un vaccin, un rappel'],
        [b('find it early', 'la trouver tôt'), 'le dépistage, une prise de sang, un symptôme'],
        [b('treat it', 'la traiter'), 'un traitement, une ordonnance, la posologie'],
        [b('make progress', 'faire avancer la science'), 'un essai clinique, un échantillon, un placebo'],
      ],
    },
    examples: [
      { fr: 'On la **soigne** depuis dix ans, mais elle n’est pas **guérie**.', note: b('Soigner is the effort, guérir is the result.', 'Soigner, c’est l’effort ; guérir, c’est le résultat.') },
      { fr: 'Cette étude **porte sur** le sommeil des infirmières.', note: b('Porter sur: to be about.', 'Porter sur : avoir pour sujet.') },
      { fr: 'Venez **à jeun** pour la prise de sang.', note: b('Without having eaten.', 'Sans avoir mangé.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'notice', prompt: b('Kinshasa. Honoré, a taxi driver, stops in front of this poster. Complete it.', 'Kinshasa. Honoré, chauffeur de taxi, s’arrête devant cette affiche. Complétez-la.'),
      text: 'Volontaires recherchés\n\nL’équipe de la docteure Clarisse Onema prépare un ___ clinique : elle va tester un nouveau vaccin contre le paludisme.\n\nVous avez entre 18 et 50 ans ? Vous êtes en bonne ___ ? Venez nous voir.\n\nCe que nous vous demandons : trois visites, une prise de ___ et un questionnaire.\n\nLe jour de la première visite, venez à ___ : ne mangez rien avant.\n\nLes effets ___ connus sont légers : un peu de fièvre et de fatigue.\n\nLa participation est libre. Vos données resteront ___.',
      gaps: [
        { a: 'essai', o: ['essai', 'procès', 'jugement'], why: b('A clinical trial is **un essai clinique**. Un procès takes place in a court.', '**Un essai clinique** sert à tester un produit. Un procès et un jugement concernent la justice.') },
        { a: 'santé', o: ['santé', 'sanitaire', 'soin'], why: b('**Être en bonne santé**. Sanitaire is an adjective: une crise sanitaire.', '**Être en bonne santé**. Sanitaire est un adjectif : une crise sanitaire.') },
        { a: 'sang', o: ['sang', 'veine', 'corps'], why: b('**Une prise de sang**: a blood test.', '**Une prise de sang** : on prélève un peu de sang pour l’analyser.') },
        { a: 'jeun', o: ['jeun', 'jeûne', 'faim'], why: b('**À jeun**: without having eaten. Le jeûne is the noun, the time spent without eating.', '**À jeun** : sans avoir mangé. Le jeûne est le nom : une période sans nourriture.') },
        { a: 'secondaires', o: ['secondaires', 'seconds', 'spéciaux'], why: b('**Des effets secondaires**: side effects. Effets spéciaux are for the cinema!', '**Des effets secondaires** : ceux que l’on ne cherche pas. Les effets spéciaux, c’est au cinéma.') },
        { a: 'confidentielles', o: ['confidentielles', 'confidentes', 'confiantes'], why: b('**Confidentiel**: kept secret. Confiant is a person who trusts.', '**Confidentiel** : qui reste secret. Une personne confiante fait confiance.') },
      ],
      learn: b('**À jeun**, no circumflex: without having eaten. **Le jeûne**, with one: the fast. And **le petit déjeuner** breaks it, just as in English.', '**À jeun**, sans accent sur le u : sans avoir mangé. **Le jeûne**, avec un accent, est le nom. Et **déjeuner**, à l’origine, c’est rompre le jeûne.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('In the waiting room, Honoré reads a leaflet. Are we preventing, screening or treating?', 'Dans la salle d’attente, Honoré lit une brochure. S’agit-il de prévenir, de dépister ou de soigner ?'),
      choices: [b('to prevent', 'prévenir'), b('to screen', 'dépister'), b('to treat', 'soigner')],
      items: [
        { fr: 'Dormir sous une moustiquaire.', a: 0, why: b('**Une moustiquaire** keeps mosquitoes away: no bite, no malaria.', '**Une moustiquaire** arrête les moustiques : pas de piqûre, pas de paludisme.') },
        { fr: 'Contrôler la vue de tous les élèves d’une école.', a: 1, why: b('Nobody complains yet: this is **un dépistage**.', 'Personne ne se plaint encore : c’est **un dépistage**.') },
        { fr: 'Prendre un antibiotique contre une infection.', a: 2 },
        { fr: 'Se faire vacciner avant un voyage.', a: 0 },
        { fr: 'Opérer une appendicite.', a: 2 },
        { fr: 'Passer une mammographie alors que tout va bien.', a: 1, why: b('You look for the illness before any sign.', 'On cherche la maladie avant tout signe.') },
        { fr: 'Mettre une attelle sur un poignet cassé.', a: 2, why: b('**Une attelle**: a splint, which keeps the bone in place.', '**Une attelle** maintient l’os en place.') },
        { fr: 'Se laver les mains avant de cuisiner.', a: 0 },
        { fr: 'Chercher un diabète chez des gens sans symptôme.', a: 1, why: b('**Sans symptôme**: the key words of screening.', '**Sans symptôme** : voilà les mots clés du dépistage.') },
        { fr: 'Suivre une chimiothérapie.', a: 2 },
        { fr: 'Renoncer au tabac à vingt ans.', a: 0, why: b('**Mieux vaut prévenir que guérir**, says the proverb.', '**Mieux vaut prévenir que guérir**, dit le proverbe.') },
      ],
      learn: b('**Prévenir** has two meanings: prévenir une maladie (to prevent it) and prévenir le médecin (to let the doctor know).', '**Prévenir** a deux sens : prévenir une maladie, c’est l’éviter ; prévenir le médecin, c’est l’avertir.'),
    },
    {
      kind: 'match', prompt: b('Before he signs, Honoré asks for the meaning of the difficult words. Join each one to its definition.', 'Avant de signer, Honoré demande le sens des mots difficiles. Reliez chacun à sa définition.'),
      pairs: [
        ['un placebo', b('a product with no active drug', 'un produit sans aucun principe actif')],
        ['le groupe témoin', b('the people used for comparison', 'les personnes qui servent de comparaison')],
        ['un échantillon', b('a small part that stands for the whole', 'une petite partie qui représente l’ensemble')],
        ['la posologie', b('how much to take, and how often', 'la dose à prendre et le nombre de prises')],
        ['un symptôme', b('a sign of illness', 'un signe de la maladie')],
        ['une rechute', b('the return of an illness', 'le retour d’une maladie')],
        ['un rappel', b('a later jab that keeps you protected', 'une nouvelle injection, pour rester protégé')],
      ],
      learn: b('**Témoin** is not only a witness: **un groupe témoin** is a control group, and **un appartement témoin** is the show flat you visit before buying.', '**Un témoin** voit un accident. **Un groupe témoin** sert de comparaison. Et **un appartement témoin** se visite avant d’acheter le sien.'),
    },
    {
      kind: 'talk', who: 'La docteure Onema', prompt: b('Honoré meets the head of the trial. Answer for him.', 'Honoré rencontre la responsable de l’essai. Répondez à sa place.'),
      scene: b('He is curious, a little worried, and he wants to understand before he signs.', 'Il est curieux, un peu inquiet, et il veut comprendre avant de signer.'),
      turns: [
        { them: 'Bonjour Monsieur. Avez-vous des questions avant de signer ?' },
        { say: ['Oui. Aurai-je le droit de me retirer de l’étude ?', 'Oui. Aurai-je le droit de me tirer de l’étude ?', 'Oui. Aurai-je le droit de me retenir de l’étude ?'], why: b('**Se retirer de** l’étude: to leave it. Se tirer is familiar and rather rude.', '**Se retirer de** l’étude : cesser d’y participer. Se tirer est familier, et peu poli ici.') },
        { them: 'À tout moment, et sans explication. Avez-vous des problèmes de santé ?' },
        { say: ['Non, mais je suis allergique à la pénicilline.', 'Non, mais je suis allergique de la pénicilline.', 'Non, mais je suis contagieux à la pénicilline.'], why: b('**Allergique à**. Contagieux describes an illness that you pass on.', '**Allergique à**. Contagieux se dit d’une maladie qui se transmet.') },
        { them: 'C’est noté. Ni vous ni moi ne saurons qui reçoit le vaccin et qui reçoit le placebo.' },
        { say: ['Il s’agit donc d’un essai en double aveugle ?', 'Il s’agit donc d’un essai en double vue ?', 'Il s’agit donc d’un essai en double aveu ?'], why: b('**En double aveugle**: neither the patient nor the doctor knows. Avoir le don de double vue is to see the future.', '**En double aveugle** : ni le patient ni le médecin ne savent. La double vue, c’est le don de voir l’avenir.') },
        { them: 'Exactement. Et si vous vous sentez mal le lendemain ?' },
        { say: ['Je vous signalerai tout effet inhabituel, même léger.', 'Je vous signerai tout effet inhabituel, même léger.', 'Je vous assignerai tout effet inhabituel, même léger.'], why: b('**Signaler** un problème: to report it. Signer is to sign.', '**Signaler** un problème : le faire savoir. On signe un document.') },
      ],
      learn: b('Learn the health word with its little word: vacciné **contre**, allergique **à**, atteint **de**, guéri **de**.', 'Retenez le mot avec sa préposition : on est vacciné **contre** une maladie, allergique **à** un produit, atteint **de** la grippe, puis guéri **de** la grippe.'),
    },
    {
      kind: 'rank', prompt: b('Put the steps of the trial in order.', 'Mettez les étapes de l’essai dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'L’équipe formule une hypothèse.', tr: 'The team puts forward a hypothesis.' },
        { fr: 'Elle recrute des volontaires.', tr: 'It recruits volunteers.' },
        { fr: 'Chacun reçoit le vaccin ou le placebo.', tr: 'Each one gets the vaccine or the placebo.' },
        { fr: 'On compare les deux groupes.', tr: 'The two groups are compared.' },
        { fr: 'Une revue scientifique publie les résultats.', tr: 'A scientific journal publishes the results.' },
      ],
      why: b('Verbs to keep: **formuler** une hypothèse, **recruter** des volontaires, **publier** des résultats. **Une revue** is a journal, not a review.', 'Des verbes à retenir : **formuler** une hypothèse, **recruter** des volontaires, **publier** des résultats dans **une revue**.'),
      learn: b('To develop a vaccine: **mettre au point** un vaccin. But **faire une mise au point** is to set the record straight.', '**Mettre au point** un vaccin, c’est le créer et le perfectionner. **Faire une mise au point**, c’est corriger une idée fausse.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('One year later, Honoré opens the paper… and recognises himself! Put each word in its place. Two are not needed.', 'Un an plus tard, Honoré ouvre le journal… et se reconnaît ! Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Paludisme : des résultats encourageants\n\nL’essai de Kinshasa ___ sur 1 200 volontaires. Chez les personnes vaccinées, le nombre de cas a ___ de moitié par rapport à l’autre groupe : le vaccin est donc ___.\n\nAucun problème ___ n’a été signalé. Un détail a fait sourire les ___ : le participant qui se plaignait le plus, avec ses maux de tête, ses vertiges et ses ___, avait reçu… le ___ !\n\nCe phénomène a un nom : l’effet nocebo. Quand on s’attend à souffrir, on peut ressentir de vrais ___.',
      bank: ['témoin', 'guérison'],
      gaps: [
        { a: 'portait', why: b('**Porter sur**: to be about, to deal with.', '**Porter sur** : avoir pour sujet, concerner.') },
        { a: 'diminué', why: b('**Diminuer de moitié**: to be cut by half.', '**Diminuer de moitié** : être divisé par deux.') },
        { a: 'efficace', why: b('It does what it is made for: **efficace**.', 'Il fait ce qu’on attend de lui : il est **efficace**.') },
        { a: 'grave', why: b('**Un problème grave** may put your life in danger.', '**Un problème grave** peut avoir des conséquences sérieuses.') },
        { a: 'chercheurs', why: b('**Un chercheur, une chercheuse**: a person whose job is research.', '**Un chercheur, une chercheuse** : une personne dont le métier est la recherche.') },
        { a: 'nausées', why: b('**Avoir des nausées**: to feel sick. Feminine: ses vraies nausées, not vrais.', '**Avoir des nausées** : avoir envie de vomir. Le mot est féminin.') },
        { a: 'placebo', why: b('No drug at all, and yet he felt ill: he had the **placebo**.', 'Aucun principe actif, et pourtant il se sentait mal : il avait reçu le **placebo**.') },
        { a: 'symptômes', why: b('**Ressentir** des symptômes. Masculine: de vrai**s** symptômes.', '**Ressentir** des symptômes. Le mot est masculin : de vrais symptômes.') },
      ],
      learn: b('Two Latin words: **placebo** is « I shall please », **nocebo** « I shall harm ». The first one does you good, the second one does not.', 'Deux mots latins : **placebo** veut dire « je plairai », **nocebo** « je nuirai ». L’un fait du bien, l’autre du mal, sans aucun médicament.'),
    },
    {
      kind: 'odd', prompt: b('Honoré now loves medical words. Three go together. Which one does not?', 'Honoré adore maintenant les mots de la médecine. Trois vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['bénin', 'grave', 'mortel', 'incurable'], why: b('**Bénin**: without danger. The other three are bad news.', '**Bénin** : sans danger. Les trois autres sont de mauvaises nouvelles.') },
        { words: ['guérir', 'contaminer', 'transmettre', 'infecter'], why: b('**Guérir** ends the illness. The other three spread it.', '**Guérir** met fin à la maladie. Les trois autres la font passer à quelqu’un.') },
        { words: ['un comprimé', 'une seringue', 'une pince', 'un stéthoscope'], why: b('You swallow **un comprimé**. The other three are instruments.', 'On avale **un comprimé**. Les trois autres sont des instruments.') },
      ],
      learn: b('**Bénin** becomes **bénigne** in the feminine. Its opposite, for a tumour, is **malin**, **maligne**. In daily life, malin simply means clever.', '**Bénin** donne **bénigne** au féminin. Son contraire, pour une tumeur, est **malin**, **maligne**. Dans la vie courante, malin veut dire rusé.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it like a health journalist: replace the words in bold with the exact word. Its first letters are given.', 'Dites-le comme un journaliste santé : remplacez les mots en gras par le mot exact. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Mon voisin **a** une maladie rare. (souf…)', start: 'Mon voisin', answers: ['souffre d’une maladie rare'], why: b('**Souffrir de**: elle souffre **d’**une maladie, **du** dos.', '**Souffrir de** : souffrir **d’**une maladie, souffrir **du** dos.') },
        { from: 'Ce sirop se vend seulement **avec un papier du médecin**. (sur ord…)', start: 'Ce sirop se vend seulement', answers: ['sur ordonnance'], why: b('**Sur ordonnance**, without an article. The opposite is **en vente libre**.', '**Sur ordonnance**, sans article. Le contraire est **en vente libre**.') },
        { from: 'La grippe **passe facilement d’une personne à l’autre**. (con…)', start: 'La grippe est', answers: ['contagieuse', 'très contagieuse'], why: b('**Contagieux**, contagieuse: easy to catch.', '**Contagieux**, contagieuse : qui se transmet facilement.') },
        { from: 'Une équipe de Laval **a créé** un nouveau test. (mis…)', start: 'Une équipe de Laval a', answers: ['mis au point un nouveau test'], why: b('**Mettre au point** un test, un traitement, une méthode.', '**Mettre au point** un test, un traitement, une méthode.') },
      ],
      learn: b('**En vente libre**: you can buy the medicine without a prescription. You can still ask for advice: **demander conseil au pharmacien**.', '**En vente libre** : le médicament s’achète sans ordonnance. On peut quand même **demander conseil au pharmacien**.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Grâce au ___ précoce, cette maladie se soigne beaucoup mieux.', options: ['dépistage', 'dépannage', 'dérapage', 'décalage'], point: b('Preventing, screening, treating', 'Prévenir, dépister, soigner'), why: b('**Le dépistage**: looking for an illness before the first signs.', '**Le dépistage** : la recherche d’une maladie avant les premiers signes.') },
      { task: 'same', level: 'B2', fr: 'Les chercheurs ont **mis en évidence** un lien entre le bruit et le stress.', options: ['démontré', 'caché', 'oublié', 'imaginé'], point: b('The words of research', 'Les mots de la recherche'), why: b('**Mettre en évidence**: to show clearly, with proof.', '**Mettre en évidence** : montrer clairement, preuves à l’appui.') },
      { task: 'same', level: 'B2', fr: 'Rassurez-vous : c’est une infection **bénigne**.', options: ['sans gravité', 'sans remède', 'très rare', 'très ancienne'], point: b('How serious is it?', 'La gravité d’une maladie'), why: b('**Bénin**, bénigne: which is not dangerous. Rassurez-vous gives the clue.', '**Bénin**, bénigne : sans danger. Rassurez-vous donne l’indice.') },
      { task: 'gap', level: 'B2', fr: 'Sa sœur est ___ d’une maladie des os depuis l’enfance.', options: ['atteinte', 'attrapée', 'attachée', 'touchante'], point: b('Words and their prepositions', 'Les mots et leur préposition'), why: b('**Être atteint d’**une maladie: to have it. Attraper is used in the active: elle a attrapé un rhume.', '**Être atteint d’**une maladie : l’avoir. On attrape un rhume, mais on n’est pas attrapé.') },
      { task: 'situation', level: 'B2', fr: 'Vous suivez un traitement et vous achetez un sirop. Vous demandez au pharmacien :', options: ['Y a-t-il une contre-indication avec mon traitement ?', 'Y a-t-il une indication contre mon traitement ?', 'Y a-t-il un contretemps avec mon traitement ?', 'Y a-t-il une contravention avec mon traitement ?'], point: b('At the pharmacy', 'À la pharmacie'), why: b('**Une contre-indication**: a reason not to take a medicine.', '**Une contre-indication** : une raison de ne pas prendre un médicament.') },
      { task: 'gap', level: 'B2', fr: 'L’étude a été menée sur un ___ de 3 000 adultes, représentatif de la population.', options: ['échantillon', 'échange', 'exemplaire', 'extrait'], point: b('The words of research', 'Les mots de la recherche'), why: b('**Un échantillon**: a small group that stands for the whole population. Un exemplaire is a copy of a book.', '**Un échantillon** : un petit groupe qui représente toute la population. Un exemplaire, c’est un livre ou un journal parmi d’autres identiques.') },
    ],
  },
};

export default drill;

// B1 vocabulary, a story: from the job advert to the contract.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'decrocher-un-emploi',
  memo: {
    title: b('Work words go in pairs', 'Les mots du travail vont par deux'),
    body: b(
      'Learn the verb **with its noun**: poser sa candidature, passer un entretien, signer un contrat, toucher un salaire.\n\nWho does what? The employer **recrute, embauche, verse** the salary, or **licencie**. The employee **postule, démissionne, demande** a raise.\n\n**Un CDI** has no end date. **Un CDD** has one.',
      'Apprenez le verbe **avec son nom** : poser sa candidature, passer un entretien, signer un contrat, toucher un salaire.\n\nQui fait quoi ? L’employeur **recrute, embauche, verse** le salaire, ou **licencie**. Le salarié **postule, démissionne, demande** une augmentation.\n\n**Un CDI** n’a pas de date de fin. **Un CDD** en a une.',
    ),
    table: {
      head: [b('Step', 'Étape'), b('Words you need', 'Mots utiles')],
      rows: [
        [b('The advert', 'L’annonce'), 'le poste, les missions, le profil'],
        [b('Applying', 'La candidature'), 'le CV, la lettre de motivation, postuler'],
        [b('The interview', 'L’entretien'), 'le parcours, les qualités, les prétentions salariales'],
        [b('The contract', 'Le contrat'), 'la période d’essai, les congés, le préavis'],
      ],
    },
    examples: [
      { fr: 'J’ai **postulé à** une offre d’emploi.', note: b('Postuler **à** une offre.', 'Postuler **à** une offre.') },
      { fr: 'Elle a **démissionné**, elle n’a pas été **licenciée**.', note: b('She left by choice: démissionner. She was not dismissed: licencier.', 'Elle est partie par choix : démissionner. On ne l’a pas renvoyée : licencier.') },
      { fr: 'Mon salaire est de 1 950 euros **brut**.', note: b('Brut is before social charges, net is what you receive.', 'Le brut est calculé avant les cotisations. Le net est ce qu’on reçoit.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'ad', prompt: b('Karima finds an advert. Choose the right words.', 'Karima trouve une annonce. Choisissez les bons mots.'),
      text: 'Offre d’emploi\n\nL’hôtel Bellevue, à Lyon, ___ un ou une réceptionniste.\n\nVos ___ : accueillir les clients, répondre au téléphone, gérer les réservations.\n\nVotre ___ : vous parlez deux langues et vous aimez travailler en ___.\n\nPoste à temps ___, 35 heures par semaine. ___ : 1 950 euros brut par mois.\n\nEnvoyez votre CV et une lettre de ___ avant le 15 mars.',
      gaps: [
        { a: 'recrute', o: ['recrute', 'postule', 'démissionne'], why: b('The hotel is looking for someone: it **recrute**. The person who wants the job **postule**.', 'L’hôtel cherche quelqu’un : il **recrute**. La personne qui veut le poste **postule**.') },
        { a: 'missions', o: ['missions', 'loisirs', 'diplômes'], why: b('**Les missions** are the tasks of the job.', '**Les missions** sont les tâches du poste.') },
        { a: 'profil', o: ['profil', 'portrait', 'profit'], why: b('**Le profil** is the kind of person they want. Le profit is money.', '**Le profil** décrit la personne recherchée. Le profit, c’est de l’argent.') },
        { a: 'équipe', o: ['équipe', 'équipage', 'équipement'], why: b('**En équipe**: in a team. Un équipage is on a ship or a plane.', '**En équipe** : avec des collègues. Un équipage travaille sur un bateau ou dans un avion.') },
        { a: 'plein', o: ['plein', 'rempli', 'long'], why: b('**À temps plein**: full time. The opposite is à temps partiel.', '**À temps plein** : 35 heures par semaine. Le contraire est à temps partiel.') },
        { a: 'Salaire', o: ['Salaire', 'Prix', 'Monnaie'], why: b('The money you earn for your work: **le salaire**.', 'L’argent qu’on reçoit pour son travail : **le salaire**.') },
        { a: 'motivation', o: ['motivation', 'raison', 'émotion'], why: b('**Une lettre de motivation**: a cover letter.', '**Une lettre de motivation** accompagne le CV.') },
      ],
      learn: b('In France, adverts give the pay in **brut**, before deductions. The **net** is what reaches your account: a little over 20% less.', 'En France, les annonces donnent le salaire **brut**, avant les cotisations. Le **net** arrive sur votre compte : un peu plus de 20 % en moins.'),
    },
    {
      kind: 'rank', prompt: b('Put the steps in order.', 'Mettez les étapes dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Je lis l’annonce.', tr: 'I read the advert.' },
        { fr: 'J’envoie ma candidature.', tr: 'I send my application.' },
        { fr: 'Je passe un entretien.', tr: 'I have an interview.' },
        { fr: 'Je signe le contrat.', tr: 'I sign the contract.' },
        { fr: 'Je termine ma période d’essai.', tr: 'I finish my trial period.' },
      ],
      why: b('You **pass** an interview in French, even if you fail: passer un entretien means to have one.', '**Passer** un entretien, c’est y participer. Le réussir, c’est autre chose !'),
      learn: b('Same trap with an exam: **passer un examen** is to sit it, **réussir un examen** is to pass it.', 'Même piège avec un examen : **passer un examen**, c’est s’y présenter ; le **réussir**, c’est avoir le résultat espéré.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Which words go together?', 'Quels mots vont ensemble ?'),
      pairs: [
        ['postuler', 'à une offre'],
        ['passer', 'un entretien'],
        ['toucher', 'un salaire'],
        ['suivre', 'une formation'],
        ['respecter', 'un délai'],
        ['démissionner', 'de son poste'],
      ],
      learn: b('Learn a verb with its partner: **toucher** un salaire, **suivre** une formation, **respecter** un délai. A pair is easier to remember than a word alone.', 'Apprenez un verbe avec son partenaire : **toucher** un salaire, **suivre** une formation, **respecter** un délai. Un duo se retient mieux qu’un mot seul.'),
    },
    {
      kind: 'talk', who: 'Mme Vidal', prompt: b('Karima has her interview. Answer for her.', 'Karima passe son entretien. Répondez à sa place.'),
      scene: b('Mme Vidal runs the hotel. Be precise and professional.', 'Mme Vidal dirige l’hôtel. Soyez précise et professionnelle.'),
      turns: [
        { them: 'Bonjour, asseyez-vous. Parlez-moi de votre parcours.' },
        { say: ['J’ai travaillé trois ans à l’accueil d’un hôtel, à Nantes.', 'J’ai pris le métro, puis j’ai marché dix minutes.', 'J’ai joué trois ans à l’accueil d’un hôtel, à Nantes.'], why: b('**Le parcours** is your studies and your jobs, not your trip to the office.', '**Le parcours**, ce sont vos études et vos emplois, pas votre trajet.') },
        { them: 'Pourquoi voulez-vous nous rejoindre ?' },
        { say: ['Votre hôtel a une excellente réputation et j’aime le contact avec les clients.', 'J’ai besoin d’argent et c’est à côté de chez moi.', 'Votre hôtel a une excellente répétition et j’aime le contact avec les clients.'], why: b('Speak of the company, then of what you enjoy. **La réputation** is what people say about you.', 'Parlez de l’entreprise, puis de ce que vous aimez. **La réputation**, c’est ce que les gens disent de vous.') },
        { them: 'Quelles sont vos qualités ?' },
        { say: ['Je suis organisée et je garde toujours mon calme.', 'Je suis bien rangée et je garde toujours mon calme.', 'Je suis organisée et je garde toujours mon silence.'], why: b('A person is **organisée**, a room is rangée. **Garder son calme**: to stay calm.', 'Une personne est **organisée**, une chambre est rangée. **Garder son calme** : ne pas s’énerver.') },
        { them: 'Et quelles sont vos prétentions salariales ?' },
        { say: ['Entre 1 900 et 2 000 euros brut par mois.', 'Je ne suis pas prétentieuse, vous savez.', 'Je voudrais commencer lundi prochain.'], why: b('**Les prétentions salariales**: the salary you ask for.', '**Les prétentions salariales** : le salaire que vous demandez.') },
      ],
      learn: b('Asked about yourself? Give a fact: a length of time, a place, a result. **J’ai formé six personnes** says more than **je suis motivé**.', 'On vous demande de parler de vous ? Donnez un fait : une durée, un lieu, un résultat. **J’ai formé six personnes** en dit plus que **je suis motivé**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Who does this?', 'Qui fait cela ?'), choices: [b('the employer', 'l’employeur'), b('the employee', 'le salarié')],
      items: [
        { fr: 'embaucher une assistante', a: 0 },
        { fr: 'démissionner', a: 1, why: b('**Démissionner**: to resign.', '**Démissionner** : quitter son poste par choix.') },
        { fr: 'verser les salaires', a: 0, why: b('**Verser** un salaire: to pay it.', '**Verser** un salaire : le payer.') },
        { fr: 'poser une semaine de congés', a: 1, why: b('**Poser des congés**: to book days off.', '**Poser des congés** : demander des jours de repos.') },
        { fr: 'licencier deux personnes', a: 0, why: b('**Licencier**: to dismiss.', '**Licencier** : mettre fin au contrat de quelqu’un.') },
        { fr: 'demander une augmentation', a: 1 },
        { fr: 'publier une offre d’emploi', a: 0 },
        { fr: 'toucher une prime', a: 1, why: b('**Toucher une prime**: to receive a bonus.', '**Toucher une prime** : recevoir de l’argent en plus.') },
        { fr: 'être en arrêt maladie', a: 1, why: b('**En arrêt maladie**: on sick leave.', '**En arrêt maladie** : absent parce qu’on est malade.') },
        { fr: 'renouveler un contrat', a: 0, why: b('The employer offers it again.', 'C’est l’employeur qui le propose de nouveau.') },
      ],
      learn: b('Who ends the contract? The employee **démissionne**: c’est **une démission**. The employer **licencie**: c’est **un licenciement**.', 'Qui met fin au contrat ? Le salarié **démissionne** : c’est **une démission**. L’employeur **licencie** : c’est **un licenciement**.'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('Karima got the job! Complete her contract before she signs. Two words are not needed.', 'Karima a le poste ! Complétez son contrat avant qu’elle signe. Deux mots sont en trop.'),
      text: 'Contrat de travail à durée indéterminée\n\nLa ___ est engagée comme réceptionniste à partir du 2 avril.\n\nLa période d’___ dure deux mois.\n\nSes ___ de travail sont de 9 heures à 17 heures, du lundi au vendredi.\n\nElle a droit à cinq semaines de ___ payés par an.\n\nEn cas de démission, elle doit respecter un ___ d’un mois.',
      bank: ['cliente', 'retard'],
      gaps: [
        { a: 'salariée', why: b('**La salariée**: the person who works and is paid.', '**La salariée** : la personne qui travaille et qui est payée.') },
        { a: 'essai', why: b('**La période d’essai**: the trial period.', 'Pendant **la période d’essai**, l’employeur et la salariée peuvent encore changer d’avis.') },
        { a: 'horaires', why: b('**Les horaires**: the hours of work.', '**Les horaires** : l’heure de début et l’heure de fin.') },
        { a: 'congés', why: b('**Des congés payés**: paid holiday.', '**Des congés payés** : des vacances avec son salaire.') },
        { a: 'préavis', why: b('**Un préavis**: the time between the day you resign and the day you leave.', '**Un préavis** : le temps entre l’annonce du départ et le départ.') },
      ],
      learn: b('In France, **un CDI** (durée indéterminée) has no end date, **un CDD** (durée déterminée) has one. You will see them in most adverts.', 'En France, **un CDI** (durée indéterminée) n’a pas de date de fin, **un CDD** (durée déterminée) en a une. Ces sigles sont dans la plupart des annonces.'),
    },
    {
      kind: 'odd', prompt: b('Three words go together. Which one does not?', 'Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['le licenciement', 'la promotion', 'l’augmentation', 'la prime'], why: b('The other three are good news.', 'Les trois autres sont de bonnes nouvelles.') },
        { words: ['le chômage', 'le collègue', 'le stagiaire', 'le patron'], why: b('The other three are people. **Le chômage** is unemployment.', 'Les trois autres sont des personnes. **Le chômage**, c’est être sans emploi.') },
        { words: ['l’entretien', 'le brut', 'le net', 'le salaire'], why: b('The other three are about pay.', 'Les trois autres parlent d’argent.') },
      ],
      learn: b('**Chômer** comes from an old word for resting in the heat of the day. Today, **être au chômage** means to be out of work.', '**Chômer** vient d’un vieux mot qui voulait dire se reposer pendant la chaleur. Aujourd’hui, **être au chômage**, c’est être sans emploi.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the exact verb. Its first letters are given.', 'Dites-le avec le verbe précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Elle **a quitté son poste** par choix. (dém…)', start: 'Elle a', answers: ['démissionné', 'démissionné par choix'], why: b('**Démissionner**: to leave your job by choice.', '**Démissionner** : quitter son poste par choix.') },
        { from: 'L’entreprise **a renvoyé** deux personnes. (lic…)', start: 'L’entreprise a', answers: ['licencié deux personnes'], why: b('**Licencier**: the employer ends the contract.', '**Licencier** : l’employeur met fin au contrat.') },
        { from: 'Il **a posé sa candidature** à trois offres. (post…)', start: 'Il a', answers: ['postulé à trois offres'], why: b('**Postuler à**: to apply for.', '**Postuler à** une offre : poser sa candidature.') },
      ],
      learn: b('In a formal letter, the safest wording is **poser sa candidature à** un poste. **Postuler** is quicker and very common in speech.', 'Dans une lettre soignée, écrivez **poser sa candidature à** un poste. **Postuler** est plus rapide et très courant à l’oral.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Après deux mois d’essai, elle a été ___ en CDI.', options: ['embauchée', 'licenciée', 'inscrite', 'versée'], point: b('Hiring and leaving', 'L’embauche et le départ'), why: b('**Embaucher en CDI**: to give someone a permanent contract.', '**Embaucher en CDI** : proposer un contrat sans date de fin.') },
      { task: 'gap', level: 'B1', fr: 'Le directeur est en ___ : il reviendra lundi.', options: ['congé', 'vacance', 'libre', 'loisir'], point: b('Working hours and holidays', 'Les horaires et les congés'), why: b('**En congé**, or en vacances, always with an s.', '**En congé**, ou en vacances, toujours avec un s.') },
      { task: 'same', level: 'B1', fr: 'Il a **décroché** un emploi dans une banque.', options: ['obtenu', 'quitté', 'cherché', 'refusé'], point: b('Everyday words for work', 'Les mots courants du travail'), why: b('**Décrocher un emploi** is an everyday way to say to get a job.', '**Décrocher un emploi** : réussir à l’obtenir.') },
      { task: 'gap', level: 'B1', fr: 'Dans ce métier, il faut savoir travailler sous ___.', options: ['pression', 'poids', 'force', 'charge'], point: b('Words that go together', 'Les mots qui vont ensemble'), why: b('**Travailler sous pression**: with little time and a lot to do.', '**Travailler sous pression** : avec peu de temps et beaucoup à faire.') },
      { task: 'situation', level: 'B1', fr: 'Vous terminez votre lettre de motivation. Vous écrivez :', options: ['Dans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.', 'J’attends votre réponse, et vite, s’il vous plaît !', 'À lundi au bureau, chers collègues !', 'Merci de me dire oui, bisous.'], point: b('Formal letters', 'Les lettres officielles'), why: b('The set phrase of a formal letter.', 'C’est la formule d’une lettre officielle.') },
    ],
  },
};

export default drill;

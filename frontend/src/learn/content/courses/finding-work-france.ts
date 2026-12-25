import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'You have a trade or a profession, and you are looking for work in France. Before you can show what you can do, you have to register, read adverts full of codes, make a first call and understand a contract. This course prepares you for these moments, one after the other: France Travail and the advert, the contract and the payslip, then the call to an employer. You will practise listening, describe your experience and write two useful messages. The rules mentioned were checked in December 2026 on service-public.gouv.fr and francetravail.fr: check them again when you apply.',
    'Vous avez un métier et vous cherchez du travail en France. Avant de montrer ce que vous savez faire, il faut s’inscrire, lire des annonces pleines de codes, passer un premier appel et comprendre un contrat. Ce cours vous prépare à ces moments, l’un après l’autre : France Travail et l’annonce, le contrat et le bulletin de paie, puis l’appel à un employeur. Vous écoutez, vous présentez votre expérience et vous écrivez deux messages utiles. Les règles citées ont été vérifiées en décembre 2026 sur service-public.gouv.fr et francetravail.fr : vérifiez-les de nouveau au moment de votre recherche.',
  ),
  outcomes: [
    b('Explain your job search to an adviser', 'Expliquer sa recherche d’emploi à un conseiller'),
    b('See quickly what an advert really requires', 'Repérer vite ce qu’une annonce exige vraiment'),
    b('Read the main lines of a contract and a payslip', 'Lire les lignes principales d’un contrat et d’un bulletin de paie'),
    b('Call an employer and get an appointment', 'Appeler un employeur et obtenir un rendez-vous'),
  ],
};

const C = 'finding-work-france';
export default [
  lesson(C, 1, ['france-travail-and-job-adverts', 'france-travail-et-les-annonces'],
    b('France Travail and the advert', 'France Travail et l’annonce'),
    b('Present your search to an adviser and read between the lines of an advert.', 'Présenter sa recherche à un conseiller et lire ce qui se cache derrière une annonce.'),
    [b('Know the first steps at France Travail', 'Connaître les premières étapes à France Travail'), b('Say what you did and what you want', 'Dire ce que l’on a fait et ce que l’on veut'), b('Separate what is required from what is a plus', 'Séparer ce qui est exigé de ce qui est un plus')],
    13,
    [
      card(b('France Travail in three steps', 'France Travail en trois étapes'), b('**France Travail** is the public employment service. Registering is free, on francetravail.fr or at an office. You must live in France. If you need a residence permit, it must allow you to work and to register. Checked in December 2026 on service-public.gouv.fr.', '**France Travail** est le service public de l’emploi. L’inscription est gratuite, sur francetravail.fr ou en agence. Il faut habiter en France. Si vous avez besoin d’un titre de séjour, il doit vous permettre de travailler et de vous inscrire. Vérifié en décembre 2026 sur service-public.gouv.fr.'), {
        points: [
          b('**1. Register**: identity, address, background, CV.', '**1. S’inscrire** : identité, adresse, parcours, CV.'),
          b('**2. Meet an adviser** within 30 days. Together you write a plan, **le contrat d’engagement**.', '**2. Rencontrer un conseiller** dans les 30 jours. Vous préparez ensemble un plan, **le contrat d’engagement**.'),
          b('**3. Confirm your situation every month**, from about the 28th to the 15th of the next month: **l’actualisation**. If you forget, you are no longer registered.', '**3. S’actualiser chaque mois**, environ du 28 au 15 du mois suivant : **l’actualisation**. En cas d’oubli, vous n’êtes plus inscrit.'),
        ],
        ex: [
          ['Je suis inscrite à France Travail depuis lundi.', 'I have been registered with France Travail since Monday.'],
          ['J’ai fait mon actualisation hier soir.', 'I did my monthly update last night.'],
        ],
      }),
      hear('Vous êtes inscrite depuis lundi, très bien. Maintenant, retenez une chose : chaque mois, vous devez vous actualiser, même si rien n’a changé. Si vous oubliez, vous ne serez plus sur la liste des demandeurs d’emploi. Mettez un rappel sur votre téléphone, beaucoup de gens le font.', b('What must she do even if nothing has changed?', 'Que doit-elle faire même si rien n’a changé ?'), [
        b('Confirm her situation every month', 'Confirmer sa situation chaque mois'),
        b('Come to the office every Monday', 'Venir à l’agence chaque lundi'),
        b('Send a new CV to the adviser', 'Envoyer un nouveau CV au conseiller'),
        b('Phone the adviser before the interview', 'Téléphoner au conseiller avant l’entretien'),
      ], { voice: 'm', explain: b('« S’actualiser » = to say each month whether you are still looking and whether you worked.', '« S’actualiser » = dire chaque mois si l’on cherche encore et si l’on a travaillé.') }),
      dlg(b('The first interview', 'Le premier entretien'), b('Samuel is an electrician. He meets his adviser.', 'Samuel est électricien. Il rencontre sa conseillère.'), [['Samuel', 'm'], ['La conseillère', 'f2']], [
        [1, 'Parlez-moi de votre parcours. Que faisiez-vous avant ?', 'Tell me about your background. What did you do before?'],
        [0, { options: ['J’ai travaillé six ans comme électricien, surtout dans des immeubles.', 'J’ai fait un peu de tout, mais rien de très intéressant, je crois.', 'Avant, j’habitais à Marseille, et maintenant j’habite ici, à Rouen.'], explain: b('A length of time, a job, a place of work: three facts in one sentence.', 'Une durée, un métier, un lieu de travail : trois informations en une phrase.') }],
        [1, 'Et qu’est-ce que vous recherchez aujourd’hui ?', 'And what are you looking for today?'],
        [0, { options: ['Un poste à plein temps, à moins d’une heure de chez moi.', 'Ce que vous voulez, où vous voulez : c’est vous qui choisissez.', 'Je cherche depuis trois mois, et c’est vraiment long.'] }],
        [1, 'Votre diplôme est-il français ?', 'Is your diploma French?'],
        [0, 'Non, il est étranger. Est-ce qu’on peut le faire reconnaître ici ?', 'No, it is foreign. Can it be recognised here?'],
        [1, 'Vous pouvez demander une attestation de comparabilité. Et votre français ?', 'You can ask for a statement of comparability. And your French?'],
        [0, { options: ['Je comprends bien, mais il me manque des mots techniques. Il existe des formations ?', 'Il est parfait, je n’ai absolument rien à apprendre. Passons à autre chose.', 'Mes enfants vont à l’école ici, et ils aiment beaucoup leur maître et leurs amis.'], explain: b('Name a precise need, then ask for a solution.', 'Nommez un besoin précis, puis demandez une solution.') }],
        [1, 'Oui, nous allons regarder cela ensemble.', 'Yes, we’ll look at that together.'],
      ]),
      gap(P.completeText, 'Je recherche un poste ___ caissière, à temps ___, si possible près de Nantes. Je suis disponible ___ maintenant.', ['de', 'plein', 'dès'], {
        choices: [['de', 'à', 'sur'], ['plein', 'entier', 'long'], ['dès', 'depuis', 'pendant']],
        tr: 'I am looking for a full-time job as a cashier, if possible near Nantes. I am available immediately.',
        explain: b('« Dès maintenant » looks forward. « Depuis » looks back: disponible depuis lundi.', '« Dès maintenant » regarde vers l’avenir. « Depuis » regarde vers le passé : disponible depuis lundi.'),
      }),
      pairs(b('Match the language of adverts with its meaning.', 'Associez la langue des annonces à son sens.'), [
        ['débutant accepté', b('no experience needed', 'l’expérience n’est pas nécessaire')],
        ['poste à pourvoir immédiatement', b('they want someone now', 'on cherche quelqu’un tout de suite')],
        ['salaire selon profil', b('the pay depends on your background', 'la paie dépend de votre parcours')],
        ['horaires décalés', b('very early, very late or at night', 'très tôt, très tard ou la nuit')],
        ['déplacements fréquents', b('you will often travel for work', 'on voyage souvent pour le travail')],
      ]),
      sort(b('Required, or just a plus?', 'Exigé, ou simple plus ?'), [b('required', 'exigé'), b('a plus', 'un plus')], [
        ['Permis B indispensable.', 0],
        ['La connaissance de l’anglais serait appréciée.', 1],
        ['Une première expérience est exigée.', 0],
        ['Idéalement, vous connaissez déjà le secteur.', 1],
        ['Vous êtes obligatoirement titulaire du diplôme.', 0],
        ['Un certificat de secourisme est un atout.', 1],
      ], { explain: b('If you only lack a « plus », you can still apply.', 'S’il vous manque un simple « plus », vous pouvez quand même postuler.') }),
      doc({ look: 'ad', title: b('Job advert', 'Offre d’emploi'), text: 'AGENT DE MAINTENANCE EN HÔTEL (H/F)\n\nContrat | CDI, 35 heures\nLieu | Annecy, centre-ville\nSalaire | 2 150 € brut par mois, repas fournis\n\nVous faites les petites réparations dans les chambres : électricité, plomberie, peinture. Une première expérience est exigée, un diplôme serait un plus. Vous travaillez un week-end sur deux.\n\nEnvoyez votre CV avant le 10 janvier. Poste à pourvoir le 1er février.' },
        b('Which candidate matches the advert?', 'Quel candidat correspond à l’annonce ?'), [
          b('Lina: two years in maintenance, no diploma', 'Lina : deux ans en maintenance, sans diplôme'),
          b('Marc: a recent diploma, but no experience', 'Marc : un diplôme récent, mais aucune expérience'),
          b('Awa: ten years in maintenance, never at weekends', 'Awa : dix ans en maintenance, jamais le week-end'),
          b('Igor: five years in maintenance, free in June', 'Igor : cinq ans en maintenance, libre en juin'),
        ], { explain: b('Experience is required, the diploma is only a plus. Awa refuses weekends and Igor is free too late.', 'L’expérience est exigée, le diplôme est seulement un plus. Awa refuse les week-ends et Igor est libre trop tard.') }),
      write(b('Your search in a few lines (50 to 80 words)', 'Votre recherche en quelques lignes (50 à 80 mots)'), b('On your online account, a box says: « Décrivez votre projet professionnel. » Say what you did, what you can do and what you are looking for.', 'Dans votre espace en ligne, une case indique : « Décrivez votre projet professionnel. » Dites ce que vous avez fait, ce que vous savez faire et ce que vous cherchez.'), 50, 80, [
        b('Your job and how long you did it', 'Votre métier et la durée'),
        b('Two things that you can do', 'Deux choses que vous savez faire'),
        b('The kind of job, the place, the hours', 'Le type de poste, le lieu, les horaires'),
        b('When you can start', 'La date où vous pouvez commencer'),
      ], 'J’ai travaillé quatre ans comme caissière dans un supermarché, puis deux ans à l’accueil d’un magasin de meubles. Je sais tenir une caisse, renseigner les clients et régler calmement les petits problèmes. Je parle français, portugais et un peu anglais.\n\nJe recherche un poste de vendeuse ou d’hôtesse d’accueil, à plein temps, à Nantes ou dans les environs. Je peux travailler le samedi et je suis disponible dès maintenant.', { phrases: ['J’ai travaillé… ans comme…', 'Je sais + infinitif', 'Je recherche un poste de…', 'Je suis disponible à partir de…'] }),
      say('J’ai travaillé six ans dans le bâtiment et je recherche un poste à plein temps.', 'I worked in construction for six years and I am looking for a full-time job.'),
    ],
    [
      b('Register, meet the adviser, confirm your situation every month.', 'S’inscrire, rencontrer le conseiller, s’actualiser chaque mois.'),
      b('Exigé, indispensable, obligatoire: you need it. Apprécié, un atout, un plus: you may apply without it.', 'Exigé, indispensable, obligatoire : il faut l’avoir. Apprécié, un atout, un plus : on peut postuler sans.'),
      b('Length of time + job + place: a good first sentence.', 'Durée + métier + lieu : une bonne première phrase.'),
    ],
    [['un demandeur d’emploi', b('a job seeker', 'personne qui cherche du travail')], ['un parcours', b('a background, a career path', 'les études et les emplois d’une personne')], ['postuler', b('to apply for a job', 'envoyer sa candidature')], ['un atout', b('an advantage, a plus', 'un avantage')], ['exigé', b('required', 'demandé obligatoirement')]],
  ),

  lesson(C, 2, ['contract-and-payslip', 'contrat-et-bulletin-de-paie'],
    b('The contract and the payslip', 'Le contrat et le bulletin de paie'),
    b('Understand what you sign, what you earn and what reaches your bank account.', 'Comprendre ce que l’on signe, ce que l’on gagne et ce que l’on reçoit sur son compte.'),
    [b('Read the first articles of a contract', 'Lire les premiers articles d’un contrat'), b('Tell gross pay from net pay', 'Distinguer le brut et le net'), b('Report a mistake calmly', 'Signaler une erreur avec calme')],
    13,
    [
      card(b('Four lines to find before you sign', 'Quatre lignes à trouver avant de signer'), b('Look for **the type of contract** (a CDI has no end date, a CDD is for a limited time), **the trial period**, **the working hours** and **the gross pay**. If a promise is not written, ask your question before you sign.', 'Cherchez **le type de contrat** (le CDI n’a pas de date de fin, le CDD est prévu pour un temps limité), **la période d’essai**, **la durée du travail** et **le salaire brut**. Si une promesse n’est pas écrite, posez votre question avant de signer.'), {
        ex: [
          ['Combien de temps dure la période d’essai ?', 'How long is the trial period?'],
          ['Est-ce que les heures supplémentaires sont payées ?', 'Is overtime paid?'],
          ['Pouvez-vous m’envoyer le contrat avant la signature ?', 'Can you send me the contract before I sign it?'],
        ],
      }),
      sort(b('CDI or CDD?', 'CDI ou CDD ?'), ['CDI', 'CDD'], [
        ['Vous êtes embauché sans date de fin.', 0],
        ['Vous remplacez une collègue jusqu’en juin.', 1],
        ['Après l’essai, votre emploi est stable.', 0],
        ['Votre travail s’arrête à la fin de la saison.', 1],
        ['La durée de votre contrat n’est pas limitée.', 0],
        ['Votre contrat est prolongé de trois mois.', 1],
      ]),
      doc({ look: 'letter', title: b('Work contract (extract)', 'Contrat de travail (extrait)'), text: 'CONTRAT À DURÉE INDÉTERMINÉE\n\nArticle 1. La salariée est engagée en qualité de réceptionniste à compter du 2 février.\n\nArticle 2. Le contrat comporte une période d’essai de deux mois. Pendant cette période, chacune des parties peut y mettre fin librement, à condition de prévenir l’autre à l’avance.\n\nArticle 3. La durée du travail est de 35 heures par semaine. La rémunération brute est de 2 100 € par mois.' },
        b('Who can end the contract in March?', 'Qui peut mettre fin au contrat en mars ?'), [
          b('The employer or the employee', 'L’employeur ou la salariée'),
          b('The employer, but not the employee', 'L’employeur, mais pas la salariée'),
          b('The employee, but not the employer', 'La salariée, mais pas l’employeur'),
          b('Nobody, because it is a CDI', 'Personne, parce que c’est un CDI'),
        ], { explain: b('« Chacune des parties » = the employer and the employee. In March, the two-month trial period is not over.', '« Chacune des parties » = l’employeur et la salariée. En mars, les deux mois d’essai ne sont pas finis.') }),
      card(b('From gross to net', 'Du brut au net'), b('A payslip is long, but five lines are enough to understand the main points. Keep your payslips all your life: you will need them for your pension. Lines checked in December 2026 on service-public.gouv.fr.', 'Un bulletin de paie est long, mais cinq lignes suffisent pour comprendre l’essentiel. Gardez vos bulletins toute votre vie : ils serviront pour votre retraite. Lignes vérifiées en décembre 2026 sur service-public.gouv.fr.'), {
        table: {
          head: [b('Line', 'Ligne'), b('Meaning', 'Sens')],
          rows: [
            ['salaire brut', b('the pay in your contract', 'le salaire écrit dans le contrat')],
            ['cotisations', b('money for health, pensions, unemployment', 'argent pour la santé, la retraite, le chômage')],
            ['net à payer avant impôt', b('what is left before income tax', 'ce qui reste avant l’impôt sur le revenu')],
            ['impôt prélevé à la source', b('income tax, taken directly from the pay', 'l’impôt, pris directement sur la paie')],
            ['montant net social', b('the amount to declare to the Caf for some benefits', 'le montant à déclarer à la Caf pour certaines aides')],
          ],
        },
      }),
      doc({ look: 'receipt', title: b('Payslip, February', 'Bulletin de paie, février'), text: 'Salaire brut | 2 100,00 €\nCotisations salariales | -462,00 €\nNet à payer avant impôt | 1 638,00 €\nImpôt prélevé à la source | -38,00 €\nNet payé | 1 600,00 €\n\nVirement le 28 février' },
        b('How much does she receive in her bank account?', 'Combien reçoit-elle sur son compte ?'), ['1 600 €', '1 638 €', '2 100 €', '462 €'], { explain: b('The bank transfer comes after the contributions and the income tax: 1,638 less 38.', 'Le virement arrive après les cotisations et l’impôt : 1 638 moins 38.') }),
      gap(P.completeText, 'Mon salaire ___ est de deux mille cent euros. On enlève d’abord les ___, puis l’impôt. Le salaire ___, celui qui arrive sur mon compte, est plus bas.', ['brut', 'cotisations', 'net'], {
        choices: [['brut', 'net', 'payé'], ['cotisations', 'primes', 'vacances'], ['net', 'brut', 'entier']],
        tr: 'My gross pay is two thousand one hundred euros. First the contributions are taken off, then the tax. The net pay, the one that reaches my bank account, is lower.',
      }),
      mc(P.best, [
        'D’accord. C’est un montant brut ou net ?',
        'D’accord. Et vous, combien gagnez-vous ?',
        'D’accord. C’est en euros, j’espère ?',
        'D’accord. Est-ce que c’est beaucoup ?',
      ], { fr: 'L’employeur dit au téléphone : « Pour ce poste, c’est deux mille euros par mois. » Que demandez-vous ?', explain: b('The same number can hide several hundred euros of difference. Employers often speak in gross pay, so ask.', 'Le même chiffre peut cacher plusieurs centaines d’euros de différence. Les employeurs parlent souvent en brut : posez la question.') }),
      hear('C’est normal que ta première paie soit plus petite : tu as commencé le quinze, donc tu n’as qu’un demi-mois. Par contre, je ne vois pas les heures supplémentaires que tu as faites pendant l’inventaire. Va en parler au comptable avant vendredi, il est très arrangeant.', b('What is the real problem on this payslip?', 'Quel est le vrai problème sur ce bulletin ?'), [
        b('The overtime is missing', 'Il manque les heures supplémentaires'),
        b('Only half the month is paid', 'On ne paie que la moitié du mois'),
        b('The start date is wrong', 'La date de début est fausse'),
        b('The pay arrived after Friday', 'La paie est arrivée après vendredi'),
      ], { voice: 'f2', explain: b('« C’est normal que… » explains the first point. « Par contre » brings the mistake.', '« C’est normal que… » explique le premier point. « Par contre » annonce l’erreur.') }),
      dlg(b('Reporting a mistake', 'Signaler une erreur'), b('Jasmine sees the accountant.', 'Jasmine va voir le comptable.'), [['Jasmine', 'f'], ['Le comptable', 'm2']], [
        [0, { options: ['Bonjour, vous avez deux minutes ? J’ai une question sur mon bulletin de paie.', 'Bonjour, vous vous êtes encore trompé sur ma paie, et j’en ai assez !', 'Bonjour, je trouve que mon salaire est trop bas. Vous pouvez m’augmenter ?'], explain: b('A question opens the door. An accusation closes it.', 'Une question ouvre la porte. Une accusation la ferme.') }],
        [1, 'Bien sûr. Qu’est-ce qui ne va pas ?', 'Of course. What is wrong?'],
        [0, 'Il manque quatre heures supplémentaires. Je les ai faites le vingt-deux janvier.', 'Four hours of overtime are missing. I did them on 22 January.'],
        [1, 'Vous avez le planning de cette semaine-là ?', 'Do you have the schedule for that week?'],
        [0, { options: ['Oui, en voici une copie, signée par ma responsable.', 'Non, je ne regarde jamais le planning, c’est trop long.', 'Oui, et je suis libre la semaine prochaine aussi.'], explain: b('A written proof settles the matter at once.', 'Une preuve écrite règle le problème tout de suite.') }],
        [1, 'En effet, c’est un oubli. Nous les ajouterons à la paie de février.', 'Indeed, it was overlooked. We will add them to the February pay.'],
        [0, { options: ['Merci beaucoup. Vous pouvez me le confirmer par mail ?', 'Merci beaucoup. Donc je ne suis pas payée en février ?', 'Merci beaucoup. Je reviendrai demander chaque semaine.'] }],
        [1, 'Oui, je vous écris cet après-midi.', 'Yes, I’ll write to you this afternoon.'],
      ]),
      ord(P.order, 'Il manque quatre heures supplémentaires sur mon bulletin de janvier.', { tr: 'Four hours of overtime are missing from my January payslip.' }),
    ],
    [
      b('CDI = no end date. CDD = an end is planned.', 'CDI = pas de date de fin. CDD = une fin est prévue.'),
      b('Gross pay (brut), minus the contributions and the tax = what reaches your bank account.', 'Le brut, moins les cotisations et l’impôt = ce que vous recevez sur votre compte.'),
      b('For a mistake: a question, a date, a proof.', 'Pour une erreur : une question, une date, une preuve.'),
    ],
    [['la période d’essai', b('the trial period', 'le temps pour voir si le travail convient')], ['une heure supplémentaire', b('an hour of overtime', 'heure de travail en plus')], ['un virement', b('a bank transfer', 'argent envoyé sur un compte')], ['prélever', b('to take off, to deduct', 'prendre une partie d’une somme')], ['embaucher', b('to hire', 'donner un emploi à quelqu’un')]],
  ),

  lesson(C, 3, ['first-call-to-an-employer', 'premier-appel-a-un-employeur'],
    b('The first call to an employer', 'Le premier appel à un employeur'),
    b('Open the call, talk about your experience, get an appointment and confirm it in writing.', 'Commencer l’appel, parler de son expérience, obtenir un rendez-vous et le confirmer par écrit.'),
    [b('Start a call without reciting a script', 'Commencer un appel sans réciter un texte'), b('Choose the right tense for your experience', 'Choisir le bon temps pour son expérience'), b('Confirm an appointment', 'Confirmer un rendez-vous')],
    13,
    [
      card(b('A call in four moves', 'Un appel en quatre temps'), b('Do not read from a script: people can tell. Prepare four openings and keep the advert in front of you.', 'Ne lisez pas un texte : cela s’entend. Préparez quatre débuts de phrase et gardez l’annonce devant vous.'), {
        points: [
          b('**1. Who and why**: Je vous appelle au sujet de…', '**1. Qui et pourquoi** : Je vous appelle au sujet de…'),
          b('**2. One fact about you**: J’ai travaillé… ans comme…', '**2. Une information sur vous** : J’ai travaillé… ans comme…'),
          b('**3. A question**: Est-ce que je peux… ?', '**3. Une question** : Est-ce que je peux… ?'),
          b('**4. The summary**: Donc, mardi à…', '**4. Le résumé** : Donc, mardi à…'),
        ],
        ex: [
          ['Je vous appelle au sujet de votre annonce.', 'I am calling about your advert.'],
          ['Est-ce que le poste est toujours à pourvoir ?', 'Is the job still open?'],
          ['À quelle adresse est-ce que je peux envoyer mon CV ?', 'What address can I send my CV to?'],
        ],
      }),
      hear('Transports du Lac, bonjour. Le responsable est en réunion jusqu’à onze heures. Vous pouvez le rappeler en fin de matinée. Mais si c’est pour le poste de magasinier, envoyez d’abord un CV par mail : il ne reçoit personne sans l’avoir lu.', b('The caller wants the warehouse job. What comes first?', 'La personne veut le poste de magasinier. Que doit-elle faire en premier ?'), [
        b('Send a CV by email', 'Envoyer un CV par courriel'),
        b('Call back before eleven', 'Rappeler avant onze heures'),
        b('Go and see the manager', 'Aller voir le responsable'),
        b('Wait for the end of the meeting', 'Attendre la fin de la réunion'),
      ], { voice: 'f', explain: b('« D’abord » shows what to do first. « Sans l’avoir lu » = if he has not read it.', '« D’abord » indique ce qu’il faut faire en premier. « Sans l’avoir lu » = s’il ne l’a pas lu.') }),
      pairs(b('Match what you hear on the phone with its meaning.', 'Associez ce que vous entendez au téléphone à son sens.'), [
        ['C’est de la part de qui ?', b('what is your name?', 'quel est votre nom ?')],
        ['Ne quittez pas.', b('stay on the line', 'restez en ligne')],
        ['Je vous le passe.', b('he is going to speak to you', 'il va vous parler')],
        ['Il est déjà en ligne.', b('he is on another call', 'il parle avec quelqu’un d’autre')],
        ['Rappelez en fin de matinée.', b('call again a little before noon', 'téléphonez un peu avant midi')],
      ]),
      card(b('Experience: three tenses', 'L’expérience : trois temps'), b('**Passé composé**: it is finished. **Présent + depuis**: it goes on. **Imparfait**: what you did every day in that job.', '**Passé composé** : c’est fini. **Présent + depuis** : cela continue. **Imparfait** : ce que vous faisiez chaque jour dans cet emploi.'), {
        ex: [
          ['J’ai travaillé trois ans dans un entrepôt.', 'I worked in a warehouse for three years. (finished)'],
          ['Je travaille dans la vente depuis quatre ans.', 'I have been working in sales for four years. (still going on)'],
          ['Je préparais les commandes et je conduisais un chariot élévateur.', 'I prepared the orders and drove a forklift. (every day)'],
        ],
      }),
      gap(P.completeText, 'Je ___ dans la vente depuis quatre ans. Avant, j’___ deux ans dans un hôtel. Tous les matins, je ___ les réservations.', ['travaille', 'ai passé', 'vérifiais'], {
        choices: [['travaille', 'travaillais', 'travaillerai'], ['ai passé', 'aurai passé', 'aurais passé'], ['vérifiais', 'vérifierai', 'vérifierais']],
        tr: 'I have been working in sales for four years. Before that, I spent two years in a hotel. Every morning, I checked the bookings.',
        explain: b('In French, « depuis » takes the present for something that goes on.', 'En français, « depuis » demande le présent pour une action qui continue.'),
      }),
      dlg(b('Calling a garage', 'Appeler un garage'), b('Elena calls about a job at the front desk.', 'Elena appelle pour un poste à l’accueil.'), [['Elena', 'f2'], ['Monsieur Roche', 'm']], [
        [1, 'Garage Roche, bonjour.', 'Roche Garage, hello.'],
        [0, { options: ['Bonjour monsieur, Elena Popescu. Je vous appelle au sujet du poste à l’accueil.', 'Bonjour monsieur, c’est pour le travail. Il y a encore de la place chez vous ?', 'Bonjour monsieur, je vous appelle parce que ma voiture fait un drôle de bruit.'], explain: b('Name, then subject. He can find the advert at once.', 'Le nom, puis le sujet. Il retrouve tout de suite l’annonce.') }],
        [1, 'Oui, le poste est toujours libre. Vous avez de l’expérience ?', 'Yes, the job is still open. Do you have any experience?'],
        [0, { options: ['Oui, j’ai travaillé trois ans à l’accueil d’un cabinet dentaire.', 'Oui, je conduis depuis dix ans et j’adore les voitures.', 'Pas vraiment, mais à mon avis, c’est un travail facile.'] }],
        [1, 'Ici, il faut répondre au téléphone et préparer les factures.', 'Here, you have to answer the phone and prepare the invoices.'],
        [0, 'Au cabinet, je répondais au téléphone tous les jours. Et j’apprends vite à utiliser un logiciel.', 'At the practice, I answered the phone every day. And I learn new software quickly.'],
        [1, 'Alors, venez me voir mardi à huit heures trente.', 'Then come and see me on Tuesday at half past eight.'],
        [0, { options: ['Mardi à huit heures trente, très bien. Qu’est-ce que je dois apporter ?', 'Mardi à dix-huit heures trente, très bien. Je viens avec mon CV.', 'Mardi, très bien. Je vous rappelle pour savoir à quelle heure.'] }],
        [1, 'Votre CV et une pièce d’identité. À mardi !', 'Your CV and an identity document. See you on Tuesday!'],
      ], true),
      mc(P.best, [
        'Je me suis installée en France et j’ai suivi des cours. Je suis prête à travailler.',
        'J’ai cherché partout, mais ici personne ne répond jamais aux candidatures.',
        'Je n’avais pas envie de travailler, mais maintenant j’ai besoin d’argent.',
        'C’est une question personnelle, et je préfère que nous parlions d’autre chose.',
      ], { fr: 'L’employeur demande à Elena : « Vous n’avez pas travaillé l’année dernière. Pourquoi ? »', explain: b('A true reason, in one sentence, then back to today. Do not invent anything, do not apologise.', 'Une vraie raison, en une phrase, puis revenez au présent. N’inventez rien, ne vous excusez pas.') }),
      tip(b('If you did not understand', 'Si vous n’avez pas compris'), b('Asking again is professional. Guessing a time or an address is not. Repeat the part that you understood, then ask for the rest.', 'Faire répéter est professionnel. Deviner une heure ou une adresse ne l’est pas. Répétez ce que vous avez compris, puis demandez le reste.'), {
        ex: [
          ['Mardi, d’accord. À quelle heure, s’il vous plaît ?', 'Tuesday, all right. At what time, please?'],
          ['Pouvez-vous m’épeler le nom de la rue ?', 'Can you spell the name of the street for me?'],
        ],
      }),
      dict('Je vous confirme notre rendez-vous de mardi, à huit heures trente.', { voice: 'f' }),
      write(b('Confirm the appointment (45 to 75 words)', 'Confirmer le rendez-vous (45 à 75 mots)'), b('You have just spoken to Monsieur Roche. Write him a short email: thank him, confirm the day, time and place, attach your CV.', 'Vous venez de parler avec Monsieur Roche. Écrivez-lui un court courriel : remerciez-le, confirmez le jour, l’heure et le lieu, joignez votre CV.'), 45, 75, [
        b('The subject of the email', 'L’objet du courriel'),
        b('Thanks for the call', 'Un remerciement pour l’appel'),
        b('Day, time, place', 'Jour, heure, lieu'),
        b('The CV and a polite ending', 'Le CV et une formule de fin'),
      ], 'Objet : rendez-vous du mardi 12 janvier\n\nMonsieur,\n\nJe vous remercie pour notre conversation de ce matin. Je vous confirme ma présence mardi 12 janvier à huit heures trente, au garage, pour le poste à l’accueil.\n\nVous trouverez mon CV en pièce jointe. Comme convenu, j’apporterai une pièce d’identité.\n\nJe reste à votre disposition si vous avez une question.\n\nCordialement,\nElena Popescu', { phrases: ['Je vous remercie pour…', 'Je vous confirme ma présence…', 'Vous trouverez mon CV en pièce jointe.', 'Je reste à votre disposition…'] }),
      say('Bonjour, je vous appelle au sujet de votre annonce. Est-ce que le poste est toujours à pourvoir ?', 'Hello, I am calling about your advert. Is the job still open?'),
    ],
    [
      b('Who, why, one fact, a question, a summary.', 'Qui, pourquoi, une information, une question, un résumé.'),
      b('J’ai travaillé (finished), je travaille depuis (still), je faisais (daily tasks).', 'J’ai travaillé (fini), je travaille depuis (en cours), je faisais (tâches habituelles).'),
      b('Confirm the same day, in writing.', 'Confirmez le jour même, par écrit.'),
    ],
    [['au sujet de', b('about', 'à propos de')], ['à pourvoir', b('open, vacant (a job)', 'libre, en parlant d’un poste')], ['un entrepôt', b('a warehouse', 'bâtiment où l’on garde des marchandises')], ['comme convenu', b('as agreed', 'comme nous l’avons décidé')], ['épeler', b('to spell', 'dire les lettres d’un mot')]],
  ),
];

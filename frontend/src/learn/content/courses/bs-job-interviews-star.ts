import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French recruiters expect concrete proof, not vague self-praise. Learn how to structure memorable STAR stories in French, back up your achievements with credible figures, and answer tricky questions about setbacks or conflict with calm maturity.',
    'Les recruteurs francophones attendent des preuves concrètes plutôt que des formules vagues. Apprenez à structurer vos réussites selon la méthode STAR, à chiffrer votre impact avec justesse et à répondre sereinement aux questions délicates sur vos difficultés passées.',
  ),
  outcomes: [
    b('Structure clear Situation–Task–Action–Result stories in natural French', 'Structurer un récit professionnel clair selon la méthode STAR'),
    b('Quantify achievements smoothly without sounding boastful', 'Chiffrer ses résultats avec crédibilité sans paraître prétentieux'),
    b('Highlight personal initiative cleanly using « je » instead of hiding behind « on »', 'Valoriser son action personnelle avec « je » au lieu de se cacher derrière « on »'),
    b('Turn setbacks and workplace disagreements into mature growth examples', 'Transformer erreurs passées et désaccords en preuves de maturité professionnelle'),
  ],
};

const C = 'bs-job-interviews-star';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['interviews-star-method', 'methode-star-et-recit-concret'],
    b('Structuring achievements with STAR', 'Structurer un exemple avec la méthode STAR'),
    b('Turn past work experiences into crisp Situation, Task, Action, and Result stories.', 'Transformer une expérience passée en récit structuré : Situation, Tâche, Action, Résultat.'),
    [
      b('Set the scene and mission quickly without rambling', 'Poser rapidement le contexte et votre mission sans vous disperser'),
      b('Describe concrete actions using strong French past-tense verbs', 'Décrire vos actions avec des verbes précis au passé composé'),
      b('Connect actions cleanly to measurable outcomes', 'Relier clairement vos initiatives au résultat final'),
    ],
    13,
    [
      card(
        b('The STAR blueprint in French', 'La trame STAR en français'),
        b(
          'When an interviewer asks *« Pouvez-vous me donner un exemple concret ? »*, follow four quick steps: **Situation** (*Dans mon poste précédent, nous faisions face à…*), **Tâche** (*J’avais pour mission de…*), **Action** (*J’ai alors mis en place…*), and **Résultat** (*Ce qui a permis de…*).',
          'Quand un recruteur demande *« Pouvez-vous me donner un exemple concret ? »*, suivez quatre étapes : **Situation** (*Dans mon poste précédent, nous faisions face à…*), **Tâche** (*J’avais pour mission de…*), **Action** (*J’ai alors mis en place…*) et **Résultat** (*Ce qui a permis de…*).',
        ),
        {
          table: {
            head: [b('Step', 'Étape'), b('French starter', 'Amorce en français'), b('Focus', 'Objectif')],
            rows: [
              ['S — Situation', 'L’an dernier, notre service connaissait…', b('Brief context', 'Contexte bref')],
              ['T — Tâche', 'J’avais pour mission de fluidifier…', b('Your goal', 'Votre responsabilité')],
              ['A — Action', 'J’ai conçu puis déployé un suivi…', b('What you did', 'Vos gestes concrets')],
              ['R — Résultat', 'Cela a permis de réduire…', b('Outcome', 'Impact obtenu')],
            ],
          },
          ex: [
            ['J’ai restructuré le dossier d’accueil et formé quatre nouveaux collègues.', 'I restructured the onboarding guide and trained four new colleagues.'],
            ['Cette démarche a permis de supprimer les doublons dès le premier mois.', 'This approach eliminated duplicates from the very first month.'],
          ],
        },
      ),
      tip(
        b('Say « je », not only « on »', 'Osez le « je » plutôt que le « on »'),
        b(
          'In everyday French, speakers often say *« On a lancé un outil »*, yet in an interview *« on »* hides what **you** actually did. Be precise: **« J’ai piloté la refonte en lien avec l’équipe informatique »** shows both ownership and teamwork.',
          'À l’oral, on dit facilement *« On a lancé un outil »*, mais en entretien ce *« on »* gomme votre contribution. Soyez précis : **« J’ai piloté la refonte en lien avec l’équipe informatique »** valorise à la fois votre initiative et l’esprit d’équipe.',
        ),
      ),
      flash(
        b('STAR action phrases', 'Verbes et formules STAR'),
        [
          ['mettre en place', b('to set up / implement', 'installer une solution durable')],
          ['avoir pour mission de', b('to be tasked with', 'être chargé d’un objectif')],
          ['piloter un projet', b('to lead / steer a project', 'diriger un projet')],
          ['déployer une procédure', b('to roll out a process', 'appliquer une nouvelle méthode')],
          ['aboutir à', b('to lead to / result in', 'produire un résultat précis')],
        ],
      ),
      mc(
        P.best,
        [
          'J’ai conçu un nouveau tableau de suivi hebdomadaire et formé quatre collègues en deux semaines.',
          'On a un peu travaillé sur des trucs de bureau.',
          'Mon chef a tout fait pendant que je regardais.',
          'J’étais très motivé tous les matins sans rien changer.',
        ],
        {
          fr: 'Quelle phrase décrit le mieux l’étape « Action » dans un entretien ?',
          explain: b('Strong interviews spotlight specific actions in the first person (J’ai conçu… et formé…).', 'Une bonne réponse met en avant vos actions précises à la première personne.'),
        },
      ),
      sort(
        b('Sort each sentence into Situation/Task, Action, or Result.', 'Classez chaque phrase : Situation/Tâche, Action ou Résultat.'),
        [b('Situation / Task', 'Situation / Tâche'), b('Action', 'Action'), b('Result', 'Résultat')],
        [
          ['Notre service recevait trop d’appels non traités.', 0],
          ['J’ai réorganisé les créneaux de réponse par priorité.', 1],
          ['Le délai d’attente a baissé de quarante pour cent.', 2],
          ['J’avais pour objectif de fiabiliser les stocks.', 0],
          ['J’ai formé trois intérimaires au nouvel outil.', 1],
          ['Aucune rupture n’a été constatée sur le trimestre.', 2],
        ],
      ),
      gap(
        P.complete,
        'Dans ce contexte, j’ai ___ une nouvelle procédure qui a ___ les retards de moitié.',
        [['déployé'], ['réduit']],
        {
          choices: [
            ['déployé', 'attendu', 'subi'],
            ['réduit', 'oublié', 'augmenté'],
          ],
          explain: b('déployer une procédure = roll out a procedure; réduire les retards = cut delays.', 'On déploie une procédure et on réduit les retards.'),
        },
      ),
      ord(
        P.order,
        'J’ai mis en place un tableau de suivi hebdomadaire.',
        {
          tr: 'I set up a weekly tracking dashboard.',
          extra: ['jamais', 'sans'],
          explain: b('mettre en place is a high-value B1 verb for achievements.', 'Mettre en place exprime efficacement une action structurante.'),
        },
      ),
      pairs(
        P.match,
        [
          ['mettre en place', b('to implement / put in place', 'instaurer une solution')],
          ['piloter un projet', b('to lead a project', 'diriger un projet')],
          ['avoir pour mission de', b('to be responsible for', 'être chargé de')],
          ['surmonter un blocage', b('to overcome a bottleneck', 'dépasser un obstacle')],
          ['aboutir à', b('to result in', 'conduire à un résultat')],
        ],
      ),
      dlg(
        b('Presenting a past success', 'Présenter une réussite en entretien'),
        b('A recruiter asks Karim for a concrete example of improving a process.', 'Une recruteuse demande à Karim un exemple concret d’amélioration d’organisation.'),
        [['Recruteuse', 'f'], ['Karim', 'm']],
        [
          [0, 'Pouvez-vous me citer une réalisation dont vous êtes particulièrement fier ?', 'Can you tell me about an achievement you are especially proud of?'],
          [1, {
            options: [
              'Bien sûr. Dans mon précédent poste, nos livraisons prenaient du retard chaque vendredi ; j’avais pour mission de fluidifier la préparation.',
              'Oui, j’aimais bien mes collègues et le café était gratuit.',
              'Non, tout marchait déjà sans moi.',
            ],
            explain: b('Open immediately with Situation and Task clearly.', 'Posez tout de suite la situation et votre mission précise.'),
          }],
          [0, 'Et qu’avez-vous fait concrètement pour résoudre ce problème ?', 'And what did you specifically do to solve that problem?'],
          [1, {
            options: [
              'J’ai créé une liste de contrôle partagée et réorganisé les départs dès le jeudi après-midi, ce qui a supprimé les retards.',
              'On a attendu que les camions arrivent tout seuls.',
              'J’ai dit au client de commander ailleurs.',
            ],
            explain: b('State your concrete Action in « je » and connect straight to the Result.', 'Décrivez vos actions au « je » puis concluez par le résultat obtenu.'),
          }],
        ],
      ),
    ],
    [
      b('Follow STAR in French: Situation → Tâche → Action (in « je ») → Résultat.', 'Suivez l’ordre STAR en français : Situation, Tâche, Action (au « je »), Résultat.'),
      b('Avoid hiding behind « on »—name your exact contribution clearly.', 'Évitez le « on » flou et précisez votre rôle personnel.'),
      b('Use strong action verbs: « mettre en place », « concevoir », « piloter », « déployer ».', 'Employez des verbes d’action forts : mettre en place, concevoir, piloter, déployer.'),
    ],
    [
      ['mettre en place', b('to set up / implement', 'instaurer')],
      ['piloter', b('to steer / lead', 'diriger un projet')],
      ['un suivi', b('a tracking system / follow-up', 'contrôle régulier')],
      ['déployer', b('to roll out', 'mettre en service')],
      ['aboutir à', b('to lead to / result in', 'conduire à')],
    ],
  ),

  lesson(
    C,
    2,
    ['interviews-quantifying-impact', 'chiffrer-son-impact-en-entretien'],
    b('Quantifying results & proving impact', 'Chiffrer ses résultats et prouver son impact'),
    b('Back up your claims with clear percentages, saved hours, and before-and-after comparisons.', 'Appuyer votre discours par des pourcentages, heures gagnées et comparaisons avant/après.'),
    [
      b('Express increases, reductions, and before-and-after gains accurately', 'Exprimer hausses, baisses et écarts avant/après avec justesse'),
      b('Turn vague claims into concrete quantified proof', 'Transformer une affirmation vague en résultat chiffré crédible'),
      b('Use passé composé smoothly to report completed wins', 'Maîtriser le passé composé pour relater des réussites achevées'),
    ],
    13,
    [
      card(
        b('Letting numbers speak for you', 'Laisser parler les chiffres'),
        b(
          'Facts persuade far better than adjectives. Compare *« J’ai amélioré les ventes »* with **« En un an, le chiffre d’affaires a augmenté de 18 %, soit 45 000 € supplémentaires »**. Use **passer de… à…**, **gagner X heures par semaine**, and **réduire de… %**.',
          'Les faits convainquent bien plus que les adjectifs. Comparez *« J’ai amélioré les ventes »* avec **« En un an, le chiffre d’affaires a augmenté de 18 %, soit 45 000 € supplémentaires »**. Employez **passer de… à…**, **gagner X heures par semaine** et **réduire de… %**.',
        ),
        {
          ex: [
            ['La satisfaction client est passée de 74 % à 91 % en six mois.', 'Customer satisfaction rose from 74% to 91% in six months.'],
            ['L’automatisation des devis m’a permis d’économiser six heures par semaine.', 'Automating quotes allowed me to save six hours per week.'],
          ],
        },
      ),
      culture(
        b('Confidence without bragging', 'Convaincre sans arrogance'),
        b(
          'In France, Belgium, and Québec, exaggerating personal greatness (*« Je suis le meilleur vendeur du secteur »*) often backfires. Objective numbers—**« J’ai dépassé mon objectif annuel de 15 % »**—sound poised, modest, and unmistakable.',
          'En francophonie, les formules grandiloquentes (*« Je suis le meilleur du marché »*) mettent souvent mal à l’aise. Les chiffres objectifs — **« J’ai dépassé mon objectif annuel de 15 % »** — prouvent votre valeur avec mesure et assurance.',
        ),
      ),
      flash(
        b('Impact metrics', 'Chiffrer son impact'),
        [
          ['passer de… à…', b('to go from… to…', 'mesurer une évolution')],
          ['réduire les délais', b('to cut turnaround times', 'raccourcir l’attente')],
          ['un gain de temps', b('a time saving', 'heures économisées')],
          ['fidéliser la clientèle', b('to retain customers', 'garder les clients durables')],
          ['dépasser l’objectif', b('to exceed the target', 'faire mieux que prévu')],
        ],
      ),
      doc(
        {
          look: 'ad',
          title: b('Offre — Responsable des opérations (Lyon)', 'Offre — Responsable des opérations (Lyon)'),
          text: 'MISSIONS PRINCIPALES\n- Optimiser les délais de traitement des commandes.\n- Suivre la qualité de service et fidéliser les comptes clés.\n- Présenter des résultats chiffrés lors des comités mensuels.',
        },
        b('Which achievement matches this role best in an interview?', 'Quelle réussite correspond le mieux à cette annonce en entretien ?'),
        [
          b('Cutting order processing time from 4 days to 36 hours', 'Avoir réduit le délai de traitement des commandes de 4 jours à 36 heures'),
          b('Changing the coffee supplier in the break room', 'Avoir changé le fournisseur de café de la salle de pause'),
          b('Attending every meeting without speaking', 'Avoir assisté à chaque réunion sans intervenir'),
          b('Working late without tracking results', 'Avoir travaillé tard sans mesurer les résultats'),
        ],
        {
          explain: b('Cutting order turnaround from 4 days to 36 hours directly answers « optimiser les délais » with hard figures.', 'Réduire les délais de 4 jours à 36 heures répond exactement à l’offre avec des chiffres.'),
        },
      ),
      mc(
        P.best,
        [
          'J’ai automatisé la facturation, ce qui a permis à l’équipe de gagner six heures par semaine.',
          'J’étais toujours très rapide avec ma souris.',
          'Les factures ont changé toutes seules sans raison.',
          'Je pense que nous sommes meilleurs que tout le monde.',
        ],
        {
          fr: 'Vous voulez prouver l’impact d’un nouvel outil en entretien :',
          explain: b('Linking the action (automatisé) to a concrete weekly time saving (six heures) proves impact.', 'Relier l’action au gain de temps hebdomadaire apporte une preuve irréfutable.'),
        },
      ),
      gap(
        P.complete,
        'En six mois, le taux de réponse est ___ de 60 % à 85 %, soit un ___ net de 25 points.',
        [['passé'], ['gain']],
        {
          choices: [
            ['passé', 'resté', 'tombé'],
            ['gain', 'retard', 'coût'],
          ],
          explain: b('passer de… à… with être in the past: est passé; un gain de 25 points.', 'On utilise passer de… à… (est passé) et un gain de 25 points.'),
        },
      ),
      ord(
        P.order,
        'Cette initiative a permis de réduire les coûts de vingt pour cent.',
        {
          tr: 'This initiative made it possible to reduce costs by twenty percent.',
          extra: ['depuis', 'jamais'],
          explain: b('Use de before a percentage after réduire or augmenter.', 'Après réduire ou augmenter, on introduit le pourcentage avec de.'),
        },
      ),
      conj(
        'réussir',
        b('passé composé', 'passé composé'),
        [
          ['j’', 'ai réussi'],
          ['tu', 'as réussi'],
          ['il / elle', 'a réussi'],
          ['nous', 'avons réussi'],
          ['vous', 'avez réussi'],
          ['ils / elles', 'ont réussi'],
        ],
        {
          given: [0, 3],
          explain: b('réussir takes avoir in passé composé: j’ai réussi à réduire…', 'Réussir se conjugue avec l’auxiliaire avoir : j’ai réussi à…'),
        },
      ),
    ],
    [
      b('Always use « de » before percentages: « augmenter de 18 % », « réduire de 20 % ».', 'Mettez toujours « de » devant un pourcentage après augmenter ou réduire.'),
      b('Show before-and-after change cleanly with « passer de… à… » (conjugated with être).', 'Montrez la progression avec « passer de… à… » (auxiliaire être).'),
      b('Quantified impact (hours saved, retention rate, revenue) persuades without bragging.', 'Les chiffres objectifs convainquent mieux que les superlatifs.'),
    ],
    [
      ['passer de… à…', b('to go from… to…', 'évoluer d’un niveau à un autre')],
      ['soit (+ chiffre)', b('that is / representing', 'équivalant à')],
      ['un gain de temps', b('a time saving', 'temps économisé')],
      ['fidéliser', b('to retain (clients)', 'rendre fidèle')],
      ['dépasser un objectif', b('to exceed a goal', 'faire au-delà de la cible')],
    ],
  ),

  lesson(
    C,
    3,
    ['interviews-tough-questions', 'questions-difficiles-et-echec-constructif'],
    b('Handling tough competency questions', 'Répondre aux questions délicates avec recul'),
    b('Discuss mistakes, tight deadlines, or workplace disagreements calmly and constructively.', 'Aborder erreurs, délais tendus ou désaccords avec recul et sens des responsabilités.'),
    [
      b('Acknowledge a past mistake without making excuses', 'Reconnaître une erreur passée sans vous chercher d’excuses'),
      b('Explain how you corrected course and prevented recurrence', 'Expliquer comment vous avez corrigé le tir durablement'),
      b('Describe resolving a team disagreement calmly and professionally', 'Raconter un désaccord d’équipe résolu avec diplomatie'),
    ],
    13,
    [
      card(
        b('Turning tough questions into strengths', 'Montrer sa maturité face aux questions pièges'),
        b(
          'Interviewers test judgment by asking about mistakes or friction (*« Parlez-moi d’une difficulté rencontrée »*). Frame your answer in three beats: **1. Fact** (*J’ai sous-estimé le temps de validation*), **2. Immediate fix** (*J’ai aussitôt prévenu le client et corrigé le tir*), **3. Lesson** (*Avec le recul, j’ajoute désormais une marge de sécurité*).',
          'Les recruteurs évaluent votre lucidité sur vos erreurs ou désaccords. Répondez en trois temps : **1. Fait** (*J’ai sous-estimé le temps de validation*), **2. Réaction** (*J’ai aussitôt prévenu le client et corrigé le tir*), **3. Enseignement** (*Avec le recul, je prévois désormais une marge de sécurité*).',
        ),
        {
          ex: [
            ['Avec le recul, cette erreur m’a appris à vérifier les contraintes techniques dès le départ.', 'In hindsight, that mistake taught me to check technical constraints from the start.'],
            ['Nous avions deux visions opposées ; j’ai proposé un test comparatif pour trancher objectivement.', 'We had two opposing views; I proposed a comparison test to decide objectively.'],
          ],
        },
      ),
      trap(
        b('Avoid fake flaws or blaming colleagues', 'Évitez les faux défauts et les reproches'),
        b(
          'Recruiters see straight through fake weaknesses like *« Je suis trop perfectionniste »*—and criticizing an old manager raises instant red flags. Pick a real, manageable learning curve and emphasize **what changed afterward**.',
          'Les faux défauts du type *« Je suis trop perfectionniste »* sonnent faux, et critiquer un ancien responsable inquiète toujours. Choisissez une vraie difficulté maîtrisée et insistez sur **ce que vous avez amélioré ensuite**.',
        ),
      ),
      flash(
        b('Maturity & reflection', 'Recul et discernement'),
        [
          ['avec le recul', b('in hindsight / looking back', 'avec la distance du temps')],
          ['corriger le tir', b('to adjust / correct course', 'rectifier une erreur en cours')],
          ['tirer une leçon de', b('to learn a lesson from', 'retenir un enseignement')],
          ['désamorcer une tension', b('to defuse tension', 'apaiser un conflit')],
          ['sous-estimer un délai', b('to underestimate a timeline', 'mal évaluer le temps requis')],
        ],
      ),
      mc(
        P.best,
        [
          'Au début, j’ai sous-estimé le temps de relecture ; j’ai aussitôt prévenu le client et instauré une liste de contrôle qui évite désormais ce retard.',
          'Je ne fais jamais aucune erreur dans mon travail.',
          'Mon ancien chef était incapable, donc tout a échoué.',
          'Mon seul défaut est de travailler trop dur et d’être trop gentil.',
        ],
        {
          fr: '« Parlez-moi d’une erreur professionnelle et de ce que vous en avez tiré : »',
          explain: b('Owning a concrete misstep, fixing it swiftly, and preventing repeats demonstrates real maturity.', 'Assumer un oubli concret, réagir vite et prévenir sa répétition prouve une vraie maturité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['avec le recul', b('looking back / in hindsight', 'avec la distance')],
          ['corriger le tir', b('to course-correct', 'ajuster rapidement')],
          ['sous-estimer un délai', b('to underestimate a deadline', 'prévoir trop court')],
          ['désamorcer une tension', b('to defuse friction', 'calmer un désaccord')],
          ['tirer des enseignements', b('to draw lessons', 'apprendre de l’expérience')],
        ],
      ),
      gap(
        P.complete,
        'Avec le ___, j’ai compris qu’il fallait ___ le client dès le premier signal de retard.',
        [['recul'], ['prévenir']],
        {
          choices: [
            ['recul', 'bruit', 'hasard'],
            ['prévenir', 'ignorer', 'quitter'],
          ],
          explain: b('avec le recul = in hindsight; prévenir le client = inform the client early.', 'Avec le recul, on comprend l’importance de prévenir tôt.'),
        },
      ),
      dlg(
        b('Navigating a team disagreement', 'Gérer un désaccord en équipe'),
        b('The interviewer asks how you handled a conflict over priorities.', 'La recruteuse vous demande comment vous avez géré un désaccord sur des priorités.'),
        [['Recruteuse', 'f2'], ['Vous', 'm']],
        [
          [0, 'Que faites-vous quand un collègue n’est pas d’accord avec votre méthode ?', 'What do you do when a colleague disagrees with your approach?'],
          [1, {
            options: [
              'J’essaie d’abord de comprendre ses contraintes lors d’un échange direct, puis nous comparons les deux options sur des critères concrets.',
              'Je vais voir le directeur immédiatement pour me plaindre.',
              'Je fais exactement ce que je veux sans lui parler.',
            ],
            explain: b('Listening first and comparing options on objective facts shows collaborative maturity.', 'Écouter puis trancher sur des critères factuels montre un vrai sens collectif.'),
          }],
          [0, 'Avez-vous un exemple précis où cela a fonctionné ?', 'Do you have a specific example where that worked?'],
          [1, {
            options: [
              'Oui, l’an dernier avec le service commercial : nous avons testé leurs deux critères pendant deux semaines avant de choisir la version la plus rapide.',
              'Non, personne n’est jamais en désaccord avec moi.',
              'Oui, j’ai gagné la dispute et il a quitté l’entreprise.',
            ],
            explain: b('Give a factual test-and-learn outcome with zero ego.', 'Donnez un exemple factuel fondé sur un essai concret plutôt que sur l’ego.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Ce que j’ai retenu de ce projet reste très précieux aujourd’hui.',
        {
          tr: 'What I learned from this project remains very valuable today.',
          extra: ['jamais', 'pourtant'],
          explain: b('Ce que j’ai retenu de… neatly introduces the lasting lesson in STAR reflections.', 'Ce que j’ai retenu de… introduit parfaitement l’enseignement tiré.'),
        },
      ),
      write(
        b('Write a complete STAR achievement story', 'Rédigez un récit complet selon la méthode STAR'),
        b('Write a cohesive STAR story (55–95 words) for a job interview: set a concrete workplace problem, state your personal mission, describe the actions you took (using « je »), and finish with a quantified result.', 'Rédigez une réponse structurée selon STAR (55–95 mots) pour un entretien : posez un problème concret, votre mission, les actions menées au « je » et un résultat chiffré.'),
        55,
        95,
        [
          b('Set the Situation and your Task clearly', 'Présenter la Situation et votre Mission'),
          b('Describe your concrete actions using « je »', 'Décrire vos actions précises au « je »'),
          b('Conclude with a measurable or quantified Result', 'Terminer par un résultat mesurable ou chiffré'),
        ],
        'L’an dernier, notre service client recevait de nombreuses demandes répétitives par téléphone. J’avais pour mission de réduire le temps de réponse. J’ai analysé les cent derniers appels, rédigé une foire aux questions claire sur notre site et formé trois conseillers à son utilisation. En trois mois, le volume d’appels simples a baissé de trente pour cent et la satisfaction client est passée à quatre-vingt-douze pour cent.',
        { phrases: ['L’an dernier, notre…', 'J’avais pour mission de…', 'J’ai alors…', 'En trois mois, … a baissé / augmenté de…'] },
      ),
    ],
    [
      b('Answer failure questions in three steps: fact → fast correction → lasting lesson.', 'Structurez le récit d’un échec en trois temps : fait → correction → leçon durable.'),
      b('Skip clichés like « trop perfectionniste » and never blame former colleagues.', 'Évitez les faux défauts et ne critiquez jamais d’anciens collègues.'),
      b('Resolve disagreements around shared facts: « comparer sur des critères objectifs ».', 'Appuyez la résolution d’un désaccord sur des critères objectifs.'),
    ],
    [
      ['avec le recul', b('in hindsight', 'avec du recul')],
      ['corriger le tir', b('to correct course', 'rectifier vite')],
      ['tirer une leçon', b('to learn a lesson', 'retenir un enseignement')],
      ['désamorcer', b('to defuse', 'apaiser une situation')],
      ['un écueil', b('a pitfall', 'piège à éviter')],
    ],
  ),
];

export default lessons;

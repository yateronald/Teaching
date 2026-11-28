import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'When you look back on turning points, regrets, and unfulfilled possibilities in French, two compound tenses work hand in hand: the plus-que-parfait (j’avais su) and the conditionnel passé (j’aurais agi autrement). This B2 clinic trains anteriority in past narration, polite reproaches, journalistic speculation, and unreal past si-clauses.',
    'Pour exprimer un regret, un reproche ou une hypothèse sur le passé en français, deux temps composés s’articulent avec précision : le plus-que-parfait (j’avais su) et le conditionnel passé (j’aurais agi autrement). Ce cours B2 entraîne l’antériorité dans le récit, les regrets, le conditionnel journalistique passé et les phrases hypothétiques mixtes.',
  ),
  outcomes: [
    b('Form the plus-que-parfait with avoir or être cleanly, including participle agreement', 'Former le plus-que-parfait avec avoir ou être et maîtriser les accords du participe'),
    b('Use the conditionnel passé for regrets, reproaches, and unconfirmed past events', 'Employer le conditionnel passé pour les regrets, les reproches et les faits passés non confirmés'),
    b('Pair si + plus-que-parfait with conditionnel passé—and with conditionnel présent in mixed sentences', 'Associer si + plus-que-parfait au conditionnel passé, ou au conditionnel présent en phrase mixte'),
    b('Distinguish j’aurais dû (past regret) from je devrais (present advice) fluently', 'Distinguer avec précision j’aurais dû (regret passé) de je devrais (conseil présent)'),
  ],
};

const C = 'cj2-regrets-pluperfect';
const PQP = b('plus-que-parfait', 'plus-que-parfait');
const CP = b('conditionnel passé', 'conditionnel passé');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['pluperfect-before-the-past', 'plus-que-parfait-anteriorite-passee'],
    b('Plus-que-parfait: the past before the past', 'Le plus-que-parfait : l’antériorité passée'),
    b('Explain causes and prior actions before a past event with had already happened.', 'Expliquer une cause ou un fait antérieur à un autre moment du passé.'),
    [
      b('Conjugate the plus-que-parfait using imparfait of avoir/être + past participle', 'Conjuguer le plus-que-parfait avec l’imparfait d’avoir/être + participe passé'),
      b('Apply être and pronominal agreement accurately in the plus-que-parfait', 'Maîtriser les accords avec être et les verbes pronominaux au plus-que-parfait'),
      b('Place déjà, encore, jamais, and object pronouns naturally around the auxiliary', 'Placer déjà, encore, jamais et les pronoms autour de l’auxiliaire'),
    ],
    13,
    [
      card(
        b('Stepping one layer further back in time', 'Un cran plus loin dans le passé'),
        b(
          'Whenever you are already narrating in the past (**passé composé** or **imparfait**) and want to refer to something that **had happened earlier**, step back to the **plus-que-parfait**: auxiliary **avoir** or **être** in the **imparfait** + **past participle**. Every agreement rule from the passé composé applies identically here.',
          'Quand vous racontez déjà au passé (**passé composé** ou **imparfait**) et que vous évoquez un fait **antérieur**, reculez d’un cran grâce au **plus-que-parfait** : auxiliaire **avoir** ou **être** à l’**imparfait** + **participe passé**. Les règles d’accord restent exactement les mêmes qu’au passé composé.',
        ),
        {
          table: {
            head: [b('Auxiliary', 'Auxiliaire'), b('Formula', 'Formation'), b('Example', 'Exemple')],
            rows: [
              ['avoir', 'avais / avait / avions… + PP', 'J’avais déjà envoyé le dossier quand il a appelé.'],
              ['être', 'étais / était / étions… + PP (agrees)', 'Lorsque nous sommes arrivés, le train était déjà parti.'],
              [b('Pronominal', 'Pronominal'), 'm’étais / s’était / nous étions… + PP', 'Elle s’était trompée de quai, alors elle a couru.'],
              [b('Preceding COD', 'COD antéposé'), 'avoir + PP (agrees with COD)', 'Les clés qu’il avait posées là ont disparu.'],
            ],
          },
          ex: [
            ['Nous n’avions jamais vu une salle aussi silencieuse avant son discours.', 'We had never seen such a silent room before his speech.'],
            ['Claire était très fatiguée parce qu’elle avait travaillé toute la nuit.', 'Claire was very tired because she had worked all night.'],
          ],
        },
      ),
      tip(
        b('Adverb placement in compound tenses', 'La place des adverbes aux temps composés'),
        b(
          'Short adverbs like **déjà**, **encore**, **jamais**, **toujours**, and **bien** normally slip right **between the imparfait auxiliary and the past participle**: *Ils étaient **déjà** sortis*, *Nous n’avions **jamais** goûté ce plat*.',
          'Les adverbes courts (**déjà, encore, jamais, toujours, bien**) se placent juste **entre l’auxiliaire à l’imparfait et le participe passé** : *Ils étaient **déjà** sortis*, *Nous n’avions **jamais** goûté ce plat*.',
        ),
      ),
      conj(
        'savoir',
        PQP,
        [
          ['j’', 'avais su'],
          ['tu', 'avais su'],
          ['il / elle', 'avait su'],
          ['nous', 'avions su'],
          ['vous', 'aviez su'],
          ['ils / elles', 'avaient su'],
        ],
        {
          given: [0, 3],
          explain: b('Imparfait of avoir (avais, avais, avait, avions, aviez, avaient) + past participle su.', 'Imparfait d’avoir + participe passé su.'),
        },
      ),
      conj(
        'comprendre',
        PQP,
        [
          ['j’', 'avais compris'],
          ['tu', 'avais compris'],
          ['il / elle', 'avait compris'],
          ['nous', 'avions compris'],
          ['vous', 'aviez compris'],
          ['ils / elles', 'avaient compris'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugated with avoir + invariable past participle compris (unless a direct object precedes).', 'Auxiliaire avoir à l’imparfait + participe passé compris.'),
        },
      ),
      mc(
        P.best,
        [
          'étaient déjà montés',
          'avaient déjà monté',
          'sont déjà montés',
          'montaient déjà',
        ],
        {
          fr: 'Quand nous avons atteint le sommet de la colline, nos amis ___ dans le refuge.',
          explain: b('Monter without a direct object takes être; anterior to avons atteint → étaient déjà montés.', 'Sans COD, monter prend être ; antérieur à avons atteint → étaient déjà montés.'),
        },
      ),
      gap(
        P.complete,
        'La directrice ___ (arriver) très tôt parce qu’elle ___ (oublier) de relire les notes qu’on lui ___ (laisser) la veille.',
        [['était arrivée'], ['avait oublié'], ['avait laissées']],
        {
          choices: [
            ['était arrivée', 'avait arrivé', 'est arrivée'],
            ['avait oublié', 'était oubliée', 'a oublié'],
            ['avait laissées', 'avait laissé', 'avaient laissées'],
          ],
          explain: b('Arriver agrees with feminine la directrice (était arrivée); oublier takes avoir (avait oublié); laissées agrees with preceding feminine plural COD les notes (qu’).', 'Arriver s’accorde avec la directrice (était arrivée) ; oublier prend avoir (avait oublié) ; laissées s’accorde avec le COD antéposé les notes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['elle était déjà partie', b('she had already left', 'départ antérieur à un fait passé')],
          ['nous avions tout prévu', b('we had planned everything', 'préparation préalable achevée')],
          ['ils ne s’étaient pas parlé', b('they had not spoken to each other', 'absence de dialogue antérieure')],
          ['les lettres qu’il avait écrites', b('the letters he had written', 'accord avec le COD antéposé')],
          ['tu n’avais rien compris', b('you had understood nothing', 'incompréhension préalable')],
        ],
      ),
      ord(
        P.order,
        'Quand elle a ouvert la porte, il avait déjà rangé toute la cuisine.',
        {
          tr: b('When she opened the door, he had already tidied the whole kitchen.', 'Quand elle a ouvert la porte, il avait déjà rangé toute la cuisine.'),
          extra: ['aura'],
          explain: b('Opening the door (passé composé) reveals an action completed earlier (avait déjà rangé).', 'L’ouverture (passé composé) révèle une action déjà achevée auparavant (avait déjà rangé).'),
        },
      ),
      dlg(
        b('A missed connection in Lyon', 'Une correspondance manquée à Lyon'),
        b('Sami explains to Léna how a domino effect ruined his morning.', 'Sami explique à Léna pourquoi il a manqué sa correspondance.'),
        [['Léna', 'f'], ['Sami', 'm']],
        [
          [0, 'Mais comment tu as fait pour manquer ta correspondance à Lyon Part-Dieu ?', b('How did you manage to miss your connection at Lyon Part-Dieu?', 'Mais comment tu as fait pour manquer ta correspondance à Lyon Part-Dieu ?')],
          [1, {
            options: [
              'Mon premier train avait pris vingt minutes de retard et l’autre était déjà parti quand je suis descendu sur le quai.',
              'Mon premier train a pris vingt minutes et l’autre a déjà parti quand je descendais.',
              'Mon premier train prenait vingt minutes de retard et l’autre partait déjà.',
            ],
            explain: b('Both the prior delay (avait pris) and the earlier departure (était déjà parti) precede his arrival on the platform.', 'Le retard accumulé (avait pris) et le départ déjà effectué (était déjà parti) précèdent son arrivée sur le quai.'),
          }],
          [0, 'Et tu n’avais pas reçu d’alerte sur ton téléphone ?', b('And hadn’t you received an alert on your phone?', 'Et tu n’avais pas reçu d’alerte sur ton téléphone ?')],
          [1, {
            options: [
              'Non, ma batterie s’était complètement déchargée parce que j’avais oublié mon chargeur au bureau !',
              'Non, ma batterie avait déchargé parce que j’oubliais mon chargeur.',
              'Non, ma batterie s’est déchargée après que j’ai oublié hier.',
            ],
            explain: b('Both events occurred prior to his realization: s’était déchargée and j’avais oublié.', 'Les deux faits étaient déjà accomplis avant le constat : s’était déchargée et j’avais oublié.'),
          }],
        ],
      ),
    ],
    [
      b('Plus-que-parfait = imparfait of avoir/être + past participle.', 'Plus-que-parfait = imparfait d’avoir ou être + participe passé.'),
      b('It expresses an action completed earlier than another past moment.', 'Il exprime une action achevée avant un autre fait passé.'),
      b('Place déjà, jamais, toujours between the auxiliary and the past participle.', 'Placez déjà, jamais, toujours entre l’auxiliaire et le participe passé.'),
    ],
    [
      ['la veille', b('the day before', 'le jour qui précède')],
      ['un cran plus loin', b('one step further back', 'un degré plus reculé dans le temps')],
      ['se tromper de quai', b('to get on the wrong platform', 'choisir le mauvais quai de gare')],
      ['s’être déchargé', b('to have run out of battery', 'ne plus avoir d’énergie (batterie)')],
      ['préalablement', b('beforehand / previously', 'auparavant, avant tout')],
    ],
  ),

  lesson(
    C,
    2,
    ['past-conditional-regrets-reproaches', 'conditionnel-passe-regrets-et-reproches'],
    b('Conditionnel passé: regrets, reproaches & press', 'Conditionnel passé : regrets, reproches et presse'),
    b('Express missed chances with j’aurais dû, scold gently with tu aurais pu, and decode alleged past facts.', 'Exprimer des regrets avec j’aurais dû, reprocher avec tact grâce à tu aurais pu et repérer le conditionnel journalistique passé.'),
    [
      b('Form the conditionnel passé using conditional avoir/être + past participle', 'Former le conditionnel passé avec avoir/être au conditionnel + participe passé'),
      b('Separate personal regret (j’aurais dû/aimé) from reproach (vous auriez pu)', 'Distinguer regret personnel (j’aurais dû/aimé) et reproche nuancé (vous auriez pu)'),
      b('Recognise unverified past reports in French media (aurait déclaré, se serait produit)', 'Identifier les faits passés non confirmés dans les médias (aurait déclaré, se serait produit)'),
    ],
    13,
    [
      card(
        b('Looking back on what could or should have been', 'Revenir sur ce qui aurait pu ou dû être'),
        b(
          'Form the **conditionnel passé** with **avoir** or **être** in the **conditionnel présent** (**aurais / serais**) + **past participle**. It carries three decisive B2 meanings: **1) Regret** (*J’aurais dû écouter*), **2) Polite or sharp reproach** (*Tu aurais pu prévenir !*), and **3) Unverified past event in journalism** (*Selon un témoin, le conducteur aurait freiné trop tard*).',
          'Le **conditionnel passé** associe **avoir** ou **être** au **conditionnel présent** (**aurais / serais**) + **participe passé**. Il assure trois fonctions majeures au niveau B2 : **1) le regret** (*J’aurais dû écouter*), **2) le reproche** (*Tu aurais pu prévenir !*) et **3) l’information passée non confirmée** (*Selon un témoin, le conducteur aurait freiné trop tard*).',
        ),
        {
          table: {
            head: [b('Function', 'Fonction'), b('Key verbs', 'Verbes clés'), b('Example', 'Exemple')],
            rows: [
              [b('Regret', 'Regret'), 'j’aurais dû, j’aurais aimé, j’aurais préféré', 'J’aurais tellement aimé assister à ce concert.'],
              [b('Reproach', 'Reproche'), 'tu aurais pu, vous n’auriez pas dû', 'Tu aurais pu me prévenir avant d’annuler !'],
              [b('Missed outcome', 'Résultat manqué'), 'nous serions arrivés, il aurait réussi', 'Sans ce détour, nous serions arrivés à l’heure.'],
              [b('Press / rumour', 'Presse / rumeur'), 'aurait eu lieu, se serait enfui', 'Le suspect se serait enfui par une porte latérale.'],
            ],
          },
          ex: [
            ['Nous n’aurions jamais dû signer ce contrat sans avis juridique.', 'We should never have signed that contract without legal advice.'],
            ['D’après les premières analyses, la panne aurait duré moins de trois minutes.', 'According to initial analyses, the outage reportedly lasted under three minutes.'],
          ],
        },
      ),
      trap(
        b('Je devrais (now) vs J’aurais dû (too late!)', 'Je devrais (présent) contre J’aurais dû (trop tard !)'),
        b(
          'Do not confuse **present advice** (**Tu devrais partir** = "You should leave now") with **past regret/criticism** (**Tu aurais dû partir plus tôt** = "You should have left earlier—and didn’t!"). And keep the circumflex accent on **dû** whenever it stands as masculine singular!',
          'Ne confondez pas le **conseil présent** (**Tu devrais partir** = « maintenant ») et le **regret passé** (**Tu aurais dû partir plus tôt** = « c’est trop tard »). Gardez toujours l’accent circonflexe sur **dû** !',
        ),
      ),
      flash(
        b('Essential past conditional expressions', 'Expressions clés au conditionnel passé'),
        [
          ['j’aurais dû vérifier', b('I should have checked', 'regret sur une erreur évitable')],
          ['tu aurais pu me le dire', b('you could have told me', 'reproche doux ou agacé')],
          ['j’aurais préféré rester', b('I would rather have stayed', 'préférence rétrospective')],
          ['il se serait trompé', b('he allegedly made a mistake', 'information journalistique non confirmée')],
          ['nous n’aurions pas osé', b('we would not have dared', 'hypothèse ou pudeur rétrospective')],
        ],
      ),
      conj(
        'devoir',
        CP,
        [
          ['j’', 'aurais dû'],
          ['tu', 'aurais dû'],
          ['il / elle', 'aurait dû'],
          ['nous', 'aurions dû'],
          ['vous', 'auriez dû'],
          ['ils / elles', 'auraient dû'],
        ],
        {
          given: [0, 3],
          explain: b('Conditional of avoir + dû (with circumflex accent). Note: it remains dû before any infinitive!', 'Conditionnel d’avoir + dû (avec accent circonflexe, invariable devant un infinitif).'),
        },
      ),
      sort(
        b('Sort each sentence by nuance: Personal regret, Reproach, or Unverified press report.', 'Classez chaque phrase : regret personnel, reproche ou information de presse non confirmée.'),
        [b('Regret / missed wish', 'Regret / souhait déçu'), b('Reproach', 'Reproche'), b('Unverified press report', 'Presse non confirmée')],
        [
          ['J’aurais tellement voulu voir mes grands-parents une dernière fois.', 0],
          ['Vous auriez quand même pu répondre à notre courriel !', 1],
          ['L’incident se serait produit aux alentours de minuit.', 2],
          ['Nous n’aurions pas dû négliger cette étape du projet.', 0],
          ['Les négociations auraient échoué faute d’accord financier.', 2],
          ['Tu n’aurais pas dû lui révéler cette surprise !', 1],
        ],
      ),
      mc(
        P.best,
        [
          'aurait éclaté',
          'a éclaté sûrement',
          'éclaterait hier',
          'éclate encore',
        ],
        {
          fr: 'Selon plusieurs riverains entendus ce matin, l’incendie ___ peu avant quatre heures.',
          explain: b('Unconfirmed past event reported by witnesses requires the journalistic conditionnel passé: aurait éclaté.', 'Un événement passé rapporté au conditionnel de prudence exige le conditionnel passé : aurait éclaté.'),
        },
      ),
      gap(
        P.complete,
        'Avec un peu plus de prudence, nous ___ (éviter) ce litige : j’___ (devoir) relire l’annexe et vous ___ (pouvoir) me signaler l’erreur dès lundi.',
        [['aurions évité'], ['aurais dû'], ['auriez pu']],
        {
          choices: [
            ['aurions évité', 'évitions', 'éviterions'],
            ['aurais dû', 'devrais', 'avais dû'],
            ['auriez pu', 'pouvez', 'pourriez'],
          ],
          explain: b('Retrospective outcome (aurions évité), self-regret (aurais dû), gentle reproach (auriez pu).', 'Conséquence rétrospective (aurions évité), regret (aurais dû) et reproche (auriez pu).'),
        },
      ),
      ord(
        P.order,
        'Tu aurais au moins pu m’envoyer un message avant de partir.',
        {
          tr: b('You could at least have sent me a message before leaving.', 'Tu aurais au moins pu m’envoyer un message avant de partir.'),
          extra: ['pourrais'],
          explain: b('Au moins slips neatly between aurais and pu for a classic natural reproach.', 'Au moins se glisse entre aurais et pu dans un reproche très courant.'),
        },
      ),
      dlg(
        b('Reviewing a rushed launch', 'Bilan après un lancement précipité'),
        b('Two product leads debrief after an exhausting product release.', 'Deux chefs de projet font le bilan d’un lancement difficile.'),
        [['Inès', 'f'], ['Mathieu', 'm']],
        [
          [0, 'Franchement, on a lancé l’outil beaucoup trop tôt. J’aurais dû insister pour repousser d’une semaine.', b('Honestly, we launched the tool way too early. I should have insisted on pushing it back a week.', 'Franchement, on a lancé l’outil beaucoup trop tôt. J’aurais dû insister pour repousser d’une semaine.')],
          [1, {
            options: [
              'Ne te reproche pas tout : moi aussi, j’aurais pu tester la version mobile avant vendredi soir.',
              'Ne te reproche pas tout : moi aussi, je devrais tester vendredi dernier.',
              'Ne te reproche pas tout : j’avais pu tester la semaine prochaine.',
            ],
            explain: b('Acknowledge a missed past action with j’aurais pu + infinitive.', 'Reconnaître ce qu’on aurait pu faire dans le passé : j’aurais pu + infinitif.'),
          }],
          [0, 'En plus, selon le service client, trois cents utilisateurs auraient rencontré le même bug dès huit heures.', b('On top of that, according to support, three hundred users reportedly hit the same bug at eight a.m.', 'En plus, selon le service client, trois cents utilisateurs auraient rencontré le même bug dès huit heures.')],
          [1, {
            options: [
              'Aïe… La direction aurait préféré attendre, c’est sûr, mais on apprendra vite de cette erreur.',
              'Aïe… La direction préférerait attendre la semaine dernière.',
              'Aïe… La direction aurait préférée d’attendre hier.',
            ],
            explain: b('Past preference never gets -e on préféré without a preceding COD: aurait préféré.', 'Préféré reste invariable avec avoir sans COD antéposé : aurait préféré.'),
          }],
        ],
      ),
    ],
    [
      b('Conditionnel passé = aurais / serais + past participle.', 'Conditionnel passé = aurais / serais + participe passé.'),
      b('Expresses regrets (j’aurais dû), reproaches (tu aurais pu), and unverified past claims (aurait éclaté).', 'Exprime regrets (j’aurais dû), reproches (tu aurais pu) et faits passés non confirmés (aurait éclaté).'),
      b('Distinguish present advice (tu devrais) from past regret (tu aurais dû).', 'Distinguez conseil présent (tu devrais) et regret passé (tu aurais dû).'),
    ],
    [
      ['j’aurais dû', b('I should have', 'regret sur une obligation manquée')],
      ['tu aurais pu', b('you could have', 'reproche ou possibilité manquée')],
      ['un riverain', b('a local resident', 'habitant d’une rue ou d’un quartier')],
      ['un litige', b('a dispute / litigation', 'désaccord juridique ou commercial')],
      ['faute de', b('for lack of', 'par manque de')],
    ],
  ),

  lesson(
    C,
    3,
    ['si-pluperfect-unreal-past', 'si-plus-que-parfait-hypothese-irreelle'],
    b('Si + plus-que-parfait & mixed hypotheses', 'Si + plus-que-parfait et hypothèses mixtes'),
    b('Pair j’avais su with j’aurais agi autrement—and link past choices to present reality.', 'Associer si j’avais su à j’aurais agi autrement, ou au conditionnel présent pour le présent.'),
    [
      b('Build fluent counterfactual past sentences with si + plus-que-parfait → conditionnel passé', 'Construire des hypothèses irréelles du passé : si + plus-que-parfait → conditionnel passé'),
      b('Connect a past choice to a present outcome using si + plus-que-parfait → conditionnel présent', 'Relier une décision passée au présent grâce à si + plus-que-parfait → conditionnel présent'),
      b('Replace heavy si-clauses cleanly with sans + noun in B2 essays and speaking', 'Varier avec sans + nom ou à condition d’avoir… dans la langue B2'),
    ],
    13,
    [
      card(
        b('Rewriting history—or today’s reality', 'Réécrire le passé ou expliquer le présent'),
        b(
          'To imagine an **unreal past outcome**, pair **si + plus-que-parfait** with **conditionnel passé**: *Si j’avais su, je ne serais jamais venu.* But life choices echo into today! When a **past condition** explains a **present consequence**, switch the result clause to **conditionnel présent**: *Si j’avais accepté ce poste en 2021, j’habiterais aujourd’hui à Montréal.*',
          'Pour imaginer un **passé différent**, associez **si + plus-que-parfait** au **conditionnel passé** : *Si j’avais su, je ne serais jamais venu.* Mais quand une **condition passée** éclaire une **conséquence actuelle**, mettez le résultat au **conditionnel présent** : *Si j’avais accepté ce poste en 2021, j’habiterais aujourd’hui à Montréal.*',
        ),
        {
          table: {
            head: [b('Condition (past)', 'Condition (passé)'), b('Result time', 'Moment du résultat'), b('Example', 'Exemple')],
            rows: [
              ['si + plus-que-parfait', b('Past → conditionnel passé', 'Passé → conditionnel passé'), 'Si tu m’avais écouté, tu n’aurais pas raté ton vol.'],
              ['si + plus-que-parfait', b('Now → conditionnel présent', 'Présent → conditionnel présent'), 'Si j’avais dormi plus tôt hier, je ne serais pas épuisé maintenant.'],
              ['sans + nom (shortcut)', b('Past or present conditional', 'Conditionnel passé ou présent'), 'Sans votre soutien, nous aurions échoué.'],
            ],
          },
          ex: [
            ['Si nous avions réservé dès mai, nous aurions payé moitié prix.', 'If we had booked back in May, we would have paid half price.'],
            ['Si elle avait étudié la musique enfant, elle jouerait sans doute dans un orchestre aujourd’hui.', 'If she had studied music as a child, she would probably be playing in an orchestra today.'],
          ],
        },
      ),
      exam(
        b('Three B2 ways to vary “if I had…”', 'Trois façons B2 de varier « si j’avais… »'),
        b(
          'Do not repeat *si j’avais…* in every sentence of an essay or oral monologue! Alternate with **Sans + noun** (*Sans cette erreur…*), **Avec un peu plus de…** (*Avec un peu plus d’anticipation, on aurait évité…*), and **mixed time frames** (*aujourd’hui*, *actuellement*).',
          'Évitez de répéter *si j’avais…* à chaque phrase ! Alternez avec **Sans + nom** (*Sans cette erreur…*), **Avec davantage de…** (*Avec davantage d’anticipation, on aurait évité…*) et les **phrases mixtes** ancrées dans *aujourd’hui*.',
        ),
      ),
      mc(
        P.form,
        ['aviez postulé', 'postuliez', 'auriez postulé', 'avez postulé'],
        {
          fr: 'Si vous ___ avant la date limite du 15 mars, vous auriez sûrement obtenu cette bourse.',
          explain: b('Past counterfactual condition takes the plus-que-parfait (never *auriez* right after si!): si vous aviez postulé.', 'L’irréel du passé demande le plus-que-parfait après si (jamais de conditionnel !) : si vous aviez postulé.'),
        },
      ),
      mc(
        P.form,
        ['serais', 'aurais été', 'suis', 'étais'],
        {
          fr: 'Si je n’avais pas raté mon réveil ce matin, je ne ___ pas en retard en ce moment même !',
          explain: b('Mixed conditional: past cause (si je n’avais pas raté) + present result (en ce moment même → conditionnel présent: je ne serais pas).', 'Hypothèse mixte : cause passée + conséquence actuelle (« en ce moment même ») → conditionnel présent : je ne serais pas.'),
        },
      ),
      gap(
        P.complete,
        'Si j’___ (savoir) que la route était fermée, j’___ (prendre) l’autoroute dès l’aube et je ___ (être) déjà à Marseille à l’heure qu’il est.',
        [['avais su'], ['aurais pris'], ['serais']],
        {
          choices: [
            ['avais su', 'aurais su', 'savais'],
            ['aurais pris', 'prendrais', 'avais pris'],
            ['serais', 'aurais été', 'suis'],
          ],
          explain: b('Si + plus-que-parfait (avais su) → past consequence (aurais pris) → present consequence right now (à l’heure qu’il est → serais).', 'Si + plus-que-parfait (avais su) → résultat passé (aurais pris) → état présent (« à l’heure qu’il est » → serais).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Si j’avais écouté ses conseils,', 'j’aurais agi tout autrement.'],
          ['Si tu avais choisi l’architecture,', 'tu concevrais des bâtiments aujourd’hui.'],
          ['Sans l’aide précieuse des bénévoles,', 'le festival n’aurait jamais pu ouvrir.'],
          ['Si elles étaient parties dix minutes plus tôt,', 'elles n’auraient pas manqué le dernier ferry.'],
          ['Si nous n’avions pas déménagé en 2020,', 'nous vivrions encore dans le centre-ville.'],
        ],
        true,
      ),
      ord(
        P.order,
        'Si nous avions vérifié les chiffres, nous aurions évité cette erreur.',
        {
          tr: b('If we had checked the figures, we would have avoided this mistake.', 'Si nous avions vérifié les chiffres, nous aurions évité cette erreur.'),
          extra: ['aurions vérifié'],
          explain: b('Si + plus-que-parfait (avions vérifié) → conditionnel passé (aurions évité).', 'Si + plus-que-parfait (avions vérifié) → conditionnel passé (aurions évité).'),
        },
      ),
      dlg(
        b('Reflecting on a career crossroads', 'Revenir sur un choix de carrière'),
        b('Two old university friends look back at a big decision five years later.', 'Deux anciens camarades d’université reviennent sur un choix décisif cinq ans plus tard.'),
        [['Chloé', 'f'], ['Baptiste', 'm']],
        [
          [0, 'Tu penses encore parfois à cette offre d’emploi à Québec en 2021 ?', b('Do you still think sometimes about that job offer in Quebec City in 2021?', 'Tu penses encore parfois à cette offre d’emploi à Québec en 2021 ?')],
          [1, {
            options: [
              'De temps en temps, oui ! Si j’avais osé traverser l’Atlantique à l’époque, je parlerais sûrement avec l’accent québécois aujourd’hui.',
              'De temps en temps, oui ! Si j’aurais osé traverser, j’aurais parlé aujourd’hui.',
              'De temps en temps, oui ! Si j’osais à l’époque, j’aurais parlé maintenant.',
            ],
            explain: b('Past choice (si j’avais osé) shaping the present (je parlerais aujourd’hui).', 'Choix passé (si j’avais osé) aux conséquences actuelles (je parlerais aujourd’hui).'),
          }],
          [0, 'Et moi, si je n’avais pas raté ce train un mardi de pluie, je n’aurais jamais rencontré mon mari dans le café de la gare !', b('And me, if I hadn’t missed that train on a rainy Tuesday, I would never have met my husband in the station café!', 'Et moi, si je n’avais pas raté ce train un mardi de pluie, je n’aurais jamais rencontré mon mari dans le café de la gare !')],
          [1, {
            options: [
              'Comme quoi, sans ce contretemps, tu n’aurais pas vécu la même histoire du tout.',
              'Comme quoi, sans ce contretemps, tu ne vivais pas la même histoire hier.',
              'Comme quoi, si tu aurais pris le train, tu rencontrais personne.',
            ],
            explain: b('Sans + noun cleanly replaces a si-clause before conditionnel passé (tu n’aurais pas vécu).', 'Sans + nom remplace élégamment une proposition en si devant le conditionnel passé.'),
          }],
        ],
      ),
      write(
        b('Reflect on a turning point in life', 'Revenez sur un tournant de parcours'),
        b('Write 60 to 100 words reflecting on a past decision or missed chance (real or invented). Use at least one pure past counterfactual (si + plus-que-parfait → conditionnel passé), one mixed conditional linking past to today (conditionnel présent), and one regret or lesson using j’aurais dû or sans + noun.', 'Écrivez 60 à 100 mots sur une décision passée ou un choix décisif (réel ou fictif). Employez au moins un irréel du passé complet (si + plus-que-parfait → conditionnel passé), une hypothèse mixte reliée à aujourd’hui (conditionnel présent) et un bilan avec j’aurais dû ou sans + nom.'),
        60,
        100,
        [
          b('Include one complete si + plus-que-parfait → conditionnel passé sentence', 'Construire une phrase complète en si + plus-que-parfait → conditionnel passé'),
          b('Include one mixed conditional ending in conditionnel présent (today)', 'Inclure une hypothèse mixte aboutissant au présent (conditionnel présent)'),
          b('Avoid any conditional verb immediately after si', 'Ne jamais placer le conditionnel juste après si'),
        ],
        'À la fin de mes études, j’ai longuement hésité avant de partir travailler à l’étranger. Si j’avais choisi la sécurité d’un poste près de chez moi, j’aurais sans doute évité bien des démarches épuisantes. Pourtant, sans cette prise de risque, je n’aurais jamais appris l’autonomie et je ne dirigerais pas aujourd’hui une équipe internationale. Avec le recul, j’aurais tout de même dû prendre le temps de rassurer mes proches avant mon départ.',
        {
          phrases: ['Si j’avais', 'je n’aurais jamais', 'j’aurais dû'],
        },
      ),
    ],
    [
      b('Pure past counterfactual: si + plus-que-parfait → conditionnel passé.', 'Irréel du passé pur : si + plus-que-parfait → conditionnel passé.'),
      b('Mixed counterfactual (past cause → present effect): si + plus-que-parfait → conditionnel présent.', 'Hypothèse mixte (cause passée → effet actuel) : si + plus-que-parfait → conditionnel présent.'),
      b('Stylish alternatives to si + plus-que-parfait: sans + noun or avec davantage de…', 'Variantes élégantes : sans + nom ou avec davantage de…'),
    ],
    [
      ['un contretemps', b('a setback / hitch', 'incident imprévu qui retarde')],
      ['à l’heure qu’il est', b('at this very moment / right now', 'actuellement, en cet instant')],
      ['avec le recul', b('in hindsight', 'en prenant de la distance avec le temps')],
      ['une prise de risque', b('risk-taking', 'action d’accepter une incertitude')],
      ['un carrefour / tournant', b('a crossroads / turning point', 'moment décisif d’un parcours')],
    ],
  ),
];

export default lessons;

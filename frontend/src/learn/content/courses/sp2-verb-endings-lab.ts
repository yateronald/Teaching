import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Confusing -é, -er, -ez, -ais and -ait is the number-one spelling slip in French—even among native writers. This B1 clinic sharpens the vendre/vendu reflex on tricky verb chains, pairs it with the nous test for future -rai vs conditional -rais, and locks in plural -aient.',
    'Confondre -é, -er, -ez, -ais et -ait reste la faute d’orthographe la plus répandue en français, y compris chez les natifs. Cet atelier B1 affine le test vendre/vendu dans les phrases complexes, associe le test avec nous pour séparer futur (-rai) et conditionnel (-rais), et sécurise le pluriel en -aient.',
  ),
  outcomes: [
    b('Choose cleanly between -er and -é(e)(s) in verb chains and perception clauses', 'Choisir sans hésiter entre -er et -é(e)(s) dans les enchaînements verbaux'),
    b('Separate -ez (vous/imperative) from -er (infinitive) and -é(e)(s) (participle)', 'Distinguer -ez (vous et impératif), -er (infinitif) et -é(e)(s) (participe)'),
    b('Contrast future -rai, conditional -rais and imperfect -ais/-ait using the nous check', 'Séparer futur (-rai), conditionnel (-rais) et imparfait (-ais/-ait) grâce au test avec nous'),
    b('Spot silent plural -aient endings behind collective or distant subjects', 'Repérer les terminaisons plurielles -aient même loin du sujet'),
  ],
};

const C = 'sp2-verb-endings-lab';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['infinitive-or-participle-vendre-vendu', 'infinitif-ou-participe-vendre-vendu'],
    b('Infinitive -er vs participle -é(e)(s)', 'Infinitif -er ou participe -é(e)(s)'),
    b('Apply the vendre/vendu replacement test in prepositions, stacked verbs and perception clauses.', 'Appliquer le test vendre/vendu après prépositions, semi-auxiliaires et verbes de perception.'),
    [
      b('Use vendre -> -er and vendu -> -é reliably on complex B1 sentences', 'Appliquer vendre -> -er et vendu -> -é sur des phrases B1 complexes'),
      b('Handle double-verb chains like il a dû partir or sans avoir vérifié', 'Maîtriser les suites de verbes comme il a dû vérifier ou sans avoir vérifié'),
      b('Avoid false participles after voir, entendre, laisser and faire', 'Éviter le faux participe après voir, entendre, laisser et faire'),
    ],
    13,
    [
      card(
        b('The vendre / vendu test in B1 chains', 'Le test vendre / vendu dans les suites verbales'),
        b(
          'Even when two or three verbs line up, replace **only the target verb** with **vendre** or **vendu**:\n• After prepositions (**à, de, pour, sans, avant de**): always **-er** (*sans hésiter* = *sans vendre*).\n• After **après avoir / être**: **-é** (*après avoir vérifié* = *après avoir vendu*).\n• After a conjugated modal or auxiliary verb (**aller, devoir, pouvoir, falloir**): **-er** (*elle a dû annuler* = *elle a dû vendre*).',
          'Même lorsque deux ou trois verbes se suivent, remplacez **uniquement le verbe ciblé** par **vendre** ou **vendu** :\n• Après une préposition (**à, de, pour, sans, avant de**) : toujours **-er** (*sans hésiter* = *sans vendre*).\n• Après **après avoir / être** : **-é** (*après avoir vérifié* = *après avoir vendu*).\n• Après un modal ou semi-auxiliaire (**aller, devoir, pouvoir, falloir**) : **-er** (*elle a dû annuler* = *elle a dû vendre*).',
        ),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Test', 'Test'), b('Spelling', 'Graphie')],
            rows: [
              ['Il a voulu ___ (négocier)', 'Il a voulu vendre', '-er'],
              ['Après avoir ___ (négocier)', 'Après avoir vendu', '-é'],
              ['Elle est venue ___ (aider)', 'Elle est venue vendre', '-er'],
              ['Une erreur à ___ (éviter)', 'Une erreur à vendre', '-er'],
            ],
          },
          ex: [
            ['Nous avons dû reporter le rendez-vous sans pouvoir prévenir.', 'We had to postpone the appointment without being able to warn anyone.'],
            ['Après avoir consulté le dossier, elle a préféré patienter.', 'After reviewing the file, she preferred to wait.'],
          ],
        },
      ),
      trap(
        b('Perception verbs and « être » traps', 'Verbes de perception et pièges avec « être »'),
        b(
          'Two B1 favourites:\n1) After **voir, entendre, regarder, sentir, laisser, faire**, the second verb is an infinitive (**-er**): *Je les ai vus traverser* (= *Je les ai vus vendre*, never *traversé*!).\n2) After **venir de** or **être en train de**, keep **-er**, whereas after passive **être**, use **-é(e)(s)** (*La route a été bloquée* = *vendue*).',
          'Deux classiques au niveau B1 :\n1) Après **voir, entendre, regarder, sentir, laisser, faire**, le second verbe est à l’infinitif (**-er**) : *Je les ai vus traverser* (= *vendre*, jamais *traversé* !).\n2) Après **venir de** ou **être en train de**, gardez **-er** ; au passif avec **être**, écrivez **-é(e)(s)** (*La route a été bloquée* = *vendue*).',
        ),
      ),
      flash(
        b('Quick reflex patterns', 'Réflexes rapides'),
        [
          ['sans hésiter', b('without hesitating (sans vendre -> -er)', 'préposition + infinitif -er')],
          ['après avoir signé', b('after having signed (après avoir vendu -> -é)', 'après avoir + participe -é')],
          ['il a fallu décider', b('it was necessary to decide (vendre -> -er)', 'modal + infinitif -er')],
          ['je l’ai entendue chanter', b('I heard her sing (vendre -> -er)', 'verbe de perception + infinitif -er')],
          ['la décision a été prise / votée', b('the decision was passed (vendue -> -ée)', 'voix passive + participe accordé')],
        ],
      ),
      sort(
        b('Sort by ending: -er (vendre) or -é(e)(s) (vendu).', 'Classez : -er (vendre) ou -é(e)(s) (vendu).'),
        [b('-er (vendre)', '-er (vendre)'), b('-é(e)(s) (vendu)', '-é(e)(s) (vendu)')],
        [
          ['Il vient de termin…', 0],
          ['Après avoir termin…', 1],
          ['Je les ai vus déménag…', 0],
          ['Les colis ont été livr…', 1],
          ['Sans même demand…', 0],
          ['Elle est restée bloqu…', 1],
        ],
        { explain: b('Test each blank mentally with vendre vs vendu(e)(s).', 'Remplacez mentalement chaque verbe par vendre ou vendu(e)(s).') },
      ),
      mc(
        P.spelling,
        [
          'Elle a oublié de fermer la fenêtre avant de quitter le bureau.',
          'Elle a oublier de fermer la fenêtre avant de quitté le bureau.',
          'Elle a oublié de fermé la fenêtre avant de quitter le bureau.',
          'Elle a oublier de fermé la fenêtre avant de quitter le bureau.',
        ],
        {
          explain: b('Oublié (vendu) takes -é, while fermer and quitter follow de / avant de (vendre -> -er).', 'Oublié (vendu) prend -é ; fermer et quitter suivent de / avant de (vendre -> -er).'),
        },
      ),
      gap(
        P.complete,
        'Après avoir ___ le rapport, le directeur a ___ de ___ la réunion à mardi.',
        [['terminé'], ['décidé'], ['reporter']],
        {
          strict: true,
          choices: [
            ['terminé', 'terminer', 'terminez'],
            ['décidé', 'décider', 'décidez'],
            ['reporter', 'reporté', 'reportez'],
          ],
          explain: b('Après avoir vendu -> terminé; a vendu -> décidé; de vendre -> reporter.', 'Après avoir vendu -> terminé ; a vendu -> décidé ; de vendre -> reporter.'),
        },
      ),
      ord(
        P.order,
        'Je les ai vus traverser le boulevard sans regarder.',
        {
          tr: b('I saw them cross the boulevard without looking.', 'Je les ai vus traverser le boulevard sans regarder.'),
          extra: ['traversé'],
          explain: b('After voir, keep the infinitive traverser; sans also takes an infinitive (regarder).', 'Après voir, on garde l’infinitif traverser ; sans demande aussi l’infinitif regarder.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Les factures qu’elle a envoyées ce matin ont été réglées aussitôt.',
          'Les factures qu’elle a envoyer ce matin ont été régler aussitôt.',
          'Les factures qu’elle a envoyé ce matin ont été réglé aussitôt.',
          'Les factures qu’elle a envoyées ce matin ont été régler aussitôt.',
        ],
        {
          explain: b('Both envoyées (preposed feminine plural COD les factures) and réglées (passive être) are participles in -ées.', 'Envoyées (COD féminin pluriel antéposé) et réglées (passif avec être) sont deux participes en -ées.'),
        },
      ),
    ],
    [
      b('Test every single [e] verb independently with vendre (-er) or vendu (-é).', 'Testez chaque verbe en [e] séparément avec vendre (-er) ou vendu (-é).'),
      b('After voir, entendre, laisser, faire and prepositions (à, de, pour, sans): always -er.', 'Après voir, entendre, laisser, faire et les prépositions (à, de, pour, sans) : toujours -er.'),
      b('After après avoir / être and in passive être constructions: participle -é(e)(s).', 'Après après avoir / être et au passif avec être : participe -é(e)(s).'),
    ],
    [
      ['un semi-auxiliaire', b('a modal/auxiliary verb (aller, devoir, pouvoir)', 'verbe suivi d’un infinitif')],
      ['un verbe de perception', b('a verb of perception (voir, entendre, sentir)', 'verbe exprimant une perception')],
      ['reporter une réunion', b('to postpone a meeting', 'déplacer à plus tard')],
      ['régler une facture', b('to pay an invoice', 'payer une facture')],
    ],
  ),

  lesson(
    C,
    2,
    ['vous-ez-imperatives-and-participle-agreement', 'vous-ez-imperatif-et-accord-participe'],
    b('-ez, imperatives & participle agreement', '-ez, impératif et accord du participe'),
    b('Stop mixing up vous + -ez, imperatives, infinitives and agreed participles.', 'Ne plus confondre vous + -ez, impératif, infinitif et participes accordés.'),
    [
      b('Test -ez with vendez in present and imperative clauses', 'Vérifier -ez avec vendez au présent et à l’impératif'),
      b('Distinguish vous avez parlé from vous allez parler and vous parlez', 'Distinguer vous avez parlé, vous allez parler et vous parlez'),
      b('Apply gender/number endings (-é, -ée, -és, -ées) with être and nouns', 'Accorder correctement en -é, -ée, -és, -ées avec être et comme adjectif'),
    ],
    13,
    [
      card(
        b('Three forms for one sound: -er, -é(e)(s), -ez', 'Trois formes pour un son : -er, -é(e)(s), -ez'),
        b(
          'Even when **vous** starts the sentence, check which verb directly takes **vous** as its subject:\n• **Vous préparez** le dîner (= *Vous vendez*) → **-ez**.\n• **Vous allez préparer** (= *Vous allez vendre*) → **-er** (the conjugated verb is *allez*, not *préparer*!).\n• **Vous avez préparé** (= *Vous avez vendu*) → **-é**.\n• Imperative **Préparez le dîner !** (= *Vendez !*) → **-ez**.',
          'Même lorsque **vous** ouvre la phrase, vérifiez quel verbe porte réellement l’accord avec **vous** :\n• **Vous préparez** le dîner (= *Vous vendez*) → **-ez**.\n• **Vous allez préparer** (= *Vous allez vendre*) → **-er** (c’est *allez* qui est conjugué !).\n• **Vous avez préparé** (= *Vous avez vendu*) → **-é**.\n• Impératif **Préparez le dîner !** (= *Vendez !*) → **-ez**.',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Test', 'Test'), b('Ending', 'Terminaison')],
            rows: [
              ['Vous vérifiez / Vérifiez !', 'vous vendez / vendez !', '-ez'],
              ['Vous devez vérifier', 'vous devez vendre', '-er'],
              ['Vous avez vérifié', 'vous avez vendu', '-é'],
              ['Les données sont vérifiées', 'elles sont vendues', '-ées'],
            ],
          },
          ex: [
            ['Vous avez déjà signé le contrat, maintenant envoyez-le par courriel.', 'You have already signed the contract; now send it by email.'],
            ['Les participantes sont arrivées motivées et prêtes à échanger.', 'The female participants arrived motivated and ready to discuss.'],
          ],
        },
      ),
      tip(
        b('Watch « vous êtes + participle »', 'Attention à « vous êtes + participe »'),
        b(
          'When **vous** talks to one man, write **Vous êtes fatigué**; to one woman, **Vous êtes fatiguée**; to several people, **Vous êtes fatigués** (or **fatiguées** for an all-female group). Never write *Vous êtes fatiguez*!',
          'Si **vous** désigne un homme seul : **Vous êtes fatigué** ; une femme seule : **Vous êtes fatiguée** ; plusieurs personnes : **Vous êtes fatigués** (ou **fatiguées**). N’écrivez jamais *Vous êtes fatiguez* !',
        ),
      ),
      flash(
        b('-ez vs -er vs -é(e)(s)', '-ez, -er ou -é(e)(s)'),
        [
          ['Vérifiez vos pièces jointes !', b('Check your attachments! (Vendez -> -ez)', 'impératif pluriel ou poli')],
          ['Vous devez vérifier la date.', b('You must check the date. (vendre -> -er)', 'devoir + infinitif')],
          ['Vous avez vérifié l’adresse ?', b('Did you check the address? (vendu -> -é)', 'avoir + participe invariable')],
          ['Vous êtes prié(e) d’attendre.', b('You are asked to wait. (vendu(e) -> -é(e))', 'passif avec être : accord avec le sens de vous')],
          ['des dossiers bien classés', b('well-filed folders (vendus -> -és)', 'participe épithète accordé')],
        ],
      ),
      conj(
        'ranger',
        b('présent', 'présent'),
        [
          ['je', 'range'],
          ['tu', 'ranges'],
          ['il / elle', 'range'],
          ['nous', 'rangeons'],
          ['vous', 'rangez'],
          ['ils / elles', 'rangent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep the silent e before -ons (rangeons), and finish vous with -ez (rangez).', 'Gardez le e devant -ons (rangeons), et écrivez -ez avec vous (rangez).'),
        },
      ),
      sort(
        b('Sort each verb ending into -er, -é(e)(s) or -ez.', 'Classez chaque verbe : -er, -é(e)(s) ou -ez.'),
        [b('-er (vendre)', '-er (vendre)'), b('-é(e)(s) (vendu)', '-é(e)(s) (vendu)'), b('-ez (vendez)', '-ez (vendez)')],
        [
          ['Vous venez de termin…', 0],
          ['Vous avez termin…', 1],
          ['Termin… ce formulaire !', 2],
          ['Elles sont rest… calmes.', 1],
          ['Vous allez sign… ici.', 0],
          ['Vous sign… en bas de page.', 2],
        ],
      ),
      gap(
        P.complete,
        'Vous ___ la salle, puis les stagiaires sont ___ pour ___ le projet.',
        [['préparez'], ['entrés'], ['présenter']],
        {
          strict: true,
          choices: [
            ['préparez', 'préparer', 'préparé'],
            ['entrés', 'entrer', 'entrez'],
            ['présenter', 'présenté', 'présentez'],
          ],
          explain: b('Vous vendez -> préparez; les stagiaires sont vendus -> entrés; pour vendre -> présenter.', 'Vous vendez -> préparez ; les stagiaires sont vendus -> entrés ; pour vendre -> présenter.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Mesdames, vous êtes invitées à goûter les spécialités préparées par le chef.',
          'Mesdames, vous êtes inviter à goûter les spécialités préparées par le chef.',
          'Mesdames, vous êtes invitez à goûter les spécialités préparées par le chef.',
          'Mesdames, vous êtes invitées à goûté les spécialités préparé par le chef.',
        ],
        {
          explain: b('Mesdames -> feminine plural agreement (invitées); à vendre -> goûter; spécialités -> préparées.', 'Mesdames -> accord féminin pluriel (invitées) ; à vendre -> goûter ; spécialités -> préparées.'),
        },
      ),
      dlg(
        b('At the conference reception desk', 'À l’accueil du colloque'),
        b('You check in a speaker and confirm the schedule.', 'Vous accueillez une intervenante et vérifiez le programme.'),
        [['Hôtesse', 'f'], ['Intervenante', 'f2']],
        [
          [0, 'Bonjour Madame ! Vous avez déjà récupéré votre badge ou je dois le préparer ?', 'Hello Madam! Have you already picked up your badge or should I prepare it?'],
          [1, {
            options: [
              'Je l’ai déjà imprimé hier, mais j’aimerais vérifier l’heure de mon atelier.',
              'Je l’ai déjà imprimer hier, mais j’aimerais vérifiez l’heure.',
              'Je l’ai déjà imprimée hier, mais j’aimerais vérifié l’heure.',
            ],
            explain: b('l’ = badge (masculine) -> imprimé; j’aimerais vendre -> vérifier.', 'l’ = badge (masculin) -> imprimé ; j’aimerais vendre -> vérifier.'),
          }],
          [0, 'Très bien : votre salle a été réservée au deuxième étage. Montez par cet escalier !', 'Very well: your room has been booked on the second floor. Go up these stairs!'],
          [1, {
            options: [
              'Parfait, merci ! Vous avez pensé à tout, bonne journée !',
              'Parfait, merci ! Vous avez pensez à tout !',
              'Parfait, merci ! Vous avez penser à tout !',
            ],
            explain: b('Vous avez vendu -> Vous avez pensé.', 'Vous avez vendu -> Vous avez pensé.'),
          }],
        ],
      ),
    ],
    [
      b('Check what verb directly carries vous: vous parlez (-ez) vs vous allez parler (-er) vs vous avez parlé (-é).', 'Vérifiez quel verbe porte l’accord : vous parlez (-ez) vs vous allez parler (-er) vs vous avez parlé (-é).'),
      b('Imperative with vous always takes -ez (test: vendez !).', 'L’impératif avec vous prend toujours -ez (test : vendez !).'),
      b('With être or nouns, agree the participle (-é, -ée, -és, -ées) with who or what it describes.', 'Avec être ou un nom, accordez le participe (-é, -ée, -és, -ées) en genre et en nombre.'),
    ],
    [
      ['une pièce jointe', b('an email attachment', 'fichier joint à un courriel')],
      ['un stagiaire', b('an intern / trainee', 'personne en formation pratique')],
      ['imprimer', b('to print', 'sortir sur papier')],
      ['un atelier', b('a workshop', 'séance de travail pratique')],
    ],
  ),

  lesson(
    C,
    3,
    ['future-rai-conditional-rais-plural-aient', 'futur-rai-conditionnel-rais-et-pluriel-aient'],
    b('-rai, -rais/-ait & plural -aient', '-rai, -rais/-ait et pluriel -aient'),
    b('Separate future -rai from conditional -rais, and catch silent plural -aient endings.', 'Séparer futur en -rai et conditionnel en -rais, et maîtriser le pluriel en -aient.'),
    [
      b('Use the nous check (nous …rons vs nous …rions) to pick -rai or -rais', 'Utiliser le test avec nous (nous …rons vs nous …rions) pour -rai ou -rais'),
      b('Recognise the conditional in si-clauses and polite requests', 'Repérer le conditionnel dans les hypothèses avec si et les demandes polies'),
      b('Write -aient reliably with plural subjects and relative clauses', 'Accorder en -aient avec les sujets pluriels et les propositions relatives'),
    ],
    13,
    [
      card(
        b('The « nous » check & silent plural -aient', 'Le test « nous » et le pluriel muet -aient'),
        b(
          'In speech, **je partirai** and **je partirais** often sound identical, just like **il partait** and **ils partaient**.\n1) **Future `-rai` vs Conditional `-rais`**: replace **je** with **nous**:\n• *Nous partirons* (no **i**) → **je partirai** (future).\n• *Nous partirions* (with **i**) → **je partirais** (conditional: hypothesis, wish, polite request).\n2) **Singular `-ait` vs Plural `-aient`**: always trace the **subject** of the verb—even when an object pronoun sits right before it (*Les lettres qu’il recevait* → *il* = singular **-ait**; *Les clients qui attendaient* → *les clients* = plural **-aient**).',
          'À l’oral, **je partirai** et **je partirais** se prononcent souvent de la même façon, comme **il partait** et **ils partaient**.\n1) **Futur `-rai` vs Conditionnel `-rais`** : remplacez **je** par **nous** :\n• *Nous partirons* (sans **i**) → **je partirai** (futur).\n• *Nous partirions* (avec **i**) → **je partirais** (conditionnel : hypothèse, souhait, politesse).\n2) **Singulier `-ait` vs Pluriel `-aient`** : remontez toujours jusqu’au **sujet**, même s’il y a un pronom devant le verbe (*Les lettres qu’il recevait* → sujet *il* = **-ait** ; *Les clients qui attendaient* → sujet *les clients* = **-aient**).',
        ),
        {
          table: {
            head: [b('Cue', 'Indice'), b('Nous check', 'Test nous'), b('Correct spelling', 'Graphie')],
            rows: [
              ['Demain, je ___ (venir)', 'nous viendrons', 'je viendrai'],
              ['Si je pouvais, je ___ (venir)', 'nous viendrions', 'je viendrais'],
              ['J’___ (aimer) réserver', 'nous aimerions', 'j’aimerais'],
              ['Les trains ___ (arriver) à l’heure', 'sujet pluriel', 'ils arrivaient'],
            ],
          },
        },
      ),
      trap(
        b('Watch « si + imparfait » and « qui » subjects', 'Pièges de « si + imparfait » et du sujet « qui »'),
        b(
          'Never put **-rai/-rais** directly after conditional **si** (*Si j’aurais* is wrong! Write **Si j’avais**). And watch relative **qui**: check what **qui** replaces—*C’est moi qui décidais* vs *Ce sont eux qui décidaient* vs *Le film que nous regardions* (Wait: *les amis qu’il invitait* has subject *il*, NOT *les amis*!).',
          'Ne mettez jamais le conditionnel juste après **si** (*Si j’aurais* est incorrect : écrivez **Si j’avais**). Avec **qui**, regardez son antécédent : *Ce sont eux qui décidaient*. Attention en revanche à **que** : dans *les amis qu’il invitait*, le sujet reste *il* (singulier **-ait**) !',
        ),
      ),
      flash(
        b('Future vs conditional vs plural imparfait', 'Futur, conditionnel et pluriel'),
        [
          ['Je vous appellerai lundi.', b('I will call you Monday (nous appellerons -> -ai)', 'futur simple')],
          ['J’appellerais si j’avais son numéro.', b('I would call if I had his number (nous appellerions -> -ais)', 'conditionnel présent')],
          ['J’aimerais poser une question.', b('I would like to ask a question (polite -> -ais)', 'politesse au conditionnel')],
          ['Les invités discutaient au salon.', b('The guests were chatting (subject les invités -> -aient)', 'imparfait pluriel')],
          ['Les dossiers qu’elle corrigeait', b('The files she was correcting (subject elle -> -ait)', 'sujet singulier malgré COD pluriel')],
        ],
      ),
      conj(
        'aller',
        b('conditionnel présent', 'conditionnel présent'),
        [
          ['j’', 'irais'],
          ['tu', 'irais'],
          ['il / elle', 'irait'],
          ['nous', 'irions'],
          ['vous', 'iriez'],
          ['ils / elles', 'iraient'],
        ],
        {
          given: [0, 3],
          explain: b('The conditional keeps the future stem ir- plus imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient.', 'Le conditionnel unit le radical du futur ir- aux terminaisons de l’imparfait.'),
        },
      ),
      sort(
        b('Sort into Future (-rai), Conditional (-rais) or Plural (-aient).', 'Classez : Futur (-rai), Conditionnel (-rais) ou Pluriel (-aient).'),
        [b('Future -rai', 'Futur -rai'), b('Conditional -rais', 'Conditionnel -rais'), b('Plural -aient', 'Pluriel -aient')],
        [
          ['Dès demain, je contacter… la mairie.', 0],
          ['À ta place, je refuser… cette offre.', 1],
          ['Autrefois, les rues étaient calmes et sent… bon.', 2],
          ['Promis, je te rendr… ce livre samedi.', 0],
          ['Je souhaiter… modifier ma réservation.', 1],
          ['S’ils venaient, ils apporter… le dessert.', 2],
        ],
      ),
      gap(
        P.complete,
        'Si j’___ plus de temps, je ___ plus souvent, mais demain je ___ dès six heures.',
        [['avais'], ['voyagerais'], ['partirai']],
        {
          strict: true,
          choices: [
            ['avais', 'avait', 'aurais'],
            ['voyagerais', 'voyagerai', 'voyagerait'],
            ['partirai', 'partirais', 'partirait'],
          ],
          explain: b('Si j’avais (imparfait), je voyagerais (nous voyagerions -> -ais), demain je partirai (nous partirons -> -ai).', 'Si j’avais (imparfait), je voyagerais (conditionnel -> -ais), demain je partirai (futur -> -ai).'),
        },
      ),
      ord(
        P.order,
        'Autrefois, mes grands-parents cultivaient des légumes et les vendaient au marché.',
        {
          tr: b('In the past, my grandparents grew vegetables and sold them at the market.', 'Autrefois, mes grands-parents cultivaient des légumes et les vendaient au marché.'),
          extra: ['vendait'],
          explain: b('Both verbs share the plural subject mes grands-parents -> cultivaient, vendaient.', 'Les deux verbes ont le sujet pluriel mes grands-parents -> cultivaient et vendaient.'),
        },
      ),
      write(
        b('Past habits, a wish and a real plan', 'Habitudes passées, souhait et projet concret'),
        b('Write 4–6 sentences (45–80 words) contrasting what you used to do as a child (imparfait -ais/-aient), what you would do with a free week (conditional -rais), and what you will actually do next weekend (future -rai).', 'Écrivez 4 à 6 phrases (45–80 mots) pour opposer ce que vous faisiez enfant (imparfait -ais/-aient), ce que vous feriez avec une semaine libre (conditionnel -rais) et ce que vous ferez ce week-end (futur -rai).'),
        45,
        80,
        [
          b('Include at least one -ais and one plural -aient in the imparfait', 'Employer au moins un -ais et un -aient à l’imparfait'),
          b('Include a clear conditional -rais with si + imparfait', 'Employer un conditionnel en -rais après si + imparfait'),
          b('Close with a concrete future -rai plan', 'Conclure par un projet concret au futur en -rai'),
        ],
        'Quand j’étais enfant, mes cousins et moi jouions dehors et explorions la forêt pendant des heures. Si j’avais une semaine entièrement libre ce mois-ci, je partirais dans les Alpes et je prendrais le temps de lire au calme. En réalité, dès samedi matin, je rangerai mon appartement et j’irai rendre visite à mes parents.',
      ),
    ],
    [
      b('Test je …rai vs je …rais with nous: nous …rons -> -rai; nous …rions -> -rais.', 'Testez je …rai vs je …rais avec nous : nous …rons -> -rai ; nous …rions -> -rais.'),
      b('Never write conditional -rais directly after si: use si + imparfait.', 'Jamais de conditionnel juste après si : employez si + imparfait.'),
      b('Find the real subject before choosing -ait (singular) or -aient (plural).', 'Repérez le vrai sujet avant de choisir -ait (singulier) ou -aient (pluriel).'),
    ],
    [
      ['une hypothèse', b('a hypothesis / if-condition', 'supposition introduite par si')],
      ['un antécédent', b('an antecedent noun/pronoun', 'mot remplacé par qui ou que')],
      ['autrefois', b('formerly / in the past', 'dans le passé')],
      ['à ta place', b('if I were you', 'si j’étais toi')],
    ],
  ),
];

export default lessons;

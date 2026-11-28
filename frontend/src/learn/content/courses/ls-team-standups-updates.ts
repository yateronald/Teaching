import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Daily stand-ups and quick team briefings move fast in French workplaces. People volunteer with je m’occupe de, wrap up tasks with j’ai bouclé, flag bottlenecks with ça coince sur, and reorder deadlines in two sentences. Train yourself to track owners, blockers, and new priorities cleanly.',
    'Les points d’équipe et réunions rapides en français vont droit au but. Chacun se répartit les tâches avec je m’occupe de, clôture avec j’ai bouclé, signale un blocage avec ça coince sur et réorganise les échéances en deux phrases. Apprenez à suivre pilotes, blocages et priorités.',
  ),
  outcomes: [
    b('Track who owns each action item and whether it is done (bouclé) or pending (en attente)', 'Identifier qui porte chaque action et si elle est bouclée ou en attente'),
    b('Catch technical or client blockers quickly (ça coince, souci, prendre le relais)', 'Repérer vite les points bloquants et les passages de relais (ça coince, prendre le relais)'),
    b('Follow sudden reprioritisations (passer en priorité, repoussé à, mettre en pause)', 'Suivre les changements de priorité : passer en priorité, repoussé à, mettre en pause'),
    b('Deliver a crisp B1 stand-up update covering progress, blockers, and next steps', 'Formuler un point d’équipe B1 clair entre avancement, blocage et prochaine étape'),
  ],
};

const STANDUP_OWNERS: Doc = {
  look: 'page',
  title: b('Stand-up transcript – Monday 9:15 a.m.', 'Transcription – Point d’équipe du lundi'),
  text: 'Chef de projet : Bonjour à tous, on fait un tour rapide ! Léa, où en es-tu sur la plaquette client ?\nLéa : Alors, j’ai bouclé la mise en page vendredi ; je suis juste en attente de la validation de Marc pour lancer l’impression.\nChef de projet : Parfait. Et Karim, le devis pour Lyon ?\nKarim : Je m’en occupe cet après-midi, je devrais boucler ça avant dix-sept heures.',
};

const STANDUP_BLOCKER: Doc = {
  look: 'page',
  title: b('Stand-up transcript – Resolving a blocker', 'Transcription – Débloquer un dossier'),
  text: 'Camille : Petit point bloquant de mon côté sur la mise en ligne : le serveur de test répond mal depuis hier, donc je ne peux pas vérifier les formulaires.\nChef de projet : D’accord, qui peut débloquer ça ce matin ?\nThomas : Moi, je prends le relais avec l’équipe technique à dix heures ; je vous tiens informés sur le fil d’équipe avant midi.',
};

const BRIEFING_PRIORITY: Doc = {
  look: 'page',
  title: b('Briefing transcript – Shifted deadlines', 'Transcription – Réorganisation des priorités'),
  text: 'Directrice : Changement de programme pour la semaine : le client de Bordeaux avance son lancement à jeudi, donc son dossier passe en priorité absolue. En revanche, la refonte du site interne est repoussée à mardi prochain, et on met la newsletter en pause jusqu’à vendredi.',
};

const C = 'ls-team-standups-updates';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['team-standups-ownership-progress', 'points-equipe-taches-avancement'],
    b('Stand-up ownership & task status', 'Répartition des tâches et avancement'),
    b('Track who owns what task and whether work is completed, ongoing, or awaiting sign-off.', 'Repérer qui porte chaque tâche et distinguer ce qui est bouclé, en cours ou en attente.'),
    [
      b('Understand workplace status cues: bouclé, en cours, en attente de validation', 'Maîtriser les marqueurs d’avancement : bouclé, en cours, en attente de validation'),
      b('Recognise ownership verbs like je m’en occupe and je gère', 'Repérer la prise en charge avec je m’en occupe et je gère'),
      b('Summarise accurately who must act next in a rapid team check-in', 'Identifier qui doit agir ensuite dans un tour de table rapide'),
    ],
    13,
    [
      card(
        b('How French stand-ups report progress', 'Les marqueurs clés du point d’équipe'),
        b(
          'In a 10-minute morning stand-up (*le point du matin* / *le tour de table*), French colleagues rarely give long explanations. Listen for four core verbs/phrases: **j’ai bouclé** (I wrapped up / finished), **c’est en cours** (it’s in progress), **je suis en attente de** (I’m waiting on), and **je m’en occupe** (I’m taking care of it).',
          'Lors d’un point rapide de dix minutes (*le tour de table*), les collègues vont à l’essentiel. Repérez quatre repères : **j’ai bouclé** (j’ai terminé), **c’est en cours**, **je suis en attente de** (j’attends le retour de) et **je m’en occupe** (je prends le sujet en charge).',
        ),
        {
          ex: [
            ['J’ai bouclé le budget hier, il part en validation ce matin.', 'I wrapped up the budget yesterday; it’s going out for approval this morning.'],
            ['Pour le devis client, je m’en occupe juste après la réunion.', 'As for the client quote, I’ll handle it right after the meeting.'],
          ],
        },
      ),
      flash(
        b('Stand-up status phrases', 'Vocabulaire du suivi d’équipe'),
        [
          ['boucler un dossier', b('to wrap up / finish a file', 'terminer complètement une tâche')],
          ['en attente de validation', b('awaiting sign-off / approval', 'bloqué jusqu’au feu vert d’un responsable')],
          ['je m’en occupe', b('I’ll take care of it / I own it', 'je prends cette tâche en main')],
          ['en cours', b('in progress / underway', 'actuellement en train d’être fait')],
          ['faire un tour rapide', b('to do a quick round-table check-in', 'interroger brièvement chaque membre')],
        ],
      ),
      doc(
        STANDUP_OWNERS,
        b('Who has already finished the brochure layout, and what is still missing before printing?', 'Qui a déjà terminé la mise en page, et que manque-t-il avant d’imprimer ?'),
        [
          b('Léa finished the layout on Friday and is waiting for Marc’s approval.', 'Léa a bouclé la mise en page vendredi et attend la validation de Marc.'),
          b('Karim finished the brochure and sent it to the printer.', 'Karim a bouclé la plaquette et l’a envoyée à l’imprimeur.'),
          b('Léa will start the brochure layout after 5 p.m. today.', 'Léa commencera la mise en page aujourd’hui après 17 h.'),
          b('Marc is preparing the Lyon quote before validating anything.', 'Marc prépare le devis pour Lyon avant de répondre.'),
        ],
        {
          explain: b('Léa says: « j’ai bouclé la mise en page vendredi ; j’attends juste la validation de Marc ».', 'Léa a fini sa partie ; seule la validation de Marc manque encore.'),
        },
      ),
      mc(
        P.meaning,
        [
          'Elle a complètement terminé de rédiger le rapport.',
          'Elle vient tout juste de commencer le rapport.',
          'Elle a perdu le dossier du rapport.',
          'Elle délègue le rapport à un autre service.',
        ],
        {
          fr: 'Une collègue annonce : « J’ai bouclé le rapport trimestriel ! » Que veut-elle dire ?',
          explain: b('boucler in French workplace speech means “to finish / wrap up completely”.', 'En contexte professionnel, « boucler » signifie achever et fermer un dossier.'),
        },
      ),
      sort(
        b('Sort each update: Done / Wrapped up or In progress / Waiting?', 'Classez : terminé ou en cours / en attente ?'),
        [b('Done / Wrapped up', 'Terminé / Bouclé'), b('In progress / Waiting', 'En cours / En attente')],
        [
          ['J’ai bouclé les slides hier soir.', 0],
          ['Je m’en occupe cet après-midi.', 1],
          ['Le compte rendu est déjà envoyé.', 0],
          ['C’est en attente de validation.', 1],
          ['Le contrat est signé et classé.', 0],
          ['Je suis encore dessus ce matin.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['boucler une tâche', b('to finish a task cleanly', 'achever une tâche')],
          ['être en attente de', b('to be waiting on', 'attendre une réponse pour avancer')],
          ['se charger de', b('to take responsibility for', 'prendre en main une mission')],
          ['l’état d’avancement', b('current progress status', 'niveau de réalisation d’un projet')],
          ['faire un tour rapide', b('to run a quick round-table', 'passer brièvement la parole à chacun')],
        ],
      ),
      gap(
        P.complete,
        'J’ai ___ les slides ce matin, mais le budget reste encore en ___ de validation.',
        [['bouclé'], ['attente']],
        {
          choices: [
            ['bouclé', 'caché', 'refusé'],
            ['attente', 'avance', 'cuisine'],
          ],
          explain: b('bouclé = wrapped up; en attente de validation = awaiting sign-off.', 'Les diapositives sont bouclées, mais le budget demeure en attente de validation.'),
        },
      ),
      ord(
        P.order,
        'Je m’occupe du dossier client avant la réunion.',
        {
          tr: 'I’m taking care of the client file before the meeting.',
          extra: ['bouclé'],
          explain: b('Je m’occupe de + object + time phrase.', '« Je m’occupe de » précise le pilote avant l’échéance.'),
        },
      ),
    ],
    [
      b('j’ai bouclé = I wrapped up; je m’en occupe = I’ll handle it.', 'j’ai bouclé = j’ai fini ; je m’en occupe = je prends en charge.'),
      b('en attente de validation pinpoints whose approval blocks the next step.', 'en attente de validation désigne exactement de qui dépend la suite.'),
      b('Listen for exact handoff times (cet après-midi, avant 17 h) right after ownership claims.', 'Repérez l’échéance annoncée juste après la prise en charge.'),
    ],
    [
      ['boucler', b('to wrap up / finish', 'achever un travail')],
      ['je m’en occupe', b('I’m on it / I’ll handle it', 'je prends cela en charge')],
      ['en attente de', b('waiting on / pending', 'en attendant la validation de')],
      ['en cours', b('underway / in progress', 'en train d’être réalisé')],
      ['le tour de table', b('round-table check-in', 'prise de parole rapide de chacun')],
    ],
  ),

  lesson(
    C,
    2,
    ['team-standups-blockers-handoffs', 'points-equipe-blocages-relais'],
    b('Blockers, snags & team handoffs', 'Blocages techniques et passages de relais'),
    b('Spot bottlenecks early, interpret polite risk warnings, and volunteer to step in.', 'Repérer vite les blocages, comprendre les alertes polies et organiser un relais efficace.'),
    [
      b('Catch blocker cues: point bloquant, ça coince sur, souci technique', 'Identifier les signaux d’alerte : point bloquant, ça coince sur, souci technique'),
      b('Understand soft deadline warnings like on risque d’être un peu juste', 'Décoder les alertes polies comme on risque d’être un peu juste'),
      b('Volunteer or delegate smoothly with prendre le relais and débloquer', 'Prendre le relais ou débloquer une situation dans un échange rapide'),
    ],
    13,
    [
      card(
        b('Spotting blockers before deadlines slip', 'Repérer les blocages avant qu’il soit trop tard'),
        b(
          'In French teams, people often soften problems politely, so train your ear for key warning flags: **un point bloquant** (a blocker), **ça coince au niveau de…** (things are stuck around…), **un souci technique** (a technical snag), **on risque d’être juste** (we’re cutting it tight on time). The solution uses **débloquer** (unblock) and **prendre le relais** (step in / take over).',
          'En réunion, les collègues adoucissent souvent les problèmes : repérez bien **un point bloquant**, **ça coince au niveau de…**, **un souci technique** et **on risque d’être juste** (peu de marge de temps). La réponse s’appuie sur **débloquer** et **prendre le relais**.',
        ),
        {
          ex: [
            ['Ça coince au niveau de l’accès au serveur depuis hier.', 'It’s been stuck on server access since yesterday.'],
            ['Si tu es bloqué, je peux prendre le relais cet après-midi.', 'If you’re stuck, I can take over this afternoon.'],
          ],
        },
      ),
      flash(
        b('Blockers & handoffs vocabulary', 'Vocabulaire des blocages et relais'),
        [
          ['un point bloquant', b('a blocker / bottleneck', 'obstacle empêchant d’avancer')],
          ['ça coince sur…', b('it’s stuck / jamming on…', 'ça bloque sur un point précis')],
          ['prendre le relais', b('to take over / step in', 'remplacer un collègue sur une tâche')],
          ['débloquer', b('to unblock / resolve', 'lever l’obstacle qui freine')],
          ['donner un coup de main', b('to lend a hand', 'apporter une aide ponctuelle')],
        ],
      ),
      doc(
        STANDUP_BLOCKER,
        b('What is preventing Camille from testing the forms, and how will Thomas help?', 'Qu’est-ce qui bloque Camille sur les formulaires, et comment Thomas intervient-il ?'),
        [
          b('The test server has been responding poorly since yesterday; Thomas will take over with tech at 10 a.m. and update the chat before noon.', 'Le serveur de test répond mal depuis hier ; Thomas prend le relais avec la technique à 10 h et informe l’équipe avant midi.'),
          b('Camille forgot her login password; Thomas will build new forms from scratch.', 'Camille a oublié son mot de passe ; Thomas refait les formulaires seul.'),
          b('The launch happened yesterday; no technical check is needed before noon.', 'La mise en ligne a déjà eu lieu hier sans le moindre souci.'),
          b('Thomas asks Camille to wait until Friday before contacting the tech team.', 'Thomas conseille à Camille d’attendre vendredi avant d’agir.'),
        ],
        {
          explain: b('Camille flags the test server issue; Thomas says « je prends le relais avec l’équipe technique à dix heures ; je vous tiens informés… avant midi ».', 'Thomas intervient dès 10 h avec l’équipe technique et s’engage à faire un retour avant midi.'),
        },
      ),
      mc(
        P.best,
        [
          'Elle manque de temps pour tout finir et demande si quelqu’un peut reprendre les graphiques.',
          'Elle a déjà terminé les graphiques et cherche une autre tâche.',
          'Elle annonce que la réunion de midi est annulée.',
          'Elle refuse de partager le dossier avec son équipe.',
        ],
        {
          fr: 'En réunion, Claire dit : « Je vais être juste pour finir avant midi, est-ce que quelqu’un peut prendre le relais sur les graphiques ? » Que demande-t-elle ?',
          explain: b('être juste = run short on time; prendre le relais = take over part of the workload.', '« Être juste » signale un manque de marge ; elle cherche un collègue pour reprendre les graphiques.'),
        },
      ),
      dlg(
        b('Flagging a blocker in morning stand-up', 'Signaler un blocage au point du matin'),
        b('Respond cleanly when the project lead asks about your status.', 'Répondez clairement quand la cheffe de projet fait le tour de l’équipe.'),
        [['Cheffe de projet', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! De ton côté, tu arrives à avancer sur la maquette client ?', 'Hello! On your side, are you able to move forward on the client mockup?'],
          [1, {
            options: [
              'En fait ça coince sur les photos haute définition : le dossier partagé ne s’ouvre pas.',
              'Oui, j’ai pris une baguette pas trop cuite ce matin.',
              'Non, mon téléphone a commandé trois kilos de citrons.',
            ],
            explain: b('Flag the exact blocker briefly using « ça coince sur… ».', 'Nommez le blocage exact dès le début avec « ça coince sur… ».'),
          }],
          [0, 'Ah embêtant. Nadia a déjà les fichiers en local, elle peut te les renvoyer tout de suite ?', 'Ah annoying. Nadia already has the files locally, can she send them right away?'],
          [1, {
            options: [
              'Top, merci ! Avec ses fichiers, je débloque la maquette et je boucle ça avant seize heures.',
              'Laisse tomber, c’était juste en vacances.',
              'Non merci, tapez 3 pour un conseiller.',
            ],
            explain: b('Confirm how receiving the files unblocks the work and give a clear finish time.', 'Expliquez que cela débloque le dossier et donnez une heure de livraison.'),
          }],
        ],
      ),
      pairs(
        P.match,
        [
          ['un souci technique', b('a technical issue / glitch', 'problème informatique ou matériel')],
          ['prendre le relais', b('to step in and take over', 'reprendre la suite d’une tâche')],
          ['être juste niveau temps', b('to be tight on time', 'manquer de marge avant l’échéance')],
          ['débloquer un dossier', b('to resolve a bottleneck', 'lever ce qui empêchait d’avancer')],
          ['donner un coup de main', b('to help out briefly', 'prêter main-forte à un collègue')],
        ],
      ),
      gap(
        P.complete,
        'Comme le client n’a pas encore répondu, ça ___ sur la facture ; Nadia va prendre le ___ cet après-midi.',
        [['coince'], ['relais']],
        {
          choices: [
            ['coince', 'dort', 'chante'],
            ['relais', 'train', 'menu'],
          ],
          explain: b('ça coince = it’s stuck/stalled; prendre le relais = take over the follow-up.', '« Ça coince » signale l’arrêt et Nadia vient « prendre le relais ».'),
        },
      ),
      tip(
        b('Read French softening as a real warning', 'Décoder l’atténuation au bureau'),
        b(
          'When a French colleague says **« On risque d’être un peu juste »** or **« Il y a un petit souci sur l’export »**, don’t shrug it off! French workplace style often softens serious delays with *un peu* or *petit*. Treat it as an immediate cue to verify timelines or offer help.',
          'Quand un collègue dit **« On risque d’être un peu juste »** ou **« Il y a un petit souci »**, ne minimisez pas : en France, *un peu* ou *petit* sert souvent à annoncer poliment un vrai risque de retard.',
        ),
      ),
    ],
    [
      b('ça coince sur / un point bloquant pinpoint what stops progress.', 'ça coince sur et point bloquant nomment l’obstacle exact.'),
      b('prendre le relais = step in and take over a task from a colleague.', 'prendre le relais = reprendre une tâche en cours pour débloquer l’équipe.'),
      b('être un peu juste means running short on time—always clarify the deadline.', 'être un peu juste annonce un vrai risque sur le délai.'),
    ],
    [
      ['un point bloquant', b('a blocker / bottleneck', 'obstacle freinant le projet')],
      ['ça coince', b('it’s stuck / jammed', 'cela bloque quelque part')],
      ['prendre le relais', b('to take over / step in', 'prendre la suite d’un collègue')],
      ['débloquer', b('to unblock', 'résoudre le blocage')],
      ['être juste', b('to be tight on time', 'avoir très peu de marge')],
    ],
  ),

  lesson(
    C,
    3,
    ['team-standups-priorities-deadlines', 'points-equipe-priorites-echeances'],
    b('Shifted priorities & new deadlines', 'Changements de priorités et échéances'),
    b('Follow rapid reprioritisation cues: passer en priorité, repoussé à, and mettre en pause.', 'Suivre les arbitrages rapides : passer en priorité, repoussé à et mettre en pause.'),
    [
      b('Distinguish accelerated tasks (avancé, passe en priorité) from deferred ones (repoussé, en pause)', 'Distinguer urgences avancées et tâches repoussées ou mises en pause'),
      b('Track new deadline dates (date butoir, échéance) in quick briefings', 'Repérer les nouvelles échéances et dates butoirs en réunion rapide'),
      b('Write a structured B1 stand-up update combining status, blocker, and priority', 'Rédiger un point d’équipe B1 structuré : fait, blocage et priorité'),
    ],
    13,
    [
      card(
        b('How managers reshuffle priorities fast', 'Comprendre les arbitrages de priorité'),
        b(
          'In quick briefings, priorities flip in one sentence. Listen for **passer en priorité (absolue)** (become top priority), **avancer un lancement** (move a launch earlier), **repousser / décaler à…** (push back to…), **mettre en pause / de côté pour l’instant** (pause for now), and **la date butoir / l’échéance** (hard deadline).',
          'En point rapide, les priorités basculent en une phrase : **passer en priorité (absolue)**, **avancer un lancement**, **repousser / décaler à…**, **mettre en pause / de côté pour l’instant** et **la date butoir / l’échéance**.',
        ),
        {
          ex: [
            ['Le dossier de Lille passe en priorité, on repousse le reste à lundi.', 'The Lille file moves to top priority; we’re pushing the rest to Monday.'],
            ['On met ce projet en pause le temps de boucler l’audit.', 'We’re pausing this project while we wrap up the audit.'],
          ],
        },
      ),
      doc(
        BRIEFING_PRIORITY,
        b('According to the director, what moves up and what gets deferred?', 'D’après la directrice, qu’est-ce qui devient prioritaire et qu’est-ce qui est décalé ?'),
        [
          b('Bordeaux becomes top priority (Thursday); the internal site moves to next Tuesday and the newsletter pauses until Friday.', 'Bordeaux passe en priorité absolue (jeudi) ; le site interne est repoussé à mardi prochain et la newsletter en pause jusqu’à vendredi.'),
          b('The internal site becomes top priority for Thursday while Bordeaux is cancelled.', 'Le site interne devient prioritaire jeudi et Bordeaux est annulé.'),
          b('Only the newsletter launches on Thursday; Bordeaux waits until next Tuesday.', 'Seule la newsletter sort jeudi ; Bordeaux attend mardi prochain.'),
          b('All three projects are paused until next month.', 'Les trois dossiers sont mis en pause jusqu’au mois prochain.'),
        ],
        {
          explain: b('Bordeaux (« avance son lancement à jeudi ») -> top priority; site interne -> « repoussée à mardi prochain »; newsletter -> « en pause jusqu’à vendredi ».', 'Trois décisions claires : Bordeaux en priorité pour jeudi, site repoussé à mardi, newsletter en pause.'),
        },
      ),
      sort(
        b('Sort each decision: Urgent / Priority now or Deferred / Paused?', 'Classez : priorité immédiate ou reporté / en pause ?'),
        [b('Urgent / Priority now', 'Priorité immédiate'), b('Deferred / Paused', 'Reporté / En pause')],
        [
          ['Ce dossier passe en priorité absolue', 0],
          ['Repoussé à mardi prochain', 1],
          ['Le client avance l’échéance à jeudi', 0],
          ['On met la newsletter en pause', 1],
          ['À boucler avant ce soir', 0],
          ['On laisse cette piste de côté pour l’instant', 1],
        ],
      ),
      mc(
        P.best,
        [
          'On arrête temporairement cette idée pour concentrer le temps de l’équipe sur l’audit.',
          'On supprime l’audit pour lancer cette piste dès aujourd’hui.',
          'Tout le monde part en pause café pendant l’audit.',
          'Le projet est déjà bouclé et envoyé au client.',
        ],
        {
          fr: 'Le responsable conclut : « On laisse tomber cette piste pour l’instant, on se concentre sur l’audit. » Que décidez-vous ?',
          explain: b('laisser tomber pour l’instant = drop/shelve that option temporarily to focus on the audit.', 'On met de côté cette option pour consacrer toute l’attention à l’audit.'),
        },
      ),
      gap(
        P.complete,
        'L’échéance client étant avancée à jeudi, ce dossier passe en ___ et nous ___ l’audit interne à la semaine prochaine.',
        [['priorité'], ['repoussons']],
        {
          choices: [
            ['priorité', 'chanson', 'valise'],
            ['repoussons', 'signons', 'ouvrons'],
          ],
          explain: b('passer en priorité = become top priority; repousser à = push back to.', 'Le dossier client passe en priorité, et on repousse l’audit à la semaine suivante.'),
        },
      ),
      ord(
        P.order,
        'On met ce projet en pause jusqu’à vendredi prochain.',
        {
          tr: 'We are putting this project on pause until next Friday.',
          extra: ['bouclé'],
          explain: b('On met [projet] en pause + jusqu’à [échéance].', 'Structure claire : « On met » + projet + « en pause » + durée.'),
        },
      ),
      dlg(
        b('Wrapping up a five-minute priority check', 'Clôturer un point priorités de cinq minutes'),
        b('Confirm the updated deadlines with your manager before ending the call.', 'Validez les nouvelles échéances avec votre responsable avant de raccrocher.'),
        [['Directrice', 'f2'], ['Vous', 'm2']],
        [
          [0, 'On vient donc d’avancer la livraison de Lyon à mercredi matin. Est-ce que ça reste jouable avec ton équipe ?', 'So we just moved the Lyon delivery up to Wednesday morning. Is that still doable for your team?'],
          [1, {
            options: [
              'Oui, à condition de mettre le rapport mensuel en pause jusqu’à jeudi pour nous concentrer sur Lyon.',
              'Oui, les fraises pèsent cinq cent vingt grammes.',
              'Non, tapez étoile pour réécouter le message.',
            ],
            explain: b('Trade off cleanly: accept Wednesday by pausing a secondary deliverable.', 'Proposez un arbitrage réaliste en mettant une tâche secondaire en pause.'),
          }],
          [0, 'Parfait, on repousse le rapport à vendredi. Tu envoies un récapitulatif rapide sur le fil ?', 'Perfect, we push the report to Friday. Will you send a quick recap on the channel?'],
          [1, 'C’est noté, je poste le récapitulatif des priorités dans cinq minutes !', 'Noted, I’ll post the priority recap in five minutes!'],
        ],
      ),
      write(
        b('Write your B1 stand-up update', 'Rédigez votre point d’équipe B1'),
        b('Write 45–70 words for a Monday morning team stand-up: mention one task you have already wrapped up (bouclé), one blocker needing a colleague’s help (ça coince / en attente), and one shifted priority or deadline for the week.', 'Écrivez 45 à 70 mots pour un point d’équipe du lundi : indiquez une tâche déjà bouclée, un point bloquant ou une attente (ça coince / en attente), et un changement de priorité ou d’échéance pour la semaine.'),
        45,
        70,
        [
          b('Report one completed item with j’ai bouclé', 'Annoncer une tâche terminée avec j’ai bouclé'),
          b('Flag one concrete blocker or dependency clearly', 'Signaler clairement un blocage ou une attente'),
          b('Adjust or confirm a priority/deadline cleanly', 'Préciser une priorité ou une nouvelle échéance'),
        ],
        'Bonjour à tous ! J’ai bouclé les présentations clients vendredi comme prévu. En revanche, ça coince encore sur les derniers chiffres du budget : je suis en attente du tableau de Julie pour finaliser l’envoi. Comme le dossier de Nantes passe en priorité cette semaine, je propose de repousser la revue interne à vendredi matin.',
      ),
    ],
    [
      b('passer en priorité = become top priority; repousser à = push back to.', 'passer en priorité = devenir urgent ; repousser à = reporter à une date ultérieure.'),
      b('mettre en pause / laisser de côté pauses secondary tasks so urgent work finishes on time.', 'mettre en pause ou laisser de côté libère du temps pour l’urgence.'),
      b('Propose clear trade-offs (oui, à condition de repousser…) when an echéance moves earlier.', 'Proposez un arbitrage clair dès qu’une date butoir est avancée.'),
    ],
    [
      ['passer en priorité', b('to move to top priority', 'devenir la tâche urgente')],
      ['repousser à', b('to push back to', 'reporter à plus tard')],
      ['mettre en pause', b('to put on hold', 'suspendre temporairement')],
      ['la date butoir', b('hard deadline', 'date limite impérative')],
      ['l’échéance', b('due date / deadline', 'terme fixé pour livrer')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At A2 level on the 2026 TEF Reading exam, everyday documents turn interactive: multi-message SMS threads where plans shift twice, polite refusals disguised behind compliments, Postes Canada and Colissimo parcel pickup alerts, bank security SMS, and school snow-day messages. This course trains you to follow the final decision, spot implied "no" answers, and obey service deadlines.',
    'Au niveau A2 du TEF Compréhension écrite 2026, les textes courts deviennent numériques et interactifs : fils de SMS où l’heure et le lieu changent deux fois, refus polis cachés sous des compliments, avis de colis Postes Canada ou Colissimo, alertes bancaires et messages d’école. Ce cours vous apprend à retenir la décision finale, comprendre les refus indirects et respecter les délais.',
  ),
  outcomes: [
    b('Track final times, places, and last-minute changes across multi-turn SMS threads', 'Suivre l’heure finale, le lieu retenu et les reports dans un fil de SMS ou de discussion'),
    b('Decode polite French refusals and hesitations ("une prochaine fois", "ça va être juste")', 'Décoder les refus polis et hésitations (« une prochaine fois », « ça va être juste »)'),
    b('Extract pickup locations, PIN codes, and return deadlines from delivery alerts', 'Repérer point relais, code de retrait et date limite de retour dans les avis de colis'),
    b('Interpret bank security alerts, school closures, and workplace IT notices accurately', 'Comprendre alertes bancaires, annulations de bus scolaires et notes informatiques sans erreur'),
  ],
};

const DOC_SMS_CAFE: Doc = {
  look: 'sms',
  title: b('SMS - Marc & Chloé', 'SMS - Marc & Chloé'),
  text: 'Marc (17 h 10) : Salut ! On se retrouve toujours à 18 h au Café du Coin ?\nChloé (17 h 18) : Désolée, mon train a 30 min de retard. On décale plutôt à 18 h 45 ?\nMarc (17 h 22) : Pas de souci, mais le café ferme à 19 h. Passe directement chez moi à la place !\nChloé (17 h 25) : Top, ça marche ! J’apporte des croissants pour demain matin.',
};

const DOC_CHAT_TENNIS: Doc = {
  look: 'sms',
  title: b('Groupe WhatsApp - Équipe Tennis', 'Groupe WhatsApp - Équipe Tennis'),
  text: 'Inès : Bonjour à tous ! Le terrain extérieur 4 est réservé pour samedi à 10 h.\nThéo : Attention, la météo annonce de grosses averses samedi matin...\nInès : Bien vu Théo ! Je viens de déplacer notre réservation au court couvert n° 2, toujours à 10 h.',
};

const DOC_SMS_REFUS_NADIA: Doc = {
  look: 'sms',
  title: b('Message de Nadia à Julie', 'Message de Nadia à Julie'),
  text: 'Salut Julie ! Merci mille fois pour ton invitation au cinéma vendredi soir. C’est super sympa d’avoir pensé à moi, mais mes parents arrivent justement de Montréal ce jour-là et je reste dîner avec eux. On se remet ça la semaine prochaine sans faute !',
};

const DOC_SMS_WORK_ERIC: Doc = {
  look: 'sms',
  title: b('Messagerie interne - Sébastien à Éric', 'Messagerie interne - Sébastien à Éric'),
  text: 'Bonjour Éric, j’ai bien regardé ta proposition pour le dossier Nord. Sur le principe, ton plan est très bon, toutefois mon emploi du temps est déjà complet jusqu’au 20 du mois. Vois plutôt avec Claire si elle peut te dépanner cette semaine.',
};

const DOC_ALERT_POSTES_CA: Doc = {
  look: 'sms',
  title: b('Postes Canada - Avis de livraison', 'Postes Canada - Avis de livraison'),
  text: 'INFO COLIS #CA-4920 : Nous n’avons pas pu livrer votre colis aujourd’hui (destinataire absent).\nIl sera disponible dès demain à 10 h au comptoir postal Jean-Coutu, 450 rue Sherbrooke.\nPièce d’identité officielle avec photo exigée. Colis conservé 15 jours avant renvoi.',
};

const DOC_ALERT_COLISSIMO: Doc = {
  look: 'sms',
  title: b('La Poste / Colissimo - Point relais', 'La Poste / Colissimo - Point relais'),
  text: 'Votre colis n° 8K412 est arrivé au point relais « Tabac de la Gare » (ouvert jusqu’à 19 h 30).\nPour le retirer, présentez le code PIN 8419 ainsi qu’une pièce d’identité.\nAttention : sans retrait sous 7 jours calendaires, le colis repartira à l’expéditeur.',
};

const DOC_ALERT_DENTISTE: Doc = {
  look: 'sms',
  title: b('Clinique dentaire Plateau - Rappel SMS', 'Clinique dentaire Plateau - Rappel SMS'),
  text: 'Rappel : votre rendez-vous avec le Dr Gagnon est prévu demain à 14 h 15.\nRépondez OUI par SMS pour confirmer, ou appelez le 514-555-0192 pour reporter.\nFrais de 40 $ facturés pour toute annulation à moins de 24 heures.',
};

const DOC_ALERT_BANQUE: Doc = {
  look: 'sms',
  title: b('Banque Nationale - Alerte sécurité', 'Banque Nationale - Alerte sécurité'),
  text: 'ALERTE SÉCURITÉ : Un paiement par carte de 240,00 $ vient d’être effectué chez ÉlectroPlus.\nSi vous êtes à l’origine de cet achat, ignorez ce message.\nSinon, appelez immédiatement le numéro inscrit au dos de votre carte bancaire.',
};

const DOC_ALERT_ECOLE: Doc = {
  look: 'sms',
  title: b('École primaire Saint-Jean - Info parents', 'École primaire Saint-Jean - Info parents'),
  text: 'INFO MÉTÉO (6 h 45) : En raison du verglas sur les routes secondaires, tous les autobus scolaires sont annulés ce matin.\nToutefois, l’école reste ouverte aux heures habituelles pour accueillir les élèves accompagnés par leurs parents.',
};

const DOC_EMAIL_IT: Doc = {
  look: 'email',
  title: b('Courriel interne - Service informatique', 'Courriel interne - Service informatique'),
  text: 'Objet : Maintenance serveur vendredi soir\n\nBonjour à toute l’équipe,\nUne mise à jour du serveur aura lieu vendredi de 20 h à 22 h. L’accès aux dossiers partagés sera coupé pendant deux heures.\nMerci d’enregistrer votre travail et de fermer votre session avant de quitter le bureau à 19 h 45.',
};

const C = 'tef26-ce-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-03-l1-sms-plan-changes', 'tef26-ce-03-l1-sms-changements-programme'],
    b('SMS threads & last-minute changes', 'Fils de SMS et changements de programme'),
    b('Follow multi-message chats accurately so you always catch the final time, place, and agreement.', 'Suivre un fil de messages numériques pour retenir l’heure finale, le bon lieu et l’accord final.'),
    [
      b('Track plan updates chronologically from the first message to the last', 'Suivre l’évolution d’un rendez-vous du premier au dernier message'),
      b('Recognise key shift words: finalement, plutôt, décaler, à la place, reporter', 'Repérer les mots de modification : finalement, plutôt, décaler, à la place, reporter'),
      b('Understand common French texting shorthand (rdv, dispo, bcp, ça marche)', 'Comprendre les abréviations courantes des SMS (rdv, dispo, bcp, ça marche)'),
    ],
    12,
    [
      exam(
        b('How TEF A2 tests SMS and group chats', 'Les SMS et fils de discussion au TEF A2'),
        b(
          'TEF A2 items love showing a **3- or 4-message thread**. The trap is always the **first proposal**! Someone suggests 18:00 at a café, a second person delays it, and the third message moves it somewhere else. Always read to the **last message** and lock in the **final** time and place.',
          'Au TEF A2, les questions présentent souvent un **échange de 3 ou 4 messages**. Le piège vient toujours de la **première proposition** ! Quelqu’un propose 18 h au café, l’autre décale l’heure, et le dernier message change le lieu. Lisez toujours jusqu’au **tout dernier message**.',
        ),
      ),
      card(
        b('Common SMS shorthand & pivot words', 'Abréviations SMS et mots pivots'),
        b(
          'Everyday Francophone messages mix casual abbreviations with clear pivot words that change plans:',
          'Les messages du quotidien mélangent abréviations familières et mots clés qui modifient le programme :',
        ),
        {
          ex: [
            ['On décale notre rdv à 18 h 45 ?', b('Can we push our appointment to 6:45 p.m.?', 'On repousse notre rendez-vous à 18 h 45 ?')],
            ['Finalement, on se retrouve plutôt chez moi.', b('In the end, let’s meet at my place instead.', 'Au final, on change pour chez moi.')],
            ['Désolé pour le contretemps, je suis dispo demain.', b('Sorry for the setback, I’m free tomorrow.', 'Désolé pour le souci, je suis disponible demain.')],
          ],
        },
      ),
      flash(
        b('Plan-change & messaging vocabulary', 'Vocabulaire des SMS et reports'),
        [
          ['avoir un empêchement', b('to have something come up / be unable to make it', 'ne pas pouvoir venir à cause d’un imprévu')],
          ['décaler / reporter à', b('to push back / reschedule to', 'changer pour une heure ou un jour plus tard')],
          ['finalement', b('in the end / after all', 'en fin de compte, après changement')],
          ['plutôt / à la place', b('instead / rather', 'en remplacement du choix précédent')],
          ['ça marche !', b('sounds good / deal!', 'd’accord, c’est entendu')],
          ['je te tiens au courant', b('I’ll keep you posted', 'je te préviens dès que j’ai des nouvelles')],
        ],
      ),
      doc(
        DOC_SMS_CAFE,
        b('Where and when do Marc and Chloé finally meet?', 'Où et quand Marc et Chloé se retrouvent-ils finalement ?'),
        [
          b('At Marc’s place around 6:45 p.m.', 'Chez Marc vers 18 h 45.'),
          b('At Café du Coin at 6:00 p.m.', 'Au Café du Coin à 18 h 00.'),
          b('At Café du Coin at 6:45 p.m.', 'Au Café du Coin à 18 h 45.'),
          b('At the train station tomorrow morning.', 'À la gare demain matin.'),
        ],
        {
          explain: b('6:00 p.m. and the café are both cancelled: Chloé delays to 18:45, and Marc moves the place to his home ("chez moi").', '18 h 00 et le café sont annulés : Chloé décale à 18 h 45 et Marc propose chez lui à la place.'),
        },
      ),
      doc(
        DOC_CHAT_TENNIS,
        b('Where will the tennis group play on Saturday morning?', 'Où l’équipe de tennis va-t-elle jouer samedi matin ?'),
        [
          b('On indoor court number 2 at 10 a.m.', 'Sur le court couvert numéro 2 à 10 h.'),
          b('On outdoor court number 4 at 10 a.m.', 'Sur le terrain extérieur numéro 4 à 10 h.'),
          b('Match cancelled until Sunday afternoon.', 'Le match est annulé jusqu’à dimanche après-midi.'),
          b('On indoor court number 4 at 11 a.m.', 'Sur le court couvert numéro 4 à 11 h.'),
        ],
        {
          explain: b('Because rain is forecast, Inès moves the booking from outdoor court 4 to indoor court 2, keeping 10 a.m.', 'À cause de la pluie prévue, Inès transfère la réservation sur le court couvert n° 2, toujours à 10 h.'),
        },
      ),
      sort(
        b('Sort each chat line into Confirms / Agrees or Changes / Delays.', 'Classez chaque message : Confirme / Accepte ou Modifie / Retarde.'),
        [b('Confirms / Agrees', 'Confirme / Accepte'), b('Changes / Delays', 'Modifie / Retarde')],
        [
          ['Top, ça marche pour moi !', 0],
          ['On décale à 18 h 45 ?', 1],
          ['Parfait, rendez-vous à l’heure prévue.', 0],
          ['J’ai un empêchement de dernière minute.', 1],
          ['Passe directement chez moi à la place.', 1],
          ['C’est noté, je serai là à 10 h.', 0],
        ],
      ),
      pairs(
        P.match,
        [
          ['rdv (rendez-vous)', b('appointment / meet-up', 'rencontre fixée')],
          ['dispo (disponible)', b('free / available', 'libre à ce moment-là')],
          ['un contretemps', b('an unexpected hitch / delay', 'imprévu qui retarde')],
          ['décaler', b('to shift the time', 'changer l’heure d’un rendez-vous')],
          ['bcp (beaucoup)', b('a lot / very much', 'en grande quantité')],
        ],
      ),
      gap(
        P.completeText,
        'Désolée, j’ai eu un ___ au travail. Est-ce qu’on peut ___ le dîner à 20 h et se voir ___ près du métro ?',
        [['empêchement'], ['décaler'], ['plutôt']],
        {
          choices: [
            ['empêchement', 'croissant', 'terrain'],
            ['décaler', 'confirmer', 'prendre'],
            ['plutôt', 'jamais', 'hier'],
          ],
          explain: b('Un empêchement (an unforeseen conflict), décaler (push back), plutôt (instead).', 'On a un empêchement, on décale l’heure et on change plutôt de lieu.'),
        },
      ),
      ord(
        P.order,
        'On peut reporter notre rendez-vous à jeudi matin ?',
        {
          tr: b('Can we postpone our meeting to Thursday morning?', 'On peut reporter notre rendez-vous à jeudi matin ?'),
          extra: ['hier'],
          explain: b('Conversational yes/no question order: On peut + infinitive + object + new day.', 'Structure orale de SMS : On peut reporter + objet + nouvelle date + ?'),
        },
      ),
      mc(
        P.read,
        [
          b('At the cinema entrance at 8:30 p.m.', 'Devant le cinéma à 20 h 30.'),
          b('At the pizzeria at 7:00 p.m.', 'À la pizzeria à 19 h 00.'),
          b('At the pizzeria at 8:30 p.m.', 'À la pizzeria à 20 h 30.'),
          b('Tonight’s outing is cancelled.', 'La sortie de ce soir est annulée.'),
        ],
        {
          fr: 'Fil SMS : « Paul : On dîne à la pizzeria à 19 h ? / Nadia : Je finis le travail à 20 h. On saute le dîner et on se retrouve directement devant le cinéma à 20 h 30 ? / Paul : Parfait ! » Où et quand se retrouvent-ils ?',
          explain: b('Dinner at 7 p.m. is skipped ("on saute le dîner"); the agreed final plan is 8:30 p.m. outside the cinema.', 'Ils suppriment le dîner et fixent le rendez-vous final à 20 h 30 devant le cinéma.'),
        },
      ),
      conj(
        'venir',
        b('Present tense (coming / arriving in chats)', 'Présent (venir à un rendez-vous)'),
        [
          ['je', 'viens'],
          ['tu', 'viens'],
          ['il / elle', 'vient'],
          ['nous', 'venons'],
          ['vous', 'venez'],
          ['ils / elles', 'viennent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the double -nn- in "ils viennent" vs single -n- in "nous venons".', 'Attention au double n dans « ils / elles viennent » face à « nous venons ».'),
        },
      ),
    ],
    [
      b('In chat threads, always read to the very last message: earlier times and places are often replaced.', 'Dans un fil de SMS, lisez jusqu’au dernier message : heure et lieu initiaux changent souvent.'),
      b('Pivot markers like "finalement", "plutôt", "à la place", and "décaler" signal the real final decision.', 'Les mots « finalement », « plutôt », « à la place » et « décaler » annoncent la vraie décision.'),
      b('Know quick SMS abbreviations: rdv = rendez-vous, dispo = disponible, bcp = beaucoup.', 'Reconnaissez les abréviations courantes : rdv, dispo, bcp.'),
      b('Cross out cancelled proposals mentally as soon as a reply rejects or modifies them.', 'Écartez immédiatement la première proposition dès qu’elle est modifiée dans la réponse.'),
    ],
    [
      ['décaler', b('to move / push back a time', 'changer l’heure ou la date')],
      ['un empêchement', b('an unexpected obstacle', 'contrainte qui empêche de venir')],
      ['plutôt', b('instead / rather', 'de préférence à la place')],
      ['ça marche', b('that works / agreed', 'c’est d’accord')],
      ['un court couvert', b('an indoor tennis court', 'terrain protégé de la pluie')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-03-l2-polite-refusals-implicit', 'tef26-ce-03-l2-refus-polis-et-sous-entendus'],
    b('Polite refusals & implied meanings', 'Refus polis et sous-entendus'),
    b('Recognise when a warm, polite French message actually means "no", "not now", or "ask someone else".', 'Reconnaître quand un message aimable signifie en réalité « non », « pas maintenant » ou « voyez ailleurs ».'),
    [
      b('Spot the pivot word ("mais", "toutefois") separating politeness from the refusal', 'Repérer le pivot (« mais », « toutefois ») entre formule polie et refus réel'),
      b('Decode polite deferral phrases ("une prochaine fois", "je ne te promets rien")', 'Comprendre les formules d’évitement (« une prochaine fois », « je ne te promets rien »)'),
      b('Distinguish firm acceptance from polite rejection in friend and work messages', 'Distinguer accord ferme et refus poli entre amis ou collègues'),
    ],
    12,
    [
      trap(
        b('The French polite "no" trap', 'Le piège du « non » poli à la française'),
        b(
          'In Francophone messages, people rarely write a blunt "Non". Instead, they start warmly (**C’est super sympa**, **Ton idée est excellente**) and put the real refusal after **mais**, **seulement**, or **toutefois**! Phrases like **Une prochaine fois !**, **Ça va être compliqué**, or **Mon agenda est complet** mean **NO** for the proposed event.',
          'Dans les messages francophones, on écrit rarement un « Non » sec. On commence par complimenter (**C’est super sympa**, **Ton idée est très bonne**), puis le vrai refus arrive après **mais**, **seulement** ou **toutefois** ! « **Une prochaine fois !** », « **Ça va être compliqué** » ou « **Mon agenda est complet** » veulent dire **NON** pour l’événement proposé.',
        ),
      ),
      tip(
        b('The "Before MAIS vs After MAIS" rule', 'La règle Avant MAIS / Après MAIS'),
        b(
          'When reading any invitation reply or work request on the TEF:\n• **Before mais / toutefois**: social warmth and thanks (distractor bait!).\n• **After mais / toutefois**: the real constraint (**mes parents arrivent**, **je suis de garde**, **mon agenda est plein**), meaning the sender **will not** join or help right now.',
          'Face à une réponse d’invitation ou de collègue au TEF :\n• **Avant mais / toutefois** : politesse et remerciements (souvent un piège !).\n• **Après mais / toutefois** : la vraie contrainte (**mes parents arrivent**, **je suis de garde**, **mon agenda est complet**), donc la personne **ne viendra pas** cette fois.',
        ),
      ),
      flash(
        b('Polite refusals & indirect replies', 'Formules de refus poli et réponses indirectes'),
        [
          ['une prochaine fois', b('another time (means no this time)', 'refus poli pour cette occasion')],
          ['ça va être juste / compliqué', b('it will be tight / tricky (likely no)', 'difficile de venir ou d’accepter')],
          ['je suis déjà pris(e)', b('I already have plans', 'je ne suis pas libre à ce moment')],
          ['je ne te promets rien', b('I can’t promise anything (uncertain)', 'je ne suis pas sûr de pouvoir')],
          ['on se remet ça', b('let’s reschedule for another time', 'on verra une autre fois')],
          ['vois plutôt avec…', b('check with someone else instead', 'je ne peux pas, demande à un collègue')],
        ],
      ),
      doc(
        DOC_SMS_REFUS_NADIA,
        b('Will Nadia go to the cinema with Julie this Friday?', 'Nadia ira-t-elle au cinéma avec Julie ce vendredi ?'),
        [
          b('No, because her parents are arriving from Montréal that day.', 'Non, car ses parents arrivent de Montréal ce jour-là.'),
          b('Yes, after having dinner quickly with her parents.', 'Oui, après avoir dîné vite avec ses parents.'),
          b('Yes, and she is bringing her parents to the movie.', 'Oui, et elle emmène ses parents au cinéma.'),
          b('No, because she dislikes cinema.', 'Non, car elle n’aime pas aller au cinéma.'),
        ],
        {
          explain: b('After "mais", Nadia explains her parents arrive Friday and she is staying for dinner with them. "On se remet ça la semaine prochaine" declines this Friday.', 'Après « mais », Nadia explique qu’elle dîne avec ses parents vendredi : « on se remet ça » confirme le refus pour ce vendredi.'),
        },
      ),
      doc(
        DOC_SMS_WORK_ERIC,
        b('What is Sébastien really telling his colleague Éric?', 'Que dit concrètement Sébastien à son collègue Éric ?'),
        [
          b('He cannot help this week and suggests asking Claire instead.', 'Il ne peut pas l’aider cette semaine et lui conseille de demander à Claire.'),
          b('He dislikes Éric’s proposal for the North file.', 'Il trouve le projet de dossier Nord mauvais.'),
          b('He will complete the North file with Éric before the 20th.', 'Il va terminer le dossier Nord avec Éric avant le 20.'),
          b('Claire asked Sébastien to forward the message.', 'Claire a demandé à Sébastien d’envoyer ce message.'),
        ],
        {
          explain: b('Sébastien praises the idea ("Sur le principe...") then refuses via "toutefois" (fully booked until the 20th) and redirects Éric to Claire.', 'Sébastien complimente l’idée puis refuse après « toutefois » (agenda complet jusqu’au 20) et oriente vers Claire.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('He probably cannot attend the restaurant dinner.', 'Il ne pourra probablement pas venir au restaurant.'),
          b('He guarantees he will arrive early.', 'Il garantit qu’il arrivera en avance.'),
          b('He thinks the restaurant food is too salty.', 'Il trouve la cuisine du restaurant trop chère.'),
          b('He has already paid for everyone.', 'Il a déjà réservé pour tout le groupe.'),
        ],
        {
          fr: 'Réponse SMS : « Salut ! Merci pour l’invit au resto ce soir, mais je termine tard et ça va être vraiment juste pour moi. Ne m’attendez pas pour commander ! » Que signifie ce message ?',
          explain: b('"Ça va être vraiment juste" + "Ne m’attendez pas" signals he will likely miss dinner.', '« Ça va être juste » et « Ne m’attendez pas » montrent qu’il ne pourra probablement pas venir.'),
        },
      ),
      gap(
        P.completeText,
        'C’est vraiment ___ de ta part de m’inviter, mais ___ je travaille tard vendredi soir. On ___ ça le mois prochain !',
        [['gentil'], ['malheureusement'], ['remet']],
        {
          choices: [
            ['gentil', 'complet', 'juste'],
            ['malheureusement', 'volontiers', 'facilement'],
            ['remet', 'débute', 'paie'],
          ],
          explain: b('C’est gentil (kind) + mais malheureusement (unfortunately) + on remet ça (we’ll reschedule).', 'Formule type du refus poli : C’est gentil, mais malheureusement…, on remet ça !'),
        },
      ),
      sort(
        b('Sort each reply into Clear acceptance or Polite refusal / uncertainty.', 'Classez chaque réponse : Accord clair ou Refus poli / Hésitation.'),
        [b('Clear acceptance', 'Accord clair'), b('Polite refusal / uncertainty', 'Refus poli / Hésitation')],
        [
          ['Avec grand plaisir, compte sur moi !', 0],
          ['Une prochaine fois avec plaisir !', 1],
          ['Je serai là à 19 h sans faute.', 0],
          ['Mon agenda est complet jusqu’au 20.', 1],
          ['Super idée, j’apporte le dessert.', 0],
          ['Ça va être compliqué cette semaine.', 1],
        ],
      ),
      ord(
        P.order,
        'C’est très gentil, mais je suis déjà pris samedi.',
        {
          tr: b('That’s very kind, but I’m already busy on Saturday.', 'C’est très gentil, mais je suis déjà pris samedi.'),
          extra: ['toujours'],
          explain: b('Polite opening (C’est très gentil,) + mais + refusal (je suis déjà pris samedi).', 'Compliment initial + mais + excuse claire (déjà pris).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Une prochaine fois', b('Not this time (polite no)', 'Pas cette fois-ci')],
          ['Ça va être juste', b('I might not make it in time', 'Je risque de ne pas pouvoir')],
          ['Je te tiens au jus', b('I will update you later (informal)', 'Je te donne des nouvelles plus tard')],
          ['Sans faute', b('Definitely / without fail', 'Avec certitude')],
          ['Compte sur moi', b('Count me in / I accept', 'J’accepte volontiers')],
        ],
      ),
      dict(
        'Merci pour l’invitation, mais je ne suis pas disponible ce week-end.',
        {
          voice: 'f',
          hint: b('Watch "invitation" and "disponible".', 'Attention à « invitation » et « disponible ».'),
        },
      ),
    ],
    [
      b('In French polite refusals, ignore the warm opening compliment and read closely after "mais / toutefois".', 'Dans un refus poli, ne vous fiez pas au compliment du début : lisez attentivement après « mais / toutefois ».'),
      b('"Une prochaine fois" and "on se remet ça" politely decline the current invitation.', '« Une prochaine fois » et « on se remet ça » déclinent poliment l’invitation actuelle.'),
      b('"Vois plutôt avec..." is a polite refusal redirecting a colleague to someone else.', '« Vois plutôt avec… » signifie que la personne refuse et renvoie vers un collègue.'),
      b('"Compte sur moi" and "avec grand plaisir (ce soir)" show true acceptance, unlike "une prochaine fois".', '« Compte sur moi » confirme l’accord, contrairement à « une prochaine fois ».'),
    ],
    [
      ['dépanner quelqu’un', b('to help someone out temporarily', 'aider ponctuellement un collègue ou ami')],
      ['être pris(e)', b('to be busy / booked', 'avoir déjà un autre engagement')],
      ['sur le principe', b('in theory / in principle', 'en théorie, avant les contraintes pratiques')],
      ['se remettre ça', b('to do it another time', 'reporter une sortie à plus tard')],
      ['toutefois', b('however / nevertheless', 'cependant, mais')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-03-l3-delivery-service-alerts', 'tef26-ce-03-l3-alertes-colis-et-messages-service'],
    b('Delivery alerts & appointment SMS', 'Avis de colis et rappels de rendez-vous'),
    b('Read Postes Canada, Colissimo, and clinic reminder SMS accurately under exam timing.', 'Lire vite avis de livraison Postes Canada ou Colissimo et rappels médicaux sous contrainte de temps.'),
    [
      b('Identify why a parcel was not delivered and where to pick it up', 'Repérer pourquoi un colis n’a pas été livré et où aller le chercher'),
      b('Check required items for pickup (PIN code, photo ID, proxy letter) and storage days', 'Vérifier les pièces exigées (code PIN, pièce d’identité, procuration) et le délai de garde'),
      b('Avoid cancellation fees on medical appointment SMS reminders', 'Éviter les frais d’annulation indiqués dans les rappels SMS de clinique'),
    ],
    13,
    [
      exam(
        b('Reading service alerts fast: Action vs Consequence', 'Lire vite les messages de service : Action et Conséquence'),
        b(
          'Automated alerts from **Postes Canada**, **La Poste / Colissimo**, or a **clinic** always contain three facts: **1) What happened or is planned**, **2) What YOU must do or bring**, and **3) The deadline / penalty** if you miss it. Expect 40-45 seconds per alert.',
          'Les alertes automatisées (**Postes Canada**, **Colissimo**, **cliniques**) contiennent toujours trois informations : **1) la situation**, **2) ce que VOUS devez faire ou apporter**, **3) la date limite ou la pénalité** en cas d’oubli.',
        ),
      ),
      doc(
        DOC_ALERT_POSTES_CA,
        b('When and where can the recipient pick up parcel #CA-4920?', 'Quand et où le destinataire peut-il récupérer le colis #CA-4920 ?'),
        [
          b('Starting tomorrow at 10 a.m. at the Jean-Coutu postal counter, with photo ID', 'Dès demain à 10 h au comptoir Jean-Coutu, avec une pièce d’identité avec photo'),
          b('Right away today at the same address without any ID', 'Aujourd’hui même à la même adresse sans pièce d’identité'),
          b('Within 30 days at the sender’s warehouse', 'Sous 30 jours à l’entrepôt de l’expéditeur'),
          b('The driver will try home delivery again tomorrow morning', 'Le livreur repassera automatiquement à domicile demain matin'),
        ],
        {
          timer: 40,
          explain: b('Available starting tomorrow ("dès demain") at 10 a.m. at 450 rue Sherbrooke, held 15 days, official photo ID required.', 'Disponible dès demain à 10 h au comptoir Jean-Coutu, avec pièce d’identité avec photo, gardé 15 jours.'),
        },
      ),
      doc(
        DOC_ALERT_COLISSIMO,
        b('What happens if the customer waits 10 days before going to "Tabac de la Gare"?', 'Que se passe-t-il si le client attend 10 jours avant d’aller au « Tabac de la Gare » ?'),
        [
          b('The parcel will already have been sent back to the sender.', 'Le colis aura déjà été renvoyé à l’expéditeur.'),
          b('The shop charges a late storage fee after 7 days.', 'Le magasin facture des frais de garde après 7 jours.'),
          b('He can still collect it using only the PIN code 8419.', 'Il pourra encore le retirer avec le seul code PIN 8419.'),
          b('It stays available for 15 working days.', 'Le colis reste disponible 15 jours ouvrables.'),
        ],
        {
          timer: 40,
          explain: b('"Sans retrait sous 7 jours calendaires, le colis repartira à l’expéditeur." After 10 days it is already sent back!', 'Au bout de 7 jours calendaires sans retrait, le colis repart à l’expéditeur.'),
        },
      ),
      doc(
        DOC_ALERT_DENTISTE,
        b('A patient cannot make tomorrow’s 2:15 p.m. dentist visit and wants to reschedule without paying 40 $. What should she do?', 'Une patiente ne peut pas venir demain à 14 h 15 et veut reporter sans payer 40 $. Que doit-elle faire ?'),
        [
          b('Call 514-555-0192 at least 24 hours before the appointment.', 'Appeler le 514-555-0192 au moins 24 heures avant le rendez-vous.'),
          b('Reply OUI by SMS and skip the visit tomorrow.', 'Répondre OUI par SMS puis ne pas venir demain.'),
          b('Wait until tomorrow morning and send an email.', 'Attendre demain matin et envoyer un courriel.'),
          b('Nothing, the clinic automatically cancels unconfirmed visits for free.', 'Rien, la clinique annule gratuitement les rendez-vous non confirmés.'),
        ],
        {
          timer: 45,
          explain: b('To reschedule ("pour reporter") she must call 514-555-0192, and doing so more than 24 h ahead avoids the 40 $ fee.', 'Il faut appeler le 514-555-0192 pour reporter, et prévenir au moins 24 h à l’avance pour éviter les 40 $.'),
        },
      ),
      dlg(
        b('Calling pickup-point customer support', 'Appeler le service client d’un point relais'),
        b('Your sister is away and asks you to pick up her Colissimo parcel (DOC_ALERT_COLISSIMO). You verify the rules with support.', 'Votre sœur est absente et vous demande de retirer son colis. Vous vérifiez les conditions au téléphone.'),
        [['Vous', 'm'], ['Conseiller', 'f']],
        [
          [0, 'Bonjour madame, ma sœur a reçu un avis pour un colis au Tabac de la Gare. Puis-je le retirer pour elle ?', 'Hello madam, my sister got an alert for a parcel at Tabac de la Gare. Can I pick it up for her?'],
          [1, 'Oui, c’est possible si vous avez le code PIN 8419 et une procuration signée par votre sœur.', 'Yes, it is possible if you have PIN code 8419 and a signed authorization from your sister.'],
          [0, {
            options: [
              'D’accord ! Dois-je aussi présenter ma propre pièce d’identité et la sienne au comptoir ?',
              'Parfait, donc une simple photo du colis suffit sans pièce d’identité ?',
              'Et j’ai bien trente jours pour passer le chercher ?',
            ],
            explain: b('When collecting for someone else with a proxy letter ("procuration"), both IDs and the PIN code are standard.', 'Pour retirer un colis avec procuration, il faut présenter les pièces d’identité ainsi que le code de retrait.'),
          }],
          [1, 'Exactement : sa pièce d’identité, la vôtre, la procuration et le code PIN, le tout sous 7 jours.', 'Exactly: her ID, yours, the proxy letter, and the PIN code, all within 7 days.'],
        ],
        true,
      ),
      dict(
        'Votre colis est disponible au point relais pendant sept jours.',
        {
          voice: 'm',
          hint: b('Watch "point relais" and "sept jours".', 'Attention à « point relais » et « sept jours ».'),
        },
      ),
      gap(
        P.completeText,
        'Votre commande est arrivée au ___ . Présentez votre pièce d’___ ; sinon le colis sera renvoyé à l’___ dans 7 jours.',
        [['point relais'], ['identité'], ['expéditeur']],
        {
          choices: [
            ['point relais', 'dentiste', 'verglas'],
            ['identité', 'absence', 'annulation'],
            ['expéditeur', 'client', 'horaire'],
          ],
          explain: b('Point relais (pickup shop), pièce d’identité (ID), expéditeur (sender).', 'Retrait au point relais avec pièce d’identité, sinon renvoi à l’expéditeur.'),
        },
      ),
      sort(
        b('Sort each delivery alert phrase into Action needed or Deadline / Consequence.', 'Classez : Démarche exigée ou Délai / Conséquence.'),
        [b('Action needed', 'Démarche exigée'), b('Deadline / Consequence', 'Délai / Conséquence')],
        [
          ['Présenter le code PIN 8419', 0],
          ['Renvoi à l’expéditeur sous 7 jours', 1],
          ['Apporter une pièce d’identité avec photo', 0],
          ['Frais de 40 $ si moins de 24 h', 1],
          ['Répondre OUI pour confirmer', 0],
          ['Colis conservé 15 jours maximum', 1],
        ],
      ),
      ord(
        P.order,
        'Sans retrait avant vendredi, le colis sera renvoyé à l’expéditeur.',
        {
          tr: b('Without pickup before Friday, the parcel will be sent back to the sender.', 'Sans retrait avant vendredi, le colis sera renvoyé à l’expéditeur.'),
          extra: ['gratuitement'],
          explain: b('Condition (Sans retrait avant vendredi,) + passive future (le colis sera renvoyé) + à l’expéditeur.', 'Condition initiale + futur passif + destinataire du renvoi.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un point relais', b('partner pickup shop', 'commerce qui garde les colis')],
          ['un avis de passage', b('missed-delivery slip', 'papier laissé quand on est absent')],
          ['le code de retrait', b('pickup PIN code', 'numéro secret pour retirer un colis')],
          ['retour à l’expéditeur', b('return to sender', 'renvoi du colis au vendeur')],
          ['une procuration', b('written authorization for someone else', 'lettre autorisant un proche à retirer')],
        ],
      ),
      say(
        'Bonjour, puis-je retirer le colis de ma sœur avec une procuration signée ?',
        b('Hello, may I pick up my sister’s parcel with a signed authorization?', 'Bonjour, puis-je retirer le colis de ma sœur avec une procuration signée ?'),
        { tip: b('Pronounce "puis-je" smoothly as one crisp syllable before "retirer".', 'Enchaînez « puis-je » avec fluidité avant « retirer ».') },
      ),
    ],
    [
      b('Delivery SMS always answer: Why missed? Where is it now? What ID/PIN to bring? How many days before return?', 'Un SMS de livraison répond à 4 questions : pourquoi absent ? où retirer ? quel justificatif/PIN ? quel délai avant renvoi ?'),
      b('Distinguish 7 "jours calendaires" (every day counts, including weekends) from "jours ouvrables" (business days).', 'Distinguez « jours calendaires » (tous les jours comptent) et « jours ouvrables » (hors week-end/fériés).'),
      b('In medical reminders, check how to confirm (SMS) vs how to cancel/move (phone call) and the penalty cutoff (24 h).', 'Dans les rappels médicaux, notez comment confirmer (SMS) ou annuler (appel) et le délai sans frais (24 h).'),
      b('A "procuration" lets a friend or relative collect a parcel on your behalf with both IDs.', 'Une « procuration » permet à un proche de retirer un colis à votre place avec les pièces d’identité.'),
    ],
    [
      ['un point relais', b('a parcel pickup shop', 'commerce partenaire recevant les colis')],
      ['l’expéditeur (m.)', b('the sender', 'personne ou entreprise qui envoie le colis')],
      ['le destinataire', b('the recipient', 'personne qui doit recevoir le colis')],
      ['une procuration', b('written proxy authorization', 'autorisation écrite pour un tiers')],
      ['reporter un rendez-vous', b('to reschedule an appointment', 'déplacer à une autre date')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-03-l4-bank-school-work-alerts', 'tef26-ce-03-l4-alertes-banque-ecole-travail'],
    b('Bank alerts, school snow days & IT notices', 'Alertes bancaires, école et informatique'),
    b('Interpret conditional bank fraud texts, weather school alerts, and workplace IT maintenance notices.', 'Lire vite les SMS de sécurité bancaire, messages d’école en hiver et avis informatiques internes.'),
    [
      b('Follow "Si vous êtes à l’origine… / Sinon…" branches in bank security alerts', 'Distinguir les cas « Si vous êtes à l’origine… / Sinon… » dans les alertes bancaires'),
      b('Catch partial closures in school weather SMS ("bus annulés, mais école ouverte")', 'Repérer les fermetures partielles (« autobus annulés, mais école ouverte »)'),
      b('Extract exact cutoff times and actions from workplace IT maintenance emails', 'Identifier heures de coupure et consignes dans un courriel informatique'),
    ],
    13,
    [
      card(
        b('Conditional logic in security & emergency alerts', 'La logique conditionnelle dans les alertes'),
        b(
          'Service and security messages use **si… sinon…** and **toutefois** to split readers into two groups:\n• **Bank SMS**: *Si vous êtes à l’origine de l’achat* (you made it -> do nothing) vs *Sinon* (fraud -> call immediately!).\n• **School alert**: *Autobus annulés, toutefois l’école reste ouverte* (bus cancelled, school STILL open if parents drive).\n• **IT notice**: *Sauvegardez avant 19 h 45* (save before maintenance locks the server).',
          'Les alertes de sécurité et de service utilisent **si… sinon…** et **toutefois** pour séparer deux cas :\n• **SMS bancaire** : *Si vous êtes à l’origine de l’achat* (c’est vous -> ne rien faire) contre *Sinon* (fraude -> appeler vite !).\n• **Alerte école** : *Autobus annulés, toutefois l’école reste ouverte* (pas de bus, mais cours maintenus si les parents déposent l’enfant).\n• **Note informatique** : *Enregistrez avant 19 h 45* (avant la coupure serveur).',
        ),
      ),
      flash(
        b('Bank, school & IT alert vocabulary', 'Vocabulaire des alertes banque, école et bureau'),
        [
          ['être à l’origine de', b('to have authorized / initiated (a purchase)', 'avoir effectué soi-même l’opération')],
          ['un code à usage unique', b('a one-time passcode (OTP)', 'code valable pour une seule connexion')],
          ['enregistrer un document', b('to save a file', 'sauvegarder son travail sur ordinateur')],
          ['une mise à jour', b('a software / system update', 'actualisation technique du serveur')],
          ['le verglas', b('black ice / freezing rain', 'glace très glissante sur la route')],
          ['déposer un élève', b('to drop off a student', 'conduire son enfant à l’école')],
        ],
      ),
      doc(
        DOC_ALERT_BANQUE,
        b('You did NOT buy anything at ÉlectroPlus today. What must you do according to the bank SMS?', 'Vous n’avez RIEN acheté chez ÉlectroPlus aujourd’hui. Que devez-vous faire selon ce SMS ?'),
        [
          b('Call the phone number printed on the back of your bank card right away.', 'Appeler tout de suite le numéro inscrit au dos de votre carte bancaire.'),
          b('Ignore the message because the payment will cancel itself.', 'Ignorer le message car le paiement s’annulera seul.'),
          b('Go directly to ÉlectroPlus tomorrow morning.', 'Aller directement chez ÉlectroPlus demain matin.'),
          b('Reply to the SMS with your secret PIN code.', 'Répondre au SMS en écrivant votre code secret.'),
        ],
        {
          timer: 40,
          explain: b('Because you did NOT make the purchase, you fall under "Sinon" -> call the number on the back of your card immediately.', 'Comme vous n’êtes pas à l’origine de l’achat (« Sinon »), il faut appeler immédiatement le numéro au dos de la carte.'),
        },
      ),
      doc(
        DOC_ALERT_ECOLE,
        b('Are classes taking place at Saint-Jean primary school this morning?', 'Les cours ont-ils lieu à l’école primaire Saint-Jean ce matin ?'),
        [
          b('Yes, for children whose parents bring them to school', 'Oui, pour les élèves que leurs parents accompagnent à l’école'),
          b('No, the school building is completely closed due to freezing rain', 'Non, l’école est totalement fermée à cause du verglas'),
          b('Yes, and school buses are running one hour late', 'Oui, et les autobus scolaires passent avec une heure de retard'),
          b('Only afternoon classes are cancelled', 'Seuls les cours de l’après-midi sont annulés'),
        ],
        {
          timer: 45,
          explain: b('School buses are cancelled ("annulés"), yet ("Toutefois") the school stays open for students dropped off by parents.', 'Les autobus sont annulés, mais l’école reste ouverte pour les élèves accompagnés par leurs parents.'),
        },
      ),
      doc(
        DOC_EMAIL_IT,
        b('By what time must employees save their work and log out on Friday?', 'À quelle heure au plus tard les employés doivent-ils enregistrer et fermer leur session vendredi ?'),
        [
          b('By 7:45 p.m.', 'Avant 19 h 45.'),
          b('At 10:00 p.m.', 'À 22 h 00.'),
          b('At 8:00 a.m. Monday.', 'Lundi à 8 h 00.'),
          b('Only after the server restarts.', 'Seulement après le redémarrage du serveur.'),
        ],
        {
          timer: 45,
          explain: b('The update starts at 20:00, and staff are asked to save and log off before leaving at 19:45 ("avant de quitter le bureau à 19 h 45").', 'La coupure a lieu de 20 h à 22 h ; il faut enregistrer et fermer sa session avant 19 h 45.'),
        },
      ),
      mc(
        P.read,
        [
          b('Do nothing, because you authorized that purchase yourself.', 'Ne rien faire, car vous avez vous-même effectué cet achat.'),
          b('Call the fraud line immediately to block your card.', 'Appeler tout de suite pour bloquer votre carte.'),
          b('Reply OUI to authorize the store.', 'Répondre OUI pour valider le magasin.'),
          b('Delete your bank account.', 'Fermer votre compte bancaire.'),
        ],
        {
          fr: 'Vous venez d’acheter un manteau de 240 $ chez ÉlectroPlus et vous recevez DOC_ALERT_BANQUE. Que faites-vous ?',
          explain: b('"Si vous êtes à l’origine de cet achat, ignorez ce message." Since you made the purchase, no action is needed.', 'Comme vous êtes à l’origine de l’achat, le message dit explicitement d’ignorer le SMS.'),
        },
      ),
      dict(
        'Enregistrez tous vos documents avant la mise à jour de ce soir.',
        {
          voice: 'f2',
          hint: b('Watch "Enregistrez" (-ez ending) and "mise à jour".', 'Attention à « Enregistrez » et « mise à jour ».'),
        },
      ),
      gap(
        P.completeText,
        'Si vous êtes à l’___ de cette opération, ___ ce SMS. Sinon, appelez le service inscrit au ___ de votre carte.',
        [['origine'], ['ignorez'], ['dos']],
        {
          choices: [
            ['origine', 'école', 'alerte'],
            ['ignorez', 'déposez', 'fermez'],
            ['dos', 'bas', 'milieu'],
          ],
          explain: b('À l’origine de (responsible for), ignorez (ignore), au dos de la carte (on the back of the card).', 'Si vous êtes à l’origine -> ignorez ; sinon -> numéro au dos de la carte.'),
        },
      ),
      ord(
        P.order,
        'Les autobus ne circulent pas, mais l’école reste ouverte.',
        {
          tr: b('The buses are not running, yet the school remains open.', 'Les autobus ne circulent pas, mais l’école reste ouverte.'),
          extra: ['fermée'],
          explain: b('First fact (Les autobus ne circulent pas,) + contrast (mais) + second fact (l’école reste ouverte.).', 'Premier fait négatif + mais + maintien de l’ouverture.'),
        },
      ),
      conj(
        'recevoir',
        b('Present tense (receiving alerts and emails)', 'Présent (recevoir une alerte ou un message)'),
        [
          ['je', 'reçois'],
          ['tu', 'reçois'],
          ['il / elle', 'reçoit'],
          ['nous', 'recevons'],
          ['vous', 'recevez'],
          ['ils / elles', 'reçoivent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the cedilla ç before o (je reçois, il reçoit) and no ç before e (nous recevons, ils reçoivent).', 'Cédille ç devant o (je reçois, il reçoit), mais c simple devant e (nous recevons, ils reçoivent).'),
        },
      ),
      trap(
        b('Never confuse "si vous êtes à l’origine" with "sinon"', 'Ne confondez jamais « si vous êtes à l’origine » et « sinon »'),
        b(
          'In French security SMS, **si vous êtes à l’origine de…** means *if YOU made this transaction*. Learners sometimes misread it as "if this is an error" and pick the wrong action! Always read both branches side by side.',
          'Dans les SMS bancaires, **si vous êtes à l’origine de…** signifie *si c’est bien VOUS qui avez payé*. Ne le lisez pas à l’envers : comparez toujours les deux phrases (« Si… ignorez » / « Sinon… appelez »).',
        ),
      ),
    ],
    [
      b('In bank alerts: "Si vous êtes à l’origine…" = ignore; "Sinon…" = call the card back number.', 'Dans les alertes bancaires : « Si vous êtes à l’origine… » = ignorer ; « Sinon… » = appeler le numéro au dos de la carte.'),
      b('In winter school alerts, check whether ONLY transport is cancelled or the entire school is shut.', 'Dans les alertes météo scolaires, vérifiez si seuls les bus sont annulés ou si l’école ferme aussi.'),
      b('In IT maintenance notices, note the cutoff time to save work ("avant 19 h 45") and downtime window.', 'Dans les avis informatiques, notez l’heure limite pour sauvegarder avant la coupure serveur.'),
      b('Legitimate bank SMS send you to the number on your card back, never asking for your PIN by reply.', 'Un vrai SMS bancaire renvoie au numéro au dos de la carte, jamais à un envoi de code secret par SMS.'),
    ],
    [
      ['être à l’origine de', b('to have initiated / made (a payment)', 'avoir fait soi-même une action')],
      ['le verglas', b('black ice on roads', 'fine couche de glace très glissante')],
      ['une mise à jour', b('a system update', 'actualisation d’un programme ou serveur')],
      ['fermer sa session', b('to log out of one’s computer', 'se déconnecter de son poste')],
      ['le dos (d’une carte)', b('the back (of a card)', 'face arrière de la carte')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-03-l5-devoir-note-tef', 'tef26-ce-03-l5-devoir-note-tef'],
    b('Graded TEF Assignment: SMS & Alerts', 'Devoir noté type TEF : SMS et alertes'),
    b('Pass a timed TEF A2 assessment across carpool chats, polite refusals, Chronopost, Hydro-Québec, library SMS, and a multi-turn capstone thread.', 'Réussir un devoir noté chronométré type TEF sur covoiturage, refus polis, Chronopost, coupure électrique, bibliothèque et fil de discussion complet.'),
    [
      b('Solve 8 timed A2 digital reading questions in 40-45 seconds each', 'Résoudre 8 questions chronométrées de niveau A2 en 40 à 45 secondes'),
      b('Spot indirect refusals, cutoff deadlines, and rescheduled hours accurately', 'Repérer refus polis, heures limites et modifications d’horaire sans erreur'),
      b('Reconstruct the final agreed plan in a 5-turn family group chat capstone', 'Retrouver le programme final exact dans un fil familial en 5 messages'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: SMS, Chats & Delivery Alerts', 'Devoir noté type TEF : SMS, discussions et alertes'),
        b(
          '**TEF A2 Assignment Rules**: Keep your focus on **final decisions**, **implied refusals**, and **exact deadlines**. Remember the real 2026 TEF CE rule: **zero penalty for guessing**, so confirm every clue and answer every item!',
          '**Consignes du devoir TEF A2** : concentrez-vous sur les **décisions finales**, les **refus polis** et les **délais exacts**. Rappel du TEF CE 2026 : **aucun point négatif**, ne laissez aucune question sans réponse !',
        ),
      ),
      doc(
        {
          look: 'sms',
          title: b('Covoiturage Montréal - Québec', 'Covoiturage Montréal - Québec'),
          text: 'Alex (19 h 05) : Départ demain à 8 h devant le métro Radisson.\nSam (19 h 12) : Salut Alex, je peux prendre deux grandes valises ?\nAlex (19 h 20) : Mon coffre est petit, un seul sac souple par personne ! Et finalement on part à 8 h 15 pour éviter les bouchons du matin.',
        },
        b('When does the carpool leave tomorrow, and what luggage can Sam bring?', 'À quelle heure part le covoiturage demain et quel bagage Sam peut-il prendre ?'),
        [
          b('At 8:15 a.m. with one soft bag only', 'À 8 h 15 avec un seul sac souple'),
          b('At 8:00 a.m. with two large suitcases', 'À 8 h 00 avec deux grandes valises'),
          b('At 8:15 a.m. with two soft bags', 'À 8 h 15 avec deux sacs souples'),
          b('At 8:00 a.m. with one soft bag only', 'À 8 h 00 avec un seul sac souple'),
        ],
        {
          timer: 40,
          explain: b('Alex changes departure to 8:15 a.m. ("finalement on part à 8 h 15") and limits luggage to one soft bag per person.', 'Le départ passe finalement à 8 h 15 et le coffre n’accepte qu’un seul sac souple par personne.'),
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('SMS de Lucas à Paul', 'SMS de Lucas à Paul'),
          text: 'Salut Paul ! Merci encore de me proposer ton deuxième billet pour le concert de samedi. C’est super généreux, malheureusement je suis de garde à l’hôpital toute la soirée. Propose ma place à Samir, il adore ce groupe !',
        },
        b('What will Lucas do on Saturday evening?', 'Que fera Lucas samedi soir ?'),
        [
          b('He will work a shift at the hospital instead of going to the concert.', 'Il travaillera à l’hôpital au lieu d’aller au concert.'),
          b('He will go to the concert together with Paul and Samir.', 'Il ira au concert avec Paul et Samir.'),
          b('He is asking Paul to buy him a third ticket.', 'Il demande à Paul d’acheter un troisième billet.'),
          b('He dislikes the band playing on Saturday.', 'Il n’aime pas le groupe qui joue samedi.'),
        ],
        {
          timer: 40,
          explain: b('"Malheureusement je suis de garde à l’hôpital" is a polite refusal; Lucas suggests giving his ticket to Samir.', '« Malheureusement je suis de garde à l’hôpital » explique son refus et il conseille d’offrir sa place à Samir.'),
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('Chronopost - Suivi de livraison', 'Chronopost - Suivi de livraison'),
          text: 'Votre colis sera livré aujourd’hui entre 13 h et 15 h.\nAbsent ? Vous pouvez choisir un nouveau créneau de livraison avant 11 h via votre lien de suivi.\nPassé ce délai, le colis sera automatiquement déposé au bureau de poste demain matin.',
        },
        b('It is already 11:30 a.m. and the customer is not home today. What happens next?', 'Il est déjà 11 h 30 et le client n’est pas chez lui aujourd’hui. Que va-t-il se passer ?'),
        [
          b('The parcel will be dropped off at the post office tomorrow morning.', 'Le colis sera déposé au bureau de poste demain matin.'),
          b('He can still change today’s delivery slot online at 11:30 a.m.', 'Il peut encore changer le créneau d’aujourd’hui à 11 h 30.'),
          b('The driver will return the parcel to the sender tonight.', 'Le livreur renverra le colis à l’expéditeur dès ce soir.'),
          b('The parcel is left in front of the building door at 1 p.m.', 'Le colis sera laissé devant la porte de l’immeuble à 13 h.'),
        ],
        {
          timer: 40,
          explain: b('The cutoff to reschedule was 11:00 a.m. At 11:30 ("passé ce délai"), the parcel goes to the post office tomorrow morning.', 'La limite pour modifier le créneau était 11 h. Passé ce délai, le colis part au bureau de poste demain matin.'),
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('Info Réseau Électricité - Avis de coupure', 'Info Réseau Électricité - Avis de coupure'),
          text: 'TRAVAUX PROGRAMMÉS : Dans votre rue, l’électricité sera coupée mardi 12 novembre entre 8 h 30 et 11 h 30 pour remplacer un poteau.\nPensez à débrancher vos ordinateurs et appareils électroniques sensibles avant 8 h 15.',
        },
        b('What precaution should residents take before Tuesday 8:15 a.m.?', 'Quelle précaution les habitants doivent-ils prendre avant mardi 8 h 15 ?'),
        [
          b('Unplug computers and sensitive electronics', 'Débrancher ordinateurs et appareils électroniques sensibles'),
          b('Leave all lights switched on during the repair', 'Laisser toutes les lumières allumées pendant les travaux'),
          b('Move their cars off the street until 5 p.m.', 'Déplacer leur voiture jusqu’à 17 h'),
          b('Call the utility company to confirm the outage', 'Appeler la compagnie pour confirmer la coupure'),
        ],
        {
          timer: 45,
          explain: b('"Pensez à débrancher vos ordinateurs et appareils électroniques sensibles avant 8 h 15."', 'L’avis conseille de débrancher ordinateurs et appareils sensibles avant 8 h 15.'),
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('Bibliothèque municipale - Alerte SMS', 'Bibliothèque municipale - Alerte SMS'),
          text: 'Bonne nouvelle : le roman réservé « L’Énigme du Nord » vient d’arriver à l’accueil.\nVous avez jusqu’au lundi 19 mai inclus pour venir l’emprunter avec votre carte d’abonné.\nPassé cette date, le livre ira au lecteur suivant.',
        },
        b('Can the reader pick up the reserved book on Monday May 19?', 'Le lecteur peut-il encore emprunter son livre réservé le lundi 19 mai ?'),
        [
          b('Yes, May 19 is included as the final day to borrow it with a library card.', 'Oui, le 19 mai inclus reste le dernier jour pour l’emprunter avec sa carte.'),
          b('No, the reservation expires on Sunday May 18.', 'Non, la réservation s’arrête le dimanche 18 mai.'),
          b('Yes, and anyone can borrow it without a card.', 'Oui, et n’importe qui peut le prendre sans carte d’abonné.'),
          b('No, the book has already gone to the next reader.', 'Non, le livre a déjà été donné au lecteur suivant.'),
        ],
        {
          timer: 40,
          explain: b('"Jusqu’au lundi 19 mai inclus" confirms May 19 is still valid; after that date it goes to the next reader.', '« Jusqu’au lundi 19 mai inclus » signifie que la journée du 19 mai compte encore.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Garderie Les Poussins - Message urgent aux parents', 'Garderie Les Poussins - Message urgent aux parents'),
          text: 'Objet : Changement de date - Réunion de rentrée\n\nChers parents,\nLa réunion d’information prévue mardi soir est avancée au lundi 7 septembre à 18 h, dans la grande salle au rez-de-chaussée.\nMerci de confirmer votre présence par retour de message avant dimanche midi.',
        },
        b('What changed about the daycare parents’ meeting?', 'Qu’est-ce qui a changé pour la réunion des parents de la garderie ?'),
        [
          b('It moved one day earlier, to Monday September 7 at 6 p.m.', 'Elle a été avancée d’un jour, au lundi 7 septembre à 18 h.'),
          b('It was postponed from Monday to Tuesday evening.', 'Elle a été repoussée de lundi à mardi soir.'),
          b('It is cancelled and replaced by an email summary.', 'Elle est annulée et remplacée par un résumé écrit.'),
          b('Parents do not need to reply beforehand.', 'Les parents n’ont pas besoin de confirmer avant.'),
        ],
        {
          timer: 45,
          explain: b('"Avancée au lundi 7 septembre" means moved earlier from Tuesday to Monday; confirmation is requested before Sunday noon.', '« Avancée » veut dire déplacée plus tôt (de mardi à lundi), avec confirmation demandée avant dimanche midi.'),
        },
      ),
      gap(
        P.completeText,
        'Impossible de changer votre ___ de livraison après 11 h. Votre livre reste réservé jusqu’au 19 mai ___ . La réunion étant ___ à lundi, merci de répondre par ___ de courriel.',
        [['créneau'], ['inclus'], ['avancée'], ['retour']],
        {
          choices: [
            ['créneau', 'sac', 'poteau'],
            ['inclus', 'annulé', 'sensible'],
            ['avancée', 'débranchée', 'empruntée'],
            ['retour', 'coffre', 'bouchon'],
          ],
          explain: b('Créneau (time slot), inclus (included), avancée (moved earlier), par retour de courriel (by return email).', 'Créneau de livraison, 19 mai inclus, réunion avancée, réponse par retour de courriel.'),
        },
      ),
      ord(
        P.order,
        'Merci de confirmer votre présence avant demain midi.',
        {
          tr: b('Please confirm your attendance before tomorrow noon.', 'Merci de confirmer votre présence avant demain midi.'),
          extra: ['hier'],
          explain: b('Polite email/SMS request: Merci de + infinitive + object + deadline.', 'Formule courante d’avis : Merci de confirmer + objet + échéance.'),
        },
      ),
      conj(
        'répondre',
        b('Present tense (replying to SMS and alerts)', 'Présent (répondre à un SMS ou un message)'),
        [
          ['je', 'réponds'],
          ['tu', 'réponds'],
          ['il / elle', 'répond'],
          ['nous', 'répondons'],
          ['vous', 'répondez'],
          ['ils / elles', 'répondent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice there is no -t in 3rd person singular: "il répond" (ends in -d).', 'Pas de -t à la 3e personne du singulier : « il / elle répond » se termine par -d.'),
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('Capstone: Fil familial - Anniversaire de Mamie', 'Synthèse : Fil familial - Anniversaire de Mamie'),
          text: 'Claire : On fête les 80 ans de Mamie samedi 15 à 19 h au restaurant « Le Vieux Port » ?\nKarim : Samedi je finis à 19 h 30... Et dimanche midi à 12 h 30 ?\nClaire : Va pour dimanche 12 h 30 ! Par contre, « Le Vieux Port » ne sert que du poisson et Mamie y est allergique.\nLéa : Bien vu ! J’ai réservé au bistrot « Chez Marcel » pour dimanche 12 h 30. J’apporte le gâteau au chocolat.\nKarim : Parfait ! Je m’occupe des fleurs et j’arrive à 12 h 15.',
        },
        b('Capstone check: What is the FINAL agreed arrangement for Grandmother’s birthday?', 'Synthèse : quel est le programme FINAL validé pour l’anniversaire de Mamie ?'),
        [
          b('Sunday at 12:30 p.m. at "Chez Marcel", with Léa bringing the chocolate cake and Karim the flowers.', 'Dimanche à 12 h 30 « Chez Marcel » ; Léa apporte le gâteau au chocolat et Karim les fleurs.'),
          b('Saturday at 7:00 p.m. at "Le Vieux Port" with a chocolate cake.', 'Samedi à 19 h au « Vieux Port » avec un gâteau au chocolat.'),
          b('Sunday at 12:30 p.m. at "Le Vieux Port" with Karim bringing the cake.', 'Dimanche à 12 h 30 au « Vieux Port » et Karim apporte le gâteau.'),
          b('Sunday at 7:30 p.m. at "Chez Marcel" with no dessert planned.', 'Dimanche à 19 h 30 « Chez Marcel » sans dessert prévu.'),
        ],
        {
          timer: 55,
          explain: b('Saturday 19:00 shifted to Sunday 12:30; "Le Vieux Port" was dropped due to fish allergy; Léa booked "Chez Marcel" and brings the cake; Karim brings flowers!', 'Samedi 19 h passe à dimanche 12 h 30 ; « Le Vieux Port » est écarté (allergie) au profit de « Chez Marcel » ; Léa apporte le gâteau et Karim les fleurs.'),
        },
      ),
    ],
    [
      b('Track every change across multi-message threads: time, location, and who brings what.', 'Suivez chaque modification d’un fil à l’autre : heure, lieu et répartition des rôles.'),
      b('Check whether an event is "avancée" (moved earlier) or "reportée" (pushed later).', 'Vérifiez si une date est « avancée » (plus tôt) ou « reportée » (plus tard).'),
      b('Note cutoff deadlines carefully: "avant 11 h", "jusqu’au 19 mai inclus", "avant dimanche midi".', 'Repérez les échéances exactes : « avant 11 h », « jusqu’au 19 mai inclus », « avant dimanche midi ».'),
      b('In polite refusals, look past compliments for constraints like "de garde à l’hôpital" or "déjà pris".', 'Dans les refus polis, repérez l’obstacle réel (« de garde à l’hôpital », « déjà pris ») après les compliments.'),
    ],
    [
      ['un créneau (horaire)', b('a time slot / delivery window', 'plage horaire proposée')],
      ['être de garde', b('to be on call / on night shift', 'assurer le service médical de nuit ou week-end')],
      ['avancé (rendez-vous)', b('moved earlier', 'déplacé à une date plus proche')],
      ['débrancher', b('to unplug (an appliance)', 'retirer la prise électrique')],
      ['par retour de message', b('by replying promptly to the message', 'en répondant directement à ce message')],
    ],
  ),
];

export default lessons;

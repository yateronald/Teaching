import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Real Francophone speakers rarely deliver polished scripts in one clean take. On TEF B2 Listening, callers correct a day or figure at the very last second (en fait non, pardon plutôt mardi), executives hesitate and hedge diplomatically (disons plutôt, ce n’est pas franchement idéal), and commuters or commentators use sharp antiphrasis (Bravo, quelle organisation !) or French litote (on a vu mieux). This course trains you to catch last-second reversals, verbal recasts, and ironic subtext on a single listen.',
    'À l’oral authentique, les locuteurs parlent rarement comme un communiqué lisse. Au TEF CO B2, un interlocuteur corrige une date ou un prix à la dernière seconde (en fait non, pardon plutôt mardi), un responsable hésite et adoucit sa critique (disons plutôt, ce n’est pas franchement idéal), et un témoin manie l’antiphrase (Bravo, quelle organisation !) ou la litote (on a vu mieux). Ce cours vous entraîne à déjouer chaque revirement et sous-entendu ironique dès la première écoute.',
  ),
  outcomes: [
    b('Catch last-second self-corrections (en fait non, pardon je rectifie, finalement plutôt) before locking the false start', 'Saisir les autocorrections de dernière seconde avant de cliquer sur le premier chiffre entendu'),
    b('Decode French hesitations and diplomatic hedges (disons plutôt, à vrai dire, pour le moins perfectible)', 'Décoder hésitations et atténuations diplomatiques pour retrouver le vrai problème visé'),
    b('Recognize sarcasm and antiphrasis when cheerful praise words signal anger or frustration', 'Reconnaître ironie et antiphrase quand des mots élogieux expriment en fait un vif agacement'),
    b('Translate French understatement (litote: pas franchement brillant) into accurate TEF options', 'Traduire la litote française en options TEF exactes sans sous-estimer la critique'),
  ],
};

const C = 'tef26-co-14';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-14-l1-self-correction-reversals', 'tef26-co-14-l1-autocorrections-et-revirements'],
    b('Last-second self-corrections & schedule reversals', 'Autocorrections de dernière seconde et revirements'),
    b('Stop locking the first date, room, or figure you hear; wait for spoken repair signals that overwrite it.', 'Cesser de valider la première date, salle ou somme entendue ; guetter les formules qui la corrigent aussitôt.'),
    [
      b('Understand how B2 TEF items plant false starts before spoken self-repairs', 'Comprendre comment le TEF CO B2 place de faux départs suivis d’autocorrections'),
      b('Spot repair cues (en fait non, pardon je me trompe, attendez je rectifie, finalement plutôt)', 'Repérer les signaux de rectification (en fait non, pardon, je rectifie, finalement plutôt)'),
      b('Track multi-field updates (day, time, room) when only one or two details get corrected', 'Suivre les messages à plusieurs données quand seuls certains détails sont rectifiés'),
    ],
    12,
    [
      exam(
        b('TEF CO B2 Trap: the first number is rarely the final truth', 'Piège TEF CO B2 : le premier chiffre est rarement le bon'),
        b(
          'In natural voicemails and service updates (**40 Q / 40 min, single-play tunnel, zero penalty**), speakers misread a calendar or catch their own slip mid-sentence: *« Rendez-vous mardi… euh non pardon, mercredi à quinze heures ! »*. TEF always prints the **cancelled false start** (*mardi*) as Distractor B. Stay locked until the speaker finishes **confirming or correcting** every detail!',
          'Dans les messages vocaux et annonces (**40 Q / 40 min, format tunnel, zéro pénalité**), le locuteur se reprend souvent en direct : *« Rendez-vous mardi… euh non pardon, mercredi à quinze heures ! »*. Le TEF place toujours le **faux départ annulé** (*mardi*) dans les choix pièges. Attendez la **confirmation finale** de chaque donnée !',
        ),
      ),
      card(
        b('Four self-correction triggers to catch on the fly', 'Quatre déclencheurs d’autocorrection à capter en vol'),
        b(
          'When you hear any of these oral signals, mentally **erase the previous item** and overwrite it with what follows:\n1. **Immediate slip catch**: **en fait non**, **euh pardon, je me trompe**, **oups, j’ai mal lu**\n2. **Direct repair**: **attendez, je rectifie**, **plus exactement**, **je voulais dire**\n3. **Calendar override**: **finalement plutôt**, **on décale plutôt à**\n4. **Double-check lock**: **c’est bien ça, confirmé pour…**.',
          'Dès que surgit l’un de ces signaux, **effacez mentalement l’élément précédent** et remplacez-le par la suite :\n1. **Erreur repérée** : **en fait non**, **euh pardon, je me trompe**, **j’ai mal lu**\n2. **Rectification directe** : **attendez, je rectifie**, **plus exactement**, **je voulais dire**\n3. **Changement de créneau** : **finalement plutôt**, **on décale plutôt à**\n4. **Validation finale** : **c’est bien confirmé pour…**.',
        ),
        {
          ex: [
            ['Votre dossier est au guichet quatre… euh non pardon, au guichet sept, à gauche.', b('Cross out desk 4 immediately; desk 7 on the left is the active answer.', 'Rayez aussitôt le guichet quatre ; gardez le guichet sept.')],
            ['On table sur quatre cents euros… attendez je rectifie, quatre cent quatre-vingts toutes taxes comprises.', b('Overwrite 400 with 480 tax included right after "attendez je rectifie".', 'Remplacez 400 par 480 euros TTC juste après « attendez je rectifie ». ')],
          ],
        },
      ),
      flash(
        b('Self-correction & reversal vocabulary', 'Repères d’autocorrection à l’oral'),
        [
          ['en fait non', b('actually no (reversing prior claim)', 'non, rectification immédiate')],
          ['pardon, je me trompe', b('sorry, I am mistaken', 'excusez-moi, je fais erreur')],
          ['attendez, je rectifie', b('hold on, let me correct that', 'un instant, je corrige l’information')],
          ['je voulais dire', b('I meant to say', 'ce que je comptais dire en réalité')],
          ['plus exactement', b('more precisely / to be exact', 'pour donner la donnée exacte')],
          ['finalement plutôt', b('in the end rather (switching choice)', 'tout bien vérifié, on choisit plutôt')],
        ],
      ),
      hear(
        'Bonjour, c’est le secrétariat médical de la clinique Saint-Luc. Votre contrôle avec le docteur Mercier était noté mardi matin à dix heures. Euh, attendez, je rectifie tout de suite : le docteur est en bloc opératoire mardi, donc nous vous recevons finalement mercredi matin à neuf heures et demie, au troisième étage, porte douze.',
        b('After the secretary corrects herself, when and where is the medical check-up?', 'Après la rectification du secrétariat, quand et où a lieu le contrôle médical ?'),
        [
          b('Wednesday at 9:30 a.m. on the third floor, room 12', 'Mercredi à 9 h 30 au troisième étage, porte 12'),
          b('Tuesday at 10:00 a.m. on the third floor, room 12', 'Mardi à 10 h au troisième étage, porte 12'),
          b('Tuesday at 9:30 a.m. inside the operating theatre', 'Mardi à 9 h 30 au bloc opératoire'),
          b('Wednesday at 10:00 a.m. with a different doctor', 'Mercredi à 10 h avec un autre médecin'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Euh, attendez, je rectifie" cancels Tuesday 10:00 a.m. and replaces it with Wednesday 9:30 a.m., 3rd floor, door 12.', '« Attendez, je rectifie » annule mardi 10 h au profit de mercredi 9 h 30, 3e étage, porte 12.'),
        },
      ),
      hear(
        'Allô Julien, c’est Nadia pour le buffet du colloque de vendredi. Le traiteur confirme la livraison pour quatre-vingts personnes… euh non pardon, j’ai repris le vieux devis : nous sommes cent dix inscrits ce matin, et le camion passe par l’entrée de la rue Pasteur plutôt que par la cour intérieure, dès sept heures trente.',
        b('What are the final confirmed headcount and delivery entrance for Friday’s catering?', 'Quels sont le nombre final de convives et l’accès de livraison confirmés ?'),
        [
          b('110 guests via the Pasteur Street entrance at 7:30 a.m.', '110 personnes par l’entrée de la rue Pasteur dès 7 h 30'),
          b('80 guests via the inner courtyard at 7:30 a.m.', '80 personnes par la cour intérieure dès 7 h 30'),
          b('110 guests via the inner courtyard at 8:00 a.m.', '110 personnes par la cour intérieure à 8 h'),
          b('80 guests via the Pasteur Street entrance', '80 personnes par l’entrée de la rue Pasteur'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('80 guests belonged to an outdated quote ("j’ai repris le vieux devis"). Updated count is 110 ("cent dix"), arriving via Pasteur Street ("plutôt que par la cour intérieure").', '80 vient du vieux devis ; la mise à jour donne 110 inscrits et l’entrée rue Pasteur.'),
        },
      ),
      sort(
        b('Sort each spoken expression into Self-Correction Signal or Straight Confirmation.', 'Classez chaque tournure : Signal d’autocorrection ou Confirmation directe.'),
        [b('Self-Correction Signal', 'Signal d’autocorrection'), b('Straight Confirmation', 'Confirmation directe')],
        [
          ['Euh non pardon, je confonds avec la semaine suivante', 0],
          ['Attendez, je rectifie le montant tout de suite', 0],
          ['Tout reste exactement tel que prévu au programme', 1],
          ['Plus exactement, c’est la salle B au fond du couloir', 0],
          ['Votre créneau de jeudi demeure entièrement confirmé', 1],
          ['En fait non, prenons plutôt la ligne directe', 0],
        ],
      ),
      pairs(
        b('Match each repair expression with its exact conversational function.', 'Associez chaque formule de reprise à son effet exact sur le sens.'),
        [
          ['j’ai repris le vieux devis', b('previous figure came from an outdated document', 'le chiffre précédent venait d’un document périmé')],
          ['en fait non', b('abruptly cancels the item just spoken', 'annule aussitôt l’élément juste prononcé')],
          ['plus exactement', b('narrows down to a more accurate detail', 'précise l’information exacte qui compte')],
          ['je voulais dire', b('replaces a slip of the tongue', 'corrige un lapsus immédiat')],
          ['finalement plutôt', b('switches to the definitive chosen option', 'retient l’option définitive après hésitation')],
        ],
      ),
      gap(
        P.completeText,
        'La salle quatre est complète… euh non ___ , je confonds avec hier : notre atelier passe ___ plutôt en salle huit, ___ exactement au premier étage.',
        [['pardon'], ['finalement'], ['plus']],
        {
          choices: [
            ['pardon', 'toujours', 'bravo'],
            ['finalement', 'jamais', 'autrefois'],
            ['plus', 'moins', 'trop'],
          ],
          explain: b('Catch slip (pardon), override room (finalement plutôt), refine floor (plus exactement).', 'Signaler le lapsus (pardon), basculer (finalement plutôt) et préciser (plus exactement).'),
        },
      ),
      ord(
        P.order,
        'Attendez, je rectifie : la livraison passe finalement plutôt jeudi matin.',
        {
          tr: b('Hold on, let me correct that: the delivery moves in the end rather to Thursday morning.', 'Attendez, je rectifie : la livraison passe finalement plutôt jeudi matin.'),
          extra: ['jamais'],
          explain: b('Correction opener (Attendez, je rectifie :) + revised schedule (passe finalement plutôt jeudi matin).', 'Ouverture de rectification puis nouvel horaire confirmé.'),
        },
      ),
      conj(
        'rectifier',
        b('Present tense (correcting a slip or wrong figure live)', 'Présent (corriger une erreur en direct)'),
        [
          ['je', 'rectifie'],
          ['tu', 'rectifies'],
          ['il / elle', 'rectifie'],
          ['nous', 'rectifions'],
          ['vous', 'rectifiez'],
          ['ils / elles', 'rectifient'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ier verb: silent -e/-es/-e/-ent in singular and 3rd plural; keep single i before -ons/-ez.', 'Verbe en -ier : un seul i à nous rectifions et vous rectifiez.'),
        },
      ),
      dict(
        'En fait non, je me trompe de date : c’est mercredi prochain.',
        {
          voice: 'm2',
          hint: b('Watch je me trompe de date and apostrophe in c’est.', 'Attention à je me trompe de date et à c’est.'),
        },
      ),
    ],
    [
      b('Never commit to the first time, price, or room in a voicemail until the whole sentence finishes.', 'Ne validez jamais la première heure, salle ou somme d’un message avant la fin de l’énoncé.'),
      b('Triggers like "en fait non", "attendez je rectifie", and "plus exactement" overwrite earlier details.', '« En fait non », « attendez je rectifie » et « plus exactement » annulent les données précédentes.'),
      b('Notice partial repairs: sometimes the day changes while the time or location stays intact (or vice versa).', 'Repérez les rectifications partielles : un détail change pendant qu’un autre reste maintenu.'),
      b('Catch outdated-document excuses ("j’ai repris le vieux devis") that immediately invalidate an opening figure.', 'Guettez les excuses comme « j’ai repris le vieux devis » qui disqualifient le chiffre initial.'),
    ],
    [
      ['rectifier', b('to correct / amend a wrong detail', 'corriger une erreur précise')],
      ['un faux départ', b('a false start / initial slip', 'élément dit par erreur avant correction')],
      ['un devis', b('a price quote / estimate', 'estimation chiffrée préalable')],
      ['un lapsus', b('a slip of the tongue', 'mot prononcé par mégarde à la place d’un autre')],
      ['décaler un créneau', b('to shift a time slot', 'déplacer un rendez-vous à un autre moment')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-14-l2-hesitation-hedging-recasts', 'tef26-co-14-l2-hesitations-et-reformulations'],
    b('Hesitation, hedging & mid-sentence recasting', 'Hésitations, atténuations et reformulations en direct'),
    b('Read between polite hesitations (disons plutôt, à vrai dire, ce n’est pas tant X que Y) to hear what the speaker really blames.', 'Lire entre les hésitations polies pour entendre la cause véritable ou le défaut que le locuteur adoucit.'),
    [
      b('Recognize hesitation fillers (comment dire, enfin, si je puis dire) that precede an uncomfortable truth', 'Repérer les marques d’hésitation qui précèdent une vérité délicate'),
      b('Decode contrast recasts (ce n’est pas tant X que Y) in workplace and retail clips', 'Décoder les recadrages « ce n’est pas tant X que Y » en contexte professionnel'),
      b('Translate diplomatic hedges (pour le moins perfectible, en demi-teinte) into direct TEF answers', 'Traduire les formules diplomatiques en réponses TEF directes et précises'),
    ],
    12,
    [
      trap(
        b('The "Polite Hesitation" trap: softening words hide blunt critiques', 'Le piège de l’hésitation polie : la douceur cache le vrai reproche'),
        b(
          'In French business and radio interviews, speakers hesitate before criticizing someone publicly: *« Euh… comment dire… disons que l’organisation était… pour le moins perfectible, enfin à vrai dire personne n’avait les clés ! »*. Weak options claim *"The speaker was fairly satisfied"* because of polite tone. Watch **à vrai dire** and **disons plutôt**: the blunt truth lands right after the pause!',
          'En entretien radio ou professionnel, un témoin hésite avant de critiquer ouvertement : *« Euh… comment dire… disons que l’organisation était pour le moins perfectible, enfin à vrai dire personne n’avait les clés ! »*. Un choix piège dit *"Le témoin est plutôt satisfait"*. Suivez **à vrai dire** et **disons plutôt** : le vrai défaut arrive après la pause !',
        ),
      ),
      tip(
        b('Three hesitation-recast bridges to trust immediately', 'Trois passerelles d’hésitation fiables à suivre'),
        b(
          '1. **Honest reveal**: **à vrai dire**, **pour ne rien vous cacher**, **franchement**\n2. **Precision upgrade**: **disons plutôt**, **enfin si l’on veut**, **faute d’un meilleur mot**\n3. **Root-cause pivot**: **ce n’est pas tant [surface issue] que [true cause]** (*Ce n’est pas tant le prix que le délai d’attente qui décourage*).',
          '1. **Aveu direct** : **à vrai dire**, **pour ne rien vous cacher**, **franchement**\n2. **Ajustement lexical** : **disons plutôt**, **enfin si l’on veut**, **faute d’un meilleur mot**\n3. **Recadrage causal** : **ce n’est pas tant [prétexte] que [vraie cause]** (*Ce n’est pas tant le prix que le délai qui décourage*).',
        ),
      ),
      hear(
        'Animateur : Pourquoi le chef de projet a-t-il quitté l’entreprise avant la fin de l’audit ? Invité : Eh bien… comment dire… on a parlé de divergence personnelle, mais disons plutôt… à vrai dire, aucun budget concret n’avait jamais été validé par la direction pour son équipe, donc il tournait à vide.',
        b('According to the guest’s candid explanation, why did the project lead actually leave?', 'D’après la précision du témoin, pourquoi le chef de projet est-il réellement parti ?'),
        [
          b('Management never approved any concrete budget for his team', 'La direction n’a jamais validé de budget concret pour son équipe'),
          b('Purely because of a minor personal quarrel with colleagues', 'Uniquement à cause d’une simple dispute personnelle'),
          b('Because the company audit had already finished successfully', 'Parce que l’audit de l’entreprise était déjà terminé avec succès'),
          b('Because his team received far more funding than expected', 'Parce que son équipe disposait d’un budget excessif'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('He hesitates ("comment dire"), sidelines the official story ("on a parlé de divergence"), and reveals via "à vrai dire" that management never approved a real budget.', 'Après l’hésitation, « disons plutôt… à vrai dire » révèle l’absence de budget validé par la direction.'),
        },
      ),
      hear(
        'Journaliste : Votre librairie ferme faute de lecteurs dans le quartier ? Libraire : Oh, ce n’est pas tant la fréquentation qui pose problème, nos ventes de romans restent stables ! Non, pour ne rien vous cacher, c’est le renouvellement du bail commercial qui double notre loyer en janvier qui nous étrangle.',
        b('What actually forced the bookstore to close?', 'Qu’est-ce qui contraint réellement la librairie à fermer ?'),
        [
          b('A lease renewal that doubles commercial rent in January', 'Un renouvellement de bail qui double le loyer commercial en janvier'),
          b('A steep drop in neighborhood book buyers and novel sales', 'Une chute brutale des lecteurs et des ventes de romans'),
          b('Noise complaints from neighbors living above the shop', 'Des plaintes pour bruit venant des voisins de l’immeuble'),
          b('The owner’s decision to retire early despite lower rent', 'Le départ à la retraite du libraire malgré une baisse du loyer'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Ce n’est pas tant la fréquentation" rules out lack of customers; "pour ne rien vous cacher" introduces the true culprit: doubled rent.', '« Ce n’est pas tant la fréquentation » écarte le manque de clients ; le doublement du loyer est la vraie cause.'),
        },
      ),
      sort(
        b('Sort each spoken segment into Diplomatic Hedge / Filter or Direct Blame / True Cause.', 'Classez chaque segment : Atténuation diplomatique ou Cause / critique directe.'),
        [b('Diplomatic Hedge / Filter', 'Atténuation diplomatique'), b('Direct Blame / True Cause', 'Cause ou critique réelle')],
        [
          ['Un bilan disons… pour le moins perfectible', 0],
          ['Aucun budget n’était validé par la direction', 1],
          ['Comment dire, si l’on peut appeler cela une avance', 0],
          ['Le loyer commercial double dès janvier', 1],
          ['Des résultats en demi-teinte, faute d’un meilleur mot', 0],
          ['Le délai d’attente décourage tous les clients', 1],
        ],
      ),
      gap(
        P.completeText,
        'Ce n’est pas ___ le tarif qui freine les usagers, mais ___ le manque de correspondances ; pour ne ___ vous cacher, le réseau sature aux heures de pointe.',
        [['tant'], ['plutôt'], ['rien']],
        {
          choices: [
            ['tant', 'jamais', 'trop'],
            ['plutôt', 'aucun', 'encore'],
            ['rien', 'personne', 'tout'],
          ],
          explain: b('Fixed contrast frame ce n’est pas tant… mais plutôt, plus candid idiom pour ne rien vous cacher.', 'Structure « ce n’est pas tant… mais plutôt » et tournure « pour ne rien vous cacher ».'),
        },
      ),
      pairs(
        b('Match each diplomatic hedge with its blunt real-world meaning.', 'Associez chaque formule atténuée à son sens direct réel.'),
        [
          ['pour le moins perfectible', b('clearly flawed / far from satisfactory', 'franchement mauvais, plein de défauts')],
          ['en demi-teinte', b('disappointing / mediocre overall', 'décevant, très insuffisant')],
          ['à vrai dire', b('to tell the truth / honestly', 'en réalité, sans détour')],
          ['si l’on peut dire', b('so to speak (questioning the word just used)', 'façon polie de douter du mot choisi')],
          ['disons plutôt', b('let us put it more accurately as', 'reformulons plus justement')],
        ],
      ),
      ord(
        P.order,
        'Ce n’est pas tant le prix que le délai qui pose problème.',
        {
          tr: b('It is not so much the price as the waiting time that causes trouble.', 'Ce n’est pas tant le prix que le délai qui pose problème.'),
          extra: ['jamais'],
          explain: b('Classic causal pivot: Ce n’est pas tant A que B + qui pose problème.', 'Pivot causal : Ce n’est pas tant A que B qui pose problème.'),
        },
      ),
      say(
        'À vrai dire, ce n’est pas tant le budget que le calendrier qui bloque le dossier.',
        b('To tell the truth, it is not so much the budget as the schedule that stalls the file.', 'À vrai dire, ce n’est pas tant le budget que le calendrier qui bloque le dossier.'),
      ),
      mc(
        P.choose,
        [
          b('The software rollout caused serious confusion and wasted staff time', 'Le déploiement du logiciel a provoqué de gros dysfonctionnements et fait perdre du temps'),
          b('The speaker praises the rollout as nearly flawless and smooth', 'L’intervenant juge le déploiement presque irréprochable'),
          b('Only the graphic colors of the software needed minor tweaks', 'Seules les couleurs de l’interface demandaient une retouche'),
          b('The rollout was postponed until next year and has not started yet', 'Le logiciel n’a pas encore été installé et attend l’an prochain'),
        ],
        {
          fr: 'En réunion, un directeur déclare : « Euh… notre nouveau logiciel de paie présente, comment dire, un démarrage pour le moins laborieux… enfin pour ne rien vous cacher, personne n’a reçu sa fiche à temps ce mois-ci. » Que veut-il dire ?',
          explain: b('"Pour le moins laborieux" + "pour ne rien vous cacher, personne n’a reçu sa fiche à temps" signals a major operational failure despite polite phrasing.', '« Pour le moins laborieux » suivi de l’aveu direct indique un raté sérieux, non une réussite.'),
        },
      ),
    ],
    [
      b('Polite hesitations ("comment dire", "enfin") often precede an embarrassing problem or real root cause.', 'Les hésitations polies (« comment dire », « enfin ») précèdent souvent la critique gênante mais réelle.'),
      b('When you hear "à vrai dire" or "pour ne rien vous cacher", drop the soft opener and grab the plain fact.', 'Après « à vrai dire » ou « pour ne rien vous cacher », retenez le fait brut sans vous laisser bercer par le ton doux.'),
      b('"Ce n’est pas tant X que Y" rejects the obvious guess X and establishes Y as the true cause.', '« Ce n’est pas tant X que Y » écarte la fausse piste X pour désigner la vraie cause Y.'),
      b('Phrases like "pour le moins perfectible" and "en demi-teinte" translate to strong criticism, not mild praise.', '« Pour le moins perfectible » et « en demi-teinte » expriment une critique nette, jamais un éloge.'),
    ],
    [
      ['à vrai dire', b('to tell the truth / honestly', 'pour dire franchement les choses')],
      ['pour ne rien vous cacher', b('to be completely candid with you', 'à parler franc, sans rien dissimuler')],
      ['en demi-teinte', b('lackluster / underwhelming', 'mitigé, plutôt décevant')],
      ['perfectible', b('flawed / needing major improvement', 'qui comporte nettement des défauts')],
      ['tourner à vide', b('to spin wheels without resources', 'travailler sans moyens ni résultat concret')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-14-l3-sarcasm-antiphrasis-intonation', 'tef26-co-14-l3-ironie-et-antiphrases'],
    b('Detecting sarcasm, antiphrasis & ironic praise', 'Repérer l’ironie, le sarcasme et les antiphrases'),
    b('Catch when glowing French adjectives (magnifique, quelle réussite, très généreux) actually express anger or disbelief.', 'Repérer quand des adjectifs positifs traduisent en réalité colère, déception ou incrédulité face à un fait absurde.'),
    [
      b('Spot antiphrasis: positive praise words clashing violently with an obviously negative fact', 'Identifier l’antiphrase : un mot élogieux heurtant de plein fouet un fait négatif'),
      b('Decode everyday French ironic exclamations (C’est du joli, Bravo, Vraiment rassurant)', 'Décoder les formules ironiques courantes (C’est du joli, Bravo, Vraiment rassurant)'),
      b('Track sarcastic reactions accurately inside multi-turn office and consumer dialogues', 'Interpréter sans contresens les répliques ironiques dans des dialogues quotidiens'),
    ],
    13,
    [
      card(
        b('How French antiphrasis works in TEF B2 clips', 'Comment fonctionne l’antiphrase au TEF CO B2'),
        b(
          '**Antiphrasis** means saying the **exact opposite** of what you mean. Because TTS or radio speakers may sound calm or deadpan, never judge solely by the adjective **magnifique**, **formidable**, or **bravo**! Always run the **Reality Check**: compare the **praise word** against the **concrete fact** right beside it:\n• *« Formidable : trois pannes de métro avant neuf heures ! »* = **Furious frustration**, NOT praise!\n• *« Très généreux : même prix pour cinquante grammes de moins ! »* = **Outrage over shrinkflation**!',
          'L’**antiphrase** consiste à dire le **contraire exact** de sa pensée. Comme le ton radio peut sembler calme ou pincé, ne vous fiez jamais au seul mot **magnifique**, **formidable** ou **bravo** ! Faites le **test du réel** en comparant l’adjectif au **fait concret** qui suit :\n• *« Formidable : trois pannes avant neuf heures ! »* = **Vif agacement**, jamais un compliment !\n• *« Très généreux : même prix, cinquante grammes en moins ! »* = **Indignation**, pas de gratitude !',
        ),
        {
          ex: [
            ['C’est du joli : la porte de secours reste bloquée par des cartons !', b('Classic sarcastic idiom "C’est du joli": outrage at a safety breach.', '« C’est du joli » exprime l’indignation devant une négligence grave.')],
            ['Quelle brillante idée d’installer des travaux le jour du marathon !', b('Bitter sarcasm condemning dreadful municipal scheduling.', '« Quelle brillante idée » critique une planification absurde.')],
          ],
        },
      ),
      hear(
        'Voyageuse : Magnifique ! Trois pannes de signalisation en deux jours sur la même ligne de métro, et pas un seul agent sur le quai pour orienter les personnes âgées. Vraiment, quelle ponctualité remarquable de la régie des transports, on se sent tout de suite entre de bonnes mains !',
        b('What attitude does the commuter actually express in this clip?', 'Quelle attitude réelle la voyageuse exprime-t-elle dans cet extrait ?'),
        [
          b('Sharp exasperation over repeated breakdowns and lack of staff assistance', 'Un vif agacement face aux pannes répétées et à l’absence d’agents'),
          b('Genuine gratitude for the transit authority’s remarkable punctuality', 'Une sincère gratitude envers la ponctualité exemplaire du métro'),
          b('Satisfaction that agents helped elderly passengers on the platform', 'Une satisfaction quant à l’aide apportée aux personnes âgées'),
          b('Surprise that only one breakdown happened in the last two months', 'L’étonnement qu’une seule panne soit survenue en deux mois'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Magnifique !", "ponctualité remarquable", and "entre de bonnes mains" directly contradict 3 breakdowns in 2 days and zero staff help: pure sarcasm.', 'Trois pannes en deux jours et zéro agent contredisent « Magnifique » et « ponctualité remarquable » : ironie totale.'),
        },
      ),
      hear(
        'Collègue : Ah bravo pour la nouvelle mise à jour du logiciel comptable ! Grâce à leur interface dite simplifiée, il me faut maintenant huit clics et deux mots de passe différents juste pour imprimer un simple reçu de taxi. Un progrès spectaculaire pour gagner du temps !',
        b('What does the speaker think of the new accounting software update?', 'Que pense le locuteur de la nouvelle mise à jour du logiciel comptable ?'),
        [
          b('It actually complicates a simple task and wastes time despite claiming simplicity', 'Elle complique une tâche simple et fait perdre du temps malgré ses promesses'),
          b('It spectacularly saves time compared to the previous version', 'Elle fait gagner un temps spectaculaire par rapport à l’ancienne version'),
          b('It requires only a single click to print any taxi receipt', 'Un seul clic suffit désormais pour imprimer un reçu de taxi'),
          b('He warmly congratulates the developers on simplifying passwords', 'Il félicite chaleureusement les développeurs pour les mots de passe'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Eight clicks + two passwords just to print a taxi receipt exposes "bravo", "simplifiée", and "progrès spectaculaire" as cutting sarcasm.', 'Huit clics et deux mots de passe pour un reçu contredisent « progrès spectaculaire » : critique ironique.'),
        },
      ),
      dlg(
        b('Office Friday email: sarcasm vs literal reading', 'Courriel du vendredi : ironie contre sens littéral'),
        b('Nadia reacts ironically to a last-minute Friday evening meeting. Pick the accurate literal response.', 'Nadia réagit avec ironie à une réunion imposée le vendredi soir. Choisissez la réponse lucide.'),
        [['Nadia', 'f2'], ['Julien', 'm']],
        [
          [0, 'Tu as vu le message de dix-sept heures quarante ? Réunion obligatoire « conviviale » de cinquante minutes à dix-huit heures ce vendredi ! Comme c’est attentionné de penser à notre week-end !', 'Did you see the 5:40 p.m. email? Mandatory "friendly" 50-minute meeting at 6 p.m. this Friday! How thoughtful to think of our weekend!'],
          [1, {
            options: [
              'Oui, le mot « convivial » ne trompe personne : ils nous retiennent juste avant le départ du week-end.',
              'Absolument, c’est vraiment gentil de nous offrir un moment de détente à dix-huit heures.',
              'Tu veux dire que tu es ravie d’annuler ton train pour cette réunion ?',
            ],
            explain: b('Nadia’s "Comme c’est attentionné" paired with a mandatory 6 p.m. Friday call is sarcasm; Option 1 catches her frustration.', '« Comme c’est attentionné » face à une réunion obligatoire à 18 h un vendredi est purement ironique.'),
          }],
          [0, 'Sans compter qu’on nous demande aussi de préparer dix diapositives avant demain matin. Quelle légèreté estivale !', 'Not to mention they ask us to prepare ten slides before tomorrow morning. Such summer lightness!'],
          [1, {
            options: [
              'C’est clairement excessif d’imposer cela un vendredi soir, je vais répondre pour demander le report à lundi.',
              'Oui, dix diapositives avant samedi matin, c’est très reposant comme programme.',
              'Parfait, donc nous n’avons aucun travail à rendre avant le mois prochain.',
            ],
            explain: b('Recognizing "Quelle légèreté estivale" as bitter sarcasm lets Julien propose pushing the deadline to Monday.', 'Julien capte l’ironie sur la charge de travail du week-end et propose un report à lundi.'),
          }],
        ],
        false,
      ),
      hear(
        'Consommateur : Très généreux de la part du fabricant ! La boîte de biscuits garde exactement la même taille et le même prix de quatre euros, mais contient désormais cinquante grammes de moins au fond du paquet. Franchement, c’est rassurant de voir autant de respect pour le client.',
        b('Why is the consumer critic unhappy with the biscuit manufacturer?', 'Pourquoi le consommateur critique-t-il le fabricant de biscuits ?'),
        [
          b('The package and price stayed identical while the quantity inside quietly shrank', 'La boîte et le prix n’ont pas bougé alors que la quantité de biscuits a diminué'),
          b('The manufacturer generously added fifty extra grams for free', 'Le fabricant a généreusement ajouté cinquante grammes gratuits'),
          b('The price dropped below four euros while the box got smaller', 'Le prix a fortement baissé sous quatre euros en même temps que le poids'),
          b('He praises the company’s transparent respect for customers', 'Il salue la transparence et le respect du fabricant envers les acheteurs'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Très généreux" and "rassurant" are sarcastic antiphrasis exposing shrinkflation: same box + same 4-euro price for 50g less product.', '« Très généreux » et « rassurant » dénoncent par antiphrase la réduction cachée de cinquante grammes à prix égal.'),
        },
      ),
      sort(
        b('Sort each spoken reaction into Genuine Praise or Sarcastic Critique.', 'Classez chaque réplique : Éloge sincère ou Critique sarcastique.'),
        [b('Genuine Praise', 'Éloge sincère'), b('Sarcastic Critique', 'Critique sarcastique')],
        [
          ['Bravo, trois pannes avant neuf heures, du grand art !', 1],
          ['Merci beaucoup, votre équipe a réparé la fuite en vingt minutes.', 0],
          ['C’est du joli : encore une facture envoyée deux fois !', 1],
          ['Très généreux : même tarif pour moitié moins de service.', 1],
          ['Votre dossier est clair et complet dès le premier envoi.', 0],
          ['Quelle brillante idée de couper le chauffage en janvier !', 1],
        ],
      ),
      gap(
        P.completeText,
        'Quand un orateur lance « ___ ! » devant un échec évident, ou « C’est ___ ! » face à une erreur coûteuse, le contraste avec les faits révèle une ___ ironique.',
        [['Bravo'], ['rassurant'], ['critique']],
        {
          choices: [
            ['Bravo', 'Hélas', 'Sauf'],
            ['rassurant', 'gratuit', 'ancien'],
            ['critique', 'gratitude', 'promesse'],
          ],
          explain: b('Positive exclamations (Bravo / rassurant) juxtaposed against bad facts signal ironic critique (critique).', 'Compliments opposés aux faits = critique ironique.'),
        },
      ),
      ord(
        P.order,
        'Le contraste entre ses éloges et les faits prouve une forte ironie.',
        {
          tr: b('The contrast between his praise and the facts proves strong irony.', 'Le contraste entre ses éloges et les faits prouve une forte ironie.'),
          extra: ['jamais'],
          explain: b('Subject (Le contraste entre…) + singular verb prouve + direct object (une forte ironie).', 'Sujet singulier Le contraste + verbe prouve.'),
        },
      ),
      dict(
        'Quelle brillante idée d’envoyer une convocation la veille au soir !',
        {
          voice: 'f2',
          hint: b('Watch double ll in brillante and veille, plus feminine convocation.', 'Double l à brillante et à veille, féminin une convocation.'),
        },
      ),
      say(
        'Le ton semble aimable, mais les faits cités montrent un vif agacement.',
        b('The tone sounds polite, yet the facts cited show sharp annoyance.', 'Le ton semble aimable, mais les faits cités montrent un vif agacement.'),
      ),
      conj(
        'feindre',
        b('Present tense (feigning enthusiasm or surprise ironically)', 'Présent (feindre l’enthousiasme par ironie)'),
        [
          ['je', 'feins'],
          ['tu', 'feins'],
          ['il / elle', 'feint'],
          ['nous', 'feignons'],
          ['vous', 'feignez'],
          ['ils / elles', 'feignent'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -eindre keep -d- hidden in singular (-s, -s, -t) and use -gn- in plural (nous feignons, ils feignent).', 'Verbe en -eindre : je feins, il feint, puis gn au pluriel (nous feignons).'),
        },
      ),
    ],
    [
      b('Never interpret "Bravo !", "Magnifique !", or "Très généreux !" literally without checking the concrete fact next to it.', 'Ne prenez jamais « Bravo ! », « Magnifique ! » ou « Très généreux ! » au pied de la lettre sans vérifier le fait réel.'),
      b('Antiphrasis signals appear when extreme positive words meet absurd delays, extra fees, or safety lapses.', 'L’antiphrase éclate dès qu’un éloge excessif accompagne un retard, un surcoût ou une erreur flagrante.'),
      b('Markers like "dite simplifiée" or "soi-disant" reinforce ironic skepticism toward official claims.', 'Des repères comme « dite simplifiée » ou « soi-disant » renforcent le scepticisme ironique.'),
      b('On TEF B2, look for the option naming frustration, irony, or contradiction rather than literal gratitude.', 'Sur le TEF B2, choisissez l’option qui traduit agacement, ironie ou paradoxe plutôt qu’un compliment littéral.'),
    ],
    [
      ['une antiphrase', b('ironic use of words to mean the opposite', 'emploi d’un mot positif pour dire le contraire')],
      ['c’est du joli', b('that is a fine mess (ironic outrage)', 'ironie marquant une forte indignation')],
      ['une panne de signalisation', b('signaling failure / outage', 'dysfonctionnement du système d’aiguillage')],
      ['dit / dite (simplifié)', b('so-called / supposedly (simplified)', 'prétendument, selon ses promoteurs')],
      ['un vif agacement', b('sharp annoyance / exasperation', 'forte irritation contenue ou ironique')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-14-l4-litote-understatement-clinic', 'tef26-co-14-l4-litote-et-doubles-sens'],
    b('Litote (understatement) & mixed-signal clinic', 'Litote, sous-entendus et signaux mixtes'),
    b('Stop misreading French negative understatements (pas franchement brillant, on a vu mieux) as mild satisfaction.', 'Ne plus prendre les litotes négatives françaises (« pas franchement brillant », « on a vu mieux ») pour une demi-satisfaction.'),
    [
      b('Decode French litote (ne pas briller par, on ne sort pas bouleversé) as strong criticism', 'Décoder la litote française (« on ne sort pas bouleversé ») comme une critique sérieuse'),
      b('Separate polite restraint in reviews and official reports from actual approval', 'Distinguer retenue polie dans une critique culturelle ou officielle et approbation réelle'),
      b('Solve mixed audio combining last-second number repairs with wry understatement', 'Résoudre des extraits mêlant correction de chiffres et litote mordante'),
    ],
    13,
    [
      trap(
        b('The "Understatement = Mild Approval" trap (la litote)', 'Le piège de la litote prise pour un demi-éloge'),
        b(
          'In French cultural reviews and workplace feedback, speakers use **litote** (saying less to mean much more via negation): *« Ce spectacle ne restera pas dans les annales »* or *« On ne peut pas dire qu’il brille par sa rapidité »*. Because the words look calm, a distractor claims *"The critic found the show fairly entertaining"*. Actually, it means the show was **mediocre or forgettable**!',
          'Dans les chroniques culturelles ou réunions françaises, on emploie souvent la **litote** (dire moins par la négation pour penser bien plus) : *« Ce film ne restera pas dans les annales »* ou *« Il ne brille pas par sa rapidité »*. Un piège TEF traduit cela par *"assez satisfaisant"*. En réalité, c’est une **déception nette** !',
        ),
      ),
      flash(
        b('High-frequency French understatements (litotes)', 'Litotes courantes à reconnaître au TEF B2'),
        [
          ['on a vu mieux', b('we have seen far better (i.e. quite poor)', 'c’est franchement médiocre ou décevant')],
          ['ne pas rester dans les annales', b('will not be remembered (forgettable flop)', 'œuvre banale, sans grand intérêt')],
          ['ne pas déborder d’audace', b('lacks originality completely (very timid)', 'trop convenu, sans aucune prise de risque')],
          ['ne pas briller par sa ponctualité', b('is chronically late', 'être régulièrement très en retard')],
          ['on ne sort pas bouleversé', b('leaves you completely unmoved (flat)', 'on reste indifférent, sans émotion')],
          ['pas franchement donné', b('quite expensive / overpriced', 'nettement cher pour ce que c’est')],
        ],
      ),
      hear(
        'Chroniqueuse : On ne sort pas exactement bouleversé par cette nouvelle comédie musicale. Certes, les décors tiennent la route, mais l’intrigue ne déborde pas d’audace et les dialogues restent pour le moins convenus. Disons qu’on a déjà vu nettement plus inspiré pour un billet à soixante-dix euros.',
        b('What is the reviewer’s overall judgment of the new musical?', 'Quel jugement d’ensemble la chroniqueuse porte-t-elle sur la comédie musicale ?'),
        [
          b('It feels uninspired and overpriced despite passable stage sets', 'Elle la juge peu inspirée et chère malgré des décors corrects'),
          b('She was deeply moved by the bold plot and memorable dialogue', 'Elle sort bouleversée par l’audace de l’intrigue et des dialogues'),
          b('She finds the seventy-euro ticket a generous bargain for the writing', 'Elle estime le billet à soixante-dix euros très avantageux'),
          b('She criticizes the stage sets as falling apart while praising the story', 'Elle critique des décors ratés mais salue un scénario original'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"On ne sort pas bouleversé" + "ne déborde pas d’audace" + "on a déjà vu nettement plus inspiré pour… soixante-dix euros" = clear negative verdict despite passable sets ("tiennent la route").', 'Trois litotes négatives (« pas bouleversé », « pas d’audace », « vu plus inspiré ») donnent un avis nettement critique malgré des décors corrects.'),
        },
      ),
      hear(
        'Porte-parole : Alors, le chantier du gymnase devait coûter deux millions… euh non pardon, deux millions quatre après révision des fondations. Quant au prestataire retenu, on ne peut pas dire qu’il brille par son sens des délais : nous avons déjà trois mois de retard sur le calendrier initial.',
        b('What two facts does the spokesperson actually confirm about the gym project?', 'Quels deux faits réels le porte-parole confirme-t-il sur le gymnase ?'),
        [
          b('The revised budget is 2.4 million and the contractor is three months behind schedule', 'Le budget révisé atteint 2,4 millions et le prestataire accuse trois mois de retard'),
          b('The budget stays at 2.0 million and work runs smoothly ahead of time', 'Le budget reste à 2 millions et les travaux avancent très vite'),
          b('The contractor shone for punctuality while foundation costs dropped', 'Le prestataire a brillé par sa ponctualité grâce à des fondations moins chères'),
          b('The project costs 3.4 million with a two-month delay', 'Le projet coûte 3,4 millions avec deux mois de retard'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Self-correction changes 2.0M to 2.4M ("deux millions quatre"), and the litote "ne peut pas dire qu’il brille par son sens des délais" underscores a 3-month delay.', 'Autocorrection sur le budget (2,4 millions) puis litote sévère sur un retard déjà long de trois mois.'),
        },
      ),
      dlg(
        b('Customer support call: ironic politeness + factual repair', 'Appel service client : politesse ironique et correction'),
        b('Listen to how the caller mixes dry understatement with a corrected order code.', 'Écoutez comment le client mêle litote sèche et rectification de référence.'),
        [['Standardiste', 'f'], ['Client', 'm2']],
        [
          [0, 'Service après-vente, bonjour ! Pouvez-vous me confirmer votre numéro de commande ?', 'Customer service, hello! Can you confirm your order number?'],
          [1, 'Oui, c’est le quarante-deux… euh pardon, le cinquante-deux tiret huit. Je vous appelle parce que votre livraison « express en vingt-quatre heures » vient de fêter ses dix jours d’attente : on ne peut pas dire que la vitesse vous étouffe.', 'Yes, it is forty-two... sorry, fifty-two dash eight. I am calling because your "24-hour express" delivery just celebrated ten days waiting: one cannot say speed overwhelms you.'],
          [0, {
            options: [
              'Je vous présente nos excuses pour ce retard manifeste sur le dossier cinquante-deux tiret huit, je vérifie immédiatement.',
              'Merci beaucoup ! Je suis ravi que vous trouviez notre livraison express si rapide.',
              'Très bien, je vérifie donc immédiatement la commande quarante-deux.',
            ],
            explain: b('Catch both signals: the repaired code (52-8, not 42) and the sarcastic litote over a 10-day delay on "24h express".', 'Il faut noter la correction du numéro (52-8) et reconnaître le reproche sévère sur les dix jours de retard.'),
          }],
        ],
        true,
      ),
      sort(
        b('Sort each expression into Strong Hidden Criticism (Litote) or Mild Positive Assessment.', 'Classez chaque jugement : Critique forte masquée (Litote) ou Appréciation modérée positive.'),
        [b('Strong Hidden Criticism (Litote)', 'Critique forte masquée (Litote)'), b('Mild Positive Assessment', 'Appréciation positive réelle')],
        [
          ['Ce film ne restera pas dans les annales', 0],
          ['Les décors tiennent tout à fait la route', 1],
          ['On ne peut pas dire qu’il brille par sa ponctualité', 0],
          ['L’accueil s’est révélé simple mais chaleureux', 1],
          ['Ce tarif n’est pas franchement donné', 0],
          ['La version finale corrige bien les erreurs de départ', 1],
        ],
      ),
      gap(
        P.completeText,
        'Dire « on a vu ___ » ou « ce spectacle ne ___ pas dans les annales » utilise une ___ pour formuler un avis nettement négatif sans hausser le ton.',
        [['mieux'], ['restera'], ['litote']],
        {
          choices: [
            ['mieux', 'pire', 'moins'],
            ['restera', 'brillera', 'sortira'],
            ['litote', 'excuse', 'promesse'],
          ],
          explain: b('Fixed idioms on a vu mieux + ne restera pas dans les annales exemplify litote.', 'Les expressions figées « on a vu mieux » et « ne restera pas dans les annales » sont des litotes.'),
        },
      ),
      ord(
        P.order,
        'On ne peut pas dire que ce service brille par sa rapidité.',
        {
          tr: b('One cannot say that this service shines for its speed.', 'On ne peut pas dire que ce service brille par sa rapidité.'),
          extra: ['toujours'],
          explain: b('Negated main verb (On ne peut pas dire que) + subjunctive/indicative brille par sa rapidité.', 'Litote négative : On ne peut pas dire que… brille par sa rapidité.'),
        },
      ),
      dict(
        'On ne sort pas bouleversé, même si la mise en scène tient la route.',
        {
          voice: 'm',
          hint: b('Watch silent -t in sort and past participle bouleversé.', 'Attention au t final de sort et à l’accord bouleversé.'),
        },
      ),
      mc(
        P.choose,
        [
          b('The report fails to offer solid figures and feels too expensive for the client', 'Le rapport manque de données solides et coûte trop cher pour le client'),
          b('The speaker praises the consultants’ reasonable price and rich figures', 'L’intervenant salue le tarif raisonnable et la richesse des chiffres'),
          b('Only one minor figure needed verification in an otherwise cheap study', 'Un seul chiffre demandait vérification dans une étude peu coûteuse'),
          b('The consultants refused to accept any payment for the study', 'Les consultants ont refusé toute rémunération pour cette étude'),
        ],
        {
          fr: 'Dans un entretien, une élue commente un rapport externe : « Écoutez, pour quarante mille euros, ce n’est pas franchement donné, et l’on ne peut pas dire que l’étude déborde de données inédites. » Quel est son avis ?',
          explain: b('Two clear litotes ("pas franchement donné" = overpriced; "ne déborde pas de données" = lacks real content) signal sharp dissatisfaction.', 'Deux litotes négatives révèlent un coût jugé excessif pour un contenu pauvre.'),
        },
      ),
    ],
    [
      b('In French, negative understatements ("on ne sort pas bouleversé", "ne pas briller par") express strong critique, not lukewarm praise.', 'En français, la litote négative exprime une déception nette, jamais un compliment timide.'),
      b('Listen for contrasting balance words like "certes… mais" right before a litote to separate small positives from the main verdict.', 'Repérez « certes… mais » pour séparer le petit point positif du verdict négatif principal.'),
      b('Watch compound clips combining self-correction on a number with dry understatement about delays or costs.', 'Restez vigilant sur les extraits mêlant correction chiffrée et litote sur les délais ou tarifs.'),
      b('Remember "pas franchement donné" always means expensive / overpriced in French.', 'Retenez que « pas franchement donné » signifie toujours trop cher.'),
    ],
    [
      ['une litote', b('understatement using negation for emphasis', 'tournure atténuée pour suggérer bien davantage')],
      ['tenir la route', b('to hold up / be passable or decent', 'être acceptable et solide sans génie')],
      ['convenu', b('conventional / predictable / cliché', 'banal, attendu, sans surprise')],
      ['pas franchement donné', b('not exactly cheap / quite pricey', 'cher, voire excessif')],
      ['manifeste', b('obvious / glaring (delay, error)', 'évident, impossible à nier')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-14-l5-graded-tef-irony-repairs', 'tef26-co-14-l5-devoir-note-tef-ironie'],
    b('Graded TEF Assignment: Sarcasm, Repairs & Subtext', 'Devoir noté type TEF : ironie, hésitations et rectifications'),
    b('Complete a 6-clip single-play timed assignment decoding last-second reversals, diplomatic hedges, biting antiphrasis, and French litote.', 'Réussir un devoir noté chronométré type TEF B2 mêlant autocorrections, atténuations, sarcasme et litotes.'),
    [
      b('Solve 6 single-play timed B2 items (35s to 50s) across four alternating voices', 'Réussir 6 écoutes chronométrées B2 (35 s à 50 s) sur quatre voix alternées'),
      b('Avoid false starts, literal readings of sarcastic praise, and misread hedges', 'Déjouer faux départs, lecture littérale du sarcasme et pièges d’atténuation'),
      b('Pass the 50-second capstone mixing hesitation, percentage repair, and dry irony', 'Réussir la piste finale de 50 s mêlant hésitation, pourcentage rectifié et ironie'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Subtext & Self-Corrections', 'Devoir noté type TEF : sous-entendus et autocorrections B2'),
        b(
          '**2026 TEF B2 Assignment Rules**: Each recording plays **once** under a **35s to 50s timer** with **zero negative marking**. Never trust the **first figure** if a repair follows, read beneath **polite hedges**, and check **real facts** before taking any compliment at face value!',
          '**Règles du devoir TEF B2** : chaque extrait passe **une seule fois** sous **chrono de 35 s à 50 s** avec **zéro point négatif**. Méfiez-vous du **premier chiffre** avant la fin, lisez sous les **atténuations polies**, et vérifiez toujours les **faits concrets** derrière un compliment !',
        ),
      ),
      hear(
        'Allô Marc, c’est Sophie du dépôt nord. Le transporteur dépose les palettes de matériel informatique porte quatre… euh non pardon, porte six, tout au bout du parking, à quatorze heures trente au lieu de treize heures trente. Préviens le gardien pour qu’il ouvre la barrière.',
        b('Which gate and arrival time did Sophie finally confirm?', 'Quelle porte et quel horaire Sophie a-t-elle finalement confirmés ?'),
        [
          b('Gate 6 at 2:30 p.m.', 'La porte 6 à 14 h 30'),
          b('Gate 4 at 1:30 p.m.', 'La porte 4 à 13 h 30'),
          b('Gate 6 at 1:30 p.m.', 'La porte 6 à 13 h 30'),
          b('Gate 4 at 2:30 p.m.', 'La porte 4 à 14 h 30'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Euh non pardon, porte six… à quatorze heures trente au lieu de treize heures trente" corrects gate 4 -> 6 and sets time to 14:30.', 'Correction de porte 4 vers porte 6, puis horaire à 14 h 30 au lieu de 13 h 30.'),
        },
      ),
      hear(
        'Usager : Ah bravo pour les travaux en gare centrale ! Fermer l’unique ascenseur du quai trois pendant six mois sans installer de rampe provisoire, c’est vraiment d’une délicatesse exemplaire pour les voyageurs en fauteuil roulant ou avec poussette. Quelle réussite sociale !',
        b('What is the speaker actually denouncing in this station clip?', 'Que dénonce réellement le voyageur dans cet extrait en gare ?'),
        [
          b('Closing the only platform elevator for six months without providing a temporary ramp', 'La fermeture de l’unique ascenseur pendant six mois sans rampe provisoire'),
          b('The thoughtful installation of a new temporary ramp for wheelchairs', 'L’installation jugée exemplaire d’une rampe provisoire sur le quai'),
          b('The closure of platform 3 for a brief six-day repair', 'La fermeture du quai 3 pour six jours seulement'),
          b('Strollers blocking elevator doors on platform 3', 'Des poussettes qui bloquent l’accès à l’ascenseur en service'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Ah bravo", "délicatesse exemplaire", and "Quelle réussite sociale" are biting sarcasm condemning the absence of any temporary ramp.', 'Trois formules sarcastiques dénoncent l’absence totale de rampe pendant six mois de travaux.'),
        },
      ),
      hear(
        'Directrice : Alors… comment expliquer la fin de notre contrat avec l’agence numérique ? Disons plutôt que… pour ne rien vous cacher, ce n’est pas tant le tarif qui posait problème, nous étions prêts à payer, mais plutôt des livrables systématiquement hors délai qui bloquaient nos campagnes.',
        b('Why did the director actually end the contract with the digital agency?', 'Pourquoi la directrice a-t-elle réellement rompu le contrat avec l’agence ?'),
        [
          b('Deliverables repeatedly missed deadlines and stalled company campaigns', 'Les livrables arrivaient systématiquement en retard et bloquaient les campagnes'),
          b('The agency’s fees exceeded what the company was willing to pay', 'Les tarifs de l’agence dépassaient le budget accepté par l’entreprise'),
          b('The company cancelled all digital marketing campaigns permanently', 'L’entreprise a supprimé définitivement toutes ses campagnes numériques'),
          b('Only one minor deliverable arrived late at the very start of the year', 'Un seul livrable mineur a eu du retard en début d’année'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Ce n’est pas tant le tarif" clears pricing; "pour ne rien vous cacher… livrables systématiquement hors délai" names the real cause.', '« Ce n’est pas tant le tarif » écarte le prix ; le retard répété des livrables est la vraie cause.'),
        },
      ),
      hear(
        'Chroniqueur : Pour un dîner à quatre-vingt-dix euros par convive, on ne peut pas dire que la carte brille par son inventivité. Certes la vue sur le port demeure agréable, mais le poisson tiède et l’attente de quarante minutes entre deux plats ne resteront pas exactement un souvenir impérissable.',
        b('What does the food reviewer actually think of the restaurant?', 'Que pense véritablement le chroniqueur gastronomique de ce restaurant ?'),
        [
          b('Overpriced and underwhelming food and slow service, despite a pleasant harbor view', 'Cuisine banale et tiède et service lent pour un prix élevé, malgré la jolie vue'),
          b('An unforgettable culinary experience well worth ninety euros per guest', 'Une expérience culinaire mémorable qui vaut largement quatre-vingt-dix euros'),
          b('Creative dishes ruined solely by a noisy view over the harbor', 'Une carte très inventive gâchée uniquement par la vue sur le port'),
          b('Fast forty-second service paired with piping hot fish', 'Un service rapide et un poisson servi très chaud'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Two litotes ("ne peut pas dire que… brille par son inventivité", "ne resteront pas un souvenir impérissable") plus tepid fish and 40-minute wait signal clear disappointment.', 'Deux litotes sévères plus poisson tiède et quarante minutes d’attente condamnent le rapport qualité-prix.'),
        },
      ),
      hear(
        'Scolarité universitaire, bonjour. Pour valider votre bourse de mobilité, déposez le formulaire B quatre… euh attendez, je rectifie tout de suite : depuis lundi c’est le formulaire C deux qu’il faut téléverser sur votre espace, avant vendredi dix-sept heures, pas jeudi comme indiqué sur l’ancienne affiche.',
        b('What exact form and deadline must the student now follow?', 'Quel formulaire et quelle date limite l’étudiant doit-il respecter ?'),
        [
          b('Upload form C2 before Friday at 5:00 p.m.', 'Téléverser le formulaire C2 avant vendredi 17 h'),
          b('Submit form B4 before Thursday at 5:00 p.m.', 'Déposer le formulaire B4 avant jeudi 17 h'),
          b('Upload form C2 before Thursday as printed on the poster', 'Téléverser le formulaire C2 avant jeudi comme sur l’affiche'),
          b('Submit form B4 on Friday afternoon at the registrar office', 'Déposer le formulaire B4 vendredi au guichet papier'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('Both details get repaired: B4 -> C2 ("je rectifie… formulaire C deux"), and Thursday -> Friday 5 p.m. ("pas jeudi comme indiqué sur l’ancienne affiche").', 'Double rectification : formulaire C2 (plus B4) et vendredi 17 h (plus jeudi).'),
        },
      ),
      hear(
        'Conseiller : Alors, l’augmentation annoncée du stationnement résidentiel était de vingt pour cent… euh non pardon, quinze pour cent selon la délibération votée hier soir. Disons plutôt, pour ne rien vous cacher, que les commerçants ne débordent pas d’enthousiasme : payer quinze pour cent de plus pour des places toujours aussi rares, c’est vraiment d’une logique admirable !',
        b('Capstone check: what is the true figure and the merchants’ actual reaction?', 'Synthèse : quel est le chiffre exact et la vraie réaction des commerçants ?'),
        [
          b('A 15 % increase that merchants strongly criticize given scarce parking spaces', 'Une hausse de 15 % que les commerçants critiquent vivement vu le manque de places'),
          b('A 20 % increase warmly welcomed by merchants for its logic', 'Une hausse de 20 % saluée chaleureusement par les commerçants'),
          b('A 15 % fee reduction praising the council’s logical planning', 'Une baisse de 15 % qui comble d’enthousiasme les commerçants'),
          b('A 20 % rise approved without any complaint about scarce spaces', 'Une hausse de 20 % adoptée sans aucune plainte sur le manque de places'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('Catch all three layers: 20% repaired to 15% ("euh non pardon, quinze pour cent"), litote ("ne débordent pas d’enthousiasme"), and bitter sarcasm ("d’une logique admirable !").', 'Correction à 15 %, litote (« ne débordent pas d’enthousiasme ») et sarcasme final (« logique admirable »).'),
        },
      ),
      gap(
        P.completeText,
        'En écoute B2, corrigez le premier chiffre après « ___ », lisez la vraie cause après « pour ne rien vous ___ », et repérez la ___ derrière des mots négatifs comme « ne brille pas ».',
        [['pardon'], ['cacher'], ['litote']],
        {
          choices: [
            ['pardon', 'bravo', 'hélas'],
            ['cacher', 'oublier', 'payer'],
            ['litote', 'gratitude', 'ponctualité'],
          ],
          explain: b('Track repair (pardon), candid reveal (pour ne rien vous cacher), and understatement (litote).', 'Rectification (« pardon »), aveu (« pour ne rien vous cacher ») et « litote ».'),
        },
      ),
      ord(
        P.order,
        'Attendez la rectification finale avant de retenir le premier chiffre.',
        {
          tr: b('Wait for the final correction before keeping the first figure.', 'Attendez la rectification finale avant de retenir le premier chiffre.'),
          extra: ['toujours'],
          explain: b('Imperative reminder: Attendez la rectification finale + avant de + infinitive.', 'Rappel clair : Attendez la rectification finale avant de retenir le premier chiffre.'),
        },
      ),
      conj(
        'déjouer',
        b('Present tense (outsmarting sarcasm and self-correction traps)', 'Présent (déjouer les pièges d’ironie et de rectification)'),
        [
          ['je', 'déjoue'],
          ['tu', 'déjoues'],
          ['il / elle', 'déjoue'],
          ['nous', 'déjouons'],
          ['vous', 'déjouez'],
          ['ils / elles', 'déjouent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: keep ou stem throughout (je déjoue, nous déjouons, ils déjouent).', 'Verbe régulier en -er : radical déjou- constant (nous déjouons, ils déjouent).'),
        },
      ),
      dict(
        'On ne peut pas dire que cette annonce brille par sa clarté.',
        {
          voice: 'f2',
          hint: b('Watch subjunctive/indicative brille and final -é without e on clarté.', 'Attention à brille et à clarté sans e muet final.'),
        },
      ),
    ],
    [
      b('Always hold judgment until any "pardon", "en fait non", or "je rectifie" clears out outdated numbers or codes.', 'Attendez toujours qu’un éventuel « pardon », « en fait non » ou « je rectifie » annule ou confirme le chiffre initial.'),
      b('Read right past polite hesitations ("comment dire", "pour ne rien vous cacher") to grab the blunt problem.', 'Passez outre les hésitations polies pour capter le fait concret qui suit « pour ne rien vous cacher ».'),
      b('Compare glowing adjectives ("admirable", "bravo", "réussite") against the facts to spot sarcastic antiphrasis instantly.', 'Confrontez les éloges (« admirable », « bravo ») aux faits concrets pour démasquer l’antiphrase.'),
      b('Translate French litotes ("ne brille pas par", "ne déborde pas d’enthousiasme") into strong dissatisfaction.', 'Traduisez les litotes négatives en critique franche, jamais en demi-compliment.'),
    ],
    [
      ['une délibération', b('city council vote / resolution', 'décision votée par une assemblée municipale')],
      ['un livrable', b('a project deliverable', 'document ou travail attendu selon contrat')],
      ['impérissable', b('unforgettable / lasting (often ironic)', 'inoubliable (souvent ironique au négatif)')],
      ['téléverser', b('to upload (a file online)', 'envoyer un fichier sur une plateforme web')],
      ['hors délai', b('overdue / past the deadline', 'livré après la date limite prévue')],
    ],
  ),
];

export default lessons;

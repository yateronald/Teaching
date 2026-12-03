import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Decode who does what to whom fast in TEF listening dialogues and eliminate clunky noun repetition when speaking. You will master direct object pronouns (le, la, l’, les), indirect object pronouns (lui, leur), place and quantity pronouns (y, en), negative placement, and essential double-pronoun combinations.',
    'Décodez rapidement qui fait quoi à qui dans les dialogues du TEF et parlez sans répétitions lourdes en expression orale. Vous maîtriserez les pronoms COD (le, la, l’, les), COI (lui, leur), y et en, leur place à la forme négative et les doubles pronoms les plus fréquents.',
  ),
  outcomes: [
    b('Identify exact referents for le, la, l’, and les in fast audio clips', 'Retrouver aussitôt ce que remplacent le, la, l’ et les à l’écoute'),
    b('Use lui and leur accurately for people after verbs taking à', 'Employer lui et leur sans confusion de genre après les verbes avec à'),
    b('Replace places and quantities naturally with y and en', 'Remplacer lieux et quantités avec naturel grâce à y et en'),
    b('Place single and double pronouns cleanly in negative and past clauses', 'Placer correctement un ou deux pronoms au négatif et au passé'),
  ],
};

const C = 'tef26-gr-04';

const lessons: Lesson[] = [
  lesson(
    C, 1,
    ['tef26-gr-04-l1-cod-pronouns', 'tef26-gr-04-l1-pronoms-cod'],
    b('Direct object pronouns: le, la, l’, les', 'Pronoms COD : le, la, l’, les'),
    b('Track what is bought, signed, or sent across TEF conversations without repeating nouns.', 'Suivre ce qui est acheté, signé ou envoyé dans les dialogues du TEF sans répéter les noms.'),
    [
      b('Understand why pronouns carry crucial meaning in TEF CO and EO', 'Comprendre le rôle décisif des pronoms en CO et en EO'),
      b('Choose between le, la, l’, and les by gender and number', 'Choisir entre le, la, l’ et les selon le genre et le nombre'),
      b('Place COD pronouns before the conjugated verb or infinitive', 'Placer le pronom COD devant le verbe conjugué ou l’infinitif'),
    ],
    12,
    [
      exam(
        b('Why pronouns unlock TEF listening & speaking', 'Pourquoi les pronoms font gagner des points au TEF'),
        b('In TEF **Compréhension orale** (40 Q, 40 min, single play) and **Compréhension écrite** (40 Q, 60 min), speakers almost never repeat a noun twice. Catching **l’**, **la**, or **les** tells you whether an order was cancelled or confirmed. In **Expression orale**, replacing nouns smoothly lifts you cleanly from A1 into A2-B1.', 'En **Compréhension orale** (40 Q, 40 min, écoute unique) et en **CE** (40 Q, 60 min), les locuteurs évitent de répéter un nom deux fois. Saisir **l’**, **la** ou **les** permet de savoir si une commande a été annulée ou validée. En **Expression orale**, les pronoms marquent le passage du A1 vers A2-B1.'),
      ),
      card(
        b('Direct object pronouns (COD)', 'Les pronoms compléments directs (COD)'),
        b('A **COD** receives the action directly (no preposition *à* or *de*): *Je lis **le rapport** -> Je **le** lis.* *J’appelle **ma collègue** -> Je **l’**appelle.* Position: directly **before the conjugated verb** (*Je **les** prends*), or directly **before the infinitive** in two-verb phrases (*Je vais **le** lire*).', 'Un **COD** reçoit l’action directement (sans *à* ni *de*) : *Je lis **le rapport** -> Je **le** lis.* *J’appelle **ma collègue** -> Je **l’**appelle.* Place : juste **avant le verbe conjugué** (*Je **les** prends*) ou juste **avant l’infinitif** (*Je vais **le** lire*).'),
        {
          table: {
            head: [b('Noun replaced', 'Nom remplacé'), b('COD', 'Pronom COD'), b('Example', 'Exemple')],
            rows: [
              [b('masc. singular', 'masc. singulier'), 'le / l’', 'Le contrat ? Je le signe. / Je l’envoie.'],
              [b('fem. singular', 'fém. singulier'), 'la / l’', 'La facture ? Je la paie. / Je l’imprime.'],
              [b('plural (m. or f.)', 'pluriel (m. ou f.)'), 'les', 'Les dossiers ? Nous les vérifions.'],
            ],
          },
        },
      ),
      flash(
        b('Core COD forms in context', 'Pronoms COD en contexte'),
        [
          ['le', b('him / it (masculine singular)', 'remplace un nom masculin singulier')],
          ['la', b('her / it (feminine singular)', 'remplace un nom féminin singulier')],
          ['l’', b('him / her / it before vowel or h', 'élision devant voyelle ou h muet')],
          ['les', b('them (masculine or feminine plural)', 'remplace un nom pluriel')],
          ['je le prends', b('I will take it (masc.)', 'placement devant un seul verbe')],
          ['je vais l’envoyer', b('I am going to send it', 'placement devant l’infinitif')],
        ],
      ),
      hear(
        'Bonjour madame, vous prenez la tarte aux fraises ? Oui, je la prends, et je vais aussi prendre deux baguettes bien cuites.',
        b('What does "la" refer to in the customer’s answer?', 'Que remplace « la » dans la réponse de la cliente ?'),
        [
          b('The strawberry tart', 'La tarte aux fraises'),
          b('The two well-baked baguettes', 'Les deux baguettes bien cuites'),
          b('The bakery receipt', 'Le ticket de caisse'),
          b('The bread basket', 'La corbeille à pain'),
        ],
        { voice: 'f', timer: 35 },
      ),
      doc(
        {
          look: 'sms',
          title: b('SMS from Neighbour', 'SMS de votre voisine'),
          text: 'Salut ! Ton colis est arrivé chez le gardien ce matin. Je l’ai récupéré pour toi à midi et je te l’apporte ce soir vers 18 h 30.',
        },
        b('Where is the parcel right now?', 'Où se trouve le colis maintenant ?'),
        [
          b('With the neighbour, who picked it up at noon', 'Chez la voisine, qui l’a récupéré à midi'),
          b('Still waiting at the building caretaker’s desk', 'Toujours chez le gardien de l’immeuble'),
          b('Lost at the local post office', 'Perdu au bureau de poste du quartier'),
          b('Delivered directly to the workplace', 'Livré directement sur le lieu de travail'),
        ],
        { timer: 40 },
      ),
      mc(P.word, ['l’', 'le', 'lui', 'y'], {
        fr: 'Tu as déjà lu ce contrat ? Oui, je ___ ai lu hier soir.',
        explain: b('Before vowel/auxiliary ai, le contracts to l’.', 'Devant la voyelle de ai, le s’élide en l’.'),
      }),
      mc(P.word, ['les', 'leur', 'en', 'la'], {
        fr: 'Mes clés ! Où sont-elles ? Tu ___ as posées sur la table de l’entrée.',
      }),
      pairs(
        P.match,
        [
          ['Je vois le médecin.', 'Je le vois.'],
          ['Elle invite sa collègue.', 'Elle l’invite.'],
          ['Nous envoyons les dossiers.', 'Nous les envoyons.'],
          ['Tu écoutes la radio.', 'Tu l’écoutes.'],
          ['Ils attendent leurs amis.', 'Ils les attendent.'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Cette annonce immobilière est intéressante : je vais ___ lire attentivement, puis je vais ___ montrer à mon conjoint pour savoir s’il ___ aime.',
        [['la'], ['la'], ['l’']],
        {
          choices: [
            ['la', 'le', 'lui'],
            ['la', 'les', 'leur'],
            ['l’', 'la', 'y'],
          ],
          explain: b('Annonce is feminine singular -> la lire, la montrer, il l’aime (before vowel).', 'Annonce est féminin singulier -> la lire, la montrer, il l’aime (devant voyelle).'),
        },
      ),
      ord(P.order, 'Je vais les appeler demain matin.', {
        extra: ['leur', 'en'],
        tr: 'I am going to call them tomorrow morning.',
      }),
      dict('Vous pouvez la lire et la signer aujourd’hui.', {
        voice: 'm',
        hint: b('Notice la placed before both infinitives lire and signer.', 'Remarquez la placé devant chaque infinitif : la lire, la signer.'),
      }),
    ],
    [
      b('COD pronouns (le, la, l’, les) replace direct nouns with no preposition.', 'Les pronoms COD (le, la, l’, les) remplacent un nom direct sans préposition.'),
      b('Place the pronoun directly before the conjugated verb, or before the infinitive if there is one.', 'Placez le pronom avant le verbe conjugué, ou avant l’infinitif s’il y en a un.'),
      b('Before a vowel or silent h (including avoir in passé composé), le and la become l’.', 'Devant une voyelle ou un h muet (même devant ai/as/a), le et la deviennent l’.'),
    ],
    [
      ['le gardien', b('building caretaker', 'concierge d’immeuble')],
      ['récupérer', b('to pick up, collect', 'aller chercher quelque chose')],
      ['le conjoint', b('spouse, partner', 'mari, femme ou partenaire')],
      ['attentivement', b('carefully', 'avec beaucoup d’attention')],
      ['l’annonce immobilière (f.)', b('housing listing', 'offre de logement à louer ou acheter')],
    ],
  ),

  lesson(
    C, 2,
    ['tef26-gr-04-l2-coi-pronouns', 'tef26-gr-04-l2-pronoms-coi'],
    b('Indirect object pronouns: lui and leur', 'Pronoms COI : lui et leur'),
    b('Master lui and leur after verbs taking à + person and avoid the classic gender and plural traps.', 'Maîtriser lui et leur après les verbes avec à + personne en évitant les pièges de genre et d’accord.'),
    [
      b('Recognise verbs taking à + person (parler à, téléphoner à, répondre à)', 'Reconnaître les verbes suivis de à + personne'),
      b('Use lui for both him and her, and leur without -s for plural people', 'Utiliser lui pour homme ou femme, et leur sans -s au pluriel'),
      b('Distinguish direct verbs (aider, appeler) from indirect verbs (téléphoner à)', 'Séparer les verbes directs (aider, appeler) des verbes indirects (téléphoner à)'),
    ],
    12,
    [
      trap(
        b('Two giant COI traps: lui = him OR her, and leur NEVER takes -s!', 'Deux pièges COI majeurs : lui = homme OU femme, et leur est invariable !'),
        b('**Trap 1:** **lui** replaces **à + any singular person**, male OR female! *Je téléphone à **ma mère** -> Je **lui** téléphone* (NEVER *je la téléphone*). **Trap 2:** **leur** as a pronoun before a verb **never takes -s**: *Je parle à mes clients -> Je **leur** parle* (NEVER *je leurs parle*).', '**Piège 1 :** **lui** remplace **à + une personne**, homme OU femme ! *Je téléphone à **ma mère** -> Je **lui** téléphone* (jamais *je la téléphone*). **Piège 2 :** **leur** pronom devant un verbe **ne prend jamais de -s** : *Je parle à mes clients -> Je **leur** parle* (jamais *je leurs parle*).'),
      ),
      card(
        b('Direct (COD) vs Indirect (COI) verbs', 'Verbes directs (COD) contre indirects (COI)'),
        b('Common **COI (à + person -> lui / leur)** verbs: **parler à, téléphoner à, répondre à, écrire à, envoyer à, donner à, prêter à, demander à, expliquer à, offrir à**. Watch out for false friends that are **direct (COD -> le / la / les)** in French: **appeler qqn, aider qqn, écouter qqn, regarder qqn, attendre qqn, remercier qqn**.', 'Verbes **COI courants (à + personne -> lui / leur)** : **parler à, téléphoner à, répondre à, écrire à, envoyer à, donner à, prêter à, demander à, expliquer à, offrir à**. Attention aux verbes **directs (COD -> le / la / les)** en français : **appeler qqn, aider qqn, écouter qqn, regarder qqn, attendre qqn, remercier qqn**.'),
        {
          ex: [
            ['J’appelle la cliente, puis je lui envoie le devis.', 'I call the client, then I send her the quote.'],
            ['Les voisins ont demandé le code, alors je leur ai répondu.', 'The neighbours asked for the code, so I answered them.'],
          ],
        },
      ),
      flash(
        b('High-frequency COI verbs & pronouns', 'Verbes COI et pronoms essentiels'),
        [
          ['lui', b('to him / to her (singular)', 'à + une personne (homme ou femme)')],
          ['leur', b('to them (plural, no -s)', 'à + plusieurs personnes (invariable)')],
          ['téléphoner à', b('to phone someone (COI -> lui/leur)', 'verbe indirect : lui téléphoner')],
          ['répondre à', b('to reply to someone (COI -> lui/leur)', 'verbe indirect : lui répondre')],
          ['demander à', b('to ask someone (COI -> lui/leur)', 'verbe indirect : lui demander')],
          ['appeler quelqu’un', b('to call someone (COD -> le/la/les)', 'verbe direct : l’appeler')],
        ],
      ),
      hear(
        'Tu as appelé les candidats pour confirmer l’horaire d’entretien ? Pas encore, mais je leur envoie un courriel tout de suite et j’appelle madame Roy dans cinq minutes.',
        b('How is the speaker going to contact the candidates?', 'Comment le locuteur va-t-il contacter les candidats ?'),
        [
          b('By sending them an email right away', 'En leur envoyant un courriel tout de suite'),
          b('By phoning all of them in five minutes', 'En les appelant tous dans cinq minutes'),
          b('By cancelling today’s interviews', 'En annulant les entretiens d’aujourd’hui'),
          b('Through Ms Roy after the meeting', 'Par l’intermédiaire de madame Roy'),
        ],
        { voice: 'm2', timer: 35 },
      ),
      mc(P.word, ['lui', 'la', 'elle', 'leur'], {
        fr: 'Sophie attend notre confirmation. Je vais ___ écrire dès ce midi.',
        explain: b('Écrire à Sophie -> lui écrire (even for a woman).', 'Écrire à Sophie -> lui écrire (même pour une femme).'),
      }),
      mc(P.word, ['leur', 'les', 'leurs', 'lui'], {
        fr: 'Les nouveaux locataires ont posé une question, alors le gardien ___ a expliqué le règlement.',
        explain: b('Expliquer à + plural people -> leur (never leurs).', 'Expliquer à + plusieurs personnes -> leur (sans -s).'),
      }),
      sort(
        b('Does this verb take COD (le/la/les) or COI (lui/leur)?', 'Ce verbe demande-t-il un COD ou un COI ?'),
        [b('Direct COD (le / la / les)', 'COD direct (le / la / les)'), b('Indirect COI (lui / leur)', 'COI indirect (lui / leur)')],
        [
          ['aider mon collègue', 0],
          ['appeler la cliente', 0],
          ['écouter les candidats', 0],
          ['parler à mon chef', 1],
          ['téléphoner à ma mère', 1],
          ['répondre aux clients', 1],
        ],
      ),
      gap(
        P.completeText,
        'Ma sœur m’a laissé un message : je ___ réponds ce soir. Quant à mes collègues, je vais ___ appeler demain, puis je ___ donnerai les billets.',
        [['lui'], ['les'], ['leur']],
        {
          choices: [
            ['lui', 'la', 'leur'],
            ['les', 'leur', 'lui'],
            ['leur', 'les', 'leurs'],
          ],
          explain: b('répondre à ma sœur -> lui; appeler mes collègues -> les; donner à mes collègues -> leur.', 'répondre à ma sœur -> lui ; appeler mes collègues -> les ; donner à mes collègues -> leur.'),
        },
      ),
      ord(P.order, 'Nous allons leur expliquer le nouveau règlement.', {
        extra: ['les', 'leurs'],
        tr: 'We are going to explain the new rule to them.',
      }),
      say(
        'D’accord, je lui téléphone tout de suite pour confirmer.',
        'Okay, I will phone him/her right away to confirm.',
        { tip: b('Keep je lui together smoothly before téléphone.', 'Enchaînez je lui sans pause devant téléphone.') },
      ),
      dict('Tu as vu Julie ? Oui, je lui ai parlé devant la banque.', {
        voice: 'f',
        hint: b('Watch the verb parler à (lui ai parlé) without adding -e to parlé.', 'Parler à prend lui ai parlé (pas d’accord sur le participe parlé).'),
      }),
    ],
    [
      b('COI pronouns lui (singular) and leur (plural, never -s) replace à + person.', 'Les pronoms COI lui (singulier) et leur (pluriel, sans -s) remplacent à + personne.'),
      b('Lui serves for both men and women: je lui parle (à Marc ou à Julie).', 'Lui s’emploie pour un homme comme pour une femme : je lui parle.'),
      b('Watch direct verbs: appeler, aider, écouter, attendre take le/la/les, NOT lui/leur.', 'Attention aux verbes directs : appeler, aider, écouter, attendre prennent le/la/les.'),
    ],
    [
      ['le devis', b('price quote, estimate', 'document indiquant le coût prévu')],
      ['l’entretien (m.)', b('job interview', 'rencontre pour un recrutement')],
      ['le règlement', b('rules, regulations', 'ensemble des règles d’un lieu')],
      ['confirmer', b('to confirm', 'valider officiellement')],
      ['laisser un message', b('to leave a message', 'enregistrer une note vocale ou écrite')],
    ],
  ),

  lesson(
    C, 3,
    ['tef26-gr-04-l3-pronouns-y-and-en', 'tef26-gr-04-l3-pronoms-y-et-en'],
    b('Pronouns y and en in everyday exchanges', 'Les pronoms y et en dans les échanges'),
    b('Replace places and à-phrases with y, and quantities or de-phrases with en across menus, audio clips, and calls.', 'Remplacer lieux et expressions avec à par y, et quantités ou expressions avec de par en dans les dialogues du TEF.'),
    [
      b('Use y for places (à / dans / chez / sur + place) and à + thing/idea', 'Utiliser y pour les lieux et à + chose ou idée'),
      b('Use en for partitives (du/de la/des), numbers, and de + thing', 'Utiliser en pour les partitifs, les quantités et de + chose'),
      b('Avoid dropping en when answering with a number or quantity', 'Ne jamais oublier en dans une réponse avec un nombre'),
    ],
    13,
    [
      card(
        b('How y and en divide the French pronoun map', 'La répartition claire entre y et en'),
        b('Use **y** to replace **a place** (*Tu vas **à Québec** ? -> Oui, j’**y** vais*) or **à + thing/idea** (*Tu penses **à ton examen** ? -> Oui, j’**y** pense*). Use **en** to replace **du / de la / des** (*Il reste **du pain** ? -> Oui, il **en** reste*), **quantities/numbers** (*Combien de valises avez-vous ? -> J’**en** ai deux*), or **de + thing** (*Tu as besoin **de ce formulaire** ? -> Oui, j’**en** ai besoin*).', '**y** remplace un **lieu** (*Tu vas **à Québec** ? -> J’**y** vais*) ou **à + chose/idée** (*Tu penses **à ton examen** ? -> J’**y** pense*). **en** remplace **du / de la / des** (*Il reste **du pain** ? -> Il **en** reste*), une **quantité / un nombre** (*Combien de valises ? -> J’**en** ai deux*) ou **de + chose** (*Tu as besoin **de ce formulaire** ? -> J’**en** ai besoin*).'),
        {
          ex: [
            ['Vous allez souvent à la bibliothèque ? Oui, j’y vais le mardi.', 'Do you often go to the library? Yes, I go there on Tuesdays.'],
            ['Tu veux du sucre ? Non merci, je n’en prends jamais.', 'Do you want some sugar? No thanks, I never take any.'],
          ],
        },
      ),
      trap(
        b('Never drop en before a number or quantity!', 'Ne supprimez jamais en devant un nombre ou une quantité !'),
        b('In English you say *I have two*; in French, **en is mandatory** whenever the noun is omitted after a number or quantity word (*beaucoup, assez, trois, aucun*): *Vous avez des frères ? -> Oui, j’**en** ai deux.* *Il y a des places ? -> Non, il n’y **en** a aucune.*', 'En français, **en est obligatoire** dès que le nom disparaît après un nombre ou une expression de quantité (*beaucoup, assez, trois, aucun*) : *Vous avez des frères ? -> Oui, j’**en** ai deux.* *Il y a des places ? -> Non, il n’y **en** a aucune.*'),
      ),
      doc(
        {
          look: 'menu',
          title: b('Café du Marché - Lunch Note', 'Café du Marché - Ardoise du midi'),
          text: 'FORMULE MIDI : 16 EUR\nSoupe ou salade + plat du jour.\nDésolés ! Il n’y a plus de soupe à la tomate aujourd’hui, mais il en reste encore à l’oignon !',
        },
        b('Which soup can customers still order today?', 'Quelle soupe les clients peuvent-ils encore commander ?'),
        [
          b('Onion soup', 'La soupe à l’oignon'),
          b('Tomato soup', 'La soupe à la tomate'),
          b('Both tomato and onion soups', 'Les deux soupes au choix'),
          b('Neither soup; only salad is left', 'Aucune soupe, seulement de la salade'),
        ],
        { timer: 40 },
      ),
      hear(
        'Tu vas souvent au centre sportif ce mois-ci ? Oui, j’y vais trois fois par semaine pour nager, mais je n’en parle pas trop parce que j’y vais tôt le matin !',
        b('How often does the woman go to the sports centre?', 'À quelle fréquence va-t-elle au centre sportif ?'),
        [
          b('Three times a week, early in the morning', 'Trois fois par semaine, tôt le matin'),
          b('Once a month with colleagues', 'Une fois par mois avec des collègues'),
          b('Every evening after swimming class', 'Tous les soirs après son cours'),
          b('She has stopped going there this month', 'Elle n’y va plus ce mois-ci'),
        ],
        { voice: 'f2', timer: 35 },
      ),
      dlg(
        b('TEF EO-A simulation: reserving city bikes', 'Simulation TEF EO-A : réserver des vélos'),
        b('Lucas phones a rental shop to check bike availability and drop by.', 'Lucas téléphone à un magasin de location pour savoir s’il reste des vélos.'),
        [['Lucas', 'm'], ['Vendeuse', 'f']],
        [
          [1, 'Bonjour, Location Vélo Centre, que puis-je pour vous ?', 'Hello, Central Bike Rental, how can I help you?'],
          [0, 'Bonjour ! Est-ce qu’il vous reste des vélos électriques pour cet après-midi ?', 'Hello! Do you have any electric bikes left for this afternoon?'],
          [1, {
            options: [
              'Oui, il en reste trois pour cet après-midi.',
              'Oui, il y reste trois pour cet après-midi.',
              'Oui, il les reste trois pour cet après-midi.',
              'Oui, il reste trois pour cet après-midi.',
            ],
            explain: b('Quantity with il reste requires en: il en reste trois.', 'Une quantité après il reste exige en : il en reste trois.'),
          }],
          [0, {
            options: [
              'Super ! Gardez-en un pour moi, s’il vous plaît : j’y passe dans vingt minutes.',
              'Super ! Gardez-y un pour moi, s’il vous plaît : j’en passe dans vingt minutes.',
              'Super ! Gardez un pour moi : je le passe dans vingt minutes.',
              'Super ! Gardez-le un pour moi : j’y viens dans vingt minutes.',
            ],
            explain: b('One bike (quantity) -> en; passing by the shop (place) -> j’y passe.', 'Un vélo (quantité) -> en ; passer au magasin (lieu) -> j’y passe.'),
          }],
          [1, 'C’est noté à votre nom ! À tout de suite.', 'Booked under your name! See you shortly.'],
        ],
        true,
      ),
      mc(P.word, ['y', 'en', 'le', 'lui'], {
        fr: 'Tu es déjà allé à Trois-Rivières ? Non, je n’___ suis jamais allé.',
      }),
      mc(P.word, ['en', 'y', 'les', 'des'], {
        fr: 'Combien de valises emportez-vous pour ce voyage ? Nous ___ prenons deux seulement.',
      }),
      pairs(
        P.match,
        [
          ['Je vais au bureau.', 'J’y vais.'],
          ['Je viens du bureau.', 'J’en viens.'],
          ['Elle achète des pommes.', 'Elle en achète.'],
          ['Il pense à son examen.', 'Il y pense.'],
          ['Il reste du pain.', 'Il en reste.'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Tu as besoin de ce formulaire ? Oui, j’___ ai besoin. Tu vas ___ déposer à la mairie aujourd’hui ? Oui, j’___ vais cet après-midi.',
        [['en'], ['le'], ['y']],
        {
          choices: [
            ['en', 'y', 'le'],
            ['le', 'en', 'lui'],
            ['y', 'en', 'là'],
          ],
          explain: b('avoir besoin de -> en; déposer le formulaire -> le; aller à la mairie -> y.', 'avoir besoin de -> en ; déposer le formulaire -> le ; aller à la mairie -> y.'),
        },
      ),
      ord(P.order, 'Il n’y en a plus dans le réfrigérateur.', {
        extra: ['des', 'les'],
        tr: 'There is none left in the refrigerator.',
      }),
      dict('Des billets ? Oui, j’en ai acheté quatre ce matin.', {
        voice: 'm2',
        hint: b('No agreement on acheté after en (stay masculine singular!).', 'Pas d’accord sur acheté après en (reste invariable).'),
      }),
    ],
    [
      b('y replaces places (à, dans, chez, sur + place) and à + thing/idea.', 'y remplace un lieu (à, dans, chez, sur) ou à + chose/idée.'),
      b('en replaces du / de la / des, quantities, numbers, and de + thing.', 'en remplace du / de la / des, une quantité, un nombre ou de + chose.'),
      b('Keep en before the verb whenever a number/quantity appears without its noun (j’en ai deux).', 'Gardez toujours en devant le verbe quand un nombre apparaît sans son nom (j’en ai deux).'),
    ],
    [
      ['la formule midi', b('lunch set menu', 'menu fixe proposé à midi')],
      ['la barquette', b('punnet, small container', 'petite boîte pour fruits ou plats')],
      ['le réfrigérateur', b('refrigerator', 'appareil pour garder les aliments au froid')],
      ['emporter', b('to take along / carry', 'prendre avec soi en voyage')],
      ['avoir besoin de', b('to need', 'devoir disposer de quelque chose')],
    ],
  ),

  lesson(
    C, 4,
    ['tef26-gr-04-l4-negation-past-double-pronouns', 'tef26-gr-04-l4-negation-passe-et-doubles-pronoms'],
    b('Pronouns in negation, past & doubles', 'Pronoms au négatif, au passé et doubles pronoms'),
    b('Keep pronouns cleanly attached in negative and passé composé sentences and decode frequent double-pronoun pairs.', 'Placer les pronoms sans erreur au négatif et au passé composé, et décoder les doubles pronoms fréquents.'),
    [
      b('Wrap ne… pas around pronoun + conjugated verb (Je ne le vois pas)', 'Placer ne… pas autour du bloc pronom + verbe conjugué'),
      b('Apply standard double-pronoun order (me le, le lui, il y en a)', 'Respecter l’ordre des doubles pronoms (me le, le lui, il y en a)'),
      b('Understand who gives/sends what in fast workplace emails and calls', 'Décoder qui envoie quoi à qui dans les courriels et appels'),
    ],
    13,
    [
      card(
        b('Negative blocks & essential double pronouns', 'Négation et doubles pronoms essentiels'),
        b('**1. Negation:** **ne** goes before the pronoun, **pas** goes after the conjugated verb or auxiliary: *Je **ne le** vois **pas**.* *Je **n’y** suis **pas** allé.* With an infinitive, wrap the modal verb: *Je **ne vais pas** l’appeler.* **2. Double pronouns:** **me/te/nous/vous** comes before **le/la/les**, and **le/la/les** comes before **lui/leur**, with **y** before **en** (*il **y en** a*).', '**1. Négation :** **ne** précède le pronom et **pas** suit le verbe conjugué ou l’auxiliaire : *Je **ne le** vois **pas**.* *Je **n’y** suis **pas** allé.* Avec un infinitif : *Je **ne vais pas** l’appeler.* **2. Doubles pronoms :** **me/te/nous/vous** précède **le/la/les**, **le/la/les** précède **lui/leur**, et **y** précède **en** (*il **y en** a*).'),
        {
          table: {
            head: [b('Pattern', 'Modèle'), b('Order', 'Ordre'), b('Example', 'Exemple')],
            rows: [
              [b('Negation (simple/past)', 'Négation (simple/passé)'), 'ne + pron. + verb + pas', 'Je ne l’ai pas reçu.'],
              ['me/te/nous/vous + COD', 'me/te/nous/vous + le/la/les', '1 -> 2', 'Tu me l’envoies ?'],
              ['COD + lui/leur', 'le/la/les + lui/leur', '2 -> 3', 'Je le lui donne.'],
              ['y + en', 'y + en (fixed order)', '4 -> 5', 'Il n’y en a plus.'],
            ],
          },
        },
      ),
      tip(
        b('TEF listening shortcut for double pronouns', 'Astuce d’écoute TEF pour les doubles pronoms'),
        b('When a speaker says *Je **le lui** ai déjà envoyé* or *Il **vous l’**a confirmé*, anchor your ear on the **recipient pronoun** (**lui, leur, vous, me**) first to know WHO gets the object, and link the **first pronoun** (**le/la/les**) back to the noun from the previous sentence.', 'Quand un locuteur dit *Je **le lui** ai déjà envoyé* ou *Il **vous l’**a confirmé*, repérez d’abord le **destinataire** (**lui, leur, vous, me**) pour savoir QUI reçoit, puis reliez **le/la/les** au nom cité juste avant.'),
      ),
      hear(
        'Madame, votre dossier de renouvellement était incomplet, alors le service des visas vous l’a renvoyé hier par courriel. Vous ne l’avez pas reçu dans votre boîte ?',
        b('What happened to the woman’s renewal file?', 'Qu’est-il arrivé au dossier de renouvellement de la dame ?'),
        [
          b('The visa office emailed it back to her yesterday because it was incomplete', 'Le service des visas le lui a renvoyé hier par courriel car il était incomplet'),
          b('She forgot to send the file to the visa office', 'Elle a oublié d’envoyer le dossier au service des visas'),
          b('The visa office approved it yesterday without changes', 'Le service des visas l’a accepté hier sans modification'),
          b('Her inbox rejected the message last week', 'Sa messagerie a bloqué l’envoi la semaine dernière'),
        ],
        { voice: 'm', timer: 40 },
      ),
      doc(
        {
          look: 'email',
          title: b('Monthly Report Update', 'Point sur le rapport mensuel'),
          text: 'Bonjour à tous,\nJ’ai terminé le rapport d’octobre et je l’ai envoyé au directeur ce matin. Il n’a pas encore eu le temps de le lire, mais je lui en parle cet après-midi à 14 h.\nBonne journée,\nMarc',
        },
        b('Has the director read the October report yet?', 'Le directeur a-t-il déjà lu le rapport d’octobre ?'),
        [
          b('No, he has not had time to read it yet', 'Non, il n’a pas encore eu le temps de le lire'),
          b('Yes, he discussed it with Marc this morning', 'Oui, il en a discuté avec Marc ce matin'),
          b('No, Marc forgot to send it to him before noon', 'Non, Marc a oublié de le lui envoyer avant midi'),
          b('Yes, and he rejected it at 2 p.m.', 'Oui, et il l’a refusé à 14 h'),
        ],
        { timer: 45 },
      ),
      mc(P.word, ['le lui', 'lui le', 'l’en', 'la lui'], {
        fr: 'Tu as prêté ton livre de grammaire à Karim ? Non, je ne ___ ai pas prêté.',
        explain: b('COD (le) always precedes COI (lui): le lui -> ne le lui ai pas prêté.', 'Le COD (le) précède toujours le COI (lui) : le lui.'),
      }),
      mc(P.word, ['y en', 'en y', 'y les', 'en'], {
        fr: 'Il reste des places pour l’atelier de vendredi ? Non, désolé, il n’___ a plus.',
      }),
      sort(
        b('Sort natural French word order from incorrect forms.', 'Distinguez l’ordre correct des phrases incorrectes.'),
        [b('Correct pronoun order', 'Ordre correct'), b('Incorrect order', 'Ordre incorrect')],
        [
          ['Je ne le connais pas.', 0],
          ['Je ne connais le pas.', 1],
          ['Il y en a deux.', 0],
          ['Il en y a deux.', 1],
          ['Tu me l’expliques ?', 0],
          ['Tu le m’expliques ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les photos de la fête ? Paul ne ___ a pas encore envoyées, mais il va ___ partager ce soir et il ___ enverra le lien par message.',
        [['les'], ['les'], ['nous']],
        {
          choices: [
            ['les', 'leur', 'en'],
            ['les', 'y', 'lui'],
            ['nous', 'on', 'les'],
          ],
          explain: b('les before a envoyées (with agreement -es!), les before partager, nous before enverra.', 'les devant a envoyées, les devant partager, nous devant enverra.'),
        },
      ),
      ord(P.order, 'Je ne vais pas lui poser cette question.', {
        extra: ['le', 'en'],
        tr: 'I am not going to ask him/her this question.',
      }),
      say(
        'Ne t’inquiète pas, je le lui explique tout de suite.',
        'Do not worry, I will explain it to him/her right away.',
        { tip: b('Keep le lui fluent as two light syllables before explique.', 'Prononcez le lui de façon fluide avant explique.') },
      ),
      dict('Non merci, je n’en veux plus pour aujourd’hui.', {
        voice: 'f2',
        hint: b('Watch the apostrophe in n’en and the -x at the end of veux.', 'Attention à l’apostrophe dans n’en et au -x final de veux.'),
      }),
    ],
    [
      b('Negation wraps pronoun + conjugated verb (Je ne le vois pas, Je n’y suis pas allé).', 'La négation encadre pronom + verbe conjugué (Je ne le vois pas, Je n’y suis pas allé).'),
      b('Double-pronoun order: me/te/nous/vous -> le/la/les -> lui/leur -> y -> en.', 'Ordre des doubles pronoms : me/te/nous/vous -> le/la/les -> lui/leur -> y -> en.'),
      b('Remember il y en a / il n’y en a plus as a fixed everyday block.', 'Retenez il y en a / il n’y en a plus comme un bloc fixe du quotidien.'),
    ],
    [
      ['le renouvellement', b('renewal', 'prolongation d’un document ou contrat')],
      ['incomplet / incomplète', b('incomplete', 'où il manque une pièce ou information')],
      ['renvoyer', b('to send back', 'retourner un document à quelqu’un')],
      ['prêter', b('to lend', 'donner temporairement à quelqu’un')],
      ['le lien', b('link (URL)', 'adresse internet cliquable')],
    ],
  ),

  lesson(
    C, 5,
    ['tef26-gr-04-l5-graded-assignment', 'tef26-gr-04-l5-devoir-note'],
    b('Graded TEF Assignment: Object Pronouns', 'Devoir noté type TEF : pronoms compléments'),
    b('Verify your command of COD, COI, y, en, and double pronouns under TEF exam timing and dialogue pressure.', 'Validez votre maîtrise des pronoms COD, COI, y, en et doubles pronoms en conditions chronométrées type TEF.'),
    [
      b('Resolve pronoun references instantly in timed notices and voicemails', 'Identifier sans hésiter le référent de chaque pronom en temps limité'),
      b('Complete a multi-turn administrative call using natural pronouns', 'Réussir un appel administratif avec des pronoms fluides'),
      b('Transcribe a synthesis double-pronoun sentence with zero errors', 'Écrire sans faute une dictée contenant deux pronoms'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: COD, COI, y & en', 'Devoir noté type TEF : COD, COI, y et en'),
        b('Solve these **10 exam-style tasks** modeled on TEF **Compréhension écrite** (40 Q, 60 min), **Compréhension orale** (40 Q, 40 min, single play, 0 penalty), and **EO Section A** phone inquiries. Fast pronoun decoding pushes you cleanly toward **NCLC 7** and **TEF IRN 2026 B1-B2**.', 'Réalisez ces **10 exercices type TEF** inspirés de la **CE**, de la **CO** (écoute unique, 0 pénalité) et de l’**EO section A**. Décoder chaque pronom à la volée sécurise votre progression vers le **NCLC 7** et le **TEF IRN 2026 B1-B2**.'),
      ),
      doc(
        {
          look: 'notice',
          title: b('Municipal Bulky Waste Pickup', 'Collecte municipale des encombrants'),
          text: 'AVIS AUX HABITANTS\nNe déposez pas vos vieux meubles sur le trottoir avant jeudi soir. Les équipes municipales les ramassent vendredi dès 6 h du matin.',
        },
        b('What does "les" refer to in the notice?', 'Que remplace « les » dans cet avis municipal ?'),
        [
          b('Old pieces of furniture', 'Les vieux meubles'),
          b('The municipal pickup crews', 'Les équipes municipales'),
          b('The neighbourhood sidewalks', 'Les trottoirs du quartier'),
          b('Residents’ rubbish bins', 'Les poubelles des habitants'),
        ],
        { timer: 45 },
      ),
      doc(
        {
          look: 'sms',
          title: b('SMS - Found Keys', 'SMS - Clés retrouvées'),
          text: 'Salut ! J’ai trouvé tes clés devant la porte d’entrée et je les ai laissées chez la concierge. Passe les prendre avant 19 h !',
        },
        b('Where should the owner go to get the keys?', 'Où le propriétaire doit-il aller récupérer ses clés ?'),
        [
          b('At the building concierge’s desk before 7 p.m.', 'Chez la concierge avant 19 h'),
          b('In front of the main entrance door', 'Devant la porte d’entrée'),
          b('At the neighbour’s apartment after 7 p.m.', 'Chez le voisin après 19 h'),
          b('At the local police station', 'Au commissariat du quartier'),
        ],
        { timer: 40 },
      ),
      hear(
        'Bonjour monsieur, vos billets de train pour Québec sont prêts. Je vous les envoie par courriel aujourd’hui, mais il n’y a plus de place côté fenêtre dans le train du matin.',
        b('How is the agent sending the train tickets?', 'Comment l’agente envoie-t-elle les billets de train ?'),
        [
          b('By email today', 'Par courriel aujourd’hui'),
          b('By postal mail tomorrow morning', 'Par la poste demain matin'),
          b('She asks him to pick them up at the station', 'Elle lui demande de venir les chercher à la gare'),
          b('She cancelled the morning seats completely', 'Elle a annulé les places du matin'),
        ],
        { voice: 'f', timer: 40 },
      ),
      hear(
        'Allô Claire, c’est Benoît. Le directeur veut absolument voir les factures d’octobre. Tu peux les lui apporter avant midi ? Moi, je n’y serai pas avant quatorze heures.',
        b('What does Benoît ask Claire to do?', 'Que demande Benoît à Claire ?'),
        [
          b('To bring the October invoices to the director before noon', 'D’apporter les factures d’octobre au directeur avant midi'),
          b('To send him the invoices at two o’clock', 'De lui envoyer les factures à quatorze heures'),
          b('To meet the director at two o’clock instead', 'De voir le directeur à quatorze heures'),
          b('To pay the October bills before leaving', 'De payer les factures d’octobre avant de partir'),
        ],
        { voice: 'm2', timer: 40 },
      ),
      mc(P.word, ['leur', 'les', 'lui', 'en'], {
        fr: 'Tu as répondu à tes clients ? Oui, je ___ ai téléphoné ce matin.',
      }),
      mc(P.word, ['en', 'y', 'les', 'des'], {
        fr: 'Vous achetez souvent des croissants ici ? Non, nous n’___ achetons jamais le matin.',
      }),
      gap(
        P.completeText,
        'Tu vas au marché ? Oui, j’___ vais vers 16 h. Si tu veux des fraises, j’___ achèterai deux barquettes et je ___ déposerai chez toi.',
        [['y'], ['en'], ['les']],
        {
          choices: [
            ['y', 'en', 'là'],
            ['en', 'les', 'y'],
            ['les', 'leur', 'en'],
          ],
          explain: b('aller au marché -> y; acheter des fraises (quantity) -> en; déposer les deux barquettes -> les.', 'aller au marché -> y ; acheter des fraises -> en ; déposer les deux barquettes -> les.'),
        },
      ),
      ord(P.order, 'Combien en avez-vous pris pour la réunion ?', {
        extra: ['y', 'leur'],
        tr: 'How many of them did you take for the meeting?',
      }),
      dlg(
        b('Capstone TEF EO-A check: confirming an application file', 'Bilan TEF EO-A : confirmer un dossier'),
        b('Amélie checks with the municipal agent whether her documents arrived.', 'Amélie vérifie auprès d’un agent municipal si son dossier complet a été reçu.'),
        [['Amélie', 'f2'], ['Agent', 'm']],
        [
          [1, 'Bonjour madame, service de l’état civil. Vous aviez une question sur votre dossier ?', 'Hello madam, civil registry office. Did you have a question about your file?'],
          [0, {
            options: [
              'Oui, bonjour ! J’ai envoyé le formulaire hier : est-ce que votre collègue l’a bien reçu ?',
              'Oui, bonjour ! J’ai envoyé le formulaire hier : est-ce que votre collègue lui a bien reçu ?',
              'Oui, bonjour ! J’ai envoyé le formulaire : votre collègue en a reçu bien ?',
              'Oui, bonjour ! J’ai envoyé le formulaire : votre collègue y a reçu ?',
            ],
            explain: b('Recevoir takes a direct object (le formulaire -> l’a bien reçu).', 'Recevoir demande un COD (le formulaire -> l’a bien reçu).'),
          }],
          [1, 'Un instant, je vérifie dans notre système. Avez-vous joint les deux justificatifs d’adresse ?', 'One moment, I am checking our system. Did you attach both proofs of address?'],
          [0, {
            options: [
              'Oui, j’en ai joint deux, comme indiqué sur le site.',
              'Oui, j’y ai joint deux, comme indiqué sur le site.',
              'Oui, j’ai joint deux, comme indiqué sur le site.',
              'Oui, je leur ai joint deux, comme indiqué sur le site.',
            ],
            explain: b('Keep en when replacing the noun after a number: j’en ai joint deux.', 'Gardez en devant le verbe quand un nombre suit sans nom : j’en ai joint deux.'),
          }],
          [1, 'Parfait, tout est complet ! Votre dossier est en cours de traitement.', 'Perfect, everything is complete! Your file is being processed.'],
        ],
        true,
      ),
      dict('Je lui en parle demain matin au bureau.', {
        voice: 'f',
        strict: true,
        prompt: b('Capstone dictation: listen once carefully, then write the exact double-pronoun sentence.', 'Dictée finale : écoutez une fois et transcrivez la phrase exacte avec les deux pronoms.'),
      }),
    ],
    [
      b('COD (le, la, l’, les) = direct; COI (lui, leur) = à + person; y = place/à + thing; en = de/quantity.', 'COD (le, la, l’, les) = direct ; COI (lui, leur) = à + personne ; y = lieu/à + chose ; en = de/quantité.'),
      b('Never omit en when a number stands alone (j’en prends deux, il n’y en a plus).', 'N’omettez jamais en devant un nombre isolé (j’en prends deux, il n’y en a plus).'),
      b('Always order me/te/nous/vous -> le/la/les -> lui/leur -> y -> en.', 'Respectez l’ordre : me/te/nous/vous -> le/la/les -> lui/leur -> y -> en.'),
    ],
    [
      ['les encombrants (m.)', b('bulky waste items', 'gros objets jetés (meubles, appareils)')],
      ['ramasser', b('to pick up, collect', 'prendre ce qui est déposé')],
      ['la facture', b('invoice, bill', 'document indiquant une somme à payer')],
      ['joindre', b('to attach, enclose', 'ajouter un document au dossier')],
      ['en cours de traitement', b('being processed', 'actuellement étudié')],
    ],
  ),
];

export default lessons;

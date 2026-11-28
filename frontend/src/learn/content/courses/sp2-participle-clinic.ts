import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Past participle agreement at B2 goes far beyond basic avoir rules. This complete clinic unifies preposed CODs, the blocking pronoun en, measure complements (couru, coûté, dormi), pronominal verbs like se laver vs se rendre compte, and participles followed by an infinitive (faire, laisser, voir).',
    'Au niveau B2, l’accord du participe passé dépasse la règle élémentaire d’avoir. Cet atelier complet réunit COD antéposé, pronom en, compléments de mesure (couru, coûté, dormi), verbes pronominaux (se laver vs se rendre compte) et participes suivis d’un infinitif (faire, laisser, voir).',
  ),
  outcomes: [
    b('Diagnose preposed COD vs COI, measure complements and the invariable pronoun en', 'Distinguer COD antéposé, COI, compléments de mesure et pronom en invariable'),
    b('Agree pronominal verbs cleanly, including reciprocal verbs and fixed exceptions', 'Accorder sans faute les verbes pronominaux et repérer les exceptions invariables'),
    b('Apply exact rules for faire, laisser, voir and entendre followed by an infinitive', 'Maîtriser fait, laissé, vu et entendu suivis d’un infinitif'),
    b('Proofread B2 essays and reports with complete participle precision', 'Relire des textes B2 avec une maîtrise totale du participe passé'),
  ],
};

const C = 'sp2-participle-clinic';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['avoir-preposed-cod-and-en-traps', 'avoir-cod-antepose-et-pieges-de-en'],
    b('avoir, preposed COD, en & measure traps', 'avoir, COD antéposé, en et compléments de mesure'),
    b('Separate genuine preposed CODs from COI pronouns, en and time/distance phrases.', 'Séparer les vrais COD antéposés des COI, du pronom en et des compléments de mesure.'),
    [
      b('Apply the « qui est-ce qui + verb + quoi/qui ? » test reliably', 'Appliquer avec rigueur le test « sujet + verbe + quoi / qui ? »'),
      b('Avoid agreeing after en or indirect pronouns (lui, leur)', 'Ne jamais accorder avec en ni avec un COI (lui, leur)'),
      b('Distinguish measure complements (les deux heures qu’il a dormi) from true CODs', 'Distinguer les compléments circonstanciels de mesure des vrais COD'),
    ],
    13,
    [
      card(
        b('Diagnostic test: COD before vs false COD', 'Test rapide : vrai COD antéposé ou faux COD ?'),
        b(
          'With **avoir**, agree **only** with a true **COD placed before** the verb (**que, la, les, l’, combien de, quel**). Watch three classic B2 false alarms:\n1) **COI pronouns (`lui`, `leur`, `à qui`)**: ask *parlé **à qui** ?* → NO agreement (*Je leur ai parlé*, *Les collègues à qui j’ai écrit*).\n2) **Pronoun `en`**: behaves as a neutral quantity → **invariable** (*Des erreurs, j’en ai corrigé dix*).\n3) **Time, weight, distance, price** (*combien ?* vs *quoi ?*): *Les trois heures qu’elle a couru* (how long? = **invariable**), vs *Les risques qu’elle a courus* (what did she run? = COD → **agreed**!).',
          'Avec **avoir**, on accorde **uniquement** avec un vrai **COD placé avant** le verbe (**que, la, les, l’, combien de, quel**). Déjouez trois faux amis B2 :\n1) **COI (`lui`, `leur`, `à qui`)** : question *parlé **à qui** ?* → **invariable** (*Je leur ai parlé*, *Les collègues à qui j’ai écrit*).\n2) **Pronom `en`** : reste en principe **invariable** (*Des erreurs, j’en ai corrigé dix*).\n3) **Mesure (durée, prix, poids, distance)** : *Les trois heures qu’elle a couru* (pendant combien de temps ? = **invariable**), mais *Les risques qu’elle a courus* (a couru quoi ? = COD → **accord** !).',
        ),
        {
          table: {
            head: [b('Case', 'Cas'), b('Example', 'Exemple'), b('Agreement?', 'Accord ?')],
            rows: [
              ['COD before', 'Les preuves qu’il a fournies', b('Yes (-ies)', 'Oui (-ies)')],
              ['COI before', 'Les amis à qui j’ai téléphoné', b('No', 'Non')],
              ['Pronoun en', 'Des livres ? J’en ai lu cinq.', b('No', 'Non')],
              ['Measure (how much/long)', 'Les dix euros que cela m’a coûté', b('No', 'Non')],
            ],
          },
        },
      ),
      trap(
        b('The treacherous « l’ » neutral pronoun!', 'Le pronom neutre « l’ » (= cela) !'),
        b(
          'When **l’** replaces an entire idea (**cela**), it is masculine singular → **no agreement** even if the sentence mentions a feminine noun earlier! Example: *Cette réunion était plus longue que je ne l’avais **prévu*** (*l’* = *qu’elle le serait* = neutral *cela*, NOT *la réunion*!).',
          'Quand **l’** reprend toute une proposition (**cela**), il est neutre masculin singulier → **pas d’accord** ! Exemple : *Cette réunion était plus longue que je ne l’avais **prévu*** (*l’* = *cela*, et non *la réunion* !).',
        ),
      ),
      flash(
        b('High-value B2 contrasts', 'Contrastes B2 essentiels'),
        [
          ['Les efforts qu’elle a faits', b('COD before -> faits agrees', 'COD avant : fait -> faits')],
          ['Les amies à qui j’ai écrit', b('COI (écrit à qui ?) -> invariable', 'COI avant : pas d’accord')],
          ['Des photos, j’en ai pris vingt.', b('Pronoun en -> invariable', 'avec en : pas d’accord')],
          ['plus dure que je ne l’avais imaginé', b('Neutral l’ (= cela) -> imaginé', 'l’ neutre (= cela) : invariable')],
          ['les dangers qu’ils ont courus', b('True COD (couru quoi ?) -> courus', 'sens figuré COD : accord')],
        ],
      ),
      sort(
        b('Sort into Agreed or Invariable.', 'Classez : Accord ou Invariable.'),
        [b('Agreed (-e / -s / -es)', 'Accordé'), b('Invariable', 'Invariable')],
        [
          ['Les lettres qu’elle a reçues', 0],
          ['Des lettres, elle en a reçu trois.', 1],
          ['Les trois heures qu’il a dormi', 1],
          ['Quelles solutions avez-vous trouvées ?', 0],
          ['La crise fut pire qu’on ne l’avait craint.', 1],
          ['Ces tâches, je les ai accomplies.', 0],
        ],
      ),
      mc(
        P.form,
        [
          'La négociation a été bien plus complexe que nous ne l’avions prévu.',
          'La négociation a été bien plus complexe que nous ne l’avions prévue.',
          'La négociation a été bien plus complexe que nous ne l’avions prévues.',
          'La négociation a été bien plus complexe que nous ne l’avons prévut.',
        ],
        {
          explain: b('l’ stands for « cela » (that the negotiation would be complex), so prévu stays invariable.', 'l’ remplace « cela » (le fait qu’elle soit complexe) : prévu reste invariable.'),
        },
      ),
      gap(
        P.complete,
        'Des brochures, j’en ai ___ plusieurs, mais celles que j’ai ___ hier étaient déjà périmées.',
        [['distribué'], ['relues']],
        {
          strict: true,
          choices: [
            ['distribué', 'distribuées', 'distribués'],
            ['relues', 'relu', 'relus'],
          ],
          explain: b('en blocks agreement (distribué); que replaces celles/brochures (relues).', 'en bloque l’accord (distribué) ; que reprend celles (relues).'),
        },
      ),
      ord(
        P.order,
        'Les vingt minutes que ce trajet a duré m’ont paru interminables.',
        {
          tr: b('The twenty minutes that this trip lasted seemed endless to me.', 'Les vingt minutes que ce trajet a duré m’ont paru interminables.'),
          extra: ['durées'],
          explain: b('Durer is intransitive (how long? = measure complement), so duré never agrees.', 'Durer exprime une durée (complément circonstanciel), donc duré reste invariable.'),
        },
      ),
      mc(
        P.form,
        [
          'Voici les collègues à qui j’ai transmis les consignes que tu avais rédigées.',
          'Voici les collègues à qui j’ai transmis les consignes que tu avais rédigé.',
          'Voici les collègues à qui j’ai transmis les consignes que tu avais rédigés.',
          'Voici les collègues à qui j’ai transmis les consignes que tu avais transmises.',
        ],
        {
          explain: b('À qui is a COI (transmis stays invariable); que = les consignes (f. pl. -> rédigées).', 'À qui est COI (transmis invariable) ; que = les consignes (f. pl. -> rédigées).'),
        },
      ),
    ],
    [
      b('Never agree avoir with COI pronouns (lui, leur, à qui), en, or neutral l’ (= cela).', 'Jamais d’accord d’avoir avec un COI (lui, leur, à qui), avec en ou avec l’ neutre (= cela).'),
      b('Measure complements (duré, dormi, coûté, pesé + how much) stay invariable; figurative CODs agree.', 'Les compléments de mesure restent invariables ; les vrais COD au sens figuré s’accordent.'),
      b('Always identify what que, quel or l’ actually replaces before adding -e or -s.', 'Vérifiez toujours ce que remplace que, quel ou l’ avant d’ajouter -e ou -s.'),
    ],
    [
      ['un complément de mesure', b('a measure complement (duration, price, distance)', 'indication de durée, poids ou prix')],
      ['périmé', b('expired / out of date', 'qui n’est plus valable')],
      ['transmettre une consigne', b('to pass on an instruction', 'communiquer une instruction')],
      ['prévoir', b('to foresee / anticipate', 'penser d’avance')],
    ],
  ),

  lesson(
    C,
    2,
    ['pronominal-reflexive-participles', 'accord-des-participes-pronominaux'],
    b('Pronominal verbs: se laver vs se parler', 'Verbes pronominaux : se laver vs se parler'),
    b('Master agreement of reflexive, reciprocal and essentially pronominal verbs.', 'Maîtriser l’accord des verbes pronominaux réfléchis, réciproques et essentiellement pronominaux.'),
    [
      b('Replace être mentally with avoir to find whether se is a COD or COI', 'Remplacer mentalement être par avoir pour savoir si se est COD ou COI'),
      b('Agree essentially pronominal verbs (s’enfuir, se souvenir) with the subject', 'Accorder les verbes essentiellement pronominaux avec le sujet'),
      b('Keep invariable expressions like se rendre compte, se parler, se plaire, se succéder', 'Laisser invariables se rendre compte, se parler, se plaire, se succéder'),
    ],
    13,
    [
      card(
        b('The secret: swap « être » for « avoir » in your head', 'Le secret : remplacer « être » par « avoir » dans sa tête'),
        b(
          'Even though pronominal verbs use **être**, most follow the **avoir** COD rule! Test by asking **« a [verbe] qui / quoi ? »**:\n• *Elle s’est lavée.* → *Elle a lavé qui ?* **se (= elle)**, before → **lavée**.\n• *Elle s’est lavé les mains.* → *Elle a lavé quoi ?* **les mains**, AFTER → **lavé** (se = COI « à elle »).\n• *Ils se sont écrit.* → *Ils ont écrit à qui ?* **se (COI)** → **écrit** (invariable).\n• *Les lettres qu’ils se sont écrites.* → *écrit quoi ?* **que (= les lettres)**, before → **écrites**!',
          'Bien que les pronominaux prennent **être**, la plupart suivent la règle d’**avoir** ! Demandez **« a [verbe] qui / quoi ? »** :\n• *Elle s’est lavée.* → *Elle a lavé qui ?* **se (= elle)**, avant → **lavée**.\n• *Elle s’est lavé les mains.* → *Elle a lavé quoi ?* **les mains**, APRÈS → **lavé** (se = COI « à elle »).\n• *Ils se sont écrit.* → *ont écrit à qui ?* **se (COI)** → **écrit**.\n• *Les lettres qu’ils se sont écrites.* → *écrit quoi ?* **que (= les lettres)**, avant → **écrites** !',
        ),
        {
          table: {
            head: [b('Type', 'Catégorie'), b('Example', 'Exemple'), b('Rule', 'Règle')],
            rows: [
              ['Essentially pronominal', 'Elles se sont souvenues / enfuies.', b('Agrees with subject', 'Accord avec le sujet')],
              ['Reflexive/reciprocal (se = COD)', 'Elles se sont regardées.', b('Agrees with se', 'Accord avec se')],
              ['COD after verb (body part…)', 'Elle s’est cassé la jambe.', b('No agreement', 'Pas d’accord')],
              ['Always indirect (parler à…)', 'Ils se sont parlé / succédé / plu.', b('Always invariable', 'Toujours invariable')],
            ],
          },
        },
      ),
      trap(
        b('Watch « se rendre compte » and « se plaire »!', 'Pièges : « se rendre compte » et « se plaire » !'),
        b(
          'In **Elles se sont rendu compte de l’erreur**, the COD is **compte** (after the verb!), so **rendu** is ALWAYS invariable—never *rendues compte*! Similarly, **plaire, sourire, mentir, nuire, succéder, téléphoner, ressembler** never take a direct object, so **se** is always COI → **Elles se sont plu**, **Elles se sont succédé**, **Ils se sont souri**.',
          'Dans **Elles se sont rendu compte de l’erreur**, le COD est **compte** (placé après) : **rendu** est donc TOUJOURS invariable ! De même, **plaire, sourire, mentir, nuire, succéder, téléphoner, ressembler** n’ont jamais de COD : **Elles se sont plu**, **Elles se sont succédé**, **Ils se sont souri**.',
        ),
      ),
      flash(
        b('Essential B2 pronominal patterns', 'Modèles pronominaux B2'),
        [
          ['Elles se sont souvenues du code.', b('Essentially pronominal -> agrees (-es)', 'essentiellement pronominal : accord sujet')],
          ['Elles se sont rendu compte du retard.', b('COD = compte (after) -> invariable', 'COD compte après le verbe : invariable')],
          ['Elle s’est coupé le doigt.', b('COD = le doigt (after) -> coupé', 'COD le doigt après le verbe : invariable')],
          ['Ils se sont parlé longtemps.', b('parler à quelqu’un -> invariable', 'COI réciproque : invariable')],
          ['Les cadeaux qu’ils se sont offerts', b('COD que (= cadeaux) before -> offerts', 'COD antéposé : accord avec cadeaux')],
        ],
      ),
      sort(
        b('Sort into Agreed or Invariable.', 'Classez : Accordé ou Invariable.'),
        [b('Agreed with subject / COD', 'Accordé'), b('Invariable', 'Invariable')],
        [
          ['Elles se sont enfuies par la cour.', 0],
          ['Elles se sont téléphoné ce matin.', 1],
          ['Elle s’est blessée en courant.', 0],
          ['Elle s’est blessé la cheville.', 1],
          ['Elles se sont rendu compte de tout.', 1],
          ['Les paroles qu’elles se sont dites', 0],
        ],
      ),
      mc(
        P.form,
        [
          'Après la réunion, mes collègues se sont rendu compte qu’ils s’étaient trompés de date.',
          'Après la réunion, mes collègues se sont rendus compte qu’ils s’étaient trompé de date.',
          'Après la réunion, mes collègues se sont rendus compte qu’ils s’étaient trompés de date.',
          'Après la réunion, mes collègues se sont rendu compte qu’ils s’étaient trompé de date.',
        ],
        {
          explain: b('se rendre compte -> rendu stays invariable; se tromper (essentially pronominal in this sense) -> trompés agrees.', 'se rendre compte -> rendu invariable ; se tromper -> trompés s’accorde avec ils.'),
        },
      ),
      gap(
        P.complete,
        'Elles se sont ___ dans le hall, se sont ___ pendant une heure, puis se sont ___ sur le choix du projet.',
        [['rencontrées'], ['parlé'], ['entendues']],
        {
          strict: true,
          choices: [
            ['rencontrées', 'rencontré', 'rencontrés'],
            ['parlé', 'parlées', 'parlés'],
            ['entendues', 'entendu', 'entendus'],
          ],
          explain: b('rencontrer qqn (se = COD -> rencontrées); parler à qqn (se = COI -> parlé); s’entendre (agree on -> entendues).', 'rencontrer qqn (COD -> rencontrées) ; parler à qqn (COI -> parlé) ; s’entendre (accord -> entendues).'),
        },
      ),
      pairs(
        P.match,
        [
          ['se succéder', b('to follow one another -> invariable', 'toujours invariable (succéder à)')],
          ['s’enfuir', b('to flee -> agrees with subject', 'essentiellement pronominal : accord sujet')],
          ['se plaire (à Lyon)', b('to enjoy living somewhere -> invariable', 'toujours invariable (plu)')],
          ['se rire de', b('to mock / make light of -> invariable', 'toujours invariable (ri)')],
          ['s’apercevoir de', b('to notice -> agrees with subject', 'accord avec le sujet (aperçus/es)')],
        ],
      ),
      ord(
        P.order,
        'Les deux sœurs se sont souri puis se sont serré la main.',
        {
          tr: b('The two sisters smiled at each other and then shook hands.', 'Les deux sœurs se sont souri puis se sont serré la main.'),
          extra: ['serrées'],
          explain: b('sourire à (COI -> souri); serrer quoi ? la main (COD after -> serré).', 'sourire à (COI -> souri) ; serrer quoi ? la main (COD après -> serré).'),
        },
      ),
    ],
    [
      b('Swap être for avoir to test whether se is COD (agree) or COI / before a trailing COD (invariable).', 'Remplacez être par avoir pour tester si se est COD ou COI.'),
      b('Essentially pronominal verbs (s’enfuir, se souvenir, s’apercevoir) agree with the subject.', 'Les verbes essentiellement pronominaux (s’enfuir, se souvenir, s’apercevoir) s’accordent avec le sujet.'),
      b('Keep se parler, se plaire, se succéder, se nuire, se sourire and se rendre compte invariable.', 'Se parler, se plaire, se succéder, se nuire, se sourire et se rendre compte restent invariables.'),
    ],
    [
      ['se rendre compte de', b('to realise (rendu invariable)', 'prendre conscience de')],
      ['se succéder', b('to succeed one another (invariable)', 'venir l’un après l’autre')],
      ['s’enfuir', b('to run away / flee (agrees)', 'partir en courant')],
      ['réciproque', b('reciprocal (each other)', 'action mutuelle')],
    ],
  ),

  lesson(
    C,
    3,
    ['faire-laisser-and-perception-infinitives', 'participes-suivis-d-un-infinitif-faire-laisser'],
    b('Participles before an infinitive: faire, laisser, voir', 'Participes suivis d’un infinitif : faire, laisser, voir'),
    b('Know when fait, laissé, vu and entendu agree or stay invariable before an infinitive.', 'Savoir quand fait, laissé, vu et entendu s’accordent ou restent invariables devant un infinitif.'),
    [
      b('Keep fait + infinitive invariable in every context', 'Laisser fait + infinitif toujours invariable'),
      b('Distinguish whether the preposed COD performs the infinitive action (vu, entendu, laissé)', 'Vérifier si le COD antéposé fait l’action de l’infinitif (vu, entendu, laissé)'),
      b('Keep dû, pu, voulu invariable before an implied infinitive', 'Laisser dû, pu, voulu invariables devant un infinitif sous-entendu'),
    ],
    13,
    [
      card(
        b('Who performs the infinitive action?', 'Qui fait l’action de l’infinitif ?'),
        b(
          'When a preposed COD sits before **participle + infinitive**, apply two crisp rules:\n1) **`fait` + infinitive is ALWAYS invariable**: *Les dossiers qu’elle a **fait** traduire* (never *faits*!).\n2) **Perception verbs (`vu, entendu, regardé, senti`) + `laissé`**: ask if the preposed COD **performs** the infinitive action:\n• *La pianiste que j’ai **entendue** jouer* → the pianist plays (COD does the action) → **entendue**!\n• *La sonate que j’ai **entendu** jouer* → the sonata is played by someone else (COD suffers the action) → **entendu**!\n*(Note: the 1990 spelling reform allows **laissé + infinitive** to remain invariable like **fait**, though traditional agreement **les enfants que j’ai laissés partir** remains very common.)*',
          'Lorsqu’un COD précède un **participe suivi d’un infinitif**, appliquez deux règles nettes :\n1) **`fait` + infinitif est TOUJOURS invariable** : *Les dossiers qu’elle a **fait** traduire*.\n2) **Verbes de perception (`vu, entendu, regardé, senti`) et `laissé`** : le COD fait-il l’action de l’infinitif ?\n• *La pianiste que j’ai **entendue** jouer* → la pianiste joue → **entendue** !\n• *La sonate que j’ai **entendu** jouer* → on joue la sonate (elle subit l’action) → **entendu** !\n*(Note : les rectifications de 1990 tolèrent **laissé + infinitif** invariable comme **fait**, mais l’accord traditionnel **les enfants que j’ai laissés partir** reste fréquent.)*',
        ),
        {
          table: {
            head: [b('Sentence', 'Phrase'), b('Who acts?', 'Qui agit ?'), b('Participle', 'Participe')],
            rows: [
              ['Les robes qu’elle a ___ faire', 'causative fait', 'fait (invariable)'],
              ['La chanteuse que j’ai ___ chanter', 'la chanteuse chante', 'entendue'],
              ['La chanson que j’ai ___ chanter', 'quelqu’un la chante', 'entendu'],
              ['Tous les efforts qu’il a ___ (faire)', 'implied infinitive', 'pu / voulu / dû'],
            ],
          },
        },
      ),
      tip(
        b('Implied infinitives: dû, pu, voulu', 'Infinitif sous-entendu : dû, pu, voulu'),
        b(
          'After **devoir, pouvoir, vouloir**, if an infinitive is implied, the participle does **not** agree: *Il a fait toutes les démarches qu’il a **pu** [faire]*, *Elle a obtenu toute l’aide qu’elle a **voulue***? Wait: *Elle a obtenu tous les résultats qu’elle a **voulu** [obtenir]* → **voulu** stays invariable! (Only *les livres qu’il a voulus* with no implied verb agrees.)',
          'Après **devoir, pouvoir, vouloir**, si un infinitif est sous-entendu, le participe reste invariable : *Il a fait toutes les démarches qu’il a **pu** [faire]* ; *Elle a obtenu tous les résultats qu’elle a **voulu** [obtenir]* → **pu** et **voulu** sont invariables !',
        ),
      ),
      flash(
        b('B2 infinitive-chain masterpieces', 'Cas types devant infinitif'),
        [
          ['les maisons qu’il a fait bâtir', b('fait + infinitive -> always fait', 'fait + infinitif : toujours invariable')],
          ['les actrices que j’ai vues entrer', b('the actresses enter -> vues', 'les actrices font l’action : vues')],
          ['la pièce que j’ai vu jouer', b('someone plays the play -> vu', 'la pièce subit l’action : vu')],
          ['les démarches qu’elle a pu', b('implied infinitive [faire] -> pu', 'infinitif sous-entendu : pu invariable')],
          ['les oiseaux que nous avons entendus chanter', b('the birds sing -> entendus', 'les oiseaux chantent : entendus')],
        ],
      ),
      sort(
        b('Sort into Agrees with COD or Stays Invariable.', 'Classez : S’accorde ou Reste invariable.'),
        [b('Agrees with COD', 'S’accorde avec le COD'), b('Stays invariable', 'Reste invariable')],
        [
          ['les comédiennes que j’ai vues répéter', 0],
          ['les scènes que j’ai vu tourner', 1],
          ['les meubles qu’elle a fait livrer', 1],
          ['la flûte que nous avons entendue résonner', 0],
          ['tous les livres qu’il a dû (lire)', 1],
          ['les coureuses que j’ai regardées sprinter', 0],
        ],
      ),
      mc(
        P.form,
        [
          'Les travaux qu’elle a fait réaliser ont transformé la maison qu’elle avait achetée.',
          'Les travaux qu’elle a faits réaliser ont transformé la maison qu’elle avait achetée.',
          'Les travaux qu’elle a fait réaliser ont transformé la maison qu’elle avait acheté.',
          'Les travaux qu’elle a faits réalisés ont transformé la maison qu’elle avait achetée.',
        ],
        {
          explain: b('fait + réaliser is always invariable; achetée agrees with la maison.', 'fait + infinitif reste toujours invariable ; achetée s’accorde avec la maison.'),
        },
      ),
      gap(
        P.complete,
        'La violoniste que j’ai ___ jouer ce soir a interprété une œuvre que j’avais souvent ___ enregistrer.',
        [['entendue'], ['entendu']],
        {
          strict: true,
          choices: [
            ['entendue', 'entendu', 'entendues'],
            ['entendu', 'entendue', 'entendues'],
          ],
          explain: b('La violoniste plays (entendue); someone else records the œuvre (entendu).', 'La violoniste joue (entendue) ; on enregistre l’œuvre (entendu).'),
        },
      ),
      dlg(
        b('Reviewing a cultural report', 'Relire une chronique culturelle'),
        b('Two editors check past participles before sending an article to print.', 'Deux rédacteurs vérifient les participes passés avant le bouclage.'),
        [['Éditrice', 'f'], ['Journaliste', 'm']],
        [
          [0, 'Dans ton deuxième paragraphe, tu as écrit « la pièce que j’ai vue monter à Lyon ». Tu es sûr ?', 'In your second paragraph, you wrote "la pièce que j’ai vue monter à Lyon". Are you sure?'],
          [1, {
            options: [
              'Oups, tu as raison ! La pièce ne monte pas toute seule : il faut écrire « que j’ai vu monter ».',
              'Si, la pièce est féminin, donc « vue » est obligatoire devant monter.',
              'Non, il faut écrire « que j’ai vu monté ».',
            ],
            explain: b('The play does not perform the action of staging; the director stages it -> vu monter.', 'La pièce subit l’action d’être montée -> vu monter.'),
          }],
          [0, 'Bien vu ! Et pour les décors, tu préfères « qu’ils ont faits construire » ou « qu’ils ont fait construire » ?', 'Good catch! And for the sets, "faits construire" or "fait construire"?'],
          [1, {
            options: [
              '« Qu’ils ont fait construire », sans s : fait suivi d’un infinitif reste toujours invariable !',
              '« Qu’ils ont faits construire », à cause de « les décors ».',
              '« Qu’ils ont fait construits ».',
            ],
            explain: b('fait + infinitive is always invariable: fait construire.', 'fait + infinitif reste toujours invariable : fait construire.'),
          }],
        ],
      ),
      write(
        b('B2 mini-review of a concert or exhibition', 'Courte critique B2 d’un spectacle ou d’une exposition'),
        b('Write 4–6 sentences (55–90 words) describing an event you attended: include one avoir + preposed COD, one en sentence, one pronominal verb, and one fait/vu + infinitive.', 'Écrivez 4 à 6 phrases (55–90 mots) sur un événement culturel en intégrant un COD antéposé avec avoir, une phrase avec en, un verbe pronominal au passé composé et un participe suivi d’un infinitif (fait/vu/entendu).'),
        55,
        90,
        [
          b('Correct preposed COD agreement with avoir', 'Accord juste du COD antéposé avec avoir'),
          b('Invariable participle with en and with fait + infinitive', 'Participe invariable avec en et avec fait + infinitif'),
          b('Accurate pronominal verb agreement', 'Accord exact du verbe pronominal'),
        ],
        'Les artistes que nous avons vus entrer sur scène hier soir ont immédiatement captivé la salle. Des applaudissements, le public en a offert pendant plusieurs minutes après le dernier morceau que le chef d’orchestre avait fait interpréter. À la sortie, les spectateurs se sont souri et se sont rendu compte qu’ils venaient de vivre une soirée mémorable.',
      ),
    ],
    [
      b('fait + infinitive is ALWAYS invariable (les dossiers qu’elle a fait traduire).', 'fait + infinitif est TOUJOURS invariable (les dossiers qu’elle a fait traduire).'),
      b('With vu, entendu, regardé, laissé + infinitive: agree only if the preposed COD performs the infinitive action.', 'Avec vu, entendu, regardé, laissé + infinitif : accord seulement si le COD fait l’action de l’infinitif.'),
      b('Implied infinitives after dû, pu, voulu keep the participle invariable.', 'Devant un infinitif sous-entendu après dû, pu, voulu, le participe reste invariable.'),
    ],
    [
      ['un chef d’orchestre', b('a conductor', 'personne qui dirige un orchestre')],
      ['interpréter', b('to perform (a piece)', 'jouer une œuvre musicale')],
      ['le bouclage', b('press deadline / sign-off', 'clôture finale d’un journal')],
      ['captiver', b('to captivate', 'retenir fortement l’attention')],
    ],
  ),
];

export default lessons;

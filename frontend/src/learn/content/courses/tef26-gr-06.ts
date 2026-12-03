import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF Expression Écrite Section A, Compréhension Écrite, and Compréhension Orale, understanding the exact order of past events separates A2 guesses from solid B1/B2 scores. Master how imparfait (background scene), passé composé (main event), and plus-que-parfait (earlier cause or flashback) work together inside news briefs, witness statements, and workplace incident reports.',
    'Dans la section A écrite comme en compréhension écrite et orale du TEF, situer avec exactitude l’ordre des faits passés fait passer du niveau A2 au niveau B1/B2 solide. Maîtrisez l’articulation entre imparfait (décor), passé composé (événement) et plus-que-parfait (cause antérieure) dans les faits divers, témoignages et rapports d’incident.',
  ),
  outcomes: [
    b('Flash back smoothly to earlier causes using the plus-que-parfait in Section A news briefs', 'Éclairer des faits antérieurs avec justesse au plus-que-parfait dans un fait divers'),
    b('Control avoir vs être, reflexive verbs, and past participle agreement before que / l’ / les', 'Maîtriser avoir ou être, les verbes pronominaux et l’accord du participe passé avec que / l’ / les'),
    b('Decode chronological time markers (la veille, auparavant, dès que, après que + indicatif) fast', 'Décoder rapidement les repères temporels (la veille, auparavant, dès que, après que + indicatif)'),
    b('Keep past-tense consistency under exam pressure across reading, listening, and writing', 'Maintenir la cohérence des temps du passé sous contrainte de temps à l’écrit et à l’oral'),
  ],
};

const DOC_ROSEMONT: Doc = {
  look: 'article',
  title: b('Faits divers - Montréal (Rosemont)', 'Faits divers - Montréal (Rosemont)'),
  text: 'Jeudi matin vers 6 h 45, alors qu’une neige épaisse recouvrait la rue Masson, une camionnette de livraison s’est immobilisée devant la boulangerie Leduc. En ouvrant la porte arrière, le chauffeur a découvert un sac de sport inconnu : un client distrait l’avait déposé là dix minutes plus tôt en confondant son propre coffre avec celui du livreur…',
};

const DOC_STM: Doc = {
  look: 'notice',
  title: b('STM - Avis aux usagers (Ligne verte)', 'STM - Avis aux usagers (Ligne verte)'),
  text: 'INFO RÉSEAU - 8 h 15\nLa circulation des rames a repris normalement entre Lionel-Groulx et Berri-UQAM.\nL’interruption survenue à 7 h 20 était due à un sac abandonné qu’un voyageur avait oublié sur le quai de la station Peel avant de monter dans le train.\nLes équipes de sécurité ont vérifié le bagage à 7 h 50 avant d’autoriser la réouverture.',
};

const DOC_LAFONTAINE: Doc = {
  look: 'article',
  title: b('Brève locale - Parc La Fontaine', 'Brève locale - Parc La Fontaine'),
  text: 'Dimanche après-midi, alors que de nombreuses familles profitaient des premiers rayons de soleil autour de l’étang, deux promeneurs ont remarqué une enveloppe épaisse posée sous un banc en bois. Quelqu’un avait visiblement essayé de la glisser entre deux planches, mais le vent l’avait fait ressortir…',
};

const DOC_LEVIS: Doc = {
  look: 'article',
  title: b('Actualité régionale - Traversier Québec-Lévis', 'Actualité régionale - Traversier Québec-Lévis'),
  text: 'Hier soir, la traversée de 20 h a dû être retardée de vingt-cinq minutes après la découverte d’un petit chien tremblant près de la rampe d’embarquement. D’après le capitaine, l’animal avait échappé à sa propriétaire une heure auparavant, alors qu’elle achetait son billet au guichet extérieur. Les deux complices ont pu être réunis juste avant le départ du navire.',
};

const DOC_RH_MEMO: Doc = {
  look: 'email',
  title: b('Objet : Incident d’accès au bâtiment B', 'Objet : Incident d’accès au bâtiment B'),
  text: 'Bonjour à toute l’équipe,\n\nCe matin à 8 h 05, plusieurs employés n’ont pas pu entrer par la porte principale du bâtiment B. La vérification informatique a montré que le service technique avait réinitialisé les cartes magnétiques la veille à 22 h pour une mise à jour de sécurité. Depuis 9 h, les nouveaux accès fonctionnent à nouveau.\n\nCordialement,\nSophie Gagnon, Ressources humaines',
};

const C = 'tef26-gr-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-06-l1-three-past-tenses', 'tef26-gr-06-l1-trois-temps-du-recit'],
    b('Three Past Tenses in a News Story', 'Les trois temps du fait divers'),
    b('Distinguish background, foreground action, and earlier cause using imparfait, passé composé, and plus-que-parfait.', 'Distinguer décor, action principale et cause antérieure grâce à l’imparfait, au passé composé et au plus-que-parfait.'),
    [
      b('Understand how TEF Section A rewards three-tense chronology', 'Comprendre comment la section A valorise les trois temps du récit'),
      b('Form the plus-que-parfait cleanly with imparfait auxiliary + past participle', 'Former le plus-que-parfait avec l’auxiliaire à l’imparfait + participe passé'),
      b('Separate scene-setting, main events, and earlier causes in a press brief', 'Distinguer décor, fait principal et fait antérieur dans un fait divers'),
    ],
    12,
    [
      exam(
        b('Why Section A needs the plus-que-parfait', 'Pourquoi le plus-que-parfait rapporte des points en section A'),
        b(
          'In TEF Expression Écrite Section A (80+ words; aim for **100-125 words**), writing only in the *passé composé* caps your score around A2 because events sound flat and listed. Dropping even **one or two plus-que-parfait verbs** to explain *why* an incident happened proves B1 chronological control.',
          'En section A écrite du TEF (80 mots minimum ; visez **100 à 125 mots**), enchaîner uniquement le *passé composé* limite souvent la note au niveau A2. Glisser **un ou deux verbes au plus-que-parfait** pour expliquer l’origine de l’incident démontre immédiatement la maîtrise chronologique B1.',
        ),
      ),
      card(
        b('Timeline of the three past tenses', 'Chronologie des trois temps du passé'),
        b(
          'Picture the story backward from the incident:\n- **Plus-que-parfait** (*avait / était + participe passé*) = happened **before** the main story.\n- **Imparfait** = the ongoing atmosphere or backdrop during the scene.\n- **Passé composé** = the concrete event that happens next.',
          'Situez les faits sur une ligne du temps :\n- **Plus-que-parfait** (*avait / était + participe passé*) = fait accompli **avant** le début du récit.\n- **Imparfait** = décor, météo, habitude ou action en cours pendant la scène.\n- **Passé composé** = événement ponctuel qui fait avancer l’histoire.',
        ),
        {
          table: {
            head: [b('Tense', 'Temps'), b('Role in the story', 'Rôle dans le récit'), b('Example', 'Exemple')],
            rows: [
              [b('Plus-que-parfait', 'Plus-que-parfait'), b('Earlier cause / flashback', 'Cause antérieure'), 'Le client avait oublié son sac.'],
              [b('Imparfait', 'Imparfait'), b('Scene / ongoing state', 'Décor / action en cours'), 'Il neigeait sur la rue Masson.'],
              [b('Passé composé', 'Passé composé'), b('Main action / turning point', 'Action ponctuelle'), 'Le chauffeur a ouvert la porte.'],
            ],
          },
          ex: [
            ['Quand les policiers sont arrivés, le témoin avait déjà pris une photo.', b('When the police arrived, the witness had already taken a photo.', 'Quand la police est arrivée, le témoin avait déjà pris une photo.')],
            ['La rue était calme, mais quelqu’un avait laissé la grille ouverte.', b('The street was quiet, but someone had left the gate open.', 'La rue était calme, mais quelqu’un avait laissé la grille ouverte.')],
          ],
        },
      ),
      flash(
        b('Essential chronology cues for Section A', 'Repères essentiels de chronologie (section A)'),
        [
          ['la veille', b('the day before (earlier past event)', 'le jour précédent dans un récit au passé')],
          ['quelques minutes plus tôt', b('a few minutes earlier', 'un court moment avant l’action principale')],
          ['auparavant', b('beforehand / previously', 'avant ce moment précis')],
          ['s’apercevoir que', b('to realize / notice that (être)', 'se rendre compte soudainement que')],
          ['avait disparu', b('had disappeared', 'était introuvable avant le constat')],
          ['s’était réfugié(e)', b('had taken shelter / hidden', 'était allé(e) se mettre à l’abri auparavant')],
        ],
      ),
      doc(
        DOC_ROSEMONT,
        b('According to this news lead, when did the absent-minded customer leave his gym bag?', 'D’après cette brève, à quel moment le client distrait a-t-il laissé son sac de sport ?'),
        [
          b('Ten minutes before the driver opened the back door', 'Dix minutes avant que le chauffeur ouvre la porte arrière'),
          b('After the driver stopped in front of the bakery and called police', 'Après que le chauffeur s’est arrêté et a appelé la police'),
          b('At the exact moment the snow started melting on Masson Street', 'Au moment exact où la neige fondait rue Masson'),
          b('The previous evening before the bakery closed for the night', 'La veille au soir avant la fermeture de la boulangerie'),
        ],
        {
          explain: b('« l’avait déposé là dix minutes plus tôt » uses the plus-que-parfait to place the action before the driver opened the van.', '« L’avait déposé là dix minutes plus tôt » utilise le plus-que-parfait pour situer l’acte avant l’ouverture de la porte.'),
        },
      ),
      conj(
        'prendre',
        b('plus-que-parfait', 'plus-que-parfait'),
        [
          ['j’', 'avais pris'],
          ['tu', 'avais pris'],
          ['il / elle', 'avait pris'],
          ['nous', 'avions pris'],
          ['vous', 'aviez pris'],
          ['ils / elles', 'avaient pris'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate prendre in the plus-que-parfait (participle: pris).', 'Conjuguez prendre au plus-que-parfait (participe passé : pris).'),
          explain: b('Avoir in the imparfait (avais, avais, avait, avions, aviez, avaient) + pris.', 'Auxiliaire avoir à l’imparfait + participe passé pris.'),
        },
      ),
      mc(
        P.best,
        [
          'Lorsqu’elle a vérifié son manteau, elle a vu que sa clé avait glissé par un trou dans la poche.',
          'Lorsqu’elle vérifiait son manteau, elle voit que sa clé glisse par un trou dans la poche.',
          'Lorsqu’elle a vérifié son manteau, elle avait vu que sa clé a glissé dans la poche.',
          'Lorsqu’elle avait vérifié son manteau, elle voyait que sa clé glissera par un trou.',
        ],
        {
          fr: 'Quelle phrase exprime clairement que la clé est tombée AVANT la vérification du manteau ?',
          explain: b('Checking and noticing happen at the story moment (passé composé); the key slipping through happened earlier (avait glissé).', 'La découverte se fait au passé composé (a vérifié / a vu) ; la chute antérieure prend le plus-que-parfait (avait glissé).'),
        },
      ),
      sort(
        b('Sort each sentence by its narrative role.', 'Classez chaque phrase selon son rôle dans le récit.'),
        [
          b('Imparfait (scene / backdrop)', 'Imparfait (décor / durée)'),
          b('Passé composé (main event)', 'Passé composé (action clé)'),
          b('Plus-que-parfait (earlier cause)', 'Plus-que-parfait (cause antérieure)'),
        ],
        [
          ['Les employés discutaient calmement près du comptoir.', 0],
          ['Tout à coup, l’alarme incendie a retenti dans le hall.', 1],
          ['Quelqu’un avait laissé brûler un croissant dans le four.', 2],
          ['Une odeur de fumée flottait dans la cuisine.', 0],
          ['Le gérant a immédiatement éteint l’appareil.', 1],
          ['Le technicien avait pourtant inspecté le four la veille.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Ce matin-là, la caissière ___ une carte bancaire près du terminal. Un étudiant pressé l’___ là quelques minutes auparavant pendant qu’il ___ ses livres.',
        [['a trouvé'], ['avait oubliée'], ['rangeait']],
        {
          choices: [
            ['a trouvé', 'trouvait', 'avait trouvé'],
            ['avait oubliée', 'oublie', 'oubliera'],
            ['rangeait', 'a rangé', 'avait rangé'],
          ],
          explain: b('Finding it = passé composé (a trouvé); leaving it earlier = plus-que-parfait with feminine agreement for l’ (avait oubliée); ongoing packing = imparfait (rangeait).', 'Découverte (a trouvé), oubli antérieur accordé avec l’ (avait oubliée), action simultanée en cours (rangeait).'),
        },
      ),
      ord(
        P.order,
        'Le livreur avait garé sa camionnette devant la boulangerie avant l’averse.',
        {
          tr: b('The delivery driver had parked his van in front of the bakery before the downpour.', 'Le livreur avait garé sa camionnette devant la boulangerie avant l’averse.'),
          extra: ['pendant'],
          explain: b('Le livreur avait garé + sa camionnette devant la boulangerie + avant l’averse.', 'Sujet + plus-que-parfait + lieu + repère d’antériorité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la veille', b('the day before', 'le jour d’avant')],
          ['deux heures auparavant', b('two hours earlier', 'deux heures plus tôt')],
          ['entre-temps', b('meanwhile / in the meantime', 'pendant ce temps')],
          ['dès que', b('as soon as', 'aussitôt que')],
          ['le lendemain', b('the next day', 'le jour suivant')],
        ],
      ),
      say(
        'Quand l’équipe est arrivée, le concierge avait déjà nettoyé l’entrée principale.',
        b('When the team arrived, the caretaker had already cleaned the main entrance.', 'Quand l’équipe est arrivée, le concierge avait déjà nettoyé l’entrée principale.'),
        { tip: b('Link est arrivée cleanly and stress déjà before nettoyé.', 'Liez « est arrivée » et marquez bien « déjà » devant le participe.') },
      ),
    ],
    [
      b('Plus-que-parfait = auxiliary (avoir or être) in the imparfait + past participle.', 'Plus-que-parfait = auxiliaire (avoir ou être) à l’imparfait + participe passé.'),
      b('Use imparfait for atmosphere, passé composé for key plot events, and plus-que-parfait for earlier causes.', 'Réservez l’imparfait au décor, le passé composé aux événements et le plus-que-parfait aux causes antérieures.'),
      b('Pairs like la veille, plus tôt, and auparavant naturally anchor a flashback in Section A.', 'Les repères la veille, plus tôt et auparavant introduisent naturellement un retour en arrière.'),
    ],
    [
      ['la veille', b('the day before', 'le jour précédent')],
      ['auparavant', b('beforehand / previously', 'plus tôt, avant ce fait')],
      ['s’apercevoir de', b('to realize / notice', 'prendre conscience de')],
      ['s’immobiliser', b('to come to a stop', 's’arrêter complètement')],
      ['distrait(e)', b('absent-minded', 'inattentif sur le moment')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-06-l2-auxiliaries-agreement', 'tef26-gr-06-l2-auxiliaires-et-accords'],
    b('Auxiliaries, Reflexives & Agreement Traps', 'Auxiliaires, pronominaux et pièges d’accord'),
    b('Master avoir vs être in the plus-que-parfait, reflexive verbs, and direct-object participle agreement.', 'Maîtriser le choix de l’auxiliaire, les verbes pronominaux et l’accord du participe passé au plus-que-parfait.'),
    [
      b('Choose between avait and était accurately, including transitive shifts (sortir, descendre)', 'Choisir entre avait et était sans erreur, y compris pour sortir, monter, descendre'),
      b('Apply reflexive plus-que-parfait forms (s’était caché, s’étaient rendu compte)', 'Conjuguer les verbes pronominaux au plus-que-parfait (s’était caché, s’étaient rendu compte)'),
      b('Spot direct-object agreement before que, l’, or les in TEF gap-fills', 'Maîtriser l’accord du participe passé avec un COD placé avant (que, l’, les)'),
    ],
    12,
    [
      trap(
        b('Two classic B1 auxiliary and agreement traps', 'Deux pièges classiques d’auxiliaire et d’accord'),
        b(
          '1. **Reflexive verbs always take être**, but they **do NOT agree** when the reflexive pronoun is indirect (*Elle s’était **lavé** les mains*, *Ils s’étaient **parlé***, *Elle s’était **rendu** compte*).\n2. **Avoir verbs agree ONLY with a direct object placed BEFORE the verb** (*la valise qu’il avait **déposée*** vs *Il avait **déposé** la valise*).',
          '1. **Les verbes pronominaux prennent toujours être**, mais restent **invariables** si le pronom réfléchi est COI (*Elle s’était **lavé** les mains*, *Ils s’étaient **parlé***, *Elle s’était **rendu** compte*).\n2. **Avec avoir, le participe s’accorde uniquement si le COD précède le verbe** (*la valise qu’il avait **déposée*** contre *Il avait **déposé** la valise*).',
        ),
      ),
      tip(
        b('The 2-second agreement check before clicking submit', 'Le test rapide d’accord en deux secondes'),
        b(
          'Ask: **« Avait quoi / qui ? »** If the answer appears **before** the verb (*la lettre qu’il avait écrite*, *les clés que j’avais perdues*), make the participle agree in gender and number. If the answer appears **after** or uses **à**, keep it invariable!',
          'Posez la question : **« Avait quoi / qui ? »** Si la réponse est placée **avant** le verbe (*la lettre qu’il avait écrite*, *les clés que j’avais perdues*), accordez le participe. Si elle vient **après** ou avec **à**, n’accordez pas !',
        ),
      ),
      flash(
        b('High-frequency être & reflexive forms at B1', 'Verbes clés avec être et pronominaux (B1)'),
        [
          ['était survenu(e)', b('had occurred unexpectedly', 'était arrivé soudainement')],
          ['s’était égaré(e)', b('had got lost / wandered off', 'avait perdu son chemin auparavant')],
          ['s’étaient aperçus de', b('had noticed (agrees with subject)', 'avaient remarqué quelque chose')],
          ['s’était rendu compte que', b('had realized that (rendu stays invariable)', 'avait pris conscience que')],
          ['avait sorti la boîte', b('had taken out the box (COD = avoir)', 'verbe transitif direct avec avoir')],
          ['était sorti(e) du métro', b('had stepped out of the metro (être)', 'déplacement sans COD = être')],
        ],
      ),
      conj(
        'arriver',
        b('plus-que-parfait', 'plus-que-parfait'),
        [
          ['il', 'était arrivé'],
          ['elle', 'était arrivée'],
          ['nous (m.)', 'étions arrivés'],
          ['vous (m.)', 'étiez arrivés'],
          ['ils', 'étaient arrivés'],
          ['elles', 'étaient arrivées'],
        ],
        {
          given: [2, 3],
          prompt: b('Conjugate arriver in the plus-que-parfait (watch gender and plural agreement).', 'Conjuguez arriver au plus-que-parfait (attention à l’accord).'),
          explain: b('With être, the past participle agrees with the subject: arrivée (f. sg.), arrivés (m. pl.), arrivées (f. pl.).', 'Avec être, le participe passé s’accorde avec le sujet en genre et en nombre.'),
        },
      ),
      mc(
        P.form,
        [
          'Voici l’enveloppe que la secrétaire avait glissée sous la porte la veille.',
          'Voici l’enveloppe que la secrétaire avait glissé sous la porte la veille.',
          'Voici l’enveloppe que la secrétaire était glissée sous la porte la veille.',
          'Voici l’enveloppe qu’a la secrétaire avait glissées sous la porte.',
        ],
        {
          fr: 'Complétez avec la forme exacte du participe passé.',
          explain: b('L’enveloppe (f. sg.) is the direct object placed before avait glissée via que -> feminine -e.', '« L’enveloppe » (fém. sing.) précède le verbe grâce à « que » : glissée.'),
        },
      ),
      mc(
        P.form,
        [
          'Les deux collègues ne s’étaient pas parlé depuis la réunion de mardi.',
          'Les deux collègues ne s’étaient pas parlés depuis la réunion de mardi.',
          'Les deux collègues n’avaient pas parlé se depuis la réunion de mardi.',
          'Les deux collègues s’étaient pas parlées depuis la réunion de mardi.',
        ],
        {
          fr: 'Choisissez l’accord exact avec le verbe pronominal parler à.',
          explain: b('On parle À quelqu’un (COI): « se » is indirect, so parlé never agrees!', 'On parle À quelqu’un (COI) : le participe « parlé » reste donc invariable.'),
        },
      ),
      hear(
        'Ici les pompiers de Québec. Quand notre équipe est montée sur le balcon du troisième étage, le chat du voisin s’était déjà réfugié sous un fauteuil de jardin pour fuir l’orage.',
        b('Why was the cat under the garden armchair?', 'Pourquoi le chat se trouvait-il sous le fauteuil de jardin ?'),
        [
          b('It had hidden there before the firefighters arrived to escape the storm.', 'Il s’y était caché avant l’arrivée des pompiers pour fuir l’orage.'),
          b('The firefighters put it there while they repaired the balcony.', 'Les pompiers l’y ont placé pendant la réparation du balcon.'),
          b('Its owner locked it outside after the storm ended.', 'Son propriétaire l’avait enfermé dehors après la fin de l’orage.'),
          b('It had fallen from the roof after the firefighters left.', 'Il était tombé du toit après le départ des pompiers.'),
        ],
        {
          timer: 35,
          voice: 'm',
          explain: b('« S’était déjà réfugié… pour fuir l’orage » indicates an earlier action before the rescue team climbed up.', '« S’était déjà réfugié… pour fuir l’orage » situe l’action avant l’intervention.'),
        },
      ),
      gap(
        P.completeText,
        'Dans la salle des archives, la stagiaire ___ compte que quelqu’un ___ les fenêtres ouvertes, alors que le directeur ___ le matériel informatique la veille.',
        [['s’était rendu'], ['avait laissé'], ['avait rangé']],
        {
          choices: [
            ['s’était rendu', 's’était rendue', 's’avait rendu'],
            ['avait laissé', 'avait laissées', 'était laissé'],
            ['avait rangé', 'était rangé', 'avait rangés'],
          ],
          explain: b('s’était rendu compte (invariable); avait laissé (COD les fenêtres follows, so invariable if we read « avait laissé les fenêtres ouvertes » -> wait: « les fenêtres » is AFTER avait laissé!); avait rangé (le matériel follows).', '« Rendu » reste invariable dans « se rendre compte » ; quand le COD suit le verbe (les fenêtres, le matériel), le participe avec avoir ne s’accorde pas.'),
        },
      ),
      sort(
        b('Sort each sentence into Agreement required or Participle stays invariable.', 'Classez : accord obligatoire ou participe invariable.'),
        [b('Agreement required', 'Accord obligatoire'), b('Participle invariable', 'Participe invariable')],
        [
          ['Les valises qu’elle avait préparées étaient déjà dans le couloir.', 0],
          ['Elle avait préparé ses valises la veille au soir.', 1],
          ['La cliente s’est rendu compte de son erreur à la gare.', 1],
          ['Les randonneurs s’étaient perdus dans le brouillard.', 0],
          ['Mes voisins se sont écrit plusieurs courriels.', 1],
          ['La porte était restée entrouverte toute la nuit.', 0],
        ],
      ),
      ord(
        P.order,
        'La fenêtre qu’ils avaient fermée la veille protégeait bien le bureau.',
        {
          tr: b('The window they had closed the day before protected the office well.', 'La fenêtre qu’ils avaient fermée la veille protégeait bien le bureau.'),
          extra: ['fermé'],
          explain: b('La fenêtre (f. sg.) precedes avait fermée via qu’, requiring the -e agreement.', '« La fenêtre » (fém. sing.) précède « avait fermée » via qu’ : accord en -e obligatoire.'),
        },
      ),
      pairs(
        b('Match each verb with its correct plus-que-parfait form (être vs avoir).', 'Associez chaque situation à l’auxiliaire exact au plus-que-parfait.'),
        [
          ['descendre l’escalier vite', 'Elle était descendue vite.'],
          ['descendre les cartons', 'Elle avait descendu les cartons.'],
          ['sortir du bureau à 19 h', 'Il était sorti à 19 h.'],
          ['sortir son passeport', 'Il avait sorti son passeport.'],
        ],
        true,
      ),
    ],
    [
      b('Reflexive verbs use être in the plus-que-parfait, but watch COI verbs like se parler and se rendre compte (no agreement).', 'Les verbes pronominaux prennent être, mais ceux avec COI (se parler, se rendre compte) restent invariables.'),
      b('Verbs like sortir, monter, descendre, rentrer switch from être to avoir as soon as they carry a direct object.', 'Sortir, monter, descendre et rentrer passent de être à avoir dès qu’ils ont un COD (elle avait sorti ses clés).'),
      b('With avoir, agreement happens ONLY when the direct object (que, l’, les) stands in front of the verb.', 'Avec avoir, l’accord ne se fait que si le COD précède le verbe (la clé qu’elle avait rangée).'),
    ],
    [
      ['survenir (être)', b('to occur unexpectedly', 'arriver de manière imprévue')],
      ['s’égarer (être)', b('to wander off / get lost', 'perdre son chemin')],
      ['se rendre compte de', b('to realize', 'comprendre soudainement')],
      ['un carton', b('a cardboard box', 'boîte d’emballage en carton')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-06-l3-chronology-connectors', 'tef26-gr-06-l3-connecteurs-et-ecoute'],
    b('Timed Simulation: Chronology & Witness Call', 'Simulation chronométrée : repères et appel témoin'),
    b('Process chronological connectors in timed reading notices, single-play audio flashes, and an interactive witness phone call.', 'Traiter les marqueurs chronologiques en lecture chronométrée, en écoute unique et lors d’un appel à un témoin.'),
    [
      b('Select the right tense after dès que, aussitôt que, depuis que, and après que', 'Choisir le bon temps après dès que, aussitôt que, depuis que et après que'),
      b('Use après avoir / après être + past participle to avoid choppy repetition', 'Remplacer les répétitions par après avoir / après être + participe passé'),
      b('Reconstruct exact timelines in timed TEF listening clips and a witness phone interview', 'Reconstituer la chronologie exacte en écoute unique et lors d’un appel téléphonique'),
    ],
    13,
    [
      card(
        b('Chronology connector toolkit', 'Boîte à outils chronologique'),
        b(
          'To link earlier and later actions smoothly:\n- **avant de + infinitif**: *Avant de quitter l’immeuble, il a vérifié l’alarme.*\n- **après avoir / être + participe passé**: *Après avoir fermé la boutique, elle a entendu un bruit.*\n- **dès que / aussitôt que**: triggers immediate succession (*Dès qu’il était parti, l’orage a éclaté* / *Dès qu’il est sorti…*).\n- **après que + indicatif**: standard TEF grammar always takes the **indicative** (*après qu’il était arrivé*, NOT subjunctive!).',
          'Pour enchaîner causes et conséquences dans le passé :\n- **avant de + infinitif** : *Avant de quitter l’immeuble, il a vérifié l’alarme.*\n- **après avoir / être + participe passé** : *Après avoir fermé la boutique, elle a entendu un bruit.*\n- **dès que / aussitôt que** : succession immédiate.\n- **après que + indicatif** : au TEF, la norme exige l’**indicatif** (*après qu’il avait terminé*, jamais le subjonctif !).',
        ),
        {
          table: {
            head: [b('Connector', 'Connecteur'), b('Structure', 'Construction'), b('Chronology', 'Sens temporel')],
            rows: [
              ['avant de', '+ infinitif', b('action comes later', 'avant une autre action')],
              ['après avoir / être', '+ participe passé', b('action happened earlier (same subject)', 'après un fait accompli (même sujet)')],
              ['après que', '+ indicatif', b('after (different subjects)', 'après un fait accompli (sujets différents)')],
              ['dès que / aussitôt que', '+ passé composé / plus-que-parfait', b('immediately after', 'immédiatement après')],
            ],
          },
        },
      ),
      doc(
        DOC_STM,
        b('According to the transit notice, which event happened FIRST?', 'Selon cet avis de la STM, quel événement s’est produit EN PREMIER ?'),
        [
          b('A passenger left a bag behind on the Peel station platform.', 'Un voyageur a oublié un sac sur le quai de la station Peel.'),
          b('Train service stopped between Lionel-Groulx and Berri-UQAM at 7:20 a.m.', 'La circulation a été interrompue entre Lionel-Groulx et Berri-UQAM à 7 h 20.'),
          b('Security teams inspected the suspicious bag at 7:50 a.m.', 'Les équipes de sécurité ont vérifié le bagage à 7 h 50.'),
          b('Normal metro service resumed across the green line at 8:15 a.m.', 'Le service normal a repris sur la ligne verte à 8 h 15.'),
        ],
        {
          timer: 45,
          explain: b('« qu’un voyageur avait oublié… avant de monter » happened before the 7:20 interruption.', 'L’oubli du sac (plus-que-parfait « avait oublié ») précède l’interruption de 7 h 20.'),
        },
      ),
      hear(
        'Bonjour, ici Claire Tremblay, gérante de l’Hôtel Frontenac à Québec. Je vous confirme que la fuite d’eau au quatrième étage a été réparée ce matin. En fait, un client avait laissé un robinet ouvert hier soir avant de partir à l’aéroport, mais le gardien de nuit s’en est aperçu à temps.',
        b('What happened before the client went to the airport?', 'Que s’était-il passé avant le départ du client pour l’aéroport ?'),
        [
          b('He had left a tap running in his room.', 'Il avait laissé un robinet ouvert dans sa chambre.'),
          b('He had alerted the night guard about a broken pipe.', 'Il avait prévenu le gardien de nuit d’une fuite.'),
          b('The hotel manager had already shut off water on the fourth floor.', 'La gérante avait déjà coupé l’eau au quatrième étage.'),
          b('The repair crew had finished fixing the bathroom.', 'L’équipe avait terminé la réparation dans la salle de bain.'),
        ],
        {
          timer: 40,
          voice: 'f2',
          explain: b('« Un client avait laissé un robinet ouvert… avant de partir » puts the oversight prior to departure.', 'Le plus-que-parfait « avait laissé » situe l’oubli avant son départ.'),
        },
      ),
      hear(
        'Flash circulation 17 h 30 sur le pont Jacques-Cartier : la voie de droite vient de rouvrir. Un camion de fruits avait perdu une partie de son chargement juste avant l’heure de pointe, ce qui avait bloqué deux voies pendant quarante minutes.',
        b('Why were two lanes blocked for forty minutes?', 'Pourquoi deux voies sont-elles restées bloquées pendant quarante minutes ?'),
        [
          b('A truck had spilled part of its fruit load right before rush hour.', 'Un camion avait perdu une partie de son chargement juste avant l’heure de pointe.'),
          b('Road crews were resurfacing the right lane ahead of evening traffic.', 'Des équipes réparaient l’asphalte de la voie de droite.'),
          b('A passenger bus had broken down after rush hour ended.', 'Un autobus était tombé en panne après l’heure de pointe.'),
          b('Police closed the bridge because of freezing rain.', 'La police avait fermé le pont à cause du verglas.'),
        ],
        {
          timer: 40,
          voice: 'm2',
          explain: b('« avait perdu une partie de son chargement juste avant l’heure de pointe » gives the prior cause.', '« Avait perdu… juste avant l’heure de pointe » explique la cause antérieure.'),
        },
      ),
      dlg(
        b('Phone interview: Museum night outage (Ottawa)', 'Appel témoin : panne au musée (Ottawa)'),
        b('You are a local journalist calling the night guard in Ottawa to pin down the exact timeline of a brief alarm.', 'Vous appelez le gardien de nuit d’un musée à Ottawa pour établir la chronologie exacte d’une alarme.'),
        [['Journaliste', 'f'], ['M. Lavoie (gardien)', 'm']],
        [
          [0, 'Bonsoir monsieur Lavoie. L’alarme s’est déclenchée à 23 h 10, mais aviez-vous déjà fait votre ronde ?', 'Good evening Mr. Lavoie. The alarm went off at 11:10 p.m., but had you already done your patrol?'],
          [1, {
            options: [
              'Oui, j’avais vérifié toutes les galeries vingt minutes plus tôt et chaque fenêtre était bien verrouillée.',
              'Oui, je vérifie toutes les galeries demain matin et tout est déjà fermé.',
              'Non, j’ai fait ma ronde pendant que l’alarme avait sonné toute la soirée.',
            ],
            explain: b('Checking 20 minutes before 23:10 calls for plus-que-parfait (avais vérifié) + imparfait state (était verrouillée).', 'La ronde effectuée vingt minutes plus tôt exige le plus-que-parfait (avais vérifié) et l’imparfait (était verrouillée).'),
          }],
          [0, 'Alors comment expliquez-vous le déclenchement dans l’aile nord ?', 'Then how do you explain the trigger in the north wing?'],
          [1, {
            options: [
              'En fait, un technicien avait oublié de refermer le détecteur de mouvement après sa visite de l’après-midi.',
              'Un technicien oubliera de fermer le détecteur demain après-midi.',
              'Après qu’un technicien aille fermé le détecteur, l’alarme s’est arrêtée.',
            ],
            explain: b('« avait oublié » explains the afternoon cause accurately before the evening alarm.', '« Avait oublié » situe l’erreur du technicien dans l’après-midi avant l’alarme du soir.'),
          }],
          [0, 'Merci beaucoup, cela rend toute la chronologie parfaitement claire.', 'Thank you very much, that makes the whole timeline completely clear.'],
        ],
        true,
      ),
      dict(
        'L’employée avait déjà vérifié les caméras avant l’arrivée des policiers.',
        {
          voice: 'm',
          hint: b('Watch déjà and the feminine agreement on L’employée (check had already checked = avait vérifié).', 'Attention aux accents sur « déjà » et « policiers » (auxiliaire avoir : vérifié ne s’accorde pas).'),
        },
      ),
      gap(
        P.completeText,
        '___ avoir verrouillé le portail, le directeur est rentré chez lui. Cependant, deux heures plus tard, on l’a rappelé parce que l’électricité ___ dans tout le bâtiment.',
        [['Après'], ['avait sauté'], ],
        {
          choices: [
            ['Après', 'Avant', 'Pendant'],
            ['avait sauté', 'sautera', 'saute'],
          ],
          explain: b('Après avoir + past participle (same subject: le directeur); avait sauté (power had gone out before the call).', '« Après avoir » exprime l’antériorité immédiate ; « avait sauté » explique la cause du rappel.'),
        },
      ),
      mc(
        P.form,
        [
          'Après que l’agent avait inspecté la boîte, les voyageurs ont pu remonter dans le train.',
          'Après que l’agent ait inspecté la boîte, les voyageurs ont pu remonter dans le train.',
          'Après que l’agent inspecterait la boîte, les voyageurs sont montés dans le train.',
          'Après que l’agent inspectant la boîte, les voyageurs ont monté dans le train.',
        ],
        {
          fr: 'Choisissez la construction conforme à la norme grammaticale du TEF après « après que ».',
          explain: b('In standard TEF French, après que takes the indicative (avait inspecté / a inspecté), never the subjunctive (ait inspecté)!', 'En norme TEF, « après que » est suivi de l’indicatif (avait inspecté), contrairement à « avant que » (+ subjonctif).'),
        },
      ),
      ord(
        P.order,
        'Dès qu’il a ouvert la porte, il a compris que quelqu’un était déjà entré.',
        {
          tr: b('As soon as he opened the door, he understood that someone had already entered.', 'Dès qu’il a ouvert la porte, il a compris que quelqu’un était déjà entré.'),
          extra: ['entre'],
          explain: b('Immediate reaction (a ouvert / a compris) + earlier intrusion (était déjà entré).', 'Enchaînement vif au passé composé suivi d’un fait antérieur au plus-que-parfait.'),
        },
      ),
      say(
        'Après avoir prévenu les pompiers, le voisin a découvert que la fumée venait d’un barbecue.',
        b('After alerting the firefighters, the neighbour discovered the smoke came from a barbecue.', 'Après avoir prévenu les pompiers, le voisin a découvert que la fumée venait d’un barbecue.'),
        { tip: b('Keep « Après avoir prévenu » brisk before pausing gently at the comma.', 'Enchaînez « Après avoir prévenu les pompiers » avant une courte pause à la virgule.') },
      ),
      pairs(
        P.match,
        [
          ['avant de partir', b('before leaving (same subject)', 'avant son propre départ')],
          ['après avoir vérifié', b('after checking (same subject)', 'après vérification préalable')],
          ['dès que la pluie a cessé', b('as soon as the rain stopped', 'aussitôt la pluie arrêtée')],
          ['après que le gardien était passé', b('after the guard had passed by', 'postérieur au passage du gardien')],
          ['à peine arrivé sur place', b('barely having arrived on scene', 'immédiatement à l’arrivée')],
        ],
      ),
    ],
    [
      b('Use après avoir / après être + past participle when the subject stays identical in both clauses.', 'Employez après avoir / après être + participe passé quand le sujet est identique.'),
      b('Remember the TEF rule: avant que takes the subjunctive, whereas après que takes the indicative.', 'Règle TEF : avant que + subjonctif, mais après que + indicatif (avait fait / a fait).'),
      b('In listening clips, catch time markers like la veille and juste avant to spot which event occurred first.', 'À l’écoute, repérez la veille et juste avant pour ordonner les événements sans confusion.'),
    ],
    [
      ['après que (+ indicatif)', b('after (followed by indicative)', 'conjonction suivie de l’indicatif')],
      ['dès que', b('as soon as', 'aussitôt que')],
      ['un chargement', b('a load / cargo', 'marchandise transportée')],
      ['verrouiller', b('to lock securely', 'fermer à clé ou par verrou')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-06-l4-section-a-workshop', 'tef26-gr-06-l4-atelier-section-a'],
    b('Section A Workshop: Weaving Flashbacks into Action', 'Atelier section A : intégrer les retours en arrière'),
    b('Edit faulty past-tense sequences, combine flashbacks with direct quotes, and write a full Section A continuation.', 'Corriger des ruptures temporelles, intégrer un retour en arrière avec citation et rédiger une suite de section A.'),
    [
      b('Place your plus-que-parfait explanation cleanly in beat 2 of a Section A story', 'Placer l’explication au plus-que-parfait au cœur du récit de section A'),
      b('Spot and eliminate present-tense slips inside past narratives', 'Repérer et supprimer les glissements involontaires au présent'),
      b('Write an 85-125 word Section A continuation mixing imparfait, passé composé, and plus-que-parfait', 'Rédiger une suite de section A (85 à 125 mots) mêlant les trois temps du passé'),
    ],
    13,
    [
      tip(
        b('Where to drop your plus-que-parfait beat in Section A', 'Où placer le plus-que-parfait dans votre suite de section A'),
        b(
          'Follow this crisp 3-beat plan:\n1. **Immediate move** (*Sans perdre un instant, les deux amis ont…*) - *passé composé* + *imparfait* detail.\n2. **The backstory clue** (*Un retraité du quartier avait égaré cette enveloppe la veille après être passé à la banque.*) - **plus-que-parfait**!\n3. **Warm resolution + short quote** (*« Je ne pensais jamais la revoir », a-t-il confié.*)',
          'Suivez ce schéma en trois temps :\n1. **Réaction immédiate** (*Sans perdre un instant, les deux promeneurs ont…*) au *passé composé* et *imparfait*.\n2. **L’explication antérieure** (*Un retraité du quartier avait égaré l’enveloppe la veille en sortant de la banque.*) au **plus-que-parfait** !\n3. **Dénouement humain + brève citation** (*« Je n’osais plus y croire », a-t-il confié.*)',
        ),
      ),
      doc(
        DOC_LAFONTAINE,
        b('Which continuation picks up DOC_LAFONTAINE cleanly with coherent past tenses and realistic logic?', 'Quelle phrase poursuit le fait divers du parc La Fontaine avec cohérence et justesse des temps ?'),
        [
          b('Intrigués, ils l’ont ramassée et y ont découvert des billets anciens qu’un collectionneur avait probablement perdus plus tôt.', 'Intrigués, ils l’ont ramassée et y ont découvert des billets anciens qu’un collectionneur avait probablement perdus plus tôt.'),
          b('Ils ouvrent l’enveloppe, trouvent une carte au trésor et partent immédiatement à l’aventure en hélicoptère.', 'Ils ouvrent l’enveloppe, trouvent une carte au trésor et partent immédiatement à l’aventure en hélicoptère.'),
          b('Alors il fait très beau à Montréal et les deux promeneurs rentrent manger une poutine au restaurant.', 'Alors il fait très beau à Montréal et les deux promeneurs rentrent manger une poutine au restaurant.'),
          b('Ils avaient jeté l’enveloppe dans l’étang avant de la remarquer sous le banc en bois.', 'Ils avaient jeté l’enveloppe dans l’étang avant de la remarquer sous le banc en bois.'),
        ],
        {
          timer: 45,
          explain: b('Maintains past narration (ont ramassée, ont découvert), resolves the envelope clue, and uses plus-que-parfait with masculine plural agreement (avait perdus).', 'Respecte les temps du passé, reprend l’indice de l’enveloppe et accorde le plus-que-parfait (avait perdus).'),
        },
      ),
      hear(
        'Point de presse du poste de quartier 21 : le colis suspect signalé ce matin devant le cinéma était finalement inoffensif. En vérifiant l’étiquette, les agents ont compris qu’un livreur pressé s’était trompé de numéro de rue deux heures plus tôt et l’avait déposé sur le mauvais trottoir.',
        b('How did the package end up outside the cinema?', 'Comment le colis s’est-il retrouvé devant le cinéma ?'),
        [
          b('A hurried courier had misread the street number two hours earlier.', 'Un livreur pressé s’était trompé d’adresse deux heures plus tôt.'),
          b('The cinema manager had ordered office supplies for the wrong day.', 'Le gérant du cinéma avait commandé du matériel pour le mauvais jour.'),
          b('Police had placed it there to test security staff.', 'La police l’y avait posé pour tester le personnel.'),
          b('A passerby dropped it while running to catch a bus.', 'Un passant l’avait laissé tomber en courant vers l’autobus.'),
        ],
        {
          timer: 45,
          voice: 'f',
          explain: b('« s’était trompé de numéro de rue deux heures plus tôt et l’avait déposé… » explains the mix-up.', '« S’était trompé… deux heures plus tôt » donne l’explication exacte.'),
        },
      ),
      mc(
        P.best,
        [
          'Soudain, la boulangère a reconnu la veste bleue que son apprenti avait suspendue près de l’entrée.',
          'Soudain, la boulangère reconnaît la veste bleue que son apprenti avait suspendu près de l’entrée.',
          'Soudain, la boulangère avait reconnu la veste bleue que son apprenti suspendait dès demain.',
          'Soudain, la boulangère a reconnu la veste bleue qu’a son apprenti avait suspendue.',
        ],
        {
          fr: 'Repérez la seule phrase sans faute de temps ni d’accord.',
          explain: b('Soudain -> passé composé (a reconnu); earlier action with feminine COD la veste que -> avait suspendue.', '« Soudain » appelle le passé composé (a reconnu) ; l’antériorité avec COD féminin « la veste que » exige « avait suspendue ».'),
        },
      ),
      gap(
        P.completeText,
        'Quand le technicien ___ le local technique, le sol ___ complètement sec, mais quelqu’un ___ la vanne d’eau principale la nuit précédente.',
        [['a inspecté'], ['était'], ['avait coupé']],
        {
          choices: [
            ['a inspecté', 'inspectait', 'avait inspecté'],
            ['était', 'a été', 'avait été'],
            ['avait coupé', 'coupait', 'coupe'],
          ],
          explain: b('a inspecté (single inspection event), était sec (ongoing state), avait coupé (earlier action the night before).', 'Action ponctuelle (a inspecté), état constaté (était), fait antérieur de la nuit précédente (avait coupé).'),
        },
      ),
      conj(
        'devenir',
        b('plus-que-parfait', 'plus-que-parfait'),
        [
          ['il', 'était devenu'],
          ['elle', 'était devenue'],
          ['nous (m.)', 'étions devenus'],
          ['vous (m.)', 'étiez devenus'],
          ['ils', 'étaient devenus'],
          ['elles', 'étaient devenues'],
        ],
        {
          given: [2, 3],
          prompt: b('Conjugate devenir in the plus-que-parfait (watch agreement with être).', 'Conjuguez devenir au plus-que-parfait (accord avec être).'),
          explain: b('Devenir uses être in compound tenses: il était devenu, elle était devenue, ils étaient devenus, elles étaient devenues.', 'Devenir se conjugue avec être : le participe s’accorde avec le sujet.'),
        },
      ),
      sort(
        b('Sort each draft sentence into Coherent B1 chronology or Tense/agreement error.', 'Classez chaque phrase de brouillon : chronologie cohérente ou erreur de temps / d’accord.'),
        [b('Coherent B1 chronology', 'Chronologie cohérente (B1)'), b('Tense / agreement error', 'Rupture de temps / erreur')],
        [
          ['La cliente a retrouvé le portefeuille qu’elle avait égaré la veille.', 0],
          ['Le serveur remarque soudain qu’un client avait oublié son parapluie.', 1],
          ['Alors que la pluie tombait fort, les agents ont fermé l’accès au parc.', 0],
          ['Les lettres qu’il avait écrites hier sont restées sur le bureau.', 0],
          ['Les lettres qu’il avait écrit hier ont disparu avant midi.', 1],
          ['Dès que l’alarme avait sonné hier soir, tout le monde sortit demain.', 1],
        ],
      ),
      ord(
        P.order,
        'Personne n’avait remarqué que la petite clé s’était glissée sous le siège arrière.',
        {
          tr: b('No one had noticed that the small key had slipped under the back seat.', 'Personne n’avait remarqué que la petite clé s’était glissée sous le siège arrière.'),
          extra: ['remarquer'],
          explain: b('Both noticing and slipping happened earlier (n’avait remarqué + s’était glissée with feminine agreement on la petite clé).', 'Double antériorité au plus-que-parfait avec accord féminin sur « s’était glissée ».'),
        },
      ),
      dict(
        'La boulangère avait préparé la commande la veille pour éviter tout retard.',
        {
          voice: 'f2',
          hint: b('Notice la veille (no extra words) and had prepared = avait préparé.', 'Vérifiez l’orthographe de « boulangère », « veille » et « préparé ».'),
        },
      ),
      write(
        b('Guided Section A Task: Continue the Québec Tramway Story (85-125 words)', 'Atelier Section A : poursuivre la brève du tramway (85-125 mots)'),
        b('Continue this lead: « Mardi vers 17 h 30, dans le tramway de Québec bondé à l’heure de pointe, un contrôleur a repéré un sac à dos bleu abandonné sous un siège isolé… » Include at least two plus-que-parfait verbs explaining how the bag got left behind, clear imparfait/passé composé shifts, and one brief direct quote.', 'Poursuivez cette amorce : « Mardi vers 17 h 30, dans le tramway de Québec bondé à l’heure de pointe, un contrôleur a repéré un sac à dos bleu abandonné sous un siège isolé… » Intégrez au moins deux verbes au plus-que-parfait, l’alternance imparfait / passé composé et une courte réplique entre guillemets.'),
        85,
        125,
        [
          b('Immediate coherent pickup from « abandonné sous un siège isolé… »', 'Reprise immédiate et logique dans la continuité du tramway'),
          b('At least 2 plus-que-parfait verbs explaining the prior cause', 'Au moins 2 verbes au plus-que-parfait expliquant l’oubli antérieur'),
          b('Imparfait scene detail + passé composé actions + 1 short quote (85-125 words)', 'Un décor à l’imparfait, des actions au passé composé, une brève citation (85-125 mots)'),
        ],
        'Aussitôt, le contrôleur a demandé aux passagers de s’éloigner calmement vers la porte arrière pendant qu’il inspectait l’extérieur du sac. Au même moment, une jeune étudiante essoufflée est apparue sur le quai suivant. Elle avait couru sur trois cents mètres après avoir compris qu’elle avait oublié ses notes de cours dans la rame précédente. Dehors, une pluie froide tombait déjà sur les rails, rendant son retour encore plus pénible. En vérifiant la carte glissée dans la poche avant, l’employé lui a immédiatement rendu son bien. « J’avais préparé mon exposé toute la semaine là-dessus ! », a-t-elle soufflé, soulagée, sous les applaudissements discrets des voyageurs.',
        {
          phrases: ['Aussitôt…', 'pendant qu’il inspectait…', 'Elle avait couru… après avoir compris qu’elle avait oublié…', '« … ! », a-t-elle soufflé'],
          modelNote: b('Notice how all three past tenses interlock naturally: inspectait/tombait (imparfait), est apparue/a rendu (passé composé), avait couru/avait oublié/avais préparé (plus-que-parfait).', 'Les trois temps s’enchaînent sans effort : inspectait/tombait (imparfait), est apparue/a rendu (passé composé), avait couru/avait oublié/avais préparé (plus-que-parfait).'),
        },
      ),
      say(
        '« J’avais préparé mon exposé toute la semaine là-dessus ! », a-t-elle soufflé, soulagée.',
        b('“I had prepared my presentation all week on it!” she sighed, relieved.', '« J’avais préparé mon exposé toute la semaine là-dessus ! », a-t-elle soufflé, soulagée.'),
        { tip: b('Deliver the quote with genuine relief before dropping to a calm reporting voice on « a-t-elle soufflé ».', 'Mettez de l’émotion dans la réplique puis revenez à un ton journalistique posé pour l’incise.') },
      ),
    ],
    [
      b('Slipping from past into present tense in the middle of a Section A story breaks coherence: check every verb ending.', 'Basculer au présent au milieu d’un récit au passé nuit à la cohérence : vérifiez chaque verbe.'),
      b('Anchor your Section A resolution by explaining what the owner had done beforehand (plus-que-parfait).', 'Éclairez le dénouement en rappelant ce que le propriétaire avait fait auparavant au plus-que-parfait.'),
      b('Combine one short quote (« … ») with an inverted reporting verb to bring your news brief to life.', 'Ajoutez une courte citation entre guillemets suivie d’un verbe de parole inversé pour donner vie à l’article.'),
    ],
    [
      ['essoufflé(e)', b('out of breath', 'qui respire vite après un effort')],
      ['la rame', b('train / tram car set', 'ensemble des voitures d’un métro ou tramway')],
      ['souffler (en parlant)', b('to breathe / whisper softly', 'dire doucement avec soulagement')],
      ['pénible', b('arduous / tough', 'difficile à supporter')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-06-l5-devoir-note', 'tef26-gr-06-l5-devoir-note-chronologie'],
    b('Graded TEF Assignment: Past Chronology', 'Devoir noté type TEF : chronologie du passé'),
    b('Complete a timed TEF B1 chronology check across reading briefs, single-play listening clips, grammar traps, and dictation.', 'Réaliser un devoir noté chronométré type TEF B1 : brèves écrites, écoutes uniques, pièges grammaticaux et dictée.'),
    [
      b('Demonstrate exact past-tense and agreement accuracy under exam timers', 'Démontrer la maîtrise des temps du passé et des accords en temps limité'),
      b('Reconstruct multi-step timelines in single-play CO audio bulletins', 'Reconstituer des séquences chronologiques exactes en écoute unique'),
      b('Synthesize reading, listening, and dictation on TEF Section A themes', 'Valider la synthèse lecture, écoute et dictée sur les thèmes de section A'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Past Chronology & Fait Divers', 'Devoir noté type TEF : chronologie du passé et fait divers'),
        b(
          'Exam conditions apply throughout this final check:\n- **Compréhension Écrite items** carry suggested timers (45-55 s), with free reading.\n- **Compréhension Orale clips** play once (single-play habit, 40-45 s timer).\n- **Zero penalty** for wrong answers in the 2026 modernized TEF: always pick the most coherent timeline before moving on!',
          'Conditions d’examen pour ce devoir final :\n- **Lecture (CE)** : repères chronométrés (45 à 55 s), lecture libre.\n- **Écoute (CO)** : écoute unique simulée avec compte à rebours (40 à 45 s).\n- **Aucune pénalité** pour erreur au TEF 2026 modernisé : validez toujours la réponse la plus logique !',
        ),
      ),
      doc(
        DOC_LEVIS,
        b('According to the ferry brief, why was the 8:00 p.m. crossing delayed?', 'D’après la brève du traversier, pourquoi le départ de 20 h a-t-il été retardé ?'),
        [
          b('A small dog that had escaped from its owner an hour earlier was found near the boarding ramp.', 'Un petit chien qui avait échappé à sa maîtresse une heure plus tôt a été retrouvé près de la rampe.'),
          b('The ticket booth stayed closed until 8:25 p.m. because of a computer failure.', 'Le guichet extérieur est resté fermé jusqu’à 20 h 25 à cause d’une panne.'),
          b('The captain waited for a late passenger who had missed the previous ferry.', 'Le capitaine a attendu une passagère qui avait manqué le navire précédent.'),
          b('Strong winds forced crews to inspect the boarding ramp for twenty-five minutes.', 'Des vents violents ont obligé l’équipage à inspecter la rampe pendant vingt-cinq minutes.'),
        ],
        {
          timer: 50,
          explain: b('« l’animal avait échappé à sa propriétaire une heure auparavant » identifies the exact prior cause.', '« L’animal avait échappé à sa propriétaire une heure auparavant » précise la cause exacte.'),
        },
      ),
      hear(
        'Bonjour tout le monde, ici Karim du centre sportif de Sherbrooke. Le match de hockey de ce matin a commencé avec trente minutes de retard à cause d’une coupure de courant. Un entrepreneur qui travaillait dans le secteur avait sectionné un câble par mégarde vers six heures, bien avant l’ouverture des portes.',
        b('When was the power cable accidentally cut?', 'Quand le câble électrique a-t-il été coupé par erreur ?'),
        [
          b('Around 6:00 a.m., well before the arena doors opened', 'Vers 6 h du matin, bien avant l’ouverture des portes'),
          b('Thirty minutes after the morning hockey game began', 'Trente minutes après le début du match de hockey'),
          b('Right as spectators were entering the arena at 8:00 a.m.', 'Au moment où les spectateurs entraient dans l’aréna'),
          b('After Karim called the contractor to inspect the ice rink', 'Après que Karim a appelé l’entrepreneur pour vérifier la glace'),
        ],
        {
          timer: 40,
          voice: 'm',
          explain: b('« avait sectionné un câble… vers six heures, bien avant l’ouverture » places it earlier.', '« Avait sectionné… vers six heures, bien avant l’ouverture » situe l’incident bien avant.'),
        },
      ),
      mc(
        P.form,
        [
          'Les photographies qu’elle avait prises la semaine précédente ont permis d’identifier le chien.',
          'Les photographies qu’elle avait pris la semaine précédente ont permis d’identifier le chien.',
          'Les photographies qu’elle était prises la semaine précédente ont permis d’identifier le chien.',
          'Les photographies que elle avait prises la semaine précédente a permis d’identifier le chien.',
        ],
        {
          fr: 'Choisissez la phrase grammaticalement exacte.',
          timer: 30,
          explain: b('Les photographies (f. pl.) precedes avait prises via qu’ -> feminine plural -es!', '« Les photographies » (fém. pl.) est placé avant « avait prises » via qu’ : accord -es obligatoire.'),
        },
      ),
      mc(
        P.form,
        [
          'Après que les techniciens ont réparé la chaudière, la chaleur est revenue dans tout l’immeuble.',
          'Après que les techniciens aient réparé la chaudière, la chaleur est revenue dans tout l’immeuble.',
          'Après que les techniciens répareraient la chaudière, la chaleur est revenue.',
          'Avant que les techniciens ont réparé la chaudière, la chaleur est revenue.',
        ],
        {
          fr: 'Quelle phrase respecte la règle normative du TEF pour « après que » ?',
          timer: 30,
          explain: b('Après que takes the indicative (ont réparé / avaient réparé), whereas avant que takes the subjunctive.', '« Après que » demande l’indicatif (ont réparé), contrairement à « avant que » (+ subjonctif).'),
        },
      ),
      conj(
        'remettre',
        b('plus-que-parfait', 'plus-que-parfait'),
        [
          ['j’', 'avais remis'],
          ['tu', 'avais remis'],
          ['il / elle', 'avait remis'],
          ['nous', 'avions remis'],
          ['vous', 'aviez remis'],
          ['ils / elles', 'avaient remis'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate remettre in the plus-que-parfait (participle: remis).', 'Conjuguez remettre au plus-que-parfait (participe passé : remis).'),
          explain: b('Remettre conjugates like mettre: avais remis, avait remis, avions remis, aviez remis, avaient remis.', 'Comme mettre, remettre prend l’auxiliaire avoir à l’imparfait + remis.'),
        },
      ),
      gap(
        P.completeText,
        'Lorsque les agents sont arrivés devant la mairie, une foule calme ___ déjà sur le parvis. L’organisatrice ___ l’autorisation dix jours plus tôt, si bien que le rassemblement ___ sans aucun incident.',
        [['attendait'], ['avait obtenu'], ['s’est déroulé']],
        {
          choices: [
            ['attendait', 'a attendu', 'avait attendu'],
            ['avait obtenu', 'obtenait', 'obtient'],
            ['s’est déroulé', 'se déroulait', 's’était déroulé'],
          ],
          explain: b('attendait (ongoing state on arrival), avait obtenu (authorization granted 10 days before), s’est déroulé (overall event outcome).', 'État en cours à l’arrivée (attendait), démarche antérieure (avait obtenu), résultat de l’événement (s’est déroulé).'),
        },
      ),
      ord(
        P.order,
        'Les agents ont découvert que les deux voyageurs avaient échangé leurs valises par erreur.',
        {
          tr: b('The officers discovered that the two travellers had swapped suitcases by mistake.', 'Les agents ont découvert que les deux voyageurs avaient échangé leurs valises par erreur.'),
          extra: ['échanger'],
          explain: b('Discovery in the passé composé (ont découvert) followed by prior swap in the plus-que-parfait (avaient échangé).', 'Découverte au passé composé suivie d’un fait antérieur au plus-que-parfait (avaient échangé).'),
        },
      ),
      doc(
        DOC_RH_MEMO,
        b('According to Sophie Gagnon’s email, what happened FIRST?', 'Selon le courriel de Sophie Gagnon, quel fait s’est produit EN PREMIER ?'),
        [
          b('The IT team reset the security keycards at 10:00 p.m. the night before.', 'Le service technique a réinitialisé les cartes magnétiques la veille à 22 h.'),
          b('Employees were unable to unlock Building B’s main door at 8:05 a.m.', 'Les employés n’ont pas pu ouvrir la porte principale à 8 h 05.'),
          b('The IT check revealed why the access readers refused the badges.', 'La vérification informatique a révélé la cause de la panne.'),
          b('Updated access permissions began working again at 9:00 a.m.', 'Les nouveaux accès ont recommencé à fonctionner à 9 h.'),
        ],
        {
          timer: 55,
          explain: b('« avait réinitialisé les cartes magnétiques la veille à 22 h » happened the evening prior to the 8:05 a.m. lockout.', '« Avait réinitialisé… la veille à 22 h » situe la mise à jour la veille au soir.'),
        },
      ),
      hear(
        'Dernière heure en provenance du parc du Mont-Tremblant : le randonneur porté disparu depuis hier après-midi vient d’être secouru en bonne santé. Selon la Sûreté du Québec, l’homme avait heureusement laissé son itinéraire exact à l’accueil du refuge avant de s’engager sur le sentier nord, ce qui a permis de le localiser dès le lever du jour.',
        b('Why were rescuers able to locate the hiker at daybreak?', 'Grâce à quel indice les secouristes ont-ils pu retrouver le randonneur au lever du jour ?'),
        [
          b('He had left his exact hiking route at the shelter reception before setting off.', 'Il avait laissé son itinéraire exact à l’accueil du refuge avant de partir.'),
          b('He had called the shelter reception on his mobile phone during the night.', 'Il avait téléphoné à l’accueil du refuge pendant la nuit.'),
          b('Another group of hikers saw his blue jacket near the main car park.', 'Un autre groupe de randonneurs avait vu sa veste près du stationnement.'),
          b('Park rangers checked security cameras along the northern trail.', 'Les gardes du parc ont visionné les caméras sur le sentier nord.'),
        ],
        {
          timer: 45,
          voice: 'f',
          explain: b('« avait heureusement laissé son itinéraire exact… avant de s’engager » highlights the decisive earlier action.', '« Avait laissé son itinéraire… avant de s’engager » explique le sauvetage rapide.'),
        },
      ),
      dict(
        'Les secouristes ont rapidement retrouvé le randonneur parce qu’il avait laissé son itinéraire au refuge.',
        {
          voice: 'm2',
          hint: b('Capstone dictation: listen for passé composé + parce qu’il + plus-que-parfait.', 'Dictée finale : repérez passé composé + « parce qu’il » + plus-que-parfait (avait laissé).'),
        },
      ),
    ],
    [
      b('Under exam pressure, read time expressions first (la veille, dix jours plus tôt, une heure auparavant) to lock in chronology.', 'Sous contrainte de temps, repérez d’abord les marqueurs de temps (la veille, plus tôt, auparavant).'),
      b('Double-check agreement before submitting: que / l’ / les before avoir, and subject agreement after être.', 'Vérifiez toujours les accords avant de valider : COD avant avoir et sujet avec être.'),
      b('Keep plus-que-parfait sharp for both CE inference questions and Section A causes.', 'Le plus-que-parfait sert autant à répondre aux questions de chronologie en CE/CO qu’à enrichir la section A écrite.'),
    ],
    [
      ['par mégarde', b('inadvertently / by mistake', 'sans faire exprès')],
      ['la traversée', b('ferry crossing', 'trajet d’une rive à l’autre')],
      ['le parvis', b('forecourt / square in front of a building', 'place devant un édifice public')],
      ['le sentier', b('hiking trail / path', 'chemin étroit en nature')],
      ['localiser', b('to locate / pinpoint', 'repérer la position exacte')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French punctuation and capitalisation follow distinct national conventions that immediately betray—or elevate—advanced C1 writing. Master spacing before double punctuation (: ; ! ?), French « guillemets », lowercase months and job titles, accented capitals (À, État, Œuvre) and clean official abbreviations.',
    'La typographie française obéit à des règles propres qui signent aussitôt un écrit C1 soigné. Maîtrisez les espaces devant la ponctuation double (: ; ! ?), les « guillemets » français, les minuscules des mois, langues et fonctions, les majuscules accentuées (À, État, Œuvre) et les abréviations officielles.',
  ),
  outcomes: [
    b('Apply French spacing before ; : ! ? and place full stops correctly with « guillemets »', 'Appliquer les espaces typographiques devant ; : ! ? et placer le point avec les « guillemets »'),
    b('Keep days, months, seasons, languages, nationality adjectives and job titles lowercase', 'Laisser en minuscule jours, mois, saisons, langues, adjectifs de nationalité et fonctions'),
    b('Always accent uppercase letters (À, É, È, Œ) and format abbreviations (M., Mme, etc.) accurately', 'Accentuer systématiquement les majuscules (À, É, È, Œ) et écrire M., Mme, etc. sans faute'),
    b('Edit C1 correspondence and essays to French publishing standards', 'Corriger lettres officielles et essais C1 selon les normes de l’Imprimerie nationale'),
  ],
};

const C = 'sp2-punctuation-typography';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['french-spacing-and-guillemets', 'espaces-typographiques-et-guillemets'],
    b('French spacing & « guillemets »', 'Espaces typographiques et « guillemets »'),
    b('Space double punctuation marks properly and place periods accurately around French quotation marks.', 'Espacer correctement la ponctuation double et placer le point final avec les guillemets français.'),
    [
      b('Put a space before and after ; : ! ? (unlike . and ,)', 'Placer une espace avant et après ; : ! ? (contrairement à . et ,)'),
      b('Use French chevron quotes « … » with inner spaces', 'Employer les guillemets français « … » avec espaces intérieures'),
      b('Know when the period sits inside vs outside the closing guillemet', 'Savoir quand le point se place dedans ou hors des guillemets'),
    ],
    13,
    [
      card(
        b('Single vs double punctuation—and chevron quotes', 'Ponctuation simple vs double — et guillemets français'),
        b(
          'In standard French typography (unlike English!):\n1) **Single marks (`.`, `,`, `…`)**: NO space before, one space after.\n2) **Double marks (`:`, `;`, `!`, `?`)**: **one (non-breaking) space before** AND one space after (*Bonjour !*, *Pourquoi ?*, *Voici trois points :*).\n3) **French `« guillemets »`**: always include an **inner space** after `«` and before `»`.\n4) **Where does the final period go?**\n• **Full sentence quoted** after `:` → period **inside**: *Il a conclu : « Nous agirons dès demain. »*\n• **Partial phrase woven into your sentence** → period **outside**: *Il a évoqué une « réforme urgente ».*',
          'En typographie française (à la différence de l’anglais !) :\n1) **Ponctuation simple (`.`, `,`, `…`)** : PAS d’espace avant, une espace après.\n2) **Ponctuation double (`:`, `;`, `!`, `?`)** : **une espace (insécable) avant** ET une espace après (*Bonjour !*, *Pourquoi ?*, *Voici le bilan :*).\n3) **« Guillemets » français** : toujours avec une **espace intérieure** après `«` et avant `»`.\n4) **Où placer le point final ?**\n• **Phrase complète citée** après `:` → point **à l’intérieur** : *Il a conclu : « Nous agirons dès demain. »*\n• **Segment intégré** dans votre phrase → point **à l’extérieur** : *Il a évoqué une « réforme urgente ».*',
        ),
        {
          table: {
            head: [b('Mark', 'Signe'), b('Space before?', 'Espace avant ?'), b('Correct example', 'Exemple exact')],
            rows: [
              ['. , …', b('No', 'Non'), 'Un texte clair, précis…'],
              [': ; ! ?', b('Yes (thin/non-breaking)', 'Oui (fine/insécable)'), 'Attention : lisez ceci !'],
              ['« … » (full sentence)', b('Inner spaces', 'Espaces dedans'), 'Il dit : « C’est prêt. »'],
              ['« … » (fragment)', b('Inner spaces', 'Espaces dedans'), 'Il parle de « progrès ».'],
            ],
          },
        },
      ),
      tip(
        b('Why French says « une espace » (feminine) in printing!', 'Le saviez-vous ? En typographie, on dit « une espace » !'),
        b(
          'In everyday French, *un espace* (masculine) means a room, gap or outer space. In publishing and typesetting, **une espace** (feminine!) refers to the blank metal spacer placed between characters—hence *une espace insécable* before `?`, `!`, `:`, `;` and inside `« … »`!',
          'En français courant, *un espace* est masculin. Mais en imprimerie et en édition, le mot devient féminin : **une espace** (une petite cale métallique), d’où *une espace fine insécable* devant `; ! ? :` et à l’intérieur des guillemets !',
        ),
      ),
      flash(
        b('French punctuation templates', 'Modèles de ponctuation française'),
        [
          ['Vraiment ? Quelle surprise !', b('Space before ? and !', 'Espace avant ? et !')],
          ['Deux critères comptent : rigueur ; clarté.', b('Space before : and ;, none before .', 'Espace avant : et ;, aucune avant .')],
          ['Elle a répondu : « Nous arrivons. »', b('Full sentence quote: period inside', 'Phrase entière citée : point à l’intérieur')],
          ['Le rapport mentionne un « écart durable ».', b('Quoted fragment: period outside', 'Segment intégré : point à l’extérieur')],
          ['Attendez… rien n’est encore signé.', b('No space before ellipsis …, one after', 'Pas d’espace avant …, une après')],
        ],
      ),
      sort(
        b('Sort each mark by whether French puts a space BEFORE it.', 'Classez : Espace AVANT ou Pas d’espace avant.'),
        [b('Space before', 'Espace avant'), b('No space before', 'Pas d’espace avant')],
        [
          ['? (point d’interrogation)', 0],
          [', (virgule)', 1],
          [': (deux-points)', 0],
          ['. (point final)', 1],
          ['; (point-virgule)', 0],
          ['… (points de suspension)', 1],
        ],
      ),
      mc(
        P.spelling,
        [
          'Le ministre a déclaré : « Cette mesure entrera en vigueur lundi. »',
          'Le ministre a déclaré: «Cette mesure entrera en vigueur lundi».',
          'Le ministre a déclaré : «Cette mesure entrera en vigueur lundi.»',
          'Le ministre a déclaré: « Cette mesure entrera en vigueur lundi ». ',
        ],
        {
          explain: b('Space before and after :, inner spaces inside « … », and period inside because the full sentence is quoted after :.', 'Espace avant et après :, espaces intérieures dans « … », point à l’intérieur pour une phrase complète citée.'),
        },
      ),
      gap(
        P.complete,
        'Voici son commentaire ___ « Le dossier présente un ___ majeur ___ »',
        [[':'], ['«'], ['!']],
        {
          strict: true,
          choices: [
            [':', ';', ','],
            ['«', '“', '"'],
            ['!', '.', '?'],
          ],
          explain: b('Colon introduces a quote, French uses « … », and ! closes an emphatic quoted sentence inside ».', 'Les deux-points annoncent la citation, on ouvre avec « et on ferme après !.'),
        },
      ),
      ord(
        P.order,
        'Ce rapport évoque une « transition énergétique ambitieuse » dès cet automne.',
        {
          tr: b('This report mentions an "ambitious energy transition" starting this autumn.', 'Ce rapport évoque une « transition énergétique ambitieuse » dès cet automne.'),
          extra: ['“transition'],
          explain: b('Keep inner spaces around the quoted fragment (transition … ambitieuse) and put no punctuation inside since it is a fragment.', 'Espaces intérieures dans « transition énergétique ambitieuse », sans guillemets anglais.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Quelles sont les priorités ? D’abord, la clarté ; ensuite, une « véritable cohérence ».',
          'Quelles sont les priorités? D’abord, la clarté; ensuite, une «véritable cohérence.»',
          'Quelles sont les priorités ? D’abord, la clarté ; ensuite, une « véritable cohérence. »',
          'Quelles sont les priorités? D’abord, la clarté ; ensuite, une "véritable cohérence".',
        ],
        {
          explain: b('Space before ? and ;; fragment quote puts the final period OUTSIDE the closing ».', 'Espace avant ? et ; ; fragment cité = point final à l’extérieur de ».'),
        },
      ),
    ],
    [
      b('Put a space before : ; ! ? and inside « … », but NEVER before . , …', 'Mettez une espace avant : ; ! ? et à l’intérieur de « … », jamais avant . , …'),
      b('Full quoted sentence after : -> period inside « … . »; integrated fragment -> period outside « … ».', 'Phrase complète après : -> point dedans ; fragment intégré -> point dehors.'),
      b('Never use English straight/curly quotes (“ ”) inside standard French prose.', 'N’employez pas les guillemets anglais dans un texte français soigné.'),
    ],
    [
      ['une espace insécable', b('a non-breaking space (printing: feminine)', 'espace empêchant un retour à la ligne')],
      ['les guillemets', b('quotation marks (« »)', 'signes encadrant une citation')],
      ['le point-virgule', b('the semicolon (;)', 'ponctuation intermédiaire')],
      ['entrer en vigueur', b('to come into force / take effect', 'devenir applicable')],
    ],
  ),

  lesson(
    C,
    2,
    ['capitals-months-languages-and-titles', 'majuscules-mois-langues-et-titres'],
    b('Capitals vs lowercase: months, languages & titles', 'Majuscules et minuscules : mois, langues et titres'),
    b('Resist English capitalisation habits on days, months, languages, street nouns and job titles.', 'Éviter les majuscules anglaises sur jours, mois, langues, voies publiques et titres de fonction.'),
    [
      b('Keep days, months, seasons, languages and nationality adjectives lowercase', 'Laisser en minuscule jours, mois, saisons, langues et adjectifs de nationalité'),
      b('Capitalise nationality nouns (un Français) and official institutions cleanly (le Sénat, l’Académie française)', 'Mettre la majuscule aux noms d’habitants (un Français) et aux institutions'),
      b('Capitalise street/geography proper names while keeping generic nouns lowercase (la rue Victor-Hugo)', 'Garder la minuscule au générique (rue, océan, mer) devant un nom propre'),
    ],
    13,
    [
      card(
        b('French uses far fewer capitals than English!', 'Le français est beaucoup plus sobre que l’anglais !'),
        b(
          'Keep **lowercase** for:\n• **Days, months & seasons**: *jeudi 14 novembre*, *l’hiver*.\n• **Languages**: *elle parle français et espagnol*.\n• **Nationality adjectives**: *un film canadien*, *la presse belge*.\n• **Titles, ranks & professions**: *le président Macron*, *madame la maire*, *docteur Bernard*, *professeur*. (Capitalise *Madame / Monsieur* ONLY when addressing someone directly in a letter or polite formula: *Cher Monsieur*, *Merci, Madame*.)\n• **Generic street & geographic nouns**: *la **r**ue de la Paix*, *le **b**oulevard Saint-Germain*, *l’**o**céan Atlantique*, *le **m**ont Blanc*.',
          'Gardez la **minuscule** pour :\n• **Jours, mois et saisons** : *jeudi 14 novembre*, *l’hiver*.\n• **Langues** : *elle parle français et espagnol*.\n• **Adjectifs de nationalité** : *un film canadien*, *la presse belge*.\n• **Titres et fonctions** : *le président*, *madame la maire*, *docteur Bernard*. (*Monsieur / Madame* prennent la majuscule en appel direct ou formule de politesse : *Bonjour, Madame*.)\n• **Termes génériques de lieux** : *la **r**ue de la Paix*, *le **b**oulevard Saint-Germain*, *l’**o**céan Atlantique*, *le **m**ont Blanc*.',
        ),
        {
          table: {
            head: [b('Lowercase', 'Minuscule'), b('Uppercase', 'Majuscule')],
            rows: [
              ['mardi, janvier, printemps', 'la Révolution, le Moyen Âge'],
              ['le français, un auteur suisse', 'un Français, les Suisses (noun)'],
              ['le directeur, le ministre', 'l’Assemblée nationale, le Sénat'],
              ['la rue Pasteur, la mer Noire', 'l’Amérique du Nord, la Seine'],
            ],
          },
        },
      ),
      trap(
        b('Nationality nouns vs adjectives—and ministries!', 'Gentilés : nom vs adjectif — et noms d’institutions !'),
        b(
          '• **Noun = Capital**: *Les **F**rançais voyagent*, *un **C**anadien*.\n• **Adjective = Lowercase**: *un passeport **f**rançais*, *la littérature **c**anadienne*.\n• **Institutions & ministries**: the generic word stays **lowercase** and only the distinguishing word (or first noun when standalone) takes the capital: *le **m**inistère de la **C**ulture*, *l’**A**cadémie **f**rançaise* (capital on 1st noun *Académie*, lowercase on trailing adjective *française*!).',
          '• **Nom d’habitant = Majuscule** : *Les **F**rançais voyagent*, *un **C**anadien*.\n• **Adjectif (ou langue) = Minuscule** : *un passeport **f**rançais*, *parler **c**anadien*.\n• **Organismes** : *le **m**inistère de la **C**ulture* (minuscule à *ministère*, majuscule à *Culture*), *l’**A**cadémie **f**rançaise* (majuscule au 1er nom, minuscule à l’adjectif qui suit !).',
        ),
      ),
      flash(
        b('C1 capitalisation landmarks', 'Repères de majuscule C1'),
        [
          ['le mardi 12 mars', b('days and months stay lowercase', 'jours et mois en minuscule')],
          ['traduire du français vers l’anglais', b('languages stay lowercase', 'noms de langues en minuscule')],
          ['un écrivain québécois / un Québécois', b('adj lowercase vs noun uppercase', 'adjectif minuscule vs nom majuscule')],
          ['la rue Victor-Hugo / l’océan Indien', b('generic rue/océan lowercase', 'générique en minuscule + trait d’union de rue')],
          ['le ministère de l’Éducation', b('ministère lowercase, Éducation capitalised', 'minuscule à ministère, majuscule au domaine')],
        ],
      ),
      sort(
        b('Sort into Needs a Capital vs Stays Lowercase.', 'Classez : Majuscule ou Minuscule.'),
        [b('Needs Capital', 'Majuscule'), b('Stays Lowercase', 'Minuscule')],
        [
          ['un (F/f)rançais (noun)', 0],
          ['un roman (F/f)rançais (adj.)', 1],
          ['(N/n)ovembre', 1],
          ['la (R/r)évolution de 1789', 0],
          ['le (P/p)résident (job title in prose)', 1],
          ['le (S/s)énat (institution)', 0],
        ],
      ),
      mc(
        P.spelling,
        [
          'En septembre, le ministre de la Culture a reçu des journalistes canadiens rue Saint-Honoré.',
          'En Septembre, le Ministre de la Culture a reçu des journalistes Canadiens Rue Saint-Honoré.',
          'En septembre, le Ministre de la culture a reçu des journalistes canadiens rue Saint-Honoré.',
          'En septembre, le ministre de la Culture a reçu des journalistes Canadiens rue Saint-Honoré.',
        ],
        {
          explain: b('septembre (lowercase), ministre (lowercase), Culture (domain capital), canadiens (adjective lowercase), rue (lowercase).', 'septembre, ministre, canadiens et rue restent en minuscule ; Culture prend la majuscule.'),
        },
      ),
      gap(
        P.complete,
        'Chaque ___, ce chercheur ___ enseigne le ___ près de l’___ Atlantique.',
        [['jeudi'], ['suisse'], ['japonais'], ['océan']],
        {
          strict: true,
          choices: [
            ['jeudi', 'Jeudi'],
            ['suisse', 'Suisse'],
            ['japonais', 'Japonais'],
            ['océan', 'Océan'],
          ],
          explain: b('Day (jeudi), nationality adjective (suisse), language (japonais) and generic geographic noun (océan) are all lowercase.', 'Jour, adjectif de nationalité, langue et nom générique (océan) prennent tous la minuscule.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les Canadiens', b('nationality noun -> capital C', 'nom d’habitants : majuscule')],
          ['l’hiver dernier', b('season -> lowercase h', 'saison : minuscule')],
          ['la mer Méditerranée', b('generic mer lowercase, Méditerranée capital', 'mer minuscule, nom propre majuscule')],
          ['l’Académie française', b('institution: Académie cap, française lower', 'majuscule au nom, minuscule à l’adjectif')],
          ['Veuillez agréer, Madame,', b('direct address in a letter -> capital M', 'formule de politesse : majuscule')],
        ],
      ),
      ord(
        P.order,
        'Les Belges parlent couramment français ou néerlandais selon les régions.',
        {
          tr: b('Belgians fluently speak French or Dutch depending on the region.', 'Les Belges parlent couramment français ou néerlandais selon les régions.'),
          extra: ['Français'],
          explain: b('Les Belges is a nationality noun (capital B); français and néerlandais are languages (lowercase).', 'Les Belges (nom d’habitants -> majuscule) ; français et néerlandais (langues -> minuscules).'),
        },
      ),
    ],
    [
      b('Keep days, months, seasons, languages, nationality adjectives and job titles lowercase.', 'Laissez en minuscule jours, mois, saisons, langues, adjectifs de nationalité et fonctions.'),
      b('Capitalise nationality nouns (un Belge, les Canadiens) and official institution names (l’Académie française, le Sénat).', 'Mettez la majuscule aux noms d’habitants et aux institutions officielles.'),
      b('Generic place nouns (rue, avenue, océan, mer, mont) stay lowercase before proper names.', 'Les noms génériques (rue, avenue, océan, mer, mont) restent en minuscule.'),
    ],
    [
      ['un gentilé', b('a demonym / nationality word', 'nom désignant les habitants d’un lieu')],
      ['un terme générique', b('a generic noun (rue, mer, ministère)', 'mot général précédant un nom propre')],
      ['l’Imprimerie nationale', b('French national printing standard', 'référence typographique française')],
      ['couramment', b('fluently', 'avec aisance')],
    ],
  ),

  lesson(
    C,
    3,
    ['accents-on-capitals-abbreviations-and-dashes', 'accents-sur-majuscules-abreviations-et-tirets'],
    b('Accented capitals, abbreviations & comma rules', 'Majuscules accentuées, abréviations et virgule'),
    b('Accent uppercase letters cleanly, avoid Mr/Mme./etc..., and never drop a comma between subject and verb.', 'Accentuer les majuscules, éviter Mr/Mme./etc... et proscrire la virgule entre sujet et verbe.'),
    [
      b('Put accents and ligatures on uppercase letters (À, État, Ève, Œuvre)', 'Placer accents et ligatures sur les majuscules (À, État, Ève, Œuvre)'),
      b('Write M., Mme, Mmes, Dr, n° and etc. according to French rules', 'Écrire M., Mme, Mmes, Dr, n° et etc. selon la norme française'),
      b('Avoid splitting subject and verb with a single comma and handle parenthetical dashes', 'Ne jamais séparer sujet et verbe par une virgule unique et maîtriser les tirets d’incise'),
    ],
    13,
    [
      card(
        b('Capitals keep accents—and abbreviations follow strict dot rules!', 'La majuscule garde ses accents — et le point d’abréviation a une règle précise !'),
        b(
          '1) **Always accent capitals**: the Académie française states that capitals carry full accents and ligatures (**À, Â, É, È, Ê, Î, Ô, Ù, Ç, Œ**). Think of *À louer*, *État civil*, *Éducation nationale*, *Œuvres complètes*!\n2) **Abbreviations**:\n• **With a period** when cut BEFORE the final letter: **M.** (= Monsieur — NEVER *Mr*!), **p.** (= page), **ex.** (= exemple), **etc.** (ALWAYS followed by a single period, NEVER *etc...*!).\n• **NO period** when the abbreviation ends with the word’s **final letter**: **Mme** (Madame), **Mmes** (Mesdames), **Mlle** (Mademoiselle), **Dr** (Docteur), **n°** (numéro), **1er / 2e** (NEVER *2ème* in strict typography!).',
          '1) **Accentuez toujours les majuscules** : **À, Â, É, È, Ê, Î, Ô, Ù, Ç, Œ** (*À vendre*, *État*, *Économie*, *Œuvre*). Oublier l’accent crée de vraies ambiguïtés (*A VENDRE* vs *À VENDRE*, *EGLISE*, *OU*).\n2) **Abréviations** :\n• **Avec un point** si le mot est tronqué avant la fin : **M.** (= Monsieur — JAMAIS *Mr* !), **p.** (page), **etc.** (un seul point final, JAMAIS *etc...* !).\n• **SANS point** si la dernière lettre du mot est présente : **Mme** (Madame), **Mmes** (Mesdames), **Dr** (Docteur), **n°** (numéro), **1er / 2e** (préféré à *2ème* en typographie soignée !).',
        ),
      ),
      trap(
        b('Never separate subject and verb with ONE comma!', 'Jamais UNE seule virgule entre le sujet et le verbe !'),
        b(
          'A very frequent English-influenced mistake in long C1 sentences: placing a pause comma right after a long subject (*Les mesures annoncées par le conseil hier soir, entreront en vigueur...* → **WRONG!**). Either put **no comma** OR bracket an aside with **two** commas (or **two** dashes): *Les mesures annoncées hier soir**, à la surprise générale,** entreront en vigueur demain.*',
          'Faute très fréquente en phrase longue C1 : placer une virgule juste après un sujet long (*Les mesures annoncées par le conseil, entreront en vigueur…* → **FAUX !**). Soit on ne met **aucune virgule**, soit on encadre une incise entre **deux** virgules (ou **deux** tirets) : *Les mesures annoncées hier**, à la surprise générale,** entreront en vigueur demain.*',
        ),
      ),
      flash(
        b('C1 typography essentials', 'Essentiels typographiques C1'),
        [
          ['M. Dupont / Mme Martin', b('M. has a dot; Mme has NO dot', 'M. (tronqué -> point) vs Mme (lettre finale -> sans point)')],
          ['livres, revues, journaux, etc.', b('comma before etc., ONE dot only', 'virgule avant etc., un seul point final')],
          ['État / À propos / Œuvre', b('accents and œ kept on capitals', 'majuscules toujours accentuées')],
          ['le 1er / le 2e / le 3e', b('1er, 2e, 3e (not 2ème)', 'abréviation ordinale officielle')],
          ['La réforme — bien que tardive — convainc.', b('paired incise dashes or commas', 'incise encadrée de deux signes')],
        ],
      ),
      mc(
        P.spelling,
        [
          'À l’issue du débat, M. Leroy et Mme Vidal ont évoqué les résultats, les délais, le budget, etc.',
          'A l’issue du débat, Mr Leroy et Mme. Vidal ont évoqué les résultats, les délais, le budget, etc...',
          'À l’issue du débat, M. Leroy et Mme. Vidal ont évoqué les résultats, les délais, le budget etc..',
          'A l’issue du débat, Mr. Leroy et Mme Vidal ont évoqué les résultats, les délais, le budget, etc.',
        ],
        {
          explain: b('À (accented capital), M. (dot), Mme (no dot), etc. (single final dot after a comma).', 'À accentué, M. avec point, Mme sans point, etc. avec un seul point.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Monsieur (abbr.)', b('M. (never Mr)', 'M. (jamais Mr)')],
          ['Madame (abbr.)', b('Mme (no period)', 'Mme (sans point)')],
          ['deuxième (abbr.)', b('2e (standard typography)', '2e (préféré à 2ème)')],
          ['et cetera (abbr.)', b('etc. (one period only)', 'etc. (un seul point)')],
          ['numéro (abbr.)', b('n° (n + degree sign, no dot)', 'n° (sans point)')],
        ],
      ),
      gap(
        P.complete,
        '___ noter : la ___ séance présidée par ___ Moreau, ___ prévue au contrat, a été reportée.',
        [['À'], ['2e'], ['Mme'], ['bien qu’elle fût']],
        {
          strict: true,
          choices: [
            ['À', 'A'],
            ['2e', '2ème'],
            ['Mme', 'Mme.'],
            ['bien qu’elle fût', 'bien qu’elle soit,'],
          ],
          explain: b('À (capital accent), 2e (official ordinal), Mme (no period), paired commas around the aside.', 'À accentué, 2e, Mme sans point, incise encadrée de deux virgules.'),
        },
      ),
      dlg(
        b('Proofreading an official invitation', 'Relire une invitation officielle'),
        b('Two communications officers verify typography on a formal ministry invitation.', 'Deux chargés de communication vérifient la typographie d’un carton d’invitation.'),
        [['Rédacteur', 'm'], ['Responsable', 'f']],
        [
          [0, 'Sur l’en-tête, j’ai mis : « Mr Dupont, Ministre de la Santé, vous invite le Vendredi 5 Mai ». Tu valides ?', 'On the header, I put: "Mr Dupont, Ministre de la Santé, vous invite le Vendredi 5 Mai". Do you approve?'],
          [1, {
            options: [
              'Non ! Écris « M. Dupont, ministre de la Santé, vous invite le vendredi 5 mai » : M., minuscule à ministre, vendredi et mai.',
              'Presque ! Remplace juste « Mr » par « M », sans point.',
              'Oui, les titres et les mois prennent la majuscule sur une invitation.',
            ],
            explain: b('Use M. (with period), lowercase ministre, vendredi, mai; only Santé takes a capital.', 'M. (avec point), minuscules à ministre, vendredi et mai ; seule Santé porte la majuscule.'),
          }],
          [0, 'Merci ! Et à la fin : « Équipements fournis : badges, dossiers, stylos, etc... »', 'Thanks! And at the end: "Équipements fournis : badges, dossiers, stylos, etc..."'],
          [1, {
            options: [
              'Bravo pour le É accentué sur Équipements, mais corrige la fin en « etc. » avec un seul point !',
              'Il faut enlever l’accent sur Équipements et garder les trois points après etc.',
              'Il faut supprimer les deux-points après fournis.',
            ],
            explain: b('Keep the accent on Équipements, and never follow etc. with ellipsis (...).', 'Gardez É accentué, et n’ajoutez jamais de points de suspension après etc.'),
          }],
        ],
      ),
      write(
        b('Formal C1 publishing-standard notice', 'Communiqué formel aux normes typographiques C1'),
        b('Write 4–5 sentences (55–90 words) announcing an autumn conference: use French « guillemets » with a colon, at least one accented capital (À, É…), lowercase month/day/title, and either M. or Mme + etc.', 'Écrivez 4 à 5 phrases (55–90 mots) annonçant un colloque d’automne en respectant toute la typographie française : « guillemets » après deux-points, au moins une majuscule accentuée (À, É…), jour/mois/fonction en minuscules, M. ou Mme, et etc.'),
        55,
        90,
        [
          b('Correct spacing before : ; ! ? and inside « … »', 'Espaces justes devant : ; ! ? et dans « … »'),
          b('Accented capitals + lowercase month, day, language and job title', 'Majuscules accentuées et minuscules aux mois, jours, langues et titres'),
          b('Proper abbreviations (M., Mme, 2e, etc.) and punctuation', 'Abréviations exactes (M., Mme, 2e, etc.) et ponctuation maîtrisée'),
        ],
        'À l’occasion de sa 2e édition, l’Institut européen organise un grand colloque le jeudi 14 novembre rue de l’Université. Mme Claire Bernard, directrice du pôle recherche, a déclaré devant la presse : « Nous accueillerons des spécialistes belges, suisses et canadiens pour débattre librement en français et en espagnol. » Conférences, tables rondes, ateliers pratiques, etc. : tout a été pensé pour favoriser des échanges fructueux !',
      ),
    ],
    [
      b('Always accent uppercase letters and ligatures (À, État, Œuvre).', 'Accentuez systématiquement les majuscules (À, État, Œuvre).'),
      b('Dot rule: M., p., etc. take ONE dot; Mme, Mmes, Dr, n°, 2e take NO dot.', 'Point abréviatif : M., p., etc. prennent UN point ; Mme, Dr, n°, 2e n’en prennent pas.'),
      b('Never place a single comma between a long subject and its verb—bracket asides with two commas or two dashes.', 'Ne séparez jamais le sujet et le verbe par une virgule unique ; encadrez toute incise de deux signes.'),
    ],
    [
      ['une incise', b('a parenthetical insertion', 'segment inséré entre deux virgules ou tirets')],
      ['tronqué', b('truncated / cut short', 'coupé avant la fin')],
      ['un colloque', b('an academic symposium / conference', 'réunion de spécialistes')],
      ['un pôle', b('a hub / division', 'centre d’activité')],
    ],
  ),
];

export default lessons;

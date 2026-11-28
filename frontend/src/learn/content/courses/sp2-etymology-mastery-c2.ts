import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C2, French spelling becomes etymological mastery and surgical precision. Unlock Greek roots (ph, th, rh, ch, y) and silent clusters (asthme, isthme), distinguish championship-level homonyms (censé/sensé, différend/différent, dessein/dessin, fond/fonds/fonts) and nail ligatures, rare plurals and deceptive verbs.',
    'Au niveau C2, l’orthographe devient culture savante et précision chirurgicale. Maîtrisez les racines grecques (ph, th, rh, ch, y) et groupes muets (asthme, isthme), séparez les homonymes différenciés (censé/sensé, différend/différent, dessein/dessin, fond/fonds/fonts) et déjouez ligatures, pluriels rares et verbes pièges.',
  ),
  outcomes: [
    b('Decode Greek ph, th, rh, ch and y spellings plus silent etymological letters effortlessly', 'Maîtriser les graphies d’origine grecque (ph, th, rh, ch, y) et consonnes muettes savantes'),
    b('Distinguish C2 homonyms and dual-gender nouns (un/une mémoire, amour/délice/orgue)', 'Distinguer les homonymes différenciés et les noms à double genre (mémoire, mode, orgue)'),
    b('Spell notorious dictation traps cleanly (dilemme, indemne, cauchemar, acquiescer, s’immiscer)', 'Écrire sans hésiter les pièges classiques de dictée (dilemme, indemne, cauchemar, acquiescer)'),
    b('Use learned ligatures (œ, æ) and classical plurals (errata, ayants droit, œils-de-bœuf) accurately', 'Employer avec justesse ligatures (œ, æ) et pluriels savants (errata, ayants droit, œils-de-bœuf)'),
  ],
};

const C = 'sp2-etymology-mastery-c2';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['greek-roots-ph-th-rh-ch-y', 'racines-grecques-ph-th-rh-ch-y'],
    b('Greek roots: ph, th, rh, ch & y', 'Racines grecques : ph, th, rh, ch et y'),
    b('Predict ph, th, rh, ch [k], y and silent etymological consonants through classical word families.', 'Retrouver ph, th, rh, ch [k], y et les consonnes savantes muettes grâce aux familles grecques.'),
    [
      b('Recognise rh- (rythme, rhétorique, hémorragie) and ch = [k] (chronologie, chrysanthème)', 'Reconnaître rh- (rythme, rhétorique, hémorragie) et ch [k] (chronologie, chrysanthème)'),
      b('Spell Greek y and ph/th pairings (synthèse, asphyxie, hypothèse, apocryphe, labyrinthe)', 'Orthographier y, ph et th dans synthèse, asphyxie, hypothèse, apocryphe et labyrinthe'),
      b('Keep silent etymological letters in asthme, isthme, sculpture, phtisie and sympathie', 'Respecter les consonnes muettes savantes dans asthme, isthme, sculpture et sympathie'),
    ],
    13,
    [
      card(
        b('Greek markers are family blueprints!', 'Les marques grecques sont des repères de famille !'),
        b(
          'Greek borrowings carry predictable letter pairs:\n• **`rh`** (*rhéo* = flow, *rhis* = nose): **rythme** (notice *rh* is NOT at the start of *rythme* — `r-y-t-h-m-e`!), **rhétorique**, **hémorragie** (*two r’s*: `hémor-` + `rrhagie`!), **rhinocéros**, **catarrhe**.\n• **`ch` pronounced [k]**: **chronologie, anachronique, chrysanthème, archétype, chaos, psychologie**.\n• **`ph` & `th` & `y`**: **asphyxie, apocryphe, euphémisme, hypothèse, empathie, mythe, labyrinthe, synthèse, symétrie** (*one m!*).\n• **Silent Greek consonants**: **asthme** (`s-t-h-m`), **isthme**, **sculpture** (`p`), **baptême** (`p`).',
          'Les emprunts grecs obéissent à des familles reconnaissables :\n• **`rh`** (*couler*, *nez*) : **rhétorique**, **hémorragie** (*hémor-ragie*, deux `r` !), **rhinocéros**, **catarrhe** — mais attention à **rythme** (`r-y-t-h-m-e`, le `h` suit le `t` !).\n• **`ch` prononcé [k]** : **chronologie, anachronique, chrysanthème, archétype, chaos, psychologie**.\n• **`ph`, `th`, `y`** : **asphyxie, apocryphe, euphémisme, hypothèse, empathie, mythe, labyrinthe, synthèse, symétrie** (*un seul m* !).\n• **Consonnes muettes savantes** : **asthme**, **isthme**, **sculpture**, **baptême**.',
        ),
        {
          table: {
            head: [b('Greek marker', 'Marqueur grec'), b('Trap word', 'Mot piège'), b('Watch closely', 'Vigilance')],
            rows: [
              ['rh / r…th', 'rythme / rhétorique', 'r-y-t-h-m-e vs r-h-é'],
              ['hém(o)- + rrh', 'hémorragie', 'h + é + 1 m + 2 r'],
              ['syn- + m', 'symétrie / sympathie', '1 m in symétrie!'],
              ['y vs i', 'abîme / cime / idylle / analyse', 'abîme uses î, idylle uses y'],
              ['silent group', 'asthme / isthme', '-sthm-'],
            ],
          },
        },
      ),
      culture(
        b('Why does symétrie have ONE m while immense has TWO?', 'Pourquoi symétrie n’a qu’un m mais immense en a deux ?'),
        b(
          'Greek **syn-** means *with / together* (*synthèse*, *synonyme*). Before **m**, `syn-` assimilates to `sym-`, just like Latin *in-* becomes *im-*. Wait—why **symétrie** with **one m**? Because the Greek root *metron* starts with *m*, and French simplified *symmétrie* to **symétrie** in the 18th century (whereas **sympathie** = *syn + pathos*, **symphonie** = *syn + phônê*). Keep **one m** in **symétrie** and **asymétrique**!',
          'Le préfixe grec **syn-** (« avec ») devient **sym-** devant *p, b, m*. Mais l’Académie française a simplifié **symétrie** (et *asymétrique*) avec **un seul m**, alors qu’on garde deux **m** dans *immense* (latin) et un seul dans *sympathie* (*syn + pathos*).',
        ),
      ),
      flash(
        b('C2 Greek root vocabulary', 'Mots savants d’origine grecque'),
        [
          ['le rythme / la rhétorique', b('rhythm / rhetoric (watch the h position!)', 'place du h : rythme vs rhétorique')],
          ['une hémorragie', b('a haemorrhage (1 m, 2 r’s, NO h after rr in FR)', 'un m, deux r, pas de h après rr')],
          ['apocryphe', b('apocryphal / of doubtful authenticity', 'd’authenticité douteuse')],
          ['un anachorète / anachronique', b('hermit / anachronistic (ch = [k])', 'ch prononcé [k]')],
          ['un isthme / de l’asthme', b('isthmus / asthma (-sthm-)', 'groupe consonantique -sthm-')],
        ],
      ),
      sort(
        b('Sort by whether the word takes y or i.', 'Classez : S’écrit avec y ou avec i.'),
        [b('Uses y', 'Avec y'), b('Uses i (or î)', 'Avec i (ou î)')],
        [
          ['anal…se (analyse)', 0],
          ['ab…me (abîme)', 1],
          ['id…lle (idylle)', 0],
          ['c…me (cime)', 1],
          ['asph…xie (asphyxie)', 0],
          ['pht…sie (phtisie)', 1],
        ],
      ),
      mc(
        P.spelling,
        [
          'Son discours, riche en euphémismes et en rhétorique, suit un rythme d’une rare symétrie.',
          'Son discours, riche en euphémismes et en réthorique, suit un rhthme d’une rare symmétrie.',
          'Son discours, riche en eufémismes et en rhétorique, suit un rythme d’une rare symmétrie.',
          'Son discours, riche en euphémismes et en rétorique, suit un rhthme d’une rare symétrie.',
        ],
        {
          explain: b('euphémismes (ph), rhétorique (rh-), rythme (r-y-t-h-m-e), symétrie (one m!).', 'euphémismes (ph), rhétorique (rh-), rythme (th) et symétrie (un seul m !).'),
        },
      ),
      gap(
        P.complete,
        'Malgré un ___ chronique, ce chercheur a exploré le ___ de manuscrits ___ sur la ___ antique.',
        [['asthme'], ['labyrinthe'], ['apocryphes'], ['mythologie']],
        {
          strict: true,
          choices: [
            ['asthme', 'asme', 'astme'],
            ['labyrinthe', 'labirinthe', 'labyrinte'],
            ['apocryphes', 'apocrifes', 'apocryfes'],
            ['mythologie', 'mithologie', 'myhtologie'],
          ],
          explain: b('asthme (-sthm-), labyrinthe (y + th), apocryphes (y + ph), mythologie (y + th).', 'asthme (-sthm-), labyrinthe (y + th), apocryphes (y + ph), mythologie (y + th).'),
        },
      ),
      pairs(
        P.match,
        [
          ['apocryphe', b('of doubtful authorship / unauthentic', 'dont l’authenticité n’est pas établie')],
          ['anachronique', b('out of its proper historical era', 'qui ne correspond pas à son époque')],
          ['un euphémisme', b('an understated / softened expression', 'atténuation d’une idée brutale')],
          ['un isthme', b('a narrow strip of land between two seas', 'bande de terre entre deux mers')],
          ['une idylle', b('an idyllic romance / pastoral poem', 'aventure sentimentale heureuse ou poème')],
        ],
      ),
      ord(
        P.order,
        'Cette synthèse rigoureuse dissipe les hypothèses apocryphes grâce à une chronologie claire.',
        {
          tr: b('This rigorous synthesis dispels the apocryphal hypotheses thanks to a clear chronology.', 'Cette synthèse rigoureuse dissipe les hypothèses apocryphes grâce à une chronologie claire.'),
          extra: ['sintèse'],
          explain: b('Synthèse (y + th), hypothèses (y + th), apocryphes (y + ph), chronologie (ch = [k]).', 'Synthèse, hypothèses, apocryphes et chronologie mobilisent quatre marques grecques.'),
        },
      ),
    ],
    [
      b('Check exact h placement in rhétorique (rh-) vs rythme (r-y-t-h-m-e) vs hémorragie (1 m, 2 r’s).', 'Placez le h avec soin : rhétorique (rh-), rythme (-th-), hémorragie (1 m, 2 r).'),
      b('Remember: symétrie has ONE m, abîme and cime take i/î (unlike analyse, idylle, mythe).', 'Retenez : symétrie n’a qu’un m ; abîme et cime prennent i/î (et non y).'),
      b('Preserve silent Greek clusters in asthme, isthme, sculpture, phtisie and baptême.', 'Gardez les consonnes muettes dans asthme, isthme, sculpture, phtisie et baptême.'),
    ],
    [
      ['apocryphe', b('apocryphal / unauthenticated', 'non authentique')],
      ['une synthèse', b('a synthesis', 'vue d’ensemble construite')],
      ['anachronique', b('anachronistic', 'déplacé dans le temps')],
      ['un chrysanthème', b('a chrysanthemum', 'fleur d’automne')],
    ],
  ),

  lesson(
    C,
    2,
    ['differentiated-homonyms-and-gender-shifts', 'homonymes-differencies-et-genres-trompeurs'],
    b('Differentiated homonyms & gender shifts', 'Homonymes différenciés et genres trompeurs'),
    b('Master C2 homonym pairs (censé/sensé, différend/différent, fond/fonds/fonts) and dual-gender nouns.', 'Distinguer les homonymes savants (censé/sensé, différend/différent, fond/fonds/fonts) et les noms à double genre.'),
    [
      b('Separate grammatical homonyms like censé/sensé, différend/différent, dessein/dessin and tache/tâche', 'Séparer censé/sensé, différend/différent, dessein/dessin, filtre/philtre et tache/tâche'),
      b('Know the three meanings of fond / fonds / fonts and satire / satyre', 'Maîtriser fond / fonds / fonts ainsi que satire / satyre et martyr / martyre'),
      b('Switch genders accurately for un/une mémoire, mode, voile, manche, and amour/délice/orgue', 'Accorder selon le sens mémoire, mode, voile, manche ainsi qu’amour, délice et orgue'),
    ],
    13,
    [
      card(
        b('One sound, totally distinct origins and meanings', 'Un même son, des étymologies et des sens opposés'),
        b(
          'At C2, examiners watch these **differentiated homonyms**:\n• **censé** (supposed to: *Il est **censé** venir*) vs **sensé** (sensible, wise: *un propos **sensé***).\n• **différend** (noun = dispute: *régler un **différend***) vs **différent** (adj. = distinct).\n• **fond** (bottom/depth: *au **fond***) vs **fonds** (capital, fund, stock: ***fonds** de commerce*, *bailleurs de **fonds***) vs **fonts** (baptismal font: ***fonts** baptismaux*).\n• **dessein** (intention, plan: *à **dessein***) vs **dessin** (sketch, drawing).\n• **filtre** (coffee/water filter) vs **philtre** (magic potion).\n• **satire** (ironic critique) vs **satyre** (mythological goat-man).\n• **tache** (stain) vs **tâche** (task/duty).',
          'Au niveau C2, ces **homonymes différenciés** font la différence :\n• **censé** (supposé : *Il est **censé** venir*) vs **sensé** (raisonnable : *un avis **sensé***).\n• **différend** (nom = désaccord : *régler un **différend***) vs **différent** (adjectif = autre).\n• **fond** (partie basse, base : *au **fond***) vs **fonds** (capital, réserve : ***fonds** de commerce*, *bailleurs de **fonds***) vs **fonts** (baptême : ***fonts** baptismaux*).\n• **dessein** (projet, intention : *à **dessein***) vs **dessin** (croquis).\n• **filtre** (appareil filtrant) vs **philtre** (breuvage magique).\n• **satire** (critique mordante) vs **satyre** (divinité antique).\n• **tache** (salissure) vs **tâche** (travail à accomplir).',
        ),
      ),
      trap(
        b('Words that flip gender—and amour, délice, orgue!', 'Les noms qui changent de genre — et amour, délice, orgue !'),
        b(
          'Watch nouns whose meaning shifts with **un** vs **une**:\n• **un mémoire** (academic thesis / report) vs **une mémoire** (memory).\n• **un mode** (method, grammar mood) vs **une mode** (fashion).\n• **un voile** (veil) vs **une voile** (boat sail).\n• **un manche** (tool handle) vs **une manche** (sleeve / game set).\n• **Classic trio (`amour, délice, orgue`)**: **masculine in the singular** (*un grand orgue*, *un pur délice*), **feminine in the plural** (*de grandes orgues*, *de folles amours*, *mes premières délices*)!',
          'Ces noms changent de sens selon leur genre :\n• **un mémoire** (thèse, rapport écrit) vs **une mémoire** (faculté de se souvenir).\n• **un mode** (procédé, mode verbal) vs **une mode** (tendance).\n• **un voile** (tissu sur le visage) vs **une voile** (toile de navire).\n• **un manche** (poignée d’outil) vs **une manche** (partie de vêtement ou jeu).\n• **Trio célèbre (`amour, délice, orgue`)** : **masculins au singulier** (*un grand orgue*, *un pur délice*), **féminins au pluriel** (*de grandes orgues*, *de folles amours*) !',
        ),
      ),
      flash(
        b('C2 homonyms & gender pairs', 'Paires homonymiques et genres C2'),
        [
          ['censé / sensé', b('supposed to (c) / wise (s)', 'supposé (c) / plein de bon sens (s)')],
          ['un différend / différent', b('a dispute (-d) / different (-t)', 'conflit (nom en -d) / autre (adj. en -t)')],
          ['un fonds / le fond / les fonts', b('funds / bottom / baptismal font', 'capital / profondeur / baptême')],
          ['à dessein / un dessin', b('on purpose (plan) / drawing', 'intentionnellement / croquis')],
          ['un pur délice -> de pures délices', b('masc. sg. -> fem. pl.!', 'masculin singulier, féminin pluriel !')],
        ],
      ),
      pairs(
        P.match,
        [
          ['un philtre', b('a magic love/sleep potion', 'breuvage magique')],
          ['une satire', b('a biting literary parody', 'critique ironique d’un travers')],
          ['un martyre', b('martyrdom / intense torment (e)', 'supplice subi par un martyr')],
          ['un chœur', b('a choir / chorus (ch)', 'ensemble vocal ou partie d’église')],
          ['un mémoire', b('a dissertation / formal brief (masc.)', 'ouvrage universitaire ou dossier')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Le médiateur est censé apaiser leur différend par un avis sensé et sans dessein caché.',
          'Le médiateur est sensé apaiser leur différent par un avis censé et sans dessin caché.',
          'Le médiateur est censé apaiser leur différent par un avis sensé et sans dessin caché.',
          'Le médiateur est sensé apaiser leur différend par un avis censé et sans dessein caché.',
        ],
        {
          explain: b('censé (supposed to), différend (dispute = -d), sensé (wise), dessein (ulterior plan).', 'censé (supposé), différend (désaccord en -d), sensé (raisonnable), dessein (intention).'),
        },
      ),
      gap(
        P.complete,
        'Ce bailleur de ___ a investi au ___ du projet, accomplissant sa ___ sans aucune ___ sur son honneur.',
        [['fonds'], ['fond'], ['tâche'], ['tache']],
        {
          strict: true,
          choices: [
            ['fonds', 'fond', 'fonts'],
            ['fond', 'fonds', 'fonts'],
            ['tâche', 'tache'],
            ['tache', 'tâche'],
          ],
          explain: b('bailleur de fonds (financial backer), au fond (deep down), tâche (duty = ^), tache (stain = no ^).', 'bailleur de fonds (capital), au fond (base), tâche (travail), tache (salissure).'),
        },
      ),
      sort(
        b('Sort each phrase by masculine or feminine grammar in standard C2 French.', 'Classez : Masculin ou Féminin en français soigné.'),
        [b('Masculine', 'Masculin'), b('Feminine', 'Féminin')],
        [
          ['un ___ mémoire universitaire', 0],
          ['de ___ grandes orgues anciennes', 1],
          ['un ___ pur délice (singular)', 0],
          ['une ___ satire mordante', 1],
          ['un ___ mode d’emploi', 0],
          ['de ___ folles amours (plural)', 1],
        ],
      ),
      ord(
        P.order,
        'Ce satyre dans la satire antique évoque des amours tumultueuses et de grandes orgues.',
        {
          tr: b('This satyr in the ancient satire evokes tumultuous loves and grand organs.', 'Ce satyre dans la satire antique évoque des amours tumultueuses et de grandes orgues.'),
          extra: ['grands'],
          explain: b('satyre (myth), satire (genre), amours and orgues take feminine plural adjectives (tumultueuses, grandes).', 'satyre (personnage), satire (genre), amours et orgues sont féminins au pluriel.'),
        },
      ),
    ],
    [
      b('Distinguish censé (supposed) from sensé (wise), différend (noun -d) from différent (adj -t), and dessein (plan) from dessin.', 'Distinguez censé/sensé, différend/différent, dessein/dessin, tâche/tache et filtre/philtre.'),
      b('Separate fond (bottom), fonds (funds/archive), and fonts (fonts baptismaux).', 'Séparez fond (base), fonds (capital) et fonts (baptismaux).'),
      b('Remember: amour, délice and orgue are masculine singular, feminine plural (de grandes orgues).', 'Amour, délice et orgue passent du masculin singulier au féminin pluriel.'),
    ],
    [
      ['un bailleur de fonds', b('a financial backer / investor', 'personne ou organisme qui finance')],
      ['à dessein', b('deliberately / on purpose', 'de façon intentionnelle')],
      ['un différend', b('a disagreement / dispute', 'litige ou désaccord')],
      ['censé', b('supposed / presumed to', 'supposé devoir faire')],
    ],
  ),

  lesson(
    C,
    3,
    ['championship-traps-ligatures-and-plurals', 'pieges-de-dictee-ligatures-et-pluriels-savants'],
    b('Championship traps: ligatures, plurals & verbs', 'Pièges de dictée : ligatures, pluriels et verbes'),
    b('Conquer elite French dictation traps: dilemme, cauchemar, acquiescer, ligatures œ/æ and learned plurals.', 'Déjouer les pièges ultimes : dilemme, cauchemar, acquiescer, ligatures œ/æ et pluriels savants.'),
    [
      b('Write classic dictation traps without error (dilemme, indemne, cauchemar, acolyte, bimensuel/bimestriel)', 'Écrire sans faute dilemme, indemne, cauchemar, acolyte et bimensuel/bimestriel'),
      b('Use ligatures œ and æ accurately (cœur, vœu, nœud, ex æquo, curriculum vitæ)', 'Employer correctement les ligatures œ et æ (cœur, vœu, nœud, ex æquo, curriculum vitæ)'),
      b('Form learned plurals (des ayants droit, des œils-de-bœuf, des errata) and conjugate s’immiscer/acquiescer', 'Maîtriser pluriels savants (ayants droit, œils-de-bœuf, errata) et verbes s’immiscer / acquiescer'),
    ],
    13,
    [
      card(
        b('Championship dictation hall of fame', 'Les grands classiques des championnats d’orthographe'),
        b(
          'Know these high-C2 traps by heart:\n• **dilemme** (**two m’s**, NEVER *dilemne* — compare **indemne**, which DOES have *mn*!).\n• **cauchemar** (NO silent *d*! *cauchemarder* only adds *d* in the verb!).\n• **acolyte** (1 *c*, `y`), **imbécile** (1 *l*) vs **imbécillité** (2 *l*’s!), **chariot** (1 *r* vs *charrette* 2 *r*’s!).\n• **bimensuel** (twice a month) vs **bimestriel** (every two months).\n• **Tricky verbs**: **acquiescer** (`cqu` + `sc`), **s’immiscer** (`mm` + `sc`), **ressusciter** (`ss` + `sc`), **aiguiser** (pronounce the `u`: [egɥize]!).',
          'Connaissez ces classiques des dictées exigeantes :\n• **dilemme** (**deux m**, JAMAIS *dilemne* — à l’inverse d’**indemne** qui prend *mn* !).\n• **cauchemar** (SANS *d* final, même si *cauchemarder* prend un *d* !).\n• **acolyte** (`y`, 1 `c`), **imbécile** (1 `l`) mais **imbécillité** (2 `l` !), **chariot** (1 `r`) face à *charrette* (2 `r`).\n• **bimensuel** (deux fois par mois) vs **bimestriel** (tous les deux mois).\n• **Verbes piégeux** : **acquiescer** (`cqu` + `sc`), **s’immiscer** (`mm` + `sc`), **ressusciter** (`ss` + `sc`).',
        ),
        {
          table: {
            head: [b('Trap pair / word', 'Piège'), b('Exact spelling', 'Graphie exacte'), b('Key clue', 'Repère')],
            rows: [
              ['dilemme / indemne', 'mm vs mn', '2 m in dilemme; mn in indemne'],
              ['cauchemar', 'no final -d', 'ends in -r'],
              ['œ / æ ligatures', 'cœur, œil, vœu, ex æquo', 'keep œ and æ joined'],
              ['des ayants droit', 'ayants + droit (inv.)', 'participle ayant takes -s here'],
              ['des œils-de-bœuf', 'œils- (NOT yeux!)', 'round architectural windows'],
            ],
          },
        },
      ),
      trap(
        b('Ligatures œ / æ and learned plurals', 'Ligatures œ / æ et pluriels savants'),
        b(
          'Never split **œ** into *oe* in **cœur, œil, vœu, nœud, œsophage, chef-d’œuvre**, and keep **æ** in Latin borrowings (**ex æquo, curriculum vitæ, æquo**). In learned plurals:\n• **un œil** → *des yeux*, EXCEPT round attic windows: **des œils-de-bœuf**!\n• **un ayant droit** → **des ayants droit** (*ayant* agrees, *droit* stays singular).\n• Latin plurals like **des errata** (already plural!) stay invariable in traditional style (though *des médias*, *des scénarios* take `-s`).',
          'Ne dissociez pas **œ** dans **cœur, œil, vœu, nœud, œsophage, œuvre**, ni **æ** dans **ex æquo, curriculum vitæ**. Côté pluriels savants :\n• **des œils-de-bœuf** (lucarnes ovales, jamais *yeux-de-bœuf* !).\n• **des ayants droit** (*ayants* s’accorde, *droit* reste au singulier).\n• **des errata** reste invariable au pluriel en usage soigné (contrairement à *des médias*, *des scénarios*).',
        ),
      ),
      flash(
        b('C2 elite spelling cards', 'Fiches d’orthographe C2'),
        [
          ['un dilemme / indemne', b('mm in dilemme / mn in indemne', 'dilemme (mm) face à indemne (mn)')],
          ['un cauchemar', b('a nightmare (NO final d!)', 'sans d final !')],
          ['acquiescer / s’immiscer', b('to consent / to meddle (-sc-)', 'cqu+sc / mm+sc')],
          ['des ayants droit / des œils-de-bœuf', b('beneficiaries / oval windows', 'ayants prend -s ; œils- et non yeux-')],
          ['ex æquo / bimensuel', b('tied / twice-monthly', 'ligature æ / deux fois par mois')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Sorti indemne de ce cauchemar, il affronta un dilemme sans s’immiscer dans le différend de ses acolytes.',
          'Sorti indenne de ce cauchemard, il affronta un dilemne sans s’imiscer dans le différent de ses accolyttes.',
          'Sorti indemne de ce cauchemar, il affronta un dilemne sans s’immiscer dans le différend de ses acolytes.',
          'Sorti indemne de ce cauchemard, il affronta un dilemme sans s’imiscer dans le différend de ses acolytes.',
        ],
        {
          explain: b('indemne (mn), cauchemar (no d), dilemme (mm), s’immiscer (mm + sc), différend (-d), acolytes (1 c, y).', 'indemne (mn), cauchemar (sans d), dilemme (mm), s’immiscer (mm+sc), différend (-d), acolytes (1 c, y).'),
        },
      ),
      pairs(
        P.match,
        [
          ['bimensuel', b('published twice a month', 'qui paraît deux fois par mois')],
          ['bimestriel', b('published every two months', 'qui paraît tous les deux mois')],
          ['acquiescer', b('to nod in agreement / consent', 'donner son accord tacite')],
          ['ex æquo', b('tied for the same rank', 'à égalité de rang')],
          ['des errata', b('lists of printing corrections (inv.)', 'listes de fautes à corriger')],
        ],
      ),
      gap(
        P.complete,
        'Les deux ___ arrivés ___ ont ___ d’un commun accord devant la façade percée de trois ___.',
        [['ayants droit'], ['ex æquo'], ['acquiescé'], ['œils-de-bœuf']],
        {
          strict: true,
          choices: [
            ['ayants droit', 'ayant droits', 'ayants droits'],
            ['ex æquo', 'ex aequos', 'ex-équo'],
            ['acquiescé', 'aquiessé', 'acquiescer'],
            ['œils-de-bœuf', 'yeux-de-bœuf', 'œils-de-bœufs'],
          ],
          explain: b('ayants droit, ex æquo, acquiescé (participle after ont), œils-de-bœuf.', 'ayants droit, ex æquo, acquiescé (participe), œils-de-bœuf.'),
        },
      ),
      dlg(
        b('At a literary jury deliberation', 'Délibération d’un jury littéraire'),
        b('Two jury members review the copy-editor’s notes on a prize-winning manuscript.', 'Deux membres du jury examinent les corrections d’un manuscrit primé.'),
        [['Présidente', 'f'], ['Correcteur', 'm']],
        [
          [0, 'Le lauréat utilise « bimestriel » pour une revue qui sort le 1er et le 15 de chaque mois. C’est exact ?', 'The winner uses "bimestriel" for a magazine published on the 1st and 15th of each month. Is that right?'],
          [1, {
            options: [
              'Non, deux fois par mois, c’est « bimensuel » ! « Bimestriel » veut dire tous les deux mois.',
              'Oui, bimestriel veut justement dire deux fois par mois.',
              'Il faut écrire « bi-mensuelle » dans les deux cas.',
            ],
            explain: b('bimensuel = twice monthly; bimestriel = every two months.', 'bimensuel = deux fois par mois ; bimestriel = tous les deux mois.'),
          }],
          [0, 'Bien relevé ! Et à la page 40, il a écrit « un dilemne » et « imbécilité » avec un seul l…', 'Good catch! And on page 40, he wrote "un dilemne" and "imbécilité" with one l…'],
          [1, {
            options: [
              'Double faute classique : il faut « un dilemme » (deux m) et « imbécillité » (deux l, contrairement à imbécile).',
              '« Imbécilité » n’a qu’un l, seul « dilemme » change.',
              'Les deux formes sont acceptées depuis 1990.',
            ],
            explain: b('dilemme takes mm; imbécillité takes ll (even though imbécile has one l).', 'dilemme prend mm ; imbécillité prend ll (contrairement à imbécile).'),
          }],
        ],
      ),
      write(
        b('C2 scholarly vignette', 'Vignette stylistique C2'),
        b('Write 4–5 sentences (60–100 words) demonstrating C2 orthographic mastery: weave in at least two Greek-root words (rhétorique, rythme, apocryphe, synthèse…), one differentiated homonym (censé/sensé, différend or fonds), one ligature (œ or æ), and one trap word (dilemme, indemne, cauchemar or acquiescer).', 'Écrivez 4 à 5 phrases (60–100 mots) de niveau C2 en intégrant au moins deux mots d’origine grecque, un homonyme différencié (censé/sensé, différend ou fonds), une ligature (œ ou æ) et un mot piège (dilemme, indemne, cauchemar ou acquiescer).'),
        60,
        100,
        [
          b('Accurate Greek-root spellings (ph, th, rh, ch, y)', 'Graphies grecques exactes (ph, th, rh, ch, y)'),
          b('Exact homonym and ligature (œ/æ) usage', 'Emploi juste des homonymes et ligatures (œ/æ)'),
          b('Zero trap-word slips (dilemme, cauchemar, acquiescer, indemne)', 'Aucune erreur sur les mots pièges'),
        ],
        'Sorti indemne d’un véritable cauchemar éditorial, le critique littéraire a tranché un dilemme délicat concernant ces manuscrits apocryphes retrouvés par hasard. Sa synthèse lumineuse, servie par une rhétorique d’un rythme impeccable et sans vains euphémismes, a réglé à l’amiable le différend qui opposait deux ayants droit arrivés ex æquo devant la commission. Tous les membres ont alors acquiescé de bon cœur à ses conclusions particulièrement sensées.',
      ),
    ],
    [
      b('Memorise classic traps: dilemme (mm) vs indemne (mn), cauchemar (no d), imbécile (l) vs imbécillité (ll).', 'Retenez : dilemme (mm) vs indemne (mn), cauchemar (sans d), imbécile (1 l) vs imbécillité (2 l).'),
      b('Keep ligatures œ and æ joined (cœur, vœu, ex æquo) and watch des ayants droit / des œils-de-bœuf.', 'Gardez œ et æ soudés (cœur, vœu, ex æquo) et retenez des ayants droit / des œils-de-bœuf.'),
      b('Separate bimensuel (twice a month) from bimestriel (every two months), and watch -sc- in acquiescer / s’immiscer.', 'Distinguez bimensuel et bimestriel ; surveillez -sc- dans acquiescer, s’immiscer et ressusciter.'),
    ],
    [
      ['un dilemme', b('a dilemma (mm, never mn)', 'choix difficile entre deux options (deux m)')],
      ['indemne', b('unharmed / unscathed (mn)', 'qui n’a subi aucun dommage')],
      ['acquiescer', b('to consent / agree silently', 'approuver d’un signe ou mot')],
      ['s’immiscer', b('to interfere / meddle', 'intervenir sans y être invité')],
    ],
  ),
];

export default lessons;

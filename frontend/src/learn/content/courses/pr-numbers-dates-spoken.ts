import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Numbers, dates, clock times, and euro prices trip up even confident B1 speakers when spoken at native speed. Master the three-way pronunciation shifts of six, huit, and dix, the silent vs sounded -t of vingt, 24-hour vs conversational time, and smooth euro pricing.',
    'Nombres, dates, heures et prix font hésiter même à l’oral B1 dès que le débit s’accélère. Maîtrisez les trois prononciations de six, huit et dix, le -t de vingt, l’heure officielle ou familière et les liaisons naturelles devant euros.',
  ),
  outcomes: [
    b('Switch smoothly between standalone, pre-consonant, and liaison forms of six, huit, dix, neuf, and vingt', 'Alterner naturellement entre forme isolée, devant consonne et liaison pour six, huit, dix, neuf et vingt'),
    b('Read French dates and years fluently without false liaisons before huit or onze', 'Dire dates et années avec aisance sans fausse liaison devant huit ou onze'),
    b('Move effortlessly between 24-hour schedule time (19h30) and everyday conversational time', 'Passer sans effort de l’horaire officiel (19h30) à l’heure courante de la conversation'),
    b('State euro prices and two-digit phone numbers cleanly in shops, cafés, and calls', 'Annoncer prix en euros et numéros de téléphone à deux chiffres avec fluidité'),
  ],
};

const C = 'pr-numbers-dates-spoken';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['six-huit-dix-liaisons', 'six-huit-dix-et-liaisons'],
    b('Six, huit, dix, neuf & vingt in motion', 'Six, huit, dix, neuf et vingt en contexte'),
    b('Choose the exact consonant sound of French core numbers depending on whether they stand alone, precede a consonant, or link into a vowel.', 'Adapter la consonne finale de six, huit, dix, neuf et vingt selon qu’ils sont isolés, devant consonne ou suivis d’une voyelle.'),
    [
      b('Apply the three-way rule for six, huit, and dix', 'Appliquer la règle à trois formes pour six, huit et dix'),
      b('Pronounce neuf ans and neuf heures with [v]', 'Prononcer neuf ans et neuf heures avec le son [v]'),
      b('Know when vingt sounds its -t and when quatre-vingts drops it', 'Savoir quand vingt fait entendre son -t et quand quatre-vingts reste muet'),
    ],
    13,
    [
      card(
        b('The three faces of six, huit, and dix', 'Les trois visages de six, huit et dix'),
        b(
          'In fast French, **six**, **huit**, and **dix** change their ending according to what follows: **1) Alone or at the end**: pronounce the final consonant (**[sis]**, **[ɥit]**, **[dis]**). **2) Before a consonant**: drop the final consonant (**[si]**, **[ɥi]**, **[di]**). **3) Before a vowel or silent h**: link with **[z]** for *six/dix* (**[siz]**, **[diz]**) and **[t]** for *huit* (**[ɥit]**).',
          'À l’oral rapide, **six**, **huit** et **dix** changent selon la suite : **1) Isolés ou en fin de groupe** : consonne finale prononcée (**[sis]**, **[ɥit]**, **[dis]**). **2) Devant consonne** : consonne finale muette (**[si]**, **[ɥi]**, **[di]**). **3) Devant voyelle ou h muet** : liaison en **[z]** pour *six/dix* (**[siz]**, **[diz]**) et en **[t]** pour *huit* (**[ɥit]**).',
        ),
        {
          table: {
            head: [b('Number', 'Nombre'), b('Alone / final', 'Isolé / final'), b('Before consonant', 'Devant consonne'), b('Before vowel / h', 'Devant voyelle / h')],
            rows: [
              ['six', 'J’en veux six. [sis]', 'six livres [si livʁ]', 'six ans [siz ɑ̃]'],
              ['huit', 'Nous sommes huit. [ɥit]', 'huit jours [ɥi ʒuʁ]', 'huit heures [ɥit œʁ]'],
              ['dix', 'Il en reste dix. [dis]', 'dix minutes [di minyt]', 'dix euros [diz øʁo]'],
            ],
          },
          ex: [
            ['Nous avons attendu dix minutes pour six places.', b('We waited ten minutes for six seats.', 'On prononce [di minyt] et [si plas].')],
            ['Mes jumeaux ont déjà six ans, et ils rentrent à huit heures.', b('My twins are already six, and they go in at eight o’clock.', 'On lie [sizɑ̃] et [ɥitœʁ].')],
          ],
        },
      ),
      trap(
        b('Neuf ans [v] vs vingt-deux [t] vs quatre-vingts', 'Neuf ans [v] contre vingt-deux [t] et quatre-vingts'),
        b(
          'Watch two classic B1 number traps: **1) neuf** keeps **[f]** almost everywhere (*neuf jours* [nœf]), **except** before **ans** and **heures**, where it voices to **[v]** (*neuf ans* [nœvɑ̃], *neuf heures* [nœvœʁ]). **2) vingt** is silent **[vɛ̃]** alone, yet sounds its **-t** in **21–29** (*vingt-deux* [vɛ̃tdø]) and before a vowel (*vingt ans* [vɛ̃tɑ̃]). By contrast, **quatre-vingts** (80–99) **never** sounds the **-t**: say *[katʁəvɛ̃dø]*, never *[katʁəvɛ̃tdø]*!',
          'Attention à deux pièges classiques au niveau B1 : **1) neuf** garde **[f]** presque partout (*neuf jours* [nœf]), **sauf** devant **ans** et **heures** où il devient **[v]** (*neuf ans* [nœvɑ̃], *neuf heures* [nœvœʁ]). **2) vingt** perd son **-t** seul (*[vɛ̃]*), mais le fait sonner de **21 à 29** (*vingt-deux* [vɛ̃tdø]) et devant voyelle (*vingt ans* [vɛ̃tɑ̃]). À l’inverse, dans **80–99**, le **-t** est **toujours muet** : *[katʁəvɛ̃dø]* !',
        ),
      ),
      flash(
        b('Sound patterns at a glance', 'Les sons clés en un coup d’œil'),
        [
          ['dix minutes', b('pronounced [di minyt] — silent x before m', 'prononcé [di minyt] : x muet devant consonne')],
          ['dix euros', b('pronounced [diz øʁo] — [z] liaison before vowel', 'prononcé [diz øʁo] : liaison en [z] devant voyelle')],
          ['huit jours', b('pronounced [ɥi ʒuʁ] — silent t before j', 'prononcé [ɥi ʒuʁ] : t muet devant consonne')],
          ['neuf heures', b('pronounced [nœv œʁ] — f shifts to [v]', 'prononcé [nœv œʁ] : le f devient [v]')],
          ['vingt-deux', b('pronounced [vɛ̃t dø] — t is sounded in 21–29', 'prononcé [vɛ̃t dø] : le t sonne de 21 à 29')],
          ['quatre-vingt-deux', b('pronounced [katʁəvɛ̃ dø] — t stays silent in 80–99', 'prononcé [katʁəvɛ̃ dø] : le t reste muet de 80 à 99')],
        ],
      ),
      mc(
        b('How is « six semaines » pronounced in natural French?', 'Comment prononce-t-on « six semaines » en français naturel ?'),
        [
          '[si səmɛn] — the x is silent before a consonant',
          '[sis səmɛn] — with a sharp final [s]',
          '[siz səmɛn] — with a [z] liaison',
          '[sik səmɛn] — with a [k] sound',
        ],
        {
          explain: b('Before a consonant (s in semaines), six drops its final sound and is pronounced [si].', 'Devant une consonne (le s de semaines), six perd son son final et se prononce [si].'),
        },
      ),
      mc(
        b('Which pair keeps a sounded [t] in standard speech?', 'Dans quelle paire entend-on le son [t] en français standard ?'),
        [
          'vingt-cinq [vɛ̃tsɛ̃k] et vingt ans [vɛ̃tɑ̃]',
          'quatre-vingt-cinq et quatre-vingts ans',
          'huit jours et huit semaines',
          'vingt livres et quatre-vingt-deux pages',
        ],
        {
          explain: b('The -t of vingt is sounded in 21–29 and before a vowel (vingt ans), whereas 80–99 never sound the -t.', 'Le -t de vingt sonne de 21 à 29 et devant voyelle (vingt ans), alors qu’il est muet de 80 à 99.'),
        },
      ),
      sort(
        b('Sort each phrase by how the final consonant of the number sounds.', 'Classez chaque groupe selon la prononciation finale du nombre.'),
        [
          b('Silent final consonant', 'Consonne finale muette'),
          b('Sounded [z], [s], [t], or [v]', 'Consonne sonore ([z], [s], [t] ou [v])'),
        ],
        [
          ['six croissants', 0],
          ['dix billets', 0],
          ['huit personnes', 0],
          ['quatre-vingt-trois', 0],
          ['six ans', 1],
          ['neuf heures', 1],
          ['vingt-quatre', 1],
          ['J’en ai dix.', 1],
        ],
      ),
      gap(
        P.complete,
        'Dans « neuf ans », le f se prononce ___. Dans « dix euros », le x se prononce ___. Dans « huit semaines », la consonne finale est ___.',
        [['[v]'], ['[z]'], ['muette']],
        {
          choices: [
            ['[v]', '[f]', '[z]'],
            ['[z]', '[s]', '[t]'],
            ['muette', '[t]', '[s]'],
          ],
          explain: b('neuf ans → [v]; dix euros → [z] liaison; huit semaines → silent t before s.', 'neuf ans → [v] ; dix euros → liaison [z] ; huit semaines → t muet devant consonne.'),
        },
      ),
      ord(
        P.order,
        'Mon neveu a six ans et il dort huit heures par nuit.',
        {
          tr: b('My nephew is six years old and he sleeps eight hours a night.', 'Mon neveu a six ans et il dort huit heures par nuit.'),
          extra: ['sixième'],
          explain: b('Read fluidly with liaisons: [sizɑ̃] and [ɥitœʁ].', 'Enchaînez avec les liaisons : [sizɑ̃] et [ɥitœʁ].'),
        },
      ),
    ],
    [
      b('six / huit / dix drop their final consonant before a consonant, link with [z]/[t]/[z] before a vowel, and sound [s]/[t]/[s] when alone.', 'six / huit / dix deviennent muets devant consonne, font la liaison [z]/[t]/[z] devant voyelle, et sonnent [s]/[t]/[s] en fin de groupe.'),
      b('neuf voices to [v] before ans and heures (neuf ans, neuf heures), keeping [f] elsewhere.', 'neuf se prononce avec [v] devant ans et heures (neuf ans, neuf heures), et garde [f] ailleurs.'),
      b('vingt sounds its -t in 21–29 and before a vowel (vingt ans), whereas quatre-vingt(s) never sounds -t (quatre-vingts ans = [z]).', 'vingt fait entendre son -t de 21 à 29 et devant voyelle (vingt ans), mais jamais dans la série 80–99.'),
    ],
    [
      ['six ans [sizɑ̃]', b('six years (liaison [z])', 'six ans avec liaison sonore [z]')],
      ['huit jours [ɥiʒuʁ]', b('eight days (silent t)', 'huit jours sans consonne finale')],
      ['neuf heures [nœvœʁ]', b('nine o’clock (f → [v])', 'neuf heures avec passage du f à [v]')],
      ['vingt-deux [vɛ̃tdø]', b('twenty-two (sounded t)', 'vingt-deux avec t prononcé')],
      ['quatre-vingt-deux [katʁəvɛ̃dø]', b('eighty-two (silent t)', 'quatre-vingt-deux sans t prononcé')],
    ],
  ),

  lesson(
    C,
    2,
    ['dates-years-and-clock-time', 'dates-annees-et-heures'],
    b('Dates, years & 19h30 in fluent speech', 'Dates, années et heures (19h30) à l’oral'),
    b('Avoid false liaisons in dates, read four-digit years effortlessly, and navigate 24-hour vs conversational clock times.', 'Éviter les fausses liaisons dans les dates, lire les années avec aisance et passer de 19h30 à sept heures et demie.'),
    [
      b('Say dates with no elision or liaison before huit and onze', 'Dire les dates sans élision ni liaison devant huit et onze'),
      b('Read years in the 1900s and 2000s naturally', 'Lire naturellement les années des XXe et XXIe siècles'),
      b('Alternate smoothly between 24-hour (19h30) and 12-hour conversational times', 'Alterner aisément entre l’horaire 24 h (19h30) et l’heure familière'),
    ],
    13,
    [
      card(
        b('Dates: watch out for le 1er, le 8, and le 11', 'Les dates : gare au 1er, au 8 et au 11'),
        b(
          'Only the 1st uses an ordinal: **le premier mai** (*le 1er mai*). Every other day uses a plain cardinal number: *le deux, le trois, le quatorze juillet*. Crucially, **huit** and **onze** block elision and liaison: say **le huit avril** (*[ləɥitavʁil]*, never *l’huit*) and **le onze mars** (*[ləɔ̃zmaʁs]*, never *l’onze* or *les [z]onze*). For years, **2026** is always *deux mille vingt-six*, while **1998** is either *mille neuf cent quatre-vingt-dix-huit* or conversational *dix-neuf cent quatre-vingt-dix-huit*.',
          'Seul le 1er prend l’ordinal : **le premier mai**. Tous les autres jours gardent le nombre cardinal : *le deux, le quatorze juillet*. Attention : **huit** et **onze** refusent l’élision et la liaison ! Dites **le huit avril** (jamais *l’huit*) et **le onze mars** (jamais *l’onze*). Pour les années, **2026** se dit *deux mille vingt-six*, tandis que **1998** accepte *mille neuf cent…* ou *dix-neuf cent…*.',
        ),
        {
          ex: [
            ['La réunion est reportée au onze octobre.', b('The meeting is postponed to October 11th.', 'Aucune liaison entre au et onze : [o ɔ̃z].')],
            ['Elle est née le huit juin mille neuf cent quatre-vingt-quatorze.', b('She was born on June 8th, 1994.', 'Le huit reste sans élision : [ləɥiʒɥɛ̃].')],
          ],
        },
      ),
      culture(
        b('19h30: train station vs café table', '19h30 : quai de gare ou table de café'),
        b(
          'France runs on the **24-hour clock** for schedules, tickets, TV, and office invites: **19h30** is read *dix-neuf heures trente*. With friends, French switches to the **12-hour clock** with *du matin / de l’après-midi / du soir*: *sept heures et demie (du soir)*, *huit heures moins le quart* (19h45), *midi* (12h00), *minuit* (00h00). Always link the number into **heures**: *deux heures [døzœʁ]*, *six heures [sizœʁ]*, *neuf heures [nœvœʁ]*.',
          'En France, les horaires écrits, trains et rendez-vous professionnels utilisent les **24 heures** : **19h30** se lit *dix-neuf heures trente*. Entre amis, on passe aux **12 heures** : *sept heures et demie (du soir)*, *huit heures moins le quart* (19h45), *midi* (12h00), *minuit* (00h00). Faites toujours la liaison devant **heures** : *deux heures [døzœʁ]*, *six heures [sizœʁ]*, *neuf heures [nœvœʁ]*.',
        ),
      ),
      flash(
        b('Dates and clock expressions', 'Expressions de date et d’heure'),
        [
          ['le 1er janvier', b('le premier janvier — the only ordinal day', 'le premier janvier : seul jour ordinal')],
          ['le 11 novembre', b('le onze novembre — no l’ elision before onze', 'le onze novembre : jamais d’élision devant onze')],
          ['19h30 (officiel)', b('dix-neuf heures trente — trains, work, news', 'dix-neuf heures trente : horaires, travail, médias')],
          ['19h30 (courant)', b('sept heures et demie (du soir) — everyday speech', 'sept heures et demie (du soir) : conversation')],
          ['18h45 (courant)', b('sept heures moins le quart — quarter to seven', 'sept heures moins le quart : 15 min avant 19 h')],
          ['12h15 (courant)', b('midi et quart — quarter past noon', 'midi et quart : jamais douze heures quinze à l’oral familier')],
        ],
      ),
      mc(
        b('Which date is spoken correctly without a forbidden elision?', 'Quelle date est formulée sans faute d’élision ?'),
        [
          'Le rendez-vous a lieu le huit octobre.',
          'Le rendez-vous a lieu l’huit octobre.',
          'Le rendez-vous a lieu l’onze octobre.',
          'Le rendez-vous a lieu le huitième octobre.',
        ],
        {
          explain: b('Both huit and onze block elision (never l’huit, never l’onze), and dates after the 1st use cardinals.', 'Huit et onze bloquent l’élision (jamais l’huit ni l’onze), et après le 1er on emploie les nombres cardinaux.'),
        },
      ),
      pairs(
        P.match,
        [
          ['19h30 (officiel)', b('dix-neuf heures trente', 'horaire officiel')],
          ['19h30 (familier)', b('sept heures et demie', 'conversation courante')],
          ['20h45 (familier)', b('neuf heures moins le quart', '15 min avant 21 h')],
          ['00h00', b('minuit', 'zéro heure en langue courante')],
          ['12h30', b('midi et demi', 'demi reste masculin après midi')],
        ],
      ),
      gap(
        P.complete,
        'Le train de ___ (19h30) part dans ___ minutes ; si tu préfères dîner à ___ moins le quart (19h45), on se retrouve devant la gare.',
        [['dix-neuf heures trente'], ['dix'], ['huit heures']],
        {
          choices: [
            ['dix-neuf heures trente', 'sept heures et demie', 'dix-neuf heures moins le quart'],
            ['dix', 'dixième', 'dis'],
            ['huit heures', 'sept heures', 'neuf heures'],
          ],
          explain: b('Schedules use 24-hour time (dix-neuf heures trente), while 19h45 in conversation is huit heures moins le quart.', 'Les trains emploient 24 h (dix-neuf heures trente), tandis que 19h45 à l’oral courant se dit huit heures moins le quart.'),
        },
      ),
      ord(
        P.order,
        'La séance commence à dix-neuf heures trente le onze avril.',
        {
          tr: b('The screening starts at 7:30 p.m. on April 11th.', 'La séance commence à dix-neuf heures trente le onze avril.'),
          extra: ['onzième'],
          explain: b('Use cardinal onze (never onzième) and 24-hour time for schedules.', 'Employez le cardinal onze (jamais onzième) et l’horaire 24 h pour une séance.'),
        },
      ),
      dlg(
        b('Confirming cinema and dinner plans', 'Confirmer le cinéma et le dîner'),
        b('Camille texts then calls Karim to lock in the time and date.', 'Camille et Karim confirment l’heure de la séance et la date du dîner.'),
        [['Camille', 'f'], ['Karim', 'm']],
        [
          [0, 'Salut Karim ! Le film de vendredi, c’est bien à 19h30 ?', b('Hi Karim! Friday’s film is at 7:30 p.m., right?', 'Salut Karim ! Le film de vendredi, c’est bien à 19h30 ?')],
          [1, {
            options: [
              'Oui, à sept heures et demie pile ! On se retrouve à sept heures moins le quart ?',
              'Oui, à dix-neuf heures moins le quart !',
              'Oui, à sept heures et demi pile !',
            ],
            explain: b('In conversation, 19h30 = sept heures et demie (feminine after heures), and 18h45 = sept heures moins le quart.', 'À l’oral courant, 19h30 = sept heures et demie, et 18h45 = sept heures moins le quart.'),
          }],
          [0, 'Parfait pour 18h45 ! Et le dîner avec Nadia, c’est le 1er ou le 8 mai ?', b('Great for 6:45! And dinner with Nadia, is it May 1st or May 8th?', 'Parfait pour 18h45 ! Et le dîner avec Nadia, c’est le 1er ou le 8 mai ?')],
          [1, {
            options: [
              'C’est le huit mai, parce que le premier mai est férié.',
              'C’est l’huit mai, parce que le un mai est férié.',
              'C’est le huitième mai, parce que le premier mai est férié.',
            ],
            explain: b('Always say le premier mai (1st) and le huit mai (no l’ before huit).', 'On dit toujours le premier mai et le huit mai (sans élision devant huit).'),
          }],
          [0, 'Super, c’est noté pour le huit mai ! À vendredi !', b('Great, noted for May 8th! See you Friday!', 'Super, c’est noté pour le huit mai ! À vendredi !')],
        ],
      ),
    ],
    [
      b('Use le premier for the 1st, cardinals for 2–31, and never elide or link before huit or onze.', 'Employez le premier pour le 1er, les cardinaux du 2 au 31, sans élision ni liaison devant huit et onze.'),
      b('Use 24-hour time (dix-neuf heures trente) for timetables and appointments; 12-hour phrasing (sept heures et demie) with friends.', 'Employez l’heure 24 h (dix-neuf heures trente) pour les horaires officiels, et l’heure 12 h (sept heures et demie) avec vos proches.'),
      b('Keep obligatory liaisons before heures: deux [z], trois [z], six [z], huit [t], neuf [v], dix [z], vingt [t].', 'Maintenez les liaisons devant heures : deux [z], trois [z], six [z], huit [t], neuf [v], dix [z], vingt [t].'),
    ],
    [
      ['le premier mai', b('May 1st (only ordinal date)', '1er mai (seul ordinal des dates)')],
      ['le onze mars', b('March 11th (no l’ elision)', '11 mars (pas d’élision devant onze)')],
      ['sept heures et demie', b('half past seven (7:30)', '7 h 30 en langue courante')],
      ['huit heures moins le quart', b('quarter to eight (7:45)', '7 h 45 en langue courante')],
      ['midi / minuit', b('noon / midnight', '12 h 00 / 00 h 00')],
    ],
  ),

  lesson(
    C,
    3,
    ['euro-prices-and-fast-quantities', 'prix-en-euros-et-quantites'],
    b('Euro prices & fast phone numbers', 'Prix en euros et numéros rapides'),
    b('Pronounce prices with smooth euro liaisons, drop unnecessary words naturally at the till, and read French phone numbers in pairs.', 'Enchaîner les prix avec les liaisons devant euros, simplifier au comptoir et dicter un numéro par paires de deux chiffres.'),
    [
      b('Link numbers smoothly into euros (deux [z]euros, cent [t]euros, deux cents [z]euros)', 'Réussir les liaisons devant euros (deux [z]euros, cent [t]euros, deux cents [z]euros)'),
      b('Say decimals like 2,50 € and 1,99 € naturally without awkward pauses', 'Dire des montants décimaux comme 2,50 € et 1,99 € avec fluidité'),
      b('Group French phone numbers into five crisp two-digit pairs', 'Rythmer les numéros de téléphone français en cinq paires fluides'),
    ],
    13,
    [
      card(
        b('Reading prices in euros fluently', 'Lire les prix en euros avec fluidité'),
        b(
          'In French prices, the word **euros** sits **between** the whole euros and the cents—and **centimes** is usually dropped: **2,50 €** = *deux euros cinquante* (`[døzøʁo sɛ̃kɑ̃t]`), **1,99 €** = *un euro quatre-vingt-dix-neuf* (`[œ̃nøʁo katʁəvɛ̃diznœf]`). In fast café or market speech, people often even drop *euros* once currency is obvious: *Ça fait trois cinquante*. Watch your liaisons before *euros*: **deux [z]euros**, **six [z]euros**, **dix [z]euros**, **vingt [t]euros**, **quatre-vingts [z]euros**, **cent [t]euros**, **deux cents [z]euros**!',
          'Dans un prix français, le mot **euros** se place **entre** les euros et les centimes — et on omet presque toujours le mot *centimes* : **2,50 €** = *deux euros cinquante*, **1,99 €** = *un euro quatre-vingt-dix-neuf*. Au marché ou au café, on abrège même souvent en *Ça fait trois cinquante*. Soignez la liaison devant *euros* : **deux [z]euros**, **six [z]euros**, **dix [z]euros**, **vingt [t]euros**, **quatre-vingts [z]euros**, **cent [t]euros**, **deux cents [z]euros** !',
        ),
        {
          table: {
            head: [b('Written', 'Écrit'), b('Standard spoken', 'Oral standard'), b('Key link', 'Liaison clé')],
            rows: [
              ['1,50 €', 'un euro cinquante', '[œ̃nøʁo] (nasal n → [n])'],
              ['6,80 €', 'six euros quatre-vingts', '[sizøʁo]'],
              ['20,00 €', 'vingt euros', '[vɛ̃tøʁo]'],
              ['100,00 €', 'cent euros', '[sɑ̃tøʁo]'],
              ['200,00 €', 'deux cents euros', '[døsɑ̃zøʁo]'],
            ],
          },
          ex: [
            ['La baguette et les deux croissants font trois euros quarante.', b('The baguette and two croissants come to €3.40.', 'On enchaîne trois [z]euros quarante sans pause.')],
            ['Mon loyer coûte huit cents euros par mois.', b('My rent costs €800 a month.', 'Cents au pluriel donne une liaison en [z] : [ɥisɑ̃zøʁo].')],
          ],
        },
      ),
      tip(
        b('Phone numbers: always pair by pair!', 'Numéros de téléphone : toujours deux par deux !'),
        b(
          'English speakers read phone numbers digit by digit. In France, 10-digit numbers are always grouped into **five two-digit pairs**: **06 14 28 73 95** → *zéro six / quatorze / vingt-huit / soixante-treize / quatre-vingt-quinze*. Notice **06** = *[zeʁosis]* (final -s pronounced before a pause!).',
          'En français de France, un numéro à dix chiffres se dicte toujours en **cinq paires de deux chiffres** : **06 14 28 73 95** → *zéro six / quatorze / vingt-huit / soixante-treize / quatre-vingt-quinze*. Notez **06** = *[zeʁosis]* (le -s sonne devant la pause !).',
        ),
      ),
      mc(
        b('How do you say « 12,95 € » naturally at a French checkout?', 'Comment dit-on « 12,95 € » naturellement à la caisse ?'),
        [
          'douze euros quatre-vingt-quinze',
          'douze virgule quatre-vingt-quinze euros',
          'douze euros et quatre-vingt-quinze centimes',
          'douze neuf cinq euros',
        ],
        {
          explain: b('Always place euros between the whole amount and the cents, and drop centimes in everyday speech.', 'On place toujours euros entre les unités et les centimes, sans dire centimes à l’oral courant.'),
        },
      ),
      mc(
        b('Compare 100 € and 200 € aloud. Which liaisons are right?', 'Comparez 100 € et 200 € à voix haute. Quelles liaisons sont exactes ?'),
        [
          'cent [t] euros, mais deux cents [z] euros',
          'cent [z] euros, mais deux cents [t] euros',
          'cent euros et deux cent euros sans aucune liaison',
          'cent [s] euros et deux cents [t] euros',
        ],
        {
          explain: b('Singular cent ends in -t ([sɑ̃tøʁo]); plural deux cents ends in -s ([døsɑ̃zøʁo]).', 'cent au singulier se termine par -t ([sɑ̃tøʁo]) ; deux cents au pluriel prend -s ([døsɑ̃zøʁo]).'),
        },
      ),
      sort(
        b('Match each price to its liaison sound before « euros ».', 'Classez chaque montant selon le son de liaison devant « euros ».'),
        [b('Liaison [z]', 'Liaison en [z]'), b('Liaison [t] or [n]', 'Liaison en [t] ou [n]')],
        [
          ['deux euros', 0],
          ['six euros', 0],
          ['dix euros', 0],
          ['deux cents euros', 0],
          ['un euro', 1],
          ['vingt euros', 1],
          ['huit euros', 1],
          ['cent euros', 1],
        ],
      ),
      gap(
        P.complete,
        'Ça fera ___ (4,50 €), s’il vous plaît. Et pour réserver, voici mon numéro : zéro six, ___, soixante et onze, ___.',
        [['quatre euros cinquante'], ['vingt-trois'], ['quatre-vingt-douze']],
        {
          choices: [
            ['quatre euros cinquante', 'quatre virgule cinq euros', 'cinquante euros quatre'],
            ['vingt-trois', 'deux-trois', 'vingt et trois'],
            ['quatre-vingt-douze', 'quatre-vingt-et-douze', 'huitante-douze'],
          ],
          explain: b('Say quatre euros cinquante, and keep two-digit pairs without extra et in 23 or 92.', 'On dit quatre euros cinquante, et on garde les paires sans et pour 23 et 92.'),
        },
      ),
      dlg(
        b('At the bakery and leaving a number', 'À la boulangerie et laisser son numéro'),
        b('You order pastries, pay, and leave your phone number for a cake order.', 'Vous payez vos viennoiseries puis donnez votre numéro pour commander un gâteau.'),
        [['Boulangère', 'f'], ['Client', 'm']],
        [
          [0, 'Bonjour ! Un pain au chocolat et deux baguettes : ça vous fait trois euros soixante.', b('Hello! One pain au chocolat and two baguettes: that comes to €3.60.', 'Bonjour ! Un pain au chocolat et deux baguettes : ça vous fait trois euros soixante.')],
          [1, {
            options: [
              'Voilà quatre euros, et je voudrais réserver un gâteau pour le onze mai.',
              'Voilà quatre euros, et je voudrais réserver un gâteau pour l’onze mai.',
              'Voilà quatre et zéro euros pour le onzième mai.',
            ],
            explain: b('Always say le onze mai without elision.', 'On dit toujours le onze mai sans élision.'),
          }],
          [0, 'Très bien, il coûte vingt-deux euros. Je prends votre numéro de portable ?', b('Very good, it costs €22. May I take your mobile number?', 'Très bien, il coûte vingt-deux euros. Je prends votre numéro de portable ?')],
          [1, {
            options: [
              'Oui, c’est le zéro six, dix-huit, trente-quatre, soixante-dix-neuf, quatre-vingt-six.',
              'Oui, c’est zéro, six, un, huit, trois, quatre, sept, neuf, huit, six.',
              'Oui, c’est le zéro six, dix-huit, trente-quatre, soixante-neuf, quatre-vingts-six.',
            ],
            explain: b('Read French numbers in five pairs; 79 is soixante-dix-neuf and 86 is quatre-vingt-six (no -s).', 'Dictez par paires de deux chiffres ; 79 = soixante-dix-neuf et 86 = quatre-vingt-six (sans s).'),
          }],
          [0, 'Parfait, c’est noté ! À bientôt !', b('Perfect, noted! See you soon!', 'Parfait, c’est noté ! À bientôt !')],
        ],
      ),
      write(
        b('Write a fluent spoken-style voice memo with dates, times, and prices', 'Rédigez un mémo vocal écrit mêlant dates, heures et prix'),
        b('Write a 30–55 word voice-message script for a friend in natural French: mention a date (including le 1er, le 8, or le 11), a meeting time in conversational 12-hour style, a ticket price in euros, and your phone number in two-digit pairs.', 'Rédigez un message vocal de 30 à 55 mots pour un ami : indiquez une date (le 1er, le 8 ou le 11), une heure de rendez-vous en style courant (12 h), un prix en euros et votre numéro en paires de chiffres.'),
        30,
        55,
        [
          b('Include a clear date (le 1er, le 8, or le 11) with no forbidden elision', 'Inclure une date claire (le 1er, le 8 ou le 11) sans élision fautive'),
          b('Give a natural conversational time (e.g. sept heures et demie)', 'Donner une heure de conversation naturelle (ex. sept heures et demie)'),
          b('Include a euro price and at least part of a paired phone number', 'Inclure un prix en euros et un numéro regroupé par paires'),
        ],
        'Salut Léa ! On se retrouve le huit juin à sept heures et demie devant le théâtre ? La place coûte dix-huit euros cinquante. Si tu es en retard, appelle-moi au zéro six, vingt-quatre, trente-six, soixante-douze, quatre-vingt-dix. À tout à l’heure !',
      ),
    ],
    [
      b('In prices, put euros between the whole amount and the cents (deux euros cinquante) and drop centimes.', 'Dans les prix, placez euros entre les unités et les centimes (deux euros cinquante) sans dire centimes.'),
      b('Link cleanly before euros: deux [z], six [z], dix [z], vingt [t], quatre-vingts [z], cent [t], deux cents [z].', 'Liez devant euros : deux [z], six [z], dix [z], vingt [t], quatre-vingts [z], cent [t], deux cents [z].'),
      b('Read French 10-digit phone numbers as five two-digit pairs (zéro six, quatorze, vingt-huit…).', 'Lisez les numéros français par cinq paires de deux chiffres (zéro six, quatorze, vingt-huit…).'),
    ],
    [
      ['deux euros cinquante', b('€2.50 (spoken price)', '2,50 € à l’oral courant')],
      ['cent [t] euros', b('€100 (liaison with [t])', '100 € avec liaison en [t]')],
      ['deux cents [z] euros', b('€200 (liaison with [z])', '200 € avec liaison en [z]')],
      ['zéro six [zeʁosis]', b('06 (mobile prefix, sounded s)', 'préfixe mobile 06 avec s prononcé')],
      ['ça fait combien ?', b('how much does it come to?', 'quel est le montant total ?')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Real French in films, podcasts, and cafés moves at lightning speed because speakers fuse pronouns, swallow weak vowels, and drop the ne in negation. Decode chuis, t’as, y a, and p’tit effortlessly—and know the exact register boundaries so you never slip in formal speech.',
    'Le français des films, des balados et des cafés file à toute allure parce qu’on y fusionne les pronoms, on y avale les e muets et on y supprime le ne. Décodez chuis, t’as, y a et p’tit sans effort, tout en maîtrisant les limites de registre.',
  ),
  outcomes: [
    b('Decode rapid pronoun-verb fusions like chuis, j’sais pas, t’as, t’es, and y a', 'Décoder instantanément chuis, j’sais pas, t’as, t’es et y a dans la parole rapide'),
    b('Understand why e caduc and il’s [l] disappear in p’tit, d’main, j’te l’dis, and i’ vient', 'Comprendre la chute du e caduc et du [l] dans p’tit, d’main, j’te l’dis et i’ vient'),
    b('Apply the three-consonant constraint to predict when a schwa stays pronounced', 'Appliquer la loi des trois consonnes pour savoir quand le e caduc se maintient'),
    b('Choose cleanly between casual spoken contractions and standard professional French', 'Distinguer l’oral familier du français professionnel ou écrit sans faute de registre'),
  ],
};

const C = 'pr-spoken-contractions';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['pronoun-and-verb-reductions', 'reductions-pronoms-et-verbes'],
    b('Chuis, chais pas, t’as, y a: core fusions', 'Chuis, chais pas, t’as, y a : fusions clés'),
    b('Decode the fastest pronoun-verb contractions in everyday films and cafés and map each one to its full standard form.', 'Reconnaître les contractions pronom-verbe les plus fréquentes des films et cafés et les relier à leur forme standard.'),
    [
      b('Recognise chuis ([ʃɥi]), chais pas ([ʃepa]), t’as, t’es, and y a instantaneously', 'Reconnaître instantanément chuis, chais pas, t’as, t’es et y a'),
      b('Hear negative meaning from pas, plus, or jamais even when ne is absent', 'Percevoir le sens négatif grâce à pas, plus ou jamais même sans ne'),
      b('Distinguish spoken y’en a / c’est pas from formal il y en a / ce n’est pas', 'Relier y’en a et c’est pas à leurs formes complètes il y en a et ce n’est pas'),
    ],
    13,
    [
      card(
        b('How two or three words collapse into one syllable', 'Quand deux ou trois mots deviennent une syllabe'),
        b(
          'In fast conversation, French frequently merges **je + consonant** and drops **ne** while keeping **pas / rien / jamais / plus**. When **je** meets **suis** or **sais**, the voiced **[ʒ]** assimilates to voiceless **[s]** and turns into **[ʃ]** (*ch-* sound): **je suis** → *j’suis / chuis* (**[ʃɥi]**), **je ne sais pas** → *chais pas* (**[ʃepa]**). Meanwhile **tu** elides before a vowel (*t’as, t’es*), and **il** vanishes from *il y a* → **y a** and *il n’y a pas* → **y a pas**.',
          'Dans la conversation rapide, le français fusionne souvent **je + consonne** et omet **ne** tout en gardant **pas / rien / jamais / plus**. Devant **suis** ou **sais**, le **[ʒ]** de *je* s’assimile au **[s]** sourd et donne **[ʃ]** (son *ch-*) : **je suis** → *chuis* (**[ʃɥi]**), **je ne sais pas** → *chais pas* (**[ʃepa]**). **Tu** s’élide devant voyelle (*t’as, t’es*) et **il** disparaît dans *il y a* → **y a**.',
        ),
        {
          table: {
            head: [b('Standard written', 'Écrit standard'), b('Fast spoken', 'Oral rapide'), b('Sound', 'Prononciation')],
            rows: [
              ['je suis / je ne suis pas', 'j’suis / chuis pas', '[ʃɥi] / [ʃɥipa]'],
              ['je sais / je ne sais pas', 'j’sais / chais pas', '[ʃe] / [ʃepa]'],
              ['tu as / tu es', 't’as / t’es', '[ta] / [te]'],
              ['il y a / il n’y a pas', 'y a / y a pas', '[ja] / [japa]'],
              ['il y en a / il faut', 'y en a / faut', '[jɑ̃na] / [fo]'],
            ],
          },
          ex: [
            ['Chuis désolé, j’ai complètement zappé l’heure !', b('I’m sorry, I completely lost track of the time!', 'Forme standard : Je suis désolé, j’ai oublié l’heure.')],
            ['Y a plus de café ? — Chais pas, regarde dans le placard.', b('Is there no coffee left? — Dunno, check the cupboard.', 'Forme standard : Il n’y a plus de café ? — Je ne sais pas.')],
          ],
        },
      ),
      trap(
        b('Don’t confuse t’es / t’as or miss the negative!', 'Ne confondez pas t’es / t’as ni le sens négatif !'),
        b(
          'Even when **ne** vanishes, **pas, plus [py], jamais, personne, rien** carry the entire negative meaning: *Y a plus d’eau* (**[japlydo]** or **[japydo]**) means "There is **no** water left", never "more water" (which would sound the final *s* as **[plys]**). Also note the difference between **t’as** (*tu as* + past participle/noun: *t’as faim, t’as vu*) and **t’es** (*tu es* + location/adjective: *t’es où, t’es prêt*).',
          'Même sans **ne**, **pas, plus, jamais, personne, rien** portent tout le sens négatif : *Y a plus d’eau* (**[japy]**) veut dire qu’il n’en reste **aucune** (pour « davantage », on prononcerait le s : *[plys]*). Distinguez bien **t’as** (*tu as* : *t’as vu ?*) et **t’es** (*tu es* : *t’es où ?*).',
        ),
      ),
      flash(
        b('Fast spoken lines & standard twins', 'Répliques rapides et équivalents standard'),
        [
          ['Chuis crevé ce soir.', b('Je suis très fatigué ce soir.', 'Je suis très fatigué ce soir.')],
          ['Chais pas si c’est ouvert.', b('Je ne sais pas si c’est ouvert.', 'Je ne sais pas si c’est ouvert.')],
          ['T’as pas une minute ?', b('Tu n’as pas une minute ?', 'N’as-tu pas une minute ?')],
          ['T’es déjà rentré ?', b('Tu es déjà rentré ?', 'Es-tu déjà rentré ?')],
          ['Y a personne au bureau.', b('Il n’y a personne au bureau.', 'Il n’y a personne au bureau.')],
          ['Faut qu’on se dépêche.', b('Il faut que nous nous dépêchions.', 'Il faut que nous nous dépêchions.')],
        ],
      ),
      mc(
        b('In a fast film line, you hear « [ʃɥipasyʁ] ». What did the character say?', 'Dans un film, vous entendez « [ʃɥipasyʁ] ». Qu’a dit le personnage ?'),
        [
          'Je ne suis pas sûr (chuis pas sûr)',
          'Je ne sais pas suivre (chais pas suivre)',
          'Tu n’es pas sûr (t’es pas sûr)',
          'Il n’y a pas de suite (y a pas d’suite)',
        ],
        {
          explain: b('[ʃɥi] is the fast assimilation of je suis, and pas makes it negative without ne.', '[ʃɥi] vient de l’assimilation de je suis, et pas rend la phrase négative sans ne.'),
        },
      ),
      mc(
        b('What does « Y a plus de pain [japydpɛ̃] » mean at a French bakery?', 'Que signifie « Y a plus de pain [japydpɛ̃] » dans une boulangerie ?'),
        [
          'There is no bread left (Il n’y a plus de pain)',
          'There is extra bread today (Il y a davantage de pain)',
          'There is plenty of bread for everyone',
          'You have already paid for the bread',
        ],
        {
          explain: b('Silent-s plus without ne still means “no more / none left” when pronounced [py] or [ply].', 'Sans s prononcé ([py] ou [ply]), plus garde son sens négatif même sans ne : il n’en reste aucun.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Chuis déjà là.', b('Je suis déjà là.', 'forme standard')],
          ['Chais pas du tout.', b('Je ne sais pas du tout.', 'forme standard')],
          ['T’as vu le message ?', b('Tu as vu le message ?', 'forme standard')],
          ['Y en a encore deux.', b('Il y en a encore deux.', 'forme standard')],
          ['C’est pas ma faute.', b('Ce n’est pas ma faute.', 'forme standard')],
        ],
        true,
      ),
      gap(
        P.complete,
        'Complétez les formes écrites standard : « Chais pas où t’es » → Je ___ ___ pas où ___ ___.',
        [['ne'], ['sais'], ['tu'], ['es']],
        {
          choices: [
            ['ne', 'n’', 'pas'],
            ['sais', 'suis', 'serai'],
            ['tu', 'il', 'on'],
            ['es', 'as', 'est'],
          ],
          explain: b('Chais pas = je ne sais pas; t’es = tu es (location/state).', 'Chais pas = je ne sais pas ; t’es = tu es (lieu ou état).'),
        },
      ),
      ord(
        P.order,
        'En français familier, je ne sais pas se réduit souvent en chais pas.',
        {
          tr: b('In casual French, je ne sais pas often reduces to chais pas.', 'En français familier, je ne sais pas se réduit souvent en chais pas.'),
          extra: ['jamais'],
          explain: b('Both ne drops and [ʒ] assimilates into [ʃ].', 'Le ne disparaît et [ʒ] s’assimile en [ʃ].'),
        },
      ),
    ],
    [
      b('je suis → j’suis / chuis [ʃɥi] and je ne sais pas → chais pas [ʃepa] via consonant assimilation.', 'je suis → chuis [ʃɥi] et je ne sais pas → chais pas [ʃepa] par assimilation consonantique.'),
      b('tu as / tu es → t’as / t’es; il y a / il n’y a pas → y a / y a pas.', 'tu as / tu es → t’as / t’es ; il y a / il n’y a pas → y a / y a pas.'),
      b('In speech, pas, plus [py], jamais, and rien keep the sentence negative even without ne.', 'À l’oral, pas, plus [py], jamais et rien suffisent à maintenir le sens négatif sans ne.'),
    ],
    [
      ['chuis [ʃɥi]', b('I’m (je suis reduced)', 'je suis en oral familier')],
      ['chais pas [ʃepa]', b('dunno (je ne sais pas reduced)', 'je ne sais pas en oral rapide')],
      ['t’as / t’es', b('you have / you are (tu as / tu es)', 'tu as / tu es élidés')],
      ['y a plus [japy]', b('there is no more (il n’y a plus)', 'il n’y a plus')],
    ],
  ),

  lesson(
    C,
    2,
    ['dropping-e-muet-and-l', 'chute-du-e-muet-et-du-l'],
    b('Dropping e caduc & [l]: p’tit, d’main, i’ vient', 'Chute du e caduc et du [l] : p’tit, d’main, i’ vient'),
    b('Predict when French drops weak schwas and subject -l consonants, and when the three-consonant law keeps a vowel alive.', 'Savoir quand l’oral avale un e caduc ou le [l] de il/ils, et quand la loi des trois consonnes maintient le e.'),
    [
      b('Decode common e-caduc drops: p’tit, d’main, j’te, c’que, maint’nant, pas’que', 'Décoder les chutes courantes du e caduc : p’tit, d’main, j’te, c’que, maint’nant, pas’que'),
      b('Apply the 3-consonant law to understand why mercredi or un triste petit keeps its vowel', 'Comprendre pourquoi la loi des trois consonnes empêche certaines chutes'),
      b('Recognise dropped [l] in il/ils/elle before consonants (i’ vient, qu’est-ce qu’i’ dit)', 'Reconnaître la chute du [l] dans il/ils devant consonne (i’ vient, qu’est-ce qu’i’ dit)'),
    ],
    13,
    [
      card(
        b('Vanishing schwas and the 3-consonant shield', 'E caduc qui tombe… sauf bouclier à trois consonnes'),
        b(
          'The weak **e** (*e caduc* / schwa) drops whenever dropping it leaves at most **two** adjacent consonants: **un p’tit café** (`[œ̃ptikafe]`), **à d’main** (`[admɛ̃]`), **maint’nant** (`[mɛ̃tnɑ̃]`), **c’que tu veux** (`[skətyvø]`), **j’te l’dis** (`[ʃtəldi]`). Wait: notice how *je te le dis* never drops *every* **e**! Why? Because French blocks clusters of **three pronounced consonants** (*la loi des trois consonnes*): in *un appartement* or *mercredi*, the **e** stays so your tongue doesn’t choke on three consonants in a row!',
          'Le **e caduc** tombe dès que sa chute ne laisse que **deux** consonnes côte à côte : **un p’tit café**, **à d’main**, **maint’nant**, **c’que tu veux**, **j’te l’dis**. Mais pourquoi *mercredi* ou *un appartement* gardent-ils leur **e** ? À cause de **la loi des trois consonnes** : dès que la suppression créerait trois consonnes imprononçables de suite, le **e** reste pour faciliter le passage !',
        ),
        {
          table: {
            head: [b('Full form', 'Forme complète'), b('Spoken reduction', 'Oral réduit'), b('Why', 'Pourquoi')],
            rows: [
              ['un petit café', 'un p’tit café [œ̃ptikafe]', 'Only p + t (2 consonants)'],
              ['parce que', 'pas’que [paskə]', 'r drops too in rapid speech'],
              ['quelque chose', 'quek’chose [kɛkʃoz]', 'l drops inside quelque'],
              ['il vient / ils sont', 'i’ vient / i’s sont [isɔ̃]', 'Final [l] drops before consonant'],
              ['qu’est-ce qu’il fait ?', 'qu’est-ce qu’i’ fait ? [kɛskifɛ]', 'Dropped [l] before f'],
            ],
          },
          ex: [
            ['I’ vient d’arriver avec un p’tit gâteau.', b('He just arrived with a small cake.', 'Le l de il tombe devant vient ([ivjɛ̃]) ; le e de petit tombe après voyelle.')],
            ['J’te l’dis tout d’suite : on part d’main matin.', b('I’m telling you right now: we’re leaving tomorrow morning.', 'Alternance régulière des chutes pour éviter trois consonnes.')],
          ],
        },
      ),
      tip(
        b('How il, ils, and elle change before consonants vs vowels', 'Il, ils et elle devant consonne ou voyelle'),
        b(
          'Before a **consonant**, informal French drops the **[l]** of **il** and **ils**: *il sait* → **[isɛ]**, *ils veulent* → **[ivœl]**, *qu’est-ce qu’il dit ?* → **[kɛskidi]**. Before a **vowel**, the **[l]** stays in *il a* (**[ila]**), and **ils ont** keeps the plural **[z]** liaison (**[izɔ̃]**)! Wait: even in rapid French, **ils ont** never loses its [z], because that [z] tells your ear it is plural (*il a* vs *ils ont*).',
          'Devant une **consonne**, le français familier efface le **[l]** de **il** et **ils** : *il sait* → **[isɛ]**, *ils veulent* → **[ivœl]**, *qu’est-ce qu’il dit ?* → **[kɛskidi]**. Devant une **voyelle**, le **[l]** reste dans *il a* (**[ila]**), et **ils ont** garde son **[z]** de liaison (**[izɔ̃]**) pour marquer le pluriel !',
        ),
      ),
      flash(
        b('Decode the rapid clusters', 'Décoder les groupes réduits'),
        [
          ['un p’tit peu', b('un petit peu (a little bit)', 'un petit peu')],
          ['quek’un / quek’chose', b('quelqu’un / quelque chose', 'quelqu’un / quelque chose')],
          ['pas’que', b('parce que (because)', 'parce que')],
          ['maint’nant', b('maintenant (now)', 'maintenant')],
          ['qu’est-ce qu’i’ fait ?', b('qu’est-ce qu’il fait ?', 'qu’est-ce qu’il fait ?')],
          ['i’s sont prêts', b('ils sont prêts ([isɔ̃pʁɛ])', 'ils sont prêts (sans [l])')],
        ],
      ),
      mc(
        b('Why do speakers say « un p’tit café » [œ̃ptikafe] easily, yet keep the e in « un appartement »?', 'Pourquoi dit-on facilement « un p’tit café », mais garde-t-on le e dans « un appartement » ?'),
        [
          'Because dropping e in appartement would pile three consonants (r-t-m) together',
          'Because appartement is a feminine noun',
          'Because p’tit is an irregular verb form',
          'Because e never drops inside a three-syllable noun',
        ],
        {
          explain: b('The 3-consonant constraint blocks e-drop whenever three consonants would collide (r-t-m).', 'La loi des trois consonnes empêche la chute du e dès qu’elle créerait trois consonnes de suite (r-t-m).'),
        },
      ),
      mc(
        b('How does « ils ont acheté » sound in fast conversational French?', 'Comment sonne « ils ont acheté » en conversation rapide ?'),
        [
          '[izɔ̃taʃte] or [izɔ̃aʃte] — the [l] can soften, but the plural [z] stays',
          '[iɔ̃aʃte] — both [l] and [z] vanish completely',
          '[ilzɔ̃] — the [l] becomes [ʁ] before a vowel',
          '[ʃɔ̃aʃte] — identical to je suis',
        ],
        {
          explain: b('Before a vowel, ils keeps its plural [z] liaison ([izɔ̃]) so you can distinguish singular il a from plural ils ont.', 'Devant voyelle, ils garde la liaison plurielle en [z] ([izɔ̃]) pour rester distinct de il a.'),
        },
      ),
      sort(
        b('Sort by which sound vanishes in fast everyday speech.', 'Classez selon le son qui disparaît à l’oral rapide.'),
        [b('e caduc drops', 'Chute du e caduc'), b('[l] drops before consonant', 'Chute du [l] devant consonne')],
        [
          ['un p’tit coup de main', 0],
          ['à d’main soir', 0],
          ['c’que tu dis', 0],
          ['maint’nant', 0],
          ['i’ vient avec nous', 1],
          ['qu’est-ce qu’i’ veut ?', 1],
          ['i’s sont déjà partis', 1],
          ['i’ fait beau', 1],
        ],
      ),
      gap(
        P.complete,
        'En écriture standard : « Quek’un m’a dit qu’i’ viendrait pas’que c’est maint’nant » → ___ m’a dit qu’___ viendrait ___ c’est ___.',
        [['Quelqu’un'], ['il'], ['parce que'], ['maintenant']],
        {
          choices: [
            ['Quelqu’un', 'Chacun', 'Aucun'],
            ['il', 'ils', 'elle'],
            ['parce que', 'puisque', 'pendant que'],
            ['maintenant', 'demain', 'bientôt'],
          ],
          explain: b('Restore full spelling: quelqu’un, il, parce que, maintenant.', 'Rétablissez l’orthographe complète : quelqu’un, il, parce que, maintenant.'),
        },
      ),
      ord(
        P.order,
        'La loi des trois consonnes empêche de supprimer deux e muets à la suite.',
        {
          tr: b('The three-consonant law prevents dropping two weak e vowels in a row.', 'La loi des trois consonnes empêche de supprimer deux e muets à la suite.'),
          extra: ['toujours'],
          explain: b('Notice how French balances consonant clusters automatically across consecutive words.', 'Le français équilibre automatiquement les groupes de consonnes d’un mot à l’autre.'),
        },
      ),
    ],
    [
      b('Weak e caduc drops in p’tit, d’main, maint’nant, c’que, and j’te whenever at most two consonants remain.', 'Le e caduc tombe dans p’tit, d’main, maint’nant, c’que et j’te s’il ne reste pas plus de deux consonnes.'),
      b('The three-consonant law keeps schwa pronounced in clusters like appartement or mercredi.', 'La loi des trois consonnes maintient le e dans des suites comme appartement ou mercredi.'),
      b('Subject il/ils often drops [l] before consonants (i’ vient, i’s sont), but keeps [l] (il a) or [z] (ils ont) before vowels.', 'Il/ils perd souvent le [l] devant consonne (i’ vient, i’s sont), mais garde [l] (il a) ou [z] (ils ont) devant voyelle.'),
    ],
    [
      ['un p’tit peu', b('a little bit (un petit peu)', 'un petit peu à l’oral')],
      ['quek’chose', b('something (quelque chose)', 'quelque chose en débit rapide')],
      ['pas’que', b('because (parce que)', 'parce que abrégé')],
      ['i’ vient [ivjɛ̃]', b('he’s coming (il vient)', 'il vient sans le [l]')],
      ['la loi des trois consonnes', b('three-consonant rule blocking e-drop', 'règle limitant la chute du e')],
    ],
  ),

  lesson(
    C,
    3,
    ['register-boundaries-and-appropriateness', 'limites-du-registre-et-contexte'],
    b('When to use reductions—and when never to', 'Maîtriser le registre : quand réduire ou éviter'),
    b('Navigate register shifts like a native: decode all contractions passively while keeping formal interviews, presentations, and emails clean.', 'Comprendre toutes les contractions à l’écoute tout en gardant un français soigné en entretien, en réunion et à l’écrit.'),
    [
      b('Separate passive comprehension (understanding everything) from active register choice', 'Distinguer compréhension passive de toutes les formes et choix actif du registre'),
      b('Identify contractions acceptable in neutral conversation vs strictly casual or written-taboo forms', 'Repérer ce qui passe à l’oral neutre face aux formes très familières ou proscrites à l’écrit'),
      b('Shift smoothly between casual café speech and professional B2 interview answers', 'Passer aisément du café entre amis à l’entretien professionnel B2'),
    ],
    13,
    [
      card(
        b('Understand 100 % — speak according to context', 'Tout comprendre, mais adapter sa propre voix'),
        b(
          'Native speakers switch gears constantly depending on **who** is listening and **whether** they are speaking or writing. In neutral speech (*français courant*), mild reductions like **y a**, **c’est pas**, or dropping a light **e** in *j’ai p’tit peu faim* happen naturally. In **job interviews, client calls, and DALF exams**, keep **je suis, je ne sais pas, il y a, ce n’est pas, petit**. And in **writing** (even polite WhatsApp messages to a landlord or manager), **never** write *chuis*, *chais pas*, *t’as*, or *pas’que*!',
          'Les natifs changent de registre selon l’interlocuteur et selon le canal (oral ou écrit). À l’oral courant, des réductions légères (**y a**, **c’est pas**) passent très bien. En **entretien d’embauche, devant un client ou à l’oral du DALF**, gardez **je suis, je ne sais pas, il y a, ce n’est pas, petit**. Et à l’**écrit** (même un message poli à un propriétaire ou un supérieur), n’écrivez **jamais** *chuis*, *chais pas*, *t’as* ni *pas’que* !',
        ),
        {
          table: {
            head: [b('Situation', 'Situation'), b('Appropriate spoken level', 'Oral adapté'), b('Written rule', 'Règle écrite')],
            rows: [
              ['Café with close friends', 'Chuis crevé, y a plus de lait !', 'Texting friends only (t’as vu ?)'],
              ['Colleague at coffee machine', 'J’suis fatigué, y a plus de lait.', 'Standard email (Je suis…)'],
              ['Job interview / keynote / DALF', 'Je suis prêt ; il n’y a aucun souci.', 'Full standard (never omit ne)'],
            ],
          },
          ex: [
            ['À l’oral entre amis : « Chuis désolé, y a eu un souci. »', b('Spoken with friends: “Sorry, there was an issue.”', 'Oral familier tout à fait naturel.')],
            ['Par courriel à un client : « Je suis désolé, il y a eu un contretemps. »', b('Email to a client: “I am sorry, there was a delay.”', 'Forme écrite soignée indispensable.')],
          ],
        },
      ),
      culture(
        b('Why “chuis” in an email looks jarring', 'Pourquoi écrire « chuis » choque dans un courriel'),
        b(
          'Because French spelling and spoken pronunciation are far apart, native speakers are **used to hearing** *chuis* or *t’as*, yet **never expect to see them spelled out** outside dialogue in novels, comic books, or ultra-casual texting with close friends. A learner who writes *« Chuis intéressé par votre offre »* in a cover letter signals an immediate register clash—even though their spoken French might be fluent!',
          'Parce que l’oral et l’écrit français divergent beaucoup, un natif est habitué à **entendre** *chuis* ou *t’as*, mais ne s’attend pas à les **lire** hors textos très intimes ou dialogues de roman. Écrire *« Chuis intéressé par votre offre »* dans une candidature crée un choc de registre immédiat.',
        ),
      ),
      mc(
        b('Which sentence fits a B2 job interview when you do not know an exact figure?', 'Quelle phrase convient à un entretien d’embauche B2 si vous ignorez un chiffre précis ?'),
        [
          'Je ne sais pas exactement, mais je peux vérifier dès cet après-midi.',
          'Chais pas exactement, mais j’peux voir ça tantôt.',
          'J’sais pas trop, y a p’t-être un chiffre dans le dossier.',
          'Chuis pas au courant du truc, faut voir.',
        ],
        {
          explain: b('In a job interview, keep full ne… pas and clear articulation (je ne sais pas).', 'En entretien professionnel, gardez la négation complète (je ne sais pas) et une diction nette.'),
        },
      ),
      mc(
        b('You are texting your flatmate vs emailing your landlord about a broken heater. What is the clean contrast?', 'Vous prévenez votre colocataire par SMS, puis votre propriétaire par courriel pour un radiateur en panne. Quel choix respecte les registres ?'),
        [
          'Colocataire : « Y a plus de chauffage ! » / Propriétaire : « Le chauffage ne fonctionne plus. »',
          'Colocataire : « Il n’y a guère de chauffage. » / Propriétaire : « Y a plus de chauffage ! »',
          'Colocataire : « Chais pas où t’es. » / Propriétaire : « Chuis désolé, t’as oublié le technicien. »',
          'Both messages should use chuis and pas’que to sound friendly',
        ],
        {
          explain: b('Casual contractions work with close peers; formal emails always use complete written grammar with ne.', 'Les réductions familières passent avec un proche ; un courriel au propriétaire exige les formes complètes avec ne.'),
        },
      ),
      sort(
        b('Sort each sentence by where it belongs.', 'Classez chaque phrase selon le contexte où elle convient.'),
        [b('Casual café or text with friends', 'Café ou SMS entre amis'), b('Professional meeting, email, or DALF', 'Réunion, courriel ou DALF')],
        [
          ['Chais pas si y a encore des places.', 0],
          ['T’as vu c’qu’i’ vient de dire ?', 0],
          ['Chuis bloqué dans le métro.', 0],
          ['Attends un p’tit peu, j’arrive !', 0],
          ['Je ne sais pas s’il reste des places.', 1],
          ['Avez-vous reçu le document ?', 1],
          ['Il n’y a aucune urgence pour ce matin.', 1],
          ['Je suis retardé par les transports.', 1],
        ],
      ),
      gap(
        P.complete,
        'Transformez cette phrase de café pour un compte rendu écrit : « Chuis sûr qu’y a plus d’erreurs pas’que t’as relu. » → Je ___ sûr qu’il ___ plus d’erreurs ___ vous ___ relu.',
        [['suis'], ['n’y a'], ['parce que'], ['avez']],
        {
          choices: [
            ['suis', 'sais', 'serai'],
            ['n’y a', 'y a', 'n’est'],
            ['parce que', 'pas’que', 'puisque'],
            ['avez', 'as', 'a'],
          ],
          explain: b('In professional reports, keep je suis, complete negation il n’y a plus, full parce que, and polite vous avez.', 'Dans un compte rendu professionnel, rétablissez je suis, il n’y a plus, parce que et vous avez.'),
        },
      ),
      dlg(
        b('From café chat to client call', 'Du café à l’appel client'),
        b('Sonia greets her colleague Lucas casually, then switches immediately to answer a client call.', 'Sonia discute librement avec Lucas, puis change de registre pour répondre à une cliente.'),
        [['Sonia', 'f'], ['Lucas', 'm']],
        [
          [0, 'Salut Lucas ! T’as eu le temps de prendre un p’tit café ? Chuis encore à moitié endormie.', b('Hey Lucas! Did you have time for a quick coffee? I’m still half asleep.', 'Salut Lucas ! Tu as pris un café ? Je suis encore fatiguée.')],
          [1, {
            options: [
              'Ouais, t’inquiète, y en a encore dans la cuisine ! Attention, ton téléphone sonne.',
              'Oui, ne vous inquiétez point, il en subsiste dans la cuisine.',
              'Chuis jamais allé dans la cuisine pas’que j’ai pas voulu.',
            ],
            explain: b('With a close colleague at break time, y en a and t’inquiète fit naturally.', 'Avec un collègue proche à la pause, y en a et t’inquiète sont naturels.'),
          }],
          [0, 'Ah, c’est la cliente de Lyon ! Je décroche…', b('Oh, it’s the client from Lyon! Picking up…', 'C’est la cliente de Lyon, je décroche…')],
          [1, {
            options: [
              'Changement de registre immédiat : « Bonjour Madame, je suis ravie de vous entendre… »',
              'Dis-lui : « Allô, chuis ravie que t’appelles ! »',
              'Dis-lui : « Ouais, qu’est-ce qu’y a ? »',
            ],
            explain: b('A client call requires full standard phrasing (je suis) and vouvoiement.', 'Un appel client exige le registre courant-soutenu (je suis) et le vouvoiement.'),
          }],
          [0, 'Exactement ! La souplesse, c’est savoir passer d’un monde à l’autre en une seconde.', b('Exactly! Flexibility is switching cleanly in one second.', 'Savoir passer d’un registre à l’autre en une seconde.')],
        ],
      ),
      write(
        b('Rewrite a casual dialogue exchange into polished B2 formal prose', 'Transposer un échange familier en style B2 soigné'),
        b('Rewrite this café message into a 35–60 word polite email to your team manager: « Salut ! Chuis vraiment désolé, y a eu un gros souci de métro ce matin et chais pas encore à quelle heure j’arrive. T’as les slides ? J’te l’dis dès qu’j’suis devant l’immeuble. » Keep the meaning 100 % intact in clean professional French.', 'Réécrivez ce message familier en un courriel poli de 35 à 60 mots à votre responsable : « Salut ! Chuis vraiment désolé, y a eu un gros souci de métro ce matin et chais pas encore à quelle heure j’arrive. T’as les slides ? J’te l’dis dès qu’j’suis devant l’immeuble. »'),
        35,
        60,
        [
          b('Replace all contractions (chuis, y a, chais pas, t’as, j’te l’dis) with full standard forms', 'Remplacer toutes les contractions par des formes écrites complètes'),
          b('Restore full ne… pas negation and polite vouvoiement', 'Rétablir la négation complète avec ne et le vouvoiement poli'),
          b('Keep all key information (metro delay, unknown arrival time, asking about the slides)', 'Conserver toutes les informations (retard de métro, heure incertaine, diaporama)'),
        ],
        'Bonjour Madame, je suis vraiment désolé pour ce contretemps : il y a eu un important incident de métro ce matin et je ne sais pas encore à quelle heure j’arriverai. Avez-vous bien reçu la présentation ? Je vous préviens dès que je serai devant le bâtiment. Bien cordialement,',
      ),
    ],
    [
      b('Passive mastery means decoding chuis, chais pas, t’as, y a, and p’tit effortlessly in films and cafés.', 'Tout comprendre exige de décoder chuis, chais pas, t’as, y a et p’tit dans les films et cafés.'),
      b('Active mastery means adapting register: drop contractions in interviews, client calls, and formal exams.', 'Bien parler exige d’adapter le registre : évitez les contractions en entretien, avec un client ou en examen.'),
      b('Never write spoken spellings like chuis, t’as, or pas’que in professional emails or essays.', 'N’écrivez jamais chuis, t’as ni pas’que dans un courriel professionnel ou une dissertation.'),
    ],
    [
      ['le registre familier', b('casual / informal register', 'niveau de langue entre proches')],
      ['le registre courant', b('standard neutral register', 'niveau de langue neutre et polyvalent')],
      ['un contretemps', b('an unexpected delay / setback', 'imprévu qui retarde')],
      ['le vouvoiement', b('using polite vous', 'usage poli de vous')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Decode real contemporary French without stumbling into register traps. Master syllable-flipping verlan (meuf, relou, ouf, chelou, chanmé, zarbi) alongside mainstream spoken slang (taf, galérer, kiffer) and learn exactly when to switch back to standard French.',
    'Décodez le français parlé contemporain sans commettre d’impair de registre. Maîtrisez le verlan (meuf, relou, ouf, chelou, chanmé, zarbi) et le familier courant (taf, galérer, kiffer) tout en sachant repasser au français standard.',
  ),
  outcomes: [
    b('Decode core verlan inversions effortlessly: meuf, keum, relou, ouf and chelou', 'Décoder instantanément les verlanisations courantes : meuf, keum, relou, ouf et chelou'),
    b('Avoid semantic false friends such as chanmé (awesome!) and vénère (furious)', 'Éviter les contresens sur chanmé (génial !) et vénère (très énervé)'),
    b('Understand daily spoken vocabulary like le taf, la teuf, galérer, kiffer and les darons', 'Comprendre le français courant : le taf, la teuf, galérer, kiffer et les darons'),
    b('Code-switch deftly between relaxed peer chat and standard B2 professional or exam French', 'Adapter avec tact son niveau de langue entre amis, au travail et à l’examen B2'),
  ],
};

const C = 'ex2-verlan-youth-slang';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-verlan-mechanics-basics', 'ex2-verlan-mecanisme-et-classiques'],
    b('Verlan mechanics & everyday classics', 'Mécanique du verlan et classiques du quotidien'),
    b('See how French flips syllables inside out and decode meuf, keum, relou, ouf and chelou.', 'Comprendre l’inversion des syllabes et décoder meuf, keum, relou, ouf et chelou.'),
    [
      b('Understand the syllable-flipping logic behind verlan (l’envers -> verlan)', 'Saisir la logique d’inversion syllabique à l’origine du verlan'),
      b('Decode meuf, keum, relou, ouf and chelou accurately in real conversations', 'Décoder meuf, keum, relou, ouf et chelou dans des échanges authentiques'),
      b('Recognize grammar habits of verlan adjectives (often invariable in speech)', 'Repérer le comportement grammatical des adjectifs en verlan'),
    ],
    13,
    [
      card(
        b('How verlan works: flipping « l’envers »', 'Comment fonctionne le verlan (l’envers) ?'),
        b(
          'Even the word **verlan** comes from **l’envers** (backwards)! Speakers split a word into syllables, flip them, and often clip an extra vowel: **femme** → *fe-meu* → **meuf** (woman/girlfriend), **mec** → **keum** (guy — older, slightly dated), **lourd** → **relou** (annoying / pushy), **fou** → **ouf** (crazy / incredible), and **louche** → **chelou** (shady / weird). Today, *relou*, *ouf* and *chelou* are heard across generations in casual speech!',
          'Le mot **verlan** vient lui-même de **l’envers** ! On inverse les syllabes d’un mot avant d’en raccourcir parfois la fin : **femme** → **meuf**, **mec** → **keum** (un peu daté), **lourd** → **relou** (pénible, insistant), **fou** → **ouf** (incroyable, dingue) et **louche** → **chelou** (bizarre, suspect). Aujourd’hui, *relou*, *ouf* et *chelou* sont compris par presque tout le monde à l’oral familier.',
        ),
        {
          table: {
            head: [b('Verlan', 'Verlan'), b('Origin', 'Origine'), b('Meaning & tone', 'Sens et nuance')],
            rows: [
              ['meuf', b('femme', 'femme'), b('woman / girlfriend (very informal)', 'femme ou petite amie (familier)')],
              ['keum', b('mec', 'mec'), b('guy / boyfriend (90s–2000s slang)', 'homme / gars (plutôt années 90-2000)')],
              ['relou', b('lourd', 'lourd'), b('annoying / tedious / pushy', 'pénible, fatigant, collant')],
              ['ouf', b('fou', 'fou'), b('crazy / amazing (« un truc de ouf »)', 'fou, incroyable, extraordinaire')],
              ['chelou', b('louche', 'louche'), b('sketchy / weird / fishy', 'suspect, bizarre, louche')],
            ],
          },
          ex: [
            ['Franchement, son collègue est super relou à poser la même question dix fois.', 'Honestly, his colleague is super annoying asking the same question ten times.'],
            ['Cette série a une fin de ouf, tu dois absolument la regarder !', 'That series has a wild ending, you absolutely have to watch it!'],
            ['Tu trouves pas que cette annonce de loyer gratuit a l’air un peu chelou ?', 'Don’t you think this free-rent ad looks a bit sketchy?'],
          ],
        },
      ),
      tip(
        b('How « de ouf » works & why verlan barely inflects', '« De ouf » et l’accord à l’oral'),
        b(
          'Notice two patterns: 1) **Ouf** often follows **de** like an intensifier: *un concert de ouf* (an insane concert), *j’ai faim de ouf* (I am insanely hungry). 2) Spoken verlan adjectives rarely change spelling for gender or plural in texts: you will read *une histoire chelou* or *des gens relou* (sometimes *relous*), and *meuf* only pluralizes as *meufs*. Never use *meuf* about a boss, client or stranger—it can sound dismissive!',
          'Deux réflexes utiles : 1) **Ouf** s’emploie très souvent après **de** (*un film de ouf*, *il court vite de ouf*). 2) Les adjectifs en verlan restent souvent invariables par SMS (*des mecs chelou*, *une remarque relou*). Enfin, prudence avec **meuf** : naturel entre amis, il paraît irrespectueux envers une professeure, une collègue ou une inconnue !',
        ),
      ),
      flash(
        b('Core verlan', 'Verlan essentiel'),
        [
          ['meuf', b('woman / girlfriend (from femme)', 'femme / copine (verlan de femme)')],
          ['keum', b('guy / fellow (from mec)', 'garçon / mec (verlan de mec)')],
          ['relou', b('annoying / tedious (from lourd)', 'pénible, lourd (verlan de lourd)')],
          ['ouf', b('crazy / amazing (from fou)', 'fou, génial (verlan de fou)')],
          ['chelou', b('weird / shady (from louche)', 'louche, suspect (verlan de louche)')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('It looks sketchy and not trustworthy.', 'Elle a l’air suspecte et peu fiable.'),
          b('It looks extremely generous and warm.', 'Elle paraît très généreuse et chaleureuse.'),
          b('It looks exhausting and repetitive.', 'Elle semble longue et ennuyeuse.'),
          b('It looks completely ordinary.', 'Elle paraît tout à fait banale.'),
        ],
        {
          fr: 'J’ai reçu un message soi-disant de ma banque qui me demande mon code : c’est hyper chelou !',
          explain: b('Chelou comes from louche (shady/suspicious).', 'Chelou vient de louche : suspect, douteux.'),
        },
      ),
      pairs(
        P.match,
        [
          ['meuf', b('femme (woman / girlfriend)', 'femme / copine')],
          ['keum', b('mec (guy)', 'mec / gars')],
          ['relou', b('lourd (annoying)', 'lourd / pénible')],
          ['ouf', b('fou (crazy / awesome)', 'fou / incroyable')],
          ['chelou', b('louche (shady / strange)', 'louche / suspect')],
        ],
      ),
      gap(
        P.complete,
        'Hier soir, le concert était vraiment de ___ ! Par contre, le vigile à l’entrée était un peu ___, et il y avait un type ___ qui vendait de faux billets.',
        [['ouf'], ['relou'], ['chelou']],
        {
          choices: [
            ['ouf', 'meuf', 'keum'],
            ['relou', 'ouf', 'verlan'],
            ['chelou', 'fou', 'lourd'],
          ],
          explain: b('Un concert de ouf = amazing concert; relou = annoying; chelou = shady.', 'De ouf (incroyable), relou (pénible) et chelou (suspect).'),
        },
      ),
      ord(
        P.order,
        'Franchement ce formulaire administratif est super relou à remplir.',
        {
          tr: b('Honestly, this administrative form is super annoying to fill out.', 'Franchement ce formulaire administratif est super relou à remplir.'),
          extra: ['chelou'],
          explain: b('Keep super relou + à remplir at the end.', 'Adjectif « super relou » suivi du complément « à remplir ».'),
        },
      ),
      dlg(
        b('Debriefing an odd house-hunting visit', 'Débriefing d’une visite d’appartement'),
        b('Nina texts/chats with her friend Tom right after viewing a flat.', 'Nina raconte à son ami Tom une visite d’appartement étrange.'),
        [['Tom', 'm'], ['Nina', 'f']],
        [
          [0, 'Alors, cet appart près du canal, c’était bien ou c’était la déception ?', 'So, that flat near the canal—was it good or disappointing?'],
          [1, {
            options: [
              'Le quartier est de ouf, mais le propriétaire était un peu chelou : il refusait qu’on ouvre les placards !',
              'Le quartier est de meuf, mais le propriétaire était super keum.',
              'L’appartement était très ouf, donc je l’ai trouvé super relou.',
            ],
            explain: b('De ouf praises the neighbourhood, while chelou flags shady behaviour by the landlord.', '« De ouf » vante le quartier et « chelou » signale l’attitude suspecte du propriétaire.'),
          }],
          [0, 'Sérieux ? Et il voulait quand même que tu paies un dépôt en liquide tout de suite ?', 'Seriously? And he still wanted you to pay a cash deposit right away?'],
          [1, {
            options: [
              'Oui ! Trop relou et trop louche : j’ai laissé tomber direct.',
              'Oui ! Une vraie meuf du quartier très fiable.',
              'Non, c’était hyper chelou parce que tout était gratuit et parfait.',
            ],
            explain: b('Trop relou et trop louche accurately sums up pushing for an irregular cash deposit.', '« Trop relou et trop louche » résume bien une demande suspecte et pénible.'),
          }],
        ],
      ),
    ],
    [
      b('Verlan flips syllables backwards (l’envers -> verlan): femme -> meuf, louche -> chelou, lourd -> relou, fou -> ouf.', 'Le verlan inverse les syllabes (l’envers -> verlan) : femme -> meuf, louche -> chelou, lourd -> relou, fou -> ouf.'),
      b('Use « de ouf » after nouns, adjectives or verbs as an enthusiastic intensifier.', '« De ouf » fonctionne comme intensifieur familier après un nom, un adjectif ou un verbe.'),
      b('Reserve meuf and keum for very informal peer speech—never toward clients, teachers or strangers.', 'Réservez meuf et keum aux échanges très familiers entre proches.'),
    ],
    [
      ['meuf', b('woman / girlfriend (informal)', 'femme, petite amie (familier)')],
      ['keum', b('guy (informal)', 'homme, mec (familier)')],
      ['relou', b('annoying / tedious', 'pénible, fatigant')],
      ['ouf', b('crazy / amazing', 'fou, extraordinaire')],
      ['chelou', b('shady / weird', 'louche, bizarre')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-verlan-praise-work-party', 'ex2-verlan-chanme-taf-teuf'],
    b('Praise, anger, parties & work in spoken French', 'Chanmé, vénère, teuf, taf et galère'),
    b('Decode positive inversions like chanmé, spot irritation in vénère, and master everyday speech around work and parties.', 'Décoder les inversions positives comme chanmé, repérer vénère et comprendre taf, teuf et galère.'),
    [
      b('Avoid flipping chanmé (wicked/awesome) and vénère (furious) into false meanings', 'Éviter les contresens sur chanmé (génial) et vénère (furieux)'),
      b('Use le taf, la teuf and galérer / la galère naturally when decoding modern spoken French', 'Comprendre le taf, la teuf et galérer / la galère à l’oral'),
      b('Distinguish true verlan inversions from standard French slang words', 'Distinguer les mots issus du verlan des autres termes familiers courants'),
    ],
    13,
    [
      card(
        b('Five daily spoken hits: verlan & street slang', 'Cinq incontournables de l’oral : verlan et familier'),
        b(
          'Modern casual French mixes verlan with punchy slang: **chanmé** (from *méchant* — meaning awesome / wicked, NOT mean!), **vénère** (from *énervé* — meaning furious or mad), **la teuf** (from *fête* — a party or rave), **le taf** (from old argot — work / a job, plus **taffer** = to work hard), and **galérer / c’est la galère** (to struggle / what a hassle!).',
          'Le français parlé mêle verlan et argot courant : **chanmé** (verlan de *méchant*, au sens positif de « génial, terrible » !), **vénère** (de *énervé* : furieux, remonté), **la teuf** (de *fête* : soirée festive), **le taf** (mot d’argot très répandu : le travail, le boulot ; verbe **taffer**) et **galérer / c’est la galère** (avoir beaucoup de mal, vivre une situation compliquée).',
        ),
        {
          table: {
            head: [b('Term', 'Terme'), b('Type / origin', 'Origine'), b('Meaning', 'Sens')],
            rows: [
              ['chanmé', b('verlan of méchant', 'verlan de méchant'), b('awesome / sick / wicked', 'génial, impressionnant')],
              ['vénère', b('verlan of énervé', 'verlan de énervé'), b('furious / ticked off', 'très énervé, en colère')],
              ['la teuf', b('verlan of fête', 'verlan de fête'), b('a party (faire la teuf)', 'une fête, une soirée')],
              ['le taf (taffer)', b('modern argot (not verlan)', 'argot courant (non verlan)'), b('work / job (to work hard)', 'le travail / travailler dur')],
              ['galérer (la galère)', b('figurative slang', 'familier très courant'), b('to struggle / nightmare hassle', 'avoir du mal / situation pénible')],
            ],
          },
          ex: [
            ['Ton nouveau montage vidéo est trop chanmé, bravo !', 'Your new video edit is so sick, well done!'],
            ['Évite de lui parler maintenant, il est super vénère après la réunion.', 'Avoid talking to him right now, he is super mad after the meeting.'],
            ['J’ai taffé tard toute la semaine, j’ai trop galéré sur ce dossier !', 'I worked late all week, I really struggled on this file!'],
          ],
        },
      ),
      trap(
        b('« Chanmé » is POSITIVE, « vénère » is ANGRY!', 'Pièges de sens : « chanmé » = génial, « vénère » = furieux !'),
        b(
          'Two double-traps for B2 learners: 1) **Chanmé** reverses *méchant*—just as English slang uses “wicked” or “sick” for **amazing** (*Un solo de guitare chanmé !*). 2) **Vénère** looks like *vénérer* (to revere), yet it actually flips *énervé*! So *Elle est vénère* means **She is furious**, never respected! Notice also **cimer** (*merci*, playfully ironic) and **zarbi** (*bizarre*).',
          'Deux pièges classiques : 1) **Chanmé** inverse *méchant*, mais dans le sens laudatif d’« extraordinaire, génial » (*Une expo chanmé !*). 2) **Vénère** ne vient pas de *vénérer* mais d’*énervé* : *Il est vénère* veut donc dire **Il est furieux** ! Connaissez aussi **cimer** (*merci*, souvent ironique) et **zarbi** (*bizarre*).',
        ),
      ),
      flash(
        b('Spoken French hits', 'Oral contemporain'),
        [
          ['chanmé', b('awesome / sick (verlan of méchant)', 'génial (verlan de méchant)')],
          ['vénère', b('furious / annoyed (verlan of énervé)', 'très énervé (verlan d’énervé)')],
          ['la teuf', b('party (verlan of fête)', 'la fête (verlan de fête)')],
          ['le taf / taffer', b('job / to work hard', 'le travail / travailler dur')],
          ['galérer / la galère', b('to struggle / a huge hassle', 'peiner / situation pénible')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('He is furious because his train got cancelled.', 'Il est très en colère à cause de l’annulation de son train.'),
          b('He deeply admires the railway company.', 'Il admire énormément la compagnie ferroviaire.'),
          b('He is throwing an awesome station party.', 'Il organise une fête géniale à la gare.'),
          b('He is exhausted from working too much.', 'Il est épuisé d’avoir trop travaillé.'),
        ],
        {
          fr: 'Ne lui demande pas ça maintenant, il est complètement vénère depuis que son train a été supprimé.',
          explain: b('Vénère is verlan for énervé (angry/furious), unrelated to vénérer.', 'Vénère est le verlan d’énervé (en colère), sans aucun lien avec vénérer.'),
        },
      ),
      sort(
        b('Sort into True verlan (inverted word) or Non-verlan everyday slang.', 'Classez : Vrai verlan (syllabes inversées) ou Argot courant (non verlan).'),
        [b('True verlan', 'Vrai verlan'), b('Non-verlan spoken slang', 'Familier / argot non verlan')],
        [
          ['chanmé', 0],
          ['le taf', 1],
          ['vénère', 0],
          ['galérer', 1],
          ['la teuf', 0],
        ],
      ),
      gap(
        P.complete,
        'J’ai trop ___ à finir mes révisions cette semaine, j’en pouvais plus du ___ ! Mais samedi soir, on va à une ___ qui s’annonce vraiment ___.',
        [['galéré'], ['taf'], ['teuf'], ['chanmé']],
        {
          choices: [
            ['galéré', 'taffé', 'vénéré'],
            ['taf', 'ouf', 'keum'],
            ['teuf', 'galère', 'meuf'],
            ['chanmé', 'relou', 'vénère'],
          ],
          explain: b('Galérer à + infinitive, en pouvoir plus du taf, aller à une teuf chanmé.', 'J’ai galéré à finir, le taf, une teuf qui s’annonce chanmé.'),
        },
      ),
      mc(
        P.best,
        [
          'chanmé',
          'vénère',
          'relou',
          'chelou',
        ],
        {
          fr: 'Merci pour les places au premier rang ! Ce festival est franchement ___ !',
          explain: b('Positive excitement over front-row festival seats calls for chanmé.', 'L’enthousiasme face à un super concert appelle chanmé (génial).'),
        },
      ),
      ord(
        P.order,
        'Sans métro ce matin, c’était vraiment la galère pour aller au taf !',
        {
          tr: b('Without the metro this morning, it was a real hassle getting to work!', 'Sans métro ce matin, c’était vraiment la galère pour aller au taf !'),
          extra: ['teuf'],
          explain: b('Build the cause phrase first (Sans métro ce matin), then c’était vraiment la galère pour + infinitive.', 'Structure orale fluide : circonstance en tête, puis c’était la galère pour aller au taf.'),
        },
      ),
      dlg(
        b('Friday evening voice message between friends', 'En sortant du boulot le vendredi'),
        b('Karim and Sarah plan their Friday evening after a long workweek.', 'Karim et Sarah se parlent le vendredi soir après une semaine chargée.'),
        [['Karim', 'm'], ['Sarah', 'f']],
        [
          [0, 'Pfiou, j’ai taffé jusqu’à 20 h non-stop et le client était vénère à cause d’un bug… Quelle galère !', 'Whew, I worked non-stop until 8 p.m. and the client was furious over a bug… What a nightmare!'],
          [1, {
            options: [
              'Ma pauvre ! Heureusement, demain soir Léo fait une grosse teuf sur son toit : ça va te changer les idées !',
              'Ma pauvre ! Tu devrais rester vénère au taf toute la nuit !',
              'Super, donc ton bug était vraiment chanmé pour le client !',
            ],
            explain: b('Faire une teuf offers a welcome break after a stressful day at le taf.', '« Une grosse teuf » propose une pause bienvenue après une semaine pénible.'),
          }],
          [0, 'Grave ! Tu connais les gens qui viennent ou c’est un peu chelou ?', 'Totally! Do you know who is coming or is it a bit sketchy?'],
          [1, {
            options: [
              'Non, que des potes cools, et il y a un DJ chanmé !',
              'Oui, tout le monde est très vénère et galère au taf.',
              'Non, c’est relou parce que le DJ est super chelou.',
            ],
            explain: b('Un DJ chanmé reassures Karim that the party vibe will be great.', '« Un DJ chanmé » confirme que l’ambiance sera excellente.'),
          }],
        ],
      ),
    ],
    [
      b('Chanmé = awesome (from méchant); vénère = furious (from énervé, never "revered"!).', 'Chanmé = génial (verlan de méchant) ; vénère = furieux (verlan d’énervé).'),
      b('La teuf = party (from fête); le taf / taffer = work / work hard (argot, not verlan).', 'La teuf = la fête ; le taf / taffer = le travail / travailler (argot courant).'),
      b('Galérer / c’est la galère = struggle / face a huge hassle.', 'Galérer / c’est la galère = avoir beaucoup de mal ou vivre une situation pénible.'),
    ],
    [
      ['chanmé', b('awesome / wicked (positive)', 'génial, terrible (positif)')],
      ['vénère', b('furious / mad', 'très énervé, furieux')],
      ['la teuf', b('party', 'la fête')],
      ['le taf', b('work / job', 'le travail, le boulot')],
      ['galérer', b('to struggle / have a hard time', 'peiner, rencontrer des difficultés')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-verlan-register-code-switching', 'ex2-verlan-registres-et-codes'],
    b('Code-switching: street French vs standard B2', 'Changer de registre : de la rue à l’entretien'),
    b('Decode kiffer, les darons, se prendre la tête, zarbi and grave—and master translating them into polished French.', 'Comprendre kiffer, les darons, se prendre la tête, zarbi et grave, et passer avec aisance au registre soutenu.'),
    [
      b('Decode kiffer, les darons, zarbi, se prendre la tête and grave / de ouf in natural dialogue', 'Décoder kiffer, les darons, zarbi, se prendre la tête et grave dans une conversation'),
      b('Pair every slang/verlan term with its accurate standard B2 French equivalent', 'Associer chaque terme familier à son équivalent précis en français standard B2'),
      b('Write both a casual friend message and a standard B2 email describing the exact same event', 'Rédiger un message amical et un courriel professionnel B2 sur la même situation'),
    ],
    13,
    [
      card(
        b('Five modern phrases & the art of code-switching', 'Cinq tournures actuelles et l’art du registre'),
        b(
          'Real fluency means **understanding everything** yet **choosing the right register**: **kiffer** (to love / really enjoy — *J’ai trop kiffé ce concert*), **les darons** (colloquial: parents / folks), **zarbi** (verlan of *bizarre* — weird), **se prendre la tête** (to stress out, overthink, or argue — *Arrête de te prendre la tête !*), and **grave** (as a standalone adverb: totally! / seriously!). Compare **texting a friend** (*« Mon taf est relou, j’ai galéré »*) with **writing to a manager** (*« Cette mission s’est révélée complexe et exigeante »*).',
          'Maîtriser le français B2 consiste à **tout comprendre** tout en **adaptant son discours** : **kiffer** (adorer, apprécier énormément), **les darons** (familier : les parents), **zarbi** (verlan de *bizarre*), **se prendre la tête** (se compliquer la vie, s’inquiéter ou se disputer) et **grave** (en adverbe seul : carrément, tout à fait !). Entre amis : *« C’était chanmé ! »* ; à l’écrit ou au bureau : *« L’expérience s’est avérée remarquable. »*',
        ),
        {
          ex: [
            ['Ne te prends pas la tête pour ce détail, tout va bien se passer !', 'Do not stress out over this detail, everything will go fine!'],
            ['— Tu viens samedi ? — Grave ! J’ai trop kiffé la dernière soirée.', '— Coming Saturday? — Totally! I loved the last party.'],
            ['Mes darons trouvent ce projet un peu zarbi, mais ils me font confiance.', 'My parents find this project a bit weird, yet they trust me.'],
          ],
        },
      ),
      exam(
        b('DELF B2 & workplace golden rule', 'La règle d’or au DELF B2 et au travail'),
        b(
          'Understanding verlan is crucial for **B2 listening** (radio debates, films, podcasts, street interviews) because native speakers drop *relou*, *galérer*, *taf* or *se prendre la tête* unconsciously. Yet in **B2 essays, formal emails or job interviews**, keep them out! Replace *chelou* with **suspect / singulier**, *relou* with **pénible / fastidieux**, *galérer* with **éprouver des difficultés**, and *taf* with **poste / emploi**.',
          'Au DELF B2, le verlan apparaît régulièrement en **compréhension orale** (interviews, débats, fictions). En revanche, à l’**écrit formel** et en entretien d’embauche, proscrivez-le absolument : remplacez *chelou* par **suspect**, *relou* par **fastidieux**, *galérer* par **rencontrer des difficultés** et *taf* par **poste ou travail**.',
        ),
      ),
      flash(
        b('Code-switching toolkit', 'Registres comparés'),
        [
          ['kiffer', b('to love / really enjoy (-> apprécier vivement)', 'adorer (standard : apprécier vivement)')],
          ['les darons', b('parents / folks (-> les parents)', 'les parents (registre familier)')],
          ['zarbi', b('weird (verlan of bizarre -> singulier)', 'bizarre (verlan -> insolite, étrange)')],
          ['se prendre la tête', b('to overthink / argue (-> se tourmenter)', 'se compliquer la vie / se disputer')],
          ['grave !', b('totally! / seriously! (-> tout à fait)', 'carrément, absolument (familier)')],
        ],
      ),
      mc(
        P.best,
        [
          'rencontré des difficultés techniques particulièrement fastidieuses',
          'galéré de ouf avec un serveur hyper relou',
          'pris la tête de façon chanmé sur le taf',
          'trouvé ça grave chelou au boulot',
        ],
        {
          fr: 'Vous écrivez un bilan officiel à votre directrice : « Lors du déploiement, l’équipe a ___. »',
          explain: b('In an official report to a director, choose standard formal phrasing (rencontré des difficultés… fastidieuses), never slang.', 'Dans un rapport officiel, on bannit galéré, relou et de ouf au profit d’un français soutenu.'),
        },
      ),
      pairs(
        b('Match each colloquial phrase with its standard B2 French equivalent.', 'Associez chaque tournure familière à son équivalent en français standard B2.'),
        [
          ['C’est un comportement chelou.', b('C’est une attitude suspecte.', 'C’est une attitude suspecte.')],
          ['J’ai galéré sur ce dossier.', b('J’ai éprouvé des difficultés sur ce dossier.', 'J’ai éprouvé des difficultés sur ce dossier.')],
          ['Ce film est vraiment chanmé.', b('Ce film est tout à fait remarquable.', 'Ce film est tout à fait remarquable.')],
          ['Arrête de te prendre la tête.', b('Cesse de te tourmenter inutilement.', 'Cesse de te tourmenter inutilement.')],
          ['Mon nouveau taf me plaît.', b('Mon nouvel emploi me satisfait.', 'Mon nouvel emploi me satisfait.')],
        ],
        true,
      ),
      gap(
        P.complete,
        'En texto à un ami : « Mes ___ trouvent mon nouveau ___ un peu ___, mais moi je ___ et je refuse de me ___ la tête ! »',
        [['darons'], ['taf'], ['zarbi'], ['kiffe'], ['prendre']],
        {
          choices: [
            ['darons', 'galères', 'teufs'],
            ['taf', 'ouf', 'keum'],
            ['zarbi', 'chanmé', 'vénère'],
            ['kiffe', 'galère', 'taffe'],
            ['prendre', 'mettre', 'donner'],
          ],
          explain: b('Darons (parents), taf (job), zarbi (weird), kiffer (love), se prendre la tête (stress out).', 'Darons, taf, zarbi, kiffe et se prendre la tête dans un message amical.'),
        },
      ),
      dlg(
        b('Switching from coffee break chat to a client meeting', 'De la pause-café à la réunion client'),
        b('Leïla reminds Yanis to switch registers right before entering a boardroom.', 'Leïla rappelle à Yanis d’adapter son vocabulaire juste avant d’entrer en réunion.'),
        [['Yanis', 'm'], ['Leïla', 'f']],
        [
          [0, 'Franchement, le cahier des charges de ce client est relou de ouf : on va galérer grave pour vendredi !', 'Honestly, this client’s brief is ridiculously annoying: we are seriously going to struggle for Friday!'],
          [1, {
            options: [
              'Chut, on entre dans deux minutes ! Dis plutôt que les exigences sont complexes et nécessitent un délai réaliste.',
              'Tu as raison, dis au client que ses darons sont vraiment chelou !',
              'Oui, commence la réunion en disant que le taf est trop chanmé !',
            ],
            explain: b('Replacing relou / galérer grave with exigences complexes / délai réaliste models crisp B2 register control.', 'Remplacer le familier par « exigences complexes » et « délai réaliste » montre une vraie maîtrise B2.'),
          }],
          [0, 'Bien vu, pas besoin de se prendre la tête sur le ton devant lui. Au fait, tu as kiffé la maquette ?', 'Good catch, no need to mess up the tone in front of him. By the way, did you love the mockup?'],
          [1, {
            options: [
              'Grave ! Elle est vraiment chanmé — enfin, je veux dire : très convaincante !',
              'Oui, je l’ai trouvée très vénère et zarbi !',
              'Non, elle est de meuf, mais le keum va aimer.',
            ],
            explain: b('Humorously catching herself—chanmé -> très convaincante—shows playful mastery of both registers!', 'La transition amusée de « chanmé » à « très convaincante » illustre parfaitement le changement de registre.'),
          }],
        ],
      ),
      write(
        b('Write a dual-register B2 challenge', 'Rédiger un double message B2 (familier / standard)'),
        b('Write TWO short notes (85–130 words total) about the exact same setback at work or university: 1) a casual text to a close friend using at least three slang/verlan terms from this course (taf, galérer, relou, vénère, se prendre la tête, ouf…); 2) a polite, standard B2 email to a supervisor explaining the same delay professionally without slang.', 'Rédigez DEUX courts messages (85–130 mots au total) sur un même contretemps professionnel ou universitaire : 1) un SMS familier à un proche utilisant au moins trois termes du cours (taf, galérer, relou, vénère, se prendre la tête…) ; 2) un courriel professionnel B2 expliquant le même retard en français standard soigné.'),
        85,
        130,
        [
          b('Include at least three spoken/verlan terms naturally in the casual text', 'Employer naturellement au moins trois mots familiers/verlan dans le SMS'),
          b('Switch cleanly to standard B2 phrasing in the formal email', 'Basculer vers un français standard irréprochable dans le courriel professionnel'),
          b('Ensure both messages describe the exact same real-world situation coherently', 'Veiller à la cohérence entre les deux versions d’une même situation'),
        ],
        '1) SMS à Lucas :\n« Gros coup de stress au taf ce matin ! Le logiciel a planté et j’ai galéré de ouf pour récupérer mes fichiers. Mon chef avait l’air un peu vénère au début, mais j’essaie de ne pas me prendre la tête, même si c’est relou. On décompresse demain ? »\n\n2) Courriel à Madame Laurent :\n« Bonjour Madame,\nEn raison d’un incident technique imprévu sur notre serveur ce matin, j’ai rencontré quelques difficultés pour finaliser le dossier dans les délais prévus. Je mets tout en œuvre pour vous transmettre le document complet dès demain matin. Je vous remercie par avance de votre compréhension.\nCordialement, »',
      ),
    ],
    [
      b('Understand kiffer, les darons, zarbi, se prendre la tête and grave effortlessly in modern audio & chat.', 'Comprenez kiffer, les darons, zarbi, se prendre la tête et grave sans effort à l’oral.'),
      b('Never mix verlan or slang into formal B2 essays, reports or interviews.', 'N’introduisez jamais de verlan dans un écrit formel, un rapport ou un entretien.'),
      b('Know the clean standard equivalents: chelou -> suspect, relou -> pénible, galérer -> peiner, taf -> emploi.', 'Maîtrisez les équivalents standard : chelou -> suspect, relou -> pénible, galérer -> éprouver des difficultés.'),
    ],
    [
      ['kiffer', b('to love / really enjoy', 'adorer, apprécier vivement')],
      ['les darons', b('parents / folks (slang)', 'les parents (familier)')],
      ['zarbi', b('weird (verlan of bizarre)', 'bizarre, étrange')],
      ['se prendre la tête', b('to overthink / argue', 'se tourmenter ou se disputer')],
      ['grave', b('totally / seriously (adverb)', 'carrément, tout à fait')],
    ],
  ),
];

export default lessons;

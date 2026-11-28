import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Contemporary French cinema rarely sounds like textbook audio: actors overlap mid-sentence, swallow syllables (chais pas, t’as qu’à), deliver deadpan irony where literal words mean the opposite, and trade lightning-fast cultural allusions. This C2 course sharpens your ear and instinct for natural film banter.',
    'Le cinéma français contemporain parle rarement comme un manuel : les répliques se chevauchent, avalent les syllabes (chais pas, t’as qu’à), glissent une ironie glacée qui dit l’inverse des mots et enchaînent les allusions culturelles. Ce cours C2 affûte votre décodage des dialogues vifs.',
  ),
  outcomes: [
    b('Decode ultra-fast spoken elisions, dropped pronouns, and clipped syntax (chais pas, t’as qu’à, y a moyen)', 'Décoder élisions rapides, chutes de pronoms et syntaxe raccourcie (chais pas, t’as qu’à, y a moyen)'),
    b('Detect dry irony, litotes, and deadpan antiphrasis when tone contradicts literal words', 'Repérer ironie sèche, litote et antiphrase quand le sous-texte contredit la phrase'),
    b('Follow overlapping interruptions, quick repairs, and idiomatic/cultural riffs in banter', 'Suivre chevauchements, reprises rapides et allusions idiomatiques ou culturelles'),
    b('Write sharp, authentic C2 dialogue lines balancing cadence, subtext, and natural contractions', 'Écrire des répliques C2 vives mêlant rythme oral, sous-texte ironique et naturel'),
  ],
};

const C = 'ls-rapid-cinema-banter';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['elisions-and-clipped-cinema-lines', 'elisions-et-repliques-hachees-au-cinema'],
    b('Elisions, dropped syllables & clipped syntax', 'Élisions, syllabes avalées et syntaxe hachée'),
    b('Decode rapid film contractions and compressed syntax without losing speed.', 'Décoder contractions rapides et raccourcis syntaxiques au rythme du cinéma.'),
    [
      b('Map rapid contractions (chais pas, t’as qu’à, chuis, m’enfin) cleanly to full syntax', 'Relier contractions rapides (chais pas, t’as qu’à, chuis, m’enfin) à leur forme pleine'),
      b('Catch missing ne, dropped impersonal il, and elliptical comebacks', 'Repérer la chute de ne, l’effacement du il impersonnel et les ellipses'),
      b('Read subtext inside one-word or two-word exchanges like « Faut voir » and « Laisse béton »', 'Saisir les répliques ultra-courtes : « Faut voir », « Y a moyen », « C’est pas faux »'),
    ],
    13,
    [
      card(
        b('How cinema French compresses three syllables into one', 'Quand le cinéma compresse trois syllabes en une'),
        b(
          'On screen, emotional momentum crushes unaccented consonants and vowels. **Je ne sais pas** collapses into **chais pas** [ʃɛpa]; **je suis** becomes **chuis** [ʃɥi]; **tu n’as qu’à** turns into **t’as qu’à** [taka]; **il y a** drops to **y a**; **il paraît** shrinks to **y paraît**; and **mais enfin** fuses into **m’enfin**! Meanwhile, elliptical replies like **Faut voir** (we’ll see / debatable), **Y a moyen** (it’s doable), and **C’est pas faux** (fair point—though maybe dodging slightly) keep scenes razor-fast.',
          'À l’écran, le tempo avale voyelles et consonnes faibles. **Je ne sais pas** devient **chais pas** [ʃɛpa] ; **je suis** se fond en **chuis** [ʃɥi] ; **tu n’as qu’à** file en **t’as qu’à** [taka] ; **il y a** devient **y a** ; **il paraît** se réduit à **y paraît** ; **mais enfin** donne **m’enfin**. Des répliques elliptiques — **Faut voir**, **Y a moyen**, **C’est pas faux** — maintiennent une cadence nerveuse.',
        ),
        {
          table: {
            head: [b('Cinema line', 'Réplique film'), b('Pronounced', 'À l’oral'), b('Full sense', 'Forme pleine / valeur')],
            rows: [
              ['Chais pas trop…', '[ʃɛpatʁo]', 'Je ne sais pas trop (hésitation)'],
              ['T’as qu’à lui dire !', '[takalɥidiʁ]', 'Tu n’as qu’à lui dire (suggestion vive)'],
              ['Chuis pas convaincu.', '[ʃɥipakɔ̃vɛ̃ky]', 'Je ne suis pas convaincu'],
              ['Y a moyen de s’arranger.', '[jamwajɛ̃]', 'Il est possible de trouver un accord'],
              ['Faut voir…', '[fovwaʁ]', 'Il faut voir (réserve polie / doute)'],
            ],
          },
        },
      ),
      tip(
        b('Lock onto the stressed final syllable of each burst', 'Accrochez-vous à la dernière syllabe accentuée'),
        b(
          'In fast French dialogue, unstressed beginnings (*j’te dis qu’y a…*) blur together, while the **last word of the breath group** stays crystal clear and lengthened (*…rien à **faire***). Train yourself to reconstruct the front from the verb ending and pronoun rhythm.',
          'À vitesse vive, le début du groupe (*j’te dis qu’y a…*) se tasse, tandis que la **dernière syllabe du groupe rythmique** garde toute sa clarté (*…rien à **faire***). Reconstruisez l’attaque à partir du verbe principal.',
        ),
      ),
      flash(
        b('Rapid cinema contractions & ellipsis', 'Contractions et ellipses du cinéma'),
        [
          ['chais pas [ʃɛpa]', b('I dunno (je ne sais pas)', 'je ne sais pas (forme rapide)')],
          ['t’as qu’à [taka]', b('why don’t you just / you only have to', 'tu n’as qu’à (injonction familière)')],
          ['y a moyen', b('there’s a way / it’s doable', 'il y a possibilité / faisable')],
          ['faut voir', b('we’ll have to see / depends (often sceptical)', 'il faut voir (souvent sceptique)')],
          ['c’est pas faux', b('fair enough / can’t argue with that (often deflects)', 'ce n’est pas faux (accord prudent)')],
        ],
      ),
      mc(
        b('Read this kitchen argument from a French dramedy. What is Claire really saying to Thomas?', 'Lisez cette dispute dans une cuisine. Que veut dire Claire à Thomas ?'),
        [
          b('She doubts he’ll actually finish the move today and suggests asking Lucas to help', 'Elle doute qu’il boucle le déménagement à temps et lui suggère d’appeler Lucas'),
          b('She confirms Lucas has already moved all the boxes', 'Elle confirme que Lucas a déjà tout déménagé'),
          b('She thinks moving tonight is completely impossible', 'Elle juge tout déménagement impossible ce soir'),
          b('She admits she forgot where Lucas lives', 'Elle avoue avoir oublié l’adresse de Lucas'),
        ],
        {
          fr: 'Thomas : « T’inquiète, à dix-neuf heures on rend les clés, tranquille ! »\nClaire : « Mouais, faut voir… Chuis pas sûre qu’on boucle tout à deux. T’as qu’à bipper Lucas : avec sa camionnette, y a moyen qu’on s’en sorte avant la nuit. »',
          explain: b('« Faut voir » signals scepticism, « Chuis pas sûre » = I’m not sure, « T’as qu’à » = just call/text Lucas, « y a moyen » = we can pull it off.', '« Faut voir » exprime le doute, « T’as qu’à » conseille d’appeler Lucas et « y a moyen » exprime une chance réaliste.'),
        },
      ),
      sort(
        b('Sort each spoken clip into Acoustic Contraction or Elliptical Pragmatic Reply.', 'Classez chaque réplique : contraction sonore ou réponse elliptique.'),
        [b('Acoustic contraction', 'Contraction sonore'), b('Elliptical reply', 'Réponse elliptique')],
        [
          ['Chais pas si j’y vais', 0],
          ['C’est pas faux.', 1],
          ['Chuis déjà dans le train', 0],
          ['Faut voir…', 1],
          ['T’as qu’à essayer', 0],
          ['Y a moyen.', 1],
        ],
      ),
      pairs(
        b('Match each clipped cinema line with its uncontracted standard form.', 'Associez chaque réplique contractée à son équivalent écrit.'),
        [
          ['Chais pas où il est.', 'Je ne sais pas où il est.'],
          ['Chuis crevé ce soir.', 'Je suis épuisé ce soir.'],
          ['T’as qu’à partir avant.', 'Tu n’as qu’à partir avant.'],
          ['Y paraît qu’il pleut.', 'Il paraît qu’il pleut.'],
          ['M’enfin, réfléchis !', 'Mais enfin, réfléchis !'],
        ],
        true,
      ),
      gap(
        P.complete,
        '___ vraiment où j’ai posé le script ; ___ jeter un œil dans la voiture, ___ qu’il soit sous le siège.',
        [['Chais pas'], ['t’as qu’à'], ['y a moyen']],
        {
          choices: [
            ['Chais pas', 'Faut voir', 'M’enfin'],
            ['t’as qu’à', 'c’est pas faux', 'chuis'],
            ['y a moyen', 'chais pas', 't’as qu’à'],
          ],
          tr: b('Dunno where I put the script; just take a look in the car, chances are it’s under the seat.', 'Je ne sais vraiment pas où j’ai posé le script ; tu n’as qu’à regarder dans la voiture, il se peut qu’il soit sous le siège.'),
          explain: b('« Chais pas » = I don’t know, « t’as qu’à » + infinitive = just…, and « y a moyen que + subjunctive » = there’s a good chance that…', '« Chais pas » (je ne sais pas), « t’as qu’à » (tu n’as qu’à) et « y a moyen que » (+ subjonctif).'),
        },
      ),
      ord(
        P.order,
        'T’as qu’à lui demander s’il vient.',
        {
          tr: b('Just ask him whether he’s coming.', 'Tu n’as qu’à lui demander s’il vient.'),
          extra: ['faut'],
          explain: b('Start with « T’as qu’à » + « lui demander » + « s’il vient. »', 'Enchaînez « T’as qu’à » + « lui demander » + « s’il vient. »'),
        },
      ),
      dlg(
        b('Backstage before a film premiere', 'Avant-première : dans les coulisses'),
        b('Two screenwriters rush to find missing cue cards before stepping onstage.', 'Deux scénaristes cherchent leurs fiches juste avant de monter sur scène.'),
        [['Rémi', 'm'], ['Inès', 'f']],
        [
          [0, 'Inès, tu sais où l’attachée de presse a rangé le micro de secours ? La salle est pleine !', 'Inès, do you know where the publicist put the backup mic? The theatre is packed!'],
          [1, {
            options: [
              'Chais pas, moi ! T’as qu’à voir avec le régisseur côté jardin, y a moyen qu’il l’ait gardé.',
              'Je ne sais pas faire des fautes de liaison pantoute.',
              'Oui, à périmètre constant il faut voir du courage.',
            ],
            explain: b('Rapid spoken flow: « Chais pas, moi ! » + « T’as qu’à voir… » + « y a moyen qu’il l’ait gardé » fits backstage urgency.', '« Chais pas, moi ! », « T’as qu’à voir » et « y a moyen que » collent à l’urgence des coulisses.'),
          }],
          [0, 'Bon, j’y cours. Et ton discours d’intro, t’es prête à improviser ?', 'Right, running over. And your intro remarks—ready to improvise?'],
          [1, 'Chuis prête depuis hier, m’enfin… faut voir si le projo marche d’abord !', 'I’ve been ready since yesterday, though honestly… let’s see if the projector works first!'],
        ],
      ),
    ],
    [
      b('Rapid reductions fuse pronoun + ne + verb: chais pas, chuis, t’as qu’à, y paraît.', 'Les réductions soudent pronom, négation et verbe : chais pas, chuis, t’as qu’à, y paraît.'),
      b('Elliptical answers carry subtle attitude: faut voir (doubt), y a moyen (possibility), c’est pas faux (hedged agreement).', 'Les ellipses portent l’attitude : faut voir (doute), y a moyen (faisable), c’est pas faux (accord prudent).'),
      b('Anchor your ear on the final stressed syllable of each rhythmic burst.', 'Ancrez votre écoute sur la dernière syllabe accentuée de chaque souffle.'),
    ],
    [
      ['chais pas', b('I dunno (je ne sais pas)', 'je ne sais pas (rapide)')],
      ['t’as qu’à', b('why not just / you just have to', 'tu n’as qu’à')],
      ['y a moyen', b('it’s doable / there’s a chance', 'il y a moyen, faisable')],
      ['faut voir', b('we’ll see (often doubtful)', 'il faut voir (sceptique)')],
      ['m’enfin', b('well anyway / honestly (mais enfin)', 'mais enfin')],
    ],
  ),

  lesson(
    C,
    2,
    ['dry-irony-understatement-antiphrasis', 'ironie-seche-litote-et-antiphrase'],
    b('Dry irony, litotes & deadpan sarcasm', 'Ironie sèche, litote et antiphrase'),
    b('Recognise when cinema characters say the exact opposite of what they mean without raising their voice.', 'Repérer quand un personnage dit l’inverse exact de sa pensée sur un ton neutre.'),
    [
      b('Decode deadpan antiphrasis: « C’est brillant », « Quel sens du timing », « On maîtrise »', 'Décoder l’antiphrase glacée : « C’est brillant », « Quel sens du timing », « On maîtrise »'),
      b('Interpret French litotes (understatement): « C’est pas gagné », « On n’est pas rendus »', 'Interpréter la litote française : « C’est pas gagné », « On n’est pas rendus »'),
      b('Distinguish genuine praise from caustic disbelief in expressions like « Tu parles ! » and « Sans blague ? »', 'Séparer félicitation sincère et incrédulité mordante (« Tu parles ! », « Sans blague ? »)'),
    ],
    13,
    [
      card(
        b('French dry irony: flat pitch, opposite meaning', 'L’ironie sèche à la française : voix neutre, sens inversé'),
        b(
          'Unlike theatrical English sarcasm, French cinematic irony is often delivered **pince-sans-rire** (deadpan)—low, flat intonation, zero smile, polite wording. When a character stranded in pouring rain says **« Non mais c’est génial, comme soirée, vraiment »** or **« Quel sens du timing ! »**, the context cancels the praise completely (**antiphrase**). Equally common is **litote** (understatement): **« C’est pas gagné »** doesn’t mean “slightly uncertain”—it means “almost hopeless.” **« On n’est pas rendus »** means “we are nowhere near finished.”',
          'Contrairement au sarcasme appuyé, l’ironie de cinéma est souvent **pince-sans-rire** : débit plat, sans haussement de voix. Quand un personnage bloqué sous une pluie battante lâche **« C’est brillant, vraiment »** ou **« Quel sens du timing ! »**, le contexte renverse l’éloge en **antiphrase**. L’autre arme majeure est la **litote** : **« C’est pas gagné »** veut dire « quasi impossible », et **« On n’est pas rendus »** signifie « on en a encore pour une éternité ».',
        ),
        {
          table: {
            head: [b('Phrase', 'Réplique'), b('Literal surface', 'Sens littéral'), b('Deadpan subtext', 'Sous-texte réel')],
            rows: [
              ['Tu parles !', b('You talk!', 'Tu parles !'), b('Yeah right / Not a chance!', 'Mais bien sûr ! (incrédulité totale)')],
              ['Sans blague ?', b('No joke?', 'Sans blague ?'), b('Obviously—tell me something I didn’t know', 'Évidemment, tu ne m’apprends rien')],
              ['C’est pas gagné.', b('It isn’t won.', 'Ce n’est pas gagné.'), b('This is going to be brutally hard / unlikely', 'C’est très mal engagé')],
              ['On n’est pas rendus.', b('We haven’t arrived.', 'Nous ne sommes pas arrivés.'), b('This will drag on endlessly', 'On est loin du bout de nos peines')],
              ['Histoire de dire…', b('Just to say…', 'Histoire de dire…'), b('Empty lip service / pure pretext', 'Par pure forme, sans conviction')],
            ],
          },
        },
      ),
      trap(
        b('« Tu parles ! » and « Ça promet ! » flip completely by context', '« Tu parles ! » et « Ça promet ! » changent du tout au tout'),
        b(
          'Out of context, **« Ça promet ! »** can be genuinely excited (*That looks awesome!*). In a tense film scene after two failures before 9 a.m., **« Eh ben, ça promet… »** with a flat sigh means **Things are already going off the rails**. Always check the preceding obstacle before interpreting praise.',
          'Isolé, **« Ça promet ! »** peut exprimer l’enthousiasme. Après deux catastrophes dès le matin, un **« Eh ben, ça promet… »** plat signifie au contraire **La journée commence très mal**. Vérifiez toujours l’incident qui précède.',
        ),
      ),
      flash(
        b('Irony & understatement toolkit', 'Boîte à outils d’ironie et de litote'),
        [
          ['pince-sans-rire', b('deadpan, keeping a straight face while joking', 'ironique avec un sérieux imperturbable')],
          ['Tu parles !', b('Yeah right! / As if! (sharp dismissal)', 'Tu crois ça ? Jamais de la vie !')],
          ['C’est pas gagné.', b('Fat chance / That’s an uphill battle.', 'C’est très mal parti.')],
          ['On n’est pas rendus.', b('We’ve got a long, painful way to go.', 'On est loin d’avoir fini.')],
          ['histoire de dire', b('just for the sake of appearances / token gesture', 'pour la forme, sans réel effet')],
        ],
      ),
      mc(
        b('Read this noir-comedy exchange at a chaotic film set. What does Marion actually mean?', 'Lisez cet échange sur un tournage chaotique. Que veut dire Marion ?'),
        [
          b('She finds the lead actor’s excuse ridiculous and thinks the shoot is doomed to run late', 'Elle juge l’excuse de l’acteur absurde et pense que la journée est mal engagée'),
          b('She is sincerely impressed that the actor drove from Lyon', 'Elle est sincèrement impressionnée par son trajet depuis Lyon'),
          b('She promises the crew will wrap up ahead of schedule', 'Elle assure que l’équipe terminera en avance'),
          b('She didn’t hear what Paul just announced', 'Elle n’a pas entendu l’annonce de Paul'),
        ],
        {
          fr: 'Paul (assistant) : « Le comédien vient d’appeler : son chat a peur du tonnerre, donc il aura deux heures de retard, mais il jure qu’il rattrapera tout cet après-midi. »\nMarion (réalisatrice) : « Sans blague ? Un chat sensible à la météo… Il va tout rattraper, tu parles ! Eh ben, on n’est pas rendus, c’est pas gagné pour la scène de nuit. »',
          explain: b('« Sans blague ? » mocks the excuse, « tu parles ! » dismisses his promise, and « on n’est pas rendus, c’est pas gagné » signals serious delay.', '« Sans blague ? », « tu parles ! », « on n’est pas rendus » et « c’est pas gagné » traduisent une ironie glacée.'),
        },
      ),
      mc(
        b('Which line is genuine sincerity rather than dry irony or understatement?', 'Quelle réplique exprime une sincérité directe plutôt qu’une ironie ou une litote ?'),
        [
          b('Franchement, ton montage tient la route : j’ai rien à redire.', 'Franchement, ton montage tient la route : j’ai rien à redire.'),
          b('Bravo, t’as vraiment le don pour choisir le pire créneau possible.', 'Bravo, t’as vraiment le don pour choisir le pire créneau possible.'),
          b('Oui, c’est ça, il va rembourser dès demain matin, tu parles !', 'Oui, c’est ça, il va rembourser dès demain matin, tu parles !'),
          b('Il nous reste quarante plans à tourner sous la grêle : ça promet !', 'Il nous reste quarante plans à tourner sous la grêle : ça promet !'),
        ],
        {
          explain: b('« Ton montage tient la route : j’ai rien à redire » is genuine praise; the other three pair disasters with mock approval or « tu parles ! ».', '« Ton montage tient la route » est un compliment sincère ; les trois autres reposent sur l’antiphrase.'),
        },
      ),
      sort(
        b('Sort each line into Antiphrasis (opposite meaning) or Litotes / Understatement.', 'Classez chaque réplique : antiphrase (sens opposé) ou litote (atténuation).'),
        [b('Antiphrasis (opposite)', 'Antiphrase (sens inverse)'), b('Litotes (understatement)', 'Litote (euphémisme fort)')],
        [
          ['Quel sens du timing, vraiment ! (arriving 40 min late)', 0],
          ['C’est pas gagné pour ce soir.', 1],
          ['Brillant, ton plan sans batterie !', 0],
          ['On n’est pas rendus avec ce dossier.', 1],
          ['Tout va bien, on maîtrise ! (as alarms ring)', 0],
          ['C’est pas folichon comme résultat.', 1],
        ],
      ),
      pairs(
        b('Match each sarcastic or understated remark with its real intent.', 'Associez chaque réplique ironique ou atténuée à son intention réelle.'),
        [
          ['Tu parles !', b('There’s zero chance of that happening.', 'Je n’y crois pas une seconde.')],
          ['C’est pas gagné.', b('Success looks very unlikely right now.', 'L’affaire semble très compromise.')],
          ['Histoire de dire…', b('Pure token gesture with no substance.', 'Pour faire bonne figure, sans plus.')],
          ['On n’est pas rendus.', b('We’ll be stuck here for ages.', 'Cela va prendre un temps fou.')],
          ['C’est pas brillant.', b('It’s frankly pretty awful.', 'C’est franchement mauvais.')],
        ],
      ),
      gap(
        P.complete,
        'Il a encore oublié les clés dans la loge ? ___ ! Avec lui, ___ pour finir à l’heure : ___ .',
        [['Sans blague'], ['c’est pas gagné'], ['on n’est pas rendus']],
        {
          choices: [
            ['Sans blague', 'Pince-sans-rire', 'Histoire de dire'],
            ['c’est pas gagné', 'tout est géré', 'c’est brillant'],
            ['on n’est pas rendus', 'c’est vite fait', 'on a déjà fini'],
          ],
          tr: b('He forgot the keys in the dressing room again? No kidding! With him, there’s little hope of finishing on time: we’re in for a long night.', 'Il a encore oublié les clés dans la loge ? Sans blague ! Avec lui, c’est pas gagné pour finir à l’heure : on n’est pas rendus.'),
          explain: b('« Sans blague ! » reacts ironically to predictable forgetfulness; « c’est pas gagné » and « on n’est pas rendus » compound the pessimism.', '« Sans blague ! » souligne la répétition prévisible, suivi de deux litotes pessimistes.'),
        },
      ),
      ord(
        P.order,
        'Tu parles d’une organisation vraiment brillante !',
        {
          tr: b('Talk about a truly brilliant set-up! (ironic)', 'Parle d’une organisation vraiment brillante ! (ironique)'),
          extra: ['rendus'],
          explain: b('« Tu parles d’un(e) + noun » expresses ironic exasperation: “Some brilliant organisation!”', '« Tu parles d’un(e)… » exprime une exaspération ironique.'),
        },
      ),
    ],
    [
      b('French dry irony (pince-sans-rire) uses calm, flat tone—rely on context to catch antiphrasis.', 'L’ironie pince-sans-rire garde un ton neutre : fiez-vous au contexte pour capter l’antiphrase.'),
      b('Litotes understates bad news: « c’est pas gagné » = nearly hopeless; « c’est pas folichon » = dismal.', 'La litote minimise pour mieux dire : « c’est pas gagné » = très mal parti ; « c’est pas folichon » = médiocre.'),
      b('« Tu parles ! », « Sans blague ? », and « Ça promet » turn positive words sharply sceptical after a mishap.', '« Tu parles ! », « Sans blague ? » et « Ça promet » inversent leur sens après un contretemps.'),
    ],
    [
      ['pince-sans-rire', b('deadpan / straight-faced irony', 'ironie sérieuse en apparence')],
      ['Tu parles !', b('Yeah right! / Not a chance!', 'Mais bien sûr ! (incrédule)')],
      ['c’est pas gagné', b('fat chance / uphill battle', 'c’est très mal engagé')],
      ['on n’est pas rendus', b('we’ve got a long way to go', 'on n’en voit pas le bout')],
    ],
  ),

  lesson(
    C,
    3,
    ['overlapping-banter-cultural-allusions', 'chevauchements-et-allusions-culturelles'],
    b('Overlapping banter & cultural allusions', 'Chevauchements, reparties et allusions'),
    b('Keep track when actors talk over one another, cut in sharply, and riff on French idioms.', 'Garder le fil quand les répliques s’entrechoquent et détournent expressions et références.'),
    [
      b('Track interruption repair markers: laisse-moi finir, tu veux en venir où ?, arrête ton char', 'Suivre les interruptions et reprises : laisse-moi finir, tu veux en venir où ?, arrête ton char'),
      b('Decode vivid film-dialogue idioms: en faire des caisses, tomber comme un cheveu sur la soupe, botter en touche', 'Décoder les images vives : en faire des caisses, arriver comme un cheveu sur la soupe…'),
      b('Write a snappy C2 cinema dialogue weaving contractions, dry irony, and interruption', 'Écrire une scène dialoguée C2 mêlant élisions, ironie sèche et chevauchement'),
    ],
    13,
    [
      culture(
        b('French banter: cutting in and twisting idioms', 'La repartie : couper net et détourner l’image'),
        b(
          'In classic French comedies and contemporary dramas alike (from Agnès Jaoui to Cédric Klapisch), dialogue jumps mid-clause. Characters interrupt to challenge motives (**« Attends deux secondes, tu veux en venir où ? »**, **« Coupe pas la parole, laisse-moi finir ! »**) and mock melodrama (**« Arrête ton char ! »** = stop exaggerating / give me a break; **« N’en fais pas des caisses ! »** = don’t overact / make a huge deal out of it). Even old proverbs get clipped or twisted mid-banter: **« un cheveu sur la soupe »** (awkwardly out of place), **« ménager la chèvre et le chou »** (try to please opposing sides), **« noyer le poisson »** (muddy the waters).',
          'Des comédies de mœurs aux drames d’auteur (de Jaoui à Klapisch), les répliques s’emboîtent sans pause. On coupe pour sonder l’intention (**« Attends, tu veux en venir où ? »**, **« Laisse-moi finir ! »**) ou railler l’emphase (**« Arrête ton char ! »**, **« N’en fais pas des caisses ! »**). Les locutions imagées fusent sans explication : **arriver comme un cheveu sur la soupe**, **ménager la chèvre et le chou**, **noyer le poisson**.',
        ),
        {
          ex: [
            ['Arrête ton char, t’as raté un train, t’as pas raté ta vie !', 'Give it a rest—you missed one train, not your entire life!'],
            ['À force de vouloir ménager la chèvre et le chou, il a fini par noyer le poisson devant tout le conseil.', 'By trying to please everyone, he ended up muddying the waters before the whole board.'],
          ],
        },
      ),
      exam(
        b('Surviving overlapping dialogue at C2', 'Suivre un chevauchement de voix en C2'),
        b(
          'When two speakers talk over each other, ignore the filler restarts (*« Mais non mais écoute… »*) and track **who redirects the topic** (**« Non, mais attends… »**, **« C’est pas la question ! »**) and **who lands the punchline** at the end of the turn. The final un-interrupted clause usually resets the scene’s power balance.',
          'Quand deux voix se chevauchent, laissez filer les amorces (*« Mais non mais attends… »*) et repérez **qui recadre le sujet** (**« C’est pas la question ! »**) puis **qui place la réplique finale** qui rebat les cartes de la scène.',
        ),
      ),
      flash(
        b('Cinema banter idioms & cues', 'Idiomes et reparties de cinéma'),
        [
          ['arrête ton char', b('give it a rest / stop exaggerating', 'cesse d’exagérer / de raconter des histoires')],
          ['en faire des caisses', b('to overdo it / lay it on thick / overact', 'en rajouter énormément, théâtraliser')],
          ['noyer le poisson', b('to dodge an issue by drowning it in chatter', 'embrouiller la discussion pour éviter le vrai sujet')],
          ['comme un cheveu sur la soupe', b('at the worst / most awkward moment imaginable', 'au moment le plus malvenu, sans lien')],
          ['ménager la chèvre et le chou', b('to try to appease two conflicting sides', 'tenter de contenter deux camps opposés')],
        ],
      ),
      mc(
        b('Read this rapid bistro scene. Why does Nadia accuse Julien of « noyer le poisson »?', 'Lisez cette scène de bistrot. Pourquoi Nadia reproche-t-elle à Julien de « noyer le poisson » ?'),
        [
          b('He is dodging a direct answer about the missing money by burying her in trivial side details', 'Il élude la question de l’argent manquant en multipliant les détails annexes'),
          b('He dropped his fork into the fish soup at the restaurant', 'Il a fait tomber sa fourchette dans la soupe de poisson'),
          b('He wants to please both Nadia and the restaurant owner', 'Il cherche à féliciter le cuisinier du bistrot'),
          b('He stopped speaking completely for five minutes', 'Il est resté muet pendant cinq minutes'),
        ],
        {
          fr: 'Nadia : « Tu me dis juste si t’as vendu le vélo ou pas, c’est simple ! »\nJulien : « Non mais écoute, déjà ce matin le gardien a changé le digicode, ensuite y a eu la livraison de… »\nNadia : « Stop ! Arrête ton char et arrête de noyer le poisson : oui ou non ? »',
          explain: b('Julien piles on irrelevant details (concierge, delivery) to dodge a yes/no answer—the exact definition of « noyer le poisson ».', 'Julien multiplie les détails sans rapport pour fuir la réponse : c’est « noyer le poisson ».'),
        },
      ),
      pairs(
        b('Match each idiomatic film line with its meaning.', 'Associez chaque image dialoguée à son sens exact.'),
        [
          ['en faire des caisses', b('to lay it on way too thick / overact', 'en rajouter de façon théâtrale')],
          ['arriver comme un cheveu sur la soupe', b('to drop in awkwardly at the wrong time', 'intervenir de façon totalement déplacée')],
          ['ménager la chèvre et le chou', b('to walk a tightrope pleasing both sides', 'ménager deux intérêts contradictoires')],
          ['tu veux en venir où ?', b('what are you getting at? / get to the point', 'quel est ton vrai but ?')],
          ['laisse-moi finir', b('stop cutting me off / let me finish', 'arrête de m’interrompre')],
        ],
      ),
      gap(
        P.complete,
        'Franchement, n’en fais pas des ___ : ta remarque sur le budget est tombée comme un ___ sur la soupe en plein toast !',
        [['caisses'], ['cheveu']],
        {
          choices: [
            ['caisses', 'chars', 'poissons'],
            ['cheveu', 'chou', 'bât'],
          ],
          tr: b('Honestly, don’t make such a big production out of it: your remark about the budget landed right out of nowhere mid-toast!', 'Franchement, n’en fais pas des caisses : ta remarque sur le budget est tombée comme un cheveu sur la soupe en plein toast !'),
          explain: b('Fixed idioms: « en faire des caisses » (overdo it) and « tomber comme un cheveu sur la soupe » (blurt out awkwardly).', 'Locutions figées : « en faire des caisses » et « tomber comme un cheveu sur la soupe ».'),
        },
      ),
      dlg(
        b('Late-night editing room clash', 'Accrochage en salle de montage'),
        b('Two co-directors argue over cutting a dramatic monologue while keeping the scene punchy.', 'Deux coréalisateurs se disputent sur la coupe d’une scène tendue.'),
        [['Léo', 'm2'], ['Camille', 'f2']],
        [
          [0, 'Attends deux secondes ! Si tu coupes sa tirade, le public comprend plus pourquoi il claque la porte…', 'Wait two seconds! If you cut his speech, the audience won’t understand why he slams the door…'],
          [1, {
            options: [
              'Arrête ton char, Léo ! Il en fait des caisses pendant trois minutes—un regard sec suffit largement.',
              'Tu veux en venir où avec ta chèvre et ton chou sur le quai septante ?',
              'Chais pas, mais n’en fais pas des poissons sous la soupe.',
            ],
            explain: b('« Arrête ton char » + « il en fait des caisses » fits a sharp, rhythmic editing-room pushback.', '« Arrête ton char » et « il en fait des caisses » cadrent parfaitement avec la réplique vive.'),
          }],
          [0, 'T’essaies même pas de m’écouter, laisse-moi finir au moins ma phrase—', 'You’re not even trying to listen to me, at least let me finish my sentence—'],
          [1, 'D’accord, j’t’écoute : t’as qu’à couper deux répliques sur trois et on compare les deux versions.', 'Fine, I’m listening: just trim two lines out of three and we’ll compare both cuts.'],
        ],
      ),
      write(
        b('Write a rapid C2 cinema exchange', 'Écrivez un échange vif de cinéma (C2)'),
        b(
          'In 55–95 words, write a 4- to 6-line cinema banter exchange between two characters stuck in an awkward situation (missed train, disastrous dinner, or botched surprise). Blend at least one rapid contraction (chais pas, t’as qu’à, chuis), one dry ironic line (c’est pas gagné, tu parles, sans blague), and one idiom (arrête ton char, noyer le poisson, en faire des caisses).',
          'En 55 à 95 mots, rédigez un bref dialogue de cinéma en 4 à 6 répliques entre deux personnages pris dans un contretemps. Mêlez au moins une contraction orale (chais pas, t’as qu’à, chuis), une pointe d’ironie sèche (tu parles, c’est pas gagné…) et une locution imagée (arrête ton char, noyer le poisson, en faire des caisses).',
        ),
        55,
        95,
        [
          b('Use natural spoken contractions (chais pas, chuis, t’as qu’à)', 'Intégrer des contractions orales crédibles'),
          b('Include dry irony or litotes (c’est pas gagné, tu parles…)', 'Glisser une touche d’ironie sèche ou de litote'),
          b('Keep turns snappy with an interruption or idiom', 'Maintenir un rythme vif avec interruption ou idiome'),
        ],
        '— Chuis désolé, j’ai pris le TER dans le mauvais sens.\n— Sans blague ? À quarante minutes du dîner chez mes parents, on n’est pas rendus…\n— Arrête ton char, t’as qu’à leur dire qu’on a crevé, y a moyen de passer entre les gouttes !\n— Tu parles ! Mon père va comprendre en trois secondes que tu essaies de noyer le poisson. Allez, descends au prochain arrêt, c’est pas gagné !',
        {
          phrases: ['Chuis', 'Sans blague', 'Arrête ton char', 't’as qu’à', 'noyer le poisson', 'c’est pas gagné'],
        },
      ),
    ],
    [
      b('Track topic shifts inside interruptions: « laisse-moi finir », « tu veux en venir où ? ».', 'Repérez les recadrages dans les chevauchements : « laisse-moi finir », « tu veux en venir où ? ».'),
      b('Idioms carry instant character judgment: arrête ton char (stop exaggerating), en faire des caisses (overact), noyer le poisson (stall/evade).', 'Les images condensent le jugement : arrête ton char, en faire des caisses, noyer le poisson.'),
      b('Great cinema French mixes clipped rhythm with razor-sharp subtext.', 'Le dialogue de cinéma croise rythme compressé et sous-texte tranchant.'),
    ],
    [
      ['arrête ton char', b('give it a rest / stop exaggerating', 'cesse d’exagérer')],
      ['en faire des caisses', b('to overact / make a huge fuss', 'en rajouter beaucoup')],
      ['noyer le poisson', b('to muddy the waters / evade', 'embrouiller pour fuir')],
      ['comme un cheveu sur la soupe', b('at the most awkward moment', 'de façon totalement déplacée')],
    ],
  ),
];

export default lessons;

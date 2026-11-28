import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'A great anecdote is rarely about an epic disaster—it is all about how you stage a small everyday blunder. Learn how to hook listeners, pace the buildup between imparfait and passé composé, drop a well-timed twist and land the punchline with natural self-deprecation.',
    'Une bonne anecdote repose rarement sur un drame immense : tout tient à l’art de mettre en scène une petite galère du quotidien. Apprenez à ferrer votre auditoire, doser l’attente entre imparfait et passé composé, placer le rebondissement et réussir la chute avec autodérision.',
  ),
  outcomes: [
    b('Hook listeners and set a vivid comic scene', 'Capter l’attention et poser un décor vivant'),
    b('Build suspense before the unexpected twist', 'Créer du suspense avant le retournement de situation'),
    b('Shift into the narrative present at the climax', 'Basculer au présent de narration au moment clé'),
    b('Land a punchline and laugh at yourself with ease', 'Réussir la chute et pratiquer l’autodérision'),
  ],
};

const C = 'cv-funny-mishaps';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-mishaps-setup', 'cv-mesaventures-decor'],
    b('Hooking listeners & setting the blunder', 'Accrocher l’auditoire et poser la scène'),
    b('Open a funny story naturally and contrast routine context with the moment everything went sideways.', 'Lancer une anecdote avec naturel et opposer le calme initial à l’incident imprévu.'),
    [
      b('Open with a warm, teasing hook', 'Ouvrir avec une accroche complice'),
      b('Contrast background (imparfait) and trigger (passé composé)', 'Opposer décor (imparfait) et déclencheur (passé composé)'),
      b('Set up false confidence with Moi qui croyais…', 'Installer une fausse assurance avec Moi qui croyais…'),
    ],
    13,
    [
      card(
        b('Staging the calm before the storm', 'Installer le calme avant la bourde'),
        b(
          'A funny mishap works best when you start totally normal, then hint at trouble. Open with **Tu ne vas pas me croire…** or **Il faut absolument que je te raconte ma galère d’hier.** Paint the background in the **imparfait** (*j’étais pressé, je croyais avoir le temps*), then drop the blunder in the **passé composé**.',
          'Une mésaventure fonctionne d’autant mieux qu’elle part d’une situation banale. Lancez-vous avec **Tu ne vas pas me croire…** ou **Il faut absolument que je te raconte ma galère d’hier.** Posez le cadre à l’**imparfait** (*j’étais pressé, je croyais avoir le temps*), puis lâchez l’incident au **passé composé**.',
        ),
        {
          table: {
            head: [b('Stage', 'Étape'), b('Natural French phrase', 'Formule orale'), b('Role in story', 'Effet narratif')],
            rows: [
              [b('Hook', 'Accroche'), 'Tu ne vas pas me croire…', b('Primes curiosity', 'Éveille la curiosité')],
              [b('False calm', 'Fausse assurance'), 'Moi qui croyais que tout roulait…', b('Sets up irony', 'Prépare l’ironie')],
              [b('Snag', 'Pépin'), 'Sauf que pas du tout !', b('Flips expectations', 'Casse l’élan')],
              [b('Self-tease', 'Autodérision'), 'Évidemment, ça n’arrive qu’à moi.', b('Keeps tone light', 'Allège le ton')],
            ],
          },
          ex: [
            ['Tu ne vas pas me croire : j’ai pris le mauvais train ce matin.', 'You won’t believe me: I got on the wrong train this morning.'],
            ['Moi qui croyais gagner dix minutes, j’ai fini à trente kilomètres de là !', 'And here I thought I was saving ten minutes—I ended up thirty kilometres away!'],
          ],
        },
      ),
      tip(
        b('The power of « Moi qui… »', 'La force de « Moi qui… »'),
        b(
          'Starting a clause with **Moi qui croyais / pensais / voulais…** followed by an unexpected twist immediately draws a smile: *Moi qui voulais faire bonne impression, j’ai renversé mon café sur son dossier.*',
          'Lancer une phrase par **Moi qui croyais / pensais / voulais…** avant un revers déclenche aussitôt le sourire : *Moi qui voulais faire bonne impression, j’ai renversé mon café sur son dossier.*',
        ),
      ),
      flash(
        b('Story-opening toolkit', 'Boîte à outils de l’accroche'),
        [
          ['Tu ne vas pas me croire !', b('You won’t believe this!', 'Accroche complice')],
          ['une galère', b('a hassle / messy mishap', 'petit contretemps pénible')],
          ['Moi qui croyais que…', b('And to think I thought…', 'Souligne la naïveté du narrateur')],
          ['tout roulait', b('everything was going smoothly', 'tout semblait parfait')],
          ['ça n’arrive qu’à moi', b('that only happens to me', 'clin d’œil d’autodérision')],
        ],
      ),
      mc(
        P.best,
        [
          'Il faut que je te raconte ma galère de ce matin : moi qui pensais être en avance…',
          'Ce matin, il était huit heures et le train est parti à huit heures cinq.',
          'J’ai eu un problème de transport, donc je suis mécontent.',
          'Écoute mon histoire parce qu’elle dure dix minutes.',
        ],
        {
          fr: 'Vous rejoignez une amie au café et voulez lancer une anecdote drôle :',
          explain: b('« Ma galère » + « moi qui pensais… » sets an informal, humorous tone right away.', '« Ma galère » et « moi qui pensais… » installent immédiatement un ton complice et drôle.'),
        },
      ),
      sort(
        b('Sort each line into Scene setup (imparfait) or Sudden blunder (passé composé).', 'Classez chaque phrase : décor initial (imparfait) ou incident soudain (passé composé).'),
        [b('Scene setup', 'Décor initial'), b('Sudden blunder', 'Incident soudain')],
        [
          ['Il pleuvait des cordes et je courais.', 0],
          ['J’ai glissé devant toute la terrasse.', 1],
          ['Je croyais que la porte était ouverte.', 0],
          ['Le badge a refusé de passer.', 1],
          ['Tout le monde me regardait déjà.', 0],
          ['J’ai appelé mon voisin par un faux prénom.', 1],
        ],
        { explain: b('Background states and habits use imparfait; one-off blunders use passé composé.', 'Le cadre continu prend l’imparfait ; l’incident ponctuel prend le passé composé.') },
      ),
      gap(
        P.completeText,
        'Tu ne vas pas me ___ : ce matin, j’___ tranquillement mon café quand mon chat a sauté sur le clavier et ___ un mail vide à mon directeur.',
        [['croire'], ['buvais'], ['envoyé']],
        {
          choices: [
            ['croire', 'penser', 'savoir'],
            ['buvais', 'bus', 'boirai'],
            ['envoyé', 'envoyait', 'envoie'],
          ],
          explain: b('Hook with croire, ongoing background buvais (imparfait), sudden action a envoyé (passé composé).', 'Accroche avec croire, décor continu buvais (imparfait), action brusque a envoyé (passé composé).'),
        },
      ),
      ord(
        P.order,
        'Moi qui voulais faire bonne impression, j’ai renversé mon verre.',
        {
          tr: 'And I who wanted to make a good impression, I knocked over my glass.',
          extra: ['croyais'],
          explain: b('Moi qui voulais… sets up the contrast before the passé composé mishap.', 'Moi qui voulais… installe le contraste avant l’incident au passé composé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une bourde', b('a blunder / slip-up', 'maladresse gênante')],
          ['se tromper de', b('to mix up / get the wrong one', 'prendre l’un pour l’autre')],
          ['tomber à l’eau', b('to fall through (plan)', 'échouer au dernier moment')],
          ['faire bonne impression', b('to make a good impression', 'donner une image positive')],
          ['rater le coche', b('to miss the boat / chance', 'manquer le bon moment')],
        ],
      ),
    ],
    [
      b('Hook listeners lightly: Tu ne vas pas me croire / Il faut que je te raconte ma galère.', 'Capter l’attention avec légèreté : Tu ne vas pas me croire / Il faut que je te raconte ma galère.'),
      b('Use Moi qui croyais + imparfait to sharpen the comic contrast.', 'Employer Moi qui croyais + imparfait pour accentuer le comique de situation.'),
      b('Drop the unexpected incident cleanly in the passé composé.', 'Introduire l’incident déclencheur au passé composé.'),
    ],
    [
      ['une galère', b('a hassle / messy mishap', 'situation compliquée mais drôle après coup')],
      ['une bourde', b('a social blunder', 'gaffe involontaire')],
      ['moi qui croyais…', b('and there I was thinking…', 'tournure d’ironie sur soi')],
      ['tout roulait', b('everything was going smoothly', 'aucun obstacle en vue')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-mishaps-pacing', 'cv-mesaventures-rythme'],
    b('Pacing the twist & building comic tension', 'Doser le rythme et préparer le rebondissement'),
    b('Use oral hinges, narrative present and light exaggeration to make listeners lean in.', 'Manier charnières orales, présent de narration et légère exagération pour tenir l’auditoire.'),
    [
      b('Control tempo with oral connectors (et là, devine quoi, le pire)', 'Rythmer le récit avec des charnières orales'),
      b('Switch to narrative present at the climax', 'Basculer au présent de narration au moment clé'),
      b('Conjugate croire in the imparfait cleanly for comic setups', 'Maîtriser croire à l’imparfait pour poser le malentendu'),
    ],
    13,
    [
      card(
        b('Keeping listeners on the hook', 'Tenir son public en haleine'),
        b(
          'A flat timeline kills a joke. Pause with **Et là, devine quoi…** or **Tu sais ce qui s’est passé ensuite ?** When the twist hits, switch into the **present tense** for immediacy: *Et là, j’ouvre la porte et je vois mon propre patron dans l’ascenseur !* Stack a second snag with **Le pire, c’est que…** or **Comme si ça ne suffisait pas…**',
          'Une chronologie plate tue l’effet comique. Marquez un temps avec **Et là, devine quoi…** ou **Tu sais ce qui s’est passé ensuite ?** Au moment du coup de théâtre, passez au **présent** pour l’effet direct : *Et là, j’ouvre la porte et je tombe nez à nez sur mon patron !* Empilez un deuxième gag avec **Le pire, c’est que…** ou **Comme si ça ne suffisait pas…**',
        ),
        {
          ex: [
            ['Et là, devine quoi : l’alarme se déclenche devant tout le magasin.', 'And then, guess what: the alarm goes off in front of the whole shop.'],
            ['Comme si ça ne suffisait pas, mon téléphone n’avait plus de batterie.', 'As if that weren’t enough, my phone was out of battery.'],
          ],
        },
      ),
      trap(
        b('Don’t give away the punchline too early!', 'Ne vendez pas la mèche trop tôt !'),
        b(
          'Wait before naming the outcome. Avoid saying *J’ai pris la mauvaise valise* in sentence one—say *Je prends une valise noire qui ressemble trait pour trait à la mienne*, then reveal the mistake when you open it!',
          'Ne révélez pas la chute dès la première phrase. Évitez *J’ai pris la mauvaise valise* tout de suite : dites d’abord *Je prends une valise noire identique à la mienne*, puis révélez l’erreur au moment de l’ouvrir !',
        ),
      ),
      flash(
        b('Pacing & escalation phrases', 'Charnières de rythme et d’escalade'),
        [
          ['Et là, devine quoi…', b('And then, guess what…', 'Relance le suspense')],
          ['Le pire, c’est que…', b('The worst part is that…', 'Ajoute un rebond comique')],
          ['Comme si ça ne suffisait pas…', b('As if that weren’t enough…', 'Enchaîne deux galères')],
          ['Autant te dire que…', b('Needless to say…', 'Annonce une réaction évidente')],
          ['tomber nez à nez avec', b('to come face to face with', 'rencontre soudaine et gênante')],
        ],
      ),
      conj(
        'croire',
        b('imparfait', 'imparfait'),
        [
          ['je', 'croyais'],
          ['tu', 'croyais'],
          ['il / elle', 'croyait'],
          ['nous', 'croyions'],
          ['vous', 'croyiez'],
          ['ils / elles', 'croyaient'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the double sound -yi- in nous croyions and vous croyiez.', 'Attention au -yi- dans nous croyions et vous croyiez.'),
        },
      ),
      mc(
        P.best,
        [
          'Et là, j’ouvre le frigo du bureau… et je vois mon propre sandwich déjà à moitié mangé !',
          'Et là, j’avais ouvert le frigo du bureau et j’aurais vu mon sandwich.',
          'Puis j’ai vu mon sandwich et donc l’histoire est finie.',
          'Par conséquent, le sandwich n’était plus complet.',
        ],
        {
          fr: 'Pour rendre le moment clé très vivant à l’oral :',
          explain: b('« Et là » + present tense (« j’ouvre… je vois… ») puts the listener right inside the scene.', '« Et là » + présent de narration (« j’ouvre… je vois… ») plonge l’auditeur dans la scène.'),
        },
      ),
      gap(
        P.completeText,
        'J’allais sortir discrètement. ___, la porte automatique reste bloquée. ___, mon sac se coince dedans !',
        [['Et là, devine quoi'], ['Comme si ça ne suffisait pas']],
        {
          choices: [
            ['Et là, devine quoi', 'En conclusion', 'Premièrement'],
            ['Comme si ça ne suffisait pas', 'En résumé', 'Par conséquent'],
          ],
          explain: b('Use Et là, devine quoi to introduce the twist, and Comme si ça ne suffisait pas to pile on the second mishap.', 'Et là, devine quoi lance le rebondissement, et Comme si ça ne suffisait pas enchaîne le second gag.'),
        },
      ),
      ord(
        P.order,
        'Le pire, c’est que tout le monde écoutait déjà.',
        {
          tr: 'The worst part is that everyone was already listening.',
          extra: ['mieux'],
          explain: b('Le pire, c’est que… introduces an aggravating comic detail.', 'Le pire, c’est que… introduit le détail qui aggrave la scène.'),
        },
      ),
      dlg(
        b('At the bakery queue', 'Dans la file de la boulangerie'),
        b('Nadia tells Sam about an awkward morning mix-up.', 'Nadia raconte à Sam un quiproquo matinal embarrassant.'),
        [['Nadia', 'f'], ['Sam', 'm']],
        [
          [0, 'Ce matin, je cours à la boulangerie encore à moitié endormie. Je fais signe à un type de dos qui portait exactement le manteau de mon frère.', 'This morning I run to the bakery still half asleep. I wave to a guy from behind wearing my brother’s exact coat.'],
          [1, {
            options: [
              'Oh non… Dis-moi que ce n’était pas lui !',
              'D’accord, et combien coûtait le pain ?',
              'Tu devrais acheter un autre manteau.',
            ],
            explain: b('Reacting with mock dread invites the speaker to deliver the twist.', 'Réagir avec un suspense complice relance le récit.'),
          }],
          [0, 'Eh bien, j’arrive derrière lui, je lui tape sur l’épaule en criant « Toujours aussi lent ! » — et là, l’inconnu se retourne…', 'Well, I walk up behind him, tap his shoulder yelling “Still as slow as ever!” — and then the stranger turns around…'],
          [1, {
            options: [
              'Non ?! Et il a réagi comment ?',
              'Bon, il fait beau aujourd’hui, non ?',
              'C’est bien fait pour ton frère.',
            ],
            explain: b('« Non ?! Et il a réagi comment ? » shows engagement and sets up the punchline.', '« Non ?! Et il a réagi comment ? » relance directement vers la chute.'),
          }],
          [0, 'Il me regarde très sérieusement et me répond : « Je fais de mon mieux, Madame. » Autant te dire que je voulais disparaître sous le trottoir !', 'He looks at me dead seriously and replies: “I’m doing my best, Madam.” Needless to say I wanted to vanish into the pavement!'],
        ],
      ),
    ],
    [
      b('Hold back the reveal with Et là, devine quoi… and switch into the present tense.', 'Retenir la chute avec Et là, devine quoi… et basculer au présent de narration.'),
      b('Stack a second complication using Le pire, c’est que… or Comme si ça ne suffisait pas…', 'Empiler un contretemps avec Le pire, c’est que… ou Comme si ça ne suffisait pas…'),
      b('Keep listeners hooked with short pauses and direct quotes.', 'Maintenir l’attention par de courtes pauses et du discours direct.'),
    ],
    [
      ['Et là, devine quoi…', b('And then, guess what…', 'Annonce un coup de théâtre')],
      ['Comme si ça ne suffisait pas', b('As if that weren’t enough', 'Ajoute une nouvelle couche')],
      ['Autant te dire que…', b('Needless to say…', 'Introduit un effet évident')],
      ['tomber nez à nez avec', b('to run straight into', 'se retrouver face à quelqu’un')],
      ['vendre la mèche', b('to spill the secret / spoil the ending', 'révéler la fin trop tôt')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-mishaps-punchline', 'cv-mesaventures-chute'],
    b('Landing the punchline & laughing it off', 'Réussir la chute et en rire'),
    b('Wrap up an anecdote cleanly with irony, a mock moral and lively listener reactions.', 'Conclure une anecdote avec ironie, une fausse morale et des réactions naturelles.'),
    [
      b('Close cleanly with Bref, Tout ça pour ça or Moralité', 'Boucler avec Bref, Tout ça pour ça ou Moralité'),
      b('Deliver mock lessons and light self-mockery', 'Formuler une morale ironique et légère'),
      b('Tell a complete B1 funny mishap story', 'Raconter une mésaventure complète de niveau B1'),
    ],
    13,
    [
      card(
        b('Sticking the landing', 'Soigner la chute'),
        b(
          'Never trail off with *Voilà, c’est tout.* Wrap up briskly with **Bref, la honte totale !** · **Tout ça pour ça !** · **Moralité : ne jamais…** · **Avec le recul, ça me fait rire.** And when someone else tells you a mishap, boost the mood: **Quelle poisse !** · **J’aurais payé cher pour voir ta tête !**',
          'Ne finissez jamais mollement par *Voilà, c’est tout.* Bouclez net avec **Bref, la honte totale !** · **Tout ça pour ça !** · **Moralité : ne jamais…** · **Avec le recul, ça me fait rire.** Et face au récit d’un ami, rebondissez : **Quelle poisse !** · **J’aurais payé cher pour voir ta tête !**',
        ),
        {
          ex: [
            ['Tout ça pour me rendre compte que la réunion était reportée à mardi !', 'All that just to realise the meeting had been moved to Tuesday!'],
            ['Bref, moralité : toujours vérifier la date avant de courir sous la pluie.', 'Anyway, moral of the story: always check the date before running in the rain.'],
          ],
        },
      ),
      culture(
        b('Autodérision in French conversation', 'L’autodérision dans la conversation française'),
        b(
          'In France, gently poking fun at your own clumsiness—**se moquer gentiment de soi-même**—is a valued social grace. Turning an embarrassing slip into a shared laugh puts everyone at ease, as long as you keep it upbeat rather than bitter.',
          'En France, rire avec légèreté de sa propre maladresse — **l’autodérision** — est très apprécié. Transformer une petite gaffe en éclat de rire met tout le monde à l’aise, à condition de garder un ton enjoué et sans amertume.',
        ),
      ),
      mc(
        P.best,
        [
          'Bref, tout ça pour découvrir que le musée était fermé le mardi !',
          'Voilà, c’est la fin de mon récit sur le musée.',
          'Et donc je suis rentré chez moi et j’ai dormi.',
          'C’est vraiment triste et scandaleux.',
        ],
        {
          fr: 'Vous racontez avoir traversé toute la ville sous l’orage pour une visite :',
          explain: b('« Bref, tout ça pour découvrir que… » delivers an ironic, punchy payoff.', '« Bref, tout ça pour découvrir que… » donne une chute ironique et rythmée.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Quelle poisse !', b('What rotten luck!', 'Pas de chance !')],
          ['Tout ça pour ça !', b('All that for nothing!', 'Tant d’efforts pour un tel résultat')],
          ['La honte totale !', b('Total embarrassment!', 'Gêne énorme sur le moment')],
          ['Avec le recul', b('Looking back / in hindsight', 'Une fois le temps passé')],
          ['J’aurais payé pour voir ta tête !', b('I’d have paid to see your face!', 'Réaction amusée d’un ami')],
        ],
      ),
      sort(
        b('Sort into Storyteller closing or Listener reaction.', 'Classez : chute du conteur ou réaction de l’auditeur.'),
        [b('Storyteller closing', 'Chute du conteur'), b('Listener reaction', 'Réaction de l’auditeur')],
        [
          ['Moralité : toujours relire l’adresse avant de partir.', 0],
          ['Non mais c’est pas vrai, quelle poisse !', 1],
          ['Bref, on en rit encore aujourd’hui.', 0],
          ['J’aurais tellement voulu voir la tête du serveur !', 1],
          ['Tout ça pour me tromper d’étage !', 0],
          ['Ça n’arrive vraiment qu’à toi, ce genre de truc !', 1],
        ],
      ),
      gap(
        P.completeText,
        '___, j’ai attendu quarante minutes devant la mauvaise porte. ___ : ne jamais faire confiance à sa mémoire sans vérifier le SMS !',
        [['Bref'], ['Moralité']],
        {
          choices: [
            ['Bref', 'Pourtant', 'Pendant'],
            ['Moralité', 'Décor', 'Début'],
          ],
          explain: b('Bref summarises briskly; Moralité introduces the tongue-in-cheek lesson.', 'Bref résume avec entrain ; Moralité lance la leçon pleine d’humour.'),
        },
      ),
      dlg(
        b('Wrong suitcase at the station', 'La mauvaise valise à la gare'),
        b('Léo recounts picking up someone else’s suitcase to Chloé.', 'Léo raconte à Chloé comment il a échangé sa valise par erreur.'),
        [['Léo', 'm'], ['Chloé', 'f']],
        [
          [0, 'Hier, j’arrive à la maison après trois heures de train, j’ouvre ma valise… et là, surprise : que des pulls roses à paillettes !', 'Yesterday I get home after a three-hour train, I open my suitcase… and surprise: nothing but sparkly pink jumpers!'],
          [1, {
            options: [
              'Oh non ! J’aurais payé cher pour voir ta tête à ce moment-là !',
              'Et quelle était la taille des pulls ?',
              'Il fallait regarder l’étiquette avant.',
            ],
            explain: b('A lively friend reacts with amused empathy, not a lecture.', 'Une amie réagit avec humour et empathie, sans faire la leçon.'),
          }],
          [0, 'Et le pire, c’est que mon chargeur et mes clés étaient restés dans l’autre valise !', 'And the worst part is that my charger and keys were still in the other suitcase!'],
          [1, {
            options: [
              'Quelle poisse ! Et tu as réussi à joindre l’autre voyageur ?',
              'Tant pis, rachète des clés.',
              'D’accord, au revoir alors.',
            ],
            explain: b('« Quelle poisse ! » plus a follow-up question keeps the story moving to its resolution.', '« Quelle poisse ! » suivi d’une question relance vers le dénouement.'),
          }],
          [0, 'Oui ! Heureusement, il habitait dans le même quartier. Moralité : j’ai collé un énorme autocollant fluo sur la mienne ce matin !', 'Yes! Luckily he lived in the same neighbourhood. Moral: I stuck a huge neon sticker on mine this morning!'],
        ],
      ),
      write(
        b('Tell a funny everyday mishap', 'Racontez une mésaventure drôle'),
        b('Write an engaging anecdote (60–95 words) to a friend about a harmless everyday blunder (missed stop, spilled coffee, wrong message or mix-up): open with a hook, contrast expectation with what happened, add a twist in the present or with « Le pire, c’est que… », and finish with a playful punchline.', 'Racontez à un ami une petite galère du quotidien (60–95 mots : arrêt raté, café renversé, erreur de destinataire ou quiproquo) : ouvrez par une accroche, opposez votre attente à l’incident, ajoutez un rebond avec « Et là… » ou « Le pire, c’est que… » et concluez par une chute drôle.'),
        60,
        95,
        [
          b('Include a natural oral hook (Tu ne vas pas me croire / galère)', 'Inclure une accroche orale naturelle'),
          b('Contrast setup and twist with Moi qui… or Et là…', 'Opposer attente et rebondissement avec Moi qui… ou Et là…'),
          b('Finish with Bref, Tout ça pour ça or Moralité', 'Boucler par Bref, Tout ça pour ça ou Moralité'),
        ],
        'Tu ne vas pas me croire ! Hier matin, moi qui voulais arriver très classe à mon entretien, j’ai couru sous la pluie pour attraper le bus. Et là, je monte tout fier, je cherche ma carte… rien ! Le pire, c’est que j’avais pris le sac de sport de ma sœur au lieu du mien. Bref, tout ça pour finir en face du recruteur avec une gourde licorne ! Moralité : toujours ouvrir son sac avant de sortir.',
        { phrases: ['Tu ne vas pas me croire !', 'moi qui voulais…', 'Le pire, c’est que…', 'Moralité :'] },
      ),
    ],
    [
      b('Close briskly with Bref, Tout ça pour ça or a mock Moralité.', 'Conclure avec entrain : Bref, Tout ça pour ça ou Moralité.'),
      b('React warmly to friends’ stories: Quelle poisse ! / J’aurais payé pour voir ta tête !', 'Réagir avec complicité : Quelle poisse ! / J’aurais payé pour voir ta tête !'),
      b('Autodérision turns awkward blunders into effortless connection.', 'L’autodérision transforme les petits ratés en moments de complicité.'),
    ],
    [
      ['la poisse', b('rotten luck (informal)', 'malchance persistante')],
      ['tout ça pour ça', b('all that for nothing', 'résultat dérisoire après effort')],
      ['avec le recul', b('in hindsight', 'après coup, avec distance')],
      ['la honte totale', b('utter embarrassment', 'moment très gênant')],
    ],
  ),
];

export default lessons;

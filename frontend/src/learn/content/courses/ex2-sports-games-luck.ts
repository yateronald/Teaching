import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Relay torches, boxing sponges, cards on the table and lucky stars animate everyday French conversation and business talk. Master fifteen B1 expressions—passer le flambeau, jouer franc jeu, jeter l’éponge, avoir la balle dans son camp and more.',
    'Flambeau olympique, gant de boxe, jeu de cartes et bonne étoile animent le français courant comme la vie professionnelle. Maîtrisez quinze expressions B1 : passer le flambeau, jouer franc jeu, jeter l’éponge, avoir la balle dans son camp…',
  ),
  outcomes: [
    b('Speak about handovers, honesty and quitting with passer le flambeau, jouer franc jeu and jeter l’éponge', 'Parler de transmission, de loyauté et d’abandon avec passer le flambeau, jouer franc jeu et jeter l’éponge'),
    b('Negotiate clearly using avoir la balle dans son camp, jouer cartes sur table and renverser la vapeur', 'Négocier avec finesse grâce à avoir la balle dans son camp, jouer cartes sur table et renverser la vapeur'),
    b('Celebrate luck, comebacks and points scored with né sous une bonne étoile, sauver la mise and marquer des points', 'Parler de chance et de réussite avec né sous une bonne étoile, sauver la mise et marquer des points'),
    b('Write a B1 debrief recounting a team challenge, strategy shift or lucky break', 'Rédiger un récit B1 autour d’un défi collectif, d’un tournant ou d’un coup de chance'),
  ],
};

const C = 'ex2-sports-games-luck';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-sports-relay-fair-play', 'ex2-sport-flambeau-et-eponge'],
    b('Relays, fair play & throwing in the towel', 'Relais, loyauté et abandon sur le ring'),
    b('Pass on responsibility, play fair, know when to give up and focus on one goal at a time.', 'Transmettre un rôle, agir avec franchise, renoncer ou éviter de courir deux objectifs à la fois.'),
    [
      b('Use passer le flambeau, jouer franc jeu and jeter l’éponge in everyday and workplace French', 'Employer passer le flambeau, jouer franc jeu et jeter l’éponge au quotidien comme au travail'),
      b('Recognize sporting metaphors such as tenir la corde (lead the race) and courir deux lièvres à la fois', 'Comprendre tenir la corde (être favori) et ne pas courir deux lièvres à la fois'),
      b('Distinguish honest competition (jouer franc jeu) from surrender (jeter l’éponge)', 'Distinguer la franchise (jouer franc jeu) de l’abandon (jeter l’éponge)'),
    ],
    13,
    [
      card(
        b('Five sports & competition idioms', 'Cinq expressions de sport et de compétition'),
        b(
          'Athletic contests give French clear verbs for effort and ethics: **passer le flambeau** (to pass the torch / hand over a role to the next generation), **jouer franc jeu** (to play fair / be completely upfront), **jeter l’éponge** (to throw in the towel / give up), **tenir la corde** (to be in the lead / be the front-runner, from horse racing on the inside rail), and **courir deux lièvres à la fois** (to chase two hares at once — scatter your efforts and catch neither).',
          'Le sport fournit des images limpides pour l’action et l’éthique : **passer le flambeau** (transmettre une mission ou un poste), **jouer franc jeu** (agir loyalement, sans arrière-pensée), **jeter l’éponge** (abandonner après une lutte difficile), **tenir la corde** (être en tête ou favori, comme le cheval côté corde) et **courir deux lièvres à la fois** (vouloir tout faire en même temps et risquer de tout perdre).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['passer le flambeau', b('to pass the torch / hand over', 'transmettre le relais à un successeur')],
              ['jouer franc jeu', b('to play fair / be upfront', 'agir loyalement, sans ruse')],
              ['jeter l’éponge', b('to throw in the towel / quit', 'renoncer devant la difficulté')],
              ['tenir la corde', b('to be the front-runner / lead', 'occuper la première place, être favori')],
              ['courir deux lièvres à la fois', b('to chase two hares at once', 'se disperser entre deux objectifs')],
            ],
          },
          ex: [
            ['Après vingt ans à la tête du club, Marc passe le flambeau à Nadia.', 'After twenty years leading the club, Marc is passing the torch to Nadia.'],
            ['Je préfère jouer franc jeu : ce délai est trop court pour nous.', 'I prefer to play fair: this deadline is too tight for us.'],
            ['Même si le concours est exigeant, ne jette pas l’éponge avant l’oral !', 'Even though the exam is demanding, do not throw in the towel before the oral!'],
          ],
        },
      ),
      culture(
        b('Boxing ring, Olympic torch & horse-track roots', 'Boxe, flambeau olympique et hippodrome'),
        b(
          'In boxing, a trainer literally threw the sponge into the ring (**jeter l’éponge**) to stop a bout and protect a fighter. At horse tracks, the inner rail marked by a rope (**la corde**) was the shortest line: hence **tenir la corde** means holding the best position to win. Notice too that **jouer franc jeu** has no article before *franc*!',
          'En boxe, l’entraîneur lançait l’éponge sur le ring (**jeter l’éponge**) pour arrêter le combat. Sur un hippodrome, **la corde** désigne la barrière intérieure, le trajet le plus court : **tenir la corde** signifie donc être favori. Notez l’absence d’article dans **jouer franc jeu** !',
        ),
      ),
      flash(
        b('Sports & fair play', 'Sport et loyauté'),
        [
          ['passer le flambeau', b('to pass the torch / hand over', 'transmettre la responsabilité')],
          ['jouer franc jeu', b('to play fair / be honest', 'être loyal et direct')],
          ['jeter l’éponge', b('to throw in the towel', 'abandonner la partie')],
          ['tenir la corde', b('to be in pole position / lead', 'être le grand favori')],
          ['courir deux lièvres à la fois', b('to spread yourself too thin', 'poursuivre deux buts en même temps')],
        ],
      ),
      mc(
        P.best,
        [
          'tient la corde',
          'jette l’éponge',
          'passe le flambeau',
          'court deux lièvres à la fois',
        ],
        {
          fr: 'Parmi les quatre architectes en lice pour le musée, c’est le cabinet lyonnais qui ___ après le vote du jury.',
          explain: b('Being the leading contender after a jury vote matches tenir la corde.', 'Être en tête ou favori dans une sélection se dit tenir la corde.'),
        },
      ),
      pairs(
        P.match,
        [
          ['passer le flambeau', b('to hand over leadership to a successor', 'transmettre le relais')],
          ['jouer franc jeu', b('to be transparent and loyal', 'agir honnêtement')],
          ['jeter l’éponge', b('to give up a tough effort', 'renoncer par fatigue ou échec')],
          ['tenir la corde', b('to hold the lead in a race', 'être en tête des pronostics')],
          ['courir deux lièvres à la fois', b('to pursue two competing goals at once', 'se disperser sur deux objectifs')],
        ],
      ),
      gap(
        P.complete,
        'Si tu veux réussir ton master tout en créant ton entreprise, tu risques de courir deux ___ à la fois : joue ___ jeu avec ton associé avant de devoir jeter l’___ !',
        [['lièvres'], ['franc'], ['éponge']],
        {
          choices: [
            ['lièvres', 'flambeaux', 'balles'],
            ['franc', 'clair', 'bon'],
            ['éponge', 'corde', 'carte'],
          ],
          explain: b('Courir deux lièvres à la fois, jouer franc jeu, and jeter l’éponge fit the warning accurately.', 'Courir deux lièvres à la fois, jouer franc jeu et jeter l’éponge.'),
        },
      ),
      ord(
        P.order,
        'Il a préféré passer le flambeau à une équipe plus jeune.',
        {
          tr: b('He preferred to pass the torch to a younger team.', 'Il a préféré passer le flambeau à une équipe plus jeune.'),
          extra: ['éponge'],
          explain: b('Passer le flambeau à + recipient -> passer le flambeau à une équipe plus jeune.', 'On passe le flambeau à quelqu’un : à une équipe plus jeune.'),
        },
      ),
      dlg(
        b('Preparing for a marathon and a promotion', 'Préparer un marathon et un nouveau poste'),
        b('Élodie checks in on Romain’s busy spring schedule.', 'Élodie prend des nouvelles du printemps chargé de Romain.'),
        [['Élodie', 'f'], ['Romain', 'm']],
        [
          [0, 'Alors Romain, tu prépares toujours la direction du service tout en entraînant l’équipe junior de rugby ?', 'So Romain, are you still preparing to run the department while coaching the junior rugby team?'],
          [1, {
            options: [
              'Non, j’ai compris que je courais deux lièvres à la fois : j’ai passé le flambeau à Mathieu pour le rugby.',
              'Non, j’ai jeté l’éponge pour jouer franc jeu avec le ballon.',
              'Oui, je passe le flambeau aux deux lièvres dès samedi.',
            ],
            explain: b('Courir deux lièvres à la fois + passer le flambeau explains choosing one priority and handing off coaching.', '« Courir deux lièvres à la fois » et « passer le flambeau » justifient son choix.'),
          }],
          [0, 'C’est sage ! Et pour le poste de directeur, tu as des chances ?', 'That is wise! And for the director job, do you have a good chance?'],
          [1, {
            options: [
              'Apparemment je tiens la corde, mais je vais jouer franc jeu avec la direction sur mes horaires.',
              'Apparemment je jette l’éponge avant même l’entretien final.',
              'Oui, je cours encore deux lièvres pour tenir l’éponge.',
            ],
            explain: b('Tenir la corde (front-runner) + jouer franc jeu (be honest about hours) fits the career talk.', '« Tenir la corde » et « jouer franc jeu » décrivent sa position et sa franchise.'),
          }],
        ],
      ),
    ],
    [
      b('Passer le flambeau = hand over a role; tenir la corde = be the front-runner.', 'Passer le flambeau = transmettre un rôle ; tenir la corde = être favori.'),
      b('Jouer franc jeu = act transparently and fairly (no article before franc).', 'Jouer franc jeu = être honnête et direct (sans article devant franc).'),
      b('Jeter l’éponge = give up; courir deux lièvres à la fois = scatter effort across two goals.', 'Jeter l’éponge = abandonner ; courir deux lièvres à la fois = poursuivre deux objectifs simultanément.'),
    ],
    [
      ['passer le flambeau', b('to pass the torch', 'transmettre une responsabilité')],
      ['jouer franc jeu', b('to play fair', 'agir loyalement et ouvertement')],
      ['jeter l’éponge', b('to throw in the towel', 'abandonner la lutte')],
      ['tenir la corde', b('to be the front-runner', 'être en tête')],
      ['courir deux lièvres à la fois', b('to chase two hares at once', 'se disperser entre deux buts')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-games-cards-strategy', 'ex2-jeu-cartes-et-strategie'],
    b('Cards, ball & turning the tide', 'Balles, cartes et revirement de situation'),
    b('Put the ball in someone’s court, lay your cards on the table, diversify risk and turn the tide.', 'Renvoyer la responsabilité, être transparent, diversifier ses risques ou inverser une tendance.'),
    [
      b('Use avoir la balle dans son camp vs renvoyer la balle à quelqu’un accurately', 'Employer avoir la balle dans son camp et renvoyer la balle avec précision'),
      b('Contrast jouer cartes sur table, abattre ses cartes and mettre tous ses œufs dans le même panier', 'Maîtriser jouer cartes sur table, abattre ses cartes et mettre tous ses œufs dans le même panier'),
      b('Describe a dramatic comeback using renverser la vapeur', 'Exprimer un retournement de situation avec renverser la vapeur'),
    ],
    13,
    [
      card(
        b('Five strategy & negotiation idioms', 'Cinq expressions de jeu et de stratégie'),
        b(
          'Games and steam engines shape negotiation language: **avoir la balle dans son camp** (the ball is in one’s court — it is one’s turn to act), **jouer cartes sur table** (to lay one’s cards on the table / be open about intentions), **abattre ses cartes** (to show one’s hand / reveal one’s final arguments), **ne pas mettre tous ses œufs dans le même panier** (not to put all one’s eggs in one basket), and **renverser la vapeur** (to turn the tide / reverse a losing trend — literally reverse a steam engine).',
          'Le jeu et la stratégie structurent les échanges : **avoir la balle dans son camp** (avoir la main, devoir décider à son tour), **jouer cartes sur table** (montrer franchement ses intentions), **abattre ses cartes** (dévoiler ses atouts ou son dernier argument), **mettre tous ses œufs dans le même panier** (prendre le risque de tout perdre d’un coup) et **renverser la vapeur** (inverser une situation mal engagée).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['avoir la balle dans son camp', b('to have the ball in one’s court', 'devoir agir ou répondre à son tour')],
              ['jouer cartes sur table', b('to lay one’s cards on the table', 'parler franchement, sans cacher ses buts')],
              ['abattre ses cartes', b('to show one’s hand / reveal key arguments', 'dévoiler ses atouts décisifs')],
              ['mettre tous ses œufs dans le même panier', b('to put all eggs in one basket', 'tout miser sur une seule option')],
              ['renverser la vapeur', b('to turn the tide / reverse a trend', 'retourner une situation difficile')],
            ],
          },
          ex: [
            ['Nous avons envoyé notre offre révisée : ils ont maintenant la balle dans leur camp.', 'We sent our revised offer: the ball is now in their court.'],
            ['Plutôt que de négocier en secret, jouons cartes sur table dès le début.', 'Instead of negotiating secretly, let us put our cards on the table from the start.'],
            ['Menée 2–0 à la pause, l’équipe a réussi à renverser la vapeur en seconde mi-temps.', 'Trailing 2–0 at half-time, the team managed to turn the tide in the second half.'],
          ],
        },
      ),
      trap(
        b('Whose « camp » is it? Accord the possessive!', 'Accordez le possessif dans « dans son camp » !'),
        b(
          'Unlike fixed idioms, **avoir la balle dans son camp** changes its possessive to match whoever must act next: *J’ai envoyé le dossier, vous avez la balle dans **votre** camp !* or *C’est à toi de répondre, tu as la balle dans **ton** camp.* Note also **cartes sur table** stays plural for *cartes* and singular without an article for *table*.',
          'Dans **avoir la balle dans son camp**, le déterminant s’accorde avec la personne qui doit réagir : *la balle est dans **ton / votre / leur** camp*. Quant à **jouer cartes sur table**, *cartes* est au pluriel et *table* reste sans article !',
        ),
      ),
      flash(
        b('Cards & strategy', 'Cartes et stratégie'),
        [
          ['avoir la balle dans son camp', b('it is one’s turn to act', 'avoir la décision entre ses mains')],
          ['jouer cartes sur table', b('to be completely upfront', 'montrer ouvertement son jeu')],
          ['abattre ses cartes', b('to play one’s hand / reveal key cards', 'dévoiler ses arguments décisifs')],
          ['mettre tous ses œufs dans le même panier', b('to risk everything on one bet', 'dépendre d’une seule option')],
          ['renverser la vapeur', b('to turn the tide completely', 'inverser une situation défavorable')],
        ],
      ),
      mc(
        P.best,
        [
          'mettre tous ses œufs dans le même panier',
          'jouer cartes sur table',
          'renverser la vapeur',
          'avoir la balle dans son camp',
        ],
        {
          fr: 'N’investis pas toute ton épargne dans une seule entreprise : il vaut mieux éviter de ___.',
          explain: b('Putting all savings into a single venture is mettre tous ses œufs dans le même panier.', 'Tout miser sur une seule option se dit mettre tous ses œufs dans le même panier.'),
        },
      ),
      sort(
        b('Sort into Openness & decision or Risk & turnaround.', 'Classez : Franchise / prise de décision ou Risque / retournement.'),
        [b('Openness & decision', 'Franchise et décision'), b('Risk & turnaround', 'Risque et retournement')],
        [
          ['jouer cartes sur table', 0],
          ['mettre tous ses œufs dans le même panier', 1],
          ['avoir la balle dans son camp', 0],
          ['renverser la vapeur', 1],
          ['abattre ses cartes', 0],
        ],
      ),
      gap(
        P.complete,
        'J’ai transmis mes propositions au client : c’est lui qui a maintenant la ___ dans son ___. S’il veut vraiment ___ la vapeur avant juin, il devra ___ cartes sur table.',
        [['balle'], ['camp'], ['renverser'], ['jouer']],
        {
          choices: [
            ['balle', 'carte', 'corde'],
            ['camp', 'panier', 'jeu'],
            ['renverser', 'jeter', 'courir'],
            ['jouer', 'mettre', 'abattre'],
          ],
          explain: b('La balle dans son camp, renverser la vapeur, and jouer cartes sur table match the negotiation sequence.', 'La balle dans son camp, renverser la vapeur et jouer cartes sur table.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The coach is going to reveal all his strategic plans and key arguments now.', 'L’entraîneur va dévoiler maintenant tous ses atouts et sa stratégie.'),
          b('The coach is destroying the locker-room tables.', 'L’entraîneur casse le mobilier du vestiaire.'),
          b('The coach is postponing the match until next month.', 'L’entraîneur reporte le match au mois prochain.'),
          b('The coach is quitting his job immediately.', 'L’entraîneur démissionne sur-le-champ.'),
        ],
        {
          fr: 'Face aux critiques de la presse, l’entraîneur a décidé d’abattre ses cartes dès ce soir.',
          explain: b('Abattre ses cartes means revealing one’s true cards/arguments decisively.', 'Abattre ses cartes signifie révéler ses atouts ou ses véritables arguments.'),
        },
      ),
      ord(
        P.order,
        'Nous avons réussi à renverser la vapeur au dernier quart d’heure.',
        {
          tr: b('We managed to turn the tide in the final fifteen minutes.', 'Nous avons réussi à renverser la vapeur au dernier quart d’heure.'),
          extra: ['panier'],
          explain: b('Réussir à + infinitive -> réussi à renverser la vapeur.', 'On construit « réussir à » avec l’infinitif renverser la vapeur.'),
        },
      ),
      dlg(
        b('Comparing university applications', 'Comparer ses candidatures de master'),
        b('Clara advises Nathan on applying to several programmes.', 'Clara conseille Nathan pour ses candidatures en master.'),
        [['Clara', 'f'], ['Nathan', 'm']],
        [
          [0, 'Tu n’as postulé qu’à une seule université ?! Nathan, c’est risqué de mettre tous tes œufs dans le même panier !', 'You only applied to one university?! Nathan, it is risky to put all your eggs in one basket!'],
          [1, {
            options: [
              'Tu as raison, j’ai encore une semaine pour envoyer deux autres dossiers et jouer cartes sur table sur mon projet.',
              'Tu as raison, j’ai déjà jeté la balle dans le panier.',
              'Ne t’inquiète pas, je préfère abattre la vapeur demain matin.',
            ],
            explain: b('Sending extra applications + jouer cartes sur table (being candid about his project) answers sensibly.', 'Compléter ses candidatures et « jouer cartes sur table » répond avec justesse.'),
          }],
          [0, 'Et pour ton stage, tu as déjà eu une réponse de l’entreprise ?', 'And for your internship, did you get an answer from the company yet?'],
          [1, {
            options: [
              'Oui ! Ils m’ont envoyé le contrat : j’ai maintenant la balle dans mon camp pour signer.',
              'Oui ! Ils m’ont pris la balle dans leur panier.',
              'Non, ils ont mis tous les œufs sur table.',
            ],
            explain: b('J’ai la balle dans mon camp accurately shifts the possessive to mon.', '« J’ai la balle dans mon camp » accorde correctement le possessif.'),
          }],
        ],
      ),
    ],
    [
      b('Adapt the possessive in avoir la balle dans son / ton / votre / leur camp.', 'Accordez le possessif : avoir la balle dans mon / ton / votre / leur camp.'),
      b('Jouer cartes sur table = speak candidly; abattre ses cartes = reveal one’s decisive hand.', 'Jouer cartes sur table = être franc ; abattre ses cartes = dévoiler ses atouts décisifs.'),
      b('Renverser la vapeur = reverse a bad situation; ne pas mettre tous ses œufs dans le même panier = diversify risk.', 'Renverser la vapeur = inverser une tendance ; ne pas mettre tous ses œufs dans le même panier = diversifier.'),
    ],
    [
      ['avoir la balle dans son camp', b('to have the ball in one’s court', 'avoir l’initiative ou le choix')],
      ['jouer cartes sur table', b('to lay one’s cards on the table', 'jouer franc et transparent')],
      ['abattre ses cartes', b('to show one’s hand', 'révéler ses arguments décisifs')],
      ['mettre tous ses œufs dans le même panier', b('to put all eggs in one basket', 'tout miser sur une seule piste')],
      ['renverser la vapeur', b('to turn the tide', 'inverser une situation difficile')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-luck-odds-and-points', 'ex2-chance-etoile-et-points'],
    b('Lucky breaks, saves & winning points', 'Bonne étoile, coups de chance et points décisifs'),
    b('Talk about lucky timing, saving the day, winning people over and earning top honours.', 'Parler de chance inespérée, de sauvetage de dernière minute, de persuasion et de victoire.'),
    [
      b('Use avoir un coup de chance and être né sous une bonne étoile naturally', 'Employer avoir un coup de chance et être né sous une bonne étoile avec naturel'),
      b('Explain rescues and persuasion with sauver la mise, marquer des points and remporter la palme', 'Décrire un sauvetage ou un succès avec sauver la mise, marquer des points et remporter la palme'),
      b('Write a B1 story or debrief using four sports, game or luck idioms', 'Rédiger un récit B1 intégrant quatre expressions de sport, jeu ou chance'),
    ],
    13,
    [
      card(
        b('Five luck, rescue & victory expressions', 'Cinq expressions de chance et de victoire'),
        b(
          'Success blends skill with fortune: **avoir un coup de chance** (to have a stroke of luck), **être né sous une bonne étoile** (to be born under a lucky star — consistently fortunate), **sauver la mise** (to save the day / salvage a stake at the last minute, from card gambling), **marquer des points** (to score points / win approval in an interview, argument or relationship), and **remporter la palme** (to take the palm / win first prize — often ironic too: *remporter la palme de l’originalité*).',
          'La réussite mêle talent et hasard : **avoir un coup de chance** (bénéficier d’un hasard heureux), **être né sous une bonne étoile** (avoir souvent de la chance dans la vie), **sauver la mise** (rattraper une situation compromise in extremis), **marquer des points** (gagner en crédibilité ou en sympathie) et **remporter la palme** (obtenir le premier prix ou se distinguer nettement).',
        ),
        {
          ex: [
            ['Le dernier train avait dix minutes de retard : quel coup de chance pour nous !', 'The last train was ten minutes late: what a stroke of luck for us!'],
            ['Heureusement que Sarah avait une copie de secours, elle nous a sauvé la mise !', 'Luckily Sarah had a backup copy—she saved the day for us!'],
            ['En répondant avec calme à cette question piège, tu as marqué des points auprès du jury.', 'By answering that trick question calmly, you scored points with the panel.'],
          ],
        },
      ),
      tip(
        b('« Sauver la mise » & « remporter la palme »', '« Sauver la mise » et « remporter la palme »'),
        b(
          'In card games, *la mise* is the stake on the table: **sauver la mise** originally meant rescuing what you bet—and today means rescuing any teammate, project or evening from disaster (*Tu me sauves la mise !*). Meanwhile, **remporter la palme** echoes ancient Greek palm branches awarded to champions (and Cannes’s *Palme d’or*!).',
          'Au jeu, *la mise* représente la somme engagée : **sauver la mise** signifie éviter de tout perdre et, par extension, tirer quelqu’un d’un mauvais pas (*Tu me sauves la mise !*). Quant à **remporter la palme**, l’image vient des palmes remises aux vainqueurs antiques (et de la Palme d’or !).',
        ),
      ),
      flash(
        b('Luck & victory', 'Chance et succès'),
        [
          ['avoir un coup de chance', b('to have a stroke of luck', 'profiter d’un heureux hasard')],
          ['être né sous une bonne étoile', b('to be born under a lucky star', 'être habituellement chanceux')],
          ['sauver la mise', b('to save the day / rescue the situation', 'tirer d’affaire au dernier moment')],
          ['marquer des points', b('to score points / win favour', 'gagner en estime ou crédibilité')],
          ['remporter la palme', b('to take first prize / take the cake', 'gagner la palme ou se distinguer')],
        ],
      ),
      mc(
        P.best,
        [
          'sauvé la mise',
          'jeté l’éponge',
          'couru deux lièvres',
          'remporté la palme',
        ],
        {
          fr: 'Mon micro est tombé en panne avant la présentation, mais Julien m’a prêté le sien : il m’a vraiment ___ !',
          explain: b('Rescuing someone at a critical moment is sauver la mise (with indirect pronoun me -> il m’a sauvé la mise).', 'Tirer quelqu’un d’embarras in extremis se dit sauver la mise à quelqu’un.'),
        },
      ),
      pairs(
        P.match,
        [
          ['avoir un coup de chance', b('to catch a lucky break', 'avoir un hasard favorable')],
          ['être né sous une bonne étoile', b('to be consistently lucky in life', 'avoir la chance de son côté')],
          ['sauver la mise', b('to rescue a project last-minute', 'éviter le fiasco in extremis')],
          ['marquer des points', b('to win approval or credibility', 'gagner l’estime de quelqu’un')],
          ['remporter la palme', b('to win top honours', 'l’emporter haut la main')],
        ],
      ),
      gap(
        P.complete,
        'Maïa est vraiment née sous une ___ étoile : elle a eu un coup de ___ en trouvant le dernier billet, et son exposé brillant lui a fait ___ des points avant de ___ la palme !',
        [['bonne'], ['chance'], ['marquer'], ['remporter']],
        {
          choices: [
            ['bonne', 'belle', 'grande'],
            ['chance', 'balle', 'mise'],
            ['marquer', 'sauver', 'passer'],
            ['remporter', 'jeter', 'tenir'],
          ],
          explain: b('Née sous une bonne étoile, coup de chance, marquer des points, and remporter la palme flow chronologically.', 'Bonne étoile, coup de chance, marquer des points et remporter la palme.'),
        },
      ),
      dlg(
        b('After an unexpected pitch competition win', 'Après une victoire inattendue au concours'),
        b('Yasmine and Théo celebrate after their startup presentation.', 'Yasmine et Théo fêtent le résultat de leur présentation.'),
        [['Yasmine', 'f'], ['Théo', 'm']],
        [
          [0, 'Franchement Théo, sans ton graphique de secours sur clé USB, le projecteur coupé nous aurait coûté cher : tu as sauvé la mise !', 'Honestly Théo, without your backup chart on a USB drive, the projector cutting out would have cost us: you saved the day!'],
          [1, {
            options: [
              'C’était surtout un gros coup de chance que j’aie pensé à le copier ce matin !',
              'C’était surtout parce que j’ai jeté la mise par terre !',
              'Oui, j’ai perdu la bonne étoile devant le jury.',
            ],
            explain: b('Avoir un coup de chance humbly credits good fortune for bringing the USB copy.', '« Un gros coup de chance » attribue modestement ce réflexe au hasard.'),
          }],
          [0, 'En tout cas, notre prototype a marqué des points dès la démonstration, et on a remporté la palme du public !', 'Either way, our prototype scored points from the demo on, and we won the audience award!'],
          [1, {
            options: [
              'À croire qu’on est nés sous une bonne étoile — mais on va quand même garder la tête froide pour la suite !',
              'À croire qu’on a mis tous nos œufs dans la bonne étoile !',
              'Dommage qu’on ait dû passer le flambeau avant de gagner.',
            ],
            explain: b('Être né sous une bonne étoile celebrates the lucky streak while staying grounded.', '« Nés sous une bonne étoile » conclut avec enthousiasme et mesure.'),
          }],
        ],
      ),
      write(
        b('Write a B1 story about a comeback or lucky break', 'Rédiger un récit B1 sur un défi et un rebondissement'),
        b('Write a short story or team recap (65–105 words) about an exam, sports match or project where things looked tough before a turnaround. Use at least four expressions from this course (for example: jeter l’éponge, renverser la vapeur, sauver la mise, marquer des points, avoir un coup de chance, jouer franc jeu, avoir la balle dans son camp).', 'Écrivez un court récit (65–105 mots) à propos d’un examen, d’un match ou d’un projet mal engagé qui se termine bien. Intégrez au moins quatre expressions du cours (jeter l’éponge, renverser la vapeur, sauver la mise, marquer des points, coup de chance, jouer franc jeu, etc.).'),
        65,
        105,
        [
          b('Show initial pressure or risk (nearly jeter l’éponge / difficile de renverser la vapeur)', 'Décrire une difficulté initiale (faillir jeter l’éponge, situation serrée)'),
          b('Describe a turning point (sauver la mise, jouer cartes sur table, coup de chance)', 'Expliquer le rebondissement (sauver la mise, jouer franc jeu, coup de chance)'),
          b('Use at least four sports, game or luck idioms accurately in B1 French', 'Employer au moins quatre expressions du cours avec exactitude'),
        ],
        'Vendredi, avant la finale du tournoi d’éloquence, notre équipe a failli jeter l’éponge : notre oratrice principale avait perdu sa voix ! Heureusement, Paul a sauvé la mise en acceptant de la remplacer au pied levé. Il a joué franc jeu avec le public en avouant notre imprévu, ce qui lui a tout de suite fait marquer des points. Grâce à son humour et à un petit coup de chance sur le thème tiré au sort, nous avons renversé la vapeur et remporté la palme !',
      ),
    ],
    [
      b('Avoir un coup de chance = catch a lucky break; être né sous une bonne étoile = be generally lucky.', 'Avoir un coup de chance = hasard heureux ; être né sous une bonne étoile = chance durable.'),
      b('Sauver la mise (à quelqu’un) = save the day at the last minute.', 'Sauver la mise (à quelqu’un) = tirer d’affaire au moment critique.'),
      b('Marquer des points = win favour/credibility; remporter la palme = take first prize.', 'Marquer des points = gagner en estime ; remporter la palme = obtenir le premier rang.'),
    ],
    [
      ['avoir un coup de chance', b('to have a stroke of luck', 'profiter d’un hasard favorable')],
      ['être né sous une bonne étoile', b('to be born under a lucky star', 'être chanceux dans la vie')],
      ['sauver la mise', b('to save the day', 'éviter l’échec in extremis')],
      ['marquer des points', b('to score points / win favour', 'gagner en crédibilité')],
      ['remporter la palme', b('to win first prize', 'obtenir la première place')],
    ],
  ),
];

export default lessons;

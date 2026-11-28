import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Elemental imagery gives B2 French tremendous expressive power: sparking a crisis (mettre le feu aux poudres), plans falling through (tomber à l’eau), persevering against all odds (contre vents et marées) and staying grounded (garder les pieds sur terre). Master fifteen vivid natural-element idioms.',
    'Les quatre éléments donnent au français B2 une force d’image remarquable : mettre le feu aux poudres, tomber à l’eau, contre vents et marées ou garder les pieds sur terre. Maîtrisez quinze métaphores naturelles indispensables.',
  ),
  outcomes: [
    b('Analyse crises and deceptions using mettre le feu aux poudres, jeter de l’huile sur le feu, faire long feu and n’y voir que du feu', 'Analyser crises et illusions avec mettre le feu aux poudres, jeter de l’huile sur le feu, faire long feu et n’y voir que du feu'),
    b('Describe setbacks, evasion and resilience with tomber à l’eau, noyer le poisson, brasser du vent and contre vents et marées', 'Exprimer échecs, esquives et ténacité avec tomber à l’eau, noyer le poisson, brasser du vent et contre vents et marées'),
    b('Express realism, relentless effort and sabotage with garder les pieds sur terre, remuer ciel et terre and couper l’herbe sous le pied', 'Parler de réalisme, d’acharnement et de concurrence avec garder les pieds sur terre, remuer ciel et terre et couper l’herbe sous le pied'),
    b('Write a B2 editorial or analytical narrative integrating elemental idioms accurately', 'Rédiger un récit ou billet d’analyse B2 mobilisant ces métaphores avec nuance'),
  ],
};

const C = 'ex2-fire-water-elements';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-elements-fire-sparks', 'ex2-elements-feu-et-poudres'],
    b('Fire & powder: sparks, flare-ups and illusions', 'Feu et poudre : étincelles, dérapages et illusions'),
    b('Distinguish starting a crisis from worsening it, decode the tricky trap of faire long feu, and spot hidden tricks.', 'Distinguer déclencher et aggraver une crise, éviter le piège de faire long feu et repérer n’y voir que du feu.'),
    [
      b('Contrast mettre le feu aux poudres (spark a crisis) with jeter de l’huile sur le feu (fuel an existing clash)', 'Distinguer mettre le feu aux poudres (déclencher) et jeter de l’huile sur le feu (envenimer)'),
      b('Master the classic B2 trap faire long feu (to fizzle out / fail — not last long!)', 'Maîtriser le piège classique faire long feu (échouer, tourner court)'),
      b('Use n’y voir que du feu and être entre deux feux naturally in complex sentences', 'Employer n’y voir que du feu et être entre deux feux avec justesse'),
    ],
    13,
    [
      card(
        b('Five fire idioms for tension & surprise', 'Cinq images du feu pour la tension et la surprise'),
        b(
          'Fire marks conflict, failure and sleight of hand: **mettre le feu aux poudres** (to light the fuse / spark an explosive crisis), **jeter de l’huile sur le feu** (to pour oil on the fire / worsen an existing dispute), **faire long feu** (to fizzle out / fail before bearing fruit), **n’y voir que du feu** (to be completely fooled / notice nothing amiss), and **être entre deux feux** (to be caught in the crossfire between two opposing sides).',
          'Le feu décrit l’embrasement, l’échec ou l’illusion : **mettre le feu aux poudres** (provoquer brusquement une crise latente), **jeter de l’huile sur le feu** (aggraver un conflit déjà vif), **faire long feu** (échouer, avorter sans produire l’effet attendu), **n’y voir que du feu** (se laisser duper sans rien remarquer) et **être entre deux feux** (se retrouver pris entre deux camps adverses).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['mettre le feu aux poudres', b('to light the powder keg / spark an uproar', 'déclencher une crise brutale')],
              ['jeter de l’huile sur le feu', b('to add fuel to the fire', 'envenimer une querelle existante')],
              ['faire long feu', b('to fizzle out / misfire', 'avorter, ne pas tenir ses promesses')],
              ['n’y voir que du feu', b('to suspect nothing / be completely fooled', 'ne pas remarquer la ruse')],
              ['être entre deux feux', b('to be caught in the crossfire', 'subir deux pressions opposées')],
            ],
          },
          ex: [
            ['La suppression de cette prime a mis le feu aux poudres dans toute l’usine.', 'Cutting that bonus lit the powder keg across the whole factory.'],
            ['Inutile de répondre avec ironie : tu ne ferais que jeter de l’huile sur le feu.', 'No point replying sarcastically: you would only be adding fuel to the fire.'],
            ['Il a remplacé la pièce défectueuse discrètement et personne n’y a vu que du feu.', 'He swapped out the faulty part discreetly and nobody noticed a thing.'],
          ],
        },
      ),
      trap(
        b('The #1 B2 trap: « faire long feu » means TO FAIL!', 'Le piège B2 classique : « faire long feu » = échouer !'),
        b(
          'Beware! Learners assume *long* means lasting a long time. Historically, a cannon fuse that burned slowly (*faisait long feu*) instead of firing cleanly meant the shot **failed**! So **Ce projet a fait long feu** means **The project fizzled out / failed**. Even though you will sometimes hear *ne pas faire long feu* informally for “not lasting long”, in standard and C1/B2 French **faire long feu** = **échouer**.',
          'Attention au contresens ! Jadis, une mèche de canon qui brûlait trop lentement (*faisait long feu*) empêchait le coup de partir : le tir était raté. En français soigné, **faire long feu** veut donc dire **échouer, tourner court** (*Sa réforme a fait long feu*), même si la langue familière emploie parfois *ne pas faire long feu* au sens de « ne pas durer longtemps ».',
        ),
      ),
      flash(
        b('Fire & tension', 'Feu et tension'),
        [
          ['mettre le feu aux poudres', b('to spark an explosion / crisis', 'provoquer une crise latente')],
          ['jeter de l’huile sur le feu', b('to fuel an existing conflict', 'aggraver une dispute déjà ouverte')],
          ['faire long feu', b('to fizzle out / fail to take off', 'avorter, échouer')],
          ['n’y voir que du feu', b('to be totally unsuspecting', 'ne rien soupçonner de la supercherie')],
          ['être entre deux feux', b('to be caught in the crossfire', 'être coincé entre deux adversaires')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('The alliance collapsed rapidly without producing any real result.', 'L’alliance a échoué rapidement sans produire d’effet durable.'),
          b('The alliance lasted for decades with great warmth.', 'L’alliance a duré des décennies avec éclat.'),
          b('The alliance started a dangerous war.', 'L’alliance a déclenché un conflit dangereux.'),
          b('Nobody noticed the alliance had been signed.', 'Personne n’a remarqué la signature de l’alliance.'),
        ],
        {
          fr: 'Malgré de grands discours, cette alliance politique a fait long feu.',
          explain: b('Faire long feu strictly means to fizzle out / fail to achieve anything.', 'Faire long feu signifie avorter, échouer sans résultat.'),
        },
      ),
      pairs(
        P.match,
        [
          ['mettre le feu aux poudres', b('to trigger an explosive backlash', 'déclencher une crise vive')],
          ['jeter de l’huile sur le feu', b('to aggravate an argument', 'envenimer un différend')],
          ['faire long feu', b('to flop / misfire', 'tourner court, avorter')],
          ['n’y voir que du feu', b('to miss a clever trick entirely', 'se laisser berner sans méfiance')],
          ['être entre deux feux', b('to be squeezed between rival sides', 'subir les tirs de deux camps')],
        ],
      ),
      gap(
        P.complete,
        'Déjà prise entre deux ___ entre la direction et le syndicat, la médiatrice craignait qu’une remarque maladroite ne mette le feu aux ___ ou ne jette de l’___ sur le feu.',
        [['feux'], ['poudres'], ['huile']],
        {
          choices: [
            ['feux', 'vents', 'eaux'],
            ['poudres', 'flammes', 'mèches'],
            ['huile', 'essence', 'poudre'],
          ],
          explain: b('Entre deux feux = crossfire; mettre le feu aux poudres = trigger eruption; jeter de l’huile sur le feu = worsen it.', 'Être entre deux feux, mettre le feu aux poudres et jeter de l’huile sur le feu.'),
        },
      ),
      ord(
        P.order,
        'Ils ont modifié la recette en secret et les habitués n’y ont vu que du feu.',
        {
          tr: b('They changed the recipe in secret and the regulars did not suspect a thing.', 'Ils ont modifié la recette en secret et les habitués n’y ont vu que du feu.'),
          extra: ['poudres'],
          explain: b('Notice the past tense construction: n’ + y + ont vu que du feu.', 'Notez l’ordre des pronoms : n’y ont vu que du feu.'),
        },
      ),
      dlg(
        b('Damage control after a leaked memo', 'Gestion de crise après une fuite interne'),
        b('Amélie and Stéphane evaluate a tense departmental meeting.', 'Amélie et Stéphane analysent les tensions d’une réunion de service.'),
        [['Amélie', 'f'], ['Stéphane', 'm']],
        [
          [0, 'Cette note sur les horaires d’été a vraiment mis le feu aux poudres : tout le monde s’énerve dans les couloirs.', 'That memo on summer hours really lit the fuse: everyone is getting angry in the corridors.'],
          [1, {
            options: [
              'Surtout ne jette pas d’huile sur le feu en répondant à chaud ; moi aussi je suis pris entre deux feux avec les deux chefs.',
              'Surtout ne fais pas long feu dans le couloir ce matin.',
              'Oui, les collègues n’y ont vu que du feu malgré leur colère.',
            ],
            explain: b('Ne jette pas d’huile sur le feu + entre deux feux captures calm restraint under dual pressure.', '« Ne jette pas d’huile sur le feu » et « entre deux feux » traduisent la prudence.'),
          }],
          [0, 'Tu crois que le plan précédent va être repris ?', 'Do you think the previous plan will be brought back?'],
          [1, {
            options: [
              'Franchement, il avait déjà fait long feu dès février ; il faut proposer autre chose.',
              'Franchement, il n’y a vu que du feu depuis février.',
              'Oui, il a jeté des poudres sur le feu dès février.',
            ],
            explain: b('Avait déjà fait long feu accurately notes that the previous plan failed early on.', '« Avait déjà fait long feu » rappelle que l’ancien plan avait avorté.'),
          }],
        ],
      ),
    ],
    [
      b('Mettre le feu aux poudres = spark a crisis; jeter de l’huile sur le feu = worsen an existing conflict.', 'Mettre le feu aux poudres = déclencher ; jeter de l’huile sur le feu = envenimer.'),
      b('Faire long feu = fizzle out / fail (not last long!).', 'Faire long feu = avorter, échouer (contresens fréquent à éviter).'),
      b('N’y voir que du feu = suspect nothing; être entre deux feux = caught between two rival camps.', 'N’y voir que du feu = être dupé sans rien voir ; entre deux feux = pris entre deux camps.'),
    ],
    [
      ['mettre le feu aux poudres', b('to spark a crisis', 'déclencher brusquement un conflit')],
      ['jeter de l’huile sur le feu', b('to add fuel to the fire', 'aggraver une situation tendue')],
      ['faire long feu', b('to fizzle out / fail', 'tourner court, avorter')],
      ['n’y voir que du feu', b('to suspect nothing at all', 'ne pas voir la ruse')],
      ['être entre deux feux', b('to be caught in the crossfire', 'subir deux pressions contraires')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-elements-water-and-wind', 'ex2-elements-eau-et-vent'],
    b('Water & wind: plans washed away, smoke screens & grit', 'Eau et vent : projets avortés, esquives et ténacité'),
    b('Describe cancelled plans, evasive answers, empty talk, shifting trends and fierce persistence.', 'Parler de projets annulés, d’esquives habiles, de paroles creuses et d’opiniâtreté.'),
    [
      b('Contrast tomber à l’eau (fall through) with noyer le poisson (muddy the waters)', 'Distinguer tomber à l’eau (échouer) et noyer le poisson (esquiver par un flot de paroles)'),
      b('Express perseverance with contre vents et marées and empty chatter with brasser du vent', 'Opposer la persévérance (contre vents et marées) aux discours vides (brasser du vent)'),
      b('Anticipate change accurately with sentir le vent tourner', 'Percevoir un retournement de tendance avec sentir le vent tourner'),
    ],
    13,
    [
      card(
        b('Five water & wind metaphors', 'Cinq métaphores de l’eau et du vent'),
        b(
          'Water and wind capture collapse, evasion and resolve: **tomber à l’eau** (to fall through / be cancelled — a plan or trip), **noyer le poisson** (to muddy the waters / dodge a direct question by drowning the listener in irrelevant details), **brasser du vent** (to blow hot air / talk or bustle with zero substance), **sentir le vent tourner** (to sense the tide or mood turning against or toward something), and **contre vents et marées** (against all odds / through thick and thin).',
          'L’eau et le vent traduisent l’échec, l’esquive et la constance : **tomber à l’eau** (être annulé, échouer avant d’aboutir), **noyer le poisson** (esquiver une question précise en multipliant les digressions), **brasser du vent** (parler ou s’agiter sans résultat concret), **sentir le vent tourner** (pressentir un changement d’opinion ou de contexte) et **contre vents et marées** (malgré tous les obstacles).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['tomber à l’eau', b('to fall through / be called off', 'être annulé, ne pas se réaliser')],
              ['noyer le poisson', b('to evade a question with a flood of words', 'esquiver en embrouillant le propos')],
              ['brasser du vent', b('to talk hot air / achieve nothing', 's’agiter pour rien, parler dans le vide')],
              ['sentir le vent tourner', b('to feel the wind changing', 'deviner un revirement imminent')],
              ['contre vents et marées', b('against all odds / come hell or high water', 'malgré tous les obstacles')],
            ],
          },
          ex: [
            ['Faute de financement, notre projet de festival est tombé à l’eau.', 'For lack of funding, our festival project fell through.'],
            ['Ne cherche pas à noyer le poisson : dis-moi simplement où sont passés les justificatifs.', 'Do not try to muddy the waters: just tell me where the receipts went.'],
            ['Elle a défendu son association contre vents et marées pendant dix ans.', 'She defended her non-profit against all odds for ten years.'],
          ],
        },
      ),
      culture(
        b('Angling roots of « noyer le poisson »', 'L’art de la pêche derrière « noyer le poisson »'),
        b(
          'When an angler hooks a large fish, pulling straight out snaps the line—so the fisher tires it out by steering it back and forth underwater until it stops fighting (*noyer le poisson*). In French political debates and interviews, **noyer le poisson** accuses a speaker of deliberately exhausting the audience with technical jargon so they forget the real question!',
          'À la pêche, le pêcheur fatigue un gros poisson en le promenant sous l’eau jusqu’à ce qu’il cède : il « noie le poisson ». En politique ou en réunion, **noyer le poisson** dénonce quelqu’un qui étourdit son interlocuteur sous un flot de détails secondaires pour éviter de répondre franchement.',
        ),
      ),
      flash(
        b('Water & wind', 'Eau et vent'),
        [
          ['tomber à l’eau', b('to fall through / collapse', 'être annulé avant réalisation')],
          ['noyer le poisson', b('to evade with long-winded talk', 'esquiver en brouillant les pistes')],
          ['brasser du vent', b('to blow hot air / waste effort', 'parler ou agir sans effet')],
          ['sentir le vent tourner', b('to sense a shift in mood/odds', 'pressentir un retournement')],
          ['contre vents et marées', b('against all odds', 'avec ténacité malgré tout')],
        ],
      ),
      mc(
        P.best,
        [
          'noyer le poisson',
          'tomber à l’eau',
          'sentir le vent tourner',
          'garder les pieds sur terre',
        ],
        {
          fr: 'Le journaliste lui a posé une question simple sur les chiffres, mais le porte-parole a préféré ___ pendant cinq minutes.',
          explain: b('Dodging a direct numerical question with five minutes of fluff is noyer le poisson.', 'Esquiver une question précise par un long discours confus se dit noyer le poisson.'),
        },
      ),
      sort(
        b('Sort into Setback / empty words or Foresight / perseverance.', 'Classez : Échec / esquive ou Lucidié / persévérance.'),
        [b('Setback, evasion or hot air', 'Échec, esquive ou paroles creuses'), b('Foresight or perseverance', 'Lucidité ou ténacité')],
        [
          ['tomber à l’eau', 0],
          ['contre vents et marées', 1],
          ['noyer le poisson', 0],
          ['sentir le vent tourner', 1],
          ['brasser du vent', 0],
        ],
      ),
      gap(
        P.complete,
        'Quand nos partenaires ont ___ le vent tourner, la fusion a failli ___ à l’eau ; mais au lieu de ___ du vent en réunion, nous avons tenu bon ___ vents et marées.',
        [['senti'], ['tomber'], ['brasser'], ['contre']],
        {
          choices: [
            ['senti', 'noyé', 'mis'],
            ['tomber', 'noyer', 'jeter'],
            ['brasser', 'couper', 'faire'],
            ['contre', 'entre', 'sous'],
          ],
          explain: b('Sentir le vent tourner, tomber à l’eau, brasser du vent, and contre vents et marées fit the B2 narrative.', 'Sentir le vent tourner, tomber à l’eau, brasser du vent et contre vents et marées.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('He produces lots of meetings and slogans, yet nothing concrete gets done.', 'Il multiplie réunions et slogans, mais rien de concret n’en sort.'),
          b('He works outdoors installing wind turbines.', 'Il installe des éoliennes en plein air.'),
          b('He stays calm even during violent storms.', 'Il reste calme même dans les tempêtes.'),
          b('He immediately cancels every meeting on his calendar.', 'Il annule aussitôt toutes ses réunions.'),
        ],
        {
          fr: 'Ce nouveau consultant passe son temps à brasser du vent.',
          explain: b('Brasser du vent criticises loud activity or rhetoric with zero tangible outcome.', 'Brasser du vent dénonce une agitation ou un discours stérile.'),
        },
      ),
      ord(
        P.order,
        'Elle a maintenu ce théâtre indépendant contre vents et marées.',
        {
          tr: b('She kept this independent theatre going against all odds.', 'Elle a maintenu ce théâtre indépendant contre vents et marées.'),
          extra: ['poisson'],
          explain: b('Place the adverbial phrase contre vents et marées cleanly at the end.', 'La locution « contre vents et marées » clôt naturellement la phrase.'),
        },
      ),
      dlg(
        b('Reviewing a shaky project pitch', 'Debriefing après une présentation tendue'),
        b('Bastien and Nora discuss how an investor Q&A went.', 'Bastien et Nora commentent l’échange avec les investisseurs.'),
        [['Bastien', 'm'], ['Nora', 'f']],
        [
          [0, 'Tu as vu comme le directeur commercial a tenté de noyer le poisson sur les coûts de livraison ?', 'Did you see how the sales director tried to muddy the waters on delivery costs?'],
          [1, {
            options: [
              'Oui, mais les investisseurs ont vite compris qu’il brassait du vent et ils ont posé la vraie question.',
              'Oui, il était tellement clair que tout le monde est tombé à l’eau.',
              'Non, il a résisté contre vents et marées en donnant les vrais chiffres.',
            ],
            explain: b('Brasser du vent exposes empty talk that fails to convince sharp investors.', '« Qu’il brassait du vent » souligne que ses propos creux n’ont convaincu personne.'),
          }],
          [0, 'Tu crois que le partenariat va tomber à l’eau du coup ?', 'Do you think the partnership will fall through because of that?'],
          [1, {
            options: [
              'J’ai senti le vent tourner en fin de séance, mais si on envoie les vrais chiffres ce soir, on peut encore le sauver contre vents et marées.',
              'Oui, il suffit de noyer le poisson par courriel ce soir.',
              'Non, sentons le vent tomber à l’eau avant demain.',
            ],
            explain: b('Sentir le vent tourner (sense a shift) + contre vents et marées (fight through obstacles) makes a sharp B2 response.', '« Sentir le vent tourner » et « contre vents et marées » forment une réponse réaliste et combative.'),
          }],
        ],
      ),
    ],
    [
      b('Tomber à l’eau = fall through/be cancelled; noyer le poisson = evade a question with excess words.', 'Tomber à l’eau = être annulé ; noyer le poisson = esquiver en noyant sous les détails.'),
      b('Brasser du vent = talk/bustle with no concrete result; sentir le vent tourner = sense a shift.', 'Brasser du vent = s’agiter pour rien ; sentir le vent tourner = pressentir un revirement.'),
      b('Contre vents et marées (plural vents, marées!) = against all odds.', 'Contre vents et marées (toujours au pluriel) = malgré tous les obstacles.'),
    ],
    [
      ['tomber à l’eau', b('to fall through', 'ne pas aboutir, être annulé')],
      ['noyer le poisson', b('to muddy the waters', 'esquiver par un flot de paroles')],
      ['brasser du vent', b('to blow hot air', 'parler ou agir sans effet concret')],
      ['sentir le vent tourner', b('to feel the wind changing', 'deviner un changement de tendance')],
      ['contre vents et marées', b('against all odds', 'en dépit de toutes les difficultés')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-elements-earth-and-roots', 'ex2-elements-terre-et-racines'],
    b('Earth & sky: staying grounded vs moving mountains', 'Terre et ciel : pieds sur terre, racines et coup d’avance'),
    b('Keep your feet on the ground, bring dreamers back to reality, move heaven and earth, beat rivals to the punch and put down roots.', 'Rester réaliste, ramener à la réalité, tout tenter, devancer un rival et s’implanter durablement.'),
    [
      b('Contrast garder les pieds sur terre (stay pragmatic) with revenir sur terre (snap back to reality)', 'Distinguer garder les pieds sur terre (rester lucide) et revenir sur terre (perdre ses illusions)'),
      b('Use remuer ciel et terre and couper l’herbe sous le pied à quelqu’un accurately with pronouns', 'Employer remuer ciel et terre et couper l’herbe sous le pied à quelqu’un avec les bons pronoms'),
      b('Write a cohesive B2 commentary weaving elemental metaphors into an argument or narrative', 'Rédiger un texte argumenté ou récit B2 intégrant des métaphores des quatre éléments'),
    ],
    13,
    [
      card(
        b('Five earth, grass & sky expressions', 'Cinq expressions de terre et d’ancrage'),
        b(
          'Earth imagery contrasts realism with extraordinary effort: **garder les pieds sur terre** (to keep one’s feet on the ground / stay realistic), **revenir sur terre** (to come back down to earth after wild hopes), **remuer ciel et terre** (to move heaven and earth / leave no stone unturned), **couper l’herbe sous le pied à quelqu’un** (to cut the grass under someone’s feet — beat someone to an opportunity or undercut their plan), and **prendre racine** (to put down roots or, humorously, be stuck waiting forever).',
          'La terre exprime le réalisme, l’acharnement ou la concurrence : **garder les pieds sur terre** (rester pragmatique malgré le succès), **revenir sur terre** (retrouver le sens des réalités après une illusion), **remuer ciel et terre** (déployer tous les efforts possibles), **couper l’herbe sous le pied à quelqu’un** (devancer quelqu’un au dernier moment, le priver d’un avantage) et **prendre racine** (s’implanter durablement — ou attendre interminablement !).',
        ),
        {
          ex: [
            ['Même après son prix littéraire, elle a su garder les pieds sur terre.', 'Even after her literary prize, she managed to keep her feet on the ground.'],
            ['Nous avons remué ciel et terre pour retrouver ce manuscrit avant l’exposition.', 'We moved heaven and earth to track down that manuscript before the exhibition.'],
            ['En publiant l’étude deux jours avant nous, le laboratoire concurrent nous a coupé l’herbe sous le pied.', 'By publishing the study two days before us, the rival lab beat us to the punch.'],
          ],
        },
      ),
      tip(
        b('Pronouns in « couper l’herbe sous le pied à… » & double sense of « prendre racine »', 'Pronoms et double sens de « prendre racine »'),
        b(
          'Remember that the person beaten to the punch takes **à** (or an indirect object pronoun **me / te / lui / nous / vous / leur**): *Il **lui** a coupé l’herbe sous le pied* (never *le*). Meanwhile, **prendre racine** has two B2 uses: sincere (*Cette tradition a pris racine en Bretagne*) and playful exaggeration for waiting too long (*Dépêche-toi, je vais prendre racine devant la gare !*).',
          'Avec **couper l’herbe sous le pied à quelqu’un**, la personne devancée devient pronom indirect (**lui / leur / nous**) : *On **nous** a coupé l’herbe sous le pied*. Quant à **prendre racine**, il signifie soit s’enraciner durablement, soit patienter si longtemps qu’on croit pousser sur place (*On va prendre racine ici !*).',
        ),
      ),
      flash(
        b('Earth & grounding', 'Terre et ancrage'),
        [
          ['garder les pieds sur terre', b('to stay grounded / pragmatic', 'conserver son sens des réalités')],
          ['revenir sur terre', b('to come down to earth', 'quitter ses illusions')],
          ['remuer ciel et terre', b('to move heaven and earth', 'tout tenter sans relâche')],
          ['couper l’herbe sous le pied à', b('to beat someone to the punch', 'devancer ou priver d’un avantage')],
          ['prendre racine', b('to put down roots / wait forever', 's’implanter — ou attendre sans fin')],
        ],
      ),
      mc(
        P.best,
        [
          'leur a coupé l’herbe sous le pied',
          'les a gardés les pieds sur terre',
          'a pris racine chez eux',
          'est revenu sur terre avec eux',
        ],
        {
          fr: 'Deux entreprises négociaient l’achat de l’immeuble depuis un mois, mais un troisième acheteur ___ en signant dès vendredi.',
          explain: b('Stepping in to snatch an opportunity from someone uses couper l’herbe sous le pied + indirect pronoun leur.', 'Devancer quelqu’un sur un projet demande le pronom indirect leur : leur a coupé l’herbe sous le pied.'),
        },
      ),
      pairs(
        P.match,
        [
          ['garder les pieds sur terre', b('to stay sensible and realistic', 'rester lucide et modeste')],
          ['revenir sur terre', b('to face reality after illusions', 'retrouver le réel')],
          ['remuer ciel et terre', b('to try every possible avenue', 'mobiliser tous les moyens')],
          ['couper l’herbe sous le pied à qqn', b('to steal someone’s thunder / beat them to it', 'devancer quelqu’un')],
          ['prendre racine', b('to settle deeply — or wait endlessly', 's’installer — ou attendre trop longtemps')],
        ],
      ),
      gap(
        P.complete,
        'J’ai remué ___ et terre pour décrocher ce contrat, mais un concurrent ___ a coupé l’herbe sous le ___. Il faut bien revenir sur ___ et garder les pieds sur ___ !',
        [['ciel'], ['nous', 'm’'], ['pied'], ['terre'], ['terre']],
        {
          choices: [
            ['ciel', 'mer', 'feu'],
            ['nous', 'les', 'eux'],
            ['pied', 'sol', 'vent'],
            ['terre', 'eau', 'poudre'],
            ['terre', 'feu', 'mer'],
          ],
          explain: b('Remuer ciel et terre, nous a coupé l’herbe sous le pied (indirect pronoun nous), revenir sur terre, garder les pieds sur terre.', 'Remuer ciel et terre, pronom indirect nous devant couper l’herbe sous le pied, revenir sur terre et garder les pieds sur terre.'),
        },
      ),
      dlg(
        b('Waiting for a late colleague outside a café', 'Devant un café après une grosse semaine'),
        b('Maëlle arrives ten minutes late to meet Olivier.', 'Maëlle retrouve Olivier devant le café après une semaine intense.'),
        [['Olivier', 'm'], ['Maëlle', 'f']],
        [
          [0, 'Enfin te voilà ! J’allais finir par prendre racine sur ce trottoir !', 'There you are at last! I was about to take root on this pavement!'],
          [1, {
            options: [
              'Désolée ! J’ai remué ciel et terre pour boucler le dossier avant qu’un autre cabinet ne nous coupe l’herbe sous le pied.',
              'Désolée ! Je suis revenue sur terre pour jeter de l’huile sur le trottoir.',
              'Pardon, mais tu devrais garder les racines sur terre cinq minutes.',
            ],
            explain: b('Remuer ciel et terre + couper l’herbe sous le pied explains the urgent scramble naturally.', '« Remué ciel et terre » et « coupe l’herbe sous le pied » justifient son retard.'),
          }],
          [0, 'Et la fondatrice croit toujours qu’on va doubler le chiffre d’affaires dès juillet ?', 'And does the founder still think we will double revenue as early as July?'],
          [1, {
            options: [
              'Elle finira par revenir sur terre : en attendant, à nous de garder les pieds sur terre et de consolider la clientèle.',
              'Oui, elle a mis le feu aux racines pour rester sur terre.',
              'Non, elle a coupé l’herbe sous les pieds de juillet.',
            ],
            explain: b('Contrasting revenir sur terre (dropping unrealistic expectations) with garder les pieds sur terre (staying pragmatic) shows B2 nuance.', 'Opposer « revenir sur terre » et « garder les pieds sur terre » montre une belle nuance B2.'),
          }],
        ],
      ),
      write(
        b('Write a B2 project post-mortem or opinion column', 'Rédiger un billet d’analyse B2'),
        b('Write a structured paragraph or editorial note (85–130 words) analysing why an ambitious project either collapsed or succeeded through perseverance. Use at least four elemental metaphors from the course (such as mettre le feu aux poudres, faire long feu, tomber à l’eau, brasser du vent, contre vents et marées, garder les pieds sur terre, remuer ciel et terre, couper l’herbe sous le pied).', 'Rédigez un paragraphe argumenté ou billet d’analyse (85–130 mots) expliquant l’échec ou la réussite d’un projet ambitieux. Utilisez avec précision au moins quatre métaphores des quatre éléments vues dans le cours.'),
        85,
        130,
        [
          b('Analyse causes or obstacles using fire/water/wind idioms accurately', 'Analyser un déclencheur ou obstacle (mettre le feu aux poudres, tomber à l’eau, faire long feu, brasser du vent…)'),
          b('Include a contrast of realism or perseverance (garder les pieds sur terre, contre vents et marées, remuer ciel et terre)', 'Intégrer une nuance de réalisme ou de ténacité (garder les pieds sur terre, contre vents et marées…)'),
          b('Maintain coherent B2 connectors and accurate idiom syntax', 'Assurer des connecteurs B2 fluides et une syntaxe exacte des locutions'),
        ],
        'Beaucoup pensaient que notre coopérative de quartier allait faire long feu face aux grandes enseignes. Il est vrai qu’au printemps, la hausse soudaine du loyer a failli mettre le feu aux poudres et faire tomber tout le projet à l’eau. Plutôt que de brasser du vent dans des réunions interminables ou de couper l’herbe sous le pied à nos partenaires, l’équipe a su garder les pieds sur terre et remuer ciel et terre pour trouver un local municipal. Grâce à cette solidarité maintenue contre vents et marées, notre librairie fête aujourd’hui son premier anniversaire.',
      ),
    ],
    [
      b('Garder les pieds sur terre = stay pragmatic; revenir sur terre = lose illusions and face reality.', 'Garder les pieds sur terre = rester lucide ; revenir sur terre = abandonner ses illusions.'),
      b('Remuer ciel et terre = spare no effort; couper l’herbe sous le pied à qqn = beat someone to an opportunity.', 'Remuer ciel et terre = tout tenter ; couper l’herbe sous le pied à qqn = devancer quelqu’un.'),
      b('Prendre racine = settle deeply or (colloquially) wait endlessly in one spot.', 'Prendre racine = s’enraciner ou (familier) attendre interminablement.'),
    ],
    [
      ['garder les pieds sur terre', b('to stay grounded', 'rester pragmatique et réaliste')],
      ['revenir sur terre', b('to come back to reality', 'retrouver le sens des réalités')],
      ['remuer ciel et terre', b('to move heaven and earth', 'déployer tous les efforts possibles')],
      ['couper l’herbe sous le pied à', b('to beat someone to the punch', 'devancer quelqu’un au bon moment')],
      ['prendre racine', b('to take root / wait forever', 's’implanter ou patienter sans fin')],
    ],
  ),
];

export default lessons;

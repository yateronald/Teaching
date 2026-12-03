import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master lively B1 persuasion on leisure topics in TEF Expression Orale Section B: outdoor festivals, weekend day trips, and beginner sports. You will turn classic friend excuses ("I am exhausted", "it is too far", "I am terrible at sports", "too cold") into enthusiastic shared weekend plans using warm informal French.',
    'Maîtrisez la persuasion vivante au niveau B1 sur les loisirs en section B du TEF : festivals en plein air, escapades du week-end et sport débutant. Vous transformerez les excuses classiques (« je suis crevé », « c’est trop loin », « je suis nul en sport ») en projets de sortie enthousiastes en tutoiement naturel.',
  ),
  outcomes: [
    b('Reframe post-work tiredness and fear of crowds into relaxed, low-effort festival outings', 'Transformer la fatigue de fin de semaine et la peur de la foule en soirée festival détendue'),
    b('Defuse "too far" and transport excuses on weekend day trips with upbeat spoken French', 'Lever les excuses de distance et de trajet grâce à un français oral vivant et complice'),
    b('Reassure non-sporty friends around equipment, safety, and beginner pace without pressure', 'Rassurer un ami peu sportif sur l’équipement prêté, les moniteurs et l’allure débutant'),
    b('Apply Acknowledge-Reframe-Resolve smoothly across stacked weather, gear, and timing doubts', 'Enchaîner Reconnaître-Recadrer-Résoudre face aux excuses météo, d’horaire et de budget'),
  ],
};

const DOC_FESTIVAL_SONS: Doc = {
  look: 'ad',
  title: b('Annonce : Festival Les Beaux Soirs Lyon', 'Annonce : Festival Les Beaux Soirs Lyon'),
  text: 'FESTIVAL LES BEAUX SOIRS LYON\nConcerts gratuits en plein air au Parc de la Tête d’Or vendredi et samedi dès 17 h 30\nGrande pelouse calme en retrait de la scène, stands de cuisine locale\nAccès direct en métro à cinq minutes à pied.',
};

const DOC_ESCAPADE_LAC: Doc = {
  look: 'page',
  title: b('Page web : Escapade Nature Lac Saint-Joseph Québec', 'Page web : Escapade Nature Lac Saint-Joseph Québec'),
  text: 'ESCAPADE NATURE LAC SAINT-JOSEPH\nNavette directe aller-retour depuis le centre-ville de Québec le dimanche à 9 h\nSentier plat en forêt, baignade surveillée et aire de pique-nique au bord de l’eau\nTarif spécial : 18 $ transport aller-retour inclus.',
};

const DOC_ESCALADE_DECOUVERTE: Doc = {
  look: 'notice',
  title: b('Affiche : Club Grimpe & Plein Air Montréal', 'Affiche : Club Grimpe & Plein Air Montréal'),
  text: 'CLUB GRIMPE & PLEIN AIR MONTRÉAL\nInitiation escalade en salle ou balade en kayak calme pour grands débutants\nMatériel complet prêté sur place et moniteurs diplômés\nSéance d’essai de deux heures à 16 $ seulement.',
};

const DOC_FESTIVAL_HIVER: Doc = {
  look: 'ad',
  title: b('Annonce : Nuits d’Hiver & Lanternes Québec', 'Annonce : Nuits d’Hiver & Lanternes Québec'),
  text: 'NUITS D’HIVER & LANTERNES QUÉBEC\nParcours lumineux gratuit en bord de fleuve de 17 h à 21 h\nBraseros pour se réchauffer, spectacles courts de vingt minutes et chocolat chaud offert si vous apportez votre tasse\nAmbiance féerique au cœur de la ville.',
};

const DOC_EXAM_RANDO_VELO: Doc = {
  look: 'notice',
  title: b('Annonce type TEF : Dimanche Roues & Nature Nantes', 'Annonce type TEF : Dimanche Roues & Nature Nantes'),
  text: 'DIMANCHE ROUES & NATURE NANTES\nBoucle vélo facile de quinze kilomètres sur piste plate le long de la Loire\nPauses gourmandes incluses et prêt gratuit du casque et du gilet\nOption vélo à assistance électrique pour 12 € - Départ à 10 h 30, retour vers 15 h.',
};

const C = 'tef26-eob-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-02-l1-festivals-fatigue-crowds', 'tef26-eob-02-l1-festivals-fatigue-et-foule'],
    b('Festivals: turning fatigue & crowds into easy fun', 'Festivals : transformer fatigue et foule en détente'),
    b('Convince an exhausted friend to come to an outdoor music festival by reframing relaxation and crowd space.', 'Motiver un ami épuisé à sortir à un festival en plein air en valorisant calme, pelouse et liberté.'),
    [
      b('Counter "I am exhausted" without telling your friend to "make an effort"', 'Répondre à « je suis crevé » sans culpabiliser ni forcer son ami'),
      b('Use relaxed B1 leisure expressions (s’aérer la tête, on se pose, rentrer quand on veut)', 'Employer des expressions vivantes de loisirs (se vider la tête, se poser sur l’herbe)'),
      b('Highlight practical comfort details (quiet lawn, early start, metro access) from a festival flyer', 'Mobiliser les atouts de confort d’une affiche (pelouse calme, horaire tôt, métro direct)'),
    ],
    12,
    [
      exam(
        b('Why Leisure Prompts Test Warmth & Spoken Energy', 'Pourquoi les sujets de loisirs évaluent l’énergie et la chaleur'),
        b(
          'Festivals, weekend excursions, and beginner sports appear constantly in **TEF Section B**. The examiner almost always starts with *"I am too tired"* or *"It is too crowded"*. At B1, **never argue aggressively** (*« Tu restes toujours enfermé ! »*). Instead, sell **effortless relaxation** (*« justement ça va nous vider la tête sans effort »*) and **complete freedom** (*« on reste une heure si tu veux »*).',
          'Festivals, sorties nature et sport débutant reviennent très souvent en **section B**. L’examinateur commence presque toujours par *« Je suis trop fatigué »* ou *« Il y a trop de monde »*. Au lieu de critiquer (*« Tu ne sors jamais ! »*), vendez la **détente sans effort** et la **liberté totale de partir tôt**.',
        ),
      ),
      card(
        b('Turning "I am exhausted" into a festival win', 'Répondre à « je suis crevé » avec chaleur'),
        b(
          'Show your friend that the festival actually **gives energy back** instead of draining it:',
          'Montrez que le festival **repose l’esprit** bien mieux qu’une soirée devant un écran :',
        ),
        {
          ex: [
            ['Justement, après une semaine de bureau, s’allonger sur l’herbe avec un bon concert va te faire un bien fou !', b('Precisely, after a week at the office, lying on the grass with great music will do you a world of good!', 'Recadre la fatigue mentale par le grand air et la détente.')],
            ['On ne reste pas debout au milieu de la foule : il y a une grande pelouse calme un peu en retrait.', b('We do not stand in the middle of the crowd: there is a large quiet lawn slightly set back.', 'Utilise un détail précis du flyer contre la peur du bruit.')],
            ['Et comme c’est à cinq minutes du métro, on part dès dix-sept heures trente et on rentre quand on veut.', b('And since it is five minutes from the metro, we go around five thirty and head home whenever we want.', 'Rassure sur la facilité du retour sans se coucher tard.')],
          ],
        },
      ),
      flash(
        b('Lively informal B1 festival vocabulary', 'Expressions vivantes pour motiver sur un festival'),
        [
          ['je suis crevé(e)', b('I am wiped out / exhausted (informal)', 'très fatigué après la semaine de travail')],
          ['se vider la tête', b('to clear one’s mind', 'oublier le stress et le travail grâce à une sortie')],
          ['ça va te faire un bien fou', b('it will do you a world of good', 'formule chaleureuse pour montrer le plaisir d’une sortie')],
          ['on se pose sur la pelouse', b('we chill / sit comfortably on the grass', 's’installer tranquillement sans rester debout')],
          ['manger un morceau', b('to grab a bite to eat', 'dîner simplement aux stands sur place')],
          ['on rentre dès qu’on veut', b('we head back whenever we want', 'rassure sur l’absence d’horaire fixe tardif')],
        ],
      ),
      doc(
        DOC_FESTIVAL_SONS,
        b('Your friend says: "I hate standing squished in noisy crowds after work." Which 2 flyer facts solve this best?', 'Votre ami dit : « Je déteste être serré dans la foule après le boulot. » Quels deux atouts de l’affiche répondent le mieux ?'),
        [
          b('The large quiet lawn set back from the stage and the easy early start at 5:30 p.m. near the metro', 'La grande pelouse calme en retrait de la scène et le début dès dix-sept heures trente près du métro'),
          b('That the festival happens in Lyon during summer every Friday', 'Que le festival a lieu à Lyon les vendredis et samedis'),
          b('That admission is free and there are music concerts outdoors', 'Que l’entrée est gratuite avec des concerts en plein air'),
          b('That you must stay standing near the speakers until midnight', 'Qu’il faut rester debout près des enceintes jusqu’à minuit'),
        ],
        {
          timer: 35,
          explain: b('Quiet set-back lawn solves crowd crush; 5:30 p.m. start + 5-min metro walk makes an early, effortless exit super easy.', 'La pelouse en retrait évite la cohue, et l’accès métro dès dix-sept heures trente facilite un retour tôt sans fatigue.'),
        },
      ),
      hear(
        'Écoute, les concerts gratuits c’est sympa, mais vendredi soir j’ai vraiment la flemme de cuisiner puis de traverser toute la ville en bus.',
        b('What two obstacles does your friend mention here?', 'Quels deux obstacles votre ami mentionne-t-il ici ?'),
        [
          b('He feels too lazy to cook first and dreads a long cross-town bus ride', 'Il n’a pas envie de préparer à manger ni de faire un long trajet en bus'),
          b('He thinks festival food costs too much and dislikes the metro', 'Il trouve les stands chers et n’aime pas prendre le métro'),
          b('He works late on Saturday evenings and dislikes park lawns', 'Il travaille tard le samedi soir et n’aime pas les parcs'),
          b('He wants to cook dinner at home for ten friends before going out', 'Il veut cuisiner pour dix amis avant de sortir'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('« Avoir la flemme de cuisiner » (cooking effort -> solved by food stalls!) + « traverser toute la ville en bus » (transit -> solved by direct metro!).', 'La flemme de cuisiner est réglée par les stands sur place, et le long trajet en bus par l’accès direct en métro.'),
        },
      ),
      mc(
        P.best,
        [
          b('Justement, tu n’as rien à cuisiner ! Il y a plein de stands de cuisine locale sur place et le métro te dépose à cinq minutes du parc.', 'Justement, tu n’as rien à cuisiner ! Il y a plein de stands de cuisine locale sur place et le métro te dépose à cinq minutes du parc.'),
          b('C’est dommage que tu aies toujours la flemme de sortir le vendredi soir avec tes amis.', 'C’est dommage que tu aies toujours la flemme de sortir le vendredi soir avec tes amis.'),
          b('D’après l’annonce, il y a des concerts gratuits au Parc de la Tête d’Or dès dix-sept heures trente.', 'D’après l’annonce, il y a des concerts gratuits au Parc de la Tête d’Or dès dix-sept heures trente.'),
          b('Bon, prépare d’abord tes pâtes chez toi et rejoins-moi vers vingt-deux heures en bus.', 'Bon, prépare d’abord tes pâtes chez toi et rejoins-moi vers vingt-deux heures en bus.'),
        ],
        {
          fr: 'Quelle réponse lève à la fois la flemme de cuisiner et la peur du trajet en bus ?',
          explain: b('Addresses both excuses directly using flyer perks (local food stands = zero cooking, direct metro = no long bus!).', 'Répond exactement aux deux freins : stands sur place pour ne pas cuisiner et métro direct pour éviter le bus.'),
        },
      ),
      pairs(
        P.match,
        [
          ['avoir la flemme de', b('to not feel up to / feel too lazy to', 'manquer d’envie ou d’énergie pour faire un effort')],
          ['en retrait de la scène', b('set back away from the stage', 'plus loin du bruit et de la foule compacte')],
          ['se vider la tête', b('to clear one’s head / unwind', 'oublier les soucis de la semaine')],
          ['accès direct en métro', b('direct metro access', 'trajet rapide sans changement de ligne')],
          ['ça va te faire un bien fou', b('it will do you so much good', 'cela va vraiment te détendre et te recharger')],
        ],
      ),
      gap(
        P.completeText,
        'Je ___ que tu sois crevé ce soir, mais ___ on n’est pas obligés de rester debout : on se ___ tranquilles sur la pelouse avec un bon plat !',
        [['comprends'], ['justement'], ['pose']],
        {
          choices: [
            ['comprends', 'refuse', 'courir'],
            ['justement', 'jamais', 'rarement'],
            ['pose', 'fatigue', 'perd'],
          ],
          explain: b('Warm B1 response: « Je comprends que tu sois crevé » + « mais justement » + casual « on se pose tranquilles ».', 'Tournure orale chaleureuse : « Je comprends que tu sois crevé », « mais justement » et « on se pose ». '),
        },
      ),
      ord(
        P.order,
        'On se pose tranquilles sur la pelouse et on rentre tôt !',
        {
          tr: b('We chill calmly on the lawn and head back early!', 'On se pose tranquilles sur la pelouse et on rentre tôt !'),
          extra: ['jamais'],
          explain: b('Casual shared action « On se pose tranquilles sur la pelouse » + easy return promise « et on rentre tôt ! ».', 'Proposition détendue rassurant à la fois sur le confort et sur l’heure de retour.'),
        },
      ),
      conj(
        'se poser',
        b('Present & near future (relaxing casually with a friend)', 'Présent (s’installer au calme entre amis)'),
        [
          ['je me', 'pose'],
          ['tu te', 'poses'],
          ['on se', 'pose'],
          ['nous nous', 'posons'],
          ['vous vous', 'posez'],
        ],
        {
          given: [0, 3],
          explain: b('Reflexive -er verb « se poser » means to chill/sit down comfortably; always keep the reflexive pronoun matching the subject.', 'Verbe pronominal familier très utile : « on se pose au soleil / sur l’herbe ». '),
        },
      ),
      say(
        'Je comprends que tu sois crevé après ta semaine, mais justement on se pose au calme sur l’herbe et on rentre dès qu’on veut.',
        b('I understand you are exhausted after your week, but precisely we will relax quietly on the grass and head back whenever we want.', 'Je comprends que tu sois crevé après ta semaine, mais justement on se pose au calme sur l’herbe et on rentre dès qu’on veut.'),
        { tip: b('Keep a warm, soothing tone so the outing sounds genuinely restful rather than tiring.', 'Adoptez un ton apaisant et complice pour montrer que la soirée sera reposante.') },
      ),
    ],
    [
      b('Reframe tired evenings as effortless rest: fresh air, sitting on grass, eating on site, early return.', 'Présentez la sortie comme un vrai repos : grand air, pelouse calme, repas déjà prêt et retour libre.'),
      b('Use lively spoken idioms (« avoir la flemme », « se poser », « se vider la tête ») naturally in tu.', 'Glissez des tournures orales vivantes (« se vider la tête », « se poser ») adaptées à un ami.'),
      b('Always pull specific comfort facts from the flyer (quiet area, direct metro) to dissolve crowd and commute fears.', 'Appuyez-vous sur les détails de confort du document (pelouse en retrait, métro direct).'),
    ],
    [
      ['crevé(e) (fam.)', b('exhausted / wiped out', 'très fatigué en langage familier amical')],
      ['la flemme (fam.)', b('laziness / lack of energy to act', 'manque de motivation pour faire un effort')],
      ['se poser (fam.)', b('to chill / settle comfortably', 's’asseoir tranquillement pour se détendre')],
      ['en plein air', b('outdoors / open-air', 'à l’extérieur, dans un parc ou sur une place')],
      ['en retrait', b('set back / off to the side', 'un peu à l’écart du bruit principal')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-02-l2-day-trips-distance-register', 'tef26-eob-02-l2-voyages-distance-et-ton-naturel'],
    b('Weekend trips: beating "too far" & stiff-French traps', 'Excursions : lever l’excuse de la distance sans ton figé'),
    b('Persuade a hesitant friend on a weekend lake trip by reframing commute time and avoiding overly stiff textbook phrasing.', 'Convaincre sur une excursion d’un jour malgré la distance en évitant le français scolaire figé.'),
    [
      b('Spot stiff textbook French vs lively conversational friend French on weekend trip pitches', 'Remplacer les tournures écrites trop rigides par un français oral chaleureux et spontané'),
      b('Turn travel distance ("c’est trop loin") into part of the fun (scenic direct shuttle, zero driving stress)', 'Recadrer la distance en plaisir (navette directe sans conduire, pause du dimanche)'),
      b('Sort friend arguments by theme: Transit Ease, Effort Level, and Great Value', 'Classer les arguments d’excursion : trajet facile, niveau accessible et budget malin'),
    ],
    12,
    [
      trap(
        b('Sounding Like a Brochure Instead of a Real Friend', 'Le piège du ton administratif ou publicitaire entre amis'),
        b(
          'When pitching a day trip or excursion, many B1 candidates accidentally copy formal brochure style (*« Ce trajet confortable nous offrira un dépaysement optimal »* or *« Cela favorisera notre bien-être »*). Real friends say: **« On monte dans la navette et on n’a même pas à conduire ! »** Keep **tu**, **on**, **short lively clauses**, and **concrete images**.',
          'Quand on propose une excursion, beaucoup de candidats imitent sans vouloir le style des brochures (*« Cette navette offre un dépaysement optimal et favorise le bien-être »*). Entre amis, dites plutôt : **« On grimpe dans la navette et on n’a même pas à conduire ! »** Gardez **tu**, **on** et des **images vivantes**.',
        ),
      ),
      tip(
        b('How to Answer "It Is Too Far & Too Early on Sunday"', 'Répondre à « c’est trop loin et trop tôt dimanche »'),
        b(
          'Never deny the travel time; turn the journey itself into **zero-stress comfort** and highlight the **all-inclusive value**:',
          'Ne niez pas le trajet ; transformez le déplacement en **confort sans effort** et valorisez le **tout compris** :',
        ),
        {
          ex: [
            ['C’est vrai qu’en voiture ce serait pénible, mais là une navette directe nous prend au centre-ville : on papote tranquilles pendant le trajet !', b('True, driving would be annoying, but here a direct shuttle picks us up downtown: we just chat peacefully on the way!', 'Transforme la route en moment complice sans conduire.')],
            ['Et le sentier est tout plat au bord de l’eau, donc aucune grosse rando fatigante à prévoir.', b('And the trail is completely flat by the water, so no big exhausting hike ahead.', 'Rassure un ami qui associe nature à effort physique.')],
            ['Franchement, dix-huit dollars tout compris avec le transport, c’est moins cher qu’un brunch en ville !', b('Honestly, eighteen dollars all-in with transport is cheaper than a brunch downtown!', 'Compare au coût banal d’un dimanche en ville.')],
          ],
        },
      ),
      flash(
        b('Natural B1 weekend-trip expressions', 'Expressions vivantes pour une escapade d’un jour'),
        [
          ['changer d’air', b('to get a change of scenery', 'sortir de la ville pour respirer un peu')],
          ['on n’a même pas à conduire', b('we do not even have to drive', 'atout majeur d’une navette ou d’un train')],
          ['un sentier tout plat', b('a completely flat trail', 'balade facile sans côte ni difficulté')],
          ['ça coûte moins cher qu’un…', b('it costs less than a…', 'comparaison concrète pour prouver le bon plan')],
          ['on profite à fond', b('we make the most of it', 'expression enthousiaste pour motiver sur le week-end')],
          ['ça te ferait du bien de…', b('it would do you good to…', 'suggestion douce au conditionnel')],
        ],
      ),
      doc(
        DOC_ESCAPADE_LAC,
        b('Using the Lac Saint-Joseph page, which pitch sounds like a REAL supportive friend rather than a travel brochure?', 'D’après la page Lac Saint-Joseph, quelle phrase sonne comme un vrai ami plutôt que comme un dépliant ?'),
        [
          b('Écoute, pour dix-huit dollars transport inclus, la navette nous dépose directement au bord du lac : zéro voiture, sentier tout plat et pique-nique au soleil !', 'Écoute, pour dix-huit dollars transport inclus, la navette nous dépose directement au bord du lac : zéro voiture, sentier tout plat et pique-nique au soleil !'),
          b('Ce séjour touristique garantit une excursion pédestre dans la forêt du Lac Saint-Joseph moyennant dix-huit dollars canadiens.', 'Ce séjour touristique garantit une excursion pédestre dans la forêt du Lac Saint-Joseph moyennant dix-huit dollars canadiens.'),
          b('Il faut absolument que vous preniez la navette dimanche à neuf heures pour profiter de la baignade surveillée.', 'Il faut absolument que vous preniez la navette dimanche à neuf heures pour profiter de la baignade surveillée.'),
          b('Si tu n’aimes pas marcher des heures en montagne, ne viens surtout pas à cette sortie nature.', 'Si tu n’aimes pas marcher des heures en montagne, ne viens surtout pas à cette sortie nature.'),
        ],
        {
          timer: 35,
          explain: b('Conversational markers (« Écoute », « zéro voiture »), lively imagery (« pique-nique au soleil »), and accurate easy-trail benefit!', 'Ton oral vivant (« Écoute », « zéro voiture ») et argument exact sur le sentier plat et le coût imbattable.'),
        },
      ),
      hear(
        'Dix-huit dollars ce n’est rien, mais neuf heures du matin le dimanche… Moi le dimanche j’aime traîner au lit et prendre mon café tranquille !',
        b('How should you answer your friend’s "9 a.m. is too early on Sunday" excuse?', 'Comment répondre à l’excuse « neuf heures du matin le dimanche, c’est trop tôt » ?'),
        [
          b('Je comprends totalement ! On prend justement deux grands cafés à emporter et on finit notre nuit tranquillement dans la navette !', 'Je comprends totalement ! On prend justement deux grands cafés à emporter et on finit notre nuit tranquillement dans la navette !'),
          b('Dormir jusqu’à onze heures gâche toute ta journée, il faut se lever tôt le dimanche.', 'Dormir jusqu’à onze heures gâche toute ta journée, il faut se lever tôt le dimanche.'),
          b('D’accord, alors on prendra un taxi à midi qui va nous coûter quatre-vingts dollars.', 'D’accord, alors on prendra un taxi à midi qui va nous coûter quatre-vingts dollars.'),
          b('D’après le site web, la navette part du centre-ville de Québec à neuf heures exactement.', 'D’après le site web, la navette part du centre-ville de Québec à neuf heures exactement.'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Playfully blends coffee + resting in the shuttle so 9 a.m. feels cozy rather than strict!', 'Dédramatise le réveil avec humour grâce au café à emporter et au trajet passif en navette.'),
        },
      ),
      mc(
        P.best,
        [
          b('Et puis ce n’est pas une grosse randonnée sportive : le chemin est tout plat, on marche à notre rythme avec des pauses au bord de l’eau.', 'Et puis ce n’est pas une grosse randonnée sportive : le chemin est tout plat, on marche à notre rythme avec des pauses au bord de l’eau.'),
          b('Vous devez savoir que le parcours forestier se pratique dans un cadre naturel exceptionnel.', 'Vous devez savoir que le parcours forestier se pratique dans un cadre naturel exceptionnel.'),
          b('De toute façon si tu es fatigué après dix minutes, tu n’as qu’à m’attendre sur le banc.', 'De toute façon si tu es fatigué après dix minutes, tu n’as qu’à m’attendre sur le banc.'),
          b('Le lac est très loin du centre-ville mais ça vaut la peine d’aller là-bas une fois.', 'Le lac est très loin du centre-ville mais ça vaut la peine d’aller là-bas une fois.'),
        ],
        {
          fr: 'Quelle réplique rassure chaleureusement un ami qui craint une marche trop fatigante ?',
          explain: b('Uses exact ad benefit (« sentier plat ») + relaxed pacing (« à notre rythme ») in natural tu.', 'Met en avant le chemin tout plat et la liberté de marcher à son rythme sans jugement.'),
        },
      ),
      sort(
        b('Sort each point into Transit Convenience, Physical Ease, or Smart Budget Value.', 'Classez chaque atout : Facilité du trajet, Confort physique ou Bon plan budget.'),
        [b('Transit convenience', 'Facilité du trajet'), b('Physical ease', 'Confort physique'), b('Smart budget value', 'Bon plan budget')],
        [
          ['Navette directe au centre-ville sans conduire', 0],
          ['Sentier tout plat et baignade calme', 1],
          ['Dix-huit dollars tout compris aller-retour', 2],
          ['Moins cher qu’une sortie restaurant en ville', 2],
          ['On dort ou on discute pendant la route', 0],
          ['On avance à notre rythme avec pauses pique-nique', 1],
        ],
      ),
      gap(
        P.completeText,
        'En plus, avec la navette directe, on n’a même pas à ___ ! Et ça fait du bien de ___ d’air à deux pas de la ville sur un sentier tout ___ .',
        [['conduire'], ['changer'], ['plat']],
        {
          choices: [
            ['conduire', 'cuisiner', 'dormir'],
            ['changer', 'garder', 'louer'],
            ['plat', 'cher', 'tard'],
          ],
          explain: b('Natural spoken phrases: « pas à conduire », « changer d’air », and « un sentier tout plat ».', 'Tournures exactes : « pas à conduire », « changer d’air » et « un sentier tout plat ». '),
        },
      ),
      ord(
        P.order,
        'Avec la navette directe , on n’a même pas à conduire !',
        {
          tr: b('With the direct shuttle, we do not even have to drive!', 'Avec la navette directe, on n’a même pas à conduire !'),
          extra: ['vous'],
          explain: b('Benefit opener « Avec la navette directe , » + emphatic ease « on n’a même pas à conduire ! ».', 'Met l’accent sur le zéro stress du transport en tutoiement amical.'),
        },
      ),
      conj(
        'prendre',
        b('Present & future (catching a shuttle or coffee together)', 'Présent et futur proche/simple (prendre la navette ou un café)'),
        [
          ['je', 'prends'],
          ['tu', 'prends'],
          ['on', 'prendra'],
          ['nous', 'prenons'],
          ['ils', 'prennent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch stem changes: singular keeps -d- (« je/tu prends »), 3rd plural doubles -n- (« prennent »), and future drops final -e (« on prendra »).', 'Garde le d au singulier (« prends »), double n à « prennent », et radical « prendr- » au futur.'),
        },
      ),
      say(
        'Je comprends que neuf heures te paraisse tôt dimanche, mais justement on emporte notre café chaud et on se repose tranquilles dans la navette directe.',
        b('I understand that nine a.m. feels early to you on Sunday, but precisely we bring our hot coffee along and relax peacefully in the direct shuttle.', 'Je comprends que neuf heures te paraisse tôt dimanche, mais justement on emporte notre café chaud et on se repose tranquilles dans la navette directe.'),
        { tip: b('Keep "mais justement" bright and friendly so the morning shuttle sounds cozy rather than rigid.', 'Gardez une voix complice et souriante pour transformer le trajet matinal en moment agréable.') },
      ),
    ],
    [
      b('Drop formal brochure prose; talk like a close friend with concrete everyday comparisons.', 'Évitez le style catalogue figé ; utilisez des comparaisons du quotidien (« moins cher qu’un brunch »).'),
      b('Turn travel distance into relaxed social time when a direct shuttle or train handles the driving.', 'Présentez la route en navette ou en train comme un temps libre pour discuter sans fatigue.'),
      b('Counter early morning doubts playfully (« on prend notre café à emporter dans le bus ! »).', 'Dédramatisez un départ matinal avec humour et praticité plutôt qu’en sermonnant votre ami.'),
    ],
    [
      ['changer d’air', b('to get away / change scenery', 'sortir de son quotidien pour se ressourcer ailleurs')],
      ['une navette directe', b('a direct shuttle bus', 'transport direct sans arrêt ni changement compliqué')],
      ['à notre rythme', b('at our own pace', 'sans se presser ni suivre la vitesse d’un groupe sportif')],
      ['traîner au lit (fam.)', b('to laze / stay in bed late', 'rester longtemps au lit le matin sans obligation')],
      ['à emporter', b('takeaway / to go', 'boisson ou repas que l’on prend avec soi en marchant')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-02-l3-sports-beginner-confidence', 'tef26-eob-02-l3-sport-debutant-et-confiance'],
    b('Sports pitches: reassuring a reluctant beginner', 'Sport : rassurer un ami qui se croit « nul »'),
    b('Persuade a hesitant, non-sporty friend to join a climbing or kayaking taster session without pressure or fear.', 'Convaincre un ami peu sportif d’essayer une initiation escalade ou kayak en levant la peur du niveau et de l’équipement.'),
    [
      b('Reassure a friend who fears looking weak, lacking gear, or getting hurt in sports activities', 'Lever les peurs classiques : manque de niveau, vertige, courbatures et matériel absent'),
      b('Keep an informal B1 role-play flowing across skill, equipment, and safety excuses', 'Maintenir un échange chaleureux au tutoiement face aux objections sportives successives'),
      b('Dictate and pronounce natural reassurance sentences cleanly', 'Écrire sous la dictée et prononcer des répliques rassurantes avec naturel'),
    ],
    13,
    [
      card(
        b('How to Persuade a Friend Who Says "I Am Terrible at Sports!"', 'Convaincre un ami qui dit « Je ne suis pas sportif du tout ! »'),
        b(
          'Never compare your friend to athletes or promise it will be "super easy". Validate their hesitation first, separate **level-based beginner groups** from competitive sports, highlight **loaner gear** (*matériel prêté*), and emphasize **trying once with zero pressure**:',
          'Ne comparez jamais votre ami à des athlètes et évitez les promesses irréalistes. Validez sa réserve, insistez sur les **groupes de débutants**, sur le **matériel prêté** et sur l’**ambiance sans compétition** :',
        ),
        {
          ex: [
            ['Rassure-toi, moi non plus je n’en ai jamais fait ! Ils forment exprès des petits groupes pour grands débutants.', b('Do not worry, I have never done it either! They purposely form small groups for total beginners.', 'Met les deux amis sur un pied d’égalité et cite l’encadrement adapté.')],
            ['Pas besoin d’acheter quoi que ce soit : le matériel est prêté sur place et le tarif d’essai est de seize dollars seulement.', b('No need to buy anything: gear is lent on site and the trial session is only sixteen dollars.', 'Supprime le frein financier et logistique de l’équipement.')],
            ['Et si tu préfères rester sur l’eau plutôt que monter en hauteur, on peut choisir le kayak tranquille !', b('And if you prefer staying on the water rather than going up high, we can choose the calm kayak!', 'Utilise la deuxième option de l’affiche pour résoudre la peur du vide.')],
          ],
        },
      ),
      doc(
        DOC_ESCALADE_DECOUVERTE,
        b('Your friend Karim says: "I get dizzy up high and I own zero climbing shoes!" Which ad perks solve BOTH?', 'Karim dit : « J’ai le vertige en hauteur et zéro chausson d’escalade ! » Quels atouts règlent les deux points ?'),
        [
          b('The alternative calm kayaking option solves heights, and complete gear is lent on site', 'L’option balade en kayak calme évite la hauteur, et le matériel complet est prêté sur place'),
          b('Certified instructors force beginners to climb twenty meters immediately', 'Les moniteurs diplômés obligent les débutants à grimper très haut tout de suite'),
          b('The trial session lasts two full hours and costs sixty dollars', 'La séance d’essai dure deux heures et coûte soixante dollars'),
          b('Climbing shoes must be purchased one week earlier in Montreal', 'Il faut acheter ses propres chaussons une semaine avant à Montréal'),
        ],
        {
          timer: 35,
          explain: b('Offer the alternative calm kayak option for heights/vertigo AND mention « matériel complet prêté sur place » for missing equipment!', 'L’affiche propose justement deux sports dont le kayak calme (zéro vertige) et le prêt complet du matériel.'),
        },
      ),
      dlg(
        b('Friend conversation: persuading Karim on beginner sports', 'Discussion entre amis : motiver Karim pour l’initiation sportive'),
        b('Karim insists he is unathletic, fears heights, and does not want sore muscles or expensive equipment. Persuade him warmly in tu.', 'Karim dit manquer d’entraînement, craindre la hauteur et ne pas avoir d’équipement. Convainquez-le avec chaleur au tutoiement.'),
        [['Vous', 'f'], ['Karim', 'm']],
        [
          [0, { options: ['Salut Karim ! Toi qui disais vouloir bouger un peu le samedi sans aller courir tout seul, j’ai repéré une séance initiation trop chouette à Montréal : soit de l’escalade en salle, soit du kayak calme ! Ça te tente ?', 'Bonjour Karim, le club Grimpe et Plein Air organise une séance d’essai de deux heures à seize dollars avec matériel complet.', 'Karim, il faut absolument que tu fasses plus de sport sinon tu vas perdre ta forme physique !'], explain: b('Open warmly in tu connecting to Karim’s desire to move with company, offering both gentle options.', 'Accroche complice qui répond à son envie de bouger sans jugement et propose le choix.') }],
          [1, 'Hou là, tu sais bien que je ne suis pas sportif du tout… En plus j’ai carrément le vertige, donc grimper sur un mur très haut, ce n’est vraiment pas pour moi !', 'Whoa, you know very well I am not sporty at all… Plus I actually get dizzy with heights, so climbing a super tall wall is really not for me!'],
          [0, { options: ['Je comprends complètement, avec le vertige je ne vais pas te forcer à grimper ! Mais justement, ils proposent une balade en kayak calme sur l’eau plate pour les grands débutants, avec des moniteurs diplômés.', 'Le vertige c’est juste dans la tête, si tu grimpes trois fois tu n’auras plus peur du tout !', 'Bon ben tant pis, si tu as peur de l’escalade et du sport, on laisse tomber cette sortie.'], explain: b('Never push someone through real vertigo! Validate immediately and pivot to the calm kayaking option for total beginners.', 'Valide immédiatement le vertige et pivote vers la balade en kayak calme encadrée par des moniteurs.') }],
          [1, 'Ah oui, le kayak au ras de l’eau c’est déjà mieux ! Mais bon, je n’ai ni gilet, ni pagaie, ni tenue spéciale, et je n’ai pas envie de dépenser une fortune juste pour un test.', 'Ah yes, kayaking at water level is better already! Still, I have no vest, no paddle, no special outfit, and I do not want to spend a fortune just for a tryout.'],
          [0, { options: ['Rassure-toi, tu n’as absolument rien à acheter ! Tout l’équipement est prêté sur place et la séance découverte de deux heures coûte seulement seize dollars.', 'Il faut quand même acheter une tenue spéciale mais ce n’est pas si cher que ça dans les magasins.', 'Seize dollars c’est vrai que c’est un peu cher, mais tu dois faire un petit sacrifice financier.'], explain: b('Solve equipment and cost cleanly with printed facts: all gear lent on site and only $16 for two full hours.', 'Rassure point par point : matériel complet prêté et tarif d’essai à seize dollars seulement.'),
          }],
          [1, 'Seize dollars tout compris avec le matériel prêté et un rythme calme de débutant ? Allez, dans ces conditions je veux bien essayer le kayak avec toi samedi !', 'Sixteen dollars all-inclusive with gear lent and a calm beginner pace? Alright, under those terms I am happy to try kayaking with you Saturday!'],
        ],
      ),
      hear(
        'Mais franchement, deux heures de kayak d’un coup, j’ai peur d’avoir super mal aux bras le lendemain et de ralentir tout le groupe si je pagaie lentement.',
        b('What two new worries does Karim express here?', 'Quelles deux nouvelles craintes Karim exprime-t-il ici ?'),
        [
          b('Fear of sore arms the next day and of slowing down the rest of the group', 'Peur d’avoir mal aux bras le lendemain et de ralentir le reste du groupe'),
          b('Fear of getting sunburned and losing his car keys in the river', 'Peur d’attraper un coup de soleil et de perdre ses clés dans la rivière'),
          b('Worry that two hours is far too short for an advanced race', 'Crainte que deux heures soient trop courtes pour une course rapide'),
          b('Concern about paying sixteen extra dollars for paddles', 'Inquiétude de payer seize dollars en plus pour les pagaies'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Notice « mal aux bras le lendemain » (muscle soreness) and « ralentir tout le groupe » (fear of holding others back).', 'Repérez la peur des courbatures aux bras et la crainte de ralentir le groupe.'),
        },
      ),
      dict(
        'Rassure-toi, ils font des groupes par niveau et tout le matériel est prêté.',
        {
          voice: 'f',
          hint: b('Watch the imperative « Rassure-toi » (no -s in -er imperative) and plural agreement « prêté » singular after « tout le matériel ».', 'Attention à l’impératif « Rassure-toi » sans s et à « tout le matériel est prêté » au singulier.'),
        },
      ),
      mc(
        P.best,
        [
          b('Je te rassure, justement ils créent des groupes par niveau avec des grands débutants comme nous ! Et on fait plein de petites pauses sur l’eau, donc aucune fatigue aux bras.', 'Je te rassure, justement ils créent des groupes par niveau avec des grands débutants comme nous ! Et on fait plein de petites pauses sur l’eau, donc aucune fatigue aux bras.'),
          b('Si tu as mal aux bras le dimanche, c’est la preuve que tu as bien travaillé tes muscles !', 'Si tu as mal aux bras le dimanche, c’est la preuve que tu as bien travaillé tes muscles !'),
          b('Ne t’inquiète pas, je pagaierai vite devant et tu nous rejoindras un peu plus tard.', 'Ne t’inquiète pas, je pagaierai vite devant et tu nous rejoindras un peu plus tard.'),
          b('Il faut souffrir un peu quand on veut faire du sport au niveau débutant.', 'Il faut souffrir un peu quand on veut faire du sport au niveau débutant.'),
        ],
        {
          fr: 'Comment rassurer Karim sur le rythme du groupe et les courbatures ?',
          explain: b('Reassures him with level-matched beginner groups (« groupes par niveau ») and shared breaks rather than mocking soreness or racing ahead!', 'Rassure grâce aux groupes de niveau pour grands débutants et aux pauses tranquilles sans compétition.'),
        },
      ),
      sort(
        b('Sort each excuse into Safety / Fear of Heights, Missing Equipment, or Physical Pace, and pair the mental fix.', 'Classez chaque réplique selon l’objection résolue : Vertige / Sécurité, Matériel ou Allure physique.'),
        [b('Safety / Heights', 'Vertige / Sécurité'), b('Equipment / Gear', 'Équipement prêté'), b('Beginner pace', 'Allure débutant')],
        [
          ['On choisit le kayak calme au ras de l’eau plutôt que la hauteur.', 0],
          ['Tu n’as rien à acheter : casque, gilet ou baudrier sont fournis.', 1],
          ['Ils forment des petits groupes pour les grands débutants.', 2],
          ['Des moniteurs diplômés nous accompagnent tout du long.', 0],
          ['Zéro dépense d’équipement pour juste une séance d’essai.', 1],
          ['On avance doucement et on s’arrête dès qu’on veut souffler.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Rassure-toi, on n’a pas besoin d’être sportif : il y a des ___ diplômés, des groupes par ___ et tout l’équipement est ___ sur place !',
        [['moniteurs'], ['niveau'], ['prêté']],
        {
          choices: [
            ['moniteurs', 'concerts', 'standes'],
            ['niveau', 'bus', 'vertige'],
            ['prêté', 'cassé', 'perdu'],
          ],
          explain: b('Three key reassurance nouns/participles: « moniteurs diplômés », « groupes par niveau », and « prêté sur place ».', 'Trois garanties concrètes : moniteurs diplômés, groupes par niveau et équipement prêté.'),
        },
      ),
      ord(
        P.order,
        'Rassure-toi , tout le matériel complet est prêté sur place !',
        {
          tr: b('Rest assured, all the complete gear is lent on site!', 'Rassure-toi, tout le matériel complet est prêté sur place !'),
          extra: ['vous'],
          explain: b('Friendly reassurance « Rassure-toi , » + clear guarantee « tout le matériel complet est prêté sur place ! ».', 'Réassurance chaleureuse sur la gratuité de l’équipement.'),
        },
      ),
      say(
        'Je comprends que tu aies le vertige en hauteur, mais justement ils proposent aussi une balade en kayak calme pour grands débutants avec tout le matériel prêté.',
        b('I understand that you get dizzy up high, but precisely they also offer a calm kayaking trip for complete beginners with all gear lent.', 'Je comprends que tu aies le vertige en hauteur, mais justement ils proposent aussi une balade en kayak calme pour grands débutants avec tout le matériel prêté.'),
        { tip: b('Sound empathetic on "vertige" and relieved on "balade en kayak calme".', 'Marquez votre compréhension puis soulignez joyeusement l’alternative du kayak calme.') },
      ),
    ],
    [
      b('Never minimize real fears (vertigo, embarrassment); pivot to beginner groups, calm alternatives, and supervision.', 'Ne minimisez jamais une vraie peur (vertige, ridicule) ; mettez en avant l’encadrement et les alternatives douces.'),
      b('Emphasize « tout le matériel est prêté » to eliminate equipment-cost excuses instantly.', 'Soulignez le prêt complet du matériel pour supprimer l’excuse de dépense inutile.'),
      b('Put yourself on the same level (« moi aussi je débute ») so your friend feels safe trying together.', 'Mettez-vous au même niveau débutant pour rassurer votre ami sur l’absence de compétition.'),
    ],
    [
      ['avoir le vertige', b('to be afraid of heights / dizzy up high', 'éprouver une sensation de peur face au vide ou à la hauteur')],
      ['un grand débutant', b('a complete beginner', 'personne qui découvre une activité pour la toute première fois')],
      ['un moniteur diplômé', b('a certified instructor', 'professionnel qualifié qui assure la sécurité et les conseils')],
      ['être sur un pied d’égalité', b('to be on equal footing', 'être dans la même situation sans avantage ni jugement')],
      ['des courbatures', b('muscle soreness', 'petites douleurs dans les muscles le lendemain d’un effort')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-02-l4-weather-gear-stacked-excuses', 'tef26-eob-02-l4-meteo-tenue-et-objections-en-chaine'],
    b('Weather, warm gear & stacked weekend objections', 'Météo, tenue et objections en chaîne'),
    b('Handle winter/cold-weather excuses, missing gear, and timing doubts in lively multi-turn persuasion dialogues.', 'Répondre aux excuses météo, de froid, de tenue ou d’horaire dans un échange animé à plusieurs rebonds.'),
    [
      b('Counter cold/rain excuses using comfort stops, short segments, and practical friend solutions', 'Désamorcer le froid ou la météo grâce aux pauses chaudes, formats courts et entraide amicale'),
      b('Maintain warmth, humor, and flexible compromise across 3 consecutive friend refusals', 'Garder bonne humeur et souplesse face à trois objections successives sans s’impatienter'),
      b('Deliver three distinct B1 spoken turns covering festival hook, weather reframe, and practical resolve', 'Prononcer trois répliques B1 naturelles : accroche festive, recadrage météo et solution concrète'),
    ],
    13,
    [
      tip(
        b('Beating Weather & Comfort Excuses Without Losing Energy', 'Lever les excuses météo sans jamais s’impatienter'),
        b(
          'In winter or outdoor prompts, examiners love saying *« Il fait trop froid ! »* or *« Je n’ai pas de gants / tasse / veste »*. Stay playful and practical: point out **free warm drinks or fire pits** (*braseros*, *chocolat chaud*), offer **short stays** (*spectacles de vingt minutes*), and lend spare items yourself (*« Je te prête une écharpe et un mug ! »*).',
          'Sur les sorties hivernales ou extérieures, l’examinateur lance souvent *« Il fait trop froid ! »* ou *« Je n’ai rien à me mettre »*. Restez positif et débrouillard : rappelez les **braseros ou boissons chaudes**, la **durée courte**, et proposez de **prêter une tasse ou des gants** !',
        ),
      ),
      flash(
        b('Friendly B1 weather & comfort comebacks', 'Répliques amicales face au froid et aux hésitations'),
        [
          ['Il fait un froid de canard !', b('It is freezing cold! (idiom)', 'expression familière pour dire qu’il fait très froid')],
          ['On se réchauffe autour d’un feu.', b('We warm up around a fire pit.', 'met en avant le confort chaleureux de l’événement')],
          ['Je te prête une tasse et des gants !', b('I will lend you a mug and gloves!', 'aide amicale immédiate qui supprime l’excuse matérielle')],
          ['Ça ne dure que vingt minutes.', b('It only lasts twenty minutes.', 'montre qu’on ne reste pas gelé des heures')],
          ['Ce serait dommage de rater ça.', b('It would be a shame to miss it.', 'rappelle gentiment le côté unique et gratuit')],
          ['Allez, viens juste une petite heure !', b('Come on, just join for a quick hour!', 'encouragement léger et chaleureux en tutoiement')],
        ],
      ),
      doc(
        DOC_FESTIVAL_HIVER,
        b('On the Quebec winter lantern ad, which combination of facts best answers "It’s freezing and I do not want to spend money outside"?', 'Sur l’affiche Nuits d’Hiver, quels atouts répondent le mieux à « il fait trop froid et je ne veux pas dépenser » ?'),
        [
          b('Free admission, wood fire pits to warm up, short 20-minute shows, and free hot chocolate if you bring a mug', 'Entrée libre, braseros pour se réchauffer, spectacles courts de vingt minutes et chocolat chaud offert avec sa tasse'),
          b('You must buy an expensive thermos on site to watch the three-hour concert', 'Il faut acheter une grande tasse chère sur place pour regarder un concert de trois heures'),
          b('The trail is located far outside Quebec City away from any warmth', 'Le parcours se trouve très loin hors de la ville sans aucun abri'),
          b('Shows only start after 10 p.m. and require winter ski passes', 'Les spectacles commencent après vingt-deux heures avec un forfait payant'),
        ],
        {
          timer: 35,
          explain: b('Free entry + free hot chocolate with reusable mug answers budget; fire pits + 20-min short shows answer cold!', 'Entrée libre et chocolat chaud offert règlent le budget ; braseros et formats courts de vingt minutes rassurent sur le froid.'),
        },
      ),
      dlg(
        b('Sustained friend dialogue: overcoming Chloé’s winter excuses', 'Discussion entre amis : lever les excuses d’hiver de Chloé'),
        b('Chloé dreads the cold, owns no reusable travel mug, and worries about getting stuck outside too long. Keep your energy warm and persuasive!', 'Chloé redoute le froid, n’a pas de tasse réutilisable et craint de rester dehors tard. Gardez un ton complice et débrouillard !'),
        [['Vous', 'm'], ['Chloé', 'f']],
        [
          [0, 'Salut Chloé ! Toi qui adores prendre de belles photos le soir, il y a un parcours de lanternes illuminées gratuit au bord du fleuve ce soir dès dix-sept heures. Ça te dirait d’y faire un saut avec moi ?', 'Hey Chloé! Since you love taking beautiful evening photos, there is a free illuminated lantern trail along the river tonight starting at five p.m. Feel like popping over with me?'],
          [1, 'Oh là là, il fait au moins moins dix degrés dehors ! J’ai vraiment trop peur d’être congelée et de ne pas tenir plus de dix minutes…', 'Oh boy, it is at least minus ten degrees outside! I am really too afraid of freezing and not lasting more than ten minutes…'],
          [0, { options: ['Je comprends tellement, en hiver je suis super frileux aussi ! Mais justement, ils ont prévu des braseros partout le long du trajet pour se réchauffer, et en plus les spectacles durent seulement vingt minutes.', 'Mais non, moins dix degrés à Québec ce n’est rien du tout, habille-toi mieux c’est tout !', 'Bon ben si tu as peur du froid en février, il ne faut jamais sortir de chez toi jusqu’en mai.'], explain: b('Acknowledge the cold warmly (« super frileux aussi »), then cite fire pits (« braseros ») and short 20-minute shows!', 'Valide le froid avec complicité puis rassure grâce aux braseros et aux spectacles courts de vingt minutes.') }],
          [1, 'Mouais, c’est vrai que les braseros c’est sympa ! Par contre je n’ai pas de tasse réutilisable dans mon sac, et si je dois payer cinq dollars pour un chocolat chaud, ça m’embête.', 'Yeah, it is true fire pits are nice! Still, I do not have a reusable mug in my bag, and if I have to pay five dollars for a hot chocolate, that annoys me.'],
          [0, { options: ['Ne t’en fais pas pour ça ! J’en ai deux à la maison : je t’apporte une deuxième tasse propre et comme ça notre chocolat chaud est complètement offert !', 'Tu n’es pas obligée de boire du chocolat chaud, tu peux juste regarder les autres en boire.', 'Cinq dollars ce n’est vraiment pas la fin du monde pour soutenir le festival !'], explain: b('Classic friendly fix: bring a second mug from home so her hot chocolate is 100% free!', 'Coup de main d’ami concret : apporter une deuxième tasse pour profiter du chocolat chaud gratuit.') }],
          [1, 'Tu as vraiment réponse à tout ! Bon, si tu m’apportes une tasse et qu’on reste juste quarante-cinq minutes près des feux, je mets mon gros manteau et j’arrive !', 'You really have an answer for everything! Alright, if you bring me a mug and we stay just forty-five minutes near the fires, I will put on my big coat and come!'],
        ],
      ),
      hear(
        'Dernier détail : si jamais il commence à neiger fort ou à venter vers dix-neuf heures, je ne veux surtout pas rester coincée loin d’un arrêt de bus.',
        b('What practical reassurance answers Chloé’s last weather worry?', 'Quelle réponse pratique lève cette dernière crainte sur la neige et le retour ?'),
        [
          b('Remind her it is right in the city center near buses, and promise to head straight back inside if snow picks up', 'Rappeler que c’est en plein cœur de ville près des bus et promettre de rentrer dès qu’il neige fort'),
          b('Tell her snow makes photos prettier so she must stay until nine p.m.', 'Lui dire que la neige rend les photos plus jolies et qu’elle doit rester jusqu’à vingt et une heures'),
          b('Explain that lanterns look best during heavy winter storms', 'Expliquer que les lanternes brillent mieux pendant les tempêtes d’hiver'),
          b('Ask her to drive forty minutes outside Quebec City instead', 'Lui proposer de rouler quarante minutes hors de Québec à la place'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Highlights « au cœur de la ville » from the flyer + warm promise to duck inside or catch a nearby bus if wind rises.', 'Utilise l’atout « au cœur de la ville » et garantit un repli rapide si la météo se dégrade.'),
        },
      ),
      mc(
        P.best,
        [
          b('Allez, viens juste quarante-cinq minutes : on prend quelques photos magiques, on boit un chocolat chaud gratuit autour du feu, et si tu as froid on rentre aussitôt !', 'Allez, viens juste quarante-cinq minutes : on prend quelques photos magiques, on boit un chocolat chaud gratuit autour du feu, et si tu as froid on rentre aussitôt !'),
          b('Franchement tu exagères toujours quand je te propose une sortie culturelle gratuite.', 'Franchement tu exagères toujours quand je te propose une sortie culturelle gratuite.'),
          b('L’annonce dit que le parcours lumineux dure de dix-sept heures à vingt et une heures tous les soirs.', 'L’annonce dit que le parcours lumineux dure de dix-sept heures à vingt et une heures tous les soirs.'),
          b('Reste chez toi devant ton radiateur alors, j’irai voir les lanternes tout seul.', 'Reste chez toi devant ton radiateur alors, j’irai voir les lanternes tout seul.'),
        ],
        {
          fr: 'Quelle formule finale résume les avantages et l’absence de contrainte avec enthousiasme ?',
          explain: b('Combines upbeat encouragement (« Allez, viens juste… »), sensory appeal, and a zero-risk escape hatch (« si tu as froid on rentre aussitôt »).', 'Mêle enthousiasme amical, images concrètes et porte de sortie rassurante en cas de froid.'),
        },
      ),
      gap(
        P.completeText,
        'Ne t’en ___ pas pour la tasse : je t’en ___ une propre, et comme le parcours est au ___ de la ville, on rentre dès qu’on a froid !',
        [['fais'], ['prête'], ['cœur']],
        {
          choices: [
            ['fais', 'vends', 'cours'],
            ['prête', 'perds', 'cache'],
            ['cœur', 'bout', 'toit'],
          ],
          explain: b('Informal reassurance « Ne t’en fais pas » + helpful « je t’en prête une » + exact flyer location « au cœur de la ville ».', 'Tournures naturelles : « Ne t’en fais pas », « je t’en prête une » et « au cœur de la ville ». '),
        },
      ),
      ord(
        P.order,
        'Je t’apporte une deuxième tasse et on rentre dès qu’il fait froid !',
        {
          tr: b('I will bring you a second mug and we go back as soon as it gets cold!', 'Je t’apporte une deuxième tasse et on rentre dès qu’il fait froid !'),
          extra: ['vous'],
          explain: b('Helpful offer « Je t’apporte une deuxième tasse » + clear comfort promise « et on rentre dès qu’il fait froid ! ».', 'Aide concrète d’ami suivie d’une promesse rassurante de retour rapide.'),
        },
      ),
      say(
        'Salut Chloé, toi qui adores prendre de belles photos le soir, il y a un parcours gratuit de lanternes au bord du fleuve dès dix-sept heures. Ça te dirait d’y faire un tour ?',
        b('Hey Chloé, since you love taking beautiful evening photos, there is a free lantern trail along the river starting at five p.m. Would you feel like taking a stroll there?', 'Salut Chloé, toi qui adores prendre de belles photos le soir, il y a un parcours gratuit de lanternes au bord du fleuve dès dix-sept heures. Ça te dirait d’y faire un tour ?'),
        { tip: b('Keep a bright, curious tone on "toi qui adores..." and end lightly on "faire un tour ?".', 'Mettez de la chaleur dès l’accroche en reliant l’offre à sa passion pour la photo.') },
      ),
      say(
        'Je comprends tout à fait que le froid te freine, mais justement il y a des braseros pour se réchauffer et les spectacles durent seulement vingt minutes.',
        b('I completely understand that the cold holds you back, but precisely there are fire pits to warm up and the shows last only twenty minutes.', 'Je comprends tout à fait que le froid te freine, mais justement il y a des braseros pour se réchauffer et les spectacles durent seulement vingt minutes.'),
        { tip: b('Validate the cold calmly first, then sound upbeat on "braseros" and "vingt minutes".', 'Reconnaissez son hésitation avec empathie puis appuyez sur les atouts de réconfort.') },
      ),
      say(
        'Ne t’en fais pas pour la tasse réutilisable : je t’en apporte une deuxième propre de chez moi, comme ça notre chocolat chaud est offert !',
        b('Do not worry about the reusable mug: I will bring you a second clean one from my place, so our hot chocolate is free!', 'Do not worry about the reusable mug: I will bring you a second clean one from my place, so our hot chocolate is free!'),
        { tip: b('Pause slightly after the colon and smile through "chocolat chaud est offert !".', 'Soyez naturel et généreux, comme dans une vraie discussion entre amis proches.') },
      ),
    ],
    [
      b('Solve comfort and weather doubts with concrete perks (fire pits, indoor stops, short 20-min sets).', 'Répondez aux craintes météo par des atouts précis (braseros, pauses chaudes, spectacles courts).'),
      b('Offer quick personal favors (lending a mug, scarf, or sharing a ride) to eliminate trivial barriers.', 'Supprimez les petits freins par l’entraide amicale (prêter une tasse, une écharpe, partager le trajet).'),
      b('Guarantee an easy exit (« si tu as froid on rentre aussitôt ») so your friend says yes without fear of getting stuck.', 'Promettez un retour libre à tout moment pour rassurer un ami qui craint de rester bloqué.'),
    ],
    [
      ['un brasero', b('an outdoor fire pit / brazier', 'grand foyer extérieur installé pour se réchauffer les mains')],
      ['frileux / frileuse', b('sensitive to the cold', 'personne qui attrape vite froid')],
      ['ne t’en fais pas', b('do not worry (informal)', 'formule amicale et rassurante pour calmer un souci')],
      ['faire un tour / un saut', b('to drop by / take a quick stroll', 'aller voir quelque chose brièvement sans contrainte')],
      ['être coincé(e)', b('to be stuck / trapped', 'ne pas pouvoir rentrer facilement quand on le souhaite')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-02-l5-devoir-note-tef', 'tef26-eob-02-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Leisure & Sports Persuasion', 'Devoir noté type TEF : convaincre sur loisirs et sport'),
    b('Complete your graded B1 TEF Section B assignment persuading a reluctant friend to join a Sunday Loire cycling loop.', 'Réussir le devoir noté type TEF Section B (B1) pour convaincre un ami sceptique de participer à une balade à vélo.'),
    [
      b('Launch a vivid 60-second hook tailored to a friend without reading the cycling notice aloud', 'Lancer une accroche vivante de soixante secondes sans lire l’affiche de la balade vélo'),
      b('Overcome stacked excuses on fitness, missing helmet, Sunday wake-up, and distance', 'Lever des excuses en chaîne sur la forme physique, le casque, l’horaire et les quinze kilomètres'),
      b('Complete a multi-turn friend role-play and deliver a confident B1 objection response aloud', 'Mener un dialogue amical complet au tutoiement et prononcer une réponse de persuasion fluide'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B Leisure & Sports (B1)', 'Devoir noté type TEF : EO Section B Loisirs et Sport (B1)'),
        b(
          '**2026 Exam Protocol**: Read the Sunday Loire cycling loop flyer carefully, complete the **8 graded B1 tasks** covering hook framing, listening comprehension, persuasion choices, grammar, and dictation (zero penalty on MCQs), then lead the **capstone Section B friend dialogue** handling fitness, gear, and schedule excuses.',
          '**Protocole TEF 2026** : lisez l’affiche Dimanche Roues & Nature, réussissez les **huit épreuves notées B1** (accroche sans lecture, écoute, choix d’arguments, grammaire et dictée, zéro point négatif en QCM), puis menez le **jeu de rôle amical final** sur forme, casque et horaire.',
        ),
      ),
      doc(
        DOC_EXAM_RANDO_VELO,
        b('Read DOC_EXAM_RANDO_VELO. Which opening hook best motivates your friend Hugo without reading the ad robotically?', 'Lisez l’affiche Dimanche Roues & Nature. Quelle accroche motive le mieux Hugo sans lire le texte mot à mot ?'),
        [
          b('Salut Hugo ! Toi qui veux prendre l’air le week-end sans faire du sport extrême, il y a une balade vélo toute plate le long de la Loire dimanche matin avec des pauses gourmandes ! Ça te dirait de venir avec moi ?', 'Salut Hugo ! Toi qui veux prendre l’air le week-end sans faire du sport extrême, il y a une balade vélo toute plate le long de la Loire dimanche matin avec des pauses gourmandes ! Ça te dirait de venir avec moi ?'),
          b('Bonjour Hugo, l’annonce Dimanche Roues et Nature Nantes présente une boucle de quinze kilomètres avec casque prêté et départ à dix heures trente.', 'Bonjour Hugo, l’annonce Dimanche Roues et Nature Nantes présente une boucle de quinze kilomètres avec casque prêté et départ à dix heures trente.'),
          b('Hugo, dimanche tu dois absolument faire quinze kilomètres de vélo de dix heures trente à quinze heures avec tout le groupe.', 'Hugo, dimanche tu dois absolument faire quinze kilomètres de vélo de dix heures trente à quinze heures avec tout le groupe.'),
          b('Salut Hugo, je cherche quelqu’un pour tester l’option vélo électrique à douze euros dimanche prochain, lis cette affiche avec moi.', 'Salut Hugo, je cherche quelqu’un pour tester l’option vélo électrique à douze euros dimanche prochain, lis cette affiche avec moi.'),
        ],
        {
          timer: 40,
          explain: b('Hooks Hugo via fresh air + non-extreme flat ride + gourmet stops in warm tu, leaving specific options ready for his doubts!', 'Cible son envie de prendre l’air sans effort extrême, valorise les pauses gourmandes et garde le tutoiement naturel.'),
        },
      ),
      hear(
        'Quinze kilomètres, tu es fou ! Je n’ai pas touché un vélo depuis trois ans, je n’ai même pas de casque chez moi et je vais être essoufflé au bout de dix minutes !',
        b('Which three flyer facts immediately answer Hugo’s fitness and gear excuses?', 'Quels trois atouts de l’affiche répondent aussitôt aux craintes de Hugo ?'),
        [
          b('The route is completely flat, helmet/vest are lent free, and an electric bike option costs only 12 euros', 'La piste est toute plate, le casque est prêté gratuitement et l’option vélo électrique est à douze euros'),
          b('The ride goes uphill in the forest and requires bringing your own professional road bike', 'Le trajet monte en forêt et oblige à venir avec un vélo de course professionnel'),
          b('Breakfast is served at seven a.m. and participants race forty kilometers back by noon', 'Le départ a lieu à sept heures pour une course rapide de quarante kilomètres'),
          b('Only twelve helmets are lent to the fastest cyclists in Nantes', 'Seuls douze casques sont prêtés aux cyclistes les plus rapides de Nantes'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Flat track (« piste plate ») + free helmet (« prêt gratuit du casque ») + 12 € e-bike option (« vélo à assistance électrique ») completely dissolve his fitness and equipment worries!', 'Trois arguments massifs : piste plate, casque prêté gratuitement et assistance électrique à douze euros.'),
        },
      ),
      hear(
        'Ah, le vélo électrique à douze euros avec casque prêté c’est déjà plus rassurant… Mais bon, rentrer à quinze heures ça me bloque tout mon dimanche après-midi !',
        b('How can you reframe the 10:30 a.m. to 3:00 p.m. schedule positively in B1 French?', 'Comment recadrer positivement l’horaire de dix heures trente à quinze heures ?'),
        [
          b('C’est vrai que le dimanche passe vite, mais en rentrant à quinze heures tu as encore toute la fin d’après-midi libre et le déjeuner gourmand est déjà compris dans les pauses !', 'C’est vrai que le dimanche passe vite, mais en rentrant à quinze heures tu as encore toute la fin d’après-midi libre et le déjeuner gourmand est déjà compris dans les pauses !'),
          b('À quinze heures il fait encore nuit en été donc tu pourras dormir tout le soir.', 'À quinze heures il fait encore nuit en été donc tu pourras dormir tout le soir.'),
          b('D’accord, alors on abandonne le vélo et on va juste boire un café à quinze heures trente.', 'D’accord, alors on abandonne le vélo et on va juste boire un café à quinze heures trente.'),
          b('Si tu trouves que quinze heures c’est tard, pédale deux fois plus vite que le groupe pour rentrer à midi.', 'Si tu trouves que quinze heures c’est tard, pédale deux fois plus vite que le groupe pour rentrer à midi.'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Reframes 3 p.m. nicely: lunch/snacks are already taken care of during gourmet stops, leaving late afternoon/evening wide open!', 'Recadre l’horaire avec justesse : le repas est déjà pris pendant les pauses et toute la fin d’après-midi reste libre.'),
        },
      ),
      mc(
        P.best,
        [
          b('Franchement, avec l’assistance électrique tu n’auras aucun effort dur à faire, et tu profites juste des pauses gourmandes au bord de la Loire !', 'Franchement, avec l’assistance électrique tu n’auras aucun effort dur à faire, et tu profites juste des pauses gourmandes au bord de la Loire !'),
          b('Vous devez savoir que la boucle cycliste le long de la Loire développe la condition physique.', 'Vous devez savoir que la boucle cycliste le long de la Loire développe la condition physique.'),
          b('L’annonce précise que le départ groupé a lieu à dix heures trente exactement.', 'L’annonce précise que le départ groupé a lieu à dix heures trente exactement.'),
          b('De toute façon personne ne peut rater une sortie vélo de quinze kilomètres à Nantes.', 'De toute façon personne ne peut rater une sortie vélo de quinze kilomètres à Nantes.'),
        ],
        {
          timer: 30,
          fr: 'Quelle réplique sonne la plus naturelle et motivante pour un ami peu sportif ?',
          explain: b('Warm spoken tone (« Franchement ») focusing on effortless riding and riverside gourmet stops.', 'Ton familier naturel valorisant l’absence d’effort difficile et les pauses gourmandes.'),
        },
      ),
      gap(
        P.completeText,
        'Je ___ que quinze kilomètres te fassent peur sans entraînement, mais ___ la piste est toute plate et pour douze euros tu as l’___ électrique !',
        [['comprends'], ['justement'], ['assistance']],
        {
          choices: [
            ['comprends', 'refuse', 'pédale'],
            ['justement', 'jamais', 'pourtant'],
            ['assistance', 'foule', 'pelouse'],
          ],
          explain: b('Acknowledge (« Je comprends que… »), reframe (« mais justement »), solve (« assistance électrique »).', 'Structure exacte de persuasion : reconnaître la crainte, recadrer avec « justement » et proposer l’assistance électrique.'),
        },
      ),
      ord(
        P.order,
        'Avec l’assistance électrique , tu n’auras même pas mal aux jambes !',
        {
          tr: b('With electric assist, your legs will not even hurt!', 'Avec l’assistance électrique, tu n’auras même pas mal aux jambes !'),
          extra: ['vous'],
          explain: b('Reassuring feature « Avec l’assistance électrique , » + concrete personal relief « tu n’auras même pas mal aux jambes ! ».', 'Met en valeur le confort physique immédiat en tutoiement familier.'),
        },
      ),
      conj(
        'venir',
        b('Present & future (inviting a friend to come along)', 'Présent et futur (motiver un ami à venir dimanche)'),
        [
          ['je', 'viens'],
          ['tu', 'viens'],
          ['on', 'viendra'],
          ['nous', 'venons'],
          ['ils', 'viennent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice « je/tu viens » vs double -n- in « ils viennent » and irregular future stem « viendr- » (« tu viendras »).', 'Attention à l’irrégularité au futur (« tu viendras », « on viendra ») et au double n de « viennent ».'),
        },
      ),
      dict(
        'Le casque est prêté gratuitement et on fait plein de pauses gourmandes.',
        {
          voice: 'f',
          hint: b('Watch passive past participle « prêté » and plural « pauses gourmandes ».', 'Attention à l’accord singulier « prêté » et au pluriel « pauses gourmandes ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Friend Persuasion: Sunday Cycling Along the Loire', 'Épreuve notée TEF EO-B : convaincre Hugo sur la balade à vélo'),
        b('Persuade Hugo warmly in tu across three practical doubts: lack of fitness, missing equipment, and afternoon time.', 'Convainquez Hugo au tutoiement malgré trois freins : manque de forme, absence de casque et retour à quinze heures.'),
        [['Vous', 'f'], ['Hugo', 'm']],
        [
          [0, { options: ['Salut Hugo ! Toi qui voulais prendre l’air dimanche sans faire un sport trop dur, j’ai trouvé une balade vélo super cool le long de la Loire avec des pauses gourmandes. Ça te tenterait de venir avec moi ?', 'Bonjour Hugo, le document présente Dimanche Roues et Nature Nantes, une boucle de quinze kilomètres sur piste plate avec départ à dix heures trente.', 'Hugo, viens faire quinze kilomètres de vélo à dix heures trente dimanche, c’est obligatoire pour ta santé !'], explain: b('Open warmly in tu with fresh-air hook and food stops, without reciting every spec immediately.', 'Accroche complice reliée à son envie de prendre l’air sans lire l’affiche ni donner d’ordre.') }],
          [1, 'Hou là, quinze kilomètres ! Moi qui n’ai pas fait de vélo depuis des années, je vais être crevé au bout de vingt minutes et ralentir tout le groupe…', 'Whoa, fifteen kilometers! Having not ridden a bike in years, I will be exhausted after twenty minutes and slow the whole group down…'],
          [0, { options: ['Je comprends complètement ton hésitation si tu n’as pas roulé depuis longtemps ! Mais justement, la piste est toute plate au bord de l’eau, et surtout pour douze euros tu peux prendre un vélo électrique pour pédaler sans aucun effort.', 'Quinze kilomètres ce n’est rien du tout, même ma petite sœur le fait facilement sans assistance !', 'Bon ben si tu as peur de ralentir le groupe, regarde-nous partir et retrouve-nous plus tard en voiture.'], explain: b('Acknowledge smoothly, highlight the flat route, and bring out the $12/12 € e-bike option!', 'Valide son doute puis sort les deux meilleurs arguments : piste plate et assistance électrique à douze euros.') }],
          [1, 'Un vélo électrique, ça change tout ! Mais je n’ai même pas de casque ni de gilet jaune chez moi pour rouler en sécurité…', 'An electric bike changes everything! Still, I do not even have a helmet or safety vest at home to ride safely…'],
          [0, { options: ['Rassure-toi, tu n’as rien à apporter ! Le casque et le gilet sont prêtés gratuitement au départ, donc zéro matériel à acheter ou à transporter.', 'Tu n’as qu’à passer en acheter un samedi soir au magasin de sport avant la fermeture.', 'Ce n’est pas très grave sur une piste cyclable calme au bord de l’eau.'], explain: b('Use the printed perk directly: helmet and vest are lent free at the start!', 'Rassure aussitôt avec le prêt gratuit du casque et du gilet dès le départ.') }],
          [1, 'Bon, si on ne force pas sur les pédales, que le casque est fourni et qu’on profite des pauses gourmandes dès dix heures trente, allez, je viens avec toi dimanche !', 'Well, if we do not strain on the pedals, the helmet is provided, and we enjoy gourmet stops starting at ten thirty, alright, I am coming with you Sunday!'],
        ],
      ),
      say(
        'Je comprends que tu craignes de te fatiguer sur quinze kilomètres, mais justement la piste est toute plate et avec le vélo électrique à douze euros tu profites juste du paysage et des pauses gourmandes.',
        b('I understand that you worry about getting tired over fifteen kilometers, but precisely the track is completely flat and with the electric bike for twelve euros you just enjoy the scenery and gourmet breaks.', 'Je comprends que tu craignes de te fatiguer sur quinze kilomètres, mais justement la piste est toute plate et avec le vélo électrique à douze euros tu profites juste du paysage et des pauses gourmandes.'),
        { tip: b('Deliver all three steps smoothly, pausing slightly before "mais justement" and smiling through "pauses gourmandes".', 'Enchaînez les trois temps avec chaleur et naturel, sans jamais presser votre débit.') },
      ),
    ],
    [
      b('Adapt every leisure pitch to your friend’s energy level: highlight flat routes, calm alternatives, or electric assist.', 'Adaptez vos arguments à la forme de votre ami : piste plate, alternative calme ou vélo électrique.'),
      b('Combine free equipment perks with low-stress scheduling (« rentré à quinze heures avec la fin d’après-midi libre »).', 'Combinez prêt gratuit d’équipement et liberté horaire pour supprimer toute réticence.'),
      b('Maintain a warm, playful tu tone from first greeting to final agreement.', 'Gardez un tutoiement chaleureux et complice du premier salut jusqu’à l’accord final.'),
    ],
    [
      ['une pause gourmande', b('a tasty food / snack break', 'arrêt convivial pour déguster des spécialités locales')],
      ['l’assistance électrique', b('electric pedal assist (e-bike)', 'moteur électrique qui rend le pédalage très facile')],
      ['être essoufflé(e)', b('to be out of breath', 'avoir du mal à respirer après un effort physique')],
      ['une boucle', b('a round-trip loop trail', 'itinéraire qui revient directement au point de départ')],
      ['prendre l’air', b('to get some fresh air', 'sortir à l’extérieur pour se détendre et respirer')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Real regional newspapers never rely on dry summaries alone: they weave brief direct quotes, accurate reported speech (concordance des temps), rising narrative tension, and a sharp closing line (la chute). In this B2 course, blend « ... », a-t-il confié with backshifted indirect speech (avait vu, reviendrait), replace flat « a dit » verbs, and deliver punchy 100-120 word stories inside a 20-minute budget.',
    'Un vrai quotidien régional ne se contente pas d’un résumé sec : il mêle citations brèves, discours rapporté maîtrisé (concordance des temps), montée de tension et chute nette. Dans ce cours B2, associez incises (« … », a-t-il confié) et discours indirect au passé, variez les verbes introducteurs au-delà de « a dit » et bouclez une suite saisissante en 20 minutes.',
  ),
  outcomes: [
    b('Punctuate French direct quotes cleanly with guillemets « ... » and inverted reporting verbs', 'Ponctuer avec exactitude les citations françaises avec guillemets et incise inversée'),
    b('Apply reported-speech tense backshifts (imparfait, plus-que-parfait, conditionnel) accurately', 'Maîtriser la concordance des temps au discours rapporté (imparfait, plus-que-parfait, conditionnel)'),
    b('Choose B2 reporting verbs (déplorer, saluer, confier, préciser) matched to speaker stance', 'Choisir le verbe de parole B2 juste selon l’intention (déplorer, saluer, confier, préciser)'),
    b('Pace tension and craft memorable press closings (la chute) in 85-130 words within 20 minutes', 'Gérer la tension dramatique et réussir la chute finale en 85 à 130 mots en 20 minutes'),
  ],
};

const LEAD_ASCENSEUR: Doc = {
  look: 'article',
  title: b('Paris-Défense - Une harpiste dans l’ascenseur en panne', 'Paris-Défense - Une harpiste dans l’ascenseur en panne'),
  text: 'Jeudi vers 17 h 30, une coupure électrique soudaine dans une tour de bureaux de La Défense a immobilisé l’un des ascenseurs principaux entre les vingtième et vingt et unième étages. Huit passagers s’y trouvaient réunis, dont une jeune musicienne qui transportait sa harpe de concert pour une réception...',
};

const LEAD_CAFE_PANNE: Doc = {
  look: 'article',
  title: b('Dernières Nouvelles - Rupture de canalisation au bistro à Strasbourg', 'Dernières Nouvelles - Rupture de canalisation au bistro à Strasbourg'),
  text: 'Samedi à 19 h 45, alors que toutes les tables affichaient complet dans un bistro du centre de Strasbourg, une canalisation de la cuisine a brutalement cédé, inondant le couloir principal. Au même instant, quinze membres d’un club cycliste venaient d’arriver pour fêter la fin de leur étape...',
};

const LEAD_THEATRE_COULISSES: Doc = {
  look: 'article',
  title: b('Le Soleil des Arts - Extinction de voix dix minutes avant le lever de rideau à Québec', 'Le Soleil des Arts - Extinction de voix dix minutes avant le lever de rideau à Québec'),
  text: 'Vendredi soir au Grand Théâtre de Québec, dix minutes avant le début d’une pièce affichant complet devant quatre cents spectateurs, le comédien principal a soudain perdu sa voix dans les coulisses. Les murmures d’impatience commençaient déjà à monter dans la salle...',
};

const LEAD_BATEAU_CANAL: Doc = {
  look: 'article',
  title: b('Écho des Canaux - Une péniche coincée sous un pont bas à Bruges', 'Écho des Canaux - Une péniche coincée sous un pont bas à Bruges'),
  text: 'Mardi après-midi sur un canal étroit du centre de Bruges, une péniche touristique transportant vingt visiteurs s’est retrouvée coincée en travers sous une arche de pierre après une brusque manœuvre d’évitement. La circulation fluviale s’est aussitôt figée devant les passants rassemblés sur la berge...',
};

const LEAD_MARIAGE_GARE: Doc = {
  look: 'article',
  title: b('Rhône-Matin - Des mariés bloqués à Lyon Part-Dieu avant la cérémonie', 'Rhône-Matin - Des mariés bloqués à Lyon Part-Dieu avant la cérémonie'),
  text: 'Samedi à 10 heures, dans le hall bondé de la gare de Lyon-Part-Dieu, un couple vêtu de ses tenues de mariage a appris avec effroi que son train à grande vitesse vers Marseille venait d’être supprimé à la suite d’un incident électrique sur la ligne. Leur cérémonie civile devait débuter moins de trois heures plus tard...',
};

const LEAD_EXAM_PANNE_RADIO: Doc = {
  look: 'article',
  title: b('Montréal Direct - Coupure générale deux minutes avant le débat en direct', 'Montréal Direct - Coupure générale deux minutes avant le débat en direct'),
  text: 'Mardi à 18 h 58 à Montréal, deux minutes avant l’ouverture d’un grand débat citoyen retransmis en direct à la radio communautaire, une surtension a brutalement éteint toute la régie. Dans le studio plongé dans la pénombre, quatre invités et le présentateur observaient les voyants rouges éteints...',
};

const LEAD_EXAM_CLOCHER: Doc = {
  look: 'article',
  title: b('Alsace Matin - Le beffroi de Colmar sonne quinze minutes à deux heures du matin', 'Alsace Matin - Le beffroi de Colmar sonne quinze minutes à deux heures du matin'),
  text: 'Dans la nuit de mardi à mercredi à Colmar, vers deux heures du matin, des ouvriers chargés d’inspecter le mécanisme ancien du beffroi municipal ont involontairement déclenché la grande cloche, dont le carillon s’est mis à retentir sans interruption pendant près d’un quart d’heure au cœur du centre historique endormi...',
};

const C = 'tef26-eea-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-08-l1-direct-quotes-inversion', 'tef26-eea-08-l1-citations-directes-et-incises'],
    b('Direct quotes, guillemets & varied verbs', 'Citations brèves, incises et verbes variés'),
    b('Weave brief witness quotes naturally into Section A using French guillemets, subject inversion, and expressive B2 verbs.', 'Insérer des citations courtes et vivantes grâce aux guillemets français, à l’inversion de l’incise et aux verbes B2 précis.'),
    [
      b('Punctuate French press quotes properly (« ... », a-t-elle confié / a précisé le témoin)', 'Ponctuer exactement les citations françaises avec virgule après guillemet et inversion'),
      b('Replace repetitive « a dit » with B2 reporting verbs matched to tone', 'Remplacer le banal « a dit » par des verbes introducteurs B2 nuancés'),
      b('Keep direct quotes brief (10-16 words) so narrative pacing stays tight', 'Limiter la citation directe à 10-16 mots pour garder un récit nerveux'),
    ],
    12,
    [
      exam(
        b('How B2 Quotes Elevate Section A', 'Pourquoi une citation juste rapporte des points B2'),
        b(
          'At B2, examiners look for **authentic press voice**. Dropping **one brief direct quote** (10-16 words inside French guillemets `« ... »`) gives human warmth, while **reported speech** compresses longer explanations cleanly. Never write a whole dialogue script, and always finish Section A in **20 minutes** so **40 minutes** remain for Section B.',
          'Au B2, le jury valorise le **style authentique de presse**. Une **courte citation directe** (10 à 16 mots entre guillemets `« … »`) donne de la vie, tandis que le **discours rapporté** condense les explications longues. Ne transformez jamais l’article en dialogue de théâtre, et respectez la cible de **20 minutes**.',
        ),
      ),
      card(
        b('French Quote Punctuation & Inversion Rules', 'Règles exactes de ponctuation et d’incise'),
        b(
          'Four non-negotiable press punctuation rules at B2:',
          'Quatre règles strictes de ponctuation journalistique au niveau B2 :',
        ),
        {
          ex: [
            ['« Le silence devenait pesant », a confié une passagère.', b('Comma AFTER the closing guillemet, then inverted verb + subject.', 'Virgule APRÈS le guillemet fermant, suivie du verbe inversé.')],
            ['« Nous avons gardé notre calme », a-t-il précisé.', b('Insert -t- between vowel-ending verb (a) and il / elle / on.', 'Ajoutez -t- entre le verbe terminé par a et il / elle / on.')],
            ['❌ Le témoin a dit que « nous avions peur ».', b('NEVER mix « que » with direct quotation marks « ... »!', 'NE MÉLANGEZ JAMAIS « que » et les guillemets directs « … » !')],
          ],
        },
      ),
      flash(
        b('B2 reporting verbs beyond « a dit »', 'Verbes introducteurs B2 au-delà de « a dit »'),
        [
          ['confier (a confié)', b('to share warmly / confide an emotion', 'exprimer un sentiment ou souvenir personnel')],
          ['préciser (a précisé)', b('to clarify / specify an exact detail', 'donner une information chiffrée ou technique exacte')],
          ['déplorer (a déploré)', b('to regret / criticize politely', 'regretter un retard, une panne ou un incident')],
          ['se féliciter de (s’est félicité)', b('to welcome / express satisfaction about', 'se réjouir d’une issue ou d’une entraide')],
          ['assurer (a assuré)', b('to give firm assurance / insist', 'affirmer avec certitude pour rassurer')],
          ['s’étonner de (s’est étonné)', b('to express surprise at', 'manifester son étonnement face à un fait')],
        ],
      ),
      doc(
        LEAD_ASCENSEUR,
        b('Which sentence inserts a direct quote with 100% accurate B2 French punctuation and tone?', 'Quelle phrase insère une citation directe avec une ponctuation et un style B2 impeccables ?'),
        [
          b('« L’attente paraissait interminable, alors j’ai sorti l’instrument pour détendre tout le monde », a raconté la jeune musicienne.', '« L’attente paraissait interminable, alors j’ai sorti l’instrument pour détendre tout le monde », a raconté la jeune musicienne.'),
          b('La jeune musicienne a raconté que « j’ai sorti ma harpe pour détendre l’ascenseur ».', 'La jeune musicienne a raconté que « j’ai sorti ma harpe pour détendre l’ascenseur ».'),
          b('« L’attente paraissait interminable. » la jeune musicienne a dit à ses amis.', '« L’attente paraissait interminable. » la jeune musicienne a dit à ses amis.'),
          b('« C’était trop bizarre mais cool », a dit elle aux pompiers.', '« C’était trop bizarre mais cool », a dit elle aux pompiers.'),
        ],
        {
          explain: b('Places the comma right after » before inverted « a raconté la jeune musicienne » with zero que mix-up or missing -t-.', 'Virgule après le guillemet fermant, inversion propre et aucun mélange avec « que ».'),
        },
      ),
      mc(
        P.best,
        [
          'Le gestionnaire de la tour a déploré cette panne imprévue tout en saluant le calme exemplaire des huit occupants.',
          'Le gestionnaire a dit que la panne était pas bien et que les gens ont été gentils.',
          'Le gestionnaire a confié sa grande joie devant cette excellente coupure électrique.',
          'Le gestionnaire a précisé que « nous allons réparer vite ».',
        ],
        {
          fr: 'Quelle phrase emploie les verbes introducteurs les plus justes pour un porte-parole après l’incident ?',
          explain: b('Déplorer (regret the failure) + saluer (praise the passengers’ composure) hits exact B2 register.', '« Déplorer » la panne et « saluer » le sang-froid offrent un contraste B2 très naturel.'),
        },
      ),
      mc(
        P.best,
        [
          '« Jamais je n’oublierai ce récital improvisé entre deux étages », a-t-il souri à la sortie.',
          '« Jamais je n’oublierai ce récital », a souri il à la sortie.',
          '« Jamais je n’oublierai ce récital », a-il souri à la sortie.',
          'Il a souri que : « Jamais je n’oublierai ce récital entre deux étages. »',
        ],
        {
          fr: 'Quelle forme d’incise avec pronom personnel est orthographiquement correcte ?',
          explain: b('Always insert -t- between a vowel-ending verb (a) and il/elle/on: « a-t-il souri ». Wait: in passé composé, insert -t- right between a and il -> a-t-il souri!', 'Entre « a » et « il/elle », on place obligatoirement -t- : « a-t-il souri ».'),
        },
      ),
      gap(
        P.completeText,
        'Un technicien ___ que le courant reviendrait sous trente minutes. À l’arrivée des secours, le responsable ___ la lenteur de l’alarme, mais ___ de la bonne humeur générale.',
        [['a assuré'], ['a déploré'], ['s’est félicité']],
        {
          choices: [
            ['a assuré', 'a déploré', 's’est étonné'],
            ['a déploré', 's’est félicité', 'a salué'],
            ['s’est félicité', 'a regretté', 'a refusé'],
          ],
          explain: b('A assuré (reassured), a déploré (regretted the slow alarm), s’est félicité de (welcomed the good spirits).', '« A assuré » (rassurer), « a déploré » (critiquer la lenteur) et « s’est félicité de » (se réjouir).'),
        },
      ),
      ord(
        P.order,
        '« Nous avons cru rester bloqués jusqu’à minuit », a confié un employé soulagé.',
        {
          tr: b('“We thought we would stay stuck until midnight,” shared a relieved employee.', '« Nous avons cru rester bloqués jusqu’à minuit », a confié un employé soulagé.'),
          extra: ['que'],
          explain: b('« Nous avons cru rester bloqués jusqu’à minuit », + a confié un employé soulagé.', 'Aucune conjonction « que » devant les guillemets ; incise inversée après la virgule.'),
        },
      ),
      pairs(
        P.match,
        [
          ['déplorer un incident', b('to express regret over an incident', 'regretter officiellement un problème')],
          ['saluer le sang-froid', b('to praise someone’s composure', 'féliciter pour le calme gardé en crise')],
          ['confier avec émotion', b('to share feelingly', 'raconter avec une touche personnelle')],
          ['préciser un horaire', b('to specify an exact time', 'donner une heure ou durée précise')],
        ],
      ),
      conj(
        'témoigner',
        b('Passé composé (giving an eyewitness account)', 'Passé composé (témoigner d’une scène)'),
        [
          ['j’', 'ai témoigné'],
          ['tu', 'as témoigné'],
          ['il / elle', 'a témoigné'],
          ['nous', 'avons témoigné'],
          ['vous', 'avez témoigné'],
          ['ils / elles', 'ont témoigné'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: avoir + témoigné.', 'Verbe régulier en -er : avoir + témoigné.'),
        },
      ),
    ],
    [
      b('Place the comma AFTER the closing guillemet, then invert the subject: « ... », a-t-il confié.', 'Placez la virgule APRÈS le guillemet fermant, puis inversez : « … », a-t-il confié.'),
      b('Insert -t- between a and il/elle/on (a-t-il souri), and NEVER combine « que » with « ... ».', 'Ajoutez -t- devant il/elle (a-t-il) et ne mélangez jamais « que » avec des guillemets.'),
      b('Match B2 reporting verbs to attitude: déplorer (critique), assurer (guarantee), confier (emotion), saluer (praise).', 'Choisissez le verbe selon l’intention : déplorer (critique), assurer (garantie), confier (émotion), saluer (éloge).'),
    ],
    [
      ['une incise', b('a reporting clause after a quote', 'courte mention du locuteur après les guillemets')],
      ['le sang-froid', b('composure / staying cool under pressure', 'calme maîtrisé dans une situation tendue')],
      ['déplorer', b('to deplore / express regret over', 'regretter vivement un dysfonctionnement')],
      ['pesant(e)', b('heavy / tense (silence or mood)', 'lourd, gênant (atmosphère)')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-08-l2-reported-speech-backshift', 'tef26-eea-08-l2-discours-rapporte-concordance'],
    b('Reported speech & past tense backshift', 'Discours rapporté et concordance des temps'),
    b('Compress witness explanations smoothly using indirect speech with accurate past-tense backshifts (imparfait, plus-que-parfait, conditionnel).', 'Condenser les explications des témoins au discours indirect en respectant la concordance des temps au passé.'),
    [
      b('Apply the three past backshift rules automatically after « a expliqué que / a affirmé que »', 'Appliquer automatiquement les trois règles de concordance après « a expliqué que »'),
      b('Combine one concise direct quote with one backshifted indirect statement seamlessly', 'Combiner avec fluidité une citation brève et une phrase au discours rapporté'),
      b('Keep tension high during rapid crisis scenes using concise tempo phrases', 'Maintenir la tension dans un incident soudain avec des repères rapides'),
    ],
    12,
    [
      trap(
        b('Don’t forget tense backshift in indirect speech!', 'N’oubliez pas la concordance des temps au discours indirect !'),
        b(
          'In past-tense narration, when the reporting verb is in the past (**Le patron a expliqué que...**), keeping present or future tenses (*qu’il va réparer / qu’il n’a rien vu*) breaks B2 grammar! Always backshift:\n• *« C’est urgent »* -> **que c’était urgent**\n• *« Un tuyau a cédé »* -> **qu’un tuyau avait cédé**\n• *« On rouvrira demain »* -> **qu’on rouvrirait le lendemain**.',
          'Quand le verbe introducteur est au passé (**Le gérant a expliqué que…**), conserver le présent ou le futur (*qu’il va fermer*) casse le niveau B2 ! Respectez toujours la concordance :\n• *« C’est urgent »* -> **que c’était urgent**\n• *« Un tuyau a cédé »* -> **qu’un tuyau avait cédé**\n• *« On rouvrira demain »* -> **qu’on rouvrirait le lendemain**.',
        ),
      ),
      tip(
        b('Direct quote vs Indirect summary: when to use each', 'Citation directe ou discours rapporté : lequel choisir ?'),
        b(
          'Use **direct speech** (`« ... »`) strictly for **emotion, surprise, or punchy humor** (one memorable sentence). Use **indirect reported speech** (`a précisé que...`) for **technical explanations, numbers, or future plans** so your article flows crisply without clutter.',
          'Gardez le **discours direct** (`« … »`) pour **l’émotion ou le trait d’esprit** (une phrase forte). Réservez le **discours rapporté** (`a précisé que…`) aux **explications techniques, chiffres ou promesses de reprise** afin de garder du rythme.',
        ),
      ),
      flash(
        b('Reported speech & rising tension vocabulary', 'Discours rapporté et lexique de la tension'),
        [
          ['affirmer que', b('to state / assert that', 'déclarer avec fermeté que')],
          ['indiquer que', b('to indicate / report that', 'signaler une information précise')],
          ['sous les regards médusés', b('under the stunned gaze of', 'devant des témoins figés de surprise')],
          ['en un instant', b('in an instant / in seconds', 'brusquement, en quelques secondes')],
          ['céder (une conduite a cédé)', b('to burst / give way (a pipe)', 'se casser sous la pression')],
          ['un rebondissement', b('a sudden plot twist / turn of events', 'changement brusque dans le cours des faits')],
        ],
      ),
      doc(
        LEAD_CAFE_PANNE,
        b('Which sentence reports the Strasbourg bistro manager’s explanation with spotless B2 backshift?', 'Quelle phrase rapporte l’explication du gérant strasbourgeois avec une concordance B2 sans faute ?'),
        [
          b('Le patron a expliqué que la conduite d’eau chaude avait cédé dix minutes plus tôt et qu’il cherchait aussitôt une solution pour les quinze sportifs.', 'Le patron a expliqué que la conduite d’eau chaude avait cédé dix minutes plus tôt et qu’il cherchait aussitôt une solution pour les quinze sportifs.'),
          b('Le patron a expliqué que la conduite cède maintenant et qu’il cherchera une solution demain soir.', 'Le patron a expliqué que la conduite cède maintenant et qu’il cherchera une solution demain soir.'),
          b('Le patron a dit que « nous avons de l’eau partout mais restez ici quand même ».', 'Le patron a dit que « nous avons de l’eau partout mais restez ici quand même ».'),
          b('Le patron avait expliqué qu’il n’a aucun client à Strasbourg ce samedi-là.', 'Le patron avait expliqué qu’il n’a aucun client à Strasbourg ce samedi-là.'),
        ],
        {
          explain: b('Backshifts past-prior burst to plus-que-parfait (avait cédé) and ongoing search to imparfait (cherchait) smoothly.', 'Concordance exacte : antériorité au plus-que-parfait (avait cédé) et action simultanée à l’imparfait (cherchait).'),
        },
      ),
      mc(
        P.best,
        [
          'En quelques instants, deux restaurateurs voisins ont dressé des tables sur le trottoir pour accueillir le club cycliste, tandis que les plombiers coupaient la vanne.',
          'Les quinze cyclistes ont réparé toute la plomberie eux-mêmes avant de cuisiner des pâtes.',
          'Tout le monde a couru dehors en criant et le bistro a été démoli le dimanche.',
          'Le gérant a expliqué qu’il ferme sa cuisine jusqu’à l’année prochaine sans servir personne.',
        ],
        {
          fr: 'Quelle suite combine au mieux tension crédible et entraide réaliste dans le centre de Strasbourg ?',
          explain: b('Quick neighbor-bistro solidarity on the sidewalk paired with plumbers shutting the valve turns crisis into warm press drama.', 'Réaction rapide des commerçants voisins et coupure de vanne offrent un rebondissement crédible.'),
        },
      ),
      gap(
        P.completeText,
        'La gérante a indiqué que la salle ___ encore inondée, qu’un artisan ___ la fuite un quart d’heure plus tôt et que le bistro ___ dès le lendemain midi.',
        [['était'], ['avait colmaté'], ['rouvrirait']],
        {
          choices: [
            ['était', 'est', 'sera'],
            ['avait colmaté', 'colmate', 'colmatera'],
            ['rouvrirait', 'rouvre', 'a rouvert'],
          ],
          explain: b('Ongoing state -> imparfait (était); prior repair -> plus-que-parfait (avait colmaté); future-in-past -> conditionnel présent (rouvrirait).', 'État simultané (était), antériorité (avait colmaté) et futur dans le passé (rouvrirait).'),
        },
      ),
      sort(
        b('Sort each line: Correct B2 tense backshift or Faulty backshift / punctuation.', 'Classez : Concordance B2 correcte ou Faute de concordance / ponctuation.'),
        [b('Correct B2 backshift', 'Concordance B2 correcte'), b('Faulty backshift / punctuation', 'Faute de temps ou ponctuation')],
        [
          ['Le chef a affirmé qu’il n’avait jamais connu une telle affluence.', 0],
          ['Le chef a affirmé qu’il ne voit jamais autant de clients hier soir.', 1],
          ['Elle a promis que l’équipe reviendrait dès le week-end suivant.', 0],
          ['Elle a promis que l’équipe reviendra l’été prochain sans faute.', 1],
          ['Le maire a indiqué que la rue demeurait fermée jusqu’à midi.', 0],
          ['Il a précisé que « nous allons fermer la rue toute la matinée ».', 1],
        ],
      ),
      ord(
        P.order,
        'La témoin a assuré qu’elle n’avait jamais vu une telle solidarité.',
        {
          tr: b('The witness assured that she had never seen such solidarity.', 'La témoin a assuré qu’elle n’avait jamais vu une telle solidarité.'),
          extra: ['n’a'],
          explain: b('La témoin + a assuré + qu’elle + n’avait jamais vu + une telle solidarité.', 'Concordance négative au plus-que-parfait : n’avait jamais vu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['conserver son sang-froid', b('to stay calm under pressure', 'garder son calme malgré l’urgence')],
          ['médusé(e)', b('dumbfounded / stunned', 'figé d’étonnement')],
          ['un dénouement', b('the outcome / resolution', 'manière dont une situation s’achève')],
          ['céder sous la pression', b('to give way / burst under pressure', 'se rompre soudainement (tuyau, corde)')],
        ],
      ),
      conj(
        'revenir',
        b('Conditionnel présent (future-in-the-past in reported speech: « a promis qu’il reviendrait »)', 'Conditionnel présent (futur dans le passé au discours rapporté)'),
        [
          ['je', 'reviendrais'],
          ['tu', 'reviendrais'],
          ['il / elle', 'reviendrait'],
          ['nous', 'reviendrions'],
          ['vous', 'reviendriez'],
          ['ils / elles', 'reviendraient'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular stem reviendr- + imparfait endings (-ais, -ait, -ions, -aient). Used constantly after « a promis que… »!', 'Radical irrégulier reviendr- + terminaisons de l’imparfait, indispensable après « a promis que… ».'),
        },
      ),
      mc(
        P.best,
        [
          'Le restaurateur a précisé que les dégâts restaient légers avant de sourire : « Grâce à nos voisins, nos cyclistes ont même eu droit au dessert. »',
          'Le restaurateur a précisé que « les dégâts restent légers et nos cyclistes ont eu droit au dessert ».',
          'Il a dit que les dégâts étaient légers et il a aussi dit que les voisins étaient gentils.',
          '« Les dégâts sont légers et les voisins ont apporté du dessert demain », a-t-il expliqué.',
        ],
        {
          fr: 'Quelle phrase combine avec le plus d’élégance discours rapporté (pour le constat technique) et citation brève (pour l’émotion) ?',
          explain: b('Uses indirect backshifted speech for the dry damage report and reserves the direct quote for the warm dessert punchline.', 'Discours indirect pour le constat matériel, puis guillemets directs pour le sourire final.'),
        },
      ),
    ],
    [
      b('Backshift verbs after a past reporting verb: présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel.', 'Appliquez la concordance au passé : présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel.'),
      b('Use indirect speech for logistics/repairs and save direct guillemets for emotion or punchy humor.', 'Réservez le discours indirect aux détails techniques et les guillemets directs à l’émotion.'),
      b('Watch future-in-past stems (reviendrait, rouvrirait, partirait) in promises and schedules.', 'Maîtrisez le conditionnel futur-dans-le-passé (reviendrait, rouvrirait) pour les promesses.'),
    ],
    [
      ['la concordance des temps', b('tense backshift / sequence of tenses', 'accord logique des temps dans le discours rapporté')],
      ['colmater une fuite', b('to seal / stop a leak', 'boucher rapidement un tuyau qui fuit')],
      ['médusé(e)', b('speechless / stunned', 'complètement sidéré devant un spectacle')],
      ['un rebondissement', b('an unexpected twist', 'nouvel événement qui relance l’action')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-08-l3-tension-and-sharp-closings', 'tef26-eea-08-l3-tension-et-chutes-percutantes'],
    b('Building tension & landing sharp closings', 'Créer la tension et réussir la chute'),
    b('Pace rising tension across stage and canal crisis leads, interview a stage director, and choose from four high-impact press closings.', 'Gérer le suspense dans des brèves de théâtre et de canal, recueillir la réaction d’un régisseur et maîtriser quatre chutes de presse B2.'),
    [
      b('Build rising dramatic tension cleanly in 2-3 tight sentences', 'Faire monter le suspense en deux ou trois phrases serrées'),
      b('Choose purposefully among four reliable press closings (la chute)', 'Maîtriser quatre chutes journalistiques efficaces selon le ton du récit'),
      b('Reject fairy-tale or moralizing clichés in favor of sharp press punchlines', 'Écarter fins naïves ou moralisatrices au profit d’une vraie chute de presse'),
    ],
    13,
    [
      card(
        b('Four High-Scoring B2 Press Closings (La Chute)', 'Quatre chutes journalistiques qui marquent le jury B2'),
        b(
          'Your last sentence leaves the examiner’s final impression. Choose one of four sharp newspaper endings:\n1. **Wry twist / humor**: *Seul regret du comédien : n’avoir jamais autant applaudi sa doublure.*\n2. **Concrete follow-up**: *Depuis, la troupe a décidé d’afficher le nom des deux artistes en haut de l’affiche.*\n3. **Community echo**: *La vidéo de l’ovation finale a déjà dépassé dix mille vues.*\n4. **Official follow-up**: *Les autorités fluviales inspecteront les deux arches dès lundi matin.*',
          'Votre dernière phrase laisse l’impression décisive. Choisissez parmi quatre chutes efficaces :\n1. **Clin d’œil ironique** : *Seul regret de l’acteur : avoir dû applaudir depuis la coulisse.*\n2. **Suite concrète** : *Dès le lendemain, le théâtre inscrivait le nom du remplaçant à l’affiche.*\n3. **Écho public** : *L’ovation a duré près de cinq minutes.*\n4. **Mesure officielle** : *Le port inspectera l’arche dès lundi.*',
        ),
      ),
      doc(
        LEAD_THEATRE_COULISSES,
        b('Which continuation sustains tension and stays consistent with LEAD_THEATRE_COULISSES (Québec City, 400 spectators, 10 minutes before curtain)?', 'Quelle suite soutient la tension tout en restant fidèle à LEAD_THEATRE_COULISSES (Québec, 400 spectateurs, 10 minutes avant le rideau) ?'),
        [
          b('Alors que les murmures redoublaient dans la salle, un jeune régisseur qui connaissait toutes les répliques par cœur a enfilé le costume en hâte et accepté de monter sur scène au pied levé.', 'Alors que les murmures redoublaient dans la salle, un jeune régisseur qui connaissait toutes les répliques par cœur a enfilé le costume en hâte et accepté de monter sur scène au pied levé.'),
          b('Les quatre cents spectateurs ont immédiatement quitté Québec pour aller voir un film à Montréal.', 'Les quatre cents spectateurs ont immédiatement quitté Québec pour aller voir un film à Montréal.'),
          b('Le comédien a retrouvé une voix d’opéra grâce à un verre d’eau froide après deux jours d’attente.', 'Le comédien a retrouvé une voix d’opéra grâce à un verre d’eau froide après deux jours d’attente.'),
          b('La direction a démoli le Grand Théâtre et remboursé les billets trois mois plus tard.', 'La direction a démoli le Grand Théâtre et remboursé les billets trois mois plus tard.'),
        ],
        {
          timer: 40,
          explain: b('Understudy/stage manager stepping in at short notice ("au pied levé") matches the 10-minute ticking clock and impatient audience.', 'Le régisseur qui connaît le texte et monte en scène « au pied levé » répond exactement à l’urgence des dix minutes.'),
        },
      ),
      doc(
        LEAD_BATEAU_CANAL,
        b('Which realistic turn advances LEAD_BATEAU_CANAL (Bruges sightseeing barge wedged under a stone arch)?', 'Quel rebondissement réaliste fait avancer LEAD_BATEAU_CANAL (péniche coincée à Bruges sous une arche) ?'),
        [
          b('Constatant que le niveau d’eau montait légèrement avec la marée, le capitaine a demandé aux vingt passagers de descendre sur le quai pour alléger l’embarcation avant de la dégager avec les pompiers.', 'Constatant que le niveau d’eau montait légèrement avec la marée, le capitaine a demandé aux vingt passagers de descendre sur le quai pour alléger l’embarcation avant de la dégager avec les pompiers.'),
          b('Les vingt touristes ont soulevé toute la péniche à bout de bras au-dessus du pont en pierre.', 'Les vingt touristes ont soulevé toute la péniche à bout de bras au-dessus du pont en pierre.'),
          b('Le capitaine a attendu six mois que l’hiver gèle le canal pour traverser à pied.', 'Le capitaine a attendu six mois que l’hiver gèle le canal pour traverser à pied.'),
          b('Le pont ancien de Bruges a été scié en deux pour laisser passer les touristes.', 'Le pont ancien de Bruges a été scié en deux pour laisser passer les touristes.'),
        ],
        {
          timer: 40,
          explain: b('Disembarking the 20 passengers to lighten draft while firefighters pull the vessel free fits maritime physics and press realism.', 'Faire descendre les vingt passagers pour alléger le tirant d’eau avec l’aide des pompiers reste concret et plausible.'),
        },
      ),
      mc(
        P.best,
        [
          'Après l’ovation finale, le metteur en scène a annoncé avec humour que le régisseur méritait désormais sa propre loge dès le lendemain.',
          'Tout le monde était content et cette belle soirée montre qu’il faut toujours apprendre son texte.',
          'Et voilà comment la pièce de Québec s’est terminée sans problème particulier.',
          'Les spectateurs ont oublié le comédien malade et ne sont plus jamais retournés au théâtre.',
        ],
        {
          fr: 'Quelle chute clôt le plus brillamment l’article sur le Grand Théâtre de Québec ?',
          explain: b('Warm, witty twist (giving the stage manager his own dressing room the next day) lands a memorable B2 closing.', 'Un clin d’œil complice (offrir sa propre loge au régisseur dès le lendemain) signe une chute B2 mémorable.'),
        },
      ),
      dlg(
        b('Backstage after the rescue show: capturing tension and humor', 'Dans les coulisses après le spectacle : capter tension et humour'),
        b('Arts reporter Sarah interviews stage director Karim moments after the final curtain in Québec City.', 'La journaliste Sarah interroge le metteur en scène Karim juste après le tombé de rideau à Québec.'),
        [['Sarah', 'f2'], ['Karim', 'm']],
        [
          [0, 'Karim, comment avez-vous réagi lorsque le comédien a perdu sa voix à dix minutes de l’entrée du public ?', 'Karim, how did you react when the lead actor lost his voice ten minutes before curtain?'],
          [1, {
            options: [
              'Mon cœur a raté un battement, mais notre régisseur connaissait chaque réplique par cœur et a enfilé le manteau en trois minutes chrono.',
              'Je suis parti boire un café en espérant que le public partirait sans rien dire.',
              'Nous avons lu le texte sur nos téléphones devant quatre cents personnes en silence.',
            ],
            explain: b('Visceral tension ("Mon cœur a raté un battement") + fast exact action ("en trois minutes chrono") gives punchy press texture.', 'Image vive (« mon cœur a raté un battement ») et chrono exact créent une tension immédiate.'),
          }],
          [0, 'Quel souvenir garderez-vous de cette soirée improbable ?', 'What memory will you keep from this improbable evening?'],
          [1, {
            options: [
              'Lorsque la salle entière s’est levée pour l’applaudir, l’acteur aphone souriait autant que s’il avait joué lui-même.',
              'C’était une catastrophe totale que nous préférons tous oublier dès demain.',
              'Il faut toujours boire du miel avant de monter sur scène au Québec.',
            ],
            explain: b('Touching visual detail (the voiceless actor smiling warmly during the standing ovation) makes an ideal closing echo.', 'Une image humaine forte (l’acteur aphone souriant durant l’ovation) fournit une chute parfaite.'),
          }],
        ],
      ),
      dict(
        '« Au moment de monter sur scène, personne n’osait plus respirer », a avoué la régisseuse.',
        {
          voice: 'f',
          hint: b('Notice French guillemets, the comma after », and feminine « régisseuse ».', 'Attention aux guillemets, à la virgule après » et à « régisseuse ».'),
        },
      ),
      gap(
        P.completeText,
        '___ lever de rideau, la tension est montée d’un cran. ___, le jeune remplaçant n’a pas hésité une seconde, si bien que le public ___ longuement sa performance.',
        [['À quelques minutes du'], ['Contre toute attente'], ['a salué']],
        {
          choices: [
            ['À quelques minutes du', 'Après la fin du', 'Faute de'],
            ['Contre toute attente', 'Par mégarde', 'En raison de'],
            ['a salué', 'a déploré', 'a suspendu'],
          ],
          explain: b('À quelques minutes du (minutes before curtain), Contre toute attente (against all odds), a salué (praised/applauded).', 'Chronologie serrée (« À quelques minutes du »), surprise (« Contre toute attente ») et verbe juste (« a salué »).'),
        },
      ),
      sort(
        b('Sort each sentence: Punchy B2 press closing or Weak / moralizing cliché.', 'Classez : Chute journalistique percutante ou Fin plate / moralisatrice.'),
        [b('Punchy B2 press closing', 'Chute percutante B2'), b('Weak / moralizing cliché', 'Fin plate / moralisatrice')],
        [
          ['Seul regret du capitaine : avoir manqué la meilleure photo de la journée.', 0],
          ['Cette histoire prouve qu’il faut toujours garder espoir dans la vie.', 1],
          ['Dès le lendemain, la municipalité a posé des capteurs de hauteur sous chaque arche.', 0],
          ['Et voilà comment tout s’est terminé de manière très positive pour tous.', 1],
          ['La vidéo de l’ovation improvisée circule déjà abondamment sur les réseaux locaux.', 0],
          ['Pour conclure, les gens solidaires sont vraiment admirables partout dans le monde.', 1],
        ],
      ),
      ord(
        P.order,
        'Sous les applaudissements nourris, le spectacle a pu débuter avec cinq minutes de retard.',
        {
          tr: b('To warm applause, the show was able to start only five minutes late.', 'Sous les applaudissements nourris, le spectacle a pu débuter avec cinq minutes de retard.'),
          extra: ['jamais'],
          explain: b('Sous les applaudissements nourris, + le spectacle + a pu débuter + avec cinq minutes de retard.', 'Collocation B2 soignée : « des applaudissements nourris » (sustained applause).'),
        },
      ),
      conj(
        'applaudir',
        b('Passé composé (applauding a sudden rescue performance)', 'Passé composé (applaudir une performance inattendue)'),
        [
          ['j’', 'ai applaudi'],
          ['tu', 'as applaudi'],
          ['il / elle', 'a applaudi'],
          ['nous', 'avons applaudi'],
          ['vous', 'avez applaudi'],
          ['ils / elles', 'ont applaudi'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ir verb: avoir + applaudi (two p’s, single i).', 'Verbe du 2e groupe : avoir + applaudi (deux p).'),
        },
      ),
    ],
    [
      b('Sustain tension before the turning point using ticking-clock phrases (À quelques minutes du..., Alors que les murmures...).', 'Entretenez le suspense avant le tournant par des repères courts (À quelques minutes du…).'),
      b('Choose purposefully among four endings: wry twist, concrete rule change, viral echo, or official follow-up.', 'Variez entre quatre chutes sûres : clin d’œil ironique, suite concrète, écho public ou suivi officiel.'),
      b('Never end with « Cette histoire prouve que… » or « Voilà, c’est fini ».', 'Bannissez les formules moralisatrices (« Cette histoire prouve que… »).'),
    ],
    [
      ['au pied levé', b('at short notice / impromptu', 'sur-le-champ, sans préparation préalable')],
      ['des applaudissements nourris', b('warm / sustained applause', 'applaudissements longs et enthousiastes')],
      ['le lever de rideau', b('curtain-up (start of a show)', 'début officiel d’une représentation')],
      ['aphone', b('voiceless / having lost one’s voice', 'qui n’a plus de voix pour parler')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-08-l4-quote-blending-workshop', 'tef26-eea-08-l4-atelier-dialogue-et-chute'],
    b('Workshop: pacing, quotes & sharp endings', 'Atelier : rythme, citations et chute nette'),
    b('Blend one crisp direct quote, one backshifted indirect statement, and a sharp closing in an 85-130 word Lyon Part-Dieu wedding race.', 'Combiner citation directe brève, discours rapporté au passé et chute vive dans un récit de 85 à 130 mots sur la gare de Lyon-Part-Dieu.'),
    [
      b('Apply the golden B2 balance: 1 direct quote + 1 indirect statement + 1 crisp closing', 'Respecter l’équilibre B2 : 1 citation directe + 1 discours rapporté + 1 chute nette'),
      b('Edit out fairy-tale endings and punctuation slips in draft continuations', 'Éliminer clichés naïfs et fautes de ponctuation lors de la relecture'),
      b('Draft a complete 85-130 word Lyon-to-Marseille press brief in 20-minute pace', 'Rédiger une suite complète de 85 à 130 mots sur le mariage entre Lyon et Marseille'),
    ],
    13,
    [
      tip(
        b('The Golden B2 Ratio inside 100-120 Words', 'Le dosage idéal en 100 à 120 mots'),
        b(
          'Avoid stuffing three long quotes into a 110-word story. Aim for this crisp press balance:\n• **1 indirect reported line** (`Le contrôleur a précisé qu’aucun train ne partirait avant midi`) for logistics.\n• **1 punchy direct quote** (`« Voir cent inconnus applaudir notre départ restera magnifique », a souri le marié`) for warmth.\n• **1 concrete closing image** (`Ils ont même reçu un bouquet offert par le fleuriste du hall`).',
          'Ne surchargez pas votre suite de longs dialogues. Visez cet équilibre net :\n• **1 phrase au discours rapporté** (`Le contrôleur a précisé qu’aucune rame ne partirait avant midi`) pour la logistique.\n• **1 citation directe brève** (`« Voir cent inconnus applaudir notre départ restera magnifique », a souri le marié`) pour l’émotion.\n• **1 image finale concrète** pour la chute.',
        ),
      ),
      doc(
        LEAD_MARIAGE_GARE,
        b('Which key constraints in LEAD_MARIAGE_GARE must remain consistent throughout your article?', 'Quelles contraintes précises de LEAD_MARIAGE_GARE doivent rester cohérentes tout au long de votre texte ?'),
        [
          b('Lyon Part-Dieu station, canceled high-speed train to Marseille, couple in wedding attire, and under three hours until the ceremony.', 'Gare de Lyon-Part-Dieu, TGV vers Marseille supprimé pour incident électrique, mariés en tenue et cérémonie dans moins de trois heures.'),
          b('Montréal airport, lost luggage, and a snowstorm blocking flights to Paris.', 'Aéroport de Montréal, valise égarée et tempête bloquant les vols vers Paris.'),
          b('Marseille harbor, a wedged tourist boat, and two hours before dinner.', 'Port de Marseille, péniche coincée et deux heures avant le dîner.'),
          b('A canceled wedding ceremony rescheduled to next winter in Lyon.', 'Une cérémonie annulée et reportée à l’hiver prochain à Lyon.'),
        ],
      ),
      mc(
        P.best,
        [
          'Le contrôleur a précisé qu’aucune rame ne partirait avant midi et que le trajet prendrait encore deux heures, plongeant le couple dans une vive inquiétude.',
          'Le contrôleur a dit que « aucun train partira avant midi et la route prend deux heures ».',
          'Aujourd’hui le contrôleur explique que le train vers Marseille n’arrive jamais à l’heure.',
          'Les mariés ont acheté une voiture neuve devant la gare et sont partis sans prévenir personne.',
        ],
        {
          fr: 'Quelle phrase rapporte efficacement l’annonce ferroviaire au discours indirect tout en créant la tension ?',
          explain: b('Indirect speech backshifts both verbs cleanly (partirait, prendrait) while capturing the couple’s rising panic.', 'Discours indirect parfaitement concordant (partirait, prendrait) qui installe la pression temporelle.'),
        },
      ),
      mc(
        P.best,
        [
          'Arrivés devant la mairie juste à l’heure, ils ont même reçu un bouquet improvisé offert par le fleuriste du hall avant leur départ.',
          'Et depuis ce samedi, le jeune couple vit heureux et a eu beaucoup d’enfants à Marseille.',
          'Cette histoire montre que prendre la voiture est toujours mieux que prendre le train.',
          'Voilà la fin magnifique de ce mariage incroyable en gare de Lyon.',
        ],
        {
          fr: 'Quelle chute finale remplace le plus brillamment le cliché « et ils vécurent heureux » ?',
          explain: b('Grounded arrival right on time + concrete detail of the station florist’s bouquet avoids every fairytale cliché.', 'L’arrivée à l’heure et le détail concret du bouquet offert par le fleuriste remplacent tout cliché.'),
        },
      ),
      gap(
        P.completeText,
        'Le haut-parleur a annoncé que le convoi ___. « Personne ne voulait laisser ce couple manquer sa cérémonie », ___ une voyageuse, ajoutant que la solidarité ___ toujours sa place sur les quais.',
        [['avait été supprimé'], ['a confié'], ['gardait']],
        {
          choices: [
            ['avait été supprimé', 'supprime', 'supprimera'],
            ['a confié', 'a confié que', 'a confier'],
            ['gardait', 'garde', 'gardera'],
          ],
          explain: b('Prior cancellation -> passive plus-que-parfait (avait été supprimé); direct quote tag -> a confié; reported general statement in past -> imparfait (gardait).', 'Passif antérieur (avait été supprimé), incise directe sans « que » (a confié) et imparfait de concordance (gardait).'),
        },
      ),
      sort(
        b('Sort each sentence: Effective quote / tension or Punctuation / backshift error.', 'Classez : Citation ou tension réussie ou Faute de ponctuation / concordance.'),
        [b('Effective quote / tension', 'Citation / tension réussie'), b('Punctuation / backshift error', 'Faute de ponctuation / temps')],
        [
          ['« En dix minutes, deux conducteurs nous ont tendu leurs clés », a raconté la mariée.', 0],
          ['La mariée a raconté que « deux conducteurs ont tendu leurs clés ».', 1],
          ['En un instant, les usagers du quai ont applaudi le départ précipité du convoi solidaire.', 0],
          ['Le chef de gare a confirmé que la ligne rouvre dans deux heures dès ce soir.', 1],
        ],
      ),
      ord(
        P.order,
        'Les voyageurs du quai ont aussitôt improvisé une haie d’honneur pour les mariés.',
        {
          tr: b('The passengers on the platform immediately improvised a guard of honor for the bride and groom.', 'Les voyageurs du quai ont aussitôt improvisé une haie d’honneur pour les mariés.'),
          extra: ['souvent'],
          explain: b('Les voyageurs du quai + ont aussitôt improvisé + une haie d’honneur + pour les mariés.', 'Image visuelle vive : « improviser une haie d’honneur » (form a cheering corridor).'),
        },
      ),
      conj(
        'improviser',
        b('Passé composé (improvising a quick celebration or rescue)', 'Passé composé (improviser un geste spontané)'),
        [
          ['j’', 'ai improvisé'],
          ['tu', 'as improvisé'],
          ['il / elle', 'a improvisé'],
          ['nous', 'avons improvisé'],
          ['vous', 'avez improvisé'],
          ['ils / elles', 'ont improvisé'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: avoir + improvisé.', 'Verbe régulier en -er : avoir + improvisé.'),
        },
      ),
      say(
        '« Voir cent inconnus applaudir notre départ restera le plus beau moment de la journée », a souri le marié.',
        b('“Seeing a hundred strangers applaud our departure will remain the best moment of the day,” smiled the groom.', '« Voir cent inconnus applaudir notre départ restera le plus beau moment de la journée », a souri le marié.'),
        { tip: b('Deliver the quote warmly, pause cleanly on the comma, then drop pitch slightly for « a souri le marié ».', 'Marquez une pause nette à la virgule avant de poser la voix sur « a souri le marié ». ') },
      ),
      write(
        b('Workshop: Continue the Lyon-to-Marseille wedding train story (85-130 words)', 'Atelier : poursuivre l’histoire des mariés à Lyon Part-Dieu (85-130 mots)'),
        b('Continue LEAD_MARIAGE_GARE: stuck at Lyon Part-Dieu station with under three hours before their Marseille ceremony after their train is canceled, a couple in wedding attire looks for help. Write 85-130 words blending one backshifted indirect announcement, rising tension, one short direct quote, and a sharp concrete closing.', 'Poursuivez LEAD_MARIAGE_GARE : bloqués en tenue de mariage à Lyon-Part-Dieu à moins de trois heures de leur cérémonie à Marseille, les fiancés apprennent la suppression de leur TGV. Rédigez 85 à 130 mots mêlant discours rapporté, tension, citation brève et chute concrète.'),
        85,
        130,
        [
          b('Preserves Lyon Part-Dieu, Marseille destination, 3-hour limit, and wedding attire', 'Fidèle à Lyon-Part-Dieu, Marseille, délai de 3 h et tenues de mariage'),
          b('1 indirect statement (backshifted) + 1 punctuated direct quote', '1 phrase au discours rapporté concordant + 1 citation directe bien ponctuée'),
          b('Crisp rising tension + concrete closing image (85-130 words)', 'Montée de tension nette et chute concrète sans cliché (85-130 mots)'),
        ],
        'En un instant, l’inquiétude a gagné les voyageurs témoins de la scène devant les panneaux d’affichage. Le contrôleur de service a aussitôt précisé qu’aucune rame ne partirait avant midi et que le trajet prendrait encore deux heures. Pris de panique, les fiancés ont lancé un appel à l’aide parmi les usagers présents. Contre toute attente, deux jeunes automobilistes qui roulaient vers le sud ont proposé leurs voitures, tandis que les passagers du quai improvisaient une haie d’honneur. « Voir cent inconnus applaudir notre départ restera le plus beau moment de la journée », a souri le marié. Arrivés juste à l’heure, ils ont même reçu un bouquet offert par le fleuriste de la gare.',
        {
          phrases: ['a aussitôt précisé qu’aucune', 'ne partirait', 'Contre toute attente,', 'a souri le marié'],
          modelNote: b('112 words: tight ticking-clock tension, spotless conditionnel backshifts, warm quote, and memorable station-florist closing.', '112 mots : urgence réaliste, concordance au conditionnel exacte, citation vivante et chute imagée.'),
        },
      ),
    ],
    [
      b('Balance Section A cleanly with 1 backshifted indirect line for logistics and 1 short direct quote for emotion.', 'Équilibrez 1 phrase au discours rapporté (logistique) et 1 citation brève (émotion).'),
      b('Watch compound backshifts when two clauses depend on one reporting verb (a précisé qu’... et que...).', 'Surveillez la concordance sur deux propositions coordonnées après « a précisé que… et que… ».'),
      b('Ground your final sentence in one concrete visual detail (a bouquet, a plaque, a clock) rather than moral platitudes.', 'Ancrez la chute dans un détail concret (bouquet, horloge, vitrine) plutôt qu’une banalité morale.'),
    ],
    [
      ['une haie d’honneur', b('a cheering guard of honor / corridor', 'rangée de personnes formant un passage d’accueil')],
      ['un trajet', b('a journey / trip duration', 'parcours entre un point de départ et d’arrivée')],
      ['pris de panique', b('seized by panic', 'soudain très effrayé face à l’urgence')],
      ['témoin de la scène', b('witnessing the scene', 'présent sur place au moment des faits')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-08-l5-graded-assignment', 'tef26-eea-08-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Quotes, Tension & Closings', 'Devoir noté type TEF : citations, tension et chute'),
    b('Complete a timed B2 TEF assessment on radio power failure, Colmar bell-tower chimes at 2 a.m., backshift and quote mastery, and a capstone article.', 'Réussir un devoir noté type TEF B2 sur coupure radio en direct, beffroi de Colmar à deux heures du matin, incises, concordance et rédaction finale.'),
    [
      b('Solve 8 timed B2 quote, tension, and reported-speech diagnostic items at exam speed', 'Réussir 8 items chronométrés B2 sur citations, tension et discours rapporté'),
      b('Apply backshifts, punctuation rules, and varied reporting verbs accurately', 'Appliquer avec exactitude concordance des temps, ponctuation et verbes introducteurs'),
      b('Deliver an 85-130 word Colmar bell-tower continuation with quote, indirect speech, and sharp chute in 20 minutes', 'Rédiger en 20 minutes une suite de 85 à 130 mots sur Colmar avec citation, discours rapporté et chute vive'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Witness Quotes, Tension & Closings', 'Devoir noté type TEF : citations, tension et chute'),
        b(
          '**Exam Conditions**: Complete the 8 timed B2 items carefully (zero guessing penalty on TEF), then write your **85-130 word** capstone continuation targeting **20 minutes** total so **40 minutes** remain for Section B. Include **1 brief direct quote**, **1 backshifted reported-speech sentence**, and **1 crisp closing** (*la chute*).',
          '**Conditions d’examen** : complétez les 8 items B2 chronométrés (aucun point négatif), puis rédigez votre article final (**85 à 130 mots**) en **20 minutes** afin de préserver **40 minutes** pour la section B. Intégrez **1 citation directe brève**, **1 discours rapporté concordant** et **1 chute nette**.',
        ),
      ),
      doc(
        LEAD_EXAM_PANNE_RADIO,
        b('Which sentence advances LEAD_EXAM_PANNE_RADIO (Montréal radio debate, 18 h 58, power surge) with strong tension and realism?', 'Quelle phrase prolonge LEAD_EXAM_PANNE_RADIO (Montréal, 18 h 58, studio en panne) avec tension et réalisme ?'),
        [
          b('Alors que les secondes s’égrenaient avant le journal de 19 heures, le réalisateur a improvisé une liaison de secours sur deux téléphones portables reliés à l’émetteur principal.', 'Alors que les secondes s’égrenaient avant le journal de 19 heures, le réalisateur a improvisé une liaison de secours sur deux téléphones portables reliés à l’émetteur principal.'),
          b('Les quatre invités ont chanté à capella dans le couloir jusqu’à minuit sans prévenir les auditeurs.', 'Les quatre invités ont chanté à capella dans le couloir jusqu’à minuit sans prévenir les auditeurs.'),
          b('La radio a déménagé ses studios à Québec dès 19 heures pour continuer la discussion.', 'La radio a déménagé ses studios à Québec dès 19 heures pour continuer la discussion.'),
          b('Tout le monde est rentré chez soi à 18 h 59 parce qu’il faisait trop sombre dans la salle.', 'Tout le monde est rentré chez soi à 18 h 59 parce qu’il faisait trop sombre dans la salle.'),
        ],
        {
          timer: 40,
          explain: b('Counts down the two remaining minutes before 7 p.m. and solves the studio outage plausibly via mobile backup.', 'Exploite le compte à rebours jusqu’à 19 heures avec une solution technique plausible.'),
        },
      ),
      doc(
        LEAD_EXAM_CLOCHER,
        b('Which detail in LEAD_EXAM_CLOCHER (Colmar, 2 a.m., 15-minute chime) must stay exact across your continuation?', 'Quel détail de LEAD_EXAM_CLOCHER (Colmar, 2 heures du matin, 15 minutes de carillon) doit rester intact ?'),
        [
          b('Colmar historic center, around 2 a.m., inspection workers, and a 15-minute continuous chime.', 'Centre historique de Colmar, vers deux heures du matin, ouvriers inspectant le mécanisme et sonnerie d’un quart d’heure.'),
          b('A cathedral fire in Strasbourg during a sunny Sunday afternoon.', 'Un incendie dans la cathédrale de Strasbourg un dimanche après-midi ensoleillé.'),
          b('A broken clock tower in Montréal ringing once at noon.', 'Une horloge cassée à Montréal sonnant un seul coup à midi.'),
          b('A midnight street festival authorized by the mayor of Colmar.', 'Une fête nocturne autorisée par la mairie de Colmar à minuit.'),
        ],
        {
          timer: 40,
          explain: b('Keep Colmar, 2 a.m., maintenance workers, and the unintended 15-minute chime anchored cleanly.', 'Respectez Colmar, deux heures du matin, les ouvriers d’inspection et le quart d’heure involontaire.'),
        },
      ),
      mc(
        P.best,
        [
          '« J’ai d’abord cru à un mariage en plein cœur de la nuit », a plaisanté une riveraine encore somnolente.',
          'Une riveraine a plaisanté que « j’ai cru à un mariage en pleine nuit ».',
          '« J’ai cru à un mariage en pleine nuit », a-elle plaisanté en ouvrant sa fenêtre.',
          '« J’ai cru à un mariage en pleine nuit. » la voisine a dit.',
        ],
        {
          timer: 40,
          fr: 'Quelle citation directe sur le carillon nocturne de Colmar respecte toutes les règles B2 de ponctuation ?',
          explain: b('Guillemets + comma outside + inverted verb + feminine subject without any que or -t- error.', 'Guillemets, virgule externe et incise inversée correcte sans « que ».'),
        },
      ),
      mc(
        P.best,
        [
          'La directrice technique de la radio a expliqué qu’un câble endommagé avait coupé l’alimentation mais que l’antenne reprendrait pleinement en cinq minutes.',
          'La directrice technique a expliqué qu’un câble coupe l’alimentation maintenant et que l’antenne reprendra bientôt.',
          'La directrice a expliqué que « nous avons perdu le courant et tout reviendra dans cinq minutes ».',
          'La directrice technique assurait déjà hier que personne ne pourrait réparer la régie.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase rapporte la panne radio de Montréal avec une concordance des temps irréprochable ?',
          explain: b('Prior cause -> plus-que-parfait (avait coupé); future recovery -> conditionnel présent (reprendrait).', 'Antériorité au plus-que-parfait (avait coupé) et futur dans le passé (reprendrait).'),
        },
      ),
      gap(
        P.completeText,
        'Le technicien a indiqué qu’une surtension ___ le système, que la diffusion ___ dans dix minutes et que la panne ne ___ que quelques instants.',
        [['avait coupé'], ['reprendrait'], ['s’était prolongée']],
        {
          choices: [
            ['avait coupé', 'coupe', 'coupera'],
            ['reprendrait', 'reprend', 'a repris'],
            ['s’était prolongée', 'se prolonge', 'prolongerait'],
          ],
          explain: b('Avait coupé (prior surge), reprendrait (future-in-past resumption), s’était prolongée (prior duration with feminine agreement for la panne).', 'Plus-que-parfait (avait coupé), futur dans le passé (reprendrait) et accord féminin (s’était prolongée).'),
        },
      ),
      gap(
        P.completeText,
        'Le chef d’équipe ___ exactement la cause technique de l’incident. Le maire ___ ce réveil nocturne, tandis que la scène se concluait ___ des habitants rassurés.',
        [['a précisé'], ['a déploré'], ['sous les rires']],
        {
          choices: [
            ['a précisé', 'a applaudi', 'a interdit'],
            ['a déploré', 's’est félicité', 'a salué'],
            ['sous les rires', 'à parts égales', 'par mégarde'],
          ],
          explain: b('A précisé (specified technical cause), a déploré (regretted night wakeup), sous les rires (amid good-natured laughter).', '« A précisé » la cause, « a déploré » le réveil, et conclusion souriante « sous les rires ».'),
        },
      ),
      ord(
        P.order,
        'Le maire a reconnu avec humour que personne n’avait manqué le réveil ce matin-là.',
        {
          tr: b('The mayor acknowledged with humor that nobody had missed their alarm that morning.', 'Le maire a reconnu avec humour que personne n’avait manqué le réveil ce matin-là.'),
          extra: ['jamais'],
          explain: b('Le maire + a reconnu avec humour + que personne + n’avait manqué le réveil ce matin-là.', 'Négation « personne… ne » (sans « jamais ») avec concordance au plus-que-parfait.'),
        },
      ),
      conj(
        'reconnaître',
        b('Passé composé (acknowledging an amusing mistake or fact)', 'Passé composé (reconnaître un fait avec humour)'),
        [
          ['j’', 'ai reconnu'],
          ['tu', 'as reconnu'],
          ['il / elle', 'a reconnu'],
          ['nous', 'avons reconnu'],
          ['vous', 'avez reconnu'],
          ['ils / elles', 'ont reconnu'],
        ],
        {
          given: [0, 3],
          explain: b('Avoir + reconnu (no circumflex on the past participle).', 'Auxiliaire avoir + participe passé reconnu.'),
        },
      ),
      dict(
        'La directrice technique a indiqué que la panne provenait d’un câble sectionné.',
        {
          voice: 'm',
          hint: b('Watch imparfait « provenait » and circumflex on « câble ».', 'Attention à l’imparfait « provenait » et à l’accent circonflexe de « câble ».'),
        },
      ),
      write(
        b('Capstone TEF Section A: The Colmar 2 a.m. Bell Tower (85-130 words)', 'Épreuve finale section A : le beffroi de Colmar à 2 h du matin (85-130 mots)'),
        b('Continue LEAD_EXAM_CLOCHER in 20 minutes: around 2 a.m. in Colmar, workers inspecting the old town-hall bell tower accidentally trigger a 15-minute chime across the sleeping center. Write 85-130 words combining immediate neighborhood tension, one backshifted technical explanation, one brief quote, and a wry closing.', 'Poursuivez LEAD_EXAM_CLOCHER en 20 minutes : vers 2 h du matin à Colmar, des ouvriers déclenchent par erreur le carillon du beffroi pendant quinze minutes. Rédigez 85 à 130 mots mêlant réveil du quartier, explication au discours rapporté concordant, brève citation et chute souriante.'),
        85,
        130,
        [
          b('Preserves Colmar, 2 a.m., maintenance workers, and 15-minute chime', 'Fidèle à Colmar, 2 h du matin, aux ouvriers et au quart d’heure de sonnerie'),
          b('Includes 1 backshifted indirect speech clause + 1 punctuated direct quote', 'Comprend 1 discours rapporté concordant + 1 citation directe bien ponctuée'),
          b('Varied reporting verbs + sharp journalistic closing (85-130 words)', 'Verbes introducteurs variés et chute nette en 85 à 130 mots'),
        ],
        'En quelques instants, des dizaines de fenêtres se sont éclairées sur la place tandis que plusieurs riverains descendaient en pyjama. L’électricien responsable a expliqué qu’un câble oxydé avait bloqué le relais automatique et qu’il ne parvenait pas à couper le courant immédiatement. Au pied de la tour, le maire a déploré ce réveil brutal tout en saluant la réactivité de l’équipe qui a fini par stopper le vacarme. « J’ai cru à un mariage au milieu de la nuit », a plaisanté une voisine encore somnolente. Selon la municipalité, les travaux reprendront désormais exclusivement en plein après-midi, afin que personne ne manque son réveil une deuxième fois.',
        {
          phrases: ['a expliqué qu’un câble oxydé avait bloqué', 'a déploré ce réveil', 'a plaisanté une voisine', 'afin que personne ne manque'],
          modelNote: b('105 words: blends neighborhood tension, flawless indirect speech, varied reporting verbs, wry quote, and dual concrete/humorous closing.', '105 mots : scène vivante, concordance exacte, verbes variés, citation souriante et chute double (mesure municipale + clin d’œil).'),
        },
      ),
    ],
    [
      b('Reserve direct guillemets for vivid emotion or humor, and use indirect backshifted speech for technical causes.', 'Réservez les guillemets directs à l’émotion ou à l’humour, et le discours rapporté aux causes techniques.'),
      b('Always check punctuation on quotes: comma after », inverted verb, and -t- before il/elle/on.', 'Vérifiez chaque incise : virgule après », sujet inversé et -t- devant il/elle/on.'),
      b('Combine a concrete municipal/official measure with a wry closing twist for standout B2 endings.', 'Associez décision pratique et clin d’œil final pour une chute B2 mémorable.'),
      b('Finish Section A within 20 minutes so Section B gets 40 full minutes.', 'Bouclez la section A en 20 minutes afin de préserver 40 minutes pour la section B.'),
    ],
    [
      ['un beffroi', b('a municipal belfry / bell tower', 'tour municipale abritant une horloge et des cloches')],
      ['un riverain', b('a local resident living nearby', 'habitant d’une rue ou place voisine')],
      ['le vacarme', b('loud din / uproar', 'bruit très fort et désagréable')],
      ['somnolent(e)', b('drowsy / half-asleep', 'à moitié endormi, engourdi de sommeil')],
      ['une surtension', b('an electrical power surge', 'hausse brutale de tension électrique')],
    ],
  ),
];

export default lessons;

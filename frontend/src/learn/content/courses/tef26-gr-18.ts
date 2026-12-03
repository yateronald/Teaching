import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF C1 Reading and Listening (NCLC 9-10+), dense biographies, historical features, and investigative press reports rely on literary and journalistic verb tenses that rarely appear in beginner dialogues: passé simple, passé antérieur, futur dans le passé, and the unconfirmed-fact conditional (conditionnel journalistique). Learn to decode every tense signal in seconds without falling for false certainty.',
    'Au niveau C1 du TEF (NCLC 9-10+), portraits culturels, récits historiques et articles d’enquête emploient des temps absents des dialogues courants : passé simple, passé antérieur, futur dans le passé et conditionnel d’information non confirmée. Apprenez à décoder immédiatement ces valeurs temporelles et modales sans contresens sur le degré de certitude.',
  ),
  outcomes: [
    b('Identify high-frequency 3rd-person passé simple and passé antérieur verbs on sight in C1 press extracts', 'Reconnaître à vue le passé simple et le passé antérieur dans la presse et les biographies C1'),
    b('Separate unconfirmed allegations (conditionnel journalistique) from established facts in TEF CE and CO', 'Distinguer rumeur et fait confirmé grâce au conditionnel d’information non confirmée'),
    b('Decode futur dans le passé and reported anteriority in past-tense press summaries', 'Décoder le futur dans le passé et l’antériorité dans le discours rapporté au passé'),
    b('Interpret literary inversions and subjunctive triggers like n’eût été or eût-il fallu accurately', 'Interpréter les tournures soutenues (n’eût été, eût-il fallu) sans erreur de lecture'),
  ],
};

const DOC_BIO: Doc = {
  look: 'article',
  title: b('Portrait historique - Les débuts d’une pionnière à Montréal', 'Portrait historique - Les débuts d’une pionnière à Montréal'),
  text: 'Arrivée à Ville-Marie en 1653, Marguerite Bourgeoys dut d’abord convaincre les autorités locales qu’une école ouverte à tous répondait à un besoin urgent. Dès qu’elle eut obtenu une modeste grange de pierre, elle y ouvrit les premières classes en 1658. L’entreprise connut maintes difficultés matérielles, mais sa détermination tint bon et la congrégation parvint à essaimer dans toute la colonie.',
};

const DOC_DISPATCH: Doc = {
  look: 'article',
  title: b('Dépêche économique - Projet de fusion bancaire en suspens', 'Dépêche économique - Projet de fusion bancaire en suspens'),
  text: 'Selon des sources proches du dossier, les dirigeants des deux banques régionales auraient suspendu leurs pourparlers tard mercredi soir. Le conseil d’administration s’est effectivement réuni en séance extraordinaire hier matin, mais un désaccord sur le maintien des succursales rurales bloquerait encore la signature finale. Aucun porte-parole n’a confirmé ces informations à ce stade.',
};

const DOC_ESSAY: Doc = {
  look: 'page',
  title: b('Extrait d’essai - La naissance du rail transcontinental', 'Extrait d’essai - La naissance du rail transcontinental'),
  text: 'Les ingénieurs savaient déjà que l’hiver des Rocheuses mettrait à rude épreuve leurs tracés initiaux. Dès que le Parlement eut voté les crédits supplémentaires, les chantiers reprirent à un rythme soutenu. N’eût été l’arrivée tardive des traverses d’acier venues de l’Est, le tronçon occidental aurait sans doute été achevé dès l’automne suivant.',
};

const DOC_INQUIRY: Doc = {
  look: 'article',
  title: b('Enquête - Zone floue autour du port de Tadoussac', 'Enquête - Zone floue autour du port de Tadoussac'),
  text: 'La commission maritime a confirmé que le quai principal ferma le 14 novembre après qu’une fissure eut été repérée sous la pile nord. Deux mois plus tôt, le cabinet d’audit avait pourtant assuré que la structure supporterait sans risque une saison complète. D’après un courriel interne non authentifié, un ingénieur junior aurait signalé l’anomalie dès septembre, mais sa note serait restée sans réponse.',
};

const C = 'tef26-gr-18';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-18-l1-passe-simple', 'tef26-gr-18-l1-passe-simple-fr'],
    b('Decoding the passé simple & passé antérieur on sight', 'Décoder passé simple et passé antérieur en lecture rapide'),
    b('Master irregular 3rd-person passé simple stems (sut, crut, dut, vécut, vint) in press biographies and history.', 'Reconnaître aussitôt les formes du passé simple et du passé antérieur dans les portraits et récits C1.'),
    [
      b('Link tricky 3rd-person passé simple forms (sut, dut, parvint, vécut) back to their infinitive', 'Identifier instantanément l’infinitif de verbes irréguliers au passé simple (sut, dut, parvint, vécut)'),
      b('Contrast passé simple (bounded event) with imparfait (background) and passé antérieur (immediate prior act)', 'Opposer passé simple (fait borné), imparfait (décor) et passé antérieur (antériorité immédiate)'),
      b('Avoid homophone traps like durent (devoir) vs durèrent (durer)', 'Éviter les confusions proches comme durent (devoir) et durèrent (durer)'),
    ],
    12,
    [
      exam(
        b('Why TEF C1 tests recognition rather than composition in the passé simple', 'Pourquoi le TEF C1 teste le repérage du passé simple'),
        b(
          'You will **never** be asked to write a TEF Section A or Section B essay in the *passé simple*. However, C1 Reading passages (cultural portraits, historical features, book excerpts) and radio documentaries regularly use 3rd-person *passé simple* (**fut, devint, sut, parvint, entreprirent**) and *passé antérieur* (**eut achevé**). Confusing **durent** (*they had to*) with **durèrent** (*they lasted*) flips the whole meaning of a question.',
          'Au TEF, vous n’avez jamais à rédiger vos lettres au *passé simple*. En revanche, les textes C1 (portraits historiques, chroniques culturelles, essais) emploient couramment la 3e personne du *passé simple* (**fut, devint, sut, parvint, entreprirent**) et le *passé antérieur* (**eut achevé**). Confondre **durent** (*devoir*) et **durèrent** (*durer*) provoque un contresens immédiat.',
        ),
      ),
      card(
        b('The four passé simple families (3rd person singular / plural)', 'Les quatre familles du passé simple (3e personne)'),
        b(
          'Focus your recognition on the 3rd-person endings **-a / -èrent**, **-it / -irent**, **-ut / -urent**, and **-int / -inrent**.',
          'Concentrez votre repérage sur les terminaisons de 3e personne : **-a / -èrent**, **-it / -irent**, **-ut / -urent** et **-int / -inrent**.',
        ),
        {
          table: {
            head: [b('Ending pattern', 'Terminaison'), b('Key irregulars', 'Irréguliers clés'), b('Infinitive', 'Infinitif')],
            rows: [
              ['-a / -èrent', 'fonda / fondèrent, légua', 'fonder, léguer (tous les verbes en -er)'],
              ['-it / -irent', 'fit / firent, prit / prirent, mit / mirent, vit / virent', 'faire, prendre, mettre, voir'],
              ['-ut / -urent', 'fut, eut, sut, dut, crut, connut, vécut, put', 'être, avoir, savoir, devoir, croire, connaître, vivre, pouvoir'],
              ['-int / -inrent', 'vint / vinrent, tint / tinrent, devint, parvint', 'venir, tenir, devenir, parvenir'],
            ],
          },
          ex: [
            ['Dès qu’elle eut signé le bail, elle entreprit les travaux.', 'As soon as she had signed the lease, she began the renovations (passé antérieur -> passé simple).'],
            ['Ils ne surent jamais qui avait divulgué le manuscrit.', 'They never found out who had leaked the manuscript (savoir).'],
          ],
        },
      ),
      flash(
        b('Essential passé simple forms for C1 reading', 'Formes clés du passé simple en lecture C1'),
        [
          ['il sut / ils surent', b('he/they learned / found out (savoir)', 'passé simple de savoir')],
          ['elle dut / elles durent', b('she/they had to (devoir)', 'passé simple de devoir')],
          ['il parvint / ils parvinrent', b('he/they succeeded in (parvenir)', 'passé simple de parvenir')],
          ['ils entreprirent', b('they undertook (entreprendre)', 'passé simple d’entreprendre')],
          ['elles vécurent', b('they lived / experienced (vivre)', 'passé simple de vivre')],
          ['il crut / ils crurent', b('he/they believed (croire)', 'passé simple de croire')],
        ],
      ),
      doc(
        DOC_BIO,
        b('In DOC_BIO, what is the accurate meaning of « dut », « eut obtenu », and « tint bon »?', 'Dans ce portrait historique, que signifient respectivement « dut », « eut obtenu » et « tint bon » ?'),
        [
          b('She had to persuade authorities; once she had secured a barn, she opened classes; her resolve held firm.', 'Elle fut obligée de convaincre les autorités ; sitôt une grange obtenue, elle ouvrit des classes ; sa détermination résista.'),
          b('She doubted local authorities; she refused the stone barn; the congregation collapsed quickly.', 'Elle douta des autorités ; elle refusa la grange ; la congrégation disparut rapidement.'),
          b('She waited decades before securing a barn, while classes remained closed until 1658.', 'Elle attendit plusieurs décennies avant d’obtenir une grange, sans ouvrir de classes.'),
          b('She lasted only a few months in Ville-Marie before returning to France.', 'Elle ne resta que quelques mois à Ville-Marie avant de repartir en France.'),
        ],
        {
          explain: b('« Dut » = devoir (had to); « dès qu’elle eut obtenu » = passé antérieur (immediately after obtaining); « tint bon » = tenir bon (held firm).', '« Dut » (devoir), « eut obtenu » (passé antérieur : antériorité immédiate) et « tint bon » (tenir bon = résister).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The negotiations had to resume in private because public talks broke down.', 'Les négociations furent contraintes de reprendre à huis clos après l’échec public.'),
          b('The negotiations lasted four full days behind closed doors.', 'Les négociations durèrent quatre jours entiers à huis clos.'),
          b('The negotiators doubted that private talks would ever start.', 'Les négociateurs doutaient que les discussions reprennent un jour.'),
          b('The public talks were cancelled permanently after four days.', 'Les discussions publiques furent définitivement annulées.'),
        ],
        {
          fr: 'Dans une chronique historique : « Les négociations durent reprendre à huis clos après la rupture des pourparlers publics. »',
          explain: b('« Durent » (no accent!) is the passé simple of « devoir » (had to); « durèrent » is from « durer » (lasted).', '« Durent » vient de « devoir » (être contraint de), à ne pas confondre avec « durèrent » (verbe « durer »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['il sut', b('savoir (found out / knew)', 'savoir')],
          ['elle dut', b('devoir (had to)', 'devoir')],
          ['ils vinrent', b('venir (came)', 'venir')],
          ['il vécut', b('vivre (lived)', 'vivre')],
          ['elle prit', b('prendre (took)', 'prendre')],
          ['ils firent', b('faire (did / made)', 'faire')],
        ],
      ),
      conj(
        'venir',
        b('passé simple', 'passé simple'),
        [
          ['je', 'vins'],
          ['tu', 'vins'],
          ['il / elle', 'vint'],
          ['nous', 'vînmes'],
          ['vous', 'vîntes'],
          ['ils / elles', 'vinrent'],
        ],
        {
          given: [0, 3, 4],
          explain: b('Notice the nasal stem « vin- » (singular) and « vinrent » (3rd plural) - shared by tenir, devenir, parvenir, revenir!', 'Radical nasal « vin- » partagé par toute la famille de venir et tenir (vint / vinrent, tint / tinrent).'),
        },
      ),
      gap(
        P.completeText,
        'En 1924, la chercheuse ___ une figure majeure de son domaine : elle ___ bientôt concevoir un nouvel instrument, tandis que ses élèves ___ des travaux comparables à Québec.',
        [['devint'], ['sut'], ['entreprirent']],
        {
          choices: [
            ['devint', 'devenait', 'deviendra'],
            ['sut', 'savait', 'sera'],
            ['entreprirent', 'entreprenaient', 'entreprennent'],
          ],
          explain: b('Completed historical milestones in sequence call for passé simple: devint (devenir), sut (savoir), entreprirent (entreprendre).', 'Étapes historiques successives et achevées au passé simple : devint, sut, entreprirent.'),
        },
      ),
      sort(
        b('Sort each clause: Passé simple (completed milestone) vs Imparfait (ongoing setting / habit).', 'Classez chaque proposition : passé simple (fait achevé) ou imparfait (décor / durée).'),
        [b('Passé simple (event)', 'Passé simple (événement)'), b('Imparfait (background)', 'Imparfait (cadre / habitude)')],
        [
          ['Le décret parut au journal officiel le 3 mai.', 0],
          ['La capitale connaissait alors une forte croissance.', 1],
          ['Les deux ministres conclurent un accord historique.', 0],
          ['Chaque hiver, les routes restaient coupées trois semaines.', 1],
          ['Une crise soudaine éclata dès le lendemain.', 0],
        ],
      ),
      ord(
        P.order,
        'Dès qu’elle obtint ce financement, l’équipe entreprit des fouilles archéologiques.',
        {
          tr: b('As soon as she obtained this funding, the team undertook archaeological excavations.', 'Dès qu’elle obtint ce financement, l’équipe entreprit des fouilles archéologiques.'),
          extra: ['obtenait'],
          explain: b('Dès qu’elle + obtint (passé simple) + ce financement, + l’équipe entreprit…', 'Action ponctuelle déclenchant aussitôt la suivante : deux passés simples (obtint / entreprit).'),
        },
      ),
    ],
    [
      b('Master the four 3rd-person passé simple families (-a/-èrent, -it/-irent, -ut/-urent, -int/-inrent) for instant C1 reading speed.', 'Maîtrisez les quatre familles de 3e personne du passé simple pour lire vite au niveau C1.'),
      b('Never confuse « durent » (devoir) with « durèrent » (durer) or « crurent » (croire) with « crûrent » (croître).', 'Distinguez « durent » (devoir) de « durèrent » (durer) et « sut » (savoir) de « fut » (être).'),
      b('Dès que / aussitôt que + passé antérieur (eut fait) marks an action completed immediately before a passé simple event.', 'Dès que / aussitôt que + passé antérieur (eut fait) marque l’antériorité immédiate avant un passé simple.'),
    ],
    [
      ['durent (devoir)', b('they had to', 'furent obligés de')],
      ['parvenir à', b('to succeed in / reach', 'réussir à, atteindre')],
      ['tenir bon', b('to hold firm / stand fast', 'résister sans céder')],
      ['essaimer', b('to spread / branch out', 'se répandre à partir d’un foyer')],
      ['maintes (difficultés)', b('numerous / many', 'de nombreuses')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-18-l2-journalistic-conditional', 'tef26-gr-18-l2-conditionnel-journalistique'],
    b('The journalistic conditional: unconfirmed facts & press hedging', 'Le conditionnel journalistique : rumeur et information non confirmée'),
    b('Spot when French media use conditionnel présent or passé to signal allegations rather than verified facts or hypotheses.', 'Distinguer dans la presse et la radio C1 l’information non confirmée, l’hypothèse irréelle et le fait avéré.'),
    [
      b('Recognize conditionnel présent and passé as press markers of unverified allegations', 'Identifier le conditionnel présent et passé comme marqueurs d’information non confirmée'),
      b('Avoid confusing the journalistic conditional with an unreal « si » hypothesis', 'Ne pas confondre conditionnel journalistique et hypothèse irréelle avec « si »'),
      b('Decode epistemic hedging adverbs and attributions (selon nos informations, sous réserve de)', 'Repérer les locutions de prudence journalistique (selon des sources concordantes, sous réserve de)'),
    ],
    12,
    [
      exam(
        b('One of the most frequent C1 traps in TEF Reading and Listening', 'Un classique absolu du TEF C1 en lecture et en écoute'),
        b(
          'In TEF Compréhension Écrite and Compréhension Orale, a radio anchor or journalist reports: *« Le directeur **aurait dissimulé** ces pertes et la filiale **serait** sur le point de fermer. »* The test then asks: *Is the closure certain?* The answer is **NO!** French journalism uses **conditionnel présent / passé** to distance the reporter from **unconfirmed claims, leaks, or rumours**.',
          'Dans les épreuves C1 du TEF, un présentateur ou journaliste écrit : *« Le directeur **aurait dissimulé** ces pertes et la filiale **serait** sur le point de fermer. »* La question demande aussitôt si la fermeture est certaine : **NON !** Le **conditionnel journalistique** signale que l’information reste **non confirmée, alléguée ou issue d’une source anonyme**.',
        ),
      ),
      trap(
        b('Do not confuse the three values of « aurait + participe passé »', 'Ne confondez pas les trois valeurs de « aurait + participe passé »'),
        b(
          '1. **Unconfirmed press allegation** (no *si* clause, attribution like *selon*, *d’après*): *D’après l’enquête, le suspect **aurait agi** seul.* (= allegedly acted alone).\n2. **Unreal past hypothesis** (linked to *si + plus-que-parfait*): *S’il avait prévenu, nous **aurions agi**.* (= would have acted).\n3. **Regret or reproach**: *Il **aurait dû** avertir le comité.* (= ought to have warned).',
          '1. **Information non confirmée** (sans condition en *si*, souvent avec *selon*, *d’après*) : *Selon le journal, le suspect **aurait agi** seul.*\n2. **Hypothèse irréelle** (liée à *si + plus-que-parfait*) : *S’il avait prévenu, nous **aurions agi**.*\n3. **Regret ou reproche** : *Il **aurait dû** avertir le comité.*',
        ),
      ),
      flash(
        b('Press hedging markers & conditional phrases', 'Marqueurs de prudence journalistique'),
        [
          ['aurait pris la décision', b('allegedly made the decision', 'décision rapportée sans confirmation officielle')],
          ['serait sur le point de', b('is reportedly about to', 'serait prêt à (non confirmé)')],
          ['selon des sources concordantes', b('according to corroborating sources', 'd’après plusieurs sources indépendantes')],
          ['sous réserve de confirmation', b('subject to confirmation', 'en attendant une vérification officielle')],
          ['d’après un document divulgué', b('according to a leaked document', 'selon une pièce ayant fuité')],
          ['se verrait contraint de', b('would reportedly be forced to', 'risquerait d’être obligé de')],
        ],
      ),
      hear(
        'Flash info de 13 heures : selon des sources proches du dossier, la compagnie aérienne aurait suspendu ses vols vers Toronto dès ce matin, et les négociateurs seraient actuellement réunis au ministère. Aucun porte-parole n’a encore confirmé ces éléments ; le PDG devrait toutefois s’exprimer en fin d’après-midi.',
        b('What can listeners treat as strictly verified vs unconfirmed in this bulletin?', 'Qu’est-ce qui relève de l’allégation non confirmée dans ce flash radio ?'),
        [
          b('Both the flight suspension and the current ministry meeting remain unconfirmed reports awaiting official comment.', 'La suspension des vols et la réunion au ministère restent des informations non confirmées à ce stade.'),
          b('The CEO already held a press conference this morning to announce flight cancellations.', 'Le PDG a déjà tenu une conférence de presse ce matin pour confirmer les annulations.'),
          b('The airline’s spokesperson officially validated the suspension of Toronto flights.', 'Le porte-parole a officiellement confirmé l’arrêt des vols vers Toronto.'),
          b('Negotiators decided not to meet at the ministry today.', 'Les négociateurs ont renoncé à se réunir au ministère aujourd’hui.'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('« Aurait suspendu » + « seraient réunis » + « aucun porte-parole n’a confirmé » clearly signal unconfirmed reports.', '« Aurait suspendu » et « seraient réunis » expriment des faits non confirmés (« aucun porte-parole n’a confirmé »).'),
        },
      ),
      doc(
        DOC_DISPATCH,
        b('In DOC_DISPATCH, which event is presented as an established fact?', 'Dans cette dépêche, quel fait est présenté comme officiellement avéré ?'),
        [
          b('The board of directors held an extraordinary meeting yesterday morning.', 'Le conseil d’administration s’est réuni en séance extraordinaire hier matin.'),
          b('Senior executives definitely broke off merger talks Wednesday night.', 'Les dirigeants ont certainement rompu les négociations mercredi soir.'),
          b('Rural branch closures have officially blocked the deal permanently.', 'La fermeture des agences rurales a officiellement fait échouer l’accord.'),
          b('A spokesperson confirmed that the signature will happen tomorrow.', 'Un porte-parole a confirmé la signature pour demain.'),
        ],
        {
          explain: b('« S’est effectivement réuni » (passé composé indicative) is stated as fact; « auraient suspendu » and « bloquerait » (conditionals) remain unconfirmed!', 'Seule la réunion d’hier matin (« s’est effectivement réuni » à l’indicatif) est avérée ; « auraient suspendu » et « bloquerait » sont au conditionnel d’incertitude.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('It is an unverified claim alleging that the firm concealed losses for three fiscal years.', 'C’est une information non confirmée selon laquelle l’entreprise a caché ses pertes durant trois exercices.'),
          b('The firm would conceal losses if auditors visited next year.', 'L’entreprise cacherait ses pertes si des auditeurs venaient l’an prochain.'),
          b('Auditors have proved in court that the firm concealed three years of losses.', 'La justice a officiellement prouvé que l’entreprise a dissimulé ces pertes.'),
          b('The firm nearly concealed its losses, yet reported them on time.', 'L’entreprise a failli cacher ses pertes mais les a finalement déclarées.'),
        ],
        {
          fr: 'Dans un article économique : « D’après une source anonyme, la société aurait dissimulé ces pertes pendant trois exercices. »',
          explain: b('Attribution (« D’après une source anonyme ») + past conditional (« aurait dissimulé ») = unconfirmed press allegation.', '« D’après une source anonyme » + conditionnel passé = fait allégué mais non encore vérifié.'),
        },
      ),
      sort(
        b('Sort each headline by its grammatical value: Confirmed fact, Unconfirmed report, or Unreal hypothesis.', 'Classez chaque titre : fait confirmé, rumeur / info non confirmée, ou hypothèse irréelle.'),
        [b('Confirmed fact (indicative)', 'Fait confirmé (indicatif)'), b('Unconfirmed report (press cond.)', 'Info non confirmée (cond. presse)'), b('Unreal hypothesis (si + PQP)', 'Hypothèse irréelle (si + PQP)')],
        [
          ['Le tribunal a annulé l’arrêté municipal hier soir.', 0],
          ['Le ministre aurait remis sa démission ce matin.', 1],
          ['Sans l’alerte météo, le convoi aurait franchi le col.', 2],
          ['Les deux maires se réuniraient en secret à Québec.', 1],
          ['La mairie vient de publier le bilan financier annuel.', 0],
          ['Si la banque avait cédé, la fusion aurait abouti.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Selon des fuites parues ce matin, la présidente ___ convoqué une réunion d’urgence ; deux vice-présidents ___ favorables à une vente partielle, et une annonce officielle ___ intervenir avant vendredi.',
        [['aurait'], ['seraient'], ['devrait']],
        {
          choices: [
            ['aurait', 'avait', 'eut'],
            ['seraient', 'sont', 'furent'],
            ['devrait', 'doit', 'dut'],
          ],
          explain: b('All three statements rest on unconfirmed leaks -> past conditional « aurait », present conditional « seraient » and « devrait ».', 'Information fondée sur des fuites non confirmées : conditionnel passé (« aurait ») et conditionnel présent (« seraient », « devrait »).'),
        },
      ),
      ord(
        P.order,
        'Selon plusieurs témoins, l’incident se serait produit peu avant minuit.',
        {
          tr: b('According to several witnesses, the incident allegedly occurred shortly before midnight.', 'Selon plusieurs témoins, l’incident se serait produit peu avant minuit.'),
          extra: ['s’est'],
          explain: b('Witness testimony not yet officially established -> journalistic past conditional « se serait produit ».', 'Témoignage rapporté sans confirmation définitive -> conditionnel passé « se serait produit ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['aurait quitté son poste', b('allegedly stepped down (unconfirmed)', 'départ rapporté mais non confirmé')],
          ['a officiellement quitté', b('officially stepped down (verified)', 'départ établi et certain')],
          ['quitterait prochainement', b('is reportedly expected to leave soon', 'intention future non confirmée')],
          ['aurait quitté s’il avait su', b('unreal past hypothesis', 'hypothèse non réalisée dans le passé')],
          ['vient de quitter', b('just left moments ago (verified)', 'départ immédiat confirmé')],
        ],
      ),
    ],
    [
      b('In French press and radio, conditionnel présent/passé without a « si » clause flags unverified allegations, NOT certainty.', 'Dans la presse, le conditionnel sans « si » signale une information non confirmée, jamais une certitude.'),
      b('Look for hedging clues: selon, d’après, sous réserve de confirmation, de source anonyme.', 'Repérez les indices d’incertitude : selon, d’après, de source proche, sous réserve de confirmation.'),
      b('Always separate indicative facts (« s’est réuni ») from conditional claims (« aurait suspendu ») inside the same article.', 'Distinguez toujours faits à l’indicatif et allégations au conditionnel au sein d’un même article.'),
    ],
    [
      ['des pourparlers', b('negotiations / talks', 'négociations officielles')],
      ['des sources concordantes', b('corroborating sources', 'plusieurs sources qui disent la même chose')],
      ['une fuite', b('a leak (information)', 'divulgation secrète d’informations')],
      ['à ce stade', b('at this stage', 'pour le moment')],
      ['dissimuler', b('to conceal / hide', 'cacher volontairement')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-18-l3-futur-dans-le-passe', 'tef26-gr-18-l3-futur-du-passe'],
    b('Reported timeline: futur dans le passé & anteriority', 'Chronologie rapportée : futur dans le passé et antériorité'),
    b('Distinguish the future-in-the-past conditional from rumours, and track complex reported-speech timelines in TEF audio and press.', 'Différencier futur dans le passé et conditionnel journalistique, et suivre l’ordre exact des événements au discours rapporté.'),
    [
      b('Identify « verb of saying/promising in past + conditional » as futur dans le passé (not a rumour)', 'Reconnaître « verbe introducteur au passé + conditionnel » comme futur dans le passé'),
      b('Use conditionnel passé as futur antérieur dans le passé (quand elle aurait fini, elle partirait)', 'Employer le conditionnel passé comme futur antérieur dans le passé'),
      b('Resolve tense ambiguity in an interactive newsroom verification phone call', 'Lever les ambiguïtés temporelles lors d’un appel téléphonique de rédaction'),
    ],
    13,
    [
      card(
        b('How French shifts future timelines into a past report', 'Le glissement des temps futurs dans un récit au passé'),
        b(
          'When a journalist or narrator reports predictions or promises made earlier in the past, **futur simple** becomes **conditionnel présent** (*futur dans le passé*), and **futur antérieur** becomes **conditionnel passé** (*futur antérieur dans le passé*).',
          'Lorsqu’un article rapporte des promesses ou prévisions formulées dans le passé, le **futur simple** devient **conditionnel présent** (*futur dans le passé*) et le **futur antérieur** devient **conditionnel passé**.',
        ),
        {
          table: {
            head: [b('Direct speech (present anchor)', 'Discours direct'), b('Reported past (past anchor)', 'Discours rapporté au passé')],
            rows: [
              ['« Je signerai demain. »', 'Il a assuré qu’il **signerait** le lendemain.'],
              ['« Dès que j’aurai fini, je partirai. »', 'Elle a précisé que dès qu’elle **aurait fini**, elle **partirait**.'],
              ['« La ligne ouvrira en mai. »', 'Le maire avait promis que la ligne **ouvrirait** en mai.'],
              ['« J’ai reçu le rapport hier. »', 'Elle a indiqué qu’elle **avait reçu** le rapport la veille.'],
            ],
          },
        },
      ),
      trap(
        b('Futur dans le passé vs journalistic rumour: check the introducing verb!', 'Futur dans le passé ou rumeur ? Regardez le verbe introducteur !'),
        b(
          'Compare:\n- *« Selon des rumeurs, l’usine **fermerait** en octobre. »* -> **Journalistic conditional** (unverified allegation).\n- *« En janvier, la direction **a annoncé que** l’usine **fermerait** en octobre. »* -> **Futur dans le passé**! It reports an official future-from-January announcement, NOT an unverified rumour.',
          'Comparez :\n- *« Selon des rumeurs, l’usine **fermerait** en octobre. »* -> **Conditionnel journalistique** (allégation non confirmée).\n- *« En janvier, la direction **a annoncé que** l’usine **fermerait** en octobre. »* -> **Futur dans le passé** ! Il s’agit d’une annonce officielle passée portant sur l’avenir, et non d’une rumeur.',
        ),
      ),
      flash(
        b('Reported timeline markers & tenses', 'Marqueurs temporels du discours rapporté'),
        [
          ['annonça qu’il déposerait', b('announced he would table (future-in-past)', 'futur dans le passé')],
          ['dès qu’elle eut achevé', b('as soon as she had finished (passé antérieur)', 'antériorité immédiate avant passé simple')],
          ['à peine eut-il prononcé', b('scarcely had he uttered (+ inversion)', 'antériorité avec inversion littéraire')],
          ['assurait qu’ils auraient terminé', b('assured they would have finished', 'futur antérieur dans le passé')],
          ['la veille / le lendemain', b('the day before / the next day', 'hier / demain en récit au passé')],
          ['deux jours plus tôt', b('two days earlier', 'il y a deux jours en récit au passé')],
        ],
      ),
      hear(
        'Retour sur le dossier du tramway : dès janvier 2024, la société de transport avait garanti à la ville qu’elle ouvrirait le nouveau tronçon avant l’automne et qu’elle aurait achevé tous les tests acoustiques dès que la neige aurait fondu. Or, le chantier n’a été livré qu’un an plus tard.',
        b('What does the past conditional « aurait achevé » express in this broadcast?', 'Quelle est la valeur de « aurait achevé » dans cet extrait radio ?'),
        [
          b('An action promised to be completed before another past-viewed milestone (futur antérieur dans le passé).', 'Une action promise comme achevée avant un autre moment futur vu du passé (futur antérieur dans le passé).'),
          b('An unverified rumour leaked by an anonymous engineer.', 'Une rumeur anonyme non confirmée par la société de transport.'),
          b('A polite regret that acoustic tests were never funded.', 'Un regret poli que les tests acoustiques n’aient jamais été financés.'),
          b('An action that started one year after the line opened.', 'Une étape survenue un an après la mise en service de la ligne.'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Introduced by « avait garanti que » (2024 promise looking ahead), « ouvrirait » and « aurait achevé » report future milestones from a 2024 viewpoint.', 'Introduit par « avait garanti que », le couple « ouvrirait / aurait achevé » transpose au passé des promesses futures.'),
        },
      ),
      mc(
        P.best,
        [
          'Le décret a d’abord été publié ; aussitôt après, les recours se sont multipliés.',
          'Les recours ont commencé longtemps avant la publication du décret.',
          'Le décret ne sera publié qu’une fois tous les recours examinés.',
          'Les recours ont empêché le décret d’être publié.',
        ],
        {
          fr: 'Quel ordre chronologique exact traduit la phrase : « À peine le décret eut-il été publié que les recours se multiplièrent » ?',
          explain: b('« À peine… eut-il été publié » (passé antérieur) occurs first, immediately triggering « se multiplièrent » (passé simple).', 'Le passé antérieur (« eut été publié ») précède immédiatement le passé simple (« se multiplièrent »).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The spokesperson officially stated in past remarks that the plant was scheduled to close in October.', 'La porte-parole a officiellement indiqué par le passé que la fermeture était prévue pour octobre.'),
          b('The reporter heard an unverified street rumour about an October closure.', 'Le journaliste rapporte une simple rumeur anonyme sur une fermeture en octobre.'),
          b('The plant would close in October only if workers went on strike.', 'L’usine fermerait en octobre uniquement en cas de grève.'),
          b('The spokesperson wishes the plant had closed last October.', 'La porte-parole regrette que l’usine n’ait pas fermé en octobre.'),
        ],
        {
          fr: 'Dans un article C1 : « Lors du conseil de juin, la porte-parole a indiqué que l’usine fermerait ses portes en octobre. »',
          explain: b('« A indiqué que + fermerait » = direct speech « fermera » reported in the past (futur dans le passé), NOT a rumour.', 'Introduit par « a indiqué que », « fermerait » exprime le futur dans le passé (discours rapporté officiel).'),
        },
      ),
      dlg(
        b('Newsroom check: fact, future-in-the-past, or allegation?', 'Vérification en salle de rédaction : fait, futur du passé ou allégation ?'),
        b('Your editor-in-chief phones you before printing a sensitive story so you do not mislabel conditional verbs.', 'Votre rédactrice en chef vous appelle avant le bouclage pour vérifier l’exactitude des temps dans votre article.'),
        [['Rédactrice en chef', 'f2'], ['Vous (journaliste)', 'm2']],
        [
          [0, 'Dans ton papier, tu écris : « En avril, le directeur a promis qu’il publierait l’audit. » Mais attends, c’est confirmé qu’il l’a promis, ou c’est juste une rumeur ?'],
          [1, {
            options: [
              'La promesse est confirmée : « a promis » est à l’indicatif et « publierait » est un futur dans le passé. Pour la rumeur sur les pertes cachées, j’ai mis « le cabinet aurait dissimulé les chiffres ».',
              'Puisque « publierait » est au conditionnel, cela veut dire que même sa promesse d’avril est une rumeur anonyme.',
              'Je vais changer « aurait dissimulé » en « a dissimulé » pour que l’article paraisse plus sûr.',
            ],
            explain: b('« A promis qu’il publierait » confirms the April promise (future-in-the-past); « aurait dissimulé » properly hedges an unverified claim.', 'Le verbe introducteur « a promis » confirme l’engagement passé ; « aurait dissimulé » garde la prudence journalistique sur l’allégation.'),
          }],
          [0, 'Parfait ! Et pour montrer que les syndicats ont réagi tout de suite après l’annonce officielle, tu gardes quoi ?'],
          [1, {
            options: [
              'J’écris : « Dès que la direction eut publié le calendrier, les syndicats convoquèrent une assemblée », ou « après qu’elle l’a publié » si on reste au style presse courant.',
              'J’écris : « Dès que la direction publierait le calendrier, les syndicats ont réagi », pour garder du suspense.',
              'J’écris : « Avant que la direction a publié le calendrier, les syndicats ont déjà réagi. »',
            ],
            explain: b('Pair « eut publié » (passé antérieur) with « convoquèrent » (passé simple), or stay in standard press style with « après qu’elle l’a publié… ont convoqué ».', 'Cohérence stricte : passé antérieur + passé simple, ou passé composé + passé composé.'),
          }],
        ],
        true,
      ),
      gap(
        P.completeText,
        'En 2023, la ministre affirma que le programme ___ dès le printemps suivant et que les équipes ___ évalué les premiers dossiers avant l’été ; en réalité, aucun bilan n’___ été publié à temps.',
        [['reprendrait'], ['auraient'], ['avait']],
        {
          choices: [
            ['reprendrait', 'reprendra', 'reprit'],
            ['auraient', 'auront', 'eurent'],
            ['avait', 'aura', 'aurait'],
          ],
          explain: b('affirma que -> future-in-past « reprendrait »; prior future milestone -> « auraient évalué »; background prior failure -> plus-que-parfait « n’avait été publié ».', 'Futur dans le passé (« reprendrait »), futur antérieur dans le passé (« auraient évalué ») et constat antérieur au plus-que-parfait (« n’avait été publié »).'),
        },
      ),
      ord(
        P.order,
        'Le porte-parole a affirmé que le rapport serait publié dès le lendemain.',
        {
          tr: b('The spokesperson stated that the report would be published the very next day.', 'Le porte-parole a affirmé que le rapport serait publié dès le lendemain.'),
          extra: ['sera'],
          explain: b('Reported future after past « a affirmé que » -> conditional passive « serait publié » + « le lendemain ».', 'Discours rapporté au passé : « sera » devient « serait » et « demain » devient « le lendemain ».'),
        },
      ),
      dict(
        'Dès qu’elle eut reçu la confirmation officielle, la rédaction publia le communiqué.',
        {
          voice: 'f',
          hint: b('Watch the passé antérieur « eut reçu » (no circumflex on « eut », unlike subjunctive « eût ») followed by passé simple « publia ».', 'Attention : « eut reçu » (passé antérieur, sans accent circonflexe) suivi du passé simple « publia ».'),
        },
      ),
    ],
    [
      b('Check the introducing verb before interpreting a conditional: « il a promis qu’il viendrait » is futur dans le passé, NOT a rumour.', 'Regardez toujours le verbe introducteur : « il a promis qu’il viendrait » est un futur dans le passé, non une rumeur.'),
      b('Conditionnel passé after a past speech verb + dès que/avant que expresses futur antérieur dans le passé (action finished before a later past-viewed point).', 'Le conditionnel passé peut exprimer le futur antérieur dans le passé dans un récit rapporté.'),
      b('Watch the circumflex distinction: « eut fait » (passé antérieur indicative) vs « eût fait » (imperfect/pluperfect subjunctive or literary conditional).', 'Distinguez « eut » (passé antérieur) de « eût » (subjonctif plus-que-parfait ou conditionnel littéraire).'),
    ],
    [
      ['le bouclage', b('press deadline / going to press', 'clôture d’une édition avant impression')],
      ['la veille', b('the day before', 'le jour précédent')],
      ['le lendemain', b('the next day', 'le jour suivant')],
      ['un recours', b('a legal appeal / challenge', 'action visant à faire réexaminer une décision')],
      ['à huis clos', b('behind closed doors / in camera', 'sans public')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-18-l4-literary-press-clinic', 'tef26-gr-18-l4-clinique-presse-litteraire'],
    b('Literary & press tense clinic: rare C1-C2 forms in context', 'Clinique des temps littéraires et journalistiques C1'),
    b('Decode rare high-register forms like n’eût été, eût-il fallu, il advint que, and force fut de in essays and editorials.', 'Comprendre immédiatement les tournures rares (n’eût été, eût-il fallu, force fut de) dans les essais et éditoriaux.'),
    [
      b('Interpret rare literary conditionals and imperfect subjunctives (n’eût été, eût-il fallu, fût-ce)', 'Interpréter sans hésitation n’eût été, eût-il fallu et fût-ce dans un texte C1'),
      b('Distinguish all three uses of -rait / aurait inside dense mixed-tense extracts', 'Classer les trois valeurs du conditionnel dans un extrait journalistique complexe'),
      b('Conjugate savoir in the passé simple and track tense chains at reading speed', 'Conjuguer savoir au passé simple et suivre la chaîne temporelle en lecture rapide'),
    ],
    13,
    [
      tip(
        b('How to map any dense C1 passage in 20 seconds', 'Décoder un extrait C1 dense en 20 secondes'),
        b(
          'Scan the finite verbs first! In French essays and press analyses:\n- **Passé simple** (*fut, parvint, dut*) = main historical chain.\n- **Plus-que-parfait / Passé antérieur** (*avait prévu, eut voté*) = prior cause.\n- **Conditionnel** = pause and check: is it linked to **si / n’eût été** (hypothesis), a **past speech verb** (future-in-past), or **standing alone with selon** (unconfirmed report)?',
          'Repérez d’abord les temps des verbes ! Dans un essai ou une analyse :\n- **Passé simple** (*fut, parvint, dut*) = chaîne principale des événements.\n- **Plus-que-parfait / Passé antérieur** (*avait prévu, eut voté*) = cause antérieure.\n- **Conditionnel** = vérifiez s’il dépend d’un **si / n’eût été** (hypothèse), d’un **verbe introducteur** (futur du passé) ou d’une **source journalistique** (info non confirmée).',
        ),
      ),
      card(
        b('Five rare literary & editorial constructions to recognize instantly', 'Cinq tournures soutenues à reconnaître immédiatement'),
        b(
          'You only need to **understand** these on sight in TEF C1 Reading - never force them into casual speech.',
          'Vous devez surtout les **comprendre** à la lecture C1, sans chercher à les placer à l’oral familier.',
        ),
        {
          table: {
            head: [b('Literary form', 'Tournure soutenue'), b('Plain modern equivalent', 'Équivalent courant'), b('Example', 'Exemple')],
            rows: [
              ['n’eût été (+ noun)', b('were it not for / had it not been for', 'sans (+ nom) / s’il n’y avait pas eu'), 'N’eût été son aide, tout échouait.'],
              ['eût-il fallu (+ inf.)', b('even if it had been necessary to', 'même s’il avait fallu'), 'Il eût accepté, eût-il fallu patienter.'],
              ['force fut de (+ inf.)', b('one had to / it became unavoidable to', 'il fallut bien / on dut reconnaître'), 'Force fut de constater l’échec.'],
              ['il advint que / il s’ensuivit que', b('it came to pass / it followed that', 'il arriva que / il en résulta que'), 'Il s’ensuivit une longue crise.'],
              ['fût-ce (+ noun / adj.)', b('even if only / albeit', 'même si ce n’était que'), 'Agissez, fût-ce modestement.'],
            ],
          },
        },
      ),
      flash(
        b('Rare editorial & essay turns', 'Tournures éditoriales et littéraires C1'),
        [
          ['il advint que', b('it happened / came about that', 'il arriva que (littéraire)')],
          ['il s’ensuivit que', b('it followed that / as a result', 'il en résulta que')],
          ['force fut de constater', b('one was forced to acknowledge', 'on dut bien reconnaître')],
          ['eût-il fallu', b('even had it been necessary', 'même s’il avait fallu')],
          ['n’eût été', b('had it not been for', 'sans l’intervention / l’existence de')],
          ['fût-ce', b('even if it were / albeit', 'ne serait-ce que')],
        ],
      ),
      doc(
        DOC_ESSAY,
        b('In DOC_ESSAY, what prevented the western rail section from finishing the following autumn?', 'Dans cet extrait d’essai, qu’est-ce qui a empêché l’achèvement du tronçon dès l’automne suivant ?'),
        [
          b('The late arrival of steel railway ties coming from the East.', 'L’arrivée tardive des traverses d’acier venues de l’Est.'),
          b('Parliament’s refusal to grant supplementary funding.', 'Le refus du Parlement d’accorder des crédits supplémentaires.'),
          b('Engineers forgetting to account for winter conditions in the Rockies.', 'L’oubli des conditions hivernales dans les tracés initiaux.'),
          b('Work crews shutting down permanently after Parliament voted.', 'L’arrêt définitif des chantiers après le vote parlementaire.'),
        ],
        {
          explain: b('« N’eût été l’arrivée tardive… aurait été achevé » means « Had it not been for the late arrival, it would have been finished ».', '« N’eût été l’arrivée tardive » = « s’il n’y avait pas eu l’arrivée tardive » (irréel du passé).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Were it not for the mediator’s timely intervention, the talks would have collapsed.', 'Sans l’intervention opportune du médiateur, les discussions auraient échoué.'),
          b('Even after the mediator intervened, no talks ever started.', 'Même après l’intervention du médiateur, aucun dialogue n’a commencé.'),
          b('The mediator refused to intervene before the agreement expired.', 'Le médiateur a refusé d’intervenir avant l’échéance de l’accord.'),
          b('Because the mediator was absent, both sides signed right away.', 'En l’absence du médiateur, les deux parties ont signé aussitôt.'),
        ],
        {
          fr: 'Que signifie exactement : « N’eût été l’intervention du médiateur, les discussions auraient tourné court » ?',
          explain: b('« N’eût été + noun » is an invariant literary equivalent of « sans + noun / s’il n’y avait pas eu ».', '« N’eût été » équivaut ici à « sans » ou « s’il n’y avait pas eu » dans un style soutenu.'),
        },
      ),
      sort(
        b('Sort each conditional clause by function: Unconfirmed press claim, Future-in-the-past, or Unreal hypothesis.', 'Classez chaque proposition au conditionnel : info non confirmée, futur dans le passé, ou hypothèse irréelle.'),
        [b('Unconfirmed press claim', 'Info non confirmée'), b('Future-in-the-past', 'Futur dans le passé'), b('Unreal hypothesis', 'Hypothèse irréelle')],
        [
          ['D’après l’hebdomadaire, le contrat aurait été résilié dès mars.', 0],
          ['Le ministre a assuré en juin que la taxe entrerait en vigueur en octobre.', 1],
          ['N’eût été la vigilance des agents, le navire aurait chaviré.', 2],
          ['L’équipe dirigeante envisagerait déjà un déménagement, selon nos sources.', 0],
          ['La directrice avait précisé qu’elle répondrait avant midi.', 1],
          ['Eût-il disposé d’un mois de plus, il aurait terminé sa thèse.', 2],
        ],
      ),
      conj(
        'savoir',
        b('passé simple', 'passé simple'),
        [
          ['je', 'sus'],
          ['tu', 'sus'],
          ['il / elle', 'sut'],
          ['nous', 'sûmes'],
          ['vous', 'sûtes'],
          ['ils / elles', 'surent'],
        ],
        {
          given: [0, 3, 4],
          explain: b('Note the short u-stem « su- » (like pouvoir -> put, devoir -> dut, connaître -> connut).', 'Radical court en « -u » commun à savoir (sut), pouvoir (put), devoir (dut) et connaître (connut).'),
        },
      ),
      gap(
        P.completeText,
        'Sitôt que le comité ___ examiné le dossier, la présidente ___ à convaincre les sceptiques ; selon certains journaux, plusieurs opposants ___ toutefois quitté la salle avant le vote.',
        [['eut'], ['parvint'], ['auraient']],
        {
          choices: [
            ['eut', 'avait', 'eût'],
            ['parvint', 'parvenait', 'parviendra'],
            ['auraient', 'ont', 'eurent'],
          ],
          explain: b('sitôt que + passé antérieur « eut examiné »; passé simple milestone « parvint »; press allegation (« selon certains journaux ») -> « auraient quitté ».', 'Passé antérieur (« eut examiné »), passé simple (« parvint ») et conditionnel journalistique (« auraient quitté »).'),
        },
      ),
      ord(
        P.order,
        'Aussitôt qu’il eut signé l’accord, le délégué reprit la route d’Ottawa.',
        {
          tr: b('As soon as he had signed the agreement, the delegate headed back to Ottawa.', 'Aussitôt qu’il eut signé l’accord, le délégué reprit la route d’Ottawa.'),
          extra: ['a'],
          explain: b('Aussitôt qu’il + eut signé (passé antérieur) + l’accord, + le délégué reprit…', 'Antériorité immédiate au passé antérieur (« eut signé ») suivie du passé simple (« reprit »).'),
        },
      ),
      say(
        'L’accord fut ratifié en mars, bien que le ministre eût annoncé qu’il attendrait avril.',
        b('The agreement was ratified in March, even though the minister had announced he would wait until April.', 'L’accord fut ratifié en mars, bien que le ministre ait annoncé qu’il attendrait avril.'),
        { tip: b('Keep the tense rhythm distinct: « fut ratifié », literary pluperfect subjunctive « eût annoncé », and future-in-past « attendrait ».', 'Articulez nettement « fut ratifié », « eût annoncé » et le futur dans le passé « attendrait ».'), },
      ),
    ],
    [
      b('Decode rare literary locutions cleanly: n’eût été (= sans), eût-il fallu (= même s’il avait fallu), force fut de (= on dut), fût-ce (= ne serait-ce que).', 'Reconnaissez les tournures soutenues : n’eût été (= sans), eût-il fallu (= même s’il avait fallu), force fut de (= il fallut).'),
      b('Always check the full context around -rait / aurait: si/n’eût été -> hypothesis; past speech verb -> future-in-past; press attribution -> unconfirmed claim.', 'Identifiez toujours l’entourage du conditionnel : si/n’eût été (hypothèse), verbe déclaratif passé (futur du passé) ou source de presse (rumeur).'),
      b('Track tense chains quickly: plus-que-parfait / passé antérieur = earlier; passé simple = event; imparfait = scene.', 'Suivez l’ordre logique des temps : plus-que-parfait / passé antérieur (avant), passé simple (action), imparfait (cadre).'),
    ],
    [
      ['n’eût été', b('were it not for / had it not been for', 'sans, s’il n’y avait pas eu')],
      ['il s’ensuivit que', b('it followed that', 'il en résulta que')],
      ['force fut de', b('one was obliged to', 'il fallut bien')],
      ['fût-ce', b('even if only / albeit', 'ne serait-ce que')],
      ['tourner court', b('to cut short / collapse abruptly', 's’interrompre brusquement sans aboutir')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-18-l5-devoir-note', 'tef26-gr-18-l5-devoir-note-fr'],
    b('Graded TEF Assignment: Literary & Journalistic Past Tenses', 'Devoir noté type TEF : temps littéraires et journalistiques C1'),
    b('Test your C1 tense decoding on a timed investigative press article, a corporate radio bulletin, syntax drills, and a news-desk summary.', 'Validez votre maîtrise C1 grâce à un article d’enquête minuté, un flash radio, des repérages grammaticaux et une dépêche synthétique.'),
    [
      b('Separate verified chronology from unconfirmed leaks in timed C1 Reading and Listening', 'Distinguer chronologie avérée et fuites non confirmées en CE et CO minutées'),
      b('Interpret rare literary conditionals and irregular passé simple forms accurately', 'Interpréter sans erreur les tournures littéraires et les passés simples irréguliers'),
      b('Write a 95-135 word news-desk synthesis balancing verified facts, reported promises, and allegations', 'Rédiger une synthèse journalistique de 95 à 135 mots articulant faits, promesses et allégations'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Tense Accuracy', 'Devoir noté type TEF : consignes et vigilance C1'),
        b(
          'Simulate C1 TEF conditions (no negative marking, answer every timed item). Verify the exact status of every conditional (**rumour vs future-in-past vs unreal hypothesis**) and track **passé simple / passé antérieur** triggers before writing your **95-135 word** news-desk summary.',
          'Conditions proches du TEF C1 (zéro pénalité : répondez à chaque question minutée). Vérifiez la valeur exacte de chaque conditionnel (**allégation, futur dans le passé ou hypothèse**) et la chaîne **passé simple / passé antérieur**, puis rédigez votre dépêche de **95 à 135 mots**.',
        ),
      ),
      doc(
        DOC_INQUIRY,
        b('In DOC_INQUIRY, what happened BEFORE the audit firm issued its reassuring promise two months ago?', 'Dans cette enquête, que peut-on affirmer avec certitude sur le quai de Tadoussac ?'),
        [
          b('The dock closed on November 14 immediately after a crack was detected beneath the north pier.', 'Le quai a fermé le 14 novembre après le repérage d’une fissure sous la pile nord.'),
          b('A junior engineer definitely sent a warning email in September that management destroyed.', 'Un ingénieur junior a certainement envoyé un courriel en septembre que la direction a détruit.'),
          b('The audit firm secretly warned the commission that the dock could not survive winter.', 'Le cabinet d’audit avait secrètement prévenu que le quai ne résisterait pas à l’hiver.'),
          b('The maritime commission refused to close the main dock in November.', 'La commission maritime a refusé de fermer le quai principal en novembre.'),
        ],
        {
          timer: 75,
          explain: b('« A confirmé que le quai ferma… après qu’une fissure eut été repérée » = verified fact; the September email (« aurait signalé… serait restée ») rests on an unauthenticated internal email!', 'La fermeture après fissure (« ferma… eut été repérée ») est confirmée ; le signalement de septembre reste au conditionnel non vérifié.'),
        },
      ),
      hear(
        'Le groupe industriel a annoncé hier matin qu’il maintiendrait finalement les deux usines de Sherbrooke jusqu’en 2028. Lors du dernier conseil d’administration, le président aurait déjà entamé des discussions avec un partenaire européen, mais aucun accord contraignant n’a encore été paraphé à ce jour.',
        b('In this radio report, what distinguishes the two conditional verbs (« maintiendrait » vs « aurait entamé »)?', 'Dans ce flash radio, quelle différence sépare « maintiendrait » et « aurait entamé » ?'),
        [
          b('« Maintiendrait » reports the group’s official future plan announced yesterday, whereas « aurait entamé » reports an unconfirmed boardroom talk.', '« Maintiendrait » rapporte la décision future annoncée hier par le groupe, tandis que « aurait entamé » évoque une démarche non confirmée.'),
          b('Both verbs express unverified rumours from an anonymous source.', 'Les deux verbes rapportent des rumeurs anonymes non vérifiées.'),
          b('« Maintiendrait » means the factories already closed yesterday morning.', '« Maintiendrait » signifie que les deux usines ont déjà fermé hier matin.'),
          b('« Aurait entamé » indicates a binding European contract was officially signed.', '« Aurait entamé » prouve qu’un contrat européen contraignant a été signé.'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('« A annoncé que… maintiendrait » = futur dans le passé (official announcement); « aurait déjà entamé » = journalistic unconfirmed conditional.', '« A annoncé qu’il maintiendrait » = futur dans le passé ; « aurait déjà entamé » = information non confirmée.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('They never found out who had leaked the internal memo.', 'Ils n’ont jamais appris qui avait transmis la note interne.'),
          b('They were never able to follow the instructions in the internal memo.', 'Ils n’ont jamais pu appliquer les consignes de la note interne.'),
          b('They never had to respond to the internal memo.', 'Ils n’ont jamais dû répondre à la note interne.'),
          b('They never believed the author of the internal memo.', 'Ils n’ont jamais cru l’auteur de la note interne.'),
        ],
        {
          fr: 'Dans un récit C1 : « Ils ne surent jamais qui avait transmis la note confidentielle. »',
          timer: 35,
          explain: b('« Surent » is the 3rd-person plural passé simple of « savoir » (found out / learned), not « pouvoir » (purent) or « devoir » (durent).', '« Surent » est le passé simple de « savoir » (à ne pas confondre avec « purent » de pouvoir ou « durent » de devoir).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('In May, the mayor officially promised an October opening date for the bridge.', 'En mai, le maire a officiellement promis l’ouverture du pont pour octobre.'),
          b('An unverified rumour claims the mayor dislikes October bridge openings.', 'Une rumeur non confirmée affirme que le maire refuse d’ouvrir le pont en octobre.'),
          b('If the bridge had opened in May, the mayor would have attended.', 'Si le pont avait ouvert en mai, le maire serait venu.'),
          b('The bridge was closed permanently in May.', 'Le pont a été fermé définitivement en mai.'),
        ],
        {
          fr: 'Dans une dépêche : « Lors de son discours de mai, le maire a déclaré que le nouveau pont ouvrirait en octobre. »',
          timer: 35,
          explain: b('Past declaration (« a déclaré que ») + conditional (« ouvrirait ») = futur dans le passé (reported official plan, not a rumour).', 'Verbe déclaratif au passé + conditionnel = futur dans le passé (engagement rapporté, et non simple rumeur).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Were it not for the archivists’ vigilance, those letters would have disappeared.', 'Sans la vigilance des archivistes, ces lettres auraient disparu.'),
          b('Even though archivists were vigilant, those letters disappeared anyway.', 'Malgré la vigilance des archivistes, ces lettres ont tout de même disparu.'),
          b('Archivists failed to notice that those letters were missing.', 'Les archivistes n’ont pas remarqué l’absence de ces lettres.'),
          b('If archivists had arrived later, they would have found more letters.', 'Si les archivistes étaient venus plus tard, ils auraient trouvé d’autres lettres.'),
        ],
        {
          fr: 'Dans une préface : « N’eût été la vigilance des archivistes, ces lettres auraient disparu à jamais. »',
          timer: 35,
          explain: b('« N’eût été + noun » = « sans / s’il n’y avait pas eu » -> the letters were saved thanks to archivists!', '« N’eût été » équivaut à « sans » : la vigilance des archivistes a donc bien sauvé ces lettres.'),
        },
      ),
      gap(
        P.completeText,
        'Dès que la commission ___ reçu les pièces comptables, le tribunal ouvrit l’audience ; selon un avocat présent, deux témoins ___ toutefois modifié leur version, bien que le président eût rappelé que la séance ___ dès le lundi suivant.',
        [['eut'], ['auraient'], ['reprendrait']],
        {
          choices: [
            ['eut', 'avait', 'eût'],
            ['auraient', 'ont', 'eurent'],
            ['reprendrait', 'reprendra', 'reprît'],
          ],
          explain: b('dès que + passé antérieur « eut reçu »; press/witness allegation -> « auraient modifié »; futur dans le passé after « eût rappelé que » -> « reprendrait ».', 'Passé antérieur (« eut reçu »), allégation au conditionnel (« auraient modifié ») et futur dans le passé (« reprendrait »).'),
        },
      ),
      ord(
        P.order,
        'Force fut de reconnaître que la situation s’était dégradée plus tôt que prévu.',
        {
          tr: b('One was forced to acknowledge that the situation had deteriorated earlier than expected.', 'Il fallut bien reconnaître que la situation s’était dégradée plus tôt que prévu.'),
          extra: ['fût'],
          explain: b('« Force fut de » uses the passé simple « fut » (no circumflex!) followed by « reconnaître que » + plus-que-parfait.', '« Force fut de » s’écrit sans accent circonflexe (« fut », passé simple d’être) suivi du plus-que-parfait.'),
        },
      ),
      pairs(
        P.match,
        [
          ['aurait démissionné', b('allegedly resigned (unconfirmed)', 'allégation non confirmée')],
          ['promit qu’il agirait', b('futur dans le passé (reported pledge)', 'promesse rapportée sur l’avenir')],
          ['dès qu’il eut fini', b('passé antérieur (immediate anteriority)', 'action achevée juste avant un passé simple')],
          ['n’eût été ce retard', b('unreal past condition without si', 'irréel du passé équivalant à « sans »')],
          ['parvinrent', b('passé simple of parvenir', 'passé simple du verbe parvenir')],
        ],
      ),
      write(
        b('Capstone News-Desk Summary: Separate facts, promises & leaks (95-135 words)', 'Tâche finale : rédiger une dépêche C1 rigoureuse (95-135 mots)'),
        b('Write a crisp 95-135 word C1 news-desk summary about an interrupted ferry crossing inquiry. Clearly separate: (1) two confirmed chronological facts (using passé composé / passé simple + plus-que-parfait), (2) one past promise about future repairs (futur dans le passé), and (3) two unconfirmed internal allegations (conditionnel journalistique).', 'Rédigez une synthèse journalistique C1 (95 à 135 mots) sur l’enquête ouverte après l’interruption d’un traversier. Distinguez nettement : (1) deux faits chronologiques établis (passé composé / passé simple + plus-que-parfait), (2) une promesse passée portant sur des réparations (futur dans le passé), et (3) deux allégations internes non confirmées (conditionnel journalistique).'),
        95,
        135,
        [
          b('Separates verified facts (indicative) clearly from unconfirmed allegations (journalistic conditional)', 'Distingue nettement faits établis (indicatif) et allégations (conditionnel journalistique)'),
          b('Includes at least one accurate futur dans le passé after a past speech verb', 'Intègre au moins un futur dans le passé exact après un verbe introducteur'),
          b('Maintains crisp C1 press register within 95-135 words', 'Respecte le registre journalistique soutenu entre 95 et 135 mots'),
        ],
        'Le rapport provisoire sur l’incident du traversier a été transmis hier au ministère des Transports. Les faits établis rappellent que la traversée fut interrompue à 7 h 40, alors qu’une alarme électrique s’était déjà déclenchée vingt minutes plus tôt dans la salle des machines. Lors de son audition en mars, la compagnie avait pourtant garanti qu’elle remplacerait l’ensemble des capteurs défectueux avant le printemps et qu’elle publierait chaque contrôle technique. Toutefois, plusieurs points restent à éclaircir : selon des sources internes, deux avertissements auraient été classés sans suite en février, et un cadre supérieur aurait demandé de maintenir l’horaire habituel malgré la panne signalée. La commission d’enquête devra confirmer ces allégations dès la semaine prochaine.',
        {
          phrases: ['fut interrompue', 's’était déjà déclenchée', 'avait pourtant garanti qu’elle remplacerait', 'selon des sources internes', 'auraient été classés', 'aurait demandé'],
          modelNote: b('Notice the three crystal-clear layers: verified event chain (« a été transmis », « fut interrompue », « s’était déclenchée »), past promise (« avait garanti qu’elle remplacerait / publierait »), and unconfirmed leaks (« auraient été classés », « aurait demandé »).', 'Trois plans temporels impeccables : faits établis, promesse rapportée au futur dans le passé et rumeurs au conditionnel journalistique.'),
        },
      ),
    ],
    [
      b('Separate journalistic conditional (unverified claim), futur dans le passé (past promise/report), and si-conditional (hypothesis) cleanly.', 'Distinguez sans confusion conditionnel journalistique, futur dans le passé et hypothèse irréelle.'),
      b('Recognize 3rd-person passé simple stems (sut, dut, tint, parvint, entreprirent) and passé antérieur (eut fait) rapidly.', 'Identifiez rapidement les passés simples irréguliers et le passé antérieur en lecture C1.'),
      b('Remember « n’eût été » (= without) and « force fut de » (= one had to) as core high-register reading cues.', 'Retenez « n’eût été » (= sans) et « force fut de » (= il fallut bien) en lecture soutenue.'),
    ],
    [
      ['parapher', b('to initial / sign off on', 'apposer son paraphe sur un accord')],
      ['classer sans suite', b('to shelve / take no action on', 'archiver sans donner de suite')],
      ['un traversier', b('a ferry (Québec / Canada)', 'navire assurant la traversée régulière')],
      ['contraindre / contraignant', b('binding (legally)', 'qui oblige légalement')],
      ['une audition', b('an official hearing', 'comparution devant une commission')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2 level in TEF Expression Écrite Section A, examiners look closely at journalistic distance and precision whenever a news brief involves fraud, cyber-scams, or an ongoing investigation. Master conditionnel journalistique (aurait dérobé, se serait fait passer pour), attribution phrases (selon les premiers éléments), presumption of innocence, and precise inquiry verbs inside a crisp 20-minute execution budget.',
    'Au niveau B2 de la section A du TEF, les correcteurs attendent une vraie distance journalistique dès qu’un fait divers aborde une cyberarnaque ou une enquête en cours. Maîtrisez le conditionnel d’information (aurait dérobé, se serait fait passer pour), la mention des sources, la neutralité pénale et le lexique de l’enquête en 20 minutes maximum.',
  ),
  outcomes: [
    b('Use conditionnel présent and passé to report unverified facts and estimated damages neutrally', 'Employer le conditionnel présent et passé pour rapporter hypothèses et montants non confirmés'),
    b('Attribute allegations accurately with selon les enquêteurs, d’après le parquet, and suspect présumé', 'Attribuer les faits avec selon les enquêteurs, d’après le parquet et suspect présumé'),
    b('Swap vague B1 verbs for sharp B2 inquiry vocabulary (usurper, soutirer, détourner, démentir)', 'Remplacer les verbes vagues par le lexique B2 de l’enquête (usurper, soutirer, détourner, démentir)'),
    b('Deliver neutral 85-130 word fraud continuations in 20 minutes so 40 minutes remain for Section B', 'Rédiger un récit d’enquête neutre de 85 à 130 mots en 20 minutes pour garder 40 minutes à la section B'),
  ],
};

const LEAD_PHISHING_BANQUE: Doc = {
  look: 'article',
  title: b('Courrier de Laval - Faux coursiers bancaires signalés', 'Courrier de Laval - Faux coursiers bancaires signalés'),
  text: 'Au cours de la dernière semaine, plusieurs résidents âgés de Laval ont reçu un message texte imitant l’alerte de sécurité de leur banque. Le texte les invitait à composer un numéro d’urgence et à remettre leur carte bancaire sous enveloppe à un soi-disant vérificateur envoyé à domicile...',
};

const LEAD_FAUX_LOCATION: Doc = {
  look: 'article',
  title: b('Voix du Nord - Vingt étudiants piégés devant le même studio à Lille', 'Voix du Nord - Vingt étudiants piégés devant le même studio à Lille'),
  text: 'Lundi matin, à la veille de la rentrée universitaire à Lille, une vingtaine d’étudiants munis de leurs valises se sont retrouvés au même moment devant la porte d’un petit immeuble du centre. Tous avaient versé un dépôt de garantie en ligne après avoir visité une annonce immobilière particulièrement soignée...',
};

const LEAD_QR_PARKING: Doc = {
  look: 'article',
  title: b('Le Droit d’Ottawa - Des autocollants suspects sur les horodateurs', 'Le Droit d’Ottawa - Des autocollants suspects sur les horodateurs'),
  text: 'Mardi matin, des automobilistes du centre-ville d’Ottawa ont signalé la présence d’autocollants portant un code QR collés par-dessus l’affichage habituel d’une dizaine de parcomètres. En balayant le carré avec leur téléphone, plusieurs conducteurs ont été redirigés vers une page de paiement inconnue...',
};

const LEAD_COLIS_SMS: Doc = {
  look: 'article',
  title: b('Bretagne Matin - Une employée postale déjoue une arnaque à Rennes', 'Bretagne Matin - Une employée postale déjoue une arnaque à Rennes'),
  text: 'Jeudi après-midi, au bureau de poste central de Rennes, une guichetière attentive s’est inquiétée en voyant un retraité hésiter longuement avant d’acheter pour huit cents euros de cartes prépayées. L’homme venait de recevoir un message l’avertissant qu’un colis urgent nécessitait un règlement immédiat...',
};

const LEAD_FAUX_ARTISAN: Doc = {
  look: 'article',
  title: b('Sud-Ouest - Un RIB modifié dans la facture d’un artisan à Bordeaux', 'Sud-Ouest - Un RIB modifié dans la facture d’un artisan à Bordeaux'),
  text: 'À Bordeaux, une propriétaire s’apprêtait à régler par virement la facture envoyée par courriel par son couvreur habituel lorsque son regard a été attiré par une anomalie inhabituelle : le relevé d’identité bancaire figurant en bas du document avait changé...',
};

const LEAD_EXAM_BILLET: Doc = {
  look: 'article',
  title: b('La Presse Locale - Même code-barres pour dix spectateurs à Montréal', 'La Presse Locale - Même code-barres pour dix spectateurs à Montréal'),
  text: 'Samedi soir à Montréal, quelques heures avant l’ouverture d’un concert complet au parc Jean-Drapeau, une dizaine de spectateurs se sont vu refuser l’entrée au contrôle : les billets numériques qu’ils avaient achetés en ligne portaient tous exactement le même code-barres...',
};

const LEAD_EXAM_DEEPFAKE: Doc = {
  look: 'article',
  title: b('Lyon Éco - Un appel vidéo suspect évite un virement de 45 000 euros', 'Lyon Éco - Un appel vidéo suspect évite un virement de 45 000 euros'),
  text: 'Mercredi matin, la comptable d’une petite PME lyonnaise était sur le point de valider un virement urgent de quarante-cinq mille euros après avoir échangé en visioconférence avec ce qu’elle croyait être son directeur en déplacement. Un léger décalage dans la voix de son interlocuteur lui a soudain semblé suspect...',
};

const C = 'tef26-eea-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-07-l1-journalistic-conditional', 'tef26-eea-07-l1-conditionnel-journalistique'],
    b('Journalistic conditional & police caution', 'Conditionnel d’information et prudence policière'),
    b('Report cyber-scams and ongoing police investigations accurately with conditionnel journalistique and proper source attribution.', 'Rapporter cyberarnaques et enquêtes en cours grâce au conditionnel d’information et aux formules d’attribution.'),
    [
      b('Distinguish confirmed police actions (passé composé) from unverified allegations (conditionnel)', 'Distinguer faits avérés (passé composé) et hypothèses d’enquête (conditionnel)'),
      b('Use conditionnel passé (aurait dérobé, se serait fait passer pour) naturally in fraud leads', 'Employer le conditionnel passé (aurait dérobé, se serait fait passer pour) avec précision'),
      b('Respect presumption of innocence using présumé and source phrases', 'Respecter la présomption d’innocence grâce à présumé et aux sources citées'),
    ],
    12,
    [
      exam(
        b('B2 Standard in Section A: Neutrality & Conditionnel', 'Exigence B2 en section A : neutralité et conditionnel'),
        b(
          'At B2, stating an unverified suspect’s guilt as proven fact lowers your register score. Whenever police have just opened an inquiry into a **cyber-scam** or theft, use **conditionnel journalistique** (**aurait usurpé**, **s’élèverait à**) paired with attribution (**selon les enquêteurs**, **d’après les premiers éléments**), and aim to complete Section A in **20 minutes** so **40 minutes** stay intact for Section B.',
          'Au niveau B2, présenter des faits non jugés comme certains affaiblit votre copie. Tant que l’enquête se poursuit sur une **cyberarnaque**, employez le **conditionnel journalistique** (**aurait usurpé**, **s’élèverait à**) avec une source (**selon les enquêteurs**, **d’après le parquet**), en visant **20 minutes** pour garder **40 minutes** à la section B.',
        ),
      ),
      card(
        b('Conditionnel présent vs Conditionnel passé in Press Prose', 'Conditionnel présent contre conditionnel passé en presse'),
        b(
          'Match the conditional tense to whether the unconfirmed information is a current estimate or a past action:',
          'Choisissez le conditionnel selon que l’information incertaine décrit un état présent ou un acte passé :',
        ),
        {
          ex: [
            ['État / estimation actuelle : Le préjudice s’élèverait à dix mille dollars.', b('Conditionnel présent: estimated damage or ongoing hypothesis.', 'Conditionnel présent : montant estimé ou hypothèse actuelle.')],
            ['Action passée présumée : L’individu se serait fait passer pour un employé.', b('Conditionnel passé: alleged action committed prior to the inquiry.', 'Conditionnel passé : acte reproché antérieur à l’enquête.')],
            ['Action confirmée : Les victimes ont aussitôt déposé plainte.', b('Passé composé: verified action by victims or police.', 'Passé composé : fait certain constaté sur place.')],
          ],
        },
      ),
      flash(
        b('Cyber-scam & neutrality key terms', 'Lexique B2 des cyberarnaques et de la neutralité'),
        [
          ['usurper une identité', b('to impersonate / steal an identity', 'se faire passer frauduleusement pour quelqu’un')],
          ['soutirer une somme', b('to extract / swindle money from', 'obtenir de l’argent par ruse ou mensonge')],
          ['un préjudice', b('financial damage / loss suffered', 'dommage financier subi par une victime')],
          ['un escroc présumé', b('an alleged fraudster / suspect', 'auteur supposé tant qu’aucun jugement n’existe')],
          ['déposer plainte', b('to file a police report', 'signaler officiellement un délit aux autorités')],
          ['selon le parquet', b('according to the prosecutor’s office', 'd’après l’autorité judiciaire chargée du dossier')],
        ],
      ),
      doc(
        LEAD_PHISHING_BANQUE,
        b('Which sentence continues LEAD_PHISHING_BANQUE using legally safe B2 journalistic caution?', 'Quelle phrase prolonge LEAD_PHISHING_BANQUE avec la prudence journalistique exigée au B2 ?'),
        [
          b('Selon les premiers éléments de l’enquête, un individu se serait fait passer pour un coursier afin de récupérer codes secrets et cartes bancaires à domicile.', 'Selon les premiers éléments de l’enquête, un individu se serait fait passer pour un coursier afin de récupérer codes secrets et cartes bancaires à domicile.'),
          b('Ce méchant voleur est clairement coupable d’avoir volé toutes les personnes âgées de Laval pour s’enrichir.', 'Ce méchant voleur est clairement coupable d’avoir volé toutes les personnes âgées de Laval pour s’enrichir.'),
          b('La police sait déjà qui a envoyé le message et l’a mis en prison pour vingt ans le jour même.', 'La police sait déjà qui a envoyé le message et l’a mis en prison pour vingt ans le jour même.'),
          b('Il ne faut jamais ouvrir sa porte ni utiliser son téléphone quand on habite à Laval.', 'Il ne faut jamais ouvrir sa porte ni utiliser son téléphone quand on habite à Laval.'),
        ],
        {
          explain: b('Combines attribution ("Selon les premiers éléments") + conditionnel passé ("se serait fait passer pour") without moralizing or passing premature judgment.', 'Associe attribution (« Selon les premiers éléments ») et conditionnel passé (« se serait fait passer pour ») sans jugement moral.'),
        },
      ),
      mc(
        P.best,
        [
          'D’après les autorités, les malfaiteurs présumés auraient déjà soutiré près de huit mille dollars à quatre résidents du quartier.',
          'Les voleurs ont certainement pris exactement huit mille dollars et méritent une peine sévère.',
          'Moi, je crois que la banque aurait dû rembourser tout le monde avant hier.',
          'Les escrocs soutirent beaucoup d’argent aux personnes âgées chaque été.',
        ],
        {
          fr: 'Quelle phrase rapporte avec précision B2 un montant non encore confirmé par la justice ?',
          explain: b('D’après les autorités + malfaiteurs présumés + auraient soutiré preserves full journalistic caution.', '« D’après les autorités », « présumés » et « auraient soutiré » garantissent une parfaite neutralité B2.'),
        },
      ),
      mc(
        P.best,
        [
          'It convicts the suspect in print before any trial and breaks neutral third-person reporting.',
          'It uses too many polite words instead of short direct verbs.',
          'It places the verb in the wrong person after a singular subject.',
          'It uses conditionnel passé when present tense is required in press briefs.',
        ],
        {
          fr: 'Pourquoi faut-il éviter la phrase « Le criminel coupable a escroqué ces pauvres victimes sans pitié » dans un article B2 ?',
          explain: b('Press reporting uses neutral terms ("suspect présumé", "victimes") and avoids emotional labels ("méchant", "sans pitié", "coupable" prior to conviction).', 'La presse évite adjectifs émotionnels (« sans pitié ») et condamnations avant jugement (« coupable »).'),
        },
      ),
      gap(
        P.completeText,
        'Selon la police, le suspect ___ l’identité d’un conseiller bancaire, ___ au domicile de trois retraités et les pertes ___ dix mille dollars.',
        [['aurait usurpé'], ['se serait présenté'], ['auraient dépassé']],
        {
          choices: [
            ['aurait usurpé', 'usurpera', 'usurpe'],
            ['se serait présenté', 'se présente', 'présenterait'],
            ['auraient dépassé', 'dépassent', 'dépasseront'],
          ],
          explain: b('All three clauses report unconfirmed allegations under inquiry -> conditionnel passé (with être for se présenter).', 'Trois faits supposés sous enquête : conditionnel passé partout, avec être pour se présenter.'),
        },
      ),
      ord(
        P.order,
        'Selon les enquêteurs, le suspect aurait agi avec la complicité de deux personnes.',
        {
          tr: b('According to investigators, the suspect allegedly acted with the complicity of two people.', 'Selon les enquêteurs, le suspect aurait agi avec la complicité de deux personnes.'),
          extra: ['jamais'],
          explain: b('Selon les enquêteurs, + le suspect + aurait agi + avec la complicité de deux personnes.', 'Attribution en tête suivie du conditionnel passé journalistique.'),
        },
      ),
      pairs(
        P.match,
        [
          ['usurper une fonction', b('to impersonate an official role', 'prendre faussement le titre de quelqu’un')],
          ['soutirer des fonds', b('to swindle / extract funds', 'obtenir de l’argent par tromperie')],
          ['le préjudice estimé', b('the estimated financial loss', 'montant supposé des pertes subies')],
          ['selon le parquet', b('according to the prosecutor’s office', 'd’après les magistrats chargés de l’enquête')],
        ],
      ),
      conj(
        'dérober',
        b('Conditionnel passé (alleged theft in B2 news reporting)', 'Conditionnel passé (vol supposé en style journalistique)'),
        [
          ['j’', 'aurais dérobé'],
          ['tu', 'aurais dérobé'],
          ['il / elle', 'aurait dérobé'],
          ['nous', 'aurions dérobé'],
          ['vous', 'auriez dérobé'],
          ['ils / elles', 'auraient dérobé'],
        ],
        {
          given: [0, 3],
          explain: b('Conditionnel of avoir (aurais, aurions...) + past participle dérobé (to steal/make off with).', 'Conditionnel présent d’avoir + participe passé dérobé.'),
        },
      ),
    ],
    [
      b('Switch to conditionnel présent (s’élèverait à) for unverified estimates and conditionnel passé (aurait usurpé) for alleged past acts.', 'Utilisez conditionnel présent (s’élèverait à) pour une estimation et conditionnel passé (aurait usurpé) pour un acte présumé.'),
      b('Anchor every hypothesis with an explicit source (selon les enquêteurs, d’après les premiers éléments).', 'Appuyez chaque hypothèse sur une source claire (selon les enquêteurs, d’après le parquet).'),
      b('Never judge or insult suspects in print: replace moral labels with « suspect présumé » and factual verbs.', 'N’émettez aucun jugement moral : remplacez les étiquettes émotionnelles par « suspect présumé ».'),
    ],
    [
      ['usurper', b('to impersonate / usurp', 'se faire passer pour quelqu’un d’autre')],
      ['soutirer', b('to extort / trick out of money', 'obtenir de l’argent par ruse')],
      ['un préjudice', b('financial loss / harm', 'dommage matériel ou financier')],
      ['présumé(e)', b('alleged (not yet convicted)', 'supposé coupable avant tout jugement')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-07-l2-fraud-lexicon-neutral-verbs', 'tef26-eea-07-l2-lexique-escroquerie-verbes-neutres'],
    b('Replacing vague words with B2 inquiry verbs', 'Remplacer les mots vagues par le lexique de l’enquête'),
    b('Upgrade generic B1 crime words into exact B2 inquiry collocations and learn how official warnings close fraud articles.', 'Transformer le lexique général B1 en collocations d’enquête B2 et conclure sobrement par une mise en garde officielle.'),
    [
      b('Upgrade basic words (voler, faux, problème) to B2 verbs (dérober, cloner, préjudice)', 'Remplacer mots simples (voler, faux, argent) par des termes B2 précis'),
      b('Avoid preachy moralizing endings in favor of neutral official safety advisories', 'Éviter les leçons de morale au profit d’une mise en garde officielle neutre'),
      b('Narrate online rental and phishing scams with crisp B2 precision', 'Raconter arnaques au faux logement et hameçonnage avec précision B2'),
    ],
    12,
    [
      trap(
        b('Swap preachy advice for official attribution!', 'Remplacez la morale personnelle par la voix des autorités !'),
        b(
          'Avoid ending a fraud story with *« Il ne faut jamais faire confiance sur internet ! »* That sounds like a personal opinion essay, not journalism. Attribute warnings to an authority: **À la suite de cet incident, la police rappelle aux locataires de ne verser aucun acompte avant la visite.**',
          'Évitez de finir par *« Il ne faut jamais faire confiance aux inconnus ! »*, trop proche d’un avis personnel. Attribuez la consigne aux autorités : **À la suite de cet incident, la gendarmerie rappelle de ne verser aucun acompte avant toute visite.**',
        ),
      ),
      tip(
        b('B1 -> B2 Journalistic Precision Swaps', 'Passer du lexique B1 à la précision B2'),
        b(
          'Lift your Lexical Range score immediately with four clean swaps:\n• *prendre l’argent* -> **détourner / encaisser frauduleusement**\n• *copier un site* -> **cloner une plateforme / un site officiel**\n• *dire à tout le monde de faire attention* -> **mettre en garde les usagers**\n• *l’argent perdu* -> **le préjudice total**',
          'Rehaussez aussitôt votre score lexical B2 grâce à quatre substitutions nettes :\n• *prendre l’argent* -> **détourner / encaisser frauduleusement**\n• *copier un site* -> **cloner une annonce / une plateforme**\n• *dire de faire attention* -> **mettre en garde les citoyens**\n• *l’argent perdu* -> **le préjudice estimé**',
        ),
      ),
      flash(
        b('Investigation & online-fraud collocations', 'Collocations de l’enquête numérique'),
        [
          ['ouvrir une enquête', b('to open an investigation', 'lancer officiellement les recherches policières')],
          ['cloner une annonce', b('to clone / duplicate a listing', 'copier à l’identique une vraie annonce')],
          ['bloquer un virement', b('to freeze / block a bank transfer', 'empêcher le départ de l’argent à temps')],
          ['remonter la piste', b('to trace the trail / follow leads', 'retracer l’origine d’un compte ou virement')],
          ['mettre en garde', b('to warn / issue a warning', 'alerter officiellement le public contre un risque')],
          ['s’élever à', b('to amount to / total (figure)', 'atteindre telle somme au total')],
        ],
      ),
      doc(
        LEAD_FAUX_LOCATION,
        b('Which sentence opens the Lille housing-scam continuation with the sharpest B2 accuracy?', 'Quelle phrase ouvre la suite de l’arnaque lilloise avec la plus grande précision B2 ?'),
        [
          b('L’auteur présumé de la fraude aurait cloné les photographies d’une agence immobilière locale avant d’exiger des virements de réservation à distance.', 'L’auteur présumé de la fraude aurait cloné les photographies d’une agence immobilière locale avant d’exiger des virements de réservation à distance.'),
          b('Le méchant propriétaire avait menti aux vingt pauvres jeunes de Lille pendant tout l’été.', 'Le méchant propriétaire avait menti aux vingt pauvres jeunes de Lille pendant tout l’été.'),
          b('Les étudiants ont cassé la porte de l’immeuble de Lille et sont entrés habiter ensemble.', 'Les étudiants ont cassé la porte de l’immeuble de Lille et sont entrés habiter ensemble.'),
          b('Aujourd’hui les étudiants cherchent toujours des hôtels à Paris parce que c’est la rentrée.', 'Aujourd’hui les étudiants cherchent toujours des hôtels à Paris parce que c’est la rentrée.'),
        ],
        {
          explain: b('"L’auteur présumé de la fraude aurait cloné..." combines presumption of innocence, conditionnel passé, and exact digital-scam vocabulary.', '« L’auteur présumé… aurait cloné » allie neutralité, conditionnel passé et lexique numérique précis.'),
        },
      ),
      mc(
        P.best,
        [
          'Après avoir constaté l’escroquerie, dix-huit victimes ont déposé plainte au commissariat central, tandis que la mairie proposait un hébergement provisoire.',
          'Les victimes ont crié longtemps dans la rue puis ont oublié leur argent perdu.',
          'La police a refusé de les aider parce qu’on ne doit jamais payer sur internet.',
          'Finalement, un voisin généreux a construit vingt studios en une seule journée.',
        ],
        {
          fr: 'Comment développer logiquement la suite des étudiants bloqués devant l’immeuble à Lille ?',
          explain: b('Formal complaints at the police station paired with emergency municipal student housing balances legal reality with human care.', 'Plaintes au commissariat et hébergement d’urgence municipal restent réalistes et fidèles à l’amorce.'),
        },
      ),
      gap(
        P.completeText,
        'Le faux bailleur aurait ___ le site d’une agence reconnue et ___ près de quinze mille euros d’acomptes. Les étudiants lésés ___ dès l’après-midi.',
        [['cloné'], ['aurait encaissé'], ['ont déposé plainte']],
        {
          choices: [
            ['cloné', 'sauvé', 'loué'],
            ['aurait encaissé', 'encaisse', 'a remboursé'],
            ['ont déposé plainte', 'ont fait cadeau', 'ont applaudi'],
          ],
          explain: b('Cloné (cloned), aurait encaissé (allegedly collected via conditionnel passé), ont déposé plainte (verified victim action in passé composé).', '« Aurait cloné », « aurait encaissé » au conditionnel passé et action réelle « ont déposé plainte ».'),
        },
      ),
      sort(
        b('Sort into Objective B2 press prose or Biased / moralizing style.', 'Classez : Style B2 neutre et précis ou Ton subjectif / moralisateur.'),
        [b('Objective B2 press prose', 'Style B2 neutre et précis'), b('Biased / moralizing style', 'Ton subjectif / moralisateur')],
        [
          ['Le préjudice total s’élèverait à près de quinze mille euros selon les autorités.', 0],
          ['Ces criminels sans cœur méritent d’aller immédiatement en prison.', 1],
          ['Une enquête a été confiée à la brigade spécialisée dans la cybercriminalité.', 0],
          ['À mon avis, les jeunes sont trop naïfs devant les belles annonces.', 1],
          ['La préfecture met en garde les étudiants contre toute demande de virement préalable.', 0],
          ['C’est vraiment scandaleux de gâcher la rentrée scolaire comme ça !', 1],
        ],
      ),
      ord(
        P.order,
        'Le préjudice total s’élèverait à près de quinze mille euros selon les autorités.',
        {
          tr: b('The total loss allegedly amounts to nearly fifteen thousand euros according to authorities.', 'Le préjudice total s’élèverait à près de quinze mille euros selon les autorités.'),
          extra: ['toujours'],
          explain: b('Le préjudice total + s’élèverait à + près de quinze mille euros + selon les autorités.', 'Conditionnel présent d’estimation : s’élèverait à.'),
        },
      ),
      pairs(
        P.match,
        [
          ['déposer plainte', b('to file an official police complaint', 'signaler une infraction aux forces de l’ordre')],
          ['s’élever à', b('to total / amount to', 'atteindre un montant donné')],
          ['un virement frauduleux', b('a fraudulent bank transfer', 'transfert d’argent obtenu par tromperie')],
          ['remonter la piste', b('to trace the trail back', 'retrouver l’origine d’une fraude')],
        ],
      ),
      conj(
        'commettre',
        b('Conditionnel passé (allegedly committing a scam)', 'Conditionnel passé (commettre une infraction présumée)'),
        [
          ['j’', 'aurais commis'],
          ['tu', 'aurais commis'],
          ['il / elle', 'aurait commis'],
          ['nous', 'aurions commis'],
          ['vous', 'auriez commis'],
          ['ils / elles', 'auraient commis'],
        ],
        {
          given: [0, 3],
          explain: b('Commettre takes avoir + commis (two m’s, silent s).', 'Commettre prend avoir + commis (deux m, s final muet).'),
        },
      ),
      mc(
        P.best,
        [
          'À la suite de cette affaire, les autorités mettent en garde les candidats à la location contre tout versement d’argent avant la signature du bail.',
          'Il ne faut plus jamais louer d’appartement en ligne dans le nord de la France.',
          'Les étudiants ont finalement dormi dans le parc toute la semaine.',
          'Voilà une leçon très dure que personne n’oubliera jamais à Lille.',
        ],
        {
          fr: 'Quelle chute officielle convient le mieux à un fait divers d’arnaque au logement B2 ?',
          explain: b('Uses official attribution ("les autorités mettent en garde...") and targeted actionable guidance without preaching.', 'Formule officielle sobre et ciblée (« les autorités mettent en garde… »).'),
        },
      ),
    ],
    [
      b('Upgrade generic verbs to exact B2 inquiry terms: cloner, usurper, soutirer, détourner, déposer plainte.', 'Remplacez les verbes vagues par cloner, usurper, soutirer, détourner et déposer plainte.'),
      b('End fraud articles with an attributed advisory (La police met en garde...) instead of personal preaching.', 'Terminez par une mise en garde officielle plutôt que par une leçon de morale personnelle.'),
      b('Pair conditionnel présent (s’élèverait à) for estimates with conditionnel passé (aurait encaissé) for alleged acts.', 'Associez s’élèverait à (estimation) et aurait encaissé (acte présumé).'),
    ],
    [
      ['cloner', b('to clone / make an identical fake copy', 'reproduire frauduleusement à l’identique')],
      ['s’élever à', b('to amount to (a sum)', 'atteindre tel chiffre ou montant')],
      ['mettre en garde', b('to warn / caution formally', 'prévenir officiellement d’un danger')],
      ['déposer plainte', b('to lodge a formal complaint', 'porter l’affaire devant la police ou justice')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-07-l3-cyber-investigation-simulation', 'tef26-eea-07-l3-enquete-numerique-simulation'],
    b('Cyber-scam briefing & police attribution', 'Simulation enquête numérique et sources officielles'),
    b('Contrast verified police findings against ongoing hypotheses across Ottawa parking-meter and Rennes post-office scam leads.', 'Distinguer faits vérifiés et hypothèses d’enquête sur deux amorces (horodateurs à Ottawa et arnaque au colis à Rennes).'),
    [
      b('Alternate verified passé composé facts and conditional allegations cleanly inside one paragraph', 'Alterner faits vérifiés au passé composé et pistes supposées au conditionnel dans un même paragraphe'),
      b('Spot legal vs factual claims during a fast police cybersecurity briefing', 'Distinguer constats vérifiés et pistes d’enquête lors d’un point presse'),
      b('Master active inquiry phrases (aucune interpellation, enquête se poursuit)', 'Maîtriser les formules de bilan d’enquête (aucune interpellation, l’enquête se poursuit)'),
    ],
    13,
    [
      card(
        b('Balancing Passé composé & Conditionnel inside one paragraph', 'Alterner faits avérés et hypothèses dans un même paragraphe'),
        b(
          'High-scoring B2 articles never put every verb in the conditional! Alternate deliberately:\n• **Confirmed police/witness action (Passé composé)**: *Les agents municipaux ont retiré les autocollants dès midi.*\n• **Suspect’s unproven method (Conditionnel passé)**: *Les pirates auraient agi durant la nuit afin de détourner les paiements.*\n• **Ongoing status (Présent)**: *Aucune arrestation n’a eu lieu à ce stade, mais l’enquête se poursuit.*',
          'Une bonne copie B2 ne met pas tout au conditionnel ! Alternez avec justesse :\n• **Action policière vérifiée (Passé composé)** : *Les agents ont retiré les autocollants dès midi.*\n• **Mode opératoire supposé (Conditionnel passé)** : *Les auteurs présumés auraient opéré de nuit.*\n• **Suivi actuel (Présent)** : *L’enquête se poursuit activement.*',
        ),
      ),
      doc(
        LEAD_QR_PARKING,
        b('Which sentence accurately separates a confirmed municipal action from an unverified allegation in LEAD_QR_PARKING?', 'Quelle phrase sépare exactement l’action municipale vérifiée de l’hypothèse sur les auteurs ?'),
        [
          b('Alertés aussitôt, les services municipaux ont retiré les faux autocollants sur quarante bornes, tandis que les fraudeurs présumés auraient détourné plusieurs centaines de dollars.', 'Alertés aussitôt, les services municipaux ont retiré les faux autocollants sur quarante bornes, tandis que les fraudeurs présumés auraient détourné plusieurs centaines de dollars.'),
          b('Les services municipaux auraient peut-être retiré les autocollants pendant que les fraudeurs avouaient tout devant les caméras.', 'Les services municipaux auraient peut-être retiré les autocollants pendant que les fraudeurs avouaient tout devant les caméras.'),
          b('Ottawa a supprimé tous ses parcomètres le soir même afin d’offrir le stationnement gratuit.', 'Ottawa a supprimé tous ses parcomètres le soir même afin d’offrir le stationnement gratuit.'),
          b('La police a déjà arrêté les pirates dans le stationnement au moment où les conducteurs payaient.', 'La police a déjà arrêté les pirates dans le stationnement au moment où les conducteurs payaient.'),
        ],
        {
          timer: 40,
          explain: b('City workers removing stickers = verified fact (ont retiré); alleged amount diverted = conditional (auraient détourné).', 'Le retrait des autocollants est un fait avéré (ont retiré) ; le montant détourné reste une hypothèse (auraient détourné).'),
        },
      ),
      doc(
        LEAD_COLIS_SMS,
        b('What plausible development continues LEAD_COLIS_SMS (Rennes post office, 800 € prepaid cards, alert clerk)?', 'Quel rebondissement prolonge le mieux LEAD_COLIS_SMS (bureau de poste de Rennes, 800 € de cartes prépayées) ?'),
        [
          b('Avec tact, l’employée a expliqué le mécanisme du faux message de livraison, permettant au client d’annuler son achat et d’alerter aussitôt la gendarmerie.', 'Avec tact, l’employée a expliqué le mécanisme du faux message de livraison, permettant au client d’annuler son achat et d’alerter aussitôt la gendarmerie.'),
          b('L’employée a appelé les journaux avant même d’aider le client et lui a vendu les cartes quand même.', 'L’employée a appelé les journaux avant même d’aider le client et lui a vendu les cartes quand même.'),
          b('Le colis mystérieux est finalement arrivé de Montréal avec huit cents euros en billets.', 'Le colis mystérieux est finalement arrivé de Montréal avec huit cents euros en billets.'),
          b('La poste de Rennes a fermé ses guichets pendant une semaine après cette tentative.', 'La poste de Rennes a fermé ses guichets pendant une semaine après cette tentative.'),
        ],
        {
          timer: 40,
          explain: b('Preventing the prepaid-card purchase gently and reporting the fake SMS pattern keeps the Rennes scene authentic.', 'Expliquer l’arnaque avec tact, annuler l’achat et prévenir la gendarmerie respecte l’amorce.'),
        },
      ),
      mc(
        P.best,
        [
          'Les autorités municipales ont bloqué l’accès au site frauduleux dans l’après-midi, mais le compte destinataire aurait déjà transféré les sommes vers l’étranger.',
          'Les autorités municipales bloqueraient les bornes si les conducteurs ne payaient pas demain.',
          'Le compte destinataire a été bloqué et tout le monde sait que les coupables viennent du quartier voisin.',
          'Selon un voisin, le maire aurait inventé lui-même le faux code QR pour réparer la rue.',
        ],
        {
          fr: 'Quelle phrase respecte le mieux la frontière entre action officielle vérifiée et piste d’enquête ?',
          explain: b('Blocking the site = verified passé composé (ont bloqué); offshore transfer = conditional allegation (aurait transféré).', 'Fait vérifié (ont bloqué) opposé avec netteté à la piste supposée (aurait déjà transféré).'),
        },
      ),
      dlg(
        b('Police cyber-unit phone briefing: Ottawa QR scam', 'Point téléphonique : arnaque au code QR à Ottawa'),
        b('As a local journalist, you call an Ottawa cyber-investigator to verify facts before publishing.', 'Journaliste à Ottawa, vous appelez un inspecteur pour vérifier faits confirmés et pistes en cours.'),
        [['Journaliste', 'f'], ['Inspecteur', 'm']],
        [
          [0, 'Inspecteur, combien de parcomètres ont été touchés et que sait-on sur les auteurs ?', 'Inspector, how many parking meters were affected and what is known about the perpetrators?'],
          [1, {
            options: [
              'Nos équipes ont recensé douze appareils équipés de faux autocollants ; les auteurs auraient agi de nuit à l’aide de comptes créés sous de fausses identités.',
              'Environ douze appareils sont touchés et nous savons avec certitude absolue quels citoyens d’Ottawa sont coupables.',
              'Nous n’avons rien vérifié pour l’instant, revenez la semaine prochaine.',
            ],
            explain: b('Verified count (ont recensé douze appareils) paired cleanly with conditional method (auraient agi de nuit).', 'Chiffre vérifié au passé composé (ont recensé) suivi de l’hypothèse prudente (auraient agi).'),
          }],
          [0, 'Quelle recommandation souhaitez-vous adresser aux automobilistes dans notre article ?', 'What recommendation would you like to pass on to drivers in our article?'],
          [1, {
            options: [
              'La Ville invite les usagers à vérifier l’adresse web affichée avant de valider tout paiement et à signaler tout autocollant suspect.',
              'Dites aux habitants de ne plus jamais conduire en ville et de brûler leurs cartes bancaires.',
              'Écrivez que la police garantit le remboursement automatique dans la journée pour tout le monde.',
            ],
            explain: b('Measured official recommendation ("La Ville invite les usagers à...") keeps B2 press authority intact.', 'Formule officielle mesurée (« La Ville invite les usagers à… »).'),
          }],
        ],
        true,
      ),
      dict(
        'Selon les premiers éléments de l’enquête, les pirates auraient agi depuis l’étranger.',
        {
          voice: 'm2',
          hint: b('Watch plural « les pirates auraient agi » and apostrophe « l’étranger ».', 'Attention au pluriel « les pirates auraient agi » et à « l’étranger ».'),
        },
      ),
      gap(
        P.completeText,
        'Les techniciens ___ les faux autocollants dès midi. D’après la police, le réseau ___ plusieurs centaines de dollars avant l’alerte ; le porte-parole ___ les conducteurs à redoubler de vigilance.',
        [['ont retiré'], ['aurait détourné'], ['a invité']],
        {
          choices: [
            ['ont retiré', 'retireraient', 'retirent'],
            ['aurait détourné', 'détourne', 'détournera'],
            ['a invité', 'inviterait', 'invitait'],
          ],
          explain: b('Confirmed removal (ont retiré) -> alleged diversion (aurait détourné) -> official call (a invité).', 'Constat confirmé (ont retiré), allégation (aurait détourné), puis appel officiel (a invité).'),
        },
      ),
      sort(
        b('Sort each statement: Confirmed fact (Passé composé) or Alleged / under inquiry (Conditionnel).', 'Classez : Fait vérifié (Passé composé) ou Piste d’enquête (Conditionnel).'),
        [b('Confirmed fact (Passé composé)', 'Fait vérifié (Passé composé)'), b('Alleged / under inquiry (Conditionnel)', 'Piste d’enquête (Conditionnel)')],
        [
          ['La gendarmerie a saisi le terminal informatique dès jeudi soir.', 0],
          ['L’escroc présumé aurait opéré sous trois identités différentes.', 1],
          ['Quarante plaintes ont été enregistrées au commissariat central.', 0],
          ['Le montant total détourné avoisinerait vingt mille euros.', 1],
          ['La poste a annulé la transaction avant l’encaissement.', 0],
          ['Les données bancaires proviendraient d’une fuite antérieure.', 1],
        ],
      ),
      ord(
        P.order,
        'Aucune arrestation n’a encore eu lieu mais l’enquête se poursuit activement.',
        {
          tr: b('No arrest has taken place yet, but the investigation is actively continuing.', 'Aucune arrestation n’a encore eu lieu mais l’enquête se poursuit activement.'),
          extra: ['déjà'],
          explain: b('Aucune arrestation + n’a encore eu lieu + mais l’enquête se poursuit activement.', 'Clôture d’enquête B2 très fréquente : Aucune arrestation + mais l’enquête se poursuit.'),
        },
      ),
      conj(
        'poursuivre',
        b('Présent (active investigation status at article end)', 'Présent (suivi actuel de l’enquête)'),
        [
          ['je', 'poursuis'],
          ['tu', 'poursuis'],
          ['il / elle', 'poursuit'],
          ['nous', 'poursuivons'],
          ['vous', 'poursuivez'],
          ['ils / elles', 'poursuivent'],
        ],
        {
          given: [0, 3],
          explain: b('Poursuivre follows suivre: singular drops v (il poursuit); plural keeps v (nous poursuivons, ils poursuivent).', 'Comme suivre : sans v au singulier (il poursuit), avec v au pluriel (ils poursuivent).'),
        },
      ),
    ],
    [
      b('Contrast verified police/victim steps (passé composé) with unproven suspect actions (conditionnel passé).', 'Opposez actions vérifiées (passé composé) et mode opératoire supposé (conditionnel passé).'),
      b('Use standard B2 status endings: « Aucune interpellation n’a encore eu lieu, mais l’enquête se poursuit. »', 'Maîtrisez la clôture de suivi : « Aucune arrestation n’a encore eu lieu, mais l’enquête se poursuit. »'),
      b('Close fraud briefs with measured institutional guidance (« La Ville invite les usagers à… »).', 'Achevez les faits divers d’arnaque par une recommandation officielle mesurée.'),
    ],
    [
      ['une interpellation', b('a police arrest / detention for questioning', 'arrestation par les forces de l’ordre')],
      ['détourner des fonds', b('to embezzle / divert funds', 'diriger de l’argent vers un compte illicite')],
      ['redoubler de vigilance', b('to exercise heightened caution', 'être encore plus attentif et prudent')],
      ['un horodateur', b('a parking meter / ticket machine', 'appareil urbain pour payer le stationnement')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-07-l4-neutral-drafting-workshop', 'tef26-eea-07-l4-atelier-redaction-neutre'],
    b('Neutrality clinic & 20-minute drafting', 'Atelier neutralité et rédaction en 20 minutes'),
    b('Practice a 20-minute Section A pacing split that protects 40 minutes for Section B, fix biased drafts, and write a full Bordeaux invoice-scam story.', 'Appliquer le découpage en 20 minutes pour préserver 40 minutes à la section B, neutraliser un brouillon partial et rédiger la suite bordelaise.'),
    [
      b('Divide the 60-minute TEF Writing exam cleanly: 20 minutes for Section A, 40 minutes for Section B', 'Répartir les 60 minutes du TEF EE : 20 min en section A, 40 min en section B'),
      b('Rewrite emotional or accusatory draft sentences into neutral B2 press French', 'Transformer phrases émotionnelles ou accusatrices en prose journalistique neutre'),
      b('Draft a complete 85-130 word fraud-prevention article with conditionnel and official reminder', 'Rédiger une suite complète de 85 à 130 mots avec conditionnel et mise en garde officielle'),
    ],
    13,
    [
      tip(
        b('The 20 / 40 Minute TEF Writing Split', 'La règle 20 / 40 minutes en expression écrite'),
        b(
          'TEF Writing lasts **60 minutes total**, with **Section B (200+ words)** carrying greater length and argumentative weight. Lock Section A into **20 minutes flat**:\n• **Min 0-3**: extract prompt facts & map 3 beats.\n• **Min 3-17**: type **95-120 words** steadily (keep *conditionnel* + attribution ready).\n• **Min 17-20**: audit tenses, quotes, and lead coherence -> move immediately to Section B with **40 full minutes left**!',
          'L’épreuve écrite dure **60 minutes au total**, et la **section B (200+ mots)** demande davantage d’argumentation. Bouclez la section A en **20 minutes précises** :\n• **Min 0-3** : repérer les faits de l’amorce et bâtir 3 temps.\n• **Min 3-17** : rédiger **95 à 120 mots**.\n• **Min 17-20** : relire temps, sources et cohérence -> passer à la section B avec **40 minutes pleines** !',
        ),
      ),
      doc(
        LEAD_FAUX_ARTISAN,
        b('What exact fraud mechanism appears in LEAD_FAUX_ARTISAN (Bordeaux roofer invoice)?', 'Quel mécanisme précis apparaît dans LEAD_FAUX_ARTISAN (facture du couvreur à Bordeaux) ?'),
        [
          b('An altered bank-account IBAN at the bottom of an emailed invoice from her usual roofer.', 'Un relevé d’identité bancaire modifié au bas d’une facture envoyée par courriel par son couvreur habituel.'),
          b('A fake parking-meter sticker placed outside a Bordeaux supermarket.', 'Un faux autocollant collé sur un horodateur devant un supermarché bordelais.'),
          b('An empty studio apartment rented online to twenty university students.', 'Un studio vide loué en ligne à vingt étudiants universitaires.'),
          b('A roof collapse caused by a severe winter storm in Gironde.', 'L’effondrement d’une toiture après une tempête hivernale en Gironde.'),
        ],
      ),
      mc(
        P.best,
        [
          'D’après les premiers éléments recueillis par la brigade numérique, des pirates informatiques auraient intercepté la messagerie de l’artisan et remplacé la pièce jointe.',
          'Cette bande de voleurs méchants a piraté l’ordinateur pour ruiner honnêtement la pauvre propriétaire de Bordeaux.',
          'Moi, je n’envoie jamais mes factures par courriel parce que les ordinateurs ne sont pas sûrs.',
          'L’artisan avait sûrement changé de banque sans prévenir personne et il a menti à sa cliente.',
        ],
        {
          fr: 'Comment réécrire avec neutralité B2 ce brouillon partial : « Ces affreux pirates ont sûrement volé l’artisan » ?',
          explain: b('Attributes the hypothesis to the cyber unit ("D’après les premiers éléments..."), uses conditionnel passé ("auraient intercepté"), and removes biased adjectives.', 'Attribue la piste à la brigade numérique, passe au conditionnel passé et supprime les jugements subjectifs.'),
        },
      ),
      mc(
        P.best,
        [
          'Prise d’un doute, la cliente a suspendu l’opération et appelé l’artisan sur son numéro habituel, qui a aussitôt démenti avoir modifié ses coordonnées.',
          'Elle a payé deux fois la facture tout de suite pour être certaine d’aider son couvreur.',
          'La propriétaire a acheté un nouveau toit en espèces chez un autre commerçant.',
          'La police a immédiatement confisqué tous les téléphones du quartier pendant un mois.',
        ],
        {
          fr: 'Quelle première réaction enchaîne le plus logiquement sur la découverte du faux RIB ?',
          explain: b('Calling the contractor directly on his known phone number and confirming the denial (démenti) is both realistic and crisp.', 'Appeler l’artisan sur son numéro habituel et recueillir son démenti immédiat est réaliste et vif.'),
        },
      ),
      gap(
        P.completeText,
        'Les fraudeurs auraient ___ le courriel d’origine et ___ le numéro de compte avant l’envoi. Heureusement, l’établissement bancaire ___ la propriétaire à temps.',
        [['intercepté'], ['modifié'], ['a contacté']],
        {
          choices: [
            ['intercepté', 'remboursé', 'déclaré'],
            ['modifié', 'vérifié', 'salué'],
            ['a contacté', 'aurait volé', 'a oublié'],
          ],
          explain: b('Intercepté (intercepted), modifié (altered), a contacté (confirmed protective action).', '« Auraient intercepté… et modifié », puis action vérifiée « a contacté ».'),
        },
      ),
      sort(
        b('Sort into Keep in B2 news prose or Cut during 3-min audit.', 'Classez : Conserver en B2 ou Corriger lors des 3 min de relecture.'),
        [b('Keep in B2 news prose', 'Conserver en B2'), b('Cut / fix during audit', 'Corriger à la relecture')],
        [
          ['Ce dernier a aussitôt démenti avoir modifié ses coordonnées bancaires.', 0],
          ['Ces criminels sans scrupules ont encore frappé impunément !', 1],
          ['Alertée sans délai, la banque a bloqué le transfert suspect avant son exécution.', 0],
          ['Si j’étais elle, j’aurais vraiment vérifié plus vite mon virement.', 1],
        ],
      ),
      ord(
        P.order,
        'La banque a bloqué le transfert in extremis grâce à la vigilance de la cliente.',
        {
          tr: b('The bank blocked the transfer at the last moment thanks to the client’s vigilance.', 'La banque a bloqué le transfert in extremis grâce à la vigilance de la cliente.'),
          extra: ['souvent'],
          explain: b('La banque + a bloqué le transfert + in extremis + grâce à la vigilance de la cliente.', 'Locution journalistique concise : in extremis (at the very last moment).'),
        },
      ),
      conj(
        'détourner',
        b('Conditionnel passé (allegedly diverting funds)', 'Conditionnel passé (détourner des fonds présumés)'),
        [
          ['j’', 'aurais détourné'],
          ['tu', 'aurais détourné'],
          ['il / elle', 'aurait détourné'],
          ['nous', 'aurions détourné'],
          ['vous', 'auriez détourné'],
          ['ils / elles', 'auraient détourné'],
        ],
        {
          given: [0, 3],
          explain: b('Conditionnel of avoir + détourner -> aurait détourné.', 'Auxiliaire avoir au conditionnel présent + détourné.'),
        },
      ),
      say(
        '« Vérifier un changement de coordonnées bancaires par téléphone reste le meilleur réflexe », a rappelé l’officier de police.',
        b('“Double-checking any change in bank details by phone remains the best reflex,” reminded the police officer.', '« Vérifier un changement de coordonnées bancaires par téléphone reste le meilleur réflexe », a rappelé l’officier de police.'),
        { tip: b('Keep a firm, neutral tone on « reste le meilleur réflexe » before the inverted attribution.', 'Gardez un ton posé et officiel sur la citation avant l’incise.') },
      ),
      write(
        b('Workshop: Continue the Bordeaux altered-invoice scam (85-130 words)', 'Atelier : poursuivre la brève bordelaise sur le faux RIB (85-130 mots)'),
        b('Continue LEAD_FAUX_ARTISAN in 20-minute pace: in Bordeaux, a homeowner notices an altered IBAN at the bottom of an emailed invoice from her usual roofer. Write 85-130 words using conditionnel journalistique, police attribution, precise inquiry verbs (intercepter, démentir), and an official closing warning.', 'Poursuivez LEAD_FAUX_ARTISAN en 20 minutes : à Bordeaux, une cliente repère un RIB modifié sur la facture de son couvreur habituel. Rédigez 85 à 130 mots : vérification auprès de l’artisan, conditionnel journalistique avec source policière, blocage bancaire et rappel de prudence.'),
        85,
        130,
        [
          b('Strict coherence with Bordeaux, the roofer, emailed invoice, and altered IBAN', 'Cohérence exacte avec Bordeaux, couvreur, facture par courriel et RIB modifié'),
          b('Contrasts verified action (passé composé) with alleged hack (conditionnel passé)', 'Alterne faits vérifiés (passé composé) et piratage supposé (conditionnel passé)'),
          b('Neutral press tone + attributed official closing (85-130 words)', 'Neutralité journalistique et rappel officiel sans morale (85-130 mots)'),
        ],
        'Prise d’un doute, la cliente a immédiatement suspendu l’opération et appelé l’artisan sur son numéro habituel. Ce dernier a aussitôt démenti avoir modifié ses coordonnées bancaires. D’après les premiers éléments recueillis par la brigade numérique, des pirates informatiques auraient intercepté la messagerie de l’entreprise et remplacé la pièce jointe par un document falsifié. Au total, trois autres clients de la commune auraient reçu des factures similaires au cours de la semaine. Alertée sans délai, la banque a pu bloquer l’un des transferts suspects avant son exécution. Une enquête a été ouverte, tandis que la police rappelle de toujours vérifier par téléphone tout changement de coordonnées bancaires.',
        {
          phrases: ['démenti avoir modifié', 'D’après les premiers éléments', 'auraient intercepté', 'tandis que la police rappelle'],
          modelNote: b('106 words: clean distinction between verified suspension/denial and alleged email interception, ending with neutral police advice.', '106 mots : distinction nette entre vérification confirmée et piratage supposé au conditionnel, suivie d’un rappel policier sobre.'),
        },
      ),
    ],
    [
      b('Guard 40 full minutes for Section B by completing Section A in 20 minutes (3 min plan + 14 min draft + 3 min audit).', 'Protégez 40 minutes pleines pour la section B en bouclant la section A en 20 minutes (3 + 14 + 3 min).'),
      b('Use démentir (to deny) and suspendre (to pause) to turn suspicion leads into swift factual narratives.', 'Employez démentir et suspendre pour enchaîner rapidement après la découverte d’une anomalie.'),
      b('End cyber-scam articles with attributed official advice (« la police rappelle de… »).', 'Achevez les brèves d’arnaque par une consigne attribuée à la police, jamais par un avis personnel.'),
    ],
    [
      ['un relevé d’identité bancaire (RIB)', b('bank account details / IBAN slip', 'coordonnées bancaires officielles d’un compte')],
      ['démentir', b('to deny formally', 'affirmer publiquement qu’une information est fausse')],
      ['falsifié(e)', b('forged / tampered with', 'modifié illégalement pour tromper')],
      ['in extremis', b('at the very last moment', 'de justesse, juste avant qu’il ne soit trop tard')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-07-l5-graded-assignment', 'tef26-eea-07-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Cyber-Scams & Neutrality', 'Devoir noté type TEF : cyberarnaques et neutralité'),
    b('Pass a timed B2 TEF assignment on counterfeit digital tickets, AI voice deepfake alerts, conditional press grammar, and a 20-minute capstone article.', 'Réussir un devoir noté type TEF B2 sur faux billets de concert à Montréal, appel vidéo suspect à Lyon, grammaire d’enquête et rédaction finale en 20 minutes.'),
    [
      b('Evaluate B2 neutrality, attribution, and conditionnel journalistique under 40-second timers', 'Évaluer neutralité B2, sources et conditionnel journalistique sous chrono de 40 secondes'),
      b('Apply exact fraud-investigation collocations and conditional past conjugations', 'Maîtriser collocations d’enquête et conjugaisons du conditionnel passé'),
      b('Deliver an objective 85-130 word Section A continuation on Montréal ticket fraud inside 20 minutes', 'Produire une suite neutre de 85 à 130 mots sur la fraude aux billets à Montréal en 20 minutes'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Cyber-Scams & Journalistic Neutrality', 'Devoir noté type TEF : cyberarnaques et neutralité'),
        b(
          '**Exam Conditions**: Answer all 8 timed B2 items cleanly (zero penalty on TEF), then write your **85-130 word** capstone continuation targeting **20 minutes** total so **40 minutes** stay free for Section B. Use *conditionnel journalistique*, attribution, and neutral third-person reporting.',
          '**Conditions d’examen** : complétez les 8 items B2 chronométrés (aucun point négatif au TEF), puis rédigez votre article final (**85 à 130 mots**) en **20 minutes** afin de garder **40 minutes** pour la section B. Exigez conditionnel d’information, attribution et ton neutre.',
        ),
      ),
      doc(
        LEAD_EXAM_BILLET,
        b('Which continuation of LEAD_EXAM_BILLET applies B2 journalistic conditional and coherence accurately?', 'Quelle suite de LEAD_EXAM_BILLET respecte le mieux la cohérence et le conditionnel journalistique B2 ?'),
        [
          b('Selon les premières constatations policières, un faussaire présumé aurait dupliqué un billet authentique sur une plateforme de revente, générant près de deux mille dollars de préjudice.', 'Selon les premières constatations policières, un faussaire présumé aurait dupliqué un billet authentique sur une plateforme de revente, générant près de deux mille dollars de préjudice.'),
          b('Les spectateurs montréalais ont acheté les billets sur place à la porte du stade olympique sans code-barres.', 'Les spectateurs montréalais ont acheté les billets sur place à la porte du stade olympique sans code-barres.'),
          b('Le faussaire méchant a volé les fans innocents et mérite une amende maximale dès demain.', 'Le faussaire méchant a volé les fans innocents et mérite une amende maximale dès demain.'),
          b('Les agents de sécurité ont laissé entrer les dix spectateurs gratuitement sans vérifier aucun billet.', 'Les agents de sécurité ont laissé entrer les dix spectateurs gratuitement sans vérifier aucun billet.'),
        ],
        {
          timer: 40,
          explain: b('Keeps Montréal concert gate + identical barcode, pairs police attribution with aurait dupliqué, and quantifies estimated loss neutrally.', 'Respecte Montréal et le code-barres identique, attribue aux policiers et emploie « aurait dupliqué ».'),
        },
      ),
      doc(
        LEAD_EXAM_DEEPFAKE,
        b('Which ending completes LEAD_EXAM_DEEPFAKE (Lyon accounting clerk, suspicious video call, 45,000 €) in crisp B2 press tone?', 'Quelle fin complète le mieux LEAD_EXAM_DEEPFAKE (comptable lyonnaise, appel suspect, 45 000 €) au niveau B2 ?'),
        [
          b('Après avoir vérifié par téléphone auprès de son dirigeant réel, l’employée a annulé l’ordre de paiement et transmis l’enregistrement aux enquêteurs spécialisés.', 'Après avoir vérifié par téléphone auprès de son dirigeant réel, l’employée a annulé l’ordre de paiement et transmis l’enregistrement aux enquêteurs spécialisés.'),
          b('La comptable a quand même envoyé les quarante-cinq mille euros pour ne pas déranger son patron.', 'La comptable a quand même envoyé les quarante-cinq mille euros pour ne pas déranger son patron.'),
          b('En réalité, le directeur se trouvait au bureau d’à côté et faisait une blague de mauvais goût.', 'En réalité, le directeur se trouvait au bureau d’à côté et faisait une blague de mauvais goût.'),
          b('Il ne faut vraiment plus utiliser d’ordinateurs dans les petites entreprises françaises.', 'Il ne faut vraiment plus utiliser d’ordinateurs dans les petites entreprises françaises.'),
        ],
        {
          timer: 40,
          explain: b('Direct callback to the real executive, cancellation of the 45,000 € transfer, and reporting to specialized police creates an authentic B2 cyber-fraud closing.', 'Contre-appel au vrai dirigeant, annulation du virement et signalement aux enquêteurs spécialisés forment une suite exemplaire.'),
        },
      ),
      mc(
        P.best,
        [
          'L’escroc présumé se serait servi d’extraits audio publics afin d’imiter la voix du dirigeant et d’ordonner le transfert.',
          'Le criminel a pris la voix du directeur et a obligé tout le monde à obéir.',
          'Selon nous, l’intelligence artificielle doit être interdite dès demain matin à Lyon.',
          'La comptable savait déjà que son ordinateur était cassé depuis l’hiver dernier.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase explique l’usurpation vocale de Lyon avec la prudence journalistique attendue au B2 ?',
          explain: b('Esroc présumé + conditionnel passé pronominal (se serait servi) keeps the allegation strictly neutral prior to investigation results.', '« Escroc présumé » + « se serait servi » maintient la prudence avant les conclusions de l’enquête.'),
        },
      ),
      mc(
        P.best,
        [
          'À la suite de cette tentative déjouée, la fédération des PME rappelle la nécessité d’une double validation systématique pour tout virement exceptionnel.',
          'Voilà pourquoi les comptables doivent toujours écouter très attentivement leurs appels vidéo.',
          'Cette histoire effrayante prouve que personne n’est en sécurité devant son écran.',
          'Et depuis ce jour, la PME lyonnaise travaille uniquement avec des lettres sur papier.',
        ],
        {
          timer: 40,
          fr: 'Quelle chute officielle convient le mieux à l’issue d’une fraude déjouée en entreprise ?',
          explain: b('Attributed institutional guidance ("la fédération des PME rappelle...") matches real French financial press style.', 'Mise en garde institutionnelle ciblée (« la fédération rappelle… ») sans cliché moral.'),
        },
      ),
      gap(
        P.completeText,
        '___, le fraudeur ___ le même code-barres à douze clients différents, et les pertes ___ au-delà de deux mille dollars.',
        [['Selon le parquet'], ['aurait revendu'], ['s’élèveraient']],
        {
          choices: [
            ['Selon le parquet', 'À mon avis', 'Par mégarde'],
            ['aurait revendu', 'revend', 'revendra'],
            ['s’élèveraient', 'sont élevées', 'élèvent'],
          ],
          explain: b('Selon le parquet (source), aurait revendu (conditionnel passé action), s’élèveraient (conditionnel présent estimate).', 'Source (« Selon le parquet »), acte présumé (« aurait revendu ») et estimation (« s’élèveraient »).'),
        },
      ),
      gap(
        P.completeText,
        'Les pirates auraient ___ l’identité du directeur et ___ une demande de paiement urgente ; la police a aussitôt ___ les sociétés locales contre ce procédé.',
        [['usurpé'], ['intercepté'], ['mis en garde']],
        {
          choices: [
            ['usurpé', 'restitué', 'soutenu'],
            ['intercepté', 'surclassé', 'réuni'],
            ['mis en garde', 'dérobé', 'cloné'],
          ],
          explain: b('Usurpé (impersonated), intercepté (intercepted), mis en garde (warned).', '« Usurpé l’identité », « intercepté » et « mis en garde contre ce procédé ».'),
        },
      ),
      ord(
        P.order,
        'D’après les premières constatations, le fraudeur aurait revendu le même billet dix fois.',
        {
          tr: b('According to initial findings, the fraudster allegedly resold the same ticket ten times.', 'D’après les premières constatations, le fraudeur aurait revendu le même billet dix fois.'),
          extra: ['toujours'],
          explain: b('D’après les premières constatations, + le fraudeur + aurait revendu + le même billet dix fois.', 'Source en tête suivie du conditionnel passé journalistique.'),
        },
      ),
      conj(
        'usurper',
        b('Conditionnel passé (allegedly impersonating someone in a B2 report)', 'Conditionnel passé (usurper une identité)'),
        [
          ['j’', 'aurais usurpé'],
          ['tu', 'aurais usurpé'],
          ['il / elle', 'aurait usurpé'],
          ['nous', 'aurions usurpé'],
          ['vous', 'auriez usurpé'],
          ['ils / elles', 'auraient usurpé'],
        ],
        {
          given: [0, 3],
          explain: b('Conditionnel of avoir + regular participle usurpé.', 'Auxiliaire avoir au conditionnel présent + usurpé.'),
        },
      ),
      dict(
        'L’enquête devra déterminer comment le faussaire a pu contourner la plateforme sécurisée.',
        {
          voice: 'f2',
          hint: b('Watch double s in « faussaire » and feminine « sécurisée ».', 'Attention aux deux s de « faussaire » et à l’accord « sécurisée ».'),
        },
      ),
      write(
        b('Capstone TEF Section A: Montréal Ticket-Barcode Fraud (85-130 words)', 'Épreuve finale section A : fraude aux billets à Montréal (85-130 mots)'),
        b('Continue LEAD_EXAM_BILLET in 20 minutes: before a sold-out concert at Parc Jean-Drapeau in Montréal, ten spectators are turned away at the gate because their online digital tickets share the exact same barcode. Write 85-130 words using conditionnel journalistique, attribution, inquiry verbs (dupliquer, déposer plainte, remonter la piste), and a neutral official reminder.', 'Poursuivez LEAD_EXAM_BILLET en 20 minutes : avant un concert complet à Montréal, dix spectateurs se voient refuser l’entrée car leurs billets achetés en ligne portent tous le même code-barres. Rédigez 85 à 130 mots : conditionnel journalistique, source policière, plaintes, enquête et rappel officiel.'),
        85,
        130,
        [
          b('Preserves Montréal, sold-out concert, ten fans, and identical barcode', 'Fidèle à Montréal, au concert complet, à la dizaine de fans et au même code-barres'),
          b('Blends verified passé composé actions with conditional hypotheses + source', 'Mêle constats vérifiés (passé composé) et hypothèses au conditionnel avec source'),
          b('Neutral press register + attributed closing reminder (85-130 words)', 'Ton neutre, mise en garde officielle et longueur de 85 à 130 mots'),
        ],
        'Stupéfaits par ce refus, les jeunes acheteurs ont aussitôt présenté les captures d’écran de leurs transactions aux agents de sécurité. Selon les premières constatations policières, un faussaire présumé aurait créé un faux profil sur une plateforme de revente et dupliqué un billet authentique à une douzaine de reprises. Le préjudice total s’élèverait à près de deux mille dollars. Informés de la fraude, plusieurs détenteurs lésés ont déposé plainte dès le lendemain matin, tandis que la brigade spécialisée tente de remonter la piste du virement. À la suite de cet incident, les organisateurs rappellent aux amateurs de privilégier exclusivement les canaux de revente officiels.',
        {
          phrases: ['Selon les premières constatations', 'aurait créé', 's’élèverait à', 'les organisateurs rappellent'],
          modelNote: b('103 words: combines verified security checks and complaints with conditional duplication/loss and a sharp official closing.', '103 mots : alterne vérifications réelles, plaintes, conditionnel sur la fraude et recommandation officielle sobre.'),
        },
      ),
    ],
    [
      b('Protect 40 minutes for Section B by keeping cyber-scam Section A answers strictly within 20 minutes.', 'Gardez 40 minutes pour la section B en bouclant vos faits divers d’enquête en 20 minutes.'),
      b('Use conditionnel présent for unverified totals (s’élèverait à) and conditionnel passé for alleged acts (aurait dupliqué).', 'Distinguez s’élèverait à (estimation) et aurait dupliqué (acte supposé) selon le temps réel.'),
      b('Attach every allegation to a clear authority (selon les premières constatations, d’après le parquet).', 'Liez toujours les faits supposés à une source (selon la police, d’après le parquet).'),
      b('Close fraud briefs with concrete institutional advisories rather than moral judgments.', 'Concluez par un rappel concret d’un organisme officiel plutôt que par un jugement moral.'),
    ],
    [
      ['un faussaire', b('a counterfeiter / forger', 'personne qui fabrique de faux documents ou billets')],
      ['lésé(e)', b('wronged / defrauded (victim)', 'victime d’un préjudice matériel ou financier')],
      ['une constatation', b('an official observation / finding', 'fait relevé directement sur place par un agent')],
      ['contourner', b('to bypass / circumvent (security)', 'éviter illégalement un contrôle ou une règle')],
      ['privilégier', b('to favor / prioritize safely', 'choisir par préférence pour plus de sécurité')],
    ],
  ),
];

export default lessons;

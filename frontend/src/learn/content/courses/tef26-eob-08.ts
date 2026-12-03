import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Achieve C2 mastery across the entire 15-minute recorded TEF Expression Orale exam under independent double-rater evaluation. Sharpen instant sociolinguistic code-switching between Section A (5-minute formal vous phone inquiry with probing follow-ups) and Section B (10-minute tu friend persuasion against nuanced, principled pushbacks) with crisp modalization, zero robotic scripts, and spontaneous lexical precision.',
    'Visez l’excellence C2 sur l’ensemble des 15 minutes d’expression orale enregistrée du TEF face aux exigences du double jury. Maîtrisez la bascule sociolinguistique instantanée entre la section A (5 minutes au vouvoiement formel avec questions d’enquête réactives) et la section B (10 minutes au tutoiement face à des objections nuancées et argumentées), avec modalisation fine, précision lexicale et spontanéité sans script figé.',
  ),
  outcomes: [
    b('Meet double-rater C2 audio criteria with crisp diction, spontaneous pacing, and zero memorized templates', 'Satisfaire aux critères du second évaluateur audio par une diction nette, un débit naturel et zéro récitation'),
    b('Conduct a probing formal vous Section A inquiry using layered conditionals and immediate follow-ups', 'Mener une enquête formelle au vouvoiement en section A avec hypothèses fines et relances sur le vif'),
    b('Switch cleanly into warm, intellectually agile tu persuasion in Section B without register bleed', 'Basculer sans transition brouillée vers un tutoiement C1-C2 nuancé, complice et incisif en section B'),
    b('Resolve principled, multi-layered friend objections through co-design and balanced concession', 'Dépasser les objections de principe par la co-construction et la concession maîtrisée'),
  ],
};

const DOC_CRITERE_DOUBLE_JURY: Doc = {
  look: 'article',
  title: b('Repère méthodologique : L’écoute du double correcteur C2', 'Repère méthodologique : L’écoute du double correcteur C2'),
  source: b('Guide d’évaluation orale C2', 'Guide d’évaluation orale C2'),
  text: 'CE QUI DISTINGUE LE PALIER C2 DANS L’ENREGISTREMENT AUDIO\nAu TEF, l’entretien enregistré est réévalué à l’aveugle par un second correcteur. Au niveau C2, celui-ci sanctionne tout schéma récité ou mélange de registres entre la section A (vouvoiement professionnel) et la section B (tutoiement complice). Il valorise en revanche la reprise immédiate des nuances de l’interlocuteur, l’emploi juste de la modalisation et la résolution spontanée des imprévus.',
};

const DOC_A_CONFERENCE_DURABLE: Doc = {
  look: 'ad',
  title: b('Annonce Section A : Forum Économie Circulaire - Genève', 'Annonce Section A : Forum Économie Circulaire - Genève'),
  text: 'FORUM ÉCONOMIE CIRCULAIRE & TERRITOIRES (GENÈVE)\nAppel à interventions professionnelles et partenariats associatifs.\n• Plénières thématiques, ateliers sectoriels et espace d’échanges entre acteurs locaux\n• Tarifs préférentiels ou prise en charge partielle possibles sur présentation d’un dossier\n• Renseignements complémentaires et modalités pratiques par téléphone auprès de la coordination.',
};

const DOC_B_UNIVERSITE_POPULAIRE: Doc = {
  look: 'ad',
  title: b('Annonce Section B : Cycle Citoyen & Mécénat de Compétences', 'Annonce Section B : Cycle Citoyen & Mécénat de Compétences'),
  text: 'CYCLE DE DÉBATS CITOYENS & PARTAGE DE SAVOIRS (MARSEILLE / OTTAWA)\nUne rencontre mensuelle le jeudi soir autour des enjeux urbains, numériques et écologiques.\n• Accès entièrement gratuit sur simple engagement symbolique : animer ou co-animer deux heures d’atelier pratique par trimestre\n• Option auditeur libre ouverte sans contrepartie pour les trois premières soirées\n• Intervenants pluralistes et groupes limités à vingt participants pour garantir de vrais échanges.',
};

const DOC_EXAM_A_RESIDENCE_ART: Doc = {
  look: 'ad',
  title: b('Annonce type TEF Section A : Résidence & Labo Innovation Sociale', 'Annonce type TEF Section A : Résidence & Labo Innovation Sociale'),
  text: 'APPEL D’ÉTÉ : RÉSIDENCE & LABO INNOVATION SOCIALE (QUÉBEC)\nProgramme destiné aux porteurs de projets culturels, éducatifs ou solidaires.\n• Hébergement subventionné et accompagnement juridique et financier personnalisé\n• Bourse modulable attribuée selon les besoins du projet retenu\n• Contact téléphonique ouvert pour préciser le cadre et les conditions de candidature.',
};

const DOC_EXAM_B_COOP_HABITAT: Doc = {
  look: 'page',
  title: b('Offre type TEF Section B : Coopérative Énergie & Achat Groupé', 'Offre type TEF Section B : Coopérative Énergie & Achat Groupé'),
  text: 'COOPÉRATIVE ÉNERGIE & ACHAT GROUPÉ DE QUARTIER\nMutualisez vos démarches d’isolation et de sobriété énergétique à l’échelle locale.\n• Audit thermique indépendant offert à domicile avant toute décision technique ou financière\n• Tarifs négociés en achat groupé sur l’isolation ou les équipements, sans obligation de commande\n• Adhésion citoyenne de 25 € remboursable à la sortie annuelle, zéro heure de bénévolat imposée.',
};

const C = 'tef26-eob-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-08-l1-double-rater-code-switching', 'tef26-eob-08-l1-double-jury-et-bascule-registres'],
    b('Inside the double-rater grid & A/B code-switching', 'Grille du double jury et bascule de registres A / B'),
    b('Understand what the second independent audio rater listens for across Section A and Section B and eliminate register slips.', 'Comprendre ce que le second correcteur écoute sur l’enregistrement des sections A et B et maîtriser le changement de registre.'),
    [
      b('Understand how recorded double-rating scores clarity, spontaneity, and register separation across 15 minutes', 'Comprendre les critères du double jury sur l’audio complet de 15 minutes'),
      b('Separate formal Section A vous syntax cleanly from subtle, idiomatic Section B tu persuasion', 'Séparer nettement le vouvoiement formel en section A du tutoiement C2 en section B'),
      b('Deploy C2 modalizers (sous réserve que + subj., il n’en demeure pas moins que, à tout prendre)', 'Employer avec justesse la modalisation C2 dans les deux registres'),
    ],
    12,
    [
      exam(
        b('C2 Double-Rater Reality: 15 Minutes Under Two Sets of Ears', 'Réalité du double jury C2 : 15 minutes jugées sous deux écoutes'),
        b(
          'Your TEF Expression Orale lasts **15 minutes** (5 min **Section A**, 10 min **Section B**) and is **recorded**. A second certified rater evaluates **audio only** without seeing your gestures or notes. At **C2**, that second rater checks: **1. Clean register boundary** (formal *vous* inquiry vs agile *tu* debate); **2. Zero canned transitions**; **3. Instant uptake of unexpected examiner remarks**; **4. Subtle modalization and lexical precision**.',
          'Votre épreuve orale dure **15 minutes** (5 min en **section A**, 10 min en **section B**) et est **enregistrée**. Un second correcteur évalue **l’audio seul**, sans voir vos gestes. Au palier **C2**, il vérifie : **1. Une frontière nette des registres** (*vous* soigné contre *tu* vif et nuancé) ; **2. Aucune phrase préfabriquée** ; **3. Rebond immédiat sur l’imprévu** ; **4. Modalisation fine et justesse lexicale**.',
        ),
      ),
      card(
        b('C2 Register Matrix: Section A vs Section B', 'Matrice des registres C2 : Section A contre Section B'),
        b(
          'Notice how C2 elevation looks completely different in the formal phone inquiry versus the friend debate:',
          'Comparez l’élégance C2 adaptée à la nature sociolinguistique de chaque section :',
        ),
        {
          table: {
            head: [b('Move', 'Acte de parole'), b('Section A (5 min, formal vous)', 'Section A (5 min, vouvoiement)'), b('Section B (10 min, informal C2 tu)', 'Section B (10 min, tutoiement C2)')],
            rows: [
              [b('Opening', 'Ouverture'), 'Je me permets de vous joindre au sujet de…', 'Dis, en repensant à notre discussion d’hier…'],
              [b('Nuanced concession', 'Concession fine'), 'Sous réserve que le calendrier coïncide…', 'J’entends bien ta réserve, il n’en reste pas moins que…'],
              [b('Probing / Pivot', 'Relance / Pivot'), 'Serait-il envisageable, le cas échéant, de…', 'À tout prendre, qu’est-ce qui te retient vraiment ?'],
            ],
          },
        },
      ),
      flash(
        b('C2 modalization & precision toolkit', 'Outils C2 de modalisation et précision'),
        [
          ['il n’en demeure pas moins que…', b('nevertheless / the fact remains that…', 'nuance forte qui maintient un point solide après concession')],
          ['sous réserve que (+ subj.)', b('subject to / provided that…', 'pose une condition rigoureuse en registre formel ou soigné')],
          ['le cas échéant', b('where applicable / if need be', 'très utile en section A pour sonder les exceptions possibles')],
          ['à tout prendre', b('all things considered', 'bilan nuancé et spontané à l’oral')],
          ['ne serait-ce que pour…', b('if only to…', 'met en relief un bénéfice minimal suffisant')],
          ['couper court à toute ambiguïté', b('to remove any ambiguity', 'clarifier d’emblée un point flou d’une annonce')],
        ],
      ),
      doc(
        DOC_CRITERE_DOUBLE_JURY,
        b('What does the blind second rater specifically reward and penalize in a C2 audio recording?', 'Que valorise et que sanctionne précisément le second correcteur à l’écoute d’un enregistrement C2 ?'),
        [
          b('Penalizes recited templates and A/B register mixing; rewards picking up the speaker’s nuances, precise modalization, and spontaneous problem-solving.', 'Il sanctionne les schémas récités et les mélanges vous/tu, mais valorise la reprise immédiate des nuances, la modalisation juste et la gestion spontanée des imprévus.'),
          b('Rewards speaking as fast as possible with long lists of memorized academic connectors.', 'Il récompense un débit très rapide rempli de connecteurs académiques appris d’avance.'),
          b('Only evaluates facial expressions and hand gestures visible on the recording.', 'Il évalue uniquement l’attitude corporelle visible pendant les quinze minutes.'),
          b('Requires formal vous throughout both Section A and Section B so the tone stays uniform.', 'Il exige de garder le vouvoiement dans les deux sections pour rester homogène.'),
        ],
        {
          timer: 40,
          explain: b('Audio-only raters detect scripted pauses or register bleed instantly; adaptive listening and nuanced modalization prove genuine C2 competence.', 'À l’audio seul, toute phrase récitée ou faute de registre s’entend aussitôt ; l’écoute active et la modalisation fine signent le niveau C2.'),
        },
      ),
      hear(
        'Oui enfin, tu m’en parles avec enthousiasme, mais à tout prendre, j’ai l’impression que ce genre d’initiative reste très théorique et manque de retombées concrètes.',
        b('Pick the sharpest C2 spontaneous uptake echoing her nuance before pivoting.', 'Choisissez la réplique C2 qui reprend finement sa nuance avant de recadrer.'),
        [
          b('À tout prendre je te l’accorde pour certains colloques, mais justement ici il ne s’agit pas de théorie abstraite : tu commences par un audit chiffré chez toi ou un atelier pratique concret.', 'À tout prendre je te l’accorde pour certains colloques, mais justement ici il ne s’agit pas de théorie abstraite : tu commences par un audit chiffré chez toi ou un atelier pratique concret.'),
          b('Premièrement, je tiens à vous affirmer que cette initiative est extrêmement concrète et utile.', 'Premièrement, je tiens à vous affirmer que cette initiative est extrêmement concrète et utile.'),
          b('Tu as complètement tort, tu ne connais pas du tout ce programme alors arrête de critiquer.', 'Tu as complètement tort, tu ne connais pas du tout ce programme alors arrête de critiquer.'),
          b('Sous réserve que vous soyez disponible, nous avons trois arguments majeurs à présenter.', 'Sous réserve que vous soyez disponible, nous avons trois arguments majeurs à présenter.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Mirrors « à tout prendre », grants partial truth (« je te l’accorde pour certains colloques »), stays in tu, and pivots sharply to tangible practice.', 'Reprend son propre terme, concède sur les colloques classiques puis contraste avec l’aspect concret.'),
        },
      ),
      mc(
        P.best,
        [
          b('Sous réserve que votre calendrier d’automne le permette, serait-il envisageable de moduler le format d’intervention ?', 'Sous réserve que votre calendrier d’automne le permette, serait-il envisageable de moduler le format d’intervention ?'),
          b('Sous réserve que ton calendrier d’automne le permet, tu peux changer le format d’intervention ?', 'Sous réserve que ton calendrier d’automne le permet, tu peux changer le format d’intervention ?'),
          b('Dis-moi franchement Madame, il n’en demeure pas moins que tu dois me donner les dates.', 'Dis-moi franchement Madame, il n’en demeure pas moins que tu dois me donner les dates.'),
          b('À tout prendre, est-ce que vous pouvez juste me lire toute la fiche technique ?', 'À tout prendre, est-ce que vous pouvez juste me lire toute la fiche technique ?'),
        ],
        {
          fr: 'Quelle question atteint la justesse grammaticale et sociolinguistique C2 pour la section A ?',
          explain: b('Maintains formal vous, triggers subjunctive « permette » after « sous réserve que », and uses polished conditional inquiry.', 'Maintient le vouvoiement soigné, applique le subjonctif « permette » et emploie l’interrogation conditionnelle polie.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le mélange des registres', b('register bleed / mixing vous and tu', 'confusion maladroite entre style formel et familier')],
          ['la reprise sur le vif', b('spontaneous real-time uptake', 'rebond immédiat sur les mots exacts de l’interlocuteur')],
          ['il n’en demeure pas moins que…', b('nonetheless / it still holds true that…', 'concession suivie d’un rappel ferme et nuancé')],
          ['à tout prendre', b('all things considered / on balance', 'synthèse pesée de deux aspects opposés')],
          ['un schéma récité', b('a canned / memorized script', 'suite de formules apprises par cœur sans écoute réelle')],
        ],
      ),
      gap(
        P.completeText,
        'J’entends bien tes réserves sur le principe, il n’en ___ pas moins que l’essai reste sans contrainte, ne ___ -ce que pour te faire une idée précise.',
        [['demeure'], ['serait']],
        {
          choices: [
            ['demeure', 'restez', 'devient'],
            ['serait', 'sera', 'fût'],
          ],
          explain: b('Fixed C2 expression « il n’en demeure pas moins que » + conditional idiom « ne serait-ce que pour ».', 'Locutions figées C2 : « il n’en demeure pas moins que » et « ne serait-ce que pour ».'),
        },
      ),
      ord(
        P.order,
        'Il n’en demeure pas moins que cet essai reste précieux , ne serait-ce que pour trancher sans regret .',
        {
          tr: b('Be that as it may, this trial remains worthwhile, if only to decide with zero regrets.', 'Il n’en demeure pas moins que cet essai reste précieux, ne serait-ce que pour trancher sans regret.'),
          extra: ['toujours'],
          explain: b('C2 concessive anchor « Il n’en demeure pas moins que » + minimal justification « ne serait-ce que pour trancher sans regret . ».', 'Ancre concessive C2 suivie de la justification minimaliste « ne serait-ce que pour… ».'),
        },
      ),
      conj(
        'nuancer',
        b('Present tense (watch -c- to -ç- before -ons: nous nuançons)', 'Présent (verbe clé de la pensée C2 : attention à la cédille devant -ons)'),
        [
          ['je', 'nuance'],
          ['tu', 'nuances'],
          ['il / elle', 'nuance'],
          ['nous', 'nuançons'],
          ['vous', 'nuancez'],
          ['ils / elles', 'nuancent'],
        ],
        {
          given: [0, 3],
          explain: b('Add cedilla before -o- (« nous nuançons ») to keep the soft s sound; vital verb for balancing claims at C2.', 'Cédille indispensable devant -o- (« nous nuançons ») pour conserver le son [s].'),
        },
      ),
      say(
        'J’entends bien que la formule puisse sembler exigeante au premier abord, il n’en demeure pas moins qu’un simple essai suffit, ne serait-ce que pour juger sans a priori.',
        b('I fully hear that the format may seem demanding at first glance; nevertheless, a simple trial suffices, if only to judge without preconceptions.', 'J’entends bien que la formule puisse sembler exigeante au premier abord, il n’en demeure pas moins qu’un simple essai suffit, ne serait-ce que pour juger sans a priori.'),
        { tip: b('Keep effortless flow across both halves: pause cleanly at "il n’en demeure pas moins que" so the second rater hears crystal-clear structure.', 'Marquez une respiration nette avant « il n’en demeure pas moins que » pour structurer l’écoute audio.') },
      ),
    ],
    [
      b('Remember the audio-only second rater: avoid robotic pauses, recited templates, and vous/tu slips.', 'Pensez toujours au second correcteur audio : zéro phrase récitée, zéro confusion vous/tu.'),
      b('Use Section A formal elegance (« sous réserve que + subj. », « le cas échéant ») separately from Section B warmth.', 'Réservez « sous réserve que… / le cas échéant » à la section A, et gardez le tutoiement souple en section B.'),
      b('Mirror exact words spoken by the examiner (« À tout prendre je te l’accorde, mais… ») to prove real-time listening.', 'Reprenez un mot exact de l’examinateur pour prouver une écoute réelle et spontanée.'),
    ],
    [
      ['il n’en demeure pas moins que', b('nevertheless / the fact remains that', 'locution soutenue maintenant l’argument essentiel')],
      ['ne serait-ce que pour…', b('if only to…', 'réduit l’objectif à un gain minimal incontestable')],
      ['sous réserve que (+ subj.)', b('subject to / provided that', 'condition formelle exigeante suivie du subjonctif')],
      ['le cas échéant', b('if the situation arises / where applicable', 'envisage poliment une éventualité précise')],
      ['le mélange des registres', b('register confusion', 'glissement fautif entre vouvoiement et tutoiement')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-08-l2-section-a-c2-probing', 'tef26-eob-08-l2-section-a-c2-enquete-proactive'],
    b('Section A at C2 depth: probing, hypotheses & follow-ups', 'Section A au niveau C2 : enquête fine, hypothèses et relances'),
    b('Transform a sparse Section A professional call into a poised, reactive C2 inquiry using indirect syntax and conditional probes.', 'Hisser l’appel de section A au niveau C2 grâce aux questions indirectes, hypothèses conditionnelles et relances ciblées.'),
    [
      b('Eliminate mechanical question-list interrogation that stalls scores at B2', 'Dépasser la liste mécanique de questions isolées qui plafonne la note au niveau B2'),
      b('Craft layered formal vous probes for missing criteria, accreditation, and contingency clauses', 'Formuler des questions formelles à plusieurs niveaux sur critères, prise en charge et imprévus'),
      b('Pivot instantly when the advertiser gives a vague, partial, or restrictive answer', 'Relancer sur le vif lorsqu’un interlocuteur donne une réponse floue ou restrictive'),
    ],
    12,
    [
      trap(
        b('C2 Trap in Section A: Rapid-Fire Checklist Questions', 'Piège C2 en section A : enchaîner une liste mécanique de questions'),
        b(
          'Asking *"Quel est le prix ? Quelle est la date ? Où est la salle ?"* checks basic A2-B2 boxes, yet caps you below C1-C2 because there is **no conversational thread**. A C2 caller **builds on the reply just heard**, probes **edge cases** (*"Et dans l’hypothèse où…"*), and clarifies **criteria behind eligibility**.',
          'Enchaîner *"Quel est le prix ? Quelle est la date ? Où est la salle ?"* suffit en B1-B2 mais bloque l’accès au C2 faute de **fil logique**. Au niveau C2, vous **rebondissez sur la réponse reçue**, explorez les **cas limites** (*"Et dans l’hypothèse où…"*), et vérifiez les **critères d’admissibilité**.',
        ),
      ),
      tip(
        b('The C2 Section A 3-Move Inquiry Loop', 'La boucle d’enquête C2 en 3 temps pour la section A'),
        b(
          'For every missing detail in a Section A ad, blend **acknowledgment + precision + contingency**: *Je vous remercie de cette précision. Si j’ai bien saisi, la prise en charge reste partielle : selon quels critères exacts est-elle arbitrée, et dans quelle mesure pourrions-nous envisager une participation à distance le cas échéant ?*',
          'Sur chaque point clé de l’annonce, enchaînez **reprise + précision + éventualité** : *Je vous remercie de cette précision. Si j’ai bien suivi, le tarif préférentiel dépend du dossier : selon quels critères est-il attribué, et dans quelle mesure une intervention hybride serait-elle envisageable le cas échéant ?*',
        ),
      ),
      flash(
        b('C2 Section A formal inquiry & follow-up stems', 'Formules C2 d’enquête formelle en section A'),
        [
          ['si j’ai bien saisi…', b('if I understood correctly…', 'reformule brièvement la réponse avant de creuser')],
          ['dans quelle mesure… ?', b('to what extent…?', 'interrogation nuancée plus fine qu’un simple est-ce que')],
          ['dans l’hypothèse où (+ cond.)', b('in the event that / supposing…', 'sonde élégamment un plan B ou une exception')],
          ['qu’en est-il de… ?', b('what about / what is the policy regarding…?', 'transition vive et soignée vers un autre volet')],
          ['serait-il envisageable de… ?', b('would it be conceivable / possible to…?', 'demande diplomatique d’aménagement sans exiger')],
          ['à quelles conditions précises… ?', b('under what exact conditions…?', 'vérifie les clauses cachées d’un avantage annoncé')],
        ],
      ),
      doc(
        DOC_A_CONFERENCE_DURABLE,
        b('Scanning this Geneva Circular Economy Forum ad for Section A, which combination represents C2-grade missing questions rather than redundant or basic checks?', 'En parcourant cette annonce du Forum de Genève pour la section A, quelle piste relève d’une enquête C2 fine plutôt que d’une lecture redondante ?'),
        [
          b('Probing exact eligibility criteria for partial sponsorship, panel submission deadlines, reimbursement rules, and hybrid remote options if travel falls through.', 'Vérifier les critères exacts d’attribution de la prise en charge partielle, les délais de dépôt, les modalités de facturation et l’éventualité d’une participation hybride.'),
          b('Asking whether there are plenary sessions and workshops between local stakeholders.', 'Demander s’il existe des plénières thématiques et des échanges entre acteurs locaux.'),
          b('Asking exclusively « Combien ça coûte ? C’est quand ? C’est où ? » without following up on answers.', 'Enchaîner uniquement « Combien ça coûte ? C’est quand ? C’est où ? » sans relance.'),
          b('Calling the coordinator with « Salut, tu peux m’envoyer ton programme ? ».', 'Appeler la coordination avec « Salut, tu peux m’envoyer ton programme ? ».'),
        ],
        {
          timer: 45,
          explain: b('Plenaries, workshops, and Geneva are stated; C2 probing uncovers hidden criteria, deadlines, billing rules, and remote fallback options.', 'Plénières et ateliers sont déjà cités ; le niveau C2 explore critères d’aide, délais, facturation et option hybride.'),
        },
      ),
      hear(
        'Effectivement, nous accordons parfois une prise en charge partielle des frais, mais tout dépend de la nature de la structure et de l’impact territorial du projet présenté.',
        b('Which C2 follow-up immediately builds on this vague reply?', 'Quelle relance C2 rebondit le mieux sur cette réponse volontairement floue ?'),
        [
          b('Je vois, merci de cette précision. Concrètement, à quels critères d’impact accordez-vous la priorité, et dans l’hypothèse où une petite association postulerait, quel plafond de prise en charge pourrait-elle espérer ?', 'Je vois, merci de cette précision. Concrètement, à quels critères d’impact accordez-vous la priorité, et dans l’hypothèse où une petite association postulerait, quel plafond de prise en charge pourrait-elle espérer ?'),
          b('D’accord, merci beaucoup ! Et dans quelle ville se déroule exactement ce forum ?', 'D’accord, merci beaucoup ! Et dans quelle ville se déroule exactement ce forum ?'),
          b('Parfait, alors vous payez cent pour cent de nos billets d’avion sans dossier.', 'Parfait, alors vous payez cent pour cent de nos billets d’avion sans dossier.'),
          b('C’est noté. Est-ce que vous proposez aussi des plénières thématiques ?', 'C’est noté. Est-ce que vous proposez aussi des plénières thématiques ?'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Refuses to settle for vague « tout dépend »: probes priority criteria + tests a concrete small-NGO scenario via « dans l’hypothèse où… ».', 'Ne se contente pas du flou « tout dépend » : précise les critères prioritaires puis teste un cas concret via l’hypothèse conditionnelle.'),
        },
      ),
      mc(
        P.best,
        [
          b('Dans l’hypothèse où l’un de nos intervenants aurait un empêchement de dernière minute, serait-il envisageable qu’il intervienne en visioconférence ?', 'Dans l’hypothèse où l’un de nos intervenants aurait un empêchement de dernière minute, serait-il envisageable qu’il intervienne en visioconférence ?'),
          b('Dans l’hypothèse où l’un de nos intervenants a un empêchement, tu fais quoi ?', 'Dans l’hypothèse où l’un de nos intervenants a un empêchement, tu fais quoi ?'),
          b('Est-ce qu’il y a des ateliers sectoriels comme c’est écrit sur votre annonce ?', 'Est-ce qu’il y a des ateliers sectoriels comme c’est écrit sur votre annonce ?'),
          b('Répondez-moi vite sur les tarifs parce que je n’ai que cinq minutes au téléphone.', 'Répondez-moi vite sur les tarifs parce que je n’ai que cinq minutes au téléphone.'),
        ],
        {
          fr: 'Quelle question formelle C2 explore un imprévu avec tact et précision ?',
          explain: b('Maintains formal vous, pairs « dans l’hypothèse où + conditional » (« aurait »), and ends with polite « serait-il envisageable que + subjunctive ».', 'Allie vouvoiement rigoureux, « dans l’hypothèse où + conditionnel » et « serait-il envisageable que + subjonctif ».'),
        },
      ),
      sort(
        b('Sort each Section A line into C2 Probing Inquiry vs B1/B2 Flat Checklist.', 'Classez : Relance C2 approfondie ou Question plate B1/B2.'),
        [b('C2 probing inquiry', 'Relance C2 approfondie'), b('Flat checklist / trap', 'Liste plate / piège')],
        [
          ['Si j’ai bien saisi, l’aide reste plafonnée : qu’en est-il des frais d’hébergement ?', 0],
          ['Quel est le prix ? Merci. Et c’est quel jour ? Merci.', 1],
          ['Dans quelle mesure une petite structure locale peut-elle prétendre au tarif réduit ?', 0],
          ['Alors vous avez des plénières et des ateliers, c’est bien ça ? (déjà écrit)', 1],
          ['Serait-il envisageable, le cas échéant, d’obtenir une facture détaillée avant versement ?', 0],
          ['D’accord, bon bah salut et bonne journée !', 1],
        ],
      ),
      gap(
        P.completeText,
        'Si j’ai bien ___ , le dossier prime ; dans quelle ___ une jeune association peut-elle ___ au tarif préférentiel ?',
        [['saisi'], ['mesure'], ['prétendre']],
        {
          choices: [
            ['saisi', 'donné', 'vendu'],
            ['mesure', 'heure', 'taille'],
            ['prétendre', 'refuser', 'oublier'],
          ],
          explain: b('« Si j’ai bien saisi » (understood correctly) + « dans quelle mesure » + formal verb « prétendre à » (qualify/apply for).', 'Tournures soutenues : « si j’ai bien saisi », « dans quelle mesure » et « prétendre à ».'),
        },
      ),
      ord(
        P.order,
        'Dans l’hypothèse où notre calendrier changerait , serait-il envisageable de reporter l’intervention ?',
        {
          tr: b('Should our schedule change, would it be conceivable to reschedule the talk?', 'Dans l’hypothèse où notre calendrier changerait, serait-il envisageable de reporter l’intervention ?'),
          extra: ['jamais'],
          explain: b('Conditional clause « Dans l’hypothèse où notre calendrier changerait , » + formal inverted question « serait-il envisageable de… ? ».', 'Hypothétique formelle en tête suivie de l’inversion soignée « serait-il envisageable de… ? ».'),
        },
      ),
      conj(
        'requérir',
        b('Present tense (formal C2 verb: what a file or partnership requires)', 'Présent (verbe formel C2 : ce qu’un dossier exige ou demande)'),
        [
          ['je', 'requiers'],
          ['tu', 'requiers'],
          ['il / elle', 'requiert'],
          ['nous', 'requérons'],
          ['vous', 'requérez'],
          ['ils / elles', 'requièrent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem alternates -ier- / -ér- / -ièr-: « Quelles pièces justificatives votre dossier de partenariat requiert-il exactement ? ».', 'Alternance requiers / requérons / requièrent : « Quelles pièces ce dossier requiert-il ? ».'),
        },
      ),
      say(
        'Je vous remercie de cette précision. Dans l’hypothèse où notre association soumettrait un dossier groupé, dans quelle mesure pourrions-nous bénéficier d’un tarif modulé ?',
        b('Thank you for that clarification. Supposing our association submitted a joint application, to what extent could we qualify for an adjusted rate?', 'Je vous remercie de cette précision. Dans l’hypothèse où notre association soumettrait un dossier groupé, dans quelle mesure pourrions-nous bénéficier d’un tarif modulé ?'),
        { tip: b('Speak clearly at measured pace, pausing cleanly before "Dans l’hypothèse où" for executive Section A poise.', 'Posez une courte pause après « précision » pour lancer l’hypothèse formelle avec autorité calme.') },
      ),
    ],
    [
      b('Never treat Section A like a survey: react to every reply before asking your next linked question.', 'Ne transformez jamais la section A en questionnaire sec : réagissez à chaque réponse avant de creuser.'),
      b('Use « dans l’hypothèse où + conditional » and « qu’en est-il de… » to uncover unstated policies.', 'Utilisez « dans l’hypothèse où + conditionnel » et « qu’en est-il de… » pour explorer les clauses implicites.'),
      b('Maintain spotless formal vous and inverted/indirect questions throughout all 5 minutes.', 'Gardez un vouvoiement irréprochable et des interrogations soutenues pendant toute la section A.'),
    ],
    [
      ['si j’ai bien saisi', b('if I understood correctly', 'reformulation polie avant de demander une précision')],
      ['dans quelle mesure', b('to what extent', 'interrogation analytique nuancée')],
      ['prétendre à un tarif', b('to qualify / be eligible for a rate', 'remplir les critères pour obtenir un avantage')],
      ['dans l’hypothèse où', b('in the event that / supposing', 'explore poliment un cas particulier ou imprévu')],
      ['qu’en est-il de… ?', b('what about / how do you handle… ?', 'relance fluide vers un autre volet pratique')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-08-l3-timed-section-a-call-and-pivot', 'tef26-eob-08-l3-appel-section-a-et-bascule-b'],
    b('Timed Section A phone call & instant pivot to Section B', 'Appel minuté Section A et bascule vers la Section B'),
    b('Execute an audio-only C2 Section A phone simulation (call: true) and practice cleanly shifting gears into Section B.', 'Réussir un appel audio seul de niveau C2 en section A puis préparer la bascule nette vers le tutoiement de la section B.'),
    [
      b('Conduct a full audio-only Section A formal phone call reacting to conditional and restrictive replies', 'Mener un appel audio seul de section A en rebondissant sur des réponses restrictives'),
      b('Manage the 10-second mental reset between formal vous hang-up and friendly tu Section B opening', 'Réussir la bascule mentale entre la clôture formelle et l’ouverture amicale en tutoiement'),
      b('Spot subtle audio errors like unintentional vous-tu crossover or missed implied restrictions', 'Repérer à l’écoute les glissements de registre et les restrictions implicites'),
    ],
    13,
    [
      card(
        b('The 10-Second Mental Reset Between Section A and Section B', 'La bascule en 10 secondes entre section A et section B'),
        b(
          'Right when you say *"Merci infiniment de ces précisions, bonne journée"* in Section A, the examiner hands you Section B. Reset your posture, smile, drop formal inversions, and open immediately in **natural tu**, never carrying lingering *vous* or stiff business phrasing into minute 6:',
          'Dès que vous raccrochez en section A (*"Merci infiniment, excellente journée"*), l’examinateur vous tend le document B. Changez aussitôt de posture, souriez, abandonnez l’inversion formelle et démarrez au **tutoiement vivant** sans traîner le ton administratif à la minute 6 :',
        ),
        {
          ex: [
            ['[Section A close] Je vous remercie infiniment de votre disponibilité, Madame. Excellente fin de journée.', b('Formal vous wrap-up with gracious thanks.', 'Clôture formelle soignée au vouvoiement.')],
            ['[10s later, Section B] Dis donc, toi qui regrettes qu’on manque de vrais débats d’idées dans le quartier…', b('Instant switch to warm, idiomatic tu rapport.', 'Bascule immédiate vers un tutoiement chaleureux et complice.')],
          ],
        },
      ),
      doc(
        DOC_A_CONFERENCE_DURABLE,
        b('The coordinator says funding exists ONLY if your team brings a documented local partner. Which Section A follow-up handles this restriction at C2 level?', 'La coordinatrice précise que l’aide financière exige un partenaire local documenté. Quelle relance C2 gère le mieux cette condition ?'),
        [
          b('Je prends bonne note de cette exigence. Le cas échéant, une lettre d’intention d’une coopérative de la région suffirait-elle à valider le dossier avant la date limite ?', 'Je prends bonne note de cette exigence. Le cas échéant, une lettre d’intention d’une coopérative de la région suffirait-elle à valider le dossier avant la date limite ?'),
          b('Ah mince, alors tu peux faire une exception juste pour nous cette semaine ?', 'Ah mince, alors tu peux faire une exception juste pour nous cette semaine ?'),
          b('C’est nul comme règle, personne n’a de partenaire local avant d’arriver à Genève.', 'C’est nul comme règle, personne n’a de partenaire local avant d’arriver à Genève.'),
          b('Donc votre forum propose bien des plénières thématiques et des ateliers sectoriels ?', 'Donc votre forum propose bien des plénières thématiques et des ateliers sectoriels ?'),
        ],
        {
          timer: 40,
          explain: b('Accepts the rule professionally (« Je prends bonne note ») and immediately probes acceptable proof (« lettre d’intention… suffirait-elle ») plus deadline.', 'Accueille la règle avec diplomatie puis vérifie concrètement quel justificatif suffit et sous quel délai.'),
        },
      ),
      hear(
        'En principe nos plénières se tiennent uniquement en présentiel à Genève ; toutefois, si votre intervenant justifie d’une contrainte majeure, nous étudions exceptionnellement une diffusion synchrone.',
        b('What exact flexibility did the coordinator just reveal?', 'Quelle souplesse précise la coordinatrice vient-elle d’accorder à l’oral ?'),
        [
          b('Although talks are normally in-person in Geneva, an exceptional live remote broadcast can be considered if a major constraint is justified.', 'Bien que les plénières soient en principe sur place à Genève, une intervention en direct à distance reste étudiée à titre exceptionnel sur motif sérieux.'),
          b('All speakers may present remotely from home with zero prior justification.', 'Tous les intervenants peuvent présenter à distance sans aucun motif ni accord préalable.'),
          b('Remote participation is strictly banned under any circumstances in Geneva.', 'Toute intervention à distance est définitivement interdite sans exception possible.'),
          b('Only pre-recorded video clips from three weeks earlier are permitted.', 'Seules des vidéos enregistrées trois semaines plus tôt sont acceptées.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Listen closely to « En principe… toutefois, si… nous étudions exceptionnellement une diffusion synchrone »: conditional exception, neither automatic nor impossible.', 'Attention aux nuances « en principe… toutefois… à titre exceptionnel » : ouverture conditionnelle et non automatique.'),
        },
      ),
      dlg(
        b('Audio-Only TEF Section A Call: Forum Économie Circulaire (vous)', 'Appel audio seul TEF Section A : Forum Économie Circulaire (vouvoiement)'),
        b('Listen carefully to Madame Vasseur on the phone without seeing her lines until the end. Sustain formal C2 vous precision across every reactive turn.', 'Écoutez Madame Vasseur au téléphone sans lire ses phrases d’avance. Maintenez un vouvoiement C2 irréprochable et réactif.'),
        [['Vous', 'm'], ['Madame Vasseur', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je me permets de vous joindre au sujet de l’appel à interventions du Forum Économie Circulaire. Auriez-vous quelques minutes à m’accorder ?', 'Salut Madame Vasseur, je t’appelle vite fait pour les tarifs du forum à Genève.', 'Bonjour Madame, je veux lire votre annonce sur les ateliers sectoriels et les plénières.'], explain: b('C2 formal phone greeting (« Je me permets de vous joindre… Auriez-vous quelques minutes… ? ») with spotless vous.', 'Ouverture téléphonique C2 soignée avec conditionnel de politesse et vouvoiement strict.') }],
          [1, 'Bonjour Monsieur, oui tout à fait, je vous écoute. Votre structure souhaiterait proposer une communication ou un partenariat ?', 'Hello Sir, yes certainly, I am listening. Would your organization like to propose a talk or a partnership?'],
          [0, { options: ['Nous envisageons une intervention en atelier sectoriel, mais avant de déposer un dossier, pourriez-vous m’indiquer les dates exactes du forum ainsi que la date limite de candidature ?', 'C’est écrit qu’il y a des plénières et des ateliers, mais vous êtes à Genève ?', 'Donnez-moi tout de suite le montant exact de la bourse que vous versez aux partenaires.'], explain: b('Answers her clarification directly (« atelier sectoriel ») and asks genuinely missing dates and deadline smoothly.', 'Répond à sa question puis demande les informations absentes clés : dates exactes et échéance de dépôt.') }],
          [1, 'Le forum se tiendra les dix-huit et dix-neuf novembre, et les dossiers complets doivent nous parvenir avant le vingt septembre. Notez toutefois que le comité privilégie les retours d’expérience chiffrés.', 'The forum will take place on November 18 and 19, and full applications must reach us before September 20. Note however that the committee favors quantified field feedback.'],
          [0, { options: ['Je prends bonne note de cette priorité accordée aux données chiffrées. Qu’en est-il par ailleurs de la prise en charge partielle mentionnée : à quels critères précis est-elle subordonnée ?', 'Super, merci beaucoup, et quel est le délai limite pour envoyer les dossiers ?', 'Ah bon, tu privilégies les chiffres ? Moi je préfère parler sans statistiques.'], explain: b('Rebounds on her hint (« retours d’expérience chiffrés ») instead of repeating the already-stated deadline, and probes sponsorship rules.', 'Rebondit sur l’indice des données chiffrées puis interroge avec finesse sur les critères de prise en charge.') }],
          [1, 'Elle concerne principalement les associations et jeunes coopératives à budget modeste, sous réserve qu’un cofinancement local soit attesté, à hauteur maximale de cinquante pour cent des frais de déplacement.', 'It mainly applies to associations and young cooperatives with modest budgets, provided local co-funding is documented, up to fifty percent of travel expenses.'],
          [0, { options: ['C’est parfaitement clair, Madame, merci infiniment de toutes ces précisions. Je transmets ces éléments à notre équipe dès aujourd’hui. Excellente fin de journée à vous !', 'D’accord c’est bon, salut Madame, merci beaucoup pour tout et à bientôt !', 'Et donc les plénières auront bien lieu au mois de novembre ?'], explain: b('Synthesizes clearly and executes a gracious formal C2 sign-off before transitioning to Section B.', 'Clôture formelle élégante et chaleureuse sans redemander une date déjà donnée.') }],
        ],
        true,
      ),
      dict(
        'Sous réserve qu’un cofinancement local soit attesté, l’organisation prend en charge jusqu’à la moitié des frais.',
        {
          voice: 'f',
          hint: b('Watch subjunctive passive « soit attesté » and hyphenated « cofinancement » (or single word cofinancement).', 'Attention au passif subjonctif « soit attesté » et à « prise en charge / prend en charge ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Merci infiniment Madame… [Section B, 10s après :] Dis Bastien, toi qui trouves qu’on manque de vrais débats d’idées le soir, j’ai repéré un cycle citoyen passionnant.', 'Merci infiniment Madame… [Section B, 10s après :] Dis Bastien, toi qui trouves qu’on manque de vrais débats d’idées le soir, j’ai repéré un cycle citoyen passionnant.'),
          b('Merci Madame… [Section B :] Bonjour Bastien, je me permets de vous joindre au sujet d’un cycle citoyen.', 'Merci Madame… [Section B :] Bonjour Bastien, je me permets de vous joindre au sujet d’un cycle citoyen.'),
          b('Au revoir… [Section B :] Écoute Bastien, voici les trois caractéristiques du cycle citoyen : premièrement…', 'Au revoir… [Section B :] Écoute Bastien, voici les trois caractéristiques du cycle citoyen : premièrement…'),
          b('Salut Madame Vasseur… [Section B :] Salut Bastien, tu veux débattre ?', 'Salut Madame Vasseur… [Section B :] Salut Bastien, tu veux débattre ?'),
        ],
        {
          fr: 'Quelle transition entre la fin de la section A et la première phrase de la section B illustre la bascule C2 parfaite ?',
          explain: b('Clean formal close in vous followed instantly by natural warm tu rapport tailored to Bastien’s interest.', 'Clôture formelle irréprochable suivie immédiatement d’un tutoiement complice et ciblé.'),
        },
      ),
      gap(
        P.completeText,
        'Je prends bonne ___ de cette priorité ; qu’en est-il en revanche du plafond ___ , et à quelle ___ les dossiers doivent-ils parvenir ?',
        [['note'], ['exact'], ['échéance']],
        {
          choices: [
            ['note', 'part', 'route'],
            ['exact', 'faux', 'libre'],
            ['échéance', 'porte', 'heure'],
          ],
          explain: b('« Prendre bonne note de », « plafond exact », and formal deadline noun « à quelle échéance ».', 'Lexique formel C2 : « prendre bonne note », « plafond exact », « échéance ».'),
        },
      ),
      ord(
        P.order,
        'À quelles conditions précises une jeune coopérative pourrait-elle obtenir une diffusion synchrone ?',
        {
          tr: b('Under what exact conditions could a young cooperative obtain a live simultaneous broadcast?', 'À quelles conditions précises une jeune coopérative pourrait-elle obtenir une diffusion synchrone ?'),
          extra: ['toujours'],
          explain: b('Plural feminine « À quelles conditions précises » + subject « une jeune coopérative » + complex inversion « pourrait-elle obtenir… ? ».', 'Inversion complexe formelle C2 : « une jeune coopérative pourrait-elle obtenir… ? ».'),
        },
      ),
      conj(
        'soutenir',
        b('Present conditional (diplomatic Section A support/endorsement or Section B thesis)', 'Conditionnel présent (appuyer avec nuance une demande ou une idée)'),
        [
          ['je', 'soutiendrais'],
          ['tu', 'soutiendrais'],
          ['il / elle', 'soutiendrait'],
          ['nous', 'soutiendrions'],
          ['vous', 'soutiendriez'],
          ['ils / elles', 'soutiendraient'],
        ],
        {
          given: [0, 3],
          explain: b('Stem soutiendr- like venir: « Le comité soutiendrait-il un atelier mené en binôme interdisciplinaire ? ».', 'Radical soutiendr- : « soutiendrions, soutiendriez, soutiendraient ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['prendre bonne note de', b('to duly note / take careful note of', 'accuser réception avec attention en registre formel')],
          ['une diffusion synchrone', b('a live simultaneous broadcast', 'intervention à distance en temps réel')],
          ['être subordonné à', b('to be conditional upon', 'dépendre strictement d’une condition préalable')],
          ['un retour d’expérience chiffré', b('quantified field feedback', 'bilan concret appuyé par des résultats mesurés')],
          ['parvenir avant l’échéance', b('to arrive before the deadline', 'être reçu dans le délai officiel imposé')],
        ],
      ),
      say(
        'Je prends bonne note de cette priorité accordée aux données chiffrées. Qu’en est-il, le cas échéant, d’une intervention à distance si un imprévu survenait ?',
        b('I take careful note of that priority given to quantified data. What, if need be, about remote participation if an unexpected constraint arose?', 'Je prends bonne note de cette priorité accordée aux données chiffrées. Qu’en est-il, le cas échéant, d’une intervention à distance si un imprévu survenait ?'),
        { tip: b('Pronounce the hypothetical imperfect "survenait" cleanly alongside "le cas échéant": classic C2 audio polish.', 'Enchaînez « le cas échéant » et l’imparfait d’hypothèse « si un imprévu survenait » avec naturel.') },
      ),
    ],
    [
      b('During audio-only Section A calls, listen for conditional qualifiers (« en principe… toutefois… ») and probe them politely.', 'Repérez à l’oreille les restrictions nuancées (« en principe… toutefois… ») pour rebondir juste.'),
      b('Practice complex inversion (« À quelles conditions une structure pourrait-elle… ? ») for effortless C2 Section A polish.', 'Employez l’inversion complexe en section A pour marquer d’emblée le niveau C2.'),
      b('Reset cleanly in 10 seconds after « Bonne journée » so Section B opens immediately in natural tu.', 'Coupez net le ton administratif dès la fin de la section A pour entrer vivant en section B.'),
    ],
    [
      ['une diffusion synchrone', b('live real-time stream', 'retransmission simultanée en direct à distance')],
      ['être subordonné à', b('to depend strictly on', 'être soumis à une condition précise')],
      ['le cas échéant', b('should the case arise', 'si cette situation particulière se présente')],
      ['à hauteur de', b('up to / to the tune of', 'plafond chiffré d’un remboursement ou d’une aide')],
      ['prendre bonne note de', b('to take careful note of', 'enregistrer poliment une exigence officielle')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-08-l4-section-b-c2-dialectical-workshop', 'tef26-eob-08-l4-atelier-section-b-c2-co-construction'],
    b('Section B C2 workshop: principled pushbacks & co-design', 'Atelier Section B C2 : objections de principe et co-construction'),
    b('Handle sophisticated C2 skepticism (« civic debates are echo chambers », « unpaid labor traps ») through balanced dialectics and co-design.', 'Répondre à des objections de fond C2 (entre-soi intellectuel, contrepartie déguisée) par la nuance dialectique et la co-construction.'),
    [
      b('Distinguish shallow B2 sales pitches from principled C2 co-design when a friend critiques the core concept', 'Dépasser l’argumentaire commercial B2 quand un ami critique le principe même d’une initiative'),
      b('Sustain a multi-turn C2 Section B debate with friend Bastien across principled skepticism and time constraints', 'Mener un débat C2 serré avec Bastien face aux objections idéologiques et pratiques'),
      b('Deliver three distinct C2 spoken moves mixing concession, lexical precision, and warm persuasion', 'Prononcer trois répliques C2 mêlant concession dialectique, justesse lexicale et chaleur amicale'),
    ],
    13,
    [
      tip(
        b('C2 Dialectical Co-Design: When Your Friend Critiques the Principle', 'Co-construction dialectique C2 : quand l’ami attaque le principe même'),
        b(
          'At C1-C2, your friend rarely stops at *"C’est trop cher"*. They challenge **substance**: *"Ces cercles citoyens tournent toujours en vase clos entre gens déjà convaincus, et la gratuité cache souvent du travail bénévole forcé."* Win the double rater by **validating the structural critique** (*"Tu touches du doigt un vrai travers…"*), **testing whether the ad addresses it** (*pluralistes, auditeur libre sans contrepartie*), and **inviting them to shape the space** (*"Justement, si des voix nuancées comme la tienne manquent, ça restera un entre-soi"*).',
          'Au niveau C2, votre ami attaque souvent le **fond** : *"Ces débats restent un entre-soi stérile, et le gratuit cache une corvée déguisée."* Emportez l’adhésion du double jury en **validant la critique de principe** (*"Tu mets le doigt sur un vrai travers…"*), en **vérifiant les garde-fous du texte** (*intervenants pluralistes, option auditeur libre*), puis en l’invitant à **façonner la discussion**.',
        ),
      ),
      doc(
        DOC_B_UNIVERSITE_POPULAIRE,
        b('Bastien dislikes ideological echo chambers and resents hidden "free entry" labor obligations. Which synthesis turns both critiques around using exact ad safeguards?', 'Bastien fuit les débats en entre-soi et déteste les gratuités qui imposent une contrepartie déguisée. Quelle synthèse C2 retourne les deux critiques grâce au document ?'),
        [
          b('Acknowledge the echo-chamber risk, highlight pluralist speakers capped at 20 people, and point out the zero-obligation observer pass for three nights before any co-led workshop.', 'Reconnaître le risque d’entre-soi, souligner les intervenants pluralistes en jauge limitée à vingt personnes, puis rappeler l’option auditeur libre sans contrepartie sur trois soirées avant tout atelier.'),
          b('Insist everyone who enters must immediately teach a solo two-hour seminar on night one.', 'Soutenir que tout participant doit animer seul deux heures de séminaire dès le premier soir.'),
          b('Claim that all participants automatically share identical political views.', 'Affirmer que tous les participants partagent d’avance les mêmes convictions politiques.'),
          b('Tell Bastien he must attend every Thursday for a full year before judging.', 'Lui dire qu’il doit assister à chaque jeudi pendant un an complet avant de juger.'),
        ],
        {
          timer: 40,
          explain: b('Pairs principled validation with structural proof: pluralist speakers, intimate cap (20), and 3-night no-strings observer mode.', 'Allie nuance sur le fond et preuves précises : pluralisme, jauge de 20 personnes et trois soirées en auditeur libre.'),
        },
      ),
      mc(
        P.best,
        [
          b('Tu mets le doigt sur un vrai travers de bien des débats publics, mais justement, si les esprits critiques comme toi désertent ces lieux, l’entre-soi est garanti : viens au moins bousculer les certitudes en auditeur libre !', 'Tu mets le doigt sur un vrai travers de bien des débats publics, mais justement, si les esprits critiques comme toi désertent ces lieux, l’entre-soi est garanti : viens au moins bousculer les certitudes en auditeur libre !'),
          b('Franchement tu exagères, personne ne reste jamais dans l’entre-soi dans ce cycle citoyen.', 'Franchement tu exagères, personne ne reste jamais dans l’entre-soi dans ce cycle citoyen.'),
          b('Si tu refuses d’animer deux heures par trimestre, tu n’es vraiment pas un citoyen engagé.', 'Si tu refuses d’animer deux heures par trimestre, tu n’es vraiment pas un citoyen engagé.'),
          b('L’annonce mentionne vingt participants et des intervenants pluralistes à Marseille ou Ottawa.', 'L’annonce mentionne vingt participants et des intervenants pluralistes à Marseille ou Ottawa.'),
        ],
        {
          fr: 'Quelle réplique retourne avec brio C2 la critique de l’entre-soi en raison même de venir ?',
          explain: b('Classic C2 dialectical inversion: grants the systemic flaw, then turns his own skepticism into the exact reason his voice is needed there.', 'Retournement dialectique C2 remarquable : concède le travers général pour transformer l’esprit critique de l’ami en atout nécessaire.'),
        },
      ),
      sort(
        b('Sort each reply into C2 Dialectical Mastery vs Flat B2 / Adversarial Push.', 'Classez : Maîtrise dialectique C2 ou Réponse plate B2 / frontale.'),
        [b('C2 dialectical mastery', 'Maîtrise dialectique C2'), b('Flat / adversarial reply', 'Réponse plate ou frontale')],
        [
          ['Tu touches là une vraie limite du format gratuit, d’où l’intérêt de l’option auditeur libre sans contrepartie.', 0],
          ['Ce n’est pas du travail forcé, tu dis vraiment n’importe quoi !', 1],
          ['Quitte à nuancer le principe du mécénat, on peut très bien observer trois soirs avant de décider.', 0],
          ['Tu dois animer deux heures tous les trimestres sinon tu manques de civisme.', 1],
          ['Justement, une jauge de vingt personnes permet de sortir du monologue magistral.', 0],
          ['Toutes les soirées sont passionnantes, crois-moi sur parole sans poser de questions.', 1],
        ],
      ),
      dlg(
        b('C2 Dialectical Persuasion: Debating Principled Skeptic Bastien', 'Négociation dialectique C2 : convaincre Bastien malgré ses réserves de fond'),
        b('Bastien challenges intellectual echo chambers, hidden labor reciprocity, and evening fatigue. Engage his arguments with C2 finesse in warm tu.', 'Bastien critique l’entre-soi, la contrepartie cachée et la fatigue du jeudi soir. Rebondissez avec finesse C2 au tutoiement.'),
        [['Vous', 'f'], ['Bastien', 'm']],
        [
          [0, { options: ['Dis Bastien, toi qui pestes souvent contre les débats télévisés expéditifs où personne ne s’écoute, j’ai repéré un cycle mensuel en petit comité de vingt personnes qui change vraiment de registre.', 'Bastien, lis cette annonce : Cycle Citoyen et Mécénat de Compétences, un jeudi par mois.', 'Il faut absolument que tu t’inscrives à ces débats citoyens parce que c’est gratuit et instructif.'], explain: b('Frames the cycle directly against superficial TV debates he dislikes, highlighting the intimate 20-person format.', 'Part de sa frustration envers les débats superficiels pour valoriser d’emblée le format intime.') }],
          [1, 'Mouais, sur le papier ça sonne bien, mais entre nous ces cycles citoyens finissent presque toujours en vase clos entre gens déjà parfaitement d’accord sur tout.', 'Hmm, on paper it sounds nice, yet between us these civic series almost always end up as an echo chamber among people who already agree on everything.'],
          [0, { options: ['Tu mets le doigt sur un vrai travers, et j’avoue que je m’en méfie aussi ! Mais justement, ils veillent à inviter des intervenants pluralistes, et surtout si les esprits critiques comme toi restent chez eux, l’entre-soi devient inévitable. Tu pourrais juste venir contredire un peu la salle !', 'Mais non, il n’y a absolument aucun entre-soi là-bas puisque tout le monde est invité.', 'C’est écrit dans le texte que les intervenants sont pluralistes, donc ton argument ne tient pas.'], explain: b('Validates the echo-chamber critique warmly, cites pluralist guests, and playfully recruits his contrarian streak.', 'Valide la critique de fond, s’appuie sur le pluralisme annoncé et transforme son scepticisme en rôle moteur.') }],
          [1, 'Bien joué pour la flatterie ! Sauf que cette gratuité cache quand même une obligation d’animer deux heures d’atelier par trimestre, et moi le jeudi soir je n’ai pas l’énergie de préparer un cours.', 'Well played on the flattery! Except that free access still hides an obligation to run a two-hour workshop every quarter, and on Thursday evenings I do not have the energy to prep a class.'],
          [0, { options: ['J’entends bien que l’idée d’animer seul refroidisse en fin de journée. À tout prendre, tu as trois soirées en auditeur libre sans contrepartie, et plus tard on co-animera simple autour de ton métier. On tente jeudi ?', 'Tu es vraiment paresseux de refuser deux heures d’atelier tous les trois mois pour la collectivité.', 'De toute façon la loi oblige les membres à animer au moins quatre heures dès le premier mois.'], explain: b('Uses nuanced C2 concession + invokes the 3-night no-strings observer mode + reframes future co-hosting with you as low-prep conversation.', 'Distingue l’option auditeur libre sans contrepartie et la co-animation légère à deux pour dissiper la crainte de corvée.') }],
          [1, 'Trois soirées en auditeur libre sans contrepartie pour tester le pluralisme réel, et la possibilité de co-animer léger plus tard si ça prend… Bon, tu m’as désarmé avec élégance. On tente jeudi prochain !', 'Three evenings as a free-riding observer with zero strings attached to test real pluralism, and the option to co-host lightly later if it clicks… Alright, you disarmed me gracefully. Let us try next Thursday!'],
        ],
        false,
      ),
      gap(
        P.completeText,
        'Tu mets le doigt sur un vrai ___ ; quitte à ___ l’idée de contrepartie, tu gardes trois soirées en auditeur libre ___ aucune obligation.',
        [['travers'], ['nuancer'], ['sans']],
        {
          choices: [
            ['travers', 'bruit', 'tarif'],
            ['nuancer', 'refuser', 'payer'],
            ['sans', 'contre', 'avec'],
          ],
          explain: b('C2 idioms « mettre le doigt sur un vrai travers » + « quitte à nuancer » + « sans aucune obligation ».', 'Expressions de nuance C2 : « mettre le doigt sur un travers », « quitte à nuancer », « sans aucune obligation ».'),
        },
      ),
      ord(
        P.order,
        'Si les esprits critiques comme toi désertent ces débats , l’entre-soi devient hélas inévitable .',
        {
          tr: b('If critical minds like yours abandon these debates, echo chambers unfortunately become inevitable.', 'Si les esprits critiques comme toi désertent ces débats, l’entre-soi devient hélas inévitable.'),
          extra: ['jamais'],
          explain: b('Sharp C2 hypothesis « Si les esprits critiques comme toi désertent… , » + principled consequence « l’entre-soi devient hélas inévitable . ».', 'Hypothèse dialectique en tête suivie de la conséquence logique nuancée par « hélas ».'),
        },
      ),
      conj(
        'convaincre',
        b('Imperfect subjunctive / Present subjunctive mastery (Present subjunctive for C2 live speech: afin que je convainque)', 'Subjonctif présent (afin que je te convainque / bien qu’il convainque)'),
        [
          ['que je', 'convainque'],
          ['que tu', 'convainques'],
          ['qu’il / elle', 'convainque'],
          ['que nous', 'convainquions'],
          ['que vous', 'convainquiez'],
          ['qu’ils / elles', 'convainquent'],
        ],
        {
          given: [0, 3],
          explain: b('Subjunctive uses -qu- across every person: « Ne crois pas que je te pousse par principe, je veux juste qu’on discute sans que cela te contraigne. »', 'Radical en -qu- à toutes les personnes au subjonctif présent : « qu’il convainque », « que nous convainquions ».'),
        },
      ),
      say(
        'Tu mets le doigt sur un vrai travers des débats publics, et justement, c’est précisément parce que tu gardes cet esprit critique que ta présence changerait la donne.',
        b('You put your finger on a real flaw of public debates, and precisely because you keep that critical mind, your presence would shift the dynamic.', 'Tu mets le doigt sur un vrai travers des débats publics, et justement, c’est précisément parce que tu gardes cet esprit critique que ta présence changerait la donne.'),
        { tip: b('Step 1 (Dialectical Validation): Emphasize "c’est précisément parce que" to turn their skepticism into an asset.', 'Étape 1 (Validation dialectique) : appuyez sur « précisément parce que » pour retourner l’argument.') },
      ),
      say(
        'À tout prendre, tu bénéficies d’abord de trois soirées en auditeur libre sans contrepartie, et si jamais le format te plaît ensuite, on co-animera un atelier léger tous les deux.',
        b('All things considered, you first get three evenings as an observer with zero commitment, and if you ever like the format later, we will co-host a light workshop together.', 'À tout prendre, tu bénéficies d’abord de trois soirées en auditeur libre sans contrepartie, et si jamais le format te plaît ensuite, on co-animera un atelier léger tous les deux.'),
        { tip: b('Step 2 (Balanced Safeguard): Deliver "À tout prendre" smoothly, then land warmly on "tous les deux".', 'Étape 2 (Garde-fou équilibré) : enchaînez avec fluidité entre l’essai libre et la co-animation complice.') },
      ),
      say(
        'Disons que tu ne risques au pire que deux heures de discussion stimulante jeudi, avec la liberté totale d’en tirer tes propres conclusions.',
        b('Let us say that at worst you risk only two hours of stimulating discussion Thursday, with total freedom to draw your own conclusions.', 'Disons que tu ne risques au pire que deux heures de discussion stimulante jeudi, avec la liberté totale d’en tirer tes propres conclusions.'),
        { tip: b('Step 3 (C2 Closer): Speak effortlessly and graciously, respecting your friend’s intellectual autonomy.', 'Étape 3 (Conclusion C2) : gardez un ton calme et respectueux de la liberté de votre ami.') },
      ),
    ],
    [
      b('Welcome principled critique (« Tu mets le doigt sur un vrai travers… ») rather than arguing it away.', 'Accueillez les objections de principe avec finesse avant d’en retourner le ressort.'),
      b('Distinguish forced obligation from optional trial phases (« auditeur libre sans contrepartie »).', 'Distinguez nettement l’essai sans contrepartie d’un engagement définitif.'),
      b('Co-design solutions (« on co-animera à deux ») so your friend feels respected as an equal thinker.', 'Co-construisez des issues souples qui respectent pleinement l’autonomie de votre ami.'),
    ],
    [
      ['en vase clos / l’entre-soi', b('echo chamber / closed circle', 'groupe replié sur lui-même entre personnes déjà d’accord')],
      ['mettre le doigt sur un travers', b('to pinpoint a real flaw', 'identifier avec justesse un défaut réel d’un système')],
      ['changer la donne', b('to be a game-changer', 'modifier sensiblement l’équilibre d’une situation')],
      ['en auditeur libre', b('as a non-participating / no-strings observer', 'assister librement sans devoir produire ni s’engager')],
      ['désarmer avec élégance', b('to disarm gracefully', 'convaincre un sceptique sans jamais le brusquer')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-08-l5-devoir-note-tef', 'tef26-eob-08-l5-devoir-note-tef'],
    b('Graded TEF C2 Assignment: Full Sections A + B Double-Rater Cap', 'Devoir noté type TEF C2 : épreuve complète A + B devant le double jury'),
    b('Pass your final 15-minute C2 TEF Expression Orale benchmark covering formal vous Section A inquiry and nuanced tu Section B negotiation.', 'Réussir l’épreuve finale type TEF C2 sur l’ensemble des sections A (appel formel) et B (négociation amicale) selon les exigences du double jury.'),
    [
      b('Execute a probing Section A phone inquiry under double-rater formal vous scrutiny (call: true)', 'Réussir une enquête téléphonique formelle de section A devant le double jury'),
      b('Switch seamlessly into spontaneous C2 tu negotiation over a neighborhood energy cooperative', 'Basculer sans rupture vers une négociation amicale C2 autour d’une coopérative énergétique'),
      b('Sustain crisp lexical precision, modal balance, and empathetic diplomacy from minute 1 to minute 15', 'Maintenir précision lexicale, modalisation fine et chaleur humaine de la première à la quinzième minute'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Complete C2 Oral Simulation (Sections A + B)', 'Devoir noté type TEF : simulation complète C2 (Sections A + B)'),
        b(
          '**Exam Protocol**: Complete **Section A** first on the **Social Innovation Residency** ad (formal **vous**, probing criteria & contingency questions, audio-only call simulation), then reset cleanly into **Section B** on the **Neighborhood Energy Cooperative** (warm **tu**, dialectical handling of mistrust & commitment fears, capstone persuasion dialogue + spoken closing). Every audio turn is judged as a **blind second rater** would hear it.',
          '**Protocole d’examen** : traitez d’abord la **section A** sur l’appel à résidence (**vouvoiement** soutenu, enquête sur critères et imprévus, appel audio seul), puis basculez aussitôt vers la **section B** sur la coopérative énergétique (**tutoiement** complice, réponse aux objections de méfiance et d’engagement, dialogue complet puis conclusion orale). Chaque prise de parole est évaluée selon les critères du **double correcteur audio**.',
        ),
      ),
      doc(
        DOC_EXAM_A_RESIDENCE_ART,
        b('[Section A Prep] Scanning this Québec Social Innovation Residency notice, which set of questions reflects C2 inquiry depth?', '[Préparation Section A] En parcourant cet avis de résidence au Québec, quel ensemble de questions atteint la précision C2 ?'),
        [
          b('Exact filing deadline, committee selection weighting, intellectual-property terms on incubated projects, and how stipend modulation is calculated.', 'La date limite exacte, les critères pondérés du jury, le régime de propriété intellectuelle des projets et le mode de calcul de la bourse modulable.'),
          b('Asking whether subsidized housing and legal/financial mentoring exist.', 'Demander s’il existe un hébergement subventionné et un accompagnement juridique et financier.'),
          b('Asking exclusively « C’est où ? C’est combien ? C’est quand ? » with zero follow-ups.', 'Poser uniquement « C’est où ? C’est combien ? C’est quand ? » sans aucune relance.'),
          b('Asking in tu whether the summer residency feels fun and relaxed.', 'Demander au tutoiement si la résidence d’été a l’air sympa et détendue.'),
        ],
        {
          timer: 45,
          explain: b('Housing and legal/financial mentoring are already printed; C2 probes deadlines, weighting, IP rights, and grant modulation criteria.', 'Hébergement et mentorat figurent déjà sur l’avis ; le C2 explore délais, critères du jury, propriété intellectuelle et calcul de bourse.'),
        },
      ),
      hear(
        'En effet, la bourse reste modulable entre mille et deux mille cinq cents dollars selon l’envergure du projet et les autres subventions déjà obtenues, mais les lauréats doivent demeurer présents sur place huit semaines consécutives.',
        b('[Section A Follow-Up] Which reply best responds to this spoken restriction?', '[Relance Section A] Quelle réplique rebondit au mieux sur cette contrainte orale ?'),
        [
          b('Je vous remercie de cette précision chiffrée. Dans l’hypothèse où un porteur de projet aurait une obligation ponctuelle à l’extérieur, serait-il envisageable de négocier quelques jours en mode hybride sans remettre en cause la bourse ?', 'Je vous remercie de cette précision chiffrée. Dans l’hypothèse où un porteur de projet aurait une obligation ponctuelle à l’extérieur, serait-il envisageable de négocier quelques jours en mode hybride sans remettre en cause la bourse ?'),
          b('Merci pour les huit semaines. Quelle est la ville exacte de votre résidence ?', 'Merci pour les huit semaines. Quelle est la ville exacte de votre résidence ?'),
          b('Huit semaines d’affilée c’est impossible pour vous, changez votre règlement immédiatement.', 'Huit semaines d’affilée c’est impossible pour vous, changez votre règlement immédiatement.'),
          b('C’est noté. Et donc la bourse est modulable selon les besoins du projet ?', 'C’est noté. Et donc la bourse est modulable selon les besoins du projet ?'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Reacts to the 8-week on-site rule immediately and tests flexibility via conditional hypothesis + formal « serait-il envisageable de… ? ».', 'Réagit sur le vif à l’obligation des 8 semaines et sonde une souplesse hybride sans perdre la courtoisie formelle.'),
        },
      ),
      dlg(
        b('Capstone Section A Audio Call: Québec Residency Inquiry (call: true)', 'Appel noté TEF Section A : Résidence Innovation Sociale (vouvoiement)'),
        b('Execute the formal audio-only phone call with Monsieur Bouchard, maintaining crisp C2 vous register and probing follow-ups before closing warmly.', 'Menez l’appel audio seul avec Monsieur Bouchard au vouvoiement soutenu avec relances précises avant de prendre congé.'),
        [['Vous', 'f'], ['Monsieur Bouchard', 'm2']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet de votre appel d’été pour la Résidence Innovation Sociale. Auriez-vous quelques minutes pour éclaircir deux ou trois modalités ?', 'Salut Monsieur Bouchard, je voulais savoir combien paie la bourse cet été.', 'Bonjour Monsieur, votre résidence offre un hébergement subventionné et un mentorat juridique ?'], explain: b('Polite C2 phone opener specifying purpose without repeating ad lines.', 'Ouverture formelle C2 précise qui évite de répéter l’annonce.') }],
          [1, 'Bonjour Madame, volontiers ! Je suis à votre écoute pour toute précision sur le programme.', 'Hello Madam, gladly! I am listening for any clarification about the program.'],
          [0, { options: ['Je vous remercie. En premier lieu, pourriez-vous m’indiquer les dates exactes de la session d’été ainsi que le cadre juridique concernant la propriété des projets développés sur place ?', 'C’est dans quelle ville du Québec et est-ce qu’il y a un accompagnement financier ?', 'Alors tu me donnes vite les dates pour cet été ?'], explain: b('Targets missing dates and critical IP clause cleanly in formal vous.', 'Cible dates absentes et propriété intellectuelle avec rigueur au vouvoiement.') }],
          [1, 'La résidence court du premier juillet au vingt-cinq août, et chaque porteur conserve cent pour cent de ses droits sur son projet, le labo n’exigeant qu’une mention du partenariat.', 'The residency runs from July 1 to August 25, and each project lead retains 100% of the rights to their project, with the lab only requiring a partnership credit.'],
          [0, { options: ['C’est extrêmement clair et rassurant. Par ailleurs, si j’ai bien compris la fiche, la bourse est modulable : à quelles conditions précises un projet associatif peut-il prétendre au plafond maximal ?', 'D’accord, et qui garde les droits sur les projets développés sur place ?', 'Très bien, merci beaucoup pour votre accueil téléphonique, salut et bonne soirée !'], explain: b('Confirms satisfaction cleanly, then bridges smoothly to funding criteria without repeating IP.', 'Valide la réponse puis enchaîne directement sur les critères d’attribution de la bourse.') }],
          [1, 'Le plafond maximal est attribué aux projets justifiant d’un ancrage communautaire vérifié et d’un budget prévisionnel détaillé avant le quinze mai.', 'The maximum ceiling is awarded to projects demonstrating verified community roots and a detailed provisional budget before May 15.'],
          [0, { options: ['Je prends bonne note de l’échéance du quinze mai ainsi que des pièces attendues. Merci infiniment de votre accueil téléphonique, Monsieur, je vous souhaite une excellente journée !', 'Super merci beaucoup, c’est tout bon pour moi aujourd’hui, salut !', 'Et la résidence a donc lieu du premier juillet au vingt-cinq août ?'], explain: b('Synthesizes deadline + requirements and delivers an exemplary formal closing.', 'Synthétise l’échéance et conclut avec élégance formelle avant la bascule Section B.') }],
        ],
        true,
      ),
      doc(
        DOC_EXAM_B_COOP_HABITAT,
        b('[Section B Switch - Tu!] Your skeptical friend Chloé suspects neighborhood energy co-ops are disguised sales pitches and fears locking in money or weekend volunteer hours. Which opening pitch unlocks her resistance?', '[Bascule Section B - Tutoiement !] Votre amie Chloé soupçonne une démarche commerciale déguisée et craint de bloquer son argent ou ses week-ends. Quelle accroche en tutoiement désamorce tout d’emblée ?'),
        [
          b('Écoute Chloé, toi qui hésites à isoler ton appart de peur de tomber sur des démarcheurs agressifs, j’ai repéré une coopérative de quartier qui offre d’abord un audit indépendant sans obligation d’achat, avec cotisation de 25 € remboursable et zéro bénévolat imposé.', 'Écoute Chloé, toi qui hésites à isoler ton appart de peur de tomber sur des démarcheurs agressifs, j’ai repéré une coopérative de quartier qui offre d’abord un audit indépendant sans obligation d’achat, avec cotisation de 25 € remboursable et zéro bénévolat imposé.'),
          b('Chloé, je me permets de vous présenter la Coopérative Énergie : audit thermique gratuit et achat groupé sans obligation.', 'Chloé, je me permets de vous présenter la Coopérative Énergie : audit thermique gratuit et achat groupé sans obligation.'),
          b('Lis ce site web avec moi : Coopérative Énergie et Achat Groupé de Quartier, adhésion citoyenne de vingt-cinq euros.', 'Lis ce site web avec moi : Coopérative Énergie et Achat Groupé de Quartier, adhésion citoyenne de vingt-cinq euros.'),
          b('Tu dois isoler ton logement tout de suite sinon tu paieras une fortune en chauffage cet hiver.', 'Tu dois isoler ton logement tout de suite sinon tu paieras une fortune en chauffage cet hiver.'),
        ],
        {
          timer: 45,
          explain: b('Instant switch to tu, validates sales distrust, and highlights independent audit + zero purchase obligation + refundable 25 € + zero forced volunteering.', 'Bascule immédiate au tutoiement sur ses vraies craintes grâce aux garde-fous exacts : audit indépendant, zéro obligation d’achat, 25 € remboursables.'),
        },
      ),
      hear(
        'Oui enfin, soyons lucides deux minutes : un audit gratuit offert par une structure d’achat groupé, c’est forcément un prétexte pour te forcer la main sur des devis hors de prix derrière.',
        b('[Section B Pushback] Choose the strongest C2 response answering commercial skepticism.', '[Objection Section B] Choisissez la réponse C2 la plus convaincante face au soupçon commercial.'),
        [
          b('Tu as raison de te méfier des audits gratuits qui cachent des commerciaux ! Mais justement ici l’auditeur est indépendant, l’achat groupé reste sans aucune obligation de commande, et si la suite ne te convainc pas tu récupères même tes vingt-cinq euros en sortant.', 'Tu as raison de te méfier des audits gratuits qui cachent des commerciaux ! Mais justement ici l’auditeur est indépendant, l’achat groupé reste sans aucune obligation de commande, et si la suite ne te convainc pas tu récupères même tes vingt-cinq euros en sortant.'),
          b('Non, une coopérative citoyenne n’a jamais aucun intérêt financier, donc arrête d’être paranoïaque.', 'Non, une coopérative citoyenne n’a jamais aucun intérêt financier, donc arrête d’être paranoïaque.'),
          b('De toute façon vous devez acheter des panneaux solaires un jour ou l’autre si vous voulez économiser.', 'De toute façon vous devez acheter des panneaux solaires un jour ou l’autre si vous voulez économiser.'),
          b('Le document indique clairement que l’audit thermique est offert à domicile avant toute décision.', 'Le document indique clairement que l’audit thermique est offert à domicile avant toute décision.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Echoes her street-smart lucidity (« Tu as raison de te méfier… »), contrasts independent audit + zero purchase obligation + refundable share.', 'Salue sa lucidité légitime puis oppose indépendance de l’audit, absence de commande obligatoire et remboursement des 25 €.'),
        },
      ),
      mc(
        P.best,
        [
          b('Quand bien même l’audit te montrerait qu’aucuns travaux urgents ne s’imposent chez toi, tu aurais au moins un diagnostic objectif sans avoir risqué le moindre euro.', 'Quand bien même l’audit te montrerait qu’aucuns travaux urgents ne s’imposent chez toi, tu aurais au moins un diagnostic objectif sans avoir risqué le moindre euro.'),
          b('Quand bien même l’audit te montre qu’il faut des travaux, tu dois commander tout de suite avec eux.', 'Quand bien même l’audit te montre qu’il faut des travaux, tu dois commander tout de suite avec eux.'),
          b('Sous réserve que vous soyez satisfaite, Madame Chloé, nous procéderons à votre inscription.', 'Sous réserve que vous soyez satisfaite, Madame Chloé, nous procéderons à votre inscription.'),
          b('En premier lieu, il convient de noter que l’isolation thermique est une priorité nationale.', 'En premier lieu, il convient de noter que l’isolation thermique est une priorité nationale.'),
        ],
        {
          timer: 30,
          fr: 'Quelle réplique réunit justesse syntaxique C2, maintien strict du tutoiement et logique imparable ?',
          explain: b('Pairs conditional « Quand bien même… montrerait… aurais » in spotless tu, showing zero register contamination from Section A.', 'Conditionnels exacts après « Quand bien même », tutoiement maîtrisé et logique irréfutable.'),
        },
      ),
      gap(
        P.completeText,
        'J’entends bien que la gratuité puisse te ___ suspecte ; il n’en ___ pas moins que tu gardes la ___ totale sans aucune obligation de commande.',
        [['paraître'], ['demeure'], ['maîtrise']],
        {
          choices: [
            ['paraître', 'devient', 'paraîtra'],
            ['demeure', 'restez', 'devienne'],
            ['maîtrise', 'perte', 'facture'],
          ],
          explain: b('Infinitive « paraître » after modal « puisse » + C2 concession « il n’en demeure pas moins que » + « garder la maîtrise totale ».', 'Verbe à l’infinitif après « puisse », locution « il n’en demeure pas moins que » et « garder la maîtrise totale ».'),
        },
      ),
      ord(
        P.order,
        'À tout prendre , tu ne risques au pire qu’un diagnostic objectif chez toi sans aucun engagement commercial .',
        {
          tr: b('All things considered, at worst you only risk an objective diagnosis at home without any commercial commitment.', 'À tout prendre, tu ne risques au pire qu’un diagnostic objectif chez toi sans aucun engagement commercial.'),
          extra: ['jamais'],
          explain: b('Balanced C2 framing « À tout prendre , » + restrictive « ne… que » (« tu ne risques au pire qu’un diagnostic objectif ») + commercial guarantee.', 'Synthèse nuancée « À tout prendre » liée à la restriction « ne… que » et à la garantie finale.'),
        },
      ),
      conj(
        'souscrire',
        b('Present tense (formal/analytical verb: to subscribe/sign up to an agreement)', 'Présent (verbe soutenu : adhérer ou souscrire à un programme)'),
        [
          ['je', 'souscris'],
          ['tu', 'souscris'],
          ['il / elle', 'souscrit'],
          ['nous', 'souscrivons'],
          ['vous', 'souscrivez'],
          ['ils / elles', 'souscrivent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like écrire: « Même si tu souscris à la part citoyenne, elle reste remboursable à la sortie. »', 'Modèle d’écrire (-v- au pluriel) : « tu souscris sans risque », « ils souscrivent à la coopérative ».'),
        },
      ),
      dlg(
        b('Capstone Section B Negotiation: Persuading Chloé (C2 tu)', 'Négociation finale TEF Section B : convaincre Chloé (C2 tutoiement)'),
        b('Sustain full C2 spontaneity against Chloé’s toughest objections on commercial traps, wasted time, and homeowner autonomy.', 'Convainquez Chloé au tutoiement face aux objections de piège commercial, manque de temps et liberté de choix.'),
        [['Vous', 'm'], ['Chloé', 'f']],
        [
          [0, { options: ['Dis Chloé, toi qui hésites à faire isoler ton logement de peur de tomber sur des commerciaux insistants, j’ai trouvé une coopérative de quartier qui commence par un audit indépendant offert sans aucune obligation d’achat.', 'Chloé, voici la page web : Coopérative Énergie et Achat Groupé, adhésion citoyenne de vingt-cinq euros.', 'Chloé, je vous appelle afin de vous proposer un audit thermique gratuit dès ce lundi.'], explain: b('Seamless tu opening tailored directly to her fear of pushy salespeople.', 'Ouverture directe et fluide en tutoiement ciblant sa peur des vendeurs insistants.') }],
          [1, 'Mouais, soyons honnêtes : dès qu’un organisme te parle d’audit offert et d’achat groupé, ça finit toujours par des coups de fil commerciaux pendant six mois.', 'Yeah, let us be honest: whenever an organization mentions a free audit and bulk buying, it always ends in sales calls for six months.'],
          [0, { options: ['Tu as cent fois raison de te méfier de ce schéma classique ! Mais justement ici l’auditeur est indépendant des entreprises de travaux, et le groupe négocie les prix uniquement pour ceux qui veulent commander après coup, sans relance forcée.', 'C’est faux, les coopératives citoyennes n’appellent jamais personne après un audit.', 'De toute façon, si tu n’isoles pas ton appartement maintenant, tu gaspilles ton chauffage.'], explain: b('Validates her mistrust warmly (« Tu as cent fois raison… ») and explains structural separation between independent auditor and optional bulk-buy.', 'Valide sa lucidité puis explique la séparation nette entre auditeur indépendant et commande facultative.') }],
          [1, 'D’accord pour l’indépendance de l’auditeur, mais vingt-cinq euros d’adhésion plus des réunions bénévoles le week-end alors que je cours déjà après le temps, non merci.', 'Okay for auditor independence, yet 25 euros membership plus weekend volunteer meetings when I am already chasing time, no thanks.'],
          [0, { options: ['J’entends bien que tu n’aies pas une heure à perdre, mais aucune heure bénévole n’est imposée ! Et les vingt-cinq euros restent remboursables à la sortie : tu profites juste d’un audit neutre gratuit. On regarde les créneaux ?', 'Si tu refuses vingt-cinq euros et quelques réunions citoyennes, c’est vraiment dommage pour le quartier.', 'Alors paie un auditeur privé quatre cents euros tout seul puisque tu préfères rester indépendant.'], explain: b('Uses C2 subjunctive (« que tu n’aies pas »), clears zero mandatory hours + refundable 25 € share + comparative value of neutral audit.', 'Subjonctif juste, zéro bénévolat imposé, remboursement des 25 € et valeur objective de l’audit neutre.') }],
          [1, 'Zéro bénévolat imposé, auditeur indépendant, et vingt-cinq euros récupérables à la sortie… Là j’avoue que tu as démonté toutes mes objections proprement ! Regarde quand passe l’auditeur !', 'Zero mandatory volunteering, independent auditor, and 25 euros recoverable on exit… Okay, I admit you dismantled every objection cleanly! Check when the auditor comes!'],
        ],
        false,
      ),
      say(
        'Parfait, je t’envoie le lien pour réserver ton audit indépendant sans engagement : au pire tu auras un bilan fiable de ton logement, et au mieux de belles économies sans jamais subir la moindre pression.',
        b('Perfect, I will send you the link to book your independent audit with zero commitment: at worst you will have a reliable assessment of your home, and at best solid savings without ever facing the slightest pressure.', 'Parfait, je t’envoie le lien pour réserver ton audit indépendant sans engagement : au pire tu auras un bilan fiable de ton logement, et au mieux de belles économies sans jamais subir la moindre pression.'),
        { tip: b('Speak calmly and warmly, sealing a C2 performance worthy of top marks from both the live examiner and the second audio rater.', 'Concluez d’une voix claire, naturelle et posée pour convaincre à la fois l’examinateur en salle et le second correcteur audio.') },
      ),
    ],
    [
      b('Separate Section A (formal vous, probing criteria & contingencies) cleanly from Section B (warm C2 tu co-design).', 'Distinguez nettement section A (vouvoiement et relances d’enquête) et section B (tutoiement nuancé et dialectique).'),
      b('Think constantly of the blind audio rater: crisp flow, zero memorized scripts, and direct uptake of interlocutor cues.', 'Pensez toujours au second correcteur audio : débit vivant, zéro phrase récitée et reprise exacte des indices entendus.'),
      b('Pair C2 grammatical accuracy (subjunctives, conditionals, complex inversions) with genuine human warmth.', 'Mariez précision grammaticale C2 (subjonctifs, conditionnels, inversions) et chaleur humaine authentique.'),
    ],
    [
      ['un bilan fiable', b('a reliable assessment', 'diagnostic objectif et sérieux sur lequel s’appuyer')],
      ['démonter une objection', b('to dismantle an objection cleanly', 'répondre point par point jusqu’à convaincre')],
      ['subir une pression commerciale', b('to face sales pressure', 'être relancé avec insistance pour acheter')],
      ['l’ancrage communautaire', b('community grounding / roots', 'lien réel et vérifié d’un projet avec son milieu local')],
      ['sans remettre en cause', b('without jeopardizing / calling into question', 'préserver un acquis tout en ajustant une modalité')],
    ],
  ),
];

export default lessons;

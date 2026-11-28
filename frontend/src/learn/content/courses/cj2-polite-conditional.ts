import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In French, the conditionnel présent does far more than express dreams. It transforms abrupt demands into gracious requests, turns bossy commands into tactful advice, signals unconfirmed news in journalism, and powers hypothetical “what if” scenarios. Build fluency across all three social registers in this B1 course.',
    'En français, le conditionnel présent dépasse largement le domaine du rêve. Il adoucit une demande un peu sèche, transforme un ordre en conseil bienveillant, signale une information au conditionnel journalistique et exprime les hypothèses avec si. Maîtrisez ces trois usages essentiels au niveau B1.',
  ),
  outcomes: [
    b('Turn blunt imperatives into gracious requests with aimerais, pourriez, auriez, and préférerais', 'Transformer des ordres directs en demandes polies avec aimerais, pourriez, auriez et préférerais'),
    b('Give tactful advice and report unverified facts using devrais, vaudrait mieux, and journalistic conditional', 'Donner des conseils nuancés et rapporter des faits non confirmés'),
    b('Build vivid hypothetical plans with si + imparfait → conditionnel présent without falling into si + -rais traps', 'Construire des hypothèses fluides avec si + imparfait → conditionnel présent sans tomber dans le piège du si + -rais'),
    b('Handle irregular conditional stems smoothly in speech and writing', 'Manier les radicaux irréguliers du conditionnel avec aisance à l’oral et à l’écrit'),
  ],
};

const C = 'cj2-polite-conditional';
const COND = b('conditionnel présent', 'conditionnel présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['graceful-requests-and-softening', 'demandes-polies-et-attenuation'],
    b('Graceful requests & softening', 'Demandes polies et atténuation'),
    b('Replace direct commands with polite conditional openers at work, in hotels, and with friends.', 'Remplacer les demandes brusques par des tournures courtoises au travail, à l’hôtel et entre amis.'),
    [
      b('Form the conditionnel présent by pairing future stems with imparfait endings', 'Former le conditionnel présent : radical du futur + terminaisons de l’imparfait'),
      b('Use j’aimerais, je préférerais, auriez-vous, and ça vous dérangerait de… naturally', 'Employer j’aimerais, je préférerais, auriez-vous et ça vous dérangerait de… avec naturel'),
      b('Recognise stem-accent adjustments like préférerais and achèterais', 'Maîtriser l’accent des radicaux comme préférerais et achèterais'),
    ],
    13,
    [
      card(
        b('How politeness shifts the mood', 'Comment le conditionnel adoucit le propos'),
        b(
          'Every **conditionnel présent** takes the **future stem** + **imparfait endings** (**-ais, -ais, -ait, -ions, -iez, -aient**). Instead of saying *Je veux parler au directeur* or *Donnez-moi une autre chambre*, the conditional creates breathing room so the listener feels respected rather than pushed.',
          'Tout **conditionnel présent** associe le **radical du futur** aux **terminaisons de l’imparfait** (**-ais, -ais, -ait, -ions, -iez, -aient**). Au lieu d’un ordre sec (*Donnez-moi une autre chambre*), le conditionnel laisse à l’interlocuteur une marge de liberté courtoise.',
        ),
        {
          table: {
            head: [b('Direct / blunt', 'Tournure directe'), b('Polite conditional', 'Tournure adoucie')],
            rows: [
              ['Je veux une table près de la fenêtre.', 'J’aimerais une table près de la fenêtre.'],
              ['Avez-vous un plan de la ville ?', 'Auriez-vous un plan de la ville ?'],
              ['Pouvez-vous m’envoyer la facture ?', 'Pourriez-vous m’envoyer la facture ?'],
              ['Je préfère reporter le rendez-vous.', 'Je préférerais reporter le rendez-vous.'],
            ],
          },
          ex: [
            ['Ça te dérangerait de fermer la fenêtre ? Il fait frais.', 'Would you mind closing the window? It is chilly.'],
            ['Nous aimerions visiter l’exposition demain matin si possible.', 'We would like to visit the exhibition tomorrow morning if possible.'],
          ],
        },
      ),
      culture(
        b('French courtesy: soften before you ask', 'L’art de la nuance en français'),
        b(
          'In France, directness without a softener can feel brusque—especially with strangers or colleagues. Pairing an apology opener (**Excusez-moi de vous déranger**, **Si ça ne vous ennuie pas**) with a conditional verb (**auriez-vous**, **pourriez-vous**, **serait-il possible de**) opens almost every door.',
          'En France, une demande trop directe sans précaution oratoire paraît vite sèche. Associer une formule d’entrée (**Excusez-moi de vous déranger**, **Si cela ne vous ennuie pas**) à un conditionnel (**auriez-vous**, **pourriez-vous**, **serait-il possible de**) rend l’échange aussitôt chaleureux.',
        ),
      ),
      flash(
        b('Softening phrases to keep handy', 'Formules d’atténuation utiles'),
        [
          ['J’aimerais savoir si…', b('I would like to know whether…', 'pour poser une question délicatement')],
          ['Auriez-vous l’amabilité de… ?', b('Would you be so kind as to…?', 'demande formelle très courtoise')],
          ['Ça vous dérangerait de… ?', b('Would you mind…?', 'tournure naturelle au quotidien ou au bureau')],
          ['Serait-il possible de… ?', b('Would it be possible to…?', 'tournure neutre et professionnelle')],
          ['Je préférerais qu’on attende.', b('I would rather we waited.', 'exprimer une préférence avec tact')],
        ],
      ),
      conj(
        'avoir',
        COND,
        [
          ['j’', 'aurais'],
          ['tu', 'aurais'],
          ['il / elle', 'aurait'],
          ['nous', 'aurions'],
          ['vous', 'auriez'],
          ['ils / elles', 'auraient'],
        ],
        {
          given: [0, 3],
          explain: b('Future stem aur- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Radical du futur aur- + terminaisons de l’imparfait.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Donnez-moi la clé !', 'Pourriez-vous me donner la clé ?'],
          ['Avez-vous l’heure ?', 'Auriez-vous l’heure, s’il vous plaît ?'],
          ['Je veux changer de place.', 'J’aimerais changer de place, si possible.'],
          ['Attendez cinq minutes.', 'Cela vous ennuierait d’attendre cinq minutes ?'],
          ['Je préfère venir jeudi.', 'Je préférerais venir jeudi.'],
        ],
        true,
      ),
      mc(
        P.best,
        [
          'Serait-il possible de décaler notre appel à seize heures ?',
          'Décalez notre appel à seize heures tout de suite.',
          'Il sera possible que je veux décaler notre appel.',
          'Est-il obligé de décaler notre appel ?',
        ],
        {
          fr: 'Vous écrivez à un client pour proposer un autre horaire :',
          explain: b('Serait-il possible de… uses the conditional to propose a schedule change politely.', 'Serait-il possible de… emploie le conditionnel pour proposer un changement avec courtoisie.'),
        },
      ),
      gap(
        P.complete,
        'Excusez-moi, ___ vous un stylo à me prêter ? J’___ noter ce numéro avant d’oublier.',
        [['auriez'], ['aimerais']],
        {
          choices: [
            ['auriez', 'avez', 'aurez'],
            ['aimerais', 'aime', 'aimerai'],
          ],
          explain: b('Polite inquiry: auriez-vous; polite wish: j’aimerais.', 'Question courtoise : auriez-vous ; souhait poli : j’aimerais.'),
        },
      ),
      ord(
        P.order,
        'Cela vous dérangerait de baisser un peu le son ?',
        {
          tr: b('Would you mind turning the volume down a bit?', 'Cela vous dérangerait de baisser un peu le son ?'),
          extra: ['dérangera'],
          explain: b('Cela vous dérangerait de + infinitive is an idiomatic polite request.', 'Cela vous dérangerait de + infinitif est une formule courante de politesse.'),
        },
      ),
      dlg(
        b('At the hotel reception', 'À la réception de l’hôtel'),
        b('Claire politely asks to switch to a quieter room.', 'Claire demande poliment une chambre plus calme.'),
        [['Claire', 'f'], ['Réceptionniste', 'm']],
        [
          [0, 'Bonsoir ! Excusez-moi de vous déranger. J’aurais une petite demande.', b('Good evening! Sorry to bother you. I’d have a small request.', 'Bonsoir ! Excusez-moi de vous déranger. J’aurais une petite demande.')],
          [1, {
            options: [
              'Je vous en prie, madame. Qu’est-ce que je pourrais faire pour vous ?',
              'Je vous en prie, madame. Vous voulez quoi maintenant ?',
              'Je vous en prie, madame. Il faudra partir tout de suite.',
            ],
            explain: b('Warm receptionists respond with conditional politeness too: Qu’est-ce que je pourrais faire…', 'À l’accueil aussi, le conditionnel marque la bienveillance : Qu’est-ce que je pourrais faire…'),
          }],
          [0, 'Ma chambre donne sur la rue et c’est un peu bruyant. Serait-il possible d’en avoir une côté cour ?', b('My room faces the street and it’s a bit noisy. Would it be possible to have one facing the courtyard?', 'Ma chambre donne sur la rue et c’est un peu bruyant. Serait-il possible d’en avoir une côté cour ?')],
          [1, {
            options: [
              'Bien sûr ! Je préférerais vérifier d’abord, mais je crois que nous aurions la 204 de libre.',
              'Bien sûr ! Vous prendrez la 204 tout de suite sans discuter.',
              'Bien sûr ! Je voulais vérifier la 204 hier.',
            ],
            explain: b('Je préférerais and nous aurions keep the tone gracious and attentive.', 'Je préférerais et nous aurions maintiennent un ton attentif et courtois.'),
          }],
        ],
      ),
    ],
    [
      b('Conditionnel présent = future stem + -ais, -ais, -ait, -ions, -iez, -aient.', 'Conditionnel présent = radical du futur + -ais, -ais, -ait, -ions, -iez, -aient.'),
      b('Polite requests favour j’aimerais, je préférerais, auriez-vous, pourriez-vous, serait-il possible.', 'Les demandes polies privilégient j’aimerais, je préférerais, auriez-vous, pourriez-vous, serait-il possible.'),
      b('Pair a softening opener with a conditional verb to avoid sounding abrupt.', 'Associez une formule d’entrée douce au conditionnel pour ne pas paraître brusque.'),
    ],
    [
      ['j’aimerais', b('I would like', 'souhait formulé avec tact')],
      ['je préférerais', b('I would rather / prefer', 'préférence nuancée')],
      ['ça te dérangerait de… ?', b('would you mind…?', 'demande polie entre proches ou collègues')],
      ['serait-il possible de… ?', b('would it be possible to…?', 'formule neutre et élégante')],
      ['côté cour', b('facing the courtyard', 'à l’arrière du bâtiment, au calme')],
    ],
  ),

  lesson(
    C,
    2,
    ['advice-reproach-and-unconfirmed-news', 'conseil-reproche-et-information-non-confirmee'],
    b('Advice, gentle reproaches & press conditional', 'Conseils, reproches doux et conditionnel de presse'),
    b('Recommend smart choices with devrais and vaudrait mieux, and spot unconfirmed facts in the media.', 'Conseiller avec devrais et vaudrait mieux, et repérer les informations non confirmées dans la presse.'),
    [
      b('Give tactful advice with tu devrais, il faudrait, il vaudrait mieux, and à ta place je…', 'Formuler des conseils avec tu devrais, il faudrait, il vaudrait mieux et à ta place je…'),
      b('Soften criticism into a constructive suggestion', 'Transformer une critique en suggestion constructive'),
      b('Recognise the journalistic conditional for unverified claims and estimates', 'Reconnaître le conditionnel journalistique pour une information incertaine'),
    ],
    13,
    [
      card(
        b('From personal advice to newsroom caution', 'Du conseil amical à la prudence journalistique'),
        b(
          'The conditional helps you **guide** people without lecturing: **Tu devrais dormir davantage**, **Il vaudrait mieux réserver**, **À ta place, j’accepterais**. In newspapers and radio, it signals **unconfirmed information or rumour**—meaning *"reportedly / is said to"*: **Le musée rouvrirait dès juin.**',
          'Le conditionnel permet de **conseiller** sans imposer : **Tu devrais dormir davantage**, **Il vaudrait mieux réserver**, **À ta place, j’accepterais**. Dans les médias, il indique une **information non encore confirmée** : **Le musée rouvrirait dès juin.**',
        ),
        {
          table: {
            head: [b('Use', 'Emploi'), b('Key structures', 'Structures clés'), b('Example', 'Exemple')],
            rows: [
              [b('Advice', 'Conseil'), 'devrais, faudrait, vaudrait mieux', 'Il vaudrait mieux partir avant les bouchons.'],
              [b('Empathy', 'Mise à la place'), 'à ta / votre place, je + cond.', 'À ta place, je parlerais franchement.'],
              [b('Gentle reproach', 'Reproche doux'), 'tu pourrais + infinitif', 'Tu pourrais au moins prévenir quand tu rentres tard !'],
              [b('Press / rumour', 'Presse / rumeur'), 'selon…, d’après… + cond.', 'Selon nos sources, la ligne ouvrirait en mai.'],
            ],
          },
          ex: [
            ['Vous feriez bien de relire votre lettre de motivation avant de l’envoyer.', 'You would do well to proofread your cover letter before sending it.'],
            ['D’après le journal local, le festival accueillerait trente mille visiteurs.', 'According to the local paper, the festival is expected to welcome thirty thousand visitors.'],
          ],
        },
      ),
      tip(
        b('Two ultra-useful impersonal conditionals', 'Deux conditionnels impersonnels précieux'),
        b(
          '**Il faudrait** (from *falloir* → "one would need to / we ought to") and **il vaudrait mieux** (from *valoir* → "it would be better to") are irregular and invariant in the 3rd person singular. Notice the **-d-**: **faudrait**, **vaudrait**!',
          '**Il faudrait** (de *falloir*) et **il vaudrait mieux** (de *valoir*) sont deux tournures impersonnelles indispensables. Notez le **-d-** dans leur radical : **il faudrait**, **il vaudrait mieux** !',
        ),
      ),
      flash(
        b('Advice & press conditional', 'Conseil et conditionnel de presse'),
        [
          ['il vaudrait mieux attendre', b('it would be better to wait', 'conseil prudent de valoir mieux')],
          ['il faudrait vérifier', b('we ought to check', 'nécessité atténuée de falloir')],
          ['vous feriez bien de…', b('you would do well to…', 'conseil poli et appuyé')],
          ['selon certains témoins, il serait…', b('according to some witnesses, he is reportedly…', 'information non confirmée')],
          ['à votre place, j’irais…', b('in your shoes, I would go…', 'conseil empathique')],
        ],
      ),
      conj(
        'devoir',
        COND,
        [
          ['je', 'devrais'],
          ['tu', 'devrais'],
          ['il / elle', 'devrait'],
          ['nous', 'devrions'],
          ['vous', 'devriez'],
          ['ils / elles', 'devraient'],
        ],
        {
          given: [0, 3],
          explain: b('Future stem devr- + imparfait endings gives the natural advice verb devoir in the conditional.', 'Le radical du futur devr- + terminaisons de l’imparfait forme le verbe clé du conseil.'),
        },
      ),
      sort(
        b('Sort each sentence by conditional role: Advice / reproach or Unconfirmed news.', 'Classez chaque phrase selon le rôle du conditionnel : conseil / reproche ou information non confirmée.'),
        [b('Advice / gentle reproach', 'Conseil / reproche doux'), b('Unconfirmed news (press)', 'Information non confirmée (presse)')],
        [
          ['À ta place, je refuserais cette offre.', 0],
          ['Le train à grande vitesse gagnerait vingt minutes sur ce trajet.', 1],
          ['Il vaudrait mieux prendre un manteau ce soir.', 0],
          ['D’après un communiqué, l’entreprise recruterait cinquante ingénieurs.', 1],
          ['Tu pourrais ranger ta tasse après le petit-déjeuner !', 0],
          ['L’acteur principal quitterait la série à la fin de la saison.', 1],
        ],
      ),
      mc(
        P.best,
        [
          'coûterait',
          'a coûté',
          'coûtait',
          'coûte souvent',
        ],
        {
          fr: 'Selon des estimations encore provisoires, la rénovation du pont ___ près de quatre millions d’euros.',
          explain: b('Provisional estimates in the media take the journalistic conditional: coûterait.', 'Une estimation provisoire non confirmée prend le conditionnel de presse : coûterait.'),
        },
      ),
      gap(
        P.complete,
        'À ta place, je ___ (prendre) le temps de réfléchir. Il ___ (valoir) mieux appeler la responsable demain, et il ___ (falloir) préparer tes questions.',
        [['prendrais'], ['vaudrait'], ['faudrait']],
        {
          choices: [
            ['prendrais', 'prendrai', 'prenais'],
            ['vaudrait', 'valerait', 'vaut'],
            ['faudrait', 'fallerait', 'faut'],
          ],
          explain: b('Conditional advice: je prendrais, il vaudrait mieux, il faudrait.', 'Conseil nuancé : je prendrais, il vaudrait mieux, il faudrait.'),
        },
      ),
      ord(
        P.order,
        'Vous feriez bien de sauvegarder ce document tout de suite.',
        {
          tr: b('You would do well to save this document right away.', 'Vous feriez bien de sauvegarder ce document tout de suite.'),
          extra: ['ferez'],
          explain: b('Vous feriez bien de + infinitive gives clear yet polite advice.', 'Vous feriez bien de + infinitif donne un conseil ferme mais courtois.'),
        },
      ),
      dlg(
        b('Preparing for a job interview', 'Préparer un entretien d’embauche'),
        b('Nora gives practical advice to Samy before tomorrow’s interview.', 'Nora conseille Samy la veille d’un entretien d’embauche.'),
        [['Samy', 'm'], ['Nora', 'f']],
        [
          [0, 'J’ai mon entretien demain à neuf heures et je stresse un peu…', b('My interview is tomorrow at nine and I’m a bit stressed…', 'J’ai mon entretien demain à neuf heures et je stresse un peu…')],
          [1, {
            options: [
              'À ta place, je préparerais deux exemples concrets et j’arriverais dix minutes en avance.',
              'À ta place, je prépare deux exemples et j’arriverai hier.',
              'Tu dois absolument stresser et il faut que tu partiras tôt.',
            ],
            explain: b('Giving empathetic advice uses À ta place, je + conditional (préparerais, arriverais).', 'Pour conseiller avec empathie, on dit À ta place, je + conditionnel.'),
          }],
          [0, 'Bonne idée ! D’après un ami qui connaît l’entreprise, le poste serait basé à Lyon.', b('Good idea! According to a friend who knows the company, the role is supposedly based in Lyon.', 'Bonne idée ! D’après un ami qui connaît l’entreprise, le poste serait basé à Lyon.')],
          [1, {
            options: [
              'Alors il vaudrait mieux leur demander confirmation à la fin de l’entretien.',
              'Alors il valait mieux leur demander demain.',
              'Alors tu dois devrais demander confirmation.',
            ],
            explain: b('Unconfirmed detail (serait) leads naturally to prudent advice: il vaudrait mieux.', 'L’information incertaine (serait) amène un conseil prudent : il vaudrait mieux.'),
          }],
        ],
      ),
    ],
    [
      b('Advice structures: tu devrais, il faudrait, il vaudrait mieux, vous feriez bien de, à ta place je…', 'Structures du conseil : tu devrais, il faudrait, il vaudrait mieux, vous feriez bien de, à ta place je…'),
      b('Irregular stems: falloir → faudrait; valoir → vaudrait; faire → feriez.', 'Radicaux irréguliers : falloir → faudrait ; valoir → vaudrait ; faire → feriez.'),
      b('Journalistic conditional marks unconfirmed claims: Selon nos sources, il partirait.', 'Le conditionnel journalistique marque le doute sur l’information : Selon nos sources, il partirait.'),
    ],
    [
      ['il vaudrait mieux', b('it would be better', 'conseil prudent de valoir mieux')],
      ['à ta place', b('in your shoes / if I were you', 'conseil empathique')],
      ['vous feriez bien de', b('you would do well to', 'conseil appuyé et poli')],
      ['selon nos sources', b('according to our sources', 'formule de presse avant un conditionnel')],
      ['sauvegarder', b('to save / back up', 'enregistrer un fichier informatique')],
    ],
  ),

  lesson(
    C,
    3,
    ['hypothetical-si-imparfait-dreams', 'si-imparfait-et-projets-reves'],
    b('Hypothetical si clauses & life dreams', 'Hypothèses avec si et projets rêvés'),
    b('Pair si + imparfait with conditionnel présent cleanly and stop the classic si + -rais trap.', 'Associer si + imparfait et conditionnel présent sans jamais mettre de -rais après si.'),
    [
      b('Contrast real future conditions (si + présent → futur) with imaginary ones (si + imparfait → conditionnel)', 'Distinguer condition probable (si + présent → futur) et hypothèse imaginaire (si + imparfait → conditionnel)'),
      b('Avoid placing the conditional right after si', 'Éviter absolument le conditionnel juste après si'),
      b('Describe an imaginary sabbatical, career shift, or dream life smoothly in B1 French', 'Décrire une année sabbatique ou un projet rêvé avec aisance au niveau B1'),
    ],
    13,
    [
      card(
        b('Imagining another reality: si + imparfait → conditionnel', 'Imaginer un autre scénario : si + imparfait → conditionnel'),
        b(
          'When a scenario is **unlikely, imaginary, or simply different from today**, French pairs **si + imparfait** with **conditionnel présent**: *Si j’avais six mois libres, j’apprendrais à naviguer.* Notice the rhythm: the **condition** goes in the **imparfait**; only the **result** takes the **conditionnel**!',
          'Pour imaginer une situation **hypothétique ou différente du présent**, le français associe **si + imparfait** au **conditionnel présent** : *Si j’avais six mois libres, j’apprendrais à naviguer.* La **condition** se met à l’**imparfait** ; seul le **résultat** prend le **conditionnel** !',
        ),
        {
          table: {
            head: [b('Pattern', 'Modèle'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
            rows: [
              ['si + présent → futur', b('Realistic plan', 'Projet probable'), 'Si j’ai du temps samedi, je t’aiderai.'],
              ['si + imparfait → conditionnel', b('Imaginary / dream', 'Hypothèse / rêve'), 'Si j’avais un grand jardin, je planterais des figuiers.'],
              ['conditionnel + si + imparfait', b('Reversed order', 'Ordre inversé'), 'Nous voyagerions plus souvent si les billets étaient moins chers.'],
            ],
          },
          ex: [
            ['Si nous habitions près de la mer, nous irions courir sur la plage chaque matin.', 'If we lived near the sea, we would go running on the beach every morning.'],
            ['Qu’est-ce que tu ferais si tu gagnais une année sabbatique ?', 'What would you do if you won a sabbatical year?'],
          ],
        },
      ),
      trap(
        b('The #1 French learner trap: never put -rais after si!', 'Le piège absolu : jamais de -rais après si !'),
        b(
          'Even some native speakers slip in casual speech, yet in standard French **“les si n’aiment pas les -rais”**: never say *Si j’aurais su* or *Si je pourrais venir*! Always use **si + imparfait**: **Si j’avais**, **Si je pouvais**, **S’il faisait beau**.',
          'Retenez ce dicton scolaire célèbre : **« les si n’aiment pas les -rais »** ! Ne dites jamais *Si j’aurais le temps* ni *Si je pourrais* : mettez toujours l’**imparfait** après **si** (**Si j’avais**, **Si je pouvais**, **S’il faisait beau**).',
        ),
      ),
      conj(
        'être',
        COND,
        [
          ['je', 'serais'],
          ['tu', 'serais'],
          ['il / elle', 'serait'],
          ['nous', 'serions'],
          ['vous', 'seriez'],
          ['ils / elles', 'seraient'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular stem ser- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Radical irrégulier ser- + terminaisons de l’imparfait.'),
        },
      ),
      sort(
        b('Sort by sentence type: Realistic plan (si + présent → futur) or Imaginary dream (si + imparfait → conditionnel).', 'Classez : projet réaliste (si + présent → futur) ou scénario imaginaire (si + imparfait → conditionnel).'),
        [b('Realistic (présent → futur)', 'Réaliste (présent → futur)'), b('Imaginary (imparfait → conditionnel)', 'Imaginaire (imparfait → conditionnel)')],
        [
          ['S’il fait beau dimanche, nous pique-niquerons au parc.', 0],
          ['Si j’étais bilingue, je traduirais des romans.', 1],
          ['Si tu finis tôt ce soir, on ira au cinéma.', 0],
          ['Si elle avait plus d’espace, elle adopterait un chien.', 1],
          ['Si vous partez maintenant, vous aurez le bus.', 0],
          ['Nous ferions le tour du monde si nous gagnions à la loterie.', 1],
        ],
      ),
      mc(
        P.form,
        ['habitions', 'habiterions', 'habitons', 'habiterons'],
        {
          fr: 'Si nous ___ à Grenoble, nous irions skier tous les week-ends d’hiver.',
          explain: b('The result uses conditionnel (irions), so the si-clause takes the imparfait: habitions.', 'Le résultat étant au conditionnel (irions), la proposition en si prend l’imparfait : habitions.'),
        },
      ),
      gap(
        P.complete,
        'Si je ___ (pouvoir) choisir mon métier aujourd’hui, je ___ (devenir) architecte et je ___ (vivre) dans une maison en bois.',
        [['pouvais'], ['deviendrais'], ['vivrais']],
        {
          choices: [
            ['pouvais', 'pourrais', 'peux'],
            ['deviendrais', 'devenais', 'deviendrai'],
            ['vivrais', 'vivais', 'vivrai'],
          ],
          explain: b('Imparfait after si (pouvais), followed by conditional results (deviendrais, vivrais).', 'Imparfait après si (pouvais), suivi de deux résultats au conditionnel (deviendrais, vivrais).'),
        },
      ),
      ord(
        P.order,
        'Si je parlais couramment français, je travaillerais à Montréal.',
        {
          tr: b('If I spoke French fluently, I would work in Montreal.', 'Si je parlais couramment français, je travaillerais à Montréal.'),
          extra: ['parlerais'],
          explain: b('Never put -rais after si: Si je parlais (imparfait) → je travaillerais (conditionnel).', 'Jamais de -rais après si : Si je parlais (imparfait) → je travaillerais (conditionnel).'),
        },
      ),
      dlg(
        b('Daydreaming over coffee', 'Rêver autour d’un café'),
        b('Léo and Sofia imagine what they would do with an unexpected year off.', 'Léo et Sofia imaginent ce qu’ils feraient s’ils prenaient une année sabbatique.'),
        [['Sofia', 'f'], ['Léo', 'm']],
        [
          [0, 'Dis, Léo, qu’est-ce que tu ferais si ton entreprise t’offrait une année sabbatique ?', b('Hey Léo, what would you do if your company offered you a sabbatical year?', 'Dis, Léo, qu’est-ce que tu ferais si ton entreprise t’offrait une année sabbatique ?')],
          [1, {
            options: [
              'Si j’avais cette chance, je partirais trois mois en Italie et j’apprendrais la menuiserie !',
              'Si j’aurais cette chance, je partirais trois mois en Italie !',
              'Si j’ai cette chance l’an dernier, je partais en Italie !',
            ],
            explain: b('Si j’avais (imparfait) + je partirais / j’apprendrais (conditionnel). Never use si j’aurais!', 'Si j’avais (imparfait) + je partirais / j’apprendrais (conditionnel). Jamais de si j’aurais !'),
          }],
          [0, 'Quelle belle idée ! Moi, je louerais un atelier près de la mer pour peindre.', b('What a great idea! Me, I’d rent a studio near the sea to paint.', 'Quelle belle idée ! Moi, je louerais un atelier près de la mer pour peindre.')],
          [1, {
            options: [
              'Et à ta place, je tiendrais aussi un carnet de voyage pour raconter cette année-là.',
              'Et à ta place, je tenais aussi un carnet de voyage demain.',
              'Et si tu tiendrais un carnet, ce serait bien.',
            ],
            explain: b('Giving an encouraging suggestion uses à ta place, je + conditionnel: je tiendrais.', 'Pour conseiller ou rebondir : à ta place, je + conditionnel (je tiendrais).'),
          }],
        ],
      ),
      write(
        b('Describe your ideal sabbatical year', 'Décrivez votre année sabbatique idéale'),
        b('Write 45 to 80 words imagining a dream sabbatical year or career change. Include at least two si + imparfait → conditionnel sentences and one piece of advice using à ta/ma place or il faudrait.', 'Écrivez 45 à 80 mots pour imaginer une année sabbatique ou un changement de vie rêvé. Utilisez au moins deux phrases en si + imparfait → conditionnel et un conseil avec il faudrait ou à ma place.'),
        45,
        80,
        [
          b('Build two accurate si + imparfait → conditionnel sentences', 'Construire deux phrases exactes avec si + imparfait → conditionnel'),
          b('Avoid placing -rais directly after si', 'Ne jamais placer le conditionnel juste après si'),
          b('Include an irregular conditional stem (serais, aurais, irais, ferais, verrais, voudrais…)', 'Employer au moins un radical irrégulier au conditionnel'),
        ],
        'Si j’avais une année libre l’an prochain, je ne resterais pas devant un ordinateur. J’irais vivre dans un petit village des Alpes et je ferais de la photographie de nature tous les matins. Si je pouvais convaincre deux amis de me rejoindre, nous ouvririons aussi une petite librairie de montagne. Bien sûr, il faudrait économiser un peu avant de partir !',
        {
          phrases: ['Si j’avais', 'J’irais', 'il faudrait'],
        },
      ),
    ],
    [
      b('Hypothetical pattern: si + imparfait → conditionnel présent.', 'Structure de l’hypothèse : si + imparfait → conditionnel présent.'),
      b('Remember: never put -rais directly after conditional si (*si j’aurais → si j’avais).', 'Règle d’or : jamais de -rais après si (*si j’aurais → si j’avais).'),
      b('Contrast si + présent → futur (probable) with si + imparfait → conditionnel (imaginary).', 'Distinguez si + présent → futur (probable) et si + imparfait → conditionnel (imaginaire).'),
    ],
    [
      ['une année sabbatique', b('a sabbatical year', 'année de pause professionnelle')],
      ['couramment', b('fluently', 'avec aisance et fluidité')],
      ['la menuiserie', b('woodworking / carpentry', 'art de travailler le bois')],
      ['un carnet de voyage', b('a travel journal', 'cahier où l’on note et dessine ses voyages')],
      ['convaincre', b('to convince', 'amener quelqu’un à partager son idée')],
    ],
  ),
];

export default lessons;

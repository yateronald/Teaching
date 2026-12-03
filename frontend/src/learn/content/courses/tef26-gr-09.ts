import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF Expression Écrite Section A, Compréhension Écrite, and Compréhension Orale, witness quotes, workplace summaries, and indirect questions appear constantly. Master how French turns direct statements, questions, and orders into smooth reported speech: choosing que, si, ce qui, or ce que, shifting tenses backward after a past reporting verb, adjusting pronouns, and converting time markers like hier -> la veille and demain -> le lendemain.',
    'Dans la section A écrite comme en compréhension écrite et orale du TEF, les témoignages rapportés, comptes rendus et questions indirectes sont omniprésents. Maîtrisez la transposition du discours direct au discours indirect : choisir que, si, ce qui ou ce que, appliquer la concordance des temps au passé, adapter les pronoms et transformer les repères temporels (hier -> la veille, demain -> le lendemain).',
  ),
  outcomes: [
    b('Convert direct yes/no and wh-questions into smooth indirect questions without est-ce que', 'Transformer questions fermées et ouvertes en interrogations indirectes sans est-ce que'),
    b('Apply past-tense backshifts cleanly (présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel)', 'Appliquer sans erreur la concordance des temps après un verbe introducteur au passé'),
    b('Shift time and place markers accurately (la veille, le lendemain, ce jour-là, plus tôt)', 'Transposer avec précision les repères de temps et de lieu (la veille, le lendemain, ce jour-là)'),
    b('Mix concise indirect reporting with one vivid direct quote in TEF Section A articles', 'Allier discours indirect fluide et brève citation directe dans les faits divers de section A'),
  ],
};

const DOC_SMS_LIVRAISON: Doc = {
  look: 'sms',
  title: b('SMS de Marc (14 h 10)', 'SMS de Marc (14 h 10)'),
  text: 'Salut Nadia ! Le camion de livraison est coincé sur l’autoroute 40. Je ne peux pas arriver avant 16 h. Est-ce que le client peut attendre jusqu’à la fin de l’après-midi ? Préviens l’accueil dès que possible !',
};

const DOC_VIEUX_QUEBEC: Doc = {
  look: 'article',
  title: b('Faits divers - Vieux-Québec', 'Faits divers - Vieux-Québec'),
  text: 'Un incendie mineur a nécessité l’évacuation d’une boulangerie de la rue Saint-Jean tôt ce matin. Interrogée sur place, une voisine a confié qu’elle avait senti une forte odeur de fumée vers 5 h 30 et qu’elle avait aussitôt composé le 911. Le propriétaire, arrivé quelques minutes plus tard, a rassuré les riverains en affirmant que la boutique rouvrirait dès le lendemain matin.',
};

const DOC_COMPTE_RENDU: Doc = {
  look: 'email',
  title: b('Objet : Compte rendu - Réunion service clientèle', 'Objet : Compte rendu - Réunion service clientèle'),
  text: 'Bonjour à tous,\n\nLors de la réunion de ce matin, la responsable a rappelé que les demandes urgentes devaient être traitées en moins de vingt-quatre heures. Elle a ensuite demandé aux conseillers de vérifier les adresses électroniques avant de clôturer chaque dossier. Enfin, elle a annoncé que le nouveau logiciel serait installé la semaine suivante.\n\nCordialement,\nLucie Bélanger',
};

const DOC_TROIS_RIVIERES: Doc = {
  look: 'article',
  title: b('Actualité locale - Trois-Rivières', 'Actualité locale - Trois-Rivières'),
  text: 'Suite à la coupure d’eau survenue mardi soir dans le secteur ouest, la mairie a indiqué hier que les travaux avaient progressé plus vite que prévu. Le chef de chantier a précisé qu’une conduite principale avait cédé sous l’effet du gel, mais il a garanti aux résidents que la pression redeviendrait normale ce jour-là en fin d’après-midi.',
};

const DOC_SYNDICAT: Doc = {
  look: 'letter',
  title: b('Note aux employés - Comité du personnel', 'Note aux employés - Comité du personnel'),
  text: 'Chers collègues,\n\nHier après-midi, la direction nous a confirmé qu’elle avait reçu nos propositions concernant les horaires flexibles. Le directeur des ressources humaines a ajouté qu’il examinerait chaque service au cours du mois suivant et a promis qu’il communiquerait sa décision finale avant les vacances d’été.\n\nLe comité du personnel',
};

const C = 'tef26-gr-09';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-09-l1-present-reporting', 'tef26-gr-09-l1-verbe-au-present-et-base'],
    b('Reporting Speech Without Tense Shift & Indirect Questions', 'Discours rapporté au présent et interrogation indirecte'),
    b('Convert statements and direct questions into indirect speech cleanly when the reporting verb is in the present.', 'Transposer déclarations et questions directes au discours indirect lorsque le verbe introducteur est au présent.'),
    [
      b('Choose the exact link word (que, si, ce qui, ce que, où, quand) for indirect statements and questions', 'Choisir le bon mot de liaison (que, si, ce qui, ce que, où, quand)'),
      b('Drop est-ce que and qu’est-ce que automatically inside indirect questions', 'Supprimer systématiquement est-ce que et qu’est-ce que dans l’interrogation indirecte'),
      b('Use indirect questions to sound polite during TEF Oral Section A calls', 'Formuler des questions indirectes polies lors des appels de section A orale'),
    ],
    12,
    [
      exam(
        b('Where reported speech decides TEF points', 'Où le discours rapporté fait gagner des points au TEF'),
        b(
          'Three sections test reported speech directly:\n1. **Oral Section A**: *« Je voudrais savoir **si** vous acceptez… »* or *« Pouvez-vous me dire **ce qu’**il faut apporter ? »* sounds far more polished than blunt direct questions.\n2. **Listening & Reading**: Questions paraphrase what a speaker said (*« Selon le témoin, il… »*).\n3. **Writing Section A**: Reporting what witnesses or police explained elevates your news brief.',
          'Trois épreuves du TEF exploitent directement le discours rapporté :\n1. **Oral section A** : *« Je voudrais savoir **si**… »* ou *« Pouvez-vous me dire **ce qu’**il faut fournir ? »* élève aussitôt le niveau de politesse.\n2. **Compréhensions** : les questions reformulent les propos entendus ou lus.\n3. **Écrit section A** : rapporter les paroles d’un témoin ou de la police enrichit votre fait divers.',
        ),
      ),
      card(
        b('Linking statements and questions (present reporting verb)', 'Introduire paroles et questions (verbe au présent)'),
        b(
          'When the intro verb is in the **present** (*Il dit que…*, *Elle demande si…*), **tenses stay the same** - only pronouns and question syntax shift. Always restore **normal Subject + Verb word order** and drop *est-ce que*!',
          'Lorsque le verbe introducteur est au **présent** (*Il dit que…*, *Elle demande si…*), **les temps ne changent pas** : seuls les pronoms et l’ordre des mots s’adaptent. Rétablissez toujours **Sujet + Verbe** et supprimez *est-ce que* !',
        ),
        {
          table: {
            head: [b('Direct speech', 'Discours direct'), b('Indirect link', 'Mot introducteur'), b('Example', 'Exemple')],
            rows: [
              ['« Le train part à 9 h. »', 'que / qu’', 'Il annonce que le train part à 9 h.'],
              ['« Est-ce que le musée est ouvert ? »', 'si (never que!)', 'Elle demande si le musée est ouvert.'],
              ['« Qu’est-ce qui se passe ? »', 'ce qui (+ verb)', 'On se demande ce qui se passe.'],
              ['« Qu’est-ce que vous cherchez ? »', 'ce que (+ subj. + verb)', 'Il demande ce que nous cherchons.'],
              ['« Où / Quand / Combien… ? »', 'où / quand / combien…', 'Dis-moi quand arrive le prochain bus.'],
            ],
          },
        },
      ),
      flash(
        b('Reporting verbs beyond “dire” for B1', 'Verbes introducteurs variés (B1) au-delà de « dire »'),
        [
          ['affirmer que', b('to state / assert firmly that', 'déclarer avec certitude que')],
          ['préciser que', b('to specify / clarify that', 'donner un détail exact')],
          ['confier que', b('to confide / tell a reporter that', 'raconter un sentiment ou témoignage')],
          ['souligner que', b('to emphasize / point out that', 'insister sur un point important')],
          ['demander si / ce que', b('to ask whether / what', 'interroger de façon indirecte')],
          ['ajouter que', b('to add that', 'compléter une déclaration précédente')],
        ],
      ),
      doc(
        DOC_SMS_LIVRAISON,
        b('Which sentence accurately reports Marc’s SMS to Nadia in the present?', 'Quelle phrase rapporte fidèlement le SMS de Marc à Nadia au présent ?'),
        [
          b('Marc explains that the truck is stuck on Highway 40, asks whether the client can wait, and tells Nadia to alert reception.', 'Marc explique que le camion est coincé sur l’autoroute 40, demande si le client peut attendre et dit à Nadia de prévenir l’accueil.'),
          b('Marc says that he will arrive before 4:00 p.m. and asks est-ce que the client can wait.', 'Marc dit qu’il arrivera avant 16 h et demande est-ce que le client peut attendre.'),
          b('Marc asks what the client wants and adds that reception is already closed.', 'Marc demande ce que le client veut et ajoute que l’accueil est déjà fermé.'),
          b('Marc tells Nadia to wait on Highway 40 until the end of the afternoon.', 'Marc dit à Nadia d’attendre sur l’autoroute 40 jusqu’à la fin de l’après-midi.'),
        ],
        {
          explain: b('Statement -> que; Yes/No question -> si (no est-ce que); imperative « Préviens » -> dit de prévenir.', 'Déclaration -> que ; question fermée -> si ; impératif -> de + infinitif.'),
        },
      ),
      mc(
        P.form,
        [
          'La cliente souhaite savoir quand le colis arrivera à Montréal.',
          'La cliente souhaite savoir quand est-ce que le colis arrivera à Montréal.',
          'La cliente souhaite savoir que quand le colis arrivera à Montréal.',
          'La cliente souhaite savoir si quand arrivera le colis à Montréal.',
        ],
        {
          fr: 'Choisissez la seule interrogation indirecte grammaticalement correcte.',
          explain: b('Drop est-ce que completely inside indirect questions: simply use quand + subject + verb!', 'Dans l’interrogation indirecte, « est-ce que » disparaît toujours : gardez simplement « quand » + sujet + verbe.'),
        },
      ),
      mc(
        P.word,
        ['ce qui', 'ce que', 'qu’est-ce qui', 'que'],
        {
          fr: 'Les passants cherchent à comprendre ___ s’est produit devant la station de métro.',
          explain: b('Directly followed by the verb s’est produit -> subject form ce qui (replacing Qu’est-ce qui… ?).', 'Suivi directement du verbe « s’est produit » : il faut le pronom sujet « ce qui ».'),
        },
      ),
      sort(
        b('Sort each indirect sentence by the type of original direct line.', 'Classez chaque phrase indirecte selon le type d’énoncé d’origine.'),
        [
          b('Statement (que)', 'Déclaration (que)'),
          b('Yes/No question (si)', 'Question fermée (si)'),
          b('Open question (ce qui / ce que / où)', 'Question ouverte (ce qui / ce que / où)'),
        ],
        [
          ['Le gérant indique que le magasin fermera à 18 h.', 0],
          ['Je voudrais savoir si une pièce d’identité suffit.', 1],
          ['Dis-moi ce que tu penses de cette affiche.', 2],
          ['Elle précise que le dossier est déjà complet.', 0],
          ['Pouvez-vous vérifier s’il reste deux places samedi ?', 1],
          ['On ignore encore ce qui a causé la coupure.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour, je vous appelle pour savoir ___ votre centre propose des cours le soir, ___ je dois apporter pour m’inscrire, et on m’a dit ___ les tarifs baissaient pour les étudiants.',
        [['si'], ['ce que'], ['que']],
        {
          choices: [
            ['si', 'que', 'est-ce que'],
            ['ce que', 'qu’est-ce que', 'ce qui'],
            ['que', 'si', 'ce que'],
          ],
          explain: b('Yes/no question -> si; direct object before je dois -> ce que; indirect statement -> que.', 'Question fermée -> si ; COD devant sujet + verbe -> ce que ; déclaration -> que.'),
        },
      ),
      ord(
        P.order,
        'Je voudrais savoir si votre établissement accepte les cartes étudiantes.',
        {
          tr: b('I would like to know whether your establishment accepts student cards.', 'Je voudrais savoir si votre établissement accepte les cartes étudiantes.'),
          extra: ['est-ce'],
          explain: b('Polite TEF Oral Section A opener: Je voudrais savoir + si + subject + verb.', 'Tournure polie modèle pour la section A orale : Je voudrais savoir + si + sujet + verbe.'),
        },
      ),
      pairs(
        b('Match each blunt direct question with its polite TEF Oral Section A indirect version.', 'Associez chaque question directe à sa version indirecte polie.'),
        [
          ['« Quel est le tarif mensuel ? »', 'Pourriez-vous me dire quel est le tarif mensuel ?'],
          ['« Est-ce que le chauffage est inclus ? »', 'Savez-vous si le chauffage est inclus ?'],
          ['« Qu’est-ce qu’il faut fournir ? »', 'J’aimerais savoir ce qu’il faut fournir.'],
          ['« Où se trouve l’entrée ? »', 'Pouvez-vous m’indiquer où se trouve l’entrée ?'],
          ['« Qu’est-ce qui est compris ? »', 'Pourriez-vous me préciser ce qui est compris ?'],
        ],
        true,
      ),
      say(
        'Pourriez-vous me dire si le formulaire doit être signé avant vendredi ?',
        b('Could you tell me whether the form must be signed before Friday?', 'Pourriez-vous me dire si le formulaire doit être signé avant vendredi ?'),
        { tip: b('Keep a smooth, courteous rise on « avant vendredi » for an authentic phone inquiry.', 'Adoptez une intonation courtoise et naturelle sur « Pourriez-vous me dire si… ». ') },
      ),
    ],
    [
      b('Never keep est-ce que, qu’est-ce que, or qu’est-ce qui inside an indirect question.', 'Supprimez toujours est-ce que, qu’est-ce que et qu’est-ce qui dans l’interrogation indirecte.'),
      b('Use si for yes/no questions, ce qui as subject, and ce que as direct object.', 'Utilisez si pour une question fermée, ce qui comme sujet et ce que comme COD.'),
      b('When the reporting verb is in the present (il explique que…), keep the original tense unchanged.', 'Avec un verbe introducteur au présent (il explique que…), les temps restent inchangés.'),
    ],
    [
      ['un riverain', b('a local resident / neighbour along a street', 'habitant d’une rue ou d’un quartier')],
      ['clôturer un dossier', b('to close a file / case', 'terminer le traitement administratif d’un dossier')],
      ['on ignore', b('it is unknown / we don’t know', 'on ne sait pas encore')],
      ['l’accueil (m.)', b('reception desk / front desk', 'bureau d’information et d’entrée')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-09-l2-past-tense-shifts', 'tef26-gr-09-l2-concordance-des-temps'],
    b('Past-Tense Shifts: Concordance des temps in Witness Quotes', 'La concordance des temps dans les témoignages'),
    b('Master the backward tense shifts triggered by past reporting verbs (il a dit que, elle a expliqué que).', 'Maîtriser la concordance des temps lorsque le verbe introducteur est au passé (il a dit que, elle a assuré que).'),
    [
      b('Apply the three core backshifts: présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel', 'Appliquer les trois transpositions clés : présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel'),
      b('Convert direct imperatives into de + infinitive cleanly', 'Transformer l’impératif direct en de + infinitif sans erreur'),
      b('Adjust personal pronouns (je -> il/elle, nous -> ils/elles, vous -> nous/leur) accurately', 'Adapter sans faute les pronoms personnels et possessifs selon la perspective'),
    ],
    12,
    [
      card(
        b('The past tense-shift table (Concordance des temps)', 'Tableau de concordance des temps au passé'),
        b(
          'Whenever the reporting verb is in the **past** (*a déclaré que*, *a expliqué que*, *disait que*), every verb inside the quote shifts one step back in time:',
          'Dès que le verbe introducteur est au **passé** (*a déclaré que*, *a raconté que*, *a assuré que*), les temps du discours direct reculent d’un cran :',
        ),
        {
          table: {
            head: [b('Direct speech', 'Discours direct'), b('Shifts to…', 'Devient…'), b('Witness example', 'Exemple de témoin')],
            rows: [
              [b('Présent', 'Présent'), b('Imparfait', 'Imparfait'), '« Je cherche mon chat. » -> Il a dit qu’il cherchait son chat.'],
              [b('Passé composé', 'Passé composé'), b('Plus-que-parfait', 'Plus-que-parfait'), '« J’ai vu la voiture. » -> Elle a confié qu’elle avait vu la voiture.'],
              [b('Futur simple', 'Futur simple'), b('Conditionnel présent', 'Conditionnel présent'), '« Nous viendrons lundi. » -> Ils ont promis qu’ils viendraient lundi.'],
              [b('Impératif', 'Impératif'), 'de + infinitif', '« Attendez ici ! » -> Il nous a demandé d’attendre là.'],
            ],
          },
          ex: [
            ['Le chauffeur a précisé qu’il ne pouvait pas ouvrir la porte avant l’arrêt complet.', b('The driver specified that he could not open the door before a full stop.', 'Le chauffeur a précisé qu’il ne pouvait pas ouvrir la porte avant l’arrêt complet.')],
          ],
        },
      ),
      trap(
        b('Two common B1 traps during tense backshifts', 'Deux pièges fréquents B1 lors de la transposition'),
        b(
          '1. **Forgetting to shift future to conditional**: *« Le pont rouvrira mardi »* reported after *a annoncé que* becomes *« … que le pont **rouvrirait** mardi »*, NOT *rouvrira* (in a past news report!).\n2. **Changing imparfait or conditionnel**: They already sit one step back, so **imparfait stays imparfait** and **conditionnel stays conditionnel**!',
          '1. **Oublier de transformer le futur en conditionnel** : après *La mairie a annoncé que…*, *« Le pont rouvrira »* devient *« … que le pont **rouvrirait** »*.\n2. **Toucher à l’imparfait ou au conditionnel** : ils restent **inchangés** (*« Il pleuvait » -> Il a dit qu’il pleuvait*) !',
        ),
      ),
      flash(
        b('Witness & press reporting formulas', 'Tournures fréquentes dans les témoignages'),
        [
          ['Le témoin a affirmé qu’il avait vu', b('The witness stated he had seen', 'passé composé direct -> plus-que-parfait')],
          ['La gérante a indiqué qu’elle cherchait', b('The manager indicated she was looking for', 'présent direct -> imparfait')],
          ['Les autorités ont annoncé qu’elles ouvriraient', b('Authorities announced they would open', 'futur direct -> conditionnel présent')],
          ['Le policier a demandé aux gens de reculer', b('The officer asked people to step back', 'impératif -> demander à qqn de + infinitif')],
          ['Un passant a raconté qu’il faisait nuit', b('A passerby recounted that it was dark', 'imparfait reste imparfait')],
          ['Elle m’a assuré qu’elle me rappellerait', b('She assured me she would call me back', 'je te rappellerai -> elle me rappellerait')],
        ],
      ),
      conj(
        'promettre',
        b('passé composé', 'passé composé'),
        [
          ['j’', 'ai promis'],
          ['tu', 'as promis'],
          ['il / elle', 'a promis'],
          ['nous', 'avons promis'],
          ['vous', 'avez promis'],
          ['ils / elles', 'ont promis'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate promettre (a key reporting verb) in the passé composé.', 'Conjuguez promettre (verbe introducteur clé) au passé composé.'),
          explain: b('Promettre follows mettre: past participle promis (never *prometté).', 'Promettre se conjugue comme mettre : participe passé « promis ».'),
        },
      ),
      mc(
        P.form,
        [
          'Un riverain a déclaré aux journalistes qu’il avait vu une camionnette blanche quitter la ruelle.',
          'Un riverain a déclaré aux journalistes qu’il a vu une camionnette blanche quitter la ruelle.',
          'Un riverain a déclaré aux journalistes qu’il verra une camionnette blanche quitter la ruelle.',
          'Un riverain a déclaré aux journalistes que j’ai vu une camionnette blanche quitter la ruelle.',
        ],
        {
          fr: 'Transposez : Un riverain a déclaré aux journalistes : « J’ai vu une camionnette blanche quitter la ruelle. »',
          explain: b('Pronoun « je » shifts to « il », and passé composé « ai vu » backshifts to plus-que-parfait « avait vu ».', '« Je » devient « il », et le passé composé « ai vu » recule au plus-que-parfait « avait vu ».'),
        },
      ),
      mc(
        P.form,
        [
          'La porte-parole a annoncé que les deux voies rouvriraient avant la fin de la matinée.',
          'La porte-parole a annoncé que les deux voies rouvriront avant la fin de la matinée.',
          'La porte-parole a annoncé que les deux voies ont rouvert avant la fin de la matinée.',
          'La porte-parole a annoncé que les deux voies rouvrissent avant la fin de la matinée.',
        ],
        {
          fr: 'Transposez : La porte-parole a annoncé : « Les deux voies rouvriront avant la fin de la matinée. »',
          explain: b('Futur simple (rouvriront) after a past reporting verb (a annoncé) becomes conditionnel présent (rouvriraient).', 'Après un verbe introducteur au passé (a annoncé), le futur (rouvriront) devient conditionnel présent (rouvriraient).'),
        },
      ),
      hear(
        'Bonjour madame, ici le plombier. J’ai terminé la réparation de la cuisine et j’ai vérifié les tuyaux du sous-sol. Tout est sec maintenant, mais je reviendrai lundi matin pour poser le nouveau robinet.',
        b('Which sentence accurately reports the plumber’s voicemail in the past?', 'Quelle phrase rapporte exactement le message du plombier au discours indirect au passé ?'),
        [
          b('The plumber said he had finished fixing the kitchen and would come back Monday morning.', 'Le plombier a indiqué qu’il avait terminé la réparation de la cuisine et qu’il reviendrait lundi matin.'),
          b('The plumber said he is finishing the kitchen repair and will come back Monday evening.', 'Le plombier a dit qu’il terminait la réparation et qu’il reviendra lundi soir.'),
          b('The plumber asked the client to check the basement pipes before Monday morning.', 'Le plombier a demandé à la cliente de vérifier les tuyaux avant lundi matin.'),
          b('The plumber confirmed that the basement was still flooded despite his visit.', 'Le plombier a confirmé que le sous-sol restait inondé malgré sa visite.'),
        ],
        {
          timer: 35,
          voice: 'm2',
          explain: b('« J’ai terminé » -> avait terminé; « je reviendrai lundi matin » -> qu’il reviendrait lundi matin.', 'Passé composé -> plus-que-parfait (avait terminé) et futur -> conditionnel (reviendrait).'),
        },
      ),
      gap(
        P.completeText,
        'Direct : « Je cherche mon chien. J’ai appelé la mairie, mais personne n’a répondu. Je déposerai une affiche ce soir. » -> La dame a confié qu’elle ___ son chien, qu’elle ___ la mairie et qu’elle ___ une affiche le soir même.',
        [['cherchait'], ['avait appelé'], ['déposerait']],
        {
          choices: [
            ['cherchait', 'cherche', 'chercherait'],
            ['avait appelé', 'a appelé', 'appelait'],
            ['déposerait', 'déposera', 'dépose'],
          ],
          explain: b('cherche -> cherchait (imparfait); ai appelé -> avait appelé (plus-que-parfait); déposerai -> déposerait (conditionnel).', 'Trois reculs classiques : présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel.'),
        },
      ),
      sort(
        b('Sort each backshifted indirect verb by what tense it was in the original direct quote.', 'Classez chaque verbe transposé selon son temps d’origine au discours direct.'),
        [
          b('Was Présent (-> Imparfait)', 'Était au présent (-> Imparfait)'),
          b('Was Passé composé (-> PQP)', 'Était au passé composé (-> PQP)'),
          b('Was Futur (-> Conditionnel)', 'Était au futur (-> Conditionnel)'),
        ],
        [
          ['Il a dit qu’il habitait à Sherbrooke.', 0],
          ['Elle a précisé qu’elle avait payé en ligne.', 1],
          ['Ils ont promis qu’ils livreraient le colis.', 2],
          ['La voisine a affirmé qu’elle ne connaissait pas cet homme.', 0],
          ['Le chauffeur a expliqué qu’il était parti à l’heure.', 1],
          ['La directrice a annoncé que le bureau déménagerait.', 2],
        ],
      ),
      ord(
        P.order,
        'La directrice a assuré qu’elle examinerait le dossier dès le lendemain.',
        {
          tr: b('The director assured that she would review the file the very next day.', 'La directrice a assuré qu’elle examinerait le dossier dès le lendemain.'),
          extra: ['examinera'],
          explain: b('« J’examinerai dès demain » -> qu’elle examinerait dès le lendemain.', 'Transposition du futur (examinerai) au conditionnel (examinerait) après « a assuré ».'),
        },
      ),
      pairs(
        b('Match each direct instruction with its accurate indirect version.', 'Associez chaque consigne directe à sa reformulation indirecte.'),
        [
          ['« Sortez par la porte est ! »', 'Le gardien nous a demandé de sortir par la porte est.'],
          ['« Ne touchez pas au câble ! »', 'Il leur a interdit de toucher au câble.'],
          ['« Envoyez votre CV avant midi. »', 'Elle m’a conseillé d’envoyer mon CV avant midi.'],
          ['« Patientez quelques minutes. »', 'L’employé les a priés de patienter quelques minutes.'],
          ['« N’oubliez pas votre carte. »', 'Elle lui a rappelé de ne pas oublier sa carte.'],
        ],
        true,
      ),
    ],
    [
      b('After a past intro verb: présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel présent.', 'Après un verbe au passé : présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel présent.'),
      b('Imparfait and conditionnel inside the original quote stay unchanged during backshift.', 'L’imparfait et le conditionnel d’origine restent inchangés dans la transposition.'),
      b('Direct imperatives become de + infinitive (ne touchez pas -> de ne pas toucher).', 'L’impératif devient de + infinitif (et « de ne pas + infinitif » à la forme négative).'),
    ],
    [
      ['une ruelle', b('an alley / back lane', 'petite rue étroite entre deux rangées de maisons')],
      ['garantir', b('to guarantee / assure', 'assurer fermement que quelque chose se produira')],
      ['les coordonnées', b('contact details', 'numéro, adresse ou courriel')],
      ['prier quelqu’un de', b('to politely ask someone to', 'demander poliment de faire quelque chose')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-09-l3-time-markers-simulation', 'tef26-gr-09-l3-reperes-temporels-et-ecoute'],
    b('Time/Place Shifts & Timed Witness Interview', 'Repères de temps, de lieu et entretien témoin'),
    b('Shift time and place adverbs accurately and follow rapid speaker-to-speaker attribution in timed TEF reading and listening.', 'Transposer les repères de temps et de lieu et suivre les changements d’interlocuteur en lecture et écoute chronométrées.'),
    [
      b('Replace direct time anchors (hier, demain, aujourd’hui, maintenant) with indirect ones (la veille, le lendemain, ce jour-là)', 'Convertir sans erreur les repères de temps (la veille, le lendemain, ce jour-là, à ce moment-là)'),
      b('Decode who said what when a journalist summarizes multiple witnesses in CE and CO', 'Identifier exactement qui a dit quoi quand un journaliste résume plusieurs témoignages'),
      b('Verify and transpose witness statements naturally in a simulated phone interview', 'Vérifier et transposer les propos d’un témoin lors d’un appel téléphonique simulé'),
    ],
    13,
    [
      card(
        b('Time & place marker conversion chart', 'Tableau des repères de temps et de lieu'),
        b(
          'In a past news report, **"demain"** does not mean tomorrow relative to *today* - it means **the day after the speaker spoke**! Keep these standard TEF pairs ready:',
          'Dans un récit au passé, **« demain »** ou **« hier »** dépendent du moment où l’on rapporte les faits. Maîtrisez ces correspondances clés du TEF :',
        ),
        {
          table: {
            head: [b('Direct quote', 'Discours direct'), b('Indirect report (past)', 'Discours indirect (au passé)')],
            rows: [
              ['aujourd’hui / ce matin', 'ce jour-là / ce matin-là'],
              ['hier', 'la veille'],
              ['demain', 'le lendemain'],
              ['maintenant / en ce moment', 'à ce moment-là'],
              ['la semaine prochaine / dernière', 'la semaine suivante / précédente'],
              ['il y a deux jours', 'deux jours plus tôt / auparavant'],
              ['ici', 'là / sur place'],
            ],
          },
        },
      ),
      doc(
        DOC_VIEUX_QUEBEC,
        b('In DOC_VIEUX_QUEBEC, when did the neighbour call 911 and when did the owner say the bakery would reopen?', 'Dans l’article du Vieux-Québec, quand la voisine a-t-elle appelé le 911 et quand la boutique devait-elle rouvrir ?'),
        [
          b('She called around 5:30 a.m. that day; the owner said it would reopen the very next morning.', 'Elle a appelé vers 5 h 30 ce matin-là ; le propriétaire a affirmé qu’elle rouvrirait le lendemain matin.'),
          b('She called the evening before; the owner promised to reopen two days later.', 'Elle a appelé la veille au soir ; le propriétaire a promis une réouverture deux jours plus tard.'),
          b('She noticed smoke when the owner arrived; the shop reopened immediately.', 'Elle a senti la fumée à l’arrivée du propriétaire ; le commerce a rouvert tout de suite.'),
          b('The owner called 911 at 5:30 a.m. before asking neighbours to evacuate.', 'Le propriétaire a composé le 911 à 5 h 30 avant d’avertir les voisins.'),
        ],
        {
          timer: 45,
          explain: b('Notice exact attribution: the neighbour called around 5:30 a.m.; the owner promised reopening « dès le lendemain matin ».', 'Repérez l’attribution exacte : la voisine a appelé vers 5 h 30 ; le propriétaire a annoncé la réouverture dès le lendemain matin.'),
        },
      ),
      hear(
        'Hier après-midi, le gérant d’une épicerie de Gatineau nous a raconté qu’un client avait oublié une mallette remplie de documents importants la veille en payant à la caisse. Heureusement, le commerçant a ajouté que le propriétaire du sac s’était présenté le lendemain matin pour le récupérer avec soulagement.',
        b('According to the grocer’s timeline, when did the customer lose the briefcase and when did he pick it up?', 'Selon l’épicier, quand le client a-t-il oublié la mallette et quand l’a-t-il récupérée ?'),
        [
          b('He forgot it the day before the interview and picked it up the morning after.', 'Il l’avait oubliée la veille de l’entretien et l’a récupérée le lendemain matin.'),
          b('He left it yesterday afternoon while talking to the reporter and returned the same night.', 'Il l’a laissée hier après-midi et est revenu le soir même.'),
          b('He left it a week earlier and called the grocery store the next afternoon.', 'Il l’avait perdue une semaine plus tôt et a appelé le lendemain après-midi.'),
          b('The grocer delivered it to the owner’s workplace the morning after.', 'Le commerçant l’a livrée au travail du client le lendemain matin.'),
        ],
        {
          timer: 40,
          voice: 'f',
          explain: b('« avait oublié… la veille » and « s’était présenté le lendemain matin » mark a clear two-day span around the loss.', '« Avait oublié… la veille » puis « s’était présenté le lendemain matin » marquent précisément l’écart temporel.'),
        },
      ),
      hear(
        'Allô Éric, je viens de parler avec le directeur des ressources humaines à propos de ton contrat. Il m’a expliqué que le document était prêt, mais qu’il manquait encore la signature de la comptable. Il m’a assuré qu’il te l’enverrait par courriel dès le lendemain matin sans faute.',
        b('Why has Éric not received his contract yet, and when did the HR director promise to send it?', 'Pourquoi Éric n’a-t-il pas encore reçu son contrat et quand la direction a-t-elle promis de l’envoyer ?'),
        [
          b('It still lacked the accountant’s signature; HR promised to email it the very next morning.', 'Il manquait encore la signature de la comptable ; les RH ont promis de l’envoyer le lendemain matin.'),
          b('The contract was not drafted yet; HR asked Éric to wait until next week.', 'Le contrat n’était pas encore rédigé ; les RH ont demandé d’attendre la semaine suivante.'),
          b('HR sent it by regular mail instead of email yesterday morning.', 'Les RH l’ont envoyé par courrier postal hier matin.'),
          b('The accountant requested an extra signature from Éric first.', 'La comptable a demandé une signature supplémentaire d’Éric d’abord.'),
        ],
        {
          timer: 40,
          voice: 'm',
          explain: b('« il manquait encore la signature de la comptable » + « qu’il te l’enverrait… dès le lendemain matin ».', 'Le contrat attend la signature de la comptable et sera envoyé par courriel dès le lendemain matin.'),
        },
      ),
      dlg(
        b('Phone call: Checking a witness statement for a brief', 'Appel témoin : vérifier les propos pour un article'),
        b('A reporter calls a café owner in Sherbrooke to verify details and put her quote cleanly into a past-tense press report.', 'Un journaliste appelle une gérante de café à Sherbrooke pour vérifier sa déposition et l’intégrer au discours rapporté.'),
        [['Journaliste', 'm'], ['Madame Côté (gérante)', 'f2']],
        [
          [0, 'Bonjour madame Côté. Quand exactement avez-vous remarqué que la vitrine de la librairie d’en face était fissurée ?', 'Hello Mrs. Côté. When exactly did you notice the storefront across the street was cracked?'],
          [1, 'Je l’ai vue hier matin vers 7 h en ouvrant mon café, mais elle était intacte la veille au soir quand je suis partie.', 'I saw it yesterday morning around 7 when opening my café, though it was intact the evening before when I left.'],
          [0, {
            options: [
              'Si je comprends bien pour mon article, vous confirmez que la vitrine était encore intacte la veille au soir, c’est cela ?',
              'Si je comprends bien, vous dites que la vitrine sera intacte le lendemain soir ?',
              'Vous confirmez donc que vous avez cassé la vitrine hier matin en ouvrant ?',
            ],
            explain: b('Preserves exact time contrast: intact « la veille au soir » before yesterday morning’s discovery.', 'Reprend fidèlement le repère « la veille au soir » avant la découverte du matin.'),
          }],
          [1, 'Tout à fait, et le vitrier m’a dit : « Je remplacerai le panneau demain matin dès huit heures. »', 'Exactly, and the glazier told me: “I will replace the pane tomorrow morning at 8 a.m.”'],
          [0, {
            options: [
              'Parfait ! Je noterai donc que le vitrier a promis qu’il remplacerait le panneau dès le lendemain matin.',
              'Parfait ! Je noterai que le vitrier a promis qu’il remplacera le panneau demain matin.',
              'Parfait ! Je noterai que le vitrier a demandé de remplacer le panneau hier matin.',
            ],
            explain: b('« Je remplacerai… demain matin » -> qu’il remplacerait… le lendemain matin.', 'Futur -> conditionnel (remplacerait) et demain -> le lendemain matin.'),
          }],
        ],
        true,
      ),
      mc(
        P.word,
        ['la veille', 'hier', 'le lendemain', 'demain'],
        {
          fr: 'Direct : « J’ai déposé ma plainte hier. » -> Indirect : Il a précisé qu’il avait déposé sa plainte ___ .',
          explain: b('In a past report, hier converts to la veille.', 'Dans un récit rapporté au passé, « hier » devient « la veille ».'),
        },
      ),
      gap(
        P.completeText,
        'Direct : « Aujourd’hui, tout est calme, mais hier il y avait du vent et demain nous réparerons le toit. » -> Le couvreur a expliqué que ___ tout était calme, que ___ il y avait eu du vent et que ___ ils répareraient le toit.',
        [['ce jour-là'], ['la veille'], ['le lendemain']],
        {
          choices: [
            ['ce jour-là', 'aujourd’hui', 'demain'],
            ['la veille', 'hier', 'avant-hier'],
            ['le lendemain', 'demain', 'le jour suivant'],
          ],
          explain: b('aujourd’hui -> ce jour-là; hier -> la veille; demain -> le lendemain.', 'Correspondance classique : aujourd’hui -> ce jour-là, hier -> la veille, demain -> le lendemain.'),
        },
      ),
      dict(
        'Le gardien a expliqué que la porte était restée ouverte toute la nuit.',
        {
          voice: 'f2',
          hint: b('Watch feminine agreement on restée ouverte (referring to la porte).', 'Attention à l’accord au féminin de « restée ouverte » avec « la porte ».'),
        },
      ),
      ord(
        P.order,
        'Le témoin a confié qu’il avait entendu un bruit étrange deux jours plus tôt.',
        {
          tr: b('The witness confided that he had heard a strange noise two days earlier.', 'Le témoin a confié qu’il avait entendu un bruit étrange deux jours plus tôt.'),
          extra: ['hier'],
          explain: b('« Il y a deux jours » -> deux jours plus tôt (with plus-que-parfait avait entendu).', '« Il y a deux jours » devient « deux jours plus tôt » après le verbe au passé.'),
        },
      ),
      say(
        'La technicienne a annoncé qu’elle reviendrait sur place dès le lendemain matin.',
        b('The technician announced that she would come back on site the very next morning.', 'La technicienne a annoncé qu’elle reviendrait sur place dès le lendemain matin.'),
        { tip: b('Link « reviendrait » smoothly into « sur place » and stress « dès le lendemain matin ».', 'Articulez nettement « reviendrait sur place » et marquez « le lendemain matin ». ') },
      ),
      pairs(
        b('Match each direct time marker with its reported past equivalent.', 'Associez chaque repère direct à sa transposition au passé.'),
        [
          ['aujourd’hui', 'ce jour-là'],
          ['hier', 'la veille'],
          ['demain', 'le lendemain'],
          ['maintenant', 'à ce moment-là'],
          ['la semaine prochaine', 'la semaine suivante'],
        ],
        true,
      ),
    ],
    [
      b('Always shift time markers when reporting in the past: aujourd’hui -> ce jour-là, hier -> la veille, demain -> le lendemain.', 'Transposez toujours les repères de temps au passé : aujourd’hui -> ce jour-là, hier -> la veille, demain -> le lendemain.'),
      b('Keep track of WHO is speaking in TEF witness reports so actions never get pinned on the wrong person.', 'Vérifiez toujours à QUI appartient chaque verbe introducteur pour éviter les confusions de témoins.'),
      b('« Ici » shifts to « là » or « sur place » in third-person news reporting.', 'Dans un article à la troisième personne, « ici » devient « là » ou « sur place ».'),
    ],
    [
      ['fissuré(e)', b('cracked', 'qui présente une fente sans être brisé complètement')],
      ['la vitrine', b('shop window / storefront glass', 'grande vitre de devanture d’un magasin')],
      ['le vitrier', b('glazier / window repair specialist', 'artisan qui pose ou répare les vitres')],
      ['la mallette', b('briefcase', 'petite valise plate pour documents')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-09-l4-press-editing', 'tef26-gr-09-l4-atelier-redaction-presse'],
    b('Editing Press Articles & Workplace Summaries', 'Atelier : citations de presse et comptes rendus'),
    b('Blend smooth indirect speech with one crisp direct quote, edit concordance errors, and write a Section A press paragraph.', 'Mêler discours indirect fluide et courte citation directe, corriger des erreurs de concordance et rédiger un paragraphe de section A.'),
    [
      b('Reserve direct quotes (« … ») for emotional punch while summarizing routine facts indirectly', 'Réserver les guillemets à une réplique vivante tout en résumant les faits au discours indirect'),
      b('Spot subtle pronoun and preposition errors in workplace meeting minutes', 'Repérer les fautes fines de pronoms et prépositions dans un compte rendu de réunion'),
      b('Convert witness notes into an 85-125 word Section A press continuation with exact backshifts', 'Transformer des notes de témoin en paragraphe de section A (85 à 125 mots) sans faute de temps'),
    ],
    13,
    [
      tip(
        b('Balance direct and indirect speech in TEF Section A', 'Dosage idéal entre discours direct et indirect en section A'),
        b(
          'Too many direct quotes in Section A feel choppy; zero quotes feel dry. Aim for this winning mix:\n- **Routine facts & timeline** -> **indirect speech** (*Le gérant a expliqué que la coupure avait commencé la veille…*).\n- **Emotional or memorable punchline** -> **one short direct quote** (*« Sans les clients fidèles, la journée aurait été terrible ! », a-t-elle confié.*)',
          'Trop de guillemets hachent le récit ; aucune citation le rend sec. Visez cet équilibre efficace :\n- **Faits et délais** -> **discours indirect** (*La commerçante a expliqué que la panne avait débuté la veille…*).\n- **Émotion ou phrase forte** -> **une brève citation directe** (*« Sans les habitants du quartier, nous n’aurions pas tenu ! », a-t-elle confié.*)',
        ),
      ),
      doc(
        DOC_COMPTE_RENDU,
        b('According to Lucie Bélanger’s meeting minutes, what must advisers do before closing each file?', 'Selon le compte rendu de Lucie Bélanger, que doivent faire les conseillers avant de clôturer chaque dossier ?'),
        [
          b('Check email addresses before closing the file', 'Vérifier les adresses électroniques avant de clôturer chaque dossier'),
          b('Install the new software before replying to urgent emails', 'Installer le nouveau logiciel avant de répondre aux demandes urgentes'),
          b('Reply to all regular requests in under twenty-four hours', 'Traiter absolument toutes les demandes en moins de vingt-quatre heures'),
          b('Wait until the following week before closing urgent files', 'Attendre la semaine suivante avant de clôturer les dossiers urgents'),
        ],
        {
          timer: 45,
          explain: b('« demandé aux conseillers de vérifier les adresses électroniques avant de clôturer chaque dossier » converts a direct instruction cleanly.', '« Demandé aux conseillers de vérifier les adresses électroniques avant de clôturer chaque dossier » rapporte la consigne exacte.'),
        },
      ),
      hear(
        'Lors de la séance d’information d’hier soir, plusieurs résidents de Rosemont ont fait remarquer que le bruit des travaux commençait souvent avant sept heures du matin. La porte-parole de l’arrondissement a reconnu que le calendrier avait pris du retard, mais elle a assuré aux habitants que les équipes respecteraient désormais l’horaire légal.',
        b('What did the borough spokesperson promise residents during the meeting?', 'Qu’a promis la porte-parole de l’arrondissement aux habitants lors de la séance ?'),
        [
          b('That construction crews would stick to the legal starting hours from then on.', 'Que les équipes respecteraient désormais l’horaire légal de chantier.'),
          b('That the construction schedule would finish earlier than planned.', 'Que le chantier se terminerait plus tôt que prévu initialement.'),
          b('That work would start after 8:00 a.m. until the end of the month.', 'Que les travaux ne commenceraient plus avant 8 h jusqu’à la fin du mois.'),
          b('That noisy machinery would be banned completely in Rosemont.', 'Que les engins bruyants seraient totalement interdits dans Rosemont.'),
        ],
        {
          timer: 45,
          voice: 'f2',
          explain: b('« elle a assuré aux habitants que les équipes respecteraient désormais l’horaire légal » gives the exact promise.', '« Assuré aux habitants que les équipes respecteraient désormais l’horaire légal » résume l’engagement.'),
        },
      ),
      mc(
        P.form,
        [
          'Le chef d’équipe a demandé aux techniciens de vérifier les câbles avant de rétablir le courant.',
          'Le chef d’équipe a demandé aux techniciens qu’ils vérifient les câbles avant de rétablir le courant.',
          'Le chef d’équipe a dit les techniciens de vérifier les câbles avant de rétablir le courant.',
          'Le chef d’équipe a demandé aux techniciens pour vérifier les câbles avant rétablir le courant.',
        ],
        {
          fr: 'Quelle phrase rapporte une consigne professionnelle avec la construction exacte ?',
          explain: b('Standard reporting pattern for orders/requests: demander À quelqu’un DE + infinitif (never *demander quelqu’un or *dire quelqu’un de).', 'La construction juste est « demander À quelqu’un DE + infinitif » (jamais *dire quelqu’un de).'),
        },
      ),
      gap(
        P.completeText,
        'Selon le chef de gare, l’agent de sécurité a immédiatement prié les passagers ___ le quai numéro trois. Un voyageur a indiqué qu’il ___ de la fumée sous un siège et le chef a promis que le trafic ___ vingt minutes plus tard.',
        [['d’évacuer'], ['avait repéré'], ['reprendrait']],
        {
          choices: [
            ['d’évacuer', 'évacuer', 'qu’évacuer'],
            ['avait repéré', 'a repéré', 'repère'],
            ['reprendrait', 'reprendra', 'reprend'],
          ],
          explain: b('prier quelqu’un DE + infinitif (d’évacuer); earlier observation -> plus-que-parfait (avait repéré); promised future -> conditionnel (reprendrait).', '« Prier quelqu’un de + infinitif », fait antérieur (avait repéré), promesse future rapportée au passé (reprendrait).'),
        },
      ),
      sort(
        b('Sort each sentence into Accurate reported speech or Tense / pronoun / syntax error.', 'Classez chaque phrase : discours rapporté exact ou faute de temps / pronom / syntaxe.'),
        [b('Accurate reported speech', 'Transposition exacte'), b('Error in tense, pronoun, or syntax', 'Erreur de temps, pronom ou syntaxe')],
        [
          ['La cliente a précisé qu’elle avait payé sa facture la veille.', 0],
          ['La cliente a précisé qu’elle a payé sa facture hier.', 1],
          ['Mon collègue m’a demandé si j’avais terminé le bilan.', 0],
          ['Mon collègue m’a demandé est-ce que j’avais terminé le bilan.', 1],
          ['Le médecin lui a conseillé de se reposer deux jours.', 0],
          ['Le médecin a conseillé que reposez-vous deux jours.', 1],
        ],
      ),
      ord(
        P.order,
        'Un voisin a raconté que le chien s’était échappé pendant qu’il tondait la pelouse.',
        {
          tr: b('A neighbour recounted that the dog had escaped while he was mowing the lawn.', 'Un voisin a raconté que le chien s’était échappé pendant qu’il tondait la pelouse.'),
          extra: ['s’échappe'],
          explain: b('Earlier escape -> plus-que-parfait (s’était échappé); ongoing background -> imparfait stays imparfait (tondait).', 'Évasion antérieure au plus-que-parfait (s’était échappé) et décor simultané maintenu à l’imparfait (tondait).'),
        },
      ),
      dict(
        'La porte-parole a confirmé que les réparations se termineraient la semaine suivante.',
        {
          voice: 'm',
          hint: b('Watch plural conditional ending -aient on se termineraient and la semaine suivante.', 'Attention à la terminaison -aient du conditionnel pluriel (« se termineraient ») et à « la semaine suivante ».'),
        },
      ),
      write(
        b('Guided Section A Task: Turn Witness Notes into a Press Paragraph (85-125 words)', 'Atelier Section A : rédiger une brève à partir de témoignages (85-125 mots)'),
        b('Convert these raw witness quotes from a neighbourhood bakery power outage into a polished Section A press paragraph (85-125 words): « J’ai entendu un grand bruit hier vers 5 h du matin. Le courant est encore coupé aujourd’hui dans toute la rue ! Je rouvrirai demain matin à 7 h. » Use at least 2 backshifted indirect quotes + time markers and 1 short direct quote.', 'Transformez ces notes brutes d’une boulangère touchée par une panne de courant en paragraphe journalistique fluide (85 à 125 mots) : « J’ai entendu un grand bruit hier vers 5 h du matin. Le courant est encore coupé aujourd’hui dans toute la rue ! Je rouvrirai demain matin à 7 h. » Intégrez au moins 2 citations indirectes transposées (temps + repères) et 1 courte réplique directe.'),
        85,
        125,
        [
          b('Accurate backshifts (avait entendu, restait coupée, rouvrirait) and time shifts (la veille, ce jour-là, le lendemain)', 'Concordance des temps et repères temporels exacts (la veille, ce jour-là, le lendemain)'),
          b('One natural brief direct quote formatted with French « … »', 'Une courte citation vivante entre guillemets français « … »'),
          b('Coherent journalistic voice + 85-125 words', 'Ton journalistique naturel et longueur respectée (85-125 mots)'),
        ],
        'Interrogée devant son commerce, la boulangère a confié qu’elle avait entendu un grand bruit la veille vers cinq heures du matin alors qu’elle préparait les premiers pains. Elle a également expliqué que l’électricité restait coupée dans toute la rue ce jour-là, ce qui avait retardé les livraisons habituelles. Malgré cet imprévu, la commerçante a assuré aux habitants du quartier qu’elle rouvrirait sa boutique dès le lendemain matin à sept heures. « Sans les clients fidèles qui sont venus nous soutenir malgré le froid, la journée aurait été bien plus difficile », a-t-elle ajouté avec reconnaissance.',
        {
          phrases: ['a confié qu’elle avait entendu… la veille', 'a expliqué que… restait coupée… ce jour-là', 'a assuré… qu’elle rouvrirait… dès le lendemain', '« … », a-t-elle ajouté'],
          modelNote: b('Notice how routine timeline details flow smoothly in indirect speech while the warm closing remark stays in direct speech for emotional impact.', 'Les repères factuels passent au discours indirect fluide tandis que le remerciement final garde la chaleur du discours direct.'),
        },
      ),
      say(
        'La responsable a rappelé aux employés de vérifier chaque adresse avant d’envoyer le courriel.',
        b('The manager reminded employees to check every address before sending the email.', 'La responsable a rappelé aux employés de vérifier chaque adresse avant d’envoyer le courriel.'),
        { tip: b('Link « aux employés » smoothly and pause gently before « avant d’envoyer ».', 'Faites la liaison « aux employés » et marquez une respiration légère avant « avant d’envoyer ». ') },
      ),
      pairs(
        P.match,
        [
          ['nier que', b('to deny that', 'affirmer que quelque chose est faux')],
          ['avertir quelqu’un de', b('to warn someone to / about', 'prévenir d’un danger ou changement')],
          ['supplier quelqu’un de', b('to beg / plead with someone to', 'demander avec insistance')],
          ['rappeler à quelqu’un de', b('to remind someone to', 'faire revenir à la mémoire une consigne')],
          ['confirmer que', b('to confirm that', 'valider officiellement une information')],
        ],
      ),
    ],
    [
      b('Use indirect speech for factual timelines and save one brief direct quote for vivid human emotion.', 'Réservez le discours indirect aux faits et gardez une courte citation directe pour l’émotion humaine.'),
      b('Remember the exact preposition for commands: demander à quelqu’un de, rappeler à quelqu’un de, interdire à quelqu’un de.', 'Maîtrisez les prépositions de consigne : demander à quelqu’un de, rappeler à quelqu’un de, prier quelqu’un de.'),
      b('Check every time adverb (hier/la veille, demain/le lendemain) before finalizing any press summary.', 'Relisez toujours les repères temporels (la veille, ce jour-là, le lendemain) avant de valider un article.'),
    ],
    [
      ['un imprévu', b('an unforeseen event / hiccup', 'événement inattendu qui complique un projet')],
      ['tondre la pelouse', b('to mow the lawn', 'couper l’herbe du jardin')],
      ['l’arrondissement (m.)', b('city borough / district', 'division administrative d’une grande ville')],
      ['avec reconnaissance', b('gratefully / with gratitude', 'avec un sentiment de gratitude')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-09-l5-devoir-note', 'tef26-gr-09-l5-devoir-note-discours-rapporte'],
    b('Graded TEF Assignment: Reported Speech', 'Devoir noté type TEF : discours rapporté'),
    b('Complete a timed TEF B1 test covering press quotes, single-play listening, indirect questions, conjugation, and dictation.', 'Réussir un devoir noté chronométré type TEF B1 : presse, écoutes uniques, questions indirectes, conjugaison et dictée.'),
    [
      b('Track exact speaker commitments and timelines inside timed TEF articles and audio reports', 'Suivre engagements et chronologie des intervenants dans les articles et écoutes du TEF'),
      b('Choose exact tense shifts, pronouns, and link words under timed exam conditions', 'Appliquer sous chrono la concordance des temps, les pronoms et les mots introducteurs'),
      b('Synthesize reading, listening, and dictation accurately without negative-marking hesitation', 'Valider la synthèse lecture, écoute et dictée sans perdre de temps'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Reported Speech & Witness Quotes', 'Devoir noté type TEF : discours rapporté et témoignages'),
        b(
          'Final assessment protocol:\n- **Reading items**: 50-55 s suggested timers.\n- **Listening clips**: single-play focus (40-45 s timer).\n- **Zero penalty** for wrong answers in the 2026 TEF: trace every pronoun back to the speaker and check every time shift!',
          'Consignes d’examen pour ce devoir noté :\n- **Lecture (CE)** : repères de 50 à 55 s.\n- **Écoute (CO)** : écoute unique simulée (40 à 45 s).\n- **Zéro pénalité** pour erreur au TEF 2026 : rattachez toujours chaque pronom à la bonne personne et vérifiez la concordance des temps !',
        ),
      ),
      doc(
        DOC_TROIS_RIVIERES,
        b('According to the Trois-Rivières report, what caused the water outage and when did the site manager say pressure would return to normal?', 'Selon l’article de Trois-Rivières, qu’est-ce qui a provoqué la coupure et quand la pression devait-elle redevenir normale ?'),
        [
          b('A main pipe burst from freezing; normal pressure was promised for that afternoon.', 'Une conduite principale avait cédé sous le gel ; un retour à la normale était garanti ce jour-là en fin d’après-midi.'),
          b('Crews shut off the main line on purpose; normal pressure would return two days later.', 'Les équipes ont coupé l’eau volontairement ; la pression devait revenir deux jours plus tard.'),
          b('Freezing temperatures slowed work down; residents waited until the next morning.', 'Le gel a ralenti le chantier ; les habitants ont attendu jusqu’au lendemain matin.'),
          b('City hall repaired the pipe Tuesday morning before freezing weather arrived.', 'La mairie avait réparé la conduite mardi matin avant l’arrivée du gel.'),
        ],
        {
          timer: 50,
          explain: b('« une conduite principale avait cédé sous l’effet du gel » + « redeviendrait normale ce jour-là en fin d’après-midi ».', 'La cause est le gel (avait cédé) et le retour à la normale était prévu ce jour-là en fin d’après-midi.'),
        },
      ),
      hear(
        'Le conseiller municipal vient de résumer l’entretien qu’il a eu avec les entrepreneurs chargés du parc. Ces derniers lui ont assuré qu’ils avaient déjà commandé les nouveaux bancs en bois et qu’ils commenceraient l’installation la semaine suivante, à condition que le terrain soit suffisamment sec.',
        b('What did the contractors assure the city councillor?', 'Qu’est-ce que les entrepreneurs ont assuré au conseiller municipal ?'),
        [
          b('They had already ordered the wooden benches and would begin installation the following week if the ground was dry enough.', 'Qu’ils avaient déjà commandé les bancs en bois et commenceraient la pose la semaine suivante si le terrain était assez sec.'),
          b('They would order the wooden benches next week once the ground dried out.', 'Qu’ils commanderaient les bancs la semaine suivante dès que le terrain serait sec.'),
          b('They had finished installing the benches before speaking with city hall.', 'Qu’ils avaient déjà posé les bancs avant leur entretien avec la mairie.'),
          b('They asked the councillor to postpone the park project until next month.', 'Ils ont demandé au conseiller de reporter le projet au mois suivant.'),
        ],
        {
          timer: 40,
          voice: 'm2',
          explain: b('« avaient déjà commandé » (prior) + « commenceraient l’installation la semaine suivante » (conditional + shifted week marker).', 'Deux faits nets : commande déjà effectuée (avaient commandé) et pose prévue la semaine suivante (commenceraient).'),
        },
      ),
      mc(
        P.word,
        ['si', 'que', 'est-ce que', 'ce qui'],
        {
          fr: 'Le directeur administratif souhaite savoir ___ tous les stagiaires ont déjà remis leur rapport final.',
          timer: 30,
          explain: b('Yes/no indirect question (Ont-ils remis leur rapport ? -> savoir si…) - never que or est-ce que!', 'Question fermée indirecte après « savoir » : on emploie obligatoirement « si ».'),
        },
      ),
      mc(
        P.form,
        [
          'Il a prévenu son équipe qu’il ne pourrait pas assister à la réunion du lendemain.',
          'Il a prévenu son équipe qu’il ne pourra pas assister à la réunion de demain.',
          'Il a prévenu son équipe qu’il n’a pas pu assister à la réunion du lendemain.',
          'Il a prévenu son équipe qu’il ne pouvait pas assister demain.',
        ],
        {
          fr: 'Transposez : Il a prévenu son équipe : « Je ne pourrai pas assister à la réunion de demain. »',
          timer: 30,
          explain: b('Futur simple (pourrai) shifts to conditionnel présent (pourrait) and demain shifts to du lendemain.', 'Le futur « pourrai » recule au conditionnel « pourrait » et « demain » devient « du lendemain ».'),
        },
      ),
      conj(
        'prévenir',
        b('passé composé', 'passé composé'),
        [
          ['j’', 'ai prévenu'],
          ['tu', 'as prévenu'],
          ['il / elle', 'a prévenu'],
          ['nous', 'avons prévenu'],
          ['vous', 'avez prévenu'],
          ['ils / elles', 'ont prévenu'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate prévenir in the passé composé (like venir, but transitive with avoir!).', 'Conjuguez prévenir au passé composé (attention : auxiliaire avoir !).'),
          explain: b('Trap alert: venir takes être, but transitive prévenir someone takes AVOIR + prévenu!', 'Piège classique : venir prend être, mais « prévenir quelqu’un » prend AVOIR + prévenu !'),
        },
      ),
      gap(
        P.completeText,
        'Un passant a expliqué aux policiers qu’il ___ un vélo abandonné devant la gare une heure plus tôt. Le chef de poste lui a demandé ___ calmement sur le trottoir et a ajouté qu’une patrouille ___ vérifier le numéro de série.',
        [['avait vu'], ['d’attendre'], ['viendrait']],
        {
          choices: [
            ['avait vu', 'a vu', 'verrait'],
            ['d’attendre', 'attendre', 'qu’attendre'],
            ['viendrait', 'viendra', 'vient'],
          ],
          explain: b('Earlier sighting -> plus-que-parfait (avait vu); indirect command -> demander de + infinitif (d’attendre); promised action -> conditionnel (viendrait).', 'Fait antérieur (avait vu), consigne (demander d’attendre), action future rapportée (viendrait).'),
        },
      ),
      ord(
        P.order,
        'La journaliste a demandé ce que les habitants pensaient du nouveau règlement.',
        {
          tr: b('The journalist asked what residents thought of the new regulation.', 'La journaliste a demandé ce que les habitants pensaient du nouveau règlement.'),
          extra: ['qu’est-ce'],
          explain: b('Open question « Qu’est-ce que les habitants pensent… ? » -> ce que + subject + imparfait.', '« Qu’est-ce que » devient « ce que » suivi du sujet et du verbe à l’imparfait.'),
        },
      ),
      doc(
        DOC_SYNDICAT,
        b('What did the HR director promise according to the staff committee note?', 'Qu’a promis le directeur des ressources humaines selon la note du comité ?'),
        [
          b('He would review each department over the following month and announce his final decision before summer holidays.', 'Qu’il examinerait chaque service le mois suivant et communiquerait sa décision finale avant les vacances d’été.'),
          b('He had already approved flexible hours for every department starting that afternoon.', 'Qu’il avait déjà approuvé les horaires flexibles pour tous les services.'),
          b('He asked the staff committee to submit new proposals after summer holidays.', 'Qu’il demandait au comité de déposer de nouvelles propositions après l’été.'),
          b('He denied having received the committee’s proposals on flexible schedules.', 'Qu’il niait avoir reçu les propositions du comité sur les horaires.'),
        ],
        {
          timer: 55,
          explain: b('« qu’il examinerait chaque service au cours du mois suivant et a promis qu’il communiquerait sa décision finale avant les vacances d’été. »', 'Le conditionnel après « a promis que » exprime exactement son engagement futur dans le passé.'),
        },
      ),
      hear(
        'Ici la chronique mobilité. Une cycliste que nous avons jointe ce matin nous a confié qu’une voiture lui avait coupé la route la veille rue Sainte-Catherine alors qu’elle portait pourtant un gilet fluorescent. Elle a supplié les automobilistes de toujours vérifier leur angle mort avant d’ouvrir leur portière.',
        b('What did the cyclist urge drivers to do?', 'Qu’a supplié la cycliste aux automobilistes de faire ?'),
        [
          b('Always check their blind spot before opening a car door.', 'De toujours vérifier leur angle mort avant d’ouvrir leur portière.'),
          b('Wear reflective vests along Sainte-Catherine Street at night.', 'De porter un équipement visible rue Sainte-Catherine le soir.'),
          b('Slow down when approaching bike lanes during rush hour.', 'De ralentir à l’approche des pistes cyclables aux heures de pointe.'),
          b('Avoid turning onto Sainte-Catherine Street in heavy traffic.', 'D’éviter de tourner rue Sainte-Catherine en cas de trafic dense.'),
        ],
        {
          timer: 45,
          voice: 'f',
          explain: b('« Elle a supplié les automobilistes de toujours vérifier leur angle mort avant d’ouvrir leur portière. »', 'L’infinitif introduit par « supplié… de » donne la recommandation exacte.'),
        },
      ),
      dict(
        'Le commerçant a précisé qu’il avait fermé sa boutique la veille plus tôt que d’habitude.',
        {
          voice: 'm',
          hint: b('Capstone dictation: watch « plus tôt » (earlier, two words) and « d’habitude ».', 'Dictée finale : attention à « plus tôt » (en deux mots pour le temps) et à « la veille ».'),
        },
      ),
    ],
    [
      b('In past-tense reporting, track the 3-step shift: présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel.', 'En discours rapporté au passé, vérifiez toujours : présent -> imparfait, passé composé -> plus-que-parfait, futur -> conditionnel.'),
      b('Watch auxiliary traps: venir takes être, while prévenir (to warn/notify) takes avoir.', 'Attention à l’auxiliaire : « prévenir quelqu’un » se conjugue avec AVOIR (il a prévenu).'),
      b('Convert time anchors consistently (aujourd’hui -> ce jour-là, hier -> la veille, demain -> le lendemain, mois prochain -> mois suivant).', 'Convertissez tous les repères temporels avec cohérence dans un même paragraphe.'),
    ],
    [
      ['la conduite d’eau', b('water main / pipe', 'gros tuyau distribuant l’eau')],
      ['céder', b('to give way / burst / break', 'se rompre sous une pression ou le gel')],
      ['l’angle mort (m.)', b('blind spot (driving)', 'zone non visible dans les rétroviseurs')],
      ['la portière', b('car door', 'porte d’une voiture')],
      ['plus tôt', b('earlier (in time)', 'avant l’heure prévue ou habituelle')],
    ],
  ),
];

export default lessons;

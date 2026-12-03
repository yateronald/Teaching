import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Bridge the gap from B2 to C1 / NCLC 9-10 in TEF Expression Écrite Section B. You will replace mechanical B2 transition formulas with organic thematic links, execute subtle concessions and reversals without straw-manning, adopt rhetorical restraint, and master high-precision verb-noun collocations.',
    'Franchissez le palier du B2 vers le C1 / NCLC 9-10 en section B de l’expression écrite du TEF. Vous remplacerez les connecteurs mécaniques par des transitions organiques, maîtriserez la concession et le retournement argumentatif sans caricature, et adopterez la sobriété rhétorique propre aux meilleurs textes.',
  ),
  outcomes: [
    b('Replace mechanical connectors (Tout d’abord, Ensuite, Enfin) with organic C1 thematic linking', 'Remplacer les connecteurs scolaires (Tout d’abord, Ensuite, Enfin) par des reprises thématiques C1'),
    b('Build fair steel-man concessions and judo refutations with flawless subjunctive accuracy', 'Construire concessions loyales et retournements argumentatifs avec une syntaxe irréprochable'),
    b('Trade B2 hyperbole for restrained C1 authority and natural verb-noun collocations', 'Remplacer l’emphase B2 par une sobriété C1 nuancée et des collocations exactes'),
    b('Write seamless 205-260 word NCLC 9-10 reader letters free of memorized templates', 'Rédiger des lettres NCLC 9-10 de 205 à 260 mots fluides et sans moule préfabriqué'),
  ],
};

const DOC_TRANSITIONS_REVISE: Doc = {
  look: 'letter',
  title: b('Comparaison stylistique : Lier deux paragraphes', 'Comparaison stylistique : Lier deux paragraphes'),
  text: 'Version A : « Ensuite, les trajets quotidiens fatiguent aussi les salariés. En plus, les transports restent parfois lents. »\n\nVersion B : « À cette usure professionnelle s’ajoute le coût humain des déplacements contraints : lorsque la saturation des réseaux allonge chaque journée, la souplesse horaire devient un facteur direct de santé. »',
};

const DOC_JUDO_REBUTTAL: Doc = {
  look: 'letter',
  title: b('Extrait C1 : Le retournement argumentatif', 'Extrait C1 : Le retournement argumentatif'),
  text: 'Les partisans du CV anonyme soulignent avec raison le poids persistant des préjugés lors du premier tri. C’est précisément parce que ces biais opèrent à plusieurs étapes qu’un masque nominal demeure insuffisant : dès l’entretien ou l’examen du parcours associatif, les stéréotypes ressurgissent intacts.',
};

const DOC_COLLOCATIONS_POLISH: Doc = {
  look: 'article',
  title: b('Atelier de sobriété : Corriger l’excès', 'Atelier de sobriété : Corriger l’excès'),
  text: 'Brouillon : « Cette loi catastrophique est totalement impossible et va détruire absolument toutes les petites entreprises de notre pays. »\nRévision C1 : « Si l’intention initiale mérite d’être saluée, sa portée uniforme risque d’induire des effets pervers sur les structures de proximité aux marges étroites. »',
};

const DOC_SUJET_CV_ANONYME: Doc = {
  look: 'article',
  title: b('Sujet C1 : Recrutement anonyme obligatoire', 'Sujet C1 : Recrutement anonyme obligatoire'),
  text: '« Le recrutement anonyme obligatoire devrait s’imposer dans toutes les grandes entreprises pour garantir l’égalité des chances. »\nRédigez une lettre au journal (205 à 260 mots) sans connecteurs scolaires mécaniques.',
};

const DOC_EXAM_SUBVENTIONS_CULTURE: Doc = {
  look: 'article',
  title: b('Sujet type TEF C1 : Subventions culturelles', 'Sujet type TEF C1 : Subventions culturelles'),
  text: '« Les pouvoirs publics devraient réserver leurs subventions culturelles aux pratiques populaires plutôt qu’aux institutions jugées élitistes. »\nRédigez une lettre argumentée au journal (205 à 260 mots) de niveau NCLC 9-10.',
};

const C = 'tef26-eeb-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-08-l1-organic-c1-transitions', 'tef26-eeb-08-l1-transitions-organiques-c1'],
    b('Dropping mechanical B2 connectors for C1 cohesion', 'Remplacer les connecteurs scolaires par des transitions C1'),
    b('Weave paragraphs together with conceptual echoes and natural pivots instead of Tout d’abord / Ensuite / Enfin.', 'Relier les paragraphes par reprises conceptuelles et pivots naturels au lieu de Tout d’abord / Ensuite / Enfin.'),
    [
      b('Diagnose why stacked B2 list markers create a mechanical template ceiling at NCLC 8', 'Comprendre pourquoi l’empilement Tout d’abord / Ensuite / Enfin plafonne la note'),
      b('Chain paragraphs through anaphoric nouns (« À cette limite s’ajoute… », « Un tel constat… »)', 'Enchaîner les idées par reprises nominales (« À cette limite s’ajoute… », « Un tel constat… »)'),
      b('Open conclusions cleanly without « En conclusion, je pense que… »', 'Ouvrir la conclusion avec naturel sans « En conclusion, je pense que… »'),
    ],
    12,
    [
      exam(
        b('Why mechanical templates cap scores below NCLC 9', 'Pourquoi les moules scolaires plafonnent sous le NCLC 9'),
        b(
          'At B2, *Tout d’abord, Ensuite, Enfin, En conclusion* keeps your structure clear. Yet at **C1 / NCLC 9-10**, examiners spot **pre-memorized scaffolds** immediately. True C1 cohesion ties each new paragraph to the **previous concept** using **demonstrative reprise** (*À cette contrainte s’ajoute…*, *Une telle lecture néglige…*) rather than numbered signposts.',
          'Au niveau B2, *Tout d’abord, Ensuite, Enfin, En conclusion* sécurise le plan. Mais pour atteindre **C1 / NCLC 9-10**, le jury repère vite les **squelettes préfabriqués**. La cohérence C1 relie chaque paragraphe à l’**idée précédente** par une **reprise conceptuelle** (*À cette limite s’ajoute…*, *Une telle approche néglige…*).',
        ),
      ),
      card(
        b('Four organic C1 linking moves', 'Quatre enchaînements organiques de niveau C1'),
        b(
          'Replace rigid sequence words with links that explain **how** the next idea deepens or answers the prior one:',
          'Remplacez les marqueurs numériques par des liens qui montrent **comment** l’idée suivante prolonge ou nuance la précédente :',
        ),
        {
          ex: [
            ['Reprise anaphorique', b('« Cette illusion d’équité masque toutefois… » (picks up the last idea via a noun).', '« Cette illusion d’équité masque toutefois… » (reprend l’idée précédente par un nom).')],
            ['Addition par élargissement', b('« À cet écueil technique s’ajoute un coût humain… » (moves from technical to human impact).', '« À cet écueil technique s’ajoute un enjeu humain… » (passe de la technique à l’humain).')],
            ['Pivot d’approfondissement', b('« Loin de corriger ce déséquilibre, la mesure risque de l’accentuer. »', '« Loin de corriger ce déséquilibre, la mesure risque de l’accentuer. »')],
            ['Chute sans étiquette', b('« Dès lors, l’enjeu consiste moins à… qu’à… » (replaces « En conclusion »).', '« Dès lors, l’enjeu consiste moins à… qu’à… » (remplace « En conclusion »).')],
          ],
        },
      ),
      flash(
        b('High-value C1 linking expressions', 'Articulations C1 naturelles et variées'),
        [
          ['à cet égard', b('in this respect / regarding this point', 'sur ce plan précis, à ce propos')],
          ['à cette limite s’ajoute', b('to this limitation is added…', 'complète l’objection précédente sans « de plus »')],
          ['force est de constater', b('one must acknowledge that', 'il faut bien reconnaître que')],
          ['il n’en demeure pas moins', b('nevertheless / even so', 'cela n’empêche pas que (nuance ferme)')],
          ['loin de + infinitif', b('far from doing X', 'au lieu d’avoir l’effet annoncé')],
          ['dès lors', b('consequently / from then on', 'à partir de ce constat, par conséquent')],
        ],
      ),
      doc(
        DOC_TRANSITIONS_REVISE,
        b('How does Version B achieve stronger C1 cohesion without using « Ensuite » or « En plus »?', 'Comment la version B obtient-elle une meilleure cohérence C1 sans « Ensuite » ni « En plus » ?'),
        [
          b('It bridges directly from the prior point via « À cette usure professionnelle s’ajoute… » and shows a causal link to health.', 'Elle s’ancre dans le point précédent via « À cette usure professionnelle s’ajoute… » et montre le lien causal avec la santé.'),
          b('It adds three bullet points and shortens every verb into the imperative.', 'Elle ajoute trois puces et met tous les verbes à l’impératif.'),
          b('It repeats the exact word « aussi » twice to emphasize emotion.', 'Elle répète deux fois « aussi » pour marquer l’émotion.'),
          b('It changes the subject completely from work schedules to subway ticket prices.', 'Elle change totalement de sujet pour parler du prix des billets de métro.'),
        ],
        {
          timer: 40,
          explain: b('Anaphoric summary ("À cette usure professionnelle") carries the reader forward seamlessly into commuting strain.', 'La reprise nominale « À cette usure professionnelle » tisse un pont logique naturel vers la fatigue des trajets.'),
        },
      ),
      sort(
        b('Classify these paragraph openings: Mechanical B2 Template vs Organic C1 Transition.', 'Classez ces débuts de paragraphe : Moule mécanique B2 ou Transition organique C1.'),
        [b('Mechanical B2 template', 'Moule mécanique B2'), b('Organic C1 transition', 'Transition organique C1')],
        [
          ['Ensuite, pour mon deuxième argument, je vais parler du coût financier.', 0],
          ['À cet écueil financier s’ajoute une difficulté pratique rarement anticipée.', 1],
          ['En conclusion, voici pourquoi je suis contre cette nouvelle règle.', 0],
          ['Une telle lecture élude pourtant la question de l’accès territorial.', 1],
          ['Tout d’abord, il est évident que chacun a son opinion sur ce thème.', 0],
          ['Loin d’apaiser les tensions, une interdiction uniforme risquerait de les raviver.', 1],
        ],
      ),
      mc(
        P.best,
        [
          b('Au-delà de ce tri initial sur dossier, la phase d’entretien réintroduit souvent les mêmes réflexes inconscients.', 'Au-delà de ce tri initial sur dossier, la phase d’entretien réintroduit souvent les mêmes réflexes inconscients.'),
          b('Deuxièmement, après le papier, il y a l’entretien d’embauche qui pose aussi problème.', 'Deuxièmement, après le papier, il y a l’entretien d’embauche qui pose aussi problème.'),
          b('En plus de ça, quand les candidats parlent face au patron, c’est difficile aussi.', 'En plus de ça, quand les candidats parlent face au patron, c’est difficile aussi.'),
          b('Finalement, j’ajoute un autre point sur l’entretien oral dans les entreprises.', 'Finalement, j’ajoute un autre point sur l’entretien oral dans les entreprises.'),
        ],
        {
          fr: 'Quel enchaînement C1 fait passer le lecteur du tri anonyme des CV à l’étape de l’entretien ?',
          explain: b('« Au-delà de ce tri initial » sums up the prior paragraph cleanly while progressing chronologically to the interview stage.', '« Au-delà de ce tri initial » condense le paragraphe précédent tout en assurant la progression logique vers l’entretien.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Tout d’abord, les jeunes manquent d’expérience.', 'Force est de reconnaître que les débutants peinent à valoriser un parcours court.'],
          ['Ensuite, cela coûte cher aux petites entreprises.', 'À cette contrainte s’ajoute une charge administrative lourde pour les PME.'],
          ['Enfin, les lois ne suffisent pas toutes seules.', 'Encore faudrait-il accompagner le texte d’outils de formation concrets.'],
          ['En conclusion, il faut trouver un juste milieu.', 'Dès lors, la solution réside moins dans la contrainte que dans l’accompagnement.'],
          ['Par contre, l’idée de départ est plutôt bonne.', 'Si l’intention initiale mérite d’être saluée, sa mise en œuvre reste perfectible.'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Une telle ___ du problème séduit par sa simplicité ; à ___ , une démarche nuancée reconnaît que la seule anonymisation ___ les inégalités scolaires antérieures.',
        [['lecture'], ['l’inverse'], ['élude']],
        {
          choices: [
            ['lecture', 'écriture', 'preuve'],
            ['l’inverse', 'cause', 'tort'],
            ['élude', 'guérit', 'confirme'],
          ],
          explain: b('« Une telle lecture » (such an interpretation/reading of the issue), « à l’inverse » (conversely), and « élude » (sidesteps/ignores).', '« Une telle lecture », « à l’inverse » et le verbe C1 « éluder » (contourner, laisser de côté).'),
        },
      ),
      ord(
        P.order,
        'Une telle approche élude toutefois les inégalités de départ entre candidats .',
        {
          tr: b('Such an approach nevertheless sidesteps starting inequalities among candidates.', 'Une telle approche élude toutefois les inégalités de départ entre candidats.'),
          extra: ['toujours'],
          explain: b('Demonstrative subject (« Une telle approche ») + transitive verb (« élude ») + post-verbal pivot (« toutefois »).', 'Reprise démonstrative + verbe précis « élude » + pivot « toutefois » placé après le verbe.'),
        },
      ),
      conj(
        'valoir',
        b('Present tense (evaluating merits / vaut mieux)', 'Présent (valoir mieux : comparaison et jugement C1)'),
        [
          ['je', 'vaux'],
          ['tu', 'vaux'],
          ['il / elle', 'vaut'],
          ['nous', 'valons'],
          ['vous', 'valez'],
          ['ils / elles', 'valent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice -x in singular (je vaux, tu vaux) and -t in 3rd singular (il vaut), switching back to -l- in plural.', 'Singulier en -x, -x, -t (il vaut mieux) ; pluriel régulier en -l- (nous valons, ils valent).'),
        },
      ),
      say(
        'À cet écueil technique s’ajoute une difficulté humaine que le seul anonymat ne saurait résoudre.',
        b('To this technical pitfall is added a human difficulty that anonymity alone cannot solve.', 'À cet écueil technique s’ajoute une difficulté humaine que le seul anonymat ne saurait résoudre.'),
        { tip: b('Keep the inversion "s’ajoute une difficulté" smooth and unhurried.', 'Enchaînez avec fluidité l’inversion verbale « À cet écueil s’ajoute… ».') },
      ),
    ],
    [
      b('Drop Tout d’abord / Ensuite / Enfin / En conclusion; link paragraphs via demonstrative noun phrases.', 'Supprimez les marqueurs scolaires ; reliez vos paragraphes par des reprises nominales (Cette limite, Un tel constat).'),
      b('Place « toutefois » or « néanmoins » right after the finite verb for natural C1 rhythm.', 'Placez « toutefois » ou « néanmoins » juste après le verbe conjugué pour gagner en fluidité C1.'),
      b('End with « Dès lors » or « Aussi convient-il de… » rather than « En conclusion ».', 'Préférez « Dès lors » ou « Aussi convient-il de… » à « En conclusion ».'),
    ],
    [
      ['une lecture (d’un enjeu)', b('a reading / interpretation of an issue', 'manière d’analyser ou d’interpréter une situation')],
      ['éluder', b('to sidestep / evade', 'laisser volontairement ou maladroitement de côté')],
      ['un écueil', b('a pitfall / stumbling block', 'obstacle caché qui compromet une démarche')],
      ['dès lors', b('consequently / that being so', 'à partir de ce fait, par voie de conséquence')],
      ['une reprise anaphorique', b('anaphoric noun bridge', 'groupe nominal qui reprend une idée précédente pour l’enchaîner')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-08-l2-surgical-concession-refutation', 'tef26-eeb-08-l2-concession-et-refutation-subtile'],
    b('Surgical concession & refutation without straw-men', 'Concession chirurgicale et réfutation subtile'),
    b('Grant the opponent’s strongest premise and turn it to your own conclusion without grammatical traps.', 'Accorder le meilleur point adverse et le retourner vers sa propre thèse sans faute de syntaxe.'),
    [
      b('Master the Judo refutation: validate the opponent’s goal, then show why their tool fails it', 'Maîtriser le retournement argumentatif : valider l’objectif adverse puis montrer l’échec du moyen proposé'),
      b('Eliminate straw-man caricatures and self-defeating concessions', 'Éviter la caricature de l’adversaire et les concessions qui ruinent votre thèse'),
      b('Fix classic C1 concession traps (malgré que, subjunctive after quoique/bien que, conditional after quand bien même)', 'Éviter les pièges classiques (malgré que, subjonctif après quoique/bien que, conditionnel après quand bien même)'),
    ],
    12,
    [
      trap(
        b('Straw-men, self-sabotage, and « malgré que »', 'Caricature, auto-sabotage et faute sur « malgré que »'),
        b(
          'Three traps ruin C1 concessions: **1. Caricaturing** the other side (*« Ceux qui défendent cette idée méprisent la justice »*); **2. Conceding too much** without pivoting back; **3. Writing « malgré que »** (always replace with **bien que / quoique + subjonctif**, or **malgré + nom**). Also watch **quand bien même**, which pairs with the **conditional** (*Quand bien même cette loi passerait…*).',
          'Trois écueils cassent l’effet C1 : **1. Caricaturer** l’autre camp ; **2. Concéder sans répliquer** ; **3. Écrire « malgré que »** (employez **bien que / quoique + subjonctif** ou **malgré + nom**). Notez aussi que **quand bien même** appelle le **conditionnel** (*Quand bien même cette loi passerait…*).',
        ),
      ),
      tip(
        b('The C1 Judo Refutation formula', 'La technique du retournement argumentatif'),
        b(
          'Instead of fighting your opponent’s values, adopt them to refute their method: **« C’est précisément parce que [objectif partagé] exige [condition] que [mesure proposée] demeure insuffisante. »** Readers feel persuaded rather than lectured.',
          'Au lieu de nier les valeurs adverses, appuyez-vous dessus pour écarter leur outil : **« C’est précisément parce que [objectif commun] suppose [exigence] que [la mesure proposée] reste insuffisante. »** L’argument paraît irréfutable.',
        ),
      ),
      flash(
        b('High-level C1 concession & refutation frames', 'Tournures C1 de concession et de réfutation'),
        [
          ['quoique + subjonctif', b('although + subjunctive (exact synonym of bien que)', 'bien que (toujours suivi du subjonctif)')],
          ['quand bien même + cond.', b('even if + conditional', 'même dans l’hypothèse où (+ conditionnel)')],
          ['loin d’infirmer', b('far from disproving', 'sans contredire (au contraire, cela renforce)')],
          ['prêter le flanc à', b('to lay oneself open to (criticism)', 's’exposer facilement à un reproche')],
          ['faire fi de', b('to disregard completely', 'négliger délibérément un élément essentiel')],
          ['battre en brèche', b('to refute / undermine strongly', 'contester solidement une idée reçue')],
        ],
      ),
      doc(
        DOC_JUDO_REBUTTAL,
        b('What makes this C1 refutation far stronger than a simple « Mais je ne suis pas d’accord »?', 'Qu’est-ce qui rend cette réfutation C1 nettement plus forte qu’un simple « Mais je suis contre » ?'),
        [
          b('It embraces the opponent’s genuine premise (persistent bias) and uses it to prove why name-blinding alone falls short.', 'Elle reprend la prémisse juste de l’adversaire (poids des préjugés) pour prouver que masquer le seul nom reste insuffisant.'),
          b('It accuses recruiters of deliberately breaking every employment law.', 'Elle accuse tous les recruteurs de violer délibérément les lois du travail.'),
          b('It abandons the author’s thesis and admits anonymous CVs solve everything.', 'Elle abandonne sa thèse pour conclure que le CV anonyme résout tout.'),
          b('It avoids explaining what happens after the first paper screening.', 'Elle évite d’expliquer ce qui se passe après le premier tri sur dossier.'),
        ],
        {
          timer: 40,
          explain: b('« C’est précisément parce que ces biais opèrent à plusieurs étapes… » turns the premise of bias into proof that broader reform is needed.', '« C’est précisément parce que… » transforme l’existence des biais en preuve des limites d’un simple masque nominal.'),
        },
      ),
      mc(
        P.form,
        [
          b('Quoique l’intention soit louable, cette réforme risque de prêter le flanc à des contournements rapides.', 'Quoique l’intention soit louable, cette réforme risque de prêter le flanc à des contournements rapides.'),
          b('Malgré que l’intention est louable, cette réforme risque de prêter le flanc à des contournements rapides.', 'Malgré que l’intention est louable, cette réforme risque de prêter le flanc à des contournements rapides.'),
          b('Bien que l’intention est louable, cette réforme risque de prêter le flanc à des contournements rapides.', 'Bien que l’intention est louable, cette réforme risque de prêter le flanc à des contournements rapides.'),
          b('Quoique l’intention sera louable, cette réforme risque de prêter le flanc à des contournements rapides.', 'Quoique l’intention sera louable, cette réforme risque de prêter le flanc à des contournements rapides.'),
        ],
        {
          explain: b('« Quoique » and « Bien que » require the subjunctive (« soit »), never indicative (« est », « sera »), and avoid « malgré que ».', '« Quoique » et « Bien que » exigent le subjonctif (« soit »), jamais « malgré que » ni l’indicatif.'),
        },
      ),
      sort(
        b('Evaluate each concession sentence as Steel-man Reversal, Straw-man Caricature, or Grammar Error.', 'Classez chaque phrase : Retournement loyal, Caricature ou Erreur grammaticale.'),
        [b('Steel-man + Judo reversal', 'Retournement loyal C1'), b('Straw-man caricature', 'Caricature (à bannir)'), b('Grammar error', 'Erreur de syntaxe')],
        [
          ['C’est précisément parce que l’égalité compte qu’un geste symbolique ne suffit pas.', 0],
          ['Les défenseurs de cette loi ne comprennent rien au monde du travail réel.', 1],
          ['Malgré que le projet semble juste, il manque de moyens concrets.', 2],
          ['On saluera le souci d’équité qui anime ce texte, sans toutefois valider son outil.', 0],
          ['Bien que les chiffres restent clairs, personne ne réagit.', 2],
          ['Cette idée absurde vise uniquement à punir les créateurs de richesse.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ le dispositif ___ sincèrement motivé par l’équité, il ne ___ masquer à lui seul les disparités géographiques et scolaires ; c’est pourquoi une réforme globale s’impose.',
        [['Quoique'], ['soit'], ['saurait']],
        {
          choices: [
            ['Quoique', 'Malgré', 'Parce que'],
            ['soit', 'est', 'sera'],
            ['saurait', 'sait', 'peut'],
          ],
          explain: b('« Quoique + subjunctive (soit) » + formal modal « ne saurait + infinitive » (cannot possibly).', '« Quoique » appelle le subjonctif « soit », complété par le conditionnel soutenu « ne saurait ».'),
        },
      ),
      ord(
        P.order,
        'Quand bien même cette réforme serait votée , son application resterait fragile .',
        {
          tr: b('Even if this reform were passed, its enforcement would remain fragile.', 'Quand bien même cette réforme serait votée, son application resterait fragile.'),
          extra: ['toujours'],
          explain: b('« Quand bien même » takes conditional in both clauses (« serait votée… resterait fragile »).', '« Quand bien même » commande le conditionnel dans la subordonnée comme dans la principale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['prêter le flanc à la critique', b('to expose oneself to criticism', 'offrir un angle d’attaque évident aux opposants')],
          ['faire fi des réalités', b('to disregard realities', 'ignorer délibérément des faits essentiels')],
          ['battre en brèche un préjugé', b('to dismantle a prejudice', 'réfuter solidement une idée reçue')],
          ['à bien des égards', b('in many respects', 'sur de nombreux plans, à plusieurs titres')],
          ['sans pour autant', b('without however / without thereby', 'sans que cela implique automatiquement')],
        ],
      ),
      conj(
        'devoir',
        b('Present subjunctive (after Il importe que / Bien que…)', 'Subjonctif présent (après Bien que / Il importe que)'),
        [
          ['que je', 'doive'],
          ['que tu', 'doives'],
          ['qu’il / elle', 'doive'],
          ['que nous', 'devions'],
          ['que vous', 'deviez'],
          ['qu’ils / elles', 'doivent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem doiv- for 1/2/3 sg and 3 pl (que je doive, qu’ils doivent); stem dev- for nous/vous (que nous devions).', 'Alternance radicale doiv- / dev- : que je doive, que nous devions, qu’ils doivent.'),
        },
      ),
      mc(
        P.best,
        [
          b('L’efficacité de ce dispositif demeure pour le moins incertaine au regard des expériences passées.', 'L’efficacité de ce dispositif demeure pour le moins incertaine au regard des expériences passées.'),
          b('Ce dispositif est un désastre total et épouvantable qui détruit absolument tout sur son passage.', 'Ce dispositif est un désastre total et épouvantable qui détruit absolument tout sur son passage.'),
          b('Ce système ne marche vraiment pas du tout et tout le monde le déteste déjà.', 'Ce système ne marche vraiment pas du tout et tout le monde le déteste déjà.'),
          b('Cette mesure est à cent pour cent parfaite ou bien totalement catastrophique selon les jours.', 'Cette mesure est à cent pour cent parfaite ou bien totalement catastrophique selon les jours.'),
        ],
        {
          fr: 'Quelle formulation exprime la critique la plus mesurée et crédible au niveau C1 ?',
          explain: b('Restraint (« pour le moins incertaine au regard de… ») carries far higher editorial authority than hyperbolic adjectives.', 'La litote mesurée (« pour le moins incertaine au regard de ») sonne nettement plus C1 que l’outrance.'),
        },
      ),
    ],
    [
      b('Use Judo refutations (« C’est précisément parce que… ») to pivot straight from shared values to stronger solutions.', 'Appuyez-vous sur l’objectif partagé (« C’est précisément parce que… ») pour disqualifier une mesure insuffisante.'),
      b('Never write « malgré que »; use « bien que / quoique + subjonctif » or « malgré + nom ».', 'Bannissez « malgré que » ; employez « bien que / quoique + subjonctif » ou « malgré + nom ».'),
      b('Pair « quand bien même » with conditional verbs in both clauses.', 'Associez « quand bien même » au conditionnel dans les deux propositions.'),
    ],
    [
      ['battre en brèche', b('to undermine / dismantle an argument', 'contester efficacement une idée établie')],
      ['prêter le flanc à', b('to lay oneself open to', 'donner prise à une objection ou critique')],
      ['faire fi de', b('to brush aside / disregard', 'ne tenir aucun compte d’un fait ou d’une règle')],
      ['sans pour autant', b('without thereby / yet not', 'sans que cela entraîne telle conséquence')],
      ['pour le moins', b('to say the least', 'à tout le moins (formule de litote soutenue)')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-08-l3-restraint-and-collocations', 'tef26-eeb-08-l3-sobriete-rhetorique-et-collocations'],
    b('Rhetorical restraint & exact C1 collocations', 'Sobriété rhétorique et collocations C1'),
    b('Polish raw B2 drafts into restrained, authoritative NCLC 9-10 French with exact verb-noun collocations.', 'Transformer des brouillons B2 en prose C1 sobre et précise grâce aux collocations justes.'),
    [
      b('Swap hyperbolic B2 modifiers for measured editorial restraint (litote and modal nuance)', 'Remplacer l’emphase B2 par une retenue éditoriale mesurée'),
      b('Eliminate verb-noun collocation clashes (anglicisms and loose synonyms)', 'Éliminer les erreurs de collocation et calques lexicaux'),
      b('Revise live draft excerpts in an editorial coaching dialogue', 'Réviser des extraits en situation de coaching éditorial'),
    ],
    13,
    [
      card(
        b('Why restraint signals NCLC 9-10 maturity', 'Pourquoi la sobriété rhétorique distingue le niveau NCLC 9-10'),
        b(
          'Weak essays shout (*catastrophe absolue, complètement fou, tout le monde souffre*). C1 editorials persuade by **understatement and exact collocation**: **portée limitée** (*limited reach*), **effets pervers** (*unintended side effects*), **efficacité mitigée** (*mixed effectiveness*), **gage d’équité** (*guarantee of fairness*).',
          'Les textes faibles crient (*catastrophe absolue, totalement fou*). La tribune C1 convainc par la **mesure et la collocation exacte** : **portée limitée**, **effets pervers**, **efficacité mitigée**, **gage d’équité**.',
        ),
      ),
      doc(
        DOC_COLLOCATIONS_POLISH,
        b('How does the C1 revision sharpen credibility compared with the rough draft?', 'En quoi la révision C1 gagne-t-elle en crédibilité par rapport au brouillon ?'),
        [
          b('It credits the measure’s good intent while pinpointing unintended effects on small local firms with tight margins.', 'Elle salue l’intention initiale tout en ciblant précisément les effets pervers sur les petites structures aux marges étroites.'),
          b('It attacks business owners personally and uses stronger exclamation marks.', 'Elle attaque personnellement les dirigeants et ajoute des points d’exclamation.'),
          b('It removes every nuanced adjective so the sentence becomes shorter than ten words.', 'Elle supprime toute nuance pour réduire la phrase à moins de dix mots.'),
          b('It turns the objection into a complete endorsement of the original law.', 'Elle transforme la critique en approbation totale de la loi initiale.'),
        ],
        {
          timer: 40,
          explain: b('Balanced praise ("mérite d’être saluée") + exact economic phrasing ("effets pervers", "marges étroites") builds credibility instantly.', 'Reconnaître l’intention puis nommer « effets pervers » et « marges étroites » installe une autorité intellectuelle immédiate.'),
        },
      ),
      dlg(
        b('NCLC 9 polish clinic: upgrading an anonymous-hiring draft', 'Clinique NCLC 9 : polir un brouillon sur le CV anonyme'),
        b('You are reviewing a rough TEF Section B paragraph with writing coach Nadia Gharbi.', 'Vous retravaillez un paragraphe de section B avec votre professeure Nadia Gharbi.'),
        [['Vous', 'f'], ['Nadia Gharbi', 'f2']],
        [
          [0, 'Nadia, j’ai écrit : « Ensuite, cette loi va causer un gros problème de temps aux équipes des ressources humaines. »', 'Nadia, I wrote: "Next, this law will cause a big time problem for HR teams."'],
          [1, 'L’idée est bonne, mais « ensuite » et « gros problème » restent très scolaires. Essayez de relier cela au premier tri tout en soignant la collocation.', 'The idea is good, yet "ensuite" and "gros problème" feel textbook-level. Try linking back to the first screening with a sharper collocation.'],
          [0, { options: ['Au-delà de ce filtre formel, l’anonymisation alourdirait sensiblement la charge administrative des recruteurs.', 'En plus, les ressources humaines perdent beaucoup de temps et deviennent très fatiguées.', 'Par conséquent, les patrons détestent lire des dossiers sans nom.'], explain: b('Use "Au-delà de ce filtre formel" + exact collocation "alourdir la charge administrative".', '« Au-delà de ce filtre formel » assure le lien et « alourdir la charge administrative » élève le lexique.') }],
          [1, 'Bien mieux ! Maintenant, évitez de conclure par « En conclusion, je pense qu’il faut former les managers ».', 'Much better! Now avoid ending with "En conclusion, je pense qu’il faut former les managers."'],
          [0, { options: ['Dès lors, l’égalité des chances réside moins dans l’effacement d’un patronyme que dans la formation rigoureuse des jurys.', 'Finalement, il faut absolument que tous les jurys fassent une formation obligatoire.', 'Pour finir, voilà pourquoi le nom sur un CV ne devrait jamais être caché.'], explain: b('« Dès lors, X réside moins dans… que dans… » delivers restrained C1 synthesis without mechanical labels.', 'La structure comparative « réside moins dans… que dans… » conclut avec élégance et mesure.') }],
        ],
        false,
      ),
      dict(
        'La sobriété du ton confère souvent davantage d’autorité que la véhémence.',
        {
          voice: 'f',
          hint: b('Watch accents on « sobriété », « autorité », and « véhémence ».', 'Attention aux accents sur « sobriété », « autorité » et « véhémence ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Ces ateliers visent précisément à combler le déficit d’information qui pénalise les candidats issus de quartiers isolés.', 'Ces ateliers visent précisément à combler le déficit d’information qui pénalise les candidats issus de quartiers isolés.'),
          b('Ces ateliers veulent remplir le gros problème de manque d’info pour les jeunes isolés.', 'Ces ateliers veulent remplir le gros problème de manque d’info pour les jeunes isolés.'),
          b('Ces ateliers font une décision importante pour donner plus de chances aux gens.', 'Ces ateliers font une décision importante pour donner plus de chances aux gens.'),
          b('Ces ateliers donnent un effet catastrophique sur le déficit des informations.', 'Ces ateliers donnent un effet catastrophique sur le déficit des informations.'),
        ],
        {
          fr: 'Quelle phrase emploie des collocations françaises entièrement naturelles au niveau C1 ?',
          explain: b('« Combler un déficit » (fill a gap/deficit) and « pénaliser les candidats » are exact French collocations; « remplir un problème » and « faire une décision » are calques.', '« Combler un déficit » est la collocation juste (jamais « remplir un problème » ni « faire une décision »).'),
        },
      ),
      gap(
        P.completeText,
        'Sans négliger les ___ d’une mesure trop rigide, il convient de ___ l’idée qu’une réforme ciblée puisse servir de ___ d’équité réel.',
        [['effets pervers'], ['nuancer'], ['gage']],
        {
          choices: [
            ['effets pervers', 'bons résultats', 'progrès'],
            ['nuancer', 'détruire', 'ignorer'],
            ['gage', 'danger', 'mensonge'],
          ],
          explain: b('« Effets pervers » (unintended adverse effects), « nuancer l’idée » (qualify the claim), and « gage d’équité » (guarantee/token of fairness).', 'Collocations C1 naturelles : effets pervers, nuancer une idée et gage d’équité.'),
        },
      ),
      sort(
        b('Sort these phrases into Restrained C1 Authority, Hyperbolic Exaggeration, or Faulty Collocation.', 'Classez ces formulations : Sobriété C1, Hyperbole excessive ou Collocation fautive.'),
        [b('Restrained C1 authority', 'Sobriété C1'), b('Hyperbolic exaggeration', 'Hyperbole excessive'), b('Faulty collocation', 'Collocation fautive')],
        [
          ['Ce dispositif produit une efficacité pour le moins mitigée.', 0],
          ['Cette réforme constitue un désastre absolu pour toute l’humanité.', 1],
          ['Il faut faire une décision rapide sur les subventions.', 2],
          ['L’absence de suivi risque de réduire la portée de la loi.', 0],
          ['Les candidats doivent prendre attention aux biais implicites.', 2],
          ['Tout le monde est totalement scandalisé par cette idée ridicule.', 1],
        ],
      ),
      ord(
        P.order,
        'La sobriété du jugement renforce la crédibilité d’une tribune citoyenne .',
        {
          tr: b('Restraint of judgment strengthens the credibility of a civic op-ed.', 'La sobriété du jugement renforce la crédibilité d’une tribune citoyenne.'),
          extra: ['jamais'],
          explain: b('Nominalized subject (« La sobriété du jugement ») + strong verb (« renforce ») + object.', 'Sujet nominalisé + verbe d’action net + complément d’objet.'),
        },
      ),
      conj(
        'paraître',
        b('Present tense (expressing measured nuance: appears / seems)', 'Présent (paraître : exprimer la nuance C1)'),
        [
          ['je', 'parais'],
          ['tu', 'parais'],
          ['il / elle', 'paraît'],
          ['nous', 'paraissons'],
          ['vous', 'paraissez'],
          ['ils / elles', 'paraissent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the circumflex on il/elle paraît (traditional spelling) and -ss- in plural (nous paraissons).', 'Attention à l’accent circonflexe sur il paraît et au double s au pluriel.'),
        },
      ),
      say(
        'La sobriété du ton confère souvent davantage d’autorité qu’une critique véhémente.',
        b('Restraint of tone often lends greater authority than vehement criticism.', 'La sobriété du ton confère souvent davantage d’autorité qu’une critique véhémente.'),
        { tip: b('Articulate "confère souvent davantage d’autorité" evenly without rushing.', 'Détachez posément « confère souvent davantage d’autorité ».') },
      ),
    ],
    [
      b('Drop empty intensifiers (totalement, catastrophique) in favor of precise qualifiers (mitigée, limitée, pervers).', 'Remplacez les intensifs vides par des nuances justes : efficacité mitigée, portée limitée, effets pervers.'),
      b('Use exact verb-noun pairs: combler un déficit, prendre une décision, prêter attention, alourdir une charge.', 'Vérifiez vos collocations : combler un déficit, prendre une décision, alourdir une charge.'),
      b('Contrast options via « réside moins dans X que dans Y » for crisp C1 conclusions.', 'Utilisez « réside moins dans X que dans Y » pour conclure avec élégance.'),
    ],
    [
      ['les effets pervers', b('unintended perverse effects', 'conséquences négatives contraires à l’objectif initial')],
      ['combler un déficit', b('to bridge a gap / deficit', 'réduire un manque constaté')],
      ['un gage d’équité', b('a guarantee / pledge of fairness', 'garantie concrète de justice')],
      ['une efficacité mitigée', b('mixed / uneven effectiveness', 'résultat partiel et discutable')],
      ['la véhémence', b('vehemence / heated tone', 'ton excessivement emporté qui nuit à la crédibilité')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-08-l4-guided-rewrite-anonymous-hiring', 'tef26-eeb-08-l4-atelier-cv-anonyme-nclc9'],
    b('Guided workshop: NCLC 9 letter on anonymous CVs', 'Atelier NCLC 9 : lettre sur le recrutement anonyme'),
    b('Practice seamless C1 paragraph linking and write a complete 220-248 word reader letter on anonymous hiring.', 'Enchaîner les paragraphes sans marqueurs scolaires et rédiger une lettre C1 de 220 à 248 mots sur le CV anonyme.'),
    [
      b('Build a 220-248 word letter with zero mechanical Tout d’abord / Ensuite / Enfin markers', 'Rédiger une lettre de 220 à 248 mots sans aucun marqueur mécanique Tout d’abord / Ensuite / Enfin'),
      b('Integrate a Judo refutation and concrete HR hiring scenes seamlessly', 'Intégrer retournement argumentatif et scènes concrètes de recrutement'),
      b('Audit transitions, collocations, and verb precision before finalizing', 'Contrôler enchaînements, collocations et précision verbale avant rendu'),
    ],
    13,
    [
      tip(
        b('Zero-template audit before typing', 'Le test « zéro moule » avant de rédiger'),
        b(
          'Challenge yourself in this workshop: write your entire 220-248 word letter **without using Tout d’abord, Ensuite, Enfin, or En conclusion**. Instead, chain every paragraph using **thematic reprise** (*Si le constat…*, *C’est précisément parce que…*, *Au-delà de…*, *Plus inquiétant encore…*, *Dès lors…*).',
          'Défi de cet atelier : rédigez votre lettre complète de 220 à 248 mots **sans employer une seule fois Tout d’abord, Ensuite, Enfin ou En conclusion**. Enchaînez chaque paragraphe par **reprise thématique** (*Si le constat…*, *C’est précisément parce que…*, *Au-delà de…*, *Dès lors…*).',
        ),
      ),
      doc(
        DOC_SUJET_CV_ANONYME,
        b('Which three-part progression delivers genuine C1 depth on mandatory anonymous CVs?', 'Quelle progression en trois temps offre une vraie profondeur C1 sur le CV anonyme obligatoire ?'),
        [
          b('1. Judo refutation: biases resurface at interview or through postal-code/career gaps; 2. Counter-productive risk: erasing names hides affirmative outreach or non-linear resilience; 3. Systemic fix: structured scoring grids and blind skills tests.', '1. Retournement : les biais ressurgissent en entretien ou via code postal et interruptions ; 2. Effet pervers : effacer le parcours masque des expériences atypiques valorisables ; 3. Solution : grilles structurées et tests de compétences.'),
          b('1. Names are nice; 2. Companies need workers; 3. Everyone should get a good job.', '1. Les noms sont personnels ; 2. Les entreprises recrutent ; 3. Chacun doit trouver un emploi.'),
          b('1. Anonymous CVs are unfair to tall people; 2. Recruiters dislike paper; 3. Interviews are too short.', '1. Le CV anonyme gêne tout le monde ; 2. Les recruteurs n’aiment pas lire ; 3. Les entretiens sont courts.'),
          b('1. Discrimination does not exist; 2. Anonymous CVs solve every problem; 3. Small shops need CVs too.', '1. Les discriminations n’existent pas ; 2. Le CV anonyme règle tout ; 3. Les boutiques doivent l’adopter.'),
        ],
        {
          timer: 45,
          explain: b('Progression 1 avoids both denying discrimination and treating paper blinding as a magic wand, pointing to structured evaluation.', 'Le premier plan reconnaît les discriminations, montre les limites du seul masque nominal et propose des grilles objectives.'),
        },
      ),
      pairs(
        P.match,
        [
          ['cacher le nom n’empêche pas la discrimination après', 'effacer le patronyme ne fait que différer le biais jusqu’à l’entretien'],
          ['regarder d’où vient le candidat par son adresse', 'inférer une origine sociale à travers le code postal ou le lycée'],
          ['utiliser des tests égaux pour tout le monde', 'évaluer les postulants sur des mises en situation standardisées'],
          ['un parcours pas toujours classique', 'une trajectoire professionnelle atypique ou discontinue'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Masquer l’état civil ne supprime nullement les stéréotypes mais les ___ vers la phase orale ; ___ , l’entreprise gagnerait davantage à instaurer des grilles d’évaluation strictement ___ des compétences.',
        [['déplace'], ['dès lors'], ['fondées sur l’analyse']],
        {
          choices: [
            ['déplace', 'efface', 'résout'],
            ['dès lors', 'malgré', 'quoique'],
            ['fondées sur l’analyse', 'ennemies', 'coupées'],
          ],
          explain: b('« Déplace » (merely shifts), « dès lors » (consequently), and « fondées sur l’analyse des compétences ».', '« Déplace les stéréotypes », « dès lors » et participe accordé au féminin pluriel « fondées sur l’analyse ».'),
        },
      ),
      ord(
        P.order,
        'Masquer un nom sur un dossier ne corrige pas les biais d’entretien .',
        {
          tr: b('Hiding a name on an application does not fix interview biases.', 'Masquer un nom sur un dossier ne corrige pas les biais d’entretien.'),
          extra: ['jamais'],
          explain: b('Infinitive subject (« Masquer un nom sur un dossier ») + negated verb + direct object.', 'Sujet infinitif net suivi de « ne corrige pas ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Or, réduire le candidat à une liste sèche de diplômes prive les recruteurs de repères précieux sur des parcours associatifs ou de reconversion.', 'Or, réduire le candidat à une liste sèche de diplômes prive les recruteurs de repères précieux sur des parcours associatifs ou de reconversion.'),
          b('Ensuite, deuxièmement, le CV anonyme oublie les gens qui ont changé de métier dans leur vie.', 'Ensuite, deuxièmement, le CV anonyme oublie les gens qui ont changé de métier dans leur vie.'),
          b('En plus, beaucoup de jeunes font du bénévolat et c’est très bien pour la société.', 'En plus, beaucoup de jeunes font du bénévolat et c’est très bien pour la société.'),
          b('Enfin, pour terminer ce point, personne n’aime lire un papier sans aucune couleur.', 'Enfin, pour terminer ce point, personne n’aime lire un papier sans aucune couleur.'),
        ],
        {
          fr: 'Quel paragraphe illustre le mieux la fluidité NCLC 9 sans connecteur scolaire ?',
          explain: b('« Or, réduire… prive… » contrasts smoothly while highlighting the unintended cost to career-changers and community profiles.', '« Or » assure une transition nette en pointant l’effet pervers sur les reconversions et engagements associatifs.'),
        },
      ),
      sort(
        b('Audit these snippets for the anonymous-CV letter.', 'Triez ces extraits pour la lettre sur le recrutement anonyme.'),
        [b('Steel-man concession', 'Concession loyale'), b('C1 refutation / alternative', 'Réfutation ou alternative C1'), b('Template cliché to cut', 'Moule scolaire à supprimer')],
        [
          ['On ne peut que saluer la volonté d’offrir à chacun une écoute équitable.', 0],
          ['Des mises en situation standardisées mesurent le savoir-faire bien mieux qu’un simple anonymat.', 1],
          ['Tout d’abord, il est indéniable que le chômage est un problème majeur.', 2],
          ['Cette réforme risque d’ailleurs de priver les programmes de mentorat d’informations utiles.', 1],
          ['Certes, les études montrent que certains patronymes freinent encore l’accès aux entretiens.', 0],
          ['En conclusion, je souhaite que tout le monde réussisse sa carrière.', 2],
        ],
      ),
      write(
        b('NCLC 9-10 Reader Letter: Zero Mechanical Connectors (205-260 words)', 'Lettre NCLC 9-10 sans connecteurs scolaires (205-260 mots)'),
        b('Write a complete C1 reader letter (205-260 words) reacting to: « Le recrutement anonyme obligatoire devrait s’imposer dans toutes les grandes entreprises pour garantir l’égalité des chances. » Avoid Tout d’abord / Ensuite / Enfin / En conclusion; weave paragraphs via thematic links, include a Judo refutation, and verify word count.', 'Rédigez une lettre C1 complète (205-260 mots) sur le recrutement anonyme obligatoire dans les grandes entreprises. Interdisez-vous Tout d’abord, Ensuite, Enfin et En conclusion ; reliez vos paragraphes par reprises thématiques et retournement argumentatif.'),
        205,
        260,
        [
          b('Zero mechanical list markers (no Tout d’abord / Ensuite / Enfin / En conclusion)', 'Zéro connecteur mécanique (ni Tout d’abord, ni Ensuite, ni Enfin, ni En conclusion)'),
          b('Organic thematic reprise across all paragraphs', 'Reprises thématiques naturelles d’un paragraphe à l’autre'),
          b('Steel-man concession + Judo refutation + concrete hiring alternatives', 'Concession loyale, retournement et alternatives concrètes de recrutement'),
          b('Verified 205-260 word count and formal letter etiquette', 'Longueur vérifiée entre 205 et 260 mots et formules formelles'),
        ],
        'Madame, Monsieur,\n\nL’idée d’imposer le recrutement anonyme dans toutes les grandes entreprises traduit une exigence morale d’équité que nul ne saurait contester. Pourtant, faire de cette seule formalité administrative la garante réelle de l’égalité des chances prête le flanc à plusieurs illusions tenaces.\n\nLes travaux consacrés aux discriminations à l’embauche confirment certes que certains patronymes ou codes postaux déclenchent encore des rejets précoces. C’est précisément parce que ces stéréotypes demeurent tenaces que masquer simplement un nom ne suffit pas : les préjugés ressurgissent aussitôt dès les premiers échanges oraux ou lors de la lecture attentive du parcours scolaire.\n\nÀ cette limite structurelle s’ajoute un effet pervers souvent négligé par les décideurs. En lissant les dossiers écrits à l’extrême, une anonymisation rigide prive les équipes chargées du recrutement de repères précieux sur des trajectoires atypiques mais méritantes, telles qu’une reconversion exigeante ou un engagement associatif formateur.\n\nOr, l’égalité réelle suppose d’agir directement sur les critères mêmes de sélection plutôt que sur la seule apparence du papier. Instaurer des épreuves techniques standardisées, des grilles structurées et une formation rigoureuse des jurys réduit bien plus sûrement la part subjective d’arbitraire.\n\nDès lors, plutôt que d’ériger ce dispositif en remède universel, contraignons d’abord les grands groupes à auditer leurs pratiques internes et à diversifier durablement leurs viviers de recrutement.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nNora Benmansour',
        {
          phrases: [
            'que nul ne saurait contester',
            'C’est précisément parce que',
            'À cette limite s’ajoute un effet pervers',
            'Or, l’égalité réelle suppose de',
            'Dès lors, plutôt que d’ériger',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Notice: zero Tout d’abord / Ensuite / Enfin / En conclusion. Every transition anchors in the prior idea ("C’est précisément parce que…", "À cette limite s’ajoute…", "Or…", "Dès lors…").', 'Aucun marqueur scolaire : chaque paragraphe s’appuie sur le précédent par reprise organique et retournement argumentatif.'),
        },
      ),
      conj(
        'promouvoir',
        b('Present tense (promoting equal opportunity - watch accent only on past participle promu!)', 'Présent (promouvoir l’égalité des chances)'),
        [
          ['je', 'promeus'],
          ['tu', 'promeus'],
          ['il / elle', 'promeut'],
          ['nous', 'promouvons'],
          ['vous', 'promouvez'],
          ['ils / elles', 'promeuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem alternation like mouvoir: eu in singular and 3rd plural (il promeut, ils promeuvent), ou in nous/vous (nous promouvons).', 'Alternance eu / ou comme mouvoir : il promeut, nous promouvons, ils promeuvent.'),
        },
      ),
      say(
        'Dès lors, l’égalité des chances réside moins dans l’effacement d’un nom que dans l’objectivité des critères.',
        b('Consequently, equal opportunity lies less in erasing a name than in the objectivity of criteria.', 'Dès lors, l’égalité des chances réside moins dans l’effacement d’un nom que dans l’objectivité des critères.'),
        { tip: b('Give balanced emphasis to "moins dans…" and "que dans…".', 'Équilibrez nettement l’opposition « moins dans… que dans… ».') },
      ),
    ],
    [
      b('Ban Tout d’abord / Ensuite / Enfin from one practice essay to force genuine conceptual transitions.', 'Interdisez-vous Tout d’abord / Ensuite / Enfin sur un entraînement pour automatiser les liens logiques.'),
      b('Check verb-noun collocations: déclencher un rejet, instaurer une grille, diversifier un vivier.', 'Soignez les collocations : déclencher un rejet, instaurer une grille, diversifier un vivier.'),
      b('Use « Or » to pivot from an unintended side effect straight to your constructive alternative.', 'Employez « Or » pour passer d’un effet pervers à votre proposition constructive.'),
    ],
    [
      ['un patronyme', b('a surname / family name', 'nom de famille')],
      ['un vivier (de candidats)', b('a talent / applicant pool', 'ensemble des profils disponibles pour un recrutement')],
      ['ériger en remède', b('to hold up as a cure-all', 'présenter abusivement comme solution universelle')],
      ['l’arbitraire (m.)', b('arbitrariness / subjective bias', 'décision prise sans règle objective ni transparence')],
      ['une trajectoire atypique', b('a non-linear / non-traditional career path', 'parcours original hors des filières classiques')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-08-l5-devoir-note-tef', 'tef26-eeb-08-l5-devoir-note-tef'],
    b('Graded TEF Assignment: NCLC 9-10 Editorial Polish', 'Devoir noté type TEF : réfutation et style NCLC 9-10'),
    b('Demonstrate NCLC 9-10 cohesion, Judo refutation, and lexical restraint in a graded TEF Section B assignment.', 'Démontrer cohérence NCLC 9-10, retournement argumentatif et sobriété dans un devoir noté type TEF.'),
    [
      b('Identify organic paragraph links, valid subjunctives, and exact C1 collocations under exam timing', 'Valider transitions organiques, subjonctifs et collocations C1 sous chrono'),
      b('Write a 205-260 word reader letter on public funding for popular vs heritage culture', 'Rédiger une lettre C1 de 205 à 260 mots sur le financement des pratiques culturelles'),
      b('Eliminate mechanical templates and caricature across all four paragraphs', 'Éviter tout moule mécanique et toute caricature sur l’ensemble du texte'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: NCLC 9-10 Polish & Refutation', 'Devoir noté type TEF : Style NCLC 9-10 et réfutation'),
        b(
          '**Exam Protocol**: Clear the timed C1 style and grammar checkpoints (zero penalty on MCQs), then compose your **205-260 word NCLC 9-10 reader letter** on cultural subsidies. Target **organic paragraph linking**, **one Judo refutation**, **zero hyperbole**, and **spotless formal etiquette**.',
          '**Protocole d’examen** : validez les contrôles chronométrés de style et syntaxe, puis rédigez votre **lettre NCLC 9-10 de 205 à 260 mots** sur les subventions culturelles. Objectif : **transitions organiques**, **un retournement argumentatif**, **zéro emphase** et **politesse irréprochable**.',
        ),
      ),
      doc(
        DOC_EXAM_SUBVENTIONS_CULTURE,
        b('Which C1 thesis avoids caricaturing either popular culture or classical institutions?', 'Quelle thèse C1 évite de caricaturer aussi bien la culture populaire que les institutions classiques ?'),
        [
          b('While grassroots culture deserves steady support, cutting public funds from orchestras or museums risks privatizing heritage and pricing out ordinary families.', 'Si les pratiques populaires méritent un soutien ambitieux, priver d’aide musées et théâtres nationaux reviendrait à en réserver l’accès aux seuls publics fortunés.'),
          b('Popular music is worthless noise, so the State should spend every euro on classical opera.', 'Les musiques populaires n’ont aucune valeur, l’État doit tout donner à l’opéra classique.'),
          b('Museums and theaters only serve wealthy snobs and should immediately sell their collections.', 'Musées et théâtres ne servent qu’une élite fortunée et devraient fermer leurs portes.'),
          b('Culture means different things to everyone and governments always spend too much money on art.', 'Chacun a sa propre culture et les gouvernements dépensent toujours trop pour les arts.'),
        ],
        {
          timer: 45,
          explain: b('Uses a sharp Judo turn: withdrawing public subsidies from "elite" institutions actually makes them *more* elitist via high ticket prices!', 'Retournement brillant : couper les subventions des institutions dites élitistes ferait grimper les billets et exclurait les classes moyennes.'),
        },
      ),
      mc(
        P.best,
        [
          b('Dès lors, plutôt que d’opposer arts savants et pratiques locales, conditionnons les subventions à une véritable médiation territoriale.', 'Dès lors, plutôt que d’opposer arts savants et pratiques locales, conditionnons les subventions à une véritable médiation territoriale.'),
          b('En conclusion, je pense personnellement qu’il faut financer les deux cultures en même temps.', 'En conclusion, je pense personnellement qu’il faut financer les deux cultures en même temps.'),
          b('Pour finir mon devoir, j’espère que mon avis aidera le journal à réfléchir.', 'Pour finir mon devoir, j’espère que mon avis aidera le journal à réfléchir.'),
          b('En résumé final, la culture reste très importante pour tout le monde dans le pays.', 'En résumé final, la culture reste très importante pour tout le monde dans le pays.'),
        ],
        {
          fr: 'Quelle phrase de conclusion remplace avec brio le scolaire « En conclusion, je pense que… » ?',
          timer: 40,
          explain: b('« Dès lors, plutôt que d’opposer… » delivers a concrete policy criterion ("médiation territoriale") without template labeling.', '« Dès lors, plutôt que d’opposer… » propose un critère concret sans étiquette scolaire.'),
        },
      ),
      mc(
        P.best,
        [
          b('On comprend l’exaspération face à des lieux perçus comme distants ; toutefois, l’absence d’aide publique ferait exploser le prix des places.', 'On comprend l’exaspération face à des lieux perçus comme distants ; toutefois, l’absence d’aide publique ferait exploser le prix des places.'),
          b('Bien sûr, ces musées sont horribles et personne n’y va jamais, donc fermons-les tous.', 'Bien sûr, ces musées sont horribles et personne n’y va jamais, donc fermons-les tous.'),
          b('Les défenseurs des orchestres détestent les jeunes et refusent la modernité.', 'Les défenseurs des orchestres détestent les jeunes et refusent la modernité.'),
          b('Finalement, j’admets que la culture populaire mérite absolument tout le budget sans nuance.', 'Finalement, j’admets que la culture populaire mérite absolument tout le budget sans nuance.'),
        ],
        {
          fr: 'Quelle concession reste fidèle à votre thèse tout en reconnaissant loyalement l’objection adverse ?',
          timer: 40,
          explain: b('Option 1 concedes perception of distance ("perçus comme distants") before showing how defunding worsens ticket inequality.', 'La première phrase reconnaît la critique de distance sociale avant de démontrer l’effet inverse d’une suppression d’aide.'),
        },
      ),
      gap(
        P.completeText,
        '___ le budget public ___ contraint, il permet encore de ___ l’accès aux spectacles vivants grâce à des tarifs solidaires dans les quartiers périphériques.',
        [['Quoique'], ['soit'], ['démocratiser']],
        {
          choices: [
            ['Quoique', 'Malgré', 'Parce que'],
            ['soit', 'est', 'sera'],
            ['démocratiser', 'confisquer', 'éluder'],
          ],
          explain: b('« Quoique » requires subjunctive « soit », followed by « permettre de démocratiser ».', '« Quoique » + subjonctif « soit », puis infinitif précis « démocratiser l’accès ».'),
        },
      ),
      ord(
        P.order,
        'Loin d’opposer culture populaire et patrimoine , élargissons l’accès à toutes les œuvres .',
        {
          tr: b('Far from pitting popular culture against heritage, let us widen access to all works.', 'Loin d’opposer culture populaire et patrimoine, élargissons l’accès à toutes les œuvres.'),
          extra: ['jamais'],
          explain: b('Participial/prepositional opener « Loin d’opposer X et Y » + imperative synthesis « élargissons… ».', 'Tournure « Loin d’opposer… » suivie de la proposition inclusive à l’impératif.'),
        },
      ),
      conj(
        'acquérir',
        b('Present tense (acquiring cultural tastes / skills)', 'Présent (acquérir une pratique ou un goût : attention aux formes)'),
        [
          ['j’', 'acquiers'],
          ['tu', 'acquiers'],
          ['il / elle', 'acquiert'],
          ['nous', 'acquérons'],
          ['vous', 'acquérez'],
          ['ils / elles', 'acquièrent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem acquier- in 1/2/3 sg and 3 pl (ils acquièrent); stem acquér- in nous acquérons / vous acquérez.', 'Alternance acquier- / acquér- : il acquiert, nous acquérons, ils acquièrent.'),
        },
      ),
      dict(
        'Loin de figer les hiérarchies culturelles, le mécénat public devrait en ouvrir les portes.',
        {
          voice: 'm',
          hint: b('Watch plural « les hiérarchies culturelles » and circumflex on « mécénat » (no accent on a) -> « le mécénat ».', 'Attention au pluriel « les hiérarchies culturelles » et à l’orthographe de « mécénat ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Conditionner les dotations publiques à des tournées scolaires et à des tarifs solidaires bat en brèche l’entre-soi sans appauvrir la création.', 'Conditionner les dotations publiques à des tournées scolaires et à des tarifs solidaires bat en brèche l’entre-soi sans appauvrir la création.'),
          b('Donner des sous aux grands théâtres fait une grande injustice pour tout le monde.', 'Donner des sous aux grands théâtres fait une grande injustice pour tout le monde.'),
          b('Les concerts gratuits sont carrément géniaux comparés aux expositions super ennuyeuses.', 'Les concerts gratuits sont carrément géniaux comparés aux expositions super ennuyeuses.'),
          b('Tout d’abord, il faut absolument supprimer l’opéra pour construire des terrains partout.', 'Tout d’abord, il faut absolument supprimer l’opéra pour construire des terrains partout.'),
        ],
        {
          fr: 'Audit final : quelle phrase correspond exactement au registre NCLC 9-10 ?',
          timer: 45,
          explain: b('Sharp institutional noun ("dotations publiques"), exact idiom ("bat en brèche l’entre-soi"), and balanced nuance.', 'Lexique institutionnel juste (« dotations publiques », « entre-soi ») et expression idiomatique maîtrisée.'),
        },
      ),
      write(
        b('Capstone NCLC 9-10 Letter (205-260 words)', 'Devoir noté : Lettre NCLC 9-10 complète (205-260 mots)'),
        b('Write a complete C1 reader letter (205-260 words) reacting to: « Les pouvoirs publics devraient réserver leurs subventions culturelles aux pratiques populaires plutôt qu’aux institutions jugées élitistes. » Use organic transitions (avoiding Tout d’abord / Ensuite / Enfin), include a subtle Judo refutation, concrete examples, and formal closing.', 'Rédigez une lettre C1 complète (205-260 mots) sur l’affectation exclusive des subventions aux pratiques populaires plutôt qu’aux institutions jugées élitistes. Employez des transitions organiques (sans Tout d’abord / Ensuite / Enfin), un retournement argumentatif, des exemples concrets et une formule finale.'),
        205,
        260,
        [
          b('Organic C1 paragraph links (zero mechanical templates)', 'Transitions organiques sans moule mécanique scolaire'),
          b('Balanced concession + Judo refutation showing privatization risk', 'Concession loyale et retournement montrant le risque d’élitisme accru'),
          b('Three non-overlapping cultural policy points with concrete examples', 'Trois axes distincts avec exemples concrets (tarifs scolaires, tournées, ateliers)'),
          b('Verified 205-260 word count & spotless C1 restraint', 'Longueur entre 205 et 260 mots et sobriété rhétorique C1'),
        ],
        'Madame, Monsieur,\n\nProposer de réserver les subventions publiques aux pratiques populaires traduit un souci louable de justice culturelle. Loin de démocratiser durablement les arts vivants, cette coupure budgétaire nette risquerait pourtant d’accentuer la ségrégation sociale que ses partisans entendent combattre.\n\nCertains établissements prestigieux semblent parfois coupés des réalités locales, et le sentiment persistant d’entre-soi nourrit une critique légitime chez de nombreux contribuables. C’est précisément pour briser cette barrière financière qu’un soutien public régulier demeure indispensable : privé de dotations publiques, un orchestre symphonique ou un musée devrait tripler ses tarifs et réserver ses salles aux publics déjà fortunés.\n\nÀ cet écueil économique s’ajoute une vision trop figée des frontières culturelles. Dans de nombreuses municipalités, les maisons de quartier collaborent déjà étroitement avec les grandes scènes nationales pour accueillir des ateliers partagés et des résidences artistiques, prouvant ainsi que création exigeante et vitalité populaire se nourrissent mutuellement.\n\nAu demeurant, le véritable levier politique réside moins dans la suppression brutale des budgets que dans leur conditionnalité transparente. Exiger des institutions aidées des billets solidaires accessibles à tous, des concerts gratuits hors les murs et des partenariats scolaires réguliers étend concrètement leur rayonnement sans appauvrir la création.\n\nDès lors, plutôt que d’opposer deux univers complémentaires, orientons les crédits publics vers les projets capables d’unir exigence artistique, proximité géographique et partage citoyen.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nSébastien Girard',
        {
          phrases: [
            'Loin de démocratiser l’accès aux arts,',
            'C’est précisément pour briser cette barrière',
            'À cet écueil économique s’ajoute',
            'Au demeurant, le véritable levier',
            'Dès lors, plutôt que d’opposer',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('NCLC 9-10 model: zero mechanical templates, sharp Judo reversal ("privé d’aide… tripler ses tarifs"), concrete neighborhood-stage partnership example, conditional-funding solution ("hors les murs"), and restrained authority.', 'Modèle NCLC 9-10 : zéro connecteur mécanique, retournement net sur la hausse des tarifs, exemple concret de résidences en maison de quartier, subventions conditionnelles et chute sobre.'),
        },
      ),
    ],
    [
      b('Turn opponents’ equity concerns into your strongest argument when proposing conditional public funding.', 'Appuyez-vous sur le souci d’équité adverse pour proposer des subventions conditionnées à l’ouverture sociale.'),
      b('Chain arguments with « À cet écueil s’ajoute », « Au demeurant », and « Dès lors » instead of lists.', 'Enchaînez par « À cet écueil s’ajoute », « Au demeurant » et « Dès lors » plutôt que par une liste.'),
      b('Always review irregular C1 verbs like acquérir and valoir in present and subjunctive.', 'Relisez attentivement vos verbes irréguliers C1 (acquérir, valoir, devoir au subjonctif).'),
    ],
    [
      ['l’entre-soi (m.)', b('social exclusivity / closed circle', 'tendance d’un milieu privilégié à rester entre semblables')],
      ['au demeurant', b('furthermore / moreover (formal)', 'par ailleurs, à tout prendre (registre soutenu)')],
      ['hors les murs', b('off-site / outreach programming', 'activité menée en dehors du bâtiment institutionnel')],
      ['la ségrégation culturelle', b('cultural divide / exclusion', 'séparation durable entre publics selon le milieu social')],
      ['le rayonnement', b('cultural outreach / influence', 'portée et diffusion d’une action auprès du public')],
    ],
  ),
];

export default lessons;

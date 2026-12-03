import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, culture, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Conquer France’s January 2026 B2 naturalisation reform across all four skills of the 1h30 TEF IRN (up from B1). Build confident B2 command over nuanced reading, single-play civic commentary, structured formal/informal argumentation, subjunctive concession, and institutional literacy aligned with France’s new Examen civique.',
    'Réussissez le relèvement de janvier 2026 vers le niveau B2 pour la naturalisation française dans les quatre compétences du TEF IRN d’1 h 30 (au lieu de B1). Maîtrisez compréhension nuancée, écoute civique unique, débat argumenté, subjonctif de concession et culture institutionnelle en lien avec le nouvel Examen civique.',
  ),
  outcomes: [
    b('Meet the mandatory 2026 B2 threshold in CE, CO, EE, and EO without a single B1 skill capping citizenship eligibility', 'Valider le seuil B2 de 2026 en CE, CO, EE et EO sans aucune compétence restée en B1'),
    b('Distinguish French Republican principles (laïcité, 1905 law, state neutrality vs private conscience) in B2 texts and audio', 'Maîtriser les principes républicains (laïcité, loi de 1905, neutralité de l’État) à l’oral comme à l’écrit B2'),
    b('Analyze Ve République institutions, citizen rights and duties, and key historical milestones at B2 speed', 'Maîtriser institutions de la Ve République, droits, devoirs et repères historiques au rythme B2'),
    b('Write nuanced 205-260 word B2 essays and lead balanced debates using subjunctive concessions and nominalization', 'Rédiger des essais B2 de 205 à 260 mots et mener des débats nuancés avec subjonctif et nominalisation'),
  ],
};

const DOC_CHARTE_LAICITE: Doc = {
  look: 'notice',
  title: b('Charte de la laïcité dans les services publics (Mairie de Toulouse)', 'Charte de la laïcité dans les services publics (Mairie de Toulouse)'),
  text: 'PRINCIPES DE NEUTRALITÉ ET DE LIBERTÉ DE CONSCIENCE\nConformément à la loi du 9 décembre 1905, la République assure la liberté de conscience et garantit le libre exercice des cultes.\nDans les services publics municipaux, les agents sont tenus à une stricte neutralité politique et religieuse afin de traiter chaque usager à égalité. En revanche, les citoyens qui effectuent une démarche au guichet conservent pleinement leur liberté d’opinion et d’expression, dans le respect de l’ordre public.',
};

const DOC_ASSEMBLEE_ARTICLE: Doc = {
  look: 'article',
  title: b('Presse locale - Participation citoyenne et abstention', 'Presse locale - Participation citoyenne et abstention'),
  text: 'Si l’abstention lors des scrutins locaux préoccupe de nombreux maires, plusieurs communes constatent un regain d’intérêt lorsque les habitants disposent d’un réel pouvoir de proposition. À Grenoble comme à Rennes, les budgets participatifs ont doublé la fréquentation des réunions de quartier en trois ans. Toutefois, des chercheurs rappellent que ces dispositifs ne sauraient se substituer au Parlement ni compenser le sentiment d’éloignement de certains territoires ruraux.',
};

const DOC_BUDGET_PARTICIPATIF: Doc = {
  look: 'page',
  title: b('Portail citoyen - Budget participatif de la Ville de Lyon', 'Portail citoyen - Budget participatif de la Ville de Lyon'),
  text: 'BUDGET PARTICIPATIF CITOYEN DE LYON\nProposez et votez pour des projets d’intérêt général dans votre arrondissement (enveloppe globale de 8 millions d’euros).\nThèmes prioritaires : végétalisation des écoles, solidarité intergénérationnelle, accessibilité.\nOuvert à tous les résidents dès 16 ans sans condition de nationalité - Dépôt des idées jusqu’au 30 novembre sur la plateforme municipale.',
};

const DOC_PRESS_SERVICE_CIVIQUE: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Engagement citoyen local', 'Courrier des lecteurs - Engagement citoyen local'),
  text: 'Plusieurs communes françaises proposent de financer des missions d’engagement citoyen local (aide aux aînés, transition écologique, accompagnement scolaire) afin de renforcer le lien social.\nPensez-vous que l’engagement associatif ou civique local joue un rôle essentiel dans la cohésion républicaine ? Rédigez une lettre argumentée (minimum 200 mots).',
};

const DOC_CHRONIQUE_EGALITE: Doc = {
  look: 'article',
  title: b('Éditorial - Égalité professionnelle et devoirs civiques', 'Éditorial - Égalité professionnelle et devoirs civiques'),
  text: 'Inscrite dans le Préambule de 1946 puis dans le bloc de constitutionnalité, l’égalité entre les femmes et les hommes demeure un chantier concret. Certes, la parité progresse dans les conseils municipaux et la fonction publique ; il n’en demeure pas moins que les écarts de rémunération persistent dans plusieurs branches privées, rendant indispensables des contrôles plus réguliers et une transparence salariale accrue.',
};

const C = 'tef26-tr-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-04-l1-naturalisation-b2-values', 'tef26-tr-04-l1-naturalisation-b2-valeurs-republique'],
    b('2026 Naturalisation B2 & Republican Principles', 'Naturalisation B2 2026 et principes républicains'),
    b('Master the January 2026 naturalisation upgrade to B2 across all 4 TEF IRN skills alongside core Republican values, laïcité, and civic history.', 'Maîtriser la hausse de janvier 2026 au niveau B2 pour la naturalisation dans les 4 compétences du TEF IRN ainsi que la laïcité et l’histoire civique.'),
    [
      b('Understand the 2026 B2 requirement for French citizenship across CE, CO, EE, and EO', 'Comprendre l’exigence B2 de 2026 pour la naturalisation dans les 4 épreuves du TEF IRN'),
      b('Articulate the exact meaning of laïcité (1905 law, state neutrality vs citizen freedom of conscience)', 'Expliquer avec justesse la laïcité (loi de 1905, neutralité des agents publics et liberté de conscience)'),
      b('Link major French historical dates (1789, 1905, 1944, 1945, 1958) with civic vocabulary', 'Relier les grandes dates civiques françaises (1789, 1905, 1944, 1945, 1958) au lexique B2'),
    ],
    12,
    [
      exam(
        b('France 2026 Reform: Naturalisation Raised from B1 to B2 Across All 4 Skills', 'Réforme France 2026 : la naturalisation passe de B1 à B2 dans les 4 compétences'),
        b(
          'Effective **January 1, 2026**, applying for French citizenship (**naturalisation**) requires validated **B2 across ALL four papers** of the 1h30 **TEF IRN** (`CE` 20Q/30m, `CO` 20Q/20m, `EE` 2 tasks ~30m, `EO` 2 sections ~10m), up from the previous B1 oral/written level! In parallel with France’s new **Examen civique**, B2 candidates must discuss Republican values, institutions, rights, and duties with precision and nuance.',
          'Depuis le **1er janvier 2026**, la demande de **naturalisation** française exige le **niveau B2 validé dans les quatre épreuves** du **TEF IRN** d’1 h 30 (`CE` 20 Q / 30 min, `CO` 20 Q / 20 min, `EE` 2 tâches ~30 min, `EO` 2 sections ~10 min), contre B1 auparavant. En cohérence avec le nouvel **Examen civique**, vous devez savoir traiter avec nuance les valeurs républicaines, les institutions, les droits et les devoirs du citoyen.',
        ),
      ),
      culture(
        b('Civic Bridge: Liberté, Égalité, Fraternité & Laïcité in Action', 'Repères civiques : devise républicaine et laïcité en pratique'),
        b(
          'Do not confuse **state neutrality** with banning personal beliefs! Under France’s **December 9, 1905 law**, **laïcité** rests on three pillars that frequently appear in B2 reading, listening, and civic interviews:',
          'Ne confondez jamais **neutralité de l’État** et interdiction des convictions personnelles ! Selon la **loi du 9 décembre 1905**, la **laïcité** repose sur trois piliers essentiels en B2 :',
        ),
        {
          table: {
            head: [b('Principle', 'Principe'), b('Meaning in France', 'Sens concret en France'), b('Who does it bind?', 'Qui est concerné ?')],
            rows: [
              ['Liberté de conscience', b('Freedom to believe or not believe', 'Croire, ne pas croire ou changer de conviction'), b('Every citizen & resident', 'Tout citoyen et habitant')],
              ['Neutralité des services publics', b('No religious or political signs by staff', 'Aucun signe religieux ni favoritisme au guichet'), b('Civil servants & public schools', 'Agents publics et école publique')],
              ['Égalité devant la loi', b('Identical rights regardless of origin or faith', 'Mêmes droits et devoirs pour chacun'), b('Public law & institutions', 'Loi et institutions de la République')],
            ],
          },
        },
      ),
      flash(
        b('Essential B2 civic & Republican vocabulary', 'Vocabulaire civique et républicain niveau B2'),
        [
          ['la laïcité', b('French secularism (state neutrality + freedom of conscience)', 'neutralité de l’État garantissant la liberté de conscience')],
          ['la liberté de conscience', b('freedom of belief / conscience', 'droit personnel d’avoir ou non une religion ou conviction')],
          ['l’État de droit (m.)', b('rule of law', 'système où la loi s’applique également aux citoyens et aux gouvernants')],
          ['un devoir civique', b('a civic duty (taxes, voting, jury, solidarity)', 'obligation morale ou légale envers la collectivité')],
          ['la solidarité nationale', b('national social solidarity (e.g., Sécurité sociale)', 'entraide organisée par l’impôt et les cotisations sociales')],
          ['le principe d’égalité', b('principle of equality before the law', 'absence de discrimination selon l’origine, le sexe ou la foi')],
        ],
      ),
      doc(
        DOC_CHARTE_LAICITE,
        b('According to Toulouse’s Charter of Laïcité, how do rules differ between public-service staff and visiting citizens?', 'Selon la charte de Toulouse, quelle différence existe-t-il entre les agents publics et les usagers au guichet ?'),
        [
          b('Staff must observe strict political and religious neutrality, while citizens keep full freedom of opinion within public order', 'Les agents doivent respecter une stricte neutralité, tandis que les usagers gardent leur liberté d’opinion dans le respect de l’ordre public'),
          b('Both public staff and visiting citizens are forbidden from expressing any political or personal opinion', 'Agents et usagers n’ont le droit d’exprimer aucune opinion personnelle en mairie'),
          b('Only municipal managers must follow the 1905 law while front-desk agents follow private rules', 'Seuls les directeurs appliquent la loi de 1905, pas les guichetiers'),
          b('Citizens may enter city hall only after signing a declaration of religious neutrality', 'Les habitants doivent signer une déclaration de neutralité avant d’entrer'),
        ],
        {
          timer: 40,
          explain: b('Notice the exact contrast: « les agents sont tenus à une stricte neutralité… En revanche, les citoyens… conservent pleinement leur liberté d’opinion ».', 'La charte distingue clairement la neutralité des agents publics de la liberté des usagers.'),
        },
      ),
      hear(
        'On oublie souvent que la loi de mille neuf cent cinq ne vise pas à effacer les religions de la société. Au contraire, en séparant les Églises et l’État, elle garantit à chacun la liberté de croire ou de ne pas croire, tout en assurant que la puissance publique reste neutre et impartiale.',
        b('What common misconception about the 1905 law does the radio commentator correct?', 'Quelle idée fausse sur la loi de 1905 l’intervenant corrige-t-il à la radio ?'),
        [
          b('It does not erase religion from society; rather, it guarantees freedom of belief while keeping the State impartial', 'Elle ne vise pas à supprimer les religions, mais garantit la liberté de croire ou non grâce à un État impartial'),
          b('It forces all French citizens to abandon personal beliefs in private life', 'Elle oblige tous les citoyens français à renoncer à leurs convictions privées'),
          b('It gives the State authority to finance specific churches in each town', 'Elle autorise l’État à financer directement certains cultes locaux'),
          b('It was repealed when the Fifth Republic began in 1958', 'Elle a été annulée lors de la création de la Ve République en 1958'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Catch « On oublie souvent que… ne vise pas à effacer… Au contraire, elle garantit à chacun la liberté… ».', 'Repérez l’opposition « ne vise pas à effacer… Au contraire, elle garantit… tout en assurant un État neutre ».'),
        },
      ),
      mc(
        P.best,
        [
          b('La laïcité repose sur la neutralité de l’État et des agents publics, ce qui permet de protéger la liberté de conscience de tous les citoyens.', 'La laïcité repose sur la neutralité de l’État et des agents publics, ce qui permet de protéger la liberté de conscience de tous les citoyens.'),
          b('La laïcité interdit à toute personne de porter une opinion personnelle dans la rue ou chez soi.', 'La laïcité interdit à toute personne de porter une opinion personnelle dans la rue ou chez soi.'),
          b('La laïcité signifie que la mairie choisit la religion officielle de chaque arrondissement.', 'La laïcité signifie que la mairie choisit la religion officielle de chaque arrondissement.'),
          b('La laïcité concerne uniquement les impôts locaux et les transports en commun.', 'La laïcité concerne uniquement les impôts locaux et les transports en commun.'),
        ],
        {
          fr: 'Quelle définition exprime avec justesse et précision B2 le sens républicain de la laïcité en France ?',
          explain: b('State neutrality + equal protection of freedom of conscience = the accurate legal meaning of French laïcité.', 'Neutralité de la puissance publique + protection égale de la liberté de conscience : définition exacte.'),
        },
      ),
      pairs(
        P.match,
        [
          ['1789', b('Declaration of the Rights of Man and of the Citizen', 'Déclaration des droits de l’homme et du citoyen')],
          ['1905', b('Law separating Church and State (laïcité)', 'Loi de séparation des Églises et de l’État')],
          ['1944', b('Women gain the right to vote in France', 'Reconnaissance du droit de vote des femmes')],
          ['1945', b('Creation of French Social Security', 'Création de la Sécurité sociale solidaire')],
          ['1958', b('Constitution founding the Fifth Republic', 'Constitution fondatrice de la Ve République')],
        ],
      ),
      gap(
        P.completeText,
        'En France, la République est indivisible, ___, démocratique et ___. Elle assure l’___ devant la loi de tous les citoyens sans distinction.',
        [['laïque'], ['sociale'], ['égalité']],
        {
          choices: [
            ['laïque', 'privée', 'ancienne'],
            ['sociale', 'locale', 'lente'],
            ['égalité', 'exception', 'opinion'],
          ],
          explain: b('Article 1 of the 1958 Constitution: « La France est une République indivisible, laïque, démocratique et sociale. Elle assure l’égalité devant la loi… ».', 'Article 1er de la Constitution : « indivisible, laïque, démocratique et sociale » et « égalité devant la loi ».'),
        },
      ),
      ord(
        P.order,
        'La neutralité des agents publics garantit l’égalité de tous les usagers.',
        {
          tr: b('The neutrality of public officials guarantees equality for all users.', 'La neutralité des agents publics garantit l’égalité de tous les usagers.'),
          extra: ['jamais'],
          explain: b('Nominalized subject (La neutralité des agents publics) + verb (garantit) + object (l’égalité de tous les usagers).', 'Sujet nominalisé + verbe + complément d’objet.'),
        },
      ),
      sort(
        b('Sort each rule into Bound by Public Neutrality or Protected Citizen Freedom.', 'Classez chaque situation : Soumis à la neutralité du service public ou Liberté protégée du citoyen.'),
        [b('Public Neutrality Duty', 'Obligation de neutralité publique'), b('Protected Citizen Freedom', 'Liberté du citoyen')],
        [
          ['Un agent d’état civil accueillant le public en mairie', 0],
          ['Un parent exprimant une opinion lors d’un débat associatif privé', 1],
          ['Un enseignant en service dans une école publique', 0],
          ['Un usager déposant un dossier en préfecture dans le calme', 1],
          ['Une affiche officielle rédigée par la collectivité territoriale', 0],
          ['Un citoyen choisissant librement de pratiquer un culte ou non', 1],
        ],
      ),
      say(
        'En garantissant la neutralité de l’État, la laïcité protège la liberté de conscience de chaque citoyen.',
        b('By guaranteeing State neutrality, secularism protects every citizen’s freedom of conscience.', 'En garantissant la neutralité de l’État, la laïcité protège la liberté de conscience de chaque citoyen.'),
        { tip: b('Deliver the causal gerund « En garantissant » smoothly and emphasize « liberté de conscience ».', 'Enchaînez « En garantissant la neutralité de l’État » avec aisance puis posez la voix sur « liberté de conscience ». ') },
      ),
    ],
    [
      b('Since January 1, 2026, French naturalisation demands validated B2 across CE, CO, EE, and EO in the TEF IRN.', 'Depuis le 1er janvier 2026, la naturalisation exige le niveau B2 validé dans les 4 épreuves du TEF IRN.'),
      b('Distinguish state/civil-servant neutrality from citizens’ personal freedom of conscience under the 1905 law.', 'Distinguez nettement la neutralité des agents publics de la liberté de conscience garantie aux citoyens depuis 1905.'),
      b('Keep five anchor civic dates ready for B2 discussions and the Examen civique: 1789, 1905, 1944, 1945, 1958.', 'Retenez cinq repères clés : 1789 (Droits), 1905 (Laïcité), 1944 (Vote des femmes), 1945 (Sécurité sociale), 1958 (Ve République).'),
    ],
    [
      ['la naturalisation', b('acquisition of French citizenship by decree/marriage', 'acquisition de la nationalité française')],
      ['un usager', b('user of a public service', 'citoyen utilisant un service public (mairie, transport, hôpital)')],
      ['impartial(e)', b('impartial / neutral / fair', 'qui traite chacun sans parti pris ni favoritisme')],
      ['le scrutin', b('ballot / election poll', 'vote organisé pour élire des représentants')],
      ['indivisible', b('indivisible (applies equally across all territory)', 'qui forme un ensemble uni sous la même loi')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-04-l2-institutions-ce-co-b2', 'tef26-tr-04-l2-institutions-et-clinique-ce-co-b2'],
    b('Institutions, Rights & B2 CE/CO Inference Clinic', 'Institutions, droits et clinique CE/CO niveau B2'),
    b('Navigate B2 texts and radio debates on French institutions, participatory democracy, and citizenship duties while avoiding concession and irony traps.', 'Décrypter textes et débats radio B2 sur les institutions françaises, la démocratie locale et les devoirs civiques sans tomber dans les pièges de concession.'),
    [
      b('Distinguish executive, legislative (Assemblée nationale & Sénat), and local municipal powers cleanly', 'Distinguer pouvoir exécutif, pouvoir législatif (Assemblée nationale et Sénat) et rôle des communes'),
      b('Track B2 argumentative pivots (force est de constater, en dépit de, certes… ne sauraient) on single play', 'Repérer les charnières B2 (force est de constater, en dépit de, ne sauraient) dès l’écoute unique'),
      b('Conjugate être in the present subjunctive accurately after bien que and il est essentiel que', 'Conjuguer être au subjonctif présent après bien que et il est essentiel que'),
    ],
    12,
    [
      trap(
        b('B2 Trap Clinic: Institutional Confusion & Concession Inversion', 'Pièges B2 : confusion institutionnelle et lecture partielle d’une concession'),
        b(
          'At B2, TEF examiners expect precision on **how public power works** and **how speakers qualify claims**:\n1. **Confusing institutions**: The **Parlement** (Assemblée nationale + Sénat) votes national laws; the **Maire** manages local city services; the **Préfet** represents the national State in a département.\n2. **Stopping at the first positive clause**: When an editorial says *Certes, le budget participatif double la fréquentation ; toutefois, il ne saurait remplacer le Parlement*, the main warning lies **after « toutefois »**!',
          'Au niveau B2, deux pièges reviennent sans cesse :\n1. **Confondre les institutions** : le **Parlement** (Assemblée + Sénat) vote les lois nationales ; le **maire** gère la commune ; le **préfet** représente l’État dans le département.\n2. **S’arrêter avant le pivot** : dans *Certes, le dispositif séduit ; il ne saurait toutefois se substituer aux élus*, la thèse principale suit **toutefois** !',
        ),
      ),
      tip(
        b('Decode B2 discourse markers on the fly in Reading & Listening', 'Repérer les marqueurs de pensée B2 en CE et en CO'),
        b(
          'Listen and scan for four high-value B2 signals:\n• **En dépit de + noun**: *despite* (equivalent to *malgré*).\n• **Force est de constater que**: *one must acknowledge that* (introduces an undeniable fact or gap).\n• **Ne sauraient + infinitive**: formal B2 *cannot possibly* (*ne peuvent pas*).\n• **Bien que + subjonctif**: *although*: flags a concession before the real conclusion.',
          'Repérez quatre signaux B2 très fréquents :\n• **En dépit de + nom** : *malgré* (registre soutenu).\n• **Force est de constater que** : *on est obligé de reconnaître que* (constat solide).\n• **Ne sauraient + infinitif** : *ne peuvent en aucun cas*.\n• **Bien que + subjonctif** : annonce une concession avant la conclusion réelle.',
        ),
      ),
      flash(
        b('French institutions & B2 discourse markers', 'Institutions françaises et connecteurs B2'),
        [
          ['le pouvoir législatif', b('legislative power (Parliament: Assemblée + Sénat)', 'pouvoir qui discute et vote les lois nationales')],
          ['les collectivités territoriales', b('local authorities (communes, départements, régions)', 'administration élue au niveau local et régional')],
          ['en dépit de', b('in spite of / despite (formal)', 'malgré, en registre journalistique B2')],
          ['force est de constater que', b('one must recognize that / facts show', 'il faut bien admettre que')],
          ['se substituer à', b('to replace / act as a substitute for', 'prendre indûment la place de quelque chose')],
          ['le scrutin', b('vote / election ballot', 'opération électorale officielle')],
        ],
      ),
      doc(
        DOC_ASSEMBLEE_ARTICLE,
        b('What nuanced limit do researchers emphasize regarding local participatory budgets in Grenoble and Rennes?', 'Quelle limite nuancée les chercheurs soulignent-ils à propos des budgets participatifs à Grenoble et Rennes ?'),
        [
          b('Although they boost neighborhood turnout, they cannot replace Parliament or resolve rural isolation', 'Bien qu’ils doublent la fréquentation locale, ils ne peuvent ni remplacer le Parlement ni compenser l’isolement rural'),
          b('They caused local voter turnout to drop by half over the last three years', 'Ils ont fait baisser de moitié la participation aux réunions de quartier'),
          b('Mayors want to abolish the national Parliament in favor of city neighborhood meetings', 'Les maires souhaitent supprimer le Parlement national au profit des conseils de quartier'),
          b('Only rural communes outside Rennes and Grenoble are legally allowed to test them', 'Seules les communes rurales ont le droit d’organiser des budgets participatifs'),
        ],
        {
          timer: 45,
          explain: b('Read past the success in Grenoble/Rennes to « Toutefois, des chercheurs rappellent que ces dispositifs ne sauraient se substituer au Parlement ni compenser… certains territoires ruraux ».', 'Le texte reconnaît le succès local puis pose la double limite après « Toutefois » : pas de remplacement du Parlement ni réponse à l’éloignement rural.'),
        },
      ),
      hear(
        'En tant que maire d’une commune moyenne, je défends les conseils citoyens car ils rapprochent l’action publique du quotidien. En dépit des critiques sur le coût de ces consultations, force est de constater que les projets votés par les habitants sont nettement mieux entretenus dans la durée.',
        b('Why does the mayor defend citizen councils despite criticism of their cost?', 'Pourquoi le maire défend-il les conseils citoyens malgré les critiques sur leur coût ?'),
        [
          b('Projects chosen by residents are far better cared for and maintained over the long run', 'Les projets choisis par les habitants sont beaucoup mieux respectés et entretenus durablement'),
          b('Consultations generate major direct profits that double the city tax budget', 'Les consultations rapportent des bénéfices financiers directs à la mairie'),
          b('Citizen councils eliminate the need for any municipal staff or mayor', 'Ils permettent de supprimer tous les services municipaux et le poste de maire'),
          b('Only taxpayers paying the highest local tax may participate in the vote', 'Seuls les contribuables les plus aisés ont le droit d’y participer'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Follow « En dépit des critiques… force est de constater que » -> « projets votés par les habitants sont nettement mieux entretenus ».', 'Après « force est de constater que », l’argument décisif apparaît : meilleur entretien durable par les habitants.'),
        },
      ),
      hear(
        'Certes, l’introduction d’un examen civique suscite parfois des inquiétudes chez les candidats. Toutefois, bien que la préparation exige un effort réel sur nos institutions, elle favorise avant tout une intégration plus confiante et consciente de ses droits comme de ses devoirs.',
        b('What overall view does the speaker express about preparing for the civic exam?', 'Quelle opinion globale la locutrice exprime-t-elle sur la préparation de l’examen civique ?'),
        [
          b('Though demanding real effort, it fosters confident integration grounded in knowing both rights and duties', 'Bien qu’exigeante, elle encourage une intégration confiante fondée sur la connaissance des droits et des devoirs'),
          b('It serves only to discourage newcomers from learning anything about local elections', 'Elle sert uniquement à décourager les candidats avant les élections'),
          b('It focuses exclusively on memorizing historical battles without mentioning daily rights', 'Elle porte uniquement sur des dates anciennes sans parler des droits actuels'),
          b('It is completely effortless and requires zero reading beforehand', 'Elle ne demande aucun effort préalable ni aucune lecture'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Classic B2 concession: « Certes… Toutefois, bien que… elle favorise avant tout une intégration plus confiante… ».', 'Concession double (« Certes… bien que… ») mettant en valeur le bénéfice final : intégration confiante et maîtrise des droits/devoirs.'),
        },
      ),
      mc(
        P.best,
        [
          b('Le Parlement, composé de l’Assemblée nationale et du Sénat, vote les lois de la République, tandis que le maire administre la commune.', 'Le Parlement, composé de l’Assemblée nationale et du Sénat, vote les lois de la République, tandis que le maire administre la commune.'),
          b('Le maire vote les lois nationales pendant que le Sénat gère uniquement les horaires des cantines.', 'Le maire vote les lois nationales pendant que le Sénat gère uniquement les horaires des cantines.'),
          b('La préfecture rédige la Constitution chaque année sans consulter aucun parlementaire.', 'La préfecture rédige la Constitution chaque année sans consulter aucun parlementaire.'),
          b('L’Assemblée nationale dirige uniquement les mairies des arrondissements parisiens.', 'L’Assemblée nationale dirige uniquement les mairies des arrondissements parisiens.'),
        ],
        {
          fr: 'Quelle phrase décrit correctement la répartition des pouvoirs dans la Ve République française ?',
          explain: b('Parliament (Assemblée nationale + Sénat) = legislative national laws; Mayor = municipal administration.', 'Le Parlement (Assemblée nationale + Sénat) vote la loi ; le maire administre la commune.'),
        },
      ),
      conj(
        'être',
        b('Present subjunctive (mandatory after bien que, quoique, il est essentiel que)', 'Subjonctif présent (obligatoire après bien que, quoique, il est essentiel que)'),
        [
          ['que je', 'sois'],
          ['que tu', 'sois'],
          ['qu’il / elle', 'soit'],
          ['que nous', 'soyons'],
          ['que vous', 'soyez'],
          ['qu’ils / elles', 'soient'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular subjunctive stem soi- / soy-: que je sois, qu’il soit, que nous soyons, qu’ils soient.', 'Subjonctif irrégulier d’être : sois, sois, soit, soyons, soyez, soient.'),
        },
      ),
      gap(
        P.completeText,
        'Bien que le budget participatif ___ utile au niveau local, il ne ___ en aucun cas remplacer les élus. Il est essentiel que chaque citoyen ___ informé de ses droits.',
        [['soit'], ['saurait'], ['soit']],
        {
          choices: [
            ['soit', 'est', 'sera'],
            ['saurait', 'savoir', 'sait'],
            ['soit', 'sera', 'était'],
          ],
          explain: b('Both « Bien que » and « Il est essentiel que » trigger subjunctive « soit »; « ne saurait » expresses formal impossibility.', '« Bien que » et « Il est essentiel que » exigent le subjonctif « soit » ; « ne saurait » exprime une impossibilité formelle.'),
        },
      ),
      dict(
        'En dépit de l’abstention, force est de constater que l’engagement local progresse.',
        {
          voice: 'm',
          hint: b('Watch grave accent on à-less « En dépit de », double -ss- in progresse, and silent -t in constater/engagement.', 'Attention à l’accent aigu de dépit, à « force est de constater » et à « l’engagement ».'),
        },
      ),
      ord(
        P.order,
        'Il convient de rappeler que ces dispositifs ne sauraient remplacer le Parlement.',
        {
          tr: b('It should be recalled that these mechanisms cannot possibly replace Parliament.', 'Il convient de rappeler que ces dispositifs ne sauraient remplacer le Parlement.'),
          extra: ['toujours'],
          explain: b('Impersonal B2 opener (Il convient de rappeler que) + subject + formal negative modal (ne sauraient remplacer) + object.', 'Tournure impersonnelle B2 + sujet + « ne sauraient remplacer » + complément.'),
        },
      ),
    ],
    [
      b('Know the division of French institutions clearly: Parliament votes national laws, mayors lead communes, prefects represent the State.', 'Distinguez nettement Parlement (lois nationales), maire (commune) et préfet (représentant de l’État).'),
      b('Track B2 pivot signals (en dépit de, toutefois, force est de constater, ne sauraient) to catch the true stance.', 'Repérez en dépit de, toutefois, force est de constater et ne sauraient pour saisir l’argument central.'),
      b('Use subjunctive « soit » automatically after bien que, quoique, and il est essentiel que.', 'Employez systématiquement le subjonctif après bien que, quoique et il est essentiel que.'),
    ],
    [
      ['l’abstention (f.)', b('voter abstention / non-voting', 'fait de ne pas aller voter lors d’une élection')],
      ['un budget participatif', b('participatory civic budget', 'part du budget municipal décidée directement par le vote des habitants')],
      ['un regain d’intérêt', b('a renewed surge of interest', 'retour net de l’attention ou de la participation')],
      ['un dispositif', b('a scheme / public mechanism', 'mesure ou organisation mise en place par les pouvoirs publics')],
      ['le préambule', b('constitutional preamble', 'texte introductif posant les principes fondamentaux d’une Constitution')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-04-l3-eo-b2-civic-debate', 'tef26-tr-04-l3-eo-b2-debat-et-persuasion-civique'],
    b('TEF IRN Oral Lab: B2 Civic Persuasion & Nuance', 'Atelier oral B2 : argumentation et nuance civique'),
    b('Sustain B2 oral fluency on French civic participation: ask synthesized institutional questions in Section A and debate skeptical friends respectfully in Section B.', 'Tenir l’oral B2 sur l’engagement citoyen : questions synthétiques en Section A et débat nuancé avec un ami sceptique en Section B.'),
    [
      b('Synthesize printed civic flyers quickly into pointed B2 Section A questions using formal vous', 'Formuler des questions précises et synthétiques au vouvoiement en Section A'),
      b('Use structured concession-and-rebuttal loops (Je te l’accorde, mais… / Il ne s’agit pas de…) in Section B', 'Maîtriser concession puis réfutation (Je te l’accorde, mais… / Il ne s’agit pas de…) en Section B'),
      b('Project calm, balanced civic persuasion without interrupting or lecturing your friend', 'Convaincre avec mesure et écoute sans jamais brusquer son interlocuteur'),
    ],
    13,
    [
      card(
        b('What pushes TEF IRN Oral from B1 into B2?', 'Ce qui fait passer l’oral du TEF IRN de B1 à B2'),
        b(
          'At **B2**, raters verify whether you can **abstract slightly beyond personal convenience** while keeping natural conversation:\n• **Section A**: Connect missing rules (*Quel est le critère de sélection, et comment garantissez-vous la transparence des résultats ?*).\n• **Section B**: When a friend dismisses civic life as pointless (*Ça ne sert à rien de voter !*), **concede the kernel of truth** (*Je te l’accorde, un vote seul ne règle pas tout…*), **reframe the mechanism** (*Il ne s’agit pas de… mais plutôt de…*), and **highlight long-term impact** (*À long terme, ce sont nos quartiers qui y gagnent*).',
          'En **B2**, le jury cherche une pensée **structurée et nuancée**, tout en restant naturelle :\n• **Section A** : reliez vos questions sur critères, transparence et suivi.\n• **Section B** : face au cynisme d’un ami (*Ça ne sert à rien !*), **concédez la part de vérité** (*Je te l’accorde…*), **recadrez l’enjeu** (*Il ne s’agit pas de…, mais plutôt de…*) et **montrez l’effet durable**.',
        ),
      ),
      flash(
        b('B2 oral debate & synthesis formulas', 'Formules B2 de débat et de synthèse orale'),
        [
          ['Je te l’accorde, mais…', b('I grant you that, yet… (Sec B)', 'concède un point valable avant de nuancer')],
          ['Il ne s’agit pas de…, mais plutôt de…', b('It isn’t a question of…, but rather of…', 'recadre avec précision un malentendu')],
          ['Tu négliges peut-être un aspect important.', b('You may be overlooking an important angle.', 'introduit gentiment un contre-argument')],
          ['À long terme', b('In the long run / long term', 'élargit la discussion au-delà de l’immédiat')],
          ['Comment garantissez-vous que… ?', b('How do you ensure that…? (Sec A)', 'question B2 sur le suivi ou la transparence')],
          ['Qu’en penses-tu vraiment ?', b('What do you genuinely think about it?', 'relance le dialogue avec naturel')],
        ],
      ),
      doc(
        DOC_BUDGET_PARTICIPATIF,
        b('On Lyon’s participatory budget page, which B2 Section A question focuses on MISSING procedural governance?', 'Sur le portail du budget participatif de Lyon, quelle question B2 vise une règle de fonctionnement MANQUANTE ?'),
        [
          b('How technical feasibility is reviewed before voting and within what timeframe winning projects are actually built', 'Comment la faisabilité technique des projets est évaluée avant le vote et dans quel délai les projets élus sont réalisés'),
          b('What total budget envelope Lyon allocated to the program and the minimum participant age', 'Quel est le montant total de l’enveloppe et l’âge minimum pour voter'),
          b('Whether foreign residents aged 16+ without French citizenship may submit an idea', 'Si les résidents non français dès 16 ans peuvent déposer une idée'),
          b('When the November deadline closes on the municipal platform', 'Quelle est la date limite de dépôt en novembre sur la plateforme'),
        ],
        {
          timer: 40,
          explain: b('8M euros, age 16+, non-citizen eligibility, and November 30 deadline are printed: ask about technical vetting and implementation timeline!', 'Les 8 millions, l’âge de 16 ans, l’ouverture à tous les résidents et le 30 novembre sont écrits : interrogez sur les critères techniques et les délais de réalisation !'),
        },
      ),
      hear(
        'Franchement, le budget participatif de la mairie, c’est juste de la communication politique ! Les habitants passent des heures à proposer des idées, puis rien n’est construit avant cinq ans, et ce sont toujours les mêmes quartiers aisés qui obtiennent les fonds.',
        b('Which two B2-level criticisms does your friend make about participatory budgets?', 'Quelles deux critiques précises votre ami formule-t-il contre le budget participatif ?'),
        [
          b('Slow implementation delays ("political PR") and unequal funding favoring wealthier districts', 'Des délais de réalisation trop lents (« simple vitrine politique ») et une inégalité au profit des quartiers aisés'),
          b('The minimum age of 16 excludes all university students and working adults', 'L’âge minimum de 16 ans exclut tous les étudiants et travailleurs'),
          b('Eight million euros is ten times more than the city can legally spend', 'Huit millions d’euros représentent une somme illégale pour la mairie'),
          b('Only school principals are allowed to vote on ecological projects', 'Seuls les directeurs d’école ont le droit de voter sur l’écologie'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('A B2 friend raises systemic skepticism (PR / slow execution + neighborhood inequality): answer both thoughtfully!', 'Votre ami soulève deux critiques structurelles : lenteur d’exécution (« communication ») et inégalité entre quartiers.'),
        },
      ),
      dlg(
        b('Section A Call: Clarifying Lyon Participatory Budget Governance', 'Appel Section A : modalités du budget participatif à Lyon'),
        b('Call M. Delacroix at Lyon’s civic participation office using formal vous and B2 governance questions.', 'Appelez M. Delacroix au service citoyen de Lyon pour obtenir des précisions techniques et financières au vouvoiement.'),
        [['Vous', 'f2'], ['M. Delacroix', 'm2']],
        [
          [0, { options: ['Bonjour Monsieur, je vous appelle au sujet du budget participatif citoyen. Pourriez-vous m’indiquer comment vos services vérifient la faisabilité des projets déposés avant le vote ?', 'Allô, tu donnes combien d’argent aux quartiers ?', 'Est-ce que j’ai le droit de voter si j’ai seize ans ?'], explain: b('Opens politely and targets missing technical-vetting governance rather than printed age/budget facts.', 'Ouverture polie ciblant les critères de faisabilité absents de la page web.') }],
          [1, 'Bonjour Madame ! Chaque proposition est analysée par nos ingénieurs municipaux en décembre selon trois critères : intérêt général, compétence municipale et coût réaliste.', 'Hello Madam! Each proposal is reviewed by our city engineers in December across three criteria: public interest, municipal remit, and realistic cost.'],
          [0, { options: ['C’est très clair, merci. En outre, comment garantissez-vous l’équilibre entre les différents arrondissements, et dans quel délai les projets gagnants sont-ils réalisés ?', 'Est-ce que la végétalisation des écoles est un thème prioritaire ?', 'Alors vous refusez la moitié des idées !'], explain: b('Synthesizes clearly, adds « En outre », and asks two sharp governance follow-ups (district equity + implementation timeline).', 'Synthétise puis enchaîne avec « En outre » sur l’équité entre arrondissements et les délais concrets.') }],
          [1, 'Une enveloppe réservée est attribuée aux quartiers prioritaires pour assurer l’équité, et les travaux doivent démarrer dans les dix-huit mois suivant le vote.', 'A dedicated share goes to priority districts to ensure fairness, and construction must begin within eighteen months of the vote.'],
          [0, { options: ['Cette garantie d’équité et ce suivi sur dix-huit mois sont très rassurants. Merci beaucoup pour ces précisions, excellente journée Monsieur !', 'Dix-huit mois c’est trop lent, au revoir !', 'Quel âge faut-il pour déposer une idée ?'], explain: b('Evaluates the response succinctly and closes politely.', 'Souligne la valeur des précisions reçues et conclut avec politesse.') }],
        ],
        true,
      ),
      dlg(
        b('Section B Debate: Answering Cynicism About Local Civic Participation', 'Débat Section B : convaincre Claire malgré son scepticisme civique'),
        b('Debate your friend Claire (use tu!) with B2 concessions, reframing, and evidence.', 'Débattez avec votre amie Claire (tutoiement) avec concessions nuancées, recadrage et faits concrets.'),
        [['Vous', 'f2'], ['Claire', 'f']],
        [
          [0, { options: ['Salut Claire ! Tu sais que la ville lance son budget participatif ? Comme tu t’impliques déjà dans l’école du quartier, ça te dirait qu’on dépose un projet d’ombrelles végétales ensemble ?', 'Bonjour Madame Claire, la République vous oblige à participer au scrutin.', 'Si tu ne votes pas pour mon idée, notre quartier restera toujours sale.'], explain: b('Personal link to Claire’s real interests using tu and a concrete civic proposal.', 'Lien personnel avec l’engagement de Claire au tutoiement et proposition concrète.') }],
          [1, 'Oh, la politique locale… je te trouve bien naïve ! Ça prend un temps fou, rien ne bouge jamais, et au final ce sont toujours les mêmes quartiers favorisés qui gagnent.', 'Oh, local politics… I think you’re being naive! It takes ages, nothing ever moves, and in the end the same wealthy districts always win.'],
          [0, { options: ['Je te l’accorde, certains projets mettent du temps à sortir de terre et la méfiance est compréhensible. Mais justement, la ville réserve une part du budget aux quartiers prioritaires et s’engage sur dix-huit mois : si on ne participe pas, on laisse d’autres décider à notre place.', 'Tu as totalement tort d’être cynique, il est interdit de critiquer la mairie !', 'Bon ben laisse tomber alors, j’irai voir quelqu’un de plus optimiste.'], explain: b('Concedes real distrust (« Je te l’accorde »), brings specific safeguards (priority-district quota + 18-month cap), and finishes with civic agency!', 'Concède la méfiance légitime, répond par des faits précis (part réservée + 18 mois) et rappelle l’enjeu démocratique.') }],
          [1, 'D’accord, s’il y a vraiment une enveloppe dédiée au quartier et un délai garanti de dix-huit mois, je veux bien regarder le dossier avec toi ce week-end !', 'Okay, if there really is a dedicated neighborhood share and a guaranteed 18-month timeline, I’m willing to look over the application with you this weekend!'],
        ],
        false,
      ),
      sort(
        b('Sort each debating tactic into Constructive B2 Persuasion or Counterproductive Confrontation.', 'Classez chaque réplique : Persuasion B2 constructive ou Confrontation stérile.'),
        [b('Constructive B2 Persuasion', 'Persuasion B2 constructive'), b('Counterproductive Confrontation', 'Confrontation stérile')],
        [
          ['Je te l’accorde, la lenteur administrative décourage parfois ; toutefois…', 0],
          ['Tu ne comprends rien au fonctionnement de la démocratie !', 1],
          ['Il ne s’agit pas de remplacer l’État, mais plutôt d’améliorer notre rue.', 0],
          ['C’est comme ça, tu dois participer sinon tu n’es pas une bonne citoyenne.', 1],
          ['À long terme, ce sont les enfants du quartier qui profiteront de cette cour végétalisée.', 0],
          ['Tes critiques sont ridicules et totalement fausses.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je te l’___, la méfiance est fréquente. ___, il ne ___ pas de faire de la politique abstraite, mais d’améliorer concrètement la vie du quartier.',
        [['accorde'], ['Toutefois'], ['s’agit']],
        {
          choices: [
            ['accorde', 'interdis', 'oublie'],
            ['Toutefois', 'Puisque', 'Avant'],
            ['s’agit', 'vaut', 'convient'],
          ],
          explain: b('Classic B2 oral debate sequence: « Je te l’accorde… Toutefois, il ne s’agit pas de… ».', 'Enchaînement B2 oral naturel : concession « Je te l’accorde », pivot « Toutefois » et recadrage « il ne s’agit pas de ».'),
        },
      ),
      say(
        'Je te l’accorde, les délais semblent longs ; toutefois, laisser d’autres décider à notre place serait dommage.',
        b('I grant you the timelines seem long; however, letting others decide in our place would be a shame.', 'Je te l’accorde, les délais semblent longs ; toutefois, laisser d’autres décider à notre place serait dommage.'),
        { tip: b('Deliver « Je te l’accorde » calmly, pause slightly at the semicolon, and lean warmly into « toutefois ».', 'Concédez posément avant le point-virgule puis relancez avec conviction sur « toutefois ». ') },
      ),
      say(
        'Pourriez-vous me préciser comment vous garantissez l’équité entre les quartiers prioritaires et le centre-ville ?',
        b('Could you clarify how you guarantee fairness between priority neighborhoods and the city center?', 'Pourriez-vous me préciser comment vous garantissez l’équité entre les quartiers prioritaires et le centre-ville ?'),
        { tip: b('Keep a clear, measured formal tone appropriate for Section A institutional calls.', 'Gardez un ton courtois et assuré adapté aux appels institutionnels de Section A.') },
      ),
      ord(
        P.order,
        'Il ne s’agit pas de remplacer l’État, mais plutôt de renforcer la solidarité.',
        {
          tr: b('It is not a matter of replacing the State, but rather of strengthening solidarity.', 'Il ne s’agit pas de remplacer l’État, mais plutôt de renforcer la solidarité.'),
          extra: ['jamais'],
          explain: b('Reframing formula: « Il ne s’agit pas de + infinitive, mais plutôt de + infinitive ».', 'Structure de recadrage B2 : Il ne s’agit pas de… mais plutôt de…'),
        },
      ),
    ],
    [
      b('In B2 Section A, target procedural fairness, vetting criteria, and timelines instead of repeating printed brochure data.', 'En Section A B2, interrogez sur les critères, l’équité et les délais de suivi plutôt que sur les chiffres imprimés.'),
      b('In B2 Section B, disarm cynicism by conceding a real flaw first (« Je te l’accorde… ») before introducing factual safeguards.', 'En Section B B2, désamorcez le scepticisme en concédant d’abord un point réel avant d’apporter des garanties concrètes.'),
      b('Use reframing structures (« Il ne s’agit pas de…, mais plutôt de… ») to elevate everyday debates.', 'Servez-vous de « Il ne s’agit pas de…, mais plutôt de… » pour élever et clarifier le débat.'),
    ],
    [
      ['la faisabilité technique', b('technical feasibility', 'possibilité pratique de réaliser un projet selon les règles et coûts')],
      ['l’équité territoriale (f.)', b('fair balance across neighborhoods/regions', 'juste répartition des moyens entre tous les quartiers')],
      ['la méfiance', b('distrust / skepticism', 'manque de confiance envers une institution ou promesse')],
      ['un quartier prioritaire', b('designated priority neighborhood needing extra investment', 'secteur urbain bénéficiant d’aides publiques renforcées')],
      ['le vivre-ensemble', b('living together harmoniously across diversity', 'capacité de citoyens différents à cohabiter dans le respect')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-04-l4-ee-b2-civic-essay-workshop', 'tef26-tr-04-l4-atelier-ee-b2-essai-citoyen'],
    b('TEF IRN Writing Workshop: B2 Civic Argument & Synthesis', 'Atelier EE B2 : argumentation citoyenne structurée'),
    b('Produce B2 civic writing with nominalization, subjunctive clauses, formal register, and balanced counter-argument refutation.', 'Rédiger des essais civiques B2 maîtrisés : nominalisation, subjonctif, registre soutenu et réfutation équilibrée.'),
    [
      b('Elevate B1 clauses into concise B2 nominalized noun phrases (la mise en place, le renforcement de)', 'Transformer des phrases verbales B1 en groupes nominaux B2 précis (le renforcement de, la mise en œuvre)'),
      b('Use avoir in the present subjunctive accurately after pourvu que and afin que', 'Conjuguer avoir au subjonctif présent après pourvu que, bien que et afin que'),
      b('Draft and edit a 205-260 word B2 reader letter on local civic engagement and Republican cohesion', 'Rédiger et relire une lettre argumentée B2 de 205 à 260 mots sur l’engagement citoyen local'),
    ],
    13,
    [
      tip(
        b('What distinguishes B2 Writing from B1 in France’s Naturalisation Exam', 'Ce qui distingue un écrit B2 d’un écrit B1 à la naturalisation'),
        b(
          'At B1 you write clear connected sentences; at **B2**, graders check four upgrades:\n1. **Nominalization & precise abstract nouns**: *le renforcement du lien social*, *la substitution à des emplois permanents* (not just *aider les gens*).\n2. **Subjunctive control**: *pourvu qu’elles complètent…*, *bien que certains redoutent…*\n3. **Nuanced concession & conditional**: *Certes, certains observateurs redoutent… Toutefois, ce risque disparaît dès lors que…*\n4. **Balanced civic perspective**: Link personal action to wider democratic rights and duties.',
          'En B1, on relie clairement des idées ; en **B2**, le jury attend quatre sauts de qualité :\n1. **Nominalisation précise** : *le renforcement de la solidarité*, *toute substitution à des postes permanents*.\n2. **Subjonctif maîtrisé** : *pourvu qu’elles complètent…*, *bien que cela exige…*\n3. **Concession solide** : *Certes… Toutefois, dès lors que…*\n4. **Portée citoyenne** : relier l’initiative locale aux valeurs et responsabilités démocratiques.',
        ),
      ),
      card(
        b('B1-to-B2 Sentence Surgery: Nominalization & Register', 'Chirurgie de phrase B1 -> B2 : nominalisation et registre'),
        b(
          'See how replacing loose verb strings with compact noun phrases sharpens B2 prose:',
          'Observez comment la nominalisation densifie et élève immédiatement votre copie B2 :',
        ),
        {
          table: {
            head: [b('Idea', 'Idée'), b('B1 Phrasing', 'Formulation B1'), b('B2 Nominalized Upgrade', 'Amélioration B2')],
            rows: [
              [b('Support', 'Soutien'), 'Quand la mairie aide les associations…', 'Le soutien financier municipal aux associations…'],
              [b('Risk', 'Risque'), 'On ne doit pas remplacer les employés.', 'Il faut interdire toute substitution à des postes permanents.'],
              [b('Consequence', 'Effet'), 'Cela aide les gens à bien vivre ensemble.', 'Cela favorise le renforcement durable du vivre-ensemble républicain.'],
            ],
          },
        },
      ),
      doc(
        DOC_PRESS_SERVICE_CIVIQUE,
        b('Which thesis statement establishes the clearest, most nuanced B2 position for this prompt?', 'Quelle phrase d’introduction pose la thèse B2 la plus claire et la plus nuancée pour ce sujet ?'),
        [
          b('À mon sens, ces initiatives locales jouent un rôle irremplaçable dans le renforcement de la solidarité, pourvu qu’elles complètent les services publics sans jamais les remplacer.', 'À mon sens, ces initiatives locales jouent un rôle irremplaçable dans le renforcement de la solidarité, pourvu qu’elles complètent les services publics sans jamais les remplacer.'),
          b('Je suis tout à fait pour l’engagement citoyen parce que c’est vraiment très gentil d’aider les personnes âgées.', 'Je suis tout à fait pour l’engagement citoyen parce que c’est vraiment très gentil d’aider les personnes âgées.'),
          b('Beaucoup de gens travaillent bénévolement en France depuis plusieurs années déjà.', 'Beaucoup de gens travaillent bénévolement en France depuis plusieurs années déjà.'),
          b('L’État devrait licencier tous les fonctionnaires et confier l’école publique uniquement aux bénévoles.', 'L’État devrait licencier tous les fonctionnaires et confier l’école publique uniquement aux bénévoles.'),
        ],
        {
          timer: 40,
          explain: b('Strong thesis + nominalization (« renforcement de la solidarité ») + essential civic condition (« pourvu qu’elles complètent les services publics sans jamais les remplacer »).', 'Thèse affirmée, nominalisation soignée et garde-fou républicain introduit par « pourvu que + subjonctif ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Toutefois, ce risque disparaît dès lors que des règles transparentes interdisent toute substitution à des postes permanents.', 'Toutefois, ce risque disparaît dès lors que des règles transparentes interdisent toute substitution à des postes permanents.'),
          b('Mais si la mairie fait attention, il n’y aura sûrement aucun petit souci avec les salariés.', 'Mais si la mairie fait attention, il n’y aura sûrement aucun petit souci avec les salariés.'),
          b('De toute façon, les observateurs critiquent toujours tout ce que proposent les élus.', 'De toute façon, les observateurs critiquent toujours tout ce que proposent les élus.'),
          b('Alors les bénévoles doivent simplement travailler gratuitement quarante heures par semaine.', 'Alors les bénévoles doivent simplement travailler gratuitement quarante heures par semaine.'),
        ],
        {
          fr: 'Quelle phrase réfute au meilleur niveau B2 la crainte que le bénévolat remplace des emplois publics ?',
          explain: b('Formal pivot « Toutefois » + causal condition « dès lors que » + B2 noun « toute substitution à des postes permanents ».', 'Pivot soutenu « Toutefois », condition précise « dès lors que » et nominalisation exacte « toute substitution à des postes permanents ».'),
        },
      ),
      conj(
        'avoir',
        b('Present subjunctive (after bien que, pourvu que, sans que)', 'Subjonctif présent (après bien que, pourvu que, sans que)'),
        [
          ['que j’', 'aie'],
          ['que tu', 'aies'],
          ['qu’il / elle', 'ait'],
          ['que nous', 'ayons'],
          ['que vous', 'ayez'],
          ['qu’ils / elles', 'aient'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the -y- spelling with nous/vous (ayons, ayez) vs -i- in singular and 3rd plural (aie, aies, ait, aient).', 'Attention au y à nous/vous (ayons, ayez) et au i ailleurs (aie, aies, ait, aient) sans -e final à il/elle ait.'),
        },
      ),
      gap(
        P.completeText,
        '___ certains redoutent une baisse de moyens publics, ce dispositif reste précieux, ___ il garantisse un encadrement sérieux ___ ne remplace aucun emploi.',
        [['Bien que'], ['pourvu qu’'], ['qui']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Pendant que'],
            ['pourvu qu’', 'malgré qu’', 'parce qu’'],
            ['qui', 'que', 'dont'],
          ],
          explain: b('Concessive « Bien que » + conditional subjunctive « pourvu qu’il garantisse » + subject relative « qui ne remplace ».', 'Concession (« Bien que »), condition au subjonctif (« pourvu qu’ ») et relatif sujet (« qui »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['pourvu que + subjonctif', b('provided that / as long as', 'à la condition indispensable que')],
          ['dès lors que', b('given that / once / as soon as', 'à partir du moment où une règle est posée')],
          ['pallier un manque', b('to make up for a shortage (no à!)', 'compenser une insuffisance sans préposition « à »')],
          ['en somme', b('all in all / in short', 'pour résumer l’essentiel de l’argumentation')],
          ['un encadrement pédagogique', b('structured educational supervision', 'accompagnement formé pour guider les participants')],
        ],
      ),
      ord(
        P.order,
        'Cette coopération concrète transforme la fraternité en actes quotidiens.',
        {
          tr: b('This concrete cooperation turns fraternity into everyday actions.', 'Cette coopération concrète transforme la fraternité en actes quotidiens.'),
          extra: ['jamais'],
          explain: b('Subject (Cette coopération concrète) + verb (transforme) + object (la fraternité) + result phrase (en actes quotidiens).', 'Sujet nominalisé + verbe + objet + en + résultat.'),
        },
      ),
      dict(
        'Bien que cette mission soit exigeante, elle consolide durablement nos valeurs démocratiques.',
        {
          voice: 'f2',
          hint: b('Watch subjunctive « soit » after Bien que and adverb ending -ment on durablement.', 'Attention au subjonctif « soit » après Bien que et à l’orthographe de durablement.'),
        },
      ),
      sort(
        b('Sort each phrase into Polished B2 Formal Register or Conversational B1 Register.', 'Classez chaque tournure : Registre B2 soutenu ou Registre B1 trop familier.'),
        [b('Polished B2 Formal Register', 'Registre B2 soutenu'), b('Conversational B1 Register', 'Registre B1 familier')],
        [
          ['À mon sens, l’engagement citoyen joue un rôle irremplaçable.', 0],
          ['Moi je trouve que c’est super sympa pour le quartier.', 1],
          ['Force est de constater que cette coopération réduit les tensions sociales.', 0],
          ['Comme ça tout le monde est content et il y a moins de problèmes.', 1],
        ],
      ),
      write(
        b('Guided Writing: B2 Civic Reader Letter on Local Citizenship (205-260 words)', 'Atelier écrit : lettre argumentée B2 sur l’engagement citoyen (205-260 mots)'),
        b(
          'Read the prompt:\n*"Plusieurs communes françaises proposent de financer des missions d’engagement citoyen local (aide aux aînés, transition écologique, accompagnement scolaire) afin de renforcer le lien social. Pensez-vous que l’engagement associatif ou civique local joue un rôle essentiel dans la cohésion républicaine ?"*\n\nWrite a formal 205-260 word B2 letter to the editor featuring a nuanced thesis, two developed arguments linking local cooperation to democratic responsibility, a calm refutation (Certes / Toutefois), and a polished closing.',
          'Lisez le sujet :\n*« Plusieurs communes françaises proposent de financer des missions d’engagement citoyen local (aide aux aînés, transition écologique, accompagnement scolaire) afin de renforcer le lien social. Pensez-vous que l’engagement associatif ou civique local joue un rôle essentiel dans la cohésion républicaine ? »*\n\nRédigez une lettre formelle B2 de 205 à 260 mots : thèse nuancée, deux arguments reliant action locale et responsabilité démocratique, réfutation (Certes / Toutefois) et conclusion soignée.',
        ),
        205,
        260,
        [
          b('Presents a nuanced thesis with condition (pourvu que + subjunctive)', 'Pose une thèse nuancée assortie d’une condition (pourvu que + subjonctif)'),
          b('Uses B2 nominalization and connects local volunteering to Republican fraternity & democracy', 'Emploie des nominalisations B2 reliant engagement local, fraternité et démocratie'),
          b('Refutes the public-job substitution fear via Certes / Toutefois within 205-260 words', 'Réfute la crainte de substitution d’emplois publics avec Certes / Toutefois en 205-260 mots'),
        ],
        'Madame la Rédactrice en chef,\n\nJ’ai suivi avec beaucoup d’intérêt votre récent dossier spécial consacré au soutien financier municipal aux missions d’engagement citoyen. À mon sens, ces initiatives locales jouent un rôle irremplaçable dans le renforcement de la solidarité et du vivre-ensemble républicain, pourvu qu’elles complètent les services publics sans jamais les remplacer.\n\nEn premier lieu, l’engagement civique favorise la rencontre entre des citoyens d’âges et d’horizons différents. Qu’il s’agisse d’accompagner des personnes âgées isolées ou d’animer un atelier écologique, cette coopération concrète transforme la fraternité en actes quotidiens et réduit les tensions sociales dans les quartiers.\n\nEn second lieu, la participation associative développe une conscience civique active chez les jeunes comme chez les adultes. En comprenant de l’intérieur le fonctionnement quotidien d’une commune et les besoins collectifs, chacun exerce plus concrètement ses responsabilités démocratiques, bien au-delà du simple jour de vote.\n\nCertes, certains observateurs redoutent que les collectivités utilisent le bénévolat pour pallier un manque d’emplois publics qualifiés. Toutefois, ce risque disparaît dès lors que des règles transparentes interdisent toute substitution à des postes permanents et garantissent un véritable encadrement pédagogique.\n\nEn somme, encourager l’engagement local consolide durablement nos valeurs démocratiques et mérite un appui constant des municipalités françaises sur tout le territoire national dès l’année prochaine.\n\nJe vous prie d’agréer, Madame la Rédactrice en chef, l’expression de mes salutations distinguées.\n\nNadia Benali',
        {
          phrases: ['Madame la Rédactrice en chef,', 'À mon sens,', 'pourvu qu’elles', 'Qu’il s’agisse', 'En second lieu,', 'Certes,', 'dès lors que', 'En somme,'],
          modelNote: b('Notice the B2 precision: subjunctive condition (« pourvu qu’elles complètent »), nominalizations (« le renforcement », « toute substitution »), exact verb usage (« pallier un manque », never *pallier à*), and clean 220-word length.', 'Notez la justesse B2 : subjonctif après « pourvu que », nominalisations précises, construction directe « pallier un manque » (sans « à ») et format net d’environ 220 mots.'),
        },
      ),
    ],
    [
      b('Upgrade verb-heavy B1 phrases with crisp B2 nominalizations (le renforcement de, toute substitution à).', 'Remplacez les suites de verbes simples par des nominalisations B2 précises.'),
      b('Master the exact subjunctive forms of être and avoir for bien que, pourvu que, and il est essentiel que.', 'Maîtrisez être et avoir au subjonctif présent après bien que, pourvu que et il est essentiel que.'),
      b('Note the classic B2 trap: write pallier un manque directly, never *pallier à un manque.', 'Évitez une faute classique de copie B2 : on écrit « pallier un manque » directement, jamais « pallier à ».'),
    ],
    [
      ['pallier', b('to make up for / mitigate (direct object, no à)', 'compenser ou corriger une lacune sans préposition « à »')],
      ['d’âges et d’horizons différents', b('of different ages and backgrounds', 'de générations et milieux variés')],
      ['consolider', b('to strengthen / consolidate', 'rendre plus solide et durable')],
      ['au-delà de', b('beyond / going further than', 'plus loin que, en dépassant une limite')],
      ['irremplaçable', b('irreplaceable', 'dont rien d’autre ne peut jouer le rôle')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-04-l5-graded-naturalisation-b2-exam', 'tef26-tr-04-l5-devoir-note-naturalisation-b2'],
    b('Graded TEF Assignment: Naturalisation B2 4-Skill Mock', 'Devoir noté type TEF : simulation Naturalisation B2'),
    b('Pass a graded 4-skill B2 naturalisation mock integrating editorial equality themes, single-play civic & institutional audio, subjunctive control, dictation, and a B2 debate.', 'Réussir un devoir noté B2 Naturalisation complet : éditorial sur l’égalité, écoutes uniques institutions et laïcité, subjonctif, dictée et débat civique Section B.'),
    [
      b('Solve timed B2 Reading (CE) and single-play Listening (CO) tasks on French institutions, equality, and secularism', 'Réussir des épreuves chronométrées de CE et de CO B2 sur égalité, institutions et laïcité'),
      b('Verify 2026 naturalisation eligibility rules and accurate B2 subjunctive usage', 'Appliquer les règles 2026 de la naturalisation et la syntaxe du subjonctif B2'),
      b('Sustain a nuanced B2 Section B civic debate and deliver a clear oral synthesis', 'Tenir un débat argumenté B2 en Section B puis formuler une synthèse orale solide'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Naturalisation B2 (2026 Standard)', 'Devoir noté type TEF : validation Naturalisation B2 (2026)'),
        b(
          '**2026 Naturalisation Protocol**: Complete **8 timed graded tasks** spanning B2 press reading, single-play civic/institutional listening, 2026 reform scoring, B2 connectors, subjunctive *faire*, and dictation, then complete the **capstone Section B civic debate** and spoken synthesis. Remember: **zero penalty** on MCQs, and all 4 TEF IRN papers must reach B2!',
          '**Protocole Naturalisation 2026** : réalisez d’abord les **8 exercices notés sous chrono** (éditorial B2, écoutes uniques civiques, réforme 2026, connecteurs, subjonctif de faire et dictée), puis menez le **débat de synthèse en Section B** et la conclusion orale. Zéro point négatif en QCM : visez le B2 dans les quatre épreuves !',
        ),
      ),
      doc(
        DOC_CHRONIQUE_EGALITE,
        b('Timed CE Check: What paradox does the editorial highlight using « Certes… il n’en demeure pas moins que… »?', 'Sous chrono CE : quel contraste l’éditorial met-il en évidence grâce à « Certes… il n’en demeure pas moins que… » ?'),
        [
          b('Despite growing political parity in city councils and public service, private-sector pay gaps persist and require stronger pay transparency', 'Malgré les progrès de la parité municipale et publique, les écarts de salaire persistent dans le privé et exigent plus de transparence'),
          b('Workplace equality was completely achieved across all private sectors in 1946', 'L’égalité salariale a été totalement achevée dans le privé dès 1946'),
          b('City councils refuse to enforce gender parity rules in public institutions', 'Les conseils municipaux refusent d’appliquer la parité dans la fonction publique'),
          b('Salary transparency laws are unconstitutional under the 1946 Preamble', 'Les contrôles de transparence salariale sont interdits par le Préambule de 1946'),
        ],
        {
          timer: 45,
          explain: b('Notice « Certes, la parité progresse… il n’en demeure pas moins que les écarts de rémunération persistent dans plusieurs branches privées ».', 'La charnière « il n’en demeure pas moins que » pointe la persistance des écarts salariaux dans le privé.'),
        },
      ),
      hear(
        'Pour éviter toute confusion lors de l’examen civique, rappelons la distinction entre trois acteurs publics : le Parlement vote la loi nationale au nom du peuple, le maire gère les services de proximité dans sa commune, tandis que le préfet veille à l’application des lois de l’État dans chaque département.',
        b('Timed CO Check: Which role belongs to the « préfet » according to the civic briefing?', 'Sous chrono CO : quel rôle appartient exactement au préfet d’après ce rappel civique ?'),
        [
          b('Ensuring national State laws are applied within each département', 'Veiller à l’application des lois de l’État dans chaque département'),
          b('Debating and voting on national bills inside the French Senate', 'Débattre et voter les lois nationales au sein du Sénat'),
          b('Running local municipal nurseries and sports facilities directly as an elected official', 'Gérer en tant qu’élu local les crèches et équipements d’une commune'),
          b('Replacing all elected mayors during national legislative elections', 'Remplacer tous les maires élus pendant les élections législatives'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Match all three accurately: Parliament = national laws; Mayor = local municipal services; Préfet = State law enforcement in each département.', 'Trois acteurs bien distincts : Parlement (lois nationales), maire (commune), préfet (État dans le département).'),
        },
      ),
      hear(
        'Dans une récente décision sur les équipements sportifs municipaux, les juges ont rappelé l’équilibre de la laïcité : si une commune peut fixer des règles d’hygiène et de sécurité égales pour tous, elle ne saurait prendre une mesure visant spécifiquement une conviction religieuse sans porter atteinte à la liberté des usagers.',
        b('Timed CO Check: What principle did judges affirm regarding municipal sports facilities?', 'Sous chrono CO : quel principe les juges ont-ils rappelé pour les équipements sportifs municipaux ?'),
        [
          b('Towns may set universal hygiene and safety rules, but cannot target a specific religious belief without violating user freedom', 'Une commune peut fixer des règles générales d’hygiène et de sécurité, mais ne peut viser une religion précise sans violer la liberté des usagers'),
          b('Municipal swimming pools must ban all users who hold private religious beliefs', 'Les piscines municipales doivent interdire l’accès à tout usager ayant une religion'),
          b('Safety rules do not apply to municipal sports facilities under the 1905 law', 'Les règles de sécurité ne s’appliquent jamais aux stades municipaux'),
          b('Judges transferred control of all town sports clubs to the national Parliament', 'Les juges ont confié la gestion des clubs sportifs au Parlement national'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Notice « règles d’hygiène et de sécurité égales pour tous » vs « ne saurait prendre une mesure visant spécifiquement une conviction religieuse ».', 'Équilibre juridique clair : règles d’hygiène/sécurité universelles autorisées, mais interdiction de cibler une conviction.'),
        },
      ),
      mc(
        P.best,
        [
          b('She must raise Expression Écrite from B1 to B2, because since Jan 2026 naturalisation requires B2 in all four skills of the TEF IRN.', 'Elle doit hisser l’Expression Écrite de B1 à B2, car la naturalisation exige depuis janvier 2026 le B2 dans les quatre épreuves du TEF IRN.'),
          b('She already qualifies automatically because B1 Writing was accepted before 2026 and still counts.', 'Elle remplit déjà la condition car un B1 en EE suffit grâce à ses C1 en CE et CO.'),
          b('Only oral scores matter for citizenship applications submitted after January 2026.', 'Seules les notes d’oral comptent pour la naturalisation depuis janvier 2026.'),
          b('She can submit her old B1 test indefinitely without checking the four-skill rule.', 'La règle des quatre compétences ne s’applique jamais à l’écrit.'),
        ],
        {
          fr: 'Leïla prépare la naturalisation en 2026 : elle obtient C1 en CE et CO, B2 en EO, mais B1 en Expression Écrite. Quelle analyse est exacte ?',
          timer: 35,
          explain: b('Since Jan 1, 2026, naturalisation requires B2 across ALL 4 skills; one B1 writing paper prevents validation until raised to B2.', 'Depuis le 1er janvier 2026, le B2 est exigé dans chaque compétence : le B1 en EE bloque la validation tant qu’il n’atteint pas B2.'),
        },
      ),
      gap(
        P.completeText,
        '___ la parité progresse dans les conseils municipaux, il ___ indispensable que les entreprises ___ des efforts concrets en matière salariale.',
        [['Bien que'], ['demeure'], ['fassent']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Pendant que'],
            ['demeure', 'demeurer', 'demeura'],
            ['fassent', 'font', 'feront'],
          ],
          explain: b('Concessive subjunctive cue (« Bien que »), formal verb « il demeure » (= remains), and subjunctive « fassent » after « il demeure indispensable que ».', '« Bien que » + verbe soutenu « il demeure indispensable que » + subjonctif « fassent ».'),
        },
      ),
      ord(
        P.order,
        'Il n’en demeure pas moins que des contrôles réguliers restent indispensables.',
        {
          tr: b('The fact remains that regular inspections remain essential.', 'Il n’en demeure pas moins que des contrôles réguliers restent indispensables.'),
          extra: ['jamais'],
          explain: b('Fixed B2 concession idiom (Il n’en demeure pas moins que) + subject (des contrôles réguliers) + verb + adjective.', 'Locution B2 figée (« Il n’en demeure pas moins que ») + sujet + verbe + attribut.'),
        },
      ),
      conj(
        'faire',
        b('Present subjunctive (essential after il faut que / bien que / pour que)', 'Subjonctif présent (indispensable après il faut que / bien que / pour que)'),
        [
          ['que je', 'fasse'],
          ['que tu', 'fasses'],
          ['qu’il / elle', 'fasse'],
          ['que nous', 'fassions'],
          ['que vous', 'fassiez'],
          ['qu’ils / elles', 'fassent'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular subjunctive stem fass- across all 6 persons (never *faisent!).', 'Radical irrégulier fass- partout : fasse, fasses, fasse, fassions, fassiez, fassent.'),
        },
      ),
      dict(
        'Il n’en demeure pas moins que la transparence salariale exige des contrôles réguliers.',
        {
          voice: 'm',
          hint: b('Watch silent -s in « moins », « des contrôles », « réguliers », and circumflex on « contrôles ».', 'Attention au -s final de moins, à l’accent circonflexe de contrôles et au pluriel réguliers.'),
        },
      ),
      dlg(
        b('Capstone B2 Civic Debate: Mandatory Citizen Assemblies vs Voting', 'Débat final B2 Section B : participation citoyenne et engagement local'),
        b('Persuade your skeptical friend Romain (use tu!) to join a local neighborhood civic council without lecturing him.', 'Convainquez votre ami sceptique Romain (utilisez tu !) de participer à une assemblée citoyenne de quartier avec nuance et tact.'),
        [['Vous', 'f'], ['Romain', 'm']],
        [
          [0, { options: ['Salut Romain ! Tu sais, la mairie ouvre un conseil citoyen tiré au sort pour suivre les projets du quartier. Comme tu connais bien les soucis de transport ici, ça te dirait de tenter l’inscription avec moi ?', 'Bonjour Monsieur Romain, en tant que citoyen vous devez obéir au préfet immédiatement.', 'Si tu refuses de venir, tu n’as aucun droit de te plaindre des impôts !'], explain: b('Connects the civic opportunity to Romain’s real neighborhood expertise using warm B2 tu.', 'Relie l’initiative à l’expérience concrète de Romain au tutoiement avec tact.') }],
          [1, 'Franchement, je trouve que c’est une perte de temps ! On vote déjà tous les cinq ou six ans, et je doute qu’une réunion de quartier pèse vraiment face aux élus.', 'Honestly, I think it’s a waste of time! We already vote every five or six years, and I doubt a neighborhood meeting carries real weight with officials.'],
          [0, { options: ['Je te l’accorde, le vote demeure le cœur de la démocratie et certains débats semblent lents. Toutefois, il ne s’agit pas de remplacer les élus, mais d’orienter concrètement nos lignes de bus avant les décisions finales : à long terme, ce regard de terrain change vraiment les choix.', 'Tu as complètement tort, le vote tous les six ans ne sert strictement à rien !', 'Bon d’accord, restons devant la télévision puisque rien ne change jamais.'], explain: b('Concedes election value -> reframes with « Il ne s’agit pas de…, mais… » -> shows tangible bus-line impact long term.', 'Concède la valeur du vote, recadre sans opposer élus et citoyens, et montre un impact concret à long terme.') }],
          [1, 'Présenté comme ça, si on peut vraiment influencer les horaires de bus avant le vote municipal, ça vaut le coup d’essayer une fois ensemble !', 'Put like that, if we can genuinely influence bus schedules before the municipal vote, it’s worth trying once together!'],
        ],
        false,
      ),
      say(
        'Certes, l’exercice de la citoyenneté demande un effort ; il n’en demeure pas moins qu’il renforce la solidarité et l’égalité.',
        b('Certainly, exercising citizenship takes effort; nevertheless, it strengthens solidarity and equality.', 'Certes, l’exercice de la citoyenneté demande un effort ; il n’en demeure pas moins qu’il renforce la solidarité et l’égalité.'),
        { tip: b('Pause lightly at the semicolon and project steady conviction through « il n’en demeure pas moins que ».', 'Marquez une pause nette avant le point-virgule puis enchaînez avec assurance sur « il n’en demeure pas moins que ». ') },
      ),
    ],
    [
      b('The 2026 naturalisation standard requires validated B2 in every TEF IRN skill (CE, CO, EE, EO).', 'La naturalisation 2026 demande le niveau B2 validé dans chacune des quatre compétences du TEF IRN.'),
      b('Distinguish the national legislative Parliament, municipal mayors, and State prefects with total accuracy.', 'Distinguez avec précision Parlement, maire et préfet ainsi que droits, devoirs et laïcité.'),
      b('Anchor B2 arguments with concession-and-pivot idioms (Certes… il n’en demeure pas moins que…) and exact subjunctive forms.', 'Appuyez vos arguments B2 sur des charnières solides (Certes… il n’en demeure pas moins que…) et le subjonctif juste.'),
      b('In EO Section B, disarm skepticism through genuine concession plus specific local outcomes.', 'En EO Section B, répondez au scepticisme par une concession sincère suivie d’effets concrets.'),
    ],
    [
      ['la parité', b('gender parity / equal representation', 'représentation égale des femmes et des hommes')],
      ['les écarts de rémunération', b('pay gaps / wage disparities', 'différences de salaire à travail égal')],
      ['un conseil citoyen', b('a neighborhood citizen council', 'assemblée locale associant des habitants aux projets publics')],
      ['tiré au sort', b('selected by lot / random draw', 'choisi au hasard sur une liste pour représenter la diversité')],
      ['il n’en demeure pas moins que', b('nevertheless / the fact remains that', 'malgré ce qui précède, il reste vrai que')],
    ],
  ),
];

export default lessons;

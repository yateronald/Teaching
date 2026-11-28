import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Get your car repaired, get hired, have someone explain a clause, and control every pronoun in natural B2 French. This clinic focuses on real-life situations where faire + infinitive and se faire + infinitive replace clumsy passive clauses—plus the tricky invariable past participle rule.',
    'Faire réparer sa voiture, se faire embaucher, se faire expliquer un contrat et placer chaque pronom sans hésiter. Cet atelier B2 cible les situations concrètes où faire et se faire + infinitif remplacent les tournures passives lourdes, avec un focus sur l’accord du participe.',
  ),
  outcomes: [
    b('Delegate services and prompt explanations naturally with faire + infinitive and par / à', 'Confier un service ou demander une explication avec faire + infinitif et par / à'),
    b('Use se faire + infinitive for positive outcomes (getting hired, reimbursed) and mishaps (getting fined)', 'Employer se faire + infinitif pour un bénéfice (se faire embaucher) ou un désagrément (se faire verbaliser)'),
    b('Keep fait strictly invariable before an infinitive—even with se faire in the passé composé', 'Garder fait invariable devant un infinitif, y compris dans elle s’est fait embaucher'),
    b('Place single and double object pronouns accurately before faire in statements, negatives, and imperatives', 'Placer un ou deux pronoms avant faire à la forme affirmative, négative et impérative'),
  ],
};

const C = 'gr2-faire-causative-clinic';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['faire-services-explanations', 'faire-services-et-explications'],
    b('Services, repairs & explanations with faire', 'Services, réparations et explications avec faire'),
    b('Ask a mechanic, a colleague, or an expert to act on your behalf while keeping faire glued to the infinitive.', 'Confier une réparation, une livraison ou une explication à quelqu’un en gardant faire soudé à l’infinitif.'),
    [
      b('Place noun objects after faire + infinitive, never in between', 'Placer le nom objet après faire + infinitif sans jamais couper le bloc verbal'),
      b('Choose between par (service agent) and à (person receiving or performing when two objects appear)', 'Choisir entre par (prestataire) et à (destinataire ou agent quand il y a deux compléments)'),
      b('Use high-frequency workplace and daily verbs: faire réparer, faire vérifier, faire parvenir, faire expliquer', 'Employer les tournures courantes : faire réparer, faire vérifier, faire parvenir, faire expliquer'),
    ],
    13,
    [
      card(
        b('One unbreakable block: faire + infinitive + complement', 'Un bloc inséparable : faire + infinitif + complément'),
        b(
          'In English, you wrap the noun inside the structure (*get the brakes checked*, *have someone explain the contract*). In French, **faire** and the **infinitive stay fused together**: the noun always comes **after** both verbs (`Je fais contrôler les freins`, NEVER « Je fais les freins contrôler »). When you name both the item and the person doing the action, introduce the agent with **par** (specialist/service) or **à** (common with `faire visiter`, `faire lire`, `faire signer`, `faire goûter`).',
          'Contrairement à l’anglais (*get the brakes checked*), **faire** et l’**infinitif forment un bloc soudé** : le nom complément suit toujours les deux verbes (`Je fais contrôler les freins`, jamais « Je fais les freins contrôler »). Quand on nomme à la fois l’objet et l’exécutant, celui-ci est introduit par **par** (prestataire) ou **à** (fréquent avec `faire visiter`, `faire relire`, `faire signer`).',
        ),
        {
          table: {
            head: [b('Context', 'Contexte'), b('French structure', 'Structure'), b('Example', 'Exemple')],
            rows: [
              [b('Car & home repairs', 'Garage et maison'), 'faire réparer / réviser + objet', 'Je fais changer les pneus chez le garagiste.'],
              [b('Admin & work', 'Bureau et démarches'), 'faire signer / valider + objet + par/à', 'Elle fait relire le contrat par une juriste.'],
              [b('Explanations', 'Explications'), 'faire comprendre / remarquer + objet + à', 'Le formateur fait observer la nuance aux stagiaires.'],
            ],
          },
          ex: [
            ['Nous faisons installer la nouvelle chaudière par un chauffagiste agréé.', 'We are having the new boiler installed by a certified heating engineer.'],
            ['L’avocat a fait préciser chaque clause au vendeur avant la signature.', 'The lawyer had the seller clarify each clause before signing.'],
          ],
        },
      ),
      tip(
        b('Pourquoi « à » devient-il « par » pour éviter l’ambiguïté ?', 'Why switch from à to par to avoid ambiguity?'),
        b(
          'With `faire expliquer`, `faire lire` or `faire écrire`, **à** can sound ambiguous if there is already a recipient. Say **J’ai fait traduire la notice par un collègue** (clear: the colleague translated it), whereas **J’ai fait lire la lettre à Paul** usually means Paul read it (though in context it could mean to Paul). Using **par** removes every doubt about who performs the action.',
          'Avec `faire traduire`, `faire rédiger` ou `faire expliquer`, **par** lève toute ambiguïté sur la personne qui réalise l’action : **J’ai fait traduire le dossier par une agence** (l’agence traduit), tandis que **à** peut parfois désigner le destinataire autant que l’exécutant.',
        ),
      ),
      flash(
        b('Everyday causative collocations', 'Collocations causatives du quotidien'),
        [
          ['faire réviser sa voiture', b('to have one’s car serviced', 'confier sa voiture pour un contrôle')],
          ['faire livrer un colis', b('to have a parcel delivered', 'commander la livraison d’un colis')],
          ['faire établir un devis', b('to have a quote drawn up', 'demander un devis à un artisan')],
          ['faire parvenir un document', b('to forward / have a document sent', 'transmettre un document à quelqu’un')],
          ['faire visiter les locaux', b('to show someone round the premises', 'guider quelqu’un dans les locaux')],
        ],
      ),
      mc(
        P.order,
        [
          'fait changer sa batterie',
          'fait sa batterie changer',
          'change fait sa batterie',
          'fait à changer sa batterie',
        ],
        {
          fr: 'Comme la voiture ne démarrait plus, Samir a ___ dès huit heures.',
          explain: b('Nothing can come between faire and the infinitive: a fait changer sa batterie.', 'On ne sépare jamais faire et l’infinitif par un nom : a fait changer sa batterie.'),
        },
      ),
      mc(
        P.best,
        [
          'par une traductrice assermentée',
          'avec une traductrice assermentée',
          'de une traductrice assermentée',
          'pour une traductrice assermentée',
        ],
        {
          fr: 'Pour le dossier de visa, vous devez faire certifier votre diplôme ___.',
          explain: b('When both the document and the professional are named, use par for the service agent.', 'Quand l’objet et le prestataire sont nommés, l’agent prend par.'),
        },
      ),
      gap(
        P.complete,
        'Avant d’acheter l’appartement, nous ___ (faire, présent) établir un diagnostic ___ (par / à) un expert, puis l’agent immobilier ___ (faire, futur) visiter la cave ___ (à) mes parents.',
        [['faisons'], ['par'], ['fera'], ['à']],
        {
          choices: [
            ['faisons', 'faisez'],
            ['par', 'de'],
            ['fera', 'fait'],
            ['à', 'par'],
          ],
          explain: b('nous faisons + par un expert (service agent); l’agent fera visiter + à mes parents (visitors).', 'nous faisons + par un expert ; l’agent fera visiter + à mes parents.'),
        },
      ),
      ord(
        P.order,
        'La directrice fait vérifier les comptes par un cabinet indépendant.',
        {
          tr: 'The director has the accounts audited by an independent firm.',
          extra: ['les comptes fait'],
          explain: b('Subject + fait vérifier + direct object (les comptes) + par + agent.', 'Sujet + fait vérifier + COD (les comptes) + par + agent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire faire un double des clés', b('to have a spare set of keys cut', 'demander une copie des clés')],
          ['faire raccourcir un pantalon', b('to have trousers shortened', 'confier une retouche de couture')],
          ['faire remonter une erreur', b('to flag / report a mistake upward', 'signaler une erreur à sa hiérarchie')],
          ['faire patienter un client', b('to keep a customer waiting', 'demander à un client d’attendre')],
        ],
      ),
      dlg(
        b('At the garage', 'Au garage'),
        b('You drop off your car before a long drive and talk to the mechanic.', 'Vous déposez votre voiture avant un long trajet et parlez au garagiste.'),
        [['Vous', 'f'], ['Garagiste', 'm']],
        [
          [0, 'Bonjour ! Je voudrais faire réviser ma voiture avant de partir en vacances vendredi.', 'Hello! I’d like to get my car serviced before leaving on holiday on Friday.'],
          [1, {
            options: [
              'Bien sûr, je peux faire contrôler les freins et la climatisation dès cet après-midi.',
              'Bien sûr, je peux faire les freins contrôler dès cet après-midi.',
              'Bien sûr, je vous fais réviser les freins par la voiture.',
            ],
            explain: b('faire contrôler les freins keeps faire and the infinitive together.', 'faire contrôler les freins garde faire et l’infinitif soudés.'),
          }],
          [0, 'Parfait. Vous pouvez aussi me faire établir un devis si les plaquettes sont usées ?', 'Great. Could you also have a quote drawn up for me if the brake pads are worn?'],
          [1, {
            options: [
              'Sans problème, je vous ferai appeler par mon collègue vers seize heures.',
              'Sans problème, je ferai mon collègue vous appeler vers seize heures.',
              'Sans problème, je vous ferai appeler à mon collègue.',
            ],
            explain: b('With vous (direct object) + agent, use par: je vous ferai appeler par mon collègue.', 'Avec un COD (vous) et un agent, on emploie par : par mon collègue.'),
          }],
        ],
      ),
    ],
    [
      b('Keep faire + infinitive tightly together; noun complements follow both verbs.', 'Ne séparez jamais faire et l’infinitif par un nom : le complément suit les deux verbes.'),
      b('With an object and an agent, use par to clearly mark who performs the service.', 'Avec un objet et un exécutant, par indique sans ambiguïté qui agit.'),
      b('Common workplace verbs like faire remarquer, faire visiter and faire lire naturally take à.', 'Avec faire remarquer, faire visiter ou faire lire, la personne prend souvent à.'),
    ],
    [
      ['un devis', b('an estimate, quote', 'une estimation écrite d’un prix')],
      ['assermenté(e)', b('sworn, certified (translator)', 'officiellement habilité par la justice')],
      ['faire parvenir', b('to forward, send on', 'transmettre un message ou document')],
      ['contrôler', b('to inspect, check', 'vérifier le bon état technique')],
    ],
  ),

  lesson(
    C,
    2,
    ['se-faire-passive-career-everyday', 'se-faire-sens-passif-et-quotidien'],
    b('Se faire + infinitive: getting hired, heard, or caught', 'Se faire + infinitif : sens passif et situations vécues'),
    b('Express outcomes you seek or undergo with se faire—and master the invariable fait trap.', 'Exprimer ce que l’on obtient ou subit avec se faire + infinitif, sans tomber dans le piège de l’accord.'),
    [
      b('Use se faire for desired outcomes (se faire embaucher, se faire rembourser, se faire expliquer)', 'Employer se faire pour un résultat recherché (se faire embaucher, se faire rembourser)'),
      b('Express involuntary mishaps naturally (se faire voler, se faire verbaliser, se faire couper la parole)', 'Raconter un incident subi (se faire voler, se faire verbaliser, se faire couper la parole)'),
      b('Keep fait strictly invariable in passé composé (elle s’est fait embaucher)', 'Laisser fait invariable au passé composé devant un infinitif (elle s’est fait embaucher)'),
    ],
    13,
    [
      card(
        b('Active effort vs undergone event: the two faces of se faire', 'Voulu ou subi : les deux visages de se faire'),
        b(
          '**Se faire + infinitive** replaces a stiff passive verb (`être embauché`, `être remboursé`, `être volé`) with dynamic B2 French. Depending on context, the subject either **provokes/manages to get** the action (`Elle s’est fait recruter en deux semaines`, `Il s’est fait expliquer la règle`) or **undergoes** an unwelcome event (`On s’est fait pirater notre compte`, `Je me suis fait klaxonner`).',
          '**Se faire + infinitif** remplace avantageusement un passif lourd (`être embauché`, `être remboursé`). Selon le contexte, le sujet **obtient** l’action (`Elle s’est fait recruter`, `Il s’est fait expliquer la procédure`) ou la **subit** (`Nous nous sommes fait pirater`, `Je me suis fait verbaliser`).',
        ),
        {
          table: {
            head: [b('Nuance', 'Nuance'), b('Common phrases', 'Expressions courantes'), b('Meaning', 'Sens')],
            rows: [
              [b('Goal / Service', 'Objectif ou service'), 'se faire embaucher, se faire couper les cheveux', 'get hired, get one’s hair cut'],
              [b('Insistence', 'Affirmation de soi'), 'se faire entendre, se faire comprendre, se faire respecter', 'make oneself heard / understood / respected'],
              [b('Mishap', 'Incident subi'), 'se faire voler, se faire arnaquer, se faire contrôler', 'get robbed, get scammed, get ticketed/checked'],
            ],
          },
          ex: [
            ['Après trois entretiens, Nadia s’est fait proposer un CDI à Lyon.', 'After three interviews, Nadia was offered a permanent contract in Lyon.'],
            ['Faute de billet composté, il s’est fait mettre une amende dans le TER.', 'Without a validated ticket, he got fined on the regional train.'],
          ],
        },
      ),
      trap(
        b('Gold rule: fait before an infinitive is ALWAYS invariable!', 'Règle d’or : fait suivi d’un infinitif reste TOUJOURS invariable !'),
        b(
          'Even though **se faire** takes **être** in the passé composé, **fait NEVER agrees** with a feminine or plural subject when followed by an infinitive! Write **Elle s’est fait embaucher** (NEVER « faite ») and **Ils se sont fait rembourser** (NEVER « faits »). The 1990 spelling reform and classical grammar agree 100% on this point.',
          'Même si **se faire** se conjugue avec **être**, **fait suivi d’un infinitif est toujours invariable** ! Écrivez **Elle s’est fait embaucher** (jamais « faite ») et **Elles se sont fait expliquer la réforme** (jamais « faites »).',
        ),
      ),
      flash(
        b('Essential se faire expressions', 'Expressions clés avec se faire'),
        [
          ['se faire embaucher', b('to get hired', 'obtenir un poste dans une entreprise')],
          ['se faire rembourser', b('to get refunded / reimbursed', 'récupérer l’argent dépensé')],
          ['se faire entendre', b('to make oneself heard', 'réussir à faire écouter son point de vue')],
          ['se faire couper la parole', b('to get interrupted / cut off', 'être interrompu pendant qu’on parle')],
          ['se faire verbaliser', b('to get fined / ticketed', 'recevoir une contravention')],
        ],
      ),
      mc(
        P.spelling,
        [
          's’est fait',
          's’est faite',
          's’a fait',
          's’est faitée',
        ],
        {
          fr: 'Excellente nouvelle : Camille ___ embaucher comme cheffe de projet !',
          explain: b('Before an infinitive, fait is invariable: Camille s’est fait embaucher.', 'Devant un infinitif, fait reste invariable : s’est fait embaucher.'),
        },
      ),
      sort(
        b('Sort each expression: Sought outcome or Unwanted mishap?', 'Classez chaque tournure : résultat recherché ou incident subi ?'),
        [b('Sought outcome / effort', 'Résultat recherché'), b('Unwanted mishap', 'Incident subi')],
        [
          ['se faire rembourser un billet', 0],
          ['se faire pirater sa carte bancaire', 1],
          ['se faire entendre en réunion', 0],
          ['se faire voler son vélo', 1],
          ['se faire expliquer la procédure', 0],
          ['se faire couper la parole', 1],
        ],
      ),
      gap(
        P.complete,
        'Hier, mes voisines ___ (se faire, passé composé) installer la fibre, mais le soir même elles ___ (se faire, passé composé) bloquer leur accès par erreur et ont dû ___ (se faire) rappeler le service client.',
        [['se sont fait'], ['se sont fait'], ['se faire']],
        {
          choices: [
            ['se sont fait', 'se sont faites'],
            ['se sont fait', 'se sont faites'],
            ['se faire', 'se fait'],
          ],
          explain: b('In both compound past clauses, fait stays invariable before an infinitive (se sont fait); after devoir, use the infinitive se faire.', 'Dans les deux temps composés, fait devant infinitif reste invariable ; après ont dû, on garde l’infinitif se faire.'),
        },
      ),
      ord(
        P.order,
        'Les clientes mécontentes se sont fait rembourser dès le lendemain.',
        {
          tr: 'The dissatisfied customers got refunded the very next day.',
          extra: ['faites'],
          explain: b('Even with feminine plural les clientes, se sont fait rembourser keeps fait invariable.', 'Même au féminin pluriel (les clientes), fait reste invariable devant rembourser.'),
        },
      ),
      mc(
        P.meaning,
        [
          'She finally managed to make the committee listen to her point.',
          'She forced someone else to repeat her presentation.',
          'She misunderstood the committee’s objection.',
          'She asked to leave the meeting early.',
        ],
        {
          fr: 'Malgré le brouhaha, elle a fini par se faire entendre du comité.',
          explain: b('Se faire entendre de quelqu’un means to succeed in getting someone to listen to/heed you.', 'Se faire entendre de quelqu’un signifie parvenir à être écouté et pris en compte.'),
        },
      ),
      dlg(
        b('A frustrating commute', 'Un trajet mouvementé'),
        b('Théo tells Léa about his chaotic morning and a job interview.', 'Théo raconte à Léa sa matinée mouvementée et son entretien d’embauche.'),
        [['Léa', 'f'], ['Théo', 'm']],
        [
          [0, 'Alors, ton entretien de ce matin ? Tu as réussi à arriver à l’heure malgré la grève ?', 'So, how was your interview this morning? Did you manage to get there on time despite the strike?'],
          [1, {
            options: [
              'À peine ! En plus, j’avais garé mon vélo trop vite et je me suis fait voler mon casque.',
              'À peine ! En plus, je me suis fait volé mon casque.',
              'À peine ! En plus, j’ai fait voler mon casque par un inconnu.',
            ],
            explain: b('Use se faire + infinitive (me suis fait voler) for an accidental theft; never use a past participle after fait.', 'On emploie se faire + infinitif (voler) pour un vol subi, jamais un participe passé.'),
          }],
          [0, 'Oh non ! Et pendant l’entretien, comment ça s’est passé avec la DRH ?', 'Oh no! And during the interview, how did it go with the HR director?'],
          [1, {
            options: [
              'Super bien : elle s’est fait présenter mes projets et j’espère me faire rappeler vendredi !',
              'Super bien : elle s’est faite présenter mes projets.',
              'Super bien : elle a fait présenter à moi mes projets.',
            ],
            explain: b('Fait is invariable (s’est fait présenter) and me faire rappeler naturally expresses hoping to get called back.', 'Fait est invariable (s’est fait présenter) et me faire rappeler exprime l’attente d’un rappel.'),
          }],
        ],
      ),
    ],
    [
      b('Se faire + infinitive expresses both desired outcomes (se faire embaucher) and mishaps (se faire voler).', 'Se faire + infinitif exprime aussi bien un résultat obtenu qu’un incident subi.'),
      b('Fait followed by an infinitive is ALWAYS invariable: elle s’est fait entendre, ils se sont fait rembourser.', 'Fait suivi d’un infinitif est TOUJOURS invariable : elle s’est fait entendre, ils se sont fait rembourser.'),
      b('Watch out for English calques: always put an infinitive after se faire, never a past participle.', 'Après se faire, le second verbe est toujours à l’infinitif, jamais au participe passé.'),
    ],
    [
      ['embaucher', b('to hire', 'recruter un salarié')],
      ['verbaliser', b('to fine, issue a ticket', 'dresser une contravention à quelqu’un')],
      ['se faire entendre', b('to make oneself heard', 'parvenir à faire écouter sa voix')],
      ['se faire rembourser', b('to get reimbursed / refunded', 'récupérer une somme payée')],
    ],
  ),

  lesson(
    C,
    3,
    ['faire-se-faire-pronouns-tenses', 'faire-et-se-faire-pronoms-et-temps'],
    b('Pronoun placement & complex tenses with faire', 'Place des pronoms et temps complexes avec faire'),
    b('Master where le, la, lui, leur, en and y sit in front of faire—even with two pronouns or imperatives.', 'Maîtriser la place de le, la, lui, leur, en et y devant faire, y compris avec deux pronoms ou à l’impératif.'),
    [
      b('Place single and double object pronouns directly before faire (never between faire and the infinitive)', 'Placer un ou deux pronoms directement devant faire (jamais entre faire et l’infinitif)'),
      b('Handle indirect objects and body parts with se faire (je me le suis fait expliquer, elle s’est fait couper les cheveux)', 'Maîtriser les pronoms avec se faire (je me le suis fait expliquer, elle s’est fait couper les cheveux)'),
      b('Apply affirmative and negative imperatives cleanly (Fais-le vérifier ! / Ne te fais pas avoir !)', 'Construire impératif affirmatif et négatif sans erreur (Fais-le vérifier ! / Ne te fais pas avoir !)'),
    ],
    13,
    [
      card(
        b('Every object pronoun sits BEFORE faire', 'Tous les pronoms passent DEVANT faire'),
        b(
          'Because **faire + infinitive** works like a single verb, **object pronouns stand right in front of faire** (or before the auxiliary in compound tenses). Say **Je la fais réparer** (NOT « Je fais la réparer ») and **Je la lui ai fait relire** (NOT « Je l’ai fait lui relire »). With a modal verb like *aller* or *pouvoir*, keep the pronoun before **faire**: **Je vais me le faire expliquer**.',
          'Comme **faire + infinitif** fonctionne comme un verbe unique, **tous les pronoms compléments se placent devant faire** (ou devant l’auxiliaire aux temps composés). Dites **Je la fais réparer** (jamais « Je fais la réparer ») et **Je la lui ai fait relire**. Après un semi-auxiliaire (`aller`, `pouvoir`), le pronom reste juste devant **faire** : **Je vais me le faire expliquer**.',
        ),
        {
          table: {
            head: [b('Full clause', 'Phrase complète'), b('With pronouns', 'Avec pronoms'), b('Pronoun order', 'Ordre des pronoms')],
            rows: [
              ['Je fais réparer ma montre.', 'Je la fais réparer.', b('la before fais', 'la devant fais')],
              ['Il fait expliquer la clause à Léa.', 'Il la lui fait expliquer.', b('COD (la) + COI (lui) before fait', 'COD + COI devant fait')],
              ['Je me fais rembourser le billet.', 'Je me le fais rembourser.', b('me + le before fais', 'me + le devant fais')],
              ['Elle s’est fait expliquer l’erreur.', 'Elle se l’est fait expliquer.', b('se + l’ before auxiliary est', 'se + l’ devant l’auxiliaire')],
            ],
          },
          ex: [
            ['Le contrat est flou : fais-le relire par un juriste avant de signer !', 'The contract is vague: have it checked by a lawyer before signing!'],
            ['Cette prime, je me la suis fait confirmer par écrit.', 'I had that bonus confirmed to me in writing.'],
          ],
        },
      ),
      trap(
        b('Watch out for imperatives and se faire avoir', 'Attention à l’impératif et à se faire avoir'),
        b(
          'In an **affirmative imperative**, the pronoun attaches to **faire** with a hyphen (**Fais-le réparer ! Faites-les envoyer !**). In a **negative imperative**, it jumps back before **faire** (**Ne le fais pas réparer ! Ne te fais pas avoir !** = Don’t get fooled/ripped off!). And remember: **se faire + body part** uses a definite article, never a possessive (**Je me suis fait couper les cheveux**, NOT « mes cheveux »).',
          'À l’**impératif affirmatif**, le pronom se soude après **faire** (**Fais-le réparer ! Faites-les envoyer !**). À l’**impératif négatif**, il repasse devant (**Ne le fais pas réparer ! Ne te fais pas avoir !**). Et avec une partie du corps, gardez l’article défini : **Je me suis fait couper les cheveux** (jamais « mes cheveux »).',
        ),
      ),
      mc(
        P.order,
        [
          'je la lui ai fait relire',
          'je l’ai fait lui relire',
          'je lui l’ai faite relire',
          'j’ai fait la lui relire',
        ],
        {
          fr: 'Avant d’envoyer ma lettre de motivation, ___ par un ami bilingue.',
          explain: b('Both pronouns go before the auxiliary: la (letter) + lui (to him) + ai fait relire (invariable).', 'Les deux pronoms précèdent l’auxiliaire dans l’ordre COD + COI : la lui ai fait relire.'),
        },
      ),
      gap(
        P.complete,
        'Cette facture ? Ne ___ (la) paie pas tout de suite : ___ (fais-la) vérifier d’abord, ou ___ (fais-toi) rembourser les frais en double.',
        [['la'], ['fais-la'], ['fais-toi']],
        {
          choices: [
            ['la', 'lui'],
            ['fais-la', 'la fais'],
            ['fais-toi', 'te fais'],
          ],
          explain: b('Negative imperative puts la before paie; affirmative imperatives attach -la and -toi after fais.', 'À l’impératif négatif, la précède le verbe ; à l’impératif affirmatif, -la et -toi suivent fais.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Ne te fais pas avoir !', b('Don’t get scammed / fooled!', 'Ne te laisse pas tromper !')],
          ['Elle s’est fait couper les cheveux.', b('She had her hair cut.', 'Elle est allée chez le coiffeur.')],
          ['Je vais me le faire livrer.', b('I’m going to have it delivered to me.', 'Je vais demander la livraison chez moi.')],
          ['Il se l’est fait expliquer.', b('He had it explained to him.', 'Il a demandé qu’on lui explique cela.')],
        ],
      ),
      ord(
        P.order,
        'Cette attestation, je me la suis fait signer dès ce matin.',
        {
          tr: 'That certificate, I had it signed for myself first thing this morning.',
          extra: ['faite'],
          explain: b('me + la come before suis, and fait remains invariable before signer.', 'me + la précèdent suis, et fait reste invariable devant signer.'),
        },
      ),
      dlg(
        b('Sorting out a billing error', 'Régler une erreur de facturation'),
        b('You advise a friend who was overcharged on a concert ticket.', 'Vous conseillez un ami qui a payé trop cher une place de concert.'),
        [['Marc', 'm'], ['Vous', 'f']],
        [
          [0, 'Regarde ce reçu : on m’a facturé deux fois les frais de dossier !', 'Look at this receipt: they charged me the handling fee twice!'],
          [1, {
            options: [
              'Ne te fais pas avoir ! Appelle le service client et fais-toi rembourser tout de suite.',
              'Ne fais-toi pas avoir ! Appelle le service client et te fais rembourser.',
              'Ne te fais pas eu ! Fais-toi le rembourser après.',
            ],
            explain: b('Negative imperative = Ne te fais pas avoir; affirmative imperative = fais-toi rembourser.', 'Impératif négatif : Ne te fais pas avoir ; impératif affirmatif : fais-toi rembourser.'),
          }],
          [0, 'Tu crois qu’ils acceptent facilement si j’envoie juste un mail ?', 'Do you think they accept easily if I just send an email?'],
          [1, {
            options: [
              'Oui, à condition de joindre la preuve de paiement : l’an dernier, je me les suis fait recréditer en quarante-huit heures.',
              'Oui, l’an dernier, je me suis fait recréditer eux en quarante-huit heures.',
              'Oui, l’an dernier, je me les suis faits recréditer.',
            ],
            explain: b('me + les go before suis, and fait stays invariable before recréditer.', 'me + les précèdent suis, et fait reste invariable devant recréditer.'),
          }],
        ],
      ),
      write(
        b('Describe a service & a mishap (B2)', 'Racontez un service confié et un contretemps (B2)'),
        b('Write a short message (45–75 words) to a colleague explaining: 1) something you had repaired or checked (faire + infinitive), 2) something unpleasant that happened or nearly happened (se faire + infinitive), and 3) at least one sentence with a pronoun placed before faire.', 'Rédigez un court message (45–75 mots) à un collègue en incluant : 1) un service confié avec faire + infinitif, 2) un incident évité ou subi avec se faire + infinitif, et 3) au moins une phrase avec un pronom placé devant faire.'),
        45,
        75,
        [
          b('Include faire + infinitive with an object or agent (par / à)', 'Employer faire + infinitif avec un objet ou un agent (par / à)'),
          b('Include se faire + infinitive in the past with invariable fait', 'Employer se faire + infinitif au passé avec fait invariable'),
          b('Place at least one object pronoun correctly before faire', 'Placer au moins un pronom complément juste devant faire'),
        ],
        'Salut Clara ! Quelle semaine : mardi, j’ai fait réviser mon ordinateur par le service informatique parce qu’il chauffait trop. Comme la panne venait d’une mise à jour, je me le suis fait changer sous garantie. Heureusement, car deux collègues se sont fait bloquer leurs dossiers juste avant la réunion ! Fais vérifier le tien avant vendredi.',
        { phrases: ['j’ai fait réviser', 'je me le suis fait', 'se sont fait', 'fais-le vérifier'] },
      ),
    ],
    [
      b('Pronouns always precede faire (je la fais réparer, je me le suis fait expliquer), never sitting between faire and the infinitive.', 'Les pronoms précèdent toujours faire (je la fais réparer, je me le suis fait expliquer), jamais entre faire et l’infinitif.'),
      b('Affirmative imperatives attach pronouns after faire (Fais-le relire !); negative imperatives place them before (Ne te fais pas avoir !).', 'À l’impératif affirmatif, le pronom suit faire (Fais-le relire !) ; au négatif, il revient devant (Ne te fais pas avoir !).'),
      b('With body parts and se faire, keep the definite article (se faire couper les cheveux), never a possessive.', 'Avec une partie du corps, gardez l’article défini (se faire couper les cheveux) et non un possessif.'),
    ],
    [
      ['se faire avoir', b('to get fooled / ripped off (informal/standard)', 'se laisser tromper ou arnaquer')],
      ['recréditer', b('to credit back, refund', 'reverser une somme sur un compte')],
      ['les frais de dossier', b('administration / handling fee', 'somme facturée pour traiter un dossier')],
      ['sous garantie', b('under warranty', 'couvert par la garantie du fabricant')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Express generosity, heartache, steel nerves and bold courage with natural B2 precision: avoir le cœur sur la main, en avoir le cœur net, garder son sang-froid, avoir du cran and prendre son courage à deux mains.',
    'Exprimez générosité, émotion contenue, maîtrise de soi et audace au niveau B2 : avoir le cœur sur la main, en avoir le cœur net, garder son sang-froid, avoir du cran ou prendre son courage à deux mains.',
  ),
  outcomes: [
    b('Distinguish generosity, heavy-heartedness and clearing up doubt with avoir le cœur sur la main, avoir le cœur lourd and en avoir le cœur net', 'Distinguer générosité, chagrin et clarification avec avoir le cœur sur la main, le cœur lourd et en avoir le cœur net'),
    b('Describe composure under pressure vs frayed nerves with garder son sang-froid, prendre sur soi and avoir les nerfs à vif', 'Opposer maîtrise et tension avec garder son sang-froid, prendre sur soi et avoir les nerfs à vif'),
    b('Speak forcefully about courage, grit and dignity with avoir du cran, serrer les dents and garder la tête haute', 'Exprimer le courage et la dignité avec avoir du cran, serrer les dents et garder la tête haute'),
    b('Write a nuanced B2 narrative or letter depicting an emotional turning point or courageous stand', 'Rédiger un récit ou courrier B2 nuancé sur une prise de parole ou une décision courageuse'),
  ],
};

const C = 'ex2-heart-nerves-courage';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-heart-generosity-emotion', 'ex2-coeur-main-et-emotion'],
    b('Heart expressions: generosity, ache & clarity', 'Le cœur en images : bonté, chagrin et certitude'),
    b('Celebrate open-handed generosity, convey quiet sadness, take things to heart and resolve lingering doubts.', 'Saluer la générosité, exprimer la peine, prendre à cœur un engagement et dissiper un doute.'),
    [
      b('Avoid misreading avoir le cœur sur la main (generous!) and en avoir le cœur net (settle a doubt!)', 'Éviter les faux sens sur avoir le cœur sur la main (généreux) et en avoir le cœur net (vérifier)'),
      b('Contrast avoir le cœur lourd (heavy sorrow) and avoir le cœur serré (tight pang of anxiety/emotion)', 'Nuancer avoir le cœur lourd (tristesse durable) et avoir le cœur serré (émotion ou angoisse vive)'),
      b('Use prendre quelque chose à cœur accurately in formal and personal B2 French', 'Employer prendre quelque chose à cœur avec précision'),
    ],
    13,
    [
      card(
        b('Five heart expressions beyond love', 'Cinq expressions de cœur au-delà de l’amour'),
        b(
          'In French, **le cœur** covers generosity, emotion, commitment and certainty: **avoir le cœur sur la main** (to be extremely generous and helpful — NOT wearing emotions on one’s sleeve!), **avoir le cœur lourd** (to feel heavy-hearted with sadness or regret), **avoir le cœur serré** (to feel a tight pang of emotion or worry), **prendre quelque chose à cœur** (to take something seriously / care deeply about doing it well), and **en avoir le cœur net** (to get to the bottom of a doubt once and for all).',
          'En français, **le cœur** traduit la bonté, la peine, l’engagement et le besoin de vérité : **avoir le cœur sur la main** (être d’une générosité spontanée — attention au faux ami anglais !), **avoir le cœur lourd** (éprouver une peine profonde), **avoir le cœur serré** (sentir une émotion ou une angoisse qui serre la gorge), **prendre quelque chose à cœur** (s’investir avec sérieux et conviction) et **en avoir le cœur net** (vérifier pour lever tout doute).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['avoir le cœur sur la main', b('to be generous and kind-hearted', 'être très généreux, prêt à aider')],
              ['avoir le cœur lourd', b('to be heavy-hearted', 'ressentir une tristesse pesante')],
              ['avoir le cœur serré', b('to feel a pang of emotion / anxiety', 'éprouver un pincement d’émotion')],
              ['prendre quelque chose à cœur', b('to take to heart / care deeply', 'accomplir avec ardeur et sérieux')],
              ['en avoir le cœur net', b('to settle a doubt for sure', 'vérifier pour être fixé une fois pour toutes')],
            ],
          },
          ex: [
            ['Mes voisins ont le cœur sur la main : ils gardent nos plantes et nos clés à chaque voyage.', 'My neighbours are super generous: they look after our plants and keys on every trip.'],
            ['Le contrat semblait flou ; j’ai appelé le juriste pour en avoir le cœur net.', 'The contract seemed vague; I called the lawyer to be sure once and for all.'],
            ['Cette jeune stagiaire prend sa mission à cœur et soigne chaque détail.', 'This young intern takes her role to heart and looks after every detail.'],
          ],
        },
      ),
      trap(
        b('Two B2 traps: « sur la main » ≠ honest, « cœur net » ≠ pure heart', 'Deux faux amis fréquents autour du cœur'),
        b(
          '1) **Avoir le cœur sur la main** always means **generosity** (*donner sans compter*), NOT wearing your heart on your sleeve! 2) **En avoir le cœur net** always uses the pronoun **en** and means **removing uncertainty** by checking (*Je veux en avoir le cœur net* = I want to verify and know for sure). Also note: **prendre à cœur** can mean either dedicating yourself earnestly (*prendre son rôle à cœur*) or taking criticism personally (*Ne le prends pas trop à cœur*).',
          '1) **Avoir le cœur sur la main** signifie uniquement **être très généreux**, jamais « être candide » ! 2) **En avoir le cœur net** garde toujours le pronom **en** et signifie **vérifier pour dissiper un doute**. Enfin, **prendre quelque chose à cœur** désigne autant un engagement sérieux qu’une sensibilité aux critiques.',
        ),
      ),
      flash(
        b('Heart & feelings', 'Cœur et émotions'),
        [
          ['avoir le cœur sur la main', b('to be open-handed and generous', 'être d’une grande générosité')],
          ['avoir le cœur lourd', b('to feel deeply sad', 'éprouver une peine profonde')],
          ['avoir le cœur serré', b('to feel an anxious pang', 'avoir la gorge nouée d’émotion')],
          ['prendre quelque chose à cœur', b('to care deeply / commit earnestly', 's’investir très sérieusement')],
          ['en avoir le cœur net', b('to find out for certain', 'dissiper tout doute par une vérification')],
        ],
      ),
      mc(
        P.best,
        [
          'en avoir le cœur net',
          'avoir le cœur sur la main',
          'avoir le cœur serré',
          'avoir le cœur lourd',
        ],
        {
          fr: 'J’avais un doute sur la date limite du dossier, alors j’ai envoyé un courriel au secrétariat pour ___.',
          explain: b('Checking directly to eliminate uncertainty is en avoir le cœur net.', 'Vérifier pour être définitivement fixé se dit en avoir le cœur net.'),
        },
      ),
      pairs(
        P.match,
        [
          ['avoir le cœur sur la main', b('to give freely and help everyone', 'être très généreux')],
          ['avoir le cœur lourd', b('to feel weighed down by sorrow', 'ressentir une grande tristesse')],
          ['avoir le cœur serré', b('to feel a tight emotional ache', 'éprouver une vive appréhension')],
          ['prendre son rôle à cœur', b('to devote oneself wholeheartedly', 'prendre sa mission au sérieux')],
          ['en avoir le cœur net', b('to verify and remove all doubt', 'tirer une affaire au clair')],
        ],
      ),
      gap(
        P.complete,
        'Quand notre directeur qui a le cœur sur la ___ est parti à la retraite, nous avions tous le cœur ___ et un peu ___, même s’il avait toujours pris notre réussite à ___.',
        [['main'], ['lourd'], ['serré'], ['cœur']],
        {
          choices: [
            ['main', 'table', 'tête'],
            ['lourd', 'net', 'haut'],
            ['serré', 'vif', 'froid'],
            ['cœur', 'main', 'sang'],
          ],
          explain: b('Le cœur sur la main (generous), le cœur lourd / serré (sad/moved), and prendre à cœur (devoted) connect naturally.', 'Le cœur sur la main, le cœur lourd, serré et prendre à cœur.'),
        },
      ),
      ord(
        P.order,
        'J’ai relu tout le rapport pour en avoir le cœur net.',
        {
          tr: b('I reread the entire report to be completely sure.', 'J’ai relu tout le rapport pour en avoir le cœur net.'),
          extra: ['main'],
          explain: b('Keep en directly before avoir in pour en avoir le cœur net.', 'Le pronom en reste collé devant avoir : pour en avoir le cœur net.'),
        },
      ),
      dlg(
        b('Worrying about a missing parcel and a colleague', 'Un doute au bureau'),
        b('Céline and Bastien talk about a quiet colleague who might be leaving.', 'Céline et Bastien parlent d’une collègue qui semble sur le départ.'),
        [['Céline', 'f'], ['Bastien', 'm']],
        [
          [0, 'Tu as remarqué que Lucie rangeait déjà ses dossiers ? J’ai un peu le cœur serré à l’idée qu’elle parte…', 'Did you notice Lucie was already packing away her files? My heart aches a bit at the thought of her leaving…'],
          [1, {
            options: [
              'Moi aussi, j’ai le cœur lourd rien que d’y penser : elle a tellement le cœur sur la main avec les nouveaux !',
              'Oui, elle a le cœur sur la main parce qu’elle ne partage jamais ses dossiers.',
              'Ne t’inquiète pas, elle a pris ses cartons net.',
            ],
            explain: b('Le cœur lourd + le cœur sur la main warmly praises Lucie’s kindness.', '« Le cœur lourd » et « le cœur sur la main » soulignent son attachement à une collègue généreuse.'),
          }],
          [0, 'On lui demande directement si elle change de service, pour en avoir le cœur net ?', 'Shall we ask her directly if she is switching departments, to know for sure?'],
          [1, {
            options: [
              'Bonne idée, surtout qu’elle prend son travail trop à cœur pour partir sans nous prévenir.',
              'Non, garde le cœur net dans ton tiroir jusqu’à lundi.',
              'Oui, demande-lui d’avoir le cœur sur la main avec ses cartons.',
            ],
            explain: b('Prendre son travail à cœur explains why Lucie cares about handing things over properly.', '« Prendre son travail à cœur » justifie qu’elle ne partirait pas sans prévenir.'),
          }],
        ],
      ),
    ],
    [
      b('Avoir le cœur sur la main = be generous (not candid); en avoir le cœur net = settle a doubt.', 'Avoir le cœur sur la main = être généreux ; en avoir le cœur net = vérifier un doute.'),
      b('Avoir le cœur lourd / serré express heavy sorrow or a tight emotional pang.', 'Avoir le cœur lourd ou serré exprime une peine profonde ou une émotion vive.'),
      b('Prendre quelque chose à cœur = care deeply and apply oneself seriously (or take criticism personally).', 'Prendre quelque chose à cœur = s’investir avec ardeur ou être très touché par un reproche.'),
    ],
    [
      ['avoir le cœur sur la main', b('to be big-hearted and generous', 'donner et aider volontiers')],
      ['avoir le cœur lourd', b('to be heavy-hearted', 'ressentir une tristesse pesante')],
      ['avoir le cœur serré', b('to feel a tight pang of worry/emotion', 'avoir un pincement au cœur')],
      ['prendre quelque chose à cœur', b('to take something to heart', 's’investir pleinement ou être touché')],
      ['en avoir le cœur net', b('to find out once and for all', 'dissiper un doute par vérification')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-nerves-composure-control', 'ex2-nerfs-sang-froid-et-maitrise'],
    b('Sang-froid, raw nerves & biting your tongue', 'Sang-froid, nerfs à vif et maîtrise de soi'),
    b('Stay cool in an emergency, restrain sharp words, or describe losing patience under stress.', 'Garder son calme dans l’urgence, se retenir de répondre ou décrire une tension extrême.'),
    [
      b('Contrast garder son sang-froid / garder la tête froide with perdre son sang-froid', 'Opposer garder son sang-froid / la tête froide et perdre son sang-froid'),
      b('Use prendre sur soi to mean biting one’s tongue or mastering irritation', 'Employer prendre sur soi au sens de se contenir et maîtriser son agacement'),
      b('Express acute stress accurately with avoir les nerfs à vif', 'Décrire une tension nerveuse extrême avec avoir les nerfs à vif'),
    ],
    13,
    [
      card(
        b('Five composure & nerve expressions', 'Cinq expressions sur les nerfs et la maîtrise'),
        b(
          'Pressure reveals self-control: **garder son sang-froid** (to keep one’s cool / stay composed in danger or provocation), **garder la tête froide** (to keep a cool head / think rationally amidst panic), **perdre son sang-froid** (to lose one’s temper or panic), **prendre sur soi** (to hold back one’s anger or overcome shyness/discomfort — *prendre sur soi pour ne pas crier*), and **avoir les nerfs à vif** (to be on edge / have raw nerves from fatigue or stress).',
          'Sous pression, le calme s’oppose à l’emportement : **garder son sang-froid** (rester maître de ses nerfs face à un incident ou une provocation), **garder la tête froide** (conserver son discernement dans la panique), **perdre son sang-froid** (s’emporter ou paniquer), **prendre sur soi** (contenir sa colère ou surmonter son malaise par effort intérieur) et **avoir les nerfs à vif** (être hypersensible et prêt à exploser de tension).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['garder son sang-froid', b('to keep one’s cool / composure', 'rester calme face au danger ou à l’insulte')],
              ['garder la tête froide', b('to keep a cool head / clear mind', 'garder un jugement lucide sous pression')],
              ['perdre son sang-froid', b('to lose one’s cool / snap', 'céder à la colère ou à la panique')],
              ['prendre sur soi', b('to bite one’s tongue / push oneself', 'se contenir ou faire un effort intérieur')],
              ['avoir les nerfs à vif', b('to have raw nerves / be on edge', 'être extrêmement tendu et irritable')],
            ],
          },
          ex: [
            ['Lors de l’évacuation, les pompiers ont salué le sang-froid de l’enseignante.', 'During the evacuation, firefighters praised the teacher’s composure.'],
            ['Malgré cette remarque injuste, j’ai pris sur moi et j’ai répondu poliment.', 'Despite that unfair remark, I bit my tongue and answered politely.'],
            ['Après trois nuits sans dormir, tout le service a les nerfs à vif.', 'After three sleepless nights, the whole department is on edge.'],
          ],
        },
      ),
      tip(
        b('« Garder son sang-froid » vs « prendre sur soi »', 'Nuance entre « garder son sang-froid » et « prendre sur soi »'),
        b(
          '**Garder son sang-froid** describes outward composure during a crisis or confrontation (*Il a gardé son sang-froid malgré les cris*). **Prendre sur soi** highlights the **inner effort** to restrain irritation or force yourself to act (*Elle prend sur elle pour rester souriante* — notice *sur soi* agrees: *sur moi, sur toi, sur lui/elle, sur nous, sur vous, sur eux/elles*!). Notice too: *sang-froid* is a noun on its own: *faire preuve de sang-froid*.',
          '**Garder son sang-froid** décrit la maîtrise visible dans une crise ou une provocation. **Prendre sur soi** souligne l’**effort intérieur** pour contenir sa colère ou vaincre sa timidité — le pronom s’accorde avec le sujet : *je prends sur **moi**, il prend sur **lui**, nous prenons sur **nous***. Et *sang-froid* s’emploie aussi seul : *faire preuve d’un grand sang-froid*.',
        ),
      ),
      flash(
        b('Nerves & composure', 'Nerfs et sang-froid'),
        [
          ['garder son sang-froid', b('to stay calm under fire', 'maîtriser ses réactions')],
          ['garder la tête froide', b('to keep thinking clearly', 'raisonner avec lucidité')],
          ['perdre son sang-froid', b('to lose one’s temper / panic', 's’emporter ou perdre pied')],
          ['prendre sur soi', b('to restrain oneself / push through', 'contenir son agacement ou sa gêne')],
          ['avoir les nerfs à vif', b('to be completely on edge', 'être à bout de tension nerveuse')],
        ],
      ),
      mc(
        P.best,
        [
          'pris sur lui',
          'perdu son sang-froid',
          'eu les nerfs à vif',
          'eu le cœur lourd',
        ],
        {
          fr: 'Le client lui parlait de manière très condescendante, mais le serveur a ___ pour ne pas répondre sèchement.',
          explain: b('Restraining irritation with inner effort uses prendre sur soi (here pris sur lui for le serveur).', 'Contenir son agacement par maîtrise intérieure se dit prendre sur soi (pris sur lui).'),
        },
      ),
      sort(
        b('Sort into Self-control or Tension / losing control.', 'Classez : Maîtrise de soi ou Tension / perte de calme.'),
        [b('Self-control & clarity', 'Maîtrise et lucidité'), b('Stress & loss of cool', 'Tension et perte de calme')],
        [
          ['garder son sang-froid', 0],
          ['avoir les nerfs à vif', 1],
          ['prendre sur soi', 0],
          ['perdre son sang-froid', 1],
          ['garder la tête froide', 0],
        ],
      ),
      gap(
        P.complete,
        'En fin de campagne électorale, les candidats ont souvent les ___ à vif : celui qui ___ son sang-froid et garde la tête ___ marque un net avantage sur celui qui ___ sur le point de perdre son sang-froid.',
        [['nerfs'], ['garde'], ['froide'], ['est']],
        {
          choices: [
            ['nerfs', 'cœurs', 'yeux'],
            ['garde', 'prend', 'serre'],
            ['froide', 'haute', 'nette'],
            ['est', 'fait', 'tient'],
          ],
          explain: b('Avoir les nerfs à vif, garder son sang-froid, garder la tête froide, and être sur le point de perdre son sang-froid.', 'Les nerfs à vif, garder son sang-froid, la tête froide et être sur le point de perdre son sang-froid.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('She had to restrain herself strongly not to leave the room angry.', 'Elle a dû se contenir fortement pour ne pas claquer la porte.'),
          b('She decided to blame her teammates for the mistake.', 'Elle a rejeté la faute sur ses collègues.'),
          b('She fainted from exhaustion during the meeting.', 'Elle a fait un malaise pendant la réunion.'),
          b('She spoke aggressively so everyone would obey.', 'Elle a haussé le ton pour imposer son autorité.'),
        ],
        {
          fr: 'En entendant cette accusation infondée, Camille a dû prendre sur elle pour rester jusqu’à la fin.',
          explain: b('Prendre sur elle indicates holding back anger through self-discipline.', 'Prendre sur elle signifie maîtriser son indignation pour tenir bon.'),
        },
      ),
      ord(
        P.order,
        'Il faut garder la tête froide malgré la pression médiatique.',
        {
          tr: b('We must keep a cool head despite the media pressure.', 'Il faut garder la tête froide malgré la pression médiatique.'),
          extra: ['vif'],
          explain: b('Impersonal il faut + infinitive garder la tête froide + malgré…', 'Tournure impersonnelle il faut suivie de garder la tête froide.'),
        },
      ),
      dlg(
        b('Navigating an airport strike delay', 'Faire face à un retard à l’aéroport'),
        b('Yanis tries to calm down Samir after two flight cancellations.', 'Yanis tente d’apaiser Samir après l’annulation de leur deuxième vol.'),
        [['Samir', 'm'], ['Yanis', 'm2']],
        [
          [0, 'Cinq heures d’attente et aucune info claire ! Honnêtement, j’ai les nerfs à vif et je vais bientôt perdre mon sang-froid au guichet…', 'Five hours waiting and no clear info! Honestly, my nerves are frayed and I am soon going to lose my cool at the desk…'],
          [1, {
            options: [
              'Prends sur toi deux minutes ! L’employée n’y est pour rien, et en gardant la tête froide on obtiendra plus vite un autre vol.',
              'Vas-y, perds ton sang-froid sur elle pour garder la tête froide !',
              'C’est vrai, il vaut mieux crier pour montrer ton sang-froid.',
            ],
            explain: b('Prends sur toi + en gardant la tête froide urges calm effectiveness with staff.', '« Prends sur toi » et « en gardant la tête froide » invitent à la maîtrise efficace.'),
          }],
          [0, 'Tu as raison… Mais comment tu fais pour garder ton sang-froid comme ça ?', 'You are right… But how do you manage to keep your cool like that?'],
          [1, {
            options: [
              'Disons que j’essaie de prendre sur moi : si je m’énerve, on n’avancera pas plus vite.',
              'Parce que j’ai les nerfs à vif depuis ce matin !',
              'C’est simple : je mets le cœur sur la main du guichet.',
            ],
            explain: b('Je prends sur moi accurately reflects deliberate self-restraint.', '« Prendre sur moi » accorde le pronom avec je et reste sobre et convaincant.'),
          }],
        ],
      ),
    ],
    [
      b('Garder son sang-froid = stay calm in a crisis; garder la tête froide = think clearly under pressure.', 'Garder son sang-froid = rester calme ; garder la tête froide = garder son jugement lucide.'),
      b('Prendre sur soi (moi, toi, lui, elle, nous…) = hold back anger or overcome discomfort.', 'Prendre sur soi (à accorder selon le sujet) = se maîtriser ou faire un effort intérieur.'),
      b('Avoir les nerfs à vif = be on edge; perdre son sang-froid = snap or panic.', 'Avoir les nerfs à vif = être très tendu ; perdre son sang-froid = s’emporter ou paniquer.'),
    ],
    [
      ['garder son sang-froid', b('to keep one’s cool', 'rester maître de ses émotions')],
      ['garder la tête froide', b('to keep a cool head', 'garder un esprit lucide')],
      ['perdre son sang-froid', b('to lose one’s temper / cool', 'céder à la colère ou à la panique')],
      ['prendre sur soi', b('to restrain oneself / push through', 'contenir sa réaction par effort')],
      ['avoir les nerfs à vif', b('to be on edge / frayed', 'être extrêmement tendu')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-courage-grit-and-dignity', 'ex2-courage-cran-et-dignite'],
    b('Grit, daring & holding your head high', 'Cran, courage à deux mains et tête haute'),
    b('Summon the nerve to speak up, grit your teeth through hardship, and stand tall with dignity.', 'Oser agir, tenir bon dans l’épreuve et défendre sa dignité sans trembler.'),
    [
      b('Use avoir du cran, ne pas avoir froid aux yeux and prendre son courage à deux mains across registers', 'Employer avoir du cran, ne pas avoir froid aux yeux et prendre son courage à deux mains'),
      b('Express endurance and dignity with serrer les dents and garder la tête haute', 'Exprimer l’endurance et la fierté avec serrer les dents et garder la tête haute'),
      b('Write a B2 narrative or formal message depicting courage, composure and heart', 'Rédiger un récit ou courrier B2 mobilisant courage, sang-froid et cœur'),
    ],
    13,
    [
      card(
        b('Five grit, bravery & dignity idioms', 'Cinq expressions de courage, cran et dignité'),
        b(
          'Bravery takes different shades in French: **avoir du cran** (to have guts / nerve — informal yet warmly admiring), **prendre son courage à deux mains** (to pluck up all one’s courage before a daunting step), **ne pas avoir froid aux yeux** (to be fearless / bold and unfazed by risk), **serrer les dents** (to grit one’s teeth and endure hardship without complaining), and **garder la tête haute** (to hold one’s head high / retain dignity despite defeat or criticism).',
          'Le courage se nuance selon la situation : **avoir du cran** (faire preuve d’audace et de fermeté, registre courant admiratif), **prendre son courage à deux mains** (rassembler ses forces avant un moment difficile), **ne pas avoir froid aux yeux** (être hardi, intrépide sans se laisser intimider), **serrer les dents** (endurer une épreuve difficile sans se plaindre) et **garder la tête haute** (rester digne face à l’échec ou à la critique).',
        ),
        {
          ex: [
            ['Il faut avoir du cran pour s’opposer seul à toute une assemblée.', 'You need real guts to stand alone against an entire assembly.'],
            ['Après des semaines d’hésitation, j’ai pris mon courage à deux mains et demandé une augmentation.', 'After weeks of hesitation, I plucked up my courage and asked for a raise.'],
            ['Même éliminée en demi-finale, l’équipe peut garder la tête haute après ce match.', 'Even knocked out in the semi-final, the team can hold its head high after that match.'],
          ],
        },
      ),
      culture(
        b('« Avoir du cran » vs « avoir du culot »', 'Admiration ou reproche : « cran » contre « culot »'),
        b(
          'Watch the nuance! **Avoir du cran** is admiring (moral courage, standing up for principles). **Ne pas avoir froid aux yeux** praises daring energy—though occasionally hints at cheekiness. By contrast, *avoir du culot* means having nerve/cheek (often cheeky or shameless: *Quel culot !*). And remember: **prendre son courage à deux mains** always uses plural **deux mains** and matches the possessive (**mon / ton / son / notre…**).',
          'Attention à la nuance : **avoir du cran** exprime toujours le respect pour le courage moral. **Ne pas avoir froid aux yeux** salue la hardiesse, parfois un peu audacieuse. En revanche, *avoir du culot* reproche souvent l’effronterie (*Il ne manque pas de culot !*). Enfin, dans **prendre son courage à deux mains**, on accorde le possessif (*mon, ton, son*) et *deux mains* reste pluriel.',
        ),
      ),
      flash(
        b('Grit & dignity', 'Cran et dignité'),
        [
          ['avoir du cran', b('to have real guts / nerve', 'faire preuve de courage et d’audace')],
          ['prendre son courage à deux mains', b('to pluck up one’s courage', 'oser enfin agir malgré la peur')],
          ['ne pas avoir froid aux yeux', b('to be fearless / bold', 'ne reculer devant aucun risque')],
          ['serrer les dents', b('to grit one’s teeth and bear it', 'endurer la difficulté en silence')],
          ['garder la tête haute', b('to keep one’s head held high', 'préserver sa dignité')],
        ],
      ),
      mc(
        P.best,
        [
          'pris mon courage à deux mains',
          'eu les nerfs à vif',
          'perdu mon sang-froid',
          'eu le cœur lourd',
        ],
        {
          fr: 'J’avais très peur de chanter devant deux cents personnes, mais j’ai ___ et je suis montée sur scène.',
          explain: b('Overcoming fear right before a daunting moment is prendre son courage à deux mains.', 'Rassembler son audace juste avant d’agir malgré la crainte se dit prendre son courage à deux mains.'),
        },
      ),
      pairs(
        P.match,
        [
          ['avoir du cran', b('to show guts and moral courage', 'faire preuve d’audace admirable')],
          ['prendre son courage à deux mains', b('to summon courage before a hard step', 'rassembler ses forces pour oser')],
          ['ne pas avoir froid aux yeux', b('to be utterly fearless', 'être intrépide et hardi')],
          ['serrer les dents', b('to grit one’s teeth through pain', 'endurer l’effort sans flancher')],
          ['garder la tête haute', b('to maintain pride and dignity', 'rester digne quoi qu’il arrive')],
        ],
      ),
      gap(
        P.complete,
        'Cette jeune entrepreneuse n’a pas froid aux ___ : elle a eu du ___ pour relancer son atelier seule, en serrant les ___ pendant la crise, et peut aujourd’hui garder la tête ___.',
        [['yeux'], ['cran'], ['dents'], ['haute']],
        {
          choices: [
            ['yeux', 'nerfs', 'mains'],
            ['cran', 'cœur', 'sang'],
            ['dents', 'mains', 'yeux'],
            ['haute', 'froide', 'nette'],
          ],
          explain: b('Froid aux yeux, avoir du cran, serrer les dents, and garder la tête haute form an inspiring portrait.', 'Ne pas avoir froid aux yeux, avoir du cran, serrer les dents et garder la tête haute.'),
        },
      ),
      dlg(
        b('Speaking up at a town-hall meeting', 'Prendre la parole en réunion publique'),
        b('Mehdi congratulates Solène right after she challenged an unfair plan publicly.', 'Mehdi félicite Solène après son intervention devant toute la salle.'),
        [['Mehdi', 'm'], ['Solène', 'f']],
        [
          [0, 'Solène, il fallait vraiment avoir du cran pour poser cette question devant le promoteur !', 'Solène, it really took guts to ask that question in front of the developer!'],
          [1, {
            options: [
              'Crois-moi, j’avais le cœur qui battait vite : j’ai dû prendre mon courage à deux mains pour lever le doigt.',
              'Crois-moi, j’ai eu froid aux yeux pour serrer la tête haute.',
              'Oui, j’ai surtout pris le cœur sur la main de tout le monde.',
            ],
            explain: b('Prendre mon courage à deux mains shows genuine human effort behind her bold stand.', '« Prendre mon courage à deux mains » rend son geste humain et crédible.'),
          }],
          [0, 'En tout cas, tu as gardé ton sang-froid quand il t’a coupée, et tu es sortie la tête haute !', 'Either way, you kept your cool when he cut you off, and you walked out with your head held high!'],
          [1, {
            options: [
              'Il va falloir serrer les dents ces prochains mois, mais je n’ai pas froid aux yeux pour défendre le quartier.',
              'Il va falloir perdre notre sang-froid dès demain matin.',
              'Merci, j’espère surtout en avoir le cœur serré toute l’année.',
            ],
            explain: b('Serrer les dents (endure tough follow-up) + ne pas avoir froid aux yeux (fearless resolve) ends powerfully.', '« Serrer les dents » et « je n’ai pas froid aux yeux » concluent avec force.'),
          }],
        ],
      ),
      write(
        b('Write a B2 account of courage under pressure', 'Rédiger un récit B2 sur une prise de position'),
        b('Write a personal account or formal letter (85–130 words) about standing up for a colleague, confronting an intimidating challenge or enduring a difficult test. Include at least four expressions from this course (for example: prendre son courage à deux mains, garder son sang-froid, prendre sur soi, avoir du cran, serrer les dents, garder la tête haute, en avoir le cœur net).', 'Écrivez un récit personnel ou une lettre B2 (85–130 mots) relatant une démarche difficile, une prise de parole ou une épreuve surmontée. Intégrez avec précision au moins quatre expressions du cours (prendre son courage à deux mains, garder son sang-froid, prendre sur soi, avoir du cran, serrer les dents, garder la tête haute, en avoir le cœur net…).'),
        85,
        130,
        [
          b('Show emotional hesitation or inner effort (avoir le cœur serré, prendre sur soi, prendre son courage à deux mains)', 'Décrire l’appréhension ou la maîtrise (cœur serré, prendre sur soi, prendre son courage à deux mains)'),
          b('Show composure or perseverance under pressure (garder son sang-froid, serrer les dents, avoir du cran)', 'Illustrer la tenue dans l’action (garder son sang-froid, serrer les dents, avoir du cran)'),
          b('End with dignity or resolution (garder la tête haute, en avoir le cœur net)', 'Conclure avec dignité ou clarté (garder la tête haute, en avoir le cœur net)'),
        ],
        'Pendant des mois, j’ai hésité à demander des explications sur la réorganisation du service, même si j’avais le cœur serré en voyant mes collègues s’inquiéter. Lundi dernier, pour en avoir le cœur net, j’ai pris mon courage à deux mains et sollicité un entretien avec la direction. Face aux réponses évasives, j’ai dû prendre sur moi et garder mon sang-froid afin d’exposer nos arguments sans colère. Même si l’issue reste incertaine et qu’il faudra serrer les dents, je peux au moins garder la tête haute.',
      ),
    ],
    [
      b('Avoir du cran = have admirable guts; prendre son courage à deux mains = summon courage to act.', 'Avoir du cran = être courageux ; prendre son courage à deux mains = oser enfin agir.'),
      b('Ne pas avoir froid aux yeux = be bold/fearless; serrer les dents = endure hardship silently.', 'Ne pas avoir froid aux yeux = être hardi ; serrer les dents = tenir bon malgré la douleur.'),
      b('Garder la tête haute = preserve dignity even in adversity.', 'Garder la tête haute = rester digne quoi qu’il arrive.'),
    ],
    [
      ['avoir du cran', b('to have guts / nerve', 'faire preuve de courage')],
      ['prendre son courage à deux mains', b('to pluck up one’s courage', 'rassembler ses forces pour oser')],
      ['ne pas avoir froid aux yeux', b('to be fearless', 'ne pas se laisser intimider')],
      ['serrer les dents', b('to grit one’s teeth', 'supporter une épreuve sans fléchir')],
      ['garder la tête haute', b('to hold one’s head high', 'conserver toute sa dignité')],
    ],
  ),
];

export default lessons;

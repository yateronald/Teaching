import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Stage, music and dance give French some of its sharpest social metaphors: faking feelings (jouer la comédie), hearing the same excuse again (connaître la chanson), calling the shots (mener la danse) or opening a major event (lever le rideau). Master fifteen lively B1 expressions.',
    'Le théâtre, la musique et la danse inspirent des images incontournables : jouer la comédie, connaître la chanson, mener la danse ou lever le rideau. Maîtrisez quinze expressions B1 pour parler d’apparence, de leadership et de spectacles de la vie.',
  ),
  outcomes: [
    b('Talk about appearances, secrecy and smash hits with jouer la comédie, en coulisses and faire un tabac', 'Parler de faux-semblants, de discrétion et de succès avec jouer la comédie, en coulisses et faire un tabac'),
    b('Call out excuses and adjust tone using connaître la chanson, changer de disque and baisser d’un ton', 'Réagir aux excuses et nuancer le ton avec connaître la chanson, changer de disque et baisser d’un ton'),
    b('Describe leadership and graceful exits with mener la danse, donner le la and tirer sa révérence', 'Décrire le leadership et les départs élégants avec mener la danse, donner le la et tirer sa révérence'),
    b('Write a B1 cultural review or speech weaving music and theatre idioms naturally', 'Rédiger une critique ou un discours B1 intégrant naturellement ces images scéniques'),
  ],
};

const C = 'ex2-music-theatre-stage';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-stage-curtains-scenes', 'ex2-theatre-rideau-et-coulisses'],
    b('Stage & curtains: acting, secrets and hits', 'Scène et rideau : faux-semblants, coulisses et succès'),
    b('Distinguish genuine emotion from acting, see what happens backstage, and celebrate smash hits.', 'Distinguer sincérité et comédie, observer ce qui se trame en coulisses et saluer un immense succès.'),
    [
      b('Use jouer la comédie accurately to mean pretending rather than performing a comedy', 'Employer jouer la comédie au sens de faire semblant, sans calque de l’anglais'),
      b('Describe reveals, visibility and behind-the-scenes work with lever le rideau, devant de la scène and en coulisses', 'Parler d’ouverture, de visibilité et de travail discret avec lever le rideau, sur le devant de la scène et en coulisses'),
      b('Celebrate triumph naturally with faire un tabac', 'Saluer un grand succès avec l’expression courante faire un tabac'),
    ],
    13,
    [
      card(
        b('Five stage & curtain expressions', 'Cinq expressions de théâtre et de scène'),
        b(
          'Theatre vocabulary lets French speakers comment on sincerity, publicity and triumph: **jouer la comédie** (to put on an act / fake feelings), **lever le rideau (sur)** (to raise the curtain on / reveal or open an event), **être sur le devant de la scène** (to be in the spotlight / centre stage), **en coulisses** (behind the scenes / backstage), and **faire un tabac** (to be a huge hit / bring the house down).',
          'Le lexique théâtral permet de décrire le jeu social et le succès : **jouer la comédie** (faire semblant, simuler une émotion), **lever le rideau (sur)** (inaugurer ou révéler publiquement), **être sur le devant de la scène** (occuper le premier plan médiatique), **en coulisses** (dans l’ombre, hors des regards publics) et **faire un tabac** (remporter un immense succès).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['jouer la comédie', b('to put on an act / pretend', 'faire semblant pour tromper')],
              ['lever le rideau (sur)', b('to lift the curtain on / unveil', 'inaugurer ou dévoiler')],
              ['sur le devant de la scène', b('in the spotlight / centre stage', 'au premier plan public')],
              ['en coulisses', b('behind the scenes', 'discrètement, hors du regard public')],
              ['faire un tabac', b('to be a smash hit', 'rencontrer un énorme succès')],
            ],
          },
          ex: [
            ['Arrête de jouer la comédie, je sais très bien que tu n’es pas blessé !', 'Stop putting on an act, I know very well you are not hurt!'],
            ['En coulisses, une équipe de vingt techniciens prépare tout chaque soir.', 'Behind the scenes, a team of twenty technicians prepares everything each night.'],
            ['Son dernier roman policier fait un tabac dans toutes les librairies.', 'Her latest crime novel is a smash hit in every bookshop.'],
          ],
        },
      ),
      culture(
        b('Why « faire un tabac » means a hit!', 'Pourquoi « faire un tabac » veut dire réussir ?'),
        b(
          'No smoking involved! In 19th-century Parisian slang, *tabac* meant a sudden burst or commotion (*donner du tabac* = strike hard or make a huge impression). By extension, a play or song that “struck” the audience became **faire un tabac**. Note also: **lever le rideau** takes **sur** when introducing what is revealed (*lever le rideau sur le programme*).',
          'Aucun lien avec la cigarette ! Au XIXe siècle, dans l’argot parisien, *tabac* désignait un coup fort ou un tapage. Une pièce qui « frappait » le public s’est mise à **faire un tabac** — un succès retentissant. Pensez aussi à la préposition : on **lève le rideau sur** un projet ou une saison.',
        ),
      ),
      flash(
        b('Stage & curtains', 'Scène et coulisses'),
        [
          ['jouer la comédie', b('to fake it / put on an act', 'simuler une émotion')],
          ['lever le rideau (sur)', b('to unveil / kick off', 'dévoiler ou ouvrir un événement')],
          ['sur le devant de la scène', b('in the limelight', 'au cœur de l’attention publique')],
          ['en coulisses', b('behind the scenes', 'dans les préparatifs discrets')],
          ['faire un tabac', b('to be a massive hit', 'obtenir un succès fou')],
        ],
      ),
      mc(
        P.best,
        [
          'fait un tabac',
          'joue la comédie',
          'reste en coulisses',
          'lève le rideau',
        ],
        {
          fr: 'Toutes les places de ce concert se sont vendues en dix minutes : ce jeune pianiste ___ !',
          explain: b('Selling out in ten minutes proves the concert is a massive hit: il fait un tabac.', 'Des billets vendus en dix minutes confirment un immense succès : il fait un tabac.'),
        },
      ),
      pairs(
        P.match,
        [
          ['jouer la comédie', b('to pretend / fake an emotion', 'simuler pour convaincre')],
          ['lever le rideau sur', b('to unveil officially', 'ouvrir ou révéler')],
          ['être sur le devant de la scène', b('to be in the public eye', 'occuper le premier plan')],
          ['travailler en coulisses', b('to work quietly behind the scenes', 'agir dans l’ombre')],
          ['faire un tabac', b('to win huge applause and success', 'remporter un vif succès')],
        ],
      ),
      gap(
        P.complete,
        'Le festival lève le ___ sur son affiche ce matin : si le groupe principal est déjà sur le ___ de la scène, vingt bénévoles œuvrent en ___ pour que l’édition fasse un ___.',
        [['rideau'], ['devant'], ['coulisses'], ['tabac']],
        {
          choices: [
            ['rideau', 'disque', 'ton'],
            ['devant', 'côté', 'fond'],
            ['coulisses', 'chansons', 'danse'],
            ['tabac', 'rôle', 'bruit'],
          ],
          explain: b('Lever le rideau sur, sur le devant de la scène, en coulisses, and faire un tabac complete the theatre narrative.', 'Lever le rideau sur, sur le devant de la scène, en coulisses et faire un tabac.'),
        },
      ),
      ord(
        P.order,
        'Ne crois pas ses larmes, il joue la comédie depuis une heure !',
        {
          tr: b('Do not believe his tears, he has been putting on an act for an hour!', 'Ne crois pas ses larmes, il joue la comédie depuis une heure !'),
          extra: ['coulisses'],
          explain: b('Imperative warning (Ne crois pas ses larmes) followed by il joue la comédie + depuis.', 'Avertissement à l’impératif suivi de la proposition explicative avec jouer la comédie.'),
        },
      ),
      dlg(
        b('At the premiere of a neighbourhood play', 'À la première d’une pièce de quartier'),
        b('Zoé congratulates Adrien just after the opening night.', 'Zoé félicite Adrien juste après le spectacle d’ouverture.'),
        [['Zoé', 'f'], ['Adrien', 'm']],
        [
          [0, 'Bravo Adrien ! La salle était pleine et votre mise en scène a vraiment fait un tabac !', 'Bravo Adrien! The hall was packed and your staging really was a smash hit!'],
          [1, {
            options: [
              'Merci ! Les acteurs sont sur le devant de la scène, mais tout s’est joué en coulisses avec les éclairagistes.',
              'Merci ! Heureusement que le public a joué la comédie pendant deux heures.',
              'Oui, nous avons surtout levé les coulisses sur le tabac.',
            ],
            explain: b('Contrasting sur le devant de la scène (actors) with en coulisses (lighting crew) sounds warm and authentic.', 'Opposer le devant de la scène et le travail en coulisses est naturel et modeste.'),
          }],
          [0, 'Tu penses que l’adjoint à la culture a vraiment aimé, ou il était juste poli ?', 'Do you think the deputy mayor for culture really liked it, or was he just being polite?'],
          [1, {
            options: [
              'Non, il ne jouait pas la comédie : il veut déjà nous inviter pour lever le rideau sur la saison d’automne !',
              'Oui, il faisait un tabac derrière le devant de la scène.',
              'Non, il était en coulisses pour connaître la chanson.',
            ],
            explain: b('Ne pas jouer la comédie affirms sincerity, and lever le rideau sur fits opening the autumn season.', '« Il ne jouait pas la comédie » confirme sa sincérité et « lever le rideau sur » annonce la suite.'),
          }],
        ],
      ),
    ],
    [
      b('Jouer la comédie = pretend / fake emotions (not perform a comedy!).', 'Jouer la comédie = simuler, faire semblant (et non jouer une pièce comique).'),
      b('Sur le devant de la scène = in the spotlight; en coulisses = behind the scenes.', 'Sur le devant de la scène = au premier plan ; en coulisses = dans l’ombre.'),
      b('Lever le rideau sur = unveil an event; faire un tabac = be a huge success.', 'Lever le rideau sur = inaugurer ; faire un tabac = obtenir un immense succès.'),
    ],
    [
      ['jouer la comédie', b('to put on an act / fake it', 'faire semblant')],
      ['lever le rideau (sur)', b('to lift the curtain on', 'dévoiler publiquement')],
      ['être sur le devant de la scène', b('to be in the spotlight', 'occuper le devant médiatique')],
      ['en coulisses', b('behind the scenes', 'hors du regard du public')],
      ['faire un tabac', b('to be a smash hit', 'connaître un succès fou')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-music-tunes-and-tone', 'ex2-musique-chanson-et-ton'],
    b('Tunes & tone: excuses, pitch and attitude', 'Chansons et tons : excuses, disque rayé et mesure'),
    b('Push back against tired excuses, set the standard tone, or ask someone to dial down their aggression.', 'Répondre aux excuses répétitives, imposer le bon rythme ou inviter à baisser d’un ton.'),
    [
      b('React firmly with connaître la chanson and changer de disque', 'Réagir avec connaître la chanson et changer de disque face aux répétitions'),
      b('Contrast donner le la (set the tone) with chanter sur tous les tons and baisser d’un ton', 'Distinguer donner le la, chanter sur tous les tons et baisser d’un ton'),
      b('Avoid register slips between casual changer de disque and neutral baisser d’un ton', 'Adapter chaque tournure au contexte familial, amical ou professionnel'),
    ],
    13,
    [
      card(
        b('Five music & pitch idioms', 'Cinq expressions de musique et de ton'),
        b(
          'Sound and song capture repetition and attitude: **connaître la chanson** (to know the routine / have heard that same excuse before), **changer de disque** (to change the record / stop repeating the same complaint), **donner le la** (to set the tone or pace, like an orchestra’s tuning note A), **chanter (ou le dire) sur tous les tons** (to repeat something in every possible way, earnestly or insistently), and **baisser d’un ton** (to lower one’s tone / stop being aggressive).',
          'La musique exprime l’agacement, l’exemple ou l’apaisement : **connaître la chanson** (avoir déjà entendu mille fois le même refrain ou la même excuse), **changer de disque** (familier : arrêter de rabâcher toujours la même chose), **donner le la** (fixer la norme, montrer l’exemple), **le dire / chanter sur tous les tons** (le répéter de mille manières) et **baisser d’un ton** (parler moins fort ou avec moins d’arrogance).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['connaître la chanson', b('to know that old tune / heard it before', 'connaître d’avance l’excuse habituelle')],
              ['changer de disque', b('to change the record / stop repeating', 'arrêter de répéter la même plainte')],
              ['donner le la', b('to set the tone / lead by example', 'fixer le niveau ou le rythme attendu')],
              ['chanter / dire sur tous les tons', b('to proclaim / repeat in every tone', 'répéter avec insistance de mille façons')],
              ['baisser d’un ton', b('to tone it down / calm down', 'parler moins sèchement ou moins fort')],
            ],
          },
          ex: [
            ['« J’ai raté mon bus… » — Oh, merci, je connais la chanson !', '“I missed my bus…” — Oh please, I know that old tune!'],
            ['Si tu veux qu’on t’écoute, commence déjà par baisser d’un ton.', 'If you want people to listen to you, start by toning it down.'],
            ['En accueillant chaque nouveau venu avec chaleur, la présidente donne le la.', 'By welcoming every newcomer warmly, the chairwoman sets the tone.'],
          ],
        },
      ),
      tip(
        b('« Changer de disque » vs « baisser d’un ton »', '« Changer de disque » ou « baisser d’un ton » ?'),
        b(
          'Both push back during a tense conversation, yet their targets differ: **changer de disque** attacks **repetition** (same complaint or excuse over and over — informal: *Tu ne peux pas changer de disque ?*), while **baisser d’un ton** targets **volume or hostility** (commanding someone to speak more respectfully: *Baissez d’un ton, s’il vous plaît !*).',
          'Les deux expriment un recadrage, mais pas sur le même plan : **changer de disque** reproche la **répétition** incessante d’un même sujet (familier : *Change un peu de disque !*), alors que **baisser d’un ton** demande de réduire l’**agressivité** ou le ton péremptoire (*Veuillez baisser d’un ton !*).',
        ),
      ),
      flash(
        b('Music & tone', 'Musique et ton'),
        [
          ['connaître la chanson', b('to have heard it all before', 'connaître d’avance le refrain')],
          ['changer de disque', b('to change the subject / stop harping', 'arrêter de rabâcher')],
          ['donner le la', b('to set the tone / standard', 'fixer le ton général')],
          ['chanter sur tous les tons', b('to repeat in every possible way', 'répéter sur tous les registres')],
          ['baisser d’un ton', b('to lower one’s tone / calm down', 'parler avec plus de retenue')],
        ],
      ),
      mc(
        P.best,
        [
          'donné le la',
          'baissé d’un ton',
          'changé de disque',
          'connu la chanson',
        ],
        {
          fr: 'Dès la première réunion, la nouvelle cheffe d’orchestre a ___ par son exigence calme et bienveillante.',
          explain: b('Setting the benchmark for a group’s atmosphere is donner le la.', 'Fixer l’esprit et le rythme d’un groupe se dit donner le la.'),
        },
      ),
      sort(
        b('Sort into Setting the standard / insisting or Pushing back against repetition / anger.', 'Classez : Donner le ton / insister ou Freiner l’excès.'),
        [b('Setting tone / insisting', 'Donner le rythme / insister'), b('Pushing back / calming down', 'Freiner la répétition ou la colère')],
        [
          ['donner le la', 0],
          ['connaître la chanson', 1],
          ['chanter sur tous les tons', 0],
          ['changer de disque', 1],
          ['baisser d’un ton', 1],
        ],
      ),
      gap(
        P.complete,
        'Cela fait trois semaines qu’il se plaint du même collègue : j’ai beau lui ___ sur tous les tons de ___ de disque, il refuse de ___ d’un ton !',
        [['répéter', 'dire', 'chanter'], ['changer'], ['baisser']],
        {
          choices: [
            ['répéter', 'donner', 'connaître'],
            ['changer', 'baisser', 'lever'],
            ['baisser', 'jouer', 'donner'],
          ],
          explain: b('Dire/répéter/chanter sur tous les tons + changer de disque + baisser d’un ton fit the frustrated advice.', 'Répéter sur tous les tons, changer de disque et baisser d’un ton s’enchaînent ici.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('She has heard the exact same excuse many times and does not buy it.', 'Elle a déjà entendu mille fois cette excuse et n’y croit guère.'),
          b('She loves singing this song with her colleagues every morning.', 'Elle adore chanter ce morceau avec ses collègues.'),
          b('She wants to play a vinyl record during the meeting.', 'Elle veut passer un disque en réunion.'),
          b('She is raising her voice to get attention.', 'Elle hausse le ton pour se faire entendre.'),
        ],
        {
          fr: 'Quand Paul a dit « Mon réveil n’a pas sonné », Camille a soupiré : « Oh, je connais la chanson… »',
          explain: b('Connaître la chanson signals scepticism toward a worn-out excuse.', '« Je connais la chanson » marque l’habitude face à une excuse récurrente.'),
        },
      ),
      ord(
        P.order,
        'Baisse d’un ton si tu veux discuter calmement avec moi !',
        {
          tr: b('Tone it down if you want to talk calmly with me!', 'Baisse d’un ton si tu veux discuter calmement avec moi !'),
          extra: ['disque'],
          explain: b('Imperative Baisse d’un ton + conditional clause si tu veux…', 'Impératif Baisse d’un ton suivi de la condition.'),
        },
      ),
      dlg(
        b('Rehearsing a noisy flatshare rule', 'Mise au point en colocation'),
        b('Bastien confronts Mehdi about leaving dirty dishes in the sink.', 'Bastien discute avec Mehdi de la vaisselle laissée dans l’évier.'),
        [['Bastien', 'm'], ['Mehdi', 'm2']],
        [
          [0, 'Mehdi, tu me dis encore que tu allais faire la vaisselle demain ? Je connais la chanson !', 'Mehdi, are you telling me again that you were going to do the dishes tomorrow? I know that old tune!'],
          [1, {
            options: [
              'Oh là, baisse d’un ton ! J’ai eu une garde à l’hôpital jusqu’à minuit.',
              'Oh là, donne le la aux assiettes !',
              'Bien sûr, je chante la vaisselle sur tous les tons.',
            ],
            explain: b('Baisse d’un ton reacts to Bastien’s sharp accusation before explaining why.', '« Baisse d’un ton » demande un peu de calme avant de se justifier.'),
          }],
          [0, 'Pardon, je ne savais pas. Mais ça fait trois fois qu’on en parle, on pourrait changer de disque et faire un planning ?', 'Sorry, I did not know. Still, this is the third time we talk about it—could we switch gears and make a rota?'],
          [1, {
            options: [
              'Bonne idée : je commence dès ce soir pour donner le la à toute la coloc !',
              'Oui, je vais jouer la comédie dans l’évier dès ce soir.',
              'D’accord, je lève le rideau sur les assiettes sales.',
            ],
            explain: b('Donner le la = set a positive example for the flatmates.', '« Donner le la » exprime l’envie de montrer le bon exemple.'),
          }],
        ],
      ),
    ],
    [
      b('Connaître la chanson = recognize an old excuse; changer de disque = stop repeating the same refrain.', 'Connaître la chanson = reconnaître un refrain habituel ; changer de disque = cesser de rabâcher.'),
      b('Donner le la = set the tone/standard; baisser d’un ton = dial back aggressiveness.', 'Donner le la = donner l’exemple ou le ton ; baisser d’un ton = parler avec plus de mesure.'),
      b('Chanter / dire sur tous les tons = repeat emphatically in every possible manner.', 'Le dire / chanter sur tous les tons = le répéter avec insistance de mille manières.'),
    ],
    [
      ['connaître la chanson', b('to have heard that tune before', 'connaître d’avance l’excuse ou la suite')],
      ['changer de disque', b('to change the record', 'cesser de répéter la même plainte')],
      ['donner le la', b('to set the tone', 'fixer le ton ou le rythme')],
      ['chanter sur tous les tons', b('to repeat in every possible way', 'répéter sous toutes les formes')],
      ['baisser d’un ton', b('to tone it down', 'parler moins fort ou moins sèchement')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-dance-tempo-spotlight', 'ex2-danse-mener-et-reverence'],
    b('Dance, roles & final bows', 'Danse, partitions et révérence finale'),
    b('Talk about leading the pace, joining the fray, improvising new plans and bowing out with grace.', 'Parler de leadership, d’implication, d’adaptation et de départ élégant.'),
    [
      b('Use mener la danse, entrer dans la danse and jouer les premiers rôles in professional and social life', 'Employer mener la danse, entrer dans la danse et jouer les premiers rôles'),
      b('Describe unexpected changes with changer de partition and graceful exits with tirer sa révérence', 'Exprimer un changement de stratégie avec changer de partition et un départ avec tirer sa révérence'),
      b('Write a B1 cultural or career reflection weaving at least four music and stage idioms', 'Rédiger un texte B1 intégrant au moins quatre expressions musicales et théâtrales'),
    ],
    13,
    [
      card(
        b('Five dance, role & finale idioms', 'Cinq expressions de danse, de rôle et de final'),
        b(
          'Finish the stage set with movement and endings: **mener la danse** (to call the shots / lead the pace), **entrer dans la danse** (to join the action / enter the fray or market), **changer de partition** (to switch to a different score / alter one’s strategy), **jouer les premiers rôles** (to play a leading part / be a top contender), and **tirer sa révérence** (to take a final bow / retire or bow out with dignity).',
          'Complétez la panoplie scénique avec le mouvement et le dénouement : **mener la danse** (diriger les opérations, imposer le rythme), **entrer dans la danse** (se joindre à l’action ou à la compétition), **changer de partition** (modifier son plan ou son discours), **jouer les premiers rôles** (figurer parmi les acteurs majeurs) et **tirer sa révérence** (se retirer avec élégance ou quitter la scène).',
        ),
        {
          ex: [
            ['Dans ce projet européen, c’est notre partenaire belge qui mène la danse.', 'In this European project, it is our Belgian partner calling the shots.'],
            ['À 65 ans, le chef d’orchestre a choisi de tirer sa révérence après un dernier concert.', 'At 65, the conductor chose to take his final bow after one last concert.'],
            ['Après deux années de retrait, cette entreprise entre enfin dans la danse de l’IA.', 'After two years on the sidelines, this company is finally entering the AI fray.'],
          ],
        },
      ),
      trap(
        b('« Jouer la comédie » ≠ « jouer les premiers rôles »', 'Ne confondez pas « jouer la comédie » et « jouer les premiers rôles »'),
        b(
          '**Jouer la comédie** is negative (putting on a fake show), whereas **jouer les premiers rôles** is ambitious and positive (being a front-runner in sports, business or public life). Likewise, **tirer sa révérence** means retiring or stepping aside gracefully—not literally bowing mid-conversation!',
          '**Jouer la comédie** a un sens critique (simuler), tandis que **jouer les premiers rôles** est flatteur (occuper une place majeure en sport, en politique ou en entreprise). De même, **tirer sa révérence** signifie prendre sa retraite ou quitter ses fonctions avec élégance.',
        ),
      ),
      flash(
        b('Dance & finale', 'Danse et final'),
        [
          ['mener la danse', b('to call the shots / lead the way', 'diriger le mouvement')],
          ['entrer dans la danse', b('to join the fray / get involved', 'rejoindre l’action en cours')],
          ['changer de partition', b('to change one’s tune / strategy', 'adopter un nouveau plan')],
          ['jouer les premiers rôles', b('to be a top contender / leading player', 'occuper une place de choix')],
          ['tirer sa révérence', b('to take a final bow / step down', 'se retirer avec élégance')],
        ],
      ),
      mc(
        P.best,
        [
          'tirer sa révérence',
          'entrer dans la danse',
          'mener la danse',
          'jouer la comédie',
        ],
        {
          fr: 'Après trente ans au journal télévisé, la présentatrice vedette s’apprête à ___ ce dimanche.',
          explain: b('Stepping down after a long career is tirer sa révérence.', 'Quitter une longue carrière avec les honneurs se dit tirer sa révérence.'),
        },
      ),
      pairs(
        P.match,
        [
          ['mener la danse', b('to direct the pace and decisions', 'imposer le rythme et décider')],
          ['entrer dans la danse', b('to jump into the competition', 'se mêler à l’action')],
          ['changer de partition', b('to switch to a new game plan', 'modifier sa stratégie')],
          ['jouer les premiers rôles', b('to be among the front-runners', 'figurer parmi les meilleurs')],
          ['tirer sa révérence', b('to retire / step aside gracefully', 'quitter la scène avec dignité')],
        ],
      ),
      gap(
        P.complete,
        'Jusqu’ici, deux grands studios ___ la danse, mais notre studio indépendant vient d’entrer dans la ___ et compte bien jouer les premiers ___ !',
        [['menaient'], ['danse'], ['rôles']],
        {
          choices: [
            ['menaient', 'tiraient', 'changeaient'],
            ['danse', 'comédie', 'chanson'],
            ['rôles', 'rideaux', 'tons'],
          ],
          explain: b('Mener la danse (imparfait menaient), entrer dans la danse, and jouer les premiers rôles fit smoothly.', 'Menaient la danse, entrer dans la danse et jouer les premiers rôles forment un récit fluide.'),
        },
      ),
      dlg(
        b('Backstage after the club’s anniversary', 'Après le gala annuel du club'),
        b('Inès and Lucas discuss the club president’s announcement.', 'Inès et Lucas commentent le discours du président de leur club.'),
        [['Inès', 'f'], ['Lucas', 'm']],
        [
          [0, 'Tu as vu comme le président a surpris tout le monde en annonçant qu’il tirait sa révérence en juin ?', 'Did you see how the president surprised everyone by announcing he was stepping down in June?'],
          [1, {
            options: [
              'Oui, mais il part alors que le club joue les premiers rôles dans toute la région !',
              'Oui, il a changé de partition parce qu’il connaissait la chanson.',
              'Non, il veut encore mener la danse pendant vingt ans en coulisses.',
            ],
            explain: b('Jouer les premiers rôles highlights that he leaves the club at the top of the league.', '« Jouer les premiers rôles » souligne qu’il part au sommet de la réussite du club.'),
          }],
          [0, 'Qui va mener la danse à sa place maintenant ?', 'Who is going to take the lead in his place now?'],
          [1, {
            options: [
              'Plusieurs jeunes entraîneurs veulent entrer dans la danse ; il faudra peut-être changer de partition pour le budget.',
              'Personne, nous allons tous baisser d’un ton et fermer le rideau.',
              'C’est toi qui joues la comédie pour prendre sa place !',
            ],
            explain: b('Entrer dans la danse (step up as candidates) + changer de partition (adapt the budget strategy) answers logically.', '« Entrer dans la danse » et « changer de partition » répondent avec réalisme.'),
          }],
        ],
      ),
      write(
        b('Write a B1 review or farewell tribute', 'Rédiger un billet culturel ou hommage B1'),
        b('Write a short blog post or farewell tribute (65–105 words) about an artist, director or team leader. Include at least four idioms from this course (for example: lever le rideau, sur le devant de la scène, en coulisses, faire un tabac, mener la danse, donner le la, tirer sa révérence).', 'Écrivez un court article ou hommage (65–105 mots) à propos d’un artiste, d’un metteur en scène ou d’un chef d’équipe. Intégrez au moins quatre expressions du cours (lever le rideau, en coulisses, faire un tabac, mener la danse, donner le la, tirer sa révérence…).'),
        65,
        105,
        [
          b('Mention public acclaim or leadership (faire un tabac, mener la danse, donner le la)', 'Évoquer la réussite ou l’impulsion (faire un tabac, mener la danse, donner le la)'),
          b('Contrast spotlight and backstage effort (sur le devant de la scène / en coulisses)', 'Évoquer l’ombre et la lumière ou une évolution (en coulisses, changer de partition…)'),
          b('Conclude with a milestone or exit (lever le rideau / tirer sa révérence)', 'Conclure avec une ouverture ou un départ (lever le rideau / tirer sa révérence)'),
        ],
        'Hier soir, la troupe du Théâtre du Port a levé le rideau sur une pièce pleine d’humour qui a tout de suite fait un tabac. Si les comédiens brillent sur le devant de la scène, chacun sait qu’Hélène mène la danse en coulisses depuis quinze ans. Elle a toujours donné le la avec générosité avant de tirer sa révérence à la fin de cette tournée mémorable.',
      ),
    ],
    [
      b('Mener la danse = call the shots; entrer dans la danse = join the competition or action.', 'Mener la danse = diriger le jeu ; entrer dans la danse = se mêler à la compétition.'),
      b('Changer de partition = alter one’s strategy or script; jouer les premiers rôles = be a top contender.', 'Changer de partition = changer de plan ; jouer les premiers rôles = occuper une place majeure.'),
      b('Tirer sa révérence = retire or step down gracefully.', 'Tirer sa révérence = se retirer avec élégance.'),
    ],
    [
      ['mener la danse', b('to call the shots / lead', 'diriger le rythme des opérations')],
      ['entrer dans la danse', b('to join the fray', 's’engager dans l’action ou la rivalité')],
      ['changer de partition', b('to switch strategy', 'adopter un nouveau plan')],
      ['jouer les premiers rôles', b('to play a leading role', 'être parmi les meilleurs acteurs')],
      ['tirer sa révérence', b('to take a final bow / retire', 'quitter la scène avec élégance')],
    ],
  ),
];

export default lessons;

import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Talk smoothly about what you love doing in your free time. Master faire de for sports and creative hobbies, separate jouer à for games from jouer de for musical instruments, and express your tastes naturally.',
    'Parlez avec aisance de ce que vous aimez faire pendant votre temps libre. Maîtrisez faire de pour le sport et les activités, distinguez jouer à (jeux) de jouer de (musique) et exprimez vos goûts.',
  ),
  outcomes: [
    b('Use faire du / de la / de l’ for sports and everyday hobbies (and pas de in negatives)', 'Employer faire du / de la / de l’ pour les sports et loisirs (et pas de à la forme négative)'),
    b('Choose accurately between jouer à (sports/games) and jouer de (musical instruments)', 'Distinguer sans erreur jouer à (jeux, sports) et jouer de (instruments de musique)'),
    b('Express strong and mild likes with adorer, aimer bien, préférer, and détester', 'Nuancer ses goûts avec adorer, aimer bien, préférer et détester'),
    b('Share your weekend hobbies and ask others about their free time', 'Parler de ses loisirs du week-end et poser des questions simples'),
  ],
};

const C = 'bg-hobbies-free-time';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['hobbies-with-faire-de', 'loisirs-avec-faire-de'],
    b('Sports & hobbies with faire de', 'Sports et loisirs avec faire de'),
    b('Conjugate faire and choose du, de la, de l’, or pas de for sports and creative hobbies.', 'Conjuguer faire et choisir entre du, de la, de l’ ou pas de pour parler de ses activités.'),
    [
      b('Conjugate faire accurately across all six pronouns (including vous faites / ils font)', 'Conjuguer faire à toutes les personnes (y compris vous faites / ils font)'),
      b('Combine faire de with masculine, feminine, and vowel-initial hobbies', 'Accorder faire du, faire de la et faire de l’ selon le loisir'),
      b('Switch du / de la to bare de after a negation (je ne fais pas de sport)', 'Passer à de seul après une négation (je ne fais pas de sport)'),
    ],
    13,
    [
      card(
        b('Activities with faire de', 'Les activités avec faire de'),
        b(
          'Use **faire de** for most individual sports and hobbies! Contract **de** to match the noun: **faire du vélo** (m.), **faire de la natation** (f.), **faire de l’escalade** (vowel/h), **faire des photos** (pl.). In a negative sentence, all of them shrink to bare **de**: **Je ne fais pas de sport.**',
          'La plupart des sports individuels et loisirs utilisent **faire de**. Accordez **de** selon le nom : **faire du vélo** (m.), **faire de la natation** (f.), **faire de l’escalade** (voyelle/h), **faire des photos** (pl.). À la forme négative, tout devient **de** : **Je ne fais pas de sport.**',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Examples', 'Exemples'), b('Meaning', 'Sens')],
            rows: [
              ['faire du (m.)', 'du vélo, du yoga, du sport', b('cycling, yoga, sports', 'vélo, yoga, sport')],
              ['faire de la (f.)', 'de la natation, de la cuisine, de la randonnée', b('swimming, cooking, hiking', 'natation, cuisine, rando')],
              ['faire de l’ (vowel)', 'de l’escalade, de l’équitation', b('climbing, horseback riding', 'escalade, équitation')],
              ['ne… pas de', 'je ne fais pas de vélo / pas de natation', b('I don’t do any…', 'forme négative')],
            ],
          },
          ex: [
            ['Le dimanche matin, nous faisons de la randonnée en forêt.', 'On Sunday mornings, we go hiking in the forest.'],
            ['Tu fais du yoga ? — Non, je ne fais pas de sport en ce moment.', 'Do you do yoga? — No, I’m not doing any sports right now.'],
          ],
        },
      ),
      trap(
        b('Vous faites and ils font—plus pas de!', 'Vous faites, ils font — et pas de !'),
        b(
          'Two quick traps with **faire**: 1) Say **vous faites** and **ils font** (never *vous faisez* or *ils faisent*). 2) In negative sentences, **du / de la** disappears: say **Je ne fais pas de cuisine**, never *Je ne fais pas de la cuisine*.',
          'Deux pièges fréquents avec **faire** : 1) Dites **vous faites** et **ils font** (jamais *vous faisez*). 2) À la négation, **du / de la** disparaissent : dites **Je ne fais pas de cuisine**, jamais *de la cuisine*.',
        ),
      ),
      conj(
        'faire',
        b('present', 'présent'),
        [
          ['je', 'fais'],
          ['tu', 'fais'],
          ['il / elle', 'fait'],
          ['nous', 'faisons'],
          ['vous', 'faites'],
          ['ils / elles', 'font'],
        ],
        {
          given: [0],
          explain: b('Notice vous faites and ils/elles font—the two key irregular endings.', 'Retenez bien vous faites et ils/elles font, deux formes très irrégulières.'),
        },
      ),
      flash(
        b('Popular faire de hobbies', 'Loisirs avec faire de'),
        [
          ['faire du vélo', b('to go cycling', 'rouler à vélo pour le loisir')],
          ['faire de la natation', b('to go swimming', 'nager à la piscine ou à la mer')],
          ['faire de la randonnée', b('to go hiking', 'marcher en nature ou en montagne')],
          ['faire de la cuisine', b('to cook (as a hobby)', 'préparer de bons plats')],
          ['faire de la photo', b('to do photography', 'prendre des photos')],
        ],
      ),
      mc(
        P.form,
        [
          'faites',
          'faisez',
          'faisons',
          'font',
        ],
        {
          fr: 'Vous ___ souvent du sport le week-end ?',
          explain: b('With vous, faire is always vous faites.', 'Avec vous, le verbe faire donne toujours vous faites.'),
        },
      ),
      mc(
        P.best,
        [
          'de natation',
          'de la natation',
          'du natation',
          'à la natation',
        ],
        {
          fr: 'En hiver, je ne fais pas ___ parce que l’eau est trop froide.',
          explain: b('After ne… pas, de la shrinks to bare de: pas de natation.', 'Après ne… pas, de la devient simple de : pas de natation.'),
        },
      ),
      gap(
        P.complete,
        'Le samedi, Paul fait ___ vélo, ses sœurs ___ de la randonnée et moi, je ne fais pas ___ sport.',
        [['du'], ['font'], ['de']],
        {
          choices: [
            ['du', 'de la', 'de'],
            ['font', 'faites', 'faisons'],
            ['de', 'du', 'des'],
          ],
          tr: 'On Saturdays, Paul goes cycling, his sisters go hiking, and I don’t do any sport.',
          explain: b('vélo (m.) takes du; ses sœurs (elles) takes font; negation takes bare de.', 'vélo (m.) → du ; ses sœurs (elles) → font ; négation → de.'),
        },
      ),
      ord(
        P.order,
        'Le samedi matin, je fais du vélo au parc.',
        {
          tr: 'On Saturday morning, I go cycling in the park.',
          extra: ['joue'],
          explain: b('Le samedi matin + je fais du vélo + au parc.', 'Le samedi matin + je fais du vélo + au parc.'),
        },
      ),
    ],
    [
      b('Use faire du (m.), faire de la (f.), faire de l’ (vowel) for individual sports and hobbies.', 'Employez faire du (m.), faire de la (f.) et faire de l’ (voyelle) pour sports et loisirs.'),
      b('Negative form always uses bare de: Je ne fais pas de vélo / de natation.', 'À la forme négative, utilisez toujours de seul : Je ne fais pas de vélo.'),
      b('Irregular faire forms: vous faites, ils font.', 'Formes irrégulières clés : vous faites, ils font.'),
    ],
    [
      ['faire du vélo', b('to go cycling', 'faire de la bicyclette')],
      ['faire de la natation', b('to go swimming', 'nager comme sport')],
      ['faire de la randonnée', b('to go hiking', 'marcher en pleine nature')],
      ['faire de la cuisine', b('to cook', 'cuisiner par plaisir')],
      ['faire du yoga', b('to do yoga', 'pratiquer le yoga')],
    ],
  ),

  lesson(
    C,
    2,
    ['music-and-games-jouer', 'musique-et-jeux-avec-jouer'],
    b('Games & music: jouer à vs. jouer de', 'Jeux et musique : jouer à ou jouer de'),
    b('Separate games and team sports (jouer à) from musical instruments (jouer de) with zero mix-ups.', 'Distinguer sans hésiter les jeux et sports collectifs (jouer à) des instruments (jouer de).'),
    [
      b('Use jouer au / à la / aux for team sports, board games, and video games', 'Employer jouer au / à la / aux pour sports, jeux de société et jeux vidéo'),
      b('Use jouer du / de la / de l’ for musical instruments', 'Employer jouer du / de la / de l’ pour les instruments de musique'),
      b('Keep articles intact in negatives with jouer à, but drop to de with jouer de', 'Garder l’article avec jouer à au négatif, mais passer à de avec jouer de'),
    ],
    13,
    [
      card(
        b('One verb, two prepositions: jouer à vs. jouer de', 'Jouer à (jeux) ou jouer de (musique) ?'),
        b(
          'In French, **jouer** changes its preposition completely depending on what you play! For **games and sports**, use **jouer à** (**jouer au tennis**, **jouer à la pétanque**, **jouer aux échecs**, **jouer aux jeux vidéo**). For **musical instruments**, use **jouer de** (**jouer du piano**, **jouer de la guitare**, **jouer de l’accordéon**).',
          'En français, **jouer** change de préposition selon l’activité ! Pour un **jeu ou un sport**, utilisez **jouer à** (**jouer au tennis**, **jouer à la pétanque**, **jouer aux échecs**, **jouer aux jeux vidéo**). Pour un **instrument de musique**, utilisez **jouer de** (**jouer du piano**, **jouer de la guitare**, **jouer de l’accordéon**).',
        ),
        {
          table: {
            head: [b('Category', 'Catégorie'), b('Preposition', 'Préposition'), b('Examples', 'Exemples')],
            rows: [
              [b('Sports & games', 'Sports et jeux'), 'jouer à (au / à la / aux)', 'au foot, au tennis, aux cartes, aux échecs'],
              [b('Instruments', 'Instruments'), 'jouer de (du / de la / de l’)', 'du piano, de la guitare, du violon, de la batterie'],
            ],
          },
          ex: [
            ['Le soir, je joue de la guitare et le dimanche je joue au tennis.', 'In the evening I play guitar and on Sundays I play tennis.'],
            ['Mes parents adorent jouer aux cartes après le dîner.', 'My parents love playing cards after dinner.'],
          ],
        },
      ),
      trap(
        b('Don’t drop the preposition—and watch negatives!', 'Ne supprimez pas à / de !'),
        b(
          'Never say *Je joue piano* or *Je joue tennis*. French always needs **du** or **au**! In negative sentences, **jouer de** changes to bare **de** (**Je ne joue pas de piano**), whereas **jouer à** keeps **au / aux** (**Je ne joue pas au foot**).',
          'Ne dites jamais *Je joue piano* ni *Je joue tennis* : la préposition est obligatoire ! À la négation, **jouer de** devient **pas de** (**Je ne joue pas de piano**), mais **jouer à** garde **au / aux** (**Je ne joue pas au foot**).',
        ),
      ),
      sort(
        b('Sort into jouer à (games/sports) or jouer de (instruments).', 'Classez : jouer à (jeux/sports) ou jouer de (instruments).'),
        [b('jouer à (au / aux)', 'jouer à (au / aux)'), b('jouer de (du / de la)', 'jouer de (du / de la)')],
        [
          ['tennis', 0],
          ['piano', 1],
          ['échecs', 0],
          ['guitare', 1],
          ['cartes', 0],
          ['violon', 1],
        ],
      ),
      flash(
        b('Games & instruments', 'Jeux et instruments'),
        [
          ['jouer au tennis', b('to play tennis', 'sport de raquette')],
          ['jouer aux cartes', b('to play cards', 'jeu de société avec des cartes')],
          ['jouer aux échecs', b('to play chess', 'jeu de stratégie sur échiquier')],
          ['jouer du piano', b('to play the piano', 'instrument à clavier')],
          ['jouer de la guitare', b('to play the guitar', 'instrument à cordes')],
        ],
      ),
      mc(
        P.best,
        [
          'de la guitare',
          'à la guitare',
          'la guitare',
          'du guitare',
        ],
        {
          fr: 'Ma sœur joue très bien ___ depuis deux ans.',
          explain: b('guitare is a feminine musical instrument -> jouer de la guitare.', 'guitare est un instrument féminin : on dit jouer de la guitare.'),
        },
      ),
      pairs(
        P.match,
        [
          ['jouer au football', b('to play football / soccer', 'sport collectif avec ballon')],
          ['jouer aux jeux vidéo', b('to play video games', 'jeux sur console ou ordinateur')],
          ['jouer du violon', b('to play the violin', 'instrument à archet')],
          ['jouer de la batterie', b('to play the drums', 'instrument de percussion')],
          ['jouer aux échecs', b('to play chess', 'jeu de plateau avec roi et dame')],
        ],
      ),
      gap(
        P.complete,
        'Mon fils joue ___ échecs avec son grand-père et il joue ___ piano le mercredi.',
        [['aux'], ['du']],
        {
          choices: [
            ['aux', 'des', 'les'],
            ['du', 'au', 'de la'],
          ],
          tr: 'My son plays chess with his grandfather and plays the piano on Wednesdays.',
          explain: b('échecs is plural game -> jouer aux échecs; piano is masc. instrument -> jouer du piano.', 'échecs (jeu pluriel) → aux ; piano (instrument masc.) → du.'),
        },
      ),
      ord(
        P.order,
        'Mon frère joue au tennis et joue du piano.',
        {
          tr: 'My brother plays tennis and plays the piano.',
          extra: ['fait'],
          explain: b('Sport uses au (joue au tennis); instrument uses du (joue du piano).', 'Sport → joue au tennis ; instrument → joue du piano.'),
        },
      ),
    ],
    [
      b('Games & team sports take jouer à: au tennis, à la pétanque, aux cartes, aux échecs.', 'Jeux et sports collectifs prennent jouer à : au tennis, à la pétanque, aux cartes, aux échecs.'),
      b('Musical instruments take jouer de: du piano, de la guitare, de l’accordéon.', 'Les instruments de musique prennent jouer de : du piano, de la guitare, de l’accordéon.'),
      b('In negatives: Je ne joue pas au tennis (keep au) vs Je ne joue pas de piano (drop to de).', 'Au négatif : Je ne joue pas au tennis, mais Je ne joue pas de piano.'),
    ],
    [
      ['jouer au tennis', b('to play tennis', 'sport de raquette')],
      ['jouer aux cartes', b('to play cards', 'jeu de cartes')],
      ['jouer aux échecs', b('to play chess', 'jeu de plateau')],
      ['jouer du piano', b('to play the piano', 'instrument à touches')],
      ['jouer de la guitare', b('to play the guitar', 'instrument à cordes')],
    ],
  ),

  lesson(
    C,
    3,
    ['free-time-and-preferences', 'temps-libre-et-preferences'],
    b('Likes, preferences & weekend plans', 'Goûts, préférences et temps libre'),
    b('Say what you love, like, prefer, or dislike doing and chat naturally about weekend free time.', 'Exprimer ce qu’on adore, aime bien, préfère ou déteste et parler de son week-end.'),
    [
      b('Scale your tastes with adorer, aimer beaucoup, aimer bien, ne pas aimer, and détester', 'Nuancer ses goûts avec adorer, aimer beaucoup, aimer bien, ne pas aimer et détester'),
      b('Always use definite articles (le, la, l’, les) after verbs of preference', 'Employer toujours le, la, l’, les après les verbes de goût'),
      b('Write a friendly paragraph about your hobbies and weekend routine', 'Écrire un court texte sur ses loisirs et son week-end'),
    ],
    13,
    [
      card(
        b('Expressing tastes & free-time routines', 'Exprimer ses goûts et son temps libre'),
        b(
          'Rate your hobbies on a clear scale: **j’adore** (I love), **j’aime beaucoup** (I really like), **j’aime bien** (I quite like), **je n’aime pas** (I don’t like), **je déteste** (I hate). Follow these verbs with an **infinitive** (**J’adore lire**) or a noun with **le, la, l’, les** (**J’aime la musique**, **Je préfère le cinéma**)—even in negatives (**Je n’aime pas le sport**)!',
          'Nuancez vos goûts : **j’adore**, **j’aime beaucoup**, **j’aime bien**, **je n’aime pas**, **je déteste**. Faites suivre d’un **infinitif** (**J’adore lire**) ou d’un nom avec **le, la, l’, les** (**J’aime la musique**, **Je préfère le cinéma**), même à la forme négative (**Je n’aime pas le sport**) !',
        ),
        {
          ex: [
            ['Le week-end, j’adore lire un roman ou aller au cinéma.', 'On weekends, I love reading a novel or going to the cinema.'],
            ['J’aime bien la peinture, mais je préfère la photographie.', 'I quite like painting, but I prefer photography.'],
          ],
        },
      ),
      tip(
        b('Definite articles stay with aimer / détester!', 'Le, la, l’, les restent avec aimer / détester !'),
        b(
          'Unlike **faire** (*Je ne fais pas de sport*), verbs of preference (**aimer, adorer, préférer, détester**) ALWAYS keep **le, la, l’, les**—even in the negative! Say **Je n’aime pas la pluie**, never *Je n’aime pas de pluie*.',
          'Contrairement à **faire** (*Je ne fais pas de sport*), les verbes de goût (**aimer, adorer, préférer, détester**) gardent TOUJOURS **le, la, l’, les**, même à la négation ! Dites **Je n’aime pas la pluie**, jamais *de pluie*.',
        ),
      ),
      mc(
        P.best,
        [
          'le jazz',
          'du jazz',
          'de jazz',
          'au jazz',
        ],
        {
          fr: 'Vous écoutez souvent de la musique ? — Oui, j’adore ___ !',
          explain: b('adorer always takes definite articles (le, la, l’, les): j’adore le jazz.', 'adorer prend toujours l’article défini : j’adore le jazz.'),
        },
      ),
      pairs(
        P.match,
        [
          ['pendant mon temps libre', b('in my free time', 'quand je ne travaille pas')],
          ['la lecture', b('reading', 'le plaisir de lire des livres')],
          ['aller au cinéma', b('to go to the cinema', 'voir un film en salle')],
          ['écouter de la musique', b('to listen to music', 'mettre ses chansons préférées')],
          ['se détendre', b('to relax', 'se reposer tranquillement')],
        ],
      ),
      dlg(
        b('Coffee break chat about hobbies', 'Discussion de pause café sur les loisirs'),
        b('Maya asks Luc what he likes doing after work and on weekends.', 'Maya demande à Luc ce qu’il aime faire après le travail et le week-end.'),
        [['Maya', 'f'], ['Luc', 'm']],
        [
          [0, 'Qu’est-ce que tu aimes faire pendant ton temps libre, Luc ?', 'What do you like doing in your free time, Luc?'],
          [1, {
            options: [
              'J’adore la musique : je joue de la guitare presque tous les soirs.',
              'Je fais de la guitare aux cartes tous les soirs.',
              'Je préfère de guitare le lundi.',
            ],
            explain: b('Use J’adore la musique and je joue de la guitare.', 'On dit J’adore la musique et je joue de la guitare.'),
          }],
          [0, 'Génial ! Et le week-end, tu fais aussi du sport ?', 'Awesome! And on weekends, do you also do sports?'],
          [1, {
            options: [
              'Oui, je fais de la natation le samedi et je joue au tennis avec un ami.',
              'Non, je ne fais pas du sport, je joue au violon.',
              'Oui, je joue à la natation au cinéma.',
            ],
            explain: b('Swimming uses faire de la natation; tennis uses jouer au tennis.', 'Natation → faire de la natation ; tennis → jouer au tennis.'),
          }],
          [0, 'Quel programme actif ! Moi, le dimanche, je préfère surtout lire et me détendre.', 'What an active schedule! On Sundays, I mostly prefer reading and relaxing.'],
        ],
      ),
      gap(
        P.complete,
        'Pendant mon ___ libre, j’aime ___ des podcasts, mais je n’aime pas ___ jeux vidéo.',
        [['temps'], ['écouter'], ['les']],
        {
          choices: [
            ['temps', 'heure', 'loisir'],
            ['écouter', 'jouer', 'faire'],
            ['les', 'des', 'de'],
          ],
          tr: 'In my free time, I like listening to podcasts, but I don’t like video games.',
          explain: b('temps libre = free time; écouter des podcasts; aimer takes definite article les even in negative.', 'temps libre, écouter des podcasts, et aimer garde les même au négatif.'),
        },
      ),
      ord(
        P.order,
        'J’adore la musique mais je préfère le cinéma.',
        {
          tr: 'I love music but I prefer the cinema.',
          extra: ['déteste'],
          explain: b('J’adore la musique + mais + je préfère le cinéma.', 'J’adore la musique + mais + je préfère le cinéma.'),
        },
      ),
      write(
        b('Share your favourite hobbies', 'Parlez de vos loisirs préférés'),
        b('Write 3 sentences (20–45 words) about your free time: include one hobby with faire de, one sport/game or instrument with jouer à / de, and one thing you love or prefer.', 'Écrivez 3 phrases (20–45 mots) sur votre temps libre : incluez un loisir avec faire de, un sport/jeu ou instrument avec jouer à / de, et ce que vous adorez ou préférez.'),
        20,
        45,
        [
          b('Use faire de (du / de la / de l’)', 'Utiliser faire de (du / de la / de l’)'),
          b('Use jouer à or jouer de accurately', 'Employer correctement jouer à ou jouer de'),
          b('Express a taste with adorer, aimer, or préférer + definite article or infinitive', 'Exprimer un goût avec adorer, aimer ou préférer'),
        ],
        'Pendant mon temps libre, j’adore faire de la natation et jouer au tennis avec mes amis. Le soir, je joue un peu de guitare pour me détendre. Le week-end, je préfère lire un roman ou aller au cinéma.',
        { phrases: ['Pendant mon temps libre,', 'faire de', 'jouer au', 'jouer de', 'je préfère'] },
      ),
    ],
    [
      b('Scale of tastes: j’adore > j’aime beaucoup > j’aime bien > je n’aime pas > je déteste.', 'Échelle des goûts : j’adore > j’aime beaucoup > j’aime bien > je n’aime pas > je déteste.'),
      b('Keep le, la, l’, les after preference verbs, even in the negative (Je n’aime pas la télé).', 'Gardez le, la, l’, les après les verbes de goût, même au négatif.'),
      b('Combine time anchors like pendant mon temps libre, le soir, and le week-end.', 'Situez vos activités : pendant mon temps libre, le soir, le week-end.'),
    ],
    [
      ['pendant mon temps libre', b('in my free time', 'quand on est disponible')],
      ['se détendre', b('to relax', 'prendre un moment calme')],
      ['j’aime bien', b('I quite like', 'appréciation positive modérée')],
      ['je préfère', b('I prefer', 'j’aime mieux')],
      ['la lecture', b('reading', 'le fait de lire')],
    ],
  ),
];

export default lessons;

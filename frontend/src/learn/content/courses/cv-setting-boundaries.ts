import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Saying no in French does not require coldness or endless excuses. Learn how to turn down extra work, unwanted invitations and favours calmly, protect your time and offer realistic alternatives without hurting feelings.',
    'Dire non en français ne demande ni froideur ni excuses interminables. Apprenez à refuser une surcharge de travail, une invitation ou un service avec calme, à poser vos limites et à proposer des alternatives sans blesser votre interlocuteur.',
  ),
  outcomes: [
    b('Soften a refusal warmly before stating your boundary', 'Adoucir un refus avant d’énoncer sa limite'),
    b('Decline extra work calmly using the conditional and clear limits', 'Refuser du travail supplémentaire avec calme et conditionnel'),
    b('Turn down social invitations without vague false promises', 'Décliner une invitation sans fausses promesses'),
    b('Hold firm politely when someone insists', 'Rester ferme avec tact si l’on insiste'),
  ],
};

const C = 'cv-setting-boundaries';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-boundaries-soft-no', 'cv-limites-refus-doux'],
    b('Softening a refusal without guilt', 'Adoucir un refus sans culpabiliser'),
    b('Acknowledge the person first, then state a clear and respectful no.', 'Remercier ou reconnaître l’intention d’abord, puis poser un refus clair et respectueux.'),
    [
      b('Open with warm appreciation before refusing', 'Valoriser la proposition avant de refuser'),
      b('Be direct yet gentle with Je préfère être honnête', 'Être franc avec tact grâce à Je préfère être honnête'),
      b('Distinguish a firm boundary from bluntness', 'Distinguer fermeté polie et sécheresse'),
    ],
    13,
    [
      card(
        b('The three-step polite refusal', 'Le refus poli en trois temps'),
        b(
          'A blunt *Non, impossible* feels harsh, while a vague *On verra* creates false hope. In natural French, follow three beats: **1) Acknowledge** (*C’est vraiment gentil de penser à moi*), **2) State the limit** (*mais ça ne va pas être possible pour moi*), **3) Leave goodwill intact** (*merci de comprendre*).',
          'Un *Non, impossible* sec braque, tandis qu’un *On verra* flou crée de faux espoirs. En français naturel, suivez trois temps : **1) Remercier** (*C’est vraiment gentil de penser à moi*), **2) Poser la limite** (*mais ça ne va pas être possible pour moi*), **3) Garder le lien** (*merci de ta compréhension*).',
        ),
        {
          table: {
            head: [b('Step', 'Étape'), b('Natural phrase', 'Formule naturelle'), b('Effect', 'Effet')],
            rows: [
              [b('Warm opening', 'Accueil'), 'C’est gentil de me le proposer, mais…', b('Shows goodwill', 'Montre sa bienveillance')],
              [b('Regret', 'Regret poli'), 'Ça aurait été avec plaisir, malheureusement…', b('Keeps tone warm', 'Reste chaleureux')],
              [b('Honesty', 'Franchise'), 'Je préfère être franc avec toi…', b('Avoids vague excuses', 'Évite le flou')],
              [b('Clear limit', 'Limite nette'), 'Pour être honnête, je ne peux pas m’engager.', b('Closes clearly', 'Tranche proprement')],
            ],
          },
          ex: [
            ['C’est super gentil de penser à moi, mais je dois vraiment décliner cette fois.', 'It’s really kind of you to think of me, but I really have to decline this time.'],
            ['Je préfère être honnête avec toi : je n’aurai pas l’énergie ce week-end.', 'I’d rather be honest with you: I won’t have the energy this weekend.'],
          ],
        },
      ),
      tip(
        b('Drop the endless justifications', 'Évitez de trop vous justifier'),
        b(
          'Giving five detailed excuses invites negotiation (*« Oh, mais si on décale d’une heure ? »*). A short, calm boundary—**Je ne suis pas disponible ce soir** or **Ça ne colle pas avec mon emploi du temps**—is harder to argue with and far more respectful.',
          'Accumuler cinq excuses invite à négocier (*« Oh, et si on décalait d’une heure ? »*). Une limite courte et posée — **Je ne suis pas disponible ce soir** ou **Ça ne colle pas avec mon emploi du temps** — reste à la fois plus simple et plus respectueuse.',
        ),
      ),
      flash(
        b('Core boundary openers', 'Formules clés pour dire non'),
        [
          ['C’est gentil de penser à moi, mais…', b('It’s kind of you to think of me, but…', 'Ouvre avec chaleur')],
          ['Ça aurait été avec plaisir, mais…', b('I would have loved to, but…', 'Exprime un regret sincère')],
          ['Je préfère être honnête avec toi…', b('I’d rather be honest with you…', 'Pose une parole franche')],
          ['Je ne peux pas m’engager là-dessus.', b('I can’t commit to that.', 'Refus net sans agressivité')],
          ['Ne le prends pas mal, surtout.', b('Please don’t take it the wrong way.', 'Protège la relation')],
        ],
      ),
      mc(
        P.best,
        [
          'C’est vraiment gentil de me le demander, mais je préfère être honnête : je ne pourrai pas m’en occuper.',
          'Non, c’est hors de question, débrouille-toi.',
          'Oui, enfin peut-être, on verra mardi prochain peut-être.',
          'Je suis trop occupé pour te répondre maintenant.',
        ],
        {
          fr: 'Un ami vous demande un gros service que vous ne pouvez pas rendre :',
          explain: b('Acknowledge the request warmly, then state a clear, honest boundary without leaving false hope.', 'On accueille la demande avec tact avant de poser une limite claire et sans ambiguïté.'),
        },
      ),
      sort(
        b('Sort into Tactful boundary or Blunt / vague reply.', 'Classez : limite posée avec tact ou réponse sèche / floue.'),
        [b('Tactful boundary', 'Limite avec tact'), b('Blunt or vague', 'Sèche ou floue')],
        [
          ['Ça aurait été avec plaisir, mais je ne suis pas libre.', 0],
          ['Pas le temps, désolé.', 1],
          ['Je préfère être franc : je ne peux pas m’engager.', 0],
          ['On verra bien, je te dirai peut-être plus tard.', 1],
          ['C’est gentil, mais ça ne va pas être possible pour moi.', 0],
          ['C’est ton problème, pas le mien.', 1],
        ],
      ),
      gap(
        P.completeText,
        'C’est vraiment ___ de penser à moi ! Je ___ être honnête avec toi : ça ne va pas être ___ pour moi cette semaine.',
        [['gentil'], ['préfère'], ['possible']],
        {
          choices: [
            ['gentil', 'impossible', 'méchant'],
            ['préfère', 'refuse', 'crains'],
            ['possible', 'gentil', 'sûr'],
          ],
          explain: b('Warm opening (gentil), honest framing (préfère), clear refusal (pas être possible).', 'Accueil chaleureux (gentil), franchise (préfère), refus clair (pas possible).'),
        },
      ),
      ord(
        P.order,
        'Ça aurait été avec plaisir, mais je ne suis pas disponible.',
        {
          tr: 'It would have been a pleasure, but I am not available.',
          extra: ['toujours'],
          explain: b('Past conditional softens the refusal before stating unavailability.', 'Le conditionnel passé adoucit le refus avant d’énoncer l’indisponibilité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['décliner une invitation', b('to decline an invitation', 'refuser poliment une sortie')],
          ['poser ses limites', b('to set one’s boundaries', 'fixer ce qu’on accepte ou non')],
          ['s’engager', b('to commit', 'promettre de faire quelque chose')],
          ['sans rancune', b('no hard feelings', 'sans garder de ressentiment')],
          ['ne pas le prendre mal', b('not to take it badly', 'ne pas se vexer')],
        ],
      ),
    ],
    [
      b('Follow the three beats: appreciate → state the limit → keep goodwill.', 'Suivre les trois temps : remercier → poser la limite → préserver le lien.'),
      b('Stay clear rather than vague (*Je ne peux pas* beats *On verra*).', 'Préférer la clarté au flou (*Je ne peux pas* vaut mieux que *On verra*).'),
      b('Keep excuses short so you don’t invite bargaining.', 'Limiter les justifications pour ne pas ouvrir de négociation.'),
    ],
    [
      ['décliner', b('to turn down politely', 'refuser avec tact')],
      ['s’engager', b('to commit oneself', 'promettre sa participation')],
      ['poser ses limites', b('to set boundaries', 'indiquer clairement son cadre')],
      ['être franc / franche', b('to be candid / upfront', 'parler avec honnêteté')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-boundaries-workload', 'cv-limites-charge-travail'],
    b('Declining extra work & favours calmly', 'Refuser une surcharge ou un service avec calme'),
    b('Protect your bandwidth at work or in shared projects using conditional structures and constructive options.', 'Protéger son temps au travail ou en projet grâce au conditionnel et à des solutions réalistes.'),
    [
      b('Explain workload limits without sounding defensive', 'Expliquer sa charge sans ton défensif'),
      b('Conjugate pouvoir in the conditionnel présent for diplomatic options', 'Conjuguer pouvoir au conditionnel présent pour nuancer'),
      b('Offer a smaller alternative only when genuinely workable', 'Proposer une alternative réaliste si c’est tenable'),
    ],
    13,
    [
      card(
        b('Saying no to extra tasks with poise', 'Dire non à une tâche en plus sans tension'),
        b(
          'At work or in a club, frame your no around quality rather than refusal: **Je suis déjà un peu sous l’eau cette semaine.** · **Si j’accepte en plus, je risque de bâcler mon travail.** Then pivot if appropriate: **En revanche, je pourrais regarder ça lundi.**',
          'Au bureau ou en association, appuyez votre refus sur la qualité : **Je suis déjà un peu sous l’eau cette semaine.** · **Si j’accepte en plus, je risque de bâcler ce que j’ai en cours.** Puis ouvrez si possible : **En revanche, je pourrais m’en occuper lundi.**',
        ),
        {
          ex: [
            ['Pour être honnête, mon planning est déjà plein jusqu’à jeudi.', 'To be honest, my schedule is already full until Thursday.'],
            ['Je ne peux pas tout prendre, mais je pourrais relire la conclusion demain.', 'I can’t take all of it on, but I could proofread the conclusion tomorrow.'],
          ],
        },
      ),
      trap(
        b('Watch out for « Oui, si tu veux… »', 'Méfiez-vous du « Oui, si tu veux… »'),
        b(
          'Saying **Oui, bon, si tu veux…** out of guilt signals resentment and harms trust. If you cannot do something properly, say **Je préfère te dire non tout de suite plutôt que de te laisser tomber au dernier moment.**',
          'Céder par gêne avec **Oui, bon, si tu veux…** crée du ressentiment. Si vous ne pouvez pas assurer correctement, dites plutôt : **Je préfère te dire non tout de suite plutôt que de te laisser tomber au dernier moment.**',
        ),
      ),
      flash(
        b('Workload & favour boundaries', 'Limites de charge et de services'),
        [
          ['être sous l’eau', b('to be swamped / snowed under', 'avoir trop de travail')],
          ['bâcler', b('to rush / botch', 'faire vite et mal')],
          ['laisser tomber quelqu’un', b('to let someone down', 'manquer à sa parole')],
          ['En revanche, je pourrais…', b('On the other hand, I could…', 'propose une option partielle')],
          ['avoir les mains prises', b('to have one’s hands full', 'être déjà très occupé')],
        ],
      ),
      conj(
        'pouvoir',
        b('conditionnel présent', 'conditionnel présent'),
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the double r (pourr-) across all persons in the conditional of pouvoir.', 'Notez les deux r (pourr-) à toutes les personnes au conditionnel de pouvoir.'),
        },
      ),
      mc(
        P.best,
        [
          'Je suis déjà sous l’eau aujourd’hui : si j’accepte, je risque de bâcler mes autres dossiers. En revanche, je pourrais t’aider vendredi matin.',
          'Non, j’ai fini ma journée, débrouille-toi avec tes dossiers.',
          'Bon, d’accord, je vais travailler jusqu’à minuit même si ça m’énerve.',
          'Tu exagères toujours de me demander ça à la dernière minute.',
        ],
        {
          fr: 'Un collègue vous demande de relire un rapport de trente pages pour ce soir :',
          explain: b('Explain the capacity constraint around quality and offer a realistic slot if available.', 'On justifie par la qualité du travail et on propose un créneau réaliste.'),
        },
      ),
      gap(
        P.completeText,
        'Je suis vraiment ___ l’eau cette semaine. Si je prends ce dossier en plus, je vais tout ___. En revanche, je ___ le relire lundi.',
        [['sous'], ['bâcler'], ['pourrais']],
        {
          choices: [
            ['sous', 'sur', 'dans'],
            ['bâcler', 'réussir', 'finir'],
            ['pourrais', 'peux', 'pouvais'],
          ],
          explain: b('être sous l’eau (swamped), bâcler (botch), conditional pourrais for a tentative offer.', 'être sous l’eau, bâcler et le conditionnel pourrais pour une proposition mesurée.'),
        },
      ),
      ord(
        P.order,
        'Je préfère te dire non plutôt que de te laisser tomber.',
        {
          tr: 'I’d rather tell you no than let you down.',
          extra: ['oui'],
          explain: b('préfère … plutôt que de … frames honesty as reliability.', 'préfère … plutôt que de … présente le refus comme une preuve de sérieux.'),
        },
      ),
      dlg(
        b('An urgent extra request', 'Une demande urgente en plus'),
        b('Thomas asks Camille to cover his afternoon workshop.', 'Thomas demande à Camille de le remplacer pour un atelier cet après-midi.'),
        [['Thomas', 'm'], ['Camille', 'f']],
        [
          [0, 'Camille, j’ai un gros imprévu : tu pourrais animer mon atelier de quinze heures à ma place ?', 'Camille, something urgent came up: could you run my 3 p.m. workshop for me?'],
          [1, {
            options: [
              'Aïe, j’aurais vraiment aimé te dépanner, mais j’ai deux rendez-vous clients à la même heure.',
              'Non, c’est ton atelier, assume.',
              'Euh, peut-être, je ne sais pas trop…',
            ],
            explain: b('Express empathy first, then state the concrete conflict cleanly.', 'Montrer de l’empathie avant d’énoncer l’empêchement réel.'),
          }],
          [0, 'Oh mince, je comprends. Je suis un peu coincé là…', 'Oh darn, I understand. I’m a bit stuck here…'],
          [1, {
            options: [
              'En revanche, je pourrais t’aider à prévenir le groupe ou voir si Marc est libre.',
              'Oui, c’est vrai que tu es mal organisé.',
              'Bon, j’annule mes clients alors.',
            ],
            explain: b('Offering a small constructive step preserves solidarity without sacrificing your boundary.', 'Proposer une aide réaliste garde la solidarité sans céder sur sa limite.'),
          }],
        ],
      ),
    ],
    [
      b('Anchor refusals in quality and real capacity: Je suis sous l’eau / je risque de bâcler.', 'Appuyer son refus sur la qualité et la disponibilité réelle.'),
      b('Use conditional pouvoir (je pourrais…) only for alternatives you can genuinely keep.', 'Employer je pourrais… uniquement pour une piste tenable.'),
      b('Never accept out of guilt just to resent it later.', 'Ne pas dire oui par gêne au risque de le regretter.'),
    ],
    [
      ['être sous l’eau', b('to be swamped', 'être débordé de travail')],
      ['bâcler', b('to do sloppily / rush', 'exécuter sans soin')],
      ['dépanner quelqu’un', b('to help someone out of a jam', 'rendre un service ponctuel')],
      ['laisser tomber', b('to let down', 'abandonner ou décevoir')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-boundaries-invitations', 'cv-limites-invitations'],
    b('Turning down invitations & holding firm', 'Décliner une invitation et rester ferme'),
    b('Decline unwanted social plans smoothly, honour your need to recharge and stay calm if pushed.', 'Refuser une sortie sans froisser, protéger son besoin de repos et tenir bon avec douceur si l’on insiste.'),
    [
      b('Turn down social invites without awkwardness', 'Décliner une sortie avec légèreté'),
      b('Handle friendly insistence calmly (Ne m’en veux pas…)', 'Gérer l’insistance amicale sans se braquer'),
      b('Write a warm, clear refusal message', 'Rédiger un message de refus clair et bienveillant'),
    ],
    13,
    [
      card(
        b('Saying no to plans without guilt', 'Décliner une sortie sans malaise'),
        b(
          'Friends often push kindly (*« Allez, juste un verre ! »*). Stay warm and firm with **Je vais passer mon tour ce soir.** · **J’ai besoin de déconnecter un peu.** · **Ne m’en veux pas, je tiens vraiment à me reposer.** If you want to see them another time, pick an actual moment: **On se rattrape la semaine prochaine ?**',
          'Les amis insistent parfois gentiment (*« Allez, juste un verre ! »*). Restez doux mais ferme : **Je vais passer mon tour ce soir.** · **J’ai besoin de déconnecter un peu.** · **Ne m’en veux pas, je tiens vraiment à me reposer.** Si vous voulez vraiment les revoir, proposez un vrai créneau : **On se rattrape la semaine prochaine ?**',
        ),
        {
          ex: [
            ['Merci de l’invitation, mais je passe mon tour ce soir : je suis vidé.', 'Thanks for the invite, but I’m sitting tonight out: I’m wiped.'],
            ['Ne m’en veux pas, j’ai besoin d’une soirée au calme chez moi.', 'Don’t hold it against me—I need a quiet evening at home.'],
          ],
        },
      ),
      culture(
        b('Why clarity beats polite vagueness in France', 'En France, la clarté vaut mieux que le flou'),
        b(
          'Saying *« Je te tiens au courant »* when you already know you won’t go can frustrate French friends, who generally prefer candid warmth: **« Franchement, je crois que je vais rester tranquille ce soir, mais amusez-vous bien ! »**',
          'Dire *« Je te tiens au courant »* quand vous savez déjà que vous n’irez pas agace souvent en français : on apprécie davantage une franchise souriante comme **« Franchement, je vais rester tranquille ce soir, mais profitez-en bien ! »**',
        ),
      ),
      mc(
        P.best,
        [
          'Ne m’en veux pas, j’ai vraiment besoin de déconnecter ce soir, mais amusez-vous bien et on se rattrape vite !',
          'Oui, bon, j’arrive dans dix minutes même si je suis épuisé.',
          'Vous sortez vraiment trop souvent, laissez-moi tranquille.',
          'Je te dirai peut-être à vingt-trois heures si j’ai envie.',
        ],
        {
          fr: 'Un ami insiste : « Allez, viens juste une petite heure, ça va te changer les idées ! »',
          explain: b('Warmly repeat the boundary (« j’ai besoin de déconnecter »), wish them well and avoid false hope.', 'On maintient la limite avec chaleur tout en souhaitant une bonne soirée.'),
        },
      ),
      pairs(
        P.match,
        [
          ['passer son tour', b('to sit this one out', 'laisser passer son tour')],
          ['déconnecter', b('to unplug / unwind', 'couper avec le rythme habituel')],
          ['Ne m’en veux pas', b('Don’t hold it against me', 'Ne te fâche pas contre moi')],
          ['se rattraper', b('to make up for it later', 'se revoir une prochaine fois')],
          ['être vidé(e)', b('to be drained / exhausted', 'n’avoir plus d’énergie')],
        ],
      ),
      sort(
        b('Sort into Holding firm kindly or Giving in / snapping.', 'Classez : tenir bon avec douceur ou céder / s’énerver.'),
        [b('Holding firm kindly', 'Tenir bon avec tact'), b('Giving in or snapping', 'Céder ou s’énerver')],
        [
          ['Vraiment, je tiens à rester au calme ce soir.', 0],
          ['Bon, puisque tu insistes, j’y vais à contrecœur.', 1],
          ['Ne m’en veux pas, j’ai besoin de recharger les batteries.', 0],
          ['Arrête d’insister, tu es pénible !', 1],
          ['Merci quand même, on se fait un café mardi !', 0],
          ['Laisse tomber, tu ne comprends jamais rien.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Merci beaucoup pour l’invitation ! Je vais ___ mon tour ce soir : je suis ___. Ne m’en ___ pas, on se rattrape la semaine prochaine !',
        [['passer'], ['vidé'], ['veux']],
        {
          choices: [
            ['passer', 'prendre', 'garder'],
            ['vidé', 'ravi', 'libre'],
            ['veux', 'fais', 'dis'],
          ],
          explain: b('passer son tour (sit out), être vidé (drained), ne m’en veux pas (don’t be mad at me).', 'passer son tour, être vidé et l’impératif négatif ne m’en veux pas.'),
        },
      ),
      dlg(
        b('A persistent invitation', 'Une invitation un peu insistante'),
        b('Hugo invites Maya to a noisy birthday dinner right after a heavy week.', 'Hugo invite Maya à un grand dîner d’anniversaire après une grosse semaine.'),
        [['Hugo', 'm'], ['Maya', 'f']],
        [
          [0, 'Tu viens vendredi soir au resto pour fêter mes trente ans ? On sera une bonne vingtaine !', 'Are you coming Friday night to the restaurant for my 30th? There’ll be about twenty of us!'],
          [1, {
            options: [
              'Joyeux anniversaire d’avance ! Par contre, je préfère te prévenir : je suis épuisée et je vais passer mon tour pour le grand dîner.',
              'Vingt personnes ? Quelle horreur, jamais de la vie.',
              'Je vais peut-être venir, ou peut-être pas, on verra.',
            ],
            explain: b('Celebrate the milestone first, then decline clearly without leaving Hugo guessing.', 'Féliciter d’abord avant de refuser clairement sans laisser d’ambiguïté.'),
          }],
          [0, 'Oh dommage ! Allez, passe juste pour le dessert, ça ne te prendra qu’une heure !', 'Oh pity! Come on, just drop by for dessert, it’ll only take an hour!'],
          [1, {
            options: [
              'C’est super gentil d’insister, mais ne m’en veux pas : j’ai vraiment besoin de couper. On fête ça tous les deux autour d’un café samedi ?',
              'Bon, d’accord, mais je vais rester vingt minutes et faire la tête.',
              'Tu ne respectes jamais ma fatigue.',
            ],
            explain: b('Hold the boundary gently (« ne m’en veux pas ») and offer a smaller one-on-one alternative.', 'Maintenir sa limite avec douceur et proposer un moment plus calme en tête-à-tête.'),
          }],
        ],
      ),
      write(
        b('Reply kindly to an unwanted request', 'Répondre avec tact à une demande'),
        b('Write a polite message (60–95 words) to a friend or neighbour who asked you to petsit their dog for an entire busy weekend while you desperately need rest: thank them for trusting you, decline clearly without excessive excuses, hold the boundary warmly, and close on a friendly note.', 'Écrivez un message bienveillant (60–95 mots) à un ami ou voisin qui vous demande de garder son chien tout un week-end chargé alors que vous avez besoin de repos : remerciez pour sa confiance, refusez nettement sans trop vous justifier, posez la limite avec tact et terminez amicalement.'),
        60,
        95,
        [
          b('Open warmly and thank them for asking', 'Accueillir la demande avec chaleur'),
          b('State a clear no without vague promises', 'Poser un refus net sans faux espoirs'),
          b('Reassure the relationship warmly at the end', 'Préserver le lien amical en conclusion'),
        ],
        'Merci beaucoup de penser à moi pour garder Milo ce week-end, ça me touche que tu me fasses confiance ! Je préfère être honnête avec toi : je suis assez épuisée ces jours-ci et j’ai vraiment besoin de souffler chez moi, donc ça ne va pas être possible cette fois. Ne m’en veux pas surtout. J’espère que tu trouveras vite une bonne solution, et on se prend un café la semaine prochaine !',
        { phrases: ['Merci beaucoup de penser à moi…', 'Je préfère être honnête…', 'ça ne va pas être possible…', 'Ne m’en veux pas'] },
      ),
    ],
    [
      b('Use Je vais passer mon tour / J’ai besoin de déconnecter to protect personal time.', 'Employer Je vais passer mon tour / J’ai besoin de déconnecter pour préserver son repos.'),
      b('Stand firm calmly if pushed: Ne m’en veux pas, mais je tiens vraiment à…', 'Tenir bon calmement si l’on insiste : Ne m’en veux pas, mais je tiens vraiment à…'),
      b('Propose an alternative only if you truly want it.', 'Ne proposer une alternative que si elle est sincère.'),
    ],
    [
      ['passer son tour', b('to sit out / pass this time', 'décliner cette occasion')],
      ['déconnecter', b('to unplug and rest', 'couper avec l’agitation')],
      ['ne m’en veux pas', b('don’t be upset with me', 'garde-moi ton amitié')],
      ['se rattraper', b('to catch up later', 'compenser par un autre moment')],
    ],
  ),
];

export default lessons;

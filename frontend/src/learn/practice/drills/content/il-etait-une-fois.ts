// C1 grammar, a story: a tale told in the passé simple, with the imparfait and the plus-que-parfait.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'il-etait-une-fois',
  memo: {
    title: b('The tenses of a written story', 'Les temps du récit écrit'),
    body: b(
      'The **passé simple** belongs to written stories: tales, novels, history. In conversation, il vint becomes il est venu.\n\n**Passé simple**: each action that moves the story on, or a length of time seen as finished (il régna trente ans).\n\n**Imparfait**: the scene, habits, what was already going on (depuis, chaque soir).\n\n**Plus-que-parfait**: what had happened before. After quand or dès que, you may meet the **passé antérieur**: quand il **eut fini**, il partit.\n\nEndings: -er verbs in -a, -èrent. The others in -it, -irent or in -ut, -urent, except venir and tenir (il vint, il tint). Learn the irregular ones: il plut (plaire), il ouvrit, il mit, il dit.',
      'Le **passé simple** appartient au récit écrit : conte, roman, histoire. Dans la conversation, il vint devient il est venu.\n\n**Passé simple** : chaque action qui fait avancer l’histoire, ou une durée vue comme terminée (il régna trente ans).\n\n**Imparfait** : le décor, les habitudes, ce qui était en cours (depuis, chaque soir).\n\n**Plus-que-parfait** : ce qui s’était passé avant. Après quand ou dès que, on trouve aussi le **passé antérieur** : quand il **eut fini**, il partit.\n\nTerminaisons : les verbes en -er font -a, -èrent. Les autres font -it, -irent ou -ut, -urent, sauf venir et tenir (il vint, il tint). Quelques formes à retenir : il plut (plaire), il ouvrit, il mit, il dit.',
    ),
    table: {
      head: [b('Verb', 'Verbe'), 'il, elle', 'ils, elles', b('In conversation', 'À l’oral')],
      rows: [
        ['être', 'fut', 'furent', 'il a été'],
        ['avoir', 'eut', 'eurent', 'il a eu'],
        ['faire', 'fit', 'firent', 'il a fait'],
        ['voir', 'vit', 'virent', 'il a vu'],
        ['vivre', 'vécut', 'vécurent', 'il a vécu'],
        ['venir', 'vint', 'vinrent', 'il est venu'],
        ['prendre', 'prit', 'prirent', 'il a pris'],
        ['se taire', 'se tut', 'se turent', 'il s’est tu'],
      ],
    },
    examples: [
      { fr: 'Il neigeait quand le loup **frappa**.', note: b('The scene in the imparfait, the event in the passé simple.', 'Le décor à l’imparfait, l’événement au passé simple.') },
      { fr: 'Il **avait oublié** la clé : il **revint** sur ses pas.', note: b('He forgot first: plus-que-parfait.', 'L’oubli vient avant : plus-que-parfait.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Before the tale begins: which verb hides behind each passé simple?', 'Avant de commencer le conte : quel verbe se cache derrière chaque passé simple ?'),
      pairs: [
        ['il fut', 'être'],
        ['il eut', 'avoir'],
        ['il vint', 'venir'],
        ['il vit', 'voir'],
        ['il vécut', 'vivre'],
        ['il put', 'pouvoir'],
        ['il se tut', 'se taire'],
      ],
      learn: b('In a tale, **il vit** le dragon means that he saw it (voir). To say that he lived, the passé simple is **il vécut** (vivre).', 'Dans un conte, **il vit** le dragon veut dire qu’il l’a aperçu (voir). Le passé simple de vivre est **il vécut**.'),
    },
    {
      kind: 'cloze', look: 'page', title: b('The kingdom that could not sleep', 'Le royaume sans sommeil'), prompt: b('Here is the first page. Complete it.', 'Voici la première page. Complétez-la.'),
      text: 'Il était une fois un royaume où, depuis sept ans, personne ne ___ plus. Un dragon s’était enroulé autour de la plus haute tour, et il ronflait si fort que les vitres tremblaient. Chaque soir, le roi ___ les moutons. Chaque matin, il en était à dix mille.\n\nUn jour, il ___ un grand coup de poing sur la table.\n\n« La moitié de mon royaume à qui le fera taire ! » ___-t-il.\n\nTrois chevaliers ___ aussitôt les armes. Ils ___ le soir même, pâles, sans épée et sans bottes.\n\nQuant au dragon, il ne ___ même pas réveillé.',
      gaps: [
        { a: 'dormait', o: ['dormait', 'dormit', 'dormira'], why: b('**Depuis** sept ans: it was still going on, so the imparfait.', '**Depuis** sept ans : la situation dure encore, donc l’imparfait.') },
        { a: 'comptait', o: ['comptait', 'compta', 'a compté'], why: b('**Chaque soir**, next to « il en était »: a habit, so the imparfait.', '**Chaque soir**, à côté de « il en était » : une habitude, donc l’imparfait.') },
        { a: 'donna', o: ['donna', 'donnit', 'donnât'], why: b('**Un jour**: one event starts the story. Passé simple of an -er verb, il **donna**. Donnât is a subjunctive.', '**Un jour** : un événement lance l’histoire. Passé simple d’un verbe en -er, il **donna**. Donnât est un subjonctif.') },
        { a: 's’écria', o: ['s’écria', 's’écriait', 's’est écrié'], why: b('One action, at one moment: passé simple, **s’écria**-t-il.', 'Une action, à un moment précis : passé simple, **s’écria**-t-il.') },
        { a: 'prirent', o: ['prirent', 'prenèrent', 'prendirent'], why: b('Prendre: il prit, ils **prirent**. « Prenèrent » and « prendirent » do not exist.', 'Prendre : il prit, ils **prirent**. « Prenèrent » et « prendirent » n’existent pas.') },
        { a: 'revinrent', o: ['revinrent', 'revenèrent', 'revinssent'], why: b('Revenir is built on venir: ils vinrent, ils **revinrent**. Revinssent is a subjunctive.', 'Revenir suit venir : ils vinrent, ils **revinrent**. Revinssent est un subjonctif.') },
        { a: 's’était', o: ['s’était', 'se fut', 's’avait'], why: b('The dragon had slept through the visit, before they came back: plus-que-parfait, with être, il ne **s’était** pas réveillé.', 'Le dragon avait dormi pendant leur visite, avant leur retour : plus-que-parfait, avec être, il ne **s’était** pas réveillé.') },
      ],
      learn: b('**Il était une fois** sets the scene, in the imparfait. Then **un jour**, **un matin** or **soudain** opens the door to the passé simple.', '**Il était une fois** plante le décor, à l’imparfait. Puis **un jour**, **un matin** ou **soudain** ouvre la porte au passé simple.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Other tales, other verbs. Which tense?', 'D’autres contes, d’autres verbes. Quel temps ?'), choices: ['passé simple', 'imparfait'],
      items: [
        { fr: 'Soudain, la porte ___ (s’ouvrir).', a: 0, why: b('**Soudain** announces an event: la porte **s’ouvrit**.', '**Soudain** annonce un événement : la porte **s’ouvrit**.') },
        { fr: 'Il ___ (pleuvoir) depuis trois jours.', a: 1, why: b('**Depuis**: it was still raining, il **pleuvait**.', '**Depuis** : la pluie dure encore, il **pleuvait**.') },
        { fr: 'Il entra, ___ (saluer) la reine et s’assit.', a: 0 },
        { fr: 'Le roi ___ (régner) trente ans, puis il abdiqua.', a: 0, why: b('Thirty years, seen as finished: il **régna**.', 'Trente ans, une durée terminée : il **régna**.') },
        { fr: 'Tous les matins, la reine ___ (boire) du tilleul.', a: 1, why: b('A habit: elle **buvait**.', 'Une habitude : elle **buvait**.') },
        { fr: 'La forêt ___ (être) sombre et le vent soufflait.', a: 1 },
        { fr: 'Minuit sonna, la lune ___ (disparaître) et un loup hurla.', a: 0, why: b('Three events in a row: elle **disparut**.', 'Trois événements à la suite : elle **disparut**.') },
        { fr: 'Elle ___ (dormir) encore quand le coq chanta.', a: 1, why: b('**Encore**: she was in the middle of sleeping, elle **dormait**.', '**Encore** : l’action était en cours, elle **dormait**.') },
        { fr: 'Ils ___ (marcher) sept jours et arrivèrent à la mer.', a: 0, why: b('Seven days, then they arrived: finished, ils **marchèrent**.', 'Sept jours, puis l’arrivée : c’est terminé, ils **marchèrent**.') },
        { fr: 'Autrefois, les dragons ___ (garder) des trésors.', a: 1 },
        { fr: 'Dès qu’il vit l’ogre, il ___ (s’enfuir).', a: 0 },
      ],
      learn: b('Il **pleuvait depuis** trois jours: the rain went on. Il **plut pendant** trois jours: then the rain stopped. The little word chooses the tense.', 'Il **pleuvait depuis** trois jours : la pluie continuait. Il **plut pendant** trois jours : puis la pluie cessa. Le petit mot choisit le temps.'),
    },
    {
      kind: 'cloze', look: 'page', title: b('A tower for a pillow', 'Une tour pour oreiller'), prompt: b('Someone turns up at the castle, with a sewing needle. Go on.', 'Quelqu’un se présente au château, une aiguille à la main. Continuez.'),
      text: 'Alors arriva Ludmila, qui ___ des oreillers dans la vallée. Elle ___ la bête pendant une heure, sans un mot.\n\n« Sire, dit-elle, ce dragon ronfle parce qu’il dort mal. Qui donc lui a donné une tour pour oreiller ? »\n\nLe roi rougit : en sept ans, personne n’y ___ pensé.\n\nQuand Ludmila ___ cousu un oreiller grand comme une maison, vingt hommes le hissèrent en haut de la tour. Le dragon y ___ la tête, bâilla et se tut.\n\nPour la première fois depuis sept ans, le silence se ___.',
      gaps: [
        { a: 'fabriquait', o: ['fabriquait', 'fabriqua', 'fabriquât'], why: b('Her trade, not one action: imparfait, elle **fabriquait** des oreillers.', 'C’est son métier, pas une action isolée : imparfait, elle **fabriquait** des oreillers.') },
        { a: 'observa', o: ['observa', 'observait', 'observât'], why: b('**Pendant une heure**: a finished length of time, so the passé simple.', '**Pendant une heure** : une durée terminée, donc le passé simple.') },
        { a: 'avait', o: ['avait', 'eut', 'avaient'], why: b('During the seven years before this scene: plus-que-parfait. Personne is singular: personne n’y **avait** pensé.', 'Pendant les sept ans qui précèdent la scène : plus-que-parfait. Personne est au singulier : personne n’y **avait** pensé.') },
        { a: 'eut', o: ['eut', 'eût', 'a'], why: b('**Quand** + passé antérieur, just before a passé simple (hissèrent): elle **eut** cousu. Eût is a subjunctive.', '**Quand** + passé antérieur, juste avant un passé simple (hissèrent) : elle **eut** cousu. Eût est un subjonctif.') },
        { a: 'posa', o: ['posa', 'posait', 'posât'], why: b('Three actions in a row: il **posa**, bâilla et se tut.', 'Trois actions qui se suivent : il **posa**, bâilla et se tut.') },
        { a: 'fit', o: ['fit', 'fut', 'fût'], why: b('**Le silence se fit**: a set phrase, with the passé simple of faire.', '**Le silence se fit** : une expression figée, avec le passé simple de faire.') },
      ],
      learn: b('**Eut** or **eût**? The circumflex marks the subjunctive: quand il **eut** fini (when he had finished), bien qu’il **eût** fini (although).', '**Eut** ou **eût** ? L’accent circonflexe marque le subjonctif : quand il **eut** fini, mais bien qu’il **eût** fini.'),
    },
    {
      kind: 'rank', prompt: b('That night, all did not go as planned. Use the tenses to put the events in order.', 'Cette nuit-là, tout ne se passa pas comme prévu. Aidez-vous des temps pour remettre les faits dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Avant la visite de Ludmila, nul n’avait dormi depuis sept ans.', tr: 'Before Ludmila’s visit, no one had slept for seven years.' },
        { fr: 'Ludmila vint, réfléchit, puis cousit un oreiller.', tr: 'Ludmila came, thought it over, then sewed a pillow.' },
        { fr: 'Dès que le dragon y eut posé la tête, le bruit cessa.', tr: 'As soon as the dragon had laid his head on it, the noise stopped.' },
        { fr: 'Le roi, que ce silence avait inquiété, courut à la fenêtre.', tr: 'The king, whom this silence had worried, ran to the window.' },
        { fr: 'Lorsqu’il eut écouté un moment, il fit rappeler Ludmila.', tr: 'When he had listened for a while, he had Ludmila called back.' },
      ],
      why: b('**Avait dormi**, **avait inquiété**, **eut posé**, **eut écouté**: each of these actions was over before the next one, in the passé simple.', '**Avait dormi**, **avait inquiété**, **eut posé**, **eut écouté** : chacune de ces actions était finie avant la suivante, au passé simple.'),
      learn: b('Two pasts for what came just before: il **avait fini** (everywhere), and, in writing, dès qu’il **eut fini**, right before a passé simple.', 'Deux temps pour ce qui précède : il **avait fini** (partout) et, à l’écrit, dès qu’il **eut fini**, juste avant un passé simple.'),
    },
    {
      kind: 'hunt', look: 'page', title: b('The end, by the king’s scribe', 'La fin, par le scribe du roi'), prompt: b('The scribe wrote the last page half asleep. Correct his seven verbs.', 'Le scribe a écrit la dernière page à moitié endormi. Corrigez ses sept verbes.'),
      text: 'Ce silence ne [[plaisa]] à personne. Habitués au vacarme, les gens se retournaient dans leur lit. À minuit, ils [[ouvrèrent]] leurs fenêtres et tendirent l’oreille : rien.\n\nLudmila [[revena]] donc au château.\n\n« Faites-le ronfler de nouveau, [[disa]] le roi, mais tout doucement. »\n\nElle réfléchit, puis elle [[mis]] une seule plume sous la narine du dragon. Un ronron léger, régulier comme la mer, descendit alors de la tour. Tout le royaume s’[[endormi]] aussitôt.\n\nLudmila refusa la moitié du royaume. Elle demanda seulement deux jours de repos par semaine.\n\nEt ils [[vivèrent]] heureux et parfaitement reposés.',
      errors: [
        { o: ['plut', 'plaisit', 'plût'], why: b('Plaire: il **plut**, like pleuvoir. Plût, with a circumflex, is a subjunctive.', 'Plaire : il **plut**, comme pleuvoir. Plût, avec un accent circonflexe, est un subjonctif.') },
        { o: ['ouvrirent', 'ouvrurent', 'ouvrissent'], why: b('Ouvrir: il ouvrit, ils **ouvrirent**. The ending -èrent is for -er verbs.', 'Ouvrir : il ouvrit, ils **ouvrirent**. La terminaison -èrent est celle des verbes en -er.') },
        { o: ['revint', 'revenit', 'revînt'], why: b('Revenir, like venir: elle **revint**.', 'Revenir, comme venir : elle **revint**.') },
        { o: ['dit', 'disit', 'dît'], why: b('Dire: il **dit**, the same form as in the present.', 'Dire : il **dit**, la même forme qu’au présent.') },
        { o: ['mit', 'mettit', 'mît'], why: b('With elle, the passé simple ends in t: elle **mit**. Mis is for je and tu.', 'Avec elle, le passé simple se termine par t : elle **mit**. Mis va avec je et tu.') },
        { o: ['endormit', 'endorma', 'endormît'], why: b('A conjugated verb, not a participle: le royaume s’**endormit**, with a t.', 'C’est un verbe conjugué, pas un participe : le royaume s’**endormit**, avec un t.') },
        { o: ['vécurent', 'vivirent', 'vécussent'], why: b('Vivre: il vécut, ils **vécurent**.', 'Vivre : il vécut, ils **vécurent**.') },
      ],
      learn: b('The endings **-a** and **-èrent** are for -er verbs only: il **chanta**, but il **prit**, il **ouvrit**, il **revint**.', 'Les terminaisons **-a** et **-èrent** sont réservées aux verbes en -er : il **chanta**, mais il **prit**, il **ouvrit**, il **revint**.'),
    },
    {
      kind: 'rewrite', prompt: b('You tell the story to a child, in everyday French. Put the verb in the passé composé.', 'Vous racontez l’histoire à un enfant, en français de tous les jours. Mettez le verbe au passé composé.'),
      rounds: [
        { from: 'Les chevaliers **s’enfuirent**.', start: 'Les chevaliers', answers: ['se sont enfuis'], why: b('S’enfuir takes être, and the participle agrees: ils se sont **enfuis**.', 'S’enfuir se conjugue avec être, et le participe s’accorde : ils se sont **enfuis**.') },
        { from: 'Le dragon ne **répondit** rien.', start: 'Le dragon', answers: ['n’a rien répondu'], why: b('**Rien** stands between the auxiliary and the participle: n’a **rien** répondu.', '**Rien** se place entre l’auxiliaire et le participe : n’a **rien** répondu.') },
        { from: 'Ludmila **vécut** heureuse.', start: 'Ludmila', answers: ['a vécu heureuse'], why: b('Vivre takes avoir: elle a **vécu**.', 'Vivre se conjugue avec avoir : elle a **vécu**.') },
        { from: 'Elle **mourut** très vieille.', start: 'Elle', answers: ['est morte très vieille'], why: b('Mourir takes être, and the participle agrees with elle: elle est **morte**.', 'Mourir se conjugue avec être, et le participe s’accorde avec elle : elle est **morte**.') },
      ],
      learn: b('To tell a tale aloud, only the passé simple changes: il **vint** becomes il **est venu**. The imparfait stays as it is.', 'Pour raconter à voix haute, seul le passé simple change : il **vint** devient il **est venu**. L’imparfait reste tel quel.'),
    },
    {
      kind: 'talk', who: 'Sacha, 8 ans', prompt: b('Sacha has listened to everything, and has questions. Answer.', 'Sacha a tout écouté, et a des questions. Répondez.'),
      scene: b('It is nine in the evening. The dragon is asleep. Sacha is not.', 'Il est neuf heures du soir. Le dragon dort. Pas Sacha.'),
      turns: [
        { them: 'Attends ! « Le dragon se tut »… Il est mort ?' },
        { say: ['Non, il s’est tu : il n’a plus fait de bruit.', 'Oui, il s’est tué : il est tombé de la tour.', 'Non, il s’est tenu : il a gardé la tête droite.'], why: b('**Se tut** comes from **se taire**: il s’est tu. Se tuer gives il se tua.', '**Se tut** vient de **se taire** : il s’est tu. Se tuer donne il se tua.') },
        { them: 'Et « ils vécurent heureux », c’est quel verbe ?' },
        { say: ['C’est vivre : ils ont vécu heureux.', 'C’est voir : ils ont vu des gens heureux.', 'C’est vaincre : ils ont vaincu, heureux.'], why: b('**Ils vécurent** comes from **vivre**. Voir gives ils virent, vaincre gives ils vainquirent.', '**Ils vécurent** vient de **vivre**. Voir donne ils virent, vaincre donne ils vainquirent.') },
        { them: 'Le roi fut content. Il a fui, alors ?' },
        { say: ['Non, « il fut », c’est être : il a été content.', 'Oui, « il fut », c’est fuir : il est parti content.', 'Non, « il fut », c’est faire : il a fait le content.'], why: b('**Il fut** comes from **être**. Fuir gives il fuit, faire gives il fit.', '**Il fut** vient d’**être**. Fuir donne il fuit, faire donne il fit.') },
        { them: 'Toi, tu parles comme ça, au bureau ?' },
        { say: ['Non. Au bureau, je dis : « Nous avons bien travaillé. »', 'Oui. Au bureau, je dis : « Nous travaillâmes bien. »', 'Non. Au bureau, je dis : « Nous eûmes bien travaillé. »'], why: b('In conversation, French uses the **passé composé**. Nous travaillâmes belongs to books.', 'Dans la conversation, on emploie le **passé composé**. Nous travaillâmes appartient aux livres.') },
        { them: 'Encore une histoire, s’il te plaît !' },
        { say: ['Demain. Il était une fois un enfant qui dormait déjà.', 'Demain. Il fut une fois un enfant qui dormait déjà.', 'Demain. Il a été une fois un enfant qui dormait déjà.'], why: b('**Il était une fois**: always the imparfait, the tense that sets the scene.', '**Il était une fois** : toujours l’imparfait, le temps du décor.') },
      ],
      learn: b('One passé simple lives on in everyday French: **Il fut un temps où**… (there was a time when). Il fut un temps où l’on s’écrivait des lettres.', 'Un passé simple reste vivant dans la langue courante : **Il fut un temps où**… Il fut un temps où l’on s’écrivait des lettres.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'C1', fr: 'Le comte ouvrit la lettre, la lut et la ___ au feu.', options: ['jeta', 'jetait', 'jetât', 'jeter'], point: b('Passé simple for a series of actions', 'Le passé simple pour une suite d’actions'), why: b('Three actions in a row: ouvrit, lut, **jeta**.', 'Trois actions qui se suivent : ouvrit, lut, **jeta**.') },
      { task: 'same', level: 'C1', fr: 'À ces mots, l’avocat **se tut**.', options: ['cessa de parler', 'perdit la vie', 'se leva', 'prit la fuite'], point: b('Recognising the passé simple', 'Reconnaître le passé simple'), why: b('**Se tut** is the passé simple of se taire: he stopped talking.', '**Se tut** est le passé simple de se taire : il cessa de parler.') },
      { task: 'gap', level: 'C1', fr: 'Le train ___ depuis une heure lorsque la neige se mit à tomber.', options: ['roulait', 'roula', 'a roulé', 'eut roulé'], point: b('Imparfait with depuis', 'L’imparfait avec depuis'), why: b('**Depuis** une heure: the train was still moving, so the imparfait.', '**Depuis** une heure : le train roulait encore, donc l’imparfait.') },
      { task: 'gap', level: 'C1', fr: 'Dès que l’orateur ___ son discours, la foule se leva.', options: ['eut achevé', 'eût achevé', 'a achevé', 'achevait'], point: b('Passé antérieur after dès que', 'Le passé antérieur après dès que'), why: b('**Dès que** + passé antérieur, just before the passé simple se leva: il **eut** achevé, with no circumflex.', '**Dès que** + passé antérieur, juste avant le passé simple se leva : il **eut** achevé, sans accent circonflexe.') },
      { task: 'error', level: 'C1', fr: '[[Quand la pluie cessa]], [[ils reprenèrent]] [[la route]] [[vers le nord]].', answer: 1, fix: 'ils reprirent', point: b('Forms of the passé simple', 'Les formes du passé simple'), why: b('Reprendre, like prendre: ils **reprirent**.', 'Reprendre, comme prendre : ils **reprirent**.') },
      { task: 'situation', level: 'C1', fr: 'Vous racontez votre week-end à une collègue. Vous dites :', options: ['Nous sommes allés à Bordeaux et il a plu.', 'Nous allâmes à Bordeaux et il plut.', 'Nous allions à Bordeaux et il plut.', 'Nous fûmes allés à Bordeaux et il a plu.'], point: b('Written and spoken past tenses', 'Le passé à l’écrit et à l’oral'), why: b('In conversation, the events are told in the **passé composé**.', 'Dans la conversation, on raconte les événements au **passé composé**.') },
    ],
  },
};

export default drill;

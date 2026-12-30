// Hour VIII: the futur proche.
import type { Sheet } from '../../inside/types';
import { SOON } from './scenes';

const chapter = 'futur-proche';

export const FUTUR_PROCHE: Sheet[] = [
  { id: 'futur-proche', chapter, opens: true, full: true, plate: { line: 'On va la remonter.', en: 'Not done yet. But the key is already in the hand.' }, blocks: [] },
  {
    id: 'futur-proche-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'L’échelle' },
      { k: 'story', text: [
        'Léna referme le vieux livre. « Bon. Cette pendule, on {va la remonter|remonter|to wind up (a clock)}. — Tout de suite ? demande Tom. — Non. D’abord, je {vais écrire|écrire|to write} à mon grand-père. — Et moi, qu’est-ce que je {vais faire|faire|to do} ? — Toi, tu {vas nettoyer|nettoyer|to clean} le cadran. »',
        'Tom prend l’échelle et monte. L’échelle bouge. « Attention, tu {vas tomber|tomber|to fall} ! » crie Léna.',
        'Trop tard : il vient de tomber. « Je n’ai rien, dit Tom. Et je sais ce que tu {vas dire|dire|to say}. — Je ne {vais rien dire|dire|to say}, répond Léna. Je {vais tenir|tenir|to hold} l’échelle. »',
      ] },
      { k: 'english', text: 'Léna closes the old book. “Right. This clock, we are going to wind it.” “Now?” asks Tom. “No. First I am going to write to my grandfather.” “And me, what am I going to do?” “You are going to clean the dial.” Tom takes the ladder and climbs. The ladder moves. “Careful, you are going to fall!” shouts Léna. Too late: he has just fallen. “I’m all right,” says Tom. “And I know what you are going to say.” “I am not going to say anything,” answers Léna. “I am going to hold the ladder.”' },
    ],
  },
  {
    id: 'futur-proche-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'Going to, word for word' },
      { k: 'p', text: 'For once, French and English build the same thing: *aller* in the present, then the infinitive.' },
      { k: 'table', ink: 'next', cols: ['', '', '', ''], rows: [
        ['je', '|vais| partir', 'nous', '|allons| partir'],
        ['tu', '|vas| partir', 'vous', '|allez| partir'],
        ['il, elle, on', '|va| partir', 'ils, elles', '|vont| partir'],
      ] },
      { k: 'p', text: '*Ne* and *pas* go around *aller*. A pronoun stays with the second verb, the one that needs it.' },
      { k: 'lines', ink: 'next', rows: [
        ['Je **ne vais pas dormir**.', 'I am not going to sleep.'],
        ['On **va lui répondre**.', 'We are going to answer her.'],
        ['Tu **vas te lever** ?', 'Are you going to get up?'],
        ['Je **ne vais pas le lui dire**.', 'I am not going to tell him.'],
      ] },
      { k: 'note', text: 'Even with aller itself: « Je vais aller à la poste. » Two goings, and nobody laughs.' },
    ],
  },
  {
    id: 'futur-proche-soon', chapter, blocks: [
      { k: 'head', text: 'You can see it coming' },
      { k: 'p', text: 'Three things are about to happen. Touch a picture: a moment later, they have just happened.' },
      { k: 'view', id: 'about-to', data: SOON },
      { k: 'note', text: 'Aller looks ahead, venir looks behind. Between the two, there is only an instant.' },
    ],
  },
  {
    id: 'futur-proche-uses', chapter, opens: true, blocks: [
      { k: 'head', text: 'When to choose it' },
      { k: 'lines', ink: 'next', label: 'It is about to happen', rows: [
        ['Dépêche-toi, le film **va commencer**.', 'Hurry up, the film is about to start.'],
      ] },
      { k: 'lines', ink: 'next', label: 'It is already decided', rows: [
        ['L’an prochain, on **va déménager**.', 'Next year, we are going to move.'],
        ['Ils **vont se marier** en juin.', 'They are getting married in June.'],
      ] },
      { k: 'lines', ink: 'next', label: 'It is an order, and there is no arguing', rows: [
        ['Tu **vas ranger** ta chambre !', 'You are going to tidy your room!'],
      ] },
      { k: 'p', text: 'So “near” does not mean “in a minute”. Next year is fine. For the one who speaks, the thing has already begun.' },
      { k: 'note', text: 'In conversation, this is the future you will hear all day long.' },
    ],
  },
  {
    id: 'futur-proche-traps', chapter, blocks: [
      { k: 'head', text: 'Not every *aller* is a future' },
      { k: 'p', text: 'If a place follows, somebody is really going there. If an infinitive follows, it is nearly always the future.' },
      { k: 'lines', ink: 'next', rows: [
        ['Je **vais** au marché.', 'I am going to the market. (a walk)'],
        ['Je **vais dormir**.', 'I am going to sleep. (the future)'],
        ['Comment **vas**-tu ? Je **vais** bien.', 'How are you? I am well. (your health)'],
      ] },
      { k: 'p', text: 'In a story, *aller* moves to the imparfait. Something was about to happen, and very often it did not.' },
      { k: 'lines', ink: 'past', rows: [
        ['J’**allais partir** quand tu as appelé.', 'I was about to leave when you called.'],
      ] },
      { k: 'p', text: 'And when it is a matter of seconds, there is *être sur le point de*.' },
      { k: 'lines', ink: 'next', rows: [
        ['Le train **est sur le point de partir**.', 'The train is just about to leave.'],
      ] },
    ],
  },
  {
    id: 'futur-proche-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'futur-proche-type', kind: 'type', title: 'What is going to happen?',
        how: 'Write aller, then the infinitive.',
        items: [
          { q: 'Léna ___ une lettre.', verb: 'écrire', answers: ['va écrire'], why: '*Elle va*, then the infinitive.' },
          { q: 'Attention, tu ___ !', verb: 'tomber', answers: ['vas tomber'], why: 'With *tu*: *tu vas*, with an *-s*.' },
          { q: 'Les clients ___ contents.', verb: 'être', answers: ['vont être'], why: '*Les clients* means *ils*: *ils vont*. Then the infinitive, *être*.' },
          { q: 'Nous ___ le cadran.', verb: 'nettoyer', answers: ['allons nettoyer'], why: 'With *nous*, *aller* gives *allons*.' },
          { q: 'Vous ___ froid sans manteau.', verb: 'avoir', answers: ['allez avoir'], why: '*Vous allez*, then *avoir*: in French, one “has” cold.' },
          { q: 'Demain, je ___ à six heures.', verb: 'se lever', answers: ['vais me lever'], why: '*Se* becomes *me* with *je*, and stays in front of its verb: *me lever*.' },
        ],
      } },
    ],
  },
  {
    id: 'futur-proche-ex-order', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'futur-proche-order', kind: 'order', title: 'Small words, right place',
        how: 'Touch the pieces in the right order.',
        items: [
          { words: ['Je', 'ne vais', 'pas', 'lui', 'répondre.'], en: 'I am not going to answer him.', why: '*Ne* and *pas* hold *vais*. *Lui* stands before *répondre*, the verb that needs it.' },
          { words: ['Est-ce que', 'vous', 'allez', 'nous', 'attendre ?'], en: 'Are you going to wait for us?', why: '*Nous* belongs to *attendre*: *vous allez nous attendre*.' },
          { words: ['J’allais', 'partir', 'quand', 'tu', 'as appelé.'], en: 'I was about to leave when you called.', why: '*J’allais partir*, imparfait: it was about to happen. *Tu as appelé*: this happened.' },
        ],
      } },
    ],
  },
  {
    id: 'futur-proche-ex-sort', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'futur-proche-sort', kind: 'sort', fr: true, en: true, title: 'Going, or going to?',
        how: 'Is someone really going somewhere?',
        trays: ['Really going', 'Futur proche'],
        cards: [
          { front: 'Je **vais** à la boulangerie.', back: 'Je **sors** acheter du pain.', tray: 0, why: 'A place follows, *à la boulangerie*: the legs are moving.' },
          { front: 'Je **vais dormir**.', back: 'Bientôt, je **dormirai**.', tray: 1, why: 'An infinitive follows: it is what comes next.' },
          { front: 'Ils **vont** au cinéma ce soir.', back: 'Ce soir, ils **sortent** voir un film.', tray: 0, why: 'It is for tonight, but what follows is a place, *au cinéma*: they are really going there.' },
          { front: 'Elle **va avoir** trente ans.', back: 'Bientôt, elle **aura** trente ans.', tray: 1, why: 'Nobody walks to the age of thirty. An infinitive follows: futur proche.' },
          { front: 'Il **va pleuvoir**.', back: 'Bientôt, il **pleuvra**.', tray: 1, why: 'The clouds are there, the rain is on its way: futur proche.' },
          { front: 'On **va** chez mes parents dimanche.', back: 'Dimanche, on **rend visite** à mes parents.', tray: 0, why: '*Chez mes parents* is a place. The day does not change that.' },
          { front: 'Vous **allez adorer** Besançon.', back: 'Vous **aimerez** beaucoup Besançon.', tray: 1, why: 'Besançon is a town, but look at the word just after *allez*: an infinitive, *adorer*.' },
          { front: 'Tu **vas** à l’école à pied ?', back: 'Tu **marches** jusqu’à l’école ?', tray: 0, why: 'On foot, even: *à l’école* is a place.' },
        ],
      } },
    ],
  },
  {
    id: 'futur-proche-ex-spot', chapter, blocks: [
      { k: 'p', text: 'That evening, Tom leaves a note on the workbench, next to the plasters.' },
      { k: 'ex', ex: {
        id: 'futur-proche-spot', kind: 'spot', title: 'Tom’s plan for tomorrow', mistakes: 4, miss: 'No mistake in this word. Look at aller, and at the verb that follows it.',
        how: 'Four words are wrong. Touch them.',
        text: [
          'Léna,',
          'Demain matin, je [vas=>vais|With *je*, *aller* gives *vais*. *Vas* belongs to *tu*.] acheter de l’huile. Ensuite, on va [nettoie=>nettoyer|After *va*, the second verb stays in the infinitive: *on va nettoyer*.] les aiguilles.',
          'Je ne vais pas (tomber|It is correct: after *vais*, the infinitive.) de l’échelle, promis ! Tu vas (la|It is in its place: *la*, the ladder, stands before *tenir*.) tenir, n’est-ce pas ?',
          'À midi, le facteur va [passé=>passer|The two sound the same. After *va*, it is the infinitive, *-er*.]. Nous [allez=>allons|With *nous*, *aller* gives *allons*.] lui donner ta lettre !',
          'Tom',
        ],
      } },
    ],
  },
  {
    id: 'futur-proche-letter', chapter, opens: true, blocks: [
      { k: 'head', text: 'La lettre de Léna' },
      { k: 'story', text: [
        '« Cher grand-père, nous avons lu tes pages. Toutes. Et le vieux livre aussi. Alors, voilà : je {vais remonter|remonter|to wind up (a clock)} la pendule.',
        'Je ne {vais pas la réparer|réparer|to repair}, puisqu’elle n’est pas cassée. Je ne {vais rien changer|changer|to change}. Je {vais seulement tourner|tourner|to turn} la clé. Elle {va battre|battre|to beat; for a clock, to tick} de nouveau, et toi, tu {vas me dire|dire|to say} que je suis folle.',
        'Qu’est-ce que tu {vas répondre|répondre|to answer} ? Je t’embrasse. Léna »',
      ] },
      { k: 'p', text: '*Seulement* and *rien* slip in after *aller*, like *pas*.' },
      { k: 'english', text: '“Dear Grandfather, we have read your pages. All of them. And the old book too. So there it is: I am going to wind the clock. I am not going to repair it, since it is not broken. I am not going to change anything. I am only going to turn the key. It is going to tick again, and you are going to tell me that I am mad. What are you going to answer? With love, Léna”' },
    ],
  },
  {
    id: 'futur-proche-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The futur proche, in four lines' },
      { k: 'keep', items: [
        '*Aller* in the present, then the infinitive: *je vais partir*.',
        '*Ne* and *pas* go around *aller*; the pronoun stays with the infinitive: *je ne vais pas lui répondre*.',
        'It is about to happen, or it is decided, even for next year.',
        'In a story: *j’allais partir*, “I was about to leave”.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Il y a un autre futur, pour ce qui est encore loin. Tourne la page, ma réponse t’attend. » (There is another future, for what is still far away. Turn the page, my answer is waiting for you.)' },
    ],
  },
];

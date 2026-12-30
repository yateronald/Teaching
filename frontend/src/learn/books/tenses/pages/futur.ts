// Hour IX: the futur simple, beside its neighbour the futur proche.
import type { Sheet } from '../../inside/types';
import { FUTURE_WHEEL } from './scenes';

const chapter = 'futur-simple';

export const FUTUR: Sheet[] = [
  { id: 'futur-simple', chapter, opens: true, full: true, plate: { line: 'Je prendrai le premier train.', en: 'What is not there yet, and is already on its way.' }, blocks: [] },
  {
    id: 'futur-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Une lettre d’Émile' },
      { k: 'story', text: [
        '« Ma chère Léna, un matin, tu {remonteras|remonter|to wind up (a clock)} la pendule. Tu {seras|être|to be} prête, je le sais. Les aiguilles {bougeront|bouger|to move}, et les quarante horloges {sonneront|sonner|to ring, to strike} ensemble.',
        'Ce jour-là, je {prendrai|prendre|to take} le premier train pour Besançon. J’{arriverai|arriver|to arrive} vers midi. J’{aurai|avoir|to have} des fleurs à la main et la montre de Jeanne dans ma poche. S’il fait beau, nous {mangerons|manger|to eat} dans la cour, et je te {raconterai|raconter|to tell} le reste. Ton grand-père, Émile »',
      ] },
      { k: 'english', text: '“My dear Léna, one morning, you will wind the clock. You will be ready, I know it. The hands will move, and the forty clocks will strike together. That day, I will take the first train to Besançon. I will arrive around noon. I will have flowers in my hand and Jeanne’s watch in my pocket. If the weather is fine, we will eat in the courtyard, and I will tell you the rest. Your grandfather, Émile”' },
    ],
  },
  {
    id: 'futur-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'The whole verb, then *avoir*' },
      { k: 'p', text: 'Do not cut anything. Take the infinitive and add *-ai, -as, -a, -ons, -ez, -ont*. You know these endings: they are *avoir* in the present, or nearly. Verbs in *-re* only lose their last *e*.' },
      { k: 'view', id: 'wheel', arg: 'future-wheel', data: FUTURE_WHEEL },
      { k: 'p', text: 'So there is always an *r* just before the ending. Hear that *r* and you hear the future.' },
      { k: 'note', text: 'One r makes a promise: je parlais, I was talking; je parlerai, I will talk.' },
    ],
  },
  {
    id: 'futur-stems', chapter, blocks: [
      { k: 'head', text: 'Those that change their start' },
      { k: 'p', text: 'The endings never change. For some verbs, the start does. Learn it with *je*, and you have all six forms.' },
      { k: 'table', ink: 'next', cols: ['', '', '', ''], rows: [
        ['être', 'je ser|ai', 'pouvoir', 'je pourr|ai'],
        ['avoir', 'j’aur|ai', 'vouloir', 'je voudr|ai'],
        ['aller', 'j’ir|ai', 'devoir', 'je devr|ai'],
        ['faire', 'je fer|ai', 'savoir', 'je saur|ai'],
        ['venir', 'je viendr|ai', 'recevoir', 'je recevr|ai'],
        ['voir', 'je verr|ai', 'envoyer', 'j’enverr|ai'],
      ] },
      { k: 'lines', ink: 'next', rows: [
        ['On **verra** bien.', 'We’ll see.'],
        ['Il **faudra** partir tôt.', 'We will have to leave early.'],
        ['Un jour, tu **sauras** pourquoi.', 'One day you will know why.'],
        ['Je **ferai** la vaisselle, promis.', 'I’ll do the dishes, I promise.'],
      ] },
      { k: 'note', text: '« On verra » is what French parents say when they mean no.' },
    ],
  },
  {
    id: 'futur-two', chapter, opens: true, blocks: [
      { k: 'head', text: '*Je vais partir* or *je partirai*?' },
      { k: 'p', text: 'The futur proche, *aller* and an infinitive, has one foot in the present: you can see it coming. The futur simple stands further off: a plan, a promise, a forecast.' },
      { k: 'versus', heads: ['Futur proche', 'Futur simple'], inks: ['next', 'next'], rows: [
        { a: ['Regarde le ciel : il **va pleuvoir**.', 'Look at the sky: it is going to rain.'], b: ['Demain, il **pleuvra** sur le nord du pays.', 'Tomorrow it will rain in the north of the country.'] },
        { a: ['Elle **va avoir** un bébé.', 'She is going to have a baby.'], b: ['Un jour, elle **aura** des enfants.', 'One day she will have children.'] },
        { a: ['Attention, tu **vas tomber** !', 'Careful, you are going to fall!'], b: ['Je t’**attendrai**.', 'I will wait for you.'] },
      ] },
      { k: 'p', text: 'Often both are possible. In conversation, the futur proche is the one you will hear most.' },
      { k: 'note', text: '“I will marry you”: « Je t’épouserai » is a promise. « On va se marier » is news: it is decided.' },
    ],
  },
  {
    id: 'futur-quand-si', chapter, blocks: [
      { k: 'head', text: 'Two small words: *quand* and *si*' },
      { k: 'p', text: '*Quand* wants the future, twice. English says “when you **are** ready”; French looks at the calendar and says that you are not ready yet.' },
      { k: 'lines', ink: 'next', rows: [
        ['Quand tu **seras** prête, tu m’**appelleras**.', 'When you are ready, you will call me.'],
        ['Je te **dirai** quand il **arrivera**.', 'I will tell you when he arrives.'],
      ] },
      { k: 'p', text: '*Si* refuses it. After a condition with *si*, stay in the present. The future waits in the other half.' },
      { k: 'lines', ink: 'next', rows: [
        ['S’il fait beau, nous **mangerons** dehors.', 'If the weather is fine, we will eat outside.'],
        ['Si tu veux, je **viendrai** avec toi.', 'If you want, I will come with you.'],
      ] },
      { k: 'note', text: 'Quand: it will happen, I only wait for the day. Si: maybe. French will not put a maybe in the future.' },
    ],
  },
  {
    id: 'futur-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'futur-type', kind: 'type', title: 'Tomorrow morning',
        how: 'Write the verb in the futur simple.',
        items: [
          { q: 'Demain, je ___ la pendule.', verb: 'réparer', answers: ['réparerai'], why: 'The whole infinitive, *réparer*, then *-ai*: *je réparerai*. Do not lose an *r* on the way.' },
          { q: 'Nous ___ le train de midi.', verb: 'prendre', answers: ['prendrons'], why: '*Prendre* loses its last *e*: *prendr-*, then *-ons*.' },
          { q: 'Tu ___ contente, tu verras.', verb: 'être', answers: ['seras'], why: '*Être* starts with *ser-*: *tu seras*.' },
          { q: 'Ils ___ dimanche.', verb: 'venir', answers: ['viendront'], why: '*Venir* starts with *viendr-*, and *ils* takes *-ont*.' },
          { q: 'Vous ___ le temps de déjeuner ?', verb: 'avoir', answers: ['aurez'], why: '*Avoir* starts with *aur-*: *vous aurez*.' },
          { q: 'Il ___ beau ce week-end.', verb: 'faire', answers: ['fera'], why: '*Faire* starts with *fer-*: *il fera beau*.' },
        ],
      } },
    ],
  },
  {
    id: 'futur-ex-dial', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'futur-dial', kind: 'dial', title: 'Set the hand',
        how: 'No date, no “tomorrow”. Look at the verb only, and set the hand.',
        items: [
          { q: 'Nous mangerons dans la cour.', at: 2, why: 'There is an *r* just before *-ons*: *mange-r-ons*, the future. The present is *nous mangeons*.' },
          { q: 'Elle a fermé la porte.', at: 0, why: 'Two words, *a fermé*: passé composé. It is done.' },
          { q: 'Tu attends le bus ?', at: 1, why: 'One word, no *r* before the ending: *tu attends*, present.' },
          { q: 'Je parlais au directeur.', at: 0, why: '*-ais*, and no *r* before it: imparfait. *Je parlerai* would be tomorrow.' },
          { q: 'Ils viendront avec leur fille.', at: 2, why: '*Viendr-*, then *-ont*: the future of *venir*. The present is *ils viennent*.' },
          { q: 'Vous préparez le dîner ?', at: 1, why: 'A trap. The *r* belongs to the verb, *prépar-er*. The future has one more: *vous préparerez*.' },
        ],
      } },
    ],
  },
  {
    id: 'futur-ex-choose', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'futur-choose', kind: 'choose', title: 'Which would you say?',
        how: 'Choose the sentence that fits.',
        items: [
          { q: 'Black clouds, first drops. You say:', fr: true, options: [
            { text: 'Rentrons, il va pleuvoir !', ok: true, why: 'You can see it coming: futur proche.' },
            { text: 'Rentrons, il pleuvra un jour !', why: 'Good grammar, odd remark: “it will rain one day”. For what is about to happen, *il va pleuvoir*.' },
          ] },
          { q: '*Quand tu … à Besançon, tu m’appelleras.*', fr: true, options: [
            { text: 'arrives', why: 'That is English thinking, “when you arrive”. The call is in the future, so the arrival is too: *arriveras*.' },
            { text: 'arriveras', ok: true, why: 'After *quand*, when it is about the future, French says the future.' },
          ] },
          { q: '*S’il … beau, nous mangerons dehors.*', fr: true, options: [
            { text: 'fera', why: 'Never the future after this *si*. The condition stays in the present: *s’il fait beau*.' },
            { text: 'fait', ok: true, why: '*Si* and the present, then the future in the other half.' },
          ] },
          { q: 'A child climbs on a chair that shakes:', fr: true, options: [
            { text: 'Attention, tu vas tomber !', ok: true, why: 'It could happen this second: futur proche.' },
            { text: 'Attention, tu tomberas !', why: 'It sounds like a prophecy. For a danger you can see, say *tu vas tomber*.' },
          ] },
          { q: 'I will never forget you.', fr: true, options: [
            { text: 'Je ne t’oublie jamais.', why: 'That is the present: “I never forget you.” A promise needs the future.' },
            { text: 'Je ne t’oublierai jamais.', ok: true, why: 'A promise: futur simple. *Oublier* and *-ai*, with *ne* and *jamais* around it.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'futur-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The future, in four lines' },
      { k: 'keep', items: [
        'The infinitive, then *-ai, -as, -a, -ons, -ez, -ont*. There is always an *r* before the ending.',
        'You can see it coming: *il va pleuvoir*. A plan, a promise, a forecast: *il pleuvra demain*.',
        '*Quand* and the future: *quand tu seras prête*.',
        '*Si* and the present: *s’il fait beau, nous mangerons dehors*.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Tu remonteras la pendule quand tu voudras. Ce n’est pas pressé. Elle sait attendre. » (You will wind the clock when you like. There is no hurry. It knows how to wait.)' },
    ],
  },
];

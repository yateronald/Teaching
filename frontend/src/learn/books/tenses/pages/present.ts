// Hour I: the present.
import type { Sheet } from '../../inside/types';
import { PRESENT_WHEEL, SINCE } from './scenes';

const chapter = 'present';

export const PRESENT: Sheet[] = [
  { id: 'present', chapter, opens: true, full: true, plate: { line: 'Il est huit heures.', en: 'What is there when you open your eyes.' }, blocks: [] },
  {
    id: 'present-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Huit heures, rue des Granges' },
      { k: 'story', text: [
        'Il {est|être|to be} huit heures. Léna {ouvre|ouvrir|to open} la boutique. Elle {allume|allumer|to switch on} la lampe, {pose|poser|to put down} son café sur l’établi et {regarde|regarder|to look at} l’heure. Enfin, les heures : {il y a|y avoir|there is, there are} quarante horloges ici, et elles ne {disent|dire|to say} jamais la même chose.',
        'Au fond de la pièce, une grande pendule ne {marche|marcher|to walk; for a machine, to work} pas. Ses aiguilles {montrent|montrer|to show} minuit moins dix. « Et toi, {demande|demander|to ask} Léna, tu {attends|attendre|to wait for} qui ? »',
      ] },
      { k: 'english', text: 'It is eight o’clock. Léna opens the shop. She switches on the lamp, puts her coffee down on the workbench and looks at the time. Or rather, the times: there are forty clocks here, and they never say the same thing. At the back of the room, a tall clock does not work. Its hands show ten to midnight. “And you,” asks Léna, “who are you waiting for?”' },
    ],
  },
  {
    id: 'present-two', chapter, opens: true, blocks: [
      { k: 'head', text: 'One present where English has two' },
      { k: 'p', text: 'English makes you choose: *Léna opens*, or *Léna is opening*. French does not. *Léna ouvre* says both, and the rest of the sentence tells you which one it is.' },
      { k: 'versus', heads: ['Right now', 'Every day, or always'], inks: ['now', 'now'], rows: [
        { a: ['Regarde, Léna **ouvre** la boutique !', 'Look, Léna is opening the shop!'], b: ['Léna **ouvre** à huit heures.', 'Léna opens at eight.'] },
        { a: ['Chut, le bébé **dort**.', 'Shh, the baby is sleeping.'], b: ['Il **dort** dix heures par nuit.', 'He sleeps ten hours a night.'] },
        { a: ['Qu’est-ce que tu **fais** ?', 'What are you doing?'], b: ['Qu’est-ce que tu **fais** dans la vie ?', 'What do you do for a living?'] },
        { a: ['Attention, l’eau **bout** !', 'Careful, the water is boiling!'], b: ['L’eau **bout** à cent degrés.', 'Water boils at a hundred degrees.'] },
      ] },
      { k: 'note', text: 'And if you must say “in the middle of it”: être en train de. « Je suis en train de réparer une montre, rappelle plus tard. »' },
    ],
  },
  {
    id: 'present-since', chapter, blocks: [
      { k: 'head', text: 'A present with long arms' },
      { k: 'p', text: 'It reaches back. If something started before **and still goes on**, French stays in the present, with *depuis*.' },
      { k: 'view', id: 'since', data: SINCE },
      { k: 'lines', ink: 'now', rows: [
        ['Léna **travaille** ici depuis lundi.', 'Léna has been working here since Monday.'],
        ['J’**apprends** le français depuis un an.', 'I have been learning French for a year.'],
        ['On se **connaît** depuis toujours.', 'We have always known each other.'],
      ] },
      { k: 'p', text: 'It reaches forward too, when the thing is as good as done.' },
      { k: 'lines', ink: 'now', rows: [
        ['J’**arrive** !', 'I’m coming!'],
        ['Le train **part** demain à six heures.', 'The train leaves tomorrow at six.'],
      ] },
      { k: 'note', text: 'Still true this minute? Then it is a present, whatever English says.' },
    ],
  },
  {
    id: 'present-wheel', chapter, opens: true, blocks: [
      { k: 'head', text: 'The wheels' },
      { k: 'p', text: 'A verb is two wheels. The first carries the meaning and hardly moves. The second carries the person, and turns.' },
      { k: 'view', id: 'wheel', arg: 'present-wheel', data: PRESENT_WHEEL },
      { k: 'p', text: 'About nine French verbs in ten end in *-er* and turn like *parler*. Take off *-er*, then add *-e, -es, -e, -ons, -ez, -ent*.' },
      { k: 'note', text: 'Listen: je parle, tu parles, elle parle, ils parlent. Four forms on paper, one sound in the mouth.' },
    ],
  },
  {
    id: 'present-rebels', chapter, blocks: [
      { k: 'head', text: 'Two more families, four rebels' },
      { k: 'table', ink: 'now', cols: ['', 'finir', 'attendre'], rows: [
        ['je, j’', 'fin|is', 'attend|s'],
        ['tu', 'fin|is', 'attend|s'],
        ['il, elle, on', 'fin|it', 'attend|'],
        ['nous', 'fin|issons', 'attend|ons'],
        ['vous', 'fin|issez', 'attend|ez'],
        ['ils, elles', 'fin|issent', 'attend|ent'],
      ] },
      { k: 'p', text: 'These four follow no one. You will say them a hundred times a day, so they are worth learning by heart.' },
      { k: 'table', ink: 'now', cols: ['', 'être', 'avoir', 'aller', 'faire'], rows: [
        ['je, j’', '|suis', '|ai', '|vais', '|fais'],
        ['tu', '|es', '|as', '|vas', '|fais'],
        ['il, elle, on', '|est', '|a', '|va', '|fait'],
        ['nous', '|sommes', '|avons', '|allons', '|faisons'],
        ['vous', '|êtes', '|avez', '|allez', '|faites'],
        ['ils, elles', '|sont', '|ont', '|vont', '|font'],
      ] },
      { k: 'note', text: 'Vous always ends in -ez, except three times: vous êtes, vous faites, vous dites.' },
    ],
  },
  {
    id: 'present-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'present-type', kind: 'type', title: 'Wind up the verbs',
        how: 'Write the verb in the present, then press Enter.',
        items: [
          { q: 'Léna ___ la lampe.', verb: 'allumer', answers: ['allume'], why: 'An *-er* verb with *elle*: take off *-er*, add *-e*.' },
          { q: 'Vous ___ quelqu’un ?', verb: 'attendre', answers: ['attendez'], why: 'With *vous*, the ending is *-ez*: *vous attendez*.' },
          { q: 'Les aiguilles ne ___ plus.', verb: 'bouger', answers: ['bougent'], why: '*Les aiguilles* means *elles*: the ending is *-ent*. You write it, you never hear it.' },
          { q: 'Nous ___ une vieille pendule.', verb: 'avoir', answers: ['avons'], why: '*Avoir* is one of the rebels: *nous avons*.' },
          { q: 'Tu ___ un café avec moi ?', verb: 'prendre', answers: ['prends'], why: 'With *tu*, a verb ends in *-s* (or in *-x*: *tu peux, tu veux*).' },
          { q: 'Nous ___ à dix-huit heures.', verb: 'finir', answers: ['finissons'], why: 'Verbs like *finir* grow in the plural: *nous fin**iss**ons, vous fin**iss**ez, ils fin**iss**ent*.' },
        ],
      } },
    ],
  },
  {
    id: 'present-ex-choose', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'present-choose', kind: 'choose', title: 'What does it really say?',
        how: 'Choose the right translation.',
        items: [
          { q: '*J’habite à Besançon depuis 2019.*', options: [
            { text: 'I have been living in Besançon since 2019.', ok: true, why: '*Depuis* with a present: it started in 2019 and it is still true.' },
            { text: 'I lived in Besançon in 2019.', why: 'That would be over. The present, *j’habite*, says you still live there.' },
          ] },
          { q: '*Le train part dans dix minutes.*', options: [
            { text: 'The train left ten minutes ago.', why: '“Ago” is *il y a*: *Le train est parti il y a dix minutes*. *Dans* looks ahead.' },
            { text: 'The train leaves in ten minutes.', ok: true, why: 'The present is fine for the near future when a word like *dans dix minutes* gives the time.' },
          ] },
          { q: 'We have been waiting for an hour.', fr: true, options: [
            { text: 'On attend depuis une heure.', ok: true, why: 'We are still waiting, so: present, with *depuis*.' },
            { text: 'On a attendu depuis une heure.', why: 'You are still waiting: *on a attendu* would close the action. With *depuis*, stay in the present.' },
          ] },
          { q: 'She works on Saturdays.', fr: true, options: [
            { text: 'Elle travaille samedi.', why: 'Without *le*, it is one Saturday only, the next one: “She is working on Saturday.”' },
            { text: 'Elle travaille le samedi.', ok: true, why: 'A habit takes the plain present, and *le samedi* means every Saturday.' },
          ] },
          { q: 'What are you reading?', fr: true, options: [
            { text: 'Qu’est-ce que tu lis ?', ok: true, why: 'One present for both: *tu lis* is “you read” and “you are reading”.' },
            { text: 'Qu’est-ce que tu es lire ?', why: '*Être* and an infinitive cannot say “-ing”. One word is enough: *tu lis*.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'present-ex-spot', chapter, opens: true, blocks: [
      { k: 'p', text: 'Tom has come from Leeds to learn two things: clocks and French. This morning he left a note.' },
      { k: 'ex', ex: {
        id: 'present-spot', kind: 'spot', title: 'Tom’s note', mistakes: 4, miss: 'No mistake in this word. Look at the verbs, and at who does the action.',
        how: 'Four verbs are wrong. Touch them.',
        text: [
          'Bonjour Léna !',
          'Je (suis|It is correct: *être* is a rebel, and Tom has learned it.) à la poste. Deux clients [attend=>attendent|*Deux clients* is a plural, *ils*: the ending is *-ent*, even if you cannot hear it.] devant la porte. La vieille pendule ne [marches=>marche|*La pendule* is *elle*: the ending is *-e*. The *-es* belongs to *tu*.] toujours pas.',
          'Nous [mangez=>mangeons|*Nous* asks for *-ons*. Tom has used the ending of *vous*. The *e* stays, to keep the soft *g*: *mangeons*.] ensemble à midi ? Je (t’invite|It is correct: *j’invite*, an *-er* verb with *je*.) !',
          'Et (parle|It is correct. This is an order, the imperative, where *-er* verbs lose the *-s* of *tu*: *Parle !*) lentement, s’il te plaît : tu [parle=>parles|With *tu*, the present ends in *-es*: *tu parles*.] trop vite pour moi.',
          'Tom',
        ],
      } },
    ],
  },
  {
    id: 'present-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The present, in four lines' },
      { k: 'keep', items: [
        'One present for two English ones: *je lis* is “I read” and “I am reading”.',
        'It started before and still goes on: present, with *depuis*.',
        'It is about to happen: *J’arrive !*',
        'With *tu*, an *-s* or an *-x*. With *nous*, *-ons*, but *nous sommes*. With *vous*, *-ez*, except *êtes, faites, dites*.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« La pendule ne marche pas, et je sais pourquoi. Pour comprendre, il faut remonter à une nuit de 1974. » (The clock does not work, and I know why. To understand, you must go back to a night in 1974.)' },
    ],
  },
];

// Hour X: the futur antérieur.
import type { Sheet } from '../../inside/types';
import { JOBS } from './scenes';

const chapter = 'futur-anterieur';

export const FUTUR_ANTERIEUR: Sheet[] = [
  { id: 'futur-anterieur', chapter, opens: true, full: true, plate: { line: 'Quand tu arriveras, nous aurons mis la table.', en: 'Stand in the future, turn round, and look back.' }, blocks: [] },
  {
    id: 'futur-anterieur-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Un coup de téléphone' },
      { k: 'story', text: [
        '« Allô, grand-père ? Viens samedi ! Quand ton train arrivera, nous {aurons tout préparé|préparer|to prepare}. Tom {aura mis|mettre|to put} la table dans la cour, et j’{aurai ciré|cirer|to polish (with wax)} l’établi. — Et la pendule ? — Je l’{aurai remontée|remonter|to wind up (a clock)} avant ton arrivée. Tu l’entendras de la rue.',
        '— Mon train arrive à onze heures et demie. À midi moins dix, je {serai déjà sorti|sortir|to go out} de la gare. — Tu sauras retrouver la boutique ? — D’ici samedi, j’{aurai peut-être oublié|oublier|to forget} le chemin. — Grand-père ! — Je plaisante, Léna. »',
      ] },
      { k: 'english', text: '“Hello, Grandfather? Come on Saturday! When your train arrives, we will have prepared everything. Tom will have laid the table in the courtyard, and I will have polished the workbench.” “And the clock?” “I will have wound it before you arrive. You will hear it from the street.” “My train arrives at half past eleven. At ten to twelve, I will already have left the station.” “Will you be able to find the shop?” “By Saturday, I may have forgotten the way.” “Grandfather!” “I am joking, Léna.”' },
    ],
  },
  {
    id: 'futur-anterieur-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'The helper goes on ahead' },
      { k: 'p', text: 'A helper and a participle, once more. This time the helper is in the futur simple.' },
      { k: 'table', ink: 'next', cols: ['', 'finir', 'arriver'], rows: [
        ['je, j’', '|aurai| fini', '|serai| arrivé(e)'],
        ['tu', '|auras| fini', '|seras| arrivé(e)'],
        ['il, elle, on', '|aura| fini', '|sera| arrivé(e)'],
        ['nous', '|aurons| fini', '|serons| arrivé(e)s'],
        ['vous', '|aurez| fini', '|serez| arrivé(e)(s)'],
        ['ils, elles', '|auront| fini', '|seront| arrivé(e)s'],
      ] },
      { k: 'p', text: 'English does the same: “I **will have** finished”. You name a moment in the future, and you say what will already be done.' },
      { k: 'lines', ink: 'next', rows: [
        ['À huit heures, j’**aurai fini**.', 'At eight, I will have finished.'],
        ['Demain soir, ils **seront partis**.', 'Tomorrow evening, they will have left.'],
      ] },
      { k: 'note', text: 'It has a foot in two hours, III and IX. If you know those, you know this one.' },
    ],
  },
  {
    id: 'futur-anterieur-saturday', chapter, blocks: [
      { k: 'head', text: 'Saturday morning' },
      { k: 'p', text: 'Choose an hour. What will already be done?' },
      { k: 'view', id: 'saturday', data: JOBS },
      { k: 'note', text: 'Tom has written the programme himself. That is why he has two hours for the bread.' },
    ],
  },
  {
    id: 'futur-anterieur-quand', chapter, opens: true, blocks: [
      { k: 'head', text: 'When you “will have” finished' },
      { k: 'p', text: 'Two things in the future, one after the other? The one that ends first takes the futur antérieur. English says “when you **have** finished”; French says “when you **will have** finished”.' },
      { k: 'lines', ink: 'next', rows: [
        ['Quand tu **auras fini**, tu m’appelleras.', 'When you have finished, you will call me.'],
        ['Dès qu’il **sera arrivé**, on mangera.', 'As soon as he has arrived, we will eat.'],
        ['Je te rendrai ton livre quand je l’**aurai lu**.', 'I will give you back your book when I have read it.'],
      ] },
      { k: 'p', text: 'If the two things happen together, two futurs simples are enough: *Quand il arrivera, on l’embrassera.*' },
      { k: 'p', text: 'And after a condition with *si*, still no future: the passé composé does the work.' },
      { k: 'lines', ink: 'past', rows: [
        ['Si tu **as fini** à midi, on mangera ensemble.', 'If you have finished by noon, we will eat together.'],
      ] },
    ],
  },
  {
    id: 'futur-anterieur-guess', chapter, blocks: [
      { k: 'head', text: 'It also guesses' },
      { k: 'p', text: 'The same tense can speak of the past. It means “must have”: you were not there, but you have an idea.' },
      { k: 'lines', ink: 'next', rows: [
        ['Il n’est pas là ? Il **aura raté** son train.', 'He is not here? He must have missed his train.'],
        ['Elle ne répond pas : elle **aura oublié** son téléphone.', 'She is not answering: she must have forgotten her phone.'],
      ] },
      { k: 'p', text: 'Change one verb, from *mangerons* to *aurons mangé*, and the whole day changes:' },
      { k: 'versus', heads: ['Futur simple', 'Futur antérieur'], inks: ['next', 'next'], rows: [
        { a: ['À midi, nous **mangerons**.', 'At noon, we will eat.'], b: ['À midi, nous **aurons mangé**.', 'At noon, we will have eaten.'] },
        { a: ['Lundi, il **peindra** la porte.', 'On Monday, he will paint the door.'], b: ['Lundi, il **aura peint** la porte.', 'On Monday, he will already have painted the door.'] },
      ] },
      { k: 'note', text: 'If you are invited, listen carefully to the first line.' },
    ],
  },
  {
    id: 'futur-anterieur-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'futur-anterieur-type', kind: 'type', title: 'It will be done',
        how: 'Write the helper and the participle.',
        items: [
          { q: 'À neuf heures, Léna ___ la boutique.', verb: 'ouvrir', answers: ['aura ouvert'], why: '*Avoir* in the future, *elle aura*, then *ouvert*.' },
          { q: 'Quand tu ___ ce chapitre, l’heure X s’allumera.', verb: 'finir', answers: ['auras fini'], why: 'First you finish, then it lights up: *tu auras fini*.' },
          { q: 'À minuit, les invités ___.', verb: 'partir', answers: ['seront partis'], why: '*Partir* takes *être*: *ils seront*, and *partis* with an *-s*.' },
          { q: 'Nous ___ avant toi, je te le promets.', verb: 'arriver', answers: ['serons arrivés', 'serons arrivées'], why: '*Arriver* takes *être*: *nous serons arrivés*, or *arrivées* if you are all women.' },
          { q: 'Les enfants ___ avant dix heures.', verb: 'se coucher', answers: ['se seront couchés'], why: 'A *se* verb takes *être*, and *se* stands before the helper: *ils se seront couchés*.' },
        ],
      } },
    ],
  },
  {
    id: 'futur-anterieur-ex-cross', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'futur-anterieur-cross', kind: 'cross', title: 'Which one is first?',
        how: 'Touch the wrong form to cross it out.',
        items: [
          'Quand il [aura fini|a fini|First he finishes, then he calls. The first one takes the futur antérieur, “when he will have finished”.] son travail, il nous appellera.',
          'Demain, nous [irons|serons allés|A plan, and nothing comes after it: the futur simple is enough.] au marché.',
          'À minuit, tout le monde [sera parti|partira|*Depuis longtemps*, “for a long time”: at midnight, it will be over.] depuis longtemps.',
          'Si tu [as fini|auras fini|After a condition with *si*, no future at all. The passé composé does the work.] avant moi, attends-moi.',
          'Il ne répond pas ? Il [aura oublié|oubliera|A guess about what has happened: “he must have forgotten”.] son téléphone.',
          'Dès que la pluie [aura cessé|cessait|The rain stops first, then we go out: *aura cessé*.], nous sortirons.',
        ],
      } },
    ],
  },
  {
    id: 'futur-anterieur-ex-choose', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'futur-anterieur-choose', kind: 'choose', title: 'Before it is too late',
        how: 'Choose the right translation.',
        items: [
          { q: '*À huit heures, elle sera partie.*', options: [
            { text: 'She will leave at eight.', why: 'That is *elle partira à huit heures*: at eight, she takes her coat.' },
            { text: 'By eight, she will be gone.', ok: true, why: '*Sera partie*: at eight, it is already done.' },
          ] },
          { q: 'We will have eaten.', fr: true, options: [
            { text: 'Nous aurons mangé.', ok: true, why: '*Manger* takes *avoir*: *nous aurons mangé*.' },
            { text: 'Nous serons mangés.', why: 'That is “we will be eaten”. Run!' },
          ] },
          { q: 'He must have missed his train.', fr: true, options: [
            { text: 'Il ratera son train.', why: 'That is “he will miss his train”. For a guess about what has happened: *il aura raté*.' },
            { text: 'Il aura raté son train.', ok: true, why: 'A guess about the past: *il aura raté*, “he must have missed”.' },
          ] },
          { q: 'By Saturday, I will have finished.', fr: true, options: [
            { text: 'D’ici samedi, j’aurai fini.', ok: true, why: '“By” with a day is *d’ici*, or *avant*: some time between now and Saturday.' },
            { text: 'Par samedi, j’aurai fini.', why: 'The verb is right, but *par* cannot say “by” with a day. It is *d’ici samedi*.' },
          ] },
          { q: 'I will write to you when I have arrived.', fr: true, options: [
            { text: 'Je t’écrirai quand je suis arrivé.', why: '*Quand je suis arrivé* speaks of yesterday. You have not arrived yet: *quand je serai arrivé*.' },
            { text: 'Je t’écrirai quand je serai arrivé.', ok: true, why: 'First you arrive, then you write. Both are in the future.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'futur-anterieur-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The futur antérieur, in four lines' },
      { k: 'keep', items: [
        'The helper in the futur simple, then the participle: *j’aurai fini, elle sera partie*.',
        'At that moment, it will already be done: *À huit heures, j’aurai fini.*',
        'First one, then the other: *Quand tu auras fini, on mangera.*',
        'A guess: *Il aura raté son train*, “he must have missed his train”.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Samedi, j’aurai mis ma cravate bleue. Enfin, si je la retrouve. » (On Saturday I will have put on my blue tie. If I can find it, that is.)' },
    ],
  },
];

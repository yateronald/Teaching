// Chapter 9: the exam-day toolkit.
import type { Block, Cell, Sheet } from '../../inside/types';
import { CHECKS, GRID, SLOTS, SOURCES, WEEKS } from './words';

const chapter = 'kit';
/** [the mistake, the correction, the rule] */
const MISTAKES: [string, string, string][] = [
  ['Si j’aurais le temps, …', 'Si j’avais le temps, …', 'Never the conditional after *si*.'],
  ['Il faut que tu viens.', 'Il faut que tu viennes.', '*Il faut que* + subjunctive.'],
  ['Elle est parti hier.', 'Elle est partie hier.', 'With *être*, the participle agrees with the subject.'],
  ['Les photos que j’ai pris', 'Les photos que j’ai prises', 'With *avoir*, it agrees with an object placed before.'],
  ['Je vais à le cinéma.', 'Je vais au cinéma.', '*à + le = au*, *de + le = du*.'],
  ['Il y a beaucoup des gens.', 'Il y a beaucoup de gens.', '*Beaucoup de* + noun.'],
  ['Les gens est gentils.', 'Les gens sont gentils.', '*Les gens* is plural.'],
  ['Chaque personne ont…', 'Chaque personne a…', '*Chaque* is singular.'],
  ['C’est plus meilleur.', 'C’est meilleur.', '*Meilleur* already means “better”.'],
  ['J’ai habité ici depuis deux ans.', 'J’habite ici depuis deux ans.', '*Depuis* + present, for what is still going on.'],
  ['Malgré qu’il pleuve', 'Bien qu’il pleuve · Malgré la pluie', '*Malgré* + noun, *bien que* + subjunctive.'],
  ['Je me rappelle de ce jour.', 'Je me rappelle ce jour. · Je me souviens de ce jour.', '*Se rappeler quelque chose*, with no *de*.'],
  ['Je vais appliquer pour ce poste.', 'Je vais postuler à ce poste.', 'From English. To apply for a job: *postuler*.'],
  ['Ça fait du sens.', 'Ça a du sens.', 'From English. To make sense: *avoir du sens*.'],
  ['Je suis excité de commencer.', 'J’ai hâte de commencer.', 'False friend. To be excited: *avoir hâte*.'],
];

const mistakes = (from: number, to: number): Block => ({ k: 'grid', cols: ['Not this', 'But this', 'Because'], widths: '1fr 1.05fr 1.2fr', rows: MISTAKES.slice(from, to).map(([no, yes, why]): Cell[] => [`~${no}~`, `*${yes}*`, why]) });

export const KIT: Sheet[] = [
  { id: 'kit', chapter, opens: true, full: true, plate: { line: 'Respirez, relisez, réussissez.', en: 'Breathe, read again, succeed.' }, blocks: [] },
  {
    id: 'kit-time', chapter, blocks: [
      { k: 'head', kicker: 'Le jour J', text: 'Your sixty minutes' },
      { k: 'p', text: 'On the day, managing your time often makes the difference. Read the three prompts first, then give each task its own slot. Touch the dial.' },
      { k: 'view', id: 'clock60', data: SLOTS },
    ],
  },
  {
    id: 'kit-check', chapter, blocks: [
      { k: 'head', text: 'The checklist for rereading your text' },
      { k: 'p', text: 'Tick each point for every text, until you no longer need the list.' },
      { k: 'view', id: 'checklist', arg: '0', data: CHECKS }, { k: 'view', id: 'checklist', arg: '1', data: CHECKS },
    ],
  },
  {
    id: 'kit-mistakes', chapter, blocks: [
      { k: 'head', text: 'The fifteen usual mistakes' },
      { k: 'p', text: 'Everybody makes them, and the marker sees them at once. Here are the first eight.' },
      mistakes(0, 8),
    ],
  },
  {
    id: 'kit-fix-1', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'kit-fix-1', kind: 'cross', title: 'Fifteen mistakes, first half', how: 'New sentences, the same traps. Cross out the wrong form.',
        items: [
          'Si [j’étais|je serais|After *si*, the imparfait. The conditional comes in the other half.] riche, je voyagerais.',
          'Il faut que nous [partions|partons|*Il faut que* + subjonctif.] tôt.',
          'Mes sœurs sont [arrivées|arrivé|With *être*, the participle agrees with the subject.] ce matin.',
          'La lettre que j’ai [écrite|écrit|*La lettre* stands before *avoir*: the participle agrees.] est sur la table.',
          'Nous revenons [du|de le|*de + le = du*.] marché.',
          'Elle a beaucoup [d’amis|des amis|*Beaucoup de*, and *d’* before a vowel.] ici.',
          'Les gens [partent|part|*Les gens* is plural.] en août.',
          'Chaque élève [reçoit|reçoivent|*Chaque* is singular.] un livre.',
        ],
      } },
    ],
  },
  {
    id: 'kit-mistakes-2', chapter, blocks: [
      { k: 'head', text: 'Seven more' },
      { k: 'p', text: 'Many come from English. Beware of false friends: *excité*, *appliquer*, *faire du sens*.' },
      mistakes(8, 15),
    ],
  },
  {
    id: 'kit-fix-2', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'kit-fix-2', kind: 'cross', title: 'And the second half', how: 'Seven more, several of them from English.',
        items: [
          'Ton idée est [meilleure|plus meilleure|*Meilleur* already means “better”.] que la mienne.',
          '[Je travaille|J’ai travaillé|You still work there: *depuis* + present.] ici depuis lundi.',
          '[Bien qu’il soit|Malgré qu’il soit|*Bien que* + subjonctif, *malgré* + noun.] tard, je continue.',
          'Je me [souviens de|rappelle de|*Se souvenir de*, but *se rappeler* with no *de*.] cette journée.',
          'Elle a [postulé à|appliqué pour|To apply for a job: *postuler*. *Appliquer* is for a cream or a rule.] trois emplois.',
          'Cette phrase [n’a pas de sens|ne fait pas de sens|To make sense: *avoir du sens*.].',
          '[J’ai hâte|Je suis excitée|To be excited about something: *avoir hâte de*.] de vous revoir.',
        ],
      } },
    ],
  },
  {
    id: 'kit-self', chapter, blocks: [
      { k: 'head', text: 'Where do you stand?' },
      { k: 'p', text: 'Write a complete test in 60 minutes, then judge yourself on each point: *acquis*, mastered; *en cours*, on the way; *à travailler*, to work on.' },
      ...GRID.map((data, i): Block => ({ k: 'view', id: 'self', arg: String(i), data })),
    ],
  },
  {
    id: 'kit-plan', chapter, blocks: [
      { k: 'head', text: 'Four weeks' },
      { k: 'p', text: 'The three methods in the first week, the topics in the second and the third, then whole tests, with the clock running.' },
      { k: 'view', id: 'plan', data: WEEKS },
    ],
  },
  {
    id: 'kit-mock', chapter, blocks: [
      { k: 'head', kicker: 'Épreuve blanche', text: 'A test, as on the day' },
      { k: 'p', text: 'The book draws one topic for each task. You have sixty minutes, and no model to look at. The three next pages are your paper.' },
      { k: 'view', id: 'mock' },
    ],
  },
  { id: 'mock-1', chapter, full: true, blocks: [{ k: 'view', id: 'write', arg: 'mock-1' }] },
  { id: 'mock-2', chapter, full: true, blocks: [{ k: 'view', id: 'write', arg: 'mock-2' }] },
  { id: 'mock-3', chapter, full: true, blocks: [{ k: 'view', id: 'write', arg: 'mock-3' }] },
  {
    id: 'kit-done', chapter, blocks: [
      { k: 'head', kicker: 'The last pages', text: 'Sources, and what is left' },
      { k: 'view', id: 'sources', data: SOURCES },
      { k: 'done', chapter },
    ],
  },
];

// The verbs of « Every verb, every hour » (../verbs.ts).
import type { Six, Verb } from '../verbs';

const er = (start: string): Pick<Verb, 'present' | 'subjunctive' | 'simple'> => ({
  present: ['e', 'es', 'e', 'ons', 'ez', 'ent'].map(e => start + e) as Six,
  subjunctive: ['e', 'es', 'e', 'ions', 'iez', 'ent'].map(e => start + e) as Six,
  simple: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'].map(e => start + e) as Six,
});

export const VERBS: Verb[] = [
  { verb: 'être', present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], was: 'ét', simple: ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent'], will: 'ser', participle: 'été', subjunctive: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'] },
  { verb: 'avoir', present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], was: 'av', simple: ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'], will: 'aur', participle: 'eu', subjunctive: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'] },
  { verb: 'aller', present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], was: 'all', simple: ['allai', 'allas', 'alla', 'allâmes', 'allâtes', 'allèrent'], will: 'ir', participle: 'allé', withEtre: true, subjunctive: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'] },
  { verb: 'venir', present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], was: 'ven', simple: ['vins', 'vins', 'vint', 'vînmes', 'vîntes', 'vinrent'], will: 'viendr', participle: 'venu', withEtre: true, subjunctive: ['vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent'] },
  { verb: 'faire', present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], was: 'fais', simple: ['fis', 'fis', 'fit', 'fîmes', 'fîtes', 'firent'], will: 'fer', participle: 'fait', subjunctive: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'] },
  { verb: 'dire', present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], was: 'dis', simple: ['dis', 'dis', 'dit', 'dîmes', 'dîtes', 'dirent'], will: 'dir', participle: 'dit', subjunctive: ['dise', 'dises', 'dise', 'disions', 'disiez', 'disent'] },
  { verb: 'prendre', present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], was: 'pren', simple: ['pris', 'pris', 'prit', 'prîmes', 'prîtes', 'prirent'], will: 'prendr', participle: 'pris', subjunctive: ['prenne', 'prennes', 'prenne', 'prenions', 'preniez', 'prennent'] },
  { verb: 'voir', present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], was: 'voy', simple: ['vis', 'vis', 'vit', 'vîmes', 'vîtes', 'virent'], will: 'verr', participle: 'vu', subjunctive: ['voie', 'voies', 'voie', 'voyions', 'voyiez', 'voient'] },
  { verb: 'pouvoir', present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], was: 'pouv', simple: ['pus', 'pus', 'put', 'pûmes', 'pûtes', 'purent'], will: 'pourr', participle: 'pu', subjunctive: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'] },
  { verb: 'vouloir', present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], was: 'voul', simple: ['voulus', 'voulus', 'voulut', 'voulûmes', 'voulûtes', 'voulurent'], will: 'voudr', participle: 'voulu', subjunctive: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'] },
  { verb: 'devoir', present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], was: 'dev', simple: ['dus', 'dus', 'dut', 'dûmes', 'dûtes', 'durent'], will: 'devr', participle: 'dû', subjunctive: ['doive', 'doives', 'doive', 'devions', 'deviez', 'doivent'] },
  { verb: 'savoir', present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], was: 'sav', simple: ['sus', 'sus', 'sut', 'sûmes', 'sûtes', 'surent'], will: 'saur', participle: 'su', subjunctive: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'] },
  { verb: 'parler', ...er('parl'), was: 'parl', will: 'parler', participle: 'parlé' },
  { verb: 'finir', present: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'], was: 'finiss', simple: ['finis', 'finis', 'finit', 'finîmes', 'finîtes', 'finirent'], will: 'finir', participle: 'fini', subjunctive: ['finisse', 'finisses', 'finisse', 'finissions', 'finissiez', 'finissent'] },
];

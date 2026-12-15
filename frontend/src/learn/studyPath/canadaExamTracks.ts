import { COURSES } from '../catalog';
import { tcfLabSkills } from '../catalogTcfLabs';
import { tefPillarOf } from '../catalogTef100';
import { b, tx, txSource, type CourseMeta, type Level, type T } from '../types';
import type { CanadaExamGoal, ExamModuleSkill } from './types';

// These courses prepare for other TEF variants or country-specific procedures.
// They stay available in the TEF catalog while the guided path follows TEF Canada.
const OTHER_TEF_VARIANTS = new Set([
  'tefaq-quebec', 'tef-citizenship',
  'tef26-tr-01', 'tef26-tr-02', 'tef26-tr-04', 'tef26-tr-06', 'tef26-tr-07',
]);

const TCF_EXTENSIONS: Record<string, ExamModuleSkill> = {
  'tcf2-a2-everyday-sprint': 'tracks',
  'tcf2-b1-canada-themes': 'grammar',
  'tcf2-b2-task3-synthesis': 'writing',
  'tcf2-c1-high-band-style': 'writing',
  'tcf-canada-vocab': 'grammar',
  'tcf-a2-foundations': 'grammar',
};

function tcfSkill(id: string): ExamModuleSkill {
  const labSkill = tcfLabSkills.get(id);
  if (labSkill) return labSkill;
  if (TCF_EXTENSIONS[id]) return TCF_EXTENSIONS[id];
  if (id === 'tcf-listening' || id.startsWith('tcf-co-')) return 'listening';
  if (id === 'tcf-reading' || id.startsWith('tcf-ce-')) return 'reading';
  if (id === 'tcf-writing' || id.startsWith('tcf-ee-')) return 'writing';
  if (id === 'tcf-speaking' || id.startsWith('tcf-eo-')) return 'speaking';
  return id === 'tcf-grammar' ? 'grammar' : 'tracks';
}

const SKILLS: Record<ExamModuleSkill, T> = {
  listening: b('Listening comprehension', 'Compréhension orale'),
  reading: b('Reading comprehension', 'Compréhension écrite'),
  writing: b('Writing', 'Expression écrite'),
  speaking: b('Speaking', 'Expression orale'),
  grammar: b('Grammar & vocabulary', 'Grammaire et vocabulaire'),
  tracks: b('Practice tests & exam strategy', 'Tests blancs et stratégie d’examen'),
};

const SHARED_THEMES = {
  grammar: b('Use precise vocabulary and reliable sentence structures in exam situations.', 'Employez le vocabulaire précis et les structures utiles en situation d’examen.'),
  tracks: b('Practise under time pressure and review the choices that cost you points.', 'Entraînez-vous en temps limité et revenez sur les choix qui vous coûtent des points.'),
};

const THEMES: Record<CanadaExamGoal, Record<ExamModuleSkill, T>> = {
  tcf: {
    ...SHARED_THEMES,
    listening: b('Identify the key details and intent in spoken messages, announcements and interviews.', 'Repérez les détails décisifs et l’intention dans des messages, des annonces et des entretiens.'),
    reading: b('Find evidence in short notices and longer texts, and recognise paraphrases.', 'Repérez les indices dans des annonces et des textes plus longs, puis reconnaissez les reformulations.'),
    writing: b('Progress from short messages to accounts of experiences and comparisons of viewpoints.', 'Progressez du message court au récit d’expérience et à la comparaison de points de vue.'),
    speaking: b('Practise introducing yourself, asking for information and defending a point of view.', 'Entraînez-vous à vous présenter, à demander des renseignements et à défendre un point de vue.'),
  },
  tef: {
    ...SHARED_THEMES,
    listening: b('Follow announcements and conversations, then distinguish details, attitudes and implicit meaning.', 'Suivez des annonces et des échanges, puis distinguez les détails, les attitudes et l’implicite.'),
    reading: b('Read adverts and articles efficiently and identify how ideas connect.', 'Lisez efficacement des annonces et des articles et repérez les liens entre les idées.'),
    writing: b('Continue a news story in Section A and build a supported opinion in Section B.', 'Poursuivez un fait divers en section A et défendez un point de vue argumenté en section B.'),
    speaking: b('Ask questions about an advert in Section A and practise convincing a friend in Section B.', 'Interrogez votre interlocuteur sur une annonce en section A et entraînez-vous à convaincre un ami en section B.'),
  },
};

export function canadaExamModules(goal: CanadaExamGoal, level: Level) {
  const courses = COURSES.filter(course => course.levels.includes(level) && (
    goal === 'tcf' ? course.category === 'tcf' : course.category === 'tef-quebec' && !OTHER_TEF_VARIANTS.has(course.id)
  ));
  const grouped = new Map<ExamModuleSkill, CourseMeta[]>();
  for (const course of courses) {
    const skill = goal === 'tcf' ? tcfSkill(course.id) : tefPillarOf(course.id);
    const group = grouped.get(skill) ?? [];
    group.push(course);
    grouped.set(skill, group);
  }

  const exam = goal === 'tcf' ? 'TCF' : 'TEF';
  // TCF has translations for the complete heading (including the part number).
  // Keep its source intact until makeModule translates it, just like the quiz API.
  const labelText = goal === 'tcf' ? txSource : tx;
  return (Object.keys(SKILLS) as ExamModuleSkill[]).flatMap(skill => {
    const group = grouped.get(skill) ?? [];
    const label = SKILLS[skill];
    const modules = [];
    for (let offset = 0; offset < group.length; offset += 4) {
      const part = offset / 4 + 1;
      const suffix = group.length > 4 ? ` · ${part}` : '';
      modules.push({
        id: `${goal}-${level}-${skill}${part > 1 ? `-${part}` : ''}`,
        examSkill: skill,
        title: b(`${exam} · ${labelText(label, 'en')}${suffix}`, `${exam} · ${labelText(label, 'fr')}${suffix}`),
        theme: THEMES[goal][skill],
        courses: group.slice(offset, offset + 4),
      });
    }
    return modules;
  });
}

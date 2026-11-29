import type { CourseAbout, Level } from '../types';
import { b, P, card, dict, gap, hear, lesson, ord, say, write } from './dsl';

type Bilingual = [en: string, fr: string];
type Model = [fr: string, en: string];

interface Situation {
  id: string;
  level: Level;
  title: Bilingual;
  objective: Bilingual;
  language: Bilingual;
  models: [Model, Model];
  passage: Model;
  question: Bilingual;
  options: [string, string, string];
}

export function situation({ id, level, title, objective, language, models, passage, question, options }: Situation) {
  const [first, second] = models;
  const goal = b(...objective);
  const rule = b(...language);
  const comprehension = b(...question);
  const feedback = b(`Key detail: ${options[0]}`, `Le détail à retenir : ${options[0]}`);
  const short = level === 'A1' || level === 'A2';
  const words = short ? [4, 30] : [12, 70];
  const responseTask = b(
    `Respond to this situation in French. ${objective[0]} Use a detail of your own.`,
    `Répondez à cette situation en français. ${objective[1]} Ajoutez un détail de votre choix.`,
  );
  const target = /\[([^\]]+)\]/.exec(second[0]);
  if (!target) throw new Error(`Missing fill target in ${id}`);
  const complete = second[0].replace(target[0], target[1]);
  const [transcript, translation] = passage;
  const withTranslation = `${transcript}\n\n${translation}`;
  const about: CourseAbout = {
    description: goal,
    outcomes: [goal, b('Identify the key detail in a short recording.', 'Repérer le détail décisif dans un court enregistrement.')],
  };
  const lessons = [
    lesson(id, 1, ['language-in-context', 'le-francais-en-situation'], b('Language in context', 'Le français en situation'), goal,
      [goal], 7, [
        card(b(...title), rule, { ex: [first, [complete, second[1]]] }),
        ord(P.order, first[0], { tr: first[1], explain: rule }),
        gap(P.complete, second[0].replace(target[0], '___'), [target[1]], { tr: second[1], explain: rule }),
        say(complete, second[1]),
      ], [rule]),
    lesson(id, 2, ['listen-and-respond', 'ecouter-et-repondre'], b('Listen and respond', 'Écouter et répondre'), goal,
      [b('Identify the key detail, then respond in your own words.', 'Repérer le détail décisif, puis répondre avec vos propres mots.')], 7, [
        hear(passage[0], comprehension, options, { voice: 'm', explain: feedback }),
        card(b('Check the transcript', 'Vérifier avec la transcription'), b(withTranslation, transcript)),
        dict(first[0], { hint: goal }),
        write(b('Use it in context', 'À vous de jouer'), responseTask, words[0], words[1],
          [goal, b('Include a concrete detail.', 'Incluez un détail concret.')], complete, {
            modelNote: b('Use this example as a starting point and add your own detail.', 'Prenez cet exemple comme point de départ et ajoutez votre propre détail.'),
          }),
      ], [rule, feedback]),
  ];
  return { about, lessons };
}

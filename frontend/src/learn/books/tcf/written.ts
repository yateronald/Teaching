// What « Book progress » says about the pages of this book: their topic, and
// the texts written on them (views/topic.tsx keeps them under `write:…`).
import { typo } from '../inside/typo';
import { countOf } from './check';
import { messageOf, storyOf, themeOf } from './views/look';

/** From this many words on, it is a text, and not a first try. */
const A_TEXT = 20;
const topicOf = (id: string) => messageOf(id) ?? storyOf(id) ?? themeOf(id);
const big = (s: string) => s[0].toUpperCase() + s.slice(1);

export function aboutOf(sheet: string) {
  const topic = topicOf(sheet.replace(/-(?:help|write|model|gaps|ex|docs|ideas|who)$/, ''));
  return topic && typo(topic.title[0]);
}

export function textsIn(notes: Record<string, string>) {
  const drawn = (notes['mock:topics'] ?? '').split(' ');
  return Object.entries(notes).flatMap(([key, text]) => {
    // write:<topic, or mock-1>:<the prompt, or the part of the task>
    const [, place, which] = /^write:([^:]+):(\d)$/.exec(key) ?? [];
    if (!place) return [];
    const words = countOf(text);
    const mock = place.startsWith('mock-');
    const id = mock ? drawn[Number(place[5]) - 1] : place;
    const topic = topicOf(id);
    if (words < A_TEXT || !topic) return [];
    const other = !themeOf(id) && which !== '0' ? topic.similar[Number(which) - 1] : null;
    const title = other ? big(other[0]) : topic.title[0];
    return [{ key, sheet: mock ? place : `${place}-write`, title: typo(themeOf(id) ? `${title}, partie ${which}` : title), words }];
  });
}

// Finding a topic by its name, for every view. The topics come with their
// chapters: a chapter that is not open yet has none.
import type { Message, Story, Theme } from '../types';

let messages: Message[] = [], stories: Story[] = [], debates: Theme[] = [];
/** The topics of the chapters that are open, by the name of the chapter. */
export function takeTopics(data: Record<string, unknown>) {
  messages = (data['topics-1'] as Message[] | undefined) ?? [];
  stories = (data['topics-2'] as Story[] | undefined) ?? [];
  debates = (data['topics-3'] as Theme[] | undefined) ?? [];
}

export const messageOf = (id: string) => messages.find(t => t.id === id);
export const storyOf = (id: string) => stories.find(t => t.id === id);
export const themeOf = (id: string) => debates.find(t => t.id === id);
export const topicsOf = (n: number) => (n === 1 ? messages : n === 2 ? stories : debates);

/** The way the test counts: what stands between two spaces, when it holds a letter or a number. */
export const wordsOf = (text: string) => text.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w));

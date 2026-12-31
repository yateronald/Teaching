// What « Book progress » says about the pages of this book: their scene or their theme.
import { typo } from '../inside/typo';
import { sceneOf, themeOf } from './views/look';

export function aboutOf(sheet: string) {
  const id = /^[sd]-\d+/.exec(sheet)?.[0] ?? '';
  const topic = sceneOf(id) ?? themeOf(id);
  return topic && typo(topic.title[0]);
}

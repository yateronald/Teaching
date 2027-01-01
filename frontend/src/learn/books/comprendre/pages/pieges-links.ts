// What to do about each trap, and the page where it is explained: for the pages after a mock test.
import type { Trap } from '../types';

export const CURE: Record<Trap, string> = {
  echo: 'A word came back, and you trusted it. Trust the sense.', intrus: 'It was likely, but nobody had said it. Point at the words.', filet: 'It said more than the document. Watch *tous*, *toujours*, *jamais*.', miette: 'It was true, and it was a detail. Ask what the question is about.',
  miroir: 'It said the opposite. Hunt for *ne… pas*, *sans*, *sauf*, *mais*.', voisin: 'It was somebody else. Keep one line for each person.', calendrier: 'It was before, or later. Put a date on each answer.', lune: 'One half was right. Read the answer to its last word.',
};
export const TO: Record<Trap, string> = { echo: 'pieges-mots', intrus: 'pieges-mots', filet: 'pieges-taille', miette: 'pieges-taille', miroir: 'pieges-envers', voisin: 'pieges-envers', calendrier: 'pieges-moitie', lune: 'pieges-moitie' };

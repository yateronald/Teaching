// The colours of the paint pots, the ones of a title, and where Filou hides in each big picture.
import { C } from './kit';

/** The French name of a colour: the paint, and its shade. */
export const INKS: Record<string, [string, string]> = {
  rouge: [C.red, '#b93520'], bleu: [C.blue, '#2a669f'], jaune: ['#f8c230', '#d9a013'], vert: [C.green, '#2a7343'], orange: ['#f08a24', '#c86a10'], rose: ['#ee88a5', '#cf6485'], noir: ['#262a36', '#12151d'], blanc: ['#fffefb', '#dcd8cc'], marron: ['#85553a', '#633d28'],
};
export const INK_LIST = [C.red, C.blue, C.orange, C.green, C.rose, C.violet];

/** Where Filou hides, for the finger (the picture is 300 by 420). */
export const HIDING: Record<string, [number, number]> = { bonjour: [236, 322], nombres: [232, 206], couleurs: [196, 172], famille: [233, 160], maison: [150, 180], animaux: [214, 286], corps: [232, 300], habits: [196, 226], manger: [92, 256], ecole: [246, 372], jouer: [222, 164], fete: [214, 352] };

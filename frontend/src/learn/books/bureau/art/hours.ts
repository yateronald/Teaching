// The hour and the season of each chapter: the colours of its rooms, and of what one sees outside.
// Celadon stays the thread (doors, lifts, plants, clothes); each floor has its own light.
export interface Hour {
  /** The wall at the back, the walls at the side, the lower part of the walls and its height (cm), the ceiling, the floor and its lines. */
  back: string; side?: string; dado?: [string, number]; ceil: string; floor: string; line: string; tiles?: true;
  /** What the evening puts over the room, and half of it. Without them, it is day. */
  night?: string; half?: string; glow?: number;
  /** Outside: the sky from the top to the bottom, the hill, the roofs and the walls of the town, the trees. */
  sky: string[]; far: string; roof: string; town: string; lit?: string; leaf?: string; blossom?: string; snow?: true; fog?: true; storm?: true; disc?: [x: number, y: number, r: number, f: string];
  /** The sun on the floor. */
  sun?: string;
  /** The ink of what is cut, when it is not the usual one. */
  cut?: string;
}
export const HOUR: Record<string, Hour> = {
  // A Tuesday in February, 17 h 50: rain, and every shade of green.
  annonce: { back: '#fbf8ef', dado: ['#9bc9b4', 84], ceil: '#ece2cc', floor: '#ece2cc', line: '#d9cbae', tiles: true, night: '#6ba79d', half: '#a9cfc6', sky: ['#2f6257', '#3a7468'], far: '#23504a', roof: '#1e463d', town: '#2f6257', lit: '#ffcb45' },
  // The same week, 22 h 30: the whole town is blue.
  cv: { back: '#f4eedd', dado: ['#b9c9df', 84], ceil: '#d7dcea', floor: '#d9b48a', line: '#a97b4e', night: '#4a6aa6', half: '#a8bee2', glow: 1.1, sky: ['#14264d', '#1d3768', '#2b4d86'], far: '#122143', roof: '#1b2f5a', town: '#274273', lit: '#ffcb45', disc: [232, 34, 13, '#f4eedd'], cut: '#0f1c3a' },
  // March, 10 h: frost on the sheds, a white sun.
  entretien: { back: '#f6f8f5', side: '#e2ebeb', dado: ['#d3e2df', 92], ceil: '#e9efee', floor: '#ecd9bb', line: '#d2b48b', sky: ['#dfeaf0', '#eef4f6', '#fdf6e4'], far: '#c6d6db', roof: '#ffffff', town: '#dde4e2', snow: true, sun: '#fff8df', disc: [66, 40, 12, '#ffffff'] },
  // A Monday in April, 8 h 55: the cherry trees of the yard.
  arrivee: { back: '#fdf1e8', side: '#f6ddcf', dado: ['#9bc9b4', 92], ceil: '#fbe8dc', floor: '#eac79c', line: '#cfa06c', sky: ['#bfe0ea', '#dcf0ee', '#fff3da'], far: '#a9cfc0', roof: '#dd9478', town: '#f7dcc0', leaf: '#8cc2a2', blossom: '#f4a6a0', sun: '#fff1bd' },
  // May, 9 h 30: a sky without a cloud.
  courriels: { back: '#d6e8f4', side: '#bdd8ea', dado: ['#8fb9d6', 84], ceil: '#e8f1f6', floor: '#e6c193', line: '#c79a66', sky: ['#7fb8dc', '#a9d2ea', '#dcedf3'], far: '#7fb39a', roof: '#c96f51', town: '#f0dcb8', leaf: '#4f9a6f', sun: '#fff4c9' },
  // June, 14 h 20: 36 degrees, the blinds are down.
  telephone: { back: '#ffe09a', side: '#fbc968', dado: ['#f3a65a', 84], ceil: '#ffefc4', floor: '#f2cf98', line: '#d9a35c', sky: ['#ffd566', '#ffe69c', '#fff6d6'], far: '#e9b45a', roof: '#d9694a', town: '#ffe9bd', leaf: '#8fae5a', sun: '#fffbe0', disc: [210, 26, 18, '#fffdf0'] },
  // September, 18 h 45: the sky turns pink behind the meeting room.
  reunion: { back: '#fbe0d6', side: '#f0b9ab', dado: ['#d9836f', 92], ceil: '#e8b3ab', floor: '#b97a4c', line: '#8d5432', night: '#dfaebf', half: '#f7dad4', glow: 1, sky: ['#6d4a7c', '#c0618a', '#f08d7f', '#ffc182'], far: '#5a3a63', roof: '#4a2f55', town: '#8a4f74', lit: '#ffd77a', disc: [84, 74, 15, '#ffe4a6'] },
  // October, 16 h: the fire of the workshop, on brick and brass.
  expliquer: { back: '#f3c25f', side: '#d9973f', dado: ['#b9683a', 110], ceil: '#7a4a2a', floor: '#c4895a', line: '#94603a', tiles: true, night: '#b06a3c', half: '#efb77a', glow: 1.1, sky: ['#f2b45e', '#fbd48c'], far: '#c97b45', roof: '#8a4630', town: '#e2a466', leaf: '#d9702f', sun: '#ffe7a0' },
  // November, 10 h 15: fog outside; inside, wood and coral.
  cafe: { back: '#f3dfc4', side: '#dcb98f', dado: ['#cd935d', 100], ceil: '#ead0ac', floor: '#a9693f', line: '#814b2b', sky: ['#d5d9d3', '#e2e4dd', '#eeede4'], far: '#c6cdc7', roof: '#bcc3bd', town: '#d3d7d0', leaf: '#c98a4b', fog: true, sun: '#fff0cf' },
  // The 8th of December, 17 h 40: a storm, and the wrong address.
  tempete: { back: '#dfe0ee', dado: ['#a9acd0', 100], ceil: '#6d6f9c', floor: '#c3b6b0', line: '#8f8496', tiles: true, night: '#5a5c98', half: '#a8abd8', glow: 1.15, sky: ['#23244a', '#383a6b', '#55588f'], far: '#1d1e3f', roof: '#2a2b55', town: '#40437a', lit: '#ffcb45', cut: '#1c1d3f', storm: true },
  // January, 17 h: snow on the sheds, the last blue light.
  bilan: { back: '#f1ece2', side: '#d8d6d6', dado: ['#c98d58', 100], ceil: '#dcdfe4', floor: '#b57f50', line: '#8a5a35', night: '#7f9cc4', half: '#c4d3e8', glow: 1.1, sky: ['#4f6f9f', '#83a1c8', '#c9d6e6'], far: '#6b88b0', roof: '#eef3f8', town: '#8fa8c9', lit: '#ffcf63', snow: true },
  // An evening in June, 21 h 15, on the roof.
  toit: { back: '#fbe0d6', dado: ['#9bc9b4', 84], ceil: '#fbe8dc', floor: '#d9a877', line: '#b07a4a', night: '#c08aa0', half: '#f5cdb8', sky: ['#5b4a86', '#b8608f', '#f47f73', '#ffb36b', '#ffdf9a'], far: '#7b4a78', roof: '#8a4a5f', town: '#c96a72', lit: '#ffdf8a', leaf: '#4d7a63', disc: [231, 74, 15, '#fff0b8'] },
  // Under the street: no season, and all of them.
  classeur: { back: '#9bc9b4', dado: ['#5b9b86', 84], ceil: '#2f6257', floor: '#ece2cc', line: '#d9cbae', tiles: true, night: '#7fb5aa', half: '#c9e2da', glow: 1.1, sky: ['#2f6257'], far: '#1e463d', roof: '#1e463d', town: '#2f6257' },
};

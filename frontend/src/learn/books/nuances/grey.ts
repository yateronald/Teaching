// The grey words, French and English, and the pages where their shades are: what one types in the colour chart.
const FAMILIES: [string, string][] = [
  ['good nice bon bonne', 'bon-table bon-film bon-gens bon-accords'], ['well bien', 'bon-bien bon-duel'], ['bad mauvais mauvaise', 'mauvais-film mauvais-table mauvais-gens mauvais-accords'], ['badly wrong mal', 'mauvais-mal mauvais-duel'],
  ['beautiful pretty beau belle', 'beau-vue beau-gens beau-accords beau-duel'], ['ugly laid laide', 'beau-laid'], ['happy glad content contente heureux', 'content-joie'], ['sad triste', 'content-triste'], ['angry colere fache', 'content-colere content-duel content-plainte'], ['tired fatigue fatiguee', 'content-fatigue'], ['afraid scared fear peur', 'content-peur'],
  ['big large tall grand grande gros grosse', 'grand-grand grand-duel grand-accords'], ['small little petit petite', 'grand-petit'], ['many much lot beaucoup', 'grand-beaucoup'], ['few peu', 'grand-peu grand-presque'],
  ['say tell speak talk dire parler', 'dire-volume dire-duel dire-ensemble dire-info dire-secret dire-dire dire-silence'], ['do make faire', 'faire-mains faire-soin faire-travail faire-mesures'], ['put mettre', 'faire-mettre faire-duel'], ['have get avoir', 'faire-avoir'],
  ['go walk aller marcher', 'aller-pas aller-trajet'], ['fall tomber', 'aller-chute'], ['leave partir', 'aller-partir'], ['come arrive back bring venir arriver', 'aller-arriver aller-retour aller-duel'],
  ['see look watch voir', 'voir-regard voir-voir'], ['think penser', 'voir-opinion voir-reflechir'], ['know understand savoir comprendre', 'voir-duel voir-comprendre'], ['remember', 'voir-souvenir'],
  ['like love aimer', 'aimer-aimer aimer-duel'], ['want vouloir', 'aimer-vouloir'], ['ask demander', 'aimer-demander'], ['help aider', 'aimer-aider aimer-service'],
  ['thing things chose', 'chose-chose'], ['people friend friends gens', 'chose-gens'], ['work job travail', 'chose-travail'], ['money argent', 'chose-argent'], ['problem probleme', 'chose-probleme'], ['car', 'chose-voiture'],
  ['very tres', 'mots-tres'], ['and then et', 'mots-et'], ['because reason parce', 'mots-raison mots-duel'], ['but mais', 'mots-mais'], ['so therefore donc', 'mots-donc'],
];
/** The pages of a grey word, or none. `word`: without capitals nor accents. */
export const familyOf = (word: string): string[] => FAMILIES.find(([words]) => words.split(' ').includes(word))?.[1].split(' ') ?? [];

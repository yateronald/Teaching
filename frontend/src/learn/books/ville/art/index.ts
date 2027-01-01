// The pictures, by their names. Those of a chapter are loaded with it, and each one is drawn once.
import { useEffect, useSyncExternalStore, type ComponentType, type ReactNode } from 'react';

export type Scene = (p: { half?: 'l' | 'r' }) => ReactNode;
export interface Art { /** The first page. */ open: ComponentType<{ on: boolean }>; scenes: Record<string, Scene>; /** Small figures, 120 x 100. */ figs?: Record<string, ComponentType>; /** The strip above a dialogue. */ pics?: Record<string, ComponentType> }
const LOAD: Record<string, () => Promise<{ default: Art }>> = {
  matin: () => import('./ch/matin'),
  cafe: () => import('./ch/cafe'),
  corps: () => import('./ch/corps'),
  armoire: () => import('./ch/armoire'),
  immeuble: () => import('./ch/immeuble'),
  rue: () => import('./ch/rue'),
  marche: () => import('./ch/marche'),
  classe: () => import('./ch/classe'),
  docteur: () => import('./ch/docteur'),
  terrasse: () => import('./ch/terrasse'),
  gare: () => import('./ch/gare'),
  vert: () => import('./ch/vert'),
  saisons: () => import('./ch/saisons'),
  nuit: () => import('./ch/nuit'),
  dico: () => import('./ch/dico'),
};
/** The chapter that has each picture. */
const HOME: Record<string, string> = Object.fromEntries(Object.entries({
  matin: 'maison chambre leo debout',
  cafe: 'table cuisine placard cours gouts',
  corps: 'geant bains tablette miroirs photo',
  armoire: 'armoire lessive couture essayage vitrine',
  immeuble: 'immeuble famille photomaton escalier voisins',
  rue: 'rue plan chemin',
  marche: 'marche etals poids argent nombres',
  classe: 'classe cartable ecran etude tableau',
  docteur: 'hopital remedes patients radio',
  terrasse: 'terrasse carte service petitsmots avis',
  gare: 'gare panneau quai port valise france',
  vert: 'vert plein manege herbe foret',
  saisons: 'saisons roue semaine temps meteo timbres match',
  nuit: 'nuit questions concert ciel soir pigeon',
  dico: 'atelier chezvous',
}).flatMap(([c, list]) => list.split(' ').map(s => [s, c])));
export const homeOf = (scene: string) => HOME[scene] ?? scene;
/** Two halves of one picture, when it is 1000 wide. */
const once = (draw: Scene): Scene => { const kept = new Map<string | undefined, ReactNode>(); return ({ half }) => { if (!kept.has(half)) kept.set(half, draw({ half })); return kept.get(half); }; };

const arts = new Map<string, Art>(), asked = new Set<string>(), ears = new Set<() => void>();
const listen = (f: () => void) => { ears.add(f); return () => { ears.delete(f); }; };
export function fetchArt(c: string) {
  if (asked.has(c) || !LOAD[c]) return;
  asked.add(c);
  LOAD[c]().then(m => { arts.set(c, { ...m.default, scenes: Object.fromEntries(Object.entries(m.default.scenes).map(([k, d]) => [k, once(d)])) }); ears.forEach(f => f()); }, () => { asked.delete(c); });
}
/** The drawings of a chapter; nothing until they are there. */
export function useArt(c: string): Art | undefined {
  useEffect(() => { fetchArt(c); }, [c]);
  return useSyncExternalStore(listen, () => arts.get(c), () => undefined);
}
export const sceneOf = (name: string): Scene | undefined => arts.get(homeOf(name))?.scenes[name];
export const useScene = (name: string): Scene | undefined => useArt(homeOf(name))?.scenes[name];

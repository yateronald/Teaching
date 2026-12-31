import { memo, type ReactNode } from 'react';
import { BAGGAGE } from './things1';
import { AIRPORT } from './things2';
import { STATION } from './things3';
import { TOWN, TOWN2 } from './things4';
import { ROOM } from './things5';
import { TABLE } from './things6';
import { SOUK } from './things7';
import { SIGHTS } from './things8';
import { TROUBLE } from './things9';
import { HEALTH } from './things10';
import { HOME } from './things11';
import { MEMORY } from './things12';

export const THINGS: Record<string, ReactNode> = { ...BAGGAGE, ...AIRPORT, ...STATION, ...TOWN, ...TOWN2, ...ROOM, ...TABLE, ...SOUK, ...SIGHTS, ...TROUBLE, ...HEALTH, ...HOME, ...MEMORY };
export const Thing = memo(function Thing({ id, className = '' }: { id: string; className?: string }) {
  return <svg viewBox="-34 -34 68 68" className={`vy-thing ${className}`} aria-hidden="true">{THINGS[id]}</svg>;
});

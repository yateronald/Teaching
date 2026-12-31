// All the pictures of the cards, by their name.
import type { ComponentType } from 'react';
import { C01 } from './cards/c01';
import { C03 } from './cards/c03';
import { C04 } from './cards/c04';
import { C05 } from './cards/c05';
import { C06 } from './cards/c06';
import { C07 } from './cards/c07';
import { C08 } from './cards/c08';
import { C09 } from './cards/c09';
import { C10 } from './cards/c10';
import { C11 } from './cards/c11';
import { C12 } from './cards/c12';

export const PICS: Record<string, ComponentType> = { ...C01, ...C03, ...C04, ...C05, ...C06, ...C07, ...C08, ...C09, ...C10, ...C11, ...C12 };
/** Those that take the whole height of their card: the people, with two heads. */
export const TALL = new Set(['father', 'mother', 'mayor', 'fool', 'saint', 'count', 'aunt', 'redhead', 'master']);

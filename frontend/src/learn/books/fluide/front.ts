// Before the first chapter, and after the last one.
import type { Sheet } from '../inside/types';

const page = (id: string, opens?: true): Sheet => ({ id, full: true, ...(opens ? { opens } : {}), blocks: [{ k: 'view', id }] });
export const FRONT: Sheet[] = [page('bookplate'), page('title'), page('contents', true), page('guide'), page('signs', true), page('tools')];
export const BACK: Sheet[] = [page('courbe', true), page('colophon')];

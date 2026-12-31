// Before the first chapter, and after the last one.
import type { Sheet } from '../inside/types';

const page = (id: string, view: string, opens?: true): Sheet => ({ id, full: true, ...(opens ? { opens } : {}), blocks: [{ k: 'view', id: view }] });
export const FRONT: Sheet[] = [page('bookplate', 'bookplate'), page('title', 'title'), page('contents', 'contents', true), page('guide', 'guide')];
export const BACK: Sheet[] = [page('tour', 'tour', true), page('colophon', 'colophon')];

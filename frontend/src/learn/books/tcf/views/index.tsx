// The pieces that only this book has, by the name its pages call them.
import type { Book } from '../../inside/types';
import '../../inside/pages.css';
import '../tcf.css';
import { Colophon } from './ends';
import { Bookplate, Contents, Guide, Inks, TitlePage } from './front';
import { Clock60, Mock, Plan } from './kit';
import { Counter, Letter, Scales, Scene, Tasks } from './method';
import { Checklist, Drawers, Notes, SelfGrid, Sources, SourcesNote, TemplateView } from './shared';
import { Index, TopicTop, Write } from './topic';

export const VIEWS: Book['views'] = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, inks: Inks,
  tasks: Tasks, 'sources-note': SourcesNote, counter: Counter, letter: Letter, scene: Scene, template: TemplateView, scales: Scales, drawers: Drawers,
  topic: TopicTop, index: Index, write: Write, notes: Notes,
  clock60: Clock60, checklist: Checklist, self: SelfGrid, plan: Plan, mock: Mock, sources: Sources, colophon: Colophon,
};

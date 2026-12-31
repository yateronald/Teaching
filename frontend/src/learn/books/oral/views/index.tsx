// The pieces that only this book has, by the name its pages call them.
import type { Book } from '../../inside/types';
import '../../inside/pages.css';
import '../../tcf/tcf.css';
import '../oral.css';
import { Checklist, Drawers, Notes, SelfGrid, Sources, SourcesNote, TemplateView } from '../../tcf/views/shared';
import { Colophon } from './ends';
import { Bookplate, Contents, Guide, Inks, TitlePage } from './front';
import { Mock, Ten, Weeks } from './kit';
import { Choice, Parts, Stages } from './method';
import { Play, Prepare } from './play';
import { Draw, PlanPage, Speak } from './talk';
import { Index, Questions, Top } from './top';

export const VIEWS: Book['views'] = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, inks: Inks,
  parts: Parts, small: SourcesNote, stages: Stages, template: TemplateView, choice: Choice,
  top: Top, index: Index, questions: Questions, prepare: Prepare, play: Play, plan: PlanPage, speak: Speak, draw: Draw,
  drawers: Drawers, ten: Ten, checklist: Checklist, self: SelfGrid, weeks: Weeks, mock: Mock, sources: Sources, notes: Notes, colophon: Colophon,
};

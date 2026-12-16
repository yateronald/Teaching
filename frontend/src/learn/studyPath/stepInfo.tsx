// What a step of a study path looks like in a list: its icon, and whether it can be watched.
import type { ReactNode } from 'react';
import { BookOutlined, CustomerServiceOutlined, EditOutlined, PlayCircleFilled, ReadOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { LEVELS } from '../types';
import { getCourseVideo, hasCourseVideo } from '../video/courseVideos';
import type { StudyStep, StudyStepKind } from './types';

export const STEP_ICON: Record<StudyStepKind, ReactNode> = {
  course: <BookOutlined />,
  listen: <CustomerServiceOutlined />,
  read: <ReadOutlined />,
  write: <EditOutlined />,
  game: <PlayCircleFilled />,
  checkpoint: <ThunderboltOutlined />,
};

/** A course that can also be watched; in a levelled course, only the levels its video teaches. */
export const stepHasVideo = ({ source }: StudyStep) => (source.type === 'ladder'
  ? !!getCourseVideo(source.id)?.parts.some(p => p.lessonId === `${source.id}-${LEVELS.indexOf(source.level) + 1}`)
  : source.type === 'course' && hasCourseVideo(source.id));

import type { ChapterContent } from '../chapter';
import type { Topic } from '../topics';
import { anatomy } from './anatomy';
import { equipment } from './equipment';
import { firmware } from './firmware';
import { fundamentals } from './fundamentals';
import { power } from './power';
import { radio } from './radio';
import { simulators } from './simulators';
import { testing } from './testing';
import { video } from './video';
import { workbench } from './workbench';

export const content: Record<Topic['id'], ChapterContent> = {
  anatomy,
  equipment,
  firmware,
  fundamentals,
  power,
  radio,
  simulators,
  testing,
  video,
  workbench,
};

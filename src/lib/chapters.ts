import { lessons, lessonTrails, type Lesson } from '../data/lessons';
import type { Topic } from '../data/topics';
import { simulatorSections } from '../data/simulator-sections';

// Reading order can differ from the published URLs.
const radioOrder = [
  'channels',
  'waves',
  'frequency',
  'wavelength',
  'antennas',
  'surroundings',
  'reflection',
  'electricity',
];
const radioParents: Record<string, string> = {
  frequency: 'waves',
  reflection: 'surroundings',
};

export function chapterEntries(id: Topic['id']) {
  const root = 'knowledge/' + id;
  const items: Lesson[] = [...lessons[id]];
  if (id === 'simulators') {
    for (const section of simulatorSections)
      items.push({
        id: section.id,
        title: section.title,
        paragraphs: [section.intro],
      });
  }
  const entries = lessonTrails(items).map((nodes) => {
    const lesson = nodes.at(-1)!;
    return {
      lesson,
      path: root + '/' + nodes.map((n) => n.id).join('/'),
      parent: (id === 'radio' && radioParents[lesson.id]) || nodes.at(-2)?.id,
    };
  });
  if (id === 'radio') {
    const rank = (item: Lesson) => {
      const position = radioOrder.indexOf(item.id);
      return position === -1 ? radioOrder.length : position;
    };
    entries.sort((a, b) => rank(a.lesson) - rank(b.lesson));
  }
  return entries;
}
export type ChapterEntry = ReturnType<typeof chapterEntries>[number];

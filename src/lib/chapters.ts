import type {
  Bilingual,
  ChapterContent,
  Lesson,
  Source,
} from '../data/chapter';
import { content } from '../data/chapters';
import { topics, type Topic } from '../data/topics';

interface Crumb {
  title: Bilingual;
  path: string;
}
export interface ChapterEntry {
  lesson: Lesson;
  path: string;
  slug: string;
  parent?: string;
  depth: number;
  trail: Crumb[];
  position: number;
  sources: readonly Source[];
}

export function buildChapter(topic: Topic, data: ChapterContent) {
  const root = 'knowledge/' + topic.id;
  const references = (id: string, source?: Source) =>
    data.referencesFor?.(id, source) ?? [source ?? topic.source];
  const entries: ChapterEntry[] = [];
  const byId = new Map<string, ChapterEntry>();
  const byPath = new Map<string, ChapterEntry>();

  function visit(nodes: readonly Lesson[], parent?: ChapterEntry) {
    for (const lesson of nodes) {
      const { id } = lesson;
      if (!/^[a-z0-9-]+$/.test(id) || id === 'intro' || byId.has(id))
        throw new Error(`${root}: invalid or duplicate lesson ${id}`);
      const slug =
        lesson.publishedPath ?? (parent ? parent.slug + '/' : '') + id;
      if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(slug) || byPath.has(slug))
        throw new Error(`${root}: invalid or duplicate path ${slug}`);
      const entry: ChapterEntry = {
        lesson,
        slug,
        path: root + '/' + slug,
        parent: parent?.lesson.id,
        depth: parent ? parent.depth + 1 : 0,
        trail: [],
        position: entries.length,
        sources: references(id, lesson.detail?.reference),
      };
      entries.push(entry);
      byId.set(id, entry);
      byPath.set(slug, entry);
      if (lesson.children) visit(lesson.children, entry);
    }
  }
  visit(data.lessons);

  function resolve(id: string) {
    const entry = byId.get(id);
    if (!entry) throw new Error(`${root}: unknown lesson ${id}`);
    return entry;
  }
  // Breadcrumbs and search follow published paths, even after a topic moves.
  for (const entry of entries) {
    let prefix = '';
    for (const segment of entry.slug.split('/')) {
      prefix = prefix ? prefix + '/' + segment : segment;
      const page = byPath.get(prefix);
      if (!page) throw new Error(`${root}: missing parent page ${prefix}`);
      entry.trail.push({ title: page.lesson.title, path: page.path });
    }
    const related = entry.lesson.detail?.related;
    if (related) resolve(related);
    if (entry.lesson.next) resolve(entry.lesson.next);
  }
  const termIds = new Set<string>();
  const terms = data.terms.map((term) => {
    if (!/^[a-zA-Z0-9-]+$/.test(term.id) || termIds.has(term.id))
      throw new Error(`${root}: invalid or duplicate term ${term.id}`);
    termIds.add(term.id);
    return { term, target: resolve(term.lesson) };
  });
  const first = data.first ? resolve(data.first) : entries[0];
  return {
    topic,
    root,
    intro: data.intro,
    entries,
    terms,
    first,
    byId,
    bridge: data.bridge,
    sources: [...references('intro'), ...(data.reading ?? [])],
  };
}
export type Chapter = ReturnType<typeof buildChapter>;
export const chapters = topics.map((topic) =>
  buildChapter(topic, content[topic.id]),
);

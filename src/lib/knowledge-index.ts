import { controls } from '../data/transmitter-map';
import { menuGuide, radios } from '../data/transmitter';
import { chapters } from './chapters';
import { environments } from '../data/radio-study';
import { searchWords } from './search-term';
import type { CustomRecord } from 'pagefind';
import { firmwareMedia, inavNote } from '../data/firmware-media';
import { simulators, accessLabels, goals } from '../data/simulators';
import { simulatorExercises } from '../data/simulator-exercises';
import { locales, pageUrl } from './i18n';

export function knowledgeRecords(): CustomRecord[] {
  const records: CustomRecord[] = [];
  for (const locale of locales) {
    const i = locale === 'uk' ? 0 : 1;
    for (const { topic, root, intro, terms, entries } of chapters) {
      const category = topic.title[locale];
      function add(
        path: string,
        title: string,
        trail: string[],
        body: string[],
        options: { anchor?: string; alias?: string } = {},
      ) {
        const href =
          pageUrl(locale, path) + (options.anchor ? '#' + options.anchor : '');
        records.push({
          language: locale,
          url: href,
          content: body.join('\n'),
          meta: {
            title,
            trail: trail.join(' / '),
            ...(options.alias && { alias: options.alias }),
          },
          filters: {
            topic: [topic.id],
            word: searchWords(
              [title, ...trail, options.alias ?? '', ...body].join(' '),
              locale,
            ),
          },
        });
      }
      add(
        root,
        category,
        [],
        [
          topic.summary[locale],
          intro[i],
          topic.question[locale],
          topic.note[locale],
          ...(topic.id === 'radio'
            ? environments.map((item) => item.note[i])
            : []),
        ],
        { alias: topic.title[locale === 'uk' ? 'en' : 'uk'] },
      );
      for (const { lesson: node, path, trail } of entries) {
        const extra: string[] = [];
        if (topic.id === 'equipment') {
          if (node.id === 'radios')
            extra.push(...radios.map((r) => r.name + ' ' + r[locale]));
          if (node.id === 'controls')
            extra.push(
              'RadioMaster TX16S MK3',
              ...controls.map((c) => c.id + ' ' + c.note[i]),
            );
          if (node.id === 'menu')
            extra.push(...menuGuide.map((m) => m.title + ' ' + m.note[i]));
        }
        const ancestors = [
          category,
          ...trail.slice(0, -1).map((n) => n.title[i]),
        ];
        add(
          path,
          node.title[i],
          ancestors,
          [
            ...extra,
            ...node.paragraphs.map((p) => p[i]),
            node.detail?.caption?.[i] ?? '',
          ],
          { alias: node.title[1 - i] },
        );
        if (topic.id === 'firmware') {
          const context = [...ancestors, node.title[i]];
          if (node.id === 'versions-and-backups')
            add(
              path,
              inavNote.title[locale],
              context,
              [inavNote.text[locale]],
              {
                anchor: inavNote.id,
              },
            );
          for (const item of firmwareMedia.filter(
            (media) => media.lesson === node.id,
          ))
            add(
              path,
              item.name,
              context,
              [
                item.description[locale],
                ...item.previews.map((p) => p.caption[locale]),
              ],
              { anchor: item.id },
            );
        }
        if (node.block === 'catalog') {
          for (const item of simulators)
            add(
              path,
              item.name,
              [...ancestors, node.title[i]],
              [
                item.description[locale],
                ...item.goals.map((goal) => goals[goal][i]),
                item.platforms.join(' / '),
                accessLabels[item.access][locale],
                ...item.previews.map((p) => p.caption[locale]),
              ],
              { anchor: item.id },
            );
        } else if (node.block === 'practice') {
          for (const item of simulatorExercises)
            add(
              path,
              item.title[i],
              [...ancestors, node.title[i]],
              [item.text[i], item.check[i]],
              {
                anchor: item.id,
                alias: item.title[1 - i],
              },
            );
        }
      }
      for (const { term } of terms) {
        add(
          root,
          [term.code, term.name[i]].filter(Boolean).join(' · '),
          [category],
          [term.definition[i], term.name[1 - i]],
          { anchor: 'term-' + term.id, alias: term.name[1 - i] },
        );
      }
    }
  }
  return records;
}

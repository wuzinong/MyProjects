import type {
  Chapter,
  Civilization,
  Snapshot,
  Source,
} from '../src/domain/types.ts'
import { event, text } from './authoring.ts'
import type { EventDefinition } from './authoring.ts'
import { entityDefinitions } from './civilizations.ts'
import { ancientChapters } from './ancient-chapters.ts'
import { medievalChapters } from './medieval-chapters.ts'
import { modernChapters } from './modern-chapters.ts'

export function expandCatalog(
  civilizations: Civilization[],
  snapshots: Snapshot[],
  chapters: Chapter[],
  sources: Source[],
  shapes: Record<string, number[][]>,
) {
  const palette = [
    '#d7b779',
    '#86b9a7',
    '#b398c1',
    '#9bb5d0',
    '#c8957d',
    '#b9be8a',
  ]
  const wikiSource = (id: string, title: string) => {
    sources.push({
      id,
      title,
      publisher: 'Wikipedia contributors',
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`,
    })
    return id
  }
  for (const [index, definition] of entityDefinitions.entries()) {
    const [id, zh, en, kind, region, start, end, polygon, article] = definition
    civilizations.push({
      id,
      name: text(zh, en),
      kind,
      region,
      active: { start, end },
      color: palette[index % palette.length],
    })
    shapes[id] = polygon
    wikiSource(`civilization-${id}`, article)
  }
  const toEvent = ([
    id,
    civilization,
    start,
    end,
    zh,
    en,
    summaryZh,
    summaryEn,
    article,
    approximate,
  ]: EventDefinition) => {
    const sourceId = wikiSource(`event-${id}`, article)
    return event(
      id,
      civilization,
      start,
      end,
      text(zh, en),
      text(summaryZh, summaryEn),
      [sourceId],
      approximate,
    )
  }
  for (const [year, id, zh, en, start, end, ids, rows] of [
    ...ancientChapters,
    ...medievalChapters,
    ...modernChapters,
  ]) {
    snapshots.push({
      id,
      year,
      name: text(zh, en),
      period: { start, end },
      presences: ids.map((civilizationId) => {
        const civilization = civilizations.find(
          (item) => item.id === civilizationId,
        )!
        const original = snapshots
          .flatMap((snapshot) => snapshot.presences)
          .find((presence) => presence.civilizationId === civilizationId)
        const sourceIds = entityDefinitions.some(
          (item) => item[0] === civilizationId,
        )
          ? [`civilization-${civilizationId}`]
          : original!.sourceIds
        return {
          civilizationId,
          sourceIds,
          summary: text(
            `${civilization.name.zh}在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。`,
            `${civilization.name.en} was present at this node. Events are curated for the stated period; the area marks only a schematic core region.`,
          ),
        }
      }),
    })
    chapters.push({ snapshotId: id, events: rows.map(toEvent) })
  }
  const additions: Record<string, EventDefinition[]> = {
    'bce-3500': [
      [
        'naqada-two',
        'egypt',
        -3500,
        -3200,
        '涅伽达二期文化',
        'Naqada II culture',
        '墓葬与手工艺显示尼罗河流域区域交流的增长。',
        'Burials and crafts indicate growing regional exchange in the Nile valley.',
        'Naqada II',
        true,
      ],
      [
        'mehrgarh-crafts',
        'indus',
        -5000,
        -3500,
        '梅尔加赫的农业与手工艺',
        'Farming and crafts at Mehrgarh',
        '聚落遗存记录了印度河地区早期农业与生产活动。',
        'Settlement remains document early farming and production in the Indus region.',
        'Mehrgarh',
        true,
      ],
    ],
    'bce-2500': [
      [
        'djoser-pyramid',
        'egypt',
        -2667,
        -2648,
        '左塞尔阶梯金字塔',
        'Djoser’s Step Pyramid',
        '萨卡拉的建筑群展示了早期大型石构建筑实践。',
        'The Saqqara complex demonstrates early monumental building in stone.',
        'Pyramid of Djoser',
        true,
      ],
    ],
    'ce-0800': [
      [
        'an-lushan',
        'tang',
        755,
        763,
        '安史之乱',
        'The An Lushan Rebellion',
        '叛乱及战后变化重塑了唐代中央与地方的关系。',
        'Rebellion and its aftermath reshaped relations between the Tang center and its regions.',
        'An Lushan Rebellion',
      ],
      [
        'verdun',
        'carolingian',
        843,
        843,
        '凡尔登条约',
        'The Treaty of Verdun',
        '王朝继承者以条约划分加洛林统治的诸地。',
        'Dynastic heirs divided Carolingian realms by treaty.',
        'Treaty of Verdun',
      ],
      [
        'diamond-sutra',
        'tang',
        868,
        868,
        '有纪年的金刚经印本',
        'A dated printed Diamond Sutra',
        '保存的卷轴为研究早期木版印刷提供了重要实物。',
        'The surviving scroll is important physical evidence for early woodblock printing.',
        'Diamond Sutra',
      ],
    ],
  }
  for (const [id, rows] of Object.entries(additions))
    chapters
      .find((chapter) => chapter.snapshotId === id)!
      .events.push(...rows.map(toEvent))
  snapshots.find((snapshot) => snapshot.id === 'ce-0800')!.period = {
    start: 700,
    end: 900,
  }
  sources.push(
    {
      id: 'un-official',
      title: 'History of the United Nations',
      publisher: 'United Nations',
      url: 'https://www.un.org/en/about-us/history-of-the-un',
    },
    {
      id: 'wto-official',
      title: 'China and the WTO',
      publisher: 'World Trade Organization',
      url: 'https://www.wto.org/english/thewto_e/countries_e/china_e.htm',
    },
  )
  chapters
    .find((chapter) => chapter.snapshotId === 'ce-1945')!
    .events.find((item) => item.id === 'un-founded')!
    .sourceIds.unshift('un-official')
  chapters
    .find((chapter) => chapter.snapshotId === 'ce-2000')!
    .events.find((item) => item.id === 'china-wto')!
    .sourceIds.unshift('wto-official')
  const writingSource = wikiSource('early-writing-reference', 'Proto-cuneiform')
  const baghdadSource = wikiSource('baghdad-reference', 'History of Baghdad')
  chapters
    .find((chapter) => chapter.snapshotId === 'bce-3500')!
    .events.find((item) => item.id === 'early-writing')!
    .sourceIds.push(writingSource)
  chapters
    .find((chapter) => chapter.snapshotId === 'ce-0800')!
    .events.find((item) => item.id === 'baghdad-founded')!
    .sourceIds.push(baghdadSource)
  chapters
    .find((chapter) => chapter.snapshotId === 'bce-3000')!
    .events.find((item) => item.id === 'papyrus')!
    .sourceIds.push('ancient')
  chapters
    .find((chapter) => chapter.snapshotId === 'bce-3500')!
    .events.find((item) => item.id === 'uruk-urban')!
    .sourceIds.push('event-sumer-temples')
  snapshots.sort((a, b) => a.year - b.year)
}

import type {
  Atlas,
  Chapter,
  Civilization,
  Regions,
  Snapshot,
  Source,
} from '../src/domain/types.ts'
import { text, event } from './authoring.ts'
import { expandCatalog } from './expand-catalog.ts'
import { orientRings } from '../src/domain/ring-winding.ts'

export const sources: Source[] = [
  {
    id: 'sumer',
    title: 'Sumer',
    publisher: 'Encyclopaedia Britannica',
    url: 'https://www.britannica.com/place/Sumer',
  },
  {
    id: 'ancient',
    title: 'Timeline of ancient history',
    publisher: 'Wikipedia contributors (reference overview)',
    url: 'https://en.wikipedia.org/wiki/Timeline_of_ancient_history',
  },
  {
    id: 'liangzhu',
    title: 'Archaeological Ruins of Liangzhu City',
    publisher: 'UNESCO World Heritage Centre',
    url: 'https://whc.unesco.org/en/list/1592/',
  },
  {
    id: 'medieval',
    title: 'Timeline of post-classical history',
    publisher: 'Wikipedia contributors (reference overview)',
    url: 'https://en.wikipedia.org/wiki/Timeline_of_post-classical_history',
  },
]
export const civilizations: Civilization[] = [
  {
    id: 'sumer',
    name: text('苏美尔及乌鲁克文化', 'Sumer and Uruk culture'),
    kind: 'civilization',
    region: 'west-asia',
    color: '#d7b779',
    active: { start: -4500, end: -1900 },
  },
  {
    id: 'egypt',
    name: text('古埃及', 'Ancient Egypt'),
    kind: 'civilization',
    region: 'africa',
    color: '#86b9a7',
    active: { start: -4000, end: -30 },
  },
  {
    id: 'indus',
    name: text('印度河流域文化', 'Indus valley cultures'),
    kind: 'civilization',
    region: 'south-asia',
    color: '#b398c1',
    active: { start: -7000, end: -1300 },
  },
  {
    id: 'liangzhu',
    name: text('良渚文化', 'Liangzhu culture'),
    kind: 'civilization',
    region: 'east-asia',
    color: '#9bb5d0',
    active: { start: -3300, end: -2300 },
  },
  {
    id: 'tang',
    name: text('唐朝', 'Tang dynasty'),
    kind: 'state',
    region: 'east-asia',
    color: '#c8957d',
    active: { start: 618, end: 907 },
  },
  {
    id: 'abbasid',
    name: text('阿拔斯王朝', 'Abbasid Caliphate'),
    kind: 'polity',
    region: 'west-asia',
    color: '#d7b779',
    active: { start: 750, end: 1258 },
  },
  {
    id: 'carolingian',
    name: text('加洛林王朝', 'Carolingian realms'),
    kind: 'polity',
    region: 'europe',
    color: '#86b9a7',
    active: { start: 751, end: 888 },
  },
]
const areaNotes = text(
  '依据文献所述核心活动地区绘制的概略色块，不表达精确疆界、完整影响范围或主权。',
  'A schematic area around documented core regions, not an exact border, a complete sphere of influence, or a sovereignty claim.',
)
const shapes: Record<string, number[][]> = {
  sumer: [
    [42, 34],
    [45, 34.5],
    [48.5, 31],
    [48, 29.5],
    [45, 30],
    [42, 34],
  ],
  egypt: [
    [29, 31.5],
    [33, 31.5],
    [34, 25],
    [32, 22],
    [30, 25],
    [29, 31.5],
  ],
  indus: [
    [66, 30],
    [71, 33],
    [76, 30],
    [73, 24],
    [68, 23],
    [66, 30],
  ],
  liangzhu: [
    [118, 32],
    [122, 32],
    [122, 29],
    [119, 28.5],
    [118, 32],
  ],
  tang: [
    [104, 40],
    [116, 40],
    [121, 33],
    [116, 26],
    [105, 28],
    [100, 34],
    [104, 40],
  ],
  abbasid: [
    [37, 37],
    [45, 39],
    [54, 35],
    [50, 29],
    [43, 28],
    [37, 31],
    [37, 37],
  ],
  carolingian: [
    [-3, 48],
    [5, 53],
    [12, 51],
    [16, 47],
    [12, 43],
    [4, 44],
    [-3, 48],
  ],
}
export const snapshots: Snapshot[] = [
  {
    id: 'bce-3500',
    year: -3500,
    period: { start: -4000, end: -3000 },
    name: text('最初的城市', 'The first cities'),
    presences: [
      {
        civilizationId: 'sumer',
        summary: text(
          '南部美索不达米亚的城市与灌溉社会逐渐发展。',
          'Cities and irrigation communities developed in southern Mesopotamia.',
        ),
        sourceIds: ['sumer'],
      },
      {
        civilizationId: 'egypt',
        summary: text(
          '尼罗河流域的前王朝聚落与区域网络。',
          'Predynastic settlements and regional networks in the Nile valley.',
        ),
        sourceIds: ['ancient'],
      },
      {
        civilizationId: 'indus',
        summary: text(
          '印度河地区的农业聚落，尚非成熟哈拉帕城市体系。',
          'Farming settlements in the Indus region, before the mature Harappan urban system.',
        ),
        sourceIds: ['ancient'],
      },
    ],
  },
  {
    id: 'bce-2500',
    year: -2500,
    period: { start: -2800, end: -2300 },
    name: text('河流与城市网络', 'Rivers and urban networks'),
    presences: [
      {
        civilizationId: 'sumer',
        summary: text(
          '乌尔、乌鲁克与拉伽什等城邦并存。',
          'City-states including Ur, Uruk, and Lagash coexisted.',
        ),
        sourceIds: ['sumer'],
      },
      {
        civilizationId: 'egypt',
        summary: text(
          '古王国时期的尼罗河社会与大型建筑。',
          'Nile society and monumental construction in the Old Kingdom.',
        ),
        sourceIds: ['ancient'],
      },
      {
        civilizationId: 'indus',
        summary: text(
          '成熟哈拉帕阶段的城市规划与贸易联系。',
          'Urban planning and trade during the mature Harappan phase.',
        ),
        sourceIds: ['ancient'],
      },
      {
        civilizationId: 'liangzhu',
        summary: text(
          '长江下游以稻作为基础的区域社会。',
          'A regional society supported by rice cultivation in the lower Yangtze.',
        ),
        sourceIds: ['liangzhu'],
      },
    ],
  },
  {
    id: 'ce-0800',
    year: 800,
    period: { start: 750, end: 850 },
    name: text('相连的世界', 'Connected worlds'),
    presences: [
      {
        civilizationId: 'tang',
        summary: text(
          '唐代城市与跨区域文化交流。',
          'Tang cities and cross-regional cultural exchange.',
        ),
        sourceIds: ['medieval'],
      },
      {
        civilizationId: 'abbasid',
        summary: text(
          '以巴格达为中心的政治与知识网络。',
          'Political and intellectual networks centered on Baghdad.',
        ),
        sourceIds: ['medieval'],
      },
      {
        civilizationId: 'carolingian',
        summary: text(
          '西欧加洛林诸地的政治与文化变化。',
          'Political and cultural changes across Carolingian western Europe.',
        ),
        sourceIds: ['medieval'],
      },
    ],
  },
]
export const chapters: Chapter[] = [
  {
    snapshotId: 'bce-3500',
    events: [
      event(
        'uruk-urban',
        'sumer',
        -4000,
        -3100,
        text('乌鲁克时期的城市发展', 'Urban growth in the Uruk period'),
        text(
          '大型聚落、生产分工和区域交换逐渐形成。',
          'Large settlements, specialized production, and regional exchange developed.',
        ),
        ['sumer'],
        true,
      ),
      event(
        'early-writing',
        'sumer',
        -3350,
        -3000,
        text('早期书写的出现', 'Early writing emerges'),
        text(
          '记录物资的符号逐步发展成书写体系。',
          'Signs recording goods gradually developed into writing systems.',
        ),
        ['ancient'],
        true,
      ),
      event(
        'egypt-unification',
        'egypt',
        -3100,
        -3100,
        text('埃及早期王朝形成', 'Egyptian dynastic unification'),
        text(
          '第一王朝的形成通常被置于这一时期，具体过程仍有研究讨论。',
          'The emergence of the First Dynasty is conventionally placed around this time; its precise process remains debated.',
        ),
        ['ancient'],
        true,
      ),
    ],
  },
  {
    snapshotId: 'bce-2500',
    events: [
      event(
        'sumer-city-states',
        'sumer',
        -2900,
        -2350,
        text('苏美尔城邦并立', 'Sumerian city-states'),
        text(
          '多个城邦围绕土地、水源与区域优势竞争。',
          'Multiple city-states competed over land, water, and regional influence.',
        ),
        ['sumer'],
        true,
      ),
      event(
        'great-pyramid',
        'egypt',
        -2600,
        -2500,
        text('吉萨大金字塔建造', 'Construction of the Great Pyramid'),
        text(
          '胡夫时期的大型建筑体现了古王国组织资源的能力。',
          'Construction under Khufu demonstrates the Old Kingdom’s ability to organize resources.',
        ),
        ['ancient'],
        true,
      ),
      event(
        'mature-harappan',
        'indus',
        -2600,
        -1900,
        text('成熟哈拉帕城市体系', 'Mature Harappan urbanism'),
        text(
          '规划街道、排水设施和贸易网络成为这一阶段的重要特征。',
          'Planned streets, drainage, and trading networks characterize this phase.',
        ),
        ['ancient'],
        true,
      ),
      event(
        'liangzhu-water',
        'liangzhu',
        -3300,
        -2300,
        text('良渚的水利与城市', 'Liangzhu waterworks and settlement'),
        text(
          '古城及水利遗址为认识长江下游早期社会提供证据。',
          'The city and water-management remains document early society in the lower Yangtze.',
        ),
        ['liangzhu'],
        true,
      ),
    ],
  },
  {
    snapshotId: 'ce-0800',
    events: [
      event(
        'baghdad-founded',
        'abbasid',
        762,
        762,
        text('巴格达建城', 'Foundation of Baghdad'),
        text(
          '新都成为阿拔斯政治与文化活动的重要中心。',
          'The new capital became an important center of Abbasid political and cultural life.',
        ),
        ['medieval'],
      ),
      event(
        'charlemagne-crowned',
        'carolingian',
        800,
        800,
        text('查理曼加冕', 'Charlemagne’s coronation'),
        text(
          '罗马的加冕仪式改变了西欧帝国权力的表达。',
          'The coronation in Rome reshaped the expression of imperial authority in western Europe.',
        ),
        ['medieval'],
      ),
    ],
  },
]
expandCatalog(civilizations, snapshots, chapters, sources, shapes)

export function makeAtlas(): Atlas {
  return {
    civilizations,
    snapshots,
    sources,
    search: snapshots.flatMap((snapshot) => [
      ...snapshot.presences.map((presence) => ({
        snapshotId: snapshot.id,
        civilizationId: presence.civilizationId,
        title: civilizations.find((c) => c.id === presence.civilizationId)!
          .name,
      })),
      ...(
        chapters.find((chapter) => chapter.snapshotId === snapshot.id)
          ?.events ?? []
      ).map((item) => ({
        snapshotId: snapshot.id,
        civilizationId: item.civilizationId,
        eventId: item.id,
        title: item.title,
      })),
    ]),
  }
}
export function makeRegions(snapshot: Snapshot): Regions {
  return {
    type: 'FeatureCollection',
    features: snapshot.presences.map((presence) => ({
      type: 'Feature',
      properties: {
        civilizationId: presence.civilizationId,
        snapshotId: snapshot.id,
        sourceIds: presence.sourceIds,
        approximate: true,
        note: areaNotes,
      },
      geometry: {
        type: 'Polygon',
        coordinates: orientRings([shapes[presence.civilizationId]], false),
      },
    })),
  }
}

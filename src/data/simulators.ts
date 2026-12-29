import { youtube, type MediaEntry } from './knowledge-media';

const steam = (id: number) => 'https://store.steampowered.com/app/' + id + '/';
const screenshot = (id: number, file: string) =>
  'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' +
  id +
  '/' +
  file;
const site = { uk: 'Сайт', en: 'Website' };

export const accessLabels = {
  paid: { uk: 'Платний', en: 'Paid' },
  free: { uk: 'Безплатна база', en: 'Free base game' },
  demo: { uk: 'Платний · є демо', en: 'Paid · demo available' },
};
export const goals = {
  racing: ['Перегони', 'Racing'],
  freestyle: ['Фристайл', 'Freestyle'],
  indoor: ['У приміщенні', 'Indoor'],
  military: ['Військова тематика', 'Military theme'],
} as const;
type Focus = keyof typeof goals;
export interface Simulator extends MediaEntry {
  goals: Focus[];
  platforms: string[];
  access: keyof typeof accessLabels;
}
export const simulators: Simulator[] = [
  {
    id: 'liftoff',
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'paid',
    name: 'Liftoff: FPV Drone Racing',
    featured: true,
    goals: ['racing', 'freestyle'],
    description: {
      uk: 'Змінюй віртуальну збірку й порівнюй, як вона проходить той самий поворот. Є редактор трас і багатокористувацькі заїзди.',
      en: 'Compare different builds through the same turn. Includes track creation and multiplayer racing.',
    },
    links: [
      { label: 'Steam · 91% (158)', url: steam(410340) },
      {
        label: site,
        url: 'https://www.liftoff-game.com/liftoff-fpv-drone-racing',
      },
    ],
    previews: [
      {
        image: screenshot(
          410340,
          '3c9513aa71c411d50b64b85af61b9ec6d60b0979/ss_3c9513aa71c411d50b64b85af61b9ec6d60b0979.1920x1080.jpg',
        ),
        caption: { uk: 'Кадр із гри', en: 'In-game screenshot' },
        url: steam(410340),
      },
      youtube('VuPwux4hiL4', {
        uk: 'Відео від Liftoff',
        en: 'Video from Liftoff',
      }),
    ],
  },
  {
    id: 'uncrashed',
    platforms: ['Windows', 'macOS'],
    access: 'paid',
    name: 'Uncrashed: FPV Drone Simulator',
    featured: true,
    goals: ['freestyle', 'racing'],
    description: {
      uk: 'Редактор середовищ для фристайлу. У Physics 3.0 розробник окремо моделює тягу й вплив потоку повітря від пропелерів.',
      en: 'An environment editor for freestyle. Physics 3.0 models thrust and the disturbed air left by propellers.',
    },
    links: [{ label: 'Steam · 96% (277)', url: steam(1682970) }],
    previews: [
      {
        image: screenshot(
          1682970,
          'ss_492f5bcdb4164b7a7b7cf95074c627cc50603a61.1920x1080.jpg',
        ),
        caption: { uk: 'Кадр із гри', en: 'In-game screenshot' },
        url: steam(1682970),
      },
      youtube('FUo5vAgkB3g', {
        uk: 'Редактор трас і середовищ',
        en: 'Track and environment editor',
      }),
    ],
  },
  {
    id: 'micro-drones',
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'paid',
    name: 'Liftoff: Micro Drones',
    goals: ['indoor', 'racing'],
    description: {
      uk: 'Невеликі моделі й кімнати. Порівняй, скільки простору потрібно для розвороту між меблями. Є редактор трас.',
      en: 'Small quads in indoor spaces. See how much room a turn between pieces of furniture takes. Includes a track editor.',
    },
    links: [
      { label: 'Steam · 91% (67)', url: steam(1432320) },
      {
        label: site,
        url: 'https://www.liftoff-game.com/our-products/liftoff-micro-drones',
      },
    ],
    previews: [
      youtube('_1y8HDyMUhY', { uk: 'Трейлер релізу', en: 'Launch trailer' }),
    ],
  },
  {
    id: 'skydive',
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'free',
    name: 'FPV SkyDive',
    goals: ['racing', 'freestyle'],
    description: {
      uk: 'Безплатний старт із трасами та вільними маневрами. Зручно порівняти плавний поворот із різкою зміною напрямку.',
      en: 'Free entry with racing and freestyle. Compare a smooth turn with a sudden change in direction.',
    },
    links: [{ label: 'Steam · 86% (76)', url: steam(1278060) }],
    previews: [
      {
        image: screenshot(
          1278060,
          'ss_00a41b66228f5a328db44f729d2665b145981c64.1920x1080.jpg',
        ),
        caption: { uk: 'Кадр із гри', en: 'In-game screenshot' },
        url: steam(1278060),
      },
    ],
  },
  {
    id: 'velocidrone',
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'paid',
    name: 'VelociDrone',
    goals: ['racing'],
    description: {
      uk: 'Для порівняння кіл на час. Розробник описує окремі розрахунки тяги пропелерів та опору рами.',
      en: 'Compare timed laps. The developer describes separate calculations for propeller thrust and frame drag.',
    },
    links: [
      { label: site, url: 'https://www.velocidrone.com/shop' },
      {
        label: { uk: 'Аеродинаміка', en: 'Aerodynamics' },
        url: 'https://www.velocidrone.com/features',
      },
    ],
    previews: [
      youtube('PdE7J1ORO9Y', {
        uk: 'Локація Drift Track',
        en: 'Drift Track scenery',
      }),
    ],
  },
  {
    id: 'freerider',
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'demo',
    name: 'FPV Freerider',
    goals: ['racing'],
    description: {
      uk: 'Є Acro і самовирівнювання. Демо має одну локацію та навмисно повільну реакцію моделі. Фізику можна змінювати в повній версії. Збірка Linux експериментальна.',
      en: 'Includes Acro and self-levelling. The demo has one location and a deliberately sluggish quad. The full version offers physics settings. Linux builds are experimental.',
    },
    links: [
      {
        label: 'itch.io · 4.6/5 (287)',
        url: 'https://fpv-freerider.itch.io/fpv-freerider',
      },
    ],
    previews: [
      youtube('WACcq2ykgNo', { uk: 'Зразок польоту', en: 'Flight preview' }),
    ],
  },
  {
    id: 'ufds',
    name: 'Ukrainian Fight Drone Simulator',
    platforms: ['Windows'],
    access: 'paid',
    goals: ['military'],
    description: {
      uk: 'Військова тематика й сценарії збройного конфлікту. Для спортивних кіл або фристайлу обери відповідний фільтр.',
      en: 'Military setting with depictions of armed conflict. For sport flying choose the racing or freestyle filter.',
    },
    links: [{ label: 'Steam · 81% (88)', url: steam(2862860) }],
    previews: [],
  },
];

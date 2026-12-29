import { youtube, type MediaEntry } from './knowledge-media';

const steam = (id: number) => 'https://store.steampowered.com/app/' + id + '/';
const screenshot = (id: number, file: string) =>
  'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' +
  id +
  '/' +
  file;
const site = 'Liftoff';

export const accessLabels = {
  paid: { uk: 'Платний', en: 'Paid' },
  free: { uk: 'Безплатна базова версія', en: 'Free base game' },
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
  compare?: { id: string; uk: string; en: string };
  prompt: readonly [string, string];
  goals: Focus[];
  platforms: string[];
  access: keyof typeof accessLabels;
}
export const simulators: Simulator[] = [
  {
    id: 'liftoff',
    compare: {
      id: 'micro-drones',
      uk: 'Хочеш тренуватися вдома на маленькому вупі? У Micro Drones орієнтирами стануть меблі й дверні отвори. Для швидких кіл на просторій трасі або фристайлу обирай FPV Drone Racing. Це дві окремі гри.',
      en: 'Planning to fly a tiny whoop at home? Micro Drones uses furniture and doorways as landmarks. For fast laps on an open course or freestyle, choose FPV Drone Racing. These are separate games.',
    },
    prompt: [
      'Для першого порівняння залиш ту саму трасу та камеру. Подумки простеж маршрут від старту до третіх воріт. Після трьох кіл зміни віртуальну модель і відзнач, перед якими воротами довелося почати поворот раніше.',
      'Keep the track and camera settings the same. Trace your line from the start to the third gate. After three laps, switch to a different quad and see where you need to start turning earlier.',
    ],
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'paid',
    name: 'Liftoff: FPV Drone Racing',
    featured: true,
    goals: ['racing', 'freestyle'],
    description: {
      uk: 'Змінюй віртуальну збірку й порівнюй, як вона проходить той самий поворот. Є редактор трас і багатокористувацькі заїзди.',
      en: 'Try the same turn with different quad builds. You can also design tracks and race other pilots online.',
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
    id: 'micro-drones',
    compare: {
      id: 'liftoff',
      uk: 'У Micro Drones тренуй точність у тісному просторі. Якщо хочеш набирати швидкість між далекими воротами й порівнювати різні збірки на трасі, придивись до FPV Drone Racing. Це окрема гра.',
      en: 'Use Micro Drones to practise precision in tight spaces. For longer stretches between gates and comparing builds at speed, try FPV Drone Racing. It is a separate game.',
    },
    prompt: [
      'У кімнаті обери дверний отвір і предмет за ним. Перетни отвір так, щоб предмет залишався в центрі кадру. Порівняй ширину підходу, коли починаєш збоку й коли летиш прямо.',
      'Pick a doorway and an object beyond it. Keep the object centred as you fly through. How much extra space do you need when you approach from the side rather than head-on?',
    ],
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'paid',
    name: 'Liftoff: Micro Drones',
    goals: ['indoor', 'racing'],
    description: {
      uk: 'Спробуй розвернути маленький коптер між меблями й оціни, скільки місця для цього потрібно. У грі є редактор трас.',
      en: 'Fly a micro quad indoors and see how much room you need to turn between pieces of furniture. You can also build your own tracks.',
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
    id: 'uncrashed',
    prompt: [
      'Для фристайлу знайди дві помітні опори й облети їх вісімкою. Повтори її у зворотному напрямку. Якщо один бік виходить ширшим, порівняй момент, коли починаєш другий поворот.',
      'For freestyle, pick two visible landmarks and fly a figure eight. Reverse the pattern. If one loop is wider, compare when you begin the second turn.',
    ],
    platforms: ['Windows', 'macOS'],
    access: 'paid',
    name: 'Uncrashed: FPV Drone Simulator',
    featured: true,
    goals: ['freestyle', 'racing'],
    description: {
      uk: 'У редакторі можна створити власний майданчик для фристайлу. Модель Physics 3.0 враховує тягу та вплив збуреного повітря за пропелерами (propwash).',
      en: 'Build your own freestyle spot in the environment editor. Physics 3.0 models thrust and the effects of propwash, the turbulent air behind the propellers.',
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
    id: 'skydive',
    prompt: [
      'Спершу перевір, чи гра бачить чотири осі пульта. У вільному польоті вибери два орієнтири, зроби розворот між ними й повтори його з меншою швидкістю. Де вдалося точніше вийти на пряму?',
      'Check that all four axes register. In free flight, pick two landmarks, turn between them and repeat more slowly. Which attempt left you better aligned with the straight?',
    ],
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'free',
    name: 'FPV SkyDive',
    goals: ['racing', 'freestyle'],
    description: {
      uk: 'У базовій версії можна безплатно літати трасами й тренувати фристайл. Спробуй пройти той самий поворот плавно, а потім різко зміни напрямок.',
      en: 'The free base game includes racing and freestyle. Try a sweeping turn, then see how the quad handles a sudden change of direction.',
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
    prompt: [
      'На короткій трасі засічи час п’яти чистих кіл. Що менша різниця в часі між найповільнішим і найшвидшим колом, то стабільніше ти проходиш трасу. Окремо порахуй пропущені ворота.',
      'Time five clean laps on a short track. The smaller the gap between your fastest and slowest laps, the more consistent you are. Count missed gates separately.',
    ],
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'paid',
    name: 'VelociDrone',
    goals: ['racing'],
    description: {
      uk: 'Порівнюй час проходження кіл. За описом розробника, симулятор окремо розраховує тягу пропелерів і аеродинамічний опір рами.',
      en: 'Compare your lap times on the same track. According to the developer, the simulator calculates propeller thrust and aerodynamic drag on the frame separately.',
    },
    links: [
      { label: 'VelociDrone', url: 'https://www.velocidrone.com/shop' },
      {
        label: 'VelociDrone · Physics',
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
    prompt: [
      'У демо перевір сумісність із пультом і те, чи легко розрізняти перешкоди. Якщо реакція повільна, врахуй обмеження демо, перш ніж змінювати профіль пульта.',
      'Try the demo to see if it recognises your radio and how easily you can spot obstacles. The demo quad responds slowly by design, so bear that in mind before changing your radio settings.',
    ],
    platforms: ['Windows', 'macOS', 'Linux'],
    access: 'demo',
    name: 'FPV Freerider',
    goals: ['racing'],
    description: {
      uk: 'Є Acro і самовирівнювання. Демо має одну локацію та навмисно повільну реакцію моделі. Фізику можна змінювати в повній версії. Збірка Linux експериментальна.',
      en: 'Choose between Acro and self-levelling modes. The demo features one location and a deliberately slow quad. You can adjust the physics in the full version. The Linux build is experimental.',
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
    prompt: [
      'Переглянь опис гри й системні вимоги у Steam. Якщо хочеш почати з польотів у кімнаті, вибери в каталозі фільтр «У приміщенні».',
      'Check the content description and system requirements on Steam. To start with a few laps around a room, select Indoor in the catalogue.',
    ],
    name: 'Ukrainian Fight Drone Simulator',
    platforms: ['Windows'],
    access: 'paid',
    goals: ['military'],
    description: {
      uk: 'Військова тематика й сценарії збройного конфлікту. Для спортивних кіл або фристайлу обери відповідний фільтр.',
      en: 'This simulator depicts armed conflict. For sport flying, select Racing or Freestyle in the catalogue.',
    },
    links: [{ label: 'Steam · 81% (88)', url: steam(2862860) }],
    previews: [],
  },
];

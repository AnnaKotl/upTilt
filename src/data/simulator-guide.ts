import { simulators } from './simulators';
import type { Bilingual } from './chapter';
export const goals = {
  racing: ['Перегони', 'Racing'],
  freestyle: ['Фристайл', 'Freestyle'],
  indoor: ['У приміщенні', 'Indoor'],
  demo: ['Безплатно або демо', 'Free or demo'],
  military: ['Військова тематика', 'Military theme'],
} as const;
type Focus = keyof typeof goals;
interface Profile {
  goals: Focus[];
  note: Bilingual;
  recent?: [positive: number, count: number];
}
const profiles: Record<string, Profile> = {
  liftoff: {
    goals: ['racing', 'freestyle'],
    note: [
      'Змінюй віртуальну збірку й порівнюй, як вона проходить той самий поворот. Є редактор трас і багатокористувацькі заїзди.',
      'Compare different builds through the same turn. Includes track creation and multiplayer racing.',
    ],
    recent: [91, 158],
  },
  uncrashed: {
    goals: ['freestyle', 'racing'],
    note: [
      'Редактор середовищ для фристайлу. У Physics 3.0 розробник окремо моделює тягу й вплив потоку повітря від пропелерів.',
      'An environment editor for freestyle. Physics 3.0 models thrust and the disturbed air left by propellers.',
    ],
    recent: [96, 277],
  },
  'micro-drones': {
    goals: ['indoor', 'racing'],
    note: [
      'Невеликі моделі й кімнати. Порівняй, скільки простору потрібно для розвороту між меблями. Є редактор трас.',
      'Small quads in indoor spaces. See how much room a turn between pieces of furniture takes. Includes a track editor.',
    ],
    recent: [91, 67],
  },
  skydive: {
    goals: ['racing', 'freestyle', 'demo'],
    note: [
      'Безплатний старт із трасами та вільними маневрами. Зручно порівняти плавний поворот із різкою зміною напрямку.',
      'Free entry with racing and freestyle. Compare a smooth turn with a sudden change in direction.',
    ],
    recent: [86, 76],
  },
  velocidrone: {
    goals: ['racing'],
    note: [
      'Для порівняння кіл на час. Розробник описує окремі розрахунки тяги пропелерів та опору рами.',
      'Compare timed laps. The developer describes separate calculations for propeller thrust and frame drag.',
    ],
  },
  freerider: {
    goals: ['racing', 'demo'],
    note: [
      'Є Acro і самовирівнювання. Демо має одну локацію та навмисно повільну реакцію моделі. Фізику можна змінювати в повній версії. Збірка Linux експериментальна.',
      'Includes Acro and self-levelling. The demo has one location and a deliberately sluggish quad. The full version offers physics settings. Linux builds are experimental.',
    ],
  },
};
export const choices = simulators.map((item) => ({
  ...item,
  ...profiles[item.id],
}));
export const military = {
  id: 'ufds',
  name: 'Ukrainian Fight Drone Simulator',
  platforms: ['Windows'],
  access: 'paid',
  goals: ['military'] as Focus[],
  recent: [81, 88],
  note: [
    'Військова тематика й сценарії збройного конфлікту. Для спортивних кіл або фристайлу обери відповідний фільтр.',
    'Military setting with depictions of armed conflict. For sport flying choose the racing or freestyle filter.',
  ],
  links: [
    { url: 'https://store.steampowered.com/app/2862860/', label: 'Steam' },
  ],
  previews: [],
} as const;

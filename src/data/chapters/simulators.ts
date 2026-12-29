import {
  firstLapsNotes,
  flightModesNotes,
  practiceNotes,
  extraTerms,
} from './notes/simulators';
import { simulators as games } from '../simulators';
import { lesson, term, type ChapterContent } from '../chapter';

export const simulators: ChapterContent = {
  intro: [
    'Що станеться, коли відпустиш стік у повороті? Прокрути один і той самий рух у двох режимах. Порівняй положення воріт у кадрі саме в мить, коли стік знову в центрі.',
    'What happens when you release the stick in a turn? Replay the same stick movement in both modes. Watch where the gates are when the stick returns to centre.',
  ],
  bridge: {
    topic: 'equipment',
    label: ['Стіки й осі пульта', 'Sticks and axes'],
  },
  referencesFor(id, reference) {
    if (reference) return [reference];
    const game = games.find((item) => item.id === id);
    if (game)
      return game.links.map(({ label, url }) => ({
        label: typeof label === 'string' ? label : new URL(url).hostname,
        url,
      }));
    if (id === 'catalog') return [];
    return [
      {
        label: 'PX4 · Acro',
        url: 'https://docs.px4.io/main/en/flight_modes_mc/acro',
      },
      {
        label: 'PX4 · Stabilized',
        url: 'https://docs.px4.io/main/en/flight_modes_mc/manual_stabilized',
      },
    ];
  },
  lessons: [
    {
      id: 'catalog',
      block: 'catalog',
      next: 'first-laps',
      children: games.map((game) => ({
        id: game.id,
        title: [game.name, game.name],
        block: 'game',
        next: 'first-laps',
        paragraphs: [[game.description.uk, game.description.en], game.prompt],
      })),
      title: ['Каталог симуляторів', 'Simulator catalogue'],
      paragraphs: [
        [
          'Обери свою операційну систему й те, що хочеш тренувати. Порівняй умови доступу та подивись, як виглядає політ у грі.',
          'Choose your operating system and the skills you want to practise. Compare the available editions and watch a flight preview.',
        ],
      ],
    },
    lesson(
      'first-laps',
      ['Перші кола', 'First laps'],
      [
        'Почни з вільного польоту або простої траси. Спочатку перевір, чи симулятор бачить пульт і чи рухаються потрібні осі у вікні вводу.',
        'Start in free flight or on a simple course. First check that the simulator detects your transmitter and that the expected axes move on its input screen.',
      ],
      [
        'Спробуй пройти те саме коло кілька разів у спокійному темпі. Повторювана траєкторія дає більше інформації про твоє керування, ніж разовий рекорд швидкості.',
        'Try the same lap several times at a comfortable pace. A repeatable line tells you more about your control than a one-off speed record.',
      ],
      { children: firstLapsNotes },
    ),
    lesson(
      'flight-modes',
      ['Режими в симуляторі', 'Flight modes in a simulator'],
      [
        'У режимі із самовирівнюванням модель повертається до рівного положення, коли відпускаєш стік крену чи тангажу. У режимі Acro стік задає швидкість обертання.',
        'In a self-levelling mode, the model tends to return to level when you release the roll or pitch stick. In Acro mode, the stick commands a rotation rate.',
      ],
      [
        'Зроби один короткий нахил в обох режимах і порівняй, як змінюється положення віртуального горизонту після повернення стіка в центр.',
        'Briefly tilt the quad in each mode. Watch the horizon as you let the stick return to centre.',
      ],
      { children: flightModesNotes },
    ),
    {
      id: 'practice',
      children: practiceNotes,
      block: 'practice',
      title: ['Вправи в симуляторі', 'Simulator exercises'],
      paragraphs: [
        [
          'Обери вправу й звір результат з орієнтиром під її описом.',
          'Pick an exercise, then use the check below it to assess your flight.',
        ],
      ],
    },
  ],
  terms: [
    ...extraTerms,
    term(
      'trajectory',
      'first-laps',
      ['Траєкторія', 'Flight path'],
      [
        'Лінія, яку описує коптер у польоті. Порівняй, як ти входиш у той самий поворот на різних колах.',
        'The path the drone follows. Compare how you enter the same turn on different laps.',
      ],
    ),
    term(
      'self-level',
      'flight-modes',
      ['Самовирівнювання', 'Self-levelling'],
      [
        'Коли стік крену й тангажу повертається в центр, модель вирівнюється.',
        'The quad levels itself when you centre the roll and pitch controls.',
      ],
    ),
    term(
      'acro',
      'flight-modes',
      ['Режим Acro', 'Acro mode'],
      [
        'Відхилення стіка задає кутову швидкість. Коли повертаєш стік у центр, коптер припиняє обертатися навколо цієї осі й зберігає нахил, якщо на нього не діють збурення.',
        'Stick deflection sets the rotation rate. Centring the stick commands zero rotation on that axis, so the quad can stay tilted.',
      ],
    ),
    term(
      'freestyle',
      'first-laps',
      ['Фристайл', 'Freestyle'],
      [
        'Вільна послідовність маневрів, у якій пілот сам обирає траєкторію та ритм.',
        'Flying a sequence of manoeuvres with a line and rhythm chosen by the pilot.',
      ],
    ),
  ],
};

import type { Bilingual } from './lessons';
import type { Topic } from './topics';
import { radioTerms } from './radio-study';

export interface Term {
  id: string;
  code?: string;
  name: Bilingual;
  definition: Bilingual;
  lesson: string;
}

function term(
  id: string,
  lesson: string,
  name: Bilingual,
  definition: Bilingual,
  code?: string,
): Term {
  return { id, lesson, name, definition, code };
}

export const glossaries: Record<Topic['id'], readonly Term[]> = {
  radio: radioTerms.map((item) => ({ ...item, code: item.id })),
  simulators: [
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
      ['Самовирівнювання', 'Self-leveling'],
      [
        'Коли стік крену й тангажу повертається в центр, модель вирівнюється.',
        'When the roll and pitch stick returns to center, the model levels itself.',
      ],
    ),
    term(
      'acro',
      'flight-modes',
      ['Режим Acro', 'Acro mode'],
      [
        'Відхилення стіка задає швидкість обертання. Поверни стік у центр, і модель збереже нахил.',
        'Stick deflection sets the rotation rate. Centering the stick stops the commanded rotation and leaves the model tilted.',
      ],
    ),
  ],
  anatomy: [
    term(
      'frame',
      'frame',
      ['Рама', 'Frame'],
      [
        'На ній тримаються двигуни, камера й електроніка.',
        'It holds the motors, camera and electronics in place.',
      ],
    ),
    term(
      'FC',
      'controller',
      ['Польотний контролер', 'Flight Controller'],
      [
        'Обробляє команди пілота й покази датчиків та обчислює команди для двигунів.',
        'Uses pilot commands and sensor readings to calculate motor commands.',
      ],
      'FC',
    ),
    term(
      'ESC',
      'controller',
      ['Регулятор обертів', 'Electronic Speed Controller'],
      [
        'Керує живленням двигуна за командами польотного контролера.',
        'Controls power to the motor in response to flight controller commands.',
      ],
      'ESC',
    ),
    term(
      'propeller',
      'propulsion',
      ['Пропелер', 'Propeller'],
      [
        'Його лопаті прискорюють повітря й створюють тягу.',
        'Its blades accelerate air to produce thrust.',
      ],
    ),
  ],
  fundamentals: [
    term(
      'thrust',
      'forces',
      ['Тяга', 'Thrust'],
      [
        'Сила, що діє на коптер у напрямку, протилежному прискоренню повітря пропелерами.',
        'The force on the drone opposite to the direction in which its propellers accelerate air.',
      ],
    ),
    term(
      'roll',
      'axes',
      ['Крен', 'Roll'],
      [
        'Обертання навколо осі від носа до хвоста. Один бік підіймається, інший опускається.',
        'Rotation about the nose-to-tail axis. One side rises as the other drops.',
      ],
    ),
    term(
      'pitch',
      'axes',
      ['Тангаж', 'Pitch'],
      [
        'Обертання навколо поперечної осі. Ніс підіймається або опускається.',
        'Rotation about the side-to-side axis. The nose moves up or down.',
      ],
    ),
    term(
      'yaw',
      'axes',
      ['Рискання', 'Yaw'],
      [
        'Обертання навколо вертикальної осі корпусу. Ніс повертається ліворуч або праворуч.',
        'Rotation about the vertical body axis. The nose turns left or right.',
      ],
    ),
  ],
  equipment: [
    term(
      'stick',
      'sticks',
      ['Стік', 'Stick'],
      [
        'Важіль пульта, який можна відхиляти по двох осях.',
        'A control lever that moves along two axes.',
      ],
    ),
    term(
      'mode-2',
      'sticks',
      ['Розкладка Mode 2', 'Mode 2 layout'],
      [
        'Лівий стік керує газом і рисканням, правий — тангажем і креном.',
        'The left stick controls throttle and yaw. The right controls pitch and roll.',
      ],
    ),
    term(
      'switch',
      'controls',
      ['Перемикач', 'Switch'],
      [
        'Орган керування з окремими фіксованими положеннями.',
        'A control with distinct fixed positions.',
      ],
    ),
  ],
  video: [
    ...radioTerms
      .filter(({ id }) => id === 'VTX' || id === 'VRX')
      .map((item) => ({ ...item, code: item.id, lesson: 'video-path' })),
    term(
      'OSD',
      'osd',
      ['Екранні показники', 'On-Screen Display'],
      [
        'Дані поверх відео, наприклад напруга акумулятора.',
        'Data overlaid on the video, such as battery voltage.',
      ],
      'OSD',
    ),
  ],
  power: [
    term(
      'series',
      'cells',
      ['Послідовне з’єднання', 'Series connection'],
      [
        'Число перед S вказує кількість комірок у послідовному ланцюжку. Їхні напруги додаються.',
        'The number before S counts the cells in series. Their voltages add up.',
      ],
      'S',
    ),
    term(
      'capacity',
      'capacity',
      ['Міліампер-година', 'Milliampere-hour'],
      [
        'Одиниця електричного заряду. У ній часто вказують ємність акумулятора.',
        'A unit of electric charge commonly used to express battery capacity.',
      ],
      'mAh',
    ),
    term(
      'energy',
      'capacity',
      ['Ват-година', 'Watt-hour'],
      [
        'Одиниця енергії. Дає змогу порівняти запас енергії батарей з різною напругою.',
        'A unit of energy that helps compare batteries with different voltages.',
      ],
      'Wh',
    ),
  ],
  workbench: [
    term(
      'PCB',
      'boards',
      ['Друкована плата', 'Printed Circuit Board'],
      [
        'Основа для компонентів із провідними доріжками між контактами.',
        'A board that supports components and connects their contacts with conductive traces.',
      ],
      'PCB',
    ),
    term(
      'pad',
      'boards',
      ['Контактний майданчик', 'Pad'],
      [
        'Відкрита металева ділянка плати для приєднання компонента або проводу.',
        'An exposed metal area on a board for connecting a component or wire.',
      ],
    ),
    term(
      'solder',
      'joints',
      ['Припій', 'Solder'],
      [
        'Металевий матеріал, який після застигання утворює провідне з’єднання.',
        'A metal that forms a conductive joint as it solidifies.',
      ],
    ),
    term(
      'flux',
      'joints',
      ['Флюс', 'Flux'],
      [
        'Допомагає прибрати оксиди, щоб припій краще змочував метал.',
        'Helps remove oxides so solder can wet the metal surface.',
      ],
    ),
  ],
  firmware: [
    term(
      'firmware',
      'betaflight',
      ['Прошивка', 'Firmware'],
      [
        'Програма, яка виконується на самому пристрої. Наприклад, Betaflight працює на польотному контролері.',
        'Software running on the device itself. For example, Betaflight runs on the flight controller.',
      ],
    ),
    term(
      'profile',
      'edgetx',
      ['Профіль моделі', 'Model profile'],
      [
        'Набір налаштувань пульта для конкретної моделі.',
        'A set of transmitter settings for a particular model.',
      ],
    ),
    term(
      'backup',
      'versions-and-backups',
      ['Резервна копія', 'Backup'],
      [
        'Збережені налаштування пристрою, які можна звірити з поточними.',
        'Saved device settings that you can compare with the current configuration.',
      ],
    ),
  ],
  testing: [
    term(
      'preconditions',
      'repeatable-check',
      ['Початкові умови', 'Preconditions'],
      [
        'Стан системи перед перевіркою. Наприклад, вибраний профіль пульта.',
        'The state of the system before a check, such as the selected controller profile.',
      ],
    ),
    term(
      'log',
      'reading-a-log',
      ['Журнал', 'Log'],
      [
        'Запис подій або вимірювань у часі.',
        'A record of events or measurements over time.',
      ],
    ),
    term(
      'timestamp',
      'reading-a-log',
      ['Часова позначка', 'Timestamp'],
      [
        'Показує, коли записано подію або вимірювання. За нею можна зіставити два графіки.',
        'The time recorded for an event or measurement. Use it to align two plots.',
      ],
    ),
  ],
};

import { cellsNotes, capacityNotes, extraTerms } from './notes/power';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const power: ChapterContent = {
  intro: [
    'На двох акумуляторах написано 500 mAh. Чи однаковий у них запас енергії? Зміни кількість однакових комірок, з’єднаних послідовно, і простеж, що зміниться на етикетці.',
    'Two battery packs are both rated at 500 mAh. Do they store the same amount of energy? Change the number of identical cells in series and see which figures change on the label.',
  ],
  bridge: {
    topic: 'video',
    label: ['Які дані видно під час польоту', 'What the pilot sees in flight'],
  },
  reading: [
    {
      label: 'Battery University · BU-302',
      url: 'https://www.batteryuniversity.com/article/bu-302-series-and-parallel-battery-configurations',
    },
    {
      label: 'Battery University · BU-802a',
      url: 'https://www.batteryuniversity.com/article/bu-802a-how-does-rising-internal-resistance-affect-performance',
    },
  ],
  lessons: [
    lesson(
      'cells',
      studyTitles['power/cells'],
      [
        'Число перед S показує, скільки комірок або груп комірок з’єднано послідовно. Їхні напруги додаються.',
        'The number before S tells you how many cells or cell groups are connected in series. Their voltages add up.',
      ],
      [
        'У батареї 2S дві комірки з номінальною напругою 3,7 В кожна дають разом 7,4 В. Це номінальна напруга батареї. Покази вольтметра залежать від заряду й навантаження.',
        'Two cells rated at 3.7 V each give a 2S pack a nominal voltage of 7.4 V. The voltage you measure depends on the state of charge and the load.',
      ],
      { children: cellsNotes },
    ),
    lesson(
      'capacity',
      ['Ємність, енергія й просідання', 'Capacity, energy and voltage sag'],
      [
        'Ємність у міліампер-годинах (mAh) показує, скільки заряду може віддати акумулятор. Щоб порівняти запас енергії акумуляторів із різною напругою, зістав їхні ват-години (Wh).',
        'A battery’s capacity in mAh tells you how much charge it can deliver. To compare the energy stored in packs with different voltages, look at their watt-hour ratings (Wh).',
      ],
      [
        'Коли струм зростає, напруга на клемах може просісти через внутрішній опір батареї. Після зменшення навантаження напруга частково відновлюється.',
        'When current increases, terminal voltage can sag because of the battery’s internal resistance. Voltage can recover partly when the load drops.',
      ],
      { children: capacityNotes },
    ),
  ],
  terms: [
    ...extraTerms,
    term(
      'battery',
      'cells',
      ['Акумулятор', 'Battery pack'],
      [
        'Джерело живлення з однієї чи кількох комірок, які можна заряджати повторно. Розмовні назви — «акум» і «батка».',
        'One or more rechargeable cells that supply power to the quad. Pilots often shorten “battery pack” to “pack”.',
      ],
    ),
    term(
      'series',
      'cells',
      ['Послідовне з’єднання', 'Series connection'],
      [
        'За послідовного з’єднання напруги комірок або груп додаються. Число перед S вказує їхню кількість.',
        'The voltages of cells or groups connected in series add up. The number before S tells you how many are in series.',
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
    term(
      'sag',
      'capacity',
      ['Просідання напруги', 'Voltage sag'],
      [
        'Тимчасове зниження напруги на клемах під навантаженням. Зі зменшенням струму напруга може частково відновитися.',
        'A temporary drop in terminal voltage under load. It can partly recover as current falls.',
      ],
    ),
  ],
};

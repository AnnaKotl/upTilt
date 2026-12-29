import { cellsNotes, capacityNotes, extraTerms } from './notes/power';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const power: ChapterContent = {
  intro: [
    'Дві батареї мають напис 500 mAh. Чи однаковий у них запас енергії? Обери кількість однакових комірок у заводській збірці й простеж, які числа на етикетці зміняться.',
    'Two batteries both say 500 mAh. Do they store the same energy? Select the number of identical cells in a factory pack and see which numbers change on the label.',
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
        'S вказує кількість послідовно з’єднаних комірок. За послідовного з’єднання їхні напруги додаються.',
        'S indicates the number of cells in series. Connecting cells in series adds their voltages.',
      ],
      [
        'Дві однакові комірки з номінальною напругою 3,7 В дають 7,4 В номінально у збірці 2S. Номінальна напруга є довідковим значенням і відрізняється від поточної.',
        'Two identical 3.7 V nominal cells give a nominal 7.4 V in a 2S pack. Nominal voltage is a reference value and differs from the live reading.',
      ],
      { children: cellsNotes },
    ),
    lesson(
      'capacity',
      ['Ємність, енергія й просідання', 'Capacity, energy and voltage sag'],
      [
        'Ємність у mAh описує доступний заряд. Ват-години враховують і напругу, тому краще підходять для порівняння енергії батарей різної напруги.',
        'Capacity in mAh describes available charge. Watt-hours include voltage, making them better for comparing energy across batteries with different voltages.',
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

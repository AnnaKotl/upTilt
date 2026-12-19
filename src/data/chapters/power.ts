import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const power: ChapterContent = {
  intro: [
    'Батарея віддає енергію електроніці та двигунам. Під час польоту напруга змінюється і зі ступенем розряду, і з навантаженням. Тому одне миттєве число варто читати разом з іншими показниками.',
    'The battery supplies energy to the electronics and motors. In flight, voltage changes with both the remaining charge and the load. Read an instantaneous voltage alongside the other battery indicators.',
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
    ),
  ],
  terms: [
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
};

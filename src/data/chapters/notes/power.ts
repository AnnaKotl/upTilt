import { lesson, term } from '../../chapter';
import { references } from './references';
export const cellsNotes = [
  lesson(
    'cell-balance',
    ['Що приховує загальна напруга?', 'What can pack voltage hide?'],
    [
      'Напруги двох послідовно з’єднаних комірок додаються. Поділи суму на два й отримаєш середнє значення. Щоб побачити різницю, перевір напругу кожної комірки окремо.',
      'When two cells are connected in series, their voltages add up. Divide the total by two to get the average. To see whether the cells are balanced, check each voltage separately.',
    ],
    [
      'У двох навчальних прикладах сума дорівнює 7,6 В. В одному покази збігаються, в іншому різняться на 0,4 В. Це вправа з читання показів. Допустимі межі звіряй з інструкцією виробника свого акумулятора.',
      'Both packs read 7.6 V. In one, the cells match. In the other, they differ by 0.4 V. These examples illustrate how to read the display. Check the manufacturer’s limits for your own pack.',
    ],
    { detail: { reference: references.cells } },
  ),
  lesson(
    'series-parallel',
    ['Як читати 2S1P і 2S2P', 'Reading 2S1P and 2S2P'],
    [
      'Число перед S показує, скільки груп з’єднано послідовно. Число перед P — скільки комірок у кожній групі з’єднано паралельно. За послідовного з’єднання додаються напруги, за паралельного — ємності однакових комірок.',
      'The number before S tells you how many groups are connected in series. The number before P tells you how many cells are connected in parallel within each group. Series connections add voltage. Parallel connections add capacity.',
    ],
    [
      'Якщо одна комірка має 3,7 В і 500 mAh, то заводський 2S1P матиме номінально 7,4 В і 500 mAh. Для 2S2P це 7,4 В і 1000 mAh. На етикетці акумулятора зазвичай уже вказано загальну ємність.',
      'Start with identical 3.7 V, 500 mAh cells. A 2S1P pack has a nominal voltage of 7.4 V and a capacity of 500 mAh. A 2S2P pack has the same voltage and twice the capacity, 1,000 mAh. The rating on the pack normally gives the total capacity.',
    ],
    { detail: { reference: references.cells } },
  ),
];
export const capacityNotes = [
  lesson(
    'load',
    ['Чому напруга знову зросла?', 'Why did the voltage rise again?'],
    [
      'Струм навантаження створює спад напруги на внутрішньому опорі. Коли струм зменшується, на клемах можна знову побачити більше вольт. Під час цього відновлення батарея не отримувала заряду ззовні.',
      'A battery’s internal resistance causes its terminal voltage to drop under load. As the current falls, the voltage can rise again even though the battery hasn’t gained any charge.',
    ],
    [
      'На записі знайди короткий пік струму та провал напруги в той самий момент. Порівнюй ділянки зі схожим струмом. Різниця між піком і спокоєм сама по собі не дає залишку заряду у відсотках.',
      'Find a spike in current and a matching dip in voltage on the graph. Compare points with similar loads. The size of the dip alone won’t tell you how much charge is left.',
    ],
    { detail: { reference: references.sag } },
  ),
  lesson(
    'consumption',
    ['Ампери й міліампер-години', 'Amps and milliamp-hours'],
    [
      'Струм показує, скільки заряду проходить за одиницю часу. Щоб обчислити витрачений заряд в А·год, помнож середній струм в амперах на час у годинах. Для кількох відрізків додай результати.',
      'Current measures the flow of charge. To find the charge used in amp-hours, multiply the average current in amps by the time in hours. For a varying load, you can do this for each interval and add the results.',
    ],
    [
      'Умовний споживач бере 1 А протягом 6 хвилин. Це 1 × 6/60 = 0,1 А·год, або 100 mAh. Наступні 3 хвилини за 2 А дадуть ще стільки ж. Показ лічильника залежить від точності датчика.',
      'A device drawing 1 A for six minutes uses 0.1 Ah (100 mAh). Three more minutes at 2 A use another 100 mAh. The accuracy of the reading depends on the current sensor.',
    ],
    { detail: { reference: references.electric } },
  ),
];
export const extraTerms = [
  term(
    'imbalance',
    'cell-balance',
    ['Розбіжність напруг', 'Cell imbalance'],
    [
      'Різниця між найбільшою й найменшою напругою комірок за однакових умов.',
      'The difference between the highest and lowest cell voltages measured under the same conditions.',
    ],
  ),
  term(
    'parallel',
    'series-parallel',
    ['Паралельне з’єднання', 'Parallel connection'],
    [
      'Комірки мають спільну напругу, а їхні ємності додаються.',
      'The cells share the same voltage and their capacities add up.',
    ],
  ),
];

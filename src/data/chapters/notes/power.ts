import { lesson, term } from '../../chapter';
import { references } from './references';
export const cellsNotes = [
  lesson(
    'cell-balance',
    ['Що приховує сума вольт', 'What pack voltage hides'],
    [
      'У двох послідовних комірок напруги додаються. За однією сумою можна обчислити середнє значення, але для оцінки розбіжності потрібен показ кожної комірки.',
      'Two series cells add their voltages. The total tells you their average. To assess imbalance you need each individual reading.',
    ],
    [
      'У двох навчальних прикладах сума дорівнює 7,6 В. В одному покази збігаються, в іншому різняться на 0,4 В. Це вправа з читання показів. Допустимі межі звіряй з інструкцією виробника конкретного пакета.',
      'Both examples total 7.6 V. In one, the readings match. In the other they differ by 0.4 V. This is an exercise in interpreting readings. Check the pack manufacturer’s instructions for limits.',
    ],
    { detail: { reference: references.cells } },
  ),
  lesson(
    'series-parallel',
    ['Як читати 2S1P і 2S2P', 'Reading 2S1P and 2S2P'],
    [
      'S рахує послідовні групи. P показує, скільки комірок з’єднано паралельно в кожній групі. Для однакових комірок послідовні групи додають напругу, а паралельні комірки додають ємність.',
      'S counts series groups. P counts cells in parallel in each group. With identical cells, series groups add voltage and parallel cells add capacity.',
    ],
    [
      'Якщо одна комірка має 3,7 В і 500 mAh, то заводський 2S1P матиме номінально 7,4 В і 500 mAh. Для 2S2P це 7,4 В і 1000 mAh. На готовому пакеті зазвичай уже вказано його загальну ємність.',
      'For 3.7 V, 500 mAh cells, a factory 2S1P pack is nominally 7.4 V and 500 mAh. A 2S2P pack is 7.4 V and 1000 mAh. A pack label usually already gives the combined capacity.',
    ],
    { detail: { reference: references.cells } },
  ),
];
export const capacityNotes = [
  lesson(
    'load',
    ['Чому напруга повернулася?', 'Why did voltage recover?'],
    [
      'Струм навантаження створює спад напруги на внутрішньому опорі. Коли струм зменшується, на клемах можна знову побачити більше вольт. Під час цього відновлення батарея не отримувала заряду ззовні.',
      'Load current produces a voltage drop across internal resistance. When current falls, the terminal voltage can rise again. No external charge entered the battery during this recovery.',
    ],
    [
      'На записі знайди короткий пік струму та провал напруги в той самий момент. Порівнюй ділянки зі схожим струмом. Різниця між піком і спокоєм сама по собі не дає залишку заряду у відсотках.',
      'Look for a current peak and simultaneous voltage dip in a recording. Compare segments with similar loads. The size of the dip alone cannot give you the percentage remaining.',
    ],
    { detail: { reference: references.sag } },
  ),
  lesson(
    'consumption',
    ['Ампери й міліампер-години', 'Amps and milliamp-hours'],
    [
      'Струм описує темп витрати заряду. Для сталої величини помнож струм на час у годинах. Якщо струм змінювався, розбий запис на відрізки й додай витрати за кожен.',
      'Current is the rate of charge flow. For a steady value multiply the current by time in hours. For changing current, split the recording into intervals and add their contributions.',
    ],
    [
      'Умовний споживач бере 1 А протягом 6 хвилин. Це 1 × 6/60 = 0,1 А·год, або 100 mAh. Наступні 3 хвилини за 2 А дадуть ще стільки ж. Показ лічильника залежить від точності датчика.',
      'A sample load draws 1 A for 6 minutes. That is 1 × 6/60 = 0.1 Ah or 100 mAh. Another 3 minutes at 2 A adds the same amount. A real counter depends on sensor accuracy.',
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
      'Difference between highest and lowest cell voltages under the same conditions.',
    ],
  ),
  term(
    'parallel',
    'series-parallel',
    ['Паралельне з’єднання', 'Parallel connection'],
    [
      'Комірки мають спільну напругу, а їхні ємності додаються.',
      'Cells share a voltage and their capacities add.',
    ],
  ),
];

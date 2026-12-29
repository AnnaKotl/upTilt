import { lesson, term } from '../../chapter';
import { references } from './references';
export const frameNotes = [
  lesson(
    'dimensions',
    ['Що саме виміряли?', 'What does the size refer to?'],
    [
      'Число в назві мікрокоптера часто позначає базу рами (wheelbase). На кресленні квадрокоптера це зазвичай відстань по діагоналі між центрами протилежних двигунів.',
      'The number in a micro quad’s name often refers to its wheelbase. On a frame drawing, look for the diagonal measurement between the centres of two opposite motors.',
    ],
    [
      'Накресли відрізок 65 мм. Якщо це база, кільця виходять за обидва його кінці. Для футляра потрібні зовнішні габарити, а для пропелера — діаметр, який допускає рама.',
      'Draw a 65 mm line to represent the wheelbase. The prop guards extend beyond both ends. To choose a case, measure the full width and length. To choose props, check the diameter the frame can accommodate.',
    ],
    { detail: { reference: references.air } },
  ),
];
export const controllerNotes = [
  lesson(
    'aio',
    ['Що є на платі AIO?', 'What’s on an AIO board?'],
    [
      'На платі AIO (all-in-one) поєднано кілька пристроїв, наприклад польотний контролер (FC) і регулятори обертів (ESC). Набір залежить від моделі й ревізії плати.',
      'An all-in-one (AIO) board combines several devices, typically a flight controller (FC) and electronic speed controllers (ESCs). What else is included depends on the board model and revision.',
    ],
    [
      'У специфікації знайди окремі згадки про FC, ESC, приймач і відеопередавач. Біля кожного запиши «на платі», «окремо» або «невідомо». З одного напису AIO неможливо встановити наявність приймача.',
      'Look up the FC, ESCs, receiver and video transmitter separately. Mark each one as onboard, separate or unknown. The letters AIO alone cannot tell you if a receiver is present.',
    ],
    { detail: { reference: references.air } },
  ),
  lesson(
    'sensors',
    ['Що вимірюють датчики?', 'What do the sensors measure?'],
    [
      'Гіроскоп вимірює, як швидко плата обертається. Нерухомий нахилений контролер і нерухомий горизонтальний можуть давати майже однакові покази гіроскопа. Для оцінки нахилу в спокої корисні дані акселерометра.',
      'The gyro measures how fast the board rotates. Hold the board still, first level and then tilted. The gyro reading will be close to zero in both positions. The accelerometer helps tell the two positions apart.',
    ],
    [
      'Уяви поворот книжки з горизонтального положення на ребро. Пік швидкості припадає на рух між цими положеннями. Коли тримаєш книжку нерухомо, швидкість знову нульова, хоча кут змінився.',
      'Imagine lifting a book from flat on a desk to standing on its edge. Its angular speed peaks as you turn it, then drops to zero as soon as you hold it still. The angle has changed even though the book has stopped moving.',
    ],
    { detail: { reference: references.setup } },
  ),
];
export const propulsionNotes = [
  lesson(
    'prop-size',
    ['Діаметр і кількість лопатей', 'Diameter and blade count'],
    [
      'Діаметр пропелера — діаметр кола, яке описує кінчик лопаті. Кількість лопатей рахують окремо. У трилопатевого пропелера лінія між двома кінчиками не проходить через вісь.',
      'A propeller’s diameter is the distance across the circle traced by a blade tip. On a three-bladed prop, measuring between two tips misses the centre and gives you too small a value.',
    ],
    [
      'На схемі від осі до кінчика лопаті 15 мм. Отже, діаметр пропелера становить 30 мм за будь-якої кількості лопатей. Для сумісності з двигуном важливий і спосіб кріплення пропелера до вала.',
      'The blade tip is 15 mm from the shaft, so the propeller measures 30 mm across, regardless of blade count. Also check how the prop attaches to the motor shaft.',
    ],
    { detail: { reference: references.air } },
  ),
];
export const extraTerms = [
  term(
    'wheelbase',
    'dimensions',
    ['База рами', 'Wheelbase'],
    [
      'Для квадрокоптера зазвичай відстань між центрами протилежних моторів.',
      'Usually the diagonal distance between opposite motor centres on a quad.',
    ],
  ),
  term(
    'AIO',
    'aio',
    ['Інтегрована плата', 'All-in-one board'],
    [
      'Плата, що поєднує кілька функцій. Склад залежить від версії.',
      'A single circuit board that combines several functions. Check the specifications for your board revision.',
    ],
    'AIO',
  ),
  term(
    'gyro',
    'sensors',
    ['Гіроскоп', 'Gyroscope'],
    ['Датчик кутової швидкості.', 'A sensor that measures angular rate.'],
  ),
];

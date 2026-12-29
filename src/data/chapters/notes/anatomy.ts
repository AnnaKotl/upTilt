import { lesson, term } from '../../chapter';
import { references } from './references';
export const frameNotes = [
  lesson(
    'dimensions',
    ['Що саме виміряли?', 'Which dimension is it?'],
    [
      'У назві мікрокоптера число часто вказує на колісну базу. На кресленні шукай Wheelbase. У квадрокоптера це зазвичай відстань між осями двох протилежних моторів по діагоналі.',
      'A micro quad’s name often hints at its wheelbase. Look for “Wheelbase” on the drawing. On a quad it usually measures the diagonal between opposite motor centres.',
    ],
    [
      'Накресли відрізок 65 мм. Якщо це база, кільця виходять за обидва його кінці. Для футляра потрібні зовнішні габарити, а для пропелера — діаметр, який допускає рама.',
      'Draw a 65 mm line. If it is the wheelbase, the guards extend past both ends. A case needs the outer dimensions. A prop needs the diameter the frame supports.',
    ],
    { detail: { reference: references.air } },
  ),
];
export const controllerNotes = [
  lesson(
    'aio',
    ['Що об’єднує AIO', 'What an AIO combines'],
    [
      'FC описує роль польотного контролера, ESC — роль регулятора обертів. AIO означає, що кілька функцій розміщено на одній платі. Точний перелік залежить від моделі та ревізії.',
      'FC describes the flight controller’s job. ESC describes a speed controller’s job. An all-in-one board combines functions on a single PCB. The exact list depends on the model and revision.',
    ],
    [
      'У специфікації знайди окремі згадки про FC, ESC, приймач і відеопередавач. Біля кожного запиши «на платі», «окремо» або «невідомо». З одного напису AIO неможливо встановити наявність приймача.',
      'Look up the FC, ESCs, receiver and video transmitter separately. Mark each one as onboard, separate or unknown. The letters AIO alone cannot tell you if a receiver is present.',
    ],
    { detail: { reference: references.air } },
  ),
  lesson(
    'sensors',
    ['Що відчуває плата', 'What the board senses'],
    [
      'Гіроскоп вимірює, як швидко плата обертається. Нерухомий нахилений контролер і нерухомий горизонтальний можуть давати майже однакові покази гіроскопа. Для оцінки нахилу в спокої корисні дані акселерометра.',
      'A gyroscope measures rotation rate. A tilted board at rest can give almost the same gyro readings as a level board at rest. The accelerometer helps estimate tilt while stationary.',
    ],
    [
      'Уяви поворот книжки з горизонтального положення на ребро. Пік швидкості припадає на рух між цими положеннями. Коли тримаєш книжку нерухомо, швидкість знову нульова, хоча кут змінився.',
      'Imagine turning a book from flat to upright. The rate peaks during the movement. Once you hold it still the rate returns to zero, even though the angle has changed.',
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
      'Prop diameter is the diameter of the circle swept by a blade tip. Count blades separately. On a three-blade prop, a line between two tips misses the centre.',
    ],
    [
      'На малюнку відклади 15 мм від осі до кінчика. Повний діаметр буде 30 мм і для двох, і для трьох лопатей. Щоб перевірити сумісність, знадобиться ще й тип кріплення до мотора.',
      'Measure 15 mm from the axis to the tip in a sketch. That gives a 30 mm diameter for both two and three blades. Compatibility also depends on the motor mounting interface.',
    ],
    { detail: { reference: references.air } },
  ),
];
export const extraTerms = [
  term(
    'wheelbase',
    'dimensions',
    ['Колісна база', 'Wheelbase'],
    [
      'Для квадрокоптера зазвичай відстань між центрами протилежних моторів.',
      'Usually the diagonal distance between opposite motor centres on a quad.',
    ],
  ),
  term(
    'AIO',
    'aio',
    ['Інтегрована плата', 'All-in-one'],
    [
      'Плата, що поєднує кілька функцій. Склад залежить від версії.',
      'A board combining several functions. The list depends on the version.',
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

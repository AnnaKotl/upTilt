import { lesson, term } from '../../chapter';
import { references } from './references';
export const forcesNotes = [
  lesson(
    'inertia',
    ['Чому коптер ще рухається?', 'Why does it keep moving?'],
    [
      'Коли коптер вирівнюється, він ще має горизонтальну швидкість. Щоб її змінити, потрібна сила. Тому в симуляторі ворота можуть і далі наближатися, навіть коли коптер уже не нахилений уперед.',
      'Levelling the quad doesn’t stop it. It still has forward speed, and it takes a force to change that speed. That’s why the gate can keep getting closer even after you level out.',
    ],
    [
      'Зупини повтор через секунду після вирівнювання. Чи збільшився отвір воріт у кадрі? За незмінного поля зору й прямого підходу це ознака зближення. Опір повітря поступово сповільнює модель.',
      'Pause the replay a second after you level out. Do the gates look bigger? On a straight approach with the same field of view, that’s a sign you’re still moving towards them. Drag gradually slows you down.',
    ],
    { detail: { reference: references.motion } },
  ),
];
export const axesNotes = [
  lesson(
    'body-frame',
    ['Де тепер праворуч?', 'Which way is right in the camera view?'],
    [
      'Правий бік коптера визначає його власний ніс. На плані кімнати верх аркуша лишається на місці, а осі коптера повертаються разом із ним. Це дві системи відліку.',
      'Imagine looking out through the quad’s camera. As the nose turns, your right turns with it. On a floor plan, the right edge of the page stays put. These are two different frames of reference.',
    ],
    [
      'Поверни ніс донизу на плані й передбач, куди вкаже правий промінь. У камері це досі праворуч. Для людини, яка дивиться на план, це вже лівий бік аркуша.',
      'Point the nose down the page and predict where the right arm will point. It still faces right in the camera view, but it now points towards the left edge of the plan.',
    ],
    { detail: { reference: references.axes } },
  ),
  lesson(
    'rate-angle',
    ['Кут і швидкість повороту', 'Angle and turn rate'],
    [
      'Кут описує положення в певну мить. Кутова швидкість показує, як швидко змінюється кут. Щоб знайти кут повороту за сталої кутової швидкості, помнож її на тривалість руху.',
      'An angle describes orientation at a given instant. Angular velocity tells you how quickly that angle changes. At a constant rate, multiply the rate by the time spent turning to find the angle turned.',
    ],
    [
      'У спрощеній моделі стала швидкість 60°/с за чверть секунди дає поворот на 15°, а за пів секунди — на 30°. Якщо швидкість змінювалася, одного пікового значення для розрахунку замало.',
      'At a steady 60°/s, the quad turns 15° in a quarter of a second and 30° in half a second. If the rate changes, the peak rate alone won’t tell you how far it turned.',
    ],
    { detail: { reference: references.acro } },
  ),
];
export const feedbackNotes = [
  lesson(
    'tracking',
    ['Команда й відгук', 'Command and response'],
    [
      'На графіку задана швидкість обертання показує запит, а гіроскоп — виміряну реакцію. Для порівняння вибери ту саму вісь, одиниці та часову позначку на обох лініях.',
      'One trace shows the target angular rate. The other shows the rate measured by the gyro. Compare readings for the same axis at the same instant, using the same units.',
    ],
    [
      'Якщо в одну мить запит дорівнює 40°/с, а вимір — 30°/с, різниця становить 10°/с. Переглянь сусідні точки. Коротка різниця на початку руху й стійке відхилення мають різний вигляд.',
      'If the target is 40°/s and the gyro reads 30°/s, the error is 10°/s. Look at the next few samples. Does the gap close as the quad starts turning, or does it persist?',
    ],
    { detail: { reference: references.review } },
  ),
];
export const extraTerms = [
  term(
    'inertia',
    'inertia',
    ['Інерція', 'Inertia'],
    [
      'Властивість тіла зберігати швидкість, якщо сили врівноважені.',
      'The tendency of a body to maintain velocity when forces balance.',
    ],
  ),
  term(
    'rate',
    'rate-angle',
    ['Кутова швидкість', 'Angular rate'],
    [
      'Зміна кута за одиницю часу, наприклад у градусах за секунду.',
      'Change in angle per unit time, for example in degrees per second.',
    ],
  ),
];

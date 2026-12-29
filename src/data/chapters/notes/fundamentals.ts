import { lesson, term } from '../../chapter';
import { references } from './references';
export const forcesNotes = [
  lesson(
    'inertia',
    ['Чому коптер ще рухається?', 'Why does it keep moving?'],
    [
      'Коли горизонтальні сили врівноважені, горизонтальна швидкість перестає змінюватися. Вона може бути й ненульовою. Саме тому після вирівнювання моделі в симуляторі ворота інколи продовжують наближатися.',
      'When horizontal forces balance, horizontal velocity stops changing. It can still be nonzero. That explains why a gate may keep getting closer after you level the model in a simulator.',
    ],
    [
      'Зупини повтор через секунду після вирівнювання. Чи збільшився отвір воріт у кадрі? За незмінного поля зору й прямого підходу це ознака зближення. Опір повітря поступово сповільнює модель.',
      'Pause a replay one second after levelling. Has the opening grown? With a fixed field of view and a straight approach, that suggests continued motion towards it. Air resistance gradually slows the model.',
    ],
    { detail: { reference: references.motion } },
  ),
];
export const axesNotes = [
  lesson(
    'body-frame',
    ['Де тепер праворуч?', 'Which way is right now?'],
    [
      'Правий бік коптера визначає його власний ніс. На плані кімнати верх аркуша лишається на місці, а осі коптера повертаються разом із ним. Це дві системи відліку.',
      'The nose defines the quad’s right side. On a room plan the top of the page stays put while the body axes turn with the aircraft. These are two frames of reference.',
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
      'Кут описує положення в конкретний момент. Кутова швидкість показує, наскільки змінюється кут за секунду. До числа в градусах за секунду завжди треба додати тривалість руху.',
      'Angle describes orientation at an instant. Angular rate tells you how fast the angle changes. To turn a rate in degrees per second into an angle, you also need a duration.',
    ],
    [
      'У спрощеній моделі стала швидкість 60°/с за чверть секунди дає поворот на 15°, а за пів секунди — на 30°. Якщо швидкість змінювалася, одного пікового значення для розрахунку замало.',
      'At a steady 60°/s, a quarter second gives 15° and half a second gives 30°. If the rate varied, a single peak value cannot tell you the total angle.',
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
      'On a plot, the requested rotation rate is the command and the gyroscope measures the response. Compare the same axis, units and timestamp on both traces.',
    ],
    [
      'Якщо в одну мить запит дорівнює 40°/с, а вимір — 30°/с, різниця становить 10°/с. Переглянь сусідні точки. Коротка різниця на початку руху й стійке відхилення мають різний вигляд.',
      'If the command is 40°/s and the measurement is 30°/s, the difference is 10°/s. Look at nearby points. A brief difference at the start of a move looks different from a persistent offset.',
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

import { lesson, term } from '../../chapter';
import { references } from './references';
export const repeatableCheckNotes = [
  lesson(
    'baseline',
    ['З чим порівнювати?', 'What is the baseline?'],
    [
      'Збережи один короткий сценарій із відомим результатом. Для повтору потрібні ті самі версії, модель, сцена й дія. Вкажи, що саме вважаєш успішною спробою.',
      'Pick a short test with a known result. Record the software versions, model, scene and control input so you can repeat it under the same conditions. Decide what counts as a pass.',
    ],
    [
      'Приклад для симулятора — у профілі A рух праворуч змінює тільки Roll. Повтори з B і повернись до A. Якщо при поверненні результат теж змінився, шукай ще одну відмінність між спробами.',
      'With profile A, moving the stick right changes only Roll. Try profile B, then switch back to A. If A now gives a different result, check what else changed between runs.',
    ],
    { detail: { reference: references.bug } },
  ),
  lesson(
    'observations',
    ['Відчуття й вимірювання', 'Impressions and measurements'],
    [
      'Фраза «після оновлення наче смикається» добре описує відчуття. Для перевірки додай, де це видно і як часто. Значення FPS записуй лише з лічильника або журналу.',
      '“It feels choppy after the update” records a useful impression. Add where and how often it happens. Only report an FPS value if a counter or log supplied it.',
    ],
    [
      'Наприклад, «На другому повороті зображення завмерло в трьох із п’яти спроб. Звук не переривався. FPS не вимірювали». За цим описом можна повторити перевірку, не вгадуючи, який компонент несправний.',
      '“The picture froze at the second turn on three out of five runs. The audio kept playing. I didn’t record the frame rate.” That’s enough for someone else to repeat the test without guessing at the cause.',
    ],
    { detail: { reference: references.bug } },
  ),
];
export const readingALogNotes = [
  lesson(
    'align',
    ['Як сумістити два записи', 'Aligning two recordings'],
    [
      'Записи можуть починатися в різний час. Знайди подію, яку видно в обох, і візьми її за спільний початок відліку. Зсув шкали часу не змінює виміряних значень.',
      'If the recordings start at different times, find an event you recognise in both. Treat it as time zero on each timeline. Aligning the traces leaves the measured values unchanged.',
    ],
    [
      'У першому записі спалах видно на третій секунді, у другому — на п’ятій. Посунь другий запис на дві секунди ліворуч. Чи збігається наступна мітка? За різницею часу старту не можна визначити затримку обладнання.',
      'A flash appears at 3 s in recording A and 5 s in B. Shift B two seconds to the left, then check whether the next markers line up. The difference in start times tells you nothing about hardware latency on its own.',
    ],
    {
      detail: { reference: references.review },
      children: [
        lesson(
          'sampling',
          ['Що було між точками?', 'Between samples'],
          [
            'Лінія на графіку може з’єднувати окремі вимірювання. Якщо значення записуються кожні 100 мс, коротша подія іноді повністю потрапляє між сусідніми точками.',
            'The line on a graph often connects individual samples. If the sensor takes a reading every 100 ms, it can miss an event that starts and ends between readings.',
          ],
          [
            'Датчик показав нуль на 0 і 100 мс. Чи можна виключити рух між 30 і 60 мс? Для цього потрібні додаткові вимірювання. Збільшення масштабу графіка нових точок не додасть.',
            'A sensor read zero at 0 and 100 ms. Can you exclude motion between 30 and 60 ms? That would require more measurements. Zooming in cannot create new samples.',
          ],
          { detail: { reference: references.review } },
        ),
      ],
    },
  ),
];
export const extraTerms = [
  term(
    'baseline',
    'baseline',
    ['Базовий сценарій', 'Baseline'],
    [
      'Відомі умови та результат, із якими порівнюють повтори.',
      'A known set of conditions and a result to compare later runs against.',
    ],
  ),
  term(
    'sample',
    'sampling',
    ['Відлік', 'Sample'],
    [
      'Значення, зафіксоване в конкретну мить.',
      'A measurement taken at a specific instant.',
    ],
  ),
];

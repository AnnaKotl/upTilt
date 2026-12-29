import { lesson, term } from '../../chapter';
import { references } from './references';
export const repeatableCheckNotes = [
  lesson(
    'baseline',
    ['З чим порівнювати?', 'What is the baseline?'],
    [
      'Збережи один короткий сценарій із відомим результатом. Для повтору потрібні ті самі версії, модель, сцена й дія. Вкажи, що саме вважаєш успішною спробою.',
      'Keep a short scenario with a known outcome. A repeat needs the same versions, model, scene and input. Define what counts as a successful attempt.',
    ],
    [
      'Приклад для симулятора — у профілі A рух праворуч змінює тільки Roll. Повтори з B і повернись до A. Якщо при поверненні результат теж змінився, шукай ще одну відмінність між спробами.',
      'In profile A, a move to the right changes only Roll. Repeat with B and return to A. If A has changed too, look for another difference between runs.',
    ],
    { detail: { reference: references.bug } },
  ),
  lesson(
    'observations',
    ['Відчуття й вимірювання', 'Observation and measurement'],
    [
      'Фраза «після оновлення наче смикається» добре описує відчуття. Для перевірки додай, де це видно і як часто. Значення FPS записуй лише з лічильника або журналу.',
      '“It feels choppy after the update” records a useful impression. Add where and how often it happens. Only report an FPS value if a counter or log supplied it.',
    ],
    [
      'Приклад нотатки — «на другому повороті в трьох із п’яти повторів картинка завмирала, звук тривав, FPS не записувала». За цим описом можна повторити перевірку без припущення про несправну відеокарту.',
      'A useful note reads “On turn two the picture froze in three of five runs. Audio continued. FPS was not recorded.” This can be retested without assuming a faulty graphics card.',
    ],
    { detail: { reference: references.bug } },
  ),
];
export const readingALogNotes = [
  lesson(
    'align',
    ['Як сумістити два записи', 'Aligning two recordings'],
    [
      'Два записи можуть починатися в різні моменти. Вибери одну впізнавану подію, видиму в обох, і прийми її за спільний нуль. Пересування шкали часу залишає самі вимірювання незмінними.',
      'Recordings can start at different times. Find one recognisable event visible in both and use it as a shared zero. Moving the timeline leaves the measurements intact.',
    ],
    [
      'У першому записі спалах на 3 с, у другому на 5 с. Посунь другий на 2 с ліворуч. Звір наступну мітку. Різниця стартів сама по собі не вимірює затримку обладнання.',
      'A flash occurs at 3 s in A and 5 s in B. Move B two seconds left and check the next marker. A start offset alone cannot measure hardware latency.',
    ],
    {
      detail: { reference: references.review },
      children: [
        lesson(
          'sampling',
          ['Що було між точками?', 'Between samples'],
          [
            'Лінія на графіку може з’єднувати окремі вимірювання. Якщо значення записуються кожні 100 мс, коротша подія іноді повністю потрапляє між сусідніми точками.',
            'A line on a chart can join separate measurements. With samples every 100 ms a shorter event may fit entirely between two readings.',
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
      'Known conditions and result used as a reference for repeats.',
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

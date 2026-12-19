import { lesson, term, type ChapterContent } from '../chapter';

export const testing: ChapterContent = {
  intro: [
    'Чому після оновлення симулятор інакше реагує на стік? Збережи умови перевірки, порівняй дві спроби й запиши, що змінилося. Так з одного спостереження виходить звіт, з яким може працювати розробник.',
    'Why does the simulator respond differently to a stick after an update? Record the test conditions, compare two runs and describe what changed. That gives a developer a report they can investigate.',
  ],
  lessons: [
    lesson(
      'repeatable-check',
      ['Як описати збій у симуляторі', 'Reporting a simulator bug'],
      [
        'Почни з очікуваного результату. Якщо в профілі лівому стіку призначено газ, рух угору має підняти індикатор газу. Запиши версію симулятора, назву профілю та спосіб підключення пульта. Відкрий меню вводу, зроби один рух і запиши назву індикатора, який відреагував.',
        'Start with an expectation. If the profile maps the left stick to throttle, moving it up should raise the throttle bar. Record the simulator version, profile and controller connection. Open the input screen, make one movement and note which bar responds.',
      ],
      [
        'Приклад запису після трьох спроб: «У профілі A щоразу рухається смуга тангажу, смуга газу стоїть». Повтори з іншою копією профілю, змінивши лише призначення осі. Додай обидва результати й знімок екрана. Це дає змогу перевірити припущення про профіль, навіть якщо причина ще невідома.',
        'A note after three attempts might read “With profile A the pitch bar moves every time and the throttle bar stays still.” Repeat with a copy of the profile, changing only the axis assignment. Include both results and a screenshot so someone else can test the profile hypothesis.',
      ],
    ),
    lesson(
      'reading-a-log',
      ['Як читати журнал за часом', 'Reading a log by timestamp'],
      [
        'Журнал зберігає послідовність вимірювань із позначками часу. Перед порівнянням двох ліній прочитай назви величин, одиниці й шкалу часу. У PX4 Flight Review можна переглядати графіки з одного запису. Для вправи підійде готовий навчальний лог.',
        'A log records measurements against time. Before comparing two traces, read the signal names, units and time scale. PX4 Flight Review displays plots from a single recording. A sample log is enough for this exercise.',
      ],
      [
        'Уяви запис вправи: таймер іде від 0 до 20 с, а значення однієї осі відсутні між 8 і 10 с. Познач цей інтервал як пропуск даних. Нуль був би виміряним значенням. За самим пропуском визначити положення стіка неможливо.',
        'Imagine a practice recording lasting 20 seconds with no samples for one axis between seconds 8 and 10. Mark that interval as missing data. Zero would be a measured value. The gap alone cannot tell you where the stick was.',
      ],
      {
        detail: {
          reference: {
            label: 'PX4 · Flight Reporting',
            url: 'https://docs.px4.io/main/en/getting_started/flight_reporting',
          },
        },
      },
    ),
  ],
  terms: [
    term(
      'preconditions',
      'repeatable-check',
      ['Початкові умови', 'Preconditions'],
      [
        'Стан системи перед перевіркою. Наприклад, вибраний профіль пульта.',
        'The state of the system before a check, such as the selected controller profile.',
      ],
    ),
    term(
      'log',
      'reading-a-log',
      ['Журнал', 'Log'],
      [
        'Запис подій або вимірювань у часі.',
        'A record of events or measurements over time.',
      ],
    ),
    term(
      'timestamp',
      'reading-a-log',
      ['Часова позначка', 'Timestamp'],
      [
        'Показує, коли записано подію або вимірювання. За нею можна зіставити два графіки.',
        'The time recorded for an event or measurement. Use it to align two plots.',
      ],
    ),
  ],
};

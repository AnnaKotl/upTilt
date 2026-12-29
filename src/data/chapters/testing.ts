import {
  repeatableCheckNotes,
  readingALogNotes,
  extraTerms,
} from './notes/testing';
import { lesson, term, type ChapterContent } from '../chapter';

export const testing: ChapterContent = {
  intro: [
    'Стік повернувся в центр чи програма перестала записувати його положення? Пересувай позначку часу вздовж двох графіків. Знайди проміжок, у якому даних для відповіді бракує.',
    'Did the stick return to centre, or did the software stop recording? Move the time marker across both traces and find the interval where the log can’t tell you.',
  ],
  bridge: {
    topic: 'equipment',
    label: ['Як перевірити вихід пульта', 'Checking the radio output'],
  },
  reading: [
    {
      label: 'PX4 · Flight Review',
      url: 'https://docs.px4.io/main/en/getting_started/flight_reporting',
    },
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
        '«У профілі A в усіх трьох спробах рухається індикатор тангажу, а індикатор газу залишається на місці». Зроби копію профілю, зміни лише призначення осі й повтори перевірку. Додай до опису обидва результати й знімок екрана.',
        '“In all three attempts with profile A, the pitch bar moved while the throttle bar stayed still.” Copy the profile, change just the axis assignment and repeat the test. Include both results and a screenshot so someone else can reproduce the issue.',
      ],
      { children: repeatableCheckNotes },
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
        'Imagine a 20-second log with no readings for one axis between 8 and 10 seconds. Mark that interval as a gap. A zero would mean the logger actually recorded a value. A gap tells you nothing about the stick’s position.',
      ],
      {
        children: readingALogNotes,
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
    ...extraTerms,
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
        'Запис подій або вимірювань із часовими позначками. Розмовна назва — «лог».',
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
    term(
      'gap',
      'reading-a-log',
      ['Пропуск даних', 'Data gap'],
      [
        'Проміжок, за який очікуваних вимірювань у журналі немає.',
        'A time interval for which the expected measurements are missing from the log.',
      ],
    ),
  ],
};

import {
  betaflightNotes,
  edgetxNotes,
  versionsAndBackupsNotes,
  extraTerms,
} from './notes/firmware';
import { lesson, term, type ChapterContent } from '../chapter';

export const firmware: ChapterContent = {
  intro: [
    'На екрані Betaflight App коптер нахиляється разом із платою. Де працює програма, яка визначає цей нахил? Зміни кут плати й порівняй, що видно зі зв’язком і без нього.',
    'In Betaflight App the model tilts with the board. Where does the software that estimates its orientation run? Change the board angle with and without a connection.',
  ],
  bridge: {
    topic: 'video',
    label: [
      'Як виглядають показники поверх кадру',
      'See an overlay in the goggles',
    ],
  },
  reading: [
    {
      label: 'Betaflight · Setup',
      url: 'https://betaflight.com/docs/wiki/app/setup-tab',
    },
    {
      label: 'EdgeTX · Model Settings',
      url: 'https://manual.edgetx.org/color-radios/model-settings',
    },
  ],
  referencesFor(id, reference) {
    if (reference) return [reference];
    if (id === 'edgetx')
      return [
        {
          label: 'EdgeTX · Model Settings',
          url: 'https://manual.edgetx.org/color-radios/model-settings',
        },
      ];
    return [
      {
        label: 'Betaflight · Documentation',
        url: 'https://betaflight.com/docs/wiki/app',
      },
    ];
  },
  lessons: [
    lesson(
      'betaflight',
      ['Польотний контролер і Betaflight', 'Flight controllers and Betaflight'],
      [
        'Betaflight Firmware працює на польотному контролері. Betaflight App відкриває його налаштування, показує стан плати та має окремий розділ Firmware Flasher. Доступні вебзастосунок і офіційні завантаження для підтримуваних систем.',
        'Betaflight Firmware runs on the flight controller. Betaflight App reads and edits its settings, shows the board’s status and has a separate Firmware Flasher tab. The project offers a web app and downloads for supported platforms.',
      ],
      [
        'Перш ніж під’єднувати зібраний коптер, зніми пропелери. Перед змінами звір модель плати й збережи поточні налаштування.',
        'Remove the props before connecting an assembled quad. Check the board model and save the current configuration before making changes.',
      ],
      { children: betaflightNotes },
    ),
    lesson(
      'edgetx',
      ['Пульт, профілі та EdgeTX', 'Transmitters, profiles and EdgeTX'],
      [
        'EdgeTX — прошивка для сумісних радіопультів. Профіль моделі зберігає її налаштування. Inputs описує входи від органів керування, Mixes призначає їх каналам, Outputs визначає вихід, а Channel Monitor показує результат.',
        'EdgeTX is firmware for compatible transmitters. A model profile stores its own settings. Inputs describes the controls, Mixes assigns them to channels, Outputs defines the final signals, and Channel Monitor shows the result.',
      ],
      [
        'EdgeTX Buddy — браузерний засіб оновлення. Companion — настільний застосунок для роботи з моделями й резервними копіями. Для симулятора зручно мати окремий профіль і спочатку перевірити осі в меню вводу гри.',
        'EdgeTX Buddy is the browser-based update tool. Companion is a desktop app for working with models and backups. A separate simulator profile helps keep your settings organised. Check the axes in the simulator’s input screen before flying.',
      ],
      { children: edgetxNotes },
    ),
    lesson(
      'versions-and-backups',
      [
        'Модель плати, версії та резервна копія',
        'Board targets, versions and backups',
      ],
      [
        'Назва пристрою, апаратна ревізія, версія прошивки та версія застосунку — різні дані. У Betaflight ціль збірки має відповідати конкретній платі. Для пульта звіряй точну модель з офіційним переліком EdgeTX.',
        'The device name, hardware revision, firmware version and app version are separate details. In Betaflight, the build target must match the actual board. For a transmitter, check the exact model against the EdgeTX compatibility list.',
      ],
      [
        'Резервна копія описує налаштування поточного пристрою. Перед перенесенням її на іншу версію прочитай примітки до випуску: назви параметрів і їхні допустимі значення можуть змінюватися.',
        'A backup contains settings for the current device. Review the release notes before restoring it on another version, since setting names and valid values can change.',
      ],
      { children: versionsAndBackupsNotes },
    ),
  ],
  terms: [
    ...extraTerms,
    term(
      'firmware',
      'betaflight',
      ['Прошивка', 'Firmware'],
      [
        'Програма, яка виконується на самому пристрої. Наприклад, Betaflight працює на польотному контролері.',
        'Software running on the device itself. For example, Betaflight runs on the flight controller.',
      ],
    ),
    term(
      'profile',
      'edgetx',
      ['Профіль моделі', 'Model profile'],
      [
        'Набір налаштувань пульта для конкретної моделі.',
        'A set of transmitter settings for a particular model.',
      ],
    ),
    term(
      'backup',
      'versions-and-backups',
      ['Резервна копія', 'Backup'],
      [
        'Збережені налаштування пристрою, які можна звірити з поточними.',
        'Saved device settings that you can compare with the current configuration.',
      ],
    ),
    term(
      'app',
      'betaflight',
      ['Конфігуратор', 'Configurator'],
      [
        'Застосунок, через який читають стан пристрою та змінюють параметри прошивки.',
        'An application for inspecting a device and changing its firmware settings.',
      ],
    ),
    term(
      'target',
      'versions-and-backups',
      ['Ціль збірки', 'Target'],
      [
        'Позначення апаратної платформи, для якої зібрано прошивку.',
        'Identifies the hardware platform a firmware build is intended for.',
      ],
    ),
  ],
};

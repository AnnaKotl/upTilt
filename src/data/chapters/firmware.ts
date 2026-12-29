import {
  betaflightNotes,
  edgetxNotes,
  versionsAndBackupsNotes,
  extraTerms,
} from './notes/firmware';
import { lesson, term, type ChapterContent } from '../chapter';

export const firmware: ChapterContent = {
  intro: [
    'Коли нахиляєш плату, модель коптера в Betaflight App теж нахиляється. Який пристрій обчислює цей кут? Зміни нахил на схемі, потім вимкни зв’язок із застосунком і повтори рух.',
    'Tilt the board and watch the model in the Betaflight App follow it. Which device calculates the angle? Disconnect the app in the demo and tilt the board again.',
  ],
  bridge: {
    topic: 'video',
    label: [
      'Як виглядають показники поверх кадру',
      'What the pilot sees in the goggles',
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
        'Прошивка Betaflight працює на польотному контролері. У Betaflight App можна переглядати стан плати й змінювати налаштування. Для запису прошивки є вкладка Firmware Flasher. Застосунок доступний у браузері й у версіях для підтримуваних операційних систем.',
        'Betaflight firmware runs on the flight controller. Use the Betaflight App to check the board’s status or adjust its settings. The Firmware Flasher tab lets you install firmware. You can use the app in a browser or download it for a supported operating system.',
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
        'EdgeTX — прошивка пульта. Для кожної моделі пульт зберігає окремі налаштування. В Inputs задають, як обробляти рухи стіків, у Mixes призначають джерела каналам, а в Outputs налаштовують виходи. Результат видно в Channel Monitor.',
        'EdgeTX runs on the radio and stores separate settings for each model. Use Inputs to shape the stick response, Mixes to assign sources to channels and Outputs to adjust the final channel values. Check the result in Channel Monitor.',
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
        'Запиши назву пристрою, ревізію плати, версію прошивки та версію застосунку окремо. У Betaflight звір ідентифікатор плати (target) з документацією виробника. Для пульта перевір точну модель у переліку сумісних пристроїв EdgeTX.',
        'Record the device name, board revision, firmware version and app version separately. For Betaflight, check the firmware target against the board manufacturer’s documentation. For EdgeTX, look up the exact radio model on the compatibility list.',
      ],
      [
        'Резервна копія містить налаштування пристрою. Перш ніж відновлювати їх на іншій версії прошивки, прочитай примітки до випуску. Назви параметрів і допустимі значення можуть змінитися.',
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
      ['Цільова плата (target)', 'Firmware target'],
      [
        'Позначення апаратної платформи, для якої зібрано прошивку.',
        'The identifier for the hardware a particular firmware build supports.',
      ],
    ),
  ],
};

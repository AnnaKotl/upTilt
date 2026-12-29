import type { Bilingual } from './chapter';

export const transmitterGuide =
  'https://cdn.shopify.com/s/files/1/0701/8066/7584/files/TX16SMK3_manual_1.8.pdf?v=1789608956';
export const edgeManual = 'https://manual.edgetx.org/color-radios/';
const product = 'https://radiomasterrc.com/products/';
export const radios = [
  [
    'TX16S MK3',
    'tx16s-mk3-radio-controller',
    '5″ · V6 · Gemini-X',
    '5″ · V6 · Gemini-X',
  ],
  [
    'TX16S MK3 MAX',
    'tx16s-mk3-max-radio-controller-elrs-m2',
    '5″ · AG02 · Gemini-X',
    '5″ · AG02 · Gemini-X',
  ],
  [
    'TX16S MKII',
    'tx16s-mark-ii-radio-controller',
    '4,3″ · ELRS 2,4 ГГц або 4-in-1',
    '4.3″ · 2.4 GHz ELRS or 4-in-1',
  ],
  [
    'Boxer',
    'boxer-radio-controller-m2',
    '128×64 · ELRS або CC2500, є версії 4-in-1',
    '128×64 · ELRS, CC2500 or 4-in-1',
  ],
  [
    'TX12 MKII',
    'tx12-mark-ii-radio-controller',
    '128×64 · ELRS або CC2500',
    '128×64 · ELRS or CC2500',
  ],
].map(([name, slug, uk, en]) => ({ name, url: product + slug, uk, en }));

export const menuGuide: { title: string; path: string; note: Bilingual }[] = [
  {
    title: 'SYS → Radio Setup',
    path: 'radio-settings/radio-settings',
    note: [
      'Загальні налаштування пульта. Тут шукай гучність, підсвічування та попередження. Зміни стосуються всіх профілів.',
      'General settings such as volume, backlight and warnings apply across models.',
    ],
  },
  {
    title: 'SYS → Hardware',
    path: 'radio-settings/hardware',
    note: [
      'Типи перемикачів і калібрування стіків, ручок та повзунків. Спершу подивись, які органи бачить пульт. Для знайомства нічого змінювати не потрібно.',
      'Check the switch types and calibration settings for the sticks, dials and sliders. You can see which controls the radio detects without changing any settings.',
    ],
  },
  {
    title: 'MDL → Model Setup',
    path: 'model-settings/model-setup',
    note: [
      'Перевір назву активної моделі, таймери й попередження. Для тренувань на комп’ютері окремо подивись USB Joystick.',
      'Check the active model name, timers and warnings. For desktop practice, look for USB Joystick.',
    ],
  },
  {
    title: 'Model Setup → Customizable Switches',
    path: 'model-settings/model-setup/customizable-switches',
    note: [
      'Клавіші 1–6 можуть бути окремими або об’єднаними в групи. Від цього залежить, чи скидає натискання попередній вибір.',
      'Keys 1–6 can work independently or in groups. This determines whether pressing a key clears the previous selection.',
    ],
  },
  {
    title: 'Inputs → Mixes → Outputs',
    path: 'model-settings/inputs-mixes-and-outputs',
    note: [
      'Знайди вхід від стіка, його призначення каналу та кінцеві межі виходу. Звір результат у Channel Monitor. Деякі джерела, наприклад перемикачі, можуть потрапляти прямо в Mixes.',
      'Trace the stick input to a channel mix and its output limits. Check the result in Channel Monitor. Sources such as switches can also go straight into Mixes.',
    ],
  },
  {
    title: 'MDL → Special Functions',
    path: 'model-settings/special-functions',
    note: [
      'Тут перемикач може вмикати підсвічування чи голосову підказку на пульті. Для такої дії окремий канал коптера не потрібен.',
      'A switch can turn on the radio’s backlight or play a voice prompt without using a channel on the quad.',
    ],
  },
  {
    title: 'TELE → Channel Monitor',
    path: 'channel-monitor',
    note: [
      'Утримуй TELE на головному екрані. Якщо тут смуга рухається правильно, а у грі відгукується інша вісь, порівняй USB Joystick і призначення в симуляторі.',
      'Hold TELE on the home screen. If the correct bar moves here but the wrong axis moves in the simulator, compare the USB Joystick settings with the simulator’s axis assignments.',
    ],
  },
];

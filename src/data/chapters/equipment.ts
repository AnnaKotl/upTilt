import {
  radiosNotes,
  sticksNotes,
  controlsNotes,
  menuNotes,
  extraTerms,
} from './notes/equipment';
import { lesson, term, type ChapterContent } from '../chapter';
import { edgeManual, transmitterGuide } from '../transmitter';
import { studyTitles } from '../study-titles';

export const equipment: ChapterContent = {
  intro: [
    'На RadioMaster TX16S MK3 два стіки дають чотири незалежні команди. У розкладці Mode 2 спробуй змінити лише газ. А тепер посунь правий стік навскіс і знайди обидві осі, що відгукнулися.',
    'Two sticks on a RadioMaster TX16S MK3 give you four independent controls. In this Mode 2 layout, try moving only the throttle. Then move the right stick diagonally and find both axes that respond.',
  ],
  bridge: {
    topic: 'firmware',
    lesson: 'edgetx',
    label: ['Що зберігає профіль EdgeTX', 'What an EdgeTX profile stores'],
  },
  reading: [
    {
      label: 'EdgeTX · USB Joystick',
      url: edgeManual + 'model-settings/model-setup/usb-joystick',
    },
    {
      label: 'EdgeTX · Channel Monitor',
      url: 'https://manual.edgetx.org/color-radios/channel-monitor',
    },
    {
      label: 'RadioMaster · TX16S MK3',
      url: 'https://radiomasterrc.com/products/tx16s-mk3-radio-controller',
    },
  ],
  referencesFor(id, reference) {
    if (id === 'radios')
      return [
        {
          label: 'MULTI · Protocols',
          url: 'https://www.multi-module.org/basics/supported-protocols',
        },
        {
          label: 'ExpressLRS',
          url: 'https://www.expresslrs.org/quick-start/getting-started/',
        },
      ];
    if (id === 'controls')
      return [
        {
          label: 'RadioMaster · Quick Start Guide 1.8 (PDF)',
          url: transmitterGuide,
        },
      ];
    return [reference ?? { label: 'EdgeTX', url: edgeManual }];
  },
  lessons: [
    {
      id: 'radios',
      children: radiosNotes,
      title: ['Порівняння пультів RadioMaster', 'Comparing RadioMaster radios'],
      paragraphs: [
        [
          'Для симулятора через USB перевір підтримку джойстика. Для польоту звір протокол і діапазон радіомодуля з приймачем. ELRS означає ExpressLRS. Мультипротокольний 4-in-1 сам по собі не підтримує ELRS. Однаковий корпус може приховувати різні модулі.',
          'For a USB simulator, check joystick support. For flight, match the radio module’s protocol and band to the receiver. ELRS means ExpressLRS. A 4-in-1 multiprotocol module on its own does not support ELRS. Identical cases can house different modules.',
        ],
      ],
    },
    lesson(
      'sticks',
      studyTitles['equipment/sticks'],
      [
        'Два стіки мають по дві осі. У типовій розкладці Mode 2 лівий стік відповідає за газ і рискання, правий — за тангаж і крен.',
        'Two sticks provide two axes each. In the common Mode 2 layout, the left stick controls throttle and yaw. The right stick controls pitch and roll.',
      ],
      [
        'Розкладка залежить від режиму пульта. На схемі варто спочатку знайти назву осі, а потім дивитися, де її розташовано.',
        'Stick assignments depend on the transmitter mode. Start by identifying the axis on a diagram, then check where it is assigned.',
      ],
      { children: sticksNotes },
    ),
    lesson(
      'controls',
      studyTitles['equipment/controls'],
      [
        'Стік має неперервний хід. Перемикач зазвичай має кілька фіксованих положень. Екран та індикатори показують стан пульта або активний вибір.',
        'A stick moves through a continuous range. A switch usually has a small number of fixed positions. The display and indicators show transmitter status or the current selection.',
      ],
      [
        'Обери SF і SH на схемі або в переліку. Обидва мають по два стани. Який із них повертається назад, коли його відпускаєш?',
        'Select SF and SH on the diagram or in the list. Both have two states. Which one springs back when you let go?',
      ],
      {
        children: [
          ...controlsNotes,
          lesson(
            'menu',
            ['Меню EdgeTX', 'EdgeTX menus'],
            [
              'Починай із головного екрана. SYS стосується пульта, MDL — вибраної моделі. Усередині меню короткі натискання можуть мати іншу дію. Назви вкладок залежать від версії EdgeTX.',
              'Start at the home screen. SYS covers the radio and MDL covers the current model. Shortcuts can change inside a menu. Tab names vary by EdgeTX version.',
            ],
            [
              'Щоб перевірити саму кнопку, відкрий SYS → Hardware → Debug → Keys. Для стіків і ручок там є Analogs. Якщо рух тут видно, переходь до каналів у профілі.',
              'For a physical key check, open SYS → Hardware → Debug → Keys. Use Analogs for sticks and dials. If the input registers here, move on to the model’s channels.',
            ],
            {
              children: menuNotes,
              detail: {
                reference: {
                  label: 'EdgeTX · User Interface',
                  url: edgeManual + 'user-interface',
                },
              },
            },
          ),
        ],
      },
    ),
  ],
  terms: [
    ...extraTerms,
    term(
      'gimbal',
      'sticks',
      ['Механізм стіка', 'Gimbal'],
      [
        'Вузол, у якому рухається стік. Датчики зчитують його положення по двох осях.',
        'The assembly that holds the stick and senses its position on two axes.',
      ],
    ),
    term(
      'rf-module',
      'radios',
      ['Радіомодуль', 'RF module'],
      [
        'Частина пульта, що передає команди приймачу по радіо. Для прямого USB-з’єднання з грою цей канал не потрібен.',
        'The part of a radio that sends commands to a receiver over the air. A wired USB game connection bypasses that link.',
      ],
    ),
    term(
      'ELRS',
      'radios',
      ['Система радіокерування', 'ExpressLRS'],
      [
        'Відкрита система радіокерування. Модуль пульта та приймач мають підтримувати сумісні версії ExpressLRS і спільний діапазон.',
        'An open radio control system. The module and receiver need compatible ExpressLRS versions and a common frequency band.',
      ],
      'ELRS',
    ),
    term(
      'stick',
      'sticks',
      ['Стік', 'Stick'],
      [
        'Важіль пульта, який можна відхиляти по двох осях.',
        'A control lever that moves along two axes.',
      ],
    ),
    term(
      'mode-2',
      'sticks',
      ['Розкладка Mode 2', 'Mode 2 layout'],
      [
        'Лівий стік керує газом і рисканням, правий — тангажем і креном.',
        'The left stick controls throttle and yaw. The right controls pitch and roll.',
      ],
    ),
    term(
      'switch',
      'controls',
      ['Перемикач', 'Switch'],
      [
        'Орган керування з окремими положеннями. Може фіксуватися або повертатися пружиною.',
        'A control with distinct positions. It may latch or spring back when released.',
      ],
    ),
    term(
      'channel',
      'menu',
      ['Канал керування', 'Control channel'],
      [
        'Окреме числове значення на виході профілю, наприклад команда крену.',
        'One numeric output of a model profile, such as a roll command.',
      ],
    ),
    term(
      'trim',
      'controls',
      ['Тример', 'Trim'],
      [
        'Клавіша для невеликих крокових поправок. Її вплив задає профіль.',
        'A rocker for small incremental adjustments. Its effect depends on the model.',
      ],
    ),
    term(
      'mix',
      'menu',
      ['Мікшування', 'Mixing'],
      [
        'Правила, за якими пульт перетворює входи на значення каналів.',
        'Rules that translate input sources into channel values.',
      ],
    ),
  ],
};

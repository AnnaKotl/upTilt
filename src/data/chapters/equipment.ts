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
    'Два стіки RadioMaster TX16S MK3 керують чотирма осями. У розкладці Mode 2 спробуй змінити лише газ. Тепер посунь правий стік навскіс. Які два показники змінилися?',
    'Each stick on the RadioMaster TX16S MK3 controls two axes. In Mode 2, try changing just the throttle. Now move the right stick diagonally. Which two readings change?',
  ],
  bridge: {
    topic: 'firmware',
    lesson: 'edgetx',
    label: ['Що зберігає профіль EdgeTX', 'What does an EdgeTX model store?'],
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
          'Для симулятора перевір, чи може пульт працювати як USB-джойстик. Для польоту потрібна сумісність радіомодуля з приймачем за протоколом і діапазоном частот. ELRS — скорочення від ExpressLRS. Модуль 4-in-1 не підтримує ELRS. Пульти в однакових корпусах можуть мати різні модулі.',
          'For simulator use, check whether the radio can act as a USB joystick. To fly a quad, you also need a transmitter module and receiver that support the same protocol and frequency band. Two radios can look identical but have different modules. A 4-in-1 module does not support ExpressLRS (ELRS).',
        ],
      ],
    },
    lesson(
      'sticks',
      studyTitles['equipment/sticks'],
      [
        'Два стіки мають по дві осі. У типовій розкладці Mode 2 лівий стік відповідає за газ і рискання, правий — за тангаж і крен.',
        'Each stick moves along two axes. In Mode 2, the left stick controls throttle and yaw, and the right controls pitch and roll.',
      ],
      [
        'В інших розкладках осі можуть бути на іншому стіку. Знайди на схемі Throttle і перевір, який рух відповідає за газ у твоєму симуляторі.',
        'Other stick modes assign these controls differently. Find Throttle on the diagram, then check which stick movement changes it in your simulator.',
      ],
      { children: sticksNotes },
    ),
    lesson(
      'controls',
      studyTitles['equipment/controls'],
      [
        'Стік має неперервний хід. Перемикач зазвичай має кілька фіксованих положень. Екран та індикатори показують стан пульта або активний вибір.',
        'A stick moves smoothly through a range of values. A switch has distinct positions. Check the screen or the indicator lights to see which setting is active.',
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
              'На головному екрані натисни SYS, щоб відкрити налаштування пульта, або MDL, щоб відкрити налаштування активної моделі. У меню ці кнопки можуть діяти інакше. Назви вкладок залежать від версії EdgeTX.',
              'From the home screen, press SYS for radio settings or MDL for the current model’s settings. The same buttons can behave differently inside menus. Tab names vary by EdgeTX version.',
            ],
            [
              'Щоб перевірити саму кнопку, відкрий SYS → Hardware → Debug → Keys. Для стіків і ручок там є Analogs. Якщо рух тут видно, переходь до каналів у профілі.',
              'To test a button, open SYS → Hardware → Debug → Keys. For sticks and dials, use Analogs. If the radio detects the movement, check the corresponding channel in Channel Monitor.',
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
        'Sends commands from the radio to the receiver. When you use a USB cable to control a simulator, the commands travel through the cable instead.',
      ],
    ),
    term(
      'ELRS',
      'radios',
      ['Система радіокерування', 'ExpressLRS'],
      [
        'Система радіокерування з відкритим кодом. Радіомодуль і приймач мають підтримувати сумісні версії ExpressLRS і працювати в одному діапазоні частот.',
        'An open-source radio control system. The transmitter module and receiver need compatible versions of ExpressLRS and a shared frequency band.',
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
        'Значення, яке пульт передає для окремої функції, наприклад крену.',
        'A numerical value the radio sends for a particular function, such as roll.',
      ],
    ),
    term(
      'trim',
      'controls',
      ['Тример', 'Trim'],
      [
        'Клавіша для невеликих крокових поправок. Її вплив задає профіль.',
        'A control that makes small adjustments in steps. The active model determines what each trim does.',
      ],
    ),
    term(
      'mix',
      'menu',
      ['Мікшування', 'Mixing'],
      [
        'Правила, за якими пульт перетворює входи на значення каналів.',
        'How the radio combines inputs and assigns them to output channels.',
      ],
    ),
  ],
};

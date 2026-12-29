import { lesson, term } from '../../chapter';
import { references } from './references';
export const radiosNotes = [
  lesson(
    'usb-radio',
    ['Чи потрібен ELRS для симулятора?', 'Do I need ELRS for a simulator?'],
    [
      'Для тренувань через USB радіомодуль не потрібен. Пульт має підтримувати режим USB-джойстика, а кабель — передавання даних. Саме кабелем команди зі стіків надходять до комп’ютера.',
      'You can fly in a simulator over USB without using the radio’s RF module. You just need a radio that supports USB joystick mode and a cable that carries data.',
    ],
    [
      'Якщо обираєш між TX16S MKII 4-in-1 та ELRS для симулятора, перевір, чи зручно тримати пульт і чи дістаєш до тумблерів. Якщо плануєш літати на коптері, з’ясуй, який протокол і діапазон частот підтримує його приймач.',
      'Both the 4-in-1 and ELRS versions of the TX16S MKII work over USB. Try the grip and see how easily you can reach the switches. If you plan to fly a quad as well, check which protocol and frequency band its receiver uses.',
    ],
    { detail: { reference: references.stick } },
  ),
];
export const sticksNotes = [
  lesson(
    'centres',
    [
      'Чому стік газу не повертається в центр?',
      'Why doesn’t the throttle stick return to centre?',
    ],
    [
      'Пружина повертає стік до центру. На пульті для коптера вісь газу зазвичай не центрується. У Mode 2 це вертикальна вісь лівого стіка. Відпусти його й подивись, чи залишиться він у тому самому положенні.',
      'A spring normally returns a stick to centre. On most radios set up for quads, the throttle stays where you leave it. In Mode 2, that’s the up-and-down movement of the left stick.',
    ],
    [
      'Порівняй лівий і правий стіки на екрані Analogs. Спершу відпусти їх, потім постав обидва посередині рукою. Різницю між цими двома спостереженнями легко помилково прийняти за збите калібрування.',
      'Open Analogs and let go of both sticks. Now centre them by hand. If the throttle only reaches the midpoint when you move it there, check whether that axis has a centring spring before you suspect a calibration problem.',
    ],
    { detail: { reference: references.hw } },
  ),
];
export const controlsNotes = [
  lesson(
    'switch-types',
    ['Кнопка, тумблер чи ручка?', 'Button, switch or dial?'],
    [
      'Чи має перемикач залишатися в обраному положенні? SF фіксується, а SH повертається назад, щойно його відпускаєш. Ручка S1 дає змогу змінювати значення плавно.',
      'Should the control stay where you leave it? SF holds its position, SH springs back when you let go, and the S1 dial lets you adjust a value gradually.',
    ],
    [
      'Уяви, що хочеш одним натисканням перезапустити коло, зафіксувати вибраний ракурс і плавно змінювати гучність. Який із трьох елементів ти призначиш для кожної дії?',
      'Suppose you want to restart a lap with one press, keep a camera view selected and adjust the volume smoothly. Which control would you choose for each task?',
    ],
    { detail: { reference: references.hw } },
  ),
];
export const menuNotes = [
  lesson(
    'monitor',
    ['Дві смуги Channel Monitor', 'Why does Channel Monitor show two bars?'],
    [
      'У кольоровому інтерфейсі EdgeTX нижня смуга показує результат мікшування, верхня — вихід після остаточної обробки. Якщо вони збігаються, ти бачиш однакові значення на двох різних етапах.',
      'On an EdgeTX colour screen, the lower bar shows the result of the mix. The upper bar shows the channel output after the output settings take effect. If the bars line up, both stages are giving you the same value.',
    ],
    [
      'У прикладі мікс передає рух стіка без змін. Спробуй інверсію лише на виході. Знак верхнього числа зміниться, а нижня смуга залишиться на своєму боці. У центрі різниці не видно.',
      'In this example, the mix passes the stick input through unchanged. Move the stick off centre and reverse the output. The upper bar switches sides while the lower one stays put. At centre, both read zero.',
    ],
    { detail: { reference: references.screen } },
  ),
  lesson(
    'hardware-check',
    ['Пульт бачить кнопку?', 'Does the radio register the button press?'],
    [
      'На TX16S MK3 відкрий SYS → Hardware → Debug. У Keys перевір кнопки й тумблери, а в Analogs — стіки, повзунки та поворотні ручки. Рухай по одному елементу й стеж за його індикатором.',
      'On the TX16S MK3, open SYS → Hardware → Debug. Use Keys for buttons and switches, and Analogs for sticks, sliders and dials. Move one control at a time and watch its indicator.',
    ],
    [
      'Якщо SH змінює стан у Keys, але в грі нічого не відбувається, перевір наступні ланки. Чи змінюється канал у моніторі? Чи бачить його гра? Запиши останнє місце, де рух ще видно.',
      'If SH registers in Keys but the simulator doesn’t respond, check Channel Monitor, then the simulator’s input screen. Where was the last place you could see the switch change state?',
    ],
    { detail: { reference: references.hw } },
  ),
];
export const extraTerms = [
  term(
    'joystick',
    'usb-radio',
    ['USB-джойстик', 'USB joystick'],
    [
      'У цьому режимі пульт передає комп’ютеру положення осей та стани кнопок через USB.',
      'A mode in which the radio sends axis positions and button presses to a computer over USB.',
    ],
  ),
  term(
    'monitor',
    'monitor',
    ['Монітор каналів', 'Channel Monitor'],
    [
      'Екран EdgeTX для порівняння міксу та виходу каналу.',
      'An EdgeTX screen comparing channel mixes and outputs.',
    ],
  ),
];

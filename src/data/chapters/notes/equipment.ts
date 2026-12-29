import { lesson, term } from '../../chapter';
import { references } from './references';
export const radiosNotes = [
  lesson(
    'usb-radio',
    ['Чи потрібен ELRS для гри?', 'Do I need ELRS to play?'],
    [
      'Коли пульт працює як USB-джойстик, команди потрапляють до комп’ютера кабелем. Для цієї перевірки важливі режим джойстика й кабель з передаванням даних. Вбудований радіомодуль у цьому шляху не бере участі.',
      'In USB joystick mode the computer gets commands through the cable. Check joystick support and use a data cable. The built-in radio module is outside this path.',
    ],
    [
      'Якщо вибираєш між TX16S MKII 4-in-1 та ELRS для симулятора, спершу порівняй хват і доступність перемикачів. Для майбутньої сумісності з приймачем окремо запиши його протокол та діапазон.',
      'When comparing MKII 4-in-1 and ELRS editions for simulation, start with grip and switch reach. For future receiver compatibility, separately record the receiver protocol and band.',
    ],
    { detail: { reference: references.stick } },
  ),
];
export const sticksNotes = [
  lesson(
    'centres',
    ['Чому газ не в центрі?', 'Why is throttle off-centre?'],
    [
      'Пружина повертає вісь до механічного центру. На типовому пульті Mode 2 для коптера вертикальна вісь лівого стіка може залишатись там, де її відпустили. Це залежить від механіки конкретного пульта.',
      'A spring returns an axis to its mechanical centre. On a typical Mode 2 quad radio the left vertical axis may stay where you release it. This depends on the actual gimbal setup.',
    ],
    [
      'Порівняй лівий і правий стіки на екрані Analogs. Спершу відпусти їх, потім постав обидва посередині рукою. Різницю між цими двома спостереженнями легко помилково прийняти за збите калібрування.',
      'Compare both sticks on the Analogs screen. First release them, then centre both by hand. The difference between those observations can easily be mistaken for a calibration error.',
    ],
    { detail: { reference: references.hw } },
  ),
];
export const controlsNotes = [
  lesson(
    'switch-types',
    ['Кнопка, тумблер чи ручка?', 'Button, switch or dial?'],
    [
      'Для вибору елемента подумай, скільки станів має дія і чи треба пам’ятати вибір після відпускання. SF фіксує положення. SH повертається пружиною. S1 дає плавну зміну значення.',
      'Ask how many states you need and whether the choice should persist after release. SF latches, SH springs back and S1 gives a continuous range.',
    ],
    [
      'Для симулятора уяви три дії. Перезапуск кола потребує одного натискання, вибір виду має зберігатися, гучність хочеться змінювати поступово. Який елемент ти обереш для кожної? Це приклади можливих призначень.',
      'Imagine three simulator actions. Restarting a lap takes one press, a view choice should persist and volume changes gradually. Which control would you pick for each? These are possible bindings.',
    ],
    { detail: { reference: references.hw } },
  ),
];
export const menuNotes = [
  lesson(
    'monitor',
    ['Дві смуги Channel Monitor', 'Two Channel Monitor bars'],
    [
      'У кольоровому інтерфейсі EdgeTX нижня смуга показує результат мікшування, верхня — вихід після остаточної обробки. Якщо вони збігаються, ти бачиш однакові значення на двох різних етапах.',
      'In the EdgeTX colour interface the bottom bar shows the mix and the top bar shows the final output. Matching bars mean the values happen to agree at two different stages.',
    ],
    [
      'У прикладі мікс передає рух стіка без змін. Спробуй інверсію лише на виході. Знак верхнього числа зміниться, а нижня смуга залишиться на своєму боці. У центрі різниці не видно.',
      'Here the mix passes the stick through unchanged. Try reversing just the output. The upper value changes sign while the lower bar stays on the same side. At centre the difference disappears.',
    ],
    { detail: { reference: references.screen } },
  ),
  lesson(
    'hardware-check',
    ['Пульт бачить кнопку?', 'Does the radio see the key?'],
    [
      'На TX16S MK3 почни із SYS → Hardware → Debug. У Keys перевір дискретний елемент, в Analogs — вісь стіка або ручку. Стеж за позначкою саме того елемента, який рухаєш.',
      'On the TX16S MK3 start in SYS → Hardware → Debug. Check discrete controls in Keys and axes or knobs in Analogs. Watch the indicator for the control you actually move.',
    ],
    [
      'Якщо SH змінює стан у Keys, але в грі нічого не відбувається, перевір наступні ланки. Чи змінюється канал у моніторі? Чи бачить його гра? Запиши останнє місце, де рух ще видно.',
      'If SH changes in Keys but nothing happens in the game, check the next stages. Does the channel monitor change? Does the game see it? Record the last place where the change still appears.',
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
      'Режим, у якому комп’ютер отримує осі й кнопки від пульта через USB.',
      'Mode that supplies controller axes and buttons to a computer via USB.',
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

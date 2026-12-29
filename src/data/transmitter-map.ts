import type { Bilingual } from './chapter';
type Shape =
  | 'toggle'
  | 'dial'
  | 'slider'
  | 'stick'
  | 'key'
  | 'trim'
  | 'wheel'
  | 'screen'
  | 'position';
function point(
  id: string,
  x: number,
  y: number,
  shape: Shape,
  uk: string,
  en: string,
) {
  return { id, x, y, shape, note: [uk, en] as Bilingual };
}
const three = ['Три положення. ', 'Three positions. '];
function toggle(id: string, x: number, y: number, uk: string, en: string) {
  return point(id, x, y, 'toggle', three[0] + uk, three[1] + en);
}
export const controlGroups = [
  {
    name: ['Тумблери', 'Switches'],
    items: [
      toggle(
        'SA',
        107,
        116,
        'Лівий крайній спереду. Наприклад, вибір однієї з трьох команд симулятора.',
        'Front left, on the outside. You could use this switch to select one of three simulator commands.',
      ),
      toggle(
        'SB',
        171,
        94,
        'Лівий внутрішній спереду. Можна розрізнити три стани на одному допоміжному каналі.',
        'Front left, closer to the centre. Each position can send a different value on the same auxiliary channel.',
      ),
      toggle(
        'SC',
        429,
        94,
        'Правий внутрішній спереду. Наприклад, вибір ракурсу в грі, яка підтримує таке призначення.',
        'Front right, closer to the centre. You could use it to change camera views if the simulator supports that option.',
      ),
      toggle(
        'SD',
        493,
        116,
        'Правий крайній спереду. Одне положення може вмикати голосові сповіщення.',
        'Front right, on the outside. One position could turn on voice alerts.',
      ),
      toggle(
        'SE',
        117,
        54,
        'Зверху ліворуч, ближче до передньої панелі. Одне положення може запускати таймер.',
        'Near the front of the left shoulder. You could use one position to start a timer.',
      ),
      point(
        'SF',
        55,
        80,
        'toggle',
        'Два фіксовані положення. Задній лівий. Підходить для дії з двома станами, наприклад увімкнути або вимкнути підсвічування.',
        'A two-position switch at the back left. It stays where you put it, which makes it useful for turning the backlight on and off.',
      ),
      toggle(
        'SG',
        483,
        54,
        'Зверху праворуч, ближче до передньої панелі. Може задавати три значення для гри.',
        'Near the front of the right shoulder. Each position can send a different value to the simulator.',
      ),
      point(
        'SH',
        545,
        80,
        'toggle',
        'Задній правий, із пружиною. Відпусти — повернеться назад. Зручно для одноразового запиту озвучити значення.',
        'A momentary switch at the back right. It springs back when you let go. You could use it to have the radio read out a value once.',
      ),
    ],
  },
  {
    name: ['Стіки та регулятори', 'Sticks, dials and sliders'],
    items: [
      point(
        'L',
        148,
        225,
        'stick',
        'Лівий стік у Mode 2. Вгору й вниз — газ, ліворуч і праворуч — рискання.',
        'Left stick in Mode 2. Move it up or down to adjust the throttle, or left or right to yaw.',
      ),
      point(
        'R',
        452,
        225,
        'stick',
        'Правий стік у Mode 2. Вгору й вниз — тангаж, ліворуч і праворуч — крен.',
        'Right stick in Mode 2. Move it up or down to pitch, or left or right to roll.',
      ),
      point(
        'S1',
        232,
        80,
        'dial',
        'Ліва поворотна ручка дає плавну зміну значення. Приклад — гучність пульта.',
        'Turn the left dial to adjust a value smoothly, such as the radio’s volume.',
      ),
      point(
        'S2',
        368,
        80,
        'dial',
        'Права поворотна ручка. Може керувати додатковою віссю симулятора.',
        'You can assign the right dial to an extra axis in a simulator.',
      ),
      point(
        'LS',
        42,
        184,
        'slider',
        'Бічний повзунок під пальцями лівої руки. Один із варіантів — плавна зміна гучності.',
        'The slider under your left fingers can adjust the volume gradually.',
      ),
      point(
        'RS',
        558,
        184,
        'slider',
        'Правий бічний повзунок. Може задавати плавний рух віртуальної камери за підтримки гри.',
        'The right slider can pan a virtual camera if the simulator supports it.',
      ),
    ],
  },
  {
    name: ['Тримери T1–T6', 'Trims T1–T6'],
    items: [
      point(
        'L ↔',
        151,
        320,
        'trim',
        'Під лівим стіком. Крокова поправка горизонтальної осі, у Mode 2 це рискання. Вплив залежить від профілю.',
        'Below the left stick. Horizontal trim, typically yaw in Mode 2. Its effect depends on the model.',
      ),
      point(
        'L ↕',
        239,
        258,
        'trim',
        'Поряд із лівим стіком. Поправка вертикальної осі, у Mode 2 це газ. Профіль може ігнорувати трим.',
        'Next to the left stick. Vertical trim, typically throttle in Mode 2. The model may ignore trim.',
      ),
      point(
        'R ↕',
        361,
        258,
        'trim',
        'Поряд із правим стіком. Крокова поправка вертикальної осі, у Mode 2 це тангаж, якщо трим увімкнено.',
        'Next to the right stick. Vertical trim, typically pitch in Mode 2 when enabled.',
      ),
      point(
        'R ↔',
        449,
        320,
        'trim',
        'Під правим стіком. Крокова поправка горизонтальної осі, у Mode 2 це крен, якщо трим увімкнено.',
        'Below the right stick. Horizontal trim, typically roll in Mode 2 when enabled.',
      ),
      point(
        'L +',
        239,
        175,
        'trim',
        'Додатковий лівий тример. Дві сторони клавіші дають окремі натискання. Приклад — зменшити або збільшити вибране значення.',
        'Use the two ends of this extra trim switch on the left to increase or decrease a value.',
      ),
      point(
        'R +',
        361,
        175,
        'trim',
        'Додатковий тример праворуч. Його можна вибрати як джерело в налаштуваннях моделі. На керування він впливає лише після призначення.',
        'This extra trim switch on the right can act as a control source. It only affects the quad if you assign it a function.',
      ),
    ],
  },
  {
    name: ['Клавіші 1–6', 'Keys 1–6'],
    items: Array.from({ length: 6 }, (_, i) =>
      point(
        String(i + 1),
        210 + i * 36,
        338,
        'position',
        'SW' +
          (i + 1) +
          ' у ряду 1–6. Клавіша може діяти самостійно або вибирати один варіант у групі. Перевір Customizable Switches для активного профілю.',
        'SW' +
          (i + 1) +
          ' in the row of six. The key can act independently or select one option within a group. Check Customizable Switches for the active model.',
      ),
    ),
  },
  {
    name: ['Пульт і меню', 'Radio and menus'],
    items: [
      point(
        'SYS',
        73,
        328,
        'key',
        'На головному екрані коротке натискання відкриває Radio Settings, довге — Radio Setup.',
        'From the home screen, press SYS for Radio Settings or hold it for Radio Setup.',
      ),
      point(
        'MDL',
        527,
        328,
        'key',
        'На головному екрані коротке натискання відкриває Model Settings, довге — Select Model.',
        'From the home screen, press MDL for Model Settings or hold it for Select Model.',
      ),
      point(
        'RTN',
        76,
        398,
        'key',
        'Повернення на рівень вище або скасування поточної дії.',
        'Go back one level or cancel the current action.',
      ),
      point(
        'PAGE›',
        76,
        438,
        'key',
        'Наступна сторінка або вкладка поточного меню.',
        'Next page or tab of the current menu.',
      ),
      point(
        'PAGE‹',
        76,
        478,
        'key',
        'Попередня сторінка або вкладка.',
        'Previous page or tab.',
      ),
      point(
        'TELE',
        76,
        518,
        'key',
        'На головному екрані коротке натискання відкриває Screen Settings, довге — Channel Monitor.',
        'From the home screen, press TELE for Screen Settings or hold it for Channel Monitor.',
      ),
      point(
        'Enter',
        525,
        461,
        'wheel',
        'Ролик праворуч від екрана. Обертай для переходу між пунктами або зміни значення, натисни для вибору чи підтвердження.',
        'Turn the roller to the right of the screen to scroll through options or adjust a value. Press it to select or confirm.',
      ),
      point(
        'Power',
        300,
        218,
        'key',
        'Центральна кнопка живлення вмикає та вимикає пульт.',
        'Use the central power button to turn the radio on or off.',
      ),
      point(
        'LCD',
        300,
        462,
        'screen',
        'Сенсорний екран. Торкнись значка EdgeTX у верхньому лівому куті головного екрана для навігації.',
        'Touchscreen. Tap the EdgeTX icon at the upper left of the home screen to navigate.',
      ),
    ],
  },
];
export const controls = controlGroups.flatMap((group) => group.items);

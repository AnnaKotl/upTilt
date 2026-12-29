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
        'Outer front left. For example, choose one of three simulator commands.',
      ),
      toggle(
        'SB',
        171,
        94,
        'Лівий внутрішній спереду. Можна розрізнити три стани на одному допоміжному каналі.',
        'Inner front left. Can represent three states on one auxiliary channel.',
      ),
      toggle(
        'SC',
        429,
        94,
        'Правий внутрішній спереду. Наприклад, вибір ракурсу в грі, яка підтримує таке призначення.',
        'Inner front right. Could select a camera view in a game that supports it.',
      ),
      toggle(
        'SD',
        493,
        116,
        'Правий крайній спереду. Одне положення може вмикати голосові сповіщення.',
        'Outer front right. One position can enable voice prompts.',
      ),
      toggle(
        'SE',
        117,
        54,
        'Зверху ліворуч, ближче до передньої панелі. Одне положення може запускати таймер.',
        'Left shoulder towards the front. One position could start a timer.',
      ),
      point(
        'SF',
        55,
        80,
        'toggle',
        'Два фіксовані положення. Задній лівий. Підходить для дії з двома станами, наприклад увімкнути або вимкнути підсвічування.',
        'Two maintained positions. Rear left. Suits an on/off choice such as backlighting.',
      ),
      toggle(
        'SG',
        483,
        54,
        'Зверху праворуч, ближче до передньої панелі. Може задавати три значення для гри.',
        'Right shoulder towards the front. Can supply three values to a game.',
      ),
      point(
        'SH',
        545,
        80,
        'toggle',
        'Задній правий, із пружиною. Відпусти — повернеться назад. Зручно для одноразового запиту озвучити значення.',
        'Spring-loaded rear right switch. Release it and it returns. Useful for requesting a spoken reading.',
      ),
    ],
  },
  {
    name: ['Стіки та регулятори', 'Sticks and adjusters'],
    items: [
      point(
        'L',
        148,
        225,
        'stick',
        'Лівий стік у Mode 2. Вгору й вниз — газ, ліворуч і праворуч — рискання.',
        'Left stick in Mode 2. Vertical travel controls throttle and horizontal travel controls yaw.',
      ),
      point(
        'R',
        452,
        225,
        'stick',
        'Правий стік у Mode 2. Вгору й вниз — тангаж, ліворуч і праворуч — крен.',
        'Right stick in Mode 2. Vertical travel controls pitch and horizontal travel controls roll.',
      ),
      point(
        'S1',
        232,
        80,
        'dial',
        'Ліва поворотна ручка дає плавну зміну значення. Приклад — гучність пульта.',
        'Left rotary dial. A continuous source, for example for radio volume.',
      ),
      point(
        'S2',
        368,
        80,
        'dial',
        'Права поворотна ручка. Може керувати додатковою віссю симулятора.',
        'Right rotary dial. Can drive an additional simulator axis.',
      ),
      point(
        'LS',
        42,
        184,
        'slider',
        'Бічний повзунок під пальцями лівої руки. Один із варіантів — плавна зміна гучності.',
        'Left side slider under your fingers. One possible use is continuous volume control.',
      ),
      point(
        'RS',
        558,
        184,
        'slider',
        'Правий бічний повзунок. Може задавати плавний рух віртуальної камери за підтримки гри.',
        'Right side slider. Can move a virtual camera smoothly if the game supports it.',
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
        'Extra left rocker. Its two directions can decrement or increment a chosen value.',
      ),
      point(
        'R +',
        361,
        175,
        'trim',
        'Додатковий правий тример. Його можна використати як окреме джерело у профілі. Без призначення польотної дії немає.',
        'Extra right rocker. It can serve as another source in a model. It has no flight action unless assigned.',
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
        'З головного екрана відкриває налаштування пульта. Утримання веде до Radio Setup.',
        'From home, opens Radio Settings. Hold for Radio Setup.',
      ),
      point(
        'MDL',
        527,
        328,
        'key',
        'Налаштування активної моделі. Утримання відкриває вибір моделей.',
        'Opens settings for the active model. Hold to select a model.',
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
        'Коротко з головного екрана — налаштування екранів. Утримання — монітор каналів.',
        'From home, press for Screen Settings. Hold for Channel Monitor.',
      ),
      point(
        'Enter',
        525,
        461,
        'wheel',
        'Ролик праворуч від екрана. Обертай для переходу між пунктами або зміни значення, натисни для вибору чи підтвердження.',
        'Wheel to the right of the display. Turn to navigate or change a value. Press to select or confirm.',
      ),
      point(
        'Power',
        300,
        218,
        'key',
        'Центральна кнопка живлення вмикає та вимикає пульт.',
        'Centre power button. Turns the radio on and off.',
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

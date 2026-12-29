import { lesson, term } from '../../chapter';
import { references } from './references';
export const betaflightNotes = [
  lesson(
    'setup-screen',
    ['Що звірити в Setup', 'Reading the Setup preview'],
    [
      'Модель на екрані показує оцінку орієнтації плати. Уяви на корпусі дві мітки — ніс і правий бік. За ними легше відрізнити крен від тангажу, навіть коли камера застосунку дивиться з іншого боку.',
      'The preview shows the board’s estimated orientation. Imagine two marks on the body, one on the nose and one on the right. They help distinguish roll from pitch even when the app views the model from another side.',
    ],
    [
      'На навчальній моделі опусти правий бік. Якщо на зображенні опустився ніс, спершу уточни, де перед моделі та з якого боку на неї дивишся. У версіях App від 2026.6.1 орієнтацію сенсорів перевіряють у Sensors.',
      'In a practice model, lower the right side. If the nose appears to drop instead, first identify the nose and the viewpoint. App versions from 2026.6.1 put sensor alignment in Sensors.',
    ],
    { detail: { reference: references.setup } },
  ),
  lesson(
    'app-or-board',
    ['Яку версію я бачу?', 'Which version am I seeing?'],
    [
      'Застосунок відкривається на комп’ютері, а прошивка запускається на контролері. Номер версії застосунку можна побачити навіть без плати. Для запису версії прошивки потрібні дані конкретного пристрою.',
      'The app runs on the computer and firmware runs on the controller. You can see the app version without a board. The firmware version must come from the device itself.',
    ],
    [
      'На скриншоті інструкції видно інші вкладки? Занотуй назву вкладки, версію App і версію Firmware окремо. Звір зміни інтерфейсу перед тим, як робити висновок про несумісність плати.',
      'Does a guide show different tabs? Record the tab name, app version and firmware version separately. Check interface changes before deciding the board is incompatible.',
    ],
    { detail: { reference: references.bf } },
  ),
];
export const edgetxNotes = [
  lesson(
    'signal-flow',
    ['Inputs, Mixes, Outputs', 'Inputs, Mixes, Outputs'],
    [
      'Inputs задає, як рух органа керування перетворюється на вхід. У Mixes джерела потрапляють у канали. Outputs задає фінальну обробку кожного каналу. Фізична ручка й номер каналу можуть називатися зовсім по-різному.',
      'Inputs defines how a control becomes an input. Mixes routes sources into channels. Outputs applies final processing to each channel. The physical dial and the channel can have completely different names.',
    ],
    [
      'У прикладі вхід дорівнює +60%, вага одного міксу 50%, додаткових зміщень немає. Результат міксу становить +30%. Якщо й верхня смуга показує +30%, шукай причину зменшення раніше в ланцюжку.',
      'Suppose the input is +60%, one mix has 50% weight and there are no offsets. The mix result is +30%. If the upper bar also reads +30%, the reduction occurred earlier in the chain.',
    ],
    {
      detail: { reference: references.mixer },
      children: [
        lesson(
          'usb-axes',
          ['Куди подівся CH1 у грі?', 'Where did CH1 go in the game?'],
          [
            'У режимі USB Joystick Classic пульт передає вихідні канали за порядком. Операційна система називає їх осями чи кнопками, а симулятор прив’язує до власних дій. У режимі Advanced зіставлення може відрізнятися.',
            'USB Joystick Classic sends output channels in numerical order. The operating system names them as axes or buttons and the simulator assigns actions. Advanced mode can map them differently.',
          ],
          [
            'У типовому відображенні Classic для Windows CH1 відповідає X Axis. З цього ще не випливає, що X керує креном. Перемісти один стік і запиши три назви поруч — вісь пульта, канал і дія в грі.',
            'In the default Classic mapping on Windows, CH1 corresponds to X Axis. That alone cannot tell you whether X controls roll. Move one axis and write down its radio name, channel and game action.',
          ],
          { detail: { reference: references.stick } },
        ),
      ],
    },
  ),
];
export const versionsAndBackupsNotes = [
  lesson(
    'identity',
    ['Паспорт налаштувань', 'A configuration record'],
    [
      'Для кожної резервної копії потрібен контекст. Збережи назву пристрою, апаратну ревізію, ідентифікатор плати, версію прошивки, дату й коротку причину збереження. Невідомі поля залиш явно позначеними.',
      'Keep the device, hardware revision, board identifier, firmware version, date and a short reason alongside each backup. Explicitly label anything unknown.',
    ],
    [
      'Порівняй підписи «копія 2» і «тренувальна модель, до зміни осей, 12 травня». За другим можна відтворити задум. Сумісність із пристроєм усе одно перевіряють за ідентифікатором і версією.',
      'Compare “copy 2” with “practice model, before remapping axes, 12 May”. The second explains intent. You still need the identifier and version to assess compatibility.',
    ],
    { detail: { reference: references.bf } },
  ),
];
export const extraTerms = [
  term(
    'weight',
    'signal-flow',
    ['Вага міксу', 'Mix weight'],
    [
      'Множник, що визначає внесок джерела в мікс.',
      'A multiplier determining how much a source contributes to a mix.',
    ],
  ),
  term(
    'revision',
    'identity',
    ['Апаратна ревізія', 'Hardware revision'],
    [
      'Версія фізичної конструкції плати чи пристрою.',
      'A version of the physical design of a device or board.',
    ],
  ),
];

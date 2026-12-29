import { lesson, term } from '../../chapter';
import { references } from './references';
export const betaflightNotes = [
  lesson(
    'setup-screen',
    ['Що звірити в Setup', 'Reading the Setup preview'],
    [
      'Модель на екрані показує оцінку орієнтації плати. Уяви на корпусі дві мітки — ніс і правий бік. За ними легше відрізнити крен від тангажу, навіть коли камера застосунку дивиться з іншого боку.',
      'The preview shows the flight controller’s estimate of the quad’s orientation. Pick out the nose and right side of the model. Those two reference points help you tell roll from pitch, even when you’re looking at the quad from the front.',
    ],
    [
      'На навчальній моделі опусти правий бік. Якщо здається, що опустився ніс, перевір, де перед моделі та з якого боку ти на неї дивишся. Починаючи з Betaflight App 2026.6.1, налаштування орієнтації й калібрування датчиків розташовані на вкладці Sensors.',
      'Tilt the practice model to the right. If the nose seems to drop instead, check which way the model faces and where you’re viewing it from. In Betaflight App 2026.6.1 and later, you’ll find sensor alignment and calibration on the Sensors tab.',
    ],
    { detail: { reference: references.setup } },
  ),
  lesson(
    'app-or-board',
    ['Яку версію я бачу?', 'Is this the app version or the firmware version?'],
    [
      'Застосунок працює на комп’ютері, а прошивка — на контролері. Версію застосунку видно навіть без під’єднаної плати. Щоб дізнатися версію прошивки, перевір дані самого контролера.',
      'The app runs on your computer. Its version number is visible even when the flight controller is disconnected. To find the firmware version, check the information reported by the flight controller itself.',
    ],
    [
      'На знімку екрана в інструкції інші вкладки? Занотуй назву вкладки, версію застосунку й версію прошивки. Відтоді, як вийшла інструкція, інтерфейс міг змінитися.',
      'If the tabs in a guide look different, note the tab name, app version and firmware version. The interface may have changed since the guide was written.',
    ],
    { detail: { reference: references.bf } },
  ),
];
export const edgetxNotes = [
  lesson(
    'signal-flow',
    ['Inputs, Mixes, Outputs', 'Inputs, Mixes, Outputs'],
    [
      'В Inputs задають реакцію на рух стіка, у Mixes вибирають джерела для кожного каналу, а в Outputs налаштовують вихідні значення. Та сама ручка може керувати кількома каналами.',
      'Use Inputs to shape stick response, Mixes to choose which sources feed each channel, and Outputs to set limits or reverse a channel. A single dial can feed several channels.',
    ],
    [
      'У прикладі вхід дорівнює +60%, вага одного міксу 50%, додаткових зміщень немає. Результат міксу становить +30%. Якщо й верхня смуга показує +30%, шукай причину зменшення раніше в ланцюжку.',
      'With a stick input of +60%, a single mix weighted at 50% and no offsets, the mix gives +30%. If the top bar also reads +30%, the value was already halved before it reached Outputs.',
    ],
    {
      detail: { reference: references.mixer },
      children: [
        lesson(
          'usb-axes',
          ['Куди подівся CH1 у грі?', 'How does the simulator recognise CH1?'],
          [
            'У режимі USB Joystick Classic пульт передає вихідні канали за порядком. Операційна система називає їх осями чи кнопками, а симулятор прив’язує до власних дій. У режимі Advanced зіставлення може відрізнятися.',
            'In Classic mode, EdgeTX sends the radio’s output channels over USB in numerical order. Your computer maps them to joystick axes and buttons. You then assign those controls in the simulator. Advanced mode lets you change the mapping on the radio.',
          ],
          [
            'У типовому відображенні Classic для Windows CH1 відповідає X Axis. З цього ще не випливає, що X керує креном. Перемісти один стік і запиши три назви поруч — вісь пульта, канал і дія в грі.',
            'In Classic mode, Windows normally labels CH1 as X Axis. The simulator might use that axis for roll or for another control. Move one stick along a single axis and note the stick movement, channel number and simulator action.',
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
    ['Що записати разом із резервною копією', 'What to record with a backup'],
    [
      'Для кожної резервної копії потрібен контекст. Збережи назву пристрою, апаратну ревізію, ідентифікатор плати, версію прошивки, дату й коротку причину збереження. Невідомі поля залиш явно позначеними.',
      'Save the device name, hardware revision, board ID, firmware version, date and reason for making the backup. Mark any details you couldn’t confirm as unknown.',
    ],
    [
      'Порівняй підписи «копія 2» і «тренувальна модель, до зміни осей, 12 травня». За другим можна відтворити задум. Сумісність із пристроєм усе одно перевіряють за ідентифікатором і версією.',
      'Which would you recognise a month later, “copy 2” or “practice model, before remapping axes, 12 May”? A descriptive name helps you find the right backup. Check the board ID and firmware version before restoring it.',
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

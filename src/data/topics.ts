// Declaration order is the reading order. It drives the knowledge index,
// the hero board and the search facets, so change it here and nowhere else.
export const topics = [
  {
    id: 'radio',
    icon: 'radio',
    title: {
      uk: 'Радіозв’язок',
      en: 'Radio links',
    },
    summary: {
      uk: 'Радіохвилі, частота, антени й основи електрики.',
      en: 'Radio waves, frequency, antennas and basic electricity.',
    },
    question: {
      uk: 'Що таке частота?',
      en: 'What is frequency?',
    },
    note: {
      uk: 'Частота показує, скільки повних коливань відбувається за секунду. Одиниця вимірювання — герц (Гц). Один мегагерц дорівнює мільйону герців.',
      en: 'Frequency is the number of complete cycles per second. Its unit is the hertz (Hz). One megahertz is one million hertz.',
    },
    source: {
      label: 'NASA Science',
      url: 'https://science.nasa.gov/ems/05_radiowaves/',
    },
  },
  {
    id: 'simulators',
    icon: 'game',
    title: {
      uk: 'Симулятори',
      en: 'Simulators',
    },
    summary: {
      uk: 'Вибір симулятора, режими польоту й перші вправи.',
      en: 'Choosing a simulator, exploring flight modes and practising your first manoeuvres.',
    },
    question: {
      uk: 'Чому той самий рух відчувається інакше?',
      en: 'Why does the same movement feel different?',
    },
    note: {
      uk: 'Спершу перевір режим польоту. Ледь відхили стік і простеж, як реагує коптер. Що відбувається, коли ти відпускаєш стік? Для порівняння залиш ту саму модель, трасу й налаштування камери. Змінюй по одній умові за раз. Кути на схемі умовні.',
      en: 'Check the flight mode first. Move the stick slightly and watch how the quad responds. What happens when you let go? Keep the quad, track and camera settings the same and change one thing at a time. The angles in the diagram are illustrative.',
    },
    source: {
      label: 'Liftoff',
      url: 'https://www.liftoff-game.com/',
    },
  },
  {
    id: 'anatomy',
    icon: 'layers',
    title: {
      uk: 'Будова дрона',
      en: 'Drone anatomy',
    },
    summary: {
      uk: 'Рама, камера й пропелери.',
      en: 'Frame, camera and propellers.',
    },
    question: {
      uk: 'Як команда перетворюється на рух?',
      en: 'How does a command become motion?',
    },
    note: {
      uk: 'Приймач передає команду польотному контролеру. Контролер порівнює її з показами датчиків і через регулятори обертів змінює швидкість моторів. Пропелери прискорюють повітря й створюють тягу. Коли з одного боку тяга більша, виникає обертальний момент. Корпус нахиляється, а разом із ним і камера.',
      en: 'The receiver passes your command to the flight controller. The controller compares the requested motion with the sensor readings and tells the electronic speed controllers how to adjust each motor’s speed. The spinning propellers accelerate air and generate thrust. More thrust on one side creates torque, tilting the frame and the camera with it.',
    },
    source: {
      label: 'BETAFPV · Air65',
      url: 'https://betafpv.com/products/air65-brushless-whoop-quadcopter',
    },
  },
  {
    id: 'fundamentals',
    icon: 'flight',
    title: {
      uk: 'Фізика польоту',
      en: 'Flight physics',
    },
    summary: {
      uk: 'Сили та рух у повітрі.',
      en: 'Forces and motion in the air.',
    },
    question: {
      uk: 'Куди зникає частина тяги?',
      en: 'Where does the missing thrust go?',
    },
    note: {
      uk: 'Уяви, що стрілка тяги відкидає тінь на вертикальну вісь. Що більший нахил, то коротша тінь. За нахилу 30° вгору діє близько 87% загальної тяги. Щоб утримувати висоту, потрібно приблизно на 15% більше тяги, ніж під час зависання без нахилу. За цими відсотками не можна визначити положення стіка газу.',
      en: 'Imagine the thrust arrow casting a shadow on the vertical axis. The more the quad tilts, the shorter the shadow gets. At 30°, about 87% of the total thrust acts upwards. To hold altitude, the quad needs about 15% more thrust than it did in a level hover. That percentage won’t tell you how far to move the throttle stick.',
    },
    source: {
      label: 'NASA Glenn',
      url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/',
    },
  },
  {
    id: 'equipment',
    icon: 'transmitter',
    title: {
      uk: 'Пульт і спорядження',
      en: 'Radio and flight gear',
    },
    summary: {
      uk: 'Керування, вибір пульта й кнопки TX16S MK3.',
      en: 'Stick controls, radio choices and the TX16S MK3 layout.',
    },
    question: {
      uk: 'Де перевірити, що бачить пульт?',
      en: 'Where can I check what the radio sees?',
    },
    note: {
      uk: 'На схемі показано осі. У профілі моделі EdgeTX пов’язує їх із каналами. На головному екрані утримуй TELE, щоб відкрити Channel Monitor. Верхня смуга кожного каналу показує вихід, нижня — результат мікшування. Номер каналу залежить від профілю. Для симулятора перевір ще й назву осі в самій грі.',
      en: 'Each direction of stick movement in the diagram corresponds to an axis. Your EdgeTX model profile maps those axes to channels. Hold TELE on the home screen to open Channel Monitor. For each channel, the upper bar shows the final output and the lower bar shows the mixer result. Channel order depends on your profile. In a simulator, check which axis the game assigns to each channel.',
    },
    source: {
      label: 'EdgeTX',
      url: 'https://manual.edgetx.org/',
    },
  },
  {
    id: 'firmware',
    icon: 'firmware',
    title: { uk: 'Прошивка', en: 'Firmware' },
    summary: {
      uk: 'Betaflight для коптера, EdgeTX і налаштування пульта.',
      en: 'Betaflight for the quad, EdgeTX and transmitter setup.',
    },
    question: {
      uk: 'Коли потрібна перепрошивка?',
      en: 'When should I flash new firmware?',
    },
    note: {
      uk: 'У Betaflight App можна перевірити стан плати на вкладці Setup або змінити розташування показників на вкладці OSD. Для цього достатньо поточної прошивки. Firmware Flasher знадобиться, коли захочеш встановити на польотний контролер іншу версію чи збірку Betaflight. Для пульта з EdgeTX є окремі інструменти й профілі.',
      en: 'In Betaflight App you can check the board’s status in Setup or rearrange the on-screen readings in OSD without changing the firmware. Use Firmware Flasher to install a different version or build of Betaflight on the flight controller. A radio running EdgeTX has its own tools and model profiles.',
    },
    source: {
      label: 'Betaflight App',
      url: 'https://betaflight.com/docs/wiki/app',
    },
  },
  {
    id: 'video',
    icon: 'goggles',
    title: { uk: 'FPV-окуляри', en: 'FPV goggles' },
    summary: {
      uk: 'Зображення з камери та екранні показники.',
      en: 'The onboard view and its on-screen readings.',
    },
    question: {
      uk: 'Звідки в окулярах беруться цифри?',
      en: 'Where do the numbers come from?',
    },
    note: {
      uk: 'Камера знімає відео, а бортова електроніка передає дані для OSD. Де саме ці дані накладаються на зображення, залежить від відеосистеми. На екрані в окулярах ти бачиш уже готовий кадр. Наприклад, 162 mAh — це оцінка витраченого заряду. За цим числом не визначиш, скільки заряду залишилося.',
      en: 'The camera captures the video and the onboard electronics supply the OSD data. Where the two are combined depends on the video system. In your goggles you see both at once. Here, 162 mAh is an estimate of the charge used so far. That reading alone can’t tell you how much is left.',
    },
    source: {
      label: 'BETAFPV · VR03',
      url: 'https://betafpv.com/products/vr03-fpv-goggles',
    },
  },
  {
    id: 'power',
    icon: 'battery',
    title: { uk: 'Живлення', en: 'Batteries' },
    summary: {
      uk: 'Акумулятор і позначення на ньому.',
      en: 'Cells, packs and the markings on a battery.',
    },
    question: {
      uk: 'Що порівнювати на етикетці?',
      en: 'Which numbers should I compare?',
    },
    note: {
      uk: 'У прикладі ємність акумулятора становить 500 mAh, тобто 0,5 Ah. Помнож ємність на номінальну напругу батареї 2S й отримаєш 7,4 В × 0,5 Ah = 3,7 Wh. Більший запас енергії не гарантує довшого польоту, бо змінюються маса й споживання. Допустиму напругу перевір у документації виробника коптера.',
      en: 'This 2S pack has a capacity of 500 mAh, or 0.5 Ah. Multiply by its nominal voltage to estimate the energy it stores. Here, 7.4 V × 0.5 Ah = 3.7 Wh. A higher energy rating doesn’t guarantee a longer flight, as weight and power draw also matter. Check the quad manufacturer’s specifications for the supported voltage range.',
    },
    source: {
      label: 'BETAFPV · Air65',
      url: 'https://betafpv.com/products/air65-brushless-whoop-quadcopter',
    },
  },
  {
    id: 'workbench',
    icon: 'circuit',
    title: {
      uk: 'Паяння та збірка',
      en: 'Soldering and assembly',
    },
    summary: {
      uk: 'Плати, компоненти та з’єднання.',
      en: 'Boards, components and connections.',
    },
    question: {
      uk: 'Що тримає деталь і що проводить струм?',
      en: 'What holds the part and what carries current?',
    },
    note: {
      uk: 'У цьому прикладі припій утримує вивід на майданчику й утворює електричний контакт. Флюс допомагає припою змочити метал. Далі струм може пройти мідною доріжкою. На кресленні плати видно її вигини, а на електричній схемі достатньо лінії між тими самими точками.',
      en: 'Solder holds the component lead on the pad and forms an electrical connection. Flux helps the solder spread over and bond to the metal. Current can then flow along the copper trace. The board layout shows every bend in the trace, while a single line on the circuit diagram represents the same connection.',
    },
    source: {
      label: 'KiCad',
      url: 'https://docs.kicad.org/',
    },
  },
  {
    id: 'testing',
    icon: 'diagnostics',
    title: { uk: 'Тестування й діагностика', en: 'Testing and diagnostics' },
    summary: {
      uk: 'Повторювані перевірки, журнали й опис збоїв.',
      en: 'Repeatable checks, logs and bug reports.',
    },
    question: {
      uk: 'Що записати у звіт про збій?',
      en: 'What belongs in a bug report?',
    },
    note: {
      uk: '«У записі B немає значень осі крену на 8-й, 9-й і 10-й секундах. Решта точок збігається із записом A». Це можна перевірити за графіком. Щоб з’ясувати причину, додай версію симулятора, профіль і спосіб підключення. Повтори ту саму дію та збережи наступний журнал окремо.',
      en: '“Log B is missing roll samples at 8, 9 and 10 seconds. All other readings match log A.” You can verify that on the graph. To investigate further, record the simulator version, the profile you used and how you connected the radio. Repeat the same action and save the new log separately.',
    },
    source: {
      label: 'Mozilla · Bug Writing Guidelines',
      url: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
    },
  },
] as const;
export type Topic = (typeof topics)[number];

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
      uk: 'Віртуальні моделі й середовища польоту.',
      en: 'Virtual aircraft and flying sites.',
    },
    question: {
      uk: 'Чому той самий рух відчувається інакше?',
      en: 'Why does the same movement feel different?',
    },
    note: {
      uk: 'Спочатку звір режим польоту. Потім порівняй реакцію на малий рух стіка та те, як довго модель продовжує рух за інерцією. Для чесного порівняння залиш ту саму камеру, модель і трасу та змінюй одну умову за раз. Кути на ілюстрації умовні.',
      en: 'Check the flight mode first. Then compare how the model responds to a small stick movement and how far it coasts. Keep the camera, aircraft and track the same while varying one condition at a time. The angles above are illustrative.',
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
      uk: 'Приймач передає команду польотному контролеру. Той звіряє її з показами датчиків і дає завдання регуляторам обертів. Мотори обертають пропелери, лопаті прискорюють повітря. Якщо тяга з одного боку більша, виникає момент, який повертає корпус. Камера нахиляється разом із ним.',
      en: 'The receiver passes the command to the flight controller. It checks the sensor readings and tells the speed controllers what to do. Motors spin the props and the blades accelerate air. Greater thrust on one side creates a turning moment. The camera tilts with the frame.',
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
      uk: 'Уяви тінь стрілки на вертикальній осі. Що більший нахил, то коротша ця тінь. При 30° вгору діє близько 87% початкової тяги. Щоб урівноважити силу тяжіння, потрібно близько 115% початкової тяги. Це співвідношення сил. Положення стіка газу з нього визначити не можна.',
      en: 'Imagine the arrow casting a shadow on the vertical axis. Tilting shortens that shadow. At 30° about 87% of the original thrust acts upwards. Balancing weight takes about 115% of the original thrust. These are force ratios. They cannot tell you the throttle stick position.',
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
      en: 'The diagram shows axes. In EdgeTX the model profile maps them to channels. Hold TELE on the home screen to open Channel Monitor. The upper bar for each channel shows its output and the lower bar shows the mix. Channel order depends on the profile. In a simulator, check the axis name in the game as well.',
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
      en: 'When does firmware need to change?',
    },
    note: {
      uk: 'За орієнтацію відповідає Betaflight на польотному контролері. Setup показує дані, а Firmware Flasher записує іншу збірку програми. Подивитися стан плати або змінити розташування показників на екрані можна з поточною прошивкою. Для пульта з EdgeTX є окремі засоби й профілі.',
      en: 'Betaflight on the flight controller estimates orientation. Setup displays data, while Firmware Flasher writes a firmware build. You can inspect the board or rearrange on-screen readings with the current firmware. A transmitter running EdgeTX has its own tools and profiles.',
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
      uk: 'Камера формує кадр. Бортова система додає дані для OSD, а приймач в окулярах отримує відеосигнал. У різних системах накладання відбувається на різних етапах. У прикладі 162 mAh — оцінка вже витраченого заряду. Щоб зрозуміти, скільки лишилося, цього числа замало.',
      en: 'The camera captures a frame. The aircraft provides OSD data and the goggle receiver gets the video signal. Systems differ in where the overlay is drawn. Here 162 mAh estimates charge already used. That value alone cannot tell you how much is left.',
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
      uk: 'У прикладі 500 mAh — це 0,5 Ah. Помнож на номінальну напругу, і для 2S отримаєш 7,4 В × 0,5 Ah = 3,7 Wh. Більший запас енергії не гарантує довшого польоту, бо змінюються маса й споживання. Допустиму напругу визначає виробник коптера.',
      en: 'Here 500 mAh equals 0.5 Ah. Multiply by nominal voltage and the 2S pack gives 7.4 V × 0.5 Ah = 3.7 Wh. A larger energy reserve does not guarantee a longer flight because mass and power draw vary. Check the aircraft manufacturer’s supported voltage.',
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
      en: 'Here solder holds the lead on the pad and makes electrical contact. Flux helps solder wet the metal. Current can then pass along the copper trace. A board layout shows the bends in the trace. A circuit diagram can represent the same connection with a single line.',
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
      en: '“Log B has no roll samples at 8, 9 or 10 seconds. All other points match log A.” Anyone can check that against the chart. To investigate the cause, include the simulator version, profile and connection type. Repeat the same action and save the new log separately.',
    },
    source: {
      label: 'Mozilla · Bug Writing Guidelines',
      url: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
    },
  },
] as const;
export type Topic = (typeof topics)[number];

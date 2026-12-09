import type { Topic } from './topics';
import type { Bilingual } from './lessons';

export const topicIntroductions: Record<Topic['id'], Bilingual> = {
  testing: [
    'Чому після оновлення симулятор інакше реагує на стік? Збережи умови перевірки, порівняй дві спроби й запиши, що змінилося. Так з одного спостереження виходить звіт, з яким може працювати розробник.',
    'Why does the simulator respond differently to a stick after an update? Record the test conditions, compare two runs and describe what changed. That gives a developer a report they can investigate.',
  ],
  radio: [
    'Зв’язок починається з передавача й закінчується приймачем. Радіосигнал переносить інформацію, а характеристики хвилі можна описати фізичними величинами. Почни з одиниць і простих електричних кіл, а далі розглянь, як працюють хвилі та антени.',
    'A radio link runs from a transmitter to a receiver. The signal carries information, and the wave itself has measurable physical properties. Start with units and simple circuits, then look at waves and antennas.',
  ],
  fundamentals: [
    'Положення коптера змінюється під дією сил і моментів. Тяга зміщує апарат, а різниця тяги між двигунами може його повернути. Звідси можна перейти від стрілок на схемі до трьох осей обертання.',
    'Forces change how a quad moves, and torques change how it rotates. Thrust moves the aircraft, while differences in thrust between motors can rotate it. That connects the arrows on a diagram to the three axes of rotation.',
  ],
  anatomy: [
    'Механічні частини тримають конструкцію й створюють тягу. Електроніка читає команди та рух коптера, а відеосистема показує кадр із камери. Розклади модель на ці три групи, щоб простіше читати схему.',
    'Mechanical parts support the structure and produce thrust. The electronics read commands and motion, while the video system shows the camera view. Grouping the parts by those jobs makes a diagram easier to read.',
  ],
  equipment: [
    'Для польоту з видом від першої особи потрібні радіопульт і спосіб бачити відео. Пульт передає команди, а окуляри чи монітор показують кадр. У симуляторі роль пульта може виконувати сумісний USB-контролер.',
    'Flying from a first-person view requires a way to send commands and see the video. The transmitter handles control, while goggles or a monitor show the picture. In a simulator, a compatible USB controller can serve as the transmitter.',
  ],
  video: [
    'Відеоканал і канал керування виконують різні завдання. Відео передає кадри з борту. Керування передає команди на борт. Екранні показники допомагають читати стан системи, коли вони доступні.',
    'The video link carries pictures from the aircraft. The control link carries commands to it. On-screen readings help you interpret the system’s state when that data is available.',
  ],
  power: [
    'Батарея віддає енергію електроніці та двигунам. Під час польоту напруга змінюється і зі ступенем розряду, і з навантаженням. Тому одне миттєве число варто читати разом з іншими показниками.',
    'The battery supplies energy to the electronics and motors. In flight, voltage changes with both the remaining charge and the load. Read an instantaneous voltage alongside the other battery indicators.',
  ],
  workbench: [
    'Збірка починається з розуміння того, що має з’єднуватися механічно, а що електрично. На платі за електричний зв’язок відповідають доріжки й контакти, а паяні з’єднання приєднують деталі до кола.',
    'Assembly starts with knowing which parts need a mechanical connection and which need an electrical one. Traces and pads carry connections on a board, and solder joints attach components to the circuit.',
  ],
  firmware: [
    'У FPV-коптера й пульта окремі прошивки та інтерфейси. Betaflight працює з польотним контролером. EdgeTX на сумісному пульті перетворює рухи стіків і перемикачів на канали. Нижче можна порівняти, де саме це видно на екрані.',
    'The quad and its transmitter run separate firmware and have different interfaces. Betaflight works with the flight controller. On a compatible transmitter, EdgeTX turns stick and switch movements into channels. Compare the screens below to see where each part fits.',
  ],
  simulators: [
    'У симуляторі можна повторювати коротку вправу, одразу бачити реакцію моделі й почати спочатку після зіткнення. Обирай за тим, що хочеш потренувати: польоти в кімнатах, проходження воріт чи вільний політ.',
    'A simulator lets you repeat a short exercise, see how the model responds and start again after a crash. Choose one around what you want to practise: indoor flying, following a course through gates or free flight.',
  ],
};

export const locales = ['uk', 'en'] as const;
export type Locale = (typeof locales)[number];
export const messages = {
  uk: {
    home: 'До початку',
    knowledge: 'База знань',
    contents: 'Зміст',
    favorites: 'Обране',
    emptyFavorites: 'Натисни шпильку біля назви уроку, щоб зберегти його тут.',
    removeFavorite: 'Прибрати з обраного',
    addFavorite: 'Додати в обране',
    readingStates: [
      'Не розпочато',
      'Відкрито',
      'Переглянуто до кінця',
    ] as const,
    glossary: 'Словничок',
    next: 'Далі',
    related: 'Пов’язана тема',
    markViewed: 'Позначити переглянутим',
    markOpened: 'Позначити відкритим',
    search: 'Пошук',
    design: 'Оформлення',
    skip: 'До вмісту',
    theme: 'Світла тема',
    hero: 'Роздивись. Зрозумій.',
    intro:
      'Будова спортивного FPV-дрона, фізика польоту й короткі пояснення термінів.',
    explore: 'Дослідити будову',
    core: 'Ядро знань',
    coreText:
      'Обери тему, щоб розібратися в будові коптера, керуванні та фізиці польоту.',
    back: 'Повернутися',
    soon: 'Матеріали цього розділу готуються.',
    scene: 'Навчальна модель',
    load: 'Розглянути у 3D',
    fallback: 'Схематичний вигляд квадрокоптера',
    simple: 'Спрощений вигляд',
    palette: 'Палітра',
    type: 'Шрифти',
    designText: 'Варіанти оформлення сайту. Вибір можна змінити.',
    author: 'Авторка — Анна Котляр',
  },
  en: {
    home: 'Back to start',
    knowledge: 'Knowledge base',
    contents: 'Contents',
    favorites: 'Favourites',
    emptyFavorites: 'Use the pin beside a lesson title to save it here.',
    removeFavorite: 'Remove from favourites',
    addFavorite: 'Add to favourites',
    readingStates: ['Not started', 'Opened', 'Viewed to the end'] as const,
    glossary: 'Glossary',
    next: 'Next',
    related: 'Related topic',
    markViewed: 'Mark as viewed',
    markOpened: 'Mark as opened',
    search: 'Search',
    design: 'Appearance',
    skip: 'Skip to content',
    theme: 'Light theme',
    hero: 'Explore. Understand.',
    intro:
      'A visual guide to racing quadcopters, flight physics and FPV terminology.',
    explore: 'Explore the anatomy',
    core: 'Core topics',
    coreText:
      'Explore how a quad works, what the controls do and how it flies.',
    back: 'Go back',
    soon: 'This section is still in progress.',
    scene: 'Demo model',
    load: 'Explore in 3D',
    fallback: 'Schematic view of a quadcopter',
    simple: 'Simplified view',
    palette: 'Palette',
    type: 'Typography',
    designText:
      'Preview the site’s colours and fonts. You can change your selection at any time.',
    author: 'Created by Anna Kotlyar',
  },
} as const satisfies Record<Locale, Record<string, string | readonly string[]>>;
export function t(locale: Locale) {
  return messages[locale];
}
export function pageUrl(
  locale: Locale,
  path = '',
  base = import.meta.env.BASE_URL,
): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (clean.split('/').some((segment) => segment === '..' || segment === '.'))
    throw new Error('Invalid route');
  return `${base.replace(/\/+$/, '')}/${locale}/${clean ? `${clean}/` : ''}`;
}

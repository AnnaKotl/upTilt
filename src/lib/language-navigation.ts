export function initLanguageNavigation(hero: Element | null) {
  const language = document.querySelector<HTMLAnchorElement>('[data-language]');
  language?.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const section = [...document.querySelectorAll<HTMLElement>('[data-stop]')]
      .reverse()
      .find((el) => el.getBoundingClientRect().top <= innerHeight * 0.25);
    const target = new URL(language.href);
    target.search = location.search;
    target.hash = location.hash;
    if (hero) {
      event.preventDefault();
      window.dispatchEvent(
        new CustomEvent('choose-language', { detail: target.href }),
      );
      return;
    }
    language.href = target.href;
    try {
      sessionStorage.setItem(
        'uptilt:restore',
        JSON.stringify({
          path: target.pathname,
          section: section?.id,
          ratio: section
            ? (scrollY - section.offsetTop) / section.offsetHeight
            : 0,
          y: scrollY,
        }),
      );
    } catch {}
  });
  try {
    const saved = JSON.parse(
      sessionStorage.getItem('uptilt:restore') ?? 'null',
    );
    if (saved?.path === location.pathname) {
      sessionStorage.removeItem('uptilt:restore');
      const section = document.getElementById(saved.section);
      requestAnimationFrame(() =>
        window.scrollTo({
          top: section
            ? section.offsetTop + saved.ratio * section.offsetHeight
            : saved.y,
          behavior: 'instant',
        }),
      );
    }
  } catch {}
}

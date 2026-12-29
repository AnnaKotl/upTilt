export const favoritePrefix = 'uptilt:favorite:';

export function initFavorites(
  onChange?: (selected: ReadonlySet<string>) => void,
) {
  const selected = new Set<string>();
  const buttons = [
    ...document.querySelectorAll<HTMLButtonElement>('[data-pin]'),
  ];
  function render() {
    for (const button of buttons) {
      const active = selected.has(button.dataset.pin!);
      button.setAttribute('aria-pressed', String(active));
      const label = (active ? button.dataset.remove : button.dataset.add)!;
      button.setAttribute('aria-label', label);
      if (button.closest('[data-sidebar]')) button.title = label;
      button.disabled = false;
    }
    onChange?.(selected);
  }
  function refresh() {
    try {
      const keys = Object.keys(localStorage);
      selected.clear();
      for (const key of keys)
        if (key.startsWith(favoritePrefix) && localStorage.getItem(key) === '1')
          selected.add(key.slice(favoritePrefix.length));
    } catch {}
    render();
  }
  function toggle(id: string) {
    const adding = !selected.has(id);
    if (adding) selected.add(id);
    else selected.delete(id);
    try {
      if (adding) localStorage.setItem(favoritePrefix + id, '1');
      else localStorage.removeItem(favoritePrefix + id);
    } catch {}
    render();
  }
  for (const button of buttons)
    button.onclick = () => toggle(button.dataset.pin!);
  refresh();
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) refresh();
  });
  window.addEventListener('storage', (e) => {
    if (!e.key || e.key.startsWith(favoritePrefix)) refresh();
  });
  return toggle;
}

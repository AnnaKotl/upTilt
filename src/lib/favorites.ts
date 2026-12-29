const prefix = 'uptilt:favorite:';
const key = (id: string) => prefix + id;
export function initFavorites() {
  const buttons = [
    ...document.querySelectorAll<HTMLButtonElement>('[data-pin]'),
  ];
  const items = [...document.querySelectorAll<HTMLElement>('[data-favorite]')];
  const list = document.querySelector<HTMLElement>('[data-favorites]');
  const selected = new Set<string>();
  const ids = new Set([
    ...buttons.map((b) => b.dataset.pin!),
    ...items.map((i) => i.dataset.favorite!),
  ]);
  function render() {
    for (const button of buttons) {
      const active = selected.has(button.dataset.pin!);
      button.setAttribute('aria-pressed', String(active));
      const label = (active ? button.dataset.remove : button.dataset.add)!;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.disabled = false;
    }
    for (const item of items)
      item.hidden = !selected.has(item.dataset.favorite!);
    if (list) list.hidden = !selected.size;
  }
  function refresh() {
    try {
      for (const id of ids) {
        if (localStorage.getItem(key(id)) === '1') selected.add(id);
        else selected.delete(id);
      }
    } catch {}
    render();
  }
  for (const button of buttons) {
    button.onclick = () => {
      const id = button.dataset.pin!;
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      render();
      try {
        if (selected.has(id)) localStorage.setItem(key(id), '1');
        else localStorage.removeItem(key(id));
      } catch {}
    };
  }
  refresh();
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) refresh();
  });
  window.addEventListener('storage', (e) => {
    if (!e.key || e.key.startsWith(prefix)) refresh();
  });
}

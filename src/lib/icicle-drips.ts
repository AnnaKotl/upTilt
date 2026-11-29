// One bead can thaw at a time. Its animation also owns the quiet interval,
// so a hidden hero has neither an interval timer nor a running animation.
export function icicleDrips(field: HTMLElement) {
  const tips = Array.from(
    field.querySelectorAll<SVGEllipseElement>('.ice-drop'),
  );
  let previous = -1;
  let current: Animation | undefined;
  function next() {
    const index =
      previous < 0
        ? Math.floor(Math.random() * tips.length)
        : (previous + 1 + Math.floor(Math.random() * (tips.length - 1))) %
          tips.length;
    previous = index;
    current = tips[index].animate(
      [
        { opacity: 0, transform: 'scale(.24)', offset: 0 },
        { opacity: 0.83, transform: 'translateY(.8px) scale(1)', offset: 0.64 },
        {
          opacity: 0.93,
          transform: 'translateY(2px) scale(.82,1.26)',
          offset: 0.74,
          easing: 'ease-in',
        },
        { opacity: 0, transform: 'translateY(44px) scale(.72,1.15)' },
      ],
      { duration: 1600, delay: 1700 + Math.random() * 3400 },
    );
    current.onfinish = next;
  }
  return (active: boolean) => {
    if (active && tips.length && !current) next();
    if (!active && current) {
      current.onfinish = null;
      current.cancel();
      current = undefined;
    }
  };
}

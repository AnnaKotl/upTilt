// data-away is animated by the stylesheet; inert keeps it out of focus order.
export function setAway(node: Element | null | undefined, away: boolean): void {
  if (!node) return;
  node.toggleAttribute('data-away', away);
  (node as HTMLElement).inert = away;
}

// Keep native details and dialogs open until WebKit finishes the exit transition.
export async function closeAfterMotion(
  owner: HTMLElement,
  surface: Element,
  close: () => void,
) {
  if (owner.hasAttribute('data-closing')) return;
  owner.setAttribute('data-closing', '');
  await Promise.allSettled(
    surface.getAnimations().map((motion) => motion.finished),
  );
  if (!owner.hasAttribute('data-closing')) return;
  close();
  owner.removeAttribute('data-closing');
}

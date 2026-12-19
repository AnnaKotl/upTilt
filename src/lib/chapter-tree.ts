export interface Branch {
  id: string;
  parent?: string;
}

// Nodes are ordered parent first. Nested toggles keep their state when an ancestor closes.
export function visibleBranches(
  rows: readonly Branch[],
  expanded: ReadonlySet<string>,
) {
  const visible = new Set<string>();
  for (const { id, parent } of rows)
    if (!parent || (visible.has(parent) && expanded.has(parent)))
      visible.add(id);
  return visible;
}

export function activeBranches(rows: readonly Branch[], current: string) {
  const expanded = new Set([current]);
  for (let i = rows.length - 1; i >= 0; i--) {
    const { id, parent } = rows[i];
    if (parent && expanded.has(id)) expanded.add(parent);
  }
  return expanded;
}

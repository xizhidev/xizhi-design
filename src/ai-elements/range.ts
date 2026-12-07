export function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/** Completed steps before the active index, capped at the plan length. */
export function progressOf(activeIndex: number, total: number) {
  return clamp(Math.trunc(activeIndex), 0, Math.max(0, total));
}

export function pct(completed: number, total: number) {
  if (total <= 0) return 0;
  return (clamp(completed, 0, total) / total) * 100;
}

export function announced(value: number) {
  return Math.round(value);
}

export function take<T>(items: readonly T[], count: number) {
  return items.slice(0, Math.floor(clamp(count, 0, items.length)));
}

/*
 * Keeps GitHub's answers for ten minutes, for this tab only, so moving between pages
 * doesn't ask again. Without storage (some private windows) it simply forgets.
 */
const MAX_AGE = 10 * 60 * 1000;

export function recall<T>(key: string): T | null {
  try {
    const entry = JSON.parse(sessionStorage.getItem(key) ?? "null") as { value: T; at: number } | null;
    return entry && Date.now() - entry.at < MAX_AGE ? entry.value : null;
  } catch {
    return null;
  }
}

export function remember(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ value, at: Date.now() }));
  } catch {
    // Storage blocked: the answer is still shown, it just isn't reused.
  }
}

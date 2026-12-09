/** A star count the way GitHub writes it: 12, 999, 1.2k, 15k. */
export function formatStars(count: number): string {
  if (count < 1000) return String(count);
  const thousands = count / 1000;
  const shown = thousands < 10 ? Math.floor(thousands * 10) / 10 : Math.floor(thousands);
  return `${shown}k`;
}

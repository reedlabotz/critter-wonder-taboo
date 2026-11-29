import type { Card } from '../types';

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildDeck(cards: readonly Card[], theme: string): Card[] {
  const pool = cards.filter((c) => theme === 'all' || c.theme === theme);
  return shuffle(pool);
}

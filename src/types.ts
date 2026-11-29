export type ThemeId =
  | 'all'
  | 'animals'
  | 'food'
  | 'adventure'
  | 'everyday'
  | 'sports'
  | 'nature'
  | 'arts'
  | 'party';

export interface ThemeInfo {
  id: ThemeId;
  label: string;
  emoji: string;
}

export interface Card {
  word: string;
  taboo: string[];
  theme: Exclude<ThemeId, 'all'>;
}

export interface Team {
  name: string;
  emoji: string;
  score: number;
}

export type Screen = 'setup' | 'ready' | 'playing' | 'summary' | 'gameover';

export type CardOutcome = 'gotIt' | 'skip' | 'taboo';

export interface TurnEntry {
  card: Card;
  outcome: CardOutcome;
  points: number;
}

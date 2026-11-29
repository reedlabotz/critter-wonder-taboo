import { TEAM_PRESETS } from '../data/cards';
import type { Team, ThemeId } from '../types';

const STORAGE_KEY = 'cwt_prefs_v1';

export interface SavedPrefs {
  teams: Team[];
  roundDuration: number;
  roundsPerTeam: number;
  selectedTheme: ThemeId;
  soundOn: boolean;
}

const DEFAULT_PREFS: SavedPrefs = {
  teams: [
    { ...TEAM_PRESETS[0], score: 0 },
    { ...TEAM_PRESETS[1], score: 0 }
  ],
  roundDuration: 60,
  roundsPerTeam: 3,
  selectedTheme: 'all',
  soundOn: true
};

export function loadPrefs(): SavedPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<SavedPrefs>;
    const teams =
      Array.isArray(parsed.teams) && parsed.teams.length >= 2 && parsed.teams.length <= 6
        ? parsed.teams.map((t, idx) => ({
            name: typeof t.name === 'string' && t.name.trim() ? t.name : TEAM_PRESETS[idx].name,
            emoji: typeof t.emoji === 'string' ? t.emoji : TEAM_PRESETS[idx].emoji,
            score: 0
          }))
        : DEFAULT_PREFS.teams;

    return {
      teams,
      roundDuration: [45, 60, 90].includes(Number(parsed.roundDuration))
        ? Number(parsed.roundDuration)
        : 60,
      roundsPerTeam: [2, 3, 4].includes(Number(parsed.roundsPerTeam))
        ? Number(parsed.roundsPerTeam)
        : 3,
      selectedTheme: typeof parsed.selectedTheme === 'string' ? (parsed.selectedTheme as ThemeId) : 'all',
      soundOn: typeof parsed.soundOn === 'boolean' ? parsed.soundOn : true
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: SavedPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...prefs,
        teams: prefs.teams.map((t) => ({ name: t.name, emoji: t.emoji, score: 0 }))
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

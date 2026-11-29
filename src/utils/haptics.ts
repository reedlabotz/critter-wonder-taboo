export type HapticPattern = 'gotIt' | 'buzz' | 'undo' | 'timeUp';

const PATTERNS: Record<HapticPattern, number | number[]> = {
  gotIt: 18,
  buzz: [45, 50, 65],
  undo: [20, 30, 20],
  timeUp: [120, 60, 180]
};

export function triggerHaptic(type: HapticPattern): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(PATTERNS[type]);
    } catch {
      // Ignore on unsupported browsers
    }
  }
}

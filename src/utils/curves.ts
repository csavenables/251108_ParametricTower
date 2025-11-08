import type { CurveType } from '../types/tower';

export const applyCurve = (t: number, mode: CurveType): number => {
  const clamped = Math.min(Math.max(t, 0), 1);

  switch (mode) {
    case 'easeIn':
      return clamped * clamped;
    case 'easeOut':
      return 1 - (1 - clamped) * (1 - clamped);
    case 'easeInOut':
      return clamped < 0.5
        ? 2 * clamped * clamped
        : 1 - Math.pow(-2 * clamped + 2, 2) / 2;
    case 'linear':
    default:
      return clamped;
  }
};

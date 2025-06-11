import { describe, it, expect } from 'vitest';
import { getStageButtonText } from '../client/src/lib/enhanced-satirical-messages';

describe('getStageButtonText fallback strings', () => {
  const total = 100;
  it('returns "Still Not Genocide" for <0.1 progress', () => {
    expect(getStageButtonText(5, total)).toBe('Still Not Genocide');
  });

  it('returns "Keep Dismissing" for <0.3 progress', () => {
    expect(getStageButtonText(20, total)).toBe('Keep Dismissing');
  });

  it('returns "Almost Acceptable" for <0.6 progress', () => {
    expect(getStageButtonText(50, total)).toBe('Almost Acceptable');
  });

  it('returns "One More Mass Grave?" for <0.9 progress', () => {
    expect(getStageButtonText(80, total)).toBe('One More Mass Grave?');
  });

  it('returns "CLASSIFICATION COMPLETE" for >=0.9 progress', () => {
    expect(getStageButtonText(95, total)).toBe('CLASSIFICATION COMPLETE');
  });
});

import { describe, expect, it } from 'vitest';
import { formatEuroCents, formatPercent } from './format';

describe('format helpers', () => {
  it('formats cents to EUR', () => {
    expect(formatEuroCents(12345)).toBe('123,45 €');
  });

  it('formats percent', () => {
    expect(formatPercent(0.345)).toBe('34.5%');
  });
});

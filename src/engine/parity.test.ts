import { describe, expect, it } from 'vitest';
import { computeEvenParityBit } from './parity.ts';

describe('computeEvenParityBit', () => {
  it('runs in a Node environment without DOM globals', () => {
    expect('window' in globalThis).toBe(false);
    expect('document' in globalThis).toBe(false);
  });

  it('returns 0 for an even number of 1s (known answer)', () => {
    expect(computeEvenParityBit([1, 0, 1, 0])).toBe(0);
  });

  it('returns 1 for an odd number of 1s (known answer)', () => {
    expect(computeEvenParityBit([1, 1, 1, 0])).toBe(1);
  });

  it('returns 0 for an empty bit array (known answer)', () => {
    expect(computeEvenParityBit([])).toBe(0);
  });

  it('throws on non-binary input', () => {
    expect(() => computeEvenParityBit([1, 2, 0])).toThrow(/binary/i);
  });
});

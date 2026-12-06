/**
 * Computes the even-parity bit for a sequence of binary bits.
 *
 * Inputs: `bits` — readonly array of numbers (each must be `0` or `1`).
 * Output: `0` if the count of `1`s is even, `1` if odd.
 * Reference: Standard single-bit even parity (Tanenbaum / Forouzan, Data Link Layer error detection).
 */
export function computeEvenParityBit(bits: readonly number[]): 0 | 1 {
  let ones = 0;
  for (const bit of bits) {
    if (bit !== 0 && bit !== 1) {
      throw new RangeError(`Expected binary bit (0 or 1), received ${String(bit)}`);
    }
    ones += bit;
  }
  return (ones % 2) as 0 | 1;
}

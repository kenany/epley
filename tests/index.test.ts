import { epley } from 'epley';
import { describe, expect, it } from 'vitest';

describe('epley', () => {
  it('should be a function', () => {
    expect(epley).toBeTypeOf('function');
  });

  it('should estimate 100 for 10', () => {
    expect(epley(100, 10)).toBeCloseTo(133.33, 2);
  });

  it('should estimate 100 for 6', () => {
    expect(epley(100, 6)).toBe(120);
  });
});

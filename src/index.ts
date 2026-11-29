/**
 * Estimates a one-repetition maximum using the
 * {@link https://en.wikipedia.org/wiki/One-repetition_maximum#Epley_Formula | Epley formula}.
 *
 * @param weight The weight lifted.
 * @param reps The number of repetitions performed with `weight`.
 * @returns The estimated one-repetition maximum, in the same unit as `weight`.
 *
 * @example
 * ```ts
 * epley(100, 6);
 * // => 120
 * ```
 */
export function epley(weight: number, reps: number): number {
  return weight * (reps / 30 + 1);
}

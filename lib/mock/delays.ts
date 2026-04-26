/** Master multiplier — set to 0.5 for snappy dev demos, 1.0 for a "realistic" feel. */
export const DELAY_MULTIPLIER = 1.0;

/** Minimum time to linger on the video result page before autoplay looks jittery. */
export const VIDEO_RESULT_MIN_DWELL_MS = 300;

/** Seconds → ms with global multiplier applied. */
export function secondsToMs(seconds: number): number {
  return Math.round(seconds * 1000 * DELAY_MULTIPLIER);
}

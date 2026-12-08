import type { LoudnessSample, SoundPattern } from '../types';

export const SILENCE_DB = -60;
export const CONTINUOUS_MS = 1000;
export const REPEAT_WINDOW_MS = 5000;
export const REPEAT_COUNT = 3;

export function toLoudnessLevel(db: number | undefined): number {
  if (db === undefined || !Number.isFinite(db)) return 0;
  const level = Math.round(((db - SILENCE_DB) / -SILENCE_DB) * 100);
  return Math.min(100, Math.max(0, level));
}

export function isAboveThreshold(level: number, threshold: number): boolean {
  return level >= threshold;
}

function loudRunDuration(samples: LoudnessSample[], threshold: number): number {
  let start: number | null = null;
  for (let i = samples.length - 1; i >= 0; i--) {
    if (!isAboveThreshold(samples[i].level, threshold)) break;
    start = samples[i].at;
  }
  if (start === null) return -1;
  return samples[samples.length - 1].at - start;
}

function countLoudBursts(samples: LoudnessSample[], threshold: number, now: number): number {
  let bursts = 0;
  let wasLoud = false;
  for (const sample of samples) {
    if (now - sample.at > REPEAT_WINDOW_MS) continue;
    const loud = isAboveThreshold(sample.level, threshold);
    if (loud && !wasLoud) bursts++;
    wasLoud = loud;
  }
  return bursts;
}

export function detectLoudSound(
  samples: LoudnessSample[],
  threshold: number,
  pattern: SoundPattern,
  now: number,
): boolean {
  if (samples.length === 0) return false;
  const latest = samples[samples.length - 1];
  if (pattern === 'spike') return isAboveThreshold(latest.level, threshold);
  if (pattern === 'continuous') return loudRunDuration(samples, threshold) >= CONTINUOUS_MS;
  return countLoudBursts(samples, threshold, now) >= REPEAT_COUNT;
}

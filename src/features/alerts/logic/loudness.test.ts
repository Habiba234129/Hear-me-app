import { detectLoudSound, isAboveThreshold, toLoudnessLevel } from './loudness';

describe('isAboveThreshold', () => {
  test('alerts when the level reaches the threshold', () => {
    expect(isAboveThreshold(60, 60)).toBe(true);
    expect(isAboveThreshold(85, 60)).toBe(true);
  });

  test('does not alert when the level is below the threshold', () => {
    expect(isAboveThreshold(59, 60)).toBe(false);
  });
});

describe('toLoudnessLevel', () => {
  test('turns decibels into a level from 0 to 100', () => {
    expect(toLoudnessLevel(-60)).toBe(0);
    expect(toLoudnessLevel(-30)).toBe(50);
    expect(toLoudnessLevel(0)).toBe(100);
  });

  test('keeps the level inside 0 to 100 and handles missing readings', () => {
    expect(toLoudnessLevel(-160)).toBe(0);
    expect(toLoudnessLevel(5)).toBe(100);
    expect(toLoudnessLevel(undefined)).toBe(0);
  });
});

describe('detectLoudSound', () => {
  test('detects a spike from the latest reading only', () => {
    expect(detectLoudSound([{ level: 70, at: 1000 }], 60, 'spike', 1000)).toBe(true);
    expect(detectLoudSound([{ level: 70, at: 800 }, { level: 30, at: 1000 }], 60, 'spike', 1000)).toBe(false);
  });

  test('needs one second of loud sound for a continuous pattern', () => {
    const short = [
      { level: 70, at: 0 },
      { level: 70, at: 600 },
    ];
    const long = [...short, { level: 70, at: 1000 }];
    expect(detectLoudSound(short, 60, 'continuous', 600)).toBe(false);
    expect(detectLoudSound(long, 60, 'continuous', 1000)).toBe(true);
  });

  test('needs three loud bursts within five seconds for a repeated pattern', () => {
    const levels = [70, 20, 70, 20, 70];
    const samples = levels.map((level, i) => ({ level, at: i * 500 }));
    expect(detectLoudSound(samples.slice(0, 4), 60, 'repeated', 1500)).toBe(false);
    expect(detectLoudSound(samples, 60, 'repeated', 2000)).toBe(true);
  });

  test('returns false when there are no readings', () => {
    expect(detectLoudSound([], 60, 'spike', 0)).toBe(false);
  });
});

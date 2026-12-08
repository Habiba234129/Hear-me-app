import type { AlertProfileInput, SoundPattern } from './types';

export const FLASH_COLORS = [
  { value: 'accent', label: 'Orange', swatch: 'bg-accent' },
  { value: 'leaf', label: 'Green', swatch: 'bg-leaf' },
  { value: 'sun', label: 'Yellow', swatch: 'bg-sun' },
];

export const VIBRATION_PATTERNS = [
  { value: 'off', label: 'Off', pattern: [] as number[] },
  { value: 'long', label: 'Long', pattern: [0, 800] },
  { value: 'two', label: '2 short', pattern: [0, 200, 100, 200] },
  { value: 'three', label: '3 short', pattern: [0, 200, 100, 200, 100, 200] },
];

export const SOUND_PATTERNS: { value: SoundPattern; label: string; description: string }[] = [
  { value: 'spike', label: 'Spike', description: 'One short loud sound, like a knock or a bang.' },
  { value: 'continuous', label: 'Continuous', description: 'A loud sound that lasts at least one second, like an alarm.' },
  { value: 'repeated', label: 'Repeated', description: 'Three loud sounds within five seconds, like a doorbell or crying.' },
];

export const DEFAULT_PROFILES: AlertProfileInput[] = [
  { label: 'Home', color: 'accent', vibrationPattern: [0, 200, 100, 200], soundPattern: 'spike', threshold: 60 },
  { label: 'Outside', color: 'leaf', vibrationPattern: [0, 800], soundPattern: 'continuous', threshold: 75 },
  { label: 'Sleeping', color: 'sun', vibrationPattern: [0, 200, 100, 200, 100, 200], soundPattern: 'repeated', threshold: 45 },
];

export function flashSwatch(color: string): string {
  return (FLASH_COLORS.find((option) => option.value === color) ?? FLASH_COLORS[0]).swatch;
}

export function flashColorLabel(color: string): string {
  return (FLASH_COLORS.find((option) => option.value === color) ?? FLASH_COLORS[0]).label;
}

export function vibrationValue(pattern: number[]): string {
  const match = VIBRATION_PATTERNS.find((option) => JSON.stringify(option.pattern) === JSON.stringify(pattern));
  return match ? match.value : 'off';
}

export function vibrationLabel(pattern: number[]): string {
  const value = vibrationValue(pattern);
  return VIBRATION_PATTERNS.find((option) => option.value === value)?.label ?? 'Off';
}

export function soundPatternLabel(pattern: SoundPattern): string {
  return SOUND_PATTERNS.find((option) => option.value === pattern)?.label ?? 'Spike';
}

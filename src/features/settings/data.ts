import type { AppSettings, TextSizeOption } from './types';

export const TEXT_SIZES: TextSizeOption[] = [
  { value: 'small', label: 'S', className: 'text-xl' },
  { value: 'medium', label: 'M', className: 'text-2xl' },
  { value: 'large', label: 'L', className: 'text-3xl' },
  { value: 'xlarge', label: 'XL', className: 'text-4xl' },
];

export const DEFAULT_SETTINGS: AppSettings = {
  textSize: 'large',
  highContrast: false,
  targetLanguage: 'ar',
  vibrationOn: true,
  flashOn: true,
};

export function textSizeClass(size: string): string {
  return (TEXT_SIZES.find((option) => option.value === size) ?? TEXT_SIZES[2]).className;
}

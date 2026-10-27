import type { AlertProfile, Sound } from './types';

export const SOUNDS: Sound[] = [
  { id: 'doorbell', icon: '🔔', label: 'Doorbell' },
  { id: 'alarm', icon: '🚨', label: 'Fire / smoke alarm' },
  { id: 'baby', icon: '👶', label: 'Baby crying' },
  { id: 'knock', icon: '🚪', label: 'Knocking' },
  { id: 'phone', icon: '📱', label: 'Phone ringing' },
];

export const PROFILES: AlertProfile[] = [
  { id: 'home', name: 'Home', icon: '🏠', sounds: ['doorbell', 'alarm', 'baby', 'knock'], flashColor: 'accent', vibrate: true, sensitivity: 'medium' },
  { id: 'outside', name: 'Outside', icon: '🚶', sounds: ['alarm', 'phone'], flashColor: 'leaf', vibrate: true, sensitivity: 'low' },
  { id: 'sleeping', name: 'Sleeping', icon: '🌙', sounds: ['doorbell', 'alarm', 'baby'], flashColor: 'sun', vibrate: true, sensitivity: 'high' },
];

export const FLASH_COLORS = [
  { value: 'accent', label: 'Orange', swatch: 'bg-accent' },
  { value: 'leaf', label: 'Green', swatch: 'bg-leaf' },
  { value: 'sun', label: 'Yellow', swatch: 'bg-sun' },
];

export const SENSITIVITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

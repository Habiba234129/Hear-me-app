export type SoundPattern = 'spike' | 'continuous' | 'repeated';

export type AlertProfile = {
  id: number;
  label: string;
  color: string;
  vibrationPattern: number[];
  soundPattern: SoundPattern;
  threshold: number;
  isActive: boolean;
};

export type AlertProfileInput = {
  label: string;
  color: string;
  vibrationPattern: number[];
  soundPattern: SoundPattern;
  threshold: number;
};

export type AlertProfileForm = {
  label: string;
  color: string;
  vibration: string;
  soundPattern: SoundPattern;
  threshold: string;
};

export type AlertProfileErrors = {
  label?: string;
  color?: string;
  vibration?: string;
  threshold?: string;
};

export type LoudnessSample = {
  level: number;
  at: number;
};

export type Sound = {
  id: string;
  icon: string;
  label: string;
};

export type AlertProfile = {
  id: string;
  name: string;
  icon: string;
  sounds: string[];
  flashColor: string;
  vibrate: boolean;
  sensitivity: string;
};

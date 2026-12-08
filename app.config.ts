import type { ExpoConfig } from 'expo/config';

const variant = process.env.APP_VARIANT ?? 'development';
const production = variant === 'production';
const staging = variant === 'staging';

export default <ExpoConfig>{
  name: production ? 'Hear Me' : staging ? 'Hear Me (Staging)' : 'Hear Me (Dev)',
  slug: 'hear-me',
  ios: { bundleIdentifier: production ? 'com.hearme.app' : `com.hearme.app.${variant}` },
  android: { package: production ? 'com.hearme.app' : `com.hearme.app.${variant}` },
  plugins: [
    [
      'expo-audio',
      { microphonePermission: 'Hear Me uses the microphone to detect loud sounds and to turn speech into text.' },
    ],
  ],
};

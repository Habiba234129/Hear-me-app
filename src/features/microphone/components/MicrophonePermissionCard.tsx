import { Text, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';

import type { MicrophoneStatus } from '../types';

type Props = {
  status: MicrophoneStatus;
  reason: string;
  onAllow: () => void;
  onOpenSettings: () => void;
};

export default function MicrophonePermissionCard({ status, reason, onAllow, onOpenSettings }: Props) {
  if (status === 'granted') return null;

  if (status === 'checking') {
    return (
      <View className="rounded-2xl border border-line bg-card p-4">
        <Text className="text-base font-bold text-ink">Checking microphone permission…</Text>
      </View>
    );
  }

  const blocked = status === 'blocked';
  const failed = status === 'error';

  return (
    <View className="gap-3 rounded-2xl border-2 border-red-700 bg-red-100 p-4">
      <Text className="text-lg font-bold text-red-800">
        {failed ? 'Could not check the microphone' : '🎙️ Microphone permission is needed'}
      </Text>
      <Text className="text-base text-ink">
        {blocked
          ? `Microphone access was turned off. ${reason} Open your phone settings and allow the microphone for this app.`
          : failed
            ? 'Something went wrong while checking the microphone. Try again.'
            : reason}
      </Text>
      {blocked ? (
        <AppButton title="Open settings" icon="⚙️" variant="primary" onPress={onOpenSettings} />
      ) : (
        <AppButton title="Allow microphone" icon="🎙️" variant="primary" onPress={onAllow} />
      )}
    </View>
  );
}

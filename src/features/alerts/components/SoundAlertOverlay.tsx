import { useEffect, useRef } from 'react';
import { Animated, Modal, Text, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';

import { flashSwatch } from '../data';

type Props = {
  visible: boolean;
  color: string;
  flashOn: boolean;
  profileLabel: string;
  detectedAt: number | null;
  onDismiss: () => void;
  onStop: () => void;
};

export default function SoundAlertOverlay({ visible, color, flashOn, profileLabel, detectedAt, onDismiss, onStop }: Props) {
  const flash = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!visible || !flashOn) {
      flash.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(flash, { toValue: 0, duration: 150, delay: 250, useNativeDriver: true }),
        Animated.timing(flash, { toValue: 1, duration: 150, delay: 250, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [visible, flashOn, flash]);

  const time = detectedAt ? new Date(detectedAt).toLocaleTimeString() : '';

  return (
    <Modal visible={visible} animationType="none" onRequestClose={onDismiss}>
      <View className="flex-1 bg-ink">
        <Animated.View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, opacity: flash }}>
          <View className={`flex-1 ${flashSwatch(color)}`} />
        </Animated.View>
        <View className="flex-1 items-center justify-center gap-6 px-6">
          <View className="w-full items-center gap-3 rounded-3xl bg-card p-6">
            <Text className="text-6xl">🔊</Text>
            <Text className="text-center text-3xl font-bold text-ink">Loud sound detected</Text>
            <Text className="text-center text-lg text-ink">
              {profileLabel} profile · {time}
            </Text>
            <Text className="text-center text-base text-muted">Look around to check what happened.</Text>
          </View>
          <View className="w-full gap-3">
            <AppButton title="I'm OK, keep listening" icon="👍" variant="primary" onPress={onDismiss} />
            <AppButton title="Stop and go home" icon="🏠" variant="outline" onPress={onStop} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import Header from '@/components/ui/Header';

export default function ComingSoonScreen() {
  const { feature } = useLocalSearchParams<{ feature: string }>();

  return (
    <View className="flex-1 bg-sun">
      <Header title={feature} showBack />
      <View className="items-center gap-2 px-8 pt-12">
        <Text className="text-5xl">🚧</Text>
        <Text className="text-xl font-bold text-ink">Coming soon</Text>
        <Text className="text-center text-base text-muted">This screen is being built by another team member.</Text>
      </View>
    </View>
  );
}

import { ScrollView, Text, View } from 'react-native';

import Header from '@/components/ui/Header';

import FeatureCard from '../components/FeatureCard';
import { FEATURES } from '../data';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-sun">
      <Header title="Hear Me" />
      <ScrollView className="flex-1">
        <View className="gap-3 px-4 py-6">
          <View className="gap-1 rounded-2xl bg-leaf p-5">
            <Text className="text-2xl font-bold text-ink">Hi there 👋</Text>
            <Text className="text-base text-ink">How can Hear Me help you today?</Text>
          </View>

          <Text className="mt-2 px-1 text-sm font-bold text-muted">What do you need?</Text>

          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

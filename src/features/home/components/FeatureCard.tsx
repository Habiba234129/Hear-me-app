import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import type { Feature } from '../types';

export default function FeatureCard({ feature }: { feature: Feature }) {
  const href = feature.route ?? `/coming-soon/${feature.title}`;

  return (
    <Link href={href} asChild>
      <Pressable className="flex-row items-center gap-4 rounded-2xl border border-line bg-card p-4 active:opacity-70">
        <View className="rounded-2xl bg-sun p-3">
          <Text className="text-3xl">{feature.icon}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-lg font-bold text-ink">{feature.title}</Text>
          <Text className="text-sm text-muted">{feature.description}</Text>
        </View>
        <Text className="text-2xl text-primary">›</Text>
      </Pressable>
    </Link>
  );
}

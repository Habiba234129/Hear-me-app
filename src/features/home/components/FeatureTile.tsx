import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import type { Feature } from "../types";

export default function FeatureTile({ feature }: { feature: Feature }) {
  const href = feature.route ?? `/coming-soon/${feature.title}`;

  return (
    <Link href={href} asChild>
      <Pressable className="flex-1 items-center justify-center gap-2 rounded-2xl border border-line bg-card p-2 active:opacity-70">
        <View className="rounded-2xl bg-sun p-3">
          <Text className="text-4xl">{feature.icon}</Text>
        </View>
        <Text
          numberOfLines={2}
          className="w-full text-center text-base font-bold text-ink"
        >
          {feature.title}
        </Text>
      </Pressable>
    </Link>
  );
}

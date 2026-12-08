import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import FeatureTile from "../components/FeatureTile";
import HomeDrawer from "../components/HomeDrawer";
import HomeHeader from "../components/HomeHeader";
import { FEATURES } from "../data";

function findFeatures(ids: string[]) {
  return ids.flatMap((id) => FEATURES.filter((f) => f.id === id));
}

export default function HomeScreen() {
  const [menuOpen, setMenuOpen] = useState(false);

  const communication = FEATURES.find((f) => f.id === "communication");
  const sayTiles = findFeatures(["phrases", "scenarios", "translation"]);
  const knowTiles = findFeatures(["alert-profiles", "speech"]);

  return (
    <View className="flex-1 bg-sun">
      <HomeHeader title="Hear Me" onMenuPress={() => setMenuOpen(true)} />

      <View className="flex-1 gap-3 px-4 pb-4 pt-3">
        <Text className="px-1 text-sm font-bold text-muted">
          I want to say something
        </Text>

        {communication ? (
          <Link href="/communication" asChild>
            <Pressable
              style={{ flex: 1.2 }}
              className="flex-row items-center gap-4 rounded-2xl bg-primary p-5 active:opacity-80"
            >
              <Text className="text-5xl">{communication.icon}</Text>
              <View className="flex-1">
                <Text className="text-3xl font-bold text-white">
                  {communication.title}
                </Text>
              </View>
              <Text className="text-3xl text-white">›</Text>
            </Pressable>
          </Link>
        ) : null}

        <View className="flex-1 flex-row gap-3">
          {sayTiles.map((feature) => (
            <FeatureTile key={feature.id} feature={feature} />
          ))}
        </View>

        <Text className="px-1 text-sm font-bold text-muted">
          I want to know what's happening
        </Text>

        <View className="flex-1 flex-row gap-3">
          {knowTiles.map((feature) => (
            <FeatureTile key={feature.id} feature={feature} />
          ))}
        </View>
      </View>

      <HomeDrawer visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </View>
  );
}

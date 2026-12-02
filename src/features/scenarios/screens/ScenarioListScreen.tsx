import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import AppButton from "@/components/ui/AppButton";
import Header from "@/components/ui/Header";

import {
    useScenarioListViewModel,
    type ScenarioListItem,
} from "../viewmodels/useScenarioListViewModel";

function ScenarioCard({
  item,
  onPress,
}: {
  item: ScenarioListItem;
  onPress: () => void;
}) {
  const count = `${item.phraseCount} ${item.phraseCount === 1 ? "phrase" : "phrases"}`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${count}`}
      className="flex-row items-center gap-4 rounded-2xl border border-line bg-card p-4 active:opacity-70"
    >
      <View className="rounded-2xl bg-sun p-3">
        <Text className="text-3xl">{item.icon}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-lg font-bold text-ink">{item.name}</Text>
        <Text className="text-sm text-muted">{count}</Text>
      </View>
      <Text className="text-2xl text-primary">›</Text>
    </Pressable>
  );
}

export default function ScenarioListScreen() {
  const vm = useScenarioListViewModel();
  const router = useRouter();

  return (
    <View className="flex-1 bg-sun">
      <Header title="Scenarios" showBack />
      <ScrollView className="flex-1">
        <View className="gap-3 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">
                {vm.message}
              </Text>
            </View>
          ) : null}

          <Text className="px-1 text-sm font-bold text-muted">Built-in</Text>
          {vm.builtIn.map((item) => (
            <ScenarioCard
              key={item.id}
              item={item}
              onPress={() => router.push(`/scenarios/${item.id}`)}
            />
          ))}

          <Text className="mt-2 px-1 text-sm font-bold text-muted">
            My scenarios
          </Text>
          {!vm.loading && vm.custom.length === 0 ? (
            <View className="rounded-2xl border border-dashed border-line bg-card p-4">
              <Text className="text-base font-bold text-ink">
                No custom scenarios yet
              </Text>
              <Text className="text-base text-muted">
                Create one for places you visit often, such as your workplace or
                university.
              </Text>
            </View>
          ) : null}
          {vm.custom.map((item) => (
            <ScenarioCard
              key={item.id}
              item={item}
              onPress={() => router.push(`/scenarios/${item.id}`)}
            />
          ))}

          <View className="mt-2">
            <AppButton
              title="Create custom scenario"
              icon="＋"
              variant="accent"
              onPress={() => router.push("/scenarios/form")}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

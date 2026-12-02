import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, ScrollView, Text, View } from "react-native";

import AppButton from "@/components/ui/AppButton";
import Header from "@/components/ui/Header";

import { useScenarioDetailViewModel } from "../viewmodels/useScenarioDetailViewModel";

export default function ScenarioDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const vm = useScenarioDetailViewModel(Number(id));
  const { scenario } = vm;

  function confirmDelete() {
    if (!scenario) return;
    const count = vm.phrases.length;
    Alert.alert(
      "Delete this scenario?",
      `"${scenario.name}" and its ${count} ${count === 1 ? "phrase" : "phrases"} will be deleted. This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (await vm.remove()) {
              router.replace("/scenarios");
            }
          },
        },
      ],
    );
  }

  return (
    <View className="flex-1 bg-sun">
      <Header
        title={scenario?.name ?? "Scenario"}
        showBack
        backHref="/scenarios"
      />
      <ScrollView className="flex-1">
        <View className="gap-4 px-4 py-6">
          <Text className="text-base text-ink">DEBUG id = {String(id)}</Text>
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">
                {vm.message}
              </Text>
            </View>
          ) : null}

          {!vm.loading && !scenario && !vm.message ? (
            <View className="rounded-2xl border border-dashed border-line bg-card p-4">
              <Text className="text-base font-bold text-ink">
                Scenario not found
              </Text>
              <Text className="text-base text-muted">
                It may have been deleted. Go back to see your scenarios.
              </Text>
            </View>
          ) : null}

          {scenario ? (
            <>
              <View className="flex-row items-center gap-4 rounded-2xl bg-leaf p-5">
                <Text className="text-5xl">{scenario.icon}</Text>
                <View className="flex-1">
                  <Text className="text-xl font-bold text-ink">
                    {scenario.name}
                  </Text>
                  <Text className="text-base text-ink">
                    {scenario.isDefault
                      ? "Built-in scenario"
                      : "Custom scenario"}{" "}
                    · {vm.phrases.length}{" "}
                    {vm.phrases.length === 1 ? "phrase" : "phrases"}
                  </Text>
                </View>
              </View>

              <Text className="px-1 text-sm font-bold text-muted">Phrases</Text>
              {vm.phrases.length === 0 ? (
                <View className="rounded-2xl border border-dashed border-line bg-card p-4">
                  <Text className="text-base font-bold text-ink">
                    No phrases yet
                  </Text>
                  <Text className="text-base text-muted">
                    Add phrases to this scenario in the Phrase library and they
                    will appear here.
                  </Text>
                </View>
              ) : (
                vm.phrases.map((phrase) => (
                  <View
                    key={phrase.id}
                    className="rounded-2xl border border-line bg-card p-4"
                  >
                    <Text className="text-lg text-ink">{phrase.text}</Text>
                  </View>
                ))
              )}

              {vm.canModify ? (
                <View className="mt-2 gap-3">
                  <AppButton
                    title="Edit scenario"
                    icon="✏️"
                    variant="outline"
                    onPress={() =>
                      router.push(`/scenarios/form?id=${scenario.id}`)
                    }
                  />
                  <AppButton
                    title="Delete scenario"
                    icon="🗑️"
                    variant="outline"
                    onPress={confirmDelete}
                  />
                </View>
              ) : (
                <Text className="px-1 text-base text-muted">
                  Built-in scenarios can't be edited or deleted.
                </Text>
              )}
            </>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

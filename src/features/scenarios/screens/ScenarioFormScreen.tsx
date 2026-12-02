import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

import AppButton from "@/components/ui/AppButton";
import Header from "@/components/ui/Header";

import { SCENARIO_ICONS } from "../data";
import { useScenarioFormViewModel } from "../viewmodels/useScenarioFormViewModel";

export default function ScenarioFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const scenarioId = id ? Number(id) : undefined;
  const vm = useScenarioFormViewModel(scenarioId);

  async function handleSave() {
    if (await vm.save()) {
      router.back();
    }
  }

  return (
    <View className="flex-1 bg-sun">
      <Header
        title={vm.isEditing ? "Edit scenario" : "New scenario"}
        showBack
        backHref="/scenarios"
      />
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className="gap-4 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">
                {vm.message}
              </Text>
            </View>
          ) : null}

          {vm.unavailable ? (
            <View className="rounded-2xl border border-dashed border-line bg-card p-4">
              <Text className="text-base font-bold text-ink">
                This scenario can't be edited
              </Text>
              <Text className="text-base text-muted">
                Built-in scenarios can't be changed, and deleted scenarios no
                longer exist.
              </Text>
            </View>
          ) : null}

          {!vm.unavailable && !vm.loading ? (
            <>
              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">
                  Scenario name
                </Text>
                <TextInput
                  value={vm.name}
                  onChangeText={vm.changeName}
                  placeholder="For example: University"
                  placeholderTextColor="#5E6E52"
                  accessibilityLabel="Scenario name"
                  returnKeyType="done"
                  onSubmitEditing={handleSave}
                  className={`rounded-xl border px-4 py-3 text-base text-ink ${
                    vm.fieldError ? "border-2 border-red-700" : "border-line"
                  }`}
                />
                <View className="flex-row justify-between">
                  <Text
                    className={`flex-1 text-sm ${vm.fieldError ? "font-bold text-red-800" : "text-muted"}`}
                  >
                    {vm.fieldError ?? `1 to ${vm.maxLength} characters`}
                  </Text>
                  <Text className="text-sm text-muted">
                    {vm.name.trim().length}/{vm.maxLength}
                  </Text>
                </View>
              </View>

              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">Icon</Text>
                <View className="flex-row flex-wrap gap-2">
                  {SCENARIO_ICONS.map((emoji) => {
                    const selected = emoji === vm.icon;
                    return (
                      <Pressable
                        key={emoji}
                        onPress={() => vm.setIcon(emoji)}
                        accessibilityRole="button"
                        accessibilityLabel={`Icon ${emoji}`}
                        accessibilityState={{ selected }}
                        className={`h-14 w-14 items-center justify-center rounded-full border active:opacity-70 ${
                          selected
                            ? "border-primary bg-leaf"
                            : "border-line bg-card"
                        }`}
                      >
                        <Text className="text-2xl">{emoji}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <AppButton
                    title="Cancel"
                    variant="outline"
                    onPress={() => router.back()}
                  />
                </View>
                <View className="flex-1">
                  <AppButton
                    title="Save"
                    variant="primary"
                    onPress={handleSave}
                  />
                </View>
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

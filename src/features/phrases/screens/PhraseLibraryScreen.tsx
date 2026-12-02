import {
    Alert,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import AppButton from "@/components/ui/AppButton";
import Header from "@/components/ui/Header";
import type { Scenario } from "@/features/scenarios/types";

import { PHRASE_MAX_LENGTH } from "../logic/validatePhrase";
import { usePhraseLibraryViewModel } from "../viewmodels/usePhraseLibraryViewModel";

type ChipsProps = {
  scenarios: Scenario[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
  allowAll?: boolean;
};

function ScenarioChips({
  scenarios,
  selectedId,
  onSelect,
  allowAll,
}: ChipsProps) {
  const chip = (
    key: string,
    label: string,
    selected: boolean,
    onPress: () => void,
  ) => (
    <Pressable
      key={key}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={`rounded-full border px-4 py-2 active:opacity-70 ${
        selected ? "border-primary bg-primary" : "border-line bg-card"
      }`}
    >
      <Text
        className={`text-base font-bold ${selected ? "text-white" : "text-ink"}`}
      >
        {label}
      </Text>
    </Pressable>
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8 }}
    >
      {allowAll
        ? chip("all", "All", selectedId === null, () => onSelect(null))
        : null}
      {scenarios.map((s) =>
        chip(String(s.id), `${s.icon} ${s.name}`, selectedId === s.id, () =>
          onSelect(s.id),
        ),
      )}
    </ScrollView>
  );
}

export default function PhraseLibraryScreen() {
  const vm = usePhraseLibraryViewModel();
  const scenarioName = (id: number) =>
    vm.scenarios.find((s) => s.id === id)?.name ?? "";

  function confirmDelete(id: number, text: string) {
    Alert.alert(
      "Delete this phrase?",
      `"${text}" will be deleted. This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => vm.remove(id) },
      ],
    );
  }

  return (
    <View className="flex-1 bg-sun">
      <Header title="Phrase library" showBack />
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className="gap-4 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">
                {vm.message}
              </Text>
            </View>
          ) : null}

          <TextInput
            value={vm.query}
            onChangeText={vm.setQuery}
            placeholder="Search phrases"
            placeholderTextColor="#5E6E52"
            accessibilityLabel="Search phrases"
            className="rounded-xl border border-line bg-card px-4 py-3 text-base text-ink"
          />

          <ScenarioChips
            scenarios={vm.scenarios}
            selectedId={vm.filterScenarioId}
            onSelect={vm.setFilterScenarioId}
            allowAll
          />

          {vm.editor ? (
            <View className="gap-3 rounded-2xl border border-line bg-card p-4">
              <Text className="text-lg font-bold text-ink">
                {vm.editor.id === null ? "New phrase" : "Edit phrase"}
              </Text>
              <TextInput
                value={vm.editor.text}
                onChangeText={vm.changeText}
                placeholder="For example: How much do I owe you?"
                placeholderTextColor="#5E6E52"
                accessibilityLabel="Phrase text"
                multiline
                className={`min-h-[80px] rounded-xl border px-4 py-3 text-base text-ink ${
                  vm.fieldError ? "border-2 border-red-700" : "border-line"
                }`}
              />
              <View className="flex-row justify-between">
                <Text
                  className={`flex-1 text-sm ${vm.fieldError ? "font-bold text-red-800" : "text-muted"}`}
                >
                  {vm.fieldError ?? `1 to ${PHRASE_MAX_LENGTH} characters`}
                </Text>
                <Text className="text-sm text-muted">
                  {vm.editor.text.trim().length}/{PHRASE_MAX_LENGTH}
                </Text>
              </View>
              <Text className="text-sm font-bold text-muted">Scenario</Text>
              <ScenarioChips
                scenarios={vm.scenarios}
                selectedId={vm.editor.scenarioId}
                onSelect={(id) => id !== null && vm.changeEditorScenario(id)}
              />
              <View className="flex-row gap-3">
                <View className="flex-1">
                  <AppButton
                    title="Cancel"
                    variant="outline"
                    onPress={vm.cancelEdit}
                  />
                </View>
                <View className="flex-1">
                  <AppButton title="Save" variant="primary" onPress={vm.save} />
                </View>
              </View>
            </View>
          ) : (
            <AppButton
              title="Add phrase"
              icon="＋"
              variant="accent"
              onPress={vm.startAdd}
            />
          )}

          {!vm.loading && vm.visiblePhrases.length === 0 && !vm.message ? (
            <Text className="px-1 text-base text-muted">
              No phrases found. Tap Add phrase to create one.
            </Text>
          ) : null}

          {vm.visiblePhrases.map((phrase) => (
            <View
              key={phrase.id}
              className="flex-row items-center gap-1 rounded-2xl border border-line bg-card p-4"
            >
              <View className="flex-1 gap-1">
                <Text className="text-base text-ink">{phrase.text}</Text>
                <Text className="text-xs text-muted">
                  {scenarioName(phrase.scenarioId)}
                </Text>
              </View>
              <Pressable
                onPress={() => vm.toggleFavorite(phrase)}
                accessibilityRole="button"
                accessibilityLabel={
                  phrase.isFavorite
                    ? "Remove from favorites"
                    : "Add to favorites"
                }
                className="p-2 active:opacity-70"
              >
                <Text className="text-xl">
                  {phrase.isFavorite ? "⭐" : "☆"}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => vm.startEdit(phrase)}
                accessibilityRole="button"
                accessibilityLabel="Edit phrase"
                className="p-2 active:opacity-70"
              >
                <Text className="text-xl">✏️</Text>
              </Pressable>
              <Pressable
                onPress={() => confirmDelete(phrase.id, phrase.text)}
                accessibilityRole="button"
                accessibilityLabel="Delete phrase"
                className="p-2 active:opacity-70"
              >
                <Text className="text-xl">🗑️</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import AppButton from "@/components/ui/AppButton";
import Header from "@/components/ui/Header";

import { MESSAGE_MAX_LENGTH } from "../logic/validateMessage";
import { useCommunicationViewModel } from "../viewmodels/useCommunicationViewModel";

export default function CommunicationScreen() {
  const vm = useCommunicationViewModel();

  // Full-screen mode: the other person reads the message.
  if (vm.showing) {
    // Reply mode: the other person types, you read it.
    if (vm.replying) {
      return (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="flex-1 bg-ink"
        >
          <View className="flex-1 justify-between gap-4 px-6 py-12">
            <View className="gap-2">
              <Text className="text-base font-bold text-leaf">
                Please type your reply below
              </Text>
              <Text className="text-lg text-white">{vm.text.trim()}</Text>
            </View>
            <TextInput
              value={vm.reply}
              onChangeText={vm.setReply}
              placeholder="Type your reply here"
              placeholderTextColor="#9AD872"
              multiline
              autoFocus
              maxLength={300}
              className="flex-1 text-4xl font-bold text-white"
            />
            <View className="gap-3">
              <AppButton
                title="Back to my message"
                variant="outline"
                onPress={vm.backToMessage}
              />
              <AppButton title="Done" variant="accent" onPress={vm.closeShow} />
            </View>
          </View>
        </KeyboardAvoidingView>
      );
    }

    return (
      <View className="flex-1 justify-between bg-ink px-6 py-12">
        <View className="flex-1 justify-center">
          <Text className="text-center text-5xl font-bold text-white">
            {vm.text.trim()}
          </Text>
        </View>
        <View className="gap-3">
          <AppButton
            title="Reply"
            variant="primary"
            icon="✍️"
            onPress={vm.startReply}
          />
          <AppButton title="Done" variant="accent" onPress={vm.closeShow} />
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-sun">
      <Header title="Communication" showBack />
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className="gap-4 px-4 py-6">
          {vm.error ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">
                {vm.error}
              </Text>
            </View>
          ) : null}

          <View className="gap-3 rounded-2xl border border-line bg-card p-4">
            <Text className="text-base font-bold text-ink">Your message</Text>
            <TextInput
              value={vm.text}
              onChangeText={vm.changeText}
              placeholder="Type what you want to say"
              multiline
              maxLength={MESSAGE_MAX_LENGTH + 50}
              className="min-h-[96px] rounded-xl border border-line p-3 text-xl text-ink"
            />
          </View>

          <AppButton
            title="Show to the other person"
            variant="primary"
            icon="💬"
            onPress={vm.show}
          />
          <AppButton title="Clear" variant="outline" onPress={vm.clear} />

          <Text className="mt-2 text-lg font-bold text-ink">Quick phrases</Text>

          {vm.loadError ? (
            <Text className="text-base text-muted">{vm.loadError}</Text>
          ) : null}

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2">
              <Pressable
                onPress={() => vm.setFilterScenarioId(null)}
                className={`rounded-full border px-4 py-2 ${
                  vm.filterScenarioId === null
                    ? "border-primary bg-primary"
                    : "border-line bg-card"
                }`}
              >
                <Text
                  className={`text-base font-bold ${
                    vm.filterScenarioId === null ? "text-white" : "text-ink"
                  }`}
                >
                  All
                </Text>
              </Pressable>
              {vm.scenarios.map((s) => {
                const selected = vm.filterScenarioId === s.id;
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => vm.setFilterScenarioId(s.id)}
                    className={`rounded-full border px-4 py-2 ${
                      selected
                        ? "border-primary bg-primary"
                        : "border-line bg-card"
                    }`}
                  >
                    <Text
                      className={`text-base font-bold ${
                        selected ? "text-white" : "text-ink"
                      }`}
                    >
                      {s.icon} {s.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>

          {vm.visiblePhrases.length === 0 ? (
            <Text className="text-base text-muted">
              No phrases here yet. Add some in the Phrase library.
            </Text>
          ) : (
            vm.visiblePhrases.map((phrase) => (
              <Pressable
                key={phrase.id}
                onPress={() => vm.usePhrase(phrase)}
                className="rounded-2xl border border-line bg-card p-4 active:opacity-70"
              >
                <Text className="text-lg text-ink">
                  {phrase.isFavorite ? "⭐ " : ""}
                  {phrase.text}
                </Text>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

import AppButton from "@/components/ui/AppButton";
import Header from "@/components/ui/Header";

import { LANGUAGES } from "../languages";
import { TRANSLATION_MAX_LENGTH } from "../logic/validateTranslationInput";
import { useTranslationViewModel } from "../viewmodels/useTranslationViewModel";

export default function TranslationScreen() {
  const vm = useTranslationViewModel();

  return (
    <View className="flex-1 bg-sun">
      <Header title="Translation" showBack />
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
              maxLength={TRANSLATION_MAX_LENGTH + 50}
              className="min-h-[96px] rounded-xl border border-line p-3 text-lg text-ink"
            />
          </View>

          <View className="gap-3 rounded-2xl border border-line bg-card p-4">
            <Text className="text-base font-bold text-ink">Translate into</Text>
            <View className="flex-row flex-wrap gap-2">
              {LANGUAGES.map((lang) => {
                const selected = lang.code === vm.language.code;
                return (
                  <Pressable
                    key={lang.code}
                    onPress={() => vm.changeLanguage(lang)}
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
                      {lang.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <AppButton
            title={vm.loading ? "Translating..." : "Translate"}
            variant="primary"
            icon="🌐"
            onPress={vm.loading ? undefined : vm.translate}
          />

          {vm.result ? (
            <View className="gap-2 rounded-2xl border border-line bg-card p-4">
              <Text className="text-base font-bold text-muted">
                {vm.language.name}
                {vm.fromCache ? " (saved)" : ""}
              </Text>
              <Text className="text-3xl font-bold text-ink">{vm.result}</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';
import Header from '@/components/ui/Header';
import SegmentedControl from '@/components/ui/SegmentedControl';

import FlashColorPicker from '../components/FlashColorPicker';
import { SOUND_PATTERNS, VIBRATION_PATTERNS } from '../data';
import { useAlertProfileFormViewModel } from '../viewmodels/useAlertProfileFormViewModel';

function FieldError({ text }: { text?: string }) {
  if (!text) return null;
  return <Text className="text-sm font-bold text-red-800">{text}</Text>;
}

export default function AlertProfileFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const profileId = id ? Number(id) : undefined;
  const vm = useAlertProfileFormViewModel(profileId);
  const pattern = SOUND_PATTERNS.find((option) => option.value === vm.form.soundPattern);

  async function handleSave() {
    if (await vm.save()) router.back();
  }

  return (
    <View className="flex-1 bg-sun">
      <Header title={vm.isEditing ? 'Edit profile' : 'New profile'} showBack backHref="/alert-profiles" />
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <View className="gap-4 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">{vm.message}</Text>
            </View>
          ) : null}

          {vm.unavailable ? (
            <View className="rounded-2xl border border-dashed border-line bg-card p-4">
              <Text className="text-base font-bold text-ink">This profile no longer exists</Text>
              <Text className="text-base text-muted">It may have been deleted. Go back to your profiles.</Text>
            </View>
          ) : null}

          {vm.loading ? <Text className="text-center text-base text-muted">Loading profile…</Text> : null}

          {!vm.unavailable && !vm.loading ? (
            <>
              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">🏷️ Label</Text>
                <TextInput
                  value={vm.form.label}
                  onChangeText={vm.changeLabel}
                  placeholder="For example: Work"
                  placeholderTextColor="#5E6E52"
                  accessibilityLabel="Profile label"
                  returnKeyType="done"
                  className={`rounded-xl border px-4 py-3 text-base text-ink ${vm.errors.label ? 'border-2 border-red-700' : 'border-line'}`}
                />
                <View className="flex-row justify-between">
                  <Text className={`flex-1 text-sm ${vm.errors.label ? 'font-bold text-red-800' : 'text-muted'}`}>
                    {vm.errors.label ?? `1 to ${vm.labelMax} characters, different from your other profiles`}
                  </Text>
                  <Text className="text-sm text-muted">
                    {vm.form.label.trim().length}/{vm.labelMax}
                  </Text>
                </View>
              </View>

              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">🔊 Loudness threshold</Text>
                <View className="flex-row items-center gap-3">
                  <Pressable
                    onPress={() => vm.adjustThreshold(-5)}
                    accessibilityLabel="Lower threshold"
                    className="h-12 w-12 items-center justify-center rounded-full bg-primary active:opacity-70">
                    <Text className="text-2xl font-bold text-white">−</Text>
                  </Pressable>
                  <TextInput
                    value={vm.form.threshold}
                    onChangeText={vm.changeThreshold}
                    keyboardType="number-pad"
                    accessibilityLabel="Loudness threshold"
                    className={`flex-1 rounded-xl border px-4 py-3 text-center text-2xl font-bold text-ink ${vm.errors.threshold ? 'border-2 border-red-700' : 'border-line'}`}
                  />
                  <Pressable
                    onPress={() => vm.adjustThreshold(5)}
                    accessibilityLabel="Raise threshold"
                    className="h-12 w-12 items-center justify-center rounded-full bg-primary active:opacity-70">
                    <Text className="text-2xl font-bold text-white">＋</Text>
                  </Pressable>
                </View>
                <Text className={`text-sm ${vm.errors.threshold ? 'font-bold text-red-800' : 'text-muted'}`}>
                  {vm.errors.threshold ??
                    `From ${vm.thresholdMin} (very sensitive) to ${vm.thresholdMax} (only very loud sounds).`}
                </Text>
              </View>

              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">🎵 Sound pattern</Text>
                <SegmentedControl
                  options={SOUND_PATTERNS}
                  value={vm.form.soundPattern}
                  onChange={vm.changeSoundPattern}
                />
                <Text className="text-sm text-muted">{pattern?.description}</Text>
              </View>

              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">⚡ Flash colour</Text>
                <FlashColorPicker value={vm.form.color} onChange={vm.changeColor} />
                <FieldError text={vm.errors.color} />
              </View>

              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">📳 Vibration pattern</Text>
                <SegmentedControl
                  options={VIBRATION_PATTERNS}
                  value={vm.form.vibration}
                  onChange={vm.changeVibration}
                />
                <FieldError text={vm.errors.vibration} />
              </View>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <AppButton title="Cancel" variant="outline" onPress={() => router.back()} />
                </View>
                <View className="flex-1">
                  <AppButton title={vm.saving ? 'Saving…' : 'Save'} variant="primary" onPress={handleSave} />
                </View>
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

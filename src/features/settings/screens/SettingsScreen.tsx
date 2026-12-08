import { Link } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';

import Card from '@/components/ui/Card';
import Header from '@/components/ui/Header';
import LinkRow from '@/components/ui/LinkRow';
import SegmentedControl from '@/components/ui/SegmentedControl';
import ToggleRow from '@/components/ui/ToggleRow';
import { useMicrophonePermission } from '@/features/microphone/viewmodels/useMicrophonePermission';

import TextSizePreview from '../components/TextSizePreview';
import { TEXT_SIZES } from '../data';
import { useSettingsViewModel } from '../viewmodels/useSettingsViewModel';

const MIC_LABELS = {
  checking: '… Checking',
  granted: '● Allowed',
  ask: '○ Not allowed yet',
  blocked: '○ Blocked in phone settings',
  error: '○ Could not check',
};

export default function SettingsScreen() {
  const vm = useSettingsViewModel();
  const mic = useMicrophonePermission();

  return (
    <View className="flex-1 bg-sun">
      <Header title="Settings" showBack />
      <ScrollView className="flex-1">
        <View className="gap-5 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">{vm.message}</Text>
            </View>
          ) : null}

          {vm.loading ? (
            <Text className="text-center text-base text-muted">Loading your settings…</Text>
          ) : (
            <>
              <Card title="Display">
                <View className="gap-3 p-4">
                  <Text className="text-base font-bold text-ink">🔠 Message text size</Text>
                  <SegmentedControl options={TEXT_SIZES} value={vm.settings.textSize} onChange={vm.setTextSize} />
                  <TextSizePreview size={vm.settings.textSize} highContrast={vm.settings.highContrast} />
                </View>
                <ToggleRow
                  icon="🌓"
                  label="High contrast"
                  description="Stronger colours for messages"
                  on={vm.settings.highContrast}
                  onToggle={vm.toggleHighContrast}
                />
              </Card>

              <Card title="Language">
                <View className="gap-3 p-4">
                  <Text className="text-base font-bold text-ink">🌐 Translate messages to</Text>
                  <View className="flex-row flex-wrap gap-2">
                    {vm.languages.map((language) => {
                      const selected = language.code === vm.settings.targetLanguage;
                      return (
                        <Pressable
                          key={language.code}
                          onPress={() => vm.setTargetLanguage(language.code)}
                          accessibilityRole="button"
                          accessibilityState={{ selected }}
                          className={`rounded-full border-2 px-4 py-2 active:opacity-70 ${selected ? 'border-accent bg-accent' : 'border-primary bg-card'}`}>
                          <Text className={`text-sm font-bold ${selected ? 'text-ink' : 'text-primary'}`}>
                            {language.name}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </Card>

              <Card title="Alerts & microphone">
                <ToggleRow
                  icon="📳"
                  label="Vibration"
                  description="Vibrate for sound alerts"
                  on={vm.settings.vibrationOn}
                  onToggle={vm.toggleVibration}
                />
                <ToggleRow
                  icon="⚡"
                  label="Screen flash"
                  description="Flash the screen for sound alerts"
                  on={vm.settings.flashOn}
                  onToggle={vm.toggleFlash}
                />
                <View className="flex-row items-center gap-3 px-4 py-3">
                  <Text className="text-2xl">🎙️</Text>
                  <View className="flex-1">
                    <Text className="text-base font-bold text-ink">Microphone</Text>
                    <Text className={`text-sm font-bold ${mic.granted ? 'text-primary' : 'text-muted'}`}>
                      {MIC_LABELS[mic.status]}
                    </Text>
                  </View>
                  {mic.status === 'ask' || mic.status === 'error' ? (
                    <Pressable onPress={mic.request} className="rounded-full bg-accent px-4 py-2 active:opacity-70">
                      <Text className="font-bold text-ink">Allow</Text>
                    </Pressable>
                  ) : null}
                  {mic.status === 'blocked' ? (
                    <Pressable onPress={mic.openSettings} className="rounded-full bg-accent px-4 py-2 active:opacity-70">
                      <Text className="font-bold text-ink">Open settings</Text>
                    </Pressable>
                  ) : null}
                </View>
                <Link href="/alert-profiles" asChild>
                  <LinkRow icon="🔔" label="Alert profiles" />
                </Link>
              </Card>

              <Card title="About">
                <LinkRow icon="ℹ️" label="About Hear Me" value="v1.0.0" />
              </Card>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';
import Card from '@/components/ui/Card';
import Header from '@/components/ui/Header';
import SegmentedControl from '@/components/ui/SegmentedControl';
import ToggleRow from '@/components/ui/ToggleRow';

import FlashColorPicker from '../components/FlashColorPicker';
import ProfileChips from '../components/ProfileChips';
import { PROFILES, SENSITIVITIES, SOUNDS } from '../data';

export default function AlertProfilesScreen() {
  const [activeId, setActiveId] = useState(PROFILES[0].id);
  const [sounds, setSounds] = useState(PROFILES[0].sounds);
  const [flashColor, setFlashColor] = useState(PROFILES[0].flashColor);
  const [vibrate, setVibrate] = useState(PROFILES[0].vibrate);
  const [sensitivity, setSensitivity] = useState(PROFILES[0].sensitivity);
  const [monitoring, setMonitoring] = useState(false);

  function selectProfile(id: string) {
    const profile = PROFILES.find((p) => p.id === id);
    if (!profile) return;
    setActiveId(profile.id);
    setSounds(profile.sounds);
    setFlashColor(profile.flashColor);
    setVibrate(profile.vibrate);
    setSensitivity(profile.sensitivity);
  }

  function toggleSound(id: string) {
    setSounds((current) => (current.includes(id) ? current.filter((s) => s !== id) : [...current, id]));
  }

  return (
    <View className="flex-1 bg-sun">
      <Header title="Alert profiles" showBack />
      <ScrollView className="flex-1">
        <View className="gap-5 px-4 py-6">
          <View
            className={`flex-row items-center gap-3 rounded-2xl p-4 ${monitoring ? 'bg-leaf' : 'border border-line bg-card'}`}>
            <View className={`rounded-full p-1.5 ${monitoring ? 'bg-primary' : 'bg-muted'}`} />
            <View className="flex-1">
              <Text className="text-base font-bold text-ink">
                {monitoring ? 'Listening for sounds…' : 'Monitoring is off'}
              </Text>
              <Text className="text-sm text-muted">🎙️ Microphone permission is needed to listen</Text>
            </View>
          </View>

          <View className="gap-2">
            <Text className="px-1 text-sm font-bold text-muted">Profile</Text>
            <ProfileChips profiles={PROFILES} activeId={activeId} onSelect={selectProfile} />
          </View>

          <Card title="Alert me for">
            {SOUNDS.map((sound) => (
              <ToggleRow
                key={sound.id}
                icon={sound.icon}
                label={sound.label}
                on={sounds.includes(sound.id)}
                onToggle={() => toggleSound(sound.id)}
              />
            ))}
          </Card>

          <Card title="How to alert me">
            <View className="gap-3 p-4">
              <Text className="text-base font-bold text-ink">⚡ Screen flash colour</Text>
              <FlashColorPicker value={flashColor} onChange={setFlashColor} />
            </View>
            <ToggleRow
              icon="📳"
              label="Vibrate"
              description="Phone vibrates with every alert"
              on={vibrate}
              onToggle={() => setVibrate(!vibrate)}
            />
          </Card>

          <Card title="Sensitivity">
            <View className="gap-2 p-4">
              <SegmentedControl options={SENSITIVITIES} value={sensitivity} onChange={setSensitivity} />
              <Text className="text-sm text-muted">
                Higher sensitivity picks up quieter sounds but may alert more often.
              </Text>
            </View>
          </Card>

          <View className="gap-3">
            <AppButton
              title={monitoring ? 'Stop monitoring' : 'Start monitoring'}
              icon={monitoring ? '⏹️' : '▶️'}
              variant={monitoring ? 'primary' : 'accent'}
              onPress={() => setMonitoring(!monitoring)}
            />
            <AppButton title="New profile" icon="＋" variant="outline" />
            <View className="flex-row gap-3">
              <View className="flex-1">
                <AppButton title="Edit" icon="✏️" variant="outline" />
              </View>
              <View className="flex-1">
                <AppButton title="Delete" icon="🗑️" variant="outline" />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

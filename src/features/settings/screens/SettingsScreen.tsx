import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';
import Card from '@/components/ui/Card';
import Header from '@/components/ui/Header';
import LinkRow from '@/components/ui/LinkRow';
import SegmentedControl from '@/components/ui/SegmentedControl';
import ToggleRow from '@/components/ui/ToggleRow';

import TextSizePreview from '../components/TextSizePreview';
import { TEXT_SIZES } from '../data';

export default function SettingsScreen() {
  const [textSize, setTextSize] = useState('large');
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [vibration, setVibration] = useState(true);
  const [screenFlash, setScreenFlash] = useState(true);
  const [micAllowed, setMicAllowed] = useState(false);

  return (
    <View className="flex-1 bg-sun">
      <Header title="Settings" showBack />
      <ScrollView className="flex-1">
        <View className="gap-5 px-4 py-6">
          <Card title="Display">
            <View className="gap-3 p-4">
              <Text className="text-base font-bold text-ink">🔠 Message text size</Text>
              <SegmentedControl options={TEXT_SIZES} value={textSize} onChange={setTextSize} />
              <TextSizePreview size={textSize} highContrast={highContrast} />
            </View>
            <ToggleRow
              icon="🌓"
              label="High contrast"
              description="Stronger colours for messages"
              on={highContrast}
              onToggle={() => setHighContrast(!highContrast)}
            />
            <ToggleRow icon="🌙" label="Dark mode" on={darkMode} onToggle={() => setDarkMode(!darkMode)} />
          </Card>

          <Card title="Language">
            <LinkRow icon="🗣️" label="App language" value="English" />
            <LinkRow icon="🌐" label="Translate messages to" value="French" />
          </Card>

          <Card title="Alerts & microphone">
            <ToggleRow
              icon="📳"
              label="Vibration"
              description="Vibrate for sound alerts"
              on={vibration}
              onToggle={() => setVibration(!vibration)}
            />
            <ToggleRow
              icon="⚡"
              label="Screen flash"
              description="Flash the screen for sound alerts"
              on={screenFlash}
              onToggle={() => setScreenFlash(!screenFlash)}
            />
            <View className="flex-row items-center gap-3 px-4 py-3">
              <Text className="text-2xl">🎙️</Text>
              <View className="flex-1">
                <Text className="text-base font-bold text-ink">Microphone</Text>
                <Text className={`text-sm font-bold ${micAllowed ? 'text-primary' : 'text-muted'}`}>
                  {micAllowed ? '● Allowed' : '○ Not allowed yet'}
                </Text>
              </View>
              {!micAllowed && (
                <Pressable
                  onPress={() => setMicAllowed(true)}
                  className="rounded-full bg-accent px-4 py-2 active:opacity-70">
                  <Text className="font-bold text-ink">Allow</Text>
                </Pressable>
              )}
            </View>
            <Link href="/alert-profiles" asChild>
              <LinkRow icon="🔔" label="Alert profiles" />
            </Link>
          </Card>

          <Card title="Account">
            <View className="flex-row items-center gap-3 p-4">
              <View className="rounded-full bg-primary p-4">
                <Text className="text-xl font-bold text-white">HM</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-ink">Hear Me user</Text>
                <Text className="text-sm text-muted">user@example.com</Text>
              </View>
              <Pressable className="active:opacity-70">
                <Text className="font-bold text-primary">Edit</Text>
              </Pressable>
            </View>
            <LinkRow icon="ℹ️" label="About Hear Me" value="v1.0.0" />
            <LinkRow icon="❓" label="Help & feedback" />
          </Card>

          <AppButton title="Log out" icon="🚪" variant="outline" />
        </View>
      </ScrollView>
    </View>
  );
}

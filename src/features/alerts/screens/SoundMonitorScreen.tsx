import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';
import Header from '@/components/ui/Header';
import MicrophonePermissionCard from '@/features/microphone/components/MicrophonePermissionCard';

import LoudnessMeter from '../components/LoudnessMeter';
import SoundAlertOverlay from '../components/SoundAlertOverlay';
import { flashColorLabel, soundPatternLabel, vibrationLabel } from '../data';
import { useSoundMonitorViewModel } from '../viewmodels/useSoundMonitorViewModel';

export default function SoundMonitorScreen() {
  const vm = useSoundMonitorViewModel();

  async function stopAndGoHome() {
    await vm.stop();
    router.replace('/');
  }

  return (
    <View className="flex-1 bg-sun">
      <Header title="Sound monitor" showBack backHref="/alert-profiles" />
      <ScrollView className="flex-1">
        <View className="gap-5 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">{vm.message}</Text>
            </View>
          ) : null}

          <MicrophonePermissionCard
            status={vm.mic.status}
            reason="Sound alerts need the microphone to hear loud sounds around you."
            onAllow={vm.mic.request}
            onOpenSettings={vm.mic.openSettings}
          />

          {vm.loading ? <Text className="text-center text-base text-muted">Loading your profile…</Text> : null}

          {!vm.loading && !vm.profile ? (
            <View className="items-center gap-3 rounded-2xl border border-dashed border-line bg-card p-6">
              <Text className="text-4xl">🔔</Text>
              <Text className="text-lg font-bold text-ink">No alert profile</Text>
              <Text className="text-center text-base text-muted">
                Create an alert profile first so the app knows when and how to alert you.
              </Text>
              <AppButton title="Create profile" icon="＋" variant="accent" onPress={() => router.push('/alert-profiles/form')} />
            </View>
          ) : null}

          {vm.profile ? (
            <>
              <View
                className={`flex-row items-center gap-3 rounded-2xl p-4 ${vm.listening ? 'bg-leaf' : 'border border-line bg-card'}`}>
                <View className={`rounded-full p-1.5 ${vm.listening ? 'bg-primary' : 'bg-muted'}`} />
                <View className="flex-1">
                  <Text className="text-base font-bold text-ink">
                    {vm.listening ? 'Listening for sounds…' : 'Monitoring is off'}
                  </Text>
                  <Text className="text-sm text-ink">Keep this screen open while monitoring.</Text>
                </View>
              </View>

              <View className="gap-3 rounded-2xl border border-line bg-card p-4">
                <Text className="text-base font-bold text-ink">🔔 {vm.profile.label} profile</Text>
                <Text className="text-sm text-muted">
                  {soundPatternLabel(vm.profile.soundPattern)} · ⚡ {flashColorLabel(vm.profile.color)} · 📳{' '}
                  {vibrationLabel(vm.profile.vibrationPattern)}
                </Text>
                <LoudnessMeter level={vm.level} threshold={vm.profile.threshold} listening={vm.listening} />
              </View>

              {!vm.settings.vibrationOn || !vm.settings.flashOn ? (
                <View className="rounded-2xl border border-line bg-card p-4">
                  <Text className="text-sm text-ink">
                    {!vm.settings.vibrationOn && !vm.settings.flashOn
                      ? 'Vibration and screen flash are off in Settings. Alerts will only show on the screen.'
                      : !vm.settings.vibrationOn
                        ? 'Vibration is off in Settings, so alerts will not vibrate.'
                        : 'Screen flash is off in Settings, so alerts will not flash.'}
                  </Text>
                </View>
              ) : null}

              <AppButton
                title={vm.listening ? 'Stop monitoring' : 'Start monitoring'}
                icon={vm.listening ? '⏹️' : '▶️'}
                variant={vm.listening ? 'primary' : 'accent'}
                onPress={vm.listening ? vm.stop : vm.start}
              />
              <AppButton title="Change profile" icon="🔁" variant="outline" onPress={() => router.push('/alert-profiles')} />
            </>
          ) : null}
        </View>
      </ScrollView>

      <SoundAlertOverlay
        visible={vm.alertAt !== null}
        color={vm.profile?.color ?? 'accent'}
        flashOn={vm.settings.flashOn}
        profileLabel={vm.profile?.label ?? ''}
        detectedAt={vm.alertAt}
        onDismiss={vm.dismissAlert}
        onStop={stopAndGoHome}
      />
    </View>
  );
}

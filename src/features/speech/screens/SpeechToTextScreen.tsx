import { useRef } from 'react';
import { ScrollView, Text, View, type ScrollViewInstance } from 'react-native';

import AppButton from '@/components/ui/AppButton';
import Header from '@/components/ui/Header';
import MicrophonePermissionCard from '@/features/microphone/components/MicrophonePermissionCard';

import { useSpeechToTextViewModel } from '../viewmodels/useSpeechToTextViewModel';

export default function SpeechToTextScreen() {
  const vm = useSpeechToTextViewModel();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const textColor = vm.highContrast ? 'text-sun' : 'text-ink';

  return (
    <View className="flex-1 bg-sun">
      <Header title="Speech to text" showBack />
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
        <View className="gap-5 px-4 py-6">
          <MicrophonePermissionCard
            status={vm.mic.status}
            reason="Speech to text needs the microphone to hear the other person."
            onAllow={vm.mic.request}
            onOpenSettings={vm.mic.openSettings}
          />

          {vm.error ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">{vm.error}</Text>
            </View>
          ) : null}

          <View
            className={`flex-row items-center gap-3 rounded-2xl p-4 ${vm.listening ? 'bg-leaf' : 'border border-line bg-card'}`}>
            <View className={`rounded-full p-1.5 ${vm.listening ? 'bg-primary' : 'bg-muted'}`} />
            <View className="flex-1">
              <Text className="text-base font-bold text-ink">
                {vm.listening ? 'Listening… text appears every few seconds' : 'Speech to text is off'}
              </Text>
              <Text className="text-sm text-ink">
                {vm.pending > 0 ? 'Turning speech into text…' : 'Hold the phone close to the person speaking.'}
              </Text>
            </View>
          </View>

          <View className={`min-h-40 gap-3 rounded-2xl p-4 ${vm.highContrast ? 'bg-ink' : 'border border-line bg-card'}`}>
            {vm.lines.length === 0 ? (
              <Text className={`text-base ${vm.highContrast ? 'text-sun' : 'text-muted'}`}>
                The live transcript will show here. Press Start and ask the other person to speak.
              </Text>
            ) : (
              vm.lines.map((line) => (
                <Text key={line.id} className={`${vm.textClass} font-bold ${textColor}`}>
                  {line.text}
                </Text>
              ))
            )}
          </View>

          <AppButton
            title={vm.listening ? 'Stop' : 'Start'}
            icon={vm.listening ? '⏹️' : '🎤'}
            variant={vm.listening ? 'primary' : 'accent'}
            onPress={vm.listening ? vm.stop : vm.start}
          />
          <View className="flex-row gap-3">
            <View className="flex-1">
              <AppButton title="Clear" icon="🧹" variant="outline" onPress={vm.clear} />
            </View>
            <View className="flex-1">
              <AppButton
                title={vm.translating ? 'Translating…' : `To ${vm.languageName}`}
                icon="🌐"
                variant="outline"
                onPress={vm.translate}
              />
            </View>
          </View>

          {vm.translation ? (
            <View className="gap-2 rounded-2xl border border-line bg-card p-4">
              <Text className="text-sm font-bold text-muted">🌐 {vm.languageName}</Text>
              <Text className={`${vm.textClass} font-bold text-ink`}>{vm.translation}</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

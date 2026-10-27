import { useRouter } from 'expo-router';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { LargeMessageCard } from '../components/LargeMessageCard';
import { MessageInputBar } from '../components/MessageInputBar';
import { PhraseChip } from '../components/PhraseChip';
import { TranscriptCard } from '../components/TranscriptCard';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useCommunicationViewModel } from '../viewmodels/useCommunicationViewModel';

type Props = {
  onBack?: () => void;
  onOpenPhrases?: () => void;
};

// View layer: only displays state and forwards user actions to the ViewModel.
export default function CommunicationScreen({ onBack, onOpenPhrases }: Props) {
  const vm = useCommunicationViewModel();
  const router = useRouter();

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.headerArea}>
        <AppHeader
          title="Communication"
          onBack={onBack}
          actionLabel="Clear"
          onAction={vm.clearMessage}
        />
      </SafeAreaView>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <LargeMessageCard
            message={vm.shownMessage}
            translatedText={vm.translatedText}
            languageLabel={vm.language}
            languages={[vm.language]}
            onPressLanguage={vm.cycleLanguage}
            onSelectLanguage={vm.cycleLanguage}
          />

          <TranscriptCard heardText={vm.heardText} isListening={vm.isListening} />

          <Text style={styles.sectionLabel}>Quick phrases</Text>
          <View style={styles.chipRow}>
            {vm.quickPhrases.map((phrase) => (
              <PhraseChip
                key={phrase}
                label={phrase}
                onPress={() => vm.selectPhrase(phrase)}
              />
            ))}
            <PhraseChip
              label="All phrases"
              variant="link"
              onPress={onOpenPhrases ?? (() => router.push('/phrases'))}
            />
          </View>
        </ScrollView>

        <MessageInputBar
          value={vm.draft}
          onChangeText={vm.setDraft}
          onSend={vm.sendMessage}
          onMicPress={vm.toggleListening}
          isListening={vm.isListening}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerArea: {
    backgroundColor: colors.primary,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
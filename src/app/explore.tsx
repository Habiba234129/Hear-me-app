import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const PHRASES = ['Thank you', 'I am deaf', 'Please write it down'];

export default function PhrasesScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Phrases
        </Text>
        <Text style={styles.description}>Quick messages for everyday conversations.</Text>
        <View style={styles.phraseList}>
          {PHRASES.map((phrase) => (
            <View key={phrase} style={styles.phraseCard}>
              <Text style={styles.phraseText}>{phrase}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    ...typography.title,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
  phraseList: {
    gap: spacing.sm,
  },
  phraseCard: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  phraseText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
});

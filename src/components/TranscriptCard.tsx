import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = {
  heardText: string;
  isListening: boolean;
};

export function TranscriptCard({ heardText, isListening }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.statusRow}>
        <View
          style={[
            styles.dot,
            { backgroundColor: isListening ? colors.danger : colors.textSecondary },
          ]}
        />
        <Text style={styles.status}>
          {isListening ? 'Listening: other person says' : 'Microphone is off'}
        </Text>
      </View>

      <Text style={styles.text} accessibilityLiveRegion="polite">
        {heardText || 'Tap the microphone to see what the other person says.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    gap: spacing.sm,
    backgroundColor: colors.highlight,
    borderRadius: radius.lg,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  status: {
    ...typography.caption,
    color: colors.onHighlight,
  },
  text: {
    ...typography.bodyLarge,
    color: colors.onHighlight,
  },
});
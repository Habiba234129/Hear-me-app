import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { MIN_TOUCH, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = {
  title: string;
  onBack?: () => void;
  actionLabel?: string;
  onAction?: () => void;
};

export function AppHeader({ title, onBack, actionLabel, onAction }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={styles.iconButton}
      >
        <Ionicons name="arrow-back" size={24} color={colors.onPrimary} />
      </Pressable>

      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>

      {actionLabel ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={styles.actionButton}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      ) : (
        <View style={styles.iconButton} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.primary,
  },
  iconButton: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    ...typography.title,
    fontWeight: '600',
    color: colors.onPrimary,
  },
  actionButton: {
    minHeight: MIN_TOUCH,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.onPrimary,
  },
});
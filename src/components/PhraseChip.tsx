import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';
import { MIN_TOUCH, radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  // "link" is used for the "All phrases" shortcut
  variant?: 'default' | 'link';
};

export function PhraseChip({ label, onPress, selected = false, variant = 'default' }: Props) {
  const isLink = variant === 'link';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={isLink ? label : `Show phrase: ${label}`}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        isLink ? styles.link : selected ? styles.selected : styles.default,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, (isLink || selected) && styles.linkText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: MIN_TOUCH,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  default: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  link: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  selected: {
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    ...typography.body,
    color: colors.textPrimary,
  },
  linkText: {
    fontWeight: '600',
    color: colors.onSecondary,
  },
});
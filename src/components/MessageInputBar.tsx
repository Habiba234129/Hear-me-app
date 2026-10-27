import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onMicPress: () => void;
  isListening: boolean;
};

const BUTTON_SIZE = 48;

export function MessageInputBar({
  value,
  onChangeText,
  onSend,
  onMicPress,
  isListening,
}: Props) {
  const canSend = value.trim().length > 0;

  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Type a message"
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel="Type a message"
        returnKeyType="send"
        onSubmitEditing={onSend}
        style={styles.input}
      />

      <Pressable
        onPress={onMicPress}
        accessibilityRole="button"
        accessibilityLabel={isListening ? 'Stop speech to text' : 'Start speech to text'}
        style={[
          styles.roundButton,
          { backgroundColor: isListening ? colors.danger : colors.secondary },
        ]}
      >
        <Ionicons
          name={isListening ? 'stop' : 'mic'}
          size={22}
          color={isListening ? colors.onDanger : colors.onSecondary}
        />
      </Pressable>

      <Pressable
        onPress={onSend}
        disabled={!canSend}
        accessibilityRole="button"
        accessibilityLabel="Show message"
        accessibilityState={{ disabled: !canSend }}
        style={[styles.roundButton, styles.sendButton, !canSend && styles.disabled]}
      >
        <Ionicons name="send" size={20} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    height: BUTTON_SIZE,
    paddingHorizontal: spacing.lg,
    ...typography.body,
    color: colors.textPrimary,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.pill,
  },
  roundButton: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButton: {
    backgroundColor: colors.primary,
  },
  disabled: {
    opacity: 0.4,
  },
});
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { MIN_TOUCH, radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = {
  message: string;
  translatedText: string;
  languageLabel: string;
  languages: string[];
  onPressLanguage: () => void;
  onSelectLanguage: (language: string) => void;
};

export function LargeMessageCard({
  message,
  translatedText,
  languageLabel,
  languages,
  onPressLanguage,
  onSelectLanguage,
}: Props) {
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
       
        <View style={styles.languageSelector}>
          <View style={styles.languageChip}>
            <Pressable
              onPress={onPressLanguage}
              accessibilityRole="button"
              accessibilityLabel={`Translation language: ${languageLabel}. Tap to change`}
              style={({ pressed }) => [
                styles.languageChoice,
                pressed && { backgroundColor: colors.secondaryPressed },
              ]}
            >
              <Ionicons name="globe-outline" size={18} color={colors.onSecondary} />
              <Text style={styles.languageText}>{languageLabel}</Text>
            </Pressable>
            <Pressable
              onPress={() => setIsLanguageMenuOpen((isOpen) => !isOpen)}
              accessibilityRole="button"
              accessibilityLabel="Choose translation language"
              accessibilityState={{ expanded: isLanguageMenuOpen }}
              style={({ pressed }) => [
                styles.dropdownToggle,
                pressed && { backgroundColor: colors.secondaryPressed },
              ]}
            >
              <Ionicons name="chevron-down" size={16} color={colors.onSecondary} />
            </Pressable>
          </View>
          {isLanguageMenuOpen && (
            <View style={styles.languageMenu}>
              {languages.map((language) => (
                <Pressable
                  key={language}
                  onPress={() => {
                    onSelectLanguage(language);
                    setIsLanguageMenuOpen(false);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: language === languageLabel }}
                  style={({ pressed }) => [
                    styles.languageOption,
                    language === languageLabel && styles.selectedLanguageOption,
                    pressed && styles.pressedLanguageOption,
                  ]}
                >
                  <Text style={styles.languageOptionText}>{language}</Text>
                  {language === languageLabel && (
                    <Ionicons name="checkmark" size={18} color={colors.primary} />
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </View>

      {message ? (
        <Text style={styles.message} accessibilityLiveRegion="polite">
          {message}
        </Text>
      ) : (
        <Text style={styles.placeholder}>
          Type a message or pick a phrase to show it here.
        </Text>
      )}

      {translatedText ? (
        <>
          <View style={styles.divider} />
          <Text style={styles.translated}>{translatedText}</Text>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    minHeight: 220,
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    zIndex: 1,
  },
  label: {
    flex: 1,
    ...typography.caption,
    color: colors.textSecondary,
  },
  languageChip: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  languageSelector: {
    position: 'relative',
    zIndex: 2,
  },
  languageChoice: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
  },
  dropdownToggle: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH - 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: spacing.xs,
  },
  languageMenu: {
    position: 'absolute',
    top: MIN_TOUCH + spacing.xs,
    right: 0,
    minWidth: 160,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    zIndex: 3,
    elevation: 5,
  },
  languageOption: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  selectedLanguageOption: {
    backgroundColor: colors.highlight,
  },
  pressedLanguageOption: {
    opacity: 0.7,
  },
  languageOptionText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  languageText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.onSecondary,
  },
  message: {
    ...typography.display,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  placeholder: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  translated: {
    ...typography.title,
    color: colors.textSecondary,
  },
});
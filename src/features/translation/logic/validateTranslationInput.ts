export const TRANSLATION_MAX_LENGTH = 300;

export function validateTranslationInput(text: string): string | null {
  const trimmed = text.trim();
  if (trimmed.length === 0) return "Type something to translate.";
  if (trimmed.length > TRANSLATION_MAX_LENGTH) {
    return `Keep it under ${TRANSLATION_MAX_LENGTH} characters.`;
  }
  return null;
}

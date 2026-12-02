export const PHRASE_MAX_LENGTH = 200;

// Returns an error message, or null when the phrase is valid.
// existingTexts = the other phrases in the same scenario
// (leave out the phrase being edited, so it doesn't clash with itself).
export function validatePhraseText(
  text: string,
  existingTexts: string[],
): string | null {
  const trimmed = text.trim();

  if (trimmed.length === 0) {
    return "Enter a phrase.";
  }
  if (trimmed.length > PHRASE_MAX_LENGTH) {
    return `Use ${PHRASE_MAX_LENGTH} characters or fewer.`;
  }
  const alreadyExists = existingTexts.some(
    (other) => other.trim().toLowerCase() === trimmed.toLowerCase(),
  );
  if (alreadyExists) {
    return "This phrase already exists in this scenario.";
  }
  return null;
}

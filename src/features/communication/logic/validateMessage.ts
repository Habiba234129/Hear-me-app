export const MESSAGE_MAX_LENGTH = 300;

export function validateMessage(text: string): string | null {
  const trimmed = text.trim();
  if (trimmed.length === 0) return "Type a message first.";
  if (trimmed.length > MESSAGE_MAX_LENGTH) {
    return `Keep it under ${MESSAGE_MAX_LENGTH} characters.`;
  }
  return null;
}

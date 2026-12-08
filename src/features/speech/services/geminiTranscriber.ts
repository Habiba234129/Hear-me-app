const MODEL = 'gemini-3.5-flash-lite';
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const TIMEOUT_MS = 20000;
const NO_SPEECH = '[no speech]';

export class TranscriptionError extends Error {}

export function isTranscriptionConfigured(): boolean {
  return Boolean(process.env.EXPO_PUBLIC_GEMINI_API_KEY);
}

export async function transcribeAudio(base64Audio: string, mimeType: string): Promise<string> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new TranscriptionError('Speech to text is not set up. The API key is missing.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: `Write down exactly what is said in the audio, in the language it is spoken. Reply with the words only. If nobody is speaking, reply with ${NO_SPEECH}.`,
            },
          ],
        },
        contents: [{ parts: [{ inlineData: { mimeType, data: base64Audio } }] }],
      }),
    });

    if (response.status === 429) {
      throw new TranscriptionError('Too many requests right now. Please wait a moment and try again.');
    }
    if (response.status === 400 || response.status === 403) {
      throw new TranscriptionError('Speech to text was refused. Check the API key.');
    }
    if (!response.ok) {
      throw new TranscriptionError('The speech service had a problem. Please try again.');
    }

    const data = await response.json();
    const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text || text.trim() === NO_SPEECH) return '';
    return text.trim();
  } catch (error) {
    if (error instanceof TranscriptionError) throw error;
    if (error instanceof Error && error.name === 'AbortError') {
      throw new TranscriptionError('The speech service took too long. Check your connection.');
    }
    throw new TranscriptionError('Could not reach the speech service. Check your internet connection.');
  } finally {
    clearTimeout(timer);
  }
}

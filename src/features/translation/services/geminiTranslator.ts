const MODEL = "gemini-3.5-flash-lite";
export const PROMPT_VERSION = 2;
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const TIMEOUT_MS = 15000;

export class TranslationError extends Error {}

export async function translateWithGemini(
  text: string,
  targetLanguageName: string,
): Promise<string> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new TranslationError(
      "Translation is not set up. The API key is missing.",
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: `Translate the user's text into ${targetLanguageName}. The text is a short message from a deaf or hard-of-hearing person speaking to someone. Reply with exactly one natural translation and nothing else: no alternatives, no slashes, no notes.`,
            },
          ],
        },
        contents: [{ parts: [{ text }] }],
        generationConfig: { temperature: 0 },
      }),
    });

    if (response.status === 429) {
      throw new TranslationError(
        "Too many requests right now. Please wait a moment and try again.",
      );
    }
    if (response.status === 400 || response.status === 403) {
      throw new TranslationError("Translation was refused. Check the API key.");
    }
    if (!response.ok) {
      console.log("GEMINI STATUS:", response.status);
      console.log("GEMINI BODY:", await response.clone().text());
    }

    const data = await response.json();
    const result: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!result || result.trim().length === 0) {
      throw new TranslationError("No translation came back. Please try again.");
    }
    return result.trim();
  } catch (error) {
    if (error instanceof TranslationError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new TranslationError(
        "The request took too long. Check your connection.",
      );
    }
    throw new TranslationError(
      "Could not reach the translation service. Check your internet connection.",
    );
  } finally {
    clearTimeout(timer);
  }
}

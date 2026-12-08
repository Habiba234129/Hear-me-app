import { useState } from "react";

import { LANGUAGES, type Language } from "../languages";
import { validateTranslationInput } from "../logic/validateTranslationInput";
import {
    getCachedTranslation,
    saveTranslation,
} from "../repositories/translationCacheRepository";
import {
    PROMPT_VERSION,
    TranslationError,
    translateWithGemini,
} from "../services/geminiTranslator";

export function useTranslationViewModel() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState<Language>(LANGUAGES[1]);
  const [result, setResult] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fromCache, setFromCache] = useState(false);

  function changeText(value: string) {
    setText(value);
    setError(null);
  }

  function changeLanguage(next: Language) {
    setLanguage(next);
    setResult("");
    setError(null);
  }

  async function translate() {
    const problem = validateTranslationInput(text);
    if (problem) {
      setError(problem);
      return;
    }

    const source = text.trim();
    const cacheLang = `${language.code}-v${PROMPT_VERSION}`;
    setLoading(true);
    setError(null);
    setResult("");

    let cached: string | null = null;
    try {
      cached = await getCachedTranslation(source, cacheLang);
    } catch {
      cached = null;
    }
    if (cached) {
      setResult(cached);
      setFromCache(true);
      setLoading(false);
      return;
    }

    try {
      const translated = await translateWithGemini(source, language.name);
      setResult(translated);
      setFromCache(false);
      try {
        await saveTranslation(source, language.code, translated);
      } catch {
        // Saving to the cache failed; the translation is still shown.
      }
    } catch (e) {
      setError(
        e instanceof TranslationError
          ? e.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    text,
    language,
    result,
    error,
    loading,
    fromCache,
    changeText,
    changeLanguage,
    translate,
  };
}

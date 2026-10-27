import { useCallback, useState } from 'react';

// ---------------------------------------------------------------------------
// Phase 1 placeholders. In Phase 2 these are replaced by:
//   - QUICK_PHRASES  -> PhraseRepository (local database)
//   - translatedText -> TranslationService (Google Translate API + cache)
//   - heardText      -> SpeechService (microphone speech to text)
// The screen only talks to this hook, so those changes won't touch the View.
// ---------------------------------------------------------------------------
const LANGUAGES = ['French', 'Spanish', 'German', 'Italian'];
const QUICK_PHRASES = ['Thank you', 'I am deaf', 'Please write it down'];
const SAMPLE_HEARD_TEXT = 'Do you have any allergies?';

export function useCommunicationViewModel() {
  const [draft, setDraft] = useState('');
  const [shownMessage, setShownMessage] = useState('');
  const [selectedPhrase, setSelectedPhrase] = useState('');
  const [languageIndex, setLanguageIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const language = LANGUAGES[languageIndex];
  const translatedText = shownMessage
    ? `(${language} translation will appear here)`
    : '';
  const heardText = isListening ? SAMPLE_HEARD_TEXT : '';

  const sendMessage = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    setShownMessage(text);
    setSelectedPhrase('');
    setDraft('');
  }, [draft]);

  const selectPhrase = useCallback((phrase: string) => {
    setShownMessage(phrase);
    setSelectedPhrase(phrase);
  }, []);

  const clearMessage = useCallback(() => {
    setShownMessage('');
    setSelectedPhrase('');
    setDraft('');
  }, []);

  const cycleLanguage = useCallback(() => {
    setLanguageIndex((current) => (current + 1) % LANGUAGES.length);
  }, []);

  const selectLanguage = useCallback((selectedLanguage: string) => {
    const selectedIndex = LANGUAGES.indexOf(selectedLanguage);
    if (selectedIndex !== -1) {
      setLanguageIndex(selectedIndex);
    }
  }, []);

  const toggleListening = useCallback(() => {
    setIsListening((current) => !current);
  }, []);

  return {
    draft,
    setDraft,
    shownMessage,
    selectedPhrase,
    translatedText,
    language,
    languages: LANGUAGES,
    heardText,
    isListening,
    quickPhrases: QUICK_PHRASES,
    sendMessage,
    selectPhrase,
    clearMessage,
    cycleLanguage,
    selectLanguage,
    toggleListening,
  };
}
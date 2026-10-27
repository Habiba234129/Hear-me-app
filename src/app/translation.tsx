// src/app/translation.tsx

import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';

const LANGUAGES = [
  { name: 'Arabic', code: 'ar' },
  { name: 'French', code: 'fr' },
  { name: 'Spanish', code: 'es' },
  { name: 'German', code: 'de' },
  { name: 'Italian', code: 'it' },
];

type TranslationResponse = {
  responseStatus: number;
  responseData?: {
    translatedText?: string;
  };
};

export default function TranslationScreen() {
  const router = useRouter();
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[0]);
  const [isLargeTextVisible, setIsLargeTextVisible] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState('');

  const handleTranslate = async () => {
    const text = sourceText.trim();
    if (!text) {
      setTranslationError('Enter text to translate.');
      return;
    }

    setIsTranslating(true);
    setTranslationError('');
    setTranslatedText('');

    try {
      const url =
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}` +
        `&langpair=en%7C${selectedLanguage.code}&mt=1`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Translation service returned ${response.status}.`);
      }

      const result = (await response.json()) as TranslationResponse;
      const translation = result.responseData?.translatedText?.trim();
      if (result.responseStatus !== 200 || !translation) {
        throw new Error('The translation service did not return a translation.');
      }

      setTranslatedText(
        translation
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
      );
    } catch (error) {
      setTranslationError(
        error instanceof Error
          ? `Translation failed: ${error.message}`
          : 'Translation failed. Check your connection and try again.'
      );
    } finally {
      setIsTranslating(false);
    }
  };

  const handleClear = () => {
    setSourceText('');
    setTranslatedText('');
    setTranslationError('');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.headerArea}>
        <AppHeader
          title="Translation"
          onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      </SafeAreaView>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.label}>Select Target Language:</Text>
        <View style={styles.languagesContainer}>
          {LANGUAGES.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[styles.langChip, selectedLanguage.code === lang.code && styles.activeLangChip]}
              onPress={() => setSelectedLanguage(lang)}
            >
              <Text style={[styles.langChipText, selectedLanguage.code === lang.code && styles.activeLangChipText]}>
                {lang.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Input Text Area */}
        <Text style={styles.label}>Enter Text to Translate:</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Type what you want to translate..."
          placeholderTextColor="#666"
          multiline
          value={sourceText}
          onChangeText={setSourceText}
        />

        {/* Action Buttons Row */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.translateButton, isTranslating && styles.disabledButton]}
            onPress={handleTranslate}
            disabled={isTranslating}
            accessibilityRole="button"
          >
            {isTranslating ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.translateButtonText}>Translate</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>

        {/* Translated Output Container (#9AD872) */}
        <Text style={styles.label}>Translated Output:</Text>
        <View style={styles.outputCard}>
          {translationError ? (
            <Text style={styles.errorText}>{translationError}</Text>
          ) : (
            <Text style={styles.outputText}>
              {translatedText || 'Your translation will appear here...'}
            </Text>
          )}
          {translatedText ? (
            <TouchableOpacity
              style={styles.largeTextButton}
              onPress={() => setIsLargeTextVisible(true)}
            >
              <Text style={styles.largeTextButtonText}>Display Large Text</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </ScrollView>

      {/* Modal for "Display Large Text" */}
      <Modal
        visible={isLargeTextVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsLargeTextVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.largeDisplayText}>{translatedText}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setIsLargeTextVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFEF91',
  },
  headerArea: {
    backgroundColor: '#468432',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#468432',
    marginBottom: 6,
    marginTop: 8,
  },
  languagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  langChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#468432',
  },
  activeLangChip: {
    backgroundColor: '#468432',
  },
  langChipText: {
    fontSize: 14,
    color: '#468432',
    fontWeight: '600',
  },
  activeLangChipText: {
    color: '#FFFFFF',
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#468432',
    height: 100,
    textAlignVertical: 'top',
    fontSize: 16,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  translateButton: {
    flex: 2,
    backgroundColor: '#FFA02E', // Warm Orange button
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  translateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.7,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#FFE5E5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D32F2F',
  },
  clearButtonText: {
    color: '#D32F2F',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outputCard: {
    backgroundColor: '#9AD872', // Light Green card container
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#468432',
    minHeight: 120,
    justifyContent: 'space-between',
  },
  outputText: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: '#B3261E',
    marginBottom: 12,
  },
  largeTextButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  largeTextButtonText: {
    color: '#468432',
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFEF91',
    padding: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#468432',
    width: '100%',
    alignItems: 'center',
  },
  largeDisplayText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#468432',
    textAlign: 'center',
    marginBottom: 24,
  },
  closeButton: {
    backgroundColor: '#468432',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
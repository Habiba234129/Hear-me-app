import { RecordingPresets, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { File } from 'expo-file-system';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';

import { toLoudnessLevel } from '@/features/alerts/logic/loudness';
import { disableRecordingMode, enableRecordingMode } from '@/features/microphone/services/microphoneService';
import { useMicrophonePermission } from '@/features/microphone/viewmodels/useMicrophonePermission';
import { DEFAULT_SETTINGS, textSizeClass } from '@/features/settings/data';
import { loadSettings } from '@/features/settings/repositories/settingsRepository';
import type { AppSettings } from '@/features/settings/types';
import { LANGUAGES } from '@/features/translation/languages';
import { TranslationError, translateWithGemini } from '@/features/translation/services/geminiTranslator';

import { TranscriptionError, isTranscriptionConfigured, transcribeAudio } from '../services/geminiTranscriber';
import type { TranscriptLine } from '../types';

const RECORDING_OPTIONS = { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true };
const CHUNK_MS = 5000;
const SPEECH_LEVEL = 25;
const MIME_TYPE = 'audio/mp4';

function removeFile(uri: string) {
  try {
    new File(uri).delete();
  } catch {
    return;
  }
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useSpeechToTextViewModel() {
  const mic = useMicrophonePermission();
  const recorder = useAudioRecorder(RECORDING_OPTIONS);
  const recorderState = useAudioRecorderState(recorder, 250);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [lines, setLines] = useState<TranscriptLine[]>([]);
  const [listening, setListening] = useState(false);
  const [pending, setPending] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [translation, setTranslation] = useState('');
  const [translating, setTranslating] = useState(false);
  const listeningRef = useRef(false);
  const rotatingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const loudestRef = useRef(0);
  const nextIdRef = useRef(1);

  const languageName = LANGUAGES.find((language) => language.code === settings.targetLanguage)?.name ?? 'Arabic';

  useEffect(() => {
    if (!listening) return;
    loudestRef.current = Math.max(loudestRef.current, toLoudnessLevel(recorderState.metering));
  }, [listening, recorderState.durationMillis, recorderState.metering]);

  async function beginChunk() {
    loudestRef.current = 0;
    await recorder.prepareToRecordAsync();
    recorder.record();
  }

  async function captureChunk(): Promise<string | null> {
    await recorder.stop();
    const uri = recorder.uri;
    const loudest = loudestRef.current;
    if (!uri) return null;
    try {
      return loudest >= SPEECH_LEVEL ? await new File(uri).base64() : null;
    } finally {
      removeFile(uri);
    }
  }

  async function send(base64Audio: string) {
    setPending((count) => count + 1);
    try {
      const text = await transcribeAudio(base64Audio, MIME_TYPE);
      if (text) {
        const id = nextIdRef.current++;
        setLines((current) => [...current, { id, text, at: Date.now() }]);
        setError(null);
      }
    } catch (e) {
      setError(e instanceof TranscriptionError ? e.message : 'Could not turn this part of the speech into text.');
    } finally {
      setPending((count) => count - 1);
    }
  }

  async function rotate() {
    if (rotatingRef.current || !listeningRef.current) return;
    rotatingRef.current = true;
    try {
      const audio = await captureChunk();
      if (listeningRef.current) await beginChunk();
      if (audio) send(audio);
    } catch {
      setError('The microphone stopped. Press Start to try again.');
      listeningRef.current = false;
      setListening(false);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
    } finally {
      rotatingRef.current = false;
    }
  }

  const stop = useCallback(async () => {
    if (!listeningRef.current) return;
    listeningRef.current = false;
    setListening(false);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    while (rotatingRef.current) await wait(50);
    try {
      if (recorder.isRecording) {
        const audio = await captureChunk();
        if (audio) send(audio);
      }
    } catch {
      setError('Could not finish the last part of the recording.');
    }
    try {
      await disableRecordingMode();
    } catch {
      return;
    }
  }, [recorder]);

  useFocusEffect(
    useCallback(() => {
      loadSettings()
        .then(setSettings)
        .catch(() => setError('Could not load your settings. Default text size is used.'));
      return () => {
        stop();
      };
    }, [stop]),
  );

  async function start() {
    setError(null);
    if (!isTranscriptionConfigured()) {
      setError('Speech to text is not set up. Add the API key to the .env file and restart the app.');
      return;
    }
    if (!mic.granted) {
      const allowed = await mic.request();
      if (!allowed) return;
    }
    try {
      await enableRecordingMode();
      await beginChunk();
      listeningRef.current = true;
      setListening(true);
      timerRef.current = setInterval(rotate, CHUNK_MS);
    } catch {
      setError('Could not start the microphone. Close other apps that use it and try again.');
    }
  }

  function clear() {
    setLines([]);
    setTranslation('');
    setError(null);
  }

  async function translate() {
    let fullText = '';
    for (const line of lines) {
      fullText = `${fullText} ${line.text}`;
    }
    const text = fullText.trim();
    if (!text) {
      setError('There is no transcript to translate yet.');
      return;
    }
    setTranslating(true);
    setError(null);
    try {
      setTranslation(await translateWithGemini(text, languageName));
    } catch (e) {
      setError(e instanceof TranslationError ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setTranslating(false);
    }
  }

  return {
    mic,
    lines,
    listening,
    pending,
    error,
    translation,
    translating,
    languageName,
    textClass: textSizeClass(settings.textSize),
    highContrast: settings.highContrast,
    start,
    stop,
    clear,
    translate,
  };
}

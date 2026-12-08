import { RecordingPresets, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { File } from 'expo-file-system';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Vibration } from 'react-native';

import { disableRecordingMode, enableRecordingMode } from '@/features/microphone/services/microphoneService';
import { useMicrophonePermission } from '@/features/microphone/viewmodels/useMicrophonePermission';
import { DEFAULT_SETTINGS } from '@/features/settings/data';
import { loadSettings } from '@/features/settings/repositories/settingsRepository';
import type { AppSettings } from '@/features/settings/types';

import { detectLoudSound, toLoudnessLevel } from '../logic/loudness';
import { getActiveAlertProfile } from '../repositories/alertProfileRepository';
import type { AlertProfile, LoudnessSample } from '../types';

const RECORDING_OPTIONS = { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true };
const SAMPLE_WINDOW_MS = 6000;

export function useSoundMonitorViewModel() {
  const mic = useMicrophonePermission();
  const recorder = useAudioRecorder(RECORDING_OPTIONS);
  const recorderState = useAudioRecorderState(recorder, 200);
  const [profile, setProfile] = useState<AlertProfile | null>(null);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [listening, setListening] = useState(false);
  const [alertAt, setAlertAt] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const samples = useRef<LoudnessSample[]>([]);
  const listeningRef = useRef(false);

  const level = listening ? toLoudnessLevel(recorderState.metering) : 0;

  const stopListening = useCallback(async () => {
    if (!listeningRef.current) return;
    listeningRef.current = false;
    setListening(false);
    setAlertAt(null);
    Vibration.cancel();
    try {
      await recorder.stop();
      if (recorder.uri) new File(recorder.uri).delete();
    } catch {
      setMessage(null);
    }
    try {
      await disableRecordingMode();
    } catch {
      setMessage(null);
    }
  }, [recorder]);

  const load = useCallback(async () => {
    try {
      setProfile(await getActiveAlertProfile());
      setSettings(await loadSettings());
    } catch {
      setMessage('Could not load your alert profile. Go back and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
      return () => {
        stopListening();
      };
    }, [load, stopListening]),
  );

  async function pauseMicrophone() {
    try {
      await recorder.stop();
      if (recorder.uri) new File(recorder.uri).delete();
    } catch {
      setMessage(null);
    }
    try {
      await disableRecordingMode();
    } catch {
      setMessage(null);
    }
  }

  async function resumeMicrophone() {
    await enableRecordingMode();
    await recorder.prepareToRecordAsync();
    recorder.record();
  }

  async function showAlert(pattern: number[]) {
    await pauseMicrophone();
    if (settings.vibrationOn && pattern.length > 0) {
      Vibration.vibrate(pattern, true);
    }
  }

  useEffect(() => {
    if (!listening || alertAt !== null || !profile) return;
    const now = Date.now();
    samples.current = [...samples.current.filter((sample) => now - sample.at <= SAMPLE_WINDOW_MS), { level, at: now }];
    if (detectLoudSound(samples.current, profile.threshold, profile.soundPattern, now)) {
      setAlertAt(now);
      showAlert(profile.vibrationPattern);
    }
  }, [recorderState.durationMillis, level, listening, alertAt, profile, settings.vibrationOn]);

  async function start() {
    setMessage(null);
    if (!profile) {
      setMessage('Create an alert profile before you start monitoring.');
      return;
    }
    if (!mic.granted) {
      const allowed = await mic.request();
      if (!allowed) return;
    }
    try {
      await enableRecordingMode();
      await recorder.prepareToRecordAsync();
      recorder.record();
      samples.current = [];
      listeningRef.current = true;
      setListening(true);
    } catch {
      setMessage('Could not start the microphone. Close other apps that use it and try again.');
    }
  }

  async function dismissAlert() {
    Vibration.cancel();
    samples.current = [];
    setAlertAt(null);
    if (!listeningRef.current) return;
    try {
      await resumeMicrophone();
    } catch {
      listeningRef.current = false;
      setListening(false);
      setMessage('Could not start the microphone again. Press Start monitoring to try again.');
    }
  }

  return {
    mic,
    profile,
    settings,
    loading,
    listening,
    level,
    alertAt,
    message,
    start,
    stop: stopListening,
    dismissAlert,
  };
}

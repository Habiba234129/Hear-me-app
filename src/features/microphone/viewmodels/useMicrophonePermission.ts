import { useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';

import { checkMicrophonePermission, requestMicrophonePermission } from '../services/microphoneService';
import type { MicrophoneStatus } from '../types';

export function useMicrophonePermission() {
  const [status, setStatus] = useState<MicrophoneStatus>('checking');

  useEffect(() => {
    let active = true;
    function check() {
      checkMicrophonePermission()
        .then((next) => {
          if (active) setStatus(next);
        })
        .catch(() => {
          if (active) setStatus('error');
        });
    }
    check();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  async function request(): Promise<boolean> {
    try {
      const next = await requestMicrophonePermission();
      setStatus(next);
      return next === 'granted';
    } catch {
      setStatus('error');
      return false;
    }
  }

  async function openSettings() {
    try {
      await Linking.openSettings();
    } catch {
      setStatus('error');
    }
  }

  return { status, granted: status === 'granted', request, openSettings };
}

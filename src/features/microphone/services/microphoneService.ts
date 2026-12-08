import {
  getRecordingPermissionsAsync,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  type PermissionResponse,
} from 'expo-audio';

import type { MicrophoneStatus } from '../types';

function toStatus(response: PermissionResponse): MicrophoneStatus {
  if (response.granted) return 'granted';
  return response.canAskAgain ? 'ask' : 'blocked';
}

export async function checkMicrophonePermission(): Promise<MicrophoneStatus> {
  return toStatus(await getRecordingPermissionsAsync());
}

export async function requestMicrophonePermission(): Promise<MicrophoneStatus> {
  return toStatus(await requestRecordingPermissionsAsync());
}

export async function enableRecordingMode(): Promise<void> {
  await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
}

export async function disableRecordingMode(): Promise<void> {
  await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
}
